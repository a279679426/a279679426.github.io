(()=>{var mu=0,Lc=1,gu=2;var Dc=1,Ba=2,Xn=3,ri=0,tn=1,nn=2,di=0,Zi=1,uo=2,Uc=3,Nc=4,xu=5,Ai=100,_u=101,yu=102,vu=103,Mu=104,bu=200,Su=201,wu=202,Tu=203,oa=204,aa=205,Eu=206,Au=207,Cu=208,Ru=209,Iu=210,Pu=211,Lu=212,Du=213,Uu=214,Oa=0,za=1,ka=2,Ji=3,Va=4,Ha=5,Ga=6,Wa=7,Fc=0,Nu=1,Fu=2,fi=0,Bu=1,Ou=2,zu=3,ku=4,Vu=5,Hu=6,Gu=7;var Bc=300,is=301,ss=302,Xa=303,qa=304,fo=306,Us=1e3,Ei=1001,la=1002,en=1003,Wu=1004;var po=1005;var Cn=1006,Ya=1007;var Ui=1008;var Ln=1009,Oc=1010,zc=1011,Ks=1012,Za=1013,Ni=1014,Dn=1015,js=1016,Ja=1017,$a=1018,Qs=1020,kc=35902,Vc=35899,Hc=1021,Gc=1022,_n=1023,Ns=1026,tr=1027,Ka=1028,ja=1029,Wc=1030,Qa=1031;var tl=1033,mo=33776,go=33777,xo=33778,_o=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,yl=37819,vl=37820,Ml=37821,bl=36492,Sl=36494,wl=36495,Tl=36283,El=36284,Al=36285,Cl=36286;var Or=2300,ca=2301,sa=2302,bc=2400,Sc=2401,wc=2402;var Xu=3200,qu=3201;var Xc=0,Yu=1,pi="",ke="srgb",$i="srgb-linear",zr="linear",_e="srgb";var Yi=7680;var Tc=519,Zu=512,Ju=513,$u=514,qc=515,Ku=516,ju=517,Qu=518,td=519,ha=35044;var Yc="300 es",An=2e3,kr=2001;var oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kh=1234567,Ur=Math.PI/180,Fs=180/Math.PI;function Vn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Zc(i,t){return(i%t+t)%t}function pf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function mf(i,t,e){return i!==t?(e-i)/(t-i):0}function Nr(i,t,e){return(1-e)*i+e*t}function gf(i,t,e,n){return Nr(i,t,1-Math.exp(-e*n))}function xf(i,t=1){return t-Math.abs(Zc(i,t*2)-t)}function _f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mf(i,t){return i+Math.random()*(t-i)}function bf(i){return i*(.5-Math.random())}function Sf(i){i!==void 0&&(kh=i);let t=kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(i){return i*Ur}function Tf(i){return i*Fs}function Ef(i){return(i&i-1)===0&&i!==0}function Af(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rs={DEG2RAD:Ur,RAD2DEG:Fs,generateUUID:Vn,clamp:le,euclideanModulo:Zc,mapLinear:pf,inverseLerp:mf,lerp:Nr,damp:gf,pingpong:xf,smoothstep:_f,smootherstep:yf,randInt:vf,randFloat:Mf,randFloatSpread:bf,seededRandom:Sf,degToRad:wf,radToDeg:Tf,isPowerOfTwo:Ef,ceilPowerOfTwo:Af,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:Rf,normalize:ge,denormalize:En},Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*y,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let L=Math.sqrt(S),A=Math.atan2(L,p*w);m=Math.sin(m*A)/L,a=Math.sin(a*A)/L}let v=a*w;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+y*v,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new U,Vh=new ai,ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],w=s[1],S=s[4],v=s[7],L=s[2],A=s[5],R=s[8];return r[0]=o*y+a*w+l*L,r[3]=o*m+a*S+l*A,r[6]=o*p+a*v+l*R,r[1]=c*y+h*w+u*L,r[4]=c*m+h*S+u*A,r[7]=c*p+h*v+u*R,r[2]=f*y+d*w+g*L,r[5]=f*m+d*S+g*A,r[8]=f*p+d*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($l.makeScale(t,e)),this}rotate(t){return this.premultiply($l.makeRotation(-t)),this}translate(t,e){return this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new ne;function Jc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=Bs("canvas");return i.style.display="block",i}var Hh={};function Os(i){i in Hh||(Hh[i]=!0,console.warn(i))}function nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var ue=If();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=Bs("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pf=0,zs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kl(s[o].image)):r.push(Kl(s[o]))}else r=Kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lf=0,jl=new U,Ye=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Cn,o=Ui,a=_n,l=Ln,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Vn(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Bc;Ye.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,L=(p+1)/2,A=(h+f)/4,R=(u+y)/4,P=(g+m)/4;return S>v&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=R/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=P/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=P/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-y)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ye(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Uo.subVectors(this.max,Sr),gs.subVectors(t.a,Sr),xs.subVectors(t.b,Sr),_s.subVectors(t.c,Sr),vi.subVectors(xs,gs),Mi.subVectors(_s,xs),Gi.subVectors(gs,_s);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Gi.z,Gi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Gi.z,0,-Gi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Gi.y,Gi.x,0];return!Ql(e,gs,xs,_s,Uo)||(e=[1,0,0,0,1,0,0,0,1],!Ql(e,gs,xs,_s,Uo))?!1:(No.crossVectors(vi,Mi),e=[No.x,No.y,No.z],Ql(e,gs,xs,_s,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new U,new U,new U,new U,new U,new U,new U,new U],Sn=new U,Do=new Gn,gs=new U,xs=new U,_s=new U,vi=new U,Mi=new U,Gi=new U,Sr=new U,Uo=new U,No=new U,Wi=new U;function Ql(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Df=new Gn,wr=new U,tc=new U,Ci=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(tc)),this.expandByPoint(wr.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qn=new U,ec=new U,Fo=new U,bi=new U,nc=new U,Bo=new U,ic=new U,pa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ec.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(ec);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=bi.dot(this.direction),l=-bi.dot(Fo),c=bi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ec).addScaledVector(Fo,f),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){nc.subVectors(e,t),Bo.subVectors(n,t),ic.crossVectors(nc,Bo);let o=this.direction.dot(ic),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(Bo.crossVectors(bi,Bo));if(l<0)return null;let c=a*this.direction.dot(nc.cross(bi));if(c<0||l+c>o)return null;let h=-a*bi.dot(ic);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,y,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uf,t,Nf)}lookAt(t,e,n){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Si.crossVectors(n,on),Si.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Si.crossVectors(n,on)),Si.normalize(),Oo.crossVectors(on,Si),s[0]=Si.x,s[4]=Oo.x,s[8]=on.x,s[1]=Si.y,s[5]=Oo.y,s[9]=on.y,s[2]=Si.z,s[6]=Oo.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],w=n[3],S=n[7],v=n[11],L=n[15],A=s[0],R=s[4],P=s[8],x=s[12],_=s[1],E=s[5],N=s[9],B=s[13],G=s[2],F=s[6],O=s[10],X=s[14],V=s[3],ut=s[7],gt=s[11],ft=s[15];return r[0]=o*A+a*_+l*G+c*V,r[4]=o*R+a*E+l*F+c*ut,r[8]=o*P+a*N+l*O+c*gt,r[12]=o*x+a*B+l*X+c*ft,r[1]=h*A+u*_+f*G+d*V,r[5]=h*R+u*E+f*F+d*ut,r[9]=h*P+u*N+f*O+d*gt,r[13]=h*x+u*B+f*X+d*ft,r[2]=g*A+y*_+m*G+p*V,r[6]=g*R+y*E+m*F+p*ut,r[10]=g*P+y*N+m*O+p*gt,r[14]=g*x+y*B+m*X+p*ft,r[3]=w*A+S*_+v*G+L*V,r[7]=w*R+S*E+v*F+L*ut,r[11]=w*P+S*N+v*O+L*gt,r[15]=w*x+S*B+v*X+L*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+y*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],w=u*m*c-y*f*c+y*l*d-a*m*d-u*l*p+a*f*p,S=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*y*c-g*u*c+g*a*d-o*y*d-h*a*p+o*u*p,L=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,A=e*w+n*S+s*v+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=w*R,t[1]=(y*f*r-u*m*r-y*s*d+n*m*d+u*s*p-n*f*p)*R,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*R,t[4]=S*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*R,t[8]=v*R,t[9]=(g*u*r-h*y*r-g*n*d+e*y*d+h*n*p-e*u*p)*R,t[10]=(o*y*r-g*a*r+g*n*c-e*y*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*R,t[12]=L*R,t[13]=(h*y*s-g*u*s+g*n*f-e*y*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*y*s-g*n*l+e*y*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,w=l*c,S=l*h,v=l*u,L=n.x,A=n.y,R=n.z;return s[0]=(1-(y+p))*L,s[1]=(d+v)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+S)*R,s[9]=(m-w)*R,s[10]=(1-(f+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let c=1/r,h=1/o,u=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=An,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===An)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===An)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new U,wn=new ye,Uf=new U(0,0,0),Nf=new U(1,1,1),Si=new U,Oo=new U,on=new U,Xh=new ye,qh=new ai,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ff=0,Yh=new U,vs=new ai,ti=new ye,zo=new U,Tr=new U,Bf=new U,Of=new ai,Zh=new U(1,0,0),Jh=new U(0,1,0),$h=new U(0,0,1),Kh={type:"added"},zf={type:"removed"},Ms={type:"childadded",child:null},sc={type:"childremoved",child:null},Pe=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Rn,n=new ai,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ne}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Tr,zo,this.up):ti.lookAt(zo,Tr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ti),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new U(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new U,ei=new U,rc=new U,ni=new U,bs=new U,Ss=new U,jh=new U,oc=new U,ac=new U,lc=new U,cc=new xe,hc=new xe,uc=new xe,ii=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),ei.subVectors(n,e),rc.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(ei),l=Tn.dot(rc),c=ei.dot(ei),h=ei.dot(rc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),ei.subVectors(t,e),Tn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Tn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ss.subVectors(r,n),oc.subVectors(t,n);let l=bs.dot(oc),c=Ss.dot(oc);if(l<=0&&c<=0)return e.copy(n);ac.subVectors(t,s);let h=bs.dot(ac),u=Ss.dot(ac);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(bs,o);lc.subVectors(t,r);let d=bs.dot(lc),g=Ss.dot(lc);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ss,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return jh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(jh,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(n).addScaledVector(bs,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Zc(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dc(o,r,t+1/3),this.g=dc(o,r,t),this.b=dc(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ue.workingToColorSpace(qe.copy(this),t),Math.round(le(qe.r*255,0,255))*65536+Math.round(le(qe.g*255,0,255))*256+Math.round(le(qe.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=ke){ue.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(ko);let n=Nr(wi.h,ko.h,e),s=Nr(wi.s,ko.s,e),r=Nr(wi.l,ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new se;se.NAMES=id;var kf=0,Wn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=Zi,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ve=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new U,Vo=new Ct,Vf=0,Ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ha,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ha&&(t.usage=this.usage),t}};var Gr=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hf=0,mn=new ye,fc=new Pe,ws=new U,an=new Gn,Er=new Gn,Be=new U,Ce=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jc(t)?Wr:Gr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(an.min,Er.min),an.expandByPoint(Be),Be.addVectors(an.max,Er.max),an.expandByPoint(Be)):(an.expandByPoint(Er.min),an.expandByPoint(Er.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),Be.add(ws)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let c=new U,h=new U,u=new U,f=new Ct,d=new Ct,g=new Ct,y=new U,m=new U;function p(P,x,_){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[P].add(y),a[x].add(y),a[_].add(y),l[P].add(m),l[x].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,x=w.length;P<x;++P){let _=w[P],E=_.start,N=_.count;for(let B=E,G=E+N;B<G;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new U,v=new U,L=new U,A=new U;function R(P){L.fromBufferAttribute(s,P),A.copy(L);let x=a[P];S.copy(x),S.sub(L.multiplyScalar(L.dot(x))).normalize(),v.crossVectors(A,x);let E=v.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,E)}for(let P=0,x=w.length;P<x;++P){let _=w[P],E=_.start,N=_.count;for(let B=E,G=E+N;B<G;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new ye,Xi=new pa,Ho=new Ci,tu=new U,Go=new U,Wo=new U,Xo=new U,pc=new U,qo=new U,eu=new U,Yo=new U,Re=class extends Pe{constructor(t=new Ce,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(pc.fromBufferAttribute(u,t),o?qo.addScaledVector(pc,h):qo.addScaledVector(pc.sub(e),h))}e.add(qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Ho.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Ho,tu)===null||Xi.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(Qh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,L=S;v<L;v+=3){let A=a.getX(v),R=a.getX(v+1),P=a.getX(v+2);s=Zo(this,p,t,n,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let w=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=Zo(this,o,t,n,c,h,u,w,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,L=S;v<L;v+=3){let A=v,R=v+1,P=v+2;s=Zo(this,p,t,n,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let w=m,S=m+1,v=m+2;s=Zo(this,o,t,n,c,h,u,w,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gf(i,t,e,n,s,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ri,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:i}}function Zo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Go),i.getVertexPosition(l,Wo),i.getVertexPosition(c,Xo);let h=Gf(i,t,e,n,Go,Wo,Xo,eu);if(h){let u=new U;ii.getBarycoord(eu,Go,Wo,Xo,u),s&&(h.uv=ii.getInterpolatedAttribute(s,a,l,c,u,new Ct)),r&&(h.uv1=ii.getInterpolatedAttribute(r,a,l,c,u,new Ct)),o&&(h.normal=ii.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};ii.getNormal(Go,Wo,Xo,f.normal),h.face=f,h.barycoord=u}return h}var xn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(y,m,p,w,S,v,L,A,R,P,x){let _=v/R,E=L/P,N=v/2,B=L/2,G=A/2,F=R+1,O=P+1,X=0,V=0,ut=new U;for(let gt=0;gt<O;gt++){let ft=gt*E-B;for(let Lt=0;Lt<F;Lt++){let xt=Lt*_-N;ut[y]=xt*w,ut[m]=ft*S,ut[p]=G,c.push(ut.x,ut.y,ut.z),ut[y]=0,ut[m]=0,ut[p]=A>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Lt/R),u.push(1-gt/P),X+=1}}for(let gt=0;gt<P;gt++)for(let ft=0;ft<R;ft++){let Lt=f+ft+F*gt,xt=f+ft+F*(gt+1),$t=f+(ft+1)+F*(gt+1),Xt=f+(ft+1)+F*gt;l.push(Lt,xt,Xt),l.push(xt,$t,Xt),V+=6}a.addGroup(d,V,x),d+=V,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function Wf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $c(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var sd={clone:os,merge:Ze},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xr=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new U,nu=new Ct,iu=new Ct,je=class extends Xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,Es=1,ma=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Ts,Es,t,e);s.layers=this.layers,this.add(s);let r=new je(Ts,Es,t,e);r.layers=this.layers,this.add(r);let o=new je(Ts,Es,t,e);o.layers=this.layers,this.add(o);let a=new je(Ts,Es,t,e);a.layers=this.layers,this.add(a);let l=new je(Ts,Es,t,e);l.layers=this.layers,this.add(l);let c=new je(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qr=class extends Ye{constructor(t=[],e=is,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ga=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:di});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Cn),new ma(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qe=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yf={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ki=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ha,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new U,Vs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hs=class extends Wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},As,Ar=new U,Cs=new U,Rs=new U,Is=new Ct,Cr=new Ct,rd=new ye,Jo=new U,Rr=new U,$o=new U,su=new Ct,mc=new Ct,ru=new Ct,Zr=class extends Pe{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Vs(n,3,0,!1)),As.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=As,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),rd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ko(Jo.set(-.5,-.5,0),Rs,o,Cs,s,r),Ko(Rr.set(.5,-.5,0),Rs,o,Cs,s,r),Ko($o.set(.5,.5,0),Rs,o,Cs,s,r),su.set(0,0),mc.set(1,0),ru.set(1,1);let a=t.ray.intersectTriangle(Jo,Rr,$o,!1,Ar);if(a===null&&(Ko(Rr.set(-.5,.5,0),Rs,o,Cs,s,r),mc.set(0,1),a=t.ray.intersectTriangle(Jo,$o,Rr,!1,Ar),a===null))return;let l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:ii.getInterpolation(Ar,Jo,Rr,$o,su,mc,ru,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ko(i,t,e,n,s,r){Is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Cr.x=r*Is.x-s*Is.y,Cr.y=s*Is.x+r*Is.y):Cr.copy(Is),i.copy(t),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(rd)}var xa=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new ye,ou=new ye,jo=[],au=new Gn,Zf=new ye,Ir=new Re,Pr=new Ci,Ri=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),au.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),Pr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),ou.multiplyMatrices(n,Ps),Ir.matrixWorld=ou,Ir.raycast(t,jo);for(let o=0,a=jo.length;o<a;o++){let l=jo[o];l.instanceId=r,l.object=this,e.push(l)}jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xa(new Float32Array(s*this.count),s,this.count,Ka,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gc=new U,Jf=new U,$f=new ne,gn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$f.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Ci,Kf=new Ct(.5,.5),Qo=new U,Ws=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],w=r[12],S=r[13],v=r[14],L=r[15];if(s[0].setComponents(c-o,d-h,p-g,L-w).normalize(),s[1].setComponents(c+o,d+h,p+g,L+w).normalize(),s[2].setComponents(c+a,d+u,p+y,L+S).normalize(),s[3].setComponents(c-a,d-u,p-y,L-S).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,L-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,L-v).normalize(),e===An)s[5].setComponents(c+l,d+f,p+m,L+v).normalize();else if(e===kr)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=Kf.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jr=class extends Ye{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$r=class extends Ye{constructor(t,e,n=Ni,s,r,o,a=en,l=en,c,h=Ns,u=1){if(h!==Ns&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Kr=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jr=class i extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,y=s+1,m=new U,p=new U;for(let w=0;w<=g;w++){let S=0,v=0,L=0,A=0;if(w<=n){let x=w/n,_=x*Math.PI/2;v=-h-t*Math.cos(_),L=t*Math.sin(_),A=-t*Math.cos(_),S=x*u}else if(w<=n+r){let x=(w-n)/r;v=-h+x*e,L=t,A=0,S=u+x*f}else{let x=(w-n-r)/n,_=x*Math.PI/2;v=h+t*Math.sin(_),L=t*Math.cos(_),A=t*Math.sin(_),S=u+f+x*u}let R=Math.max(0,Math.min(1,S/d)),P=0;w===0?P=.5/s:w===g&&(P=-.5/s);for(let x=0;x<=s;x++){let _=x/s,E=_*Math.PI*2,N=Math.sin(E),B=Math.cos(E);p.x=-L*B,p.y=v,p.z=L*N,a.push(p.x,p.y,p.z),m.set(-L*B,A,L*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(_+P,R)}if(w>0){let x=(w-1)*y;for(let _=0;_<s;_++){let E=x+_,N=x+_+1,B=w*y+_,G=w*y+_+1;o.push(E,N,B),o.push(N,G,B)}}}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var ji=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;w(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function w(){let v=new U,L=new U,A=0,R=(e-t)/n;for(let P=0;P<=r;P++){let x=[],_=P/r,E=_*(e-t)+t;for(let N=0;N<=s;N++){let B=N/s,G=B*l+a,F=Math.sin(G),O=Math.cos(G);L.x=E*F,L.y=-_*n+m,L.z=E*O,u.push(L.x,L.y,L.z),v.set(F,R,O).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-_),x.push(g++)}y.push(x)}for(let P=0;P<s;P++)for(let x=0;x<r;x++){let _=y[x][P],E=y[x+1][P],N=y[x+1][P+1],B=y[x][P+1];(t>0||x!==0)&&(h.push(_,E,B),A+=3),(e>0||x!==r-1)&&(h.push(E,N,B),A+=3)}c.addGroup(p,A,0),p+=A}function S(v){let L=g,A=new Ct,R=new U,P=0,x=v===!0?t:e,_=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let E=g;for(let N=0;N<=s;N++){let G=N/s*l+a,F=Math.cos(G),O=Math.sin(G);R.x=x*O,R.y=m*_,R.z=x*F,u.push(R.x,R.y,R.z),f.push(0,_,0),A.x=F*.5+.5,A.y=O*.5*_+.5,d.push(A.x,A.y),g++}for(let N=0;N<s;N++){let B=L+N,G=E+N;v===!0?h.push(G,G+1,B):h.push(G+1,G,B),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _a=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let S=new U,v=new U,L=new U;for(let A=0;A<e.length;A+=3)d(e[A+0],S),d(e[A+1],v),d(e[A+2],L),l(S,v,L,w)}function l(w,S,v,L){let A=L+1,R=[];for(let P=0;P<=A;P++){R[P]=[];let x=w.clone().lerp(v,P/A),_=S.clone().lerp(v,P/A),E=A-P;for(let N=0;N<=E;N++)N===0&&P===A?R[P][N]=x:R[P][N]=x.clone().lerp(_,N/E)}for(let P=0;P<A;P++)for(let x=0;x<2*(A-P)-1;x++){let _=Math.floor(x/2);x%2===0?(f(R[P][_+1]),f(R[P+1][_]),f(R[P][_])):(f(R[P][_+1]),f(R[P+1][_+1]),f(R[P+1][_]))}}function c(w){let S=new U;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(w),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let w=new U;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];let v=m(w)/2/Math.PI+.5,L=p(w)/Math.PI+.5;o.push(v,1-L)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let S=o[w+0],v=o[w+2],L=o[w+4],A=Math.max(S,v,L),R=Math.min(S,v,L);A>.9&&R<.1&&(S<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),L<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,S){let v=w*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function g(){let w=new U,S=new U,v=new U,L=new U,A=new Ct,R=new Ct,P=new Ct;for(let x=0,_=0;x<r.length;x+=9,_+=6){w.set(r[x+0],r[x+1],r[x+2]),S.set(r[x+3],r[x+4],r[x+5]),v.set(r[x+6],r[x+7],r[x+8]),A.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),L.copy(w).add(S).add(v).divideScalar(3);let E=m(L);y(A,_+0,w,E),y(R,_+2,S,E),y(P,_+4,v,E)}}function y(w,S,v,L){L<0&&w.x===1&&(o[S]=w.x-1),v.x===0&&v.z===0&&(o[S]=L/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new ye;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xs=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ya=class extends Xs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ta=new U,xc=new Kc,_c=new Kc,yc=new Kc,qs=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),c=ta);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),xc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),_c.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),yc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),_c.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),yc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(xc.calc(l),_c.calc(l),yc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function jf(i,t){let e=1-i;return e*e*t}function Qf(i,t){return 2*(1-i)*i*t}function tp(i,t){return i*i*t}function Fr(i,t,e,n){return jf(i,t)+Qf(i,e)+tp(i,n)}function ep(i,t){let e=1-i;return e*e*e*t}function np(i,t){let e=1-i;return 3*e*e*i*t}function ip(i,t){return 3*(1-i)*i*i*t}function sp(i,t){return i*i*i*t}function Br(i,t,e,n,s){return ep(i,t)+np(i,e)+ip(i,n)+sp(i,s)}var Qr=class extends ln{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends ln{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends ln{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends ln{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends ln{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},li=class extends ln{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y),Fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lu(a,l.x,c.x,h.x,u.x),lu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:qs,CubicBezierCurve:Qr,CubicBezierCurve3:va,EllipseCurve:Xs,LineCurve:to,LineCurve3:Ma,QuadraticBezierCurve:eo,QuadraticBezierCurve3:li,SplineCurve:no}),Sa=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},io=class extends Sa{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new to(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new eo(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Xs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},In=class extends io{constructor(t){super(t),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new io().fromJSON(s))}return this}};function rp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=od(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return so(r,o,e,a,l,c,0),o}function od(i,t,e,n,s){let r;if(s===Mp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=cu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=cu(o/n|0,i[o],i[o+1],r);return r&&Ys(r,r.next)&&(oo(r),r=r.next),r}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ys(e,e.next)||Ae(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function so(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ap(i,n,s,r):op(i)){t.push(l.i,i.i,c.i),oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lp(Qi(i),t),so(i,t,e,n,s,r,2)):o===2&&cp(i,t,e,n,s,r):so(Qi(i),t,e,n,s,r,1);break}}}function op(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Dr(s,a,r,l,o,c,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ap(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),p=Ec(d,g,t,e,n),w=Ec(y,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=p&&v&&v.z<=w;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Dr(a,h,l,u,c,f,S.x,S.y)&&Ae(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Dr(a,h,l,u,c,f,v.x,v.y)&&Ae(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Dr(a,h,l,u,c,f,S.x,S.y)&&Ae(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Dr(a,h,l,u,c,f,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ys(n,s)&&ld(n,e,e.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i,e.i,s.i),oo(e),oo(e.next),e=i=s),e=e.next}while(e!==i);return Qi(e)}function cp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_p(o,a)){let l=cd(o,a);o=Qi(o,o.next),l=Qi(l,l.next),so(o,t,e,n,s,r,0),so(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=od(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xp(c))}s.sort(up);for(let r=0;r<s.length;r++)e=dp(s[r],e);return e}function up(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dp(i,t){let e=fp(i,t);if(!e)return t;let n=cd(e,i);return Qi(n,n.next),Qi(e,e.next)}function fp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ys(i,e))return e;do{if(Ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ad(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ro(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&pp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function pp(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function mp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ec(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gp(s)}function gp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ec(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ad(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Dr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ad(i,t,e,n,s,r,o,a)}function _p(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yp(i,t)&&(ro(i,t)&&ro(t,i)&&vp(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||Ys(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ys(i,t){return i.x===t.x&&i.y===t.y}function ld(i,t,e,n){let s=na(Ae(i,t,e)),r=na(Ae(i,t,n)),o=na(Ae(e,n,i)),a=na(Ae(e,n,t));return!!(s!==r&&o!==a||s===0&&ea(i,e,t)||r===0&&ea(i,n,t)||o===0&&ea(e,i,n)||a===0&&ea(e,t,n))}function ea(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function na(i){return i>0?1:i<0?-1:0}function yp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ld(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function vp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cd(i,t){let e=Ac(i.i,i.x,i.y),n=Ac(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cu(i,t,e,n){let s=Ac(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cc=class{static triangulate(t,e,n=2){return rp(t,e,n)}},kn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hu(t),uu(n,t);let o=t.length;e.forEach(hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,uu(n,e[l]);let a=Cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ci=class i extends Ce{constructor(t=new In([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:bp,S,v=!1,L,A,R,P;p&&(S=p.getSpacedPoints(h),v=!0,f=!1,L=p.computeFrenetFrames(h,!1),A=new U,R=new U,P=new U),f||(m=0,d=0,g=0,y=0);let x=a.extractPoints(c),_=x.shape,E=x.holes;if(!kn.isClockWise(_)){_=_.reverse();for(let nt=0,it=E.length;nt<it;nt++){let at=E[nt];kn.isClockWise(at)&&(E[nt]=at.reverse())}}function B(nt){let at=10000000000000001e-36,Q=nt[0];for(let ct=1;ct<=nt.length;ct++){let J=ct%nt.length,ht=nt[J],Ut=ht.x-Q.x,Yt=ht.y-Q.y,C=Ut*Ut+Yt*Yt,M=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(Q.x),Math.abs(Q.y)),W=at*M*M;if(C<=W){nt.splice(J,1),ct--;continue}Q=ht}}B(_),E.forEach(B);let G=E.length,F=_;for(let nt=0;nt<G;nt++){let it=E[nt];_=_.concat(it)}function O(nt,it,at){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(it,at)}let X=_.length;function V(nt,it,at){let Q,ct,J,ht=nt.x-it.x,Ut=nt.y-it.y,Yt=at.x-nt.x,C=at.y-nt.y,M=ht*ht+Ut*Ut,W=ht*C-Ut*Yt;if(Math.abs(W)>Number.EPSILON){let K=Math.sqrt(M),tt=Math.sqrt(Yt*Yt+C*C),rt=it.x-Ut/K,Vt=it.y+ht/K,At=at.x-C/tt,zt=at.y+Yt/tt,kt=((At-rt)*C-(zt-Vt)*Yt)/(ht*C-Ut*Yt);Q=rt+ht*kt-nt.x,ct=Vt+Ut*kt-nt.y;let vt=Q*Q+ct*ct;if(vt<=2)return new Ct(Q,ct);J=Math.sqrt(vt/2)}else{let K=!1;ht>Number.EPSILON?Yt>Number.EPSILON&&(K=!0):ht<-Number.EPSILON?Yt<-Number.EPSILON&&(K=!0):Math.sign(Ut)===Math.sign(C)&&(K=!0),K?(Q=-Ut,ct=ht,J=Math.sqrt(M)):(Q=ht,ct=Ut,J=Math.sqrt(M/2))}return new Ct(Q/J,ct/J)}let ut=[];for(let nt=0,it=F.length,at=it-1,Q=nt+1;nt<it;nt++,at++,Q++)at===it&&(at=0),Q===it&&(Q=0),ut[nt]=V(F[nt],F[at],F[Q]);let gt=[],ft,Lt=ut.concat();for(let nt=0,it=G;nt<it;nt++){let at=E[nt];ft=[];for(let Q=0,ct=at.length,J=ct-1,ht=Q+1;Q<ct;Q++,J++,ht++)J===ct&&(J=0),ht===ct&&(ht=0),ft[Q]=V(at[Q],at[J],at[ht]);gt.push(ft),Lt=Lt.concat(ft)}let xt;if(m===0)xt=kn.triangulateShape(F,E);else{let nt=[],it=[];for(let at=0;at<m;at++){let Q=at/m,ct=d*Math.cos(Q*Math.PI/2),J=g*Math.sin(Q*Math.PI/2)+y;for(let ht=0,Ut=F.length;ht<Ut;ht++){let Yt=O(F[ht],ut[ht],J);It(Yt.x,Yt.y,-ct),Q===0&&nt.push(Yt)}for(let ht=0,Ut=G;ht<Ut;ht++){let Yt=E[ht];ft=gt[ht];let C=[];for(let M=0,W=Yt.length;M<W;M++){let K=O(Yt[M],ft[M],J);It(K.x,K.y,-ct),Q===0&&C.push(K)}Q===0&&it.push(C)}}xt=kn.triangulateShape(nt,it)}let $t=xt.length,Xt=g+y;for(let nt=0;nt<X;nt++){let it=f?O(_[nt],Lt[nt],Xt):_[nt];v?(R.copy(L.normals[0]).multiplyScalar(it.x),A.copy(L.binormals[0]).multiplyScalar(it.y),P.copy(S[0]).add(R).add(A),It(P.x,P.y,P.z)):It(it.x,it.y,0)}for(let nt=1;nt<=h;nt++)for(let it=0;it<X;it++){let at=f?O(_[it],Lt[it],Xt):_[it];v?(R.copy(L.normals[nt]).multiplyScalar(at.x),A.copy(L.binormals[nt]).multiplyScalar(at.y),P.copy(S[nt]).add(R).add(A),It(P.x,P.y,P.z)):It(at.x,at.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let it=nt/m,at=d*Math.cos(it*Math.PI/2),Q=g*Math.sin(it*Math.PI/2)+y;for(let ct=0,J=F.length;ct<J;ct++){let ht=O(F[ct],ut[ct],Q);It(ht.x,ht.y,u+at)}for(let ct=0,J=E.length;ct<J;ct++){let ht=E[ct];ft=gt[ct];for(let Ut=0,Yt=ht.length;Ut<Yt;Ut++){let C=O(ht[Ut],ft[Ut],Q);v?It(C.x,C.y+S[h-1].y,S[h-1].x+at):It(C.x,C.y,u+at)}}}et(),dt();function et(){let nt=s.length/3;if(f){let it=0,at=X*it;for(let Q=0;Q<$t;Q++){let ct=xt[Q];Ft(ct[2]+at,ct[1]+at,ct[0]+at)}it=h+m*2,at=X*it;for(let Q=0;Q<$t;Q++){let ct=xt[Q];Ft(ct[0]+at,ct[1]+at,ct[2]+at)}}else{for(let it=0;it<$t;it++){let at=xt[it];Ft(at[2],at[1],at[0])}for(let it=0;it<$t;it++){let at=xt[it];Ft(at[0]+X*h,at[1]+X*h,at[2]+X*h)}}n.addGroup(nt,s.length/3-nt,0)}function dt(){let nt=s.length/3,it=0;St(F,it),it+=F.length;for(let at=0,Q=E.length;at<Q;at++){let ct=E[at];St(ct,it),it+=ct.length}n.addGroup(nt,s.length/3-nt,1)}function St(nt,it){let at=nt.length;for(;--at>=0;){let Q=at,ct=at-1;ct<0&&(ct=nt.length-1);for(let J=0,ht=h+m*2;J<ht;J++){let Ut=X*J,Yt=X*(J+1),C=it+Q+Ut,M=it+ct+Ut,W=it+ct+Yt,K=it+Q+Yt;st(C,M,W,K)}}}function It(nt,it,at){l.push(nt),l.push(it),l.push(at)}function Ft(nt,it,at){Et(nt),Et(it),Et(at);let Q=s.length/3,ct=w.generateTopUV(n,s,Q-3,Q-2,Q-1);I(ct[0]),I(ct[1]),I(ct[2])}function st(nt,it,at,Q){Et(nt),Et(it),Et(Q),Et(it),Et(at),Et(Q);let ct=s.length/3,J=w.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);I(J[0]),I(J[1]),I(J[3]),I(J[1]),I(J[2]),I(J[3])}function Et(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function I(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ba[s.type]().fromJSON(s)),new i(n,t.options)}},bp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-u),new Ct(f,1-g),new Ct(y,1-p)]:[new Ct(a,1-l),new Ct(h,1-u),new Ct(d,1-g),new Ct(m,1-p)]}};function Sp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ao=class i extends _a{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Pn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let w=p*f-o;for(let S=0;S<c;S++){let v=S*u-r;g.push(v,-w,0),y.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let S=w+c*p,v=w+c*(p+1),L=w+1+c*(p+1),A=w+1+c*p;d.push(S,v,A),d.push(v,L,A)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ts=class i extends Ce{constructor(t=new In([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;kn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let w=g[m];kn.isClockWise(w)===!0&&(g[m]=w.reverse())}let y=kn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let w=g[m];d=d.concat(w)}for(let m=0,p=d.length;m<p;m++){let w=d[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,p=y.length;m<p;m++){let w=y[m],S=w[0]+u,v=w[1]+u,L=w[2]+u;n.push(S,v,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return wp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function wp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ii=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let w=[],S=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(A+v,1-S),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let S=h[p][w+1],v=h[p][w],L=h[p+1][w],A=h[p+1][w+1];(p!==0||o>0)&&d.push(S,v,A),(p!==n-1||l<Math.PI)&&d.push(v,L,A)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cn=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,w=(s+1)*d+g;o.push(y,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Pi=class i extends Ce{constructor(t=new li(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Ct,h=new U,u=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function y(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),w(),p()}function m(S){h=t.getPointAt(S/e,h);let v=o.normals[S],L=o.binormals[S];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,P=Math.sin(R),x=-Math.cos(R);l.x=x*v.x+P*L.x,l.y=x*v.y+P*L.y,l.z=x*v.z+P*L.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let L=(s+1)*(S-1)+(v-1),A=(s+1)*S+(v-1),R=(s+1)*S+v,P=(s+1)*(S-1)+v;g.push(L,A,P),g.push(A,R,P)}}function w(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var lo=class extends Wn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new se(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ge=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wa=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ia(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sc:r=t,a=2*e-n;break;case wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:o=t,l=2*n-e;break;case wc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,w=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+w*o[c+L]+S*o[l+L]+v*o[u+L];return r}},Aa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ca=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Tp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=ca;var Li=class extends hn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Or;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="color";var Ia=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},co=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends hn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Or;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="vector";var ra={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Da=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hd=new Da,Zs=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=new WeakMap,Ua=class extends Zs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ra.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ls.get(o);u===void 0&&(u=[],Ls.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Bs("img");function l(){h(),e&&e(this);let u=Ls.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ls.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ra.remove(`image:${t}`);let f=Ls.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Ls.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ra.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var ho=class extends Zs{constructor(t){super(t)}load(t,e,n,s){let r=new Ye,o=new Ua(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Js=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ns=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vc=new ye,du=new U,fu=new U,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fu),e.updateMatrixWorld(),vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var pu=new ye,Lr=new U,Mc=new U,Rc=class extends Na{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Lr),Mc.copy(n.position),Mc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mc),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,n.coordinateSystem,n.reversedDepth)}},$s=class extends Js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hi=class extends Xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends Na{constructor(){super(new hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ui=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fa=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var jc="\\[\\]\\.:\\/",Ep=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",Ap="[^"+jc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Qc),Rp=/(WCOD+)?/.source.replace("WCOD",Ap),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),Lp=new RegExp("^"+Cp+Rp+Ip+Pp+"$"),Dp=["material","materials","bones","map"],Pc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(t){let e=Lp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Pc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);function th(i,t,e,n){let s=Up(n);switch(e){case Hc:return i*t;case Ka:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case Gc:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bl:case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Al:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case Ln:case Oc:return{byteLength:1,components:1};case Ks:case zc:case js:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Ni:case Za:case Dn:return{byteLength:4,components:1};case kc:case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ud(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,Om=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,_0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:kp,alphahash_pars_fragment:Vp,alphamap_fragment:Hp,alphamap_pars_fragment:Gp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:$p,beginnormal_vertex:Kp,bsdfs:jp,iridescence_fragment:Qp,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:om,color_pars_vertex:am,color_vertex:lm,common:cm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:dm,displacementmap_vertex:fm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:_m,envmap_common_pars_fragment:ym,envmap_pars_fragment:vm,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:bm,fog_vertex:Sm,fog_pars_vertex:wm,fog_fragment:Tm,fog_pars_fragment:Em,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Cm,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Im,lights_pars_begin:Pm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Um,lights_phong_fragment:Nm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Bm,lights_physical_pars_fragment:Om,lights_fragment_begin:zm,lights_fragment_maps:km,lights_fragment_end:Vm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Km,morphinstance_vertex:jm,morphcolor_vertex:Qm,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:dg,opaque_fragment:fg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:_g,roughnessmap_fragment:yg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:bg,shadowmap_vertex:Sg,shadowmask_pars_fragment:wg,skinbase_vertex:Tg,skinning_pars_vertex:Eg,skinning_vertex:Ag,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Ig,tonemapping_fragment:Pg,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ug,uv_pars_fragment:Ng,uv_pars_vertex:Fg,uv_vertex:Bg,worldpos_vertex:Og,background_vert:zg,background_frag:kg,backgroundCube_vert:Vg,backgroundCube_frag:Hg,cube_vert:Gg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:o0,meshphong_vert:a0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:_0},Nt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},qn={basic:{uniforms:Ze([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Ze([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new se(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Ze([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Ze([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Ze([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new se(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Ze([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Ze([Nt.points,Nt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Ze([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Ze([Nt.common,Nt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Ze([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Ze([Nt.sprite,Nt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Ze([Nt.common,Nt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Ze([Nt.lights,Nt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};qn.physical={uniforms:Ze([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Rl={r:0,b:0,g:0},as=new Rn,y0=new ye;function v0(i,t,e,n,s,r,o){let a=new se(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function y(S){let v=!1,L=g(S);L===null?p(a,l):L&&L.isColor&&(p(L,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,v){let L=g(v);L&&(L.isCubeTexture||L.mapping===fo)?(h===void 0&&(h=new Re(new xn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:os(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(v.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(as)),h.material.toneMapped=ue.getTransfer(L.colorSpace)!==_e,(u!==L||f!==L.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,f=L.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Re(new Pn(2,2),new He({name:"BackgroundMaterial",uniforms:os(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ue.getTransfer(L.colorSpace)!==_e,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||f!==L.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,f=L.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(Rl,$c(i)),n.buffers.color.setClear(Rl.r,Rl.g,Rl.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:y,addToRenderList:m,dispose:w}}function M0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,E,N,B,G){let F=!1,O=u(B,N,E);r!==O&&(r=O,c(r.object)),F=d(_,B,N,G),F&&g(_,B,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(_,E,N,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,E,N){let B=N.wireframe===!0,G=n[_.id];G===void 0&&(G={},n[_.id]=G);let F=G[E.id];F===void 0&&(F={},G[E.id]=F);let O=F[B];return O===void 0&&(O=f(l()),F[B]=O),O}function f(_){let E=[],N=[],B=[];for(let G=0;G<e;G++)E[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:B,object:_,attributes:{},index:null}}function d(_,E,N,B){let G=r.attributes,F=E.attributes,O=0,X=N.getAttributes();for(let V in X)if(X[V].location>=0){let gt=G[V],ft=F[V];if(ft===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),gt===void 0||gt.attribute!==ft||ft&&gt.data!==ft.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function g(_,E,N,B){let G={},F=E.attributes,O=0,X=N.getAttributes();for(let V in X)if(X[V].location>=0){let gt=F[V];gt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(gt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(gt=_.instanceColor));let ft={};ft.attribute=gt,gt&&gt.data&&(ft.data=gt.data),G[V]=ft,O++}r.attributes=G,r.attributesNum=O,r.index=B}function y(){let _=r.newAttributes;for(let E=0,N=_.length;E<N;E++)_[E]=0}function m(_){p(_,0)}function p(_,E){let N=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;N[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),G[_]!==E&&(i.vertexAttribDivisor(_,E),G[_]=E)}function w(){let _=r.newAttributes,E=r.enabledAttributes;for(let N=0,B=E.length;N<B;N++)E[N]!==_[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function S(_,E,N,B,G,F,O){O===!0?i.vertexAttribIPointer(_,E,N,G,F):i.vertexAttribPointer(_,E,N,B,G,F)}function v(_,E,N,B){y();let G=B.attributes,F=N.getAttributes(),O=E.defaultAttributeValues;for(let X in F){let V=F[X];if(V.location>=0){let ut=G[X];if(ut===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),ut!==void 0){let gt=ut.normalized,ft=ut.itemSize,Lt=t.get(ut);if(Lt===void 0)continue;let xt=Lt.buffer,$t=Lt.type,Xt=Lt.bytesPerElement,et=$t===i.INT||$t===i.UNSIGNED_INT||ut.gpuType===Za;if(ut.isInterleavedBufferAttribute){let dt=ut.data,St=dt.stride,It=ut.offset;if(dt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<V.locationSize;Ft++)p(V.location+Ft,dt.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ft=0;Ft<V.locationSize;Ft++)m(V.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Ft=0;Ft<V.locationSize;Ft++)S(V.location+Ft,ft/V.locationSize,$t,gt,St*Xt,(It+ft/V.locationSize*Ft)*Xt,et)}else{if(ut.isInstancedBufferAttribute){for(let dt=0;dt<V.locationSize;dt++)p(V.location+dt,ut.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let dt=0;dt<V.locationSize;dt++)m(V.location+dt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let dt=0;dt<V.locationSize;dt++)S(V.location+dt,ft/V.locationSize,$t,gt,ft*Xt,ft/V.locationSize*dt*Xt,et)}}else if(O!==void 0){let gt=O[X];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(V.location,gt);break;case 3:i.vertexAttrib3fv(V.location,gt);break;case 4:i.vertexAttrib4fv(V.location,gt);break;default:i.vertexAttrib1fv(V.location,gt)}}}}w()}function L(){P();for(let _ in n){let E=n[_];for(let N in E){let B=E[N];for(let G in B)h(B[G].object),delete B[G];delete E[N]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let N in E){let B=E[N];for(let G in B)h(B[G].object),delete B[G];delete E[N]}delete n[_.id]}function R(_){for(let E in n){let N=n[E];if(N[_.id]===void 0)continue;let B=N[_.id];for(let G in B)h(B[G].object),delete B[G];delete N[_.id]}}function P(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function b0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function S0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==_n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Dn&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:L,maxSamples:A}}function w0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,S=w*4,v=p.clippingState||null;l.value=v,v=h(g,f,S,d);for(let L=0;L!==S;++L)v[L]=e[L];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==y;++S,v+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function T0(i){let t=new WeakMap;function e(o,a){return a===Xa?o.mapping=is:a===qa&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xa||a===qa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ga(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nr=4,ud=[.125,.215,.35,.446,.526,.582],hs=20,eh=new hi,dd=new se,nh=null,ih=0,sh=0,rh=!1,cs=(1+Math.sqrt(5))/2,er=1/cs,fd=[new U(-cs,er,0),new U(cs,er,0),new U(-er,0,cs),new U(er,0,cs),new U(0,cs,-er),new U(0,cs,er),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],E0=new U,Ll=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=E0}=r;nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nh,ih,sh),this._renderer.xr.enabled=rh,t.scissorTest=!1,Il(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:js,format:_n,colorSpace:$i,depthBuffer:!1},s=pd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(r)),this._blurMaterial=C0(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,eh)}_sceneToCubeUV(t,e,n,s,r){let l=new je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(dd),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new ve({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Re(new xn,y),p=!1,w=t.background;w?w.isColor&&(y.color.copy(w),t.background=null,p=!0):(y.color.copy(dd),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let L=this._cubeSize;Il(s,v*L,S>2?L:0,L,L),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Il(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,eh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fd[(s-r-1)%fd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Re(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let p=[],w=0;for(let R=0;R<hs;++R){let P=R/y,x=Math.exp(-P*P/2);p.push(x),R===0?w+=x:R<m&&(w+=2*x)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let v=this._sizeLods[s],L=3*v*(s>S-nr?s-S+nr:0),A=4*(this._cubeSize-v);Il(e,L,A,3*v,2*v),l.setRenderTarget(e),l.render(u,eh)}};function A0(i){let t=[],e=[],n=[],s=i,r=i-nr+1+ud.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-nr?l=ud[o-i+nr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,w=new Float32Array(y*g*d),S=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,P=A>2?0:-1,x=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];w.set(x,y*g*A),S.set(f,m*g*A);let _=[A,A,A,A,A,A];v.set(_,p*g*A)}let L=new Ce;L.setAttribute("position",new Ve(w,y)),L.setAttribute("uv",new Ve(S,m)),L.setAttribute("faceIndex",new Ve(v,p)),t.push(L),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pd(i,t,e){let n=new Hn(i,t,e);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Il(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C0(i,t,e){let n=new Float32Array(hs),s=new U(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mh(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function md(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function gd(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function R0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xa||l===qa,h=l===is||l===ss;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ll(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ll(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let w=d.array;y=d.version;for(let S=0,v=w.length;S<v;S+=3){let L=w[S+0],A=w[S+1],R=w[S+2];f.push(L,A,A,R,R,L)}}else if(g!==void 0){let w=g.array;y=g.version;for(let S=0,v=w.length/3-1;S<v;S+=3){let L=S+0,A=S+1,R=S+2;f.push(L,A,A,R,R,L)}}else return;let m=new(Jc(f)?Wr:Gr)(f,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function L0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*y[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*L*4*u),R=new Vr(A,v,L,u);R.type=Dn,R.needsUpdate=!0;let P=S*4;for(let _=0;_<u;_++){let E=m[_],N=p[_],B=w[_],G=v*L*4*_;for(let F=0;F<E.count;F++){let O=F*P;d===!0&&(s.fromBufferAttribute(E,F),A[G+O+0]=s.x,A[G+O+1]=s.y,A[G+O+2]=s.z,A[G+O+3]=0),g===!0&&(s.fromBufferAttribute(N,F),A[G+O+4]=s.x,A[G+O+5]=s.y,A[G+O+6]=s.z,A[G+O+7]=0),y===!0&&(s.fromBufferAttribute(B,F),A[G+O+8]=s.x,A[G+O+9]=s.y,A[G+O+10]=s.z,A[G+O+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Ct(v,L)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function N0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Nd=new Ye,xd=new $r(1,1),Fd=new Vr,Bd=new fa,Od=new qr,_d=[],yd=[],vd=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dl(i,t){let e=yd[t];e===void 0&&(e=new Int32Array(t),yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function k0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),Ue(e,n)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Md.set(n),i.uniformMatrix3fv(this.addr,!1,Md),Ue(e,n)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),Ue(e,n)}}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xd.compareFunction=qc,r=xd):r=Nd,e.setTexture2D(t||r,s)}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bd,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Od,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fd,s)}function ex(i){switch(i){case 5126:return F0;case 35664:return B0;case 35665:return O0;case 35666:return z0;case 35674:return k0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(i,t){i.uniform1fv(this.addr,t)}function ix(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function sx(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function rx(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ax(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lx(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cx(i,t){i.uniform1iv(this.addr,t)}function hx(i,t){i.uniform2iv(this.addr,t)}function ux(i,t){i.uniform3iv(this.addr,t)}function dx(i,t){i.uniform4iv(this.addr,t)}function fx(i,t){i.uniform1uiv(this.addr,t)}function px(i,t){i.uniform2uiv(this.addr,t)}function mx(i,t){i.uniform3uiv(this.addr,t)}function gx(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nd,r[o])}function _x(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bd,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Od,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return vx}}var ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mx(e.type)}},ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Sd(i,t){i.seq.push(t),i.map[t.id]=t}function bx(i,t,e){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),o=oh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sd(e,c===void 0?new ah(a,i,t):new lh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ch(a),Sd(e,u)),e=u}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function wd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sx=37297,wx=0;function Tx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Td=new ne;function Ex(i){ue._getMatrix(Td,ue.workingColorSpace,i);let t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Tx(i.getShaderSource(t),a)}else return r}function Ax(i,t){let e=Ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cx(i,t){let e;switch(t){case Bu:e="Linear";break;case Ou:e="Reinhard";break;case zu:e="Cineon";break;case ku:e="ACESFilmic";break;case Hu:e="AgX";break;case Gu:e="Neutral";break;case Vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new U;function Rx(){ue.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Px(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yo(i){return i!==""}function Ad(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(Dx,Nx)}var Ux=new Map;function Nx(i,t){let e=oe[t];if(e===void 0){let n=Ux.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hh(e)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(Fx,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Id(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ox(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ba?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ss&&(t="ENVMAP_MODE_REFRACTION"),t}function Vx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fc:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case Fu:t="ENVMAP_BLENDING_ADD";break}return t}function Hx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Gx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ox(e),c=zx(e),h=kx(e),u=Vx(e),f=Hx(e),d=Ix(e),g=Px(r),y=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yo).join(`
`),p.length>0&&(p+=`
`)):(m=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),p=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?oe.tonemapping_pars_fragment:"",e.toneMapping!==fi?Cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Ax("linearToOutputTexel",e.outputColorSpace),Rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=hh(o),o=Ad(o,e),o=Cd(o,e),a=hh(a),a=Ad(a,e),a=Cd(a,e),o=Rd(o),a=Rd(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=w+m+o,v=w+p+a,L=wd(s,s.VERTEX_SHADER,S),A=wd(s,s.FRAGMENT_SHADER,v);s.attachShader(y,L),s.attachShader(y,A),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",B=s.getShaderInfoLog(L)||"",G=s.getShaderInfoLog(A)||"",F=N.trim(),O=B.trim(),X=G.trim(),V=!0,ut=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,L,A);else{let gt=Ed(s,L,"vertex"),ft=Ed(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+gt+`
`+ft)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||X==="")&&(ut=!1);ut&&(E.diagnostics={runnable:V,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(L),s.deleteShader(A),P=new ir(s,y),x=Lx(s,y)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,Sx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=A,this}var Wx=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dh(t),e.set(t,n)),n}},dh=class{constructor(t){this.id=Wx++,this.code=t,this.usedTimes=0}};function Xx(i,t,e,n,s,r,o){let a=new Hr,l=new uh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,_,E,N,B){let G=N.fog,F=B.geometry,O=x.isMeshStandardMaterial?N.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),V=X&&X.mapping===fo?X.image.height:null,ut=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ft=gt!==void 0?gt.length:0,Lt=0;F.morphAttributes.position!==void 0&&(Lt=1),F.morphAttributes.normal!==void 0&&(Lt=2),F.morphAttributes.color!==void 0&&(Lt=3);let xt,$t,Xt,et;if(ut){let he=qn[ut];xt=he.vertexShader,$t=he.fragmentShader}else xt=x.vertexShader,$t=x.fragmentShader,l.update(x),Xt=l.getVertexShaderID(x),et=l.getFragmentShaderID(x);let dt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),It=B.isInstancedMesh===!0,Ft=B.isBatchedMesh===!0,st=!!x.map,Et=!!x.matcap,I=!!X,nt=!!x.aoMap,it=!!x.lightMap,at=!!x.bumpMap,Q=!!x.normalMap,ct=!!x.displacementMap,J=!!x.emissiveMap,ht=!!x.metalnessMap,Ut=!!x.roughnessMap,Yt=x.anisotropy>0,C=x.clearcoat>0,M=x.dispersion>0,W=x.iridescence>0,K=x.sheen>0,tt=x.transmission>0,rt=Yt&&!!x.anisotropyMap,Vt=C&&!!x.clearcoatMap,At=C&&!!x.clearcoatNormalMap,zt=C&&!!x.clearcoatRoughnessMap,kt=W&&!!x.iridescenceMap,vt=W&&!!x.iridescenceThicknessMap,Dt=K&&!!x.sheenColorMap,Z=K&&!!x.sheenRoughnessMap,_t=!!x.specularMap,yt=!!x.specularColorMap,Jt=!!x.specularIntensityMap,k=tt&&!!x.transmissionMap,bt=tt&&!!x.thicknessMap,Pt=!!x.gradientMap,Bt=!!x.alphaMap,wt=x.alphaTest>0,mt=!!x.alphaHash,Gt=!!x.extensions,ee=fi;x.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ee=i.toneMapping);let fe={shaderID:ut,shaderType:x.type,shaderName:x.name,vertexShader:xt,fragmentShader:$t,defines:x.defines,customVertexShaderID:Xt,customFragmentShaderID:et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ft,batchingColor:Ft&&B._colorsTexture!==null,instancing:It,instancingColor:It&&B.instanceColor!==null,instancingMorph:It&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:$i,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:Et,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:V,aoMap:nt,lightMap:it,bumpMap:at,normalMap:Q,displacementMap:f&&ct,emissiveMap:J,normalMapObjectSpace:Q&&x.normalMapType===Yu,normalMapTangentSpace:Q&&x.normalMapType===Xc,metalnessMap:ht,roughnessMap:Ut,anisotropy:Yt,anisotropyMap:rt,clearcoat:C,clearcoatMap:Vt,clearcoatNormalMap:At,clearcoatRoughnessMap:zt,dispersion:M,iridescence:W,iridescenceMap:kt,iridescenceThicknessMap:vt,sheen:K,sheenColorMap:Dt,sheenRoughnessMap:Z,specularMap:_t,specularColorMap:yt,specularIntensityMap:Jt,transmission:tt,transmissionMap:k,thicknessMap:bt,gradientMap:Pt,opaque:x.transparent===!1&&x.blending===Zi&&x.alphaToCoverage===!1,alphaMap:Bt,alphaTest:wt,alphaHash:mt,combine:x.combine,mapUv:st&&y(x.map.channel),aoMapUv:nt&&y(x.aoMap.channel),lightMapUv:it&&y(x.lightMap.channel),bumpMapUv:at&&y(x.bumpMap.channel),normalMapUv:Q&&y(x.normalMap.channel),displacementMapUv:ct&&y(x.displacementMap.channel),emissiveMapUv:J&&y(x.emissiveMap.channel),metalnessMapUv:ht&&y(x.metalnessMap.channel),roughnessMapUv:Ut&&y(x.roughnessMap.channel),anisotropyMapUv:rt&&y(x.anisotropyMap.channel),clearcoatMapUv:Vt&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:At&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&y(x.sheenRoughnessMap.channel),specularMapUv:_t&&y(x.specularMap.channel),specularColorMapUv:yt&&y(x.specularColorMap.channel),specularIntensityMapUv:Jt&&y(x.specularIntensityMap.channel),transmissionMapUv:k&&y(x.transmissionMap.channel),thicknessMapUv:bt&&y(x.thicknessMap.channel),alphaMapUv:Bt&&y(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Q||Yt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(st||Bt),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Lt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:J&&x.emissiveMap.isVideoTexture===!0&&ue.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)_.push(E),_.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(w(_,x),S(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function w(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function S(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){let _=g[x.type],E;if(_){let N=qn[_];E=sd.clone(N.uniforms)}else E=x.uniforms;return E}function L(x,_){let E;for(let N=0,B=h.length;N<B;N++){let G=h[N];if(G.cacheKey===_){E=G,++E.usedTimes;break}}return E===void 0&&(E=new Gx(i,_,x,r),h.push(E)),E}function A(x){if(--x.usedTimes===0){let _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function R(x){l.remove(x)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function qx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ld(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,y,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Yx),n.length>1&&n.sort(f||Pd),s.length>1&&s.sort(f||Pd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Zx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ld,i.set(n,[o])):s>=r.length?(o=new Ld,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new se};break;case"SpotLight":e={position:new U,direction:new U,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function $x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kx=0;function jx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qx(i){let t=new Jx,e=$x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ye,o=new ye;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,w=0,S=0,v=0,L=0,A=0,R=0;c.sort(jx);for(let x=0,_=c.length;x<_;x++){let E=c[x],N=E.color,B=E.intensity,G=E.distance,F=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(E.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(E.sh.coefficients[O],B);R++}else if(E.isDirectionalLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let X=E.shadow,V=e.get(E);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=E.shadow.matrix,w++}n.directional[d]=O,d++}else if(E.isSpotLight){let O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(N).multiplyScalar(B),O.distance=G,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[y]=O;let X=E.shadow;if(E.map&&(n.spotLightMap[L]=E.map,L++,X.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[y]=X.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=F,v++}y++}else if(E.isRectAreaLight){let O=t.get(E);O.color.copy(N).multiplyScalar(B),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=O,m++}else if(E.isPointLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let X=E.shadow,V=e.get(E);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=E.shadow.matrix,S++}n.point[g]=O,g++}else if(E.isHemisphereLight){let O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(B),O.groundColor.copy(E.groundColor).multiplyScalar(B),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==v||P.numSpotMaps!==L||P.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=d,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=v,P.numSpotMaps=L,P.numLightProbes=R,n.version=Kx++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let S=c[p];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Dd(i){let t=new Qx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function t_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dd(i),t.set(s,[a])):r>=o.length?(a=new Dd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`;function i_(i,t,e){let n=new Ws,s=new Ct,r=new Ct,o=new xe,a=new wa({depthPacking:qu}),l=new Ta,c={},h=e.maxTextureSize,u={[ri]:tn,[tn]:ri,[nn]:nn},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let p=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let x=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(di),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==Xn&&this.type===Xn,G=p===Xn&&this.type!==Xn;for(let F=0,O=A.length;F<O;F++){let X=A[F],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ut=V.getFrameExtents();if(s.multiply(ut),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,V.mapSize.y=r.y)),V.map===null||B===!0||G===!0){let ft=this.type!==Xn?{minFilter:en,magFilter:en}:{};V.map!==null&&V.map.dispose(),V.map=new Hn(s.x,s.y,ft),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let gt=V.getViewportCount();for(let ft=0;ft<gt;ft++){let Lt=V.getViewport(ft);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),N.viewport(o),V.updateMatrices(X,ft),n=V.getFrustum(),v(R,P,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===Xn&&w(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,_,E)};function w(A,R){let P=t.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,y,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,d,y,null)}function S(A,R,P,x){let _=null,E=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)_=E;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=_.uuid,B=R.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let F=G[B];F===void 0&&(F=_.clone(),G[B]=F,R.addEventListener("dispose",L)),_=F}if(_.visible=R.visible,_.wireframe=R.wireframe,x===Xn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=i.properties.get(_);N.light=P}return _}function v(A,R,P,x,_){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let B=t.update(A),G=A.material;if(Array.isArray(G)){let F=B.groups;for(let O=0,X=F.length;O<X;O++){let V=F[O],ut=G[V.materialIndex];if(ut&&ut.visible){let gt=S(A,ut,x,_);A.onBeforeShadow(i,A,R,P,B,gt,V),i.renderBufferDirect(P,null,B,gt,A,V),A.onAfterShadow(i,A,R,P,B,gt,V)}}}else if(G.visible){let F=S(A,G,x,_);A.onBeforeShadow(i,A,R,P,B,F,null),i.renderBufferDirect(P,null,B,F,A,null),A.onAfterShadow(i,A,R,P,B,F,null)}}let N=A.children;for(let B=0,G=N.length;B<G;B++)v(N[B],R,P,x,_)}function L(A){A.target.removeEventListener("dispose",L);for(let P in c){let x=c[P],_=A.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var s_={[Oa]:za,[ka]:Ga,[Va]:Wa,[Ji]:Ha,[za]:Oa,[Ga]:ka,[Wa]:Va,[Ha]:Ji};function r_(i,t){function e(){let k=!1,bt=new xe,Pt=null,Bt=new xe(0,0,0,0);return{setMask:function(wt){Pt!==wt&&!k&&(i.colorMask(wt,wt,wt,wt),Pt=wt)},setLocked:function(wt){k=wt},setClear:function(wt,mt,Gt,ee,fe){fe===!0&&(wt*=ee,mt*=ee,Gt*=ee),bt.set(wt,mt,Gt,ee),Bt.equals(bt)===!1&&(i.clearColor(wt,mt,Gt,ee),Bt.copy(bt))},reset:function(){k=!1,Pt=null,Bt.set(-1,0,0,0)}}}function n(){let k=!1,bt=!1,Pt=null,Bt=null,wt=null;return{setReversed:function(mt){if(bt!==mt){let Gt=t.get("EXT_clip_control");mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),bt=mt;let ee=wt;wt=null,this.setClear(ee)}},getReversed:function(){return bt},setTest:function(mt){mt?dt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(mt){Pt!==mt&&!k&&(i.depthMask(mt),Pt=mt)},setFunc:function(mt){if(bt&&(mt=s_[mt]),Bt!==mt){switch(mt){case Oa:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=mt}},setLocked:function(mt){k=mt},setClear:function(mt){wt!==mt&&(bt&&(mt=1-mt),i.clearDepth(mt),wt=mt)},reset:function(){k=!1,Pt=null,Bt=null,wt=null,bt=!1}}}function s(){let k=!1,bt=null,Pt=null,Bt=null,wt=null,mt=null,Gt=null,ee=null,fe=null;return{setTest:function(he){k||(he?dt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(he){bt!==he&&!k&&(i.stencilMask(he),bt=he)},setFunc:function(he,vn,un){(Pt!==he||Bt!==vn||wt!==un)&&(i.stencilFunc(he,vn,un),Pt=he,Bt=vn,wt=un)},setOp:function(he,vn,un){(mt!==he||Gt!==vn||ee!==un)&&(i.stencilOp(he,vn,un),mt=he,Gt=vn,ee=un)},setLocked:function(he){k=he},setClear:function(he){fe!==he&&(i.clearStencil(he),fe=he)},reset:function(){k=!1,bt=null,Pt=null,Bt=null,wt=null,mt=null,Gt=null,ee=null,fe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,w=null,S=null,v=null,L=null,A=null,R=new se(0,0,0),P=0,x=!1,_=null,E=null,N=null,B=null,G=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=X>=2);let ut=null,gt={},ft=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),xt=new xe().fromArray(ft),$t=new xe().fromArray(Lt);function Xt(k,bt,Pt,Bt){let wt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(k,mt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Pt;Gt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(bt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return mt}let et={};et[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Ji),at(!1),Q(Lc),dt(i.CULL_FACE),nt(di);function dt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function St(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function It(k,bt){return u[k]!==bt?(i.bindFramebuffer(k,bt),u[k]=bt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function Ft(k,bt){let Pt=d,Bt=!1;if(k){Pt=f.get(bt),Pt===void 0&&(Pt=[],f.set(bt,Pt));let wt=k.textures;if(Pt.length!==wt.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Gt=wt.length;mt<Gt;mt++)Pt[mt]=i.COLOR_ATTACHMENT0+mt;Pt.length=wt.length,Bt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Pt)}function st(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Et={[Ai]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};Et[vu]=i.MIN,Et[Mu]=i.MAX;let I={[bu]:i.ZERO,[Su]:i.ONE,[wu]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(k,bt,Pt,Bt,wt,mt,Gt,ee,fe,he){if(k===di){y===!0&&(St(i.BLEND),y=!1);return}if(y===!1&&(dt(i.BLEND),y=!0),k!==xu){if(k!==m||he!==x){if((p!==Ai||v!==Ai)&&(i.blendEquation(i.FUNC_ADD),p=Ai,v=Ai),he)switch(k){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,S=null,L=null,A=null,R.set(0,0,0),P=0,m=k,x=he}return}wt=wt||bt,mt=mt||Pt,Gt=Gt||Bt,(bt!==p||wt!==v)&&(i.blendEquationSeparate(Et[bt],Et[wt]),p=bt,v=wt),(Pt!==w||Bt!==S||mt!==L||Gt!==A)&&(i.blendFuncSeparate(I[Pt],I[Bt],I[mt],I[Gt]),w=Pt,S=Bt,L=mt,A=Gt),(ee.equals(R)===!1||fe!==P)&&(i.blendColor(ee.r,ee.g,ee.b,fe),R.copy(ee),P=fe),m=k,x=!1}function it(k,bt){k.side===nn?St(i.CULL_FACE):dt(i.CULL_FACE);let Pt=k.side===tn;bt&&(Pt=!Pt),at(Pt),k.blending===Zi&&k.transparent===!1?nt(di):nt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Bt=k.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),J(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function Q(k){k!==mu?(dt(i.CULL_FACE),k!==E&&(k===Lc?i.cullFace(i.BACK):k===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),E=k}function ct(k){k!==N&&(O&&i.lineWidth(k),N=k)}function J(k,bt,Pt){k?(dt(i.POLYGON_OFFSET_FILL),(B!==bt||G!==Pt)&&(i.polygonOffset(bt,Pt),B=bt,G=Pt)):St(i.POLYGON_OFFSET_FILL)}function ht(k){k?dt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function Ut(k){k===void 0&&(k=i.TEXTURE0+F-1),ut!==k&&(i.activeTexture(k),ut=k)}function Yt(k,bt,Pt){Pt===void 0&&(ut===null?Pt=i.TEXTURE0+F-1:Pt=ut);let Bt=gt[Pt];Bt===void 0&&(Bt={type:void 0,texture:void 0},gt[Pt]=Bt),(Bt.type!==k||Bt.texture!==bt)&&(ut!==Pt&&(i.activeTexture(Pt),ut=Pt),i.bindTexture(k,bt||et[k]),Bt.type=k,Bt.texture=bt)}function C(){let k=gt[ut];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(k){xt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),xt.copy(k))}function Z(k){$t.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),$t.copy(k))}function _t(k,bt){let Pt=c.get(bt);Pt===void 0&&(Pt=new WeakMap,c.set(bt,Pt));let Bt=Pt.get(k);Bt===void 0&&(Bt=i.getUniformBlockIndex(bt,k.name),Pt.set(k,Bt))}function yt(k,bt){let Bt=c.get(bt).get(k);l.get(bt)!==Bt&&(i.uniformBlockBinding(bt,Bt,k.__bindingPointIndex),l.set(bt,Bt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,gt={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,w=null,S=null,v=null,L=null,A=null,R=new se(0,0,0),P=0,x=!1,_=null,E=null,N=null,B=null,G=null,xt.set(0,0,i.canvas.width,i.canvas.height),$t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:St,bindFramebuffer:It,drawBuffers:Ft,useProgram:st,setBlending:nt,setMaterial:it,setFlipSided:at,setCullFace:Q,setLineWidth:ct,setPolygonOffset:J,setScissorTest:ht,activeTexture:Ut,bindTexture:Yt,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:W,texImage2D:kt,texImage3D:vt,updateUBOMapping:_t,uniformBlockBinding:yt,texStorage2D:At,texStorage3D:zt,texSubImage2D:K,texSubImage3D:tt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Vt,scissor:Dt,viewport:Z,reset:Jt}}function o_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return d?new OffscreenCanvas(C,M):Bs("canvas")}function y(C,M,W){let K=1,tt=Yt(C);if((tt.width>W||tt.height>W)&&(K=W/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let rt=Math.floor(K*tt.width),Vt=Math.floor(K*tt.height);u===void 0&&(u=g(rt,Vt));let At=M?g(rt,Vt):u;return At.width=rt,At.height=Vt,At.getContext("2d").drawImage(C,0,0,rt,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+rt+"x"+Vt+")."),At}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,M,W,K,tt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt=M;if(M===i.RED&&(W===i.FLOAT&&(rt=i.R32F),W===i.HALF_FLOAT&&(rt=i.R16F),W===i.UNSIGNED_BYTE&&(rt=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.R8UI),W===i.UNSIGNED_SHORT&&(rt=i.R16UI),W===i.UNSIGNED_INT&&(rt=i.R32UI),W===i.BYTE&&(rt=i.R8I),W===i.SHORT&&(rt=i.R16I),W===i.INT&&(rt=i.R32I)),M===i.RG&&(W===i.FLOAT&&(rt=i.RG32F),W===i.HALF_FLOAT&&(rt=i.RG16F),W===i.UNSIGNED_BYTE&&(rt=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RG8UI),W===i.UNSIGNED_SHORT&&(rt=i.RG16UI),W===i.UNSIGNED_INT&&(rt=i.RG32UI),W===i.BYTE&&(rt=i.RG8I),W===i.SHORT&&(rt=i.RG16I),W===i.INT&&(rt=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),W===i.UNSIGNED_INT&&(rt=i.RGB32UI),W===i.BYTE&&(rt=i.RGB8I),W===i.SHORT&&(rt=i.RGB16I),W===i.INT&&(rt=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),W===i.UNSIGNED_INT&&(rt=i.RGBA32UI),W===i.BYTE&&(rt=i.RGBA8I),W===i.SHORT&&(rt=i.RGBA16I),W===i.INT&&(rt=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),M===i.RGBA){let Vt=tt?zr:ue.getTransfer(K);W===i.FLOAT&&(rt=i.RGBA32F),W===i.HALF_FLOAT&&(rt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(rt=Vt===_e?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(C,M){let W;return C?M===null||M===Ni||M===Qs?W=i.DEPTH24_STENCIL8:M===Dn?W=i.DEPTH32F_STENCIL8:M===Ks&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===Qs?W=i.DEPTH_COMPONENT24:M===Dn?W=i.DEPTH_COMPONENT32F:M===Ks&&(W=i.DEPTH_COMPONENT16),W}function L(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==Cn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=C.target;M.removeEventListener("dispose",A),P(M),M.isVideoTexture&&h.delete(M)}function R(C){let M=C.target;M.removeEventListener("dispose",R),_(M)}function P(C){let M=n.get(C);if(M.__webglInit===void 0)return;let W=C.source,K=f.get(W);if(K){let tt=K[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&x(C),Object.keys(K).length===0&&f.delete(W)}n.remove(C)}function x(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let W=C.source,K=f.get(W);delete K[M.__cacheKey],o.memory.textures--}function _(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let tt=0;tt<M.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=C.textures;for(let K=0,tt=W.length;K<tt;K++){let rt=n.get(W[K]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(W[K])}n.remove(C)}let E=0;function N(){E=0}function B(){let C=E;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),E+=1,C}function G(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function F(C,M){let W=n.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(W,C,M);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function O(C,M){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){et(W,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function X(C,M){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){et(W,C,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function V(C,M){let W=n.get(C);if(C.version>0&&W.__version!==C.version){dt(W,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let ut={[Us]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},gt={[en]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},ft={[Zu]:i.NEVER,[td]:i.ALWAYS,[Ju]:i.LESS,[qc]:i.LEQUAL,[$u]:i.EQUAL,[Qu]:i.GEQUAL,[Ku]:i.GREATER,[ju]:i.NOTEQUAL};function Lt(C,M){if(M.type===Dn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Cn||M.magFilter===Ya||M.magFilter===po||M.magFilter===Ui||M.minFilter===Cn||M.minFilter===Ya||M.minFilter===po||M.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ut[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ut[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ut[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,gt[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==po&&M.minFilter!==Ui||M.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function xt(C,M){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));let K=M.source,tt=f.get(K);tt===void 0&&(tt={},f.set(K,tt));let rt=G(M);if(rt!==C.__cacheKey){tt[rt]===void 0&&(tt[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[rt].usedTimes++;let Vt=tt[C.__cacheKey];Vt!==void 0&&(tt[C.__cacheKey].usedTimes--,Vt.usedTimes===0&&x(M)),C.__cacheKey=rt,C.__webglTexture=tt[rt].texture}return W}function $t(C,M,W){return Math.floor(Math.floor(C/W)/M)}function Xt(C,M,W,K){let rt=C.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,K,M.data);else{rt.sort((vt,Dt)=>vt.start-Dt.start);let Vt=0;for(let vt=1;vt<rt.length;vt++){let Dt=rt[Vt],Z=rt[vt],_t=Dt.start+Dt.count,yt=$t(Z.start,M.width,4),Jt=$t(Dt.start,M.width,4);Z.start<=_t+1&&yt===Jt&&$t(Z.start+Z.count-1,M.width,4)===yt?Dt.count=Math.max(Dt.count,Z.start+Z.count-Dt.start):(++Vt,rt[Vt]=Z)}rt.length=Vt+1;let At=i.getParameter(i.UNPACK_ROW_LENGTH),zt=i.getParameter(i.UNPACK_SKIP_PIXELS),kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let vt=0,Dt=rt.length;vt<Dt;vt++){let Z=rt[vt],_t=Math.floor(Z.start/4),yt=Math.ceil(Z.count/4),Jt=_t%M.width,k=Math.floor(_t/M.width),bt=yt,Pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Jt,k,bt,Pt,W,K,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,At),i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function et(C,M,W){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let tt=xt(C,M),rt=M.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+W);let Vt=n.get(rt);if(rt.version!==Vt.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);let At=ue.getPrimaries(ue.workingColorSpace),zt=M.colorSpace===pi?null:ue.getPrimaries(M.colorSpace),kt=M.colorSpace===pi||At===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let vt=y(M.image,!1,s.maxTextureSize);vt=Ut(M,vt);let Dt=r.convert(M.format,M.colorSpace),Z=r.convert(M.type),_t=S(M.internalFormat,Dt,Z,M.colorSpace,M.isVideoTexture);Lt(K,M);let yt,Jt=M.mipmaps,k=M.isVideoTexture!==!0,bt=Vt.__version===void 0||tt===!0,Pt=rt.dataReady,Bt=L(M,vt);if(M.isDepthTexture)_t=v(M.format===tr,M.type),bt&&(k?e.texStorage2D(i.TEXTURE_2D,1,_t,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,_t,vt.width,vt.height,0,Dt,Z,null));else if(M.isDataTexture)if(Jt.length>0){k&&bt&&e.texStorage2D(i.TEXTURE_2D,Bt,_t,Jt[0].width,Jt[0].height);for(let wt=0,mt=Jt.length;wt<mt;wt++)yt=Jt[wt],k?Pt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,yt.width,yt.height,Dt,Z,yt.data):e.texImage2D(i.TEXTURE_2D,wt,_t,yt.width,yt.height,0,Dt,Z,yt.data);M.generateMipmaps=!1}else k?(bt&&e.texStorage2D(i.TEXTURE_2D,Bt,_t,vt.width,vt.height),Pt&&Xt(M,vt,Dt,Z)):e.texImage2D(i.TEXTURE_2D,0,_t,vt.width,vt.height,0,Dt,Z,vt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){k&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,_t,Jt[0].width,Jt[0].height,vt.depth);for(let wt=0,mt=Jt.length;wt<mt;wt++)if(yt=Jt[wt],M.format!==_n)if(Dt!==null)if(k){if(Pt)if(M.layerUpdates.size>0){let Gt=th(yt.width,yt.height,M.format,M.type);for(let ee of M.layerUpdates){let fe=yt.data.subarray(ee*Gt/yt.data.BYTES_PER_ELEMENT,(ee+1)*Gt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,ee,yt.width,yt.height,1,Dt,fe)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,yt.width,yt.height,vt.depth,Dt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,_t,yt.width,yt.height,vt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,yt.width,yt.height,vt.depth,Dt,Z,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,_t,yt.width,yt.height,vt.depth,0,Dt,Z,yt.data)}else{k&&bt&&e.texStorage2D(i.TEXTURE_2D,Bt,_t,Jt[0].width,Jt[0].height);for(let wt=0,mt=Jt.length;wt<mt;wt++)yt=Jt[wt],M.format!==_n?Dt!==null?k?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,yt.width,yt.height,Dt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,_t,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Pt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,yt.width,yt.height,Dt,Z,yt.data):e.texImage2D(i.TEXTURE_2D,wt,_t,yt.width,yt.height,0,Dt,Z,yt.data)}else if(M.isDataArrayTexture)if(k){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,_t,vt.width,vt.height,vt.depth),Pt)if(M.layerUpdates.size>0){let wt=th(vt.width,vt.height,M.format,M.type);for(let mt of M.layerUpdates){let Gt=vt.data.subarray(mt*wt/vt.data.BYTES_PER_ELEMENT,(mt+1)*wt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,vt.width,vt.height,1,Dt,Z,Gt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Dt,Z,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,vt.width,vt.height,vt.depth,0,Dt,Z,vt.data);else if(M.isData3DTexture)k?(bt&&e.texStorage3D(i.TEXTURE_3D,Bt,_t,vt.width,vt.height,vt.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Dt,Z,vt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,vt.width,vt.height,vt.depth,0,Dt,Z,vt.data);else if(M.isFramebufferTexture){if(bt)if(k)e.texStorage2D(i.TEXTURE_2D,Bt,_t,vt.width,vt.height);else{let wt=vt.width,mt=vt.height;for(let Gt=0;Gt<Bt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,_t,wt,mt,0,Dt,Z,null),wt>>=1,mt>>=1}}else if(Jt.length>0){if(k&&bt){let wt=Yt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,_t,wt.width,wt.height)}for(let wt=0,mt=Jt.length;wt<mt;wt++)yt=Jt[wt],k?Pt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Dt,Z,yt):e.texImage2D(i.TEXTURE_2D,wt,_t,Dt,Z,yt);M.generateMipmaps=!1}else if(k){if(bt){let wt=Yt(vt);e.texStorage2D(i.TEXTURE_2D,Bt,_t,wt.width,wt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Z,vt)}else e.texImage2D(i.TEXTURE_2D,0,_t,Dt,Z,vt);m(M)&&p(K),Vt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function dt(C,M,W){if(M.image.length!==6)return;let K=xt(C,M),tt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let rt=n.get(tt);if(tt.version!==rt.__version||K===!0){e.activeTexture(i.TEXTURE0+W);let Vt=ue.getPrimaries(ue.workingColorSpace),At=M.colorSpace===pi?null:ue.getPrimaries(M.colorSpace),zt=M.colorSpace===pi||Vt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let kt=M.isCompressedTexture||M.image[0].isCompressedTexture,vt=M.image[0]&&M.image[0].isDataTexture,Dt=[];for(let mt=0;mt<6;mt++)!kt&&!vt?Dt[mt]=y(M.image[mt],!0,s.maxCubemapSize):Dt[mt]=vt?M.image[mt].image:M.image[mt],Dt[mt]=Ut(M,Dt[mt]);let Z=Dt[0],_t=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),Jt=S(M.internalFormat,_t,yt,M.colorSpace),k=M.isVideoTexture!==!0,bt=rt.__version===void 0||K===!0,Pt=tt.dataReady,Bt=L(M,Z);Lt(i.TEXTURE_CUBE_MAP,M);let wt;if(kt){k&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Jt,Z.width,Z.height);for(let mt=0;mt<6;mt++){wt=Dt[mt].mipmaps;for(let Gt=0;Gt<wt.length;Gt++){let ee=wt[Gt];M.format!==_n?_t!==null?k?Pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,0,0,ee.width,ee.height,_t,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,Jt,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,0,0,ee.width,ee.height,_t,yt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,Jt,ee.width,ee.height,0,_t,yt,ee.data)}}}else{if(wt=M.mipmaps,k&&bt){wt.length>0&&Bt++;let mt=Yt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Jt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(vt){k?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Dt[mt].width,Dt[mt].height,_t,yt,Dt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Jt,Dt[mt].width,Dt[mt].height,0,_t,yt,Dt[mt].data);for(let Gt=0;Gt<wt.length;Gt++){let fe=wt[Gt].image[mt].image;k?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,0,0,fe.width,fe.height,_t,yt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,Jt,fe.width,fe.height,0,_t,yt,fe.data)}}else{k?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,_t,yt,Dt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Jt,_t,yt,Dt[mt]);for(let Gt=0;Gt<wt.length;Gt++){let ee=wt[Gt];k?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,0,0,_t,yt,ee.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,Jt,_t,yt,ee.image[mt])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),rt.__version=tt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function St(C,M,W,K,tt,rt){let Vt=r.convert(W.format,W.colorSpace),At=r.convert(W.type),zt=S(W.internalFormat,Vt,At,W.colorSpace),kt=n.get(M),vt=n.get(W);if(vt.__renderTarget=M,!kt.__hasExternalTextures){let Dt=Math.max(1,M.width>>rt),Z=Math.max(1,M.height>>rt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,rt,zt,Dt,Z,M.depth,0,Vt,At,null):e.texImage2D(tt,rt,zt,Dt,Z,0,Vt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),J(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,vt.__webglTexture,0,ct(M)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,vt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(C,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let K=M.depthTexture,tt=K&&K.isDepthTexture?K.type:null,rt=v(M.stencilBuffer,tt),Vt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=ct(M);J(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,rt,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,rt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,C)}else{let K=M.textures;for(let tt=0;tt<K.length;tt++){let rt=K[tt],Vt=r.convert(rt.format,rt.colorSpace),At=r.convert(rt.type),zt=S(rt.internalFormat,Vt,At,rt.colorSpace),kt=ct(M);W&&J(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,zt,M.width,M.height):J(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,zt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,zt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);let tt=K.__webglTexture,rt=ct(M);if(M.depthTexture.format===Ns)J(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(M.depthTexture.format===tr)J(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function st(C){let M=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=K}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=C.texture.mipmaps;K&&K.length>0?Ft(M.__webglFramebuffer[0],C):Ft(M.__webglFramebuffer,C)}else if(W){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),It(M.__webglDepthbuffer[K],C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}}else{let K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),It(M.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(C,M,W){let K=n.get(C);M!==void 0&&St(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&st(C)}function I(C){let M=C.texture,W=n.get(C),K=n.get(M);C.addEventListener("dispose",R);let tt=C.textures,rt=C.isWebGLCubeRenderTarget===!0,Vt=tt.length>1;if(Vt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,o.memory.textures++),rt){W.__webglFramebuffer=[];for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[At]=[];for(let zt=0;zt<M.mipmaps.length;zt++)W.__webglFramebuffer[At][zt]=i.createFramebuffer()}else W.__webglFramebuffer[At]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let At=0;At<M.mipmaps.length;At++)W.__webglFramebuffer[At]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let At=0,zt=tt.length;At<zt;At++){let kt=n.get(tt[At]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&J(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let At=0;At<tt.length;At++){let zt=tt[At];W.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[At]);let kt=r.convert(zt.format,zt.colorSpace),vt=r.convert(zt.type),Dt=S(zt.internalFormat,kt,vt,zt.colorSpace,C.isXRRenderTarget===!0),Z=ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,Dt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,W.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),It(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,M);for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0)for(let zt=0;zt<M.mipmaps.length;zt++)St(W.__webglFramebuffer[At][zt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt);else St(W.__webglFramebuffer[At],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let At=0,zt=tt.length;At<zt;At++){let kt=tt[At],vt=n.get(kt),Dt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,vt.__webglTexture),Lt(Dt,kt),St(W.__webglFramebuffer,C,kt,i.COLOR_ATTACHMENT0+At,Dt,0),m(kt)&&p(Dt)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(At=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,K.__webglTexture),Lt(At,M),M.mipmaps&&M.mipmaps.length>0)for(let zt=0;zt<M.mipmaps.length;zt++)St(W.__webglFramebuffer[zt],C,M,i.COLOR_ATTACHMENT0,At,zt);else St(W.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,At,0);m(M)&&p(At),e.unbindTexture()}C.depthBuffer&&st(C)}function nt(C){let M=C.textures;for(let W=0,K=M.length;W<K;W++){let tt=M[W];if(m(tt)){let rt=w(C),Vt=n.get(tt).__webglTexture;e.bindTexture(rt,Vt),p(rt),e.unbindTexture()}}}let it=[],at=[];function Q(C){if(C.samples>0){if(J(C)===!1){let M=C.textures,W=C.width,K=C.height,tt=i.COLOR_BUFFER_BIT,rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(C),At=M.length>1;if(At)for(let kt=0;kt<M.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);let zt=C.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let kt=0;kt<M.length;kt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[kt]);let vt=n.get(M[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,tt,i.NEAREST),l===!0&&(it.length=0,at.length=0,it.push(i.COLOR_ATTACHMENT0+kt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(it.push(rt),at.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let kt=0;kt<M.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[kt]);let vt=n.get(M[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ct(C){return Math.min(s.maxSamples,C.samples)}function J(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ut(C,M){let W=C.colorSpace,K=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==$i&&W!==pi&&(ue.getTransfer(W)===_e?(K!==_n||tt!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=Et,this.setupRenderTarget=I,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=St,this.useMultisampledRTT=J}function a_(i,t){function e(n,s=pi){let r,o=ue.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oc)return i.BYTE;if(n===zc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===_n)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Wc)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===_o)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Sl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===El||n===Al||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new fh,p={},w=e.getContextAttributes(),S=null,v=null,L=[],A=[],R=new Ct,P=null,x=new je;x.viewport=new xe;let _=new je;_.viewport=new xe;let E=[x,_],N=new Fa,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let dt=L[et];return dt===void 0&&(dt=new ks,L[et]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(et){let dt=L[et];return dt===void 0&&(dt=new ks,L[et]=dt),dt.getGripSpace()},this.getHand=function(et){let dt=L[et];return dt===void 0&&(dt=new ks,L[et]=dt),dt.getHandSpace()};function F(et){let dt=A.indexOf(et.inputSource);if(dt===-1)return;let St=L[dt];St!==void 0&&(St.update(et.inputSource,et.frame,c||o),St.dispatchEvent({type:et.type,data:et.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let et=0;et<L.length;et++){let dt=A[et];dt!==null&&(A[et]=null,L[et].disconnect(dt))}B=null,G=null,m.reset();for(let et in p)delete p[et];t.setRenderTarget(S),d=null,f=null,u=null,s=null,v=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),w.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,It=null,Ft=null;w.depth&&(Ft=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=w.stencil?tr:Ns,It=w.stencil?Qs:Ni);let st={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(st),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Hn(f.textureWidth,f.textureHeight,{format:_n,type:Ln,depthTexture:new $r(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Hn(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(et){for(let dt=0;dt<et.removed.length;dt++){let St=et.removed[dt],It=A.indexOf(St);It>=0&&(A[It]=null,L[It].disconnect(St))}for(let dt=0;dt<et.added.length;dt++){let St=et.added[dt],It=A.indexOf(St);if(It===-1){for(let st=0;st<L.length;st++)if(st>=A.length){A.push(St),It=st;break}else if(A[st]===null){A[st]=St,It=st;break}if(It===-1)break}let Ft=L[It];Ft&&Ft.connect(St)}}let V=new U,ut=new U;function gt(et,dt,St){V.setFromMatrixPosition(dt.matrixWorld),ut.setFromMatrixPosition(St.matrixWorld);let It=V.distanceTo(ut),Ft=dt.projectionMatrix.elements,st=St.projectionMatrix.elements,Et=Ft[14]/(Ft[10]-1),I=Ft[14]/(Ft[10]+1),nt=(Ft[9]+1)/Ft[5],it=(Ft[9]-1)/Ft[5],at=(Ft[8]-1)/Ft[0],Q=(st[8]+1)/st[0],ct=Et*at,J=Et*Q,ht=It/(-at+Q),Ut=ht*-at;if(dt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ut),et.translateZ(ht),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ft[10]===-1)et.projectionMatrix.copy(dt.projectionMatrix),et.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let Yt=Et+ht,C=I+ht,M=ct-Ut,W=J+(It-Ut),K=nt*I/C*Yt,tt=it*I/C*Yt;et.projectionMatrix.makePerspective(M,W,K,tt,Yt,C),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function ft(et,dt){dt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(dt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let dt=et.near,St=et.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=_.near=x.near=dt,N.far=_.far=x.far=St,(B!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,G=N.far),N.layers.mask=et.layers.mask|6,x.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;let It=et.parent,Ft=N.cameras;ft(N,It);for(let st=0;st<Ft.length;st++)ft(Ft[st],It);Ft.length===2?gt(N,x,_):N.projectionMatrix.copy(x.projectionMatrix),Lt(et,N,It)};function Lt(et,dt,St){St===null?et.matrix.copy(dt.matrixWorld):(et.matrix.copy(St.matrixWorld),et.matrix.invert(),et.matrix.multiply(dt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(dt.projectionMatrix),et.projectionMatrixInverse.copy(dt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Fs*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(et){return p[et]};let xt=null;function $t(et,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let It=!1;St.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let I=0;I<St.length;I++){let nt=St[I],it=null;if(d!==null)it=d.getViewport(nt);else{let Q=u.getViewSubImage(f,nt);it=Q.viewport,I===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let at=E[I];at===void 0&&(at=new je,at.layers.enable(I),at.viewport=new xe,E[I]=at),at.matrix.fromArray(nt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(nt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(it.x,it.y,it.width,it.height),I===0&&(N.matrix.copy(at.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(at)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let I=u.getDepthInformation(St[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Ft&&Ft.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<St.length;I++){let nt=St[I].camera;if(nt){let it=p[nt];it||(it=new Kr,p[nt]=it);let at=u.getCameraImage(nt);it.sourceTexture=at}}}}for(let St=0;St<L.length;St++){let It=A[St],Ft=L[St];It!==null&&Ft!==void 0&&Ft.update(It,dt,c||o)}xt&&xt(et,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let Xt=new Ud;Xt.setAnimationLoop($t),this.setAnimationLoop=function(et){xt=et},this.dispose=function(){}}},ls=new Rn,h_=new ye;function u_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$c(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),S=w.envMap,v=w.envMapRotation;S&&(m.envMap.value=S,ls.copy(v),ls.x*=-1,ls.y*=-1,ls.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(ls)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let v=S.program;n.uniformBlockBinding(w,v)}function c(w,S){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let L=S.program;n.updateUBOMapping(w,L);let A=t.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function h(w){let S=u();w.__bindingPointIndex=S;let v=i.createBuffer(),L=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let S=s[w.id],v=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,R=v.length;A<R;A++){let P=Array.isArray(v[A])?v[A]:[v[A]];for(let x=0,_=P.length;x<_;x++){let E=P[x];if(d(E,A,x,L)===!0){let N=E.__offset,B=Array.isArray(E.value)?E.value:[E.value],G=0;for(let F=0;F<B.length;F++){let O=B[F],X=y(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,N+G,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,G),G+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,S,v,L){let A=w.value,R=S+"_"+v;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{let P=L[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return L[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(w){let S=w.uniforms,v=0,L=16;for(let R=0,P=S.length;R<P;R++){let x=Array.isArray(S[R])?S[R]:[S[R]];for(let _=0,E=x.length;_<E;_++){let N=x[_],B=Array.isArray(N.value)?N.value:[N.value];for(let G=0,F=B.length;G<F;G++){let O=B[G],X=y(O),V=v%L,ut=V%X.boundary,gt=V+ut;v+=ut,gt!==0&&L-gt<X.storage&&(v+=L-gt),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=X.storage}}}let A=v%L;return A>0&&(v+=L-A),w.__size=v,w.__cache={},this}function y(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sr=class{constructor(t={}){let{canvas:e=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,L=!1;this._outputColorSpace=ke;let A=0,R=0,P=null,x=-1,_=null,E=new xe,N=new xe,B=null,G=new se(0),F=0,O=e.width,X=e.height,V=1,ut=null,gt=null,ft=new xe(0,0,O,X),Lt=new xe(0,0,O,X),xt=!1,$t=new Ws,Xt=!1,et=!1,dt=new ye,St=new U,It=new xe,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function Et(){return P===null?V:1}let I=n;function nt(T,q){return e.getContext(T,q)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),I===null){let q="webgl2";if(I=nt(q,T),I===null)throw nt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let it,at,Q,ct,J,ht,Ut,Yt,C,M,W,K,tt,rt,Vt,At,zt,kt,vt,Dt,Z,_t,yt,Jt;function k(){it=new I0(I),it.init(),_t=new a_(I,it),at=new S0(I,it,t,_t),Q=new r_(I,it),at.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),ct=new D0(I),J=new qx,ht=new o_(I,it,Q,J,at,_t,ct),Ut=new T0(v),Yt=new R0(v),C=new zp(I),yt=new M0(I,C),M=new P0(I,C,ct,yt),W=new N0(I,M,C,ct),vt=new U0(I,at,ht),At=new w0(J),K=new Xx(v,Ut,Yt,it,at,yt,At),tt=new u_(v,J),rt=new Zx,Vt=new t_(it),kt=new v0(v,Ut,Yt,Q,W,d,l),zt=new i_(v,W,at),Jt=new d_(I,ct,at,Q),Dt=new b0(I,it,ct),Z=new L0(I,it,ct),ct.programs=K.programs,v.capabilities=at,v.extensions=it,v.properties=J,v.renderLists=rt,v.shadowMap=zt,v.state=Q,v.info=ct}k();let bt=new ph(v,I);this.xr=bt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(O,X,!1))},this.getSize=function(T){return T.set(O,X)},this.setSize=function(T,q,$=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,X=q,e.width=Math.floor(T*V),e.height=Math.floor(q*V),$===!0&&(e.style.width=T+"px",e.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(O*V,X*V).floor()},this.setDrawingBufferSize=function(T,q,$){O=T,X=q,V=$,e.width=Math.floor(T*$),e.height=Math.floor(q*$),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(ft)},this.setViewport=function(T,q,$,j){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,q,$,j),Q.viewport(E.copy(ft).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Lt)},this.setScissor=function(T,q,$,j){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,q,$,j),Q.scissor(N.copy(Lt).multiplyScalar(V).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(T){Q.setScissorTest(xt=T)},this.setOpaqueSort=function(T){ut=T},this.setTransparentSort=function(T){gt=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,$=!0){let j=0;if(T){let H=!1;if(P!==null){let Tt=P.texture.format;H=Tt===tl||Tt===Qa||Tt===ja}if(H){let Tt=P.texture.type,Rt=Tt===Ln||Tt===Ni||Tt===Ks||Tt===Qs||Tt===Ja||Tt===$a,Ht=kt.getClearColor(),Ot=kt.getClearAlpha(),Zt=Ht.r,Qt=Ht.g,qt=Ht.b;Rt?(g[0]=Zt,g[1]=Qt,g[2]=qt,g[3]=Ot,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=Zt,y[1]=Qt,y[2]=qt,y[3]=Ot,I.clearBufferiv(I.COLOR,0,y))}else j|=I.COLOR_BUFFER_BIT}q&&(j|=I.DEPTH_BUFFER_BIT),$&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),kt.dispose(),rt.dispose(),Vt.dispose(),J.dispose(),Ut.dispose(),Yt.dispose(),W.dispose(),yt.dispose(),Jt.dispose(),K.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",un),bt.removeEventListener("sessionend",bo),Un.stop()};function Pt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=ct.autoReset,q=zt.enabled,$=zt.autoUpdate,j=zt.needsUpdate,H=zt.type;k(),ct.autoReset=T,zt.enabled=q,zt.autoUpdate=$,zt.needsUpdate=j,zt.type=H}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function mt(T){let q=T.target;q.removeEventListener("dispose",mt),Gt(q)}function Gt(T){ee(T),J.remove(T)}function ee(T){let q=J.get(T).programs;q!==void 0&&(q.forEach(function($){K.releaseProgram($)}),T.isShaderMaterial&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,$,j,H,Tt){q===null&&(q=Ft);let Rt=H.isMesh&&H.matrixWorld.determinant()<0,Ht=So(T,q,$,j,H);Q.setMaterial(j,Rt);let Ot=$.index,Zt=1;if(j.wireframe===!0){if(Ot=M.getWireframeAttribute($),Ot===void 0)return;Zt=2}let Qt=$.drawRange,qt=$.attributes.position,re=Qt.start*Zt,te=(Qt.start+Qt.count)*Zt;Tt!==null&&(re=Math.max(re,Tt.start*Zt),te=Math.min(te,(Tt.start+Tt.count)*Zt)),Ot!==null?(re=Math.max(re,0),te=Math.min(te,Ot.count)):qt!=null&&(re=Math.max(re,0),te=Math.min(te,qt.count));let Se=te-re;if(Se<0||Se===1/0)return;yt.setup(H,j,Ht,$,Ot);let pe,me=Dt;if(Ot!==null&&(pe=C.get(Ot),me=Z,me.setIndex(pe)),H.isMesh)j.wireframe===!0?(Q.setLineWidth(j.wireframeLinewidth*Et()),me.setMode(I.LINES)):me.setMode(I.TRIANGLES);else if(H.isLine){let Kt=j.linewidth;Kt===void 0&&(Kt=1),Q.setLineWidth(Kt*Et()),H.isLineSegments?me.setMode(I.LINES):H.isLineLoop?me.setMode(I.LINE_LOOP):me.setMode(I.LINE_STRIP)}else H.isPoints?me.setMode(I.POINTS):H.isSprite&&me.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Kt=H._multiDrawStarts,Me=H._multiDrawCounts,ce=H._multiDrawCount,$e=Ot?C.get(Ot).bytesPerElement:1,Jn=J.get(j).currentProgram.getUniforms();for(let We=0;We<ce;We++)Jn.setValue(I,"_gl_DrawID",We),me.render(Kt[We]/$e,Me[We])}else if(H.isInstancedMesh)me.renderInstances(re,Se,H.count);else if($.isInstancedBufferGeometry){let Kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Me=Math.min($.instanceCount,Kt);me.renderInstances(re,Se,Me)}else me.render(re,Se)};function fe(T,q,$){T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,sn(T,q,$),T.side=ri,T.needsUpdate=!0,sn(T,q,$),T.side=nn):sn(T,q,$)}this.compile=function(T,q,$=null){$===null&&($=T),p=Vt.get($),p.init(q),S.push(p),$.traverseVisible(function(H){H.isLight&&H.layers.test(q.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==$&&T.traverseVisible(function(H){H.isLight&&H.layers.test(q.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let j=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Tt=H.material;if(Tt)if(Array.isArray(Tt))for(let Rt=0;Rt<Tt.length;Rt++){let Ht=Tt[Rt];fe(Ht,$,H),j.add(Ht)}else fe(Tt,$,H),j.add(Tt)}),p=S.pop(),j},this.compileAsync=function(T,q,$=null){let j=this.compile(T,q,$);return new Promise(H=>{function Tt(){if(j.forEach(function(Rt){J.get(Rt).currentProgram.isReady()&&j.delete(Rt)}),j.size===0){H(T);return}setTimeout(Tt,10)}it.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let he=null;function vn(T){he&&he(T)}function un(){Un.stop()}function bo(){Un.start()}let Un=new Ud;Un.setAnimationLoop(vn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(T){he=T,bt.setAnimationLoop(T),T===null?Un.stop():Un.start()},bt.addEventListener("sessionstart",un),bt.addEventListener("sessionend",bo),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(q),q=bt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,q,P),p=Vt.get(T,S.length),p.init(q),S.push(p),dt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$t.setFromProjectionMatrix(dt,An,q.reversedDepth),et=this.localClippingEnabled,Xt=At.init(this.clippingPlanes,et),m=rt.get(T,w.length),m.init(),w.push(m),bt.enabled===!0&&bt.isPresenting===!0){let Tt=v.xr.getDepthSensingMesh();Tt!==null&&ar(Tt,q,-1/0,v.sortObjects)}ar(T,q,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ut,gt),st=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,st&&kt.addToRenderList(m,T),this.info.render.frame++,Xt===!0&&At.beginShadows();let $=p.state.shadowsArray;zt.render($,T,q),Xt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,H=m.transmissive;if(p.setupLights(),q.isArrayCamera){let Tt=q.cameras;if(H.length>0)for(let Rt=0,Ht=Tt.length;Rt<Ht;Rt++){let Ot=Tt[Rt];us(j,H,T,Ot)}st&&kt.render(T);for(let Rt=0,Ht=Tt.length;Rt<Ht;Rt++){let Ot=Tt[Rt];Zn(m,T,Ot,Ot.viewport)}}else H.length>0&&us(j,H,T,q),st&&kt.render(T),Zn(m,T,q);P!==null&&R===0&&(ht.updateMultisampleRenderTarget(P),ht.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,q),yt.resetDefaultState(),x=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],Xt===!0&&At.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ar(T,q,$,j){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$t.intersectsSprite(T)){j&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(dt);let Rt=W.update(T),Ht=T.material;Ht.visible&&m.push(T,Rt,Ht,$,It.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$t.intersectsObject(T))){let Rt=W.update(T),Ht=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),It.copy(Rt.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(dt)),Array.isArray(Ht)){let Ot=Rt.groups;for(let Zt=0,Qt=Ot.length;Zt<Qt;Zt++){let qt=Ot[Zt],re=Ht[qt.materialIndex];re&&re.visible&&m.push(T,Rt,re,$,It.z,qt)}}else Ht.visible&&m.push(T,Rt,Ht,$,It.z,null)}}let Tt=T.children;for(let Rt=0,Ht=Tt.length;Rt<Ht;Rt++)ar(Tt[Rt],q,$,j)}function Zn(T,q,$,j){let H=T.opaque,Tt=T.transmissive,Rt=T.transparent;p.setupLightsView($),Xt===!0&&At.setGlobalState(v.clippingPlanes,$),j&&Q.viewport(E.copy(j)),H.length>0&&dn(H,q,$),Tt.length>0&&dn(Tt,q,$),Rt.length>0&&dn(Rt,q,$),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function us(T,q,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Hn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?js:Ln,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[j.id],Rt=j.viewport||E;Tt.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);let Ht=v.getRenderTarget(),Ot=v.getActiveCubeFace(),Zt=v.getActiveMipmapLevel();v.setRenderTarget(Tt),v.getClearColor(G),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),st&&kt.render($);let Qt=v.toneMapping;v.toneMapping=fi;let qt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Xt===!0&&At.setGlobalState(v.clippingPlanes,j),dn(T,$,j),ht.updateMultisampleRenderTarget(Tt),ht.updateRenderTargetMipmap(Tt),it.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let te=0,Se=q.length;te<Se;te++){let pe=q[te],me=pe.object,Kt=pe.geometry,Me=pe.material,ce=pe.group;if(Me.side===nn&&me.layers.test(j.layers)){let $e=Me.side;Me.side=tn,Me.needsUpdate=!0,mi(me,$,j,Kt,Me,ce),Me.side=$e,Me.needsUpdate=!0,re=!0}}re===!0&&(ht.updateMultisampleRenderTarget(Tt),ht.updateRenderTargetMipmap(Tt))}v.setRenderTarget(Ht,Ot,Zt),v.setClearColor(G,F),qt!==void 0&&(j.viewport=qt),v.toneMapping=Qt}function dn(T,q,$){let j=q.isScene===!0?q.overrideMaterial:null;for(let H=0,Tt=T.length;H<Tt;H++){let Rt=T[H],Ht=Rt.object,Ot=Rt.geometry,Zt=Rt.group,Qt=Rt.material;Qt.allowOverride===!0&&j!==null&&(Qt=j),Ht.layers.test($.layers)&&mi(Ht,q,$,Ot,Qt,Zt)}}function mi(T,q,$,j,H,Tt){T.onBeforeRender(v,q,$,j,H,Tt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(v,q,$,j,T,Tt),H.transparent===!0&&H.side===nn&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,v.renderBufferDirect($,q,j,H,T,Tt),H.side=ri,H.needsUpdate=!0,v.renderBufferDirect($,q,j,H,T,Tt),H.side=nn):v.renderBufferDirect($,q,j,H,T,Tt),T.onAfterRender(v,q,$,j,H,Tt)}function sn(T,q,$){q.isScene!==!0&&(q=Ft);let j=J.get(T),H=p.state.lights,Tt=p.state.shadowsArray,Rt=H.state.version,Ht=K.getParameters(T,H.state,Tt,q,$),Ot=K.getProgramCacheKey(Ht),Zt=j.programs;j.environment=T.isMeshStandardMaterial?q.environment:null,j.fog=q.fog,j.envMap=(T.isMeshStandardMaterial?Yt:Ut).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,Zt===void 0&&(T.addEventListener("dispose",mt),Zt=new Map,j.programs=Zt);let Qt=Zt.get(Ot);if(Qt!==void 0){if(j.currentProgram===Qt&&j.lightsStateVersion===Rt)return Mn(T,Ht),Qt}else Ht.uniforms=K.getUniforms(T),T.onBeforeCompile(Ht,v),Qt=K.acquireProgram(Ht,Ot),Zt.set(Ot,Qt),j.uniforms=Ht.uniforms;let qt=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=At.uniform),Mn(T,Ht),j.needsLights=gi(T),j.lightsStateVersion=Rt,j.needsLights&&(qt.ambientLightColor.value=H.state.ambient,qt.lightProbe.value=H.state.probe,qt.directionalLights.value=H.state.directional,qt.directionalLightShadows.value=H.state.directionalShadow,qt.spotLights.value=H.state.spot,qt.spotLightShadows.value=H.state.spotShadow,qt.rectAreaLights.value=H.state.rectArea,qt.ltc_1.value=H.state.rectAreaLTC1,qt.ltc_2.value=H.state.rectAreaLTC2,qt.pointLights.value=H.state.point,qt.pointLightShadows.value=H.state.pointShadow,qt.hemisphereLights.value=H.state.hemi,qt.directionalShadowMap.value=H.state.directionalShadowMap,qt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,qt.spotShadowMap.value=H.state.spotShadowMap,qt.spotLightMatrix.value=H.state.spotLightMatrix,qt.spotLightMap.value=H.state.spotLightMap,qt.pointShadowMap.value=H.state.pointShadowMap,qt.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=Qt,j.uniformsList=null,Qt}function Bi(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=ir.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function Mn(T,q){let $=J.get(T);$.outputColorSpace=q.outputColorSpace,$.batching=q.batching,$.batchingColor=q.batchingColor,$.instancing=q.instancing,$.instancingColor=q.instancingColor,$.instancingMorph=q.instancingMorph,$.skinning=q.skinning,$.morphTargets=q.morphTargets,$.morphNormals=q.morphNormals,$.morphColors=q.morphColors,$.morphTargetsCount=q.morphTargetsCount,$.numClippingPlanes=q.numClippingPlanes,$.numIntersection=q.numClipIntersection,$.vertexAlphas=q.vertexAlphas,$.vertexTangents=q.vertexTangents,$.toneMapping=q.toneMapping}function So(T,q,$,j,H){q.isScene!==!0&&(q=Ft),ht.resetTextureUnits();let Tt=q.fog,Rt=j.isMeshStandardMaterial?q.environment:null,Ht=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$i,Ot=(j.isMeshStandardMaterial?Yt:Ut).get(j.envMap||Rt),Zt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qt=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,te=!!$.morphAttributes.color,Se=fi;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=v.toneMapping);let pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,me=pe!==void 0?pe.length:0,Kt=J.get(j),Me=p.state.lights;if(Xt===!0&&(et===!0||T!==_)){let ze=T===_&&j.id===x;At.setState(j,T,ze)}let ce=!1;j.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Me.state.version||Kt.outputColorSpace!==Ht||H.isBatchedMesh&&Kt.batching===!1||!H.isBatchedMesh&&Kt.batching===!0||H.isBatchedMesh&&Kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Kt.instancing===!1||!H.isInstancedMesh&&Kt.instancing===!0||H.isSkinnedMesh&&Kt.skinning===!1||!H.isSkinnedMesh&&Kt.skinning===!0||H.isInstancedMesh&&Kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Kt.instancingMorph===!1&&H.morphTexture!==null||Kt.envMap!==Ot||j.fog===!0&&Kt.fog!==Tt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==At.numPlanes||Kt.numIntersection!==At.numIntersection)||Kt.vertexAlphas!==Zt||Kt.vertexTangents!==Qt||Kt.morphTargets!==qt||Kt.morphNormals!==re||Kt.morphColors!==te||Kt.toneMapping!==Se||Kt.morphTargetsCount!==me)&&(ce=!0):(ce=!0,Kt.__version=j.version);let $e=Kt.currentProgram;ce===!0&&($e=sn(j,q,H));let Jn=!1,We=!1,Nn=!1,be=$e.getUniforms(),Oe=Kt.uniforms;if(Q.useProgram($e.program)&&(Jn=!0,We=!0,Nn=!0),j.id!==x&&(x=j.id,We=!0),Jn||_!==T){Q.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(I,"projectionMatrix",T.projectionMatrix),be.setValue(I,"viewMatrix",T.matrixWorldInverse);let Le=be.map.cameraPosition;Le!==void 0&&Le.setValue(I,St.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&be.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&be.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,We=!0,Nn=!0)}if(H.isSkinnedMesh){be.setOptional(I,H,"bindMatrix"),be.setOptional(I,H,"bindMatrixInverse");let ze=H.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),be.setValue(I,"boneTexture",ze.boneTexture,ht))}H.isBatchedMesh&&(be.setOptional(I,H,"batchingTexture"),be.setValue(I,"batchingTexture",H._matricesTexture,ht),be.setOptional(I,H,"batchingIdTexture"),be.setValue(I,"batchingIdTexture",H._indirectTexture,ht),be.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&be.setValue(I,"batchingColorTexture",H._colorsTexture,ht));let Ne=$.morphAttributes;if((Ne.position!==void 0||Ne.normal!==void 0||Ne.color!==void 0)&&vt.update(H,$,$e),(We||Kt.receiveShadow!==H.receiveShadow)&&(Kt.receiveShadow=H.receiveShadow,be.setValue(I,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Oe.envMap.value=Ot,Oe.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&q.environment!==null&&(Oe.envMapIntensity.value=q.environmentIntensity),We&&(be.setValue(I,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&Je(Oe,Nn),Tt&&j.fog===!0&&tt.refreshFogUniforms(Oe,Tt),tt.refreshMaterialUniforms(Oe,j,V,X,p.state.transmissionRenderTarget[T.id]),ir.upload(I,Bi(Kt),Oe,ht)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ir.upload(I,Bi(Kt),Oe,ht),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&be.setValue(I,"center",H.center),be.setValue(I,"modelViewMatrix",H.modelViewMatrix),be.setValue(I,"normalMatrix",H.normalMatrix),be.setValue(I,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ze=j.uniformsGroups;for(let Le=0,lr=ze.length;Le<lr;Le++){let Fn=ze[Le];Jt.update(Fn,$e),Jt.bind(Fn,$e)}}return $e}function Je(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function gi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,q,$){let j=J.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),J.get(T.texture).__webglTexture=q,J.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){let $=J.get(T);$.__webglFramebuffer=q,$.__useDefaultFramebuffer=q===void 0};let Ee=I.createFramebuffer();this.setRenderTarget=function(T,q=0,$=0){P=T,A=q,R=$;let j=!0,H=null,Tt=!1,Rt=!1;if(T){let Ot=J.get(T);if(Ot.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(Ot.__webglFramebuffer===void 0)ht.setupRenderTarget(T);else if(Ot.__hasExternalTextures)ht.rebindTextures(T,J.get(T.texture).__webglTexture,J.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(Ot.__boundDepthTexture!==qt){if(qt!==null&&J.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(T)}}let Zt=T.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Rt=!0);let Qt=J.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qt[q])?H=Qt[q][$]:H=Qt[q],Tt=!0):T.samples>0&&ht.useMultisampledRTT(T)===!1?H=J.get(T).__webglMultisampledFramebuffer:Array.isArray(Qt)?H=Qt[$]:H=Qt,E.copy(T.viewport),N.copy(T.scissor),B=T.scissorTest}else E.copy(ft).multiplyScalar(V).floor(),N.copy(Lt).multiplyScalar(V).floor(),B=xt;if($!==0&&(H=Ee),Q.bindFramebuffer(I.FRAMEBUFFER,H)&&j&&Q.drawBuffers(T,H),Q.viewport(E),Q.scissor(N),Q.setScissorTest(B),Tt){let Ot=J.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ot.__webglTexture,$)}else if(Rt){let Ot=q;for(let Zt=0;Zt<T.textures.length;Zt++){let Qt=J.get(T.textures[Zt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Zt,Qt.__webglTexture,$,Ot)}}else if(T!==null&&$!==0){let Ot=J.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,$)}x=-1},this.readRenderTargetPixels=function(T,q,$,j,H,Tt,Rt,Ht=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ot=Ot[Rt]),Ot){Q.bindFramebuffer(I.FRAMEBUFFER,Ot);try{let Zt=T.textures[Ht],Qt=Zt.format,qt=Zt.type;if(!at.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-j&&$>=0&&$<=T.height-H&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ht),I.readPixels(q,$,j,H,_t.convert(Qt),_t.convert(qt),Tt))}finally{let Zt=P!==null?J.get(P).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(T,q,$,j,H,Tt,Rt,Ht=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ot=Ot[Rt]),Ot)if(q>=0&&q<=T.width-j&&$>=0&&$<=T.height-H){Q.bindFramebuffer(I.FRAMEBUFFER,Ot);let Zt=T.textures[Ht],Qt=Zt.format,qt=Zt.type;if(!at.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,re),I.bufferData(I.PIXEL_PACK_BUFFER,Tt.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ht),I.readPixels(q,$,j,H,_t.convert(Qt),_t.convert(qt),0);let te=P!==null?J.get(P).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,te);let Se=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await nd(I,Se,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,re),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Tt),I.deleteBuffer(re),I.deleteSync(Se),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,$=0){let j=Math.pow(2,-$),H=Math.floor(T.image.width*j),Tt=Math.floor(T.image.height*j),Rt=q!==null?q.x:0,Ht=q!==null?q.y:0;ht.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,Rt,Ht,H,Tt),Q.unbindTexture()};let Oi=I.createFramebuffer(),Bl=I.createFramebuffer();this.copyTextureToTexture=function(T,q,$=null,j=null,H=0,Tt=null){Tt===null&&(H!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=H,H=0):Tt=0);let Rt,Ht,Ot,Zt,Qt,qt,re,te,Se,pe=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if($!==null)Rt=$.max.x-$.min.x,Ht=$.max.y-$.min.y,Ot=$.isBox3?$.max.z-$.min.z:1,Zt=$.min.x,Qt=$.min.y,qt=$.isBox3?$.min.z:0;else{let Ne=Math.pow(2,-H);Rt=Math.floor(pe.width*Ne),Ht=Math.floor(pe.height*Ne),T.isDataArrayTexture?Ot=pe.depth:T.isData3DTexture?Ot=Math.floor(pe.depth*Ne):Ot=1,Zt=0,Qt=0,qt=0}j!==null?(re=j.x,te=j.y,Se=j.z):(re=0,te=0,Se=0);let me=_t.convert(q.format),Kt=_t.convert(q.type),Me;q.isData3DTexture?(ht.setTexture3D(q,0),Me=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ht.setTexture2DArray(q,0),Me=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(q,0),Me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let ce=I.getParameter(I.UNPACK_ROW_LENGTH),$e=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Jn=I.getParameter(I.UNPACK_SKIP_PIXELS),We=I.getParameter(I.UNPACK_SKIP_ROWS),Nn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qt);let be=T.isDataArrayTexture||T.isData3DTexture,Oe=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){let Ne=J.get(T),ze=J.get(q),Le=J.get(Ne.__renderTarget),lr=J.get(ze.__renderTarget);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Le.__webglFramebuffer),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,lr.__webglFramebuffer);for(let Fn=0;Fn<Ot;Fn++)be&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,J.get(T).__webglTexture,H,qt+Fn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,J.get(q).__webglTexture,Tt,Se+Fn)),I.blitFramebuffer(Zt,Qt,Rt,Ht,re,te,Rt,Ht,I.DEPTH_BUFFER_BIT,I.NEAREST);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||J.has(T)){let Ne=J.get(T),ze=J.get(q);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Oi),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bl);for(let Le=0;Le<Ot;Le++)be?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.__webglTexture,H,qt+Le):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,H),Oe?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,Tt,Se+Le):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ze.__webglTexture,Tt),H!==0?I.blitFramebuffer(Zt,Qt,Rt,Ht,re,te,Rt,Ht,I.COLOR_BUFFER_BIT,I.NEAREST):Oe?I.copyTexSubImage3D(Me,Tt,re,te,Se+Le,Zt,Qt,Rt,Ht):I.copyTexSubImage2D(Me,Tt,re,te,Zt,Qt,Rt,Ht);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Oe?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Me,Tt,re,te,Se,Rt,Ht,Ot,me,Kt,pe.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(Me,Tt,re,te,Se,Rt,Ht,Ot,me,pe.data):I.texSubImage3D(Me,Tt,re,te,Se,Rt,Ht,Ot,me,Kt,pe):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Tt,re,te,Rt,Ht,me,Kt,pe.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Tt,re,te,pe.width,pe.height,me,pe.data):I.texSubImage2D(I.TEXTURE_2D,Tt,re,te,Rt,Ht,me,Kt,pe);I.pixelStorei(I.UNPACK_ROW_LENGTH,ce),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Jn),I.pixelStorei(I.UNPACK_SKIP_ROWS,We),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Nn),Tt===0&&q.generateMipmaps&&I.generateMipmap(Me),Q.unbindTexture()},this.initRenderTarget=function(T){J.get(T).__webglFramebuffer===void 0&&ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ht.setTextureCube(T,0):T.isData3DTexture?ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ht.setTexture2DArray(T,0):ht.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,Q.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};function kd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ce,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=zd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let g=zd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function zd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ve(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let y=h.getComponent(f,g);a.setComponent(f+u,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Vd="data:image/webp;base64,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";var _h,Hd=new Promise(i=>{_h=i}),Nl=new ho().load(Vd,()=>_h(!0),void 0,()=>_h(!1));Nl.colorSpace=ke;Nl.anisotropy=4;function Ul(i,t,e){let n=new Re(t,e);return n.castShadow=n.receiveShadow=!0,i.add(n),n}function Fi(i,t,e){let n=[],s=[],r=[];for(let a=0;a<=t;a++)for(let l=0;l<=i;l++){let c=l/i,h=a/t,u=e(c,h);n.push(u[0],u[1],u[2]),s.push(u[3]??c,u[4]??h);let f=a*(i+1)+l;a<t&&l<i&&r.push(f,f+1,f+i+1,f+1,f+i+2,f+i+1)}let o=new Ce;return o.setAttribute("position",new ae(n,3)),o.setAttribute("uv",new ae(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var xh;function Fl(){return xh||(xh=p_()),xh()}function p_(){let i=[[56,392,396,1,5,-1,394],[68,332,491,0,72,-76,401],[92,262,531,0,142,-132,403],[123,202,578,0,199,-184,405],[171,168,614,2,236,-238,402],[223,143,638,5,260,-262,403],[284,142,650,6,260,-279,404],[332,153,642,6,242,-274,407],[394,178,623,7,222,-270,409],[437,193,608,13,220,-258,412],[458,203,605,23,217,-250,413],[491,217,596,20,225,-231,414],[532,227,585,21,227,-206,416],[587,240,576,30,214,-175,417],[630,254,565,32,222,-119,417],[655,267,554,36,218,-82,417],[675,284,538,49,205,-46,418],[703,317,508,83,209,12,418],[730,355,476,116,208,64,418],[746,382,451,150,196,109,418],[753,405,431,167,179,148,418],[754,417,419,170,171,168,418]],t=rs.smoothstep;function e(A,R=i){let P=0;for(;P<R.length-2&&A>R[P+1][0];)P++;let x=R[P],_=R[P+1],E=R[Math.max(P-1,0)],N=R[Math.min(P+2,R.length-1)],B=_[0]-x[0],G=rs.clamp((A-x[0])/B,0,1);return x.slice(1).map((F,O)=>{O++;let X=(_[O]-E[O])/(_[0]-E[0]),V=(N[O]-x[O])/(N[0]-x[0]);return F+(_[O]-F)*G*G*(3-2*G)+B*G*(1-G)*((1-G)*X-G*V)})}let n=(A,R)=>Math.exp(-A*A-R*R);function s(A,R){let P=Math.abs(A),x=R-455,_=-18*n((P-93)/58,x/31)+9*n((P-94)/70,(x+44)/21),E=39*n(A/29,(x-62)/69)+11*n(A/46,(x+3)/58),N=53*n(A/32,(x-103)/22)+29*n((P-31)/16,(x-109)/18)-6*n(A/36,(x-135)/11),B=12*n((P-106)/72,(x-55)/50),G=10*n(A/52,(x-169)/14)+13*n(A/54,(x-190)/14)-5*n(A/49,(x-215)/19);return _+E+N+B+G}let r=140,o=122,a=Fi(r,o,(A,R)=>{let P=(A-.5)*Math.PI,x=754-R*698,[_,E,N,B,,G]=e(x),F=Math.sin(P),O=Math.cos(P),X=Math.abs(F)*((F<0?_:E)-G),V=(E-_)*.5,ut=.32+.31*t(x,258,371),gt=N+(B-N)*(O+ut*O*(1-O))+s(X,x)*O,ft=1-t(x,214,345)+.6*t(Math.abs(F),.82,1)*(1-t(x,339,409)),Lt=P*18+.019*x+Math.sin(P*6+x*.016),xt=ft*(3.2*Math.sin(Lt)+2.3*Math.sin(2.4*Lt)+1.6*Math.sin(3.1*Lt)),$t=t(Math.abs(F),.66,1)*(1-t(x,324,400)),Xt=G+X*(1-.163*$t),et=x+(1-t(x,60,177))*(31+14*Math.abs(F));return[F*(V+xt),455-x+(1-t(x,60,120))*(6*Math.sin(X*.061)+3*Math.cos(X*.112)+3),gt+O*xt,Xt/1536,1-et/1024]}),l=Fi(70,o,(A,R)=>{let P=(A-.5)*Math.PI,x=754-R*698,[_,E,N,,B]=e(x),G=Math.cos(P),F=-Math.sin(P)*(E-_)*.5,O=431+148*G,X=x<O,V=X?1316-39*G:496-40*G,ut=X?192+167*x/O:570+60*G,gt=a.attributes.position,ft=Math.round(R*o)*(r+1)+(A<.5?r:0),Lt=1-t(Math.min(A,1-A),0,.09),xt=455-x+(1-t(x,60,120))*(6*Math.sin(F*.061)+3*Math.cos(F*.112)+3);return[F+(gt.getX(ft)-Math.sign(F)*(E-_)*.5)*Lt,rs.lerp(xt,gt.getY(ft),Lt),N+(B-N)*G,V/1536,1-ut/1024]});function c(A){return new Ge({map:Nl,emissiveMap:Nl,emissive:16777215,emissiveIntensity:A,color:12566463,roughness:.94})}let h=c(.53),u=c(.27),f=[[441,176,189,615,622],[454,169,198,607,635],[483,175,215,593,629],[513,181,223,586,624],[548,196,232,580,609],[584,218,241,574,593],[588,226,238,578,585]];function d(A){return Fi(20,32,(R,P)=>{let x=588-P*147,_=e(x,f),[E,N]=A<0?_:_.slice(2),B=A===1?R:1-R,G=E+R*(N-E),F=18+18*Math.sin(B*2.9)-12*n((B-.65)/.26,(P-.67)/.25);return[A*(Math.abs(G-406)-12*(1-B)-6*Math.pow(2*P-1,8)),455-x-(1-B)*Math.pow(2*P-1,5)*8,F,(G+(.5-R)*2)/1536,1-(x+4*P)/1024]})}let g=[d(-1),d(1)],y=new Ge({color:14131795,metalness:.34,roughness:.36}),m=new ve({color:16773073,transparent:!0,opacity:.6,depthWrite:!1});function p(A,R,P,x){let _=new qs(P.map(N=>new U(...N))),E=Ul(A,new Pi(_,P.length*4,x,6),R);return E.castShadow=!1,E}let w=[];function S(A,R,P,x,_,E,N){let B=new U(A,455-R,P),G=new li(B,B.clone().add(new U(x*.45,_*.84,E*.72)),B.clone().add(new U(x,_,E))),F=new Pi(G,6,N,4),O=F.getAttribute("position");for(let X=0;X<=6;X++){let V=G.getPointAt(X/6);for(let ut=0;ut<5;ut++){let gt=X*5+ut,ft=new U().fromBufferAttribute(O,gt).lerp(V,(X/6)**1.7*.97);O.setXYZ(gt,ft.x,ft.y,ft.z)}}w.push(F)}for(let A of[-1,1])for(let R=0;R<63;R++){let P=118+R*3.5,x=-4+38*Math.sin(33*R+A),[_,E]=e(P),N=(E-_)/2,B=Math.sin(R*178.3+A),G=1-t(P,230,334);S((N-36)*A,P,x,(33+10*B+6*G)*A,(-18+26*Math.cos(R*3.1))*G-15,11+4*B,2.6+R%5*.51)}for(let A=0;A<86;A++){let R=A*3.6-146+3*Math.cos(A*8),P=89+R*R*.00156,x=.5+.5*Math.sin(R*.057+Math.cos(A*17)*.34);S(R,P,-13+57*Math.sin(A*.511),-37+28*Math.sin(R*.025)+12*Math.sin(A*1.87),27+16*x+7*Math.cos(A*3.05),4,2.1+A%5*.4)}let v=kd(w);w.forEach(A=>A.dispose());let L=new Ge({color:3548970,roughness:.79});return function(){let R=new Qe,P=[],x=new Qe;R.add(x),x.scale.setScalar(1/507);for(let[_,E]of[[a,h],[l,u],[v,L]]){let N=Ul(x,_,E);N.receiveShadow=!1}for(let _ of[-1,1]){let E=Ul(x,g[_<0?0:1],h);E.receiveShadow=!1,E.material.side=nn,p(x,y,[[_*174,-4,161],[_*198,-1,138],[_*209,5,58],[_*209,6,-11],[_*200,-24,-24]],3.5),p(x,m,[[_*183,-2,153],[_*199,1,129],[_*211,7,62]],1.4);let N=new Qe;x.add(N),N.name="eyelid";let B=_*91,G=Fi(24,8,(X,V)=>{let ut=B+(X-.5)*100,gt=454+(V-.5)*39*Math.sin(X*Math.PI)**.76,[ft,Lt,xt,$t]=e(gt),Xt=Math.sqrt(1-(2*ut/(Lt-ft))**2),et=xt+($t-xt)*(Xt+.63*Xt*(1-Xt))+s(ut,gt)*Xt;return[ut,455-gt,et+3,(_<0?315:522)/1536,1-(V>.5?484:427)/1024]}),F=Ul(N,G,h);F.castShadow=!1;let O=[];for(let X=0;X<=10;X++){let V=X/10,ut=B+(V-.5)*94,gt=453+6*Math.sin(V*Math.PI),[ft,Lt,xt,$t]=e(gt),Xt=Math.sqrt(1-(2*ut/(Lt-ft))**2);O.push([ut,455-gt,xt+($t-xt)*(Xt+.63*Xt*(1-Xt))+s(ut,gt)*Xt+5])}p(N,L,O,2),N.visible=!1,P.push(N)}return R.blink=_=>P.forEach(E=>E.visible=_),R}}var vo=new U;function yn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;vo.copy(t),vo[n]=0,vo.normalize();let c=.5*o/(o+a),h=1-vo.angleTo(i)/l;return Math.sign(vo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var or=class i extends xn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,y=new U,m=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),d[w+0]=yn(y,c,"z","y",r,n),d[w+1]=1-yn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[w+0]=1-yn(y,c,"z","y",r,n),d[w+1]=1-yn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[w+0]=1-yn(y,c,"x","z",r,t),d[w+1]=yn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[w+0]=1-yn(y,c,"x","z",r,t),d[w+1]=1-yn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[w+0]=1-yn(y,c,"x","y",r,t),d[w+1]=1-yn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[w+0]=yn(y,c,"x","y",r,t),d[w+1]=1-yn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Gd(i){if(!window.WebGL2RenderingContext)throw new Error("No WebGL");let t=new sr({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"}),e=Math.min(400,Math.max(160,Math.round(i.clientHeight*Math.max(2,devicePixelRatio)/5)*5));t.setSize(e*.8,e,!1);let n=new Ki,s=new hi(-1.2,1.2,1.5,-1.5,.1,24);s.position.set(0,1.84,8),s.lookAt(0,1.36,0);let r=(F,O,X=0,V=0,ut=0)=>(F.add(O),O.position.set(X,V,ut),O),o=(F,...O)=>r(F,new Qe,...O);n.add(new ns(16775669,16761520,1.64)),r(n,new ui(16772575,2.21),-3,6,4),r(n,new ui(13952767,2.25),4,2,-3);let a=new Map;function l(F,O,X,V,ut,gt){return a.has(O)||a.set(O,new Ge({color:O,roughness:.74})),r(F,new Re(X,a.get(O)),V,ut,gt)}let c=new Ii(1,16,12);function h(F,O,X,V,ut,gt,ft=gt,Lt=gt){let xt=l(F,O,c,X,V,ut);return xt.scale.set(gt,ft,Lt),xt}function u(F,O,X,V,ut,gt,ft,Lt,xt){return l(F,O,new or(gt,ft,Lt,2,xt),X,V,ut)}function f(F,O,X,V,ut,gt,ft,Lt=gt){return l(F,O,new ji(gt,Lt,ft,20),X,V,ut)}let d=o(n),g=o(d,0,.65),y=o(g,0,1.203,.015),m=Fl();m.scale.setScalar(1.13),y.add(m);let p=2433589,w=3617608,S=16749602,v=15969928,L=16774623;h(g,p,0,.36,0,.449,.444,.321),f(g,p,0,.216,0,.41,.33,.449).scale.z=.74,f(g,w,0,.061,0,.446,.093,.431).scale.z=.711,f(g,v,0,.789,0,.207,.36),f(g,p,0,.733,0,.268,.156,.318).scale.z=.86;for(let F=0;F<2;F++){let O=l(g,w,new cn(.257+F*.023,.039,7,32),0,.786-F*.081,0);O.rotation.x=Math.PI/2,O.scale.y=.88}let A=[],R=[];for(let F of[-1,1]){let O=o(g,F*.36,.547,0);A.push(O),h(O,p,0,-.171,0,.15,.289,.16),f(O,w,0,-.376,0,.14,.118,.12);let X=o(O,0,-.486,.016);h(X,v,0,-.043,.02,.108,.138,.112),h(X,v,-F*.087,-.021,.081,.054,.075,.06);let V=o(d,F*.213,.66,0);R.push(V),f(V,3489882,0,-.2,0,.187,.476,.154),f(V,5266547,0,-.39,0,.173,.075),u(V,2633801,0,-.516,.058,.379,.234,.492,.101),u(V,L,0,-.606,.081,.401,.107,.524,.052),u(V,S,0,-.495,.256,.209,.088,.099,.036),u(V,L,0,-.505,.303,.139,.031,.019,.009)}let P=o(g,.074,.354,.327),x=new In;x.moveTo(0,.164);for(let F=0;F<4;F++){let O=F*Math.PI/2,X=Math.cos(O),V=Math.sin(O);x.quadraticCurveTo(-.033*X-.033*V,.033*X-.033*V,-.164*X,-.164*V)}l(P,16753447,new ci(x,{depth:.019,bevelSegments:3,bevelThickness:.009,bevelSize:.014,curveSegments:6}),0,0,0).material.emissive.setHex(8073474),l(P,16773022,new ts(x),0,0,.03).scale.setScalar(.87),h(P,16768369,.138,.114,0,.032);let N=r(n,new Re(new Pn(1.64,.47),new He({vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float amount;void main(){gl_FragColor=vec4(.143,.078,.045,amount*exp(-18.*dot(v,v)));}",uniforms:{amount:{value:.29}},transparent:!0,depthWrite:!1})),0,.018,0),{sin:B,PI:G}=Math;return{pose({time:F,action:O,progress:X,lookX:V,lookY:ut,dragging:gt,tilt:ft,still:Lt}){let xt=B(G*X),$t=X*X*(3-2*X),Xt=O==="wave"?Math.min(1,5*X,5-5*X):0,et=O==="spin"?$t*G*2:0,dt=O==="sleep"?$t:0,St=gt&&!Lt?1:0,It=O==="jump"?.207*(4*X*(1-X)):O==="spin"?.107*xt:0,Ft=O==="land"?B(G*3*X)*(1-X):0,st=Lt?0:.017*B(2.9*F),Et=B(16*F)*St;N.material.uniforms.amount.value=.29-It*.73-.21*St,d.rotation.set(0,-.19+V*.16+et,-ft*.22),d.position.y=It+.04*St,d.scale.y=1-.045*Ft-.025*dt-It*.328-(O==="spin"?.029*xt:0),g.position.y=.65+st-.019*dt,g.rotation.z=.062*Xt+.033*ft,y.rotation.set(-.063+.183*ut+.29*dt+.023*B(2.3*F),.088+V*.385,-.04-.102*Xt+.145*dt+.14*ft),m.blink(dt>.36||!Lt&&(F+.53)%4.13<.147),A.forEach((I,nt)=>{let it=nt?1:-1;I.rotation.set(-.15-.44*St-.78*dt,it*.13+(nt?0:.105*Xt),it*(.265+(nt?0:Xt*(1.63+.25*B(X*G*7)))+It*6.3+.64*St+.19*Et*it+.22*Ft)),R[nt].rotation.set(it*(It*2+Et*.36),it*.1,it*(.086+It+.11*St))}),P.rotation.z=-.09+.136*B(10*F)*St+.22*ft+.14*Xt,t.render(n,s)}}}var m_="https://blake-buddy-chat.a279679426.workers.dev/api/chat",g_=location.origin==="http://127.0.0.1:8786",Yn=g_?"/api/chat":m_,x_=`
*{box-sizing:border-box}
[hidden]{display:none!important}
:host{display:block;height:100%;color:#1c3156;font:15px/1.6 system-ui,"PingFang SC","Microsoft YaHei",system-ui,sans-serif;letter-spacing:normal;text-align:left}
.frame{height:100%;display:flex;flex-direction:column;background:#fcf7ec}
.head,.compose,.brand{display:flex;align-items:center}
.head{background:#20375e;color:#fff8e9;padding:12px 10px 12px 16px;gap:4px}
.brand{gap:10px;flex:1}
.face{width:46px;height:46px;border-radius:50%;overflow:hidden;background:#ffcd75;flex-shrink:0}
.face img{width:118%;max-width:none;display:block;margin:-1px 0 0 -9%}
strong{font-family:Outfit,system-ui,sans-serif;display:block;font-size:17px;line-height:1.35}
small{display:block;color:#dce4f5;font-size:12px;line-height:1.5}
button,textarea,a{font:inherit;color:inherit;touch-action:manipulation}
button{cursor:pointer;border:0;padding:0;background:none}
button:disabled{cursor:default}
@media(pointer:fine){button:focus-visible,a:focus-visible{outline:3px solid #ea9224;outline-offset:1px}}
.icon{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center}
.icon:hover:not(:disabled){background:#ffffff21}
svg{width:21px;height:21px;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.9;fill:none}
.log{min-height:0;overflow-y:auto;overscroll-behavior:contain;flex:1;padding:20px 16px 10px;scrollbar-width:thin;background:radial-gradient(#6e4f2b12 .85px,transparent 1px) 0 0/15px 15px}
.msg{background:white;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:5px 17px 17px 17px;box-shadow:0 1px 2px #61462412;border:1px solid #eadfcc;padding:10px 14px;margin-bottom:12px;width:fit-content;max-width:91%}
.me{margin-left:auto;background:#253e6d;color:white;border:0;border-radius:17px 5px 17px 17px}
.wait{color:#82521c}
.picks{display:grid;gap:8px;justify-items:start;padding:4px 0}
.pick{display:flex;gap:12px;align-items:center;text-align:left;border-radius:20px;border:1px solid #dec39d;padding:8px 14px;background:#fff6dd;font-size:14px;font-weight:600;min-height:41px}
.pick::after{content:"\u2197";color:#a35d0c}
.pick:hover{border-color:#ca7512;background:#ffe5ae}
.error{font-size:14px;color:#8a3519}
.matches{border-top:1px solid #eadfcc;margin-top:6px;padding-top:8px;color:#233e6a}
.matches small{color:#675e51}
.error button,a{display:block;width:fit-content;text-decoration:underline;text-underline-offset:3px;font-weight:650;padding:5px 0}
.error button:disabled{color:#635c54;text-decoration:none;font-variant-numeric:tabular-nums}
.footer{padding:10px 14px 12px}
.confirm{background:#fff3d7;color:#50361c;display:flex;align-items:center;gap:6px;padding:6px 12px;font-size:14px;border-bottom:1px solid #decaab}
.confirm span{flex:1}
.confirm button{min-height:40px;padding:0 8px;font-weight:650}
.confirm .erase{background:#86371b;color:white;border-radius:12px;padding:0 12px}
.compose{border-radius:22px;border:1px solid #cbbda5;background:white;gap:4px;padding:5px 5px 5px 15px}
.compose:focus-within{border-color:#4b6285;box-shadow:0 0 0 2px #29539116}
textarea{min-width:0;flex:1;font-size:16px;line-height:23px;resize:none;max-height:92px;outline:none;border:0;background:none;margin:0;padding:0}
textarea::placeholder{color:#736c63}
.send{background:#ffbf56;color:#152b4c}
.send:hover:not(:disabled){background:#ffa936}
.send:disabled{background:#eeeae2;color:#8b867d}
.note{color:#706556;font-size:12px;line-height:1.4;text-align:center;margin-top:8px}
@media(max-height:520px){.head{padding-block:5px}.face{width:38px;height:38px}.footer{padding-block:6px}.log{padding-block:8px}.note{margin-top:4px}}
`;function Wd(i,t,e){let n=document.createElement("dialog");n.id="blake-chat";let s=i("\u8FF7\u4F60\u4E01\u4E01","Mini Blake");n.setAttribute("aria-label",s);let r=document.createElement("style");r.textContent=`
 #blake-chat{position:fixed;inset:var(--chat-y,0) max(14px,env(safe-area-inset-right)) auto auto;
 width:min(376px,calc(100vw - 28px));height:var(--chat-h,490px);max-width:none;max-height:none;
 margin:0;padding:0;box-sizing:border-box;border:1px solid #35261b30;border-radius:24px;
 box-shadow:0 18px 65px #20181336,0 4px 12px #261d1714;overflow:hidden;background:#fcf7ec;outline:none}
 #blake-chat::backdrop{background:#18152321}
 body:has(#blake-chat[open]){overflow:hidden}
 @media(prefers-reduced-motion:no-preference){#blake-chat[open]{animation:mini-open .21s ease-out}}
 @keyframes mini-open{from{opacity:0;transform:translateY(12px) scale(.98)}}
 `,document.head.append(r);let o=document.createElement("section"),a=o.attachShadow({mode:"open"});n.append(o),document.body.append(n);let l=st=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${st}"/></svg>`,c=l("M12 19V5m-7 7 7-7 7 7"),h=i("\u6E05\u7A7A\u6B64\u6D4F\u89C8\u5668\u7684\u8BB0\u5F55","Clear this browser\u2019s history"),u=i("\u5173\u95ED","Close"),f=Yn?i("\u8BF4\u8BF4\u4F60\u60F3\u505A\u7684\u4E8B\u2026","What are you working on?"):i("\u641C\u9879\u76EE\u3001\u7ECF\u9A8C\u6216\u670D\u52A1\u2026","Find a project or service\u2026");a.innerHTML=`<style>${x_}</style>
 <div class="frame">
  <div class="head">
   <div class="brand"><div class="face"><img alt=""></div><div><strong>${s} <span style="color:#ffcd75">\u2726</span></strong>
   <small>${Yn?"Agnes 3.0 Flash":i("Blake \u7684\u7F51\u7AD9\u5411\u5BFC","Blake\u2019s site guide")}</small></div></div>
   <button class="icon reset" title="${h}" aria-label="${h}">${l("M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7")}</button>
   <button class="icon close" title="${u}" aria-label="${u}" autofocus>${l("M6 6l12 12M6 18 18 6")}</button>
  </div>
  <div class="confirm" hidden role="group" aria-label="${h}"><span>${i("\u6E05\u7A7A\u672C\u5730\u8BB0\u5F55\uFF1F","Clear chat history?")}</span>
   <button class="cancel">${i("\u53D6\u6D88","Cancel")}</button><button class="erase">${i("\u6E05\u7A7A","Clear")}</button>
  </div>
  <div class="log" role="log" aria-live="polite" tabindex="0"></div>
  <div class="footer">
   <div class="compose"><textarea maxlength="600" rows="1" enterkeyhint="send" placeholder="${f}" aria-label="${f}"></textarea><button class="send icon"></button></div>
   <div class="note" role="status"></div>
  </div>
 </div>`;let d=st=>a.querySelector(st);d("img").src=t;let g=d(".log"),y=d("textarea"),m=d(".send"),p=d(".reset");Yn||(y.maxLength=90);let w=new URL(i("/","/en/"),t),S=location.pathname.split("/").pop();function v(){if(!S||S==="index.html"||S.startsWith("from-")){let st=["coaching","bio","training","honors","contact"].find(Et=>{let I=document.getElementById(Et);return I&&I.getBoundingClientRect().top<innerHeight*.6&&I.getBoundingClientRect().bottom>innerHeight*.25});return st?"index.html#"+st:"index.html"}return/^[a-z0-9_-]+\.html$/i.test(S)?S:"index.html"}let L=[[i("AI \u79C1\u6559\u600E\u4E48\u5408\u4F5C\uFF1F","How does coaching work?"),i("\u6628\u5929\u54EA\u4EF6\u4E8B\u6700\u803D\u8BEF\u4F60\uFF1F\u628A\u9690\u79C1\u906E\u597D\uFF0C\u62FF\u4E2A\u4F8B\u5B50\u8DDF\u4E01\u4E01\u4E00\u8D77\u8BD5\u3002\u7B2C\u4E8C\u904D\u4F60\u6765\u64CD\u4F5C\uFF0C\u5361\u4E86\u5C31\u95EE\u4ED6\u3002\u79C1\u6559\u9875\u80FD\u627E\u5230\u5FAE\u4FE1\uFF0C\u4E5F\u6709\u73B0\u6210\u7684\u63D0\u95EE\u6A21\u677F\u3002","Bring one time-consuming task and a redacted example. Build a first version with Blake, then try it independently. The coaching page has a brief and a WeChat contact."),"#coaching",i("\u53BB\u770B\u79C1\u6559\u670D\u52A1","Explore coaching")],[i("\u6211\u60F3\u81EA\u52A8\u6574\u7406 AI \u65E9\u62A5","Can I automate an AI digest?"),i("\u53EF\u4EE5\u5148\u770B AI Daily Digest\u3002\u5B83\u628A RSS\u3001Hacker News \u548C V2EX \u7684\u6D88\u606F\u6574\u7406\u6210\u4E2D\u6587\u7B80\u62A5\uFF0C\u6838\u5BF9\u6765\u6E90\u540E\u518D\u9001\u8FDB\u516C\u4F17\u53F7\u8349\u7A3F\u7BB1\u3002","AI Daily Digest turns RSS, Hacker News and V2EX into a Chinese briefing for review before sending it to WeChat drafts."),"ai-daily-digest.html",i("\u67E5\u770B\u65E9\u62A5\u5B9E\u6D4B","See AI Daily Digest")],[i("\u6709\u54EA\u4E9B\u5F00\u6E90\u9879\u76EE\uFF1F","Show me the projects"),i("\u6211\u4F1A\u5148\u901B\u6296\u97F3 AI \u9700\u6C42\u96F7\u8FBE\uFF0C\u770B\u770B\u8BC4\u8BBA\u91CC\u5927\u5BB6\u90FD\u5728\u6101\u5565\u3002\u8981\u7B7E\u5408\u540C\u5C31\u8BD5\u8BD5\u300C\u7B7E\u524D\u770B\u770B\u300D\u3002\u60F3\u73A9 Web3\uFF1F\u7FFB\u7FFB\u8FFD\u5149\u8005\u548C BountyLand\u3002","Explore the Douyin demand radar and contract checker for everyday tasks, or Oracle Capital and BountyLand for Web3."),"projects.html",i("\u6253\u5F00\u9879\u76EE\u5E93","Browse projects")]],A=S?.startsWith("note-")||S?.startsWith("guide-")?i("\u8FD9\u7BC7\u6587\u7AE0\u91CC\u6709\u4EC0\u4E48\u6211\u80FD\u76F4\u63A5\u8BD5\u7684\uFF1F","What can I try from this article?"):document.querySelector("main.detail")?i("\u8FD9\u4E2A\u9879\u76EE\u600E\u4E48\u8FD0\u884C\uFF1F\u54EA\u4E9B\u529F\u80FD\u5DF2\u7ECF\u9A8C\u8BC1\u8FC7\uFF1F","How do I run this project? What has been tested?"):"";A&&(L[1]=[A,"",S,document.title.slice(0,100)]);let R=[],P=null,x=0,_,E=i("\u91CD\u65B0\u53D1\u9001","Retry");function N(){clearTimeout(_);let st=Math.ceil((x-Date.now())/1e3),Et=d(".error button");if(!Et||st<=0){x=0,Et&&(Et.textContent=E,Et.disabled=!1),Lt();return}let I=st<60?i(st+" \u79D2",st+"s"):st<3600?i(Math.ceil(st/60)+" \u5206\u949F",Math.ceil(st/60)+" min"):i(Math.ceil(st/3600)+" \u5C0F\u65F6",Math.ceil(st/3600)+" h");Et.disabled=!0,Et.textContent=i(I+"\u540E\u53EF\u91CD\u8BD5","Retry in "+I),_=setTimeout(N,st>120?15e3:1e3)}let B="blake.mini.v1."+(Yn?"chat":"guide")+"."+i("zh","en"),G=d(".confirm");function F(st){let Et=st?i("\u672C\u6D4F\u89C8\u5668\u4FDD\u5B58\u6700\u8FD1 20 \u8F6E\u3002","Last 20 turns saved in this browser."):i("\u672C\u6B21\u8BB0\u5F55\u4EC5\u5728\u5F53\u524D\u9875\u9762\u53EF\u7528\u3002","History is only available on this page.");d(".note").textContent=Et+(Yn?i("\u95EE\u9898\u548C\u8FD1\u671F\u5BF9\u8BDD\u4F1A\u53D1\u7ED9 Agnes AI\uFF0C\u8BF7\u52FF\u8F93\u5165\u9690\u79C1\u4FE1\u606F\u3002"," Questions and recent context go to Agnes AI. Avoid private details."):i("\u4EC5\u641C\u7D22\u672C\u7AD9\u5185\u5BB9\u3002"," Site search only."))}function O(st){return Array.isArray(st)&&st.length===2&&typeof st[0]=="string"&&/^(?:[a-z0-9_-]+\.html)?(?:#[a-z0-9_-]+)?$/i.test(st[0])&&st[0].length>0&&typeof st[1]=="string"&&st[1].length<=200}function X(){try{let st=JSON.parse(localStorage.getItem(B)||"[]");return Array.isArray(st)?st.slice(-20).filter(Et=>Array.isArray(Et)&&Et.length===3&&typeof Et[0]=="string"&&Et[0].length<=600&&Et[0].trim()&&typeof Et[1]=="string"&&Et[1].length<=2400&&Et[1].trim()&&Array.isArray(Et[2])&&Et[2].length<=3&&Et[2].every(O)):[]}catch{return F(!1),[]}}function V(st,Et,I=[]){R=[...R,[st,Et,I.filter(O)]].slice(-20);try{localStorage.setItem(B,JSON.stringify(R)),F(!0)}catch{F(!1)}}function ut(st,Et){for(let[I,nt]of Et){let it=document.createElement("a");it.href=new URL(I,w),it.textContent=nt,it.onclick=()=>n.close(),st.append(it)}}function gt(){if(xt(),R=X(),!!R.length){d(".picks").remove();for(let[st,Et,I]of R)ft(st,"me"),ut(ft(Et),I);Yn||$t()}}addEventListener("storage",st=>{if(st.key===B||st.key===null){let Et=y.value;if(P&&st.newValue!==null)return;gt(),y.value=Et,Lt(),g.scrollTop=g.scrollHeight}});function ft(st,Et=""){let I=document.createElement("div");return I.className="msg "+Et,I.textContent=st,g.append(I),I}function Lt(){m.disabled=!P&&(!y.value.trim()||Date.now()<x),m.innerHTML=P?l("M6 6h12v12H6z"):c,m.setAttribute("aria-label",P?i("\u505C\u6B62","Stop"):i("\u53D1\u9001","Send")),y.style.height="auto",y.style.height=y.scrollHeight+"px"}function xt(){G.hidden=!0,clearTimeout(_),x=0,P?.abort(),P=null,R=[],y.value="",Lt(),g.replaceChildren(),ft(Yn?i("\u55E8\uFF0C\u6211\u662F\u8FF7\u4F60\u4E01\u4E01\u3002\u521A\u624D\u770B\u5230\u54EA\u513F\u4E86\uFF1F\u4F60\u4E5F\u53EF\u4EE5\u76F4\u63A5\u8BF4\u624B\u5934\u5728\u5FD9\u5565\uFF0C\u6211\u5E2E\u4F60\u7FFB\u7FFB\u4E01\u4E01\u5199\u8FC7\u7684\u7B14\u8BB0\u548C\u505A\u8FC7\u7684\u5DE5\u5177\u3002","I\u2019m Mini Blake. Ask about this page or your next idea. I can look up Blake\u2019s projects and field notes."):i("\u55E8\uFF0C\u6211\u662F\u8FF7\u4F60\u4E01\u4E01\u3002\u60F3\u4ECE\u54EA\u91CC\u5F00\u59CB\u901B\uFF1F\u4E5F\u53EF\u4EE5\u8F93\u5165\u5173\u952E\u8BCD\uFF0C\u6BD4\u5982\u300C\u8857\u91C7\u300D\u6216\u300CWeb3\u300D\u3002","Hi, I\u2019m Mini Blake. Pick a topic or search this site for \u201CWeb3\u201D or \u201CAI coaching\u201D.")),$t()}function $t(){let st=document.createElement("div");st.className="picks";for(let[I,nt,it,at]of L){let Q=document.createElement("button");Q.className="pick",Q.textContent=I,Q.onclick=()=>{if(Yn)return St(I);d(".picks")?.remove(),ft(I,"me");let ct=document.createElement("a");ct.href=new URL(it,w),ct.textContent=at,ct.onclick=()=>n.close(),V(I,nt,[[it,at]]),ft(nt).append(ct),$t(),g.scrollTop=ct.parentNode.previousSibling.offsetTop-g.offsetTop-6},st.append(Q)}let Et=document.createElement("a");Et.href=new URL("lab.html",w),Et.textContent=i("\u6253\u5F00 AI \u5B9E\u9A8C\u5BA4 \u2197","Open the AI Lab \u2197"),st.append(Et),g.append(st)}function Xt(st,Et,I){function nt(){let at=new Set(st.toLowerCase().match(/[a-z0-9+#]+|[\u3400-\u9fff]{2,}/gu)||[]);for(let J of[...at])if(/^[\u3400-\u9fff]{3,}$/u.test(J))for(let ht=0;ht<J.length-1;ht++)at.add(J.slice(ht,ht+2));let Q=/早报|简报|daily digest|rss/i.test(st)?"ai-daily-digest.html":/私教|合作|coaching|contact|咨询/i.test(st)?"index.html#coaching":/抖音|需求雷达|douyin/i.test(st)?"douyin-ai-demand-radar.html":null,ct=(window.blakeCatalog||[]).map(([J,ht,Ut,Yt,C])=>{let M=i(Ut,Yt)[1],W=[...Ut,...Yt,C].join(" ").toLowerCase(),K=Q===J?1e3:0;for(let tt of at)W.includes(tt)&&(K+=(tt==="ai"||tt==="\u9879\u76EE"||tt==="the"||tt==="how"?1:Math.min(12,tt.length)*3)*(M.toLowerCase().includes(tt)?3:1));return{path:J,title:M,score:K}}).filter(J=>J.score>0).sort((J,ht)=>ht.score-J.score).slice(0,3);Et(ct)}if(window.blakeCatalog)return nt();let it=document.createElement("script");it.src=new URL("search-data.js?v=lab18",t),it.onload=nt,it.onerror=I,document.head.append(it)}function et(st){y.value="",Lt(),d(".picks")?.remove(),ft(st,"me");let Et=ft(i("\u6B63\u5728\u67E5\u627E\u2026","Searching\u2026"));g.scrollTop=g.scrollHeight,Xt(st,I=>{Et.isConnected&&(Et.textContent=I.length?i("\u53EF\u4EE5\u5148\u770B\u8FD9\u51E0\u9875\u3002","Here are some places to start."):i("\u6CA1\u627E\u5230\u5339\u914D\u7684\u9875\u9762\u3002\u8BD5\u8BD5\u77ED\u4E00\u70B9\u7684\u5173\u952E\u8BCD\uFF0C\u6216\u76F4\u63A5\u6D4F\u89C8\u9879\u76EE\u5E93\u3002","No matches. Try fewer words or browse all projects."),I.length||I.push({path:"projects.html",title:i("\u9879\u76EE\u5E93","All projects")}),V(st,Et.textContent,I.map(nt=>[nt.path,nt.title+" \u2197"])),ut(Et,I.map(nt=>[nt.path,nt.title+" \u2197"])),g.scrollTop=Et.offsetTop-g.offsetTop-10)},()=>{Et.textContent=i("\u76EE\u5F55\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Could not load the catalog. Please retry.")})}function dt(st,Et){let I=document.createElement("div");I.className="matches";let nt=document.createElement("small");nt.textContent=i("\u7AD9\u5185\u5339\u914D","From this site"),I.append(nt),st.append(I);function it(at){if(!st.isConnected)return;let Q=L.find(([J])=>J===Et),ct=Q?[Q.slice(2)]:at.slice(0,2).map(J=>[J.path,J.title]);ct.length||ct.push(["projects.html",i("\u6D4F\u89C8\u9879\u76EE\u5E93","Browse projects")]),ut(I,ct.map(([J,ht])=>[J,ht+" \u2197"])),g.scrollTop=st.offsetTop-g.offsetTop-8}Xt(Et,it,()=>it([]))}async function St(st){if(!st||P||Date.now()<x)return;if(!Yn)return et(st);d(".picks")?.remove(),d(".error")?.remove(),y.value.trim()===st&&(y.value="");let Et=0,I="",nt=P=new AbortController,it=setTimeout(()=>nt.abort("timeout"),28e3),at=ft(st,"me"),Q=ft(i("\u6B63\u5728\u60F3\u2026","Thinking\u2026"),"wait");g.scrollTop=g.scrollHeight,Lt();try{let ct=await fetch(Yn,{method:"POST",credentials:"omit",redirect:"error",headers:{"Content-Type":"application/json"},signal:nt.signal,body:JSON.stringify({question:st,page:v(),history:R.slice(-3).map(([Ut,Yt])=>[Ut,Yt.slice(0,900)]),lang:i("zh","en")})});if(ct.status===429){let Ut=Number(ct.headers.get("Retry-After"));Number.isInteger(Ut)&&Ut>0&&(Et=Math.min(Ut,86400)),I=ct.headers.get("X-Chat-Limit")}if(!ct.ok)throw new Error(String(ct.status));let J=await ct.json();if(typeof J.answer!="string"||!J.answer.trim())throw new Error;if(P!==nt)return;Q.className="msg",Q.textContent=J.answer;let ht=Array.isArray(J.refs)?J.refs.filter(O).slice(0,3).map(([Ut,Yt],C)=>[Ut,"["+(C+1)+"] "+Yt.slice(0,175)+" \u2197"]):[];if(ut(Q,ht),!ht.length&&J.page&&["#coaching","projects.html","library.html","ai-daily-digest.html","douyin-ai-demand-radar.html"].includes(J.page)){let Ut=document.createElement("a");Ut.href=new URL(J.page,w),Ut.textContent=i("\u6253\u5F00\u76F8\u5173\u9875\u9762 \u2197","Open related page \u2197"),Ut.onclick=()=>n.close(),ht.push([J.page,Ut.textContent]),Q.append(Ut)}V(st,J.answer,ht)}catch(ct){if(P!==nt)return;let J=nt.signal.aborted&&nt.signal.reason!=="timeout";Q.className="msg error";let ht=I==="daily"?i("AI \u5DF2\u8FBE\u6BCF\u65E5\u4E0A\u9650\uFF0C\u5317\u4EAC\u65F6\u95F4 8 \u70B9\u91CD\u7F6E\u3002","Daily AI limit reached. Resets at 00:00 UTC."):I==="minute"?i("\u8FD9\u5206\u949F\u7684\u95EE\u9898\u6709\u70B9\u591A\uFF0C\u7A0D\u540E\u518D\u8BD5\u3002","Too many questions this minute. Try again soon."):i("AI \u6682\u65F6\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002","Message limit reached. Try again later.");Q.textContent=J?i("\u5DF2\u505C\u6B62\u56DE\u590D\u3002","Reply stopped."):ct.message==="429"?ht:i("\u6682\u65F6\u6CA1\u8FDE\u4E0A Agnes\uFF0C\u7A0D\u540E\u518D\u8BD5\u3002","Couldn\u2019t reach Agnes. Try again shortly.");let Ut=document.createElement("button");Ut.textContent=E,Ut.onclick=()=>{at.remove(),St(st)},Q.append(Ut),Et&&(x=Date.now()+Et*1e3,N()),J||dt(Q,st)}finally{clearTimeout(it),P===nt&&(P=null,Lt(),g.scrollTop=Math.min(g.scrollHeight,Q.offsetTop-g.offsetTop-8))}}m.onclick=()=>P?P.abort():St(y.value.trim()),y.oninput=Lt,y.onkeydown=st=>{st.stopPropagation(),st.key==="Enter"&&!st.isComposing&&!st.shiftKey&&(st.preventDefault(),St(y.value.trim()))},p.onclick=()=>{G.hidden=!1,d(".cancel").focus({preventScroll:!0})},d(".cancel").onclick=()=>{G.hidden=!0,p.focus({preventScroll:!0})},d(".erase").onclick=()=>{try{localStorage.removeItem(B)}catch{d(".note").textContent=i("\u65E0\u6CD5\u5220\u9664\u4FDD\u5B58\u7684\u8BB0\u5F55\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u8BBE\u7F6E\u3002","Could not clear history. Check browser settings.");try{if(localStorage.getItem(B))return}catch{}}xt(),p.focus({preventScroll:!0})},n.oncancel=st=>{G.hidden||(st.preventDefault(),d(".cancel").click())},d(".close").onclick=()=>n.close(),n.onclick=st=>{st.target===n&&n.close()},n.onclose=()=>{G.hidden=!0,e()};let It=window.visualViewport;function Ft(){let st=It?.height||innerHeight,Et=st<540?6:18,I=Math.min(490,st-2*Et);n.style.setProperty("--chat-h",I+"px"),n.style.setProperty("--chat-y",(It?.offsetTop||0)+st-I-Et+"px")}for(let st of["resize","scroll"])It?.addEventListener(st,()=>{n.open&&Ft()});return F(!0),gt(),()=>{Ft(),n.showModal(),Lt(),x&&N(),g.scrollTop=g.scrollHeight,matchMedia("(pointer:fine)").matches&&y.focus({preventScroll:!0})}}var __=`
.blake-buddy{
 --w:104px; margin-bottom:max(10px,env(safe-area-inset-bottom)); --blue:#192e54;
 position:fixed; top:0; left:0; width:var(--w); height:calc(var(--w)*1.25);
 box-sizing:border-box;z-index:8; pointer-events:none; user-select:none; -webkit-user-select:none;
 font:700 13px/1.35 Outfit,"PingFang SC","Microsoft YaHei",system-ui,sans-serif;
}
.blake-buddy button{
 position:absolute; display:grid; place-items:center; margin:0; padding:0; border:0;
 background:transparent; color:var(--blue); text-decoration:none; pointer-events:auto;
 cursor:pointer; border-radius:36%; -webkit-tap-highlight-color:transparent;
}
.blake-buddy button:focus-visible{outline:3px solid #e5740b;outline-offset:1px}
.blake-buddy .buddy-figure{
 inset:0; width:100%; height:100%; cursor:grab; touch-action:none;
 -webkit-touch-callout:none; filter:drop-shadow(0 5px 4px #40281226);
}
.blake-buddy .buddy-figure:active{cursor:grabbing}
.blake-buddy .buddy-figure>*{
 position:absolute; inset:0; display:block; width:100%!important; height:100%!important;
 object-fit:contain; pointer-events:none;
}
.blake-buddy .buddy-tab{
 width:38px; height:38px; top:-10px; right:-6px; touch-action:manipulation;
}
.blake-buddy .buddy-tab svg{
 width:22px;height:22px; background:#fff8eb; padding:3px; border-radius:50%;
 border:1px solid #d4bf9a; box-shadow:0 2px 4px #5935031f;
}
.blake-buddy .buddy-tab:is(:hover,:focus-visible) svg{background:#ffce75}
.blake-buddy.is-dragged .buddy-tab{visibility:hidden}
.blake-buddy.is-folded{width:44px;height:44px}
.blake-buddy.is-folded .buddy-tab{inset:0;width:100%;height:100%}
.blake-buddy.is-folded .buddy-tab svg{
 width:36px; height:36px; padding:5px; color:#192e54; background:#ffdb96;
 border:1px solid #eba34b; box-shadow:0 2px 0 #a9561f,0 4px 8px #462d2026;
}
.blake-buddy .buddy-line{
 position:absolute; top:18%; right:95%; width:max-content; max-width:min(175px,50vw);
 padding:7px 11px; background:#fffbf0; border:1px solid #cfb998; border-radius:14px 14px 3px 14px;
 box-shadow:0 3px 0 #8b643922,0 7px 16px #48321612; color:#233456;
 text-align:center;text-wrap:balance;overflow-wrap:normal;
}
.blake-buddy.is-left .buddy-line{right:auto;left:95%;border-radius:14px 14px 14px 3px}
.blake-buddy .buddy-line:empty,.blake-buddy.is-folded .buddy-figure,
.blake-buddy.is-folded .buddy-line,.blake-buddy[hidden]{display:none}
@media(max-width:1050px){.blake-buddy{--w:84px}}
@media(max-width:760px),(max-height:580px){
 .blake-buddy{--w:72px;font-size:12px}
 .blake-buddy .buddy-line{padding:6px 9px}
}
@media(max-width:365px),(max-height:680px){.blake-buddy{--w:58px}}
@media(max-width:760px){
 .blake-buddy.is-folded{width:26px}
 .blake-buddy.is-folded .buddy-tab{width:27px;left:5px}
 .blake-buddy.is-folded .buddy-tab svg{
  width:27px;height:38px;padding:4px 2px 4px 4px;border-right:0;
  border-radius:14px 0 0 14px;box-shadow:0 2px 6px #4623002b
 }
}
@media print{.blake-buddy{display:none}}
`,y_='<path d="M5 12h14" stroke-width="3" stroke-linecap="round"/>',v_='<path d="M1 9.5 4 5m19 4.5L20 5M10 11q2-1.6 4 0M2 9h7q1 0 1 1v3c0 5-9 5-9 0v-3q0-1 1-1Zm13 0h7q1 0 1 1v3c0 5-9 5-9 0v-3q0-1 1-1Z" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"/>',Mo=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Xd="blake.figure.v1";function qd(i,t){if(document.querySelector(".blake-buddy"))return;let e=document.documentElement.lang==="en",n=(Z,_t)=>e?_t:Z,s=document.createElement("style");s.textContent=__,document.head.append(s);let r=document.createElement("div");r.className="blake-buddy",r.innerHTML=`<button type="button" class="buddy-figure"><canvas aria-hidden="true"></canvas></button>
 <button type="button" class="buddy-tab"><svg box-sizing="border-box" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none"></svg></button>
 <span class="buddy-line" role="status"></span>`,document.body.append(r);let o=r.querySelector(".buddy-figure"),a=r.querySelector("canvas"),l=r.querySelector(".buddy-tab"),c=r.querySelector(".buddy-line"),h=n("\u70B9\u6211\u804A\u5929\uFF0C\u4E5F\u80FD\u62D6\u52A8\u54E6","Tap to chat or drag me!"),u=n("\u6211\u662F\u8FF7\u4F60\u4E01\u4E01\uFF0C\u70B9\u6211\u804A\u5929\uFF0C\u62D6\u52A8\u6216\u6309\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u6309 Home \u590D\u4F4D\uFF0C\u6309 Esc \u6536\u8D77","Mini Blake. Tap to chat. Drag or use arrow keys to move. Home resets, Escape hides.");o.setAttribute("aria-label",u),o.title=h,o.setAttribute("aria-haspopup","dialog");let f=Wd(n,t,()=>{Ut(),o.focus({preventScroll:!0}),Vt()}),d=matchMedia("(prefers-reduced-motion: reduce)"),g=matchMedia("(max-width: 760px)"),y=document.querySelector("#nav"),m=document.querySelector(".treasure"),p;try{p=JSON.parse(localStorage.getItem(Xd))}catch{}let w=p?.folded===!0,S=w,v=!1,L=Array.isArray(p?.at)&&p.at.length===2&&p.at.every(Number.isFinite)?p.at:null;function A(){try{localStorage.setItem(Xd,JSON.stringify({folded:w,at:L}))}catch{}}let R=0,P=0,x,_,E,N,B,G,F=null,O,X;function V(Z="",_t=1850){clearTimeout(X),clearTimeout(O),c.textContent=Z,Z&&(O=setTimeout(()=>c.textContent="",_t))}function ut(Z,_t){R=Mo(Z,E,B),P=Mo(_t,N,G),r.style.transform="translate3d("+Math.round(R)+"px,"+Math.round(P)+"px,0)",r.classList.toggle("is-left",R+x/2<innerWidth/2)}function gt(){let Z=Math.max(10,parseFloat(getComputedStyle(r).getPropertyValue("margin-bottom"))||0);x=r.offsetWidth,_=r.offsetHeight,E=6,N=Math.max(10,(y?.offsetHeight||0)+4),B=Math.max(E,document.documentElement.clientWidth-x-6),G=Math.max(N,innerHeight-_-Z)}function ft(){if(r.hidden||F)return;gt();let Z=B-(g.matches?0:12),_t=G-(g.matches?0:6);L&&!w&&(Z=E+L[0]*(B-E),_t=N+L[1]*(G-N)),w&&(Z=B,_t=N+(G-N)*.5);let yt=document.querySelector(".back-top");if(!L&&yt&&Z+x>innerWidth-120&&(_t=Math.min(_t,G-70)),m&&g.matches&&!w&&!L&&window.scrollY<135){let Jt=m.getBoundingClientRect();_t=Math.min(_t,Math.max(_t-82,Jt.top+window.scrollY-_-5)),innerHeight<635&&(Z=E,_t=(document.querySelector(".hero .jump")?.getBoundingClientRect().bottom||245)+window.scrollY+4)}ut(Z,_t),c.style.maxWidth=Math.max(96,Math.min(175,Math.max(R,innerWidth-R-x)-12))+"px"}function Lt(){L=[(R-E)/Math.max(1,B-E),(P-N)/Math.max(1,G-N)],A()}let xt={time:0,lookX:0,lookY:0,tilt:0,action:"idle",progress:0,dragging:!1,still:!1},$t,Xt,et=!1,dt=!0,St=0,It=0,Ft=0,st=0,Et=0,I=0,nt=0,it={wave:1.35,spin:1.1,jump:.88,land:.48,sleep:1.5};function at(){if(et)return;et=!0;let Z=document.createElement("img");Z.alt="",Z.draggable=!1,Z.src=t,Z.onerror=()=>r.remove(),o.replaceChildren(Z),$t=null}a.addEventListener("webglcontextlost",at);function Q(){cancelAnimationFrame(St),clearTimeout(It),St=It=Ft=0}function ct(){dt||(clearTimeout(It),St||(St=requestAnimationFrame(ht)))}function J(Z){st=0,xt.action=Z,xt.progress=xt.still?.42:0,xt.still&&Z!=="idle"&&(clearTimeout(Xt),Xt=setTimeout(()=>{xt.action="idle",xt.progress=0,ct()},1200)),ct()}function ht(Z){if(St=0,dt)return;let _t=Math.max(0,Math.min(.1,(Z-(Ft||Z))/1e3));if(Ft=Z,!xt.still){xt.time+=_t,st+=_t;let yt=1-Math.exp(-11*_t);xt.lookX+=(Et-xt.lookX)*yt,xt.lookY+=(I-xt.lookY)*yt,xt.tilt+=(nt-xt.tilt)*yt,nt*=Math.exp(-8*_t),xt.action!=="idle"?(xt.progress=Math.min(1,xt.progress+_t/it[xt.action]),xt.progress===1&&xt.action!=="sleep"&&(xt.action="idle")):st>28&&!F&&J("sleep")}if(!et)try{$t||($t=i(a)),$t.pose(xt)}catch{at()}if(xt.still||et||xt.action==="sleep"&&xt.progress===1){Ft=0;return}xt.dragging||xt.action!=="idle"?ct():It=setTimeout(ct,47)}function Ut(){let Z=document.hidden||!!document.querySelector("dialog[open],#links.open")||g.matches&&document.activeElement?.matches('input:not([type="range"]),textarea,select');Z&&F&&At(!1),r.hidden=!!Z,dt=Z||w,xt.still=d.matches||document.body.classList.contains("paused"),Q(),xt.still&&Object.assign(xt,{action:"idle",progress:0,tilt:0,lookX:0,lookY:0}),ft(),ct()}function Yt(){if(S||L||F)return;let Z=g.matches&&(m?scrollY>innerHeight*.56:!!document.querySelector(".mast,.back-top"));Z!==v&&(v=Z,C(v))}function C(Z){w=Z,V(),r.classList.toggle("is-folded",Z),l.querySelector("svg").innerHTML=Z?v_:y_,l.setAttribute("aria-expanded",String(!Z)),l.title=Z?n("\u5524\u8D77\u8FF7\u4F60\u4E01\u4E01","Bring back Mini Blake"):n("\u6536\u8D77\u8FF7\u4F60\u4E01\u4E01","Tuck Mini Blake away"),l.setAttribute("aria-label",l.title),Ut()}l.onclick=()=>{S=!0,C(!w),A(),w?l.focus({preventScroll:!0}):(o.focus({preventScroll:!0}),J("wave"),V(n("\u6211\u56DE\u6765\u5566\uFF01","I\u2019m back!")))};let M=m?[[".strum","spin",n("\u6765\u6BB5\u5373\u5174\uFF01","Guitar solo!")],[".film","wave",n("\u4E09\u3001\u4E8C\u3001\u4E00\uFF0C\u7B11\uFF01","Three, two, smile!")],[".bot-play","jump",n("\u78B0\u4E2A\u62F3\uFF01","Fist bump!")],[".flower-pot","jump",n("\u957F\u9AD8\u4E00\u70B9\uFF01","Grow, little sprout!")],[".sky-trip","wave",n("\u4F60\u597D\uFF0C\u4E0A\u6D77\uFF01","Hello, Shanghai!")]].map(([Z,_t,yt])=>[document.querySelector(Z),_t,yt]):[];function W(Z,_t){for(let[yt,Jt,k]of M){if(!yt||yt.hidden)continue;let bt=yt.getBoundingClientRect();if(!(Z<bt.left||Z>bt.right||_t<bt.top||_t>bt.bottom))return yt.click(),J(Jt),V(k),!0}return!1}let K=0,tt=!1,rt=[["wave",m?n("\u628A\u6211\u62D6\u5230\u5409\u4ED6\u65C1\uFF01","Drag me to the guitar!"):n("\u55E8\uFF0C\u6211\u662F\u8FF7\u4F60\u4E01\u4E01\uFF01","Hi, I\u2019m Mini Blake!")],["spin",n("\u770B\u6211\u8F6C\u4E00\u5708\uFF01","A little spin!")],["jump",n("\u8D77\u98DE\uFF01","Liftoff!")]];function Vt(){let[Z,_t]=rt[K++%rt.length];if(J(Z),et&&!xt.still&&o.animate){let yt=Z==="spin"?["rotateY(0)","rotateY(360deg)"]:Z==="jump"?["none","translateY(-14%)","none"]:["none","rotate(9deg)","rotate(-9deg)","none"];o.firstElementChild.animate(yt.map(Jt=>({transform:Jt})),{duration:620,easing:"ease-in-out"})}V(_t)}o.addEventListener("click",Z=>{(!Z.detail||!tt)&&(V(),f()),tt=!1}),o.addEventListener("pointerdown",Z=>{F||Z.button!==0||!Z.isPrimary||(Z.pointerType==="mouse"&&(Z.preventDefault(),o.focus({preventScroll:!0})),gt(),tt=!1,F={id:Z.pointerId,x:Z.clientX,y:Z.clientY,left:R,top:P,last:Z.clientX,time:Z.timeStamp},o.setPointerCapture(Z.pointerId),V(),J("idle"))}),o.addEventListener("pointermove",Z=>{if(Z.pointerId!==F?.id)return;let _t=Z.clientX-F.x,yt=Z.clientY-F.y;!xt.dragging&&Math.hypot(_t,yt)<5||(xt.dragging=tt=!0,r.classList.add("is-dragged"),nt=Mo((Z.clientX-F.last)/Math.max(8,Z.timeStamp-F.time),-1,1),F.last=Z.clientX,F.time=Z.timeStamp,ut(F.left+_t,F.top+yt),ct())});function At(Z,_t){let yt=xt.dragging;F=null,nt=0,Et=I=0,r.classList.remove("is-dragged"),xt.dragging=!1,yt&&Z&&Lt(),yt&&!(Z&&W(_t.clientX,_t.clientY))&&J("land"),ft()}for(let Z of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(Z,_t=>{_t.pointerId===F?.id&&At(Z==="pointerup",_t)});o.addEventListener("keydown",Z=>{let yt={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[Z.key];if(yt){Z.preventDefault();let Jt=Z.shiftKey?48:16;ut(R+yt[0]*Jt,P+yt[1]*Jt),Lt(),ft(),V()}else Z.key==="Home"?(Z.preventDefault(),L=null,S=!1,v=!1,A(),ft(),V()):Z.key==="Escape"&&(S=!0,C(!0),A(),l.focus({preventScroll:!0}))}),addEventListener("pointermove",Z=>{dt||F||Z.pointerType==="touch"||xt.still||et||(Et=Mo((Z.clientX-R-x*.5)/240,-1,1),I=Mo((Z.clientY-P-_*.3)/220,-1,1),st=0,xt.action==="sleep"&&J("idle"))},{passive:!0});function zt(){Yt(),ft()}if(addEventListener("resize",zt,{passive:!0}),addEventListener("load",zt,{once:!0}),requestAnimationFrame(zt),window.ResizeObserver){let Z=new ResizeObserver(()=>requestAnimationFrame(zt));Z.observe(r),m&&Z.observe(m)}let kt=scrollY<135;m&&addEventListener("scroll",()=>{Yt();let Z=scrollY<135;Z!==kt&&(kt=Z,ft())},{passive:!0});let vt=new MutationObserver(Ut);vt.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let Z of document.querySelectorAll("dialog"))vt.observe(Z,{attributes:!0,attributeFilter:["open"]});let Dt=document.getElementById("links");Dt&&vt.observe(Dt,{attributes:!0,attributeFilter:["class"]}),document.addEventListener("visibilitychange",Ut),document.addEventListener("focusin",Ut),document.addEventListener("focusout",()=>queueMicrotask(Ut)),d.addEventListener("change",Ut),C(w),Yt(),!p&&!w&&(A(),X=setTimeout(()=>{!dt&&!F&&(!m||scrollY<140)&&V(h,3200)},1800))}var M_=new URL("mini-blake.webp?v=chat14",document.currentScript.src).href;document.addEventListener("DOMContentLoaded",async()=>{let i=await Hd;i&&document.querySelector(".hero .stage")&&b_(),qd(i?Gd:()=>{throw new Error("Portrait unavailable")},M_)},{once:!0});function b_(){let i=b=>document.querySelector(b),t=i(".stage"),e=i(".person"),n=matchMedia("(prefers-reduced-motion: reduce)"),s=!n.matches,r=i("#pause"),o=document.documentElement.lang==="en",a=!1,l=0,c=0,h=0,u=0,f=0,d=0,g=0,y=0,m,p=16775663,w=13341536,S=1909558,v=2373989,L=16744749,A=15180160,R=new Map,P=new Map;function x(b){return b.isMaterial?b:(R.has(b)||R.set(b,new Ge({color:b,roughness:.71})),R.get(b))}function _(b,D,z=0,Y=0,pt=0){return b.add(D),D.position.set(z,Y,pt),D}function E(b,...D){return _(b,new Qe,...D)}function N(b,D,z,...Y){let pt=_(b,new Re(D,x(z)),...Y);return pt.castShadow=pt.receiveShadow=!0,pt}function B(b,D,z,Y,pt,ot,lt,Mt,Wt=.05){let ie=[ot,lt,Mt,Wt].join("-");return P.has(ie)||P.set(ie,Wt?new or(ot,lt,Mt,2,Math.min(ot/2,lt/2,Mt/2,Wt)):new xn(ot,lt,Mt)),N(b,P.get(ie),D,z,Y,pt)}let G=new Ii(1,24,16);function F(b,D,z,Y,pt,ot,lt=ot,Mt=ot){let Wt=N(b,G,D,z,Y,pt);return Wt.scale.set(ot,lt,Mt),Wt}function O(b,D,z,Y,pt,ot,lt,Mt=ot){return N(b,new ji(ot,Mt,lt,32),D,z,Y,pt)}function X(b,D,z,Y,pt){let ot=new U(...z),lt=new U(...Y),Mt=lt.clone().sub(ot),Wt=N(b,new jr(pt,Mt.length(),6,16),D,...ot.lerp(lt,.5).toArray());return Wt.quaternion.setFromUnitVectors(new U(0,1,0),Mt.normalize()),Wt}function V(b,D,z){let Y=document.createElement("canvas");Y.width=b,Y.height=D;let pt=Y.getContext("2d");z(pt,b,D);let ot=new Jr(Y);return ot.colorSpace=ke,ot.anisotropy=4,ot}function ut(b,D,z,Y,pt,ot,lt){let Mt=V(600,Math.round(600*ot/pt),lt),Wt=N(b,new Pn(pt,ot),new ve({map:Mt,transparent:!0}),D,z,Y);return Wt.castShadow=!1,Wt}let gt=V(128,128,b=>{let D=b.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"#381400b0"),D.addColorStop(.56,"#42180047"),D.addColorStop(1,"#34190000"),b.fillStyle=D,b.fillRect(0,0,128,128)});function ft(b,D,z,Y,pt,ot,lt=.38){let Mt=N(b,new Pn(pt,ot),new ve({map:gt,transparent:!0,depthWrite:!1,opacity:lt}),D,z,Y);return Mt.rotation.x=-Math.PI/2,Mt.castShadow=Mt.receiveShadow=!1,Mt}function Lt(){let b=new Ki;b.add(new ns(16775423,16768462,1.76));let D=_(b,new ui(16775135,2.16),4,8,4);D.castShadow=!0,D.shadow.mapSize.set(1024,1024);let z=D.shadow.camera;return Object.assign(z,{top:5,bottom:-5,left:-6,right:6,near:1,far:22}),D.shadow.normalBias=.023,D.shadow.bias=-24e-5,D.shadow.radius=5,_(b,new ui(13033471,1.04),-5,3,-3),b}let xt=Lt(),$t=Lt(),Xt=[],et=2*Math.PI,dt=V(192,128,(b,D,z)=>{b.fillStyle="#22212c",b.fillRect(0,0,D,z);for(let Y=0;Y<D;Y+=6)for(let pt=0;pt<z;pt+=8)b.strokeStyle="#383643",b.lineWidth=1.45,b.beginPath(),b.moveTo(Y,pt),b.lineTo(Y+3,pt+5),b.lineTo(Y+6,pt),b.stroke()});dt.wrapS=dt.wrapT=Us,dt.repeat.set(5,5);let St=new Ge({map:dt,color:12764107,roughness:.82}),It=rs.smoothstep;function Ft(b){let D=Fl();b.add(D),Xt.push(D)}function st(b,D,z){let Y=z==="wave",pt=E(b);pt.scale.setScalar(1.1);let ot=new Ge({color:15510152,roughness:.78});F(pt,ot,0,0,0,.104,.119,.054),F(pt,ot,-D*.028,-.052,.001,.066,.081,.057);for(let lt=0;lt<4;lt++){let Mt=D*(lt-1.5)*.049,Wt=E(pt,Mt,.067-.011*Math.abs(lt-1.2),0),ie=[.14,.158,.144,.113][lt],jt=[.025,.026,.025,.022][lt];Wt.rotation.z=D*(1.5-lt)*(Y?.183:.026),Wt.rotation.x=Y?.03+lt*.023:.166,X(Wt,ot,[0,0,0],[0,ie*.56,0],jt);let de=E(Wt,0,ie*.56,0);de.rotation.x=Y?.076:.55,X(de,ot,[0,0,0],[0,ie*.44,0],jt*.945)}return X(pt,ot,[-D*.057,-.035,0],[-D*.113,.005,.027],.039),X(pt,ot,[-D*.11,.004,.028],[-D*(Y?.16:.116),.059,.055],.031),pt}let Et=Fi(288,24,(b,D)=>{let z=et*b,Y=(D-.25)*et,pt=.267+.059*Math.cos(Y)+(.004+.003*Math.cos(Y))*Math.cos(48*z);return[Math.sin(z)*pt,1.125+.108*Math.sign(Math.sin(Y))*Math.abs(Math.sin(Y))**.55-.041*Math.cos(z)+.009*Math.sin(z*2),pt*.927*Math.cos(z)-.01]}),I=new Ge({color:2236715,roughness:.84}),nt=Fi(60,30,(b,D)=>{let z=et*b,Y=.475+.208*D+.018*Math.cos(6.5*D)-.494*Math.pow(D,12)+.008*Math.sin(36*D+1.9*Math.sin(z*2))*Math.exp(-5*D);return[Y*(1.035+.14*D)*Math.sin(z),.052+1.079*D,Y*(.71-.053*D)*Math.cos(z)]}),it=new Ge({map:V(128,128,b=>{let D=b.createLinearGradient(0,0,0,128);D.addColorStop(0,"#b7755c"),D.addColorStop(.25,"#efa889"),D.addColorStop(1,"#bc7260"),b.fillStyle=D,b.fillRect(0,0,128,128)}),roughness:.9});function at(b){N(b,nt,St),F(b,St,0,.1,0,.538,.111,.372);let D=Fi(48,12,(z,Y)=>{let pt=z*et,ot=.201+.037*(1-Y)**3+.026*Y*Y;return[ot*Math.sin(pt),1.079+Y*.565,.966*ot*Math.cos(pt)-.031*Y,.5+Math.sin(pt)*.25,Y]});N(b,D,it),O(b,St,0,1.063,0,.222,.144,.276).scale.z=.933,N(b,Et,I)}function Q(b,D){let z=E(b),Y=E(z,0,1.35,0),pt=E(Y,0,1.778,0);pt.name="portrait",at(Y),Ft(pt);let ot=[];for(let lt of[-1,1]){let Mt=E(Y,lt*.599,.857,0);if(D){if(lt===-1){X(Mt,St,[0,0,0],[-.248,-.191,.098],.182),X(Mt,St,[-.235,-.192,.099],[-.364,-.247,.176],.153);let jt=E(Mt,-.355,-.24,.173);ot.push(jt),X(jt,St,[0,0,0],[0,.331,0],.148),O(jt,I,0,.39,0,.121,.15,.138);let de=st(jt,lt,"wave");de.position.set(0,.519,0),de.rotation.y=-.189,jt.palm=de}else{X(Mt,St,[0,0,0],[.151,-.267,.133],.185),X(Mt,St,[.151,-.256,.132],[.049,-.46,.392],.153);let jt=st(Mt,lt,"rest");jt.position.set(.024,-.514,.509),jt.rotation.set(1.99,-.17,.12),O(Mt,I,.043,-.47,.42,.108,.125,.097).rotation.set(-.99,0,-.36)}X(z,S,[.236*lt,1.469,.03],[.35*lt,1.415,.782],.217),X(z,S,[.35*lt,1.415,.785],[.36*lt,.651,.89],.192)}else{X(Mt,St,[0,0,0],[lt*.128,-.29,.014],.185),X(Mt,St,[lt*.128,-.28,.016],[lt*.147,-.718,.06],.155),O(Mt,I,lt*.148,-.782,.066,.144,.176,.118);let jt=st(Mt,-lt,"down");jt.position.set(lt*.147,-.959,.062),jt.rotation.set(3.018,-lt*.86,0),X(z,S,[.232*lt,1.49,0],[.282*lt,.374,.015],.216)}let Wt=lt*(D?.36:.282),ie=D?.92:.04;O(z,p,Wt,D?.61:.33,ie,.165,.18),B(z,2569555,Wt,D?.48:.2,ie+.062,.452,.287,.62,.136),B(z,p,Wt,D?.379:.099,ie+.083,.47,.133,.65,.063),B(z,L,Wt,D?.52:.24,ie+.358,.239,.054,.036,.018)}return{g:z,torso:Y,head:pt,hands:ot}}let ct=E(xt),J=Q(ct,!0);J.g.position.set(-.185,-.139,1.653),J.g.rotation.y=Math.PI-.36;let ht=E(ct,0,0,-.18),Ut=N(ct,new Pn(20,20),new lo({opacity:.038}),0,-.025,0);Ut.rotation.x=-Math.PI/2,Ut.castShadow=!1;for(let b=0;b<5;b++)B(ct,[14252307,16763978,16752928,16764763,16757559][b],-.095,b*.014,1.41,7.15-b*.72,.07,5.09-b*.7,.033);ft(ct,0,.107,1.15,5.8,3.75,.49),ft(ct,0,-.017,1.29,11,8.3,.36),ft(ct,-.185,.111,1.653,2.54,2.32,.69);for(let b of[-2.28,2.28])for(let D of[-.54,.64]){let z=O(ht,w,b,.86,D,.107,1.65,.084);z.rotation.z=-b*.031,ft(ht,b,.116,D,.61,.59)}B(ht,16775667,0,1.705,0,5.61,.226,1.927,.12);for(let b of[-1,1]){let D=E(ht,b*1.123,2.736,-.389);D.rotation.y=-b*.168,D.rotation.x=-.078,B(D,4605017,0,-.836,0,.79,.068,.48),B(D,5921137,0,-.552,-.083,.183,.59,.15),B(D,3947088,0,0,0,2.149,1.353,.135,.07),B(D,1647926,0,0,.067,2.001,1.211,.018,.009),ut(D,0,0,.079,1.952,1.148,(z,Y,pt)=>{z.fillStyle="#182233",z.fillRect(0,0,Y,pt),z.fillStyle="#344157",z.fillRect(0,0,Y,28);for(let ot=0;ot<3;ot++)z.fillStyle=["#ef7153","#f8c860","#7fd8b2"][ot],z.beginPath(),z.arc(14+17*ot,14,5,0,7),z.fill();if(b>0){z.fillStyle="#253349",z.fillRect(0,29,97,pt);for(let ot=0;ot<17;ot++){z.fillStyle="#52657c",z.fillRect(10,42+ot*18,40+ot*23%38,5);let lt=120+Math.floor(Math.abs(Math.sin(ot*.62))*4)*19;for(let Mt=0;Mt<2+ot%3;Mt++){z.fillStyle=["#ff9165","#95c8ed","#61ccbc","#edcc68","#c095ee"][(ot+Mt*2)%5];let Wt=18+(ot*31+Mt*61)%84;z.fillRect(lt,44+ot*18,Wt,8),lt+=Wt+8}}}else{z.fillStyle="#26364a",z.fillRect(0,28,132,pt);for(let ot=0;ot<6;ot++)z.fillStyle="#587286",z.fillRect(28,65+ot*32,60+ot%3*9,7);z.font="bold 39px monospace",z.fillStyle="#64f5ce",z.fillText(">_",193,117),z.fillStyle="#f4f8fe",z.font="bold 34px monospace",z.fillText("Hello, Blake!",191,181),z.fillStyle="#ffae63",z.fillRect(196,225,191,14),z.fillStyle="#43546e",z.fillRect(387,225,140,14)}})}let Yt=E(ht,-.135,1.865,.52);B(Yt,8886192,0,0,0,1.35,.08,.424);for(let b=0;b<4;b++)for(let D=0;D<13;D++)B(Yt,D===0&&b===0?L:16185327,(D-6)*.098,.047,(b-1.5)*.097,.087,.04,.077,.009);F(ht,14081771,.745,1.889,.62,.138,.072,.19);let C=E(ct,-.185,0,1.653);B(C,p,0,1.116,.008,1.121,.197,1.065,.095),B(C,16774890,0,1.567,.483,1.172,.991,.181,.088).rotation.x=.093,O(C,7629942,0,.638,0,.093,.79);for(let b=0;b<5;b++){let D=E(C);D.rotation.y=b*2*Math.PI/5,X(D,7629942,[0,.324,0],[0,.213,.625],.052),F(D,3486531,0,.178,.628,.092,.082,.066)}let M=[];function W(b,D,z=!1){let Y=z?new ve:new Ge({roughness:.74});return Y.color.set(b),M.push({m:Y,a:new se(b),b:new se(D)}),Y}function K(b,D,z,Y,pt,ot,lt,Mt,Wt){let ie=new In,jt=-pt/2,de=-ot/2;return ie.moveTo(jt+Mt,de),ie.lineTo(-jt-Mt,de),ie.quadraticCurveTo(-jt,de,-jt,de+Mt),ie.lineTo(-jt,-de-Mt),ie.quadraticCurveTo(-jt,-de,-jt-Mt,-de),ie.lineTo(jt+Mt,-de),ie.quadraticCurveTo(jt,-de,jt,-de-Mt),ie.lineTo(jt,de+Mt),ie.quadraticCurveTo(jt,de,jt+Mt,de),N(b,new ci(ie,{depth:lt,bevelThickness:.024,bevelSize:.024,bevelSegments:3,curveSegments:8}),Wt,D,z,Y)}let tt=E(ht,.42,4.52,-1.47),rt=W(16775134,10859993);K(tt,0,0,-.24,4.73,2.18,.22,.38,13802083),K(tt,0,0,-.085,4.62,2.08,.18,.34,rt);let Vt=new He({uniforms:{dusk:{value:0}},vertexShader:`
 varying vec2 pane;
 void main(){
  pane=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec2 pane;
 uniform float dusk;
 void main(){
  float horizon=smoothstep(-.72,.95,pane.y);
  vec3 clear=mix(vec3(.94,.81,.55),vec3(.115,.525,1.),horizon);
  clear=mix(clear,vec3(.45,.822,.999),.62*exp(-pow(abs(pane.y+.18)*1.7,2.)));
  vec3 late=mix(vec3(.245,.102,.36),vec3(.009,.019,.107),horizon);
  vec3 c=mix(clear,late,dusk);
  float r=distance(pane,vec2(-1.56,.415));
  c+=mix(vec3(.70,.32,.025),vec3(.17,.265,.55),dusk)*(.65*exp(-r*r*3.)+.37*exp(-r*r*10.));
  c+=vec3(.82,.265,.065)*sin(3.1415926*dusk)*exp(-abs(pane.y+.11)*1.4);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`}),At=K(tt,0,0,.096,4.37,1.83,.04,.246,Vt);At.castShadow=!1;let zt=W(16767846,16773048,!0),kt=F(tt,zt,-1.56,.421,.217,.318,.318,.092),vt=E(tt,-1.54,.388,.319);for(let[b,D,z]of[[.095,.067,.053],[-.084,-.104,.037],[.141,-.081,.023]])F(vt,new ve({color:16371332}),b,D,0,z,z,.019);let Dt=[],Z=W(16448767,6787019);for(let[b,D,z]of[[-1.21,.205,.88],[.997,.457,.77],[-.78,.56,.48]]){let Y=E(tt,b,D,.287);Y.scale.setScalar(z);for(let[pt,ot,lt]of[[-.226,-.024,.128],[-.047,.026,.194],[.141,-.006,.155],[.281,-.042,.091]])F(Y,Z,pt,ot,0,lt,lt,.087);F(Y,Z,0,-.054,.013,.362,.086,.09),Dt.push([Y,b])}let _t=E(tt),yt=new ve({color:16775874});for(let[b,D,z]of[[-1.89,.27,.032],[-1.03,.55,.06],[-.77,.37,.033],[.44,.47,.05],[1.635,.55,.042],[1.867,.32,.06],[-.109,.49,.029],[.532,.695,.022],[-.68,.726,.026],[-1.793,-.03,.022]])F(_t,yt,b,D,.236,z*.38,z,.013),F(_t,yt,b,D,.236,z*.83,z*.33,.013);let Jt=[W(4556724,3298200),W(5676742,2242939),W(9553884,4355240)],k=W(11789046,16758103,!0),bt=W(4223138,6606830,!0),Pt=E(tt);for(let b=0;b<16;b++){let D=.32+.35*(.5+.45*Math.cos(b*16)),z=b*.25-1.875;B(tt,Jt[b*7%3],z,D*.5-.89,.269,.234,D,.173,.022);for(let Y=0;Y<3;Y++)(b+Y)%3!==2&&B(Pt,k,z,D-.98-Y*.083,.36,.118,.027,.012,0)}let Bt=E(tt,-.364,-.904,.479),wt=W(15095638,16744342,!0),mt=W(15987167,9410526);for(let b of[-1,1])X(Bt,mt,[b*.198,0,0],[0,.673,0],.039);O(Bt,mt,0,.66,0,.048,1.26,.073),O(Bt,wt,0,1.368,0,.012,.562,.023);for(let[b,D]of[[.492,.171],[1.102,.113],[1.395,.055]])F(Bt,wt,0,b,0,D,D,D),O(Bt,mt,0,b,0,D*1.015,.028);let Gt=E(tt,1.128,-.899,.412);for(let b=0;b<9;b++){let D=.327-.0135*b,z=B(Gt,Jt[0],0,.076+b*.142,0,D,.15,D*.72,.025);z.rotation.y=b*.138,b%2===0&&(B(Gt,k,0,.114+b*.142,0,D+.009,.022,D*.72+.01,.009).rotation.y=b*.138)}B(tt,Jt[1],.598,-.397,.485,.304,.974,.2,.021),B(tt,bt,.598,-.054,.596,.197,.126,.018,.011),B(tt,Jt[1],1.53,-.474,.408,.219,.794,.196,.024),B(tt,Jt[2],1.53,-.037,.404,.142,.176,.157,.017),B(tt,15381876,0,-.981,.324,4.791,.149,.774,.072),B(tt,rt,0,-.911,.315,4.746,.054,.75,.024),tt.traverse(b=>{b.isMesh&&(b.castShadow=!1,b.receiveShadow=!1)});let ee=xt.children[1],fe=xt.children[2],he=xt.children[0],vn=_(xt,new $s(16759659,0,7,1.6),2.16,4.08,2.49),un=_(xt,new $s(8829695,0,5,1.6),-1,3.12,.61);function bo(b){Vt.uniforms.dusk.value=b,M.forEach(({a:D,b:z,m:Y})=>Y.color.lerpColors(D,z,b)),ee.intensity=2.06-1.51*b,he.intensity=1.72-.87*b,fe.intensity=1.14+1.96*b,fe.color.set(13033471).lerp(Un,b),he.color.set(16775423).lerp(Un,b),vn.intensity=b*7.65,un.intensity=b*2.55,_t.visible=vt.visible=b>.6,kt.position.y=.433-.185*Math.sin(Math.PI*b)}let Un=new se(9085439);function ar(b,D,z,Y){O(b,p,D,z+.159,Y,.21,.316,.143),X(b,6469997,[D,z+.248,Y],[D,z+.663,Y],.101),X(b,9096535,[D-.126,z+.437,Y],[D-.177,z+.557,Y],.069),X(b,9096535,[D+.13,z+.405,Y],[D+.15,z+.481,Y],.063)}B(ht,14857079,-2.83,4.04,-.73,1.41,.126,.573);for(let b=0;b<4;b++)B(ht,[v,8895199,L,16043607][b],-3.241+b*.154,4.446,-.71,.139,.66+.081*Math.sin(b*4),.362,.026);ar(ht,-2.398,4.09,-.69);let Zn=E(ht,-2.219,2.02,.123);O(Zn,L,0,0,0,.167,.36,.161),O(Zn,6108711,0,.181,0,.144,.012),N(Zn,new cn(.095,.031,9,30),L,-.178,-.007,.007);let us=E(ht,2.071,1.83,.489);F(us,v,0,.196,0,.236,.223,.221),N(us,new cn(.142,.048,10,32),v,0,.394,0),ut(us,.012,.201,.224,.245,.155,(b,D,z)=>{b.fillStyle="#fff",b.font="bold 334px monospace",b.fillText("16",80,303)});let dn=E(ct,3.362,.01,.216);O(dn,16446185,0,.39,0,.508,.746,.365),O(dn,15652285,0,.65,0,.526,.138),O(dn,6436641,0,.767,0,.459,.015);let mi=E(dn,0,.706,0);for(let b=0;b<11;b++){let D=E(mi);D.rotation.y=b*2.399;let z=.78+.266*Math.sin(b*3.55),Y=F(D,[8765233,4626254,12180033,9687882][b%4],0,z,.278,.195,z,.114);Y.rotation.x=.23+b%4*.218}ft(dn,0,.017,0,2,1.52);let sn=E(ct,-1.861,.353,2.19);sn.rotation.y=.418,X(sn,11383749,[-.452,0,0],[.452,0,0],.079);for(let b of[-1,1])O(sn,3684684,b*.356,0,0,.242,.281).rotation.z=1.57,O(sn,L,b*.49,0,0,.167,.038).rotation.z=1.57;ft(sn,0,-.248,0,1.74,.715,.64);let Bi=7746077,Mn=2435389,So=16366433;function Je(b,D,z,Y,pt,ot,lt){let Mt=O(b,D,z,Y,pt,ot,lt);return Mt.rotation.x=Math.PI/2,Mt}let gi=E(ct,-3.46,.06,.55);gi.rotation.y=.75,ft(gi,0,.003,0,1.38,.69,.72);let Ee=E(gi),Oi=new In;Oi.moveTo(0,0);for(let b of[1,-1]){let D=[[0,0,.283,-.009,.46,.116,.461,.345],[.461,.345,.462,.535,.29,.591,.292,.717],[.292,.717,.292,.817,.377,.831,.369,.99],[.369,.99,.359,1.153,.18,1.239,0,1.24]];b<0&&D.reverse();for(let z of D){let[Y,pt,ot,lt,Mt,Wt,ie,jt]=z;b>0?Oi.bezierCurveTo(ot,lt,Mt,Wt,ie,jt):Oi.bezierCurveTo(-Mt,Wt,-ot,lt,-Y,pt)}}let Bl=new ci(Oi,{depth:.221,bevelThickness:.041,bevelSize:.033,bevelSegments:4,curveSegments:16});N(Ee,Bl,Bi,0,.074,-.119);let T=new ts(Oi,16);N(Ee,T,16770987,0,.074,.144),N(Ee,T,15635510,0,.093,.146).scale.set(.954,.972,1),Je(Ee,Bi,0,.814,.15,.198,.006),Je(Ee,16768423,0,.814,.155,.184,.006),Je(Ee,3284005,0,.814,.161,.164,.008);let q=F(Ee,8728344,.205,.624,.153,.082,.158,.008);q.rotation.z=.44,B(Ee,5711652,0,.426,.164,.424,.102,.052,.023),B(Ee,16771244,0,.448,.192,.256,.018,.013),B(Ee,Bi,0,1.665,.038,.168,1.215,.177,.041),B(Ee,4728883,0,1.665,.146,.171,1.27,.057,.014),B(Ee,Bi,0,2.49,.077,.227,.471,.137,.046);for(let b=0;b<13;b++){let D=2.237-b*.115+b*b*.002;B(Ee,15715484,0,D,.179,.171,.01,.01,0),(b===2||b===4||b===6||b===9)&&Je(Ee,p,0,D-.042,.178,.016,.012)}for(let b=0;b<6;b++){let D=b<3?-1:1,z=2.367+b%3*.128;F(Ee,So,.145*D,z,.079,.052,.04,.038),Je(Ee,So,.061*D,z,.15,.026,.022)}B(Ee,p,0,2.291,.171,.181,.039,.028);let $=Array.from({length:6},(b,D)=>B(Ee,16773057,(D-2.5)*.026,1.377,.197,.005,1.857,.006,0)),j=[16745248,2857437,15749180].map((b,D)=>{let z=E(gi),Y=new ve({color:b});return F(z,Y,0,0,0,.101,.074,.042).rotation.z=.34,B(z,Y,.076,.134,0,.045,.294,.044,.016),B(z,Y,.134,.239,0,.145,.068,.044,.016).rotation.z=-.38,z}),H=E(ct,1.98,.092,2.18);H.scale.setScalar(.92),ft(H,0,.006,0,1.62,1.23,.56);for(let b=0;b<3;b++){let D=b*et/3-.41,z=Math.sin(D)*.54,Y=Math.cos(D)*.54;X(H,Mn,[z,.04,Y],[0,1.144,0],.039),X(H,5464188,[z*.54,.551,Y*.54],[0,1.144,0],.052),X(H,Mn,[z*.58,.52,Y*.58],[0,.633,0],.016),F(H,Mn,z,.048,Y,.078,.057,.078)}O(H,Mn,0,.962,0,.058,.744),O(H,L,0,1.11,0,.124,.057),O(H,Mn,0,1.294,0,.153,.129);let Tt=E(H,0,1.354,0),Rt=E(Tt,0,.262,0);B(Rt,Mn,0,0,0,.743,.485,.527,.086),B(Rt,4411498,-.304,-.014,.166,.174,.405,.31,.057),B(Rt,4739176,0,.258,-.02,.35,.144,.351,.047),B(Rt,1514282,0,.298,0,.093,.222,.1),X(Rt,4278107,[0,.413,-.22],[0,.413,.207],.102),X(Rt,Mn,[0,.413,.109],[0,.413,.221],.109);let Ht=new ve({color:16730672}),Ot=Je(Rt,Ht,-.297,.123,.326,.042,.02);Je(Rt,1119014,.049,0,.26,.234,.138),Je(Rt,16089635,.049,0,.333,.227,.036);let Zt=E(Rt,.049,0,.34);Je(Zt,Mn,0,0,.106,.204,.252),Je(Zt,4805740,0,0,.198,.218,.103),Je(Zt,1119524,0,0,.252,.191,.029),Je(Zt,1986700,0,0,.271,.143,.01),Je(Zt,794169,0,0,.278,.106,.009),F(Zt,new ve({color:11135743}),-.054,.058,.289,.041,.028,.012).rotation.z=.44;let Qt=E(Rt,.349,.013,.06);B(Qt,1712176,.21,0,0,.451,.322,.07,.035),ut(Qt,.214,0,.037,.38,.251,(b,D,z)=>{b.fillStyle="#7bcaf5",b.fillRect(0,0,D,z),b.fillStyle="#fff3ac",b.beginPath(),b.arc(439,111,63,0,et),b.fill(),b.fillStyle="#22487c",b.fillRect(0,305,D,z);for(let Y=0;Y<9;Y++)b.fillRect(Y*74,321-Y*41%159,56,168);b.fillStyle="#fa5427",b.fillRect(224,143,22,192),b.beginPath(),b.arc(235,210,43,0,et),b.fill()});let qt=E(Zt,0,0,.324),re=new ve({color:7732464});for(let b of[-1,1])for(let D of[-1,1])B(qt,re,.256*b,.334*D,0,.185,.038,.028),B(qt,re,.334*b,.256*D,0,.038,.185,.028);for(let b of[qt,...j])b.traverse(D=>{D.isMesh&&(D.castShadow=D.receiveShadow=!1,D.material.transparent=!0,D.material.depthTest=D.material.depthWrite=!1,D.renderOrder=10)});ft(ht,2.071,1.823,.489,.68,.64,.61),ft(ht,-2.219,1.823,.123,.64,.58,.48);let te=E(ht,2.871,3.114,.022),Se=16775661,pe=new ve({color:5897187}),me=1254466;B(te,Se,0,.031,0,.846,.631,.562,.239),B(te,me,0,.019,.189,.736,.484,.285,.141),O(te,L,0,.433,0,.022,.23),F(te,L,0,.568,0,.086);let Kt=[],Me=[];for(let b of[-1,1]){F(te,L,.394*b,.042,0,.085,.138,.154),Me.push(F(te,pe,.147*b,.044,.337,.044,.081,.023));let D=E(te,.2*b,-.279,0);F(D,Se,.084*b,-.052,.003,.092,.148,.086),Kt.push(D)}F(te,Se,0,-.296,0,.229,.197,.19),F(te,L,0,-.37,.153,.046),N(te,new cn(.054,.011,8,25,1.95),pe,0,-.053,.337).rotation.z=-2.55;let ce=E(te,0,-.553,0);for(let b=0;b<2;b++)N(ce,new cn(.122-b*.038,.013,8,25),pe,0,-b*.068,0).rotation.x=1.57;let $e=ft(ht,2.531,1.832,.055,.74,.48),Jn=E(ht,-2.219,2.201,.123),We=[];for(let b=0;b<3;b++){let D=new ve({color:16776946,transparent:!0,opacity:.5,depthWrite:!1}),z=F(Jn,D,0,0,0,1);z.castShadow=!1,We.push(z)}let Nn=Q($t,!1),be=E($t,0,-.132,0);O(be,1128324,0,0,0,1.27,.215);let Oe=new ve({color:5566463});for(let b of[.102,-.082])N(be,new cn(1.247,.017,8,80),Oe,0,b,0).rotation.x=1.571;O(be,new ve({color:1207229}),0,.107,0,1.172,.021);let Ne={value:0},ze=new He({uniforms:{scan:Ne},vertexShader:`
varying vec3 norm; varying vec3 view;varying float h;
void main(){vec4 world=modelMatrix*vec4(position,1.);h=world.y; norm=normalize(normalMatrix*normal);vec4 pos=viewMatrix*world;view=-pos.xyz;gl_Position=projectionMatrix*pos;}`,fragmentShader:`varying vec3 norm;varying vec3 view;varying float h;uniform float scan;
void main(){if(h>scan)discard;float rim=pow(1.-abs(dot(normalize(norm),normalize(view))),2.2);float bands=.5+.5*sin(h*185.);gl_FragColor=vec4(mix(vec3(.025,.38,.76),vec3(.17,.99,1.),rim+.11*bands),.54+.44*rim+.07*bands);}`,transparent:!0,depthWrite:!1}),Le=Nn.g.clone(!0),lr=Le.getObjectByName("portrait");Le.traverse(b=>{b.isMesh&&(b.material=ze,b.castShadow=!1,b.receiveShadow=!1)}),$t.add(Le);let Fn=new gn(new U(0,1,0),0),Ol=new Map;Nn.g.traverse(b=>{if(b.isMesh){if(!Ol.has(b.material)){let D=b.material.clone();D.clippingPlanes=[Fn],Ol.set(b.material,D)}b.material=Ol.get(b.material)}});let wo=N($t,new cn(1.115,.016,8,64),Oe,0,0,0);wo.rotation.x=1.57;function zi(b,D=[]){let z=new Map;b.updateWorldMatrix(!0,!0);let Y=b.matrixWorld.clone().invert();function pt(ot){if(!D.includes(ot)){if(ot.isMesh&&!ot.material.transparent){let lt=ot.geometry.uuid+ot.material.uuid+ot.castShadow+ot.receiveShadow;z.has(lt)||z.set(lt,[]),z.get(lt).push(ot)}ot.children.forEach(pt)}}pt(b);for(let ot of z.values()){if(ot.length<3)continue;let lt=ot[0],Mt=new Ri(lt.geometry,lt.material,ot.length);Mt.castShadow=lt.castShadow,Mt.receiveShadow=lt.receiveShadow,ot.forEach((Wt,ie)=>{Mt.setMatrixAt(ie,new ye().multiplyMatrices(Y,Wt.matrixWorld)),Wt.removeFromParent()}),b.add(Mt)}}let xi=E(tt),zl=E(xi),cr=[.402,.023,0],yh=[-.209,-.016,0],vh=[-.186,-.163,.032];function hr(b,D,z,Y){let pt=new Ce;pt.setAttribute("position",new ae([...b,...D,...z],3)),N(zl,pt,new ve({color:Y,side:nn}))}hr(cr,yh,[-.366,.18,-.142],16776432),hr(cr,yh,vh,2840733),hr(cr,[-.235,-.075,.067],vh,1457274),hr(cr,[-.235,-.075,.067],[-.371,-.139,.26],16776434),hr(cr,[-.368,-.137,.265],[-.235,-.075,.071],16751166);let _i=new Ri(new Ii(1,8,5),new ve({color:16775654}),19),Yd=new ve({color:16774343}),To=E(xi);for(let b of[0,Math.PI/2,Math.PI/4,-Math.PI/4]){let D=F(To,Yd,0,0,0,.036,.18,.029);D.rotation.z=b,Math.abs(b)===Math.PI/4&&(D.scale.y=.098)}let Zd=V(96,96,b=>{let D=b.createRadialGradient(48,48,0,48,48,48);D.addColorStop(0,"#fffffb"),D.addColorStop(.24,"#fffaf696"),D.addColorStop(1,"#fff0d600"),b.fillStyle=D,b.fillRect(0,0,96,96)});function Mh(b,D,z,Y,pt,ot,lt){let Mt=new Hs({map:Zd,transparent:!0,depthWrite:!1,blending:uo,color:ot,opacity:lt}),Wt=_(b,new Zr(Mt),D,z,Y);return Wt.scale.set(pt,pt,1),Wt}Mh(To,0,0,.011,.86,16763223,.91),xi.add(_i),_i.frustumCulled=!1,xi.traverse(b=>{b.castShadow=b.receiveShadow=!1});let Bn=new Pe;function bh(b,D,z){let Y=Math.PI*D;z?(b.position.set(1.87-3.58*D,.719-.56*D+.087*Math.sin(Y),.725),b.rotation.z=.17):(b.position.set(-1.91+3.922*D,.268+.574*Math.sin(Y)-.203*Math.sin(2*Y),.805+.125*Math.sin(Y)),b.rotation.set(.72*Math.sin(Y*2),-.36*Math.sin(Y*2),Math.atan2(1.8*Math.cos(Y)-1.27*Math.cos(Y*2),3.92)+.13))}let ur=new Ri(new xn(.132,.036,.019),new ve({color:16776664}),Pt.children.length),Jd=Pt.children.map(b=>b.position.clone());ur.frustumCulled=!1,xi.add(ur);function $d(b,D){if(xi.visible=b<1,!xi.visible)return;let z=bn>.49;zl.visible=!z,To.visible=z;let Y=D?.545:Math.min(1,b*1.31),pt=z?To:zl;bh(pt,Y,z),pt.scale.setScalar((D?1:It(Y,0,.09)*(1-It(Y,.89,1)))*(z?1:1.06)),_i.count=z?19:7,_i.material.color.set(z?16768144:16776435);for(let ot=0;ot<_i.count;ot++){let lt=Y-(z?.025+.013*ot:.101+.046*ot);bh(Bn,Math.max(0,lt),z);let Mt=It(lt,0,.06)*(1-It(lt,.875,1))*(1-.79*ot/_i.count);Bn.scale.set(z?.058:.042,z?.035:.028,.023).multiplyScalar(Mt),Bn.updateMatrix(),_i.setMatrixAt(ot,Bn.matrix)}_i.instanceMatrix.needsUpdate=!0,ur.visible=z,z&&(Jd.forEach((ot,lt)=>{let Mt=b-.162-(1.95-ot.x)*.132,Wt=D?.72:It(Mt,0,.068)*(1-It(Mt,.093,.318));Bn.position.copy(ot),Bn.position.z+=.018,Bn.rotation.set(0,0,0),Bn.scale.set(1,1+Wt,1).multiplyScalar(Wt),Bn.updateMatrix(),ur.setMatrixAt(lt,Bn.matrix)}),ur.instanceMatrix.needsUpdate=!0)}let dr=E(dn,0,.773,.045);dr.rotation.y=.405;let Kd=[[-.43,1.184,16747314],[.105,1.597,16765010],[.48,.924,16773332]].map(([b,D,z],Y)=>{let pt=E(dr),ot=new li(new U(b*.33,0,0),new U(b*.47,D*.86,.342),new U(b,D,.61));N(pt,new Pi(ot,11,.029,7,!1),4292919);let lt=E(pt,b,D,.61);for(let ie=0;ie<7;ie++){let jt=ie*et/7,de=F(lt,z,Math.sin(jt)*.169,Math.cos(jt)*.169,0,.098,.142,.067);de.rotation.z=-jt}F(lt,16751382,0,0,.055,.134,.13,.087);let Mt=F(lt,new ve({color:16768875}),0,0,.105,.105,.105,.056),Wt=Mh(lt,0,0,.169,.871,16756022,0);return lt.rotation.x=-.318,zi(lt),{stem:pt,bloom:lt,halo:Wt}});function jd(b,D){if(dr.visible=b<1,!dr.visible){mi.rotation.set(0,0,0);return}Kd.forEach(({stem:z,bloom:Y,halo:pt},ot)=>{let lt=D?.46:(b-ot*.073)*1.175,Mt=It(lt,0,.268)*(1-It(lt,.79,1)),Wt=It(lt,.104,.286)*(1-It(lt,.764,.95)),ie=D?0:Math.sin(14*lt)*Math.exp(-2.46*Math.max(0,lt-.287));z.scale.set(1,.02+.98*Mt,1),z.rotation.z=ie*.121,Y.scale.setScalar(Math.max(.001,Wt*(.946-.137*ie))),Y.rotation.z=.75*Wt,pt.material.opacity=.85*bn*Wt}),mi.rotation.z=D?0:Math.sin(b*18)*Math.sin(Math.PI*b)*.089}zi(mi),zi(Ee),zi(H,[Tt]),zi(Rt,[Zt,Qt,Ot]),zi(ct,[Zn,gi,H,xi,mi,dr,...Dt.map(([b])=>b),_t,vt,kt,te,J.g,C,sn]),zi(_t);let Sh=E($t,0,-.069,0),Qd=new ve({color:6020863,transparent:!0,opacity:.36,depthWrite:!1}),wh=E(Sh);for(let b of[1.416,1.562]){let D=N(Sh,new cn(b,.006,5,100),Qd);D.rotation.x=Math.PI/2}let Th=new Ri(new xn(.014,.014,.094),Oe,72),fr=new Pe;for(let b=0;b<72;b++){let D=b*Math.PI/36;fr.position.set(Math.sin(D)*1.48,0,Math.cos(D)*1.48),fr.rotation.y=D,fr.scale.z=b%6===0?1:.41,fr.updateMatrix(),Th.setMatrixAt(b,fr.matrix)}wh.add(Th);let Eo=E($t);for(let b=0;b<3;b++){let D=E(Eo);D.rotation.y=b*2.0944;let z=N(D,new ao(.061),Oe,1.26,0,0);z.scale.y=1.46}let pr=i(".daylight"),ki=i(".greet"),Eh=i(".stops"),Ah=i(".hero"),bn=0,fn=0,Ch=-1,kl=0,mr=0,Vl=0,Rh=[[".book-pin",ht,[-3.04,4.68,-.5]],[".bot-pin",ht,[2.871,2.952,.022]],[".gym-pin",sn,[-.08,.22,.151]],[".greet",ct,[-.185,3.059,1.71]]].map(([b,D,z])=>({button:i(b),obj:D,v:new U(...z)})),Ao=new Set;document.addEventListener("blake-reset",()=>Ao.clear());let Ih=-1/0,Ph=-1/0,tf=i(".bot-pin"),Lh={button:i(".bot-play"),obj:te,v:new U(0,.005,.06),width:1.08,height:1.4};Lh.button.addEventListener("click",()=>{Ph=performance.now(),Te()});let ds=new In;ds.moveTo(0,-.94),ds.bezierCurveTo(-.27,-.64,-1.15,-.12,-.93,.55),ds.bezierCurveTo(-.76,1.02,-.21,.93,0,.56),ds.bezierCurveTo(.21,.93,.76,1.02,.93,.55),ds.bezierCurveTo(1.15,-.12,.27,-.64,0,-.94);let Hl=new ci(ds,{depth:.19,bevelSize:.055,bevelThickness:.046,bevelSegments:2,curveSegments:9}),Co={button:i(".espresso"),obj:ht,v:new U(-2.24,2.05,.123),width:.65,height:.65,began:-1/0};Co.button.addEventListener("click",()=>{Co.began=performance.now(),Te()});let Vi=N(Jn,Hl,new ve({color:16739398}),0,.49,.03);Vi.castShadow=Vi.receiveShadow=!1;function ef(b,D){Vi.visible=b<1;let z=b<1&&!D?Math.sin(b*Math.PI):0;Zn.position.y=2.02+.22*z,Zn.rotation.z=z?.27*z*Math.sin(b*9):0,Vi.visible&&(Vi.scale.setScalar(D?.16:.22*z),Vi.position.y=D?.5:.25+b*.86,Vi.rotation.y=.23)}let Ro=E(te),S_=Me.map(b=>{let D=N(Ro,Hl,new ve({color:16737665}),b.position.x,.06,.351);return D.scale.setScalar(.093),D}),nf=Array.from({length:5},(b,D)=>{let z=new Ge({color:D%2?16749624:16726111,emissive:D%2?16739339:16717888,emissiveIntensity:.7,roughness:.34});return N(Ro,Hl,z)});Ro.traverse(b=>{b.castShadow=b.receiveShadow=!1});function sf(b,D,z){let Y=b>=0&&b<1;Ro.visible=Y;for(let ot of Me)ot.visible=!Y;if(!Y)return;let pt=D?1:Math.sin(Math.PI*b)**.8;te.rotation.y+=pt*.34,te.rotation.z+=D?0:pt*.231*Math.sin(5*Math.PI*b),te.position.y+=D?0:.132*pt,Kt.forEach((ot,lt)=>ot.rotation.z+=(lt?1:-1)*pt*1.16),nf.forEach((ot,lt)=>{let Mt=D?.5:(b-lt*.112)/.55;if(ot.visible=z&&Mt>0&&Mt<1&&(!D||lt<3),!ot.visible)return;let Wt=D?lt-1:lt%2?-1:1;ot.position.set(Wt*(.417+.475*Mt)+.05*Math.sin(lt*2),.2+(D?1.28-.53*Math.abs(Wt):1.78*Mt),.49),ot.rotation.set(-.32,.28*Math.cos(3*Mt),-.29*Wt),ot.scale.setScalar((lt%2?.139:.215)*Math.sin(Mt*Math.PI)**.64)})}let yi=[{button:i(".strum"),obj:gi,v:new U(.098,1.452,.1),width:1.05,height:2.56},{button:i(".film"),obj:H,v:new U(.052,1.122,.126),width:1.34,height:2.12},{button:i(".sky-trip"),obj:tt,v:new U(0,.04,.32),width:4.16,height:1.93},{button:i(".flower-pot"),obj:dn,v:new U(0,.916,.13),width:1.18,height:1.81}];for(let b of yi)b.began=-1/0,b.button.addEventListener("click",()=>{b.began=performance.now(),Ao.add(b),Ao.size===yi.length&&(Ao.clear(),Ih=b.began+(n.matches?0:350)),Te()});let Gl=!1;function rf(b){let D=n.matches,z=(Fe,pn=1530)=>Math.max(0,(b-Fe.began)/(D?1020:pn)),Y=z(yi[0]),pt=z(yi[1]),ot=z(yi[2],2240),lt=z(yi[3],2490),Mt=(b-Ih)/(D?1750:2350),Wt=Math.max(0,(b-Ph)/1850),ie=z(Co,1710),jt=Math.min(Y,pt,ot,lt,Mt,Wt,ie)>=1;if(Gl&&jt)return!1;Gl=jt,ef(ie,D),$d(ot,D),jd(lt,D);let de=Mt>=0&&Mt<1;sf(de?Mt:Wt,D,de);let rn=Math.min(Y,1),$n=Math.min(pt,1),Kn=D?0:Math.sin(5*Math.PI*rn)*Math.sin(Math.PI*rn)**.72*(1-rn)*.325;Ee.rotation.z=-.088+Kn,Ee.position.y=.011+Math.abs(Kn)*.56,$.forEach((Fe,pn)=>Fe.position.x=(pn-2.5)*.026+Kn*.068*Math.cos(pn+92*rn)),j.forEach((Fe,pn)=>{let br=(Y-.13*pn)/.734;if(Fe.visible=D?Y<1:br>0&&br<1,!Fe.visible)return;let ff=D?.76-.183*pn:br;Fe.scale.setScalar(D?1.05:1.46*Math.sin(Math.PI*br)**.48),Fe.rotation.z=pn%2?.31:-.23,Fe.position.set((pn===1?.555:pn===2?-.49:-.747)+(D?0:.105*Math.sin(7*br+pn)),.97+.035*pn+ff*1.62,.558)});let zn=D?0:It($n,0,.26)*(1-It($n,.66,1));return Tt.rotation.y=-.27+.728*zn,Rt.rotation.x=-.105-.243*zn,Qt.rotation.y=-.28+.37*zn,Zt.position.z=.34+.208*zn,Ht.color.set(pt<1?16717064:15419702),Ot.scale.setScalar(pt<1?1.85:1),qt.rotation.set(D?-.27:0,D?.71:0,0),qt.visible=D?pt<1:pt>.14&&pt<.81,qt.scale.setScalar(D?1.32:1.82-.79*It($n,.14,.47)),re.color.set(pt<.41?2461167:61352),!jt}let Dh=i(".lab-monitor"),Wl=[...yi,Co,Lh];Dh&&Wl.push({button:Dh,obj:ht,v:new U(1.12,2.78,-.31),width:1.68,height:1.08});let of=[...Rh,...Wl],fs=new U,af=new U;for(let[b,{button:D}]of Rh.entries()){let z=function(){mr=b+1,Vl=l},Y=function(){mr=0};D.addEventListener("pointerenter",z),D.addEventListener("focus",z),D.addEventListener("pointerleave",Y),D.addEventListener("blur",Y)}let ps=i(".xray"),Uh=i("#cut"),lf=i("#model-view"),gr=!1,cf=new He({vertexShader:`
 varying vec3 wp;
 varying vec3 n;
 varying vec3 v;
 void main(){
  vec4 p=vec4(position,1.);
  vec3 normalLocal=normal;
  #ifdef USE_INSTANCING
   p=instanceMatrix*p;
   normalLocal=mat3(instanceMatrix)*normalLocal;
  #endif
  wp=(modelMatrix*p).xyz;
  n=normalize(normalMatrix*normalLocal);
  v=normalize(mat3(modelMatrix)*normalLocal);
  gl_Position=projectionMatrix*modelViewMatrix*p;
 }`,fragmentShader:`
 varying vec3 wp;
 varying vec3 n;
 varying vec3 v;
 void main(){
  vec3 a=wp*3.5;
  vec3 delta=max(fwidth(a),vec3(.0004));
  vec3 grid=(1.-smoothstep(vec3(0.),delta*1.1,abs(fract(a+.5)-.5)))*(1.-pow(abs(v),vec3(8.)));
  float edge=pow(1.-abs(normalize(n).z),2.15);
  float key=max(0.,dot(normalize(n),normalize(vec3(-.43,.85,.4))));
  float lines=max(grid.x,max(grid.y,grid.z));
  vec3 ink=mix(vec3(.034,.11,.32),vec3(.035,.41,.71),key);
  ink+=vec3(.14,.52,.6)*lines*.67;
  gl_FragColor=vec4(mix(ink,vec3(.56,1.,1.),edge),1.);
 }`}),Nh=[];ct.traverse(b=>{b.isMesh&&(b.material.isShadowMaterial||b.geometry.type==="PlaneGeometry"&&b.material.transparent)&&Nh.push(b)});function xr(b){gr=b,ps.setAttribute("aria-pressed",String(b)),lf.hidden=!b,Ah.classList.toggle("drafting",b),Te()}ps.onclick=()=>xr(!gr),Uh.oninput=Te,i(".exit-model").onclick=()=>{xr(!1),ps.focus({preventScroll:!0})},document.addEventListener("keydown",b=>{gr&&b.key==="Escape"&&!i("dialog[open]")&&xr(!1)}),Eh.addEventListener("click",()=>{gr&&xr(!1)});let hf=()=>Math.min(devicePixelRatio,innerWidth<=760?1.65:1.4,1900/t.clientWidth),On=!1,Fh=0;function Bh(b,D,z){let Y=new sr({alpha:!0,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});Y.localClippingEnabled=z,Y.shadowMap.enabled=!z,Y.shadowMap.type=Ba;let pt=new hi(-1,1,1,-1,.1,72);Y.domElement.setAttribute("aria-hidden","true"),b.append(Y.domElement);let ot,lt,Mt;function Wt(){ot=b.clientWidth,lt=b.clientHeight;let jt=ot/lt;if(!(!ot||!lt))if(Y.setPixelRatio(hf()),Y.setSize(ot,lt,!1),Mt=z?On?Math.max(2.14,1.61/jt):Math.max(5.04,3.4/jt):Math.max(innerWidth<=760?8.69:8.64,(innerWidth<=760?8.95:11.56)/jt),Object.assign(pt,{top:Mt/2,bottom:-Mt/2,right:Mt*jt/2,left:-Mt*jt/2}),pt.updateProjectionMatrix(),z){let de=On?3.065:1.99;pt.position.set(.46,de+1.51,10),pt.lookAt(0,de,0)}else pt.position.set(4.72,7.36,12.65),pt.lookAt(innerWidth<=760?-.21:-.96,2.52,.38)}Wt(),window.ResizeObserver&&new ResizeObserver(()=>{(ot!==b.clientWidth||lt!==b.clientHeight)&&(Wt(),Te())}).observe(b);let ie={draw(){if(!Y.getContext().isContextLost()){if(Y.render(D,pt),!z){if(ps.hidden&&(ps.hidden=!1),gr){let $n=Y.info.render.triangles.toLocaleString("en-US")+(o?" triangles":" \u4E2A\u4E09\u89D2\u9762");i("#facets").textContent!==$n&&(i("#facets").textContent=$n);let Kn=Math.round(ot*(1-Number(Uh.value)/100));if(Kn<ot){let zn=Nh.filter(Fe=>Fe.visible);zn.forEach(Fe=>Fe.visible=!1),Y.setScissor(Kn,0,ot-Kn,lt),Y.setScissorTest(!0),D.overrideMaterial=cf,Y.shadowMap.enabled=!1;try{Y.render(D,pt)}finally{Y.shadowMap.enabled=!0,D.overrideMaterial=null,Y.setScissorTest(!1),zn.forEach(Fe=>Fe.visible=!0)}}}let jt=af.set(1,0,0).applyMatrix4(tt.matrixWorld).project(pt);fs.set(0,0,0).applyMatrix4(tt.matrixWorld).project(pt);let de=Math.atan2((fs.y-jt.y)*lt,(jt.x-fs.x)*ot);for(let{button:rn,obj:$n,v:Kn}of of){fs.copy(Kn).applyMatrix4($n.matrixWorld).project(pt);let zn=(fs.x+1)*ot/2,Fe=(1-fs.y)*lt/2;rn===tf&&(zn+=Math.max(24,.62*lt/Mt),Fe-=Math.max(36,.54*lt/Mt)),rn.style.transform="translate3d("+zn.toFixed(0)+"px,"+Fe.toFixed(0)+"px,0) translate(-50%,-50%)"+($n===tt?" rotate("+de+"rad)":"")}ki.style.width=ki.style.height=1.63*lt/Mt+"px";for(let rn of Wl)rn.button.style.width=Math.max(44,rn.width*lt/Mt)+"px",rn.button.style.height=Math.max(44,rn.height*lt/Mt)+"px";Eh.hidden=pr.hidden=!1}b.classList.contains("ready")||b.classList.add("ready")}},resize:Wt};return Y.domElement.addEventListener("webglcontextlost",jt=>{jt.preventDefault(),b.classList.remove("ready"),z&&(ql.hidden=!0),z||(ps.hidden=!0,xr(!1),Io=!0,fn=bn>=.5?1:0,yr())}),Y.domElement.addEventListener("webglcontextrestored",()=>{Wt(),z||(Io=!1,yr()),Te()}),ie}let Hi,_r,Xl=!1,Io=!1;function yr(){yi[2].button.setAttribute("aria-label",fn?o?"Send a shooting star over Shanghai":"\u70B9\u4EAE\u4E0A\u6D77\u591C\u7A7A\u7684\u6D41\u661F":o?"Fly a paper plane over Shanghai":"\u653E\u98DE\u4E0A\u6D77\u7A97\u5916\u7684\u7EB8\u98DE\u673A"),Ah.classList.toggle("evening",!!fn),document.body.classList.toggle("night-studio",!!fn),pr.setAttribute("aria-pressed",String(!!fn)),pr.title=fn?o?"Switch to daylight":"\u5207\u6362\u5230\u767D\u5929":o?"Switch to night":"\u5207\u6362\u5230\u591C\u665A"}function uf(){bn!==Ch&&(bo(bn),Ch=bn);let b=Math.max(0,1-(l-kl)/2.65),D=s?Math.min(b*5,1):0,z=s&&mr===4?.036:0;ct.rotation.y=d*.16-.04,ct.rotation.x=g*.042,J.g.rotation.y=1.04+Math.sin(l*.54)*.044,C.rotation.y=J.g.rotation.y-Math.PI,J.torso.rotation.y=-.397+.051*d,J.torso.position.y=1.35+.023*Math.sin(l*2.22)+z,J.head.rotation.set(-.332+.034*Math.sin(l*1.17)+g*.077,-.315+.055*Math.cos(l*.72)+d*.209,-.018+D*.059*Math.cos(l*5)),J.hands[0].rotation.z=.231+D*.329*Math.sin((l-kl)*9.12)+.05*Math.sin(l*2.52),J.hands[0].rotation.x=.175-.09*D;let Y=s&&mr===2;te.rotation.y=.095+Math.sin(l*.87)*.32+.24*d,te.rotation.z=.073*Math.sin(2.73*l),te.position.y=2.952+.064*Math.sin(l*2.416)+(Y?.076*Math.sin(Math.min(1,(l-Vl)*4)*1.57):0),te.rotation.x=-.16+Math.cos(l*1.54)*.079,Me.forEach(pt=>{pt.scale.y=l%3.2>3.09?.015:.08}),Kt.forEach((pt,ot)=>pt.rotation.z=(ot?1:-1)*(.46+.21*Math.sin(l*4.23)+(Y?.54:0))),ce.scale.setScalar(.81+.184*Math.cos(l*4.21)),$e.material.opacity=.38-.17*Math.sin(l*2.416),Dt.forEach(([pt,ot],lt)=>{pt.position.x=ot+.108*Math.sin(l*.43+lt*3)}),sn.rotation.z=s&&mr===3?.136*Math.sin((l-Vl)*7):0,We.forEach((pt,ot)=>{let lt=(l*.56+ot/3)%1;pt.position.set(Math.sin(7*lt+ot)*.058,.027+lt*.46,0),pt.scale.set(.046*lt+.027,.042+.043*lt,.037),pt.material.opacity=.36*Math.sin(lt*Math.PI)})}let ql=i(".scan-deck"),vr=i("#slice"),Oh=i("#percent"),zh=null,Po=0,Lo=-1/0,Mr=null,Yl=i(".portrait-view");Yl.addEventListener("click",()=>{On=!On,e.classList.toggle("close-up",On),Yl.setAttribute("aria-pressed",String(On)),Yl.textContent=On?o?"Full":"\u5168\u8EAB":o?"Face":"\u7279\u5199",_r?.resize(),Te()}),vr.addEventListener("input",()=>{On?Fh=Number(vr.value)/100:zh=Number(vr.value)/100,Te()}),i(".turntable").addEventListener("click",()=>{n.matches?(Po+=Math.PI/2,Lo=-1/0):Lo=performance.now(),Te()}),e.addEventListener("pointerdown",b=>{!b.isPrimary||b.button!==0||(Mr={x:b.clientX,origin:Po},Lo=-1/0,e.setPointerCapture(b.pointerId))}),e.addEventListener("pointermove",b=>{!Mr||!b.isPrimary||(Po=Mr.origin+(b.clientX-Mr.x)*.019,Te())}),e.addEventListener("lostpointercapture",()=>{Mr=null});function df(b){if(a=!1,document.hidden||document.querySelector("dialog[open]"))return;if(b-c<31&&(s||!Gl)){Te();return}let D=Math.min(70,b-c);c=b,s&&(l+=D*.001);let z=i("#about").getBoundingClientRect(),Y=t.getBoundingClientRect().bottom>0,pt=z.top<innerHeight&&z.bottom>0;if(Y||pt){s&&(d+=(u-d)*.116,g+=(f-g)*.116,Math.abs(u-d)<.003&&(d=u),Math.abs(f-g)<.003&&(g=f));let ot=s&&(l+.8)%4.36<.084;if(Xt.forEach(lt=>lt.blink(ot)),Y&&Hi&&!Io){bn=s?bn+(fn-bn)*(1-Math.exp(-D*.008)):fn,Math.abs(bn-fn)<.004&&(bn=fn),uf();let lt=rf(b);Hi.draw(),lt&&Te()}if(pt&&Hi&&!Xl)try{_r||(_r=Bh(e,$t,!0));let lt=Math.min(1,Math.max(0,(innerHeight*.04-z.top)/Math.max(1,z.height-innerHeight))),Mt=On?Fh:zh??(s&&z.height>innerHeight+2?.1+.79*lt:.36),Wt=Math.max(0,Math.min(1,(b-Lo)/1370));Wt<1&&Te();let ie=Po+Math.PI*2*(Wt*Wt*(3-2*Wt));Ne.value=Mt===0?-.18:On?2.12+1.97*Mt:4.25*Mt,Fn.constant=-Ne.value,wo.position.y=Ne.value,wo.visible=Mt>.01&&Mt<.99,Nn.g.rotation.y=Le.rotation.y=ie+.206*Math.sin(l*.77)+d*.186,Nn.head.rotation.x=lr.rotation.x=-.12;let jt=String(Math.round(Mt*100));vr.value!==jt&&(vr.value=jt),Oh.textContent!==jt+"%"&&(Oh.textContent=jt+"%"),wh.rotation.y=l*.16,Eo.visible=wo.visible,Eo.rotation.y=l*1.16,Eo.position.y=Ne.value,_r.draw(),ql.hidden=!e.classList.contains("ready")}catch{Xl=!0,e.classList.remove("ready"),ql.hidden=!0}s&&Hi&&(Y&&!Io||pt&&!Xl)&&Te()}}function Te(){!a&&!document.hidden&&(a=!0,m=requestAnimationFrame(df))}function Zl(){document.body.classList.toggle("paused",!s),r.setAttribute("aria-pressed",String(!s)),r.setAttribute("aria-label",s?o?"Pause motion":"\u6682\u505C\u52A8\u753B":o?"Play motion":"\u64AD\u653E\u52A8\u753B")}n.addEventListener("change",()=>{s=!n.matches,Zl(),Te()}),r.addEventListener("click",()=>{s=!s,Zl(),Te()}),r.hidden=!1,Zl(),pr.addEventListener("click",()=>{fn=1-fn,yr(),Hi&&Te()});try{if(!window.WebGL2RenderingContext)throw new Error("WebGL 2 unavailable");Hi=Bh(t,xt,!1),addEventListener("pointermove",b=>{s&&(u=b.clientX/innerWidth*2-1,f=b.clientY/innerHeight*2-1)},{passive:!0}),ki.addEventListener("click",()=>{kl=l,ki.classList.add("hi"),clearTimeout(ki.timer),ki.timer=setTimeout(()=>ki.classList.remove("hi"),1900),Te()}),addEventListener("scroll",Te,{passive:!0}),addEventListener("resize",()=>{Hi.resize(),_r?.resize(),Te()}),document.addEventListener("visibilitychange",Te),document.addEventListener("close",Te,!0),yr(),Te()}catch{pr.hidden=!1,yr(),console.warn("Static studio preview enabled.")}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
