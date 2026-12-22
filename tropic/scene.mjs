var B1=0,mo=1,z1=2;var go=1,V1=2,Mt=3,Nt=0,Re=1,nt=2,dt=0,pn=1,St=2,_o=3,xo=4,k1=5,Jt=100,G1=101,H1=102,W1=103,X1=104,q1=200,Y1=201,Z1=202,J1=203,Zs=204,Js=205,$1=206,K1=207,Q1=208,j1=209,e2=210,t2=211,n2=212,i2=213,s2=214,Cr=0,Rr=1,Pr=2,mn=3,Ir=4,Dr=5,Lr=6,Ur=7,vo=0,r2=1,a2=2,Ot=0,Nr=1,Fr=2,Or=3,ai=4,o2=5,Br=6,zr=7;var yo=300,Sn=301,bn=302,Vr=303,kr=304,ns=306,$s=1e3,Zt=1001,Ks=1002,je=1003,l2=1004;var is=1005;var ut=1006,Gr=1007;var tn=1008;var bt=1009,Mo=1010,So=1011,oi=1012,Hr=1013,nn=1014,Tt=1015,it=1016,Wr=1017,Xr=1018,Tn=1020,bo=35902,To=1021,wo=1022,st=1023,Eo=1024,Ao=1025,fn=1026,gn=1027,Co=1028,qr=1029,Ro=1030,Yr=1031;var Zr=1033,ss=33776,rs=33777,as=33778,os=33779,Jr=35840,$r=35841,Kr=35842,Qr=35843,jr=36196,ea=37492,ta=37496,na=37808,ia=37809,sa=37810,ra=37811,aa=37812,oa=37813,la=37814,ca=37815,ha=37816,ua=37817,da=37818,fa=37819,pa=37820,ma=37821,ls=36492,ga=36494,_a=36495,Po=36283,xa=36284,va=36285,ya=36286;var Ii=2300,Qs=2301,Ys=2302,oo=2400,lo=2401,co=2402;var c2=3200,h2=3201;var u2=0,d2=1,Bt="",Ae="srgb",_n="srgb-linear",Di="linear",ne="srgb";var dn=7680;var ho=519,f2=512,p2=513,m2=514,Io=515,g2=516,_2=517,x2=518,v2=519,js=35044;var Do="300 es",mt=2e3,Li=2001,Ft=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],h1=1234567,Ai=Math.PI/180,Kn=180/Math.PI;function Lt(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[e&255]+Pe[e>>8&255]+"-"+Pe[e>>16&15|64]+Pe[e>>24&255]+"-"+Pe[t&63|128]+Pe[t>>8&255]+"-"+Pe[t>>16&255]+Pe[t>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Y0(i,e,t){return Math.max(e,Math.min(t,i))}function Lo(i,e){return(i%e+e)%e}function ml(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gl(i,e,t){return i!==e?(t-i)/(e-i):0}function Ci(i,e,t){return(1-t)*i+t*e}function _l(i,e,t,n){return Ci(i,e,1-Math.exp(-t*n))}function xl(i,e=1){return e-Math.abs(Lo(i,e*2)-e)}function vl(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yl(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ml(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sl(i,e){return i+Math.random()*(e-i)}function bl(i){return i*(.5-Math.random())}function Tl(i){i!==void 0&&(h1=i);let e=h1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wl(i){return i*Ai}function El(i){return i*Kn}function Al(i){return(i&i-1)===0&&i!==0}function Cl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pl(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zt={DEG2RAD:Ai,RAD2DEG:Kn,generateUUID:Lt,clamp:Y0,euclideanModulo:Lo,mapLinear:ml,inverseLerp:gl,lerp:Ci,damp:_l,pingpong:xl,smoothstep:vl,smootherstep:yl,randInt:Ml,randFloat:Sl,randFloatSpread:bl,seededRandom:Tl,degToRad:wl,radToDeg:El,isPowerOfTwo:Al,ceilPowerOfTwo:Cl,floorPowerOfTwo:Rl,setQuaternionFromProperEuler:Pl,normalize:se,denormalize:ht},g0=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Y0(this.x,e.x,t.x),this.y=Y0(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Y0(this.x,e,t),this.y=Y0(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Y0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},k0=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],_=n[8],v=s[0],m=s[3],d=s[6],E=s[1],b=s[4],S=s[7],D=s[2],A=s[5],P=s[8];return r[0]=a*v+o*E+l*D,r[3]=a*m+o*b+l*A,r[6]=a*d+o*S+l*P,r[1]=c*v+h*E+u*D,r[4]=c*m+h*b+u*A,r[7]=c*d+h*S+u*P,r[2]=f*v+p*E+_*D,r[5]=f*m+p*b+_*A,r[8]=f*d+p*S+_*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,_=t*u+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fa.makeScale(e,t)),this}rotate(e){return this.premultiply(Fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new k0;function Uo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y2(){let i=Qn("canvas");return i.style.display="block",i}var u1={};function wn(i){i in u1||(u1[i]=!0,console.warn(i))}function M2(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function S2(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function b2(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var d1=new k0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f1=new k0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Il(){let i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=Ut(s.r),s.g=Ut(s.g),s.b=Ut(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bt?Di:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:Di,toXYZ:d1,fromXYZ:f1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:e,whitePoint:n,transfer:ne,toXYZ:d1,fromXYZ:f1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}var K0=Il();function Ut(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $n(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Un,er=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Un===void 0&&(Un=Qn("canvas")),Un.width=e.width,Un.height=e.height;let n=Un.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Un}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qn("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ut(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ut(t[n]/255)*255):t[n]=Ut(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dl=0,Ui=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dl++}),this.uuid=Lt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oa(s[a].image)):r.push(Oa(s[a]))}else r=Oa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?er.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ll=0,Be=class i extends Ft{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zt,s=Zt,r=ut,a=tn,o=st,l=bt,c=i.DEFAULT_ANISOTROPY,h=Bt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=Lt(),this.name="",this.source=new Ui(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new g0(0,0),this.repeat=new g0(1,1),this.center=new g0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new k0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case Zt:e.x=e.x<0?0:1;break;case Ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case Zt:e.y=e.y<0?0:1;break;case Ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=yo;Be.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],_=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(p+1)/2,D=(d+1)/2,A=(h+f)/4,P=(u+v)/4,N=(_+m)/4;return b>S&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=P/n):S>D?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=N/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=P/r,s=N/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(u-v)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Y0(this.x,e.x,t.x),this.y=Y0(this.y,e.y,t.y),this.z=Y0(this.z,e.z,t.z),this.w=Y0(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Y0(this.x,e,t),this.y=Y0(this.y,e,t),this.z=Y0(this.z,e,t),this.w=Y0(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends Ft{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ye(0,0,e,t),this.scissorTest=!1,this.viewport=new ye(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ui(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ni=class extends Be{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nr=class extends Be{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ce=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],_=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==_){let m=1-o,d=l*f+c*p+h*_+u*v,E=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let D=Math.sqrt(b),A=Math.atan2(D,d*E);m=Math.sin(m*A)/D,o=Math.sin(o*A)/D}let S=o*E;if(l=l*m+f*S,c=c*m+p*S,h=h*m+_*S,u=u*m+v*S,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*p-c*f,e[t+1]=l*_+h*f+c*u-o*p,e[t+2]=c*_+h*p+o*f-l*u,e[t+3]=h*_-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"YXZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"ZXY":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"ZYX":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"YZX":this._x=f*h*u+c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u-f*p*_;break;case"XZY":this._x=f*h*u-c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Y0(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(p1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(p1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Y0(this.x,e.x,t.x),this.y=Y0(this.y,e.y,t.y),this.z=Y0(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Y0(this.x,e,t),this.y=Y0(this.y,e,t),this.z=Y0(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Y0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new R,p1=new Ce,$t=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ot.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ot.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ot.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ot):ot.fromBufferAttribute(r,a),ot.applyMatrix4(e.matrixWorld),this.expandByPoint(ot);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ms.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ms.copy(n.boundingBox)),Ms.applyMatrix4(e.matrixWorld),this.union(Ms)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ot),ot.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vi),Ss.subVectors(this.max,vi),Nn.subVectors(e.a,vi),Fn.subVectors(e.b,vi),On.subVectors(e.c,vi),Gt.subVectors(Fn,Nn),Ht.subVectors(On,Fn),ln.subVectors(Nn,On);let t=[0,-Gt.z,Gt.y,0,-Ht.z,Ht.y,0,-ln.z,ln.y,Gt.z,0,-Gt.x,Ht.z,0,-Ht.x,ln.z,0,-ln.x,-Gt.y,Gt.x,0,-Ht.y,Ht.x,0,-ln.y,ln.x,0];return!za(t,Nn,Fn,On,Ss)||(t=[1,0,0,0,1,0,0,0,1],!za(t,Nn,Fn,On,Ss))?!1:(bs.crossVectors(Gt,Ht),t=[bs.x,bs.y,bs.z],za(t,Nn,Fn,On,Ss))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ot).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ot).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(At[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),At[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),At[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),At[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),At[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),At[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),At[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),At[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(At),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},At=[new R,new R,new R,new R,new R,new R,new R,new R],ot=new R,Ms=new $t,Nn=new R,Fn=new R,On=new R,Gt=new R,Ht=new R,ln=new R,vi=new R,Ss=new R,bs=new R,cn=new R;function za(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cn.fromArray(i,r);let o=s.x*Math.abs(cn.x)+s.y*Math.abs(cn.y)+s.z*Math.abs(cn.z),l=e.dot(cn),c=t.dot(cn),h=n.dot(cn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ul=new $t,yi=new R,Va=new R,Kt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ul.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yi.subVectors(e,this.center);let t=yi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yi.copy(e.center).add(Va)),this.expandByPoint(yi.copy(e.center).sub(Va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ct=new R,ka=new R,Ts=new R,Wt=new R,Ga=new R,ws=new R,Ha=new R,jn=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ct)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ct.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ct.copy(this.origin).addScaledVector(this.direction,t),Ct.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ka.copy(e).add(t).multiplyScalar(.5),Ts.copy(t).sub(e).normalize(),Wt.copy(this.origin).sub(ka);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ts),o=Wt.dot(this.direction),l=-Wt.dot(Ts),c=Wt.lengthSq(),h=Math.abs(1-a*a),u,f,p,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ka).addScaledVector(Ts,f),p}intersectSphere(e,t){Ct.subVectors(e.center,this.origin);let n=Ct.dot(this.direction),s=Ct.dot(Ct)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ct)!==null}intersectTriangle(e,t,n,s,r){Ga.subVectors(t,e),ws.subVectors(n,e),Ha.crossVectors(Ga,ws);let a=this.direction.dot(Ha),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wt.subVectors(this.origin,e);let l=o*this.direction.dot(ws.crossVectors(Wt,ws));if(l<0)return null;let c=o*this.direction.dot(Ga.cross(Wt));if(c<0||l+c>a)return null;let h=-o*Wt.dot(Ha);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,_,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,_,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,_,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=_,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Bn.setFromMatrixColumn(e,0).length(),r=1/Bn.setFromMatrixColumn(e,1).length(),a=1/Bn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,_=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+_*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,_=c*h,v=c*u;t[0]=f+v*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,_=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,_=o*h,v=o*u;t[0]=l*h,t[4]=_*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=_*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+_,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nl,e,Fl)}lookAt(e,t,n){let s=this.elements;return Xe.subVectors(e,t),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Xt.crossVectors(n,Xe),Xt.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Xt.crossVectors(n,Xe)),Xt.normalize(),Es.crossVectors(Xe,Xt),s[0]=Xt.x,s[4]=Es.x,s[8]=Xe.x,s[1]=Xt.y,s[5]=Es.y,s[9]=Xe.y,s[2]=Xt.z,s[6]=Es.z,s[10]=Xe.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],_=n[2],v=n[6],m=n[10],d=n[14],E=n[3],b=n[7],S=n[11],D=n[15],A=s[0],P=s[4],N=s[8],M=s[12],y=s[1],I=s[5],V=s[9],z=s[13],G=s[2],Z=s[6],W=s[10],t0=s[14],k=s[3],o0=s[7],d0=s[11],T0=s[15];return r[0]=a*A+o*y+l*G+c*k,r[4]=a*P+o*I+l*Z+c*o0,r[8]=a*N+o*V+l*W+c*d0,r[12]=a*M+o*z+l*t0+c*T0,r[1]=h*A+u*y+f*G+p*k,r[5]=h*P+u*I+f*Z+p*o0,r[9]=h*N+u*V+f*W+p*d0,r[13]=h*M+u*z+f*t0+p*T0,r[2]=_*A+v*y+m*G+d*k,r[6]=_*P+v*I+m*Z+d*o0,r[10]=_*N+v*V+m*W+d*d0,r[14]=_*M+v*z+m*t0+d*T0,r[3]=E*A+b*y+S*G+D*k,r[7]=E*P+b*I+S*Z+D*o0,r[11]=E*N+b*V+S*W+D*d0,r[15]=E*M+b*z+S*t0+D*T0,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],_=e[3],v=e[7],m=e[11],d=e[15];return _*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],_=e[12],v=e[13],m=e[14],d=e[15],E=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,b=_*f*c-h*m*c-_*l*p+a*m*p+h*l*d-a*f*d,S=h*v*c-_*u*c+_*o*p-a*v*p-h*o*d+a*u*d,D=_*u*l-h*v*l-_*o*f+a*v*f+h*o*m-a*u*m,A=t*E+n*b+s*S+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=E*P,e[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*P,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*P,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*P,e[4]=b*P,e[5]=(h*m*r-_*f*r+_*s*p-t*m*p-h*s*d+t*f*d)*P,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*d-t*l*d)*P,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*P,e[8]=S*P,e[9]=(_*u*r-h*v*r-_*n*p+t*v*p+h*n*d-t*u*d)*P,e[10]=(a*v*r-_*o*r+_*n*c-t*v*c-a*n*d+t*o*d)*P,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*P,e[12]=D*P,e[13]=(h*v*s-_*u*s+_*n*f-t*v*f-h*n*m+t*u*m)*P,e[14]=(_*o*s-a*v*s-_*n*l+t*v*l+a*n*m-t*o*m)*P,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,_=r*u,v=a*h,m=a*u,d=o*u,E=l*c,b=l*h,S=l*u,D=n.x,A=n.y,P=n.z;return s[0]=(1-(v+d))*D,s[1]=(p+S)*D,s[2]=(_-b)*D,s[3]=0,s[4]=(p-S)*A,s[5]=(1-(f+d))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(_+b)*P,s[9]=(m-E)*P,s[10]=(1-(f+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Bn.set(s[0],s[1],s[2]).length(),a=Bn.set(s[4],s[5],s[6]).length(),o=Bn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],lt.copy(this);let c=1/r,h=1/a,u=1/o;return lt.elements[0]*=c,lt.elements[1]*=c,lt.elements[2]*=c,lt.elements[4]*=h,lt.elements[5]*=h,lt.elements[6]*=h,lt.elements[8]*=u,lt.elements[9]*=u,lt.elements[10]*=u,t.setFromRotationMatrix(lt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=mt){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(o===mt)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Li)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mt){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,p=(n+s)*h,_,v;if(o===mt)_=(a+r)*u,v=-2*u;else if(o===Li)_=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bn=new R,lt=new oe,Nl=new R(0,0,0),Fl=new R(1,1,1),Xt=new R,Es=new R,Xe=new R,m1=new oe,g1=new Ce,gt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Y0(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Y0(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Y0(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Y0(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Y0(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Y0(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return m1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(m1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return g1.setFromEuler(this),this.setFromQuaternion(g1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gt.DEFAULT_ORDER="XYZ";var Fi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ol=0,_1=new R,zn=new Ce,Rt=new oe,As=new R,Mi=new R,Bl=new R,zl=new Ce,x1=new R(1,0,0),v1=new R(0,1,0),y1=new R(0,0,1),M1={type:"added"},Vl={type:"removed"},Vn={type:"childadded",child:null},Wa={type:"childremoved",child:null},ze=class i extends Ft{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ol++}),this.uuid=Lt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new gt,n=new Ce,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new k0}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zn.setFromAxisAngle(e,t),this.quaternion.multiply(zn),this}rotateOnWorldAxis(e,t){return zn.setFromAxisAngle(e,t),this.quaternion.premultiply(zn),this}rotateX(e){return this.rotateOnAxis(x1,e)}rotateY(e){return this.rotateOnAxis(v1,e)}rotateZ(e){return this.rotateOnAxis(y1,e)}translateOnAxis(e,t){return _1.copy(e).applyQuaternion(this.quaternion),this.position.add(_1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(x1,e)}translateY(e){return this.translateOnAxis(v1,e)}translateZ(e){return this.translateOnAxis(y1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?As.copy(e):As.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rt.lookAt(Mi,As,this.up):Rt.lookAt(As,Mi,this.up),this.quaternion.setFromRotationMatrix(Rt),s&&(Rt.extractRotation(s.matrixWorld),zn.setFromRotationMatrix(Rt),this.quaternion.premultiply(zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(M1),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vl),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(M1),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mi,e,Bl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mi,zl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new R(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=new R,Pt=new R,Xa=new R,It=new R,kn=new R,Gn=new R,S1=new R,qa=new R,Ya=new R,Za=new R,Ja=new ye,$a=new ye,Ka=new ye,Dt=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ct.subVectors(e,t),s.cross(ct);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ct.subVectors(s,t),Pt.subVectors(n,t),Xa.subVectors(e,t);let a=ct.dot(ct),o=ct.dot(Pt),l=ct.dot(Xa),c=Pt.dot(Pt),h=Pt.dot(Xa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,It)===null?!1:It.x>=0&&It.y>=0&&It.x+It.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,It)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,It.x),l.addScaledVector(a,It.y),l.addScaledVector(o,It.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ja.setScalar(0),$a.setScalar(0),Ka.setScalar(0),Ja.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,n),Ka.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ja,r.x),a.addScaledVector($a,r.y),a.addScaledVector(Ka,r.z),a}static isFrontFacing(e,t,n,s){return ct.subVectors(n,t),Pt.subVectors(e,t),ct.cross(Pt).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ct.subVectors(this.c,this.b),Pt.subVectors(this.a,this.b),ct.cross(Pt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;kn.subVectors(s,n),Gn.subVectors(r,n),qa.subVectors(e,n);let l=kn.dot(qa),c=Gn.dot(qa);if(l<=0&&c<=0)return t.copy(n);Ya.subVectors(e,s);let h=kn.dot(Ya),u=Gn.dot(Ya);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(kn,a);Za.subVectors(e,r);let p=kn.dot(Za),_=Gn.dot(Za);if(_>=0&&p<=_)return t.copy(r);let v=p*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Gn,o);let m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return S1.subVectors(r,s),o=(u-h)/(u-h+(p-_)),t.copy(s).addScaledVector(S1,o);let d=1/(m+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(kn,a).addScaledVector(Gn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},T2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qt={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var L0=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ae){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K0.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=K0.workingColorSpace){return this.r=e,this.g=t,this.b=n,K0.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=K0.workingColorSpace){if(e=Lo(e,1),t=Y0(t,0,1),n=Y0(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qa(a,r,e+1/3),this.g=Qa(a,r,e),this.b=Qa(a,r,e-1/3)}return K0.toWorkingColorSpace(this,s),this}setStyle(e,t=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ae){let n=T2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ut(e.r),this.g=Ut(e.g),this.b=Ut(e.b),this}copyLinearToSRGB(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ae){return K0.fromWorkingColorSpace(Ie.copy(this),e),Math.round(Y0(Ie.r*255,0,255))*65536+Math.round(Y0(Ie.g*255,0,255))*256+Math.round(Y0(Ie.b*255,0,255))}getHexString(e=Ae){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K0.workingColorSpace){K0.fromWorkingColorSpace(Ie.copy(this),t);let n=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=K0.workingColorSpace){return K0.fromWorkingColorSpace(Ie.copy(this),t),e.r=Ie.r,e.g=Ie.g,e.b=Ie.b,e}getStyle(e=Ae){K0.fromWorkingColorSpace(Ie.copy(this),e);let t=Ie.r,n=Ie.g,s=Ie.b;return e!==Ae?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qt),this.setHSL(qt.h+e,qt.s+t,qt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qt),e.getHSL(Cs);let n=Ci(qt.h,Cs.h,t),s=Ci(qt.s,Cs.s,t),r=Ci(qt.l,Cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new L0;L0.NAMES=T2;var kl=0,_t=class extends Ft{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kl++}),this.uuid=Lt(),this.name="",this.type="Material",this.blending=pn,this.side=Nt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zs,this.blendDst=Js,this.blendEquation=Jt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L0(0,0,0),this.blendAlpha=0,this.depthFunc=mn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ho,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dn,this.stencilZFail=dn,this.stencilZPass=dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pn&&(n.blending=this.blending),this.side!==Nt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zs&&(n.blendSrc=this.blendSrc),this.blendDst!==Js&&(n.blendDst=this.blendDst),this.blendEquation!==Jt&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ho&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ge=class extends _t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new L0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gt,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Me=new R,Rs=new g0,ke=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=js,this.updateRanges=[],this.gpuType=Tt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Me.fromBufferAttribute(this,t),Me.applyMatrix3(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Me.fromBufferAttribute(this,t),Me.applyMatrix4(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Me.fromBufferAttribute(this,t),Me.applyNormalMatrix(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Me.fromBufferAttribute(this,t),Me.transformDirection(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ht(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=se(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ht(t,this.array)),t}setX(e,t){return this.normalized&&(t=se(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ht(t,this.array)),t}setY(e,t){return this.normalized&&(t=se(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ht(t,this.array)),t}setZ(e,t){return this.normalized&&(t=se(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ht(t,this.array)),t}setW(e,t){return this.normalized&&(t=se(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=se(t,this.array),n=se(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=se(t,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=se(t,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==js&&(e.usage=this.usage),e}};var Oi=class extends ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bi=class extends ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var re=class extends ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gl=0,Qe=new oe,ja=new ze,Hn=new R,qe=new $t,Si=new $t,we=new R,_e=class i extends Ft{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=Lt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uo(e)?Bi:Oi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new k0().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qe.makeRotationFromQuaternion(e),this.applyMatrix4(Qe),this}rotateX(e){return Qe.makeRotationX(e),this.applyMatrix4(Qe),this}rotateY(e){return Qe.makeRotationY(e),this.applyMatrix4(Qe),this}rotateZ(e){return Qe.makeRotationZ(e),this.applyMatrix4(Qe),this}translate(e,t,n){return Qe.makeTranslation(e,t,n),this.applyMatrix4(Qe),this}scale(e,t,n){return Qe.makeScale(e,t,n),this.applyMatrix4(Qe),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hn).negate(),this.translate(Hn.x,Hn.y,Hn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Si.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(qe.min,Si.min),qe.expandByPoint(we),we.addVectors(qe.max,Si.max),qe.expandByPoint(we)):(qe.expandByPoint(Si.min),qe.expandByPoint(Si.max))}qe.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)we.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(we));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)we.fromBufferAttribute(o,c),l&&(Hn.fromBufferAttribute(e,c),we.add(Hn)),s=Math.max(s,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new R,l[N]=new R;let c=new R,h=new R,u=new R,f=new g0,p=new g0,_=new g0,v=new R,m=new R;function d(N,M,y){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),_.sub(f);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(I),o[N].add(v),o[M].add(v),o[y].add(v),l[N].add(m),l[M].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,M=E.length;N<M;++N){let y=E[N],I=y.start,V=y.count;for(let z=I,G=I+V;z<G;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new R,S=new R,D=new R,A=new R;function P(N){D.fromBufferAttribute(s,N),A.copy(D);let M=o[N];b.copy(M),b.sub(D.multiplyScalar(D.dot(M))).normalize(),S.crossVectors(A,M);let I=S.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,I)}for(let N=0,M=E.length;N<M;++N){let y=E[N],I=y.start,V=y.count;for(let z=I,G=I+V;z<G;z+=3)P(e.getX(z+0)),P(e.getX(z+1)),P(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let f=0,p=e.count;f<p;f+=3){let _=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)we.fromBufferAttribute(e,t),we.normalize(),e.setXYZ(t,we.x,we.y,we.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[_++]=c[p++]}return new ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},b1=new oe,hn=new jn,Ps=new Kt,T1=new R,Is=new R,Ds=new R,Ls=new R,eo=new R,Us=new R,w1=new R,Ns=new R,ce=class extends ze{constructor(e=new _e,t=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Us.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(eo.fromBufferAttribute(u,e),a?Us.addScaledVector(eo,h):Us.addScaledVector(eo.sub(t),h))}t.add(Us)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(r),hn.copy(e.ray).recast(e.near),!(Ps.containsPoint(hn.origin)===!1&&(hn.intersectSphere(Ps,T1)===null||hn.origin.distanceToSquared(T1)>(e.far-e.near)**2))&&(b1.copy(r).invert(),hn.copy(e.ray).applyMatrix4(b1),!(n.boundingBox!==null&&hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let m=f[_],d=a[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,D=b;S<D;S+=3){let A=o.getX(S),P=o.getX(S+1),N=o.getX(S+2);s=Fs(this,d,e,n,c,h,u,A,P,N),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=_,d=v;m<d;m+=3){let E=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=Fs(this,a,e,n,c,h,u,E,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let m=f[_],d=a[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,D=b;S<D;S+=3){let A=S,P=S+1,N=S+2;s=Fs(this,d,e,n,c,h,u,A,P,N),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=_,d=v;m<d;m+=3){let E=m,b=m+1,S=m+2;s=Fs(this,a,e,n,c,h,u,E,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hl(i,e,t,n,s,r,a,o){let l;if(e.side===Re?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Nt,o),l===null)return null;Ns.copy(o),Ns.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ns);return c<t.near||c>t.far?null:{distance:c,point:Ns.clone(),object:i}}function Fs(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Is),i.getVertexPosition(l,Ds),i.getVertexPosition(c,Ls);let h=Hl(i,e,t,n,Is,Ds,Ls,w1);if(h){let u=new R;Dt.getBarycoord(w1,Is,Ds,Ls,u),s&&(h.uv=Dt.getInterpolatedAttribute(s,o,l,c,u,new g0)),r&&(h.uv1=Dt.getInterpolatedAttribute(r,o,l,c,u,new g0)),a&&(h.normal=Dt.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};Dt.getNormal(Is,Ds,Ls,f.normal),h.face=f,h.barycoord=u}return h}var ei=class i extends _e{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function _(v,m,d,E,b,S,D,A,P,N,M){let y=S/P,I=D/N,V=S/2,z=D/2,G=A/2,Z=P+1,W=N+1,t0=0,k=0,o0=new R;for(let d0=0;d0<W;d0++){let T0=d0*I-z;for(let V0=0;V0<Z;V0++){let j0=V0*y-V;o0[v]=j0*E,o0[m]=T0*b,o0[d]=G,c.push(o0.x,o0.y,o0.z),o0[v]=0,o0[m]=0,o0[d]=A>0?1:-1,h.push(o0.x,o0.y,o0.z),u.push(V0/P),u.push(1-d0/N),t0+=1}}for(let d0=0;d0<N;d0++)for(let T0=0;T0<P;T0++){let V0=f+T0+Z*d0,j0=f+T0+Z*(d0+1),q=f+(T0+1)+Z*(d0+1),i0=f+(T0+1)+Z*d0;l.push(V0,j0,i0),l.push(j0,q,i0),k+=6}o.addGroup(p,k,M),p+=k,f+=t0}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function En(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ne(i){let e={};for(let t=0;t<i.length;t++){let n=En(i[t]);for(let s in n)e[s]=n[s]}return e}function Wl(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function No(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:K0.workingColorSpace}var Vt={clone:En,merge:Ne},Xl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ql=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends _t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xl,this.fragmentShader=ql,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=En(e.uniforms),this.uniformsGroups=Wl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zi=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=mt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yt=new R,E1=new g0,A1=new g0,De=class extends zi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ai*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kn*2*Math.atan(Math.tan(Ai*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yt.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yt.x,Yt.y).multiplyScalar(-e/Yt.z),Yt.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yt.x,Yt.y).multiplyScalar(-e/Yt.z)}getViewSize(e,t){return this.getViewBounds(e,E1,A1),t.subVectors(A1,E1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ai*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wn=-90,Xn=1,ir=class extends ze{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Wn,Xn,e,t);s.layers=this.layers,this.add(s);let r=new De(Wn,Xn,e,t);r.layers=this.layers,this.add(r);let a=new De(Wn,Xn,e,t);a.layers=this.layers,this.add(a);let o=new De(Wn,Xn,e,t);o.layers=this.layers,this.add(o);let l=new De(Wn,Xn,e,t);l.layers=this.layers,this.add(l);let c=new De(Wn,Xn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Li)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Vi=class extends Be{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Sn,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sr=class extends Le{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vi(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ut}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:En(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:dt});r.uniforms.tEquirect.value=t;let a=new ce(s,r),o=t.minFilter;return t.minFilter===tn&&(t.minFilter=ut),new ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var ki=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gt,this.environmentIntensity=1,this.environmentRotation=new gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=js,this.updateRanges=[],this.version=0,this.uuid=Lt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Oe=new R,Gi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Oe.fromBufferAttribute(this,t),Oe.applyMatrix4(e),this.setXYZ(t,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Oe.fromBufferAttribute(this,t),Oe.applyNormalMatrix(e),this.setXYZ(t,Oe.x,Oe.y,Oe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Oe.fromBufferAttribute(this,t),Oe.transformDirection(e),this.setXYZ(t,Oe.x,Oe.y,Oe.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ht(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=se(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=se(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=se(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=se(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=se(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ht(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ht(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ht(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ht(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=se(t,this.array),n=se(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=se(t,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=se(t,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ti=class extends _t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new L0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qn,bi=new R,Yn=new R,Zn=new R,Jn=new g0,Ti=new g0,w2=new oe,Os=new R,wi=new R,Bs=new R,C1=new g0,to=new g0,R1=new g0,Hi=class extends ze{constructor(e=new ti){if(super(),this.isSprite=!0,this.type="Sprite",qn===void 0){qn=new _e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rr(t,5);qn.setIndex([0,1,2,0,2,3]),qn.setAttribute("position",new Gi(n,3,0,!1)),qn.setAttribute("uv",new Gi(n,2,3,!1))}this.geometry=qn,this.material=e,this.center=new g0(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yn.setFromMatrixScale(this.matrixWorld),w2.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yn.multiplyScalar(-Zn.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;zs(Os.set(-.5,-.5,0),Zn,a,Yn,s,r),zs(wi.set(.5,-.5,0),Zn,a,Yn,s,r),zs(Bs.set(.5,.5,0),Zn,a,Yn,s,r),C1.set(0,0),to.set(1,0),R1.set(1,1);let o=e.ray.intersectTriangle(Os,wi,Bs,!1,bi);if(o===null&&(zs(wi.set(-.5,.5,0),Zn,a,Yn,s,r),to.set(0,1),o=e.ray.intersectTriangle(Os,Bs,wi,!1,bi),o===null))return;let l=e.ray.origin.distanceTo(bi);l<e.near||l>e.far||t.push({distance:l,point:bi.clone(),uv:Dt.getInterpolation(bi,Os,wi,Bs,C1,to,R1,new g0),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function zs(i,e,t,n,s,r){Jn.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ti.x=r*Jn.x-s*Jn.y,Ti.y=s*Jn.x+r*Jn.y):Ti.copy(Jn),i.copy(e),i.x+=Ti.x,i.y+=Ti.y,i.applyMatrix4(w2)}var no=new R,Yl=new R,Zl=new k0,pt=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=no.subVectors(n,t).cross(Yl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(no),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zl.getNormalMatrix(e),s=this.coplanarPoint(no).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},un=new Kt,Vs=new R,Wi=class{constructor(e=new pt,t=new pt,n=new pt,s=new pt,r=new pt,a=new pt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mt){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],_=s[9],v=s[10],m=s[11],d=s[12],E=s[13],b=s[14],S=s[15];if(n[0].setComponents(l-r,f-c,m-p,S-d).normalize(),n[1].setComponents(l+r,f+c,m+p,S+d).normalize(),n[2].setComponents(l+a,f+h,m+_,S+E).normalize(),n[3].setComponents(l-a,f-h,m-_,S-E).normalize(),n[4].setComponents(l-o,f-u,m-v,S-b).normalize(),t===mt)n[5].setComponents(l+o,f+u,m+v,S+b).normalize();else if(t===Li)n[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(e){return un.center.set(0,0,0),un.radius=.7071067811865476,un.applyMatrix4(e.matrixWorld),this.intersectsSphere(un)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vs.x=s.normal.x>0?e.max.x:e.min.x,Vs.y=s.normal.y>0?e.max.y:e.min.y,Vs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xt=class extends _t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new L0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ar=new R,or=new R,P1=new oe,Ei=new jn,ks=new Kt,io=new R,I1=new R,vt=class extends ze{constructor(e=new _e,t=new xt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ar.fromBufferAttribute(t,s-1),or.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ar.distanceTo(or);e.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(s),ks.radius+=r,e.ray.intersectsSphere(ks)===!1)return;P1.copy(s).invert(),Ei.copy(e.ray).applyMatrix4(P1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let v=p,m=_-1;v<m;v+=c){let d=h.getX(v),E=h.getX(v+1),b=Gs(this,e,Ei,l,d,E);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(_-1),m=h.getX(p),d=Gs(this,e,Ei,l,v,m);d&&t.push(d)}}else{let p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let v=p,m=_-1;v<m;v+=c){let d=Gs(this,e,Ei,l,v,v+1);d&&t.push(d)}if(this.isLineLoop){let v=Gs(this,e,Ei,l,_-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gs(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ar.fromBufferAttribute(a,s),or.fromBufferAttribute(a,r),t.distanceSqToSegment(ar,or,io,I1)>n)return;io.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(io);if(!(l<e.near||l>e.far))return{distance:l,point:I1.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var D1=new R,L1=new R,Xi=class extends vt{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)D1.fromBufferAttribute(t,s),L1.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+D1.distanceTo(L1);e.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qi=class extends vt{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},lr=class extends _t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new L0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},U1=new oe,uo=new jn,Hs=new Kt,Ws=new R,Yi=class extends ze{constructor(e=new _e,t=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(s),Hs.radius+=r,e.ray.intersectsSphere(Hs)===!1)return;U1.copy(s).invert(),uo.copy(e.ray).applyMatrix4(U1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=f,v=p;_<v;_++){let m=c.getX(_);Ws.fromBufferAttribute(u,m),N1(Ws,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,v=p;_<v;_++)Ws.fromBufferAttribute(u,_),N1(Ws,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function N1(i,e,t,n,s,r,a){let o=uo.distanceSqToPoint(i);if(o<t){let l=new R;uo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ue=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}};var xn=class extends Be{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class extends Be{constructor(e,t,n,s,r,a,o,l,c,h=fn){if(h!==fn&&h!==gn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fn&&(n=nn),n===void 0&&h===gn&&(n=Tn),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},et=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new g0:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],r=[],a=[],o=new R,l=new oe;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Y0(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Y0(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ji=class extends et{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new g0){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cr=class extends Ji{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Xs=new R,so=new Fo,ro=new Fo,ao=new Fo,Qt=class extends et{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xs.subVectors(s[0],s[1]).add(s[0]),c=Xs);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),so.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,v,m),ro.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,v,m),ao.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(so.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ro.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ao.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(so.calc(l),ro.calc(l),ao.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function F1(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Jl(i,e){let t=1-i;return t*t*e}function $l(i,e){return 2*(1-i)*i*e}function Kl(i,e){return i*i*e}function Ri(i,e,t,n){return Jl(i,e)+$l(i,t)+Kl(i,n)}function Ql(i,e){let t=1-i;return t*t*t*e}function jl(i,e){let t=1-i;return 3*t*t*i*e}function ec(i,e){return 3*(1-i)*i*i*e}function tc(i,e){return i*i*i*e}function Pi(i,e,t,n,s){return Ql(i,e)+jl(i,t)+ec(i,n)+tc(i,s)}var hr=class extends et{constructor(e=new g0,t=new g0,n=new g0,s=new g0){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new g0){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pi(e,s.x,r.x,a.x,o.x),Pi(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ur=class extends et{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pi(e,s.x,r.x,a.x,o.x),Pi(e,s.y,r.y,a.y,o.y),Pi(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dr=class extends et{constructor(e=new g0,t=new g0){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new g0){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new g0){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends et{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pr=class extends et{constructor(e=new g0,t=new g0,n=new g0){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new g0){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ri(e,s.x,r.x,a.x),Ri(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$i=class extends et{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ri(e,s.x,r.x,a.x),Ri(e,s.y,r.y,a.y),Ri(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mr=class extends et{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new g0){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(F1(o,l.x,c.x,h.x,u.x),F1(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new g0().fromArray(s))}return this}},nc=Object.freeze({__proto__:null,ArcCurve:cr,CatmullRomCurve3:Qt,CubicBezierCurve:hr,CubicBezierCurve3:ur,EllipseCurve:Ji,LineCurve:dr,LineCurve3:fr,QuadraticBezierCurve:pr,QuadraticBezierCurve3:$i,SplineCurve:mr});var ni=class i extends _e{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],_=0,v=[],m=n/2,d=0;E(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function E(){let S=new R,D=new R,A=0,P=(t-e)/n;for(let N=0;N<=r;N++){let M=[],y=N/r,I=y*(t-e)+e;for(let V=0;V<=s;V++){let z=V/s,G=z*l+o,Z=Math.sin(G),W=Math.cos(G);D.x=I*Z,D.y=-y*n+m,D.z=I*W,u.push(D.x,D.y,D.z),S.set(Z,P,W).normalize(),f.push(S.x,S.y,S.z),p.push(z,1-y),M.push(_++)}v.push(M)}for(let N=0;N<s;N++)for(let M=0;M<r;M++){let y=v[M][N],I=v[M+1][N],V=v[M+1][N+1],z=v[M][N+1];(e>0||M!==0)&&(h.push(y,I,z),A+=3),(t>0||M!==r-1)&&(h.push(I,V,z),A+=3)}c.addGroup(d,A,0),d+=A}function b(S){let D=_,A=new g0,P=new R,N=0,M=S===!0?e:t,y=S===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),_++;let I=_;for(let V=0;V<=s;V++){let G=V/s*l+o,Z=Math.cos(G),W=Math.sin(G);P.x=M*W,P.y=m*y,P.z=M*Z,u.push(P.x,P.y,P.z),f.push(0,y,0),A.x=Z*.5+.5,A.y=W*.5*y+.5,p.push(A.x,A.y),_++}for(let V=0;V<s;V++){let z=D+V,G=I+V;S===!0?h.push(G,G+1,z):h.push(G+1,G,z),N+=3}c.addGroup(d,N,S===!0?1:2),d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ki=class i extends ni{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vn=class i extends _e{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],_=[],v=[],m=[];for(let d=0;d<h;d++){let E=d*f-a;for(let b=0;b<c;b++){let S=b*u-r;_.push(S,-E,0),v.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let b=E+c*d,S=E+c*(d+1),D=E+1+c*(d+1),A=E+1+c*d;p.push(b,S,A),p.push(S,D,A)}this.setIndex(p),this.setAttribute("position",new re(_,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yt=class i extends _e{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,f=new R,p=[],_=[],v=[],m=[];for(let d=0;d<=n;d++){let E=[],b=d/n,S=0;d===0&&a===0?S=.5/t:d===n&&l===Math.PI&&(S=-.5/t);for(let D=0;D<=t;D++){let A=D/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+b*o),_.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+S,1-b),E.push(c++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<t;E++){let b=h[d][E+1],S=h[d][E],D=h[d+1][E],A=h[d+1][E+1];(d!==0||a>0)&&p.push(b,S,A),(d!==n-1||l<Math.PI)&&p.push(S,D,A)}this.setIndex(p),this.setAttribute("position",new re(_,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yn=class i extends _e{constructor(e=new $i(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new g0,h=new R,u=[],f=[],p=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),E(),d()}function m(b){h=e.getPointAt(b/t,h);let S=a.normals[b],D=a.binormals[b];for(let A=0;A<=s;A++){let P=A/s*Math.PI*2,N=Math.sin(P),M=-Math.cos(P);l.x=M*S.x+N*D.x,l.y=M*S.y+N*D.y,l.z=M*S.z+N*D.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let b=1;b<=t;b++)for(let S=1;S<=s;S++){let D=(s+1)*(b-1)+(S-1),A=(s+1)*b+(S-1),P=(s+1)*b+S,N=(s+1)*(b-1)+S;_.push(D,A,N),_.push(A,P,N)}}function E(){for(let b=0;b<=t;b++)for(let S=0;S<=s;S++)c.x=b/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qi=class extends xe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gr=class extends _t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_r=class extends _t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var ii=class extends xt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function qs(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ic(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Mn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xr=class extends Mn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oo,endingEnd:oo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lo:r=e,o=2*t-n;break;case co:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lo:a=e,l=2*n-t;break;case co:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),v=_*_,m=v*_,d=-f*m+2*f*v-f*_,E=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*_+1,b=(-1-p)*m+(1.5+p)*v+.5*_,S=p*m-p*v;for(let D=0;D!==o;++D)r[D]=d*a[h+D]+E*a[c+D]+b*a[l+D]+S*a[u+D];return r}},vr=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},yr=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ii:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case Ys:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ii;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return Ys}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ic(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ys,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let _=0;_!==n;++_){let v=t[u+_];if(v!==t[f+_]||v!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};tt.prototype.TimeBufferType=Float32Array;tt.prototype.ValueBufferType=Float32Array;tt.prototype.DefaultInterpolation=Qs;var jt=class extends tt{constructor(e,t,n){super(e,t,n)}};jt.prototype.ValueTypeName="bool";jt.prototype.ValueBufferType=Array;jt.prototype.DefaultInterpolation=Ii;jt.prototype.InterpolantFactoryMethodLinear=void 0;jt.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends tt{};Mr.prototype.ValueTypeName="color";var Sr=class extends tt{};Sr.prototype.ValueTypeName="number";var br=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ce.slerpFlat(r,0,a,c-o,a,c,l);return r}},ji=class extends tt{InterpolantFactoryMethodLinear(e){return new br(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var en=class extends tt{constructor(e,t,n){super(e,t,n)}};en.prototype.ValueTypeName="string";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=Ii;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends tt{};Tr.prototype.ValueTypeName="vector";var fo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},E2=new wr,si=class{constructor(e){this.manager=e!==void 0?e:E2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fo.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Qn("img");function l(){h(),fo.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var es=class extends si{constructor(e){super(e)}load(e,t,n,s){let r=new Be,a=new Er(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ri=class extends zi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ar=class extends De{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ts=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=O1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=O1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function O1(){return performance.now()}var Oo="\\[\\]\\.:\\/",sc=new RegExp("["+Oo+"]","g"),Bo="[^"+Oo+"]",rc="[^"+Oo.replace("\\.","")+"]",ac=/((?:WC+[\/:])*)/.source.replace("WC",Bo),oc=/(WCOD+)?/.source.replace("WCOD",rc),lc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bo),cc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bo),hc=new RegExp("^"+ac+oc+lc+cc+"$"),uc=["material","materials","bones","map"],po=class{constructor(e,t,n){let s=n||pe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pe=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sc,"")}static parseTrackName(e){let t=hc.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=po;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ud=new Float32Array(1);function zo(i,e,t,n){let s=dc(n);switch(t){case To:return i*e;case Eo:return i*e;case Ao:return i*e*2;case Co:return i*e/s.components*s.byteLength;case qr:return i*e/s.components*s.byteLength;case Ro:return i*e*2/s.components*s.byteLength;case Yr:return i*e*2/s.components*s.byteLength;case wo:return i*e*3/s.components*s.byteLength;case st:return i*e*4/s.components*s.byteLength;case Zr:return i*e*4/s.components*s.byteLength;case ss:case rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case as:case os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:case Qr:return Math.max(i,16)*Math.max(e,8)/4;case Jr:case Kr:return Math.max(i,8)*Math.max(e,8)/2;case jr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ls:case ga:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Po:case xa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dc(i){switch(i){case bt:case Mo:return{byteLength:1,components:1};case oi:case So:case it:return{byteLength:2,components:1};case Wr:case Xr:return{byteLength:2,components:4};case nn:case Hr:case Tt:return{byteLength:4,components:1};case bo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function $2(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pc(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<u.length;p++){let _=u[f],v=u[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var mc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gc=`#ifdef USE_ALPHAHASH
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
#endif`,_c=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mc=`#ifdef USE_AOMAP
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
#endif`,Sc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bc=`#ifdef USE_BATCHING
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
#endif`,Tc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ec=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ac=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cc=`#ifdef USE_IRIDESCENCE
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
#endif`,Rc=`#ifdef USE_BUMPMAP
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
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bc=`#define PI 3.141592653589793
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
} // validated`,zc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vc=`vec3 transformedNormal = objectNormal;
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
#endif`,kc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xc="gl_FragColor = linearToOutputTexel( gl_FragColor );",qc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yc=`#ifdef USE_ENVMAP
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
#endif`,Zc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jc=`#ifdef USE_ENVMAP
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
#endif`,$c=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Qc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n3=`#ifdef USE_GRADIENTMAP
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
}`,i3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a3=`uniform bool receiveShadow;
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
#endif`,o3=`#ifdef USE_ENVMAP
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
#endif`,l3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d3=`PhysicalMaterial material;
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
#endif`,f3=`struct PhysicalMaterial {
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
}`,p3=`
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
#endif`,m3=`#if defined( RE_IndirectDiffuse )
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
#endif`,g3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_3=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x3=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v3=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y3=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T3=`#if defined( USE_POINTS_UV )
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
#endif`,w3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P3=`#ifdef USE_MORPHTARGETS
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
#endif`,I3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O3=`#ifdef USE_NORMALMAP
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
#endif`,B3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,K3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j3=`float getShadowMask() {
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
}`,eh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,th=`#ifdef USE_SKINNING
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
#endif`,nh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ih=`#ifdef USE_SKINNING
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
#endif`,sh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ah=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lh=`#ifdef USE_TRANSMISSION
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
#endif`,ch=`#ifdef USE_TRANSMISSION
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
#endif`,hh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ph=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mh=`uniform sampler2D t2D;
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
}`,gh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_h=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yh=`#include <common>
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
}`,Mh=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sh=`#define DISTANCE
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
}`,bh=`#define DISTANCE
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
}`,Th=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eh=`uniform float scale;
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
}`,Ah=`uniform vec3 diffuse;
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
}`,Ch=`#include <common>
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
}`,Rh=`uniform vec3 diffuse;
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
}`,Ph=`#define LAMBERT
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
}`,Ih=`#define LAMBERT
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
}`,Dh=`#define MATCAP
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
}`,Lh=`#define MATCAP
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
}`,Uh=`#define NORMAL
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
}`,Nh=`#define NORMAL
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
}`,Fh=`#define PHONG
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
}`,Oh=`#define PHONG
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
}`,Bh=`#define STANDARD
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
}`,zh=`#define STANDARD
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
}`,Vh=`#define TOON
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
}`,kh=`#define TOON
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
}`,Gh=`uniform float size;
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
}`,Hh=`uniform vec3 diffuse;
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
}`,Wh=`#include <common>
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
}`,Xh=`uniform vec3 color;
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
}`,qh=`uniform float rotation;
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
}`,Yh=`uniform vec3 diffuse;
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
}`,G0={alphahash_fragment:mc,alphahash_pars_fragment:gc,alphamap_fragment:_c,alphamap_pars_fragment:xc,alphatest_fragment:vc,alphatest_pars_fragment:yc,aomap_fragment:Mc,aomap_pars_fragment:Sc,batching_pars_vertex:bc,batching_vertex:Tc,begin_vertex:wc,beginnormal_vertex:Ec,bsdfs:Ac,iridescence_fragment:Cc,bumpmap_pars_fragment:Rc,clipping_planes_fragment:Pc,clipping_planes_pars_fragment:Ic,clipping_planes_pars_vertex:Dc,clipping_planes_vertex:Lc,color_fragment:Uc,color_pars_fragment:Nc,color_pars_vertex:Fc,color_vertex:Oc,common:Bc,cube_uv_reflection_fragment:zc,defaultnormal_vertex:Vc,displacementmap_pars_vertex:kc,displacementmap_vertex:Gc,emissivemap_fragment:Hc,emissivemap_pars_fragment:Wc,colorspace_fragment:Xc,colorspace_pars_fragment:qc,envmap_fragment:Yc,envmap_common_pars_fragment:Zc,envmap_pars_fragment:Jc,envmap_pars_vertex:$c,envmap_physical_pars_fragment:o3,envmap_vertex:Kc,fog_vertex:Qc,fog_pars_vertex:jc,fog_fragment:e3,fog_pars_fragment:t3,gradientmap_pars_fragment:n3,lightmap_pars_fragment:i3,lights_lambert_fragment:s3,lights_lambert_pars_fragment:r3,lights_pars_begin:a3,lights_toon_fragment:l3,lights_toon_pars_fragment:c3,lights_phong_fragment:h3,lights_phong_pars_fragment:u3,lights_physical_fragment:d3,lights_physical_pars_fragment:f3,lights_fragment_begin:p3,lights_fragment_maps:m3,lights_fragment_end:g3,logdepthbuf_fragment:_3,logdepthbuf_pars_fragment:x3,logdepthbuf_pars_vertex:v3,logdepthbuf_vertex:y3,map_fragment:M3,map_pars_fragment:S3,map_particle_fragment:b3,map_particle_pars_fragment:T3,metalnessmap_fragment:w3,metalnessmap_pars_fragment:E3,morphinstance_vertex:A3,morphcolor_vertex:C3,morphnormal_vertex:R3,morphtarget_pars_vertex:P3,morphtarget_vertex:I3,normal_fragment_begin:D3,normal_fragment_maps:L3,normal_pars_fragment:U3,normal_pars_vertex:N3,normal_vertex:F3,normalmap_pars_fragment:O3,clearcoat_normal_fragment_begin:B3,clearcoat_normal_fragment_maps:z3,clearcoat_pars_fragment:V3,iridescence_pars_fragment:k3,opaque_fragment:G3,packing:H3,premultiplied_alpha_fragment:W3,project_vertex:X3,dithering_fragment:q3,dithering_pars_fragment:Y3,roughnessmap_fragment:Z3,roughnessmap_pars_fragment:J3,shadowmap_pars_fragment:$3,shadowmap_pars_vertex:K3,shadowmap_vertex:Q3,shadowmask_pars_fragment:j3,skinbase_vertex:eh,skinning_pars_vertex:th,skinning_vertex:nh,skinnormal_vertex:ih,specularmap_fragment:sh,specularmap_pars_fragment:rh,tonemapping_fragment:ah,tonemapping_pars_fragment:oh,transmission_fragment:lh,transmission_pars_fragment:ch,uv_pars_fragment:hh,uv_pars_vertex:uh,uv_vertex:dh,worldpos_vertex:fh,background_vert:ph,background_frag:mh,backgroundCube_vert:gh,backgroundCube_frag:_h,cube_vert:xh,cube_frag:vh,depth_vert:yh,depth_frag:Mh,distanceRGBA_vert:Sh,distanceRGBA_frag:bh,equirect_vert:Th,equirect_frag:wh,linedashed_vert:Eh,linedashed_frag:Ah,meshbasic_vert:Ch,meshbasic_frag:Rh,meshlambert_vert:Ph,meshlambert_frag:Ih,meshmatcap_vert:Dh,meshmatcap_frag:Lh,meshnormal_vert:Uh,meshnormal_frag:Nh,meshphong_vert:Fh,meshphong_frag:Oh,meshphysical_vert:Bh,meshphysical_frag:zh,meshtoon_vert:Vh,meshtoon_frag:kh,points_vert:Gh,points_frag:Hh,shadow_vert:Wh,shadow_frag:Xh,sprite_vert:qh,sprite_frag:Yh},h0={common:{diffuse:{value:new L0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new k0},alphaMap:{value:null},alphaMapTransform:{value:new k0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new k0}},envmap:{envMap:{value:null},envMapRotation:{value:new k0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new k0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new k0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new k0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new k0},normalScale:{value:new g0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new k0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new k0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new k0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new k0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new L0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new k0},alphaTest:{value:0},uvTransform:{value:new k0}},sprite:{diffuse:{value:new L0(16777215)},opacity:{value:1},center:{value:new g0(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new k0},alphaMap:{value:null},alphaMapTransform:{value:new k0},alphaTest:{value:0}}},wt={basic:{uniforms:Ne([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.fog]),vertexShader:G0.meshbasic_vert,fragmentShader:G0.meshbasic_frag},lambert:{uniforms:Ne([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,h0.lights,{emissive:{value:new L0(0)}}]),vertexShader:G0.meshlambert_vert,fragmentShader:G0.meshlambert_frag},phong:{uniforms:Ne([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,h0.lights,{emissive:{value:new L0(0)},specular:{value:new L0(1118481)},shininess:{value:30}}]),vertexShader:G0.meshphong_vert,fragmentShader:G0.meshphong_frag},standard:{uniforms:Ne([h0.common,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.roughnessmap,h0.metalnessmap,h0.fog,h0.lights,{emissive:{value:new L0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G0.meshphysical_vert,fragmentShader:G0.meshphysical_frag},toon:{uniforms:Ne([h0.common,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.gradientmap,h0.fog,h0.lights,{emissive:{value:new L0(0)}}]),vertexShader:G0.meshtoon_vert,fragmentShader:G0.meshtoon_frag},matcap:{uniforms:Ne([h0.common,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,{matcap:{value:null}}]),vertexShader:G0.meshmatcap_vert,fragmentShader:G0.meshmatcap_frag},points:{uniforms:Ne([h0.points,h0.fog]),vertexShader:G0.points_vert,fragmentShader:G0.points_frag},dashed:{uniforms:Ne([h0.common,h0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G0.linedashed_vert,fragmentShader:G0.linedashed_frag},depth:{uniforms:Ne([h0.common,h0.displacementmap]),vertexShader:G0.depth_vert,fragmentShader:G0.depth_frag},normal:{uniforms:Ne([h0.common,h0.bumpmap,h0.normalmap,h0.displacementmap,{opacity:{value:1}}]),vertexShader:G0.meshnormal_vert,fragmentShader:G0.meshnormal_frag},sprite:{uniforms:Ne([h0.sprite,h0.fog]),vertexShader:G0.sprite_vert,fragmentShader:G0.sprite_frag},background:{uniforms:{uvTransform:{value:new k0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G0.background_vert,fragmentShader:G0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new k0}},vertexShader:G0.backgroundCube_vert,fragmentShader:G0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G0.cube_vert,fragmentShader:G0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G0.equirect_vert,fragmentShader:G0.equirect_frag},distanceRGBA:{uniforms:Ne([h0.common,h0.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G0.distanceRGBA_vert,fragmentShader:G0.distanceRGBA_frag},shadow:{uniforms:Ne([h0.lights,h0.fog,{color:{value:new L0(0)},opacity:{value:1}}]),vertexShader:G0.shadow_vert,fragmentShader:G0.shadow_frag}};wt.physical={uniforms:Ne([wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new k0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new k0},clearcoatNormalScale:{value:new g0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new k0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new k0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new k0},sheen:{value:0},sheenColor:{value:new L0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new k0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new k0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new k0},transmissionSamplerSize:{value:new g0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new k0},attenuationDistance:{value:0},attenuationColor:{value:new L0(0)},specularColor:{value:new L0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new k0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new k0},anisotropyVector:{value:new g0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new k0}}]),vertexShader:G0.meshphysical_vert,fragmentShader:G0.meshphysical_frag};var Ma={r:0,b:0,g:0},An=new gt,Zh=new oe;function Jh(i,e,t,n,s,r,a){let o=new L0(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function _(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?t:e).get(S)),S}function v(b){let S=!1,D=_(b);D===null?d(o,l):D&&D.isColor&&(d(D,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,S){let D=_(S);D&&(D.isCubeTexture||D.mapping===ns)?(h===void 0&&(h=new ce(new ei(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:En(wt.backgroundCube.uniforms),vertexShader:wt.backgroundCube.vertexShader,fragmentShader:wt.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),An.copy(S.backgroundRotation),An.x*=-1,An.y*=-1,An.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zh.makeRotationFromEuler(An)),h.material.toneMapped=K0.getTransfer(D.colorSpace)!==ne,(u!==D||f!==D.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=D,f=D.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new ce(new vn(2,2),new xe({name:"BackgroundMaterial",uniforms:En(wt.background.uniforms),vertexShader:wt.background.vertexShader,fragmentShader:wt.background.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=K0.getTransfer(D.colorSpace)!==ne,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||f!==D.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=D,f=D.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,S){b.getRGB(Ma,No(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,S,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(o,l)},render:v,addToRenderList:m,dispose:E}}function $h(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,I,V,z,G){let Z=!1,W=u(z,V,I);r!==W&&(r=W,c(r.object)),Z=p(y,z,V,G),Z&&_(y,z,V,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(y,I,V,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,I,V){let z=V.wireframe===!0,G=n[y.id];G===void 0&&(G={},n[y.id]=G);let Z=G[I.id];Z===void 0&&(Z={},G[I.id]=Z);let W=Z[z];return W===void 0&&(W=f(l()),Z[z]=W),W}function f(y){let I=[],V=[],z=[];for(let G=0;G<t;G++)I[G]=0,V[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,I,V,z){let G=r.attributes,Z=I.attributes,W=0,t0=V.getAttributes();for(let k in t0)if(t0[k].location>=0){let d0=G[k],T0=Z[k];if(T0===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(T0=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(T0=y.instanceColor)),d0===void 0||d0.attribute!==T0||T0&&d0.data!==T0.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function _(y,I,V,z){let G={},Z=I.attributes,W=0,t0=V.getAttributes();for(let k in t0)if(t0[k].location>=0){let d0=Z[k];d0===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(d0=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(d0=y.instanceColor));let T0={};T0.attribute=d0,d0&&d0.data&&(T0.data=d0.data),G[k]=T0,W++}r.attributes=G,r.attributesNum=W,r.index=z}function v(){let y=r.newAttributes;for(let I=0,V=y.length;I<V;I++)y[I]=0}function m(y){d(y,0)}function d(y,I){let V=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;V[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),G[y]!==I&&(i.vertexAttribDivisor(y,I),G[y]=I)}function E(){let y=r.newAttributes,I=r.enabledAttributes;for(let V=0,z=I.length;V<z;V++)I[V]!==y[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function b(y,I,V,z,G,Z,W){W===!0?i.vertexAttribIPointer(y,I,V,G,Z):i.vertexAttribPointer(y,I,V,z,G,Z)}function S(y,I,V,z){v();let G=z.attributes,Z=V.getAttributes(),W=I.defaultAttributeValues;for(let t0 in Z){let k=Z[t0];if(k.location>=0){let o0=G[t0];if(o0===void 0&&(t0==="instanceMatrix"&&y.instanceMatrix&&(o0=y.instanceMatrix),t0==="instanceColor"&&y.instanceColor&&(o0=y.instanceColor)),o0!==void 0){let d0=o0.normalized,T0=o0.itemSize,V0=e.get(o0);if(V0===void 0)continue;let j0=V0.buffer,q=V0.type,i0=V0.bytesPerElement,Y=q===i.INT||q===i.UNSIGNED_INT||o0.gpuType===Hr;if(o0.isInterleavedBufferAttribute){let e0=o0.data,x0=e0.stride,_0=o0.offset;if(e0.isInstancedInterleavedBuffer){for(let F0=0;F0<k.locationSize;F0++)d(k.location+F0,e0.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=e0.meshPerAttribute*e0.count)}else for(let F0=0;F0<k.locationSize;F0++)m(k.location+F0);i.bindBuffer(i.ARRAY_BUFFER,j0);for(let F0=0;F0<k.locationSize;F0++)b(k.location+F0,T0/k.locationSize,q,d0,x0*i0,(_0+T0/k.locationSize*F0)*i0,Y)}else{if(o0.isInstancedBufferAttribute){for(let e0=0;e0<k.locationSize;e0++)d(k.location+e0,o0.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=o0.meshPerAttribute*o0.count)}else for(let e0=0;e0<k.locationSize;e0++)m(k.location+e0);i.bindBuffer(i.ARRAY_BUFFER,j0);for(let e0=0;e0<k.locationSize;e0++)b(k.location+e0,T0/k.locationSize,q,d0,T0*i0,T0/k.locationSize*e0*i0,Y)}}else if(W!==void 0){let d0=W[t0];if(d0!==void 0)switch(d0.length){case 2:i.vertexAttrib2fv(k.location,d0);break;case 3:i.vertexAttrib3fv(k.location,d0);break;case 4:i.vertexAttrib4fv(k.location,d0);break;default:i.vertexAttrib1fv(k.location,d0)}}}}E()}function D(){N();for(let y in n){let I=n[y];for(let V in I){let z=I[V];for(let G in z)h(z[G].object),delete z[G];delete I[V]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let V in I){let z=I[V];for(let G in z)h(z[G].object),delete z[G];delete I[V]}delete n[y.id]}function P(y){for(let I in n){let V=n[I];if(V[y.id]===void 0)continue;let z=V[y.id];for(let G in z)h(z[G].object),delete z[G];delete V[y.id]}}function N(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function Kh(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*f[v];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qh(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==st&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let N=P===it&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==bt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Tt&&!N)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:D,maxSamples:A}}function jh(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pt,o=new k0,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,b=E*4,S=d.clippingState||null;l.value=S,S=h(_,f,b,p);for(let D=0;D!==b;++D)S[D]=t[D];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,_){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,_!==!0||m===null){let d=p+v*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,S=p;b!==v;++b,S+=4)a.copy(u[b]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function eu(i){let e=new WeakMap;function t(a,o){return o===Vr?a.mapping=Sn:o===kr&&(a.mapping=bn),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Vr||o===kr)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sr(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ci=4,A2=[.125,.215,.35,.446,.526,.582],Pn=20,Vo=new ri,C2=new L0,ko=null,Go=0,Ho=0,Wo=!1,Rn=(1+Math.sqrt(5))/2,li=1/Rn,R2=[new R(-Rn,li,0),new R(Rn,li,0),new R(-li,0,Rn),new R(li,0,Rn),new R(0,Rn,-li),new R(0,Rn,li),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Ta=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ko=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ko,Go,Ho),this._renderer.xr.enabled=Wo,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sn||e.mapping===bn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ko=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ut,minFilter:ut,generateMipmaps:!1,type:it,format:st,colorSpace:_n,depthBuffer:!1},s=P2(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P2(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tu(r)),this._blurMaterial=nu(r,e,t)}return s}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Vo)}_sceneToCubeUV(e,t,n,s){let o=new De(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(C2),h.toneMapping=Ot,h.autoClear=!1;let p=new Ge({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),_=new ce(new ei,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(C2),v=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):E===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let b=this._cubeSize;Sa(s,E*b,d>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Sn||e.mapping===bn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=D2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=I2());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Sa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=R2[(s-r-1)%R2.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pn-1),v=r/_,m=isFinite(r)?1+Math.floor(h*v):Pn;m>Pn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pn}`);let d=[],E=0;for(let P=0;P<Pn;++P){let N=P/v,M=Math.exp(-N*N/2);d.push(M),P===0?E+=M:P<m&&(E+=2*M)}for(let P=0;P<d.length;P++)d[P]=d[P]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-n;let S=this._sizeLods[s],D=3*S*(s>b-ci?s-b+ci:0),A=4*(this._cubeSize-S);Sa(t,D,A,3*S,2*S),l.setRenderTarget(t),l.render(u,Vo)}};function tu(i){let e=[],t=[],n=[],s=i,r=i-ci+1+A2.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ci?l=A2[a-i+ci-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,v=3,m=2,d=1,E=new Float32Array(v*_*p),b=new Float32Array(m*_*p),S=new Float32Array(d*_*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,N=A>2?0:-1,M=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];E.set(M,v*_*A),b.set(f,m*_*A);let y=[A,A,A,A,A,A];S.set(y,d*_*A)}let D=new _e;D.setAttribute("position",new ke(E,v)),D.setAttribute("uv",new ke(b,m)),D.setAttribute("faceIndex",new ke(S,d)),e.push(D),s>ci&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function P2(i,e,t){let n=new Le(i,e,t);return n.texture.mapping=ns,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function nu(i,e,t){let n=new Float32Array(Pn),s=new R(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:Pn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:e1(),fragmentShader:`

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
		`,blending:dt,depthTest:!1,depthWrite:!1})}function I2(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:e1(),fragmentShader:`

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
		`,blending:dt,depthTest:!1,depthWrite:!1})}function D2(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:e1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dt,depthTest:!1,depthWrite:!1})}function e1(){return`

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
	`}function iu(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Vr||l===kr,h=l===Sn||l===bn;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ta(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ta(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function su(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ru(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,_=u.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let b=0,S=E.length;b<S;b+=3){let D=E[b+0],A=E[b+1],P=E[b+2];f.push(D,A,A,P,P,D)}}else if(_!==void 0){let E=_.array;v=_.version;for(let b=0,S=E.length/3-1;b<S;b+=3){let D=b+0,A=b+1,P=b+2;f.push(D,A,A,P,P,D)}}else return;let m=new(Uo(f)?Bi:Oi)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function au(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*a,_),t.update(p,n,_))}function h(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];t.update(m,n,1)}function u(f,p,_,v){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,_);let d=0;for(let E=0;E<_;E++)d+=p[E]*v[E];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ou(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lu(i,e,t){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],b=0;p===!0&&(b=1),_===!0&&(b=2),v===!0&&(b=3);let S=o.attributes.position.count*b,D=1;S>e.maxTextureSize&&(D=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*D*4*u),P=new Ni(A,S,D,u);P.type=Tt,P.needsUpdate=!0;let N=b*4;for(let y=0;y<u;y++){let I=m[y],V=d[y],z=E[y],G=S*D*4*y;for(let Z=0;Z<I.count;Z++){let W=Z*N;p===!0&&(s.fromBufferAttribute(I,Z),A[G+W+0]=s.x,A[G+W+1]=s.y,A[G+W+2]=s.z,A[G+W+3]=0),_===!0&&(s.fromBufferAttribute(V,Z),A[G+W+4]=s.x,A[G+W+5]=s.y,A[G+W+6]=s.z,A[G+W+7]=0),v===!0&&(s.fromBufferAttribute(z,Z),A[G+W+8]=s.x,A[G+W+9]=s.y,A[G+W+10]=s.z,A[G+W+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new g0(S,D)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cu(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var K2=new Be,L2=new Zi(1,1),Q2=new Ni,j2=new nr,el=new Vi,U2=[],N2=[],F2=new Float32Array(16),O2=new Float32Array(9),B2=new Float32Array(4);function ui(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=U2[s];if(r===void 0&&(r=new Float32Array(s),U2[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Se(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function be(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ea(i,e){let t=N2[e];t===void 0&&(t=new Int32Array(e),N2[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Se(t,e))return;i.uniform2fv(this.addr,e),be(t,e)}}function du(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Se(t,e))return;i.uniform3fv(this.addr,e),be(t,e)}}function fu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Se(t,e))return;i.uniform4fv(this.addr,e),be(t,e)}}function pu(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Se(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),be(t,e)}else{if(Se(t,n))return;B2.set(n),i.uniformMatrix2fv(this.addr,!1,B2),be(t,n)}}function mu(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Se(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),be(t,e)}else{if(Se(t,n))return;O2.set(n),i.uniformMatrix3fv(this.addr,!1,O2),be(t,n)}}function gu(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Se(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),be(t,e)}else{if(Se(t,n))return;F2.set(n),i.uniformMatrix4fv(this.addr,!1,F2),be(t,n)}}function _u(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Se(t,e))return;i.uniform2iv(this.addr,e),be(t,e)}}function vu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Se(t,e))return;i.uniform3iv(this.addr,e),be(t,e)}}function yu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Se(t,e))return;i.uniform4iv(this.addr,e),be(t,e)}}function Mu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Su(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Se(t,e))return;i.uniform2uiv(this.addr,e),be(t,e)}}function bu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Se(t,e))return;i.uniform3uiv(this.addr,e),be(t,e)}}function Tu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Se(t,e))return;i.uniform4uiv(this.addr,e),be(t,e)}}function wu(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(L2.compareFunction=Io,r=L2):r=K2,t.setTexture2D(e||r,s)}function Eu(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||j2,s)}function Au(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||el,s)}function Cu(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Q2,s)}function Ru(i){switch(i){case 5126:return hu;case 35664:return uu;case 35665:return du;case 35666:return fu;case 35674:return pu;case 35675:return mu;case 35676:return gu;case 5124:case 35670:return _u;case 35667:case 35671:return xu;case 35668:case 35672:return vu;case 35669:case 35673:return yu;case 5125:return Mu;case 36294:return Su;case 36295:return bu;case 36296:return Tu;case 35678:case 36198:case 36298:case 36306:case 35682:return wu;case 35679:case 36299:case 36307:return Eu;case 35680:case 36300:case 36308:case 36293:return Au;case 36289:case 36303:case 36311:case 36292:return Cu}}function Pu(i,e){i.uniform1fv(this.addr,e)}function Iu(i,e){let t=ui(e,this.size,2);i.uniform2fv(this.addr,t)}function Du(i,e){let t=ui(e,this.size,3);i.uniform3fv(this.addr,t)}function Lu(i,e){let t=ui(e,this.size,4);i.uniform4fv(this.addr,t)}function Uu(i,e){let t=ui(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nu(i,e){let t=ui(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fu(i,e){let t=ui(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ou(i,e){i.uniform1iv(this.addr,e)}function Bu(i,e){i.uniform2iv(this.addr,e)}function zu(i,e){i.uniform3iv(this.addr,e)}function Vu(i,e){i.uniform4iv(this.addr,e)}function ku(i,e){i.uniform1uiv(this.addr,e)}function Gu(i,e){i.uniform2uiv(this.addr,e)}function Hu(i,e){i.uniform3uiv(this.addr,e)}function Wu(i,e){i.uniform4uiv(this.addr,e)}function Xu(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||K2,r[a])}function qu(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||j2,r[a])}function Yu(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||el,r[a])}function Zu(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Q2,r[a])}function Ju(i){switch(i){case 5126:return Pu;case 35664:return Iu;case 35665:return Du;case 35666:return Lu;case 35674:return Uu;case 35675:return Nu;case 35676:return Fu;case 5124:case 35670:return Ou;case 35667:case 35671:return Bu;case 35668:case 35672:return zu;case 35669:case 35673:return Vu;case 5125:return ku;case 36294:return Gu;case 36295:return Hu;case 36296:return Wu;case 35678:case 36198:case 36298:case 36306:case 35682:return Xu;case 35679:case 36299:case 36307:return qu;case 35680:case 36300:case 36308:case 36293:return Yu;case 36289:case 36303:case 36311:case 36292:return Zu}}var qo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ru(t.type)}},Yo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ju(t.type)}},Zo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xo=/(\w+)(\])?(\[|\.)?/g;function z2(i,e){i.seq.push(e),i.map[e.id]=e}function $u(i,e,t){let n=i.name,s=n.length;for(Xo.lastIndex=0;;){let r=Xo.exec(n),a=Xo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){z2(t,c===void 0?new qo(o,i,e):new Yo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Zo(o),z2(t,u)),t=u}}}var hi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);$u(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function V2(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ku=37297,Qu=0;function ju(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var k2=new k0;function e4(i){K0._getMatrix(k2,K0.workingColorSpace,i);let e=`mat3( ${k2.elements.map(t=>t.toFixed(4))} )`;switch(K0.getTransfer(i)){case Di:return[e,"LinearTransferOETF"];case ne:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function G2(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ju(i.getShaderSource(e),a)}else return s}function t4(i,e){let t=e4(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function n4(i,e){let t;switch(e){case Nr:t="Linear";break;case Fr:t="Reinhard";break;case Or:t="Cineon";break;case ai:t="ACESFilmic";break;case Br:t="AgX";break;case zr:t="Neutral";break;case o2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ba=new R;function i4(){K0.getLuminanceCoefficients(ba);let i=ba.x.toFixed(4),e=ba.y.toFixed(4),t=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function r4(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function a4(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cs(i){return i!==""}function H2(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function W2(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jo(i){return i.replace(o4,c4)}var l4=new Map;function c4(i,e){let t=G0[e];if(t===void 0){let n=l4.get(e);if(n!==void 0)t=G0[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jo(t)}var h4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X2(i){return i.replace(h4,u4)}function u4(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q2(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function d4(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===go?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===V1?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mt&&(e="SHADOWMAP_TYPE_VSM"),e}function f4(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sn:case bn:e="ENVMAP_TYPE_CUBE";break;case ns:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p4(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bn&&(e="ENVMAP_MODE_REFRACTION"),e}function m4(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vo:e="ENVMAP_BLENDING_MULTIPLY";break;case r2:e="ENVMAP_BLENDING_MIX";break;case a2:e="ENVMAP_BLENDING_ADD";break}return e}function g4(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _4(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=d4(t),c=f4(t),h=p4(t),u=m4(t),f=g4(t),p=s4(t),_=r4(r),v=s.createProgram(),m,d,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(cs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(cs).join(`
`),d.length>0&&(d+=`
`)):(m=[q2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),d=[q2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ot?"#define TONE_MAPPING":"",t.toneMapping!==Ot?G0.tonemapping_pars_fragment:"",t.toneMapping!==Ot?n4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",G0.colorspace_pars_fragment,t4("linearToOutputTexel",t.outputColorSpace),i4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=Jo(a),a=H2(a,t),a=W2(a,t),o=Jo(o),o=H2(o,t),o=W2(o,t),a=X2(a),o=X2(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Do?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Do?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=E+m+a,S=E+d+o,D=V2(s,s.VERTEX_SHADER,b),A=V2(s,s.FRAGMENT_SHADER,S);s.attachShader(v,D),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(I){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(D).trim(),G=s.getShaderInfoLog(A).trim(),Z=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,A);else{let t0=G2(s,D,"vertex"),k=G2(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+t0+`
`+k)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||G==="")&&(W=!1);W&&(I.diagnostics={runnable:Z,programLog:V,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:d}})}s.deleteShader(D),s.deleteShader(A),N=new hi(s,v),M=a4(s,v)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Ku)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qu++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=A,this}var x4=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ko(e),t.set(e,n)),n}},Ko=class{constructor(e){this.id=x4++,this.code=e,this.usedTimes=0}};function v4(i,e,t,n,s,r,a){let o=new Fi,l=new $o,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,I,V,z){let G=V.fog,Z=z.geometry,W=M.isMeshStandardMaterial?V.environment:null,t0=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),k=t0&&t0.mapping===ns?t0.image.height:null,o0=_[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let d0=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,T0=d0!==void 0?d0.length:0,V0=0;Z.morphAttributes.position!==void 0&&(V0=1),Z.morphAttributes.normal!==void 0&&(V0=2),Z.morphAttributes.color!==void 0&&(V0=3);let j0,q,i0,Y;if(o0){let te=wt[o0];j0=te.vertexShader,q=te.fragmentShader}else j0=M.vertexShader,q=M.fragmentShader,l.update(M),i0=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let e0=i.getRenderTarget(),x0=i.state.buffers.depth.getReversed(),_0=z.isInstancedMesh===!0,F0=z.isBatchedMesh===!0,O0=!!M.map,D0=!!M.matcap,W0=!!t0,C=!!M.aoMap,ie=!!M.lightMap,b0=!!M.bumpMap,X0=!!M.normalMap,A0=!!M.displacementMap,ee=!!M.emissiveMap,M0=!!M.metalnessMap,T=!!M.roughnessMap,x=M.anisotropy>0,B=M.clearcoat>0,$=M.dispersion>0,Q=M.iridescence>0,X=M.sheen>0,S0=M.transmission>0,c0=x&&!!M.anisotropyMap,m0=B&&!!M.clearcoatMap,J0=B&&!!M.clearcoatNormalMap,n0=B&&!!M.clearcoatRoughnessMap,y0=Q&&!!M.iridescenceMap,P0=Q&&!!M.iridescenceThicknessMap,U0=X&&!!M.sheenColorMap,v0=X&&!!M.sheenRoughnessMap,q0=!!M.specularMap,z0=!!M.specularColorMap,ae=!!M.specularIntensityMap,L=S0&&!!M.transmissionMap,r0=S0&&!!M.thicknessMap,H=!!M.gradientMap,J=!!M.alphaMap,f0=M.alphaTest>0,a0=!!M.alphaHash,B0=!!M.extensions,me=Ot;M.toneMapped&&(e0===null||e0.isXRRenderTarget===!0)&&(me=i.toneMapping);let Te={shaderID:o0,shaderType:M.type,shaderName:M.name,vertexShader:j0,fragmentShader:q,defines:M.defines,customVertexShaderID:i0,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:F0,batchingColor:F0&&z._colorsTexture!==null,instancing:_0,instancingColor:_0&&z.instanceColor!==null,instancingMorph:_0&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:e0===null?i.outputColorSpace:e0.isXRRenderTarget===!0?e0.texture.colorSpace:_n,alphaToCoverage:!!M.alphaToCoverage,map:O0,matcap:D0,envMap:W0,envMapMode:W0&&t0.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:ie,bumpMap:b0,normalMap:X0,displacementMap:f&&A0,emissiveMap:ee,normalMapObjectSpace:X0&&M.normalMapType===d2,normalMapTangentSpace:X0&&M.normalMapType===u2,metalnessMap:M0,roughnessMap:T,anisotropy:x,anisotropyMap:c0,clearcoat:B,clearcoatMap:m0,clearcoatNormalMap:J0,clearcoatRoughnessMap:n0,dispersion:$,iridescence:Q,iridescenceMap:y0,iridescenceThicknessMap:P0,sheen:X,sheenColorMap:U0,sheenRoughnessMap:v0,specularMap:q0,specularColorMap:z0,specularIntensityMap:ae,transmission:S0,transmissionMap:L,thicknessMap:r0,gradientMap:H,opaque:M.transparent===!1&&M.blending===pn&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:f0,alphaHash:a0,combine:M.combine,mapUv:O0&&v(M.map.channel),aoMapUv:C&&v(M.aoMap.channel),lightMapUv:ie&&v(M.lightMap.channel),bumpMapUv:b0&&v(M.bumpMap.channel),normalMapUv:X0&&v(M.normalMap.channel),displacementMapUv:A0&&v(M.displacementMap.channel),emissiveMapUv:ee&&v(M.emissiveMap.channel),metalnessMapUv:M0&&v(M.metalnessMap.channel),roughnessMapUv:T&&v(M.roughnessMap.channel),anisotropyMapUv:c0&&v(M.anisotropyMap.channel),clearcoatMapUv:m0&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:J0&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:n0&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:y0&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:P0&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:U0&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:v0&&v(M.sheenRoughnessMap.channel),specularMapUv:q0&&v(M.specularMap.channel),specularColorMapUv:z0&&v(M.specularColorMap.channel),specularIntensityMapUv:ae&&v(M.specularIntensityMap.channel),transmissionMapUv:L&&v(M.transmissionMap.channel),thicknessMapUv:r0&&v(M.thicknessMap.channel),alphaMapUv:J&&v(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(X0||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(O0||J),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:x0,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:T0,morphTextureStride:V0,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:O0&&M.map.isVideoTexture===!0&&K0.getTransfer(M.map.colorSpace)===ne,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&K0.getTransfer(M.emissiveMap.colorSpace)===ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nt,flipSided:M.side===Re,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:B0&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B0&&M.extensions.multiDraw===!0||F0)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(E(y,M),b(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function E(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let y=_[M.type],I;if(y){let V=wt[y];I=Vt.clone(V.uniforms)}else I=M.uniforms;return I}function D(M,y){let I;for(let V=0,z=h.length;V<z;V++){let G=h[V];if(G.cacheKey===y){I=G,++I.usedTimes;break}}return I===void 0&&(I=new _4(i,y,M,r),h.push(I)),I}function A(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:D,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:N}}function y4(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function M4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Y2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Z2(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,_,v,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,f,p,_,v,m){let d=a(u,f,p,_,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,_,v,m){let d=a(u,f,p,_,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||M4),n.length>1&&n.sort(f||Y2),s.length>1&&s.sort(f||Y2)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function S4(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Z2,i.set(n,[a])):s>=r.length?(a=new Z2,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function b4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new L0};break;case"SpotLight":t={position:new R,direction:new R,color:new L0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new L0,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new L0,groundColor:new L0};break;case"RectAreaLight":t={color:new L0,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function T4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var w4=0;function E4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A4(i){let e=new b4,t=T4(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new oe,a=new oe;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,_=0,v=0,m=0,d=0,E=0,b=0,S=0,D=0,A=0,P=0;c.sort(E4);for(let M=0,y=c.length;M<y;M++){let I=c[M],V=I.color,z=I.intensity,G=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*z,u+=V.g*z,f+=V.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],z);P++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let t0=I.shadow,k=t.get(I);k.shadowIntensity=t0.intensity,k.shadowBias=t0.bias,k.shadowNormalBias=t0.normalBias,k.shadowRadius=t0.radius,k.shadowMapSize=t0.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=W,p++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(V).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[v]=W;let t0=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,t0.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=t0.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=t0.intensity,k.shadowBias=t0.bias,k.shadowNormalBias=t0.normalBias,k.shadowRadius=t0.radius,k.shadowMapSize=t0.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=Z,S++}v++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(V).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let t0=I.shadow,k=t.get(I);k.shadowIntensity=t0.intensity,k.shadowBias=t0.bias,k.shadowNormalBias=t0.normalBias,k.shadowRadius=t0.radius,k.shadowMapSize=t0.mapSize,k.shadowCameraNear=t0.camera.near,k.shadowCameraFar=t0.camera.far,n.pointShadow[_]=k,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=I.shadow.matrix,b++}n.point[_]=W,_++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[d]=W,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=h0.LTC_FLOAT_1,n.rectAreaLTC2=h0.LTC_FLOAT_2):(n.rectAreaLTC1=h0.LTC_HALF_1,n.rectAreaLTC2=h0.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==p||N.pointLength!==_||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==d||N.numDirectionalShadows!==E||N.numPointShadows!==b||N.numSpotShadows!==S||N.numSpotMaps!==D||N.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,N.directionalLength=p,N.pointLength=_,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=d,N.numDirectionalShadows=E,N.numPointShadows=b,N.numSpotShadows=S,N.numSpotMaps=D,N.numLightProbes=P,n.version=w4++)}function l(c,h){let u=0,f=0,p=0,_=0,v=0,m=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){let b=c[d];if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(b.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function J2(i){let e=new A4(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function C4(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new J2(i),e.set(s,[o])):r>=a.length?(o=new J2(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var R4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P4=`uniform sampler2D shadow_pass;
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
}`;function I4(i,e,t){let n=new Wi,s=new g0,r=new g0,a=new ye,o=new gr({depthPacking:h2}),l=new _r,c={},h=t.maxTextureSize,u={[Nt]:Re,[Re]:Nt,[nt]:nt},f=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new g0},radius:{value:4}},vertexShader:R4,fragmentShader:P4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new _e;_.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let d=this.type;this.render=function(A,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(dt),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=d!==Mt&&this.type===Mt,G=d===Mt&&this.type!==Mt;for(let Z=0,W=A.length;Z<W;Z++){let t0=A[Z],k=t0.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",t0,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let o0=k.getFrameExtents();if(s.multiply(o0),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/o0.x),s.x=r.x*o0.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/o0.y),s.y=r.y*o0.y,k.mapSize.y=r.y)),k.map===null||z===!0||G===!0){let T0=this.type!==Mt?{minFilter:je,magFilter:je}:{};k.map!==null&&k.map.dispose(),k.map=new Le(s.x,s.y,T0),k.map.texture.name=t0.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let d0=k.getViewportCount();for(let T0=0;T0<d0;T0++){let V0=k.getViewport(T0);a.set(r.x*V0.x,r.y*V0.y,r.x*V0.z,r.y*V0.w),V.viewport(a),k.updateMatrices(t0,T0),n=k.getFrustum(),S(P,N,k.camera,t0,this.type)}k.isPointLightShadow!==!0&&this.type===Mt&&E(k,N),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,I)};function E(A,P){let N=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Le(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,N,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,N,p,v,null)}function b(A,P,N,M){let y=null,I=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=N.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let V=y.uuid,z=P.uuid,G=c[V];G===void 0&&(G={},c[V]=G);let Z=G[z];Z===void 0&&(Z=y.clone(),G[z]=Z,P.addEventListener("dispose",D)),y=Z}if(y.visible=P.visible,y.wireframe=P.wireframe,M===Mt?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=i.properties.get(y);V.light=N}return y}function S(A,P,N,M,y){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Mt)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let z=e.update(A),G=A.material;if(Array.isArray(G)){let Z=z.groups;for(let W=0,t0=Z.length;W<t0;W++){let k=Z[W],o0=G[k.materialIndex];if(o0&&o0.visible){let d0=b(A,o0,M,y);A.onBeforeShadow(i,A,P,N,z,d0,k),i.renderBufferDirect(N,null,z,d0,A,k),A.onAfterShadow(i,A,P,N,z,d0,k)}}}else if(G.visible){let Z=b(A,G,M,y);A.onBeforeShadow(i,A,P,N,z,Z,null),i.renderBufferDirect(N,null,z,Z,A,null),A.onAfterShadow(i,A,P,N,z,Z,null)}}let V=A.children;for(let z=0,G=V.length;z<G;z++)S(V[z],P,N,M,y)}function D(A){A.target.removeEventListener("dispose",D);for(let N in c){let M=c[N],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var D4={[Cr]:Rr,[Pr]:Lr,[Ir]:Ur,[mn]:Dr,[Rr]:Cr,[Lr]:Pr,[Ur]:Ir,[Dr]:mn};function L4(i,e){function t(){let L=!1,r0=new ye,H=null,J=new ye(0,0,0,0);return{setMask:function(f0){H!==f0&&!L&&(i.colorMask(f0,f0,f0,f0),H=f0)},setLocked:function(f0){L=f0},setClear:function(f0,a0,B0,me,Te){Te===!0&&(f0*=me,a0*=me,B0*=me),r0.set(f0,a0,B0,me),J.equals(r0)===!1&&(i.clearColor(f0,a0,B0,me),J.copy(r0))},reset:function(){L=!1,H=null,J.set(-1,0,0,0)}}}function n(){let L=!1,r0=!1,H=null,J=null,f0=null;return{setReversed:function(a0){if(r0!==a0){let B0=e.get("EXT_clip_control");r0?B0.clipControlEXT(B0.LOWER_LEFT_EXT,B0.ZERO_TO_ONE_EXT):B0.clipControlEXT(B0.LOWER_LEFT_EXT,B0.NEGATIVE_ONE_TO_ONE_EXT);let me=f0;f0=null,this.setClear(me)}r0=a0},getReversed:function(){return r0},setTest:function(a0){a0?e0(i.DEPTH_TEST):x0(i.DEPTH_TEST)},setMask:function(a0){H!==a0&&!L&&(i.depthMask(a0),H=a0)},setFunc:function(a0){if(r0&&(a0=D4[a0]),J!==a0){switch(a0){case Cr:i.depthFunc(i.NEVER);break;case Rr:i.depthFunc(i.ALWAYS);break;case Pr:i.depthFunc(i.LESS);break;case mn:i.depthFunc(i.LEQUAL);break;case Ir:i.depthFunc(i.EQUAL);break;case Dr:i.depthFunc(i.GEQUAL);break;case Lr:i.depthFunc(i.GREATER);break;case Ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=a0}},setLocked:function(a0){L=a0},setClear:function(a0){f0!==a0&&(r0&&(a0=1-a0),i.clearDepth(a0),f0=a0)},reset:function(){L=!1,H=null,J=null,f0=null,r0=!1}}}function s(){let L=!1,r0=null,H=null,J=null,f0=null,a0=null,B0=null,me=null,Te=null;return{setTest:function(te){L||(te?e0(i.STENCIL_TEST):x0(i.STENCIL_TEST))},setMask:function(te){r0!==te&&!L&&(i.stencilMask(te),r0=te)},setFunc:function(te,ue,at){(H!==te||J!==ue||f0!==at)&&(i.stencilFunc(te,ue,at),H=te,J=ue,f0=at)},setOp:function(te,ue,at){(a0!==te||B0!==ue||me!==at)&&(i.stencilOp(te,ue,at),a0=te,B0=ue,me=at)},setLocked:function(te){L=te},setClear:function(te){Te!==te&&(i.clearStencil(te),Te=te)},reset:function(){L=!1,r0=null,H=null,J=null,f0=null,a0=null,B0=null,me=null,Te=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],_=null,v=!1,m=null,d=null,E=null,b=null,S=null,D=null,A=null,P=new L0(0,0,0),N=0,M=!1,y=null,I=null,V=null,z=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,t0=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(t0=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=t0>=1):k.indexOf("OpenGL ES")!==-1&&(t0=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=t0>=2);let o0=null,d0={},T0=i.getParameter(i.SCISSOR_BOX),V0=i.getParameter(i.VIEWPORT),j0=new ye().fromArray(T0),q=new ye().fromArray(V0);function i0(L,r0,H,J){let f0=new Uint8Array(4),a0=i.createTexture();i.bindTexture(L,a0),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let B0=0;B0<H;B0++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(r0,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,f0):i.texImage2D(r0+B0,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,f0);return a0}let Y={};Y[i.TEXTURE_2D]=i0(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=i0(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=i0(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=i0(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),e0(i.DEPTH_TEST),a.setFunc(mn),b0(!1),X0(mo),e0(i.CULL_FACE),C(dt);function e0(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function x0(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function _0(L,r0){return u[L]!==r0?(i.bindFramebuffer(L,r0),u[L]=r0,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=r0),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=r0),!0):!1}function F0(L,r0){let H=p,J=!1;if(L){H=f.get(r0),H===void 0&&(H=[],f.set(r0,H));let f0=L.textures;if(H.length!==f0.length||H[0]!==i.COLOR_ATTACHMENT0){for(let a0=0,B0=f0.length;a0<B0;a0++)H[a0]=i.COLOR_ATTACHMENT0+a0;H.length=f0.length,J=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,J=!0);J&&i.drawBuffers(H)}function O0(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let D0={[Jt]:i.FUNC_ADD,[G1]:i.FUNC_SUBTRACT,[H1]:i.FUNC_REVERSE_SUBTRACT};D0[W1]=i.MIN,D0[X1]=i.MAX;let W0={[q1]:i.ZERO,[Y1]:i.ONE,[Z1]:i.SRC_COLOR,[Zs]:i.SRC_ALPHA,[e2]:i.SRC_ALPHA_SATURATE,[Q1]:i.DST_COLOR,[$1]:i.DST_ALPHA,[J1]:i.ONE_MINUS_SRC_COLOR,[Js]:i.ONE_MINUS_SRC_ALPHA,[j1]:i.ONE_MINUS_DST_COLOR,[K1]:i.ONE_MINUS_DST_ALPHA,[t2]:i.CONSTANT_COLOR,[n2]:i.ONE_MINUS_CONSTANT_COLOR,[i2]:i.CONSTANT_ALPHA,[s2]:i.ONE_MINUS_CONSTANT_ALPHA};function C(L,r0,H,J,f0,a0,B0,me,Te,te){if(L===dt){v===!0&&(x0(i.BLEND),v=!1);return}if(v===!1&&(e0(i.BLEND),v=!0),L!==k1){if(L!==m||te!==M){if((d!==Jt||S!==Jt)&&(i.blendEquation(i.FUNC_ADD),d=Jt,S=Jt),te)switch(L){case pn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case St:i.blendFunc(i.ONE,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case St:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,b=null,D=null,A=null,P.set(0,0,0),N=0,m=L,M=te}return}f0=f0||r0,a0=a0||H,B0=B0||J,(r0!==d||f0!==S)&&(i.blendEquationSeparate(D0[r0],D0[f0]),d=r0,S=f0),(H!==E||J!==b||a0!==D||B0!==A)&&(i.blendFuncSeparate(W0[H],W0[J],W0[a0],W0[B0]),E=H,b=J,D=a0,A=B0),(me.equals(P)===!1||Te!==N)&&(i.blendColor(me.r,me.g,me.b,Te),P.copy(me),N=Te),m=L,M=!1}function ie(L,r0){L.side===nt?x0(i.CULL_FACE):e0(i.CULL_FACE);let H=L.side===Re;r0&&(H=!H),b0(H),L.blending===pn&&L.transparent===!1?C(dt):C(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?e0(i.SAMPLE_ALPHA_TO_COVERAGE):x0(i.SAMPLE_ALPHA_TO_COVERAGE)}function b0(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function X0(L){L!==B1?(e0(i.CULL_FACE),L!==I&&(L===mo?i.cullFace(i.BACK):L===z1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):x0(i.CULL_FACE),I=L}function A0(L){L!==V&&(W&&i.lineWidth(L),V=L)}function ee(L,r0,H){L?(e0(i.POLYGON_OFFSET_FILL),(z!==r0||G!==H)&&(i.polygonOffset(r0,H),z=r0,G=H)):x0(i.POLYGON_OFFSET_FILL)}function M0(L){L?e0(i.SCISSOR_TEST):x0(i.SCISSOR_TEST)}function T(L){L===void 0&&(L=i.TEXTURE0+Z-1),o0!==L&&(i.activeTexture(L),o0=L)}function x(L,r0,H){H===void 0&&(o0===null?H=i.TEXTURE0+Z-1:H=o0);let J=d0[H];J===void 0&&(J={type:void 0,texture:void 0},d0[H]=J),(J.type!==L||J.texture!==r0)&&(o0!==H&&(i.activeTexture(H),o0=H),i.bindTexture(L,r0||Y[L]),J.type=L,J.texture=r0)}function B(){let L=d0[o0];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function S0(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function c0(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function m0(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J0(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function n0(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function y0(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function P0(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U0(L){j0.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),j0.copy(L))}function v0(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function q0(L,r0){let H=c.get(r0);H===void 0&&(H=new WeakMap,c.set(r0,H));let J=H.get(L);J===void 0&&(J=i.getUniformBlockIndex(r0,L.name),H.set(L,J))}function z0(L,r0){let J=c.get(r0).get(L);l.get(r0)!==J&&(i.uniformBlockBinding(r0,J,L.__bindingPointIndex),l.set(r0,J))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},o0=null,d0={},u={},f=new WeakMap,p=[],_=null,v=!1,m=null,d=null,E=null,b=null,S=null,D=null,A=null,P=new L0(0,0,0),N=0,M=!1,y=null,I=null,V=null,z=null,G=null,j0.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:e0,disable:x0,bindFramebuffer:_0,drawBuffers:F0,useProgram:O0,setBlending:C,setMaterial:ie,setFlipSided:b0,setCullFace:X0,setLineWidth:A0,setPolygonOffset:ee,setScissorTest:M0,activeTexture:T,bindTexture:x,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:y0,texImage3D:P0,updateUBOMapping:q0,uniformBlockBinding:z0,texStorage2D:J0,texStorage3D:n0,texSubImage2D:X,texSubImage3D:S0,compressedTexSubImage2D:c0,compressedTexSubImage3D:m0,scissor:U0,viewport:v0,reset:ae}}function U4(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new g0,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,x){return p?new OffscreenCanvas(T,x):Qn("canvas")}function v(T,x,B){let $=1,Q=M0(T);if((Q.width>B||Q.height>B)&&($=B/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor($*Q.width),S0=Math.floor($*Q.height);u===void 0&&(u=_(X,S0));let c0=x?_(X,S0):u;return c0.width=X,c0.height=S0,c0.getContext("2d").drawImage(T,0,0,X,S0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+S0+")."),c0}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,x,B,$,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=x;if(x===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),x===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),x===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),x===i.RGBA){let S0=Q?Di:K0.getTransfer($);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=S0===ne?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function S(T,x){let B;return T?x===null||x===nn||x===Tn?B=i.DEPTH24_STENCIL8:x===Tt?B=i.DEPTH32F_STENCIL8:x===oi&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===nn||x===Tn?B=i.DEPTH_COMPONENT24:x===Tt?B=i.DEPTH_COMPONENT32F:x===oi&&(B=i.DEPTH_COMPONENT16),B}function D(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==je&&T.minFilter!==ut?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){let x=T.target;x.removeEventListener("dispose",A),N(x),x.isVideoTexture&&h.delete(x)}function P(T){let x=T.target;x.removeEventListener("dispose",P),y(x)}function N(T){let x=n.get(T);if(x.__webglInit===void 0)return;let B=T.source,$=f.get(B);if($){let Q=$[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(T),Object.keys($).length===0&&f.delete(B)}n.remove(T)}function M(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let B=T.source,$=f.get(B);delete $[x.__cacheKey],a.memory.textures--}function y(T){let x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let Q=0;Q<x.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=T.textures;for(let $=0,Q=B.length;$<Q;$++){let X=n.get(B[$]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(T)}let I=0;function V(){I=0}function z(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function G(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Z(T,x){let B=n.get(T);if(T.isVideoTexture&&A0(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,T,x);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function W(T,x){let B=n.get(T);if(T.version>0&&B.__version!==T.version){q(B,T,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function t0(T,x){let B=n.get(T);if(T.version>0&&B.__version!==T.version){q(B,T,x);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function k(T,x){let B=n.get(T);if(T.version>0&&B.__version!==T.version){i0(B,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let o0={[$s]:i.REPEAT,[Zt]:i.CLAMP_TO_EDGE,[Ks]:i.MIRRORED_REPEAT},d0={[je]:i.NEAREST,[l2]:i.NEAREST_MIPMAP_NEAREST,[is]:i.NEAREST_MIPMAP_LINEAR,[ut]:i.LINEAR,[Gr]:i.LINEAR_MIPMAP_NEAREST,[tn]:i.LINEAR_MIPMAP_LINEAR},T0={[f2]:i.NEVER,[v2]:i.ALWAYS,[p2]:i.LESS,[Io]:i.LEQUAL,[m2]:i.EQUAL,[x2]:i.GEQUAL,[g2]:i.GREATER,[_2]:i.NOTEQUAL};function V0(T,x){if(x.type===Tt&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ut||x.magFilter===Gr||x.magFilter===is||x.magFilter===tn||x.minFilter===ut||x.minFilter===Gr||x.minFilter===is||x.minFilter===tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,o0[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,o0[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,o0[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,d0[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,d0[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,T0[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===je||x.minFilter!==is&&x.minFilter!==tn||x.type===Tt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function j0(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));let $=x.source,Q=f.get($);Q===void 0&&(Q={},f.set($,Q));let X=G(x);if(X!==T.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[X].usedTimes++;let S0=Q[T.__cacheKey];S0!==void 0&&(Q[T.__cacheKey].usedTimes--,S0.usedTimes===0&&M(x)),T.__cacheKey=X,T.__webglTexture=Q[X].texture}return B}function q(T,x,B){let $=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=i.TEXTURE_3D);let Q=j0(T,x),X=x.source;t.bindTexture($,T.__webglTexture,i.TEXTURE0+B);let S0=n.get(X);if(X.version!==S0.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let c0=K0.getPrimaries(K0.workingColorSpace),m0=x.colorSpace===Bt?null:K0.getPrimaries(x.colorSpace),J0=x.colorSpace===Bt||c0===m0?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J0);let n0=v(x.image,!1,s.maxTextureSize);n0=ee(x,n0);let y0=r.convert(x.format,x.colorSpace),P0=r.convert(x.type),U0=b(x.internalFormat,y0,P0,x.colorSpace,x.isVideoTexture);V0($,x);let v0,q0=x.mipmaps,z0=x.isVideoTexture!==!0,ae=S0.__version===void 0||Q===!0,L=X.dataReady,r0=D(x,n0);if(x.isDepthTexture)U0=S(x.format===gn,x.type),ae&&(z0?t.texStorage2D(i.TEXTURE_2D,1,U0,n0.width,n0.height):t.texImage2D(i.TEXTURE_2D,0,U0,n0.width,n0.height,0,y0,P0,null));else if(x.isDataTexture)if(q0.length>0){z0&&ae&&t.texStorage2D(i.TEXTURE_2D,r0,U0,q0[0].width,q0[0].height);for(let H=0,J=q0.length;H<J;H++)v0=q0[H],z0?L&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,v0.width,v0.height,y0,P0,v0.data):t.texImage2D(i.TEXTURE_2D,H,U0,v0.width,v0.height,0,y0,P0,v0.data);x.generateMipmaps=!1}else z0?(ae&&t.texStorage2D(i.TEXTURE_2D,r0,U0,n0.width,n0.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,n0.width,n0.height,y0,P0,n0.data)):t.texImage2D(i.TEXTURE_2D,0,U0,n0.width,n0.height,0,y0,P0,n0.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){z0&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,r0,U0,q0[0].width,q0[0].height,n0.depth);for(let H=0,J=q0.length;H<J;H++)if(v0=q0[H],x.format!==st)if(y0!==null)if(z0){if(L)if(x.layerUpdates.size>0){let f0=zo(v0.width,v0.height,x.format,x.type);for(let a0 of x.layerUpdates){let B0=v0.data.subarray(a0*f0/v0.data.BYTES_PER_ELEMENT,(a0+1)*f0/v0.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,a0,v0.width,v0.height,1,y0,B0)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,v0.width,v0.height,n0.depth,y0,v0.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,U0,v0.width,v0.height,n0.depth,0,v0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z0?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,v0.width,v0.height,n0.depth,y0,P0,v0.data):t.texImage3D(i.TEXTURE_2D_ARRAY,H,U0,v0.width,v0.height,n0.depth,0,y0,P0,v0.data)}else{z0&&ae&&t.texStorage2D(i.TEXTURE_2D,r0,U0,q0[0].width,q0[0].height);for(let H=0,J=q0.length;H<J;H++)v0=q0[H],x.format!==st?y0!==null?z0?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,v0.width,v0.height,y0,v0.data):t.compressedTexImage2D(i.TEXTURE_2D,H,U0,v0.width,v0.height,0,v0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z0?L&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,v0.width,v0.height,y0,P0,v0.data):t.texImage2D(i.TEXTURE_2D,H,U0,v0.width,v0.height,0,y0,P0,v0.data)}else if(x.isDataArrayTexture)if(z0){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,r0,U0,n0.width,n0.height,n0.depth),L)if(x.layerUpdates.size>0){let H=zo(n0.width,n0.height,x.format,x.type);for(let J of x.layerUpdates){let f0=n0.data.subarray(J*H/n0.data.BYTES_PER_ELEMENT,(J+1)*H/n0.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,n0.width,n0.height,1,y0,P0,f0)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,n0.width,n0.height,n0.depth,y0,P0,n0.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U0,n0.width,n0.height,n0.depth,0,y0,P0,n0.data);else if(x.isData3DTexture)z0?(ae&&t.texStorage3D(i.TEXTURE_3D,r0,U0,n0.width,n0.height,n0.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,n0.width,n0.height,n0.depth,y0,P0,n0.data)):t.texImage3D(i.TEXTURE_3D,0,U0,n0.width,n0.height,n0.depth,0,y0,P0,n0.data);else if(x.isFramebufferTexture){if(ae)if(z0)t.texStorage2D(i.TEXTURE_2D,r0,U0,n0.width,n0.height);else{let H=n0.width,J=n0.height;for(let f0=0;f0<r0;f0++)t.texImage2D(i.TEXTURE_2D,f0,U0,H,J,0,y0,P0,null),H>>=1,J>>=1}}else if(q0.length>0){if(z0&&ae){let H=M0(q0[0]);t.texStorage2D(i.TEXTURE_2D,r0,U0,H.width,H.height)}for(let H=0,J=q0.length;H<J;H++)v0=q0[H],z0?L&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,y0,P0,v0):t.texImage2D(i.TEXTURE_2D,H,U0,y0,P0,v0);x.generateMipmaps=!1}else if(z0){if(ae){let H=M0(n0);t.texStorage2D(i.TEXTURE_2D,r0,U0,H.width,H.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,y0,P0,n0)}else t.texImage2D(i.TEXTURE_2D,0,U0,y0,P0,n0);m(x)&&d($),S0.__version=X.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function i0(T,x,B){if(x.image.length!==6)return;let $=j0(T,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);let X=n.get(Q);if(Q.version!==X.__version||$===!0){t.activeTexture(i.TEXTURE0+B);let S0=K0.getPrimaries(K0.workingColorSpace),c0=x.colorSpace===Bt?null:K0.getPrimaries(x.colorSpace),m0=x.colorSpace===Bt||S0===c0?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,m0);let J0=x.isCompressedTexture||x.image[0].isCompressedTexture,n0=x.image[0]&&x.image[0].isDataTexture,y0=[];for(let J=0;J<6;J++)!J0&&!n0?y0[J]=v(x.image[J],!0,s.maxCubemapSize):y0[J]=n0?x.image[J].image:x.image[J],y0[J]=ee(x,y0[J]);let P0=y0[0],U0=r.convert(x.format,x.colorSpace),v0=r.convert(x.type),q0=b(x.internalFormat,U0,v0,x.colorSpace),z0=x.isVideoTexture!==!0,ae=X.__version===void 0||$===!0,L=Q.dataReady,r0=D(x,P0);V0(i.TEXTURE_CUBE_MAP,x);let H;if(J0){z0&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,r0,q0,P0.width,P0.height);for(let J=0;J<6;J++){H=y0[J].mipmaps;for(let f0=0;f0<H.length;f0++){let a0=H[f0];x.format!==st?U0!==null?z0?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,f0,0,0,a0.width,a0.height,U0,a0.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,f0,q0,a0.width,a0.height,0,a0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,f0,0,0,a0.width,a0.height,U0,v0,a0.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,f0,q0,a0.width,a0.height,0,U0,v0,a0.data)}}}else{if(H=x.mipmaps,z0&&ae){H.length>0&&r0++;let J=M0(y0[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,r0,q0,J.width,J.height)}for(let J=0;J<6;J++)if(n0){z0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,y0[J].width,y0[J].height,U0,v0,y0[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,q0,y0[J].width,y0[J].height,0,U0,v0,y0[J].data);for(let f0=0;f0<H.length;f0++){let B0=H[f0].image[J].image;z0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,f0+1,0,0,B0.width,B0.height,U0,v0,B0.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,f0+1,q0,B0.width,B0.height,0,U0,v0,B0.data)}}else{z0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,U0,v0,y0[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,q0,U0,v0,y0[J]);for(let f0=0;f0<H.length;f0++){let a0=H[f0];z0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,f0+1,0,0,U0,v0,a0.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,f0+1,q0,U0,v0,a0.image[J])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),X.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Y(T,x,B,$,Q,X){let S0=r.convert(B.format,B.colorSpace),c0=r.convert(B.type),m0=b(B.internalFormat,S0,c0,B.colorSpace),J0=n.get(x),n0=n.get(B);if(n0.__renderTarget=x,!J0.__hasExternalTextures){let y0=Math.max(1,x.width>>X),P0=Math.max(1,x.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,m0,y0,P0,x.depth,0,S0,c0,null):t.texImage2D(Q,X,m0,y0,P0,0,S0,c0,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),X0(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,n0.__webglTexture,0,b0(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,n0.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function e0(T,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let $=x.depthTexture,Q=$&&$.isDepthTexture?$.type:null,X=S(x.stencilBuffer,Q),S0=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,c0=b0(x);X0(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,c0,X,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,c0,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,S0,i.RENDERBUFFER,T)}else{let $=x.textures;for(let Q=0;Q<$.length;Q++){let X=$[Q],S0=r.convert(X.format,X.colorSpace),c0=r.convert(X.type),m0=b(X.internalFormat,S0,c0,X.colorSpace),J0=b0(x);B&&X0(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J0,m0,x.width,x.height):X0(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J0,m0,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,m0,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function x0(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);let Q=$.__webglTexture,X=b0(x);if(x.depthTexture.format===fn)X0(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(x.depthTexture.format===gn)X0(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function _0(T){let x=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=$}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");x0(x.__webglFramebuffer,T)}else if(B){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=i.createRenderbuffer(),e0(x.__webglDepthbuffer[$],T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),e0(x.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function F0(T,x,B){let $=n.get(T);x!==void 0&&Y($.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&_0(T)}function O0(T){let x=T.texture,B=n.get(T),$=n.get(x);T.addEventListener("dispose",P);let Q=T.textures,X=T.isWebGLCubeRenderTarget===!0,S0=Q.length>1;if(S0||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=x.version,a.memory.textures++),X){B.__webglFramebuffer=[];for(let c0=0;c0<6;c0++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[c0]=[];for(let m0=0;m0<x.mipmaps.length;m0++)B.__webglFramebuffer[c0][m0]=i.createFramebuffer()}else B.__webglFramebuffer[c0]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let c0=0;c0<x.mipmaps.length;c0++)B.__webglFramebuffer[c0]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(S0)for(let c0=0,m0=Q.length;c0<m0;c0++){let J0=n.get(Q[c0]);J0.__webglTexture===void 0&&(J0.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&X0(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let c0=0;c0<Q.length;c0++){let m0=Q[c0];B.__webglColorRenderbuffer[c0]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[c0]);let J0=r.convert(m0.format,m0.colorSpace),n0=r.convert(m0.type),y0=b(m0.internalFormat,J0,n0,m0.colorSpace,T.isXRRenderTarget===!0),P0=b0(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,P0,y0,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+c0,i.RENDERBUFFER,B.__webglColorRenderbuffer[c0])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),e0(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),V0(i.TEXTURE_CUBE_MAP,x);for(let c0=0;c0<6;c0++)if(x.mipmaps&&x.mipmaps.length>0)for(let m0=0;m0<x.mipmaps.length;m0++)Y(B.__webglFramebuffer[c0][m0],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+c0,m0);else Y(B.__webglFramebuffer[c0],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+c0,0);m(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S0){for(let c0=0,m0=Q.length;c0<m0;c0++){let J0=Q[c0],n0=n.get(J0);t.bindTexture(i.TEXTURE_2D,n0.__webglTexture),V0(i.TEXTURE_2D,J0),Y(B.__webglFramebuffer,T,J0,i.COLOR_ATTACHMENT0+c0,i.TEXTURE_2D,0),m(J0)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let c0=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(c0=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(c0,$.__webglTexture),V0(c0,x),x.mipmaps&&x.mipmaps.length>0)for(let m0=0;m0<x.mipmaps.length;m0++)Y(B.__webglFramebuffer[m0],T,x,i.COLOR_ATTACHMENT0,c0,m0);else Y(B.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,c0,0);m(x)&&d(c0),t.unbindTexture()}T.depthBuffer&&_0(T)}function D0(T){let x=T.textures;for(let B=0,$=x.length;B<$;B++){let Q=x[B];if(m(Q)){let X=E(T),S0=n.get(Q).__webglTexture;t.bindTexture(X,S0),d(X),t.unbindTexture()}}}let W0=[],C=[];function ie(T){if(T.samples>0){if(X0(T)===!1){let x=T.textures,B=T.width,$=T.height,Q=i.COLOR_BUFFER_BIT,X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S0=n.get(T),c0=x.length>1;if(c0)for(let m0=0;m0<x.length;m0++)t.bindFramebuffer(i.FRAMEBUFFER,S0.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+m0,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,S0.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+m0,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,S0.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S0.__webglFramebuffer);for(let m0=0;m0<x.length;m0++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),c0){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,S0.__webglColorRenderbuffer[m0]);let J0=n.get(x[m0]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J0,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,Q,i.NEAREST),l===!0&&(W0.length=0,C.length=0,W0.push(i.COLOR_ATTACHMENT0+m0),T.depthBuffer&&T.resolveDepthBuffer===!1&&(W0.push(X),C.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W0))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),c0)for(let m0=0;m0<x.length;m0++){t.bindFramebuffer(i.FRAMEBUFFER,S0.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+m0,i.RENDERBUFFER,S0.__webglColorRenderbuffer[m0]);let J0=n.get(x[m0]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,S0.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+m0,i.TEXTURE_2D,J0,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function b0(T){return Math.min(s.maxSamples,T.samples)}function X0(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function A0(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function ee(T,x){let B=T.colorSpace,$=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==_n&&B!==Bt&&(K0.getTransfer(B)===ne?($!==st||Q!==bt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function M0(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=t0,this.setTextureCube=k,this.rebindTextures=F0,this.setupRenderTarget=O0,this.updateRenderTargetMipmap=D0,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=_0,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=X0}function N4(i,e){function t(n,s=Bt){let r,a=K0.getTransfer(s);if(n===bt)return i.UNSIGNED_BYTE;if(n===Wr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mo)return i.BYTE;if(n===So)return i.SHORT;if(n===oi)return i.UNSIGNED_SHORT;if(n===Hr)return i.INT;if(n===nn)return i.UNSIGNED_INT;if(n===Tt)return i.FLOAT;if(n===it)return i.HALF_FLOAT;if(n===To)return i.ALPHA;if(n===wo)return i.RGB;if(n===st)return i.RGBA;if(n===Eo)return i.LUMINANCE;if(n===Ao)return i.LUMINANCE_ALPHA;if(n===fn)return i.DEPTH_COMPONENT;if(n===gn)return i.DEPTH_STENCIL;if(n===Co)return i.RED;if(n===qr)return i.RED_INTEGER;if(n===Ro)return i.RG;if(n===Yr)return i.RG_INTEGER;if(n===Zr)return i.RGBA_INTEGER;if(n===ss||n===rs||n===as||n===os)if(a===ne)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ss)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===as)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ss)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===as)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===os)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jr||n===$r||n===Kr||n===Qr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jr||n===ea||n===ta)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jr||n===ea)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===na)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===da)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ls||n===ga||n===_a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ls)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===xa||n===va||n===ya)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ls)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tn?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F4={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F4)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},O4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B4=`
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

}`,Qo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Be,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xe({vertexShader:O4,fragmentShader:B4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jo=class extends Ft{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,_=null,v=new Qo,m=t.getContextAttributes(),d=null,E=null,b=[],S=[],D=new g0,A=null,P=new De;P.viewport=new ye;let N=new De;N.viewport=new ye;let M=[P,N],y=new Ar,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let i0=b[q];return i0===void 0&&(i0=new hs,b[q]=i0),i0.getTargetRaySpace()},this.getControllerGrip=function(q){let i0=b[q];return i0===void 0&&(i0=new hs,b[q]=i0),i0.getGripSpace()},this.getHand=function(q){let i0=b[q];return i0===void 0&&(i0=new hs,b[q]=i0),i0.getHandSpace()};function z(q){let i0=S.indexOf(q.inputSource);if(i0===-1)return;let Y=b[i0];Y!==void 0&&(Y.update(q.inputSource,q.frame,c||a),Y.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<b.length;q++){let i0=S[q];i0!==null&&(S[q]=null,b[q].disconnect(i0))}I=null,V=null,v.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,E=null,j0.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(D),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let Y=null,e0=null,x0=null;m.depth&&(x0=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?gn:fn,e0=m.stencil?Tn:nn);let _0={colorFormat:t.RGBA8,depthFormat:x0,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(_0),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Le(f.textureWidth,f.textureHeight,{format:st,type:bt,depthTexture:new Zi(f.textureWidth,f.textureHeight,e0,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Le(p.framebufferWidth,p.framebufferHeight,{format:st,type:bt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j0.setContext(s),j0.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(q){for(let i0=0;i0<q.removed.length;i0++){let Y=q.removed[i0],e0=S.indexOf(Y);e0>=0&&(S[e0]=null,b[e0].disconnect(Y))}for(let i0=0;i0<q.added.length;i0++){let Y=q.added[i0],e0=S.indexOf(Y);if(e0===-1){for(let _0=0;_0<b.length;_0++)if(_0>=S.length){S.push(Y),e0=_0;break}else if(S[_0]===null){S[_0]=Y,e0=_0;break}if(e0===-1)break}let x0=b[e0];x0&&x0.connect(Y)}}let W=new R,t0=new R;function k(q,i0,Y){W.setFromMatrixPosition(i0.matrixWorld),t0.setFromMatrixPosition(Y.matrixWorld);let e0=W.distanceTo(t0),x0=i0.projectionMatrix.elements,_0=Y.projectionMatrix.elements,F0=x0[14]/(x0[10]-1),O0=x0[14]/(x0[10]+1),D0=(x0[9]+1)/x0[5],W0=(x0[9]-1)/x0[5],C=(x0[8]-1)/x0[0],ie=(_0[8]+1)/_0[0],b0=F0*C,X0=F0*ie,A0=e0/(-C+ie),ee=A0*-C;if(i0.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ee),q.translateZ(A0),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),x0[10]===-1)q.projectionMatrix.copy(i0.projectionMatrix),q.projectionMatrixInverse.copy(i0.projectionMatrixInverse);else{let M0=F0+A0,T=O0+A0,x=b0-ee,B=X0+(e0-ee),$=D0*O0/T*M0,Q=W0*O0/T*M0;q.projectionMatrix.makePerspective(x,B,$,Q,M0,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function o0(q,i0){i0===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(i0.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let i0=q.near,Y=q.far;v.texture!==null&&(v.depthNear>0&&(i0=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),y.near=N.near=P.near=i0,y.far=N.far=P.far=Y,(I!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,V=y.far),P.layers.mask=q.layers.mask|2,N.layers.mask=q.layers.mask|4,y.layers.mask=P.layers.mask|N.layers.mask;let e0=q.parent,x0=y.cameras;o0(y,e0);for(let _0=0;_0<x0.length;_0++)o0(x0[_0],e0);x0.length===2?k(y,P,N):y.projectionMatrix.copy(P.projectionMatrix),d0(q,y,e0)};function d0(q,i0,Y){Y===null?q.matrix.copy(i0.matrixWorld):(q.matrix.copy(Y.matrixWorld),q.matrix.invert(),q.matrix.multiply(i0.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(i0.projectionMatrix),q.projectionMatrixInverse.copy(i0.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Kn*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let T0=null;function V0(q,i0){if(h=i0.getViewerPose(c||a),_=i0,h!==null){let Y=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let e0=!1;Y.length!==y.cameras.length&&(y.cameras.length=0,e0=!0);for(let _0=0;_0<Y.length;_0++){let F0=Y[_0],O0=null;if(p!==null)O0=p.getViewport(F0);else{let W0=u.getViewSubImage(f,F0);O0=W0.viewport,_0===0&&(e.setRenderTargetTextures(E,W0.colorTexture,f.ignoreDepthValues?void 0:W0.depthStencilTexture),e.setRenderTarget(E))}let D0=M[_0];D0===void 0&&(D0=new De,D0.layers.enable(_0),D0.viewport=new ye,M[_0]=D0),D0.matrix.fromArray(F0.transform.matrix),D0.matrix.decompose(D0.position,D0.quaternion,D0.scale),D0.projectionMatrix.fromArray(F0.projectionMatrix),D0.projectionMatrixInverse.copy(D0.projectionMatrix).invert(),D0.viewport.set(O0.x,O0.y,O0.width,O0.height),_0===0&&(y.matrix.copy(D0.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),e0===!0&&y.cameras.push(D0)}let x0=s.enabledFeatures;if(x0&&x0.includes("depth-sensing")){let _0=u.getDepthInformation(Y[0]);_0&&_0.isValid&&_0.texture&&v.init(e,_0,s.renderState)}}for(let Y=0;Y<b.length;Y++){let e0=S[Y],x0=b[Y];e0!==null&&x0!==void 0&&x0.update(e0,i0,c||a)}T0&&T0(q,i0),i0.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:i0}),_=null}let j0=new $2;j0.setAnimationLoop(V0),this.setAnimationLoop=function(q){T0=q},this.dispose=function(){}}},Cn=new gt,z4=new oe;function V4(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,No(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,b,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Re&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Re&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=e.get(d),b=E.envMap,S=E.envMapRotation;b&&(m.envMap.value=b,Cn.copy(S),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),m.envMapRotation.value.setFromMatrix4(z4.makeRotationFromEuler(Cn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Re&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k4(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){let S=b.program;n.uniformBlockBinding(E,S)}function c(E,b){let S=s[E.id];S===void 0&&(_(E),S=h(E),s[E.id]=S,E.addEventListener("dispose",m));let D=b.program;n.updateUBOMapping(E,D);let A=e.render.frame;r[E.id]!==A&&(f(E),r[E.id]=A)}function h(E){let b=u();E.__bindingPointIndex=b;let S=i.createBuffer(),D=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let b=s[E.id],S=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,P=S.length;A<P;A++){let N=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,y=N.length;M<y;M++){let I=N[M];if(p(I,A,M,D)===!0){let V=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],G=0;for(let Z=0;Z<z.length;Z++){let W=z[Z],t0=v(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,V+G,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,G),G+=t0.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,b,S,D){let A=E.value,P=b+"_"+S;if(D[P]===void 0)return typeof A=="number"||typeof A=="boolean"?D[P]=A:D[P]=A.clone(),!0;{let N=D[P];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return D[P]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function _(E){let b=E.uniforms,S=0,D=16;for(let P=0,N=b.length;P<N;P++){let M=Array.isArray(b[P])?b[P]:[b[P]];for(let y=0,I=M.length;y<I;y++){let V=M[y],z=Array.isArray(V.value)?V.value:[V.value];for(let G=0,Z=z.length;G<Z;G++){let W=z[G],t0=v(W),k=S%D,o0=k%t0.boundary,d0=k+o0;S+=o0,d0!==0&&D-d0<t0.storage&&(S+=D-d0),V.__data=new Float32Array(t0.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=t0.storage}}}let A=S%D;return A>0&&(S+=D-A),E.__size=S,E.__cache={},this}function v(E){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){let b=E.target;b.removeEventListener("dispose",m);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var wa=class{constructor(e={}){let{canvas:t=y2(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this.toneMapping=Ot,this.toneMappingExposure=1;let S=this,D=!1,A=0,P=0,N=null,M=-1,y=null,I=new ye,V=new ye,z=null,G=new L0(0),Z=0,W=t.width,t0=t.height,k=1,o0=null,d0=null,T0=new ye(0,0,W,t0),V0=new ye(0,0,W,t0),j0=!1,q=new Wi,i0=!1,Y=!1;this.transmissionResolutionScale=1;let e0=new oe,x0=new oe,_0=new R,F0=new ye,O0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D0=!1;function W0(){return N===null?k:1}let C=n;function ie(g,w){return t.getContext(g,w)}try{let g={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",f0,!1),t.addEventListener("webglcontextcreationerror",a0,!1),C===null){let w="webgl2";if(C=ie(w,g),C===null)throw ie(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let b0,X0,A0,ee,M0,T,x,B,$,Q,X,S0,c0,m0,J0,n0,y0,P0,U0,v0,q0,z0,ae,L;function r0(){b0=new su(C),b0.init(),z0=new N4(C,b0),X0=new Qh(C,b0,e,z0),A0=new L4(C,b0),X0.reverseDepthBuffer&&f&&A0.buffers.depth.setReversed(!0),ee=new ou(C),M0=new y4,T=new U4(C,b0,A0,M0,X0,z0,ee),x=new eu(S),B=new iu(S),$=new pc(C),ae=new $h(C,$),Q=new ru(C,$,ee,ae),X=new cu(C,Q,$,ee),U0=new lu(C,X0,T),n0=new jh(M0),S0=new v4(S,x,B,b0,X0,ae,n0),c0=new V4(S,M0),m0=new S4,J0=new C4(b0),P0=new Jh(S,x,B,A0,X,p,l),y0=new I4(S,X,X0),L=new k4(C,ee,X0,A0),v0=new Kh(C,b0,ee),q0=new au(C,b0,ee),ee.programs=S0.programs,S.capabilities=X0,S.extensions=b0,S.properties=M0,S.renderLists=m0,S.shadowMap=y0,S.state=A0,S.info=ee}r0();let H=new jo(S,C);this.xr=H,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let g=b0.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=b0.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(g){g!==void 0&&(k=g,this.setSize(W,t0,!1))},this.getSize=function(g){return g.set(W,t0)},this.setSize=function(g,w,F=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=g,t0=w,t.width=Math.floor(g*k),t.height=Math.floor(w*k),F===!0&&(t.style.width=g+"px",t.style.height=w+"px"),this.setViewport(0,0,g,w)},this.getDrawingBufferSize=function(g){return g.set(W*k,t0*k).floor()},this.setDrawingBufferSize=function(g,w,F){W=g,t0=w,k=F,t.width=Math.floor(g*F),t.height=Math.floor(w*F),this.setViewport(0,0,g,w)},this.getCurrentViewport=function(g){return g.copy(I)},this.getViewport=function(g){return g.copy(T0)},this.setViewport=function(g,w,F,O){g.isVector4?T0.set(g.x,g.y,g.z,g.w):T0.set(g,w,F,O),A0.viewport(I.copy(T0).multiplyScalar(k).round())},this.getScissor=function(g){return g.copy(V0)},this.setScissor=function(g,w,F,O){g.isVector4?V0.set(g.x,g.y,g.z,g.w):V0.set(g,w,F,O),A0.scissor(V.copy(V0).multiplyScalar(k).round())},this.getScissorTest=function(){return j0},this.setScissorTest=function(g){A0.setScissorTest(j0=g)},this.setOpaqueSort=function(g){o0=g},this.setTransparentSort=function(g){d0=g},this.getClearColor=function(g){return g.copy(P0.getClearColor())},this.setClearColor=function(){P0.setClearColor.apply(P0,arguments)},this.getClearAlpha=function(){return P0.getClearAlpha()},this.setClearAlpha=function(){P0.setClearAlpha.apply(P0,arguments)},this.clear=function(g=!0,w=!0,F=!0){let O=0;if(g){let U=!1;if(N!==null){let K=N.texture.format;U=K===Zr||K===Yr||K===qr}if(U){let K=N.texture.type,l0=K===bt||K===nn||K===oi||K===Tn||K===Wr||K===Xr,u0=P0.getClearColor(),p0=P0.getClearAlpha(),E0=u0.r,N0=u0.g,R0=u0.b;l0?(_[0]=E0,_[1]=N0,_[2]=R0,_[3]=p0,C.clearBufferuiv(C.COLOR,0,_)):(v[0]=E0,v[1]=N0,v[2]=R0,v[3]=p0,C.clearBufferiv(C.COLOR,0,v))}else O|=C.COLOR_BUFFER_BIT}w&&(O|=C.DEPTH_BUFFER_BIT),F&&(O|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",f0,!1),t.removeEventListener("webglcontextcreationerror",a0,!1),P0.dispose(),m0.dispose(),J0.dispose(),M0.dispose(),x.dispose(),B.dispose(),X.dispose(),ae.dispose(),L.dispose(),S0.dispose(),H.dispose(),H.removeEventListener("sessionstart",mi),H.removeEventListener("sessionend",gs),Et.stop()};function J(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function f0(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let g=ee.autoReset,w=y0.enabled,F=y0.autoUpdate,O=y0.needsUpdate,U=y0.type;r0(),ee.autoReset=g,y0.enabled=w,y0.autoUpdate=F,y0.needsUpdate=O,y0.type=U}function a0(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function B0(g){let w=g.target;w.removeEventListener("dispose",B0),me(w)}function me(g){Te(g),M0.remove(g)}function Te(g){let w=M0.get(g).programs;w!==void 0&&(w.forEach(function(F){S0.releaseProgram(F)}),g.isShaderMaterial&&S0.releaseShaderCache(g))}this.renderBufferDirect=function(g,w,F,O,U,K){w===null&&(w=O0);let l0=U.isMesh&&U.matrixWorld.determinant()<0,u0=vs(g,w,F,O,U);A0.setMaterial(O,l0);let p0=F.index,E0=1;if(O.wireframe===!0){if(p0=Q.getWireframeAttribute(F),p0===void 0)return;E0=2}let N0=F.drawRange,R0=F.attributes.position,$0=N0.start*E0,Z0=(N0.start+N0.count)*E0;K!==null&&($0=Math.max($0,K.start*E0),Z0=Math.min(Z0,(K.start+K.count)*E0)),p0!==null?($0=Math.max($0,0),Z0=Math.min(Z0,p0.count)):R0!=null&&($0=Math.max($0,0),Z0=Math.min(Z0,R0.count));let de=Z0-$0;if(de<0||de===1/0)return;ae.setup(U,O,u0,F,p0);let fe,Q0=v0;if(p0!==null&&(fe=$.get(p0),Q0=q0,Q0.setIndex(fe)),U.isMesh)O.wireframe===!0?(A0.setLineWidth(O.wireframeLinewidth*W0()),Q0.setMode(C.LINES)):Q0.setMode(C.TRIANGLES);else if(U.isLine){let I0=O.linewidth;I0===void 0&&(I0=1),A0.setLineWidth(I0*W0()),U.isLineSegments?Q0.setMode(C.LINES):U.isLineLoop?Q0.setMode(C.LINE_LOOP):Q0.setMode(C.LINE_STRIP)}else U.isPoints?Q0.setMode(C.POINTS):U.isSprite&&Q0.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Q0.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(b0.get("WEBGL_multi_draw"))Q0.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let I0=U._multiDrawStarts,le=U._multiDrawCounts,H0=U._multiDrawCount,We=p0?$.get(p0).bytesPerElement:1,kt=M0.get(O).currentProgram.getUniforms();for(let Ee=0;Ee<H0;Ee++)kt.setValue(C,"_gl_DrawID",Ee),Q0.render(I0[Ee]/We,le[Ee])}else if(U.isInstancedMesh)Q0.renderInstances($0,de,U.count);else if(F.isInstancedBufferGeometry){let I0=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,le=Math.min(F.instanceCount,I0);Q0.renderInstances($0,de,le)}else Q0.render($0,de)};function te(g,w,F){g.transparent===!0&&g.side===nt&&g.forceSinglePass===!1?(g.side=Re,g.needsUpdate=!0,an(g,w,F),g.side=Nt,g.needsUpdate=!0,an(g,w,F),g.side=nt):an(g,w,F)}this.compile=function(g,w,F=null){F===null&&(F=g),d=J0.get(F),d.init(w),b.push(d),F.traverseVisible(function(U){U.isLight&&U.layers.test(w.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),g!==F&&g.traverseVisible(function(U){U.isLight&&U.layers.test(w.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let O=new Set;return g.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let K=U.material;if(K)if(Array.isArray(K))for(let l0=0;l0<K.length;l0++){let u0=K[l0];te(u0,F,U),O.add(u0)}else te(K,F,U),O.add(K)}),b.pop(),d=null,O},this.compileAsync=function(g,w,F=null){let O=this.compile(g,w,F);return new Promise(U=>{function K(){if(O.forEach(function(l0){M0.get(l0).currentProgram.isReady()&&O.delete(l0)}),O.size===0){U(g);return}setTimeout(K,10)}b0.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let ue=null;function at(g){ue&&ue(g)}function mi(){Et.stop()}function gs(){Et.start()}let Et=new $2;Et.setAnimationLoop(at),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(g){ue=g,H.setAnimationLoop(g),g===null?Et.stop():Et.start()},H.addEventListener("sessionstart",mi),H.addEventListener("sessionend",gs),this.render=function(g,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(w),w=H.getCamera()),g.isScene===!0&&g.onBeforeRender(S,g,w,N),d=J0.get(g,b.length),d.init(w),b.push(d),x0.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),q.setFromProjectionMatrix(x0),Y=this.localClippingEnabled,i0=n0.init(this.clippingPlanes,Y),m=m0.get(g,E.length),m.init(),E.push(m),H.enabled===!0&&H.isPresenting===!0){let K=S.xr.getDepthSensingMesh();K!==null&&Dn(K,w,-1/0,S.sortObjects)}Dn(g,w,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(o0,d0),D0=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,D0&&P0.addToRenderList(m,g),this.info.render.frame++,i0===!0&&n0.beginShadows();let F=d.state.shadowsArray;y0.render(F,g,w),i0===!0&&n0.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=m.opaque,U=m.transmissive;if(d.setupLights(),w.isArrayCamera){let K=w.cameras;if(U.length>0)for(let l0=0,u0=K.length;l0<u0;l0++){let p0=K[l0];xs(O,U,g,p0)}D0&&P0.render(g);for(let l0=0,u0=K.length;l0<u0;l0++){let p0=K[l0];_s(m,g,p0,p0.viewport)}}else U.length>0&&xs(O,U,g,w),D0&&P0.render(g),_s(m,g,w);N!==null&&P===0&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),g.isScene===!0&&g.onAfterRender(S,g,w),ae.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],i0===!0&&n0.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Dn(g,w,F,O){if(g.visible===!1)return;if(g.layers.test(w.layers)){if(g.isGroup)F=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(w);else if(g.isLight)d.pushLight(g),g.castShadow&&d.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||q.intersectsSprite(g)){O&&F0.setFromMatrixPosition(g.matrixWorld).applyMatrix4(x0);let l0=X.update(g),u0=g.material;u0.visible&&m.push(g,l0,u0,F,F0.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||q.intersectsObject(g))){let l0=X.update(g),u0=g.material;if(O&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),F0.copy(g.boundingSphere.center)):(l0.boundingSphere===null&&l0.computeBoundingSphere(),F0.copy(l0.boundingSphere.center)),F0.applyMatrix4(g.matrixWorld).applyMatrix4(x0)),Array.isArray(u0)){let p0=l0.groups;for(let E0=0,N0=p0.length;E0<N0;E0++){let R0=p0[E0],$0=u0[R0.materialIndex];$0&&$0.visible&&m.push(g,l0,$0,F,F0.z,R0)}}else u0.visible&&m.push(g,l0,u0,F,F0.z,null)}}let K=g.children;for(let l0=0,u0=K.length;l0<u0;l0++)Dn(K[l0],w,F,O)}function _s(g,w,F,O){let U=g.opaque,K=g.transmissive,l0=g.transparent;d.setupLightsView(F),i0===!0&&n0.setGlobalState(S.clippingPlanes,F),O&&A0.viewport(I.copy(O)),U.length>0&&Je(U,w,F),K.length>0&&Je(K,w,F),l0.length>0&&Je(l0,w,F),A0.buffers.depth.setTest(!0),A0.buffers.depth.setMask(!0),A0.buffers.color.setMask(!0),A0.setPolygonOffset(!1)}function xs(g,w,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[O.id]===void 0&&(d.state.transmissionRenderTarget[O.id]=new Le(1,1,{generateMipmaps:!0,type:b0.has("EXT_color_buffer_half_float")||b0.has("EXT_color_buffer_float")?it:bt,minFilter:tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:K0.workingColorSpace}));let K=d.state.transmissionRenderTarget[O.id],l0=O.viewport||I;K.setSize(l0.z*S.transmissionResolutionScale,l0.w*S.transmissionResolutionScale);let u0=S.getRenderTarget();S.setRenderTarget(K),S.getClearColor(G),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),D0&&P0.render(F);let p0=S.toneMapping;S.toneMapping=Ot;let E0=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),d.setupLightsView(O),i0===!0&&n0.setGlobalState(S.clippingPlanes,O),Je(g,F,O),T.updateMultisampleRenderTarget(K),T.updateRenderTargetMipmap(K),b0.has("WEBGL_multisampled_render_to_texture")===!1){let N0=!1;for(let R0=0,$0=w.length;R0<$0;R0++){let Z0=w[R0],de=Z0.object,fe=Z0.geometry,Q0=Z0.material,I0=Z0.group;if(Q0.side===nt&&de.layers.test(O.layers)){let le=Q0.side;Q0.side=Re,Q0.needsUpdate=!0,gi(de,F,O,fe,Q0,I0),Q0.side=le,Q0.needsUpdate=!0,N0=!0}}N0===!0&&(T.updateMultisampleRenderTarget(K),T.updateRenderTargetMipmap(K))}S.setRenderTarget(u0),S.setClearColor(G,Z),E0!==void 0&&(O.viewport=E0),S.toneMapping=p0}function Je(g,w,F){let O=w.isScene===!0?w.overrideMaterial:null;for(let U=0,K=g.length;U<K;U++){let l0=g[U],u0=l0.object,p0=l0.geometry,E0=O===null?l0.material:O,N0=l0.group;u0.layers.test(F.layers)&&gi(u0,w,F,p0,E0,N0)}}function gi(g,w,F,O,U,K){g.onBeforeRender(S,w,F,O,U,K),g.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),U.onBeforeRender(S,w,F,O,g,K),U.transparent===!0&&U.side===nt&&U.forceSinglePass===!1?(U.side=Re,U.needsUpdate=!0,S.renderBufferDirect(F,w,O,U,g,K),U.side=Nt,U.needsUpdate=!0,S.renderBufferDirect(F,w,O,U,g,K),U.side=nt):S.renderBufferDirect(F,w,O,U,g,K),g.onAfterRender(S,w,F,O,U,K)}function an(g,w,F){w.isScene!==!0&&(w=O0);let O=M0.get(g),U=d.state.lights,K=d.state.shadowsArray,l0=U.state.version,u0=S0.getParameters(g,U.state,K,w,F),p0=S0.getProgramCacheKey(u0),E0=O.programs;O.environment=g.isMeshStandardMaterial?w.environment:null,O.fog=w.fog,O.envMap=(g.isMeshStandardMaterial?B:x).get(g.envMap||O.environment),O.envMapRotation=O.environment!==null&&g.envMap===null?w.environmentRotation:g.envMapRotation,E0===void 0&&(g.addEventListener("dispose",B0),E0=new Map,O.programs=E0);let N0=E0.get(p0);if(N0!==void 0){if(O.currentProgram===N0&&O.lightsStateVersion===l0)return _i(g,u0),N0}else u0.uniforms=S0.getUniforms(g),g.onBeforeCompile(u0,S),N0=S0.acquireProgram(u0,p0),E0.set(p0,N0),O.uniforms=u0.uniforms;let R0=O.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(R0.clippingPlanes=n0.uniform),_i(g,u0),O.needsLights=j(g),O.lightsStateVersion=l0,O.needsLights&&(R0.ambientLightColor.value=U.state.ambient,R0.lightProbe.value=U.state.probe,R0.directionalLights.value=U.state.directional,R0.directionalLightShadows.value=U.state.directionalShadow,R0.spotLights.value=U.state.spot,R0.spotLightShadows.value=U.state.spotShadow,R0.rectAreaLights.value=U.state.rectArea,R0.ltc_1.value=U.state.rectAreaLTC1,R0.ltc_2.value=U.state.rectAreaLTC2,R0.pointLights.value=U.state.point,R0.pointLightShadows.value=U.state.pointShadow,R0.hemisphereLights.value=U.state.hemi,R0.directionalShadowMap.value=U.state.directionalShadowMap,R0.directionalShadowMatrix.value=U.state.directionalShadowMatrix,R0.spotShadowMap.value=U.state.spotShadowMap,R0.spotLightMatrix.value=U.state.spotLightMatrix,R0.spotLightMap.value=U.state.spotLightMap,R0.pointShadowMap.value=U.state.pointShadowMap,R0.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=N0,O.uniformsList=null,N0}function Ln(g){if(g.uniformsList===null){let w=g.currentProgram.getUniforms();g.uniformsList=hi.seqWithValue(w.seq,g.uniforms)}return g.uniformsList}function _i(g,w){let F=M0.get(g);F.outputColorSpace=w.outputColorSpace,F.batching=w.batching,F.batchingColor=w.batchingColor,F.instancing=w.instancing,F.instancingColor=w.instancingColor,F.instancingMorph=w.instancingMorph,F.skinning=w.skinning,F.morphTargets=w.morphTargets,F.morphNormals=w.morphNormals,F.morphColors=w.morphColors,F.morphTargetsCount=w.morphTargetsCount,F.numClippingPlanes=w.numClippingPlanes,F.numIntersection=w.numClipIntersection,F.vertexAlphas=w.vertexAlphas,F.vertexTangents=w.vertexTangents,F.toneMapping=w.toneMapping}function vs(g,w,F,O,U){w.isScene!==!0&&(w=O0),T.resetTextureUnits();let K=w.fog,l0=O.isMeshStandardMaterial?w.environment:null,u0=N===null?S.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:_n,p0=(O.isMeshStandardMaterial?B:x).get(O.envMap||l0),E0=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,N0=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),R0=!!F.morphAttributes.position,$0=!!F.morphAttributes.normal,Z0=!!F.morphAttributes.color,de=Ot;O.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(de=S.toneMapping);let fe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Q0=fe!==void 0?fe.length:0,I0=M0.get(O),le=d.state.lights;if(i0===!0&&(Y===!0||g!==y)){let Fe=g===y&&O.id===M;n0.setState(O,g,Fe)}let H0=!1;O.version===I0.__version?(I0.needsLights&&I0.lightsStateVersion!==le.state.version||I0.outputColorSpace!==u0||U.isBatchedMesh&&I0.batching===!1||!U.isBatchedMesh&&I0.batching===!0||U.isBatchedMesh&&I0.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&I0.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&I0.instancing===!1||!U.isInstancedMesh&&I0.instancing===!0||U.isSkinnedMesh&&I0.skinning===!1||!U.isSkinnedMesh&&I0.skinning===!0||U.isInstancedMesh&&I0.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&I0.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&I0.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&I0.instancingMorph===!1&&U.morphTexture!==null||I0.envMap!==p0||O.fog===!0&&I0.fog!==K||I0.numClippingPlanes!==void 0&&(I0.numClippingPlanes!==n0.numPlanes||I0.numIntersection!==n0.numIntersection)||I0.vertexAlphas!==E0||I0.vertexTangents!==N0||I0.morphTargets!==R0||I0.morphNormals!==$0||I0.morphColors!==Z0||I0.toneMapping!==de||I0.morphTargetsCount!==Q0)&&(H0=!0):(H0=!0,I0.__version=O.version);let We=I0.currentProgram;H0===!0&&(We=an(O,w,U));let kt=!1,Ee=!1,xi=!1,ge=We.getUniforms(),$e=I0.uniforms;if(A0.useProgram(We.program)&&(kt=!0,Ee=!0,xi=!0),O.id!==M&&(M=O.id,Ee=!0),kt||y!==g){A0.buffers.depth.getReversed()?(e0.copy(g.projectionMatrix),S2(e0),b2(e0),ge.setValue(C,"projectionMatrix",e0)):ge.setValue(C,"projectionMatrix",g.projectionMatrix),ge.setValue(C,"viewMatrix",g.matrixWorldInverse);let Ve=ge.map.cameraPosition;Ve!==void 0&&Ve.setValue(C,_0.setFromMatrixPosition(g.matrixWorld)),X0.logarithmicDepthBuffer&&ge.setValue(C,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ge.setValue(C,"isOrthographic",g.isOrthographicCamera===!0),y!==g&&(y=g,Ee=!0,xi=!0)}if(U.isSkinnedMesh){ge.setOptional(C,U,"bindMatrix"),ge.setOptional(C,U,"bindMatrixInverse");let Fe=U.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ge.setValue(C,"boneTexture",Fe.boneTexture,T))}U.isBatchedMesh&&(ge.setOptional(C,U,"batchingTexture"),ge.setValue(C,"batchingTexture",U._matricesTexture,T),ge.setOptional(C,U,"batchingIdTexture"),ge.setValue(C,"batchingIdTexture",U._indirectTexture,T),ge.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&ge.setValue(C,"batchingColorTexture",U._colorsTexture,T));let Ke=F.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&U0.update(U,F,We),(Ee||I0.receiveShadow!==U.receiveShadow)&&(I0.receiveShadow=U.receiveShadow,ge.setValue(C,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&($e.envMap.value=p0,$e.flipEnvMap.value=p0.isCubeTexture&&p0.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&w.environment!==null&&($e.envMapIntensity.value=w.environmentIntensity),Ee&&(ge.setValue(C,"toneMappingExposure",S.toneMappingExposure),I0.needsLights&&ys($e,xi),K&&O.fog===!0&&c0.refreshFogUniforms($e,K),c0.refreshMaterialUniforms($e,O,k,t0,d.state.transmissionRenderTarget[g.id]),hi.upload(C,Ln(I0),$e,T)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(hi.upload(C,Ln(I0),$e,T),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ge.setValue(C,"center",U.center),ge.setValue(C,"modelViewMatrix",U.modelViewMatrix),ge.setValue(C,"normalMatrix",U.normalMatrix),ge.setValue(C,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Fe=O.uniformsGroups;for(let Ve=0,Na=Fe.length;Ve<Na;Ve++){let on=Fe[Ve];L.update(on,We),L.bind(on,We)}}return We}function ys(g,w){g.ambientLightColor.needsUpdate=w,g.lightProbe.needsUpdate=w,g.directionalLights.needsUpdate=w,g.directionalLightShadows.needsUpdate=w,g.pointLights.needsUpdate=w,g.pointLightShadows.needsUpdate=w,g.spotLights.needsUpdate=w,g.spotLightShadows.needsUpdate=w,g.rectAreaLights.needsUpdate=w,g.hemisphereLights.needsUpdate=w}function j(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(g,w,F){M0.get(g.texture).__webglTexture=w,M0.get(g.depthTexture).__webglTexture=F;let O=M0.get(g);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||b0.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(g,w){let F=M0.get(g);F.__webglFramebuffer=w,F.__useDefaultFramebuffer=w===void 0};let s0=C.createFramebuffer();this.setRenderTarget=function(g,w=0,F=0){N=g,A=w,P=F;let O=!0,U=null,K=!1,l0=!1;if(g){let p0=M0.get(g);if(p0.__useDefaultFramebuffer!==void 0)A0.bindFramebuffer(C.FRAMEBUFFER,null),O=!1;else if(p0.__webglFramebuffer===void 0)T.setupRenderTarget(g);else if(p0.__hasExternalTextures)T.rebindTextures(g,M0.get(g.texture).__webglTexture,M0.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let R0=g.depthTexture;if(p0.__boundDepthTexture!==R0){if(R0!==null&&M0.has(R0)&&(g.width!==R0.image.width||g.height!==R0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(g)}}let E0=g.texture;(E0.isData3DTexture||E0.isDataArrayTexture||E0.isCompressedArrayTexture)&&(l0=!0);let N0=M0.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(N0[w])?U=N0[w][F]:U=N0[w],K=!0):g.samples>0&&T.useMultisampledRTT(g)===!1?U=M0.get(g).__webglMultisampledFramebuffer:Array.isArray(N0)?U=N0[F]:U=N0,I.copy(g.viewport),V.copy(g.scissor),z=g.scissorTest}else I.copy(T0).multiplyScalar(k).floor(),V.copy(V0).multiplyScalar(k).floor(),z=j0;if(F!==0&&(U=s0),A0.bindFramebuffer(C.FRAMEBUFFER,U)&&O&&A0.drawBuffers(g,U),A0.viewport(I),A0.scissor(V),A0.setScissorTest(z),K){let p0=M0.get(g.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+w,p0.__webglTexture,F)}else if(l0){let p0=M0.get(g.texture),E0=w;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,p0.__webglTexture,F,E0)}else if(g!==null&&F!==0){let p0=M0.get(g.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,p0.__webglTexture,F)}M=-1},this.readRenderTargetPixels=function(g,w,F,O,U,K,l0){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let u0=M0.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&l0!==void 0&&(u0=u0[l0]),u0){A0.bindFramebuffer(C.FRAMEBUFFER,u0);try{let p0=g.texture,E0=p0.format,N0=p0.type;if(!X0.textureFormatReadable(E0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X0.textureTypeReadable(N0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=g.width-O&&F>=0&&F<=g.height-U&&C.readPixels(w,F,O,U,z0.convert(E0),z0.convert(N0),K)}finally{let p0=N!==null?M0.get(N).__webglFramebuffer:null;A0.bindFramebuffer(C.FRAMEBUFFER,p0)}}},this.readRenderTargetPixelsAsync=async function(g,w,F,O,U,K,l0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let u0=M0.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&l0!==void 0&&(u0=u0[l0]),u0){let p0=g.texture,E0=p0.format,N0=p0.type;if(!X0.textureFormatReadable(E0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X0.textureTypeReadable(N0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(w>=0&&w<=g.width-O&&F>=0&&F<=g.height-U){A0.bindFramebuffer(C.FRAMEBUFFER,u0);let R0=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,R0),C.bufferData(C.PIXEL_PACK_BUFFER,K.byteLength,C.STREAM_READ),C.readPixels(w,F,O,U,z0.convert(E0),z0.convert(N0),0);let $0=N!==null?M0.get(N).__webglFramebuffer:null;A0.bindFramebuffer(C.FRAMEBUFFER,$0);let Z0=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await M2(C,Z0,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,R0),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,K),C.deleteBuffer(R0),C.deleteSync(Z0),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(g,w=null,F=0){g.isTexture!==!0&&(wn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),w=arguments[0]||null,g=arguments[1]);let O=Math.pow(2,-F),U=Math.floor(g.image.width*O),K=Math.floor(g.image.height*O),l0=w!==null?w.x:0,u0=w!==null?w.y:0;T.setTexture2D(g,0),C.copyTexSubImage2D(C.TEXTURE_2D,F,0,0,l0,u0,U,K),A0.unbindTexture()};let w0=C.createFramebuffer(),C0=C.createFramebuffer();this.copyTextureToTexture=function(g,w,F=null,O=null,U=0,K=null){g.isTexture!==!0&&(wn("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,g=arguments[1],w=arguments[2],K=arguments[3]||0,F=null),K===null&&(U!==0?(wn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=U,U=0):K=0);let l0,u0,p0,E0,N0,R0,$0,Z0,de,fe=g.isCompressedTexture?g.mipmaps[K]:g.image;if(F!==null)l0=F.max.x-F.min.x,u0=F.max.y-F.min.y,p0=F.isBox3?F.max.z-F.min.z:1,E0=F.min.x,N0=F.min.y,R0=F.isBox3?F.min.z:0;else{let Ke=Math.pow(2,-U);l0=Math.floor(fe.width*Ke),u0=Math.floor(fe.height*Ke),g.isDataArrayTexture?p0=fe.depth:g.isData3DTexture?p0=Math.floor(fe.depth*Ke):p0=1,E0=0,N0=0,R0=0}O!==null?($0=O.x,Z0=O.y,de=O.z):($0=0,Z0=0,de=0);let Q0=z0.convert(w.format),I0=z0.convert(w.type),le;w.isData3DTexture?(T.setTexture3D(w,0),le=C.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(T.setTexture2DArray(w,0),le=C.TEXTURE_2D_ARRAY):(T.setTexture2D(w,0),le=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,w.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,w.unpackAlignment);let H0=C.getParameter(C.UNPACK_ROW_LENGTH),We=C.getParameter(C.UNPACK_IMAGE_HEIGHT),kt=C.getParameter(C.UNPACK_SKIP_PIXELS),Ee=C.getParameter(C.UNPACK_SKIP_ROWS),xi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,fe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,E0),C.pixelStorei(C.UNPACK_SKIP_ROWS,N0),C.pixelStorei(C.UNPACK_SKIP_IMAGES,R0);let ge=g.isDataArrayTexture||g.isData3DTexture,$e=w.isDataArrayTexture||w.isData3DTexture;if(g.isDepthTexture){let Ke=M0.get(g),Fe=M0.get(w),Ve=M0.get(Ke.__renderTarget),Na=M0.get(Fe.__renderTarget);A0.bindFramebuffer(C.READ_FRAMEBUFFER,Ve.__webglFramebuffer),A0.bindFramebuffer(C.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let on=0;on<p0;on++)ge&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,M0.get(g).__webglTexture,U,R0+on),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,M0.get(w).__webglTexture,K,de+on)),C.blitFramebuffer(E0,N0,l0,u0,$0,Z0,l0,u0,C.DEPTH_BUFFER_BIT,C.NEAREST);A0.bindFramebuffer(C.READ_FRAMEBUFFER,null),A0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||g.isRenderTargetTexture||M0.has(g)){let Ke=M0.get(g),Fe=M0.get(w);A0.bindFramebuffer(C.READ_FRAMEBUFFER,w0),A0.bindFramebuffer(C.DRAW_FRAMEBUFFER,C0);for(let Ve=0;Ve<p0;Ve++)ge?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ke.__webglTexture,U,R0+Ve):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ke.__webglTexture,U),$e?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Fe.__webglTexture,K,de+Ve):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Fe.__webglTexture,K),U!==0?C.blitFramebuffer(E0,N0,l0,u0,$0,Z0,l0,u0,C.COLOR_BUFFER_BIT,C.NEAREST):$e?C.copyTexSubImage3D(le,K,$0,Z0,de+Ve,E0,N0,l0,u0):C.copyTexSubImage2D(le,K,$0,Z0,E0,N0,l0,u0);A0.bindFramebuffer(C.READ_FRAMEBUFFER,null),A0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $e?g.isDataTexture||g.isData3DTexture?C.texSubImage3D(le,K,$0,Z0,de,l0,u0,p0,Q0,I0,fe.data):w.isCompressedArrayTexture?C.compressedTexSubImage3D(le,K,$0,Z0,de,l0,u0,p0,Q0,fe.data):C.texSubImage3D(le,K,$0,Z0,de,l0,u0,p0,Q0,I0,fe):g.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,K,$0,Z0,l0,u0,Q0,I0,fe.data):g.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,K,$0,Z0,fe.width,fe.height,Q0,fe.data):C.texSubImage2D(C.TEXTURE_2D,K,$0,Z0,l0,u0,Q0,I0,fe);C.pixelStorei(C.UNPACK_ROW_LENGTH,H0),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,We),C.pixelStorei(C.UNPACK_SKIP_PIXELS,kt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ee),C.pixelStorei(C.UNPACK_SKIP_IMAGES,xi),K===0&&w.generateMipmaps&&C.generateMipmap(le),A0.unbindTexture()},this.copyTextureToTexture3D=function(g,w,F=null,O=null,U=0){return g.isTexture!==!0&&(wn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,g=arguments[2],w=arguments[3],U=arguments[4]||0),wn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(g,w,F,O,U)},this.initRenderTarget=function(g){M0.get(g).__webglFramebuffer===void 0&&T.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?T.setTextureCube(g,0):g.isData3DTexture?T.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?T.setTexture2DArray(g,0):T.setTexture2D(g,0),A0.unbindTexture()},this.resetState=function(){A=0,P=0,N=null,A0.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=K0._getDrawingBufferColorSpace(e),t.unpackColorSpace=K0._getUnpackColorSpace()}};var Aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ye=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},G4=new ri(-1,1,1,-1,0,1),t1=class extends _e{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},H4=new t1,sn=class{constructor(e){this._mesh=new ce(H4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,G4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ca=class extends Ye{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof xe?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vt.clone(e.uniforms),this.material=new xe({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new sn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var us=class extends Ye{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ra=class extends Ye{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new g0);this._width=n.width,this._height=n.height,t=new Le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:it}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ca(Aa),this.copyPass.material.blending=dt,this.clock=new ts}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}us!==void 0&&(a instanceof us?n=!0:a instanceof Ra&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new g0);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ia=class extends Ye{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new L0}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var nl={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new L0(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var di=class i extends Ye{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new g0(e.x,e.y):new g0(256,256),this.clearColor=new L0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(r,a,{type:it}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Le(r,a,{type:it});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Le(r,a,{type:it});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=nl;this.highPassUniforms=Vt.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new g0(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Aa;this.copyUniforms=Vt.clone(h.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:St,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new L0,this.oldClearAlpha=1,this.basic=new Ge,this.fsQuad=new sn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new g0(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new xe({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new g0(.5,.5)},direction:{value:new g0(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new xe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};di.BlurDirectionX=new g0(1,0);di.BlurDirectionY=new g0(0,1);var il={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Da=class extends Ye{constructor(){super();let e=il;this.uniforms=Vt.clone(e.uniforms),this.material=new Qi({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new sn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},K0.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ai?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zr&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var La=Date.UTC(2026,11,21,20,50),n1=Date.UTC(2026,8,23,0,5),fi=-23.436,he=Math.PI/180,W4=i=>((i+180)%360+360)%360-180;function i1(i){let e=i/864e5+24405875e-1,t=(e-2451545)/36525,n=e-2451545,s=280.46646+t*(36000.76983+t*3032e-7),r=(357.52911+t*(35999.05029-1537e-7*t))*he,a=(1.914602-t*(.004817+14e-6*t))*Math.sin(r)+(.019993-101e-6*t)*Math.sin(2*r)+289e-6*Math.sin(3*r),o=(125.04-1934.136*t)*he,l=(s+a-.00569-.00478*Math.sin(o))*he,c=(23.439291-.0130042*t+.00256*Math.cos(o))*he,h=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l))/he,u=280.46061837+360.98564736629*n+387933e-9*t*t;return{lat:Math.asin(Math.sin(c)*Math.sin(l))/he,lon:W4(h-u)}}var ds={route:[[69,15,-15,222],[68.9999,15.0011,-15,222.0088],[69.0005,15.0007,-15,222.0053],[69.0016,15.0009,-15,222.0073],[69.0022,15.0005,-15,222.0039],[69.0043,15.0009,-15,222.0077],[69.0022,15.0005,-15,222.0039],[68.9936,15.0051,-15,222.231],[68.8968,15.0491,-15,224.2095],[68.7177,15.1277,-15,227.9379],[68.4775,15.2359,-15,233.1664],[68.195,15.3618,-15,239.5868],[67.895,15.4972,-15,246.9034],[67.586,15.6375,-15,254.8657],[67.289,15.773,-15,263.1409],[67.0074,15.9033,-15,271.479],[66.7502,16.0212,-15,279.5576],[66.5256,16.1263,-15,287.1121],[66.3323,16.2155,-15,293.8383],[66.1815,16.2874,-15,299.4451],[66.0711,16.339,-15,303.6332],[66.0072,16.3689,-15,306.1239],[65.9948,16.3763,-15,306.7013],[65.9912,16.3755,-15,306.6458],[65.9846,16.3709,-15,306.3733],[65.9649,16.3609,-15,305.7281],[65.9287,16.3427,-15,304.5376],[65.8716,16.3128,-15,302.6352],[65.7848,16.268,-15,299.8422],[65.6614,16.2069,-15,296.0312],[65.4948,16.1223,-15,290.9845],[65.2724,16.0115,-15,284.5756],[64.9825,15.8674,-15,276.6262],[64.6056,15.6809,-15,266.9796],[64.1179,15.4421,-15,255.4836],[63.4777,15.134,-15,241.9679],[62.6364,14.7325,-15,226.2971],[61.4675,14.0766,-15,206.1703],[59.7635,12.9,-15,180.1188],[57.3079,11.0956,-15,151.7363],[53.8195,8.5912,-15,124.7414],[49.2945,5.5864,-15,102.7171],[44.8386,2.9294,-15,102],[43.8942,2.347,-15,102],[54.8438,8.2043,-15,142.9006],[61.5247,12.7313,-15,268.9363],[64.2797,14.8164,-15,443.2594],[65.5613,15.8315,-15,643.4145],[66.2357,16.3764,-15,847.4133],[66.6149,16.6868,-15,1033.4867],[66.8295,16.8628,-15,1179.9489],[66.9309,16.9463,-15,1265.118],[66.9037,16.9591,-15,1246.5574],[66.525,16.967,-15,1015.5919],[65.4815,16.9934,-15,672.4799],[62.6711,17.1005,-15,352.3254],[57.6091,17.4192,-15,189.9917],[57.4539,17.4321,-15,187.3385],[57.4557,17.4317,-15,187.3359],[57.4548,17.4311,-15,187.3308],[57.4557,17.4317,-15,187.3359]],goat:[.3719,-.4022,.3783,-.412,.3783,-.412,.3836,-.4226,.3836,-.4226,.3874,-.4338,.3874,-.4338,.3896,-.4454,.3896,-.4454,.389,-.4567,.389,-.4567,.387,-.471,.387,-.471,.3833,-.4847,.3833,-.4847,.3779,-.494,.3779,-.494,.3782,-.4921,.3782,-.4921,.379,-.4895,.379,-.4895,.3799,-.4868,.3799,-.4868,.3805,-.485,.3805,-.485,.3828,-.476,.3828,-.476,.3848,-.4668,.3848,-.4668,.3861,-.4577,.3861,-.4577,.3864,-.4485,.3864,-.4485,.3837,-.4352,.3837,-.4352,.3787,-.4225,.3787,-.4225,.3728,-.4101,.3728,-.4101,.3672,-.3975,.3672,-.3975,.3682,-.3983,.3682,-.3983,.3698,-.3999,.3698,-.3999,.3712,-.4015,.3712,-.4015,.3719,-.4022,.274,-.4389,.2861,-.4428,.2861,-.4428,.2985,-.4457,.2985,-.4457,.3111,-.4472,.3111,-.4472,.3237,-.4471,.3237,-.4471,.3069,-.4487,.3069,-.4487,.2899,-.4471,.2899,-.4471,.2732,-.443,.2732,-.443,.2573,-.437,.2573,-.437,.2544,-.4356,.2544,-.4356,.2514,-.4338,.2514,-.4338,.2496,-.4322,.2496,-.4322,.2504,-.4309,.2504,-.4309,.255,-.4323,.255,-.4323,.2622,-.4348,.2622,-.4348,.2694,-.4373,.2694,-.4373,.274,-.4389,.2978,-.3925,.3046,-.3999,.3046,-.3999,.3108,-.4079,.3108,-.4079,.3162,-.4165,.3162,-.4165,.3206,-.4256,.3206,-.4256,.3251,-.4392,.3251,-.4392,.3287,-.4531,.3287,-.4531,.3311,-.4673,.3311,-.4673,.3321,-.4816,.3321,-.4816,.3319,-.4855,.3319,-.4855,.3315,-.491,.3315,-.491,.3308,-.4964,.3308,-.4964,.3298,-.5,.3298,-.5,.3293,-.4991,.3293,-.4991,.3292,-.4978,.3292,-.4978,.3293,-.4964,.3293,-.4964,.3295,-.4952,.3295,-.4952,.3286,-.4761,.3286,-.4761,.3259,-.457,.3259,-.457,.3208,-.4387,.3208,-.4387,.3129,-.4216,.3129,-.4216,.3109,-.4184,.3109,-.4184,.3081,-.4137,.3081,-.4137,.3054,-.4089,.3054,-.4089,.304,-.4054,.304,-.4054,.3039,-.4038,.3039,-.4038,.3035,-.4022,.3035,-.4022,.3028,-.4007,.3028,-.4007,.3016,-.3997,.3016,-.3997,.302,-.4006,.302,-.4006,.3024,-.4014,.3024,-.4014,.3029,-.4023,.3029,-.4023,.3031,-.4032,.3031,-.4032,.3019,-.4034,.3019,-.4034,.3012,-.402,.3012,-.402,.3007,-.3999,.3007,-.3999,.3002,-.3978,.3002,-.3978,.2975,-.3946,.2975,-.3946,.293,-.3903,.293,-.3903,.2882,-.3863,.2882,-.3863,.2849,-.3835,.2849,-.3835,.2883,-.3854,.2883,-.3854,.2916,-.3875,.2916,-.3875,.2948,-.3899,.2948,-.3899,.2978,-.3925,.303,-.3661,.3078,-.3676,.3078,-.3676,.3125,-.3692,.3125,-.3692,.3172,-.3707,.3172,-.3707,.3219,-.3724,.3219,-.3724,.3351,-.3793,.3351,-.3793,.3473,-.3881,.3473,-.3881,.3584,-.3984,.3584,-.3984,.3683,-.4096,.3683,-.4096,.3744,-.4218,.3744,-.4218,.3781,-.4367,.3781,-.4367,.3785,-.4517,.3785,-.4517,.3744,-.4642,.3744,-.4642,.3739,-.462,.3739,-.462,.3743,-.459,.3743,-.459,.375,-.4558,.375,-.4558,.3754,-.4533,.3754,-.4533,.374,-.4375,.374,-.4375,.3693,-.422,.3693,-.422,.3615,-.4081,.3615,-.4081,.3506,-.3972,.3506,-.3972,.352,-.4001,.352,-.4001,.3548,-.4041,.3548,-.4041,.3578,-.4079,.3578,-.4079,.3598,-.4106,.3598,-.4106,.3652,-.4233,.3652,-.4233,.3699,-.4398,.3699,-.4398,.3723,-.4564,.3723,-.4564,.3704,-.4694,.3704,-.4694,.3702,-.4678,.3702,-.4678,.3701,-.4654,.3701,-.4654,.37,-.463,.37,-.463,.37,-.4615,.37,-.4615,.3689,-.452,.3689,-.452,.367,-.4426,.367,-.4426,.3644,-.4334,.3644,-.4334,.3613,-.4243,.3613,-.4243,.3559,-.4139,.3559,-.4139,.3493,-.4041,.3493,-.4041,.3418,-.395,.3418,-.395,.3335,-.3866,.3335,-.3866,.3278,-.383,.3278,-.383,.3215,-.3801,.3215,-.3801,.315,-.3775,.315,-.3775,.3086,-.3749,.3086,-.3749,.3051,-.3728,.3051,-.3728,.3004,-.3696,.3004,-.3696,.2959,-.3662,.2959,-.3662,.2931,-.3634,.2931,-.3634,.2952,-.3635,.2952,-.3635,.2981,-.3643,.2981,-.3643,.3009,-.3653,.3009,-.3653,.303,-.3661,.299,-.3706,.3172,-.3859,.3172,-.3859,.3337,-.4034,.3337,-.4034,.3472,-.4231,.3472,-.4231,.3563,-.4449,.3563,-.4449,.3585,-.4539,.3585,-.4539,.3613,-.4666,.3613,-.4666,.3633,-.4793,.3633,-.4793,.3632,-.4883,.3632,-.4883,.3612,-.4824,.3612,-.4824,.3591,-.4732,.3591,-.4732,.3572,-.464,.3572,-.464,.356,-.4578,.356,-.4578,.3486,-.4361,.3486,-.4361,.3383,-.4156,.3383,-.4156,.3251,-.3968,.3251,-.3968,.3093,-.3807,.3093,-.3807,.3039,-.3768,.3039,-.3768,.2956,-.3712,.2956,-.3712,.2875,-.3653,.2875,-.3653,.2826,-.361,.2826,-.361,.2862,-.3623,.2862,-.3623,.291,-.3651,.291,-.3651,.2957,-.3683,.2957,-.3683,.299,-.3706,.044,-.3288,.061,-.3358,.061,-.3358,.0787,-.3416,.0787,-.3416,.096,-.3479,.096,-.3479,.1123,-.3563,.1123,-.3563,.1176,-.3609,.1176,-.3609,.1226,-.3659,.1226,-.3659,.1272,-.3714,.1272,-.3714,.1313,-.3771,.1313,-.3771,.1336,-.3811,.1336,-.3811,.1362,-.3857,.1362,-.3857,.1378,-.3902,.1378,-.3902,.137,-.3939,.137,-.3939,.1332,-.3893,.1332,-.3893,.1283,-.3815,.1283,-.3815,.1235,-.3735,.1235,-.3735,.12,-.3686,.12,-.3686,.0981,-.3546,.0981,-.3546,.0735,-.3445,.0735,-.3445,.0487,-.3345,.0487,-.3345,.0263,-.3211,.0263,-.3211,.0258,-.3206,.0258,-.3206,.0254,-.3201,.0254,-.3201,.0253,-.3198,.0253,-.3198,.0256,-.3196,.0256,-.3196,.0293,-.3213,.0293,-.3213,.0349,-.3241,.0349,-.3241,.0405,-.327,.0405,-.327,.044,-.3288,.1971,-.283,.2026,-.2944,.2026,-.2944,.2075,-.3061,.2075,-.3061,.2115,-.3182,.2115,-.3182,.2145,-.3305,.2145,-.3305,.2159,-.3439,.2159,-.3439,.2169,-.3574,.2169,-.3574,.2175,-.3708,.2175,-.3708,.2177,-.3844,.2177,-.3844,.2174,-.3865,.2174,-.3865,.2172,-.3887,.2172,-.3887,.2172,-.3909,.2172,-.3909,.2177,-.3929,.2177,-.3929,.2179,-.3935,.2179,-.3935,.218,-.3939,.218,-.3939,.2179,-.3942,.2179,-.3942,.2175,-.3943,.2175,-.3943,.2158,-.398,.2158,-.398,.2139,-.404,.2139,-.404,.2122,-.41,.2122,-.41,.2109,-.414,.2109,-.414,.2103,-.4152,.2103,-.4152,.2095,-.4168,.2095,-.4168,.2088,-.4185,.2088,-.4185,.2085,-.4197,.2085,-.4197,.2095,-.419,.2095,-.419,.2109,-.4178,.2109,-.4178,.2121,-.417,.2121,-.417,.212,-.4177,.212,-.4177,.2084,-.4222,.2084,-.4222,.2033,-.4269,.2033,-.4269,.1978,-.4307,.1978,-.4307,.1926,-.4321,.1926,-.4321,.1935,-.4302,.1935,-.4302,.1962,-.4284,.1962,-.4284,.1994,-.4268,.1994,-.4268,.2015,-.4251,.2015,-.4251,.205,-.4197,.205,-.4197,.2092,-.414,.2092,-.414,.2118,-.4085,.2118,-.4085,.2106,-.4038,.2106,-.4038,.2104,-.4018,.2104,-.4018,.2103,-.3997,.2103,-.3997,.2103,-.3976,.2103,-.3976,.2102,-.3955,.2102,-.3955,.2087,-.3884,.2087,-.3884,.2059,-.3774,.2059,-.3774,.2033,-.3664,.2033,-.3664,.2022,-.3593,.2022,-.3593,.2045,-.3656,.2045,-.3656,.2073,-.3758,.2073,-.3758,.2101,-.3861,.2101,-.3861,.2121,-.3925,.2124,-.3923,.2128,-.3801,.2128,-.3801,.2119,-.362,.2119,-.362,.2103,-.344,.2103,-.344,.2087,-.3319,.2087,-.3319,.206,-.3206,.206,-.3206,.2026,-.3096,.2026,-.3096,.1989,-.2986,.1989,-.2986,.1953,-.2877,.1953,-.2877,.1943,-.2843,.1943,-.2843,.1927,-.2795,.1927,-.2795,.1909,-.2747,.1909,-.2747,.1894,-.2717,.1894,-.2717,.192,-.2726,.192,-.2726,.194,-.2757,.194,-.2757,.1956,-.2797,.1956,-.2797,.1971,-.283,.016,-.3216,.0245,-.3251,.0245,-.3251,.0374,-.3329,.0374,-.3329,.0503,-.3407,.0503,-.3407,.0588,-.3444,.0588,-.3444,.0643,-.3464,.0643,-.3464,.0729,-.3498,.0729,-.3498,.0814,-.3533,.0814,-.3533,.0868,-.3553,.0868,-.3553,.1,-.3624,.1,-.3624,.1117,-.3725,.1117,-.3725,.1204,-.3849,.1204,-.3849,.1249,-.3989,.1249,-.3989,.1254,-.4023,.1254,-.4023,.126,-.4068,.126,-.4068,.1261,-.411,.1261,-.411,.1251,-.414,.1251,-.414,.1241,-.4117,.1241,-.4117,.1232,-.4083,.1232,-.4083,.1223,-.4047,.1223,-.4047,.1218,-.4023,.1218,-.4023,.1182,-.3927,.1182,-.3927,.113,-.3839,.113,-.3839,.1065,-.3759,.1065,-.3759,.0991,-.3691,.0991,-.3691,.0865,-.362,.0865,-.362,.073,-.3568,.073,-.3568,.0591,-.3522,.0591,-.3522,.0455,-.3469,.0455,-.3469,.0441,-.3461,.0441,-.3461,.0427,-.3452,.0427,-.3452,.0415,-.3441,.0415,-.3441,.0404,-.3429,.0404,-.3429,.0412,-.3425,.0412,-.3425,.0423,-.3429,.0423,-.3429,.0435,-.3436,.0435,-.3436,.0446,-.3443,.0446,-.3443,.048,-.3457,.048,-.3457,.0516,-.3466,.0516,-.3466,.0553,-.3471,.0553,-.3471,.059,-.347,.0588,-.3466,.0463,-.3416,.0463,-.3416,.0339,-.3363,.0339,-.3363,.0223,-.3299,.0223,-.3299,.0121,-.3216,.0121,-.3216,.0131,-.3217,.0131,-.3217,.0142,-.3219,.0142,-.3219,.0151,-.3219,.0151,-.3219,.016,-.3216,.0425,-.3113,.0571,-.317,.0571,-.317,.0812,-.325,.0812,-.325,.1054,-.333,.1054,-.333,.12,-.3386,.12,-.3386,.1285,-.3449,.1285,-.3449,.1361,-.3522,.1361,-.3522,.1426,-.3606,.1426,-.3606,.1474,-.3698,.1474,-.3698,.1478,-.371,.1478,-.371,.1481,-.3721,.1481,-.3721,.148,-.373,.148,-.373,.1473,-.3734,.1473,-.3734,.1454,-.3712,.1454,-.3712,.1428,-.3676,.1428,-.3676,.1403,-.364,.1403,-.364,.1386,-.3615,.1386,-.3615,.1276,-.3514,.1276,-.3514,.1149,-.3432,.1149,-.3432,.1011,-.3366,.1011,-.3366,.0869,-.3313,.0869,-.3313,.0733,-.3273,.0733,-.3273,.0599,-.3226,.0599,-.3226,.0471,-.3165,.0471,-.3165,.0357,-.3087,.0357,-.3087,.0375,-.3088,.0375,-.3088,.0393,-.3094,.0393,-.3094,.0409,-.3102,.0409,-.3102,.0425,-.3113,.2038,-.2696,.206,-.2723,.206,-.2723,.2084,-.2751,.2084,-.2751,.2108,-.2777,.2108,-.2777,.2133,-.2803,.2133,-.2803,.2149,-.282,.2149,-.282,.2165,-.2839,.2165,-.2839,.218,-.2852,.218,-.2852,.2195,-.2854,.2195,-.2854,.2197,-.286,.2197,-.286,.2197,-.2867,.2197,-.2867,.2197,-.2875,.2197,-.2875,.2197,-.2882,.2197,-.2882,.2209,-.2884,.2209,-.2884,.2221,-.289,.2221,-.289,.2232,-.2898,.2232,-.2898,.2242,-.2906,.2242,-.2906,.2347,-.2978,.2347,-.2978,.2514,-.3073,.2514,-.3073,.2685,-.3163,.2685,-.3163,.28,-.3222,.28,-.3222,.2909,-.3292,.2909,-.3292,.3012,-.3373,.3012,-.3373,.3113,-.3456,.3113,-.3456,.3217,-.3535,.3217,-.3535,.3264,-.356,.3264,-.356,.3315,-.3577,.3315,-.3577,.3367,-.3589,.3367,-.3589,.342,-.3596,.342,-.3596,.3434,-.3595,.3434,-.3595,.3447,-.3596,.3447,-.3596,.3456,-.3599,.3456,-.3599,.3456,-.3608,.3456,-.3608,.3426,-.3613,.3426,-.3613,.3383,-.3612,.3383,-.3612,.3339,-.3608,.3339,-.3608,.3308,-.3604,.3308,-.3604,.3219,-.3571,.3219,-.3571,.3137,-.3522,.3137,-.3522,.306,-.3464,.306,-.3464,.2986,-.3402,.2986,-.3402,.2851,-.3305,.2851,-.3305,.2708,-.3222,.2708,-.3222,.2557,-.315,.2557,-.315,.2402,-.309,.2402,-.309,.2457,-.3128,.2457,-.3128,.2547,-.318,.2547,-.318,.2637,-.3231,.2637,-.3231,.2696,-.3264,.2696,-.3264,.2757,-.33,.2757,-.33,.2818,-.3337,.2818,-.3337,.2876,-.3378,.2876,-.3378,.293,-.3425,.293,-.3425,.2965,-.3466,.2965,-.3466,.3016,-.3528,.3016,-.3528,.3065,-.3592,.3065,-.3592,.3093,-.3639,.3093,-.3639,.3009,-.3592,.3009,-.3592,.2893,-.3511,.2893,-.3511,.278,-.3425,.278,-.3425,.2705,-.3364,.2705,-.3364,.2588,-.3276,.2588,-.3276,.2468,-.3191,.2468,-.3191,.235,-.3103,.235,-.3103,.2239,-.3008,.2239,-.3008,.2171,-.2923,.2171,-.2923,.2075,-.279,.2075,-.279,.1982,-.2654,.1982,-.2654,.1925,-.2561,.1925,-.2561,.1949,-.2586,.1949,-.2586,.1983,-.2627,.1983,-.2627,.2016,-.2668,.2016,-.2668,.2038,-.2696,-.0106,-.3182,-.0074,-.3217,-.0074,-.3217,-.004,-.3251,-.004,-.3251,-5e-4,-.3284,-5e-4,-.3284,.0031,-.3315,.0031,-.3315,.0205,-.3411,.0205,-.3411,.0391,-.3487,.0391,-.3487,.0578,-.3561,.0578,-.3561,.0755,-.3652,.0755,-.3652,.0799,-.3692,.0799,-.3692,.0838,-.3736,.0838,-.3736,.0872,-.3785,.0872,-.3785,.0898,-.3838,.0898,-.3838,.0908,-.3935,.0908,-.3935,.09,-.4034,.09,-.4034,.0877,-.4132,.0877,-.4132,.0844,-.4226,.0844,-.4226,.0818,-.4289,.0818,-.4289,.0795,-.4353,.0795,-.4353,.0776,-.4418,.0776,-.4418,.076,-.4483,.076,-.4483,.075,-.4443,.075,-.4443,.0743,-.4403,.0743,-.4403,.0738,-.4362,.0738,-.4362,.0736,-.432,.0736,-.432,.0739,-.4276,.0739,-.4276,.0743,-.4215,.0743,-.4215,.0752,-.4154,.0752,-.4154,.0765,-.4113,.0765,-.4113,.0765,-.4165,.0765,-.4165,.0761,-.4245,.0761,-.4245,.0756,-.4325,.0756,-.4325,.0753,-.4377,.0753,-.4377,.0753,-.4397,.0753,-.4397,.0754,-.4408,.0754,-.4408,.0758,-.4407,.0758,-.4407,.0764,-.4391,.0764,-.4391,.0793,-.4303,.0793,-.4303,.0824,-.4214,.0824,-.4214,.085,-.4125,.085,-.4125,.0865,-.4035,.0865,-.4035,.0858,-.397,.0858,-.397,.0841,-.3906,.0841,-.3906,.0817,-.3845,.0817,-.3845,.0786,-.3788,.0786,-.3788,.073,-.3732,.073,-.3732,.0666,-.3685,.0666,-.3685,.0597,-.3644,.0597,-.3644,.0526,-.3607,.0526,-.3607,.0441,-.3569,.0441,-.3569,.0357,-.3531,.0357,-.3531,.0272,-.3494,.0272,-.3494,.0186,-.346,.0186,-.346,.0047,-.3374,.0047,-.3374,-.0099,-.3244,-.0099,-.3244,-.0217,-.3094,-.0217,-.3094,-.0272,-.2948,-.0268,-.2948,-.0228,-.3006,-.0228,-.3006,-.0189,-.3066,-.0189,-.3066,-.0149,-.3126,-.0149,-.3126,-.0106,-.3182,.4218,-.1467,.4221,-.1479,.4221,-.1479,.4226,-.1481,.4226,-.1481,.4233,-.1475,.4233,-.1475,.4237,-.1462,.4237,-.1462,.426,-.154,.426,-.154,.4248,-.1656,.4248,-.1656,.4224,-.1778,.4224,-.1778,.4212,-.1871,.4212,-.1871,.4224,-.1924,.4224,-.1924,.4238,-.1976,.4238,-.1976,.4243,-.2006,.4243,-.2006,.4226,-.1996,.4226,-.1996,.4202,-.1961,.4202,-.1961,.4184,-.1921,.4184,-.1921,.4172,-.1879,.4172,-.1879,.4164,-.1837,.4164,-.1837,.4163,-.1782,.4163,-.1782,.4165,-.1728,.4165,-.1728,.4168,-.1673,.4168,-.1673,.4169,-.1618,.4169,-.1618,.4167,-.1588,.4167,-.1588,.4165,-.1548,.4165,-.1548,.4167,-.151,.4167,-.151,.4177,-.1484,.4177,-.1484,.4184,-.1505,.4184,-.1505,.4187,-.1538,.4187,-.1538,.4189,-.1571,.4189,-.1571,.4191,-.1594,.4191,-.1594,.4203,-.1573,.4203,-.1573,.4208,-.1544,.4208,-.1544,.4207,-.1512,.4207,-.1512,.4204,-.1486,.4204,-.1486,.4204,-.1476,.4204,-.1476,.4205,-.1465,.4205,-.1465,.4209,-.1456,.4209,-.1456,.4216,-.145,.4216,-.145,.4217,-.1454,.4217,-.1454,.4217,-.146,.4217,-.146,.4218,-.1465,.4218,-.1465,.4218,-.1467,.4287,-.1462,.4288,-.147,.4288,-.147,.4289,-.1483,.4289,-.1483,.4291,-.1496,.4291,-.1496,.4292,-.1505,.4292,-.1505,.4293,-.1486,.4293,-.1486,.4295,-.1457,.4295,-.1457,.4297,-.1428,.4297,-.1428,.4298,-.141,.4298,-.141,.4316,-.1505,.4316,-.1505,.4329,-.1602,.4329,-.1602,.4349,-.1696,.4349,-.1696,.4387,-.1782,.4387,-.1782,.4414,-.181,.4414,-.181,.4446,-.1832,.4446,-.1832,.448,-.1853,.448,-.1853,.4512,-.1874,.4512,-.1874,.4516,-.1877,.4516,-.1877,.452,-.188,.452,-.188,.4522,-.1884,.4522,-.1884,.4522,-.1887,.4522,-.1887,.4463,-.1871,.4463,-.1871,.4402,-.1834,.4402,-.1834,.435,-.1787,.435,-.1787,.4318,-.1735,.4318,-.1735,.4315,-.1727,.4315,-.1727,.4312,-.1719,.4312,-.1719,.4307,-.1712,.4307,-.1712,.4301,-.171,.4301,-.171,.4297,-.1727,.4297,-.1727,.4298,-.1745,.4298,-.1745,.4302,-.1763,.4302,-.1763,.4306,-.1781,.4306,-.1781,.4321,-.1824,.4321,-.1824,.434,-.1867,.434,-.1867,.4366,-.1905,.4366,-.1905,.4399,-.1933,.4399,-.1933,.4413,-.194,.4413,-.194,.4426,-.1947,.4426,-.1947,.4433,-.1954,.4433,-.1954,.443,-.1963,.443,-.1963,.4363,-.194,.4363,-.194,.4313,-.1886,.4313,-.1886,.4281,-.1815,.4281,-.1815,.4269,-.1737,.4269,-.1737,.4276,-.1688,.4276,-.1688,.4283,-.1638,.4283,-.1638,.4286,-.1588,.4286,-.1588,.4282,-.1539,.4282,-.1539,.4274,-.1513,.4274,-.1513,.4268,-.1479,.4268,-.1479,.4267,-.1447,.4267,-.1447,.4275,-.1422,.4275,-.1422,.428,-.143,.428,-.143,.4283,-.1443,.4283,-.1443,.4286,-.1456,.4286,-.1456,.4287,-.1462,-.1563,-.2929,-.1656,-.3201,-.1656,-.3201,-.175,-.3477,-.175,-.3477,-.1809,-.3754,-.1809,-.3754,-.1798,-.4028,-.1798,-.4028,-.1767,-.4134,-.1767,-.4134,-.173,-.4238,-.173,-.4238,-.1688,-.434,-.1688,-.434,-.1641,-.444,-.1641,-.444,-.1647,-.4438,-.1647,-.4438,-.1654,-.4434,-.1654,-.4434,-.166,-.4428,-.166,-.4428,-.1665,-.4423,-.1665,-.4423,-.179,-.4176,-.179,-.4176,-.1844,-.3894,-.1844,-.3894,-.1834,-.3601,-.1834,-.3601,-.1766,-.3324,-.1766,-.3324,-.1729,-.3239,-.1729,-.3239,-.1671,-.3114,-.1671,-.3114,-.1609,-.2992,-.1609,-.2992,-.1561,-.2914,-.1561,-.2914,-.1561,-.2917,-.1561,-.2917,-.1562,-.2922,-.1562,-.2922,-.1563,-.2927,-.1563,-.2927,-.1563,-.2929,.3987,-.1394,.3983,-.1432,.3983,-.1432,.3984,-.1458,.3984,-.1458,.3992,-.1466,.3992,-.1466,.4009,-.1446,.4009,-.1446,.4013,-.1466,.4013,-.1466,.4018,-.151,.4018,-.151,.4023,-.1559,.4023,-.1559,.4028,-.1591,.4028,-.1591,.4038,-.1601,.4038,-.1601,.4045,-.1583,.4045,-.1583,.405,-.1552,.405,-.1552,.4053,-.1519,.4053,-.1519,.4054,-.1501,.4054,-.1501,.4056,-.1477,.4056,-.1477,.4059,-.1452,.4059,-.1452,.4063,-.1436,.4063,-.1436,.4072,-.144,.4072,-.144,.4079,-.145,.4079,-.145,.4087,-.1458,.4087,-.1458,.4096,-.146,.4096,-.146,.4098,-.1446,.4098,-.1446,.4097,-.1424,.4097,-.1424,.4097,-.1401,.4097,-.1401,.4099,-.1387,.4099,-.1387,.4105,-.1393,.4105,-.1393,.4109,-.14,.4109,-.14,.4112,-.1408,.4112,-.1408,.4115,-.1415,.4115,-.1415,.4131,-.1481,.4131,-.1481,.4144,-.1566,.4144,-.1566,.4149,-.1652,.4149,-.1652,.4136,-.1715,.4136,-.1715,.4128,-.1691,.4128,-.1691,.4121,-.1634,.4121,-.1634,.4115,-.1573,.4115,-.1573,.411,-.1541,.411,-.1541,.4104,-.1545,.4104,-.1545,.4102,-.1553,.4102,-.1553,.4101,-.1562,.4101,-.1562,.41,-.1571,.41,-.1571,.4093,-.1621,.4093,-.1621,.4086,-.1671,.4086,-.1671,.4081,-.1721,.4081,-.1721,.408,-.1771,.408,-.1771,.4097,-.1849,.4097,-.1849,.4129,-.1924,.4129,-.1924,.4176,-.1988,.4176,-.1988,.4238,-.2034,.4238,-.2034,.4255,-.2041,.4255,-.2041,.4278,-.2051,.4278,-.2051,.4302,-.2061,.4302,-.2061,.4316,-.207,.4316,-.207,.4202,-.205,.4202,-.205,.4113,-.1974,.4113,-.1974,.4053,-.1863,.4053,-.1863,.4026,-.1737,.4026,-.1737,.4023,-.1679,.4023,-.1679,.4017,-.1629,.4017,-.1629,.4006,-.1606,.4006,-.1606,.3992,-.163,.3992,-.163,.3976,-.1712,.3976,-.1712,.3967,-.1797,.3967,-.1797,.3969,-.188,.3969,-.188,.3988,-.196,.3988,-.196,.3997,-.198,.3997,-.198,.4012,-.201,.4012,-.201,.4025,-.204,.4025,-.204,.4032,-.2061,.4032,-.2061,.4014,-.2047,.4014,-.2047,.3996,-.2022,.3996,-.2022,.398,-.1994,.398,-.1994,.3969,-.1973,.3969,-.1973,.3933,-.1824,.3933,-.1824,.3925,-.1668,.3925,-.1668,.3943,-.1513,.3943,-.1513,.3983,-.1363,.3983,-.1363,.3987,-.136,.3987,-.136,.3988,-.1372,.3988,-.1372,.3988,-.1387,.3988,-.1387,.3987,-.1394,-.0446,-.2703,-.0391,-.292,-.0391,-.292,-.0292,-.3124,-.0292,-.3124,-.0157,-.3309,-.0157,-.3309,4e-4,-.3466,4e-4,-.3466,.0089,-.3527,.0089,-.3527,.0173,-.3589,.0173,-.3589,.0256,-.3654,.0256,-.3654,.0334,-.3722,.0334,-.3722,.0343,-.3732,.0343,-.3732,.0352,-.3742,.0352,-.3742,.0356,-.3751,.0356,-.3751,.0352,-.3759,.0352,-.3759,.0285,-.3724,.0285,-.3724,.0193,-.3659,.0193,-.3659,.0103,-.359,.0103,-.359,.0042,-.3543,.0042,-.3543,.0019,-.353,.0019,-.353,-.0019,-.3511,-.0019,-.3511,-.0055,-.3492,-.0055,-.3492,-.0078,-.3477,-.0078,-.3477,-.0068,-.3479,-.0068,-.3479,-.0058,-.3483,-.0058,-.3483,-.0049,-.3485,-.0049,-.3485,-.0043,-.3481,-.0043,-.3481,-.0067,-.3457,-.0067,-.3457,-.0106,-.3423,-.0106,-.3423,-.0146,-.3388,-.0146,-.3388,-.0172,-.3366,-.0172,-.3366,-.0251,-.3262,-.0251,-.3262,-.0314,-.3147,-.0314,-.3147,-.0368,-.3026,-.0368,-.3026,-.0417,-.2904,-.0417,-.2904,-.0414,-.2954,-.0414,-.2954,-.0398,-.3028,-.0398,-.3028,-.0378,-.3101,-.0378,-.3101,-.0367,-.3152,-.0367,-.3152,-.0378,-.314,-.0378,-.314,-.0388,-.3121,-.0388,-.3121,-.0397,-.31,-.0397,-.31,-.0403,-.3084,-.0403,-.3084,-.0429,-.2977,-.0429,-.2977,-.0458,-.2827,-.0458,-.2827,-.0475,-.2677,-.0475,-.2677,-.047,-.2569,-.047,-.2569,-.0452,-.259,-.0452,-.259,-.0447,-.2627,-.0447,-.2627,-.0447,-.2669,-.0447,-.2669,-.0446,-.2703,-.0899,-.2479,-.0918,-.2562,-.0918,-.2562,-.0932,-.2647,-.0932,-.2647,-.0941,-.2731,-.0941,-.2731,-.0942,-.2816,-.0942,-.2816,-.0929,-.2893,-.0929,-.2893,-.0911,-.2969,-.0911,-.2969,-.0892,-.3045,-.0892,-.3045,-.0876,-.3121,-.0876,-.3121,-.0876,-.314,-.0876,-.314,-.0881,-.3146,-.0881,-.3146,-.089,-.3142,-.089,-.3142,-.0903,-.3128,-.0903,-.3128,-.0956,-.2994,-.0956,-.2994,-.098,-.2847,-.098,-.2847,-.0977,-.2697,-.0977,-.2697,-.0948,-.2551,-.0948,-.2551,-.0933,-.2509,-.0933,-.2509,-.0918,-.2468,-.0918,-.2468,-.0903,-.2426,-.0903,-.2426,-.0892,-.2383,-.0892,-.2383,-.0882,-.2359,-.0882,-.2359,-.0886,-.2396,-.0886,-.2396,-.0895,-.2451,-.0895,-.2451,-.0899,-.2479,-.1567,-.253,-.163,-.2714,-.163,-.2714,-.1712,-.2892,-.1712,-.2892,-.1797,-.307,-.1797,-.307,-.1868,-.3252,-.1868,-.3252,-.1888,-.3422,-.1888,-.3422,-.1888,-.3594,-.1888,-.3594,-.1888,-.3767,-.1888,-.3767,-.1904,-.3938,-.1904,-.3938,-.1909,-.3929,-.1909,-.3929,-.1912,-.3918,-.1912,-.3918,-.1914,-.3908,-.1914,-.3908,-.1915,-.3897,-.1915,-.3897,-.1936,-.3694,-.1936,-.3694,-.1942,-.3488,-.1942,-.3488,-.1923,-.3286,-.1923,-.3286,-.1868,-.3092,-.1868,-.3092,-.1791,-.2947,-.1791,-.2947,-.1707,-.2805,-.1707,-.2805,-.163,-.2661,-.163,-.2661,-.1576,-.2509,-.1576,-.2509,-.1574,-.2502,-.1574,-.2502,-.1572,-.2493,-.1572,-.2493,-.1568,-.2485,-.1568,-.2485,-.1564,-.248,-.1564,-.248,-.1563,-.2491,-.1563,-.2491,-.1565,-.2508,-.1565,-.2508,-.1566,-.2524,-.1566,-.2524,-.1567,-.253,.268,-.1258,.2698,-.1257,.2698,-.1257,.2704,-.1258,.2704,-.1258,.27,-.1263,.27,-.1263,.2686,-.1275,.2686,-.1275,.2701,-.1275,.2701,-.1275,.2722,-.1272,.2722,-.1272,.2742,-.1267,.2742,-.1267,.2757,-.1263,.2757,-.1263,.2798,-.1257,.2798,-.1257,.284,-.1253,.284,-.1253,.2882,-.1251,.2882,-.1251,.2924,-.1253,.2924,-.1253,.302,-.1266,.302,-.1266,.3172,-.1281,.3172,-.1281,.3325,-.1295,.3325,-.1295,.3422,-.1302,.3422,-.1302,.3478,-.1295,.3478,-.1295,.3533,-.1281,.3533,-.1281,.3587,-.1263,.3587,-.1263,.364,-.1244,.364,-.1244,.3656,-.1238,.3656,-.1238,.3672,-.1232,.3672,-.1232,.3687,-.123,.3687,-.123,.3696,-.1237,.3696,-.1237,.3686,-.1246,.3686,-.1246,.3674,-.1253,.3674,-.1253,.366,-.1257,.366,-.1257,.3646,-.1261,.3646,-.1261,.3605,-.128,.3605,-.128,.3564,-.1301,.3564,-.1301,.3525,-.1324,.3525,-.1324,.3487,-.135,.3487,-.135,.3469,-.1365,.3469,-.1365,.345,-.1378,.345,-.1378,.3437,-.1382,.3437,-.1382,.3434,-.137,.3434,-.137,.3446,-.1348,.3446,-.1348,.3456,-.133,.3456,-.133,.3456,-.1319,.3456,-.1319,.3439,-.1317,.3439,-.1317,.3316,-.1319,.3316,-.1319,.3191,-.1318,.3191,-.1318,.3068,-.1325,.3068,-.1325,.295,-.1354,.295,-.1354,.2902,-.1385,.2902,-.1385,.2859,-.142,.2859,-.142,.2832,-.1438,.2832,-.1438,.2833,-.1417,.2833,-.1417,.285,-.1392,.285,-.1392,.2871,-.1369,.2871,-.1369,.2894,-.1348,.2894,-.1348,.2919,-.133,.2919,-.133,.2932,-.1323,.2932,-.1323,.2949,-.1315,.2949,-.1315,.2965,-.1305,.2965,-.1305,.2974,-.1295,.2974,-.1295,.2938,-.1291,.2938,-.1291,.2892,-.1301,.2892,-.1301,.2845,-.1316,.2845,-.1316,.2809,-.133,.2809,-.133,.2768,-.1356,.2768,-.1356,.2731,-.1387,.2731,-.1387,.2697,-.1421,.2697,-.1421,.2666,-.1458,.2666,-.1458,.2654,-.1475,.2654,-.1475,.2636,-.1501,.2636,-.1501,.2618,-.1526,.2618,-.1526,.2606,-.1542,.2606,-.1542,.2614,-.1514,.2614,-.1514,.2632,-.1472,.2632,-.1472,.265,-.1431,.265,-.1431,.2657,-.1403,.2657,-.1403,.2671,-.1377,.2671,-.1377,.2699,-.1343,.2699,-.1343,.2729,-.1311,.2729,-.1311,.2751,-.1288,.2751,-.1288,.2692,-.1313,.2692,-.1313,.2635,-.1341,.2635,-.1341,.258,-.1374,.258,-.1374,.2529,-.1412,.2529,-.1412,.251,-.143,.251,-.143,.2492,-.1446,.2492,-.1446,.248,-.1451,.248,-.1451,.248,-.1439,.248,-.1439,.2512,-.1393,.2512,-.1393,.2553,-.1353,.2553,-.1353,.2598,-.1317,.2598,-.1317,.2645,-.1284,.2645,-.1284,.2578,-.1304,.2578,-.1304,.2513,-.1329,.2513,-.1329,.245,-.1359,.245,-.1359,.239,-.1394,.239,-.1394,.2384,-.1399,.2384,-.1399,.2375,-.1406,.2375,-.1406,.2366,-.1413,.2366,-.1413,.236,-.1417,.236,-.1417,.2403,-.1352,.2403,-.1352,.2485,-.1305,.2485,-.1305,.2582,-.1275,.2582,-.1275,.2671,-.1259,.2671,-.1259,.2673,-.1258,.2673,-.1258,.2676,-.1258,.2676,-.1258,.2679,-.1258,.2401,-.1271,.2434,-.1266,.2434,-.1266,.2466,-.126,.2466,-.126,.2499,-.1255,.2499,-.1255,.2531,-.125,.2531,-.125,.2413,-.1283,.2413,-.1283,.2241,-.1332,.2241,-.1332,.2071,-.1387,.2071,-.1387,.1962,-.1438,.1962,-.1438,.19,-.1512,.19,-.1512,.1854,-.1598,.1854,-.1598,.182,-.1692,.182,-.1692,.1797,-.1787,.1797,-.1787,.1823,-.1901,.1823,-.1901,.185,-.2015,.185,-.2015,.188,-.2128,.188,-.2128,.1915,-.2239,.1915,-.2239,.1968,-.2345,.1968,-.2345,.2029,-.2446,.2029,-.2446,.2091,-.2546,.2091,-.2546,.2147,-.265,.2147,-.265,.2234,-.2746,.2234,-.2746,.234,-.2825,.234,-.2825,.2458,-.2883,.2458,-.2883,.2583,-.292,.2583,-.292,.2606,-.2921,.2606,-.2921,.2629,-.2921,.2629,-.2921,.2644,-.2923,.2644,-.2923,.2642,-.2932,.2642,-.2932,.2571,-.2939,.2571,-.2939,.2499,-.2935,.2499,-.2935,.2428,-.2921,.2428,-.2921,.2359,-.29,.2359,-.29,.2349,-.2895,.2349,-.2895,.2339,-.2889,.2339,-.2889,.2333,-.2888,.2333,-.2888,.2334,-.2892,.2334,-.2892,.2387,-.2928,.2387,-.2928,.2442,-.296,.2442,-.296,.2499,-.2988,.2499,-.2988,.2557,-.3013,.2557,-.3013,.264,-.3034,.264,-.3034,.2724,-.3052,.2724,-.3052,.2808,-.307,.2808,-.307,.2891,-.3091,.2891,-.3091,.2895,-.3093,.2895,-.3093,.2899,-.3094,.2899,-.3094,.2902,-.3097,.2902,-.3097,.2905,-.31,.2905,-.31,.2828,-.31,.2828,-.31,.2718,-.3088,.2718,-.3088,.261,-.307,.261,-.307,.2534,-.3052,.2534,-.3052,.2437,-.3001,.2437,-.3001,.2348,-.2935,.2348,-.2935,.2266,-.286,.2266,-.286,.2191,-.2778,.2191,-.2778,.2132,-.2696,.2132,-.2696,.2079,-.261,.2079,-.261,.2028,-.2522,.2028,-.2522,.1977,-.2435,.1977,-.2435,.1926,-.234,.1926,-.234,.1882,-.2241,.1882,-.2241,.1845,-.214,.1845,-.214,.1816,-.2036,.1816,-.2036,.1811,-.2004,.1811,-.2004,.1802,-.1955,.1802,-.1955,.1793,-.1906,.1793,-.1906,.1786,-.1875,.1786,-.1875,.1782,-.1874,.1782,-.1874,.1781,-.1878,.1781,-.1878,.178,-.1884,.178,-.1884,.1779,-.189,.1779,-.189,.1769,-.2011,.1769,-.2011,.1765,-.2132,.1765,-.2132,.1768,-.2253,.1768,-.2253,.1779,-.2373,.1779,-.2373,.1805,-.2506,.1805,-.2506,.1834,-.2638,.1834,-.2638,.1859,-.277,.1859,-.277,.187,-.2904,.187,-.2904,.1863,-.2972,.1863,-.2972,.185,-.304,.185,-.304,.1832,-.3106,.1832,-.3106,.1807,-.3169,.1807,-.3169,.1804,-.3118,.1804,-.3118,.1815,-.3041,.1815,-.3041,.1829,-.2964,.1829,-.2964,.1838,-.291,.1838,-.291,.1824,-.2774,.1824,-.2774,.1794,-.2641,.1794,-.2641,.1758,-.2507,.1758,-.2507,.1729,-.2373,.1729,-.2373,.1725,-.2204,.1725,-.2204,.1738,-.1962,.1738,-.1962,.1763,-.1721,.1763,-.1721,.1795,-.1556,.1795,-.1556,.1803,-.1538,.1803,-.1538,.1812,-.1522,.1812,-.1522,.1819,-.1515,.1819,-.1515,.1823,-.1522,.1823,-.1522,.182,-.1534,.182,-.1534,.1815,-.1547,.1815,-.1547,.1814,-.1558,.1814,-.1558,.1819,-.1564,.1819,-.1564,.1839,-.1539,.1839,-.1539,.1866,-.1497,.1866,-.1497,.1892,-.1454,.1892,-.1454,.191,-.1426,.191,-.1426,.2005,-.1377,.2005,-.1377,.2147,-.1331,.2147,-.1331,.2294,-.1293,.2294,-.1293,.2401,-.1271,-.0584,-.2078,-.0589,-.2244,-.0589,-.2244,-.0616,-.2411,-.0616,-.2411,-.0664,-.2573,-.0664,-.2573,-.0735,-.2725,-.0735,-.2725,-.0734,-.266,-.0734,-.266,-.071,-.257,-.071,-.257,-.0679,-.248,-.0679,-.248,-.0656,-.2414,-.0656,-.2414,-.0632,-.2314,-.0632,-.2314,-.0609,-.2204,-.0609,-.2204,-.0591,-.2115,-.0591,-.2115,-.0584,-.2078,.0696,-.1774,.0786,-.1954,.0786,-.1954,.0905,-.2118,.0905,-.2118,.1048,-.2263,.1048,-.2263,.1209,-.2383,.1209,-.2383,.126,-.2407,.126,-.2407,.1337,-.2444,.1337,-.2444,.1414,-.2483,.1414,-.2483,.1462,-.2511,.1462,-.2511,.1374,-.2477,.1374,-.2477,.1254,-.2414,.1254,-.2414,.1137,-.2345,.1137,-.2345,.1059,-.2292,.1059,-.2292,.1043,-.2279,.1043,-.2279,.1019,-.226,.1019,-.226,.0995,-.2242,.0995,-.2242,.0977,-.2232,.0977,-.2236,.1023,-.2293,.1023,-.2293,.1101,-.2379,.1101,-.2379,.1179,-.2463,.1179,-.2463,.1228,-.2518,.1228,-.2518,.1256,-.2568,.1256,-.2568,.1278,-.2622,.1278,-.2622,.1296,-.2677,.1296,-.2677,.1312,-.2733,.1312,-.2733,.1272,-.28,.1272,-.28,.1223,-.2863,.1223,-.2863,.1165,-.2914,.1165,-.2914,.1096,-.2944,.1096,-.2944,.1112,-.2928,.1112,-.2928,.1138,-.2908,.1138,-.2908,.1167,-.2891,.1167,-.2891,.1187,-.2878,.1187,-.2878,.122,-.2846,.122,-.2846,.125,-.281,.125,-.281,.1272,-.277,.1272,-.277,.1286,-.2728,.1286,-.2728,.1278,-.2668,.1278,-.2668,.1256,-.2612,.1256,-.2612,.1225,-.2558,.1225,-.2558,.1191,-.2507,.1191,-.2507,.1066,-.235,.1066,-.235,.0937,-.2195,.0937,-.2195,.0814,-.2036,.0814,-.2036,.0708,-.1867,.0708,-.1867,.0696,-.185,.0696,-.185,.0682,-.1827,.0682,-.1827,.0669,-.1803,.0669,-.1803,.0665,-.1784,.0665,-.1784,.0664,-.175,.0664,-.175,.0654,-.1716,.0654,-.1716,.0642,-.1683,.0642,-.1683,.0637,-.1649,.0637,-.1649,.0651,-.1672,.0651,-.1672,.0669,-.171,.0669,-.171,.0685,-.1748,.0685,-.1748,.0696,-.1774,-.064,-.2059,-.0652,-.2156,-.0652,-.2156,-.0669,-.2252,-.0669,-.2252,-.0689,-.2347,-.0689,-.2347,-.0713,-.2442,-.0713,-.2442,-.0744,-.2544,-.0744,-.2544,-.0773,-.2647,-.0773,-.2647,-.0795,-.2751,-.0795,-.2751,-.0805,-.2856,-.0805,-.2856,-.0779,-.302,-.0779,-.302,-.0727,-.3227,-.0727,-.3227,-.0653,-.3423,-.0653,-.3423,-.0563,-.3552,-.0563,-.3552,-.0558,-.3557,-.0558,-.3557,-.0555,-.3561,-.0555,-.3561,-.0555,-.3565,-.0555,-.3565,-.0559,-.3568,-.0559,-.3568,-.0646,-.3468,-.0646,-.3468,-.0726,-.3307,-.0726,-.3307,-.0791,-.3133,-.0791,-.3133,-.0834,-.2998,-.0834,-.2998,-.0855,-.2831,-.0855,-.2831,-.085,-.266,-.085,-.266,-.0815,-.2493,-.0815,-.2493,-.0747,-.2339,-.0747,-.2339,-.0757,-.2402,-.0757,-.2402,-.078,-.2501,-.078,-.2501,-.0801,-.2601,-.0801,-.2601,-.081,-.2664,-.081,-.2664,-.0775,-.2558,-.0775,-.2558,-.0735,-.2395,-.0735,-.2395,-.0701,-.223,-.0701,-.223,-.068,-.212,-.068,-.212,-.0679,-.2097,-.0679,-.2097,-.0676,-.2067,-.0676,-.2067,-.067,-.2037,-.067,-.2037,-.0662,-.2017,-.0662,-.2017,-.0655,-.2013,-.0655,-.2013,-.0658,-.2004,-.0658,-.2004,-.0665,-.1992,-.0665,-.1992,-.067,-.1979,-.067,-.1979,-.0664,-.1982,-.0664,-.1982,-.0659,-.1985,-.0659,-.1985,-.0654,-.1989,-.0654,-.1989,-.0648,-.1991,-.0648,-.1991,-.0651,-.197,-.0651,-.197,-.0651,-.1948,-.0651,-.1948,-.0651,-.1926,-.0651,-.1926,-.0653,-.1905,-.0653,-.1905,-.064,-.1934,-.064,-.1934,-.0636,-.1978,-.0636,-.1978,-.0638,-.2023,-.0638,-.2023,-.064,-.2059,-.1755,-.2308,-.1789,-.2392,-.1789,-.2392,-.1832,-.2517,-.1832,-.2517,-.1878,-.2639,-.1878,-.2639,-.1924,-.2712,-.1924,-.2712,-.1924,-.2584,-.1924,-.2584,-.1863,-.2408,-.1863,-.2408,-.1766,-.2241,-.1766,-.2241,-.166,-.2139,-.166,-.2139,-.1675,-.217,-.1675,-.217,-.1708,-.2228,-.1708,-.2228,-.174,-.2284,-.174,-.2284,-.1755,-.2308,-.1052,-.1858,-.1149,-.2059,-.1149,-.2059,-.1205,-.2279,-.1205,-.2279,-.1213,-.2504,-.1213,-.2504,-.1167,-.2716,-.1167,-.2716,-.1157,-.2728,-.1157,-.2728,-.1152,-.2725,-.1152,-.2725,-.115,-.2711,-.115,-.2711,-.115,-.269,-.115,-.269,-.1137,-.2631,-.1137,-.2631,-.1115,-.2573,-.1115,-.2573,-.1088,-.2518,-.1088,-.2518,-.1058,-.2463,-.1058,-.2463,-.0977,-.2325,-.0977,-.2325,-.0901,-.2184,-.0901,-.2184,-.0835,-.2039,-.0835,-.2039,-.0781,-.189,-.0781,-.189,-.077,-.1851,-.077,-.1851,-.0754,-.1792,-.0754,-.1792,-.0736,-.1732,-.0736,-.1732,-.0723,-.1695,-.0723,-.1695,-.0727,-.1789,-.0727,-.1789,-.0751,-.1922,-.0751,-.1922,-.0782,-.2055,-.0782,-.2055,-.0809,-.2148,-.0809,-.2148,-.0877,-.2285,-.0877,-.2285,-.0956,-.2417,-.0956,-.2417,-.1028,-.2552,-.1028,-.2552,-.1076,-.2694,-.1076,-.2694,-.1074,-.2765,-.1074,-.2765,-.1065,-.2835,-.1065,-.2835,-.1051,-.2905,-.1051,-.2905,-.1038,-.2975,-.1038,-.2975,-.1037,-.2982,-.1037,-.2982,-.1036,-.2989,-.1036,-.2989,-.1037,-.2994,-.1037,-.2994,-.1042,-.2994,-.1042,-.2994,-.1076,-.2928,-.1076,-.2928,-.1098,-.2855,-.1098,-.2855,-.1107,-.2778,-.1107,-.2778,-.1104,-.2703,-.1104,-.2703,-.11,-.2689,-.11,-.2689,-.1096,-.2676,-.1096,-.2676,-.1093,-.2662,-.1093,-.2662,-.1093,-.2649,-.1093,-.2649,-.1111,-.2675,-.1111,-.2675,-.1124,-.2713,-.1124,-.2713,-.1131,-.2754,-.1131,-.2754,-.1132,-.2788,-.1132,-.2788,-.111,-.2907,-.111,-.2907,-.1069,-.3021,-.1069,-.3021,-.1017,-.3132,-.1017,-.3132,-.096,-.3241,-.096,-.3241,-.0867,-.341,-.0867,-.341,-.0794,-.359,-.0794,-.359,-.0779,-.3758,-.0779,-.3758,-.0866,-.389,-.0866,-.389,-.0883,-.3893,-.0883,-.3893,-.088,-.3883,-.088,-.3883,-.0866,-.3866,-.0866,-.3866,-.0846,-.3844,-.0846,-.3844,-.0808,-.3736,-.0808,-.3736,-.0826,-.3604,-.0826,-.3604,-.0877,-.3471,-.0877,-.3471,-.0937,-.3356,-.0937,-.3356,-.1061,-.3139,-.1061,-.3139,-.1162,-.2909,-.1162,-.2909,-.1237,-.2669,-.1237,-.2669,-.1281,-.2423,-.1281,-.2423,-.1272,-.2302,-.1272,-.2302,-.125,-.2181,-.125,-.2181,-.1213,-.2064,-.1213,-.2064,-.1163,-.1953,-.1163,-.1953,-.1128,-.1902,-.1128,-.1902,-.1074,-.1832,-.1074,-.1832,-.1018,-.1764,-.1018,-.1764,-.0974,-.1722,-.0974,-.1722,-.0988,-.1749,-.0988,-.1749,-.1012,-.1791,-.1012,-.1791,-.1037,-.1832,-.1037,-.1832,-.1052,-.1858,-.0473,-.1719,-.0463,-.188,-.0463,-.188,-.0455,-.2041,-.0455,-.2041,-.0454,-.2202,-.0454,-.2202,-.0464,-.2363,-.0464,-.2363,-.0484,-.2449,-.0484,-.2449,-.0509,-.2534,-.0509,-.2534,-.0536,-.2619,-.0536,-.2619,-.0558,-.2705,-.0558,-.2705,-.0563,-.2898,-.0563,-.2898,-.0528,-.3093,-.0528,-.3093,-.045,-.327,-.045,-.327,-.0327,-.3408,-.0327,-.3408,-.0245,-.3453,-.0245,-.3453,-.0118,-.3522,-.0118,-.3522,6e-4,-.3593,6e-4,-.3593,.0083,-.3645,.0083,-.3645,6e-4,-.363,6e-4,-.363,-.0097,-.3586,-.0097,-.3586,-.0198,-.3535,-.0198,-.3535,-.027,-.3496,-.027,-.3496,-.0407,-.3379,-.0407,-.3379,-.0507,-.322,-.0507,-.322,-.0569,-.304,-.0569,-.304,-.0593,-.2855,-.0593,-.2855,-.0591,-.2829,-.0591,-.2829,-.0589,-.279,-.0589,-.279,-.0587,-.275,-.0587,-.275,-.0587,-.2725,-.0587,-.2725,-.0604,-.2739,-.0604,-.2739,-.0612,-.2767,-.0612,-.2767,-.0615,-.28,-.0615,-.28,-.0618,-.2827,-.0618,-.2827,-.0612,-.303,-.0612,-.303,-.0543,-.3228,-.0543,-.3228,-.0425,-.3405,-.0425,-.3405,-.0276,-.3547,-.0276,-.3547,-.0229,-.3577,-.0229,-.3577,-.0159,-.3622,-.0159,-.3622,-.0091,-.3668,-.0091,-.3668,-.005,-.3704,-.005,-.3704,-.0109,-.3686,-.0109,-.3686,-.0186,-.3643,-.0186,-.3643,-.0261,-.3594,-.0261,-.3594,-.0315,-.3558,-.0315,-.3558,-.0506,-.3385,-.0506,-.3385,-.0626,-.3181,-.0626,-.3181,-.0674,-.2955,-.0674,-.2955,-.0646,-.2711,-.0646,-.2711,-.063,-.2653,-.063,-.2653,-.0608,-.2569,-.0608,-.2569,-.0583,-.2487,-.0583,-.2487,-.0557,-.2435,-.0557,-.2435,-.0557,-.2454,-.0557,-.2454,-.0563,-.2486,-.0563,-.2486,-.0568,-.2517,-.0568,-.2517,-.0569,-.2537,-.0569,-.2537,-.0551,-.2509,-.0551,-.2509,-.0536,-.2466,-.0536,-.2466,-.0525,-.242,-.0525,-.242,-.0517,-.2385,-.0517,-.2385,-.0499,-.2233,-.0499,-.2233,-.049,-.208,-.049,-.208,-.0487,-.1927,-.0487,-.1927,-.0489,-.1774,-.0489,-.1774,-.0492,-.1732,-.0492,-.1732,-.0495,-.1671,-.0495,-.1671,-.0495,-.1611,-.0495,-.1611,-.049,-.157,-.049,-.157,-.0485,-.1595,-.0485,-.1595,-.0479,-.1646,-.0479,-.1646,-.0475,-.1697,-.0475,-.1697,-.0473,-.1719,-.0854,-.1296,-.0908,-.141,-.0908,-.141,-.0969,-.152,-.0969,-.152,-.1036,-.1627,-.1036,-.1627,-.1105,-.1733,-.1105,-.1733,-.112,-.1753,-.112,-.1753,-.1125,-.1754,-.1125,-.1754,-.1126,-.1738,-.1126,-.1738,-.1131,-.1708,-.1131,-.1708,-.1081,-.1619,-.1081,-.1619,-.0987,-.148,-.0987,-.148,-.0895,-.1352,-.0895,-.1352,-.0854,-.1296,.2939,-.0197,.2978,-.0196,.2978,-.0196,.3016,-.0194,.3016,-.0194,.3055,-.019,.3055,-.019,.3093,-.0183,.3093,-.0183,.3164,-.0182,.3164,-.0182,.3236,-.0194,.3236,-.0194,.3304,-.0219,.3304,-.0219,.3366,-.0254,.3366,-.0254,.3376,-.0267,.3376,-.0267,.3387,-.0282,.3387,-.0282,.3399,-.0296,.3399,-.0296,.3413,-.0303,.3413,-.0303,.3421,-.0301,.3421,-.0301,.3431,-.0304,.3431,-.0304,.344,-.031,.344,-.031,.3448,-.0317,.3448,-.0317,.3473,-.0335,.3473,-.0335,.3499,-.0352,.3499,-.0352,.3527,-.0366,.3527,-.0366,.3556,-.0376,.3556,-.0376,.3579,-.0386,.3579,-.0386,.3607,-.0407,.3607,-.0407,.3633,-.0432,.3633,-.0432,.3652,-.0452,.3652,-.0452,.3571,-.0408,.3571,-.0408,.3447,-.0341,.3447,-.0341,.3322,-.0277,.3322,-.0277,.3238,-.024,.3238,-.024,.314,-.0226,.314,-.0226,.3042,-.0221,.3042,-.0221,.2943,-.0218,.2943,-.0218,.2845,-.021,.2845,-.021,.2839,-.0208,.2839,-.0208,.2829,-.0206,.2829,-.0206,.282,-.0203,.282,-.0203,.2814,-.0201,.2814,-.0201,.2839,-.0199,.2839,-.0199,.2877,-.0198,.2877,-.0198,.2914,-.0197,.2914,-.0197,.2939,-.0197,-.1816,-.1402,-.169,-.1411,-.169,-.1411,-.1563,-.14,-.1563,-.14,-.1438,-.1372,-.1438,-.1372,-.1318,-.1329,-.1318,-.1329,-.1297,-.1317,-.1297,-.1317,-.1269,-.1301,-.1269,-.1301,-.1241,-.1289,-.1241,-.1289,-.1219,-.1287,-.1219,-.1287,-.1219,-.1283,-.1219,-.1283,-.1221,-.1279,-.1221,-.1279,-.1225,-.1275,-.1225,-.1275,-.1227,-.1271,-.1227,-.1271,-.1223,-.1268,-.1223,-.1268,-.1217,-.1268,-.1217,-.1268,-.121,-.1268,-.121,-.1268,-.1204,-.1269,-.1204,-.1269,-.1186,-.1264,-.1186,-.1264,-.117,-.1257,-.117,-.1257,-.1161,-.1247,-.1161,-.1247,-.1164,-.1235,-.1164,-.1235,-.1161,-.1233,-.1161,-.1233,-.1158,-.1232,-.1158,-.1232,-.1155,-.1231,-.1155,-.1231,-.1151,-.1231,-.1151,-.1231,-.1096,-.1201,-.1096,-.1201,-.1011,-.1146,-.1011,-.1146,-.0926,-.1091,-.0926,-.1091,-.0871,-.1062,-.0871,-.1062,-.0897,-.1097,-.0897,-.1097,-.0941,-.1142,-.0941,-.1142,-.0989,-.1185,-.0989,-.1185,-.1024,-.1214,-.1024,-.1214,-.1173,-.134,-.1173,-.134,-.1313,-.1479,-.1313,-.1479,-.1431,-.1634,-.1431,-.1634,-.1513,-.1806,-.1513,-.1806,-.1539,-.1937,-.1539,-.1937,-.1553,-.2069,-.1553,-.2069,-.1554,-.2202,-.1554,-.2202,-.1536,-.2332,-.1536,-.2332,-.1513,-.2388,-.1513,-.2388,-.1475,-.2463,-.1475,-.2463,-.1433,-.2536,-.1433,-.2536,-.1396,-.2583,-.1396,-.2583,-.1392,-.2572,-.1392,-.2572,-.1393,-.2557,-.1393,-.2557,-.1395,-.2542,-.1395,-.2542,-.1398,-.2529,-.1398,-.2529,-.1413,-.2451,-.1413,-.2451,-.1427,-.2373,-.1427,-.2373,-.1438,-.2294,-.1438,-.2294,-.1445,-.2215,-.1445,-.2215,-.1443,-.2195,-.1443,-.2195,-.144,-.2174,-.144,-.2174,-.1442,-.216,-.1442,-.216,-.1452,-.2159,-.1452,-.2159,-.1457,-.2184,-.1457,-.2184,-.1459,-.2223,-.1459,-.2223,-.146,-.2262,-.146,-.2262,-.1462,-.2288,-.1462,-.2288,-.1472,-.2248,-.1472,-.2248,-.1474,-.2194,-.1474,-.2194,-.147,-.214,-.147,-.214,-.146,-.2098,-.146,-.2098,-.1452,-.2094,-.1452,-.2094,-.1451,-.2089,-.1451,-.2089,-.1452,-.2083,-.1452,-.2083,-.1457,-.2075,-.1457,-.2075,-.1461,-.2053,-.1461,-.2053,-.146,-.2032,-.146,-.2032,-.1454,-.2016,-.1454,-.2016,-.1437,-.201,-.1437,-.201,-.1437,-.1999,-.1437,-.1999,-.1443,-.1986,-.1443,-.1986,-.1447,-.1976,-.1447,-.1976,-.1443,-.1971,-.1443,-.1971,-.1431,-.195,-.1431,-.195,-.1421,-.1917,-.1421,-.1917,-.1412,-.1883,-.1412,-.1883,-.1406,-.1859,-.1406,-.1859,-.137,-.1773,-.137,-.1773,-.1323,-.169,-.1323,-.169,-.1268,-.1613,-.1268,-.1613,-.1206,-.1541,-.1206,-.1541,-.1123,-.1441,-.1123,-.1441,-.0999,-.1287,-.0999,-.1287,-.0872,-.1137,-.0872,-.1137,-.0781,-.1046,-.078,-.1051,-.0863,-.1199,-.0863,-.1199,-.0963,-.1338,-.0963,-.1338,-.1076,-.1468,-.1076,-.1468,-.1196,-.1591,-.1196,-.1591,-.1233,-.1638,-.1233,-.1638,-.1268,-.1687,-.1268,-.1687,-.1299,-.1738,-.1299,-.1738,-.1327,-.1791,-.1327,-.1791,-.1363,-.1917,-.1363,-.1917,-.1384,-.2047,-.1384,-.2047,-.139,-.2179,-.139,-.2179,-.1384,-.231,-.1384,-.231,-.135,-.2492,-.135,-.2492,-.1306,-.2673,-.1306,-.2673,-.125,-.2851,-.125,-.2851,-.1182,-.3024,-.1182,-.3024,-.1177,-.3034,-.1177,-.3034,-.1172,-.3047,-.1172,-.3047,-.1169,-.3059,-.1169,-.3059,-.1171,-.3069,-.1171,-.3069,-.1211,-.3008,-.1211,-.3008,-.1255,-.2909,-.1255,-.2909,-.1296,-.2808,-.1296,-.2808,-.1325,-.2739,-.1325,-.2739,-.1328,-.2735,-.1328,-.2735,-.1331,-.2731,-.1331,-.2731,-.1335,-.2728,-.1335,-.2728,-.134,-.2726,-.134,-.2726,-.1344,-.2741,-.1344,-.2741,-.1343,-.2763,-.1343,-.2763,-.134,-.2785,-.134,-.2785,-.1336,-.2802,-.1336,-.2802,-.1321,-.2869,-.1321,-.2869,-.13,-.2935,-.13,-.2935,-.1275,-.2999,-.1275,-.2999,-.1242,-.3059,-.1242,-.3059,-.1217,-.3093,-.1217,-.3093,-.1189,-.3125,-.1189,-.3125,-.116,-.3156,-.116,-.3156,-.1131,-.3187,-.1131,-.3187,-.1144,-.318,-.1144,-.318,-.1167,-.3168,-.1167,-.3168,-.1189,-.3156,-.1189,-.3156,-.1203,-.3149,-.1203,-.3149,-.1158,-.3253,-.1158,-.3253,-.1111,-.3357,-.1111,-.3357,-.1057,-.3457,-.1057,-.3457,-.0991,-.3548,-.0991,-.3548,-.0977,-.356,-.0977,-.356,-.0956,-.358,-.0956,-.358,-.0935,-.3599,-.0935,-.3599,-.0922,-.3613,-.0922,-.3613,-.096,-.3601,-.096,-.3601,-.0998,-.3567,-.0998,-.3567,-.1032,-.3524,-.1032,-.3524,-.1059,-.3488,-.1059,-.3488,-.1128,-.3371,-.1128,-.3371,-.1225,-.3195,-.1225,-.3195,-.1317,-.3015,-.1317,-.3015,-.137,-.2892,-.137,-.2892,-.1381,-.2837,-.1381,-.2837,-.1389,-.2781,-.1389,-.2781,-.1398,-.2726,-.1398,-.2726,-.141,-.2671,-.141,-.2671,-.1452,-.2581,-.1452,-.2581,-.1501,-.2495,-.1501,-.2495,-.1547,-.2408,-.1547,-.2408,-.1581,-.2316,-.1581,-.2316,-.1601,-.2439,-.1601,-.2439,-.1643,-.256,-.1643,-.256,-.1705,-.2673,-.1705,-.2673,-.1782,-.2775,-.1782,-.2775,-.1844,-.284,-.1844,-.284,-.1904,-.2907,-.1904,-.2907,-.1961,-.2977,-.1961,-.2977,-.2012,-.3051,-.2012,-.3051,-.2021,-.3069,-.2021,-.3069,-.2034,-.3097,-.2034,-.3097,-.2048,-.3124,-.2048,-.3124,-.2059,-.3141,-.2059,-.3141,-.2056,-.3115,-.2056,-.3115,-.2052,-.3088,-.2052,-.3088,-.2045,-.3062,-.2045,-.3062,-.2037,-.3036,-.2037,-.3036,-.1971,-.2926,-.1971,-.2926,-.189,-.2824,-.189,-.2824,-.1805,-.2724,-.1805,-.2724,-.1728,-.262,-.1728,-.262,-.1697,-.2562,-.1697,-.2562,-.167,-.2503,-.167,-.2503,-.165,-.2441,-.165,-.2441,-.1636,-.2378,-.1636,-.2378,-.1635,-.2287,-.1635,-.2287,-.164,-.2195,-.164,-.2195,-.1644,-.2104,-.1644,-.2104,-.1642,-.2013,-.1642,-.2013,-.1603,-.1863,-.1603,-.1863,-.1542,-.1718,-.1542,-.1718,-.1463,-.1581,-.1463,-.1581,-.1371,-.1453,-.1371,-.1453,-.1358,-.1438,-.1358,-.1438,-.1344,-.1423,-.1344,-.1423,-.133,-.1408,-.133,-.1408,-.1318,-.1392,-.1318,-.1392,-.1352,-.1398,-.1352,-.1398,-.1402,-.1413,-.1402,-.1413,-.1452,-.1429,-.1452,-.1429,-.1486,-.1441,-.1486,-.1441,-.1557,-.1454,-.1557,-.1454,-.1628,-.1461,-.1628,-.1461,-.17,-.1461,-.17,-.1461,-.1771,-.1454,-.1771,-.1454,-.1827,-.1437,-.1827,-.1437,-.1897,-.141,-.1897,-.141,-.1963,-.1376,-.1963,-.1376,-.2002,-.1339,-.2002,-.1339,-.1991,-.1333,-.1991,-.1333,-.1976,-.134,-.1976,-.134,-.1959,-.1351,-.1959,-.1351,-.1944,-.1362,-.1944,-.1362,-.1913,-.1375,-.1913,-.1375,-.1881,-.1386,-.1881,-.1386,-.1849,-.1395,-.1849,-.1395,-.1816,-.1402,.348,.0131,.3487,.0106,.3487,.0106,.3501,.0084,.3501,.0084,.352,.0065,.352,.0065,.3541,.005,.3541,.005,.3557,.0043,.3557,.0043,.3573,.0034,.3573,.0034,.3582,.0026,.3582,.0026,.3577,.0019,.3577,.0019,.3562,.0024,.3562,.0024,.3547,.0032,.3547,.0032,.3534,.0035,.3534,.0035,.3527,.0029,.3527,.0029,.3548,.0013,.3548,.0013,.3574,4e-4,.3574,4e-4,.3602,-0,.3602,-0,.363,-4e-4,.363,-4e-4,.3634,4e-4,.3634,4e-4,.3625,9e-4,.3625,9e-4,.3611,.0012,.3611,.0012,.3595,.0013,.3595,.0013,.3591,.0016,.3591,.0016,.3589,.0021,.3589,.0021,.3589,.0026,.3589,.0026,.3592,.0031,.3592,.0031,.3617,.0027,.3617,.0027,.3652,.0011,.3652,.0011,.3689,-6e-4,.3689,-6e-4,.3714,-.0014,.3714,-.0014,.3724,-.0012,.3724,-.0012,.3735,-.0014,.3735,-.0014,.3746,-.002,.3746,-.002,.3755,-.0027,.3755,-.0027,.375,-.0027,.375,-.0027,.3746,-.0027,.3746,-.0027,.3741,-.0026,.3741,-.0026,.3736,-.0026,.3736,-.0026,.3741,-.0039,.3741,-.0039,.3754,-.005,.3754,-.005,.3771,-.006,.3771,-.006,.3786,-.0069,.3786,-.0069,.3806,-.0087,.3806,-.0087,.3824,-.0109,.3824,-.0109,.3838,-.0134,.3838,-.0134,.385,-.0159,.385,-.0159,.381,-.0113,.381,-.0113,.3763,-.0074,.3763,-.0074,.3711,-.0041,.3711,-.0041,.3656,-.0015,.3656,-.0015,.3651,-.0014,.3651,-.0014,.3648,-.0014,.3648,-.0014,.3647,-.0015,.3647,-.0015,.3647,-.0018,.3647,-.0018,.3689,-.0049,.3689,-.0049,.3733,-.0077,.3733,-.0077,.3776,-.0106,.3776,-.0106,.3815,-.014,.3815,-.014,.382,-.0147,.382,-.0147,.3826,-.0155,.3826,-.0155,.3832,-.0162,.3832,-.0162,.384,-.0167,.384,-.0167,.3848,-.0169,.3848,-.0169,.3854,-.0174,.3854,-.0174,.3856,-.0181,.3856,-.0181,.3852,-.0188,.3852,-.0188,.3839,-.0184,.3839,-.0184,.3826,-.0173,.3826,-.0173,.3813,-.016,.3813,-.016,.3804,-.0148,.3804,-.0148,.3776,-.0123,.3776,-.0123,.3747,-.01,.3747,-.01,.3715,-.008,.3715,-.008,.3682,-.0063,.3682,-.0063,.3637,-.0043,.3637,-.0043,.3592,-.0022,.3592,-.0022,.3548,-0,.3548,-0,.3503,.002,.3503,.002,.3492,.0024,.3492,.0024,.3482,.0027,.3482,.0027,.3472,.0032,.3472,.0032,.3465,.0039,.3465,.0039,.3464,.0051,.3464,.0051,.3466,.0064,.3466,.0064,.3467,.0077,.3467,.0077,.3465,.0088,.3465,.0088,.3449,.0101,.3449,.0101,.3431,.0112,.3431,.0112,.3419,.0124,.3419,.0124,.342,.0138,.342,.0138,.3433,.0134,.3433,.0134,.3451,.0125,.3451,.0125,.3468,.0115,.3468,.0115,.348,.0108,.348,.0108,.3472,.0125,.3472,.0125,.3461,.0148,.3461,.0148,.3452,.0172,.3452,.0172,.3449,.019,.3449,.019,.3462,.0179,.3462,.0179,.3471,.0165,.3471,.0165,.3477,.0148,.3477,.0148,.348,.0131,-.0435,-.0702,-.0487,-.0794,-.0487,-.0794,-.0545,-.0884,-.0545,-.0884,-.0602,-.0973,-.0602,-.0973,-.0656,-.1065,-.0656,-.1065,-.0727,-.1234,-.0727,-.1234,-.0789,-.1406,-.0789,-.1406,-.085,-.1578,-.085,-.1578,-.092,-.1748,-.092,-.1748,-.0971,-.1849,-.0971,-.1849,-.1022,-.195,-.1022,-.195,-.1068,-.2052,-.1068,-.2052,-.1105,-.2158,-.1105,-.2158,-.1116,-.2236,-.1116,-.2236,-.1129,-.2358,-.1129,-.2358,-.1144,-.248,-.1144,-.248,-.116,-.2557,-.116,-.2557,-.1174,-.248,-.1174,-.248,-.1178,-.2371,-.1178,-.2371,-.1173,-.226,-.1173,-.226,-.1165,-.218,-.1165,-.218,-.1102,-.2001,-.1102,-.2001,-.1016,-.183,-.1016,-.183,-.0924,-.1661,-.0924,-.1661,-.0843,-.1488,-.0843,-.1488,-.0807,-.1368,-.0807,-.1368,-.0775,-.1247,-.0775,-.1247,-.0738,-.1129,-.0738,-.1129,-.0687,-.1016,-.0687,-.1016,-.0635,-.0938,-.0635,-.0938,-.0554,-.0823,-.0554,-.0823,-.047,-.0712,-.047,-.0712,-.0408,-.0641,-.0408,-.0641,-.0413,-.0655,-.0413,-.0655,-.0422,-.0675,-.0422,-.0675,-.0431,-.0694,-.0431,-.0694,-.0435,-.0702,.0517,-.0417,.0571,-.0591,.0571,-.0591,.0641,-.076,.0641,-.076,.0726,-.0922,.0726,-.0922,.0825,-.1077,.0825,-.1077,.0856,-.111,.0856,-.111,.0899,-.1153,.0899,-.1153,.0945,-.1192,.0945,-.1192,.0984,-.1213,.0984,-.1213,.0989,-.1208,.0989,-.1208,.0996,-.121,.0996,-.121,.1004,-.1215,.1004,-.1215,.1013,-.1221,.1013,-.1221,.106,-.1241,.106,-.1241,.1133,-.1268,.1133,-.1268,.1207,-.1292,.1207,-.1292,.1257,-.1306,.1257,-.1306,.1389,-.1322,.1389,-.1322,.1523,-.1327,.1523,-.1327,.1657,-.1323,.1657,-.1323,.179,-.1312,.179,-.1312,.1865,-.1301,.1865,-.1301,.1975,-.1286,.1975,-.1286,.2085,-.1274,.2085,-.1274,.2159,-.1275,.2159,-.1275,.2154,-.1278,.2154,-.1278,.2148,-.128,.2148,-.128,.2143,-.1281,.2143,-.1281,.2138,-.1283,.2138,-.1283,.1995,-.1313,.1995,-.1313,.185,-.1337,.185,-.1337,.1705,-.1354,.1705,-.1354,.1559,-.1363,.1559,-.1363,.1405,-.1352,.1405,-.1352,.1252,-.1326,.1252,-.1326,.1104,-.1284,.1104,-.1284,.0963,-.1224,.0963,-.1224,.0919,-.1194,.0919,-.1194,.0878,-.1158,.0878,-.1158,.0842,-.1118,.0842,-.1118,.0808,-.1076,.0808,-.1076,.0706,-.0925,.0706,-.0925,.0617,-.0766,.0617,-.0766,.0544,-.0599,.0544,-.0599,.0493,-.0425,.0493,-.0425,.0489,-.0405,.0489,-.0405,.0486,-.0385,.0486,-.0385,.0487,-.0365,.0487,-.0365,.0492,-.0346,.0492,-.0346,.0501,-.0359,.0501,-.0359,.0508,-.0379,.0508,-.0379,.0514,-.04,.0514,-.04,.0517,-.0417,.2027,.009,.2114,.0085,.2114,.0085,.2201,.0075,.2201,.0075,.2286,.0055,.2286,.0055,.2365,.0024,.2365,.0024,.2427,-.0031,.2427,-.0031,.2476,-.01,.2476,-.01,.2508,-.0178,.2508,-.0178,.252,-.0259,.252,-.0259,.2514,-.0305,.2514,-.0305,.2501,-.036,.2501,-.036,.2481,-.0411,.2481,-.0411,.2454,-.0444,.2454,-.0444,.2455,-.0433,.2455,-.0433,.2457,-.0422,.2457,-.0422,.2459,-.0411,.2459,-.0411,.2459,-.04,.2459,-.04,.2465,-.0395,.2465,-.0395,.2477,-.0388,.2477,-.0388,.2488,-.038,.2488,-.038,.2492,-.037,.2492,-.037,.2495,-.0325,.2495,-.0325,.2501,-.028,.2501,-.028,.2505,-.0236,.2505,-.0236,.2503,-.0191,.2503,-.0191,.248,-.0138,.248,-.0138,.2449,-.0088,.2449,-.0088,.2409,-.0045,.2409,-.0045,.2364,-.001,.2364,-.001,.2302,.0016,.2302,.0016,.2238,.0035,.2238,.0035,.2172,.0049,.2172,.0049,.2105,.0057,.2105,.0057,.2033,.0062,.2033,.0062,.196,.0069,.196,.0069,.1888,.0072,.1888,.0072,.1816,.0068,.1816,.0068,.1858,.0079,.1858,.0079,.192,.0086,.192,.0086,.1983,.0089,.1983,.0089,.2027,.009,-.044,-.0448,-.052,-.0572,-.052,-.0572,-.0659,-.0729,-.0659,-.0729,-.081,-.0879,-.081,-.0879,-.0923,-.0981,-.0923,-.0981,-.1011,-.1042,-.1011,-.1042,-.1104,-.1095,-.1104,-.1095,-.1202,-.114,-.1202,-.114,-.1302,-.1178,-.1302,-.1178,-.1311,-.118,-.1311,-.118,-.132,-.1181,-.132,-.1181,-.1329,-.1182,-.1329,-.1182,-.1337,-.1181,-.1337,-.1181,-.1352,-.1183,-.1352,-.1183,-.1366,-.1188,-.1366,-.1188,-.1379,-.1194,-.1379,-.1194,-.1393,-.12,-.1393,-.12,-.1448,-.122,-.1448,-.122,-.1505,-.1234,-.1505,-.1234,-.1563,-.1242,-.1563,-.1242,-.1621,-.1242,-.1621,-.1242,-.1642,-.1238,-.1642,-.1238,-.1662,-.1231,-.1662,-.1231,-.1682,-.1224,-.1682,-.1224,-.1702,-.1216,-.1702,-.1216,-.1718,-.1209,-.1718,-.1209,-.1738,-.1199,-.1738,-.1199,-.1757,-.1187,-.1757,-.1187,-.1767,-.1174,-.1767,-.1174,-.1756,-.1174,-.1756,-.1174,-.1741,-.1178,-.1741,-.1178,-.1726,-.1184,-.1726,-.1184,-.1715,-.1189,-.1715,-.1189,-.1646,-.1198,-.1646,-.1198,-.1576,-.1198,-.1576,-.1198,-.1506,-.1189,-.1506,-.1189,-.1437,-.1172,-.1437,-.1172,-.1519,-.1175,-.1519,-.1175,-.1601,-.1165,-.1601,-.1165,-.1679,-.1142,-.1679,-.1142,-.1749,-.1104,-.1749,-.1104,-.1719,-.1113,-.1719,-.1113,-.169,-.1122,-.169,-.1122,-.166,-.113,-.166,-.113,-.1629,-.1137,-.1629,-.1137,-.1524,-.1133,-.1524,-.1133,-.1419,-.1103,-.1419,-.1103,-.1322,-.1051,-.1322,-.1051,-.124,-.0983,-.124,-.0983,-.1236,-.0977,-.1236,-.0977,-.1232,-.0972,-.1232,-.0972,-.1227,-.0968,-.1227,-.0968,-.1221,-.0966,-.1221,-.0966,-.1239,-.0996,-.1239,-.0996,-.127,-.104,-.127,-.104,-.1302,-.1083,-.1302,-.1083,-.1323,-.1112,-.1323,-.1112,-.131,-.1106,-.131,-.1106,-.1297,-.11,-.1297,-.11,-.1285,-.1094,-.1285,-.1094,-.1272,-.1088,-.1272,-.1088,-.1216,-.1049,-.1216,-.1049,-.1163,-.1006,-.1163,-.1006,-.111,-.0962,-.111,-.0962,-.1055,-.0923,-.1055,-.0923,-.1055,-.0924,-.1055,-.0924,-.1056,-.0926,-.1056,-.0926,-.1056,-.0927,-.1056,-.0927,-.1057,-.0929,-.1057,-.0929,-.109,-.0962,-.109,-.0962,-.1144,-.1015,-.1144,-.1015,-.1198,-.1068,-.1198,-.1068,-.123,-.1102,-.123,-.1102,-.1225,-.1102,-.1225,-.1102,-.122,-.1101,-.122,-.1101,-.1215,-.1099,-.1215,-.1099,-.121,-.1097,-.121,-.1097,-.1102,-.1033,-.1102,-.1033,-.0998,-.0962,-.0998,-.0962,-.09,-.0884,-.09,-.0884,-.0808,-.08,-.0808,-.08,-.0742,-.0732,-.0742,-.0732,-.0639,-.0622,-.0639,-.0622,-.0535,-.0514,-.0535,-.0514,-.0467,-.0448,-.0467,-.0448,-.0468,-.0456,-.0468,-.0456,-.0468,-.0462,-.0468,-.0462,-.0466,-.0466,-.0466,-.0466,-.046,-.0467,-.046,-.0467,-.0456,-.0456,-.0456,-.0456,-.0453,-.0441,-.0453,-.0441,-.0449,-.0426,-.0449,-.0426,-.0443,-.0419,-.0443,-.0419,-.0441,-.0425,-.0441,-.0425,-.044,-.0435,-.044,-.0435,-.044,-.0444,-.044,-.0444,-.044,-.0448,.1658,.0272,.1661,.0277,.1661,.0277,.1664,.0282,.1664,.0282,.1667,.0284,.1667,.0284,.1667,.0281,.1667,.0281,.1661,.0253,.1661,.0253,.167,.023,.167,.023,.169,.0211,.169,.0211,.1718,.0196,.1718,.0196,.1726,.0196,.1726,.0196,.1732,.0199,.1732,.0199,.1737,.0205,.1737,.0205,.1742,.0211,.1742,.0211,.1746,.0206,.1746,.0206,.1751,.0197,.1751,.0197,.1758,.0193,.1758,.0193,.1768,.0199,.1768,.0199,.1781,.0202,.1781,.0202,.1793,.0198,.1793,.0198,.1801,.0188,.1801,.0188,.1806,.0173,.1806,.0173,.1823,.0183,.1823,.0183,.1839,.0208,.1839,.0208,.1853,.0237,.1853,.0237,.1866,.0258,.1866,.0258,.1872,.0259,.1872,.0259,.1873,.0252,.1873,.0252,.187,.0241,.187,.0241,.1866,.023,.1866,.023,.1851,.0199,.1851,.0199,.1842,.0174,.1842,.0174,.184,.0165,.184,.0165,.1849,.0182,.1849,.0182,.1857,.0184,.1857,.0184,.1865,.0179,.1865,.0179,.1872,.0172,.1872,.0172,.1877,.0167,.1877,.0167,.1888,.0185,.1888,.0185,.1901,.0213,.1901,.0213,.1915,.0239,.1915,.0239,.1928,.0253,.1928,.0253,.1931,.0247,.1931,.0247,.1933,.0236,.1933,.0236,.1937,.0226,.1937,.0226,.1943,.0222,.1943,.0222,.1949,.0213,.1949,.0213,.1952,.0202,.1952,.0202,.1952,.0189,.1952,.0189,.1954,.0178,.1954,.0178,.196,.0171,.196,.0171,.1967,.0172,.1967,.0172,.1972,.0177,.1972,.0177,.1973,.0187,.1973,.0187,.1983,.0203,.1983,.0203,.1996,.0217,.1996,.0217,.201,.023,.201,.023,.2019,.0246,.2019,.0246,.202,.0253,.202,.0253,.2021,.026,.2021,.026,.2023,.0267,.2023,.0267,.2026,.0273,.2026,.0273,.2039,.0273,.2039,.0273,.2047,.0272,.2047,.0272,.2052,.0276,.2052,.0276,.2053,.0286,.2053,.0286,.2065,.0305,.2065,.0305,.2085,.0318,.2085,.0318,.2109,.033,.2109,.033,.2131,.0342,.2131,.0342,.2147,.0348,.2147,.0348,.2168,.0343,.2168,.0343,.2189,.0333,.2189,.0333,.2207,.0323,.2207,.0323,.2199,.0332,.2199,.0332,.2188,.0343,.2188,.0343,.2177,.0355,.2177,.0355,.2172,.0365,.2172,.0365,.2197,.0356,.2197,.0356,.2216,.0349,.2216,.0349,.2226,.0349,.2226,.0349,.222,.0362,.222,.0362,.2248,.0348,.2248,.0348,.229,.0323,.229,.0323,.2331,.0297,.2331,.0297,.2358,.028,.2358,.028,.2374,.0267,.2374,.0267,.2393,.0254,.2393,.0254,.2412,.0246,.2412,.0246,.2429,.0249,.2429,.0249,.2477,.0172,.2477,.0172,.2553,.0051,.2553,.0051,.263,-.0068,.263,-.0068,.2683,-.0142,.2683,-.0142,.27,-.0156,.27,-.0156,.2719,-.0167,.2719,-.0167,.2738,-.0178,.2738,-.0178,.2757,-.019,.2757,-.019,.2747,-.019,.2747,-.019,.2734,-.0187,.2734,-.0187,.2721,-.0182,.2721,-.0182,.2711,-.0177,.2711,-.0177,.2666,-.0141,.2666,-.0141,.2629,-.0095,.2629,-.0095,.2598,-.0045,.2598,-.0045,.2569,7e-4,.2569,7e-4,.2517,.0081,.2517,.0081,.2456,.015,.2456,.015,.2384,.0202,.2384,.0202,.2302,.0227,.2302,.0227,.2201,.0213,.2201,.0213,.2102,.0185,.2102,.0185,.2003,.0155,.2003,.0155,.1902,.0134,.1902,.0134,.1818,.0142,.1818,.0142,.1734,.0169,.1734,.0169,.166,.0213,.166,.0213,.1604,.0274,.1604,.0274,.16,.0285,.16,.0285,.1596,.0295,.1596,.0295,.1595,.0301,.1595,.0301,.1601,.0301,.1601,.0301,.1611,.029,.1611,.029,.1622,.0277,.1622,.0277,.1634,.0265,.1634,.0265,.1646,.0261,.1646,.0261,.1648,.0263,.1648,.0263,.1652,.0267,.1652,.0267,.1656,.0271,.1656,.0271,.1658,.0272,-.0606,-.0164,-.0692,-.0284,-.0692,-.0284,-.0834,-.0419,-.0834,-.0419,-.0991,-.054,-.0991,-.054,-.1121,-.0621,-.1121,-.0621,-.1182,-.0645,-.1182,-.0645,-.1256,-.0667,-.1256,-.0667,-.1327,-.0674,-.1327,-.0674,-.1381,-.0656,-.1381,-.0656,-.137,-.065,-.137,-.065,-.1354,-.0649,-.1354,-.0649,-.1336,-.065,-.1336,-.065,-.1322,-.065,-.1322,-.065,-.1173,-.0602,-.1173,-.0602,-.1034,-.0525,-.1034,-.0525,-.0903,-.043,-.0903,-.043,-.0781,-.0326,-.0781,-.0326,-.0746,-.0291,-.0746,-.0291,-.0693,-.0236,-.0693,-.0236,-.0639,-.0182,-.0639,-.0182,-.0602,-.015,-.0602,-.015,-.0603,-.0153,-.0603,-.0153,-.0604,-.0158,-.0604,-.0158,-.0606,-.0162,-.0606,-.0162,-.0606,-.0164,.172,.0495,.1764,.0469,.1764,.0469,.1812,.0449,.1812,.0449,.1863,.0438,.1863,.0438,.1915,.0434,.1915,.0434,.1977,.045,.1977,.045,.2057,.0477,.2057,.0477,.2134,.0494,.2134,.0494,.2187,.0485,.2187,.0485,.2148,.0452,.2148,.0452,.2087,.0423,.2087,.0423,.2022,.04,.2022,.04,.197,.0387,.197,.0387,.1875,.0389,.1875,.0389,.1774,.0413,.1774,.0413,.1687,.0457,.1687,.0457,.1634,.0524,.1634,.0524,.1652,.0524,.1652,.0524,.1681,.0514,.1681,.0514,.1708,.0501,.1708,.0501,.172,.0495,-.0697,-.0159,-.073,-.0192,-.073,-.0192,-.0763,-.0226,-.0763,-.0226,-.0795,-.0261,-.0795,-.0261,-.0826,-.0296,-.0826,-.0296,-.0909,-.0365,-.0909,-.0365,-.1024,-.0439,-.1024,-.0439,-.1144,-.0498,-.1144,-.0498,-.1245,-.052,-.1245,-.052,-.1297,-.0514,-.1297,-.0514,-.1356,-.0503,-.1356,-.0503,-.1407,-.0482,-.1407,-.0482,-.1435,-.0448,-.1435,-.0448,-.1399,-.0457,-.1399,-.0457,-.1363,-.0468,-.1363,-.0468,-.1327,-.0476,-.1327,-.0476,-.1291,-.0478,-.1291,-.0478,-.1188,-.0455,-.1188,-.0455,-.1088,-.0416,-.1088,-.0416,-.0993,-.0365,-.0993,-.0365,-.0905,-.0305,-.0905,-.0305,-.0854,-.026,-.0854,-.026,-.0774,-.0194,-.0774,-.0194,-.0693,-.013,-.0693,-.013,-.0638,-.009,-.0638,-.009,-.0649,-.0106,-.0649,-.0106,-.0669,-.0129,-.0669,-.0129,-.0688,-.015,-.0688,-.015,-.0697,-.0159,-.0308,.0022,-.0374,-.011,-.0374,-.011,-.0458,-.0233,-.0458,-.0233,-.0551,-.0351,-.0551,-.0351,-.0647,-.0466,-.0647,-.0466,-.085,-.0659,-.085,-.0659,-.11,-.0841,-.11,-.0841,-.1363,-.0955,-.1363,-.0955,-.1608,-.0941,-.1608,-.0941,-.1617,-.0937,-.1617,-.0937,-.1626,-.0932,-.1626,-.0932,-.1633,-.0926,-.1633,-.0926,-.1636,-.0918,-.1636,-.0918,-.1618,-.0917,-.1618,-.0917,-.1592,-.0921,-.1592,-.0921,-.1566,-.0926,-.1566,-.0926,-.1547,-.093,-.1547,-.093,-.1408,-.0919,-.1408,-.0919,-.1271,-.0874,-.1271,-.0874,-.1141,-.0804,-.1141,-.0804,-.1023,-.0721,-.1023,-.0721,-.1005,-.0703,-.1005,-.0703,-.0995,-.0691,-.0995,-.0691,-.0997,-.0686,-.0997,-.0686,-.1013,-.0694,-.1013,-.0694,-.1113,-.0742,-.1113,-.0742,-.1236,-.0789,-.1236,-.0789,-.1359,-.0813,-.1359,-.0813,-.1454,-.0794,-.1454,-.0794,-.1438,-.0789,-.1438,-.0789,-.1412,-.0786,-.1412,-.0786,-.1386,-.0783,-.1386,-.0783,-.1368,-.078,-.1368,-.078,-.1249,-.074,-.1249,-.074,-.1134,-.0689,-.1134,-.0689,-.1021,-.0631,-.1021,-.0631,-.091,-.057,-.091,-.057,-.0888,-.0557,-.0888,-.0557,-.0854,-.0537,-.0854,-.0537,-.0821,-.0518,-.0821,-.0518,-.0798,-.0508,-.0798,-.0508,-.0812,-.0531,-.0812,-.0531,-.0839,-.0563,-.0839,-.0563,-.0867,-.0594,-.0867,-.0594,-.0885,-.0616,-.0885,-.0616,-.0791,-.0537,-.0791,-.0537,-.0665,-.0407,-.0665,-.0407,-.0543,-.0272,-.0543,-.0272,-.0462,-.0179,-.0462,-.0179,-.0414,-.0121,-.0414,-.0121,-.037,-.006,-.037,-.006,-.0332,4e-4,-.0332,4e-4,-.0302,.0071,-.0302,.0071,-.0299,.008,-.0299,.008,-.0294,.0091,-.0294,.0091,-.0288,.0101,-.0288,.0101,-.0282,.0108,-.0282,.0108,-.0286,.0089,-.0286,.0089,-.0295,.006,-.0295,.006,-.0304,.0034,-.0304,.0034,-.0308,.0022,-.0453,.0134,-.0615,.0035,-.0615,.0035,-.0773,-.0071,-.0773,-.0071,-.0927,-.0182,-.0927,-.0182,-.1078,-.0298,-.1078,-.0298,-.109,-.031,-.109,-.031,-.1099,-.032,-.1099,-.032,-.1101,-.0326,-.1101,-.0326,-.1092,-.0325,-.1092,-.0325,-.1064,-.031,-.1064,-.031,-.1038,-.0293,-.1038,-.0293,-.1012,-.0275,-.1012,-.0275,-.0986,-.0256,-.0986,-.0256,-.0915,-.0206,-.0915,-.0206,-.0841,-.016,-.0841,-.016,-.0764,-.0117,-.0764,-.0117,-.0687,-.0077,-.0687,-.0077,-.0678,-.0073,-.0678,-.0073,-.067,-.0069,-.067,-.0069,-.0664,-.0068,-.0664,-.0068,-.0662,-.0073,-.0662,-.0073,-.0714,-.0117,-.0714,-.0117,-.0796,-.0181,-.0796,-.0181,-.088,-.0243,-.088,-.0243,-.0935,-.0283,-.0935,-.0283,-.0963,-.0304,-.0963,-.0304,-.1008,-.0338,-.1008,-.0338,-.1053,-.0372,-.1053,-.0372,-.1082,-.0392,-.1082,-.0392,-.1121,-.041,-.1121,-.041,-.1162,-.0425,-.1162,-.0425,-.1203,-.0436,-.1203,-.0436,-.1246,-.0442,-.1246,-.0442,-.1267,-.044,-.1267,-.044,-.1289,-.0436,-.1289,-.0436,-.1311,-.0432,-.1311,-.0432,-.1332,-.0427,-.1332,-.0427,-.128,-.0422,-.128,-.0422,-.1228,-.0415,-.1228,-.0415,-.1177,-.0404,-.1177,-.0404,-.113,-.0383,-.113,-.0383,-.1121,-.0377,-.1121,-.0377,-.1106,-.0366,-.1106,-.0366,-.1091,-.0355,-.1091,-.0355,-.1082,-.0349,-.1082,-.0349,-.1117,-.0362,-.1117,-.0362,-.1167,-.0379,-.1167,-.0379,-.1216,-.0394,-.1216,-.0394,-.1252,-.0398,-.1252,-.0398,-.1262,-.0394,-.1262,-.0394,-.1271,-.0389,-.1271,-.0389,-.128,-.0385,-.128,-.0385,-.129,-.0382,-.129,-.0382,-.1306,-.0383,-.1306,-.0383,-.1321,-.0381,-.1321,-.0381,-.1336,-.0376,-.1336,-.0376,-.1349,-.0368,-.1349,-.0368,-.1339,-.0367,-.1339,-.0367,-.1323,-.0366,-.1323,-.0366,-.1307,-.0365,-.1307,-.0365,-.1297,-.0365,-.1297,-.0365,-.1265,-.0358,-.1265,-.0358,-.1233,-.0347,-.1233,-.0347,-.1203,-.0333,-.1203,-.0333,-.1173,-.0317,-.1173,-.0317,-.1114,-.0277,-.1114,-.0277,-.1032,-.0215,-.1032,-.0215,-.0954,-.015,-.0954,-.015,-.0906,-.0098,-.0906,-.0098,-.0852,-.0055,-.0852,-.0055,-.0766,-1e-4,-.0766,-1e-4,-.0677,.005,-.0677,.005,-.0615,.0083,-.0615,.0083,-.0566,.0104,-.0566,.0104,-.0516,.0123,-.0516,.0123,-.0465,.014,-.0465,.014,-.0414,.0155,-.0414,.0155,-.0422,.0151,-.0422,.0151,-.0434,.0144,-.0434,.0144,-.0446,.0138,-.0446,.0138,-.0453,.0134,.2078,.0794,.2174,.0717,.2174,.0717,.2254,.0619,.2254,.0619,.2331,.0517,.2331,.0517,.2418,.0425,.2418,.0425,.2431,.0414,.2431,.0414,.2444,.0402,.2444,.0402,.245,.0391,.245,.0391,.2444,.0381,.2444,.0381,.2366,.0446,.2366,.0446,.2257,.056,.2257,.056,.215,.0677,.215,.0677,.2076,.0748,.2076,.0748,.2051,.0765,.2051,.0765,.2023,.0785,.2023,.0785,.1999,.0798,.1999,.0798,.1986,.0797,.1986,.0797,.1956,.0782,.1956,.0782,.191,.0767,.191,.0767,.1863,.0753,.1863,.0753,.1831,.0743,.1831,.0743,.1796,.0725,.1796,.0725,.1742,.0695,.1742,.0695,.1688,.0666,.1688,.0666,.1651,.0651,.1651,.0651,.1652,.066,.1652,.066,.1659,.067,.1659,.067,.1667,.0679,.1667,.0679,.1674,.0687,.1674,.0687,.1723,.073,.1723,.073,.1779,.0765,.1779,.0765,.184,.079,.184,.079,.1903,.0805,.1903,.0805,.1916,.0806,.1916,.0806,.1935,.0806,.1935,.0806,.1953,.0808,.1953,.0808,.1966,.081,.1966,.081,.1966,.0815,.1966,.0815,.1965,.0821,.1965,.0821,.1966,.0827,.1966,.0827,.1972,.0831,.1972,.0831,.2,.0826,.2,.0826,.2026,.0817,.2026,.0817,.2052,.0806,.2052,.0806,.2078,.0794,.0464,.0416,.0498,.043,.0498,.043,.0545,.0444,.0545,.0444,.0593,.0455,.0593,.0455,.0629,.0462,.0629,.0462,.0581,.0426,.0581,.0426,.0509,.0384,.0509,.0384,.0434,.0347,.0434,.0347,.0377,.0327,.0377,.0327,.0326,.0322,.0326,.0322,.026,.0319,.026,.0319,.0197,.0323,.0197,.0323,.0153,.0339,.0153,.0339,.019,.0366,.019,.0366,.0251,.0373,.0251,.0373,.0319,.0369,.0319,.0369,.0376,.0367,.0376,.0367,.0392,.0376,.0392,.0376,.0422,.0393,.0422,.0393,.0451,.0409,.0451,.0409,.0464,.0416,-.0588,.0284,-.0581,.0284,-.0581,.0284,-.057,.0284,-.057,.0284,-.056,.0285,-.056,.0285,-.0553,.0285,-.0553,.0285,-.0594,.0266,-.0594,.0266,-.0645,.0242,-.0645,.0242,-.069,.0213,-.069,.0213,-.0715,.0181,-.0715,.0181,-.0795,.013,-.0795,.013,-.088,.0087,-.088,.0087,-.0964,.0042,-.0964,.0042,-.1041,-.0013,-.1041,-.0013,-.1045,-.0018,-.1045,-.0018,-.1049,-.0023,-.1049,-.0023,-.1051,-.0028,-.1051,-.0028,-.105,-.0033,-.105,-.0033,-.103,-.0027,-.103,-.0027,-.1004,-.0014,-.1004,-.0014,-.0979,2e-4,-.0979,2e-4,-.0961,.0013,-.0961,.0013,-.0893,.0058,-.0893,.0058,-.0824,.0101,-.0824,.0101,-.0754,.0142,-.0754,.0142,-.0682,.0178,-.0682,.0178,-.0594,.0211,-.0594,.0211,-.0475,.0246,-.0475,.0246,-.0357,.0269,-.0357,.0269,-.0268,.0264,-.0268,.0261,-.0287,.0252,-.0287,.0252,-.0315,.0242,-.0315,.0242,-.0344,.0233,-.0344,.0233,-.0364,.0228,-.0364,.0228,-.0518,.017,-.0518,.017,-.0753,.0074,-.0753,.0074,-.0985,-.0026,-.0985,-.0026,-.1135,-.0098,-.1135,-.0098,-.1082,-.0037,-.1082,-.0037,-.1024,.0019,-.1024,.0019,-.0963,.0071,-.0963,.0071,-.0898,.0119,-.0898,.0119,-.0879,.0131,-.0879,.0131,-.085,.0151,-.085,.0151,-.0821,.017,-.0821,.017,-.0803,.0185,-.0803,.0185,-.0854,.0178,-.0854,.0178,-.0928,.0156,-.0928,.0156,-.1001,.0131,-.1001,.0131,-.1052,.0116,-.1052,.0116,-.1051,.0119,-.1051,.0119,-.1049,.0122,-.1049,.0122,-.1046,.0124,-.1046,.0124,-.1043,.0126,-.1043,.0126,-.0948,.0178,-.0948,.0178,-.0846,.0218,-.0846,.0218,-.0741,.025,-.0741,.025,-.0636,.0276,-.0636,.0276,-.0625,.0278,-.0625,.0278,-.0609,.028,-.0609,.028,-.0594,.0283,-.0594,.0283,-.0588,.0284,.2528,.1236,.2562,.1188,.2562,.1188,.2588,.1135,.2588,.1135,.2607,.1079,.2607,.1079,.262,.1022,.262,.1022,.2619,.0972,.2619,.0972,.2614,.0922,.2614,.0922,.2611,.0872,.2611,.0872,.262,.0825,.262,.0825,.2671,.0745,.2671,.0745,.2735,.0673,.2735,.0673,.2806,.0607,.2806,.0607,.2879,.0543,.2879,.0543,.2947,.0493,.2947,.0493,.3017,.0446,.3017,.0446,.3086,.0398,.3086,.0398,.3154,.0348,.3154,.0348,.3172,.0333,.3172,.0333,.3192,.0319,.3192,.0319,.3213,.0308,.3213,.0308,.3236,.0304,.3236,.0304,.325,.0296,.325,.0296,.3263,.0285,.3263,.0285,.3276,.0274,.3276,.0274,.329,.0267,.329,.0267,.3297,.0257,.3297,.0257,.3301,.0246,.3301,.0246,.3306,.0234,.3306,.0234,.3312,.0225,.3312,.0225,.3321,.0222,.3321,.0222,.333,.0222,.333,.0222,.3341,.0223,.3341,.0223,.335,.0222,.335,.0222,.3352,.0217,.3352,.0217,.3353,.0212,.3353,.0212,.3354,.0206,.3354,.0206,.3357,.0201,.3357,.0201,.3365,.0203,.3365,.0203,.3373,.0205,.3373,.0205,.338,.0203,.338,.0203,.3385,.0195,.3385,.0195,.3393,.0179,.3393,.0179,.3401,.0164,.3401,.0164,.3403,.0153,.3403,.0153,.3393,.0148,.3393,.0148,.3366,.0158,.3366,.0158,.3342,.0174,.3342,.0174,.3319,.0192,.3319,.0192,.3296,.021,.3296,.021,.3236,.025,.3236,.025,.3142,.0316,.3142,.0316,.3049,.0382,.3049,.0382,.2991,.0423,.2991,.0423,.2892,.0498,.2892,.0498,.2765,.0603,.2765,.0603,.2651,.0717,.2651,.0717,.2589,.0817,.2589,.0817,.2588,.0851,.2588,.0851,.2591,.0885,.2591,.0885,.2596,.0919,.2596,.0919,.26,.0953,.26,.0953,.2598,.1004,.2598,.1004,.2588,.1055,.2588,.1055,.257,.1103,.257,.1103,.254,.1142,.254,.1142,.2534,.1148,.2534,.1148,.2529,.1154,.2529,.1154,.2525,.1161,.2525,.1161,.2522,.1169,.2522,.1169,.2481,.1225,.2481,.1225,.243,.1274,.243,.1274,.2376,.132,.2376,.132,.2325,.1369,.2325,.1372,.2372,.1351,.2372,.1351,.2432,.1312,.2432,.1312,.249,.1269,.249,.1269,.2528,.1236,.1719,.1218,.1743,.1212,.1743,.1212,.1766,.1205,.1766,.1205,.1788,.1195,.1788,.1195,.181,.1184,.181,.1184,.1838,.116,.1838,.116,.1881,.1123,.1881,.1123,.1925,.1087,.1925,.1087,.1955,.1067,.1957,.1069,.1943,.1092,.1943,.1092,.1919,.1125,.1919,.1125,.1894,.1157,.1894,.1157,.1877,.1178,.1877,.1178,.1877,.1188,.1877,.1188,.1892,.1179,.1892,.1179,.1915,.1159,.1915,.1159,.1937,.1139,.1937,.1139,.1964,.1117,.1964,.1117,.1991,.1096,.1991,.1096,.2019,.1077,.2019,.1077,.2049,.1061,.2049,.1061,.2041,.1074,.2041,.1074,.2026,.1091,.2026,.1091,.2013,.1109,.2013,.1109,.2007,.1122,.2007,.1122,.2024,.111,.2024,.111,.2046,.1089,.2046,.1089,.2068,.1068,.2068,.1068,.2085,.1058,.2085,.1058,.207,.1084,.207,.1084,.2041,.1116,.2041,.1116,.201,.1146,.201,.1146,.1987,.1168,.1989,.117,.2021,.115,.2021,.115,.206,.1113,.206,.1113,.2098,.1074,.2098,.1074,.2125,.1046,.2125,.1046,.2132,.1039,.2132,.1039,.2139,.1031,.2139,.1031,.2145,.1028,.2145,.1028,.2147,.1032,.2147,.1032,.2124,.1061,.2124,.1061,.2085,.1107,.2085,.1107,.2046,.1153,.2046,.1153,.2022,.1183,.2022,.1183,.2058,.1164,.2058,.1164,.2099,.1124,.2099,.1124,.2138,.1078,.2138,.1078,.2168,.1045,.2168,.1045,.2267,.0917,.2267,.0917,.2342,.0768,.2342,.0768,.2421,.0624,.2421,.0624,.2532,.0511,.2532,.0511,.2553,.0502,.2553,.0502,.2575,.0495,.2575,.0495,.2597,.0489,.2597,.0489,.2619,.0484,.2619,.0484,.2653,.047,.2653,.047,.2685,.0453,.2685,.0453,.2716,.0433,.2716,.0433,.2744,.0411,.2744,.0411,.2752,.0403,.2752,.0403,.2761,.0394,.2761,.0394,.277,.0387,.277,.0387,.2779,.0384,.2779,.0384,.276,.0412,.276,.0412,.2726,.0448,.2726,.0448,.269,.0483,.269,.0483,.2667,.0508,.2667,.0508,.266,.0516,.266,.0516,.2652,.0525,.2652,.0525,.2643,.0531,.2643,.0531,.2634,.0533,.2634,.0533,.2617,.0559,.2617,.0559,.2597,.06,.2597,.06,.2579,.0642,.2579,.0642,.2567,.0672,.2571,.0672,.2601,.0633,.2601,.0633,.2648,.0569,.2648,.0569,.2694,.0505,.2694,.0505,.2724,.0465,.2724,.0465,.2737,.045,.2737,.045,.2756,.0428,.2756,.0428,.2775,.0404,.2775,.0404,.2786,.0388,.2786,.0388,.2789,.0377,.2789,.0377,.2799,.0366,.2799,.0366,.2806,.0356,.2806,.0356,.2807,.0345,.2807,.0345,.2796,.0346,.2796,.0346,.2786,.0352,.2786,.0352,.2776,.0359,.2776,.0359,.2765,.0364,.2765,.0364,.2758,.0361,.2758,.0361,.2752,.0355,.2752,.0355,.2747,.0349,.2747,.0349,.274,.0343,.274,.0343,.2731,.0348,.2731,.0348,.2722,.0357,.2722,.0357,.2713,.0368,.2713,.0368,.2707,.0377,.2707,.0377,.2681,.04,.2681,.04,.2653,.0419,.2653,.0419,.2622,.0435,.2622,.0435,.259,.0446,.259,.0446,.2581,.0446,.2581,.0446,.2568,.0446,.2568,.0446,.2555,.0446,.2555,.0446,.2546,.0446,.2546,.0446,.2555,.0454,.2555,.0454,.2567,.046,.2567,.046,.2576,.0467,.2576,.0467,.2576,.0474,.2576,.0474,.2539,.0466,.2539,.0466,.2501,.0458,.2501,.0458,.2478,.0456,.2478,.0456,.2482,.0469,.2482,.0469,.2489,.0473,.2489,.0473,.2496,.0476,.2496,.0476,.2502,.048,.2502,.048,.2506,.0486,.2506,.0486,.2494,.0501,.2494,.0501,.2475,.051,.2475,.051,.2457,.052,.2457,.052,.2448,.0535,.2448,.0535,.2438,.0541,.2438,.0541,.2428,.0538,.2428,.0538,.242,.0527,.242,.0527,.2413,.0514,.2413,.0514,.2407,.0524,.2407,.0524,.2409,.0538,.2409,.0538,.2413,.0554,.2413,.0554,.2417,.0568,.2417,.0568,.2409,.0564,.2409,.0564,.2401,.0559,.2401,.0559,.2394,.0555,.2394,.0555,.2389,.0557,.2389,.0557,.2394,.0566,.2394,.0566,.2398,.0575,.2398,.0575,.24,.0585,.24,.0585,.2399,.0594,.2399,.0594,.2392,.0593,.2392,.0593,.2385,.0584,.2385,.0584,.2377,.0575,.2377,.0575,.237,.0569,.237,.0569,.2364,.0582,.2364,.0582,.2365,.0599,.2365,.0599,.2367,.0617,.2367,.0617,.2364,.0632,.2364,.0632,.2338,.0635,.2338,.0635,.2324,.0637,.2324,.0637,.2325,.0642,.2325,.0642,.2342,.0655,.2342,.0655,.2344,.0664,.2344,.0664,.2342,.0674,.2342,.0674,.2339,.0683,.2339,.0683,.2335,.0693,.2335,.0693,.2311,.0751,.2311,.0751,.2286,.0808,.2286,.0808,.2256,.0863,.2256,.0863,.2219,.0913,.2219,.0913,.2184,.0939,.2184,.0939,.2146,.096,.2146,.096,.2104,.0975,.2104,.0975,.2062,.0985,.2062,.0985,.1967,.0982,.1967,.0982,.1872,.0965,.1872,.0965,.1778,.0943,.1778,.0943,.1684,.0922,.1684,.0922,.166,.0918,.166,.0918,.1642,.0914,.1642,.0914,.1635,.0907,.1635,.0907,.1644,.0895,.1644,.0895,.1689,.0888,.1689,.0888,.1736,.0895,.1736,.0895,.1784,.0903,.1784,.0903,.1831,.0901,.1831,.0901,.1837,.0899,.1837,.0899,.1845,.0904,.1845,.0904,.1854,.0912,.1854,.0912,.1863,.0918,.1863,.0918,.1882,.0919,.1882,.0919,.1908,.0926,.1908,.0926,.1933,.093,.1933,.093,.195,.0927,.195,.0927,.1954,.0919,.1954,.0919,.1957,.091,.1957,.091,.1959,.09,.1959,.09,.1959,.089,.1959,.089,.1944,.0879,.1944,.0879,.1919,.087,.1919,.087,.1893,.0862,.1893,.0862,.1873,.0857,.1873,.0857,.1819,.0836,.1819,.0836,.1765,.0812,.1765,.0812,.1713,.0786,.1713,.0786,.1662,.0759,.1662,.0759,.1613,.0732,.1613,.0732,.1559,.071,.1559,.071,.1505,.0702,.1505,.0702,.1457,.0715,.1457,.0715,.1472,.0725,.1472,.0725,.1493,.0731,.1493,.0731,.151,.0739,.151,.0739,.1514,.075,.1514,.075,.1523,.0759,.1523,.0759,.154,.0764,.154,.0764,.156,.0767,.156,.0767,.1576,.0771,.1576,.0771,.1554,.0775,.1554,.0775,.1532,.0778,.1532,.0778,.1511,.0783,.1511,.0783,.1493,.0794,.1493,.0794,.1508,.0803,.1508,.0803,.154,.0806,.154,.0806,.1573,.0809,.1573,.0809,.1593,.0816,.1593,.0816,.158,.0826,.158,.0826,.1561,.0827,.1561,.0827,.154,.0825,.154,.0825,.1521,.0823,.1521,.0823,.1515,.0829,.1515,.0829,.1509,.0837,.1509,.0837,.1501,.0843,.1501,.0843,.1493,.0844,.1493,.0844,.1485,.0845,.1485,.0845,.148,.0847,.148,.0847,.1477,.0852,.1477,.0852,.1474,.0858,.1474,.0858,.1486,.0863,.1486,.0863,.1499,.0864,.1499,.0864,.1512,.0864,.1512,.0864,.1524,.0869,.1524,.0869,.1519,.0881,.1519,.0881,.152,.0888,.152,.0888,.1528,.089,.1528,.089,.1545,.089,.1545,.089,.1567,.088,.1567,.088,.1586,.0865,.1586,.0865,.1606,.0849,.1606,.0849,.1628,.0838,.1628,.0838,.164,.0838,.164,.0838,.1652,.0839,.1652,.0839,.1664,.0841,.1664,.0841,.1676,.0844,.1676,.0844,.168,.0852,.168,.0852,.1674,.0858,.1674,.0858,.1663,.0864,.1663,.0864,.1649,.0868,.1649,.0868,.1616,.0877,.1616,.0877,.1581,.0891,.1581,.0891,.1553,.0912,.1553,.0912,.154,.0938,.154,.0938,.1556,.0949,.1556,.0949,.1586,.096,.1586,.096,.1616,.0971,.1616,.0971,.1633,.0981,.1633,.0981,.162,.1001,.162,.1001,.1602,.1018,.1602,.1018,.1584,.1035,.1584,.1035,.1572,.1054,.1572,.1054,.1598,.1043,.1598,.1043,.1631,.1021,.1631,.1021,.1663,.1003,.1663,.1003,.1687,.1,.1687,.1,.1691,.101,.1691,.101,.1691,.1021,.1691,.1021,.1687,.1031,.1687,.1031,.168,.104,.168,.104,.1669,.1048,.1669,.1048,.1655,.1059,.1655,.1059,.1643,.107,.1643,.107,.1636,.1082,.1636,.1082,.1657,.1075,.1657,.1075,.1688,.1059,.1688,.1059,.172,.1042,.172,.1042,.174,.1035,.174,.1035,.176,.1039,.176,.1039,.1777,.1036,.1777,.1036,.1786,.1036,.1786,.1036,.1784,.1046,.1784,.1046,.1769,.1064,.1769,.1064,.1749,.1087,.1749,.1087,.1731,.1111,.1731,.1111,.1724,.1131,.1724,.1131,.1744,.1117,.1744,.1117,.1773,.109,.1773,.109,.1802,.1063,.1802,.1063,.1822,.1049,.1822,.1049,.1815,.1067,.1815,.1067,.1799,.109,.1799,.109,.1782,.1112,.1782,.1112,.1769,.1128,.1769,.1128,.1799,.1111,.1799,.1111,.1836,.1082,.1836,.1082,.1873,.1057,.1873,.1057,.1902,.1051,.1902,.1051,.1885,.1084,.1885,.1084,.1851,.1123,.1851,.1123,.1813,.116,.1813,.116,.1783,.1186,.1783,.1186,.1753,.1199,.1753,.1199,.1721,.1205,.1721,.1205,.1687,.121,.1687,.121,.1655,.1218,.1655,.1218,.1667,.1223,.1667,.1223,.1685,.1223,.1685,.1223,.1704,.1221,.1704,.1221,.1719,.1218,-.3916,-.0014,-.3912,-.0023,-.3912,-.0023,-.3909,-.0022,-.3909,-.0022,-.3905,-.0015,-.3905,-.0015,-.39,-2e-4,-.39,-2e-4,-.3888,9e-4,-.3888,9e-4,-.3874,.0015,-.3874,.0015,-.386,.0016,-.386,.0016,-.3846,.001,-.3846,.001,-.3838,2e-4,-.3838,2e-4,-.3829,-5e-4,-.3829,-5e-4,-.3818,-.0011,-.3818,-.0011,-.3807,-.0014,-.3807,-.0014,-.3799,-.0021,-.3799,-.0021,-.3793,-.003,-.3793,-.003,-.3786,-.0038,-.3786,-.0038,-.3778,-.0044,-.3778,-.0044,-.3767,-.004,-.3767,-.004,-.3756,-.0031,-.3756,-.0031,-.3746,-.0023,-.3746,-.0023,-.3734,-.0018,-.3734,-.0018,-.3716,-.0027,-.3716,-.0027,-.3701,-.004,-.3701,-.004,-.3685,-.0054,-.3685,-.0054,-.3667,-.006,-.3667,-.006,-.3656,-.0058,-.3656,-.0058,-.3645,-.0057,-.3645,-.0057,-.3635,-.0056,-.3635,-.0056,-.3624,-.0058,-.3624,-.0058,-.361,-.0057,-.361,-.0057,-.3595,-.0051,-.3595,-.0051,-.3581,-.0046,-.3581,-.0046,-.3567,-.0044,-.3567,-.0044,-.356,-.005,-.356,-.005,-.3555,-.0057,-.3555,-.0057,-.355,-.0065,-.355,-.0065,-.3543,-.0071,-.3543,-.0071,-.3533,-.0067,-.3533,-.0067,-.3523,-.0061,-.3523,-.0061,-.3514,-.0054,-.3514,-.0054,-.3503,-.005,-.3503,-.005,-.3496,-.005,-.3496,-.005,-.3488,-.0052,-.3488,-.0052,-.348,-.0055,-.348,-.0055,-.3472,-.0056,-.3472,-.0056,-.3457,-.0051,-.3457,-.0051,-.3442,-.0042,-.3442,-.0042,-.3429,-.0031,-.3429,-.0031,-.3414,-.0022,-.3414,-.0022,-.3409,-.0023,-.3409,-.0023,-.3405,-.0028,-.3405,-.0028,-.3403,-.0034,-.3403,-.0034,-.3401,-.0041,-.3401,-.0041,-.3388,-.0043,-.3388,-.0043,-.3372,-.0035,-.3372,-.0035,-.3357,-.0023,-.3357,-.0023,-.3347,-.0017,-.3347,-.0017,-.3336,-.0018,-.3336,-.0018,-.3325,-.002,-.3325,-.002,-.3314,-.0018,-.3314,-.0018,-.3304,-.001,-.3304,-.001,-.3286,-0,-.3286,-0,-.3255,.0013,-.3255,.0013,-.3225,.0025,-.3225,.0025,-.3206,.0034,-.3206,.0034,-.3195,.0044,-.3195,.0044,-.3183,.0052,-.3183,.0052,-.317,.0058,-.317,.0058,-.3157,.0058,-.3157,.0058,-.314,.007,-.314,.007,-.3127,.0086,-.3127,.0086,-.3114,.0103,-.3114,.0103,-.3098,.0116,-.3098,.0116,-.3055,.0153,-.3055,.0153,-.3019,.0204,-.3019,.0204,-.2994,.0237,-.2994,.0237,-.2987,.0223,-.2987,.0223,-.2996,.02,-.2996,.02,-.301,.0174,-.301,.0174,-.3028,.0151,-.3028,.0151,-.3047,.0138,-.3047,.0138,-.3062,.0123,-.3062,.0123,-.3074,.0105,-.3074,.0105,-.3088,.0089,-.3088,.0089,-.3105,.0078,-.3105,.0078,-.3114,.0077,-.3114,.0077,-.3119,.0075,-.3119,.0075,-.3121,.0069,-.3121,.0069,-.3122,.0059,-.3122,.0059,-.3134,.0044,-.3134,.0044,-.3151,.0032,-.3151,.0032,-.3171,.0026,-.3171,.0026,-.319,.0026,-.319,.0026,-.319,.0022,-.319,.0022,-.319,.0018,-.319,.0018,-.3191,.0015,-.3191,.0015,-.3193,.0011,-.3193,.0011,-.3214,-5e-4,-.3214,-5e-4,-.3237,-.0019,-.3237,-.0019,-.3262,-.0029,-.3262,-.0029,-.3288,-.0035,-.3288,-.0035,-.3297,-.0043,-.3297,-.0043,-.3305,-.0054,-.3305,-.0054,-.3311,-.0066,-.3311,-.0066,-.3319,-.0075,-.3319,-.0075,-.3323,-.0068,-.3323,-.0068,-.3326,-.006,-.3326,-.006,-.333,-.0053,-.333,-.0053,-.3335,-.0047,-.3335,-.0047,-.3351,-.0056,-.3351,-.0056,-.3363,-.0076,-.3363,-.0076,-.3373,-.01,-.3373,-.01,-.338,-.0121,-.338,-.0121,-.3393,-.0091,-.3393,-.0091,-.3409,-.0071,-.3409,-.0071,-.3422,-.0068,-.3422,-.0068,-.3425,-.0089,-.3425,-.0089,-.3427,-.01,-.3427,-.01,-.3431,-.0112,-.3431,-.0112,-.3438,-.0122,-.3438,-.0122,-.3447,-.0128,-.3447,-.0128,-.3454,-.0117,-.3454,-.0117,-.3458,-.0103,-.3458,-.0103,-.3462,-.0089,-.3462,-.0089,-.3468,-.0077,-.3468,-.0077,-.348,-.0075,-.348,-.0075,-.3489,-.0084,-.3489,-.0084,-.3495,-.01,-.3495,-.01,-.3502,-.0116,-.3502,-.0116,-.3512,-.0116,-.3512,-.0116,-.3526,-.0108,-.3526,-.0108,-.3539,-.0099,-.3539,-.0099,-.3551,-.0093,-.3551,-.0093,-.3558,-.01,-.3558,-.01,-.3562,-.0112,-.3562,-.0112,-.3565,-.0126,-.3565,-.0126,-.3567,-.0138,-.3567,-.0138,-.3578,-.0126,-.3578,-.0126,-.3585,-.011,-.3585,-.011,-.3592,-.0094,-.3592,-.0094,-.3603,-.0084,-.3603,-.0084,-.3609,-.0092,-.3609,-.0092,-.3618,-.0107,-.3618,-.0107,-.3628,-.0119,-.3628,-.0119,-.3638,-.0122,-.3638,-.0122,-.3649,-.0109,-.3649,-.0109,-.366,-.01,-.366,-.01,-.3672,-.0096,-.3672,-.0096,-.3685,-.0101,-.3685,-.0101,-.369,-.0107,-.369,-.0107,-.3695,-.0115,-.3695,-.0115,-.3701,-.0124,-.3701,-.0124,-.3706,-.0128,-.3706,-.0128,-.3715,-.011,-.3715,-.011,-.3723,-.0082,-.3723,-.0082,-.373,-.0053,-.373,-.0053,-.3734,-.0033,-.3734,-.0033,-.3749,-.0057,-.3749,-.0057,-.3765,-.0081,-.3765,-.0081,-.3781,-.0106,-.3781,-.0106,-.3796,-.013,-.3796,-.013,-.3797,-.0116,-.3797,-.0116,-.3798,-.0095,-.3798,-.0095,-.38,-.0075,-.38,-.0075,-.3802,-.0062,-.3802,-.0062,-.3812,-.0059,-.3812,-.0059,-.3823,-.0063,-.3823,-.0063,-.3835,-.0069,-.3835,-.0069,-.3846,-.007,-.3846,-.007,-.385,-.0043,-.385,-.0043,-.3852,-.0019,-.3852,-.0019,-.3858,-7e-4,-.3858,-7e-4,-.3871,-.0014,-.3871,-.0014,-.3878,-.0029,-.3878,-.0029,-.3888,-.0049,-.3888,-.0049,-.3898,-.0068,-.3898,-.0068,-.3909,-.0078,-.3909,-.0078,-.3909,-.0069,-.3909,-.0069,-.3909,-.0059,-.3909,-.0059,-.391,-.005,-.391,-.005,-.3913,-.0042,-.3913,-.0042,-.3919,-.0043,-.3919,-.0043,-.3925,-.0046,-.3925,-.0046,-.3931,-.0049,-.3931,-.0049,-.3937,-.0051,-.3937,-.0051,-.3949,-.0031,-.3949,-.0031,-.3944,-8e-4,-.3944,-8e-4,-.393,3e-4,-.393,3e-4,-.3916,-.0014,.1501,.1527,.1537,.1481,.1537,.1481,.1562,.1429,.1562,.1429,.1583,.1373,.1583,.1373,.1601,.1316,.1601,.1316,.1725,.1297,.1725,.1297,.1852,.1287,.1852,.1287,.1976,.1271,.1976,.1271,.2094,.1234,.2094,.1234,.2104,.1228,.2104,.1228,.212,.122,.212,.122,.2137,.1212,.2137,.1212,.2148,.1208,.2148,.1208,.214,.1243,.214,.1243,.2123,.1295,.2123,.1295,.2103,.1346,.2103,.1346,.2092,.138,.2092,.138,.2098,.1375,.2098,.1375,.2104,.1365,.2104,.1365,.2109,.1354,.2109,.1354,.2113,.1345,.2113,.1345,.2124,.1317,.2124,.1317,.2141,.1277,.2141,.1277,.2155,.1236,.2155,.1236,.2161,.1207,.2161,.1207,.2165,.1202,.2165,.1202,.217,.1198,.217,.1198,.2176,.1194,.2176,.1194,.2182,.1191,.2182,.1191,.2206,.1165,.2206,.1165,.222,.1138,.222,.1138,.2218,.1117,.2218,.1117,.2195,.111,.2195,.111,.2179,.1118,.2179,.1118,.2167,.1131,.2167,.1131,.2156,.1147,.2156,.1147,.2145,.1162,.2145,.1162,.2134,.117,.2134,.117,.2123,.1177,.2123,.1177,.2112,.1184,.2112,.1184,.21,.1191,.21,.1191,.1997,.1219,.1997,.1219,.189,.1235,.189,.1235,.1782,.1247,.1782,.1247,.1676,.1267,.1676,.1267,.1659,.1272,.1659,.1272,.1634,.1279,.1634,.1279,.161,.1284,.161,.1284,.1592,.1285,.1592,.1285,.1582,.1273,.1582,.1273,.1574,.1259,.1574,.1259,.1566,.1246,.1566,.1246,.1559,.1232,.1559,.1232,.1521,.1203,.1521,.1203,.1477,.1201,.1477,.1201,.1435,.1221,.1435,.1221,.1401,.126,.1401,.126,.1415,.1256,.1415,.1256,.1431,.1245,.1431,.1245,.1447,.1233,.1447,.1233,.1459,.1223,.1459,.1223,.1518,.1213,.1518,.1213,.1556,.1252,.1556,.1252,.1571,.132,.1571,.132,.156,.1398,.156,.1398,.1541,.1431,.1541,.1431,.1506,.1481,.1506,.1481,.1472,.1532,.1472,.1532,.1453,.1565,.1453,.1565,.1465,.1561,.1465,.1561,.1479,.155,.1479,.155,.1492,.1537,.1492,.1537,.1501,.1527,.2151,.1737,.2222,.1721,.2222,.1721,.229,.1694,.229,.1694,.2356,.1661,.2356,.1661,.2419,.1624,.2419,.1624,.2456,.1592,.2456,.1592,.2498,.1544,.2498,.1544,.2533,.1492,.2533,.1492,.2551,.1448,.2551,.1448,.2542,.1456,.2542,.1456,.2532,.1467,.2532,.1467,.2523,.1474,.2523,.1474,.2514,.1473,.2514,.1473,.2551,.1424,.2551,.1424,.2612,.1352,.2612,.1352,.2675,.1281,.2675,.1281,.2716,.1235,.2716,.1235,.2749,.119,.2749,.119,.2802,.1116,.2802,.1116,.2854,.1042,.2854,.1042,.2888,.0997,.2891,.1001,.2883,.1028,.2883,.1028,.2868,.1065,.2868,.1065,.2852,.1101,.2852,.1101,.2838,.1125,.2838,.1125,.276,.1214,.276,.1214,.2659,.1346,.2659,.1346,.2565,.1483,.2565,.1483,.2513,.1587,.2513,.1587,.2509,.1625,.2509,.1625,.2509,.1676,.2509,.1676,.2513,.1727,.2513,.1727,.2523,.1763,.2523,.1763,.2535,.1722,.2535,.1722,.2548,.1654,.2548,.1654,.256,.1587,.256,.1587,.2571,.1545,.2571,.1545,.2588,.1518,.2588,.1518,.2614,.1479,.2614,.1479,.2641,.144,.2641,.144,.2661,.1415,.2661,.1415,.2657,.1431,.2657,.1431,.2647,.1453,.2647,.1453,.2635,.1475,.2635,.1475,.2627,.1491,.2627,.1491,.2622,.1526,.2622,.1526,.2619,.1571,.2619,.1571,.2621,.1615,.2621,.1615,.2631,.1646,.2631,.1646,.264,.1631,.264,.1631,.2646,.1607,.2646,.1607,.265,.1583,.265,.1583,.2653,.1564,.2653,.1564,.2686,.1472,.2686,.1472,.2729,.1384,.2729,.1384,.2778,.1298,.2778,.1298,.283,.1214,.283,.1214,.2825,.1244,.2825,.1244,.2817,.129,.2817,.129,.2811,.1335,.2811,.1335,.2808,.1365,.2808,.1365,.2816,.1356,.2816,.1356,.2823,.1342,.2823,.1342,.2828,.1326,.2828,.1326,.2833,.1313,.2833,.1313,.2857,.1242,.2857,.1242,.288,.1169,.288,.1169,.2902,.1096,.2902,.1096,.2922,.1023,.2922,.1023,.296,.0916,.296,.0916,.3012,.0814,.3012,.0814,.3076,.072,.3076,.072,.3153,.0638,.3153,.0638,.3158,.0636,.3158,.0636,.3157,.0639,.3157,.0639,.3154,.0646,.3154,.0646,.3148,.0653,.3148,.0653,.3099,.0724,.3099,.0724,.3046,.082,.3046,.082,.3007,.092,.3007,.092,.2999,.1001,.2999,.1001,.3011,.0986,.3011,.0986,.3018,.0968,.3018,.0968,.3023,.0949,.3023,.0949,.3028,.0929,.3028,.0929,.3071,.0839,.3071,.0839,.3127,.0754,.3127,.0754,.3191,.0676,.3191,.0676,.326,.0602,.326,.0602,.3435,.0468,.3435,.0468,.3625,.0352,.3625,.0352,.3817,.0239,.3817,.0239,.4,.0114,.4,.0114,.4081,.006,.4081,.006,.4165,.0012,.4165,.0012,.425,-.0035,.425,-.0035,.4333,-.0087,.4333,-.0087,.4391,-.0128,.4391,-.0128,.448,-.0189,.448,-.0189,.4569,-.0253,.4569,-.0253,.4624,-.0297,.4624,-.0297,.4636,-.0311,.4636,-.0311,.4649,-.0326,.4649,-.0326,.4662,-.0339,.4662,-.0339,.4676,-.0352,.4676,-.0352,.4717,-.0375,.4717,-.0375,.4761,-.0395,.4761,-.0395,.4801,-.0418,.4801,-.0418,.483,-.0452,.483,-.0452,.4833,-.0504,.4833,-.0504,.4826,-.0558,.4826,-.0558,.4817,-.0611,.4817,-.0611,.4814,-.0664,.4814,-.0664,.4813,-.0699,.4813,-.0699,.4805,-.0734,.4805,-.0734,.4796,-.0768,.4796,-.0768,.4787,-.0803,.4787,-.0803,.4787,-.0859,.4787,-.0859,.4794,-.0916,.4794,-.0916,.4797,-.0971,.4797,-.0971,.4787,-.1025,.4787,-.1025,.4761,-.1057,.4761,-.1057,.4727,-.1083,.4727,-.1083,.4694,-.1109,.4694,-.1109,.4668,-.1141,.4668,-.1141,.4666,-.1152,.4666,-.1152,.4665,-.1163,.4665,-.1163,.4665,-.1174,.4665,-.1174,.4666,-.1185,.4666,-.1185,.4643,-.1276,.4643,-.1276,.4575,-.1337,.4575,-.1337,.448,-.1369,.448,-.1369,.4373,-.1377,.4373,-.1377,.4305,-.136,.4305,-.136,.4239,-.1337,.4239,-.1337,.4175,-.1309,.4175,-.1309,.4112,-.1276,.4112,-.1276,.4063,-.1244,.4063,-.1244,.4012,-.1212,.4012,-.1212,.396,-.1186,.396,-.1186,.3904,-.117,.3904,-.117,.3857,-.1177,.3857,-.1177,.3811,-.1193,.3811,-.1193,.3766,-.1212,.3766,-.1212,.372,-.1228,.372,-.1228,.3718,-.1228,.3718,-.1228,.3715,-.1229,.3715,-.1229,.3713,-.1228,.3713,-.1228,.371,-.1228,.371,-.1228,.3729,-.1205,.3729,-.1205,.3761,-.119,.3761,-.119,.3789,-.1174,.3789,-.1174,.3799,-.1151,.3799,-.1151,.3815,-.1139,.3815,-.1139,.3838,-.113,.3838,-.113,.3863,-.1125,.3863,-.1125,.3884,-.1124,.3884,-.1124,.3895,-.1128,.3895,-.1128,.3907,-.1129,.3907,-.1129,.3919,-.1132,.3919,-.1132,.3926,-.1139,.3926,-.1139,.3938,-.1146,.3938,-.1146,.395,-.1151,.395,-.1151,.3963,-.1155,.3963,-.1155,.3977,-.1158,.3977,-.1158,.4005,-.1169,.4005,-.1169,.4032,-.1182,.4032,-.1182,.406,-.1192,.406,-.1192,.409,-.1199,.409,-.1199,.4091,-.1203,.4091,-.1203,.4092,-.1208,.4092,-.1208,.4094,-.1213,.4094,-.1213,.4096,-.1217,.4096,-.1217,.415,-.1247,.415,-.1247,.4227,-.1279,.4227,-.1279,.4306,-.1305,.4306,-.1305,.4366,-.1316,.4366,-.1316,.4372,-.1308,.4372,-.1308,.4375,-.1298,.4375,-.1298,.4376,-.1287,.4376,-.1287,.4377,-.1277,.4377,-.1277,.4387,-.1258,.4387,-.1258,.4401,-.1244,.4401,-.1244,.4413,-.1238,.4413,-.1238,.4418,-.1248,.4418,-.1248,.4415,-.1253,.4415,-.1253,.4411,-.1256,.4411,-.1256,.4406,-.1259,.4406,-.1259,.44,-.1261,.44,-.1261,.4393,-.1274,.4393,-.1274,.4389,-.1289,.4389,-.1289,.4389,-.1304,.4389,-.1304,.4395,-.1316,.4395,-.1316,.4398,-.131,.4398,-.131,.4401,-.1298,.4401,-.1298,.4405,-.1287,.4405,-.1287,.4411,-.1283,.4411,-.1283,.4416,-.1288,.4416,-.1288,.4419,-.1294,.4419,-.1294,.4423,-.1301,.4423,-.1301,.4427,-.1307,.4427,-.1307,.4439,-.1295,.4439,-.1295,.4444,-.1264,.4444,-.1264,.4449,-.1235,.4449,-.1235,.4458,-.1228,.4458,-.1228,.4461,-.1245,.4461,-.1245,.4464,-.1268,.4464,-.1268,.4468,-.1291,.4468,-.1291,.4475,-.1305,.4475,-.1305,.4481,-.129,.4481,-.129,.4482,-.1264,.4482,-.1264,.4484,-.1239,.4484,-.1239,.4492,-.1227,.4492,-.1227,.4498,-.1243,.4498,-.1243,.45,-.126,.45,-.126,.4502,-.1278,.4502,-.1278,.4506,-.1295,.4506,-.1295,.4513,-.1296,.4513,-.1296,.4517,-.129,.4517,-.129,.4519,-.128,.4519,-.128,.4521,-.1269,.4521,-.1269,.4522,-.1254,.4522,-.1254,.4522,-.1239,.4522,-.1239,.4523,-.1224,.4523,-.1224,.4523,-.1209,.4523,-.1209,.4526,-.1224,.4526,-.1224,.453,-.1247,.453,-.1247,.4534,-.1271,.4534,-.1271,.4537,-.1286,.4537,-.1286,.4542,-.1272,.4542,-.1272,.4545,-.1257,.4545,-.1257,.4549,-.1244,.4549,-.1244,.4558,-.1235,.4558,-.1235,.4563,-.1235,.4563,-.1235,.4562,-.123,.4562,-.123,.4558,-.1222,.4558,-.1222,.4554,-.1213,.4554,-.1213,.4557,-.1206,.4557,-.1206,.4564,-.1203,.4564,-.1203,.4573,-.1204,.4573,-.1204,.4582,-.1208,.4582,-.1208,.4586,-.1218,.4586,-.1218,.4589,-.123,.4589,-.123,.4593,-.1242,.4593,-.1242,.46,-.1248,.46,-.1248,.4608,-.123,.4608,-.123,.4613,-.1204,.4613,-.1204,.4615,-.1176,.4615,-.1176,.4616,-.1155,.4616,-.1155,.4652,-.1106,.4652,-.1106,.4714,-.1052,.4714,-.1052,.4768,-.0999,.4768,-.0999,.4778,-.0954,.4778,-.0954,.4728,-.0979,.4728,-.0979,.4663,-.1027,.4663,-.1027,.4599,-.1078,.4599,-.1078,.4554,-.1115,.4554,-.1115,.4515,-.1131,.4515,-.1131,.4472,-.1135,.4472,-.1135,.4428,-.1132,.4428,-.1132,.4384,-.1129,.4384,-.1129,.4283,-.1116,.4283,-.1116,.4182,-.1099,.4182,-.1099,.4082,-.1076,.4082,-.1076,.3986,-.1045,.3986,-.1045,.3897,-.101,.3897,-.101,.3809,-.0974,.3809,-.0974,.3724,-.0932,.3724,-.0932,.3649,-.0877,.3649,-.0877,.3632,-.086,.3632,-.086,.3614,-.0845,.3614,-.0845,.3595,-.0832,.3595,-.0832,.3573,-.0823,.3573,-.0823,.3567,-.0822,.3567,-.0822,.3558,-.0821,.3558,-.0821,.3548,-.0819,.3548,-.0819,.3542,-.0818,.3542,-.0818,.3557,-.0812,.3557,-.0812,.3573,-.0808,.3573,-.0808,.3589,-.0808,.3589,-.0808,.3605,-.081,.3605,-.081,.3633,-.0823,.3633,-.0823,.366,-.084,.366,-.084,.3686,-.0858,.3686,-.0858,.3711,-.0876,.3711,-.0876,.3724,-.0884,.3724,-.0884,.3736,-.089,.3736,-.089,.3744,-.0891,.3744,-.0891,.3745,-.0884,.3745,-.0884,.3732,-.0874,.3732,-.0874,.3712,-.0863,.3712,-.0863,.3694,-.0851,.3694,-.0851,.3684,-.084,.3684,-.084,.3704,-.0841,.3704,-.0841,.3733,-.0851,.3733,-.0851,.3762,-.0861,.3762,-.0861,.3782,-.0865,.3782,-.0865,.3781,-.0871,.3781,-.0871,.3776,-.0876,.3776,-.0876,.3772,-.0882,.3772,-.0882,.3771,-.0888,.3771,-.0888,.3785,-.089,.3785,-.089,.3799,-.089,.3799,-.089,.3813,-.0889,.3813,-.0889,.3827,-.089,.3827,-.089,.383,-.0896,.383,-.0896,.3829,-.0903,.3829,-.0903,.3826,-.0911,.3826,-.0911,.3823,-.0919,.3823,-.0919,.3835,-.0918,.3835,-.0918,.3844,-.0923,.3844,-.0923,.3852,-.093,.3852,-.093,.386,-.0937,.386,-.0937,.3876,-.094,.3876,-.094,.3894,-.0937,.3894,-.0937,.3912,-.0934,.3912,-.0934,.3929,-.0936,.3929,-.0936,.3935,-.0942,.3935,-.0942,.3943,-.0946,.3943,-.0946,.3951,-.0948,.3951,-.0948,.396,-.0949,.396,-.0949,.3989,-.0956,.3989,-.0956,.4028,-.0968,.4028,-.0968,.4067,-.0978,.4067,-.0978,.4094,-.0977,.4094,-.0977,.411,-.0985,.411,-.0985,.4113,-.1003,.4113,-.1003,.4107,-.1015,.4107,-.1015,.4099,-.1007,.4099,-.1007,.4092,-.1002,.4092,-.1002,.4085,-.1001,.4085,-.1001,.4078,-.1003,.4078,-.1003,.4072,-.1009,.4072,-.1009,.4081,-.1025,.4081,-.1025,.4098,-.1036,.4098,-.1036,.4119,-.1041,.4119,-.1041,.4136,-.1036,.4136,-.1036,.4137,-.1027,.4137,-.1027,.4145,-.1023,.4145,-.1023,.4156,-.1024,.4156,-.1024,.4167,-.1028,.4167,-.1028,.4167,-.1032,.4167,-.1032,.4165,-.1036,.4165,-.1036,.4163,-.104,.4163,-.104,.4162,-.1044,.4162,-.1044,.4174,-.1049,.4174,-.1049,.419,-.1046,.419,-.1046,.4206,-.104,.4206,-.104,.4221,-.1033,.4221,-.1033,.4217,-.104,.4217,-.104,.4212,-.1047,.4212,-.1047,.4209,-.1053,.4209,-.1053,.421,-.1058,.421,-.1058,.4228,-.1062,.4228,-.1062,.4252,-.1065,.4252,-.1065,.4276,-.1066,.4276,-.1066,.4293,-.1063,.4293,-.1063,.4291,-.1056,.4291,-.1056,.4287,-.105,.4287,-.105,.4285,-.1044,.4285,-.1044,.4286,-.1039,.4286,-.1039,.43,-.1036,.43,-.1036,.4315,-.1023,.4315,-.1023,.4331,-.1007,.4331,-.1007,.4346,-.0992,.4346,-.0992,.4335,-.0992,.4335,-.0992,.4321,-.0996,.4321,-.0996,.4306,-.1002,.4306,-.1002,.4295,-.1005,.4295,-.1005,.4301,-.0999,.4301,-.0999,.4306,-.0993,.4306,-.0993,.431,-.0985,.431,-.0985,.4314,-.0977,.4314,-.0977,.4326,-.0976,.4326,-.0976,.4338,-.0978,.4338,-.0978,.4351,-.098,.4351,-.098,.4363,-.098,.4363,-.098,.4366,-.0967,.4366,-.0967,.4362,-.0948,.4362,-.0948,.4354,-.0929,.4354,-.0929,.4344,-.0919,.4344,-.0919,.4329,-.0916,.4329,-.0916,.4314,-.0913,.4314,-.0913,.4299,-.091,.4299,-.091,.4284,-.0909,.4284,-.0909,.4287,-.0902,.4287,-.0902,.4292,-.0892,.4292,-.0892,.4296,-.0881,.4296,-.0881,.4295,-.0872,.4295,-.0872,.4288,-.0856,.4288,-.0856,.4311,-.0851,.4311,-.0851,.4349,-.0846,.4349,-.0846,.4384,-.083,.4384,-.083,.4378,-.081,.4378,-.081,.4344,-.0802,.4344,-.0802,.4301,-.0797,.4301,-.0797,.4267,-.0782,.4267,-.0782,.4271,-.0774,.4271,-.0774,.4281,-.0773,.4281,-.0773,.4293,-.0776,.4293,-.0776,.4304,-.0782,.4304,-.0782,.4312,-.0781,.4312,-.0781,.432,-.0776,.432,-.0776,.4328,-.077,.4328,-.077,.4336,-.0766,.4336,-.0766,.4347,-.0766,.4347,-.0766,.436,-.0771,.436,-.0771,.4371,-.0775,.4371,-.0775,.4382,-.0774,.4382,-.0774,.4381,-.0762,.4381,-.0762,.4377,-.0747,.4377,-.0747,.4372,-.0732,.4372,-.0732,.4368,-.0722,.4368,-.0722,.4357,-.072,.4357,-.072,.4348,-.0729,.4348,-.0729,.4337,-.0744,.4337,-.0744,.4326,-.0755,.4326,-.0755,.4322,-.0753,.4322,-.0753,.4318,-.075,.4318,-.075,.4311,-.0748,.4311,-.0748,.4303,-.0752,.4303,-.0752,.4291,-.0751,.4291,-.0751,.4279,-.0744,.4279,-.0744,.427,-.0735,.427,-.0735,.4262,-.0725,.4262,-.0725,.4257,-.071,.4257,-.071,.4253,-.0695,.4253,-.0695,.4247,-.068,.4247,-.068,.4238,-.0669,.4238,-.0669,.423,-.066,.423,-.066,.4237,-.0656,.4237,-.0656,.4251,-.066,.4251,-.066,.4262,-.0674,.4262,-.0674,.427,-.0683,.427,-.0683,.4279,-.0689,.4279,-.0689,.4287,-.0696,.4287,-.0696,.4294,-.0704,.4294,-.0704,.4288,-.0709,.4288,-.0709,.428,-.0715,.428,-.0715,.4275,-.0721,.4275,-.0721,.4274,-.0727,.4274,-.0727,.4295,-.0734,.4295,-.0734,.4316,-.0731,.4316,-.0731,.4328,-.0723,.4328,-.0723,.4323,-.0711,.4323,-.0711,.4309,-.0693,.4309,-.0693,.43,-.0671,.43,-.0671,.4291,-.0649,.4291,-.0649,.4277,-.063,.4277,-.063,.4268,-.0631,.4268,-.0631,.4258,-.0628,.4258,-.0628,.4249,-.0623,.4249,-.0623,.4241,-.0618,.4241,-.0618,.4227,-.0614,.4227,-.0614,.4208,-.0609,.4208,-.0609,.4189,-.0604,.4189,-.0604,.4178,-.0598,.4178,-.0598,.4182,-.0594,.4182,-.0594,.4191,-.0593,.4191,-.0593,.4201,-.0593,.4201,-.0593,.4208,-.0591,.4208,-.0591,.4203,-.0581,.4203,-.0581,.4197,-.0573,.4197,-.0573,.419,-.0566,.419,-.0566,.4181,-.0564,.4181,-.0564,.417,-.0562,.417,-.0562,.4161,-.0549,.4161,-.0549,.4152,-.0531,.4152,-.0531,.414,-.052,.414,-.052,.413,-.0498,.413,-.0498,.4123,-.0476,.4123,-.0476,.412,-.0452,.412,-.0452,.412,-.0428,.412,-.0428,.4122,-.042,.4122,-.042,.4122,-.0413,.4122,-.0413,.4118,-.0409,.4118,-.0409,.4111,-.0405,.4111,-.0405,.4105,-.0399,.4105,-.0399,.4105,-.0393,.4105,-.0393,.4109,-.0388,.4109,-.0388,.4117,-.0387,.4117,-.0387,.4124,-.0388,.4124,-.0388,.4132,-.0391,.4132,-.0391,.4139,-.0393,.4139,-.0393,.4146,-.0394,.4146,-.0394,.4149,-.0388,.4149,-.0388,.4152,-.0382,.4152,-.0382,.4155,-.0375,.4155,-.0375,.4158,-.037,.4158,-.037,.4175,-.0351,.4175,-.0351,.4176,-.0332,.4176,-.0332,.4162,-.0316,.4162,-.0316,.4137,-.0308,.4137,-.0308,.414,-.0316,.414,-.0316,.4143,-.0324,.4143,-.0324,.4146,-.0332,.4146,-.0332,.4145,-.034,.4145,-.034,.4123,-.0349,.4123,-.0349,.4096,-.0347,.4096,-.0347,.4072,-.0335,.4072,-.0335,.4058,-.0317,.4058,-.0317,.4077,-.0321,.4077,-.0321,.4097,-.0327,.4097,-.0327,.4116,-.0333,.4116,-.0333,.4136,-.0336,.4136,-.0336,.4136,-.0326,.4136,-.0326,.4134,-.0317,.4134,-.0317,.413,-.0307,.413,-.0307,.4129,-.0297,.4129,-.0297,.414,-.0286,.414,-.0286,.4155,-.0278,.4155,-.0278,.4168,-.027,.4168,-.027,.4171,-.0258,.4171,-.0258,.4152,-.0239,.4152,-.0239,.4121,-.0212,.4121,-.0212,.409,-.0185,.409,-.0185,.4069,-.0168,.4069,-.0168,.4098,-.0187,.4098,-.0187,.4128,-.0206,.4128,-.0206,.4158,-.0225,.4158,-.0225,.4189,-.0242,.4189,-.0242,.4194,-.0244,.4194,-.0244,.4199,-.0246,.4199,-.0246,.4203,-.0246,.4203,-.0246,.4205,-.0242,.4205,-.0242,.4189,-.022,.4189,-.022,.4169,-.0198,.4169,-.0198,.4159,-.0183,.4159,-.0183,.4168,-.0178,.4168,-.0178,.4192,-.0191,.4192,-.0191,.4217,-.0207,.4217,-.0207,.4239,-.0216,.4239,-.0216,.4254,-.0207,.4254,-.0207,.4247,-.0197,.4247,-.0197,.4236,-.0184,.4236,-.0184,.4227,-.0171,.4227,-.0171,.4224,-.0161,.4224,-.0161,.4249,-.0173,.4249,-.0173,.4277,-.0188,.4277,-.0188,.4305,-.0198,.4305,-.0198,.4326,-.0193,.4326,-.0193,.432,-.0178,.432,-.0178,.4308,-.0168,.4308,-.0168,.4299,-.0169,.4299,-.0169,.4304,-.0184,.4304,-.0184,.4287,-.018,.4287,-.018,.4268,-.017,.4268,-.017,.4251,-.0158,.4251,-.0158,.424,-.0145,.424,-.0145,.4247,-.0142,.4247,-.0142,.4255,-.0143,.4255,-.0143,.4265,-.0147,.4265,-.0147,.4274,-.0151,.4274,-.0151,.4263,-.0142,.4263,-.0142,.4247,-.0138,.4247,-.0138,.4231,-.0133,.4231,-.0133,.4221,-.0124,.4221,-.0124,.4163,-.0067,.4163,-.0067,.4072,3e-4,.4072,3e-4,.3976,.0068,.3976,.0068,.3905,.0109,.3905,.0109,.3783,.014,.3783,.014,.3661,.0177,.3661,.0177,.3545,.0227,.3545,.0227,.3442,.0295,.3442,.0295,.3415,.0325,.3415,.0325,.338,.0369,.338,.0369,.3349,.0414,.3349,.0414,.3332,.045,.3332,.045,.3341,.0449,.3341,.0449,.3357,.0429,.3357,.0429,.3375,.0409,.3375,.0409,.3386,.0407,.3386,.0407,.3379,.0425,.3379,.0425,.3366,.0445,.3366,.0445,.335,.0463,.335,.0463,.3335,.0476,.3335,.0476,.3284,.0515,.3284,.0515,.3205,.0579,.3205,.0579,.3126,.0644,.3126,.0644,.3076,.0683,.3076,.0683,.3071,.0686,.3071,.0686,.3067,.0689,.3067,.0689,.3062,.0692,.3062,.0692,.3057,.0693,.3057,.0693,.3063,.0682,.3063,.0682,.3071,.0673,.3071,.0673,.308,.0663,.308,.0663,.3087,.0652,.3087,.0652,.3082,.0652,.3082,.0652,.3077,.0652,.3077,.0652,.3073,.0651,.3073,.0651,.307,.0649,.307,.0649,.3099,.0614,.3099,.0614,.3149,.0569,.3149,.0569,.3201,.0525,.3201,.0525,.3237,.0495,.3237,.0495,.3261,.0469,.3261,.0469,.3284,.0442,.3284,.0442,.3307,.0415,.3307,.0415,.333,.0388,.333,.0388,.3321,.0385,.3321,.0385,.3313,.0382,.3313,.0382,.3304,.038,.3304,.038,.3294,.0379,.3294,.0379,.3265,.0402,.3265,.0402,.3227,.0444,.3227,.0444,.3189,.0483,.3189,.0483,.3159,.0499,.3159,.0499,.3158,.0475,.3158,.0475,.318,.044,.318,.044,.32,.0408,.32,.0408,.3196,.0395,.3196,.0395,.3169,.0423,.3169,.0423,.3132,.0471,.3132,.0471,.3097,.0519,.3097,.0519,.3073,.0551,.3073,.0551,.3022,.0607,.3022,.0607,.2975,.0665,.2975,.0665,.2931,.0727,.2931,.0727,.289,.079,.289,.079,.2884,.0801,.2884,.0801,.2876,.0819,.2876,.0819,.2867,.0837,.2867,.0837,.2861,.0848,.2861,.0848,.286,.084,.286,.084,.2858,.0829,.2858,.0829,.2857,.0818,.2857,.0818,.2856,.0811,.2856,.0811,.2851,.082,.2851,.082,.2847,.0834,.2847,.0834,.2843,.0849,.2843,.0849,.284,.086,.284,.086,.283,.0883,.283,.0883,.2818,.0907,.2818,.0907,.2805,.093,.2805,.093,.2793,.0953,.2793,.0953,.2773,.0994,.2773,.0994,.2743,.1055,.2743,.1055,.2711,.1114,.2711,.1114,.2685,.1151,.2685,.1151,.2673,.1166,.2673,.1166,.2657,.1188,.2657,.1188,.2643,.1211,.2643,.1211,.2635,.1228,.2636,.1229,.2637,.1229,.2637,.1229,.2639,.123,.264,.1231,.263,.1252,.263,.1252,.261,.1278,.261,.1278,.2588,.1303,.2588,.1303,.257,.132,.257,.132,.2576,.1305,.2576,.1305,.2591,.1283,.2591,.1283,.2607,.126,.2607,.126,.2613,.1245,.2613,.1245,.2596,.1256,.2596,.1256,.2582,.1273,.2582,.1273,.2568,.1289,.2568,.1289,.255,.1299,.255,.1299,.2543,.1298,.2543,.1298,.2535,.1302,.2535,.1302,.2528,.1309,.2528,.1309,.2522,.1315,.2522,.1315,.2464,.1367,.2464,.1367,.2385,.1433,.2385,.1433,.2316,.1503,.2316,.1503,.2287,.1567,.2287,.1567,.2296,.1568,.2296,.1568,.2306,.1564,.2306,.1564,.2317,.1557,.2317,.1557,.2325,.1551,.2325,.1551,.2368,.1515,.2368,.1515,.2433,.1456,.2433,.1456,.2499,.1397,.2499,.1397,.2542,.1363,.2542,.1363,.251,.1407,.251,.1407,.2455,.1465,.2455,.1465,.2396,.152,.2396,.152,.2355,.1558,.2355,.1558,.2341,.157,.2341,.157,.2321,.1587,.2321,.1587,.2302,.1604,.2302,.1604,.2292,.1619,.2292,.1619,.2301,.1618,.2301,.1618,.231,.1615,.231,.1615,.2317,.1613,.2317,.1613,.2318,.1617,.2318,.1617,.2277,.1652,.2277,.1652,.2232,.1682,.2232,.1682,.2183,.1706,.2183,.1706,.2131,.1723,.2131,.1723,.2113,.1727,.2113,.1727,.2095,.173,.2095,.173,.2077,.1734,.2077,.1734,.206,.1738,.206,.1738,.2078,.1744,.2078,.1744,.2103,.1744,.2103,.1744,.213,.174,.213,.174,.2151,.1737,.1734,.1633,.1865,.151,.1865,.151,.1935,.1378,.1935,.1378,.1947,.1313,.1947,.1313,.1905,.1391,.1905,.1391,.1831,.1492,.1831,.1492,.1733,.1574,.1733,.1574,.1622,.1643,.1622,.1643,.1508,.1705,.1508,.1705,.1566,.1692,.1566,.1692,.1624,.1677,.1624,.1677,.168,.1657,.168,.1657,.1734,.1633,.1814,.1718,.1817,.1716,.1817,.1716,.1823,.1716,.1823,.1716,.1828,.1718,.1828,.1718,.1834,.1721,.1834,.1721,.1849,.1718,.1849,.1718,.1867,.1708,.1867,.1708,.1885,.1696,.1885,.1696,.1898,.1686,.1898,.1686,.1972,.1635,.1972,.1635,.2047,.1587,.2047,.1587,.2122,.1537,.2122,.1537,.2193,.1483,.2193,.1483,.2257,.1416,.2257,.1416,.2311,.1339,.2311,.1339,.235,.1254,.235,.1254,.2366,.1165,.2366,.1165,.2357,.1134,.2357,.1134,.2338,.1098,.2338,.1098,.2315,.1065,.2315,.1065,.229,.1043,.229,.1043,.2274,.1036,.2274,.1036,.2254,.1029,.2254,.1029,.2233,.1026,.2233,.1026,.2217,.1029,.2217,.1029,.2222,.1046,.2222,.1046,.2257,.1062,.2257,.1062,.2297,.1079,.2297,.1079,.2318,.1102,.2318,.1102,.2315,.1107,.2315,.1107,.2314,.1111,.2314,.1111,.2316,.1112,.2316,.1112,.2322,.1111,.2322,.1111,.2331,.1121,.2331,.1121,.2337,.1136,.2337,.1136,.234,.1153,.234,.1153,.2342,.1167,.2342,.1167,.2344,.1181,.2344,.1181,.2345,.1195,.2345,.1195,.2343,.1203,.2343,.1203,.2336,.1202,.2336,.1202,.2328,.1181,.2328,.1181,.2317,.1154,.2317,.1154,.2305,.1128,.2305,.1128,.2291,.1113,.2291,.1113,.2295,.113,.2295,.113,.23,.1146,.23,.1146,.2306,.1163,.2306,.1163,.2309,.118,.2309,.118,.2305,.1195,.2305,.1195,.2296,.1216,.2296,.1216,.2286,.1235,.2286,.1235,.2277,.1249,.2277,.1249,.2278,.1226,.2278,.1226,.2282,.1203,.2282,.1203,.2283,.1181,.2283,.1181,.2275,.1162,.227,.1164,.2257,.1203,.2257,.1203,.2248,.1245,.2248,.1245,.2235,.1284,.2235,.1284,.2212,.1317,.2212,.1317,.2184,.1341,.2184,.1341,.2142,.1377,.2142,.1377,.2099,.1413,.2099,.1413,.2069,.1434,.2066,.1432,.2069,.1423,.2069,.1423,.2076,.1411,.2076,.1411,.2082,.1399,.2082,.1399,.2086,.139,.2086,.139,.2069,.1405,.2069,.1405,.2045,.1427,.2045,.1427,.2022,.1449,.2022,.1449,.2008,.1466,.2008,.1466,.2003,.1475,.2003,.1475,.1998,.1484,.1998,.1484,.1991,.1492,.1991,.1492,.1985,.15,.1985,.15,.1923,.1573,.1923,.1573,.1859,.1645,.1859,.1645,.1793,.1715,.1793,.1715,.1726,.1784,.1726,.1784,.1745,.1771,.1745,.1771,.1772,.1754,.1772,.1754,.1798,.1734,.1798,.1734,.1814,.1718,.0373,.1515,.0453,.1418,.0453,.1418,.0512,.1262,.0512,.1262,.0546,.1123,.0546,.1123,.0553,.1074,.0553,.1074,.0505,.1195,.0505,.1195,.0443,.131,.0443,.131,.0375,.1423,.0375,.1423,.0308,.1536,.0308,.1536,.0322,.1532,.0322,.1532,.0344,.1525,.0344,.1525,.0364,.1518,.0364,.1518,.0373,.1515,-.2678,.0738,-.2723,.053,-.2723,.053,-.2795,.0327,-.2795,.0327,-.2898,.0138,-.2898,.0138,-.3031,-.0029,-.3031,-.0029,-.3052,-.004,-.3052,-.004,-.3058,-.0031,-.3058,-.0031,-.3049,-9e-4,-.3049,-9e-4,-.3028,.0019,-.3028,.0019,-.292,.0173,-.292,.0173,-.2835,.0341,-.2835,.0341,-.2769,.0519,-.2769,.0519,-.272,.07,-.272,.07,-.2714,.0729,-.2714,.0729,-.2707,.0766,-.2707,.0766,-.2696,.0802,-.2696,.0802,-.2681,.0825,-.2681,.0825,-.2678,.0808,-.2678,.0808,-.2677,.0779,-.2677,.0779,-.2678,.075,-.2678,.075,-.2678,.0738,-.0826,.1326,-.0812,.1323,-.0812,.1323,-.0797,.1313,-.0797,.1313,-.0782,.13,-.0782,.13,-.0771,.1289,-.0771,.1289,-.0737,.1256,-.0737,.1256,-.0704,.1221,-.0704,.1221,-.0673,.1185,-.0673,.1185,-.0647,.1145,-.0647,.1145,-.0646,.1136,-.0646,.1136,-.0645,.1132,-.0645,.1132,-.0642,.1133,-.0642,.1133,-.0633,.1134,-.0633,.1134,-.0571,.1094,-.0571,.1094,-.0489,.1022,-.0489,.1022,-.041,.0945,-.041,.0945,-.0355,.0893,-.0355,.0893,-.0321,.0866,-.0321,.0866,-.0283,.0844,-.0283,.0844,-.0243,.0829,-.0243,.0829,-.0201,.0825,-.0201,.0825,-.0193,.0827,-.0193,.0827,-.0183,.0829,-.0183,.0829,-.0173,.083,-.0173,.083,-.0165,.083,-.0165,.083,-.0177,.0816,-.0177,.0816,-.0197,.0809,-.0197,.0809,-.0221,.0806,-.0221,.0806,-.0243,.0805,-.0243,.0805,-.0225,.0794,-.0225,.0794,-.0207,.0782,-.0207,.0782,-.0189,.0772,-.0189,.0772,-.017,.0765,-.017,.0765,-.0117,.0762,-.0117,.0762,-.0034,.0765,-.0034,.0765,.0048,.0767,.0048,.0767,.01,.0761,.01,.0761,.015,.0745,.015,.0745,.0201,.073,.0201,.073,.025,.0713,.025,.0713,.0297,.0691,.0297,.0691,.0315,.0678,.0315,.0678,.0345,.0658,.0345,.0658,.0375,.0639,.0375,.0639,.0394,.0626,.0394,.0626,.0388,.0623,.0388,.0623,.0382,.0618,.0382,.0618,.0378,.0613,.0378,.0613,.0373,.0608,.0373,.0608,.0353,.0608,.0353,.0608,.0328,.0617,.0328,.0617,.0304,.0631,.0304,.0631,.0284,.0643,.0284,.0643,.0209,.0674,.0209,.0674,.0128,.069,.0128,.069,.0044,.0698,.0044,.0698,-.004,.0699,-.004,.0699,-.0135,.0719,-.0135,.0719,-.0227,.0753,-.0227,.0753,-.0315,.0798,-.0315,.0798,-.0396,.0852,-.0396,.0852,-.0449,.09,-.0449,.09,-.0534,.0979,-.0534,.0979,-.0619,.1057,-.0619,.1057,-.0671,.1106,-.0671,.1106,-.0716,.1151,-.0716,.1151,-.0777,.1214,-.0777,.1214,-.0832,.128,-.0832,.128,-.086,.1333,-.086,.1333,-.0852,.1332,-.0852,.1332,-.0841,.1329,-.0841,.1329,-.083,.1327,-.083,.1327,-.0826,.1326,.145,.1935,.1422,.1809,.1422,.1809,.1349,.1693,.1349,.1693,.1245,.1594,.1245,.1594,.1129,.152,.1129,.152,.11,.1509,.11,.1509,.1073,.15,.1073,.15,.1056,.1499,.1056,.1499,.1061,.1511,.1061,.1511,.118,.1602,.118,.1602,.1298,.1701,.1298,.1701,.1389,.1813,.1389,.1813,.1429,.1942,.1429,.1942,.143,.1961,.143,.1961,.1437,.1957,.1437,.1957,.1446,.1943,.1446,.1943,.145,.1935,.1857,.2466,.1842,.238,.1842,.238,.1769,.2316,.1769,.2316,.1665,.2272,.1665,.2272,.1557,.2243,.1557,.2243,.151,.2238,.151,.2238,.1462,.2237,.1462,.2237,.1414,.2238,.1414,.2238,.1367,.2242,.1367,.2242,.135,.2246,.135,.2246,.1333,.2251,.1333,.2251,.1324,.2258,.1324,.2258,.1329,.2267,.1329,.2267,.1456,.2277,.1456,.2277,.1584,.2302,.1584,.2302,.17,.235,.17,.235,.179,.2429,.179,.2429,.1821,.2465,.1821,.2465,.1842,.2474,.1842,.2474,.1853,.247,.1853,.247,.1857,.2466,-.0523,.1877,-.052,.1882,-.052,.1882,-.0517,.1886,-.0517,.1886,-.0513,.189,-.0513,.189,-.0509,.1893,-.0509,.1893,-.0504,.1889,-.0504,.1889,-.05,.1884,-.05,.1884,-.0496,.1879,-.0496,.1879,-.0492,.1874,-.0492,.1874,-.0476,.1864,-.0476,.1864,-.0458,.1858,-.0458,.1858,-.0438,.1854,-.0438,.1854,-.0419,.1854,-.0419,.1854,-.0413,.1855,-.0413,.1855,-.0408,.1855,-.0408,.1855,-.0402,.1856,-.0402,.1856,-.0397,.1855,-.0397,.1855,-.039,.183,-.039,.183,-.0391,.1785,-.0391,.1785,-.0392,.174,-.0392,.174,-.0387,.1713,-.0387,.1713,-.0377,.1719,-.0377,.1719,-.0371,.173,-.0371,.173,-.0367,.1744,-.0367,.1744,-.0364,.1757,-.0364,.1757,-.036,.1774,-.036,.1774,-.0353,.1799,-.0353,.1799,-.0345,.1824,-.0345,.1824,-.034,.1841,-.034,.1841,-.0322,.1834,-.0322,.1834,-.0295,.1825,-.0295,.1825,-.0268,.1817,-.0268,.1817,-.0249,.1813,-.0249,.1813,-.021,.1809,-.021,.1809,-.0171,.1796,-.0171,.1796,-.0133,.1783,-.0133,.1783,-.0093,.1777,-.0093,.1777,0,.1744,0,.1744,.0084,.169,.0084,.169,.0162,.1622,.0162,.1622,.0234,.1551,.0234,.1551,.0268,.1515,.0268,.1515,.0302,.1477,.0302,.1477,.0334,.1438,.0334,.1438,.0361,.1396,.0361,.1396,.0386,.1326,.0386,.1326,.0419,.1216,.0419,.1216,.0451,.1105,.0451,.1105,.047,.1033,.047,.1033,.0471,.1027,.0471,.1027,.0471,.1022,.0471,.1022,.0472,.1016,.0472,.1016,.0472,.101,.0472,.101,.0459,.1018,.0459,.1018,.0447,.1034,.0447,.1034,.0437,.1052,.0437,.1052,.043,.1067,.043,.1067,.0403,.1142,.0403,.1142,.0378,.1218,.0378,.1218,.0354,.1295,.0354,.1295,.0329,.1371,.0329,.1371,.0271,.1438,.0271,.1438,.0213,.1504,.0213,.1504,.0153,.1569,.0153,.1569,.0092,.1632,.0092,.1632,.0063,.1658,.0063,.1658,.0032,.1684,.0032,.1684,0,.1707,0,.1707,-.0034,.1726,-.0034,.1726,-.0056,.1714,-.0056,.1714,-.0069,.1681,-.0069,.1681,-.0076,.1654,-.0076,.1654,-.0082,.1657,-.0082,.1657,-.0087,.1678,-.0087,.1678,-.0095,.1708,-.0095,.1708,-.0105,.1738,-.0105,.1738,-.0112,.1758,-.0112,.1758,-.0121,.1753,-.0121,.1753,-.0125,.1741,-.0125,.1741,-.0127,.1726,-.0127,.1726,-.0129,.1712,-.0129,.1712,-.0138,.1722,-.0138,.1722,-.0152,.1738,-.0152,.1738,-.0165,.1754,-.0165,.1754,-.0174,.1764,-.0174,.1764,-.0172,.1739,-.0172,.1739,-.017,.1714,-.017,.1714,-.0167,.1689,-.0167,.1689,-.0164,.1664,-.0164,.1664,-.017,.1683,-.017,.1683,-.0178,.1712,-.0178,.1712,-.0188,.174,-.0188,.174,-.0196,.1758,-.0196,.1758,-.0197,.1743,-.0197,.1743,-.0196,.1725,-.0196,.1725,-.0198,.1709,-.0198,.1709,-.0205,.17,-.0205,.17,-.0216,.1709,-.0216,.1709,-.0224,.172,-.0224,.172,-.0232,.1731,-.0232,.1731,-.0243,.1739,-.0243,.1739,-.0254,.1744,-.0254,.1744,-.0261,.1756,-.0261,.1756,-.0268,.177,-.0268,.177,-.0278,.178,-.0278,.178,-.0291,.1779,-.0291,.1779,-.0302,.1771,-.0302,.1771,-.031,.1759,-.031,.1759,-.0312,.1745,-.0312,.1745,-.03,.1729,-.03,.1729,-.0286,.1715,-.0286,.1715,-.027,.1701,-.027,.1701,-.0259,.1684,-.0259,.1684,-.0265,.166,-.0265,.166,-.0286,.1643,-.0286,.1643,-.0316,.163,-.0316,.163,-.0346,.162,-.0346,.162,-.0339,.1637,-.0339,.1637,-.0332,.1659,-.0332,.1659,-.0327,.168,-.0327,.168,-.033,.1696,-.033,.1696,-.0351,.1701,-.0351,.1701,-.0374,.1698,-.0374,.1698,-.0395,.1688,-.0395,.1688,-.0411,.1673,-.0411,.1673,-.0415,.1665,-.0415,.1665,-.0418,.1657,-.0418,.1657,-.0421,.1653,-.0421,.1653,-.0426,.1655,-.0426,.1655,-.0427,.1684,-.0427,.1684,-.0428,.1727,-.0428,.1727,-.043,.1769,-.043,.1769,-.0436,.1797,-.0436,.1797,-.045,.1804,-.045,.1804,-.0464,.1803,-.0464,.1803,-.0476,.1796,-.0476,.1796,-.0482,.1783,-.0482,.1783,-.0485,.1792,-.0485,.1792,-.0487,.1805,-.0487,.1805,-.049,.1816,-.049,.1816,-.0496,.1823,-.0496,.1823,-.0511,.1803,-.0511,.1803,-.0527,.1768,-.0527,.1768,-.054,.1732,-.054,.1732,-.0552,.1707,-.0552,.1707,-.0557,.1708,-.0557,.1708,-.0557,.1715,-.0557,.1715,-.0555,.1724,-.0555,.1724,-.0552,.1733,-.0552,.1733,-.0546,.1763,-.0546,.1763,-.0546,.1793,-.0546,.1793,-.0551,.1824,-.0551,.1824,-.0559,.1853,-.0559,.1853,-.0572,.1819,-.0572,.1819,-.0591,.1769,-.0591,.1769,-.0612,.172,-.0612,.172,-.0628,.1689,-.0628,.1689,-.0624,.1718,-.0624,.1718,-.0614,.1763,-.0614,.1763,-.0604,.1809,-.0604,.1809,-.06,.1837,-.06,.1837,-.0601,.1841,-.0601,.1841,-.0603,.1844,-.0603,.1844,-.0605,.1846,-.0605,.1846,-.0608,.1848,-.0608,.1848,-.0624,.1831,-.0624,.1831,-.0635,.1809,-.0635,.1809,-.0646,.1787,-.0646,.1787,-.0661,.1767,-.0661,.1767,-.0662,.179,-.0662,.179,-.0656,.182,-.0656,.182,-.0646,.1851,-.0646,.1851,-.0637,.1873,-.0637,.1873,-.0623,.1885,-.0623,.1885,-.0607,.1889,-.0607,.1889,-.0589,.1887,-.0589,.1887,-.0572,.1879,-.0572,.1879,-.0564,.1873,-.0564,.1873,-.0553,.1867,-.0553,.1867,-.0543,.1863,-.0543,.1863,-.0534,.1863,-.0534,.1863,-.0532,.1866,-.0532,.1866,-.0528,.1871,-.0528,.1871,-.0525,.1875,-.0525,.1875,-.0523,.1877,-.1439,.1671,-.1377,.167,-.1377,.167,-.1314,.1669,-.1314,.1669,-.1252,.1669,-.1252,.1669,-.119,.1667,-.119,.1667,-.102,.1647,-.102,.1647,-.0852,.1617,-.0852,.1617,-.0685,.1577,-.0685,.1577,-.0522,.1529,-.0522,.1529,-.0428,.1494,-.0428,.1494,-.0334,.1455,-.0334,.1455,-.0244,.1411,-.0244,.1411,-.0159,.1359,-.0159,.1359,-.0066,.1274,-.0066,.1274,.0019,.1181,.0019,.1181,.0106,.1089,.0106,.1089,.0203,.1009,.0203,.1009,.0235,.0994,.0235,.0994,.0267,.098,.0267,.098,.03,.0967,.03,.0967,.0333,.0953,.0333,.0953,.0342,.0949,.0342,.0949,.0353,.0943,.0353,.0943,.0362,.0936,.0362,.0936,.0366,.0928,.0366,.0928,.0356,.0929,.0356,.0929,.034,.0931,.034,.0931,.0326,.0932,.0326,.0932,.0319,.093,.0319,.093,.0352,.0909,.0352,.0909,.0405,.0879,.0405,.0879,.0458,.0849,.0458,.0849,.0492,.083,.0492,.083,.0546,.0804,.0546,.0804,.0602,.0781,.0602,.0781,.0659,.0764,.0659,.0764,.0718,.0757,.0718,.0757,.081,.0778,.081,.0778,.0898,.0818,.0898,.0818,.0978,.0874,.0978,.0874,.1047,.0941,.1047,.0941,.1058,.0962,.1058,.0962,.1074,.0993,.1074,.0993,.1091,.1024,.1091,.1024,.1104,.1043,.1104,.1043,.1093,.0989,.1093,.0989,.106,.0926,.106,.0926,.1017,.0866,.1017,.0866,.0979,.0822,.0979,.0822,.096,.0827,.096,.0827,.0941,.0816,.0941,.0816,.0922,.0798,.0922,.0798,.0903,.0779,.0903,.0779,.0831,.0746,.0831,.0746,.0754,.0725,.0754,.0725,.0674,.0719,.0674,.0719,.0596,.073,.0596,.073,.0541,.0758,.0541,.0758,.0455,.0806,.0455,.0806,.037,.0855,.037,.0855,.0316,.0885,.0316,.0885,.0276,.0903,.0276,.0903,.0218,.093,.0218,.093,.0161,.096,.0161,.096,.0125,.0983,.0125,.0983,.006,.1053,.006,.1053,-2e-4,.1126,-2e-4,.1126,-.0064,.1199,-.0064,.1199,-.0131,.1269,-.0131,.1269,-.0238,.1341,-.0238,.1341,-.0353,.1403,-.0353,.1403,-.0473,.1456,-.0473,.1456,-.0594,.1505,-.0594,.1505,-.0756,.155,-.0756,.155,-.0983,.1597,-.0983,.1597,-.1211,.1629,-.1211,.1629,-.1377,.1627,-.1377,.1627,-.1369,.1621,-.1369,.1621,-.1357,.1619,-.1357,.1619,-.1343,.1619,-.1343,.1619,-.1332,.1619,-.1332,.1619,-.1195,.1586,-.1195,.1586,-.0982,.1528,-.0982,.1528,-.0769,.1468,-.0769,.1468,-.0634,.1428,-.0634,.1428,-.0475,.1365,-.0475,.1365,-.0323,.1287,-.0323,.1287,-.018,.1193,-.018,.1193,-.0052,.1082,-.0052,.1082,-.0021,.1048,-.0021,.1048,.001,.1014,.001,.1014,.0043,.0981,.0043,.0981,.0078,.0951,.0078,.0951,.0093,.094,.0093,.094,.0115,.0924,.0115,.0924,.0136,.0908,.0136,.0908,.015,.0895,.015,.0895,.0136,.0901,.0136,.0901,.0124,.0909,.0124,.0909,.0111,.0916,.0111,.0916,.0097,.0921,.0097,.0921,.0102,.0907,.0102,.0907,.0115,.0895,.0115,.0895,.0124,.0886,.0124,.0886,.0121,.0881,.0121,.0881,.0077,.0907,.0077,.0907,.0038,.0941,.0038,.0941,1e-4,.0978,1e-4,.0978,-.0034,.1016,-.0034,.1016,-.0087,.1061,-.0087,.1061,-.0146,.1099,-.0146,.1099,-.0209,.1133,-.0209,.1133,-.0273,.1162,-.0273,.1162,-.0278,.1165,-.0278,.1165,-.0283,.1167,-.0283,.1167,-.0288,.1171,-.0288,.1171,-.0291,.1175,-.0291,.1175,-.0273,.1177,-.0273,.1177,-.0249,.1173,-.0249,.1173,-.0225,.1167,-.0225,.1167,-.0207,.1163,-.0207,.1163,-.028,.1213,-.028,.1213,-.0356,.1259,-.0356,.1259,-.0434,.1301,-.0434,.1301,-.0514,.1339,-.0514,.1339,-.0594,.1365,-.0594,.1365,-.0674,.1388,-.0674,.1388,-.0755,.141,-.0755,.141,-.0835,.1435,-.0835,.1435,-.085,.1441,-.085,.1441,-.0869,.1449,-.0869,.1449,-.0888,.1454,-.0888,.1454,-.0902,.1451,-.0902,.1451,-.0899,.1444,-.0899,.1444,-.0894,.1438,-.0894,.1438,-.0891,.1433,-.0891,.1433,-.0895,.1431,-.0895,.1431,-.0923,.1444,-.0923,.1444,-.095,.1457,-.095,.1457,-.0976,.1471,-.0976,.1471,-.1004,.1485,-.1004,.1485,-.1115,.1524,-.1115,.1524,-.1229,.1558,-.1229,.1558,-.1344,.159,-.1344,.159,-.1457,.1626,-.1457,.1626,-.148,.1626,-.148,.1626,-.151,.1624,-.151,.1624,-.1538,.1618,-.1538,.1618,-.1559,.161,-.1559,.161,-.1559,.1608,-.1559,.1608,-.1559,.1606,-.1559,.1606,-.1559,.1604,-.1559,.1604,-.156,.1602,-.156,.1602,-.1529,.1578,-.1529,.1578,-.1481,.155,-.1481,.155,-.143,.1525,-.143,.1525,-.1394,.1508,-.1394,.1508,-.1318,.1462,-.1318,.1462,-.1245,.1411,-.1245,.1411,-.1176,.1355,-.1176,.1355,-.1112,.1294,-.1112,.1294,-.1071,.1245,-.1071,.1245,-.1013,.1178,-.1013,.1178,-.0953,.1116,-.0953,.1116,-.0902,.1082,-.0902,.1082,-.0939,.1141,-.0939,.1141,-.1004,.1222,-.1004,.1222,-.1071,.1301,-.1071,.1301,-.1117,.1353,-.1117,.1353,-.1163,.1397,-.1163,.1397,-.1212,.1437,-.1212,.1437,-.1262,.1476,-.1262,.1476,-.1313,.1513,-.1313,.1513,-.1327,.1523,-.1327,.1523,-.1345,.1537,-.1345,.1537,-.1362,.1552,-.1362,.1552,-.1371,.1565,-.1371,.1565,-.1338,.1548,-.1338,.1548,-.1289,.1519,-.1289,.1519,-.124,.1491,-.124,.1491,-.1207,.1476,-.1207,.1476,-.1222,.15,-.1222,.15,-.1254,.1523,-.1254,.1523,-.1292,.1542,-.1292,.1542,-.1322,.1557,-.1322,.1557,-.1228,.1521,-.1228,.1521,-.1137,.1477,-.1137,.1477,-.1051,.1424,-.1051,.1424,-.0974,.1361,-.0974,.1361,-.0989,.1366,-.0989,.1366,-.1007,.1378,-.1007,.1378,-.1025,.1391,-.1025,.1391,-.1038,.1401,-.1038,.1401,-.1066,.142,-.1066,.142,-.1096,.1436,-.1096,.1436,-.1127,.1451,-.1127,.1451,-.1158,.1466,-.1158,.1466,-.1114,.1434,-.1114,.1434,-.107,.1403,-.107,.1403,-.1024,.1374,-.1024,.1374,-.0978,.1346,-.0978,.1346,-.0965,.1339,-.0965,.1339,-.0947,.1328,-.0947,.1328,-.093,.1316,-.093,.1316,-.0919,.1307,-.0919,.1307,-.0937,.131,-.0937,.131,-.0963,.1318,-.0963,.1318,-.0988,.1327,-.0988,.1327,-.1005,.1334,-.1005,.1334,-.1012,.1339,-.1012,.1339,-.1018,.1343,-.1018,.1343,-.1022,.1344,-.1022,.1344,-.1024,.134,-.1024,.134,-.1006,.1316,-.1006,.1316,-.0985,.1294,-.0985,.1294,-.0963,.1274,-.0963,.1274,-.0937,.1259,-.0937,.1259,-.0929,.1255,-.0929,.1255,-.0933,.1255,-.0933,.1255,-.0943,.1253,-.0943,.1253,-.0956,.1248,-.0956,.1248,-.0951,.1238,-.0951,.1238,-.094,.1232,-.094,.1232,-.0927,.1227,-.0927,.1227,-.0917,.1219,-.0917,.1219,-.092,.1216,-.092,.1216,-.0924,.1214,-.0924,.1214,-.0928,.1212,-.0928,.1212,-.0931,.121,-.0931,.121,-.0922,.1201,-.0922,.1201,-.0911,.1195,-.0911,.1195,-.0899,.1191,-.0899,.1191,-.0888,.1185,-.0888,.1185,-.0895,.1182,-.0895,.1182,-.0904,.1182,-.0904,.1182,-.0912,.1182,-.0912,.1182,-.0915,.1178,-.0915,.1178,-.0893,.1157,-.0893,.1157,-.0868,.1127,-.0868,.1127,-.0848,.1095,-.0848,.1095,-.0838,.1066,-.0838,.1066,-.0824,.106,-.0824,.106,-.0803,.1056,-.0803,.1056,-.0782,.105,-.0782,.105,-.077,.1043,-.077,.1043,-.0767,.102,-.0767,.102,-.0744,.1,-.0744,.1,-.0715,.0979,-.0715,.0979,-.07,.0953,-.07,.0953,-.0636,.0889,-.0636,.0889,-.0546,.0815,-.0546,.0815,-.0449,.0754,-.0449,.0754,-.0367,.0726,-.0367,.0726,-.0358,.0728,-.0358,.0728,-.0349,.0729,-.0349,.0729,-.0341,.0727,-.0341,.0727,-.0334,.0722,-.0334,.0722,-.0343,.0721,-.0343,.0721,-.0349,.0719,-.0349,.0719,-.0352,.0716,-.0352,.0716,-.0351,.071,-.0351,.071,-.0329,.07,-.0329,.07,-.0306,.0695,-.0306,.0695,-.0281,.0693,-.0281,.0693,-.0257,.0692,-.0257,.0692,-.0241,.0693,-.0241,.0693,-.0221,.0694,-.0221,.0694,-.0202,.0693,-.0202,.0693,-.0189,.0688,-.0189,.0688,-.0199,.0683,-.0199,.0683,-.0212,.0681,-.0212,.0681,-.0225,.068,-.0225,.068,-.0235,.0674,-.0235,.0674,-.0233,.0662,-.0233,.0662,-.0244,.0664,-.0244,.0664,-.0263,.067,-.0263,.067,-.0286,.0675,-.0286,.0675,-.0281,.0669,-.0281,.0669,-.0275,.0664,-.0275,.0664,-.0268,.066,-.0268,.066,-.0262,.0656,-.0262,.0656,-.0215,.0626,-.0215,.0626,-.0145,.0585,-.0145,.0585,-.0074,.0547,-.0074,.0547,-.0023,.0527,-.0023,.0527,.0025,.0532,.0025,.0532,.0072,.0543,.0072,.0543,.0119,.0555,.0119,.0555,.0166,.0561,.0166,.0561,.0182,.0557,.0182,.0557,.0204,.0553,.0204,.0553,.0224,.0548,.0224,.0548,.0232,.0544,.0232,.0544,.0184,.0527,.0184,.0527,.0113,.0508,.0113,.0508,.0041,.0492,.0041,.0492,-9e-4,.0484,-9e-4,.0484,-.0083,.0512,-.0083,.0512,-.0187,.0565,-.0187,.0565,-.0289,.0622,-.0289,.0622,-.0358,.0662,-.0358,.0662,-.0435,.0708,-.0435,.0708,-.051,.0755,-.051,.0755,-.0585,.0805,-.0585,.0805,-.0656,.0858,-.0656,.0858,-.0707,.09,-.0707,.09,-.0758,.0943,-.0758,.0943,-.0811,.0983,-.0811,.0983,-.0866,.1021,-.0866,.1021,-.0939,.1079,-.0939,.1079,-.1006,.1144,-.1006,.1144,-.1072,.1211,-.1072,.1211,-.1138,.1277,-.1138,.1277,-.1188,.1319,-.1188,.1319,-.1239,.1359,-.1239,.1359,-.1292,.1397,-.1292,.1397,-.1346,.1434,-.1346,.1434,-.1401,.1467,-.1401,.1467,-.1483,.1515,-.1483,.1515,-.1562,.1566,-.1562,.1566,-.161,.1607,-.161,.1607,-.1602,.1627,-.1602,.1627,-.1581,.164,-.1581,.164,-.1555,.165,-.1555,.165,-.153,.1657,-.153,.1657,-.1507,.1662,-.1507,.1662,-.1485,.1666,-.1485,.1666,-.1462,.1669,-.1462,.1669,-.1439,.1671,.1908,.2581,.191,.2535,.191,.2535,.1918,.2482,.1918,.2482,.1934,.2434,.1934,.2434,.1963,.2405,.1963,.2405,.1985,.24,.1985,.24,.1999,.2379,.1999,.2379,.2008,.235,.2008,.235,.2015,.2321,.2015,.2321,.2042,.2246,.2042,.2246,.2074,.2172,.2074,.2172,.2097,.2098,.2097,.2098,.2099,.2023,.2099,.2023,.2088,.1989,.2088,.1989,.208,.1962,.208,.1962,.2081,.1949,.2081,.1949,.2097,.196,.2097,.196,.2121,.1982,.2121,.1982,.2146,.2002,.2146,.2002,.2171,.2022,.2171,.2022,.2196,.2041,.2196,.2041,.2137,.1971,.2137,.1971,.2064,.1914,.2064,.1914,.1981,.1867,.1981,.1867,.1896,.1826,.1896,.1826,.1871,.1818,.1871,.1818,.1836,.1809,.1836,.1809,.1801,.1803,.1801,.1803,.1776,.1805,.1774,.1809,.1787,.1815,.1787,.1815,.1808,.1823,.1808,.1823,.1829,.1829,.1829,.1829,.1843,.1834,.1843,.1834,.1895,.1857,.1895,.1857,.1944,.1886,.1944,.1886,.1989,.1921,.1989,.1921,.2027,.1963,.2027,.1963,.2044,.2001,.2044,.2001,.2057,.2041,.2057,.2041,.2064,.2082,.2064,.2082,.2064,.2124,.2064,.2124,.2061,.2139,.2061,.2139,.2056,.2156,.2056,.2156,.2049,.2172,.2049,.2172,.2039,.218,.2039,.218,.2033,.2172,.2033,.2172,.2028,.216,.2028,.216,.2025,.2146,.2025,.2146,.2023,.2135,.2023,.2135,.1993,.207,.1993,.207,.1953,.2018,.1953,.2018,.19,.1979,.19,.1979,.1834,.1952,.1834,.1952,.1823,.1953,.1823,.1953,.1826,.1958,.1826,.1958,.1838,.1966,.1838,.1966,.1854,.1973,.1854,.1973,.1883,.1991,.1883,.1991,.1909,.2013,.1909,.2013,.1933,.2036,.1933,.2036,.1957,.2061,.1957,.2061,.1974,.2093,.1974,.2093,.1994,.2137,.1994,.2137,.201,.2181,.201,.2181,.2014,.2215,.2014,.2215,.2008,.221,.2008,.221,.2002,.22,.2002,.22,.1997,.219,.1997,.219,.1993,.2182,.1993,.2182,.1981,.2158,.1981,.2158,.1968,.2136,.1968,.2136,.1951,.2115,.1951,.2115,.1934,.2096,.1934,.2096,.187,.2057,.187,.2057,.18,.203,.18,.203,.1726,.2013,.1726,.2013,.1652,.2004,.1652,.2004,.1724,.2032,.1724,.2032,.1795,.2064,.1795,.2064,.1859,.2105,.1859,.2105,.1913,.2157,.1913,.2157,.1925,.2181,.1925,.2181,.1936,.2207,.1936,.2207,.1944,.2233,.1944,.2233,.195,.226,.195,.226,.1951,.2274,.1951,.2274,.1952,.2289,.1952,.2289,.195,.2303,.195,.2303,.1943,.2311,.1943,.2311,.1925,.2309,.1925,.2309,.1912,.2323,.1912,.2323,.1899,.2345,.1899,.2345,.1883,.2365,.1883,.2365,.1876,.2422,.1876,.2422,.1876,.2496,.1876,.2496,.1884,.2569,.1884,.2569,.1903,.2622,.1903,.2622,.1905,.2613,.1905,.2613,.1907,.2599,.1907,.2599,.1908,.2587,.1908,.2587,.1908,.2581,-.4651,.0913,-.4651,.0882,-.4651,.0882,-.4638,.0852,-.4638,.0852,-.462,.0822,-.462,.0822,-.4604,.0792,-.4604,.0792,-.4609,.0789,-.4609,.0789,-.4615,.0787,-.4615,.0787,-.4621,.0784,-.4621,.0784,-.4626,.0781,-.4626,.0781,-.4621,.0772,-.4621,.0772,-.4615,.0764,-.4615,.0764,-.4607,.0757,-.4607,.0757,-.4602,.0749,-.4602,.0749,-.4602,.0739,-.4602,.0739,-.4605,.073,-.4605,.073,-.461,.072,-.461,.072,-.4613,.071,-.4613,.071,-.4605,.0696,-.4605,.0696,-.4588,.0683,-.4588,.0683,-.4568,.0673,-.4568,.0673,-.4551,.0665,-.4551,.0665,-.4567,.0656,-.4567,.0656,-.4582,.0646,-.4582,.0646,-.4591,.0635,-.4591,.0635,-.459,.0621,-.459,.0621,-.4579,.0614,-.4579,.0614,-.4567,.0608,-.4567,.0608,-.4557,.0601,-.4557,.0601,-.455,.0592,-.455,.0592,-.4562,.0581,-.4562,.0581,-.4582,.0574,-.4582,.0574,-.4603,.057,-.4603,.057,-.4621,.0569,-.4621,.0569,-.4637,.0568,-.4637,.0568,-.4653,.0567,-.4653,.0567,-.4662,.057,-.4662,.057,-.466,.0577,-.466,.0577,-.4648,.0584,-.4648,.0584,-.4636,.0595,-.4636,.0595,-.4626,.0607,-.4626,.0607,-.4624,.062,-.4624,.062,-.4637,.0619,-.4637,.0619,-.4657,.0615,-.4657,.0615,-.4677,.0611,-.4677,.0611,-.469,.0608,-.469,.0608,-.466,.0623,-.466,.0623,-.4628,.064,-.4628,.064,-.4608,.0656,-.4608,.0656,-.4615,.0669,-.4615,.0669,-.4646,.0667,-.4646,.0667,-.4667,.0668,-.4667,.0668,-.4672,.0673,-.4672,.0673,-.4655,.0685,-.4655,.0685,-.4643,.0696,-.4643,.0696,-.4628,.0714,-.4628,.0714,-.4616,.073,-.4616,.073,-.4611,.0741,-.4611,.0741,-.4634,.0743,-.4634,.0743,-.4672,.0741,-.4672,.0741,-.4711,.0738,-.4711,.0738,-.4734,.074,-.4734,.074,-.4718,.0751,-.4718,.0751,-.4696,.076,-.4696,.076,-.4676,.077,-.4676,.077,-.4668,.0783,-.4668,.0783,-.4678,.0788,-.4678,.0788,-.4693,.079,-.4693,.079,-.4709,.0789,-.4709,.0789,-.4722,.0788,-.4722,.0788,-.4708,.0795,-.4708,.0795,-.4694,.08,-.4694,.08,-.4679,.0806,-.4679,.0806,-.4665,.0813,-.4665,.0813,-.4665,.0826,-.4665,.0826,-.4684,.0828,-.4684,.0828,-.4713,.0826,-.4713,.0826,-.474,.0825,-.474,.0825,-.4731,.0834,-.4731,.0834,-.4718,.084,-.4718,.084,-.4706,.0846,-.4706,.0846,-.4699,.0855,-.4699,.0855,-.4714,.0859,-.4714,.0859,-.4739,.0857,-.4739,.0857,-.4765,.0855,-.4765,.0855,-.4781,.0857,-.4781,.0857,-.4779,.0862,-.4779,.0862,-.4774,.0865,-.4774,.0865,-.4768,.0866,-.4768,.0866,-.4762,.0866,-.4762,.0866,-.4737,.0871,-.4737,.0871,-.4714,.088,-.4714,.088,-.4691,.0891,-.4691,.0891,-.4668,.0903,-.4668,.0903,-.4699,.0901,-.4699,.0901,-.4732,.0898,-.4732,.0898,-.4756,.0901,-.4756,.0901,-.4759,.0914,-.4759,.0914,-.4721,.0933,-.4721,.0933,-.4682,.0943,-.4682,.0943,-.4655,.0938,-.4655,.0938,-.4651,.0913,.1672,.2708,.1712,.2657,.1712,.2657,.1751,.259,.1751,.259,.1776,.2521,.1776,.2521,.1774,.246,.1774,.246,.1765,.2444,.1765,.2444,.1753,.2426,.1753,.2426,.1739,.2411,.1739,.2411,.1724,.2404,.1724,.2404,.1722,.2422,.1722,.2422,.1731,.2443,.1731,.2443,.1745,.2465,.1745,.2465,.1757,.2483,.1757,.2483,.1677,.2423,.1677,.2423,.1586,.2378,.1586,.2378,.1489,.2348,.1489,.2348,.1389,.2331,.1389,.2331,.1385,.2331,.1385,.2331,.1381,.2331,.1381,.2331,.1377,.2331,.1377,.2331,.1373,.2332,.1373,.2332,.1397,.2343,.1397,.2343,.1435,.2354,.1435,.2354,.1473,.2363,.1473,.2363,.1499,.237,.1499,.237,.1542,.2382,.1542,.2382,.1584,.2398,.1584,.2398,.1625,.2416,.1625,.2416,.1662,.244,.1662,.244,.169,.2475,.169,.2475,.1706,.2514,.1706,.2514,.1705,.255,.1705,.255,.1682,.258,.1681,.2575,.168,.255,.168,.255,.1668,.2522,.1668,.2522,.165,.2496,.165,.2496,.1631,.2476,.1631,.2476,.1618,.2466,.1618,.2466,.1605,.2457,.1605,.2457,.1593,.2454,.1593,.2454,.1586,.246,.1586,.246,.1594,.2474,.1594,.2474,.1606,.249,.1606,.249,.1614,.2506,.1614,.2506,.1613,.252,.1613,.252,.1609,.2517,.1609,.2517,.1607,.2512,.1607,.2512,.1605,.2507,.1605,.2507,.1603,.2503,.1603,.2503,.1595,.2498,.1595,.2498,.1585,.2495,.1585,.2495,.1575,.2496,.1575,.2496,.1567,.25,.1567,.25,.159,.252,.159,.252,.1616,.2538,.1616,.2538,.1631,.2552,.1631,.2552,.1623,.2557,.1623,.2557,.1605,.2551,.1605,.2551,.1587,.2545,.1587,.2545,.157,.2544,.157,.2544,.1559,.2553,.1559,.2553,.1563,.2558,.1563,.2558,.1571,.256,.1571,.256,.158,.256,.158,.256,.1588,.2561,.1588,.2561,.1582,.2574,.1582,.2574,.1563,.2576,.1563,.2576,.1539,.2572,.1539,.2572,.1515,.2566,.1515,.2566,.1532,.2576,.1532,.2576,.1548,.2587,.1548,.2587,.1561,.26,.1561,.26,.1567,.2616,.1567,.2616,.1574,.2622,.1574,.2622,.1582,.2626,.1582,.2626,.159,.263,.159,.263,.1598,.2635,.1598,.2635,.1607,.2654,.1607,.2654,.1616,.2685,.1616,.2685,.1626,.2715,.1626,.2715,.1638,.2732,.1638,.2732,.1646,.2728,.1646,.2728,.1657,.272,.1657,.272,.1667,.2712,.1667,.2712,.1672,.2708,-.1522,.196,-.1517,.1958,-.1517,.1958,-.1512,.1956,-.1512,.1956,-.1506,.1955,-.1506,.1955,-.15,.1954,-.15,.1954,-.1486,.1961,-.1486,.1961,-.1473,.1972,-.1473,.1972,-.1459,.1982,-.1459,.1982,-.1445,.1986,-.1445,.1986,-.143,.1977,-.143,.1977,-.1412,.1964,-.1412,.1964,-.1394,.1953,-.1394,.1953,-.138,.1952,-.138,.1952,-.1375,.1961,-.1375,.1961,-.1371,.197,-.1371,.197,-.1366,.1979,-.1366,.1979,-.136,.1986,-.136,.1986,-.1351,.1984,-.1351,.1984,-.1339,.1979,-.1339,.1979,-.1328,.1974,-.1328,.1974,-.132,.1969,-.132,.1969,-.1301,.1966,-.1301,.1966,-.1282,.1966,-.1282,.1966,-.1262,.1968,-.1262,.1968,-.1242,.1967,-.1242,.1967,-.1228,.1967,-.1228,.1967,-.1214,.197,-.1214,.197,-.12,.1977,-.12,.1977,-.1187,.1984,-.1187,.1984,-.1179,.1983,-.1179,.1983,-.1172,.1978,-.1172,.1978,-.1166,.1973,-.1166,.1973,-.1159,.1967,-.1159,.1967,-.1147,.1962,-.1147,.1962,-.1133,.1959,-.1133,.1959,-.112,.1955,-.112,.1955,-.1112,.1947,-.1112,.1947,-.1105,.1949,-.1105,.1949,-.1099,.1955,-.1099,.1955,-.1093,.1962,-.1093,.1962,-.1087,.1968,-.1087,.1968,-.1075,.1966,-.1075,.1966,-.1062,.1955,-.1062,.1955,-.1048,.1942,-.1048,.1942,-.1037,.1933,-.1037,.1933,-.1027,.1939,-.1027,.1939,-.1018,.1947,-.1018,.1947,-.1008,.1954,-.1008,.1954,-.0998,.1956,-.0998,.1956,-.0986,.1951,-.0986,.1951,-.0974,.1944,-.0974,.1944,-.0962,.1936,-.0962,.1936,-.095,.193,-.095,.193,-.0944,.1933,-.0944,.1933,-.0939,.194,-.0939,.194,-.0934,.1948,-.0934,.1948,-.0929,.1954,-.0929,.1954,-.092,.1951,-.092,.1951,-.0912,.1946,-.0912,.1946,-.0904,.194,-.0904,.194,-.0896,.1934,-.0896,.1934,-.087,.193,-.087,.193,-.0841,.1932,-.0841,.1932,-.0814,.1932,-.0814,.1932,-.0794,.1921,-.0794,.1921,-.0764,.1908,-.0764,.1908,-.0729,.1906,-.0729,.1906,-.0693,.1905,-.0693,.1905,-.0663,.1893,-.0663,.1893,-.066,.186,-.066,.186,-.0665,.1821,-.0665,.1821,-.0678,.1784,-.0678,.1784,-.0697,.1758,-.0697,.1758,-.0704,.1761,-.0704,.1761,-.0704,.1769,-.0704,.1769,-.0701,.178,-.0701,.178,-.0697,.1791,-.0697,.1791,-.0694,.1815,-.0694,.1815,-.0693,.184,-.0693,.184,-.0698,.1863,-.0698,.1863,-.0711,.1877,-.0711,.1877,-.0725,.1855,-.0725,.1855,-.0741,.1819,-.0741,.1819,-.0757,.1783,-.0757,.1783,-.0769,.1759,-.0769,.1759,-.0773,.1765,-.0773,.1765,-.0772,.1775,-.0772,.1775,-.0768,.1785,-.0768,.1785,-.0765,.1794,-.0765,.1794,-.0765,.1823,-.0765,.1823,-.0771,.185,-.0771,.185,-.0785,.1872,-.0785,.1872,-.0808,.1884,-.0808,.1884,-.0819,.1865,-.0819,.1865,-.0825,.1827,-.0825,.1827,-.0831,.1788,-.0831,.1788,-.0841,.1767,-.0841,.1767,-.0846,.1799,-.0846,.1799,-.0847,.1832,-.0847,.1832,-.085,.1864,-.085,.1864,-.0858,.1895,-.0858,.1895,-.0871,.1902,-.0871,.1902,-.088,.1885,-.088,.1885,-.0886,.1855,-.0886,.1855,-.0892,.1824,-.0892,.1824,-.0901,.1853,-.0901,.1853,-.0912,.1884,-.0912,.1884,-.0925,.1904,-.0925,.1904,-.0944,.1903,-.0944,.1903,-.095,.1888,-.095,.1888,-.0953,.1872,-.0953,.1872,-.0954,.1856,-.0954,.1856,-.0955,.184,-.0955,.184,-.0958,.185,-.0958,.185,-.0962,.1863,-.0962,.1863,-.0967,.1876,-.0967,.1876,-.0972,.1884,-.0972,.1884,-.0975,.188,-.0975,.188,-.0978,.1874,-.0978,.1874,-.098,.1869,-.098,.1869,-.0984,.1865,-.0984,.1865,-.0991,.1877,-.0991,.1877,-.0996,.189,-.0996,.189,-.1002,.1902,-.1002,.1902,-.1011,.1911,-.1011,.1911,-.1022,.1914,-.1022,.1914,-.1031,.1913,-.1031,.1913,-.1038,.1907,-.1038,.1907,-.1041,.1896,-.1041,.1896,-.1041,.1872,-.1041,.1872,-.104,.1834,-.104,.1834,-.104,.1796,-.104,.1796,-.1039,.1772,-.1039,.1772,-.1049,.1803,-.1049,.1803,-.1058,.1835,-.1058,.1835,-.1069,.1866,-.1069,.1866,-.1081,.1896,-.1081,.1896,-.1085,.1904,-.1085,.1904,-.109,.1912,-.109,.1912,-.1096,.1917,-.1096,.1917,-.1103,.1917,-.1103,.1917,-.1103,.1909,-.1103,.1909,-.1102,.1902,-.1102,.1902,-.1102,.1895,-.1102,.1895,-.1103,.1888,-.1103,.1888,-.1114,.1889,-.1114,.1889,-.1125,.19,-.1125,.19,-.1136,.1914,-.1136,.1914,-.1147,.1924,-.1147,.1924,-.1157,.1921,-.1157,.1921,-.116,.1911,-.116,.1911,-.116,.1899,-.116,.1899,-.1157,.1886,-.1157,.1886,-.1155,.1863,-.1155,.1863,-.1155,.1839,-.1155,.1839,-.1156,.1816,-.1156,.1816,-.1159,.1792,-.1159,.1792,-.1167,.1821,-.1167,.1821,-.1176,.1863,-.1176,.1863,-.1186,.1904,-.1186,.1904,-.1199,.1929,-.1199,.1929,-.121,.1914,-.121,.1914,-.1213,.1889,-.1213,.1889,-.1212,.1863,-.1212,.1863,-.1211,.1841,-.1211,.1841,-.1219,.187,-.1219,.187,-.123,.1899,-.123,.1899,-.1244,.1925,-.1244,.1925,-.1266,.1943,-.1266,.1943,-.127,.1939,-.127,.1939,-.1271,.1931,-.1271,.1931,-.1271,.1923,-.1271,.1923,-.1273,.1915,-.1273,.1915,-.1281,.1927,-.1281,.1927,-.1287,.1938,-.1287,.1938,-.1292,.1943,-.1292,.1943,-.1295,.1937,-.1295,.1937,-.1291,.1915,-.1291,.1915,-.1287,.1883,-.1287,.1883,-.1284,.185,-.1284,.185,-.1284,.1828,-.1287,.183,-.1304,.1873,-.1304,.1873,-.1319,.1916,-.1319,.1916,-.134,.1943,-.134,.1943,-.1368,.1938,-.1368,.1938,-.1365,.1907,-.1365,.1907,-.1349,.1867,-.1349,.1867,-.1335,.1829,-.1335,.1829,-.1342,.1808,-.1342,.1808,-.1356,.1829,-.1356,.1829,-.1373,.1865,-.1373,.1865,-.1388,.1901,-.1388,.1901,-.1401,.1924,-.1401,.1924,-.1418,.1931,-.1418,.1931,-.1423,.1908,-.1423,.1908,-.1421,.187,-.1421,.187,-.1419,.183,-.1419,.183,-.1425,.1852,-.1425,.1852,-.1433,.1884,-.1433,.1884,-.1443,.1915,-.1443,.1915,-.1452,.1935,-.1452,.1935,-.1459,.1931,-.1459,.1931,-.1463,.1923,-.1463,.1923,-.1467,.1915,-.1467,.1915,-.1473,.1908,-.1473,.1908,-.1478,.191,-.1478,.191,-.1483,.1914,-.1483,.1914,-.1487,.1917,-.1487,.1917,-.1493,.1918,-.1493,.1918,-.1495,.1911,-.1495,.1911,-.1498,.1904,-.1498,.1904,-.1501,.1898,-.1501,.1898,-.1507,.1894,-.1507,.1894,-.1517,.1901,-.1517,.1901,-.1529,.1914,-.1529,.1914,-.1542,.1929,-.1542,.1929,-.1552,.1937,-.1552,.1937,-.1562,.1939,-.1562,.1939,-.1568,.1946,-.1568,.1946,-.157,.1956,-.157,.1956,-.1566,.1966,-.1566,.1966,-.1557,.1967,-.1557,.1967,-.1542,.1965,-.1542,.1965,-.1528,.1962,-.1528,.1962,-.1522,.196,.1632,.2961,.1636,.2873,.1636,.2873,.1624,.2783,.1624,.2783,.1595,.2699,.1595,.2699,.1544,.2628,.1544,.2628,.1401,.2555,.1401,.2555,.1236,.2524,.1236,.2524,.1074,.2542,.1074,.2542,.094,.2615,.094,.2615,.0952,.2611,.0952,.2611,.0969,.2602,.0969,.2602,.0985,.2593,.0985,.2593,.0996,.2588,.0996,.2588,.1207,.2555,.1207,.2555,.1401,.2603,.1401,.2603,.1545,.2727,.1545,.2727,.1608,.2916,.1608,.2916,.1607,.2937,.1607,.2937,.1607,.2968,.1607,.2968,.1608,.2998,.1608,.2998,.1611,.3018,.1611,.3018,.1623,.3011,.1623,.3011,.1629,.2991,.1629,.2991,.1631,.297,.1631,.297,.1632,.2961,-.4652,.1399,-.4648,.138,-.4648,.138,-.4654,.1349,-.4654,.1349,-.466,.1317,-.466,.1317,-.4659,.1296,-.4659,.1296,-.4654,.1291,-.4654,.1291,-.4649,.1287,-.4649,.1287,-.4643,.1283,-.4643,.1283,-.4638,.1278,-.4638,.1278,-.4642,.1265,-.4642,.1265,-.4658,.1255,-.4658,.1255,-.4675,.1244,-.4675,.1244,-.468,.1231,-.468,.1231,-.4673,.1226,-.4673,.1226,-.4665,.122,-.4665,.122,-.4659,.1213,-.4659,.1213,-.4658,.1206,-.4658,.1206,-.4663,.1201,-.4663,.1201,-.467,.1198,-.467,.1198,-.4677,.1194,-.4677,.1194,-.4683,.119,-.4683,.119,-.4681,.118,-.4681,.118,-.4673,.1172,-.4673,.1172,-.4663,.1164,-.4663,.1164,-.4655,.1156,-.4655,.1156,-.4657,.115,-.4657,.115,-.4661,.1144,-.4661,.1144,-.4665,.1139,-.4665,.1139,-.467,.1134,-.467,.1134,-.4674,.1121,-.4674,.1121,-.4675,.1107,-.4675,.1107,-.4672,.1094,-.4672,.1094,-.4665,.1083,-.4665,.1083,-.4658,.1079,-.4658,.1079,-.4652,.1075,-.4652,.1075,-.4647,.107,-.4647,.107,-.4645,.1064,-.4645,.1064,-.4652,.1055,-.4652,.1055,-.4662,.1047,-.4662,.1047,-.4672,.104,-.4672,.104,-.4677,.103,-.4677,.103,-.4673,.1015,-.4673,.1015,-.4668,.1001,-.4668,.1001,-.4665,.0988,-.4665,.0988,-.4672,.098,-.4672,.098,-.4699,.0973,-.4699,.0973,-.4738,.0967,-.4738,.0967,-.4776,.0962,-.4776,.0962,-.4803,.0963,-.4803,.0963,-.4782,.0973,-.4782,.0973,-.4749,.0982,-.4749,.0982,-.4716,.0992,-.4716,.0992,-.4699,.1005,-.4699,.1005,-.4703,.1009,-.4703,.1009,-.4709,.1011,-.4709,.1011,-.4715,.1012,-.4715,.1012,-.4721,.1012,-.4721,.1012,-.4744,.1015,-.4744,.1015,-.4766,.1024,-.4766,.1024,-.4787,.1035,-.4787,.1035,-.4808,.1046,-.4808,.1046,-.4789,.1051,-.4789,.1051,-.477,.1055,-.477,.1055,-.4751,.1058,-.4751,.1058,-.4732,.1059,-.4732,.1059,-.4722,.1058,-.4722,.1058,-.4711,.1057,-.4711,.1057,-.4701,.1058,-.4701,.1058,-.4691,.1062,-.4691,.1062,-.4699,.1069,-.4699,.1069,-.4717,.1075,-.4717,.1075,-.4739,.1082,-.4739,.1082,-.4753,.109,-.4753,.109,-.4744,.1091,-.4744,.1091,-.4735,.1091,-.4735,.1091,-.4727,.1091,-.4727,.1091,-.472,.1095,-.472,.1095,-.4736,.1109,-.4736,.1109,-.4763,.1116,-.4763,.1116,-.4792,.112,-.4792,.112,-.4817,.1123,-.4817,.1123,-.4797,.1125,-.4797,.1125,-.4778,.1127,-.4778,.1127,-.4758,.1129,-.4758,.1129,-.4739,.113,-.4739,.113,-.4728,.113,-.4728,.113,-.4718,.1131,-.4718,.1131,-.471,.1134,-.471,.1134,-.4707,.1141,-.4707,.1141,-.473,.115,-.473,.115,-.4768,.1158,-.4768,.1158,-.4807,.1165,-.4807,.1165,-.4831,.1172,-.4831,.1172,-.4807,.1181,-.4807,.1181,-.4767,.1188,-.4767,.1188,-.4728,.1195,-.4728,.1195,-.4707,.1207,-.4707,.1207,-.4729,.122,-.4729,.122,-.4766,.1228,-.4766,.1228,-.4805,.1234,-.4805,.1234,-.4833,.124,-.4833,.124,-.4832,.1241,-.4832,.1241,-.4831,.1242,-.4831,.1242,-.4831,.1243,-.483,.1244,-.4795,.1247,-.4795,.1247,-.4757,.1249,-.4757,.1249,-.4725,.1257,-.4725,.1257,-.4711,.1278,-.4711,.1278,-.4731,.1282,-.4731,.1282,-.4758,.1292,-.4758,.1292,-.4786,.1304,-.4786,.1304,-.4805,.1312,-.4805,.1312,-.4785,.1309,-.4785,.1309,-.4756,.1305,-.4756,.1305,-.4727,.1303,-.4727,.1303,-.4707,.1304,-.4707,.1304,-.4713,.1311,-.4713,.1311,-.4722,.1315,-.4722,.1315,-.4732,.1319,-.4732,.1319,-.474,.1325,-.474,.1325,-.4731,.1328,-.4731,.1328,-.4714,.1327,-.4714,.1327,-.4698,.1324,-.4698,.1324,-.4685,.1325,-.4685,.1325,-.4702,.1341,-.4702,.1341,-.4731,.1357,-.4731,.1357,-.4761,.1372,-.4761,.1372,-.4784,.1382,-.4784,.1382,-.4756,.1387,-.4756,.1387,-.4717,.1395,-.4717,.1395,-.4679,.14,-.4679,.14,-.4652,.1399,.1319,.3026,.1323,.302,.1323,.302,.1328,.3017,.1328,.3017,.1333,.3015,.1333,.3015,.1341,.3016,.1341,.3016,.1381,.299,.1381,.299,.1423,.2944,.1423,.2944,.1461,.2891,.1461,.2891,.1487,.2849,.1487,.2849,.15,.2813,.15,.2813,.1504,.2782,.1504,.2782,.15,.2752,.15,.2752,.1487,.2716,.1487,.2716,.1454,.2678,.1454,.2678,.141,.265,.141,.265,.136,.263,.136,.263,.1309,.2616,.1309,.2616,.128,.2612,.128,.2612,.1239,.2607,.1239,.2607,.1199,.2604,.1199,.2604,.1171,.2606,.1171,.2606,.1198,.262,.1198,.262,.1244,.2633,.1244,.2633,.129,.2645,.129,.2645,.1321,.2655,.1321,.2655,.134,.2668,.134,.2668,.1358,.2683,.1358,.2683,.1375,.27,.1375,.27,.1389,.2718,.1389,.2718,.1388,.2732,.1388,.2732,.1386,.2749,.1386,.2749,.1382,.2765,.1382,.2765,.1375,.2775,.1375,.2775,.1366,.2766,.1366,.2766,.1353,.275,.1353,.275,.1341,.2734,.1341,.2734,.1332,.2724,.1332,.2724,.1315,.2717,.1315,.2717,.1296,.2714,.1296,.2714,.1277,.2713,.1277,.2713,.1259,.2713,.1259,.2713,.1268,.2725,.1268,.2725,.128,.2743,.128,.2743,.1291,.2761,.1291,.2761,.1296,.2775,.1296,.2775,.1286,.2771,.1286,.2771,.1277,.2764,.1277,.2764,.1268,.2756,.1268,.2756,.126,.2748,.126,.2748,.1241,.2736,.1241,.2736,.122,.2726,.122,.2726,.1198,.2719,.1198,.2719,.1176,.2714,.1176,.2714,.1196,.2724,.1196,.2724,.1215,.2734,.1215,.2734,.1233,.2746,.1233,.2746,.1249,.2761,.1249,.2761,.126,.2774,.126,.2774,.1274,.2789,.1274,.2789,.1287,.2806,.1287,.2806,.129,.282,.129,.282,.1276,.2826,.1276,.2826,.1258,.2828,.1258,.2828,.1241,.2827,.1241,.2827,.1227,.2822,.1227,.2822,.1219,.2816,.1219,.2816,.121,.2811,.121,.2811,.1201,.2808,.1201,.2808,.1192,.281,.1192,.281,.1171,.281,.1171,.281,.115,.2807,.115,.2807,.1129,.2803,.1129,.2803,.1108,.2797,.1108,.2797,.1132,.2812,.1132,.2812,.117,.2837,.117,.2837,.1207,.2861,.1207,.2861,.1231,.2876,.1231,.2876,.1252,.2901,.1252,.2901,.1278,.2936,.1278,.2936,.1302,.2972,.1302,.2972,.1314,.3001,.1314,.3001,.1304,.2996,.1304,.2996,.1294,.2984,.1294,.2984,.1285,.2971,.1285,.2971,.1278,.2959,.1278,.2959,.122,.2909,.122,.2909,.1129,.2851,.1129,.2851,.1034,.2798,.1034,.2798,.0963,.2765,.0963,.2765,.0932,.2757,.0932,.2757,.0889,.2748,.0889,.2748,.0846,.2741,.0846,.2741,.0815,.274,.0815,.274,.0838,.2752,.0838,.2752,.0864,.2761,.0864,.2761,.089,.2767,.089,.2767,.0915,.2774,.0915,.2774,.1009,.2812,.1009,.2812,.1096,.2864,.1096,.2864,.1177,.2927,.1177,.2927,.125,.2996,.125,.2996,.1262,.301,.1262,.301,.1277,.3026,.1277,.3026,.1293,.3039,.1293,.3039,.1308,.3043,.1308,.3043,.1311,.3039,.1311,.3039,.1315,.3034,.1315,.3034,.1318,.3028,.1318,.3028,.1319,.3026,.0742,.3513,.0748,.3504,.0748,.3504,.0752,.3495,.0752,.3495,.0754,.3484,.0754,.3484,.0754,.3474,.0754,.3474,.0757,.346,.0757,.346,.0769,.3449,.0769,.3449,.0786,.3441,.0786,.3441,.0803,.3434,.0803,.3434,.0864,.3389,.0864,.3389,.092,.3331,.092,.3331,.0957,.3265,.0957,.3265,.096,.3198,.096,.3198,.0947,.3179,.0947,.3179,.0931,.3157,.0931,.3157,.0917,.3139,.0917,.3139,.0914,.313,.0914,.313,.0973,.316,.0973,.316,.1019,.3211,.1019,.3211,.1056,.3272,.1056,.3272,.1082,.3336,.1082,.3336,.1085,.3351,.1085,.3351,.1089,.3373,.1089,.3373,.1095,.3394,.1095,.3394,.1101,.3408,.1101,.3408,.1115,.3377,.1115,.3377,.1118,.3336,.1118,.3336,.1112,.3293,.1112,.3293,.1102,.3257,.1102,.3257,.1095,.3245,.1095,.3245,.1086,.3229,.1086,.3229,.1079,.3213,.1079,.3213,.1078,.32,.1078,.32,.109,.321,.109,.321,.1102,.3229,.1102,.3229,.1114,.3249,.1114,.3249,.1123,.3263,.1123,.3263,.1141,.3246,.1141,.3246,.1158,.3218,.1158,.3218,.1171,.3187,.1171,.3187,.118,.3162,.118,.3162,.1183,.3136,.1183,.3136,.1182,.3106,.1182,.3106,.1176,.3076,.1176,.3076,.1164,.3055,.1164,.3055,.1148,.306,.1148,.306,.1139,.308,.1139,.308,.1133,.3106,.1133,.3106,.1125,.313,.1125,.313,.1115,.3139,.1115,.3139,.1106,.3145,.1106,.3145,.1094,.3146,.1094,.3146,.108,.3143,.108,.3143,.1073,.314,.1073,.314,.1066,.3136,.1066,.3136,.1058,.3134,.1058,.3134,.1051,.3133,.1051,.3133,.1047,.3147,.1047,.3147,.1045,.3155,.1045,.3155,.104,.3157,.104,.3157,.103,.3152,.103,.3152,.0952,.3116,.0952,.3116,.0873,.3082,.0873,.3082,.0795,.3047,.0795,.3047,.072,.3006,.072,.3006,.0707,.2997,.0707,.2997,.0688,.2984,.0688,.2984,.0669,.2972,.0669,.2972,.0655,.2965,.0655,.2965,.0684,.2998,.0684,.2998,.0731,.3036,.0731,.3036,.0782,.3072,.0782,.3072,.0821,.3095,.0821,.3095,.0848,.3122,.0848,.3122,.0873,.3152,.0873,.3152,.0895,.3184,.0895,.3184,.0914,.3217,.0914,.3217,.092,.3242,.092,.3242,.0919,.3269,.0919,.3269,.0914,.3295,.0914,.3295,.0904,.3319,.0904,.3319,.0894,.3321,.0894,.3321,.0892,.3306,.0892,.3306,.0895,.3282,.0895,.3282,.09,.3259,.09,.3259,.0897,.3227,.0897,.3227,.0889,.3194,.0889,.3194,.0876,.3172,.0876,.3172,.0859,.3175,.0859,.3175,.0872,.3213,.0872,.3213,.0883,.3239,.0883,.3239,.0884,.3247,.0884,.3247,.0866,.3231,.0866,.3231,.0841,.3215,.0841,.3215,.0815,.3202,.0815,.3202,.0788,.319,.0788,.319,.076,.318,.076,.318,.0751,.3182,.0751,.3182,.0761,.3189,.0761,.3189,.078,.32,.078,.32,.08,.3209,.08,.3209,.0814,.3217,.0814,.3217,.0831,.3228,.0831,.3228,.0845,.324,.0845,.324,.0853,.3253,.0853,.3253,.0846,.3254,.0846,.3254,.0836,.3247,.0836,.3247,.0826,.3237,.0826,.3237,.0815,.3231,.0815,.3231,.0803,.3241,.0803,.3241,.079,.3253,.079,.3253,.078,.3266,.078,.3266,.0778,.328,.0778,.328,.078,.3314,.078,.3314,.077,.335,.077,.335,.0751,.3378,.0751,.3378,.0724,.339,.0724,.339,.0718,.3385,.0718,.3385,.071,.3378,.071,.3378,.0703,.3369,.0703,.3369,.0697,.3364,.0697,.3364,.0653,.3326,.0653,.3326,.0588,.3274,.0588,.3274,.0522,.3224,.0522,.3224,.0472,.3196,.0472,.3196,.0507,.3271,.0507,.3271,.0571,.3333,.0571,.3333,.0641,.3394,.0641,.3394,.0692,.3465,.0692,.3465,.0696,.3479,.0696,.3479,.0702,.3498,.0702,.3498,.0709,.3516,.0709,.3516,.0718,.3527,.0718,.3527,.0725,.3525,.0725,.3525,.0732,.352,.0732,.352,.0739,.3516,.0739,.3516,.0742,.3513,-.3944,.2706,-.3931,.27,-.3931,.27,-.3913,.2694,-.3913,.2694,-.3895,.2687,-.3895,.2687,-.3885,.2679,-.3885,.2679,-.3893,.2668,-.3893,.2668,-.3909,.2658,-.3909,.2658,-.3929,.2651,-.3929,.2651,-.3944,.2643,-.3944,.2643,-.3952,.2634,-.3952,.2634,-.3957,.2624,-.3957,.2624,-.3962,.2613,-.3962,.2613,-.3969,.2603,-.3969,.2603,-.398,.2598,-.398,.2598,-.3992,.2596,-.3992,.2596,-.4004,.2595,-.4004,.2595,-.4016,.2592,-.4016,.2592,-.4022,.2585,-.4022,.2585,-.4026,.2576,-.4026,.2576,-.4028,.2566,-.4028,.2566,-.403,.2556,-.403,.2556,-.4047,.2541,-.4047,.2541,-.4073,.2528,-.4073,.2528,-.4095,.2514,-.4095,.2514,-.4101,.2499,-.4101,.2499,-.4094,.2479,-.4094,.2479,-.4097,.2466,-.4097,.2466,-.4107,.2463,-.4107,.2463,-.4121,.2477,-.4121,.2477,-.4133,.2489,-.4133,.2489,-.4151,.2506,-.4151,.2506,-.4169,.2523,-.4169,.2523,-.418,.2536,-.418,.2536,-.4171,.2539,-.4171,.2539,-.416,.2534,-.416,.2534,-.4149,.2527,-.4149,.2527,-.4138,.2521,-.4138,.2521,-.4136,.2525,-.4136,.2525,-.4134,.2529,-.4134,.2529,-.4131,.2534,-.4131,.2534,-.4126,.2537,-.4126,.2537,-.4109,.2544,-.4109,.2544,-.4121,.256,-.4121,.256,-.4148,.2584,-.4148,.2584,-.4173,.2613,-.4173,.2613,-.415,.2608,-.415,.2608,-.4114,.2594,-.4114,.2594,-.408,.2578,-.408,.2578,-.4063,.2567,-.4063,.2567,-.4055,.2567,-.4055,.2567,-.4048,.2573,-.4048,.2573,-.4042,.2582,-.4042,.2582,-.404,.2592,-.404,.2592,-.4054,.2607,-.4054,.2607,-.408,.2627,-.408,.2627,-.4104,.2648,-.4104,.2648,-.4116,.2664,-.4116,.2664,-.4087,.2654,-.4087,.2654,-.4059,.2639,-.4059,.2639,-.403,.2626,-.403,.2626,-.4001,.2622,-.4001,.2622,-.3991,.2628,-.3991,.2628,-.399,.2636,-.399,.2636,-.3996,.2645,-.3996,.2645,-.4008,.2653,-.4008,.2653,-.4025,.2668,-.4025,.2668,-.4047,.2691,-.4047,.2691,-.4068,.2716,-.4068,.2716,-.4081,.2733,-.4081,.2733,-.4072,.273,-.4072,.273,-.4062,.2723,-.4062,.2723,-.4052,.2715,-.4052,.2715,-.4044,.2709,-.4044,.2709,-.4015,.2687,-.4015,.2687,-.3984,.2668,-.3984,.2668,-.3962,.266,-.3962,.266,-.3959,.2674,-.3959,.2674,-.3977,.2705,-.3977,.2705,-.3999,.2733,-.3999,.2733,-.402,.2762,-.402,.2762,-.4038,.2793,-.4038,.2793,-.4033,.2797,-.4033,.2797,-.4026,.2792,-.4026,.2792,-.4017,.2781,-.4017,.2781,-.401,.2771,-.401,.2771,-.3994,.2754,-.3994,.2754,-.3978,.2737,-.3978,.2737,-.3961,.2721,-.3961,.2721,-.3944,.2706,-.0986,.3644,-.097,.3638,-.097,.3638,-.0954,.3633,-.0954,.3633,-.0938,.3629,-.0938,.3629,-.0921,.3627,-.0921,.3627,-.088,.3613,-.088,.3613,-.0832,.3588,-.0832,.3588,-.079,.3558,-.079,.3558,-.0763,.3526,-.0763,.3526,-.0728,.3519,-.0728,.3519,-.0675,.3524,-.0675,.3524,-.0621,.3533,-.0621,.3533,-.0582,.3537,-.0582,.3537,-.0532,.353,-.0532,.353,-.0482,.3519,-.0482,.3519,-.0433,.3505,-.0433,.3505,-.0386,.3488,-.0386,.3488,-.0366,.348,-.0366,.348,-.0346,.3469,-.0346,.3469,-.0331,.3455,-.0331,.3455,-.0327,.3438,-.0327,.3438,-.0335,.3438,-.0335,.3438,-.0343,.3441,-.0343,.3441,-.0351,.3445,-.0351,.3445,-.0359,.3449,-.0359,.3449,-.0412,.3467,-.0412,.3467,-.0467,.3478,-.0467,.3478,-.0523,.3482,-.0523,.3482,-.058,.3479,-.058,.3479,-.0699,.3423,-.0699,.3423,-.0775,.3324,-.0775,.3324,-.0805,.32,-.0805,.32,-.0785,.3067,-.0785,.3067,-.074,.3004,-.074,.3004,-.068,.2955,-.068,.2955,-.0611,.293,-.0611,.293,-.0539,.2939,-.0539,.2939,-.0511,.2968,-.0511,.2968,-.0498,.3001,-.0498,.3001,-.05,.3036,-.05,.3036,-.0519,.3069,-.0519,.3069,-.0529,.3074,-.0529,.3074,-.0543,.3082,-.0543,.3082,-.0556,.309,-.0556,.309,-.0564,.3097,-.0564,.3097,-.054,.3095,-.054,.3095,-.0516,.3082,-.0516,.3082,-.0494,.3062,-.0494,.3062,-.0478,.3042,-.0478,.3042,-.0473,.3004,-.0473,.3004,-.0485,.2966,-.0485,.2966,-.0509,.2932,-.0509,.2932,-.054,.2906,-.054,.2906,-.068,.2904,-.068,.2904,-.0785,.2981,-.0785,.2981,-.0845,.3109,-.0845,.3109,-.0846,.3261,-.0846,.3261,-.0823,.3318,-.0823,.3318,-.0796,.3373,-.0796,.3373,-.0766,.3427,-.0766,.3427,-.0733,.348,-.0733,.348,-.0761,.3469,-.0761,.3469,-.0788,.3457,-.0788,.3457,-.0815,.3446,-.0815,.3446,-.0841,.3433,-.0841,.3433,-.0936,.3366,-.0936,.3366,-.1009,.329,-.1009,.329,-.1064,.3201,-.1064,.3201,-.1105,.3093,-.1105,.3093,-.1118,.3009,-.1118,.3009,-.1122,.2919,-.1122,.2919,-.1105,.284,-.1105,.284,-.1055,.2791,-.1055,.2791,-.1059,.2809,-.1059,.2809,-.1072,.2832,-.1072,.2832,-.1086,.2855,-.1086,.2855,-.1096,.2873,-.1096,.2873,-.11,.2885,-.11,.2885,-.1104,.2899,-.1104,.2899,-.1106,.2913,-.1106,.2913,-.1102,.2923,-.1102,.2923,-.1096,.2916,-.1096,.2916,-.1091,.2907,-.1091,.2907,-.1087,.2898,-.1087,.2898,-.1084,.2889,-.1084,.2889,-.1067,.2856,-.1067,.2856,-.1046,.2825,-.1046,.2825,-.1023,.2796,-.1023,.2796,-.0998,.2769,-.0998,.2769,-.0985,.2757,-.0985,.2757,-.0974,.2754,-.0974,.2754,-.0971,.276,-.0971,.276,-.0979,.2775,-.0979,.2775,-.0992,.279,-.0992,.279,-.1003,.2807,-.1003,.2807,-.1012,.2825,-.1012,.2825,-.1017,.2844,-.1017,.2844,-.1017,.2846,-.1017,.2846,-.1017,.2848,-.1017,.2848,-.1016,.285,-.1016,.285,-.1015,.2851,-.1015,.2851,-.0977,.2817,-.0977,.2817,-.0937,.2764,-.0937,.2764,-.0896,.272,-.0896,.272,-.0857,.2709,-.0857,.2709,-.0877,.2733,-.0877,.2733,-.091,.2765,-.091,.2765,-.0943,.2798,-.0943,.2798,-.096,.2823,-.096,.2823,-.0944,.2812,-.0944,.2812,-.0921,.2793,-.0921,.2793,-.0898,.2774,-.0898,.2774,-.0883,.2762,-.0883,.2762,-.088,.2763,-.088,.2763,-.0881,.2765,-.0881,.2765,-.0883,.2767,-.0883,.2767,-.0885,.2771,-.0885,.2771,-.0907,.2797,-.0907,.2797,-.0935,.2832,-.0935,.2832,-.0959,.2868,-.0959,.2868,-.0969,.2898,-.0969,.2898,-.0953,.2885,-.0953,.2885,-.0939,.2868,-.0939,.2868,-.0928,.2849,-.0928,.2849,-.0916,.2831,-.0916,.2831,-.0878,.2795,-.0878,.2795,-.0834,.2764,-.0834,.2764,-.0787,.2739,-.0787,.2739,-.0738,.2722,-.0738,.2722,-.0671,.2716,-.0671,.2716,-.0603,.2718,-.0603,.2718,-.0536,.2727,-.0536,.2727,-.0471,.2745,-.0471,.2745,-.0445,.2761,-.0445,.2761,-.0419,.2777,-.0419,.2777,-.0394,.2795,-.0394,.2795,-.037,.2814,-.037,.2814,-.0329,.2868,-.0329,.2868,-.0296,.2927,-.0296,.2927,-.0274,.299,-.0274,.299,-.0268,.3054,-.0268,.3054,-.0282,.3107,-.0282,.3107,-.0304,.3157,-.0304,.3157,-.0333,.3204,-.0333,.3204,-.0368,.3245,-.0368,.3245,-.0413,.327,-.0413,.327,-.046,.3284,-.046,.3284,-.0509,.3288,-.0509,.3288,-.0559,.328,-.0559,.328,-.0603,.3255,-.0603,.3255,-.0634,.3221,-.0634,.3221,-.0653,.3177,-.0653,.3177,-.0659,.3123,-.0659,.3123,-.0656,.3112,-.0656,.3112,-.0655,.31,-.0655,.31,-.0656,.3091,-.0656,.3091,-.0663,.3085,-.0663,.3085,-.068,.3095,-.068,.3095,-.0689,.3113,-.0689,.3113,-.0693,.3136,-.0693,.3136,-.0692,.3159,-.0692,.3159,-.068,.3203,-.068,.3203,-.0659,.3245,-.0659,.3245,-.063,.3283,-.063,.3283,-.0595,.3313,-.0595,.3313,-.0493,.3331,-.0493,.3331,-.0401,.3297,-.0401,.3297,-.0325,.3225,-.0325,.3225,-.0274,.3128,-.0274,.3128,-.0271,.3114,-.0271,.3114,-.0268,.31,-.0268,.31,-.0264,.3087,-.0264,.3087,-.0257,.3075,-.0257,.3075,-.0255,.3101,-.0255,.3101,-.0258,.314,-.0258,.314,-.0262,.3179,-.0262,.3179,-.0266,.3206,-.0266,.3206,-.0261,.3182,-.0261,.3182,-.0256,.3158,-.0256,.3158,-.0252,.3134,-.0252,.3134,-.0248,.3109,-.0248,.3109,-.0251,.3016,-.0251,.3016,-.0274,.2923,-.0274,.2923,-.0317,.2838,-.0317,.2838,-.0378,.2768,-.0378,.2768,-.0453,.2727,-.0453,.2727,-.0535,.2696,-.0535,.2696,-.062,.2679,-.062,.2679,-.0705,.2678,-.0705,.2678,-.075,.2694,-.075,.2694,-.0792,.2719,-.0792,.2719,-.0834,.2744,-.0834,.2744,-.0879,.276,-.0879,.276,-.0843,.2728,-.0843,.2728,-.0787,.2697,-.0787,.2697,-.0726,.2672,-.0726,.2672,-.0678,.2658,-.0678,.2658,-.066,.2656,-.066,.2656,-.0653,.2653,-.0653,.2653,-.0654,.2647,-.0654,.2647,-.0661,.2633,-.0661,.2633,-.0656,.2633,-.0656,.2633,-.065,.2633,-.065,.2633,-.0644,.2634,-.0644,.2634,-.0639,.2633,-.0639,.2633,-.0646,.2631,-.0646,.2631,-.0653,.263,-.0653,.263,-.0661,.263,-.0661,.263,-.0668,.2631,-.0668,.2631,-.0733,.2646,-.0733,.2646,-.0797,.2665,-.0797,.2665,-.0859,.2687,-.0859,.2687,-.092,.2713,-.092,.2713,-.0935,.2719,-.0935,.2719,-.095,.2724,-.095,.2724,-.0966,.2728,-.0966,.2728,-.0982,.2727,-.0982,.2727,-.1023,.2743,-.1023,.2743,-.1082,.2776,-.1082,.2776,-.1141,.281,-.1141,.281,-.1181,.2829,-.1181,.2829,-.1221,.2841,-.1221,.2841,-.1269,.2868,-.1269,.2868,-.1314,.2901,-.1314,.2901,-.1346,.2929,-.1346,.2929,-.1378,.2991,-.1378,.2991,-.1394,.306,-.1394,.306,-.1399,.3133,-.1399,.3133,-.1396,.3204,-.1396,.3204,-.1395,.3217,-.1395,.3217,-.1395,.323,-.1395,.323,-.1397,.3243,-.1397,.3243,-.14,.3256,-.14,.3256,-.1394,.3264,-.1394,.3264,-.1387,.3273,-.1387,.3273,-.1383,.3282,-.1383,.3282,-.1383,.329,-.1383,.329,-.1391,.3297,-.1391,.3297,-.1389,.3317,-.1389,.3317,-.1379,.3337,-.1379,.3337,-.1365,.3345,-.1365,.3345,-.1361,.335,-.1361,.335,-.1358,.3356,-.1358,.3356,-.1356,.3363,-.1356,.3363,-.1354,.3369,-.1354,.3369,-.1334,.3431,-.1334,.3431,-.1292,.3502,-.1292,.3502,-.124,.3568,-.124,.3568,-.1191,.3613,-.1191,.3613,-.1146,.3631,-.1146,.3631,-.1088,.3645,-.1088,.3645,-.1031,.3651,-.1031,.3651,-.0986,.3644,-.1669,.3807,-.1649,.3805,-.1649,.3805,-.1617,.3803,-.1617,.3803,-.1586,.3801,-.1586,.3801,-.1566,.38,-.1566,.38,-.1477,.3783,-.1477,.3783,-.1388,.3762,-.1388,.3762,-.1301,.3739,-.1301,.3739,-.1215,.3711,-.1215,.3711,-.1168,.3699,-.1168,.3699,-.1122,.3688,-.1122,.3688,-.1095,.3675,-.1095,.3675,-.1108,.3658,-.1108,.3658,-.1197,.3644,-.1197,.3644,-.1288,.3646,-.1288,.3646,-.1379,.3648,-.1379,.3648,-.1467,.3634,-.1467,.3634,-.152,.3601,-.152,.3601,-.1568,.3558,-.1568,.3558,-.1613,.3513,-.1613,.3513,-.1659,.3469,-.1662,.3471,-.1619,.3551,-.1619,.3551,-.155,.3616,-.155,.3616,-.1465,.3667,-.1465,.3667,-.1376,.3705,-.1376,.3705,-.1422,.3696,-.1422,.3696,-.1483,.3674,-.1483,.3674,-.1544,.3648,-.1544,.3648,-.1586,.3627,-.1586,.3627,-.172,.3468,-.172,.3468,-.1776,.3278,-.1776,.3278,-.1753,.3083,-.1753,.3083,-.1648,.2909,-.1648,.2909,-.1636,.2899,-.1636,.2899,-.1619,.2885,-.1619,.2885,-.1603,.2871,-.1603,.2871,-.1593,.286,-.1593,.286,-.1632,.2872,-.1632,.2872,-.1682,.2912,-.1682,.2912,-.1733,.2954,-.1733,.2954,-.1772,.2975,-.1772,.2975,-.1791,.2973,-.1791,.2973,-.1809,.2971,-.1809,.2971,-.1824,.2974,-.1824,.2974,-.1831,.2986,-.1831,.2986,-.1823,.2989,-.1823,.2989,-.1813,.2989,-.1813,.2989,-.1804,.299,-.1804,.299,-.1797,.2994,-.1797,.2994,-.1813,.3006,-.1813,.3006,-.184,.3019,-.184,.3019,-.1867,.3032,-.1867,.3032,-.1885,.3041,-.1885,.3041,-.1896,.308,-.1896,.308,-.1914,.3143,-.1914,.3143,-.1932,.3206,-.1932,.3206,-.1941,.3246,-.1941,.3246,-.1941,.3249,-.194,.325,-.1938,.3249,-.1938,.3249,-.193,.3228,-.193,.3228,-.192,.3199,-.192,.3199,-.1911,.3174,-.1911,.3174,-.1901,.3164,-.1901,.3164,-.1876,.3136,-.1876,.3136,-.1858,.31,-.1858,.31,-.1839,.3068,-.1839,.3068,-.181,.305,-.181,.305,-.1801,.3045,-.1801,.3045,-.1793,.3037,-.1793,.3037,-.1785,.303,-.1785,.303,-.1775,.3027,-.1775,.3027,-.1772,.3044,-.1772,.3044,-.1774,.3067,-.1774,.3067,-.1778,.309,-.1778,.309,-.1783,.3109,-.1783,.3109,-.1789,.3147,-.1789,.3147,-.1794,.3186,-.1794,.3186,-.1798,.3224,-.1798,.3224,-.1801,.3263,-.1801,.3263,-.179,.3337,-.179,.3337,-.1773,.341,-.1773,.341,-.1748,.3481,-.1748,.3481,-.1717,.3549,-.1717,.3549,-.1695,.3578,-.1695,.3578,-.1671,.3607,-.1671,.3607,-.1647,.3635,-.1647,.3635,-.1622,.3661,-.1622,.3661,-.1584,.3686,-.1584,.3686,-.1545,.3711,-.1545,.3711,-.1522,.3733,-.1522,.3733,-.1535,.3745,-.1535,.3745,-.16,.3746,-.16,.3746,-.1666,.3742,-.1666,.3742,-.173,.3729,-.173,.3729,-.1789,.3704,-.1789,.3704,-.1854,.3651,-.1854,.3651,-.191,.3586,-.191,.3586,-.1957,.3514,-.1957,.3514,-.1997,.3439,-.1997,.3439,-.1975,.3505,-.1975,.3505,-.1947,.357,-.1947,.357,-.1912,.363,-.1912,.363,-.1868,.3684,-.1868,.3684,-.1855,.3697,-.1855,.3697,-.1835,.3715,-.1835,.3715,-.1816,.3733,-.1816,.3733,-.1806,.3747,-.1806,.3747,-.1828,.3742,-.1828,.3742,-.186,.3723,-.186,.3723,-.1893,.3703,-.1893,.3703,-.1916,.3695,-.1916,.3695,-.1922,.3701,-.1922,.3701,-.1922,.3706,-.1922,.3706,-.1916,.3709,-.1916,.3709,-.1906,.3711,-.1906,.3711,-.1889,.3724,-.1889,.3724,-.1866,.3748,-.1866,.3748,-.1842,.3772,-.1842,.3772,-.1826,.3787,-.1826,.3787,-.1788,.3799,-.1788,.3799,-.1748,.3807,-.1748,.3807,-.1708,.381,-.1708,.381,-.1669,.3807,-.246,.3848,-.2433,.3846,-.2433,.3846,-.2431,.3838,-.2431,.3838,-.2449,.3827,-.2449,.3827,-.2484,.3813,-.2484,.3813,-.2534,.3792,-.2534,.3792,-.2583,.3768,-.2583,.3768,-.2631,.3742,-.2631,.3742,-.2678,.3713,-.2678,.3713,-.2688,.3705,-.2688,.3705,-.2698,.3697,-.2698,.3697,-.2706,.3693,-.2706,.3693,-.2711,.3699,-.2711,.3699,-.2691,.372,-.2691,.372,-.2657,.375,-.2657,.375,-.2622,.378,-.2622,.378,-.2601,.3801,-.2601,.3801,-.2644,.3791,-.2644,.3791,-.2693,.376,-.2693,.376,-.274,.3721,-.274,.3721,-.2775,.3688,-.2775,.3688,-.2824,.3621,-.2824,.3621,-.2861,.3545,-.2861,.3545,-.2881,.3464,-.2881,.3464,-.2881,.3384,-.2881,.3384,-.287,.3336,-.287,.3336,-.2859,.3288,-.2859,.3288,-.2847,.324,-.2847,.324,-.2834,.3192,-.2834,.3192,-.2809,.318,-.2809,.318,-.277,.3165,-.277,.3165,-.2733,.3149,-.2733,.3149,-.271,.3135,-.271,.3135,-.2714,.3121,-.2714,.3121,-.2729,.3117,-.2729,.3117,-.2749,.3121,-.2749,.3121,-.277,.3128,-.277,.3128,-.2832,.3184,-.2832,.3184,-.2872,.3263,-.2872,.3263,-.2892,.3352,-.2892,.3352,-.2895,.3441,-.2895,.3441,-.2882,.3512,-.2882,.3512,-.2861,.3581,-.2861,.3581,-.2833,.3648,-.2833,.3648,-.2796,.3711,-.2796,.3711,-.2727,.3768,-.2727,.3768,-.2644,.3807,-.2644,.3807,-.2552,.3832,-.2552,.3832,-.246,.3848,-.2055,.3948,-.1992,.394,-.1992,.394,-.193,.3928,-.193,.3928,-.1869,.3913,-.1869,.3913,-.1808,.3897,-.1808,.3897,-.1702,.3886,-.1702,.3886,-.1595,.3881,-.1595,.3881,-.149,.387,-.149,.387,-.1393,.3837,-.1393,.3837,-.139,.3833,-.139,.3833,-.1396,.3831,-.1396,.3831,-.1406,.3831,-.1406,.3831,-.1416,.3832,-.1416,.3832,-.1504,.3837,-.1504,.3837,-.1591,.3837,-.1591,.3837,-.1679,.3834,-.1679,.3834,-.1766,.3827,-.1766,.3827,-.1868,.3803,-.1868,.3803,-.1965,.3758,-.1965,.3758,-.205,.3695,-.205,.3695,-.2112,.3615,-.2112,.3615,-.2129,.3576,-.2129,.3576,-.2143,.3536,-.2143,.3536,-.2156,.3495,-.2156,.3495,-.2166,.3454,-.2166,.3454,-.2169,.3391,-.2169,.3391,-.2165,.331,-.2165,.331,-.2152,.3231,-.2152,.3231,-.213,.3175,-.213,.3175,-.2128,.3179,-.2128,.3179,-.2128,.3185,-.2128,.3185,-.2127,.319,-.2127,.319,-.2124,.3193,-.2124,.3193,-.2104,.3167,-.2104,.3167,-.2076,.3125,-.2076,.3125,-.2049,.3084,-.2049,.3084,-.2031,.3057,-.2031,.3057,-.2031,.3049,-.2031,.3049,-.2038,.3045,-.2038,.3045,-.2048,.3044,-.2048,.3044,-.2058,.3045,-.2058,.3045,-.2094,.3077,-.2094,.3077,-.2128,.313,-.2128,.313,-.2157,.3187,-.2157,.3187,-.2175,.3233,-.2175,.3233,-.2185,.3342,-.2185,.3342,-.2175,.3453,-.2175,.3453,-.2147,.3561,-.2147,.3561,-.2102,.3663,-.2102,.3663,-.206,.3718,-.206,.3718,-.2011,.3768,-.2011,.3768,-.1956,.3812,-.1956,.3812,-.1897,.3849,-.1897,.3849,-.1881,.3855,-.1881,.3855,-.1858,.3865,-.1858,.3865,-.1835,.3875,-.1835,.3875,-.182,.3883,-.182,.3883,-.1823,.3891,-.1823,.3891,-.1834,.389,-.1834,.389,-.185,.3885,-.185,.3885,-.1866,.3879,-.1866,.3879,-.1926,.3867,-.1926,.3867,-.1988,.3862,-.1988,.3862,-.205,.3856,-.205,.3856,-.211,.3843,-.211,.3843,-.2174,.3805,-.2174,.3805,-.2231,.3755,-.2231,.3755,-.228,.3697,-.228,.3697,-.232,.3634,-.232,.3634,-.236,.3508,-.236,.3508,-.2373,.3372,-.2373,.3372,-.2346,.3249,-.2346,.3249,-.2269,.3161,-.2269,.3161,-.2269,.3175,-.2269,.3175,-.228,.3194,-.228,.3194,-.2292,.3213,-.2292,.3213,-.2299,.3229,-.2299,.3229,-.2298,.3235,-.2298,.3235,-.2297,.3238,-.2297,.3238,-.2294,.3236,-.2294,.3236,-.2292,.323,-.2292,.323,-.2281,.3213,-.2281,.3213,-.2265,.3191,-.2265,.3191,-.2247,.3171,-.2247,.3171,-.2232,.3157,-.2232,.3157,-.2234,.3174,-.2234,.3174,-.2244,.3195,-.2244,.3195,-.2257,.3216,-.2257,.3216,-.2266,.3232,-.2266,.3232,-.227,.3251,-.227,.3251,-.227,.3265,-.227,.3265,-.2266,.3271,-.2266,.3271,-.2257,.3264,-.2257,.3264,-.2236,.3231,-.2236,.3231,-.2217,.3196,-.2217,.3196,-.2197,.3163,-.2197,.3163,-.2172,.3133,-.2172,.3133,-.2157,.3118,-.2157,.3118,-.2154,.3106,-.2154,.3106,-.2163,.31,-.2163,.31,-.2184,.3101,-.2184,.3101,-.2224,.3115,-.2224,.3115,-.2263,.3133,-.2263,.3133,-.2302,.3152,-.2302,.3152,-.234,.3171,-.234,.3171,-.2353,.3227,-.2353,.3227,-.2367,.3284,-.2367,.3284,-.2378,.334,-.2378,.334,-.2386,.3397,-.2386,.3397,-.2376,.3518,-.2376,.3518,-.2341,.3638,-.2341,.3638,-.2283,.3747,-.2283,.3747,-.2204,.384,-.2204,.384,-.2183,.3858,-.2183,.3858,-.217,.3872,-.217,.3872,-.217,.3881,-.217,.3881,-.2188,.3884,-.2188,.3884,-.2417,.3791,-.2417,.3791,-.257,.3615,-.257,.3615,-.2622,.3396,-.2622,.3396,-.2548,.3175,-.2548,.3175,-.2535,.3162,-.2535,.3162,-.2521,.315,-.2521,.315,-.2507,.3141,-.2507,.3141,-.249,.3135,-.249,.3135,-.2484,.3142,-.2484,.3142,-.2489,.3153,-.2489,.3153,-.2498,.3166,-.2498,.3166,-.2506,.3178,-.2506,.3178,-.2517,.3215,-.2517,.3215,-.2524,.3254,-.2524,.3254,-.2527,.3294,-.2527,.3294,-.253,.3333,-.253,.3333,-.2519,.3294,-.2519,.3294,-.2507,.3254,-.2507,.3254,-.2493,.3216,-.2493,.3216,-.2474,.318,-.2474,.318,-.2464,.3168,-.2464,.3168,-.245,.315,-.245,.315,-.2437,.3131,-.2437,.3131,-.243,.3118,-.243,.3118,-.2448,.3114,-.2448,.3114,-.2472,.3115,-.2472,.3115,-.2497,.3118,-.2497,.3118,-.2516,.3123,-.2516,.3123,-.2589,.3179,-.2589,.3179,-.2627,.3274,-.2627,.3274,-.2639,.3384,-.2639,.3384,-.2632,.3489,-.2632,.3489,-.2609,.3558,-.2609,.3558,-.2579,.3624,-.2579,.3624,-.2543,.3687,-.2543,.3687,-.2501,.3747,-.2501,.3747,-.2474,.3773,-.2474,.3773,-.2446,.3798,-.2446,.3798,-.2417,.3823,-.2417,.3823,-.2388,.3847,-.2388,.3847,-.231,.3887,-.231,.3887,-.2228,.3918,-.2228,.3918,-.2142,.3939,-.2142,.3939,-.2055,.3948,.0187,.4533,.0192,.4514,.0192,.4514,.0198,.4496,.0198,.4496,.0205,.4477,.0205,.4477,.0215,.4461,.0215,.4461,.025,.4459,.025,.4459,.0304,.4469,.0304,.4469,.0358,.448,.0358,.448,.0395,.4482,.0395,.4482,.0391,.4452,.0391,.4452,.0354,.4434,.0354,.4434,.0302,.4422,.0302,.4422,.0253,.441,.0253,.441,.0244,.4381,.0244,.4381,.025,.4331,.025,.4331,.0255,.4283,.0255,.4283,.0245,.4261,.0245,.4261,.0232,.4285,.0232,.4285,.0217,.4323,.0217,.4323,.0204,.4362,.0204,.4362,.0196,.4389,.0196,.4389,.0137,.4378,.0137,.4378,.0073,.4367,.0073,.4367,.0031,.4367,.0031,.4367,.0036,.4387,.0036,.4387,.007,.4401,.007,.4401,.0104,.4413,.0104,.4413,.014,.4424,.014,.4424,.0175,.4434,.0175,.4434,.0167,.447,.0167,.447,.0156,.4514,.0156,.4514,.0153,.4556,.0153,.4556,.0164,.4586,.0164,.4586,.017,.4576,.017,.4576,.0178,.4558,.0178,.4558,.0184,.4541,.0184,.4541,.0187,.4533,-.2296,.4993,-.2253,.4954,-.2253,.4954,-.2214,.491,-.2214,.491,-.2175,.4866,-.2175,.4866,-.2132,.4826,-.2132,.4826,-.2049,.4774,-.2049,.4774,-.1963,.4728,-.1963,.4728,-.1873,.4687,-.1873,.4687,-.1782,.465,-.1782,.465,-.1716,.4629,-.1716,.4629,-.1622,.4601,-.1622,.4601,-.1526,.4579,-.1526,.4579,-.1459,.4573,-.1459,.4573,-.1446,.4567,-.1446,.4567,-.1434,.4559,-.1434,.4559,-.1422,.4553,-.1422,.4553,-.1409,.455,-.1409,.455,-.14,.4553,-.14,.4553,-.1391,.4557,-.1391,.4557,-.1382,.4559,-.1382,.4559,-.1373,.4561,-.1373,.4561,-.1358,.4555,-.1358,.4555,-.1346,.4546,-.1346,.4546,-.1333,.4537,-.1333,.4537,-.1319,.4531,-.1319,.4531,-.1309,.4532,-.1309,.4532,-.1299,.4534,-.1299,.4534,-.1288,.4537,-.1288,.4537,-.1278,.4537,-.1278,.4537,-.1266,.4532,-.1266,.4532,-.1254,.4525,-.1254,.4525,-.1242,.4519,-.1242,.4519,-.1229,.4516,-.1229,.4516,-.1223,.4517,-.1223,.4517,-.1217,.4517,-.1217,.4517,-.1211,.4516,-.1211,.4516,-.1205,.4515,-.1205,.4515,-.119,.4507,-.119,.4507,-.1167,.4508,-.1167,.4508,-.1145,.451,-.1145,.451,-.1129,.4502,-.1129,.4502,-.1097,.4491,-.1097,.4491,-.1062,.4489,-.1062,.4489,-.1027,.4487,-.1027,.4487,-.0995,.4476,-.0995,.4476,-.097,.4468,-.097,.4468,-.0944,.4463,-.0944,.4463,-.0918,.4458,-.0918,.4458,-.0894,.4448,-.0894,.4448,-.0882,.4439,-.0882,.4439,-.0869,.4432,-.0869,.4432,-.0856,.4429,-.0856,.4429,-.0842,.4433,-.0842,.4433,-.0829,.4436,-.0829,.4436,-.0815,.4437,-.0815,.4437,-.0801,.4435,-.0801,.4435,-.079,.4428,-.079,.4428,-.0777,.4418,-.0777,.4418,-.0757,.4415,-.0757,.4415,-.0735,.4416,-.0735,.4416,-.0715,.4413,-.0715,.4413,-.0706,.4405,-.0706,.4405,-.0699,.4395,-.0699,.4395,-.0691,.4385,-.0691,.4385,-.0682,.4378,-.0682,.4378,-.0665,.4375,-.0665,.4375,-.0648,.4375,-.0648,.4375,-.063,.4377,-.063,.4377,-.0612,.4379,-.0612,.4379,-.0539,.4377,-.0539,.4377,-.0465,.4362,-.0465,.4362,-.0395,.4338,-.0395,.4338,-.033,.4304,-.033,.4304,-.0318,.4293,-.0318,.4293,-.0309,.428,-.0309,.428,-.03,.4267,-.03,.4267,-.0291,.4254,-.0291,.4254,-.0279,.425,-.0279,.425,-.0261,.4251,-.0261,.4251,-.0243,.4253,-.0243,.4253,-.023,.4254,-.023,.4254,-.0179,.4236,-.0179,.4236,-.0131,.4211,-.0131,.4211,-.0083,.4185,-.0083,.4185,-.0032,.4167,-.0032,.4167,.0015,.4159,.0015,.4159,.0061,.4145,.0061,.4145,.0105,.4124,.0105,.4124,.0145,.4098,.0145,.4098,.0158,.4084,.0158,.4084,.0178,.4064,.0178,.4064,.0199,.4045,.0199,.4045,.0214,.4033,.0214,.4033,.0219,.4031,.0219,.4031,.0223,.4028,.0223,.4028,.0227,.4024,.0227,.4024,.0228,.402,.0228,.402,.0219,.4011,.0219,.4011,.0204,.4005,.0204,.4005,.0191,.3999,.0191,.3999,.0189,.3991,.0189,.3991,.0206,.3986,.0206,.3986,.0233,.3977,.0233,.3977,.026,.3969,.026,.3969,.0277,.3964,.0277,.3964,.0341,.3929,.0341,.3929,.04,.3883,.04,.3883,.0449,.3829,.0449,.3829,.0488,.3768,.0488,.3768,.0494,.3749,.0494,.3749,.05,.3729,.05,.3729,.0507,.371,.0507,.371,.0517,.3692,.0517,.3692,.0552,.3655,.0552,.3655,.0592,.3621,.0592,.3621,.063,.3587,.063,.3587,.0661,.3547,.0661,.3547,.0671,.3508,.0671,.3508,.067,.3467,.067,.3467,.0659,.3428,.0659,.3428,.0637,.3396,.0637,.3396,.0623,.3399,.0623,.3399,.0625,.3426,.0625,.3426,.0632,.3463,.0632,.3463,.0629,.3497,.0629,.3497,.0619,.3476,.0619,.3476,.0607,.3442,.0607,.3442,.0596,.3408,.0596,.3408,.0588,.3386,.0588,.3386,.0575,.3377,.0575,.3377,.0563,.3375,.0563,.3375,.0555,.338,.0555,.338,.0558,.3393,.0558,.3393,.0581,.341,.0581,.341,.0589,.3444,.0589,.3444,.0587,.3483,.0587,.3483,.0576,.3517,.0576,.3517,.0572,.3507,.0572,.3507,.057,.3497,.057,.3497,.0569,.3485,.0569,.3485,.0566,.3475,.0566,.3475,.0547,.3472,.0547,.3472,.0521,.3477,.0521,.3477,.0495,.349,.0495,.349,.0477,.3506,.0477,.3506,.048,.351,.048,.351,.0485,.3513,.0485,.3513,.0491,.3515,.0491,.3515,.0497,.3517,.0497,.3517,.0493,.3521,.0493,.3521,.0488,.3524,.0488,.3524,.0482,.3526,.0482,.3526,.0478,.3529,.0478,.3529,.0482,.3545,.0482,.3545,.0489,.3553,.0489,.3553,.0497,.3552,.0497,.3552,.0504,.354,.0504,.354,.051,.3527,.051,.3527,.0518,.3514,.0518,.3514,.0528,.3505,.0528,.3505,.054,.3503,.054,.3503,.054,.3522,.054,.3522,.0535,.3544,.0535,.3544,.0526,.3565,.0526,.3565,.0514,.3579,.0514,.3579,.0509,.3579,.0509,.3579,.0508,.3587,.0508,.3587,.0508,.3597,.0508,.3597,.0503,.3606,.0503,.3606,.0487,.3593,.0487,.3593,.0471,.357,.0471,.357,.0456,.3544,.0456,.3544,.0444,.3525,.0444,.3525,.0336,.3427,.0336,.3427,.0196,.3362,.0196,.3362,.0047,.3341,.0047,.3341,-.0092,.3375,-.0092,.3375,-.0109,.3388,-.0109,.3388,-.0126,.3402,-.0126,.3402,-.0141,.3417,-.0141,.3417,-.0156,.3433,-.0156,.3433,-.0179,.348,-.0179,.348,-.0195,.3535,-.0195,.3535,-.0198,.3589,-.0198,.3589,-.0181,.3633,-.0181,.3633,-.0175,.3629,-.0175,.3629,-.0171,.3632,-.0171,.3632,-.0168,.364,-.0168,.364,-.0165,.3651,-.0165,.3651,-.0079,.3743,-.0079,.3743,.0048,.3788,.0048,.3788,.0181,.3779,.0181,.3779,.0284,.3713,.0284,.3713,.0291,.3699,.0291,.3699,.0297,.3684,.0297,.3684,.0302,.3668,.0302,.3668,.0305,.3652,.0305,.3652,.0305,.3643,.0305,.3643,.0304,.3633,.0304,.3633,.0301,.3626,.0301,.3626,.0295,.3622,.0295,.3622,.0287,.3631,.0287,.3631,.028,.3646,.028,.3646,.0273,.3662,.0273,.3662,.0269,.3674,.0269,.3674,.0142,.375,.0142,.375,-9e-4,.3735,-9e-4,.3735,-.013,.3648,-.013,.3648,-.017,.351,-.017,.351,-.0158,.3481,-.0158,.3481,-.0143,.3453,-.0143,.3453,-.0124,.3427,-.0124,.3427,-.0102,.3404,-.0102,.3404,9e-4,.3371,9e-4,.3371,.014,.3381,.014,.3381,.0268,.3424,.0268,.3424,.0374,.3489,.0374,.3489,.0408,.3536,.0408,.3536,.0434,.3588,.0434,.3588,.045,.3644,.045,.3644,.0455,.3701,.0455,.3701,.0425,.3778,.0425,.3778,.0367,.3852,.0367,.3852,.0294,.3912,.0294,.3912,.0217,.3944,.0217,.3944,.023,.3933,.023,.3933,.025,.3919,.025,.3919,.0271,.3906,.0271,.3906,.0286,.3897,.0286,.3897,.0337,.3847,.0337,.3847,.0376,.3784,.0376,.3784,.0398,.3714,.0398,.3714,.0398,.3644,.0398,.3644,.0387,.3615,.0387,.3615,.0372,.3587,.0372,.3587,.0354,.3561,.0354,.3561,.0335,.3536,.0335,.3536,.0221,.3461,.0221,.3461,.0095,.3425,.0095,.3425,-.0028,.3437,-.0028,.3437,-.0132,.3506,-.0132,.3506,-.0133,.3515,-.0133,.3515,-.0122,.351,-.0122,.351,-.0108,.3499,-.0108,.3499,-.0097,.3489,-.0097,.3489,-3e-4,.3454,-3e-4,.3454,.0106,.3461,.0106,.3461,.0211,.35,.0211,.35,.03,.3562,.03,.3562,.0316,.3585,.0316,.3585,.033,.3609,.033,.3609,.0342,.3634,.0342,.3634,.0353,.366,.0353,.366,.0353,.3679,.0353,.3679,.0353,.3698,.0353,.3698,.0351,.3717,.0351,.3717,.0348,.3735,.0348,.3735,.0327,.3773,.0327,.3773,.0299,.3808,.0299,.3808,.0268,.3839,.0268,.3839,.0233,.3867,.0233,.3867,.0199,.3883,.0199,.3883,.0163,.3896,.0163,.3896,.0126,.3907,.0126,.3907,.0089,.3915,.0089,.3915,.0014,.3912,.0014,.3912,-.0061,.3897,-.0061,.3897,-.0132,.387,-.0132,.387,-.0196,.3831,-.0196,.3831,-.0239,.3782,-.0239,.3782,-.0273,.3724,-.0273,.3724,-.0295,.3662,-.0295,.3662,-.0303,.3598,-.0303,.3598,-.0278,.3514,-.0278,.3514,-.0236,.3434,-.0236,.3434,-.0184,.3359,-.0184,.3359,-.0128,.3288,-.0128,.3288,-.0102,.326,-.0102,.326,-.0074,.3235,-.0074,.3235,-.0046,.3209,-.0046,.3209,-.0018,.3184,-.0018,.3184,-.001,.3177,-.001,.3177,-1e-4,.3172,-1e-4,.3172,9e-4,.3168,9e-4,.3168,.0019,.3168,.0019,.3168,.0026,.317,.0026,.317,.003,.3167,.003,.3167,.0032,.3161,.0032,.3161,.0032,.3152,.0032,.3152,.004,.3132,.004,.3132,.0051,.3116,.0051,.3116,.0066,.3106,.0066,.3106,.0085,.3106,.0085,.3106,.0082,.3084,.0082,.3084,.0097,.3066,.0097,.3066,.0118,.3061,.0118,.3061,.0134,.3076,.0134,.3076,.0139,.3073,.0139,.3073,.0142,.3065,.0142,.3065,.0142,.3056,.0142,.3056,.0139,.3049,.0139,.3049,.013,.303,.013,.303,.0146,.3012,.0146,.3012,.0171,.3005,.0171,.3005,.019,.3019,.019,.3019,.0198,.3026,.0198,.3026,.0207,.3031,.0207,.3031,.0217,.3034,.0217,.3034,.0227,.3036,.0227,.3036,.0225,.3028,.0225,.3028,.0218,.3017,.0218,.3017,.0211,.3006,.0211,.3006,.0208,.2998,.0208,.2998,.0221,.2986,.0221,.2986,.0245,.2974,.0245,.2974,.0269,.2966,.0269,.2966,.0286,.2965,.0286,.2965,.029,.2981,.029,.2981,.0289,.3003,.0289,.3003,.0289,.3022,.0289,.3022,.0297,.3029,.0297,.3029,.0302,.301,.0302,.301,.0304,.2989,.0304,.2989,.0306,.2969,.0306,.2969,.0314,.2951,.0314,.2951,.0325,.2941,.0325,.2941,.0341,.2927,.0341,.2927,.0357,.2914,.0357,.2914,.037,.2906,.037,.2906,.0367,.2934,.0367,.2934,.0364,.2963,.0364,.2963,.0365,.2991,.0365,.2991,.0372,.3017,.0372,.3017,.038,.2978,.038,.2978,.0387,.2938,.0387,.2938,.0399,.2902,.0399,.2902,.0422,.2872,.0422,.2872,.0437,.2867,.0437,.2867,.0452,.2862,.0452,.2862,.0467,.2858,.0467,.2858,.0481,.2851,.0481,.2851,.0505,.2833,.0505,.2833,.0542,.2805,.0542,.2805,.0579,.2776,.0579,.2776,.0602,.2757,.0602,.2757,.0615,.275,.0615,.275,.0632,.2751,.0632,.2751,.065,.2751,.065,.2751,.0665,.2747,.0665,.2747,.0664,.2741,.0664,.2741,.0661,.2736,.0661,.2736,.0658,.2732,.0658,.2732,.0655,.2727,.0655,.2727,.0658,.2701,.0658,.2701,.0673,.2676,.0673,.2676,.0696,.2657,.0696,.2657,.0722,.2647,.0722,.2647,.0735,.2659,.0735,.2659,.0731,.268,.0731,.268,.0719,.2704,.0719,.2704,.0707,.2728,.0707,.2728,.0726,.2699,.0726,.2699,.0753,.2654,.0753,.2654,.0781,.2611,.0781,.2611,.0803,.2584,.0803,.2584,.0835,.2562,.0835,.2562,.0862,.2533,.0862,.2533,.0883,.2499,.0883,.2499,.09,.2463,.09,.2463,.0907,.2439,.0907,.2439,.0915,.2415,.0915,.2415,.0923,.24,.0923,.24,.0932,.2406,.0932,.2406,.0933,.2423,.0933,.2423,.093,.244,.093,.244,.0927,.2458,.0927,.2458,.0929,.2474,.0929,.2474,.0984,.2456,.0984,.2456,.1058,.2419,.1058,.2419,.113,.2377,.113,.2377,.1181,.2345,.1181,.2345,.1219,.2316,.1219,.2316,.1257,.2285,.1257,.2285,.1292,.2252,.1292,.2252,.1324,.2216,.1324,.2216,.1359,.2153,.1359,.2153,.1384,.2085,.1384,.2085,.1398,.2014,.1398,.2014,.1399,.1942,.1399,.1942,.1359,.1841,.1359,.1841,.1295,.1749,.1295,.1749,.1211,.1675,.1211,.1675,.1113,.1629,.1113,.1629,.1152,.1663,.1152,.1663,.1195,.1692,.1195,.1692,.1237,.1721,.1237,.1721,.1275,.1755,.1275,.1755,.13,.1796,.13,.1796,.132,.1841,.132,.1841,.1335,.1887,.1335,.1887,.1349,.1934,.1349,.1934,.1353,.2011,.1353,.2011,.134,.2089,.134,.2089,.1311,.2163,.1311,.2163,.127,.2229,.127,.2229,.1258,.2245,.1258,.2245,.1241,.2266,.1241,.2266,.1223,.2285,.1223,.2285,.1207,.2295,.1207,.2295,.1209,.2285,.1209,.2285,.1215,.2273,.1215,.2273,.1221,.2261,.1221,.2261,.1226,.2253,.1226,.2253,.1234,.2121,.1234,.2121,.1171,.2003,.1171,.2003,.106,.1907,.106,.1907,.0924,.1838,.0924,.1838,.0918,.1838,.0918,.1838,.092,.1841,.092,.1841,.0926,.1847,.0926,.1847,.0934,.1853,.0934,.1853,.0999,.1901,.0999,.1901,.106,.1955,.106,.1955,.1115,.2015,.1115,.2015,.116,.2081,.116,.2081,.1163,.2086,.1163,.2086,.1165,.2091,.1165,.2091,.1164,.2094,.1164,.2094,.1161,.2095,.1161,.2095,.1146,.2077,.1146,.2077,.1132,.2058,.1132,.2058,.1119,.2039,.1119,.2039,.1103,.2022,.1102,.2025,.1117,.2056,.1117,.2056,.1142,.2103,.1142,.2103,.1167,.215,.1167,.215,.1185,.2179,.1185,.2179,.119,.2197,.119,.2197,.1192,.2215,.1192,.2215,.1191,.2233,.1191,.2233,.1191,.2252,.1191,.2252,.1178,.223,.1178,.223,.1166,.2208,.1166,.2208,.1156,.2185,.1156,.2185,.1152,.2162,.1152,.2162,.1145,.2162,.1145,.2162,.1137,.2166,.1137,.2166,.1131,.2172,.1131,.2172,.1129,.2179,.1129,.2179,.1131,.2186,.1131,.2186,.1135,.2196,.1135,.2196,.1139,.2207,.1139,.2207,.1142,.2214,.1142,.2214,.1144,.2233,.1144,.2233,.1144,.2254,.1144,.2254,.1145,.2274,.1145,.2274,.115,.2293,.115,.2293,.1153,.2301,.1153,.2301,.1157,.231,.1157,.231,.116,.2318,.116,.2318,.1161,.2327,.1161,.2327,.1154,.234,.1154,.234,.1137,.2357,.1137,.2357,.112,.237,.112,.237,.1108,.2374,.1108,.2374,.1108,.2353,.1108,.2353,.1113,.2321,.1113,.2321,.1118,.229,.1118,.229,.1122,.2268,.1122,.2268,.1113,.221,.1113,.221,.1087,.2146,.1087,.2146,.1049,.209,.1049,.209,.1003,.2054,.1003,.2054,.1003,.2057,.1003,.2057,.1003,.2059,.1003,.2059,.1004,.2062,.1004,.2062,.1004,.2064,.1004,.2064,.1034,.2106,.1034,.2106,.1069,.2157,.1069,.2157,.1094,.2208,.1094,.2208,.1092,.2251,.1092,.2251,.1083,.2248,.1083,.2248,.107,.2241,.107,.2241,.1058,.2233,.1058,.2233,.1049,.2228,.1049,.2228,.1044,.2234,.1044,.2234,.1041,.2244,.1041,.2244,.1041,.2255,.1041,.2255,.1044,.2265,.1044,.2265,.1057,.2273,.1057,.2273,.1072,.2277,.1072,.2277,.1087,.2282,.1087,.2282,.1096,.2292,.1096,.2292,.1089,.2302,.1089,.2302,.1076,.2301,.1076,.2301,.106,.2296,.106,.2296,.1043,.2291,.1043,.2291,.1031,.2295,.1031,.2295,.1021,.2303,.1021,.2303,.1011,.2312,.1011,.2312,.1,.232,.1,.232,.0997,.2302,.0997,.2302,.0993,.2292,.0993,.2292,.0987,.2291,.0987,.2291,.0979,.2302,.0979,.2302,.097,.2323,.097,.2323,.0959,.2343,.0959,.2343,.0945,.2361,.0945,.2361,.0928,.2375,.0928,.2375,.092,.237,.092,.237,.0918,.2359,.0918,.2359,.0919,.2345,.0919,.2345,.092,.2332,.092,.2332,.091,.2274,.091,.2274,.0894,.2216,.0894,.2216,.0872,.216,.0872,.216,.0843,.2108,.0843,.2108,.0769,.2024,.0769,.2024,.0681,.1951,.0681,.1951,.0582,.1893,.0582,.1893,.0477,.1855,.0477,.1855,.0444,.1848,.0444,.1848,.0414,.1841,.0414,.1841,.0397,.1833,.0397,.1833,.0407,.1824,.0407,.1824,.0495,.1816,.0495,.1816,.0585,.1822,.0585,.1822,.0673,.1841,.0673,.1841,.0755,.1873,.0755,.1873,.0774,.1884,.0774,.1884,.0803,.19,.0803,.19,.0832,.1917,.0832,.1917,.0851,.1926,.0851,.1923,.0786,.187,.0786,.187,.0709,.183,.0709,.183,.0626,.1805,.0626,.1805,.0542,.1793,.0542,.1793,.0441,.1803,.0441,.1803,.0342,.1829,.0342,.1829,.0248,.1869,.0248,.1869,.0163,.1921,.0163,.1921,.0142,.1938,.0142,.1938,.0112,.1963,.0112,.1963,.0083,.199,.0083,.199,.0065,.2009,.0065,.2009,.0084,.2002,.0084,.2002,.0102,.1994,.0102,.1994,.012,.1987,.012,.1987,.0139,.1986,.0139,.1986,.0145,.1975,.0145,.1975,.0152,.1964,.0152,.1964,.016,.1955,.016,.1955,.017,.1949,.017,.1949,.0208,.1937,.0208,.1937,.0246,.1923,.0246,.1923,.0284,.1913,.0284,.1913,.0322,.1912,.0322,.1912,.0322,.191,.0322,.191,.0321,.1908,.0321,.1908,.032,.1907,.032,.1907,.0319,.1905,.0319,.1905,.0292,.1904,.0292,.1904,.0254,.1911,.0254,.1911,.0216,.192,.0216,.192,.0189,.1927,.0189,.1927,.023,.1905,.023,.1905,.0274,.1886,.0274,.1886,.032,.1872,.032,.1872,.0366,.1862,.0366,.1862,.0454,.1868,.0454,.1868,.0555,.1898,.0555,.1898,.065,.1944,.065,.1944,.0718,.2,.0718,.2,.0768,.2072,.0768,.2072,.0812,.2148,.0812,.2148,.0847,.2228,.0847,.2228,.087,.2311,.087,.2311,.0872,.2345,.0872,.2345,.0871,.2378,.0871,.2378,.0867,.2412,.0867,.2412,.0858,.2444,.0858,.2444,.0843,.245,.0843,.245,.0828,.2434,.0828,.2434,.0814,.2406,.0814,.2406,.0799,.2379,.0799,.2379,.0786,.2358,.0786,.2358,.0767,.233,.0767,.233,.0746,.2305,.0746,.2305,.0727,.2291,.0727,.2291,.0732,.2307,.0732,.2307,.0746,.2331,.0746,.2331,.076,.2354,.076,.2354,.0766,.237,.0766,.237,.0728,.2373,.0728,.2373,.0702,.2396,.0702,.2396,.0697,.2424,.0697,.2424,.0721,.2442,.0721,.2442,.072,.2436,.072,.2436,.0718,.243,.0718,.243,.0716,.2425,.0716,.2425,.0714,.2419,.0714,.2419,.0728,.2395,.0728,.2395,.0754,.2387,.0754,.2387,.0779,.2394,.0779,.2394,.0786,.2419,.0786,.2419,.0786,.2428,.0786,.2428,.0787,.2437,.0787,.2437,.0786,.2446,.0786,.2446,.0783,.2454,.0783,.2454,.0771,.2455,.0771,.2455,.0759,.2452,.0759,.2452,.0746,.2449,.0746,.2449,.0734,.2449,.0734,.2449,.0742,.2457,.0742,.2457,.0753,.2467,.0753,.2467,.0762,.2477,.0762,.2477,.0765,.2486,.0765,.2486,.0749,.2498,.0749,.2498,.0731,.2509,.0731,.2509,.0713,.252,.0713,.252,.0698,.2533,.0698,.2533,.069,.2548,.069,.2548,.0685,.2564,.0685,.2564,.0681,.2581,.0681,.2581,.0676,.2598,.0676,.2598,.0665,.2574,.0665,.2574,.0656,.2537,.0656,.2537,.0648,.2499,.0648,.2499,.0643,.2472,.0643,.2472,.0577,.2346,.0577,.2346,.0478,.2238,.0478,.2238,.0357,.2155,.0357,.2155,.0224,.2107,.0224,.2107,.014,.2112,.014,.2112,.0059,.2133,.0059,.2133,-.0022,.2163,-.0022,.2163,-.01,.2195,-.01,.2195,-.0107,.2198,-.0107,.2198,-.0113,.2202,-.0113,.2202,-.0118,.2207,-.0118,.2207,-.012,.2213,-.012,.2213,-.0093,.2209,-.0093,.2209,-.0056,.2197,-.0056,.2197,-.0019,.2184,-.0019,.2184,7e-4,.2174,7e-4,.2174,.0034,.2166,.0034,.2166,.0062,.2159,.0062,.2159,.009,.2153,.009,.2153,.0118,.215,.0118,.215,.0168,.2155,.0168,.2155,.0217,.2164,.0217,.2164,.0266,.2176,.0266,.2176,.0314,.2192,.0314,.2192,.0373,.2224,.0373,.2224,.0429,.2262,.0429,.2262,.0482,.2304,.0482,.2304,.053,.2351,.053,.2351,.055,.2385,.055,.2385,.0569,.242,.0569,.242,.0584,.2456,.0584,.2456,.0596,.2494,.0596,.2494,.0567,.2458,.0567,.2458,.0523,.2409,.0523,.2409,.0476,.2362,.0476,.2362,.0441,.2333,.0441,.2333,.0455,.2358,.0455,.2358,.0482,.2391,.0482,.2391,.0511,.2423,.0511,.2423,.0531,.2446,.0531,.2446,.0553,.2477,.0553,.2477,.0573,.251,.0573,.251,.0591,.2544,.0591,.2544,.0605,.258,.0605,.258,.0608,.2591,.0608,.2591,.061,.2604,.061,.2604,.061,.2616,.061,.2616,.0606,.2625,.0606,.2625,.0595,.2624,.0595,.2624,.0584,.2619,.0584,.2619,.0575,.2611,.0575,.2611,.0568,.2601,.0568,.2601,.0554,.2589,.0554,.2589,.0538,.2604,.0538,.2604,.0517,.263,.0517,.263,.049,.265,.049,.265,.0473,.2673,.0473,.2673,.0464,.2706,.0464,.2706,.0461,.2741,.0461,.2741,.0464,.2771,.0464,.2771,.0472,.2776,.0472,.2776,.0478,.2782,.0478,.2782,.048,.2788,.048,.2788,.0476,.2795,.0476,.2795,.0461,.2797,.0461,.2797,.0448,.2795,.0448,.2795,.0439,.2787,.0439,.2787,.0435,.2773,.0435,.2773,.0427,.2711,.0427,.2711,.0406,.265,.0406,.265,.0375,.2591,.0375,.2591,.0339,.2536,.0339,.2536,.0303,.2493,.0303,.2493,.0263,.2451,.0263,.2451,.022,.2413,.022,.2413,.0173,.238,.0173,.238,.0101,.2346,.0101,.2346,.0024,.2322,.0024,.2322,-.0055,.231,-.0055,.231,-.0132,.2317,-.0132,.2317,-.0204,.2366,-.0204,.2366,-.0253,.2442,-.0253,.2442,-.0279,.2533,-.0279,.2533,-.0279,.2623,-.0279,.2623,-.0274,.2634,-.0274,.2634,-.0268,.265,-.0268,.265,-.0261,.2666,-.0261,.2666,-.0258,.2677,-.0258,.2677,-.028,.2671,-.028,.2671,-.0308,.2657,-.0308,.2657,-.0336,.264,-.0336,.264,-.0356,.2628,-.0356,.2628,-.0447,.2598,-.0447,.2598,-.0543,.2582,-.0543,.2582,-.0639,.2585,-.0639,.2585,-.0728,.261,-.0728,.261,-.0742,.2614,-.0742,.2614,-.0757,.2613,-.0757,.2613,-.0772,.2614,-.0772,.2614,-.0785,.2618,-.0785,.2618,-.0785,.2626,-.0785,.2626,-.0781,.263,-.0781,.263,-.0775,.2633,-.0775,.2633,-.0767,.2634,-.0767,.2634,-.0741,.2631,-.0741,.2631,-.0702,.2625,-.0702,.2625,-.0663,.262,-.0663,.262,-.0637,.2619,-.0637,.2619,-.0621,.2627,-.0621,.2627,-.0604,.2629,-.0604,.2629,-.0589,.2624,-.0589,.2624,-.0577,.2612,-.0577,.2612,-.0565,.261,-.0565,.261,-.0548,.2612,-.0548,.2612,-.0531,.2616,-.0531,.2616,-.0517,.2619,-.0517,.2619,-.0476,.2629,-.0476,.2629,-.0436,.264,-.0436,.264,-.0396,.2654,-.0396,.2654,-.0358,.2673,-.0358,.2673,-.0292,.2731,-.0292,.2731,-.0236,.2802,-.0236,.2802,-.0195,.2881,-.0195,.2881,-.0173,.2965,-.0173,.2965,-.0192,.3129,-.0192,.3129,-.0255,.3275,-.0255,.3275,-.0362,.3379,-.0362,.3379,-.051,.3417,-.051,.3417,-.055,.3412,-.055,.3412,-.0588,.3404,-.0588,.3404,-.0627,.3394,-.0627,.3394,-.0665,.3382,-.0665,.3382,-.0692,.3368,-.0692,.3368,-.0716,.3351,-.0716,.3351,-.0739,.3332,-.0739,.3332,-.0761,.3313,-.0761,.3313,-.076,.3322,-.076,.3322,-.0755,.333,-.0755,.333,-.075,.3337,-.075,.3337,-.0744,.3345,-.0744,.3345,-.0686,.3394,-.0686,.3394,-.0622,.3429,-.0622,.3429,-.0553,.345,-.0553,.345,-.0477,.3457,-.0477,.3457,-.0455,.3453,-.0455,.3453,-.0432,.3448,-.0432,.3448,-.041,.3442,-.041,.3442,-.0389,.3435,-.0389,.3435,-.0287,.3369,-.0287,.3369,-.021,.3282,-.021,.3282,-.0158,.3179,-.0158,.3179,-.0134,.306,-.0134,.306,-.0133,.3027,-.0133,.3027,-.0131,.2977,-.0131,.2977,-.0128,.2927,-.0128,.2927,-.0123,.2895,-.0123,.2895,-.0116,.2894,-.0116,.2894,-.0108,.2899,-.0108,.2899,-.0101,.2907,-.0101,.2907,-.0093,.2914,-.0093,.2914,-.0053,.2939,-.0053,.2939,-.0012,.2961,-.0012,.2961,.003,.2983,.003,.2983,.007,.3008,.007,.3008,.0072,.302,.0072,.302,.0063,.3035,.0063,.3035,.005,.3051,.005,.3051,.0043,.3066,.0043,.3066,.0043,.307,.0043,.307,.0043,.3074,.0043,.3074,.0042,.3078,.0042,.3078,.004,.3082,.004,.3082,.0023,.3079,.0023,.3079,.0019,.3059,.0019,.3059,.0019,.3029,.0019,.3029,.0016,.3,.0016,.3,9e-4,.2991,9e-4,.2991,0,.2989,0,.2989,-7e-4,.2995,-7e-4,.2995,-.0012,.3007,-.0012,.3007,-.0025,.3013,-.0025,.3013,-.0042,.3014,-.0042,.3014,-.0059,.3011,-.0059,.3011,-.0073,.3005,-.0073,.3005,-.0089,.2996,-.0089,.2996,-.0095,.3009,-.0095,.3009,-.0095,.3033,-.0095,.3033,-.0093,.3063,-.0093,.3063,-.0128,.3173,-.0128,.3173,-.0187,.3275,-.0187,.3275,-.0254,.3374,-.0254,.3374,-.0318,.3474,-.0318,.3474,-.034,.3534,-.034,.3534,-.0349,.3598,-.0349,.3598,-.0348,.3663,-.0348,.3663,-.0335,.3726,-.0335,.3726,-.0317,.3762,-.0317,.3762,-.0296,.3796,-.0296,.3796,-.0272,.3828,-.0272,.3828,-.0246,.3859,-.0246,.3859,-.0176,.3913,-.0176,.3913,-.0097,.3956,-.0097,.3956,-.0014,.3993,-.0014,.3993,.0069,.4029,.0069,.4029,.0083,.4035,.0083,.4035,.0098,.4042,.0098,.4042,.0112,.405,.0112,.405,.0125,.4059,.0125,.4059,.0115,.4073,.0115,.4073,.0097,.4082,.0097,.4082,.0077,.4085,.0077,.4085,.0058,.4082,.0058,.4082,.0031,.4084,.0031,.4084,6e-4,.4092,6e-4,.4092,-.002,.4103,-.002,.4103,-.0045,.4113,-.0045,.4113,-.0063,.4115,-.0063,.4115,-.0081,.4115,-.0081,.4115,-.0099,.4112,-.0099,.4112,-.0116,.4108,-.0116,.4108,-.0233,.4035,-.0233,.4035,-.0342,.3931,-.0342,.3931,-.042,.3809,-.042,.3809,-.0445,.3684,-.0445,.3684,-.044,.3666,-.044,.3666,-.0435,.3643,-.0435,.3643,-.0434,.3621,-.0434,.3621,-.044,.3606,-.044,.3606,-.0448,.3609,-.0448,.3609,-.0454,.3618,-.0454,.3618,-.0458,.3628,-.0458,.3628,-.0461,.3638,-.0461,.3638,-.0465,.367,-.0465,.367,-.0466,.3702,-.0466,.3702,-.0464,.3734,-.0464,.3734,-.046,.3766,-.046,.3766,-.0426,.3855,-.0426,.3855,-.0376,.3938,-.0376,.3938,-.0315,.4014,-.0315,.4014,-.0246,.4083,-.0246,.4083,-.023,.4095,-.023,.4095,-.0205,.4114,-.0205,.4114,-.0181,.4134,-.0181,.4134,-.0166,.4148,-.0166,.4148,-.0172,.4151,-.0172,.4151,-.0179,.415,-.0179,.415,-.0186,.4149,-.0186,.4149,-.0193,.4149,-.0193,.4149,-.0192,.4156,-.0192,.4156,-.0189,.4163,-.0189,.4163,-.0186,.417,-.0186,.417,-.0184,.4177,-.0184,.4177,-.0191,.4175,-.0191,.4175,-.0202,.4172,-.0202,.4172,-.0214,.4171,-.0214,.4171,-.0225,.4174,-.0225,.4174,-.0238,.4177,-.0238,.4177,-.0253,.4178,-.0253,.4178,-.0266,.4181,-.0266,.4181,-.0276,.4189,-.0276,.4189,-.0299,.419,-.0299,.419,-.0329,.4182,-.0329,.4182,-.0359,.4171,-.0359,.4171,-.0382,.4161,-.0382,.4161,-.0427,.4136,-.0427,.4136,-.0471,.4108,-.0471,.4108,-.0511,.4075,-.0511,.4075,-.0546,.4038,-.0546,.4038,-.0554,.4027,-.0554,.4027,-.0562,.4018,-.0562,.4018,-.0568,.4015,-.0568,.4015,-.0571,.4021,-.0571,.4021,-.0546,.4059,-.0546,.4059,-.0518,.4096,-.0518,.4096,-.0487,.413,-.0487,.413,-.0455,.4163,-.0455,.4163,-.0442,.4174,-.0442,.4174,-.0439,.4183,-.0439,.4183,-.0444,.4188,-.0444,.4188,-.046,.4188,-.046,.4188,-.0539,.4147,-.0539,.4147,-.061,.4089,-.061,.4089,-.0664,.4019,-.0664,.4019,-.0692,.3939,-.0692,.3939,-.0685,.3911,-.0685,.3911,-.0684,.3876,-.0684,.3876,-.0687,.3841,-.0687,.3841,-.0696,.3814,-.0696,.3814,-.0707,.3823,-.0707,.3823,-.0715,.3845,-.0715,.3845,-.0723,.3868,-.0723,.3868,-.0732,.3884,-.0732,.3884,-.074,.3885,-.074,.3885,-.0749,.3885,-.0749,.3885,-.0758,.3886,-.0758,.3886,-.0765,.3888,-.0765,.3888,-.0772,.3897,-.0772,.3897,-.0777,.3907,-.0777,.3907,-.0781,.3918,-.0781,.3918,-.0785,.3929,-.0785,.3929,-.0803,.3952,-.0803,.3952,-.0824,.3972,-.0824,.3972,-.0849,.3988,-.0849,.3988,-.0876,.3996,-.0876,.3996,-.0883,.3993,-.0883,.3993,-.0888,.3991,-.0888,.3991,-.0892,.3991,-.0892,.3991,-.0894,.3996,-.0894,.3996,-.0921,.4022,-.0921,.4022,-.0953,.4043,-.0953,.4043,-.0985,.4064,-.0985,.4064,-.1005,.4093,-.1005,.4093,-.1021,.4106,-.1021,.4106,-.1042,.4114,-.1042,.4114,-.1062,.4121,-.1062,.4121,-.1078,.4134,-.1078,.4134,-.108,.4141,-.108,.4141,-.1081,.4149,-.1081,.4149,-.1082,.4156,-.1082,.4156,-.1083,.4163,-.1083,.4163,-.1086,.4168,-.1086,.4168,-.1091,.4172,-.1091,.4172,-.1096,.4175,-.1096,.4175,-.11,.4179,-.11,.4179,-.1102,.4187,-.1102,.4187,-.11,.4194,-.11,.4194,-.1095,.4199,-.1095,.4199,-.1088,.4204,-.1088,.4204,-.1079,.4195,-.1079,.4195,-.1072,.4178,-.1072,.4178,-.1065,.4161,-.1065,.4161,-.1059,.4149,-.1059,.4149,-.1054,.4149,-.1054,.4149,-.1049,.415,-.1049,.415,-.1044,.4152,-.1044,.4152,-.104,.4154,-.104,.4154,-.1027,.415,-.1027,.415,-.1014,.4138,-.1014,.4138,-.1003,.4123,-.1003,.4123,-.0995,.4111,-.0995,.4111,-.0983,.4149,-.0983,.4149,-.0972,.4187,-.0972,.4187,-.0959,.4225,-.0959,.4225,-.0943,.4261,-.0943,.4261,-.0936,.428,-.0936,.428,-.0931,.43,-.0931,.43,-.0926,.4319,-.0926,.4319,-.0916,.4336,-.0916,.4336,-.0913,.4349,-.0913,.4349,-.0913,.4365,-.0913,.4365,-.0915,.438,-.0915,.438,-.0922,.4391,-.0922,.4391,-.0933,.4387,-.0933,.4387,-.0942,.4375,-.0942,.4375,-.0951,.4362,-.0951,.4362,-.0963,.4355,-.0963,.4355,-.0967,.4368,-.0967,.4368,-.0971,.4382,-.0971,.4382,-.0976,.4395,-.0976,.4395,-.0985,.4405,-.0985,.4405,-.1005,.44,-.1005,.44,-.102,.4379,-.102,.4379,-.1035,.4353,-.1035,.4353,-.1051,.4332,-.1051,.4332,-.1052,.4354,-.1052,.4354,-.1043,.4382,-.1043,.4382,-.1031,.4411,-.1031,.4411,-.102,.4433,-.102,.4433,-.1033,.4433,-.1033,.4433,-.1045,.4432,-.1045,.4432,-.1058,.4431,-.1058,.4431,-.107,.4428,-.107,.4428,-.109,.4414,-.109,.4414,-.111,.4392,-.111,.4392,-.1127,.4367,-.1127,.4367,-.1136,.4345,-.1136,.4345,-.1137,.4335,-.1137,.4335,-.114,.4327,-.114,.4327,-.1145,.4324,-.1145,.4324,-.1152,.4328,-.1152,.4328,-.1152,.4352,-.1152,.4352,-.1144,.4376,-.1144,.4376,-.1136,.4401,-.1136,.4401,-.1134,.4425,-.1134,.4425,-.1133,.4433,-.1133,.4433,-.113,.444,-.113,.444,-.1128,.4445,-.1128,.4445,-.1129,.4448,-.1129,.4448,-.1144,.4444,-.1144,.4444,-.1167,.4441,-.1167,.4441,-.119,.4438,-.119,.4438,-.1205,.4434,-.1205,.4434,-.1214,.4421,-.1214,.4421,-.1227,.4431,-.1227,.4431,-.1246,.445,-.1246,.445,-.1271,.4466,-.1271,.4466,-.1277,.4467,-.1277,.4467,-.1283,.447,-.1283,.447,-.1288,.4474,-.1288,.4474,-.1291,.448,-.1291,.448,-.1297,.448,-.1297,.448,-.1302,.4479,-.1302,.4479,-.1308,.4476,-.1308,.4476,-.1313,.4474,-.1313,.4474,-.1321,.4477,-.1321,.4477,-.1327,.4482,-.1327,.4482,-.1333,.4487,-.1333,.4487,-.134,.4492,-.134,.4492,-.1347,.4483,-.1347,.4483,-.1352,.4471,-.1352,.4471,-.1355,.4464,-.1355,.4464,-.1361,.4465,-.1361,.4465,-.1365,.4486,-.1365,.4486,-.1373,.4502,-.1373,.4502,-.1381,.4506,-.1381,.4506,-.1385,.4494,-.1385,.4494,-.1389,.4485,-.1389,.4485,-.1395,.4483,-.1395,.4483,-.14,.4487,-.14,.4487,-.1401,.4496,-.1401,.4496,-.1407,.4505,-.1407,.4505,-.1415,.4511,-.1415,.4511,-.1425,.4513,-.1425,.4513,-.1435,.451,-.1435,.451,-.1446,.4485,-.1446,.4485,-.1452,.4448,-.1452,.4448,-.1456,.4411,-.1456,.4411,-.1458,.4382,-.1458,.4382,-.1462,.4415,-.1462,.4415,-.1469,.4459,-.1469,.4459,-.1479,.4501,-.1479,.4501,-.1493,.4528,-.1493,.4528,-.1507,.4529,-.1507,.4529,-.1516,.4519,-.1516,.4519,-.152,.4502,-.152,.4502,-.1519,.4484,-.1519,.4484,-.1517,.4464,-.1517,.4464,-.1518,.4447,-.1518,.4447,-.1522,.444,-.1522,.444,-.1528,.4448,-.1528,.4448,-.1541,.4489,-.1541,.4489,-.1553,.4528,-.1553,.4528,-.1565,.4548,-.1565,.4548,-.1579,.4534,-.1579,.4534,-.1593,.4538,-.1593,.4538,-.1613,.4549,-.1613,.4549,-.1632,.456,-.1632,.456,-.1647,.4567,-.1647,.4567,-.166,.4567,-.166,.4567,-.1674,.4569,-.1674,.4569,-.1687,.4571,-.1687,.4571,-.17,.4575,-.17,.4575,-.1837,.4626,-.1837,.4626,-.1971,.4685,-.1971,.4685,-.2096,.4757,-.2096,.4757,-.2207,.4847,-.2207,.4847,-.2233,.4875,-.2233,.4875,-.227,.4915,-.227,.4915,-.2309,.4952,-.2309,.4952,-.234,.4973,-.234,.4973,-.2344,.497,-.2344,.497,-.2346,.4967,-.2346,.4967,-.2347,.4963,-.2347,.4963,-.2349,.4959,-.2349,.4959,-.234,.4921,-.234,.4921,-.2326,.4885,-.2326,.4885,-.2307,.4851,-.2307,.4851,-.2284,.4819,-.2284,.4819,-.2236,.4766,-.2236,.4766,-.2186,.4716,-.2186,.4716,-.2131,.4671,-.2131,.4671,-.207,.4633,-.207,.4633,-.2035,.4614,-.2035,.4614,-.1981,.4584,-.1981,.4584,-.1927,.4553,-.1927,.4553,-.1894,.4531,-.1894,.4531,-.1843,.4499,-.1843,.4499,-.1763,.446,-.1763,.446,-.1681,.4423,-.1681,.4423,-.1626,.4399,-.1626,.4399,-.1585,.4384,-.1585,.4384,-.1543,.4372,-.1543,.4372,-.1501,.4363,-.1501,.4363,-.1457,.4362,-.1457,.4362,-.1452,.435,-.1452,.435,-.1447,.4337,-.1447,.4337,-.1442,.4325,-.1442,.4325,-.1435,.4314,-.1435,.4314,-.1408,.4305,-.1408,.4305,-.1379,.4301,-.1379,.4301,-.1351,.4295,-.1351,.4295,-.1329,.428,-.1329,.428,-.1318,.4264,-.1318,.4264,-.13,.4252,-.13,.4252,-.1279,.4246,-.1279,.4246,-.1258,.4245,-.1258,.4245,-.1247,.4248,-.1247,.4248,-.1233,.4251,-.1233,.4251,-.122,.4252,-.122,.4252,-.1211,.425,-.1211,.425,-.1209,.4245,-.1209,.4245,-.1208,.4239,-.1208,.4239,-.1207,.4233,-.1207,.4233,-.1206,.4228,-.1206,.4228,-.1201,.422,-.1201,.422,-.1193,.4212,-.1193,.4212,-.1183,.4208,-.1183,.4208,-.1174,.4207,-.1174,.4207,-.1173,.4211,-.1173,.4211,-.1173,.4217,-.1173,.4217,-.1173,.4224,-.1173,.4224,-.1173,.4228,-.1173,.4228,-.1165,.4236,-.1165,.4236,-.1157,.4236,-.1157,.4236,-.1151,.4231,-.1151,.4231,-.1148,.422,-.1148,.422,-.1137,.4199,-.1137,.4199,-.1122,.4179,-.1122,.4179,-.1107,.416,-.1107,.416,-.1096,.4138,-.1096,.4138,-.1106,.4132,-.1106,.4132,-.1118,.414,-.1118,.414,-.1132,.4156,-.1132,.4156,-.1146,.4172,-.1146,.4172,-.1159,.4177,-.1159,.4177,-.1175,.4177,-.1175,.4177,-.119,.4177,-.119,.4177,-.1205,.4179,-.1205,.4179,-.1211,.4185,-.1211,.4185,-.1215,.4192,-.1215,.4192,-.1218,.42,-.1218,.42,-.122,.4208,-.122,.4208,-.1249,.4226,-.1249,.4226,-.1286,.4234,-.1286,.4234,-.1322,.4241,-.1322,.4241,-.135,.426,-.135,.426,-.137,.4272,-.137,.4272,-.1403,.4284,-.1403,.4284,-.1438,.4294,-.1438,.4294,-.1461,.4303,-.1461,.4303,-.147,.4311,-.147,.4311,-.1477,.432,-.1477,.432,-.1485,.4328,-.1485,.4328,-.1494,.4336,-.1494,.4336,-.1508,.4337,-.1508,.4337,-.1523,.4333,-.1523,.4333,-.1537,.433,-.1537,.433,-.1551,.4331,-.1551,.4331,-.1556,.4335,-.1556,.4335,-.156,.434,-.156,.434,-.1564,.4346,-.1564,.4346,-.1567,.4351,-.1567,.4351,-.1579,.4361,-.1579,.4361,-.1592,.4368,-.1592,.4368,-.1606,.4373,-.1606,.4373,-.1621,.4378,-.1621,.4378,-.177,.4439,-.177,.4439,-.1916,.4507,-.1916,.4507,-.2056,.4585,-.2056,.4585,-.2187,.4675,-.2187,.4675,-.2231,.4716,-.2231,.4716,-.2271,.4761,-.2271,.4761,-.2308,.4809,-.2308,.4809,-.2341,.4859,-.2341,.4859,-.2355,.4886,-.2355,.4886,-.2368,.4916,-.2368,.4916,-.2374,.4946,-.2374,.4946,-.2371,.4975,-.2371,.4975,-.2356,.4991,-.2356,.4991,-.2338,.4999,-.2338,.4999,-.2317,.5,-.2317,.5,-.2296,.4993,-.0859,.4363,-.0908,.4299,-.0908,.4299,-.0944,.4225,-.0944,.4225,-.0961,.4146,-.0961,.4146,-.0953,.4069,-.0953,.4069,-.0944,.4056,-.0944,.4056,-.0931,.4044,-.0931,.4044,-.0917,.4035,-.0917,.4035,-.0901,.4028,-.0901,.4028,-.0881,.4032,-.0881,.4032,-.0872,.4056,-.0872,.4056,-.0867,.4089,-.0867,.4089,-.0858,.4119,-.0858,.4119,-.0849,.4149,-.0849,.4149,-.0842,.4179,-.0842,.4179,-.0835,.4209,-.0835,.4209,-.0825,.4238,-.0825,.4238,-.0822,.4245,-.0822,.4245,-.082,.4252,-.082,.4252,-.0819,.4259,-.0819,.4259,-.0819,.4267,-.0819,.4267,-.0823,.4283,-.0823,.4283,-.0818,.4298,-.0818,.4298,-.0806,.4313,-.0806,.4313,-.0792,.4325,-.0792,.4325,-.0776,.4333,-.0776,.4333,-.0769,.4342,-.0769,.4342,-.0769,.4354,-.0769,.4354,-.0775,.4371,-.0775,.4371,-.0781,.437,-.0781,.437,-.0786,.4365,-.0786,.4365,-.0791,.4358,-.0791,.4358,-.0795,.4351,-.0795,.4351,-.0809,.434,-.0809,.434,-.0825,.4334,-.0825,.4334,-.0839,.4335,-.0839,.4335,-.0846,.4345,-.0846,.4345,-.0842,.4354,-.0842,.4354,-.0835,.4364,-.0835,.4364,-.0829,.4375,-.0829,.4375,-.0828,.4383,-.0828,.4383,-.0835,.4379,-.0835,.4379,-.0845,.4372,-.0845,.4372,-.0855,.4366,-.0855,.4366,-.0859,.4363,-.0637,.4325,-.0647,.4322,-.0647,.4322,-.0663,.4316,-.0663,.4316,-.0679,.4311,-.0679,.4311,-.0688,.4307,-.0688,.4307,-.0674,.4292,-.0674,.4292,-.0661,.4275,-.0661,.4275,-.065,.4257,-.065,.4257,-.0643,.4238,-.0643,.4238,-.0643,.4226,-.0643,.4226,-.0642,.4214,-.0642,.4214,-.0642,.4203,-.0642,.4203,-.0642,.4191,-.0642,.4191,-.0648,.4203,-.0648,.4203,-.0658,.4222,-.0658,.4222,-.0667,.424,-.0667,.424,-.0675,.4251,-.0675,.4251,-.0679,.4245,-.0679,.4245,-.0684,.4231,-.0684,.4231,-.069,.4217,-.069,.4217,-.0697,.4207,-.0697,.4207,-.0709,.4201,-.0709,.4201,-.0718,.4189,-.0718,.4189,-.0728,.4177,-.0728,.4177,-.074,.4172,-.074,.4172,-.0733,.4197,-.0733,.4197,-.0716,.4233,-.0716,.4233,-.07,.4267,-.07,.4267,-.0698,.429,-.0698,.429,-.0713,.4286,-.0713,.4286,-.0731,.4276,-.0731,.4276,-.0748,.4263,-.0748,.4263,-.076,.4252,-.076,.4252,-.0798,.4202,-.0798,.4202,-.0824,.4144,-.0824,.4144,-.0842,.4082,-.0842,.4082,-.0855,.4019,-.0855,.4019,-.083,.4,-.083,.4,-.0805,.398,-.0805,.398,-.0781,.3959,-.0781,.3959,-.0761,.3935,-.0761,.3935,-.0756,.3925,-.0756,.3925,-.075,.3914,-.075,.3914,-.0742,.3905,-.0742,.3905,-.0733,.3899,-.0733,.3899,-.0722,.391,-.0722,.391,-.0715,.393,-.0715,.393,-.071,.3952,-.071,.3952,-.0707,.397,-.0707,.397,-.0673,.4044,-.0673,.4044,-.0627,.4113,-.0627,.4113,-.0569,.4172,-.0569,.4172,-.05,.4215,-.05,.4215,-.0484,.4222,-.0484,.4222,-.0464,.4231,-.0464,.4231,-.0445,.4242,-.0445,.4242,-.0434,.4254,-.0434,.4254,-.0436,.4274,-.0436,.4274,-.0446,.4283,-.0446,.4283,-.0461,.4281,-.0461,.4281,-.0477,.4268,-.0477,.4268,-.0485,.4269,-.0485,.4269,-.0493,.4275,-.0493,.4275,-.0501,.4282,-.0501,.4282,-.051,.4286,-.051,.4286,-.0514,.4281,-.0514,.4281,-.0517,.4276,-.0517,.4276,-.052,.427,-.052,.427,-.0524,.4265,-.0524,.4265,-.0532,.4269,-.0532,.4269,-.0539,.4276,-.0539,.4276,-.0546,.4281,-.0546,.4281,-.0554,.4283,-.0554,.4283,-.0559,.4274,-.0559,.4274,-.0561,.4263,-.0561,.4263,-.0564,.4252,-.0564,.4252,-.0569,.4243,-.0569,.4243,-.0577,.4244,-.0577,.4244,-.0586,.425,-.0586,.425,-.0594,.4256,-.0594,.4256,-.0603,.4259,-.0603,.4259,-.0623,.4261,-.0623,.4261,-.0629,.4282,-.0629,.4282,-.0621,.4303,-.0621,.4303,-.0601,.4306,-.0601,.4306,-.0583,.431,-.0583,.431,-.0562,.4321,-.0562,.4321,-.0542,.4333,-.0542,.4333,-.0528,.4345,-.053,.4348,-.0557,.4345,-.0557,.4345,-.0584,.4339,-.0584,.4339,-.0611,.4333,-.0611,.4333,-.0637,.4325,-.0062,.2902,-.0111,.2867,-.0111,.2867,-.0149,.2817,-.0149,.2817,-.0185,.2763,-.0185,.2763,-.0225,.2714,-.0225,.2714,-.0247,.266,-.0247,.266,-.0255,.2588,-.0255,.2588,-.0253,.2513,-.0253,.2513,-.0242,.2454,-.0242,.2454,-.0223,.2419,-.0223,.2419,-.0199,.2387,-.0199,.2387,-.0168,.2363,-.0168,.2363,-.0133,.2353,-.0133,.2353,-.0125,.2355,-.0125,.2355,-.0118,.2359,-.0118,.2359,-.0111,.2362,-.0111,.2362,-.0104,.2363,-.0104,.2363,-.0096,.2359,-.0096,.2359,-.0087,.2355,-.0087,.2355,-.0081,.2353,-.0081,.2353,-.0076,.2357,-.0076,.2357,-.0083,.2369,-.0083,.2369,-.0095,.2386,-.0095,.2386,-.0107,.2401,-.0107,.2401,-.0117,.2412,-.0117,.2412,-.0148,.2463,-.0148,.2463,-.0171,.2519,-.0171,.2519,-.0182,.2578,-.0182,.2578,-.0176,.2636,-.0176,.2636,-.0175,.264,-.0175,.264,-.0173,.2644,-.0173,.2644,-.017,.2645,-.017,.2645,-.0166,.2644,-.0166,.2644,-.0165,.2613,-.0165,.2613,-.0165,.2582,-.0165,.2582,-.0162,.2551,-.0162,.2551,-.0153,.2522,-.0153,.2522,-.0097,.2477,-.0097,.2477,-.0026,.2471,-.0026,.2471,.0049,.2496,.0049,.2496,.0115,.2544,.0115,.2544,.0131,.2567,.0131,.2567,.0143,.2593,.0143,.2593,.0152,.262,.0152,.262,.0156,.2647,.0156,.2647,.0154,.2658,.0154,.2658,.0151,.2675,.0151,.2675,.0148,.2693,.0148,.2693,.0147,.2703,.0147,.2703,.0155,.2699,.0155,.2699,.0162,.269,.0162,.269,.0169,.268,.0169,.268,.0173,.267,.0173,.267,.0171,.258,.0171,.258,.0122,.2507,.0122,.2507,.0042,.2458,.0042,.2458,-.0055,.2442,-.0055,.2442,-.0074,.2447,-.0074,.2447,-.0093,.2453,-.0093,.2453,-.0111,.2458,-.0111,.2458,-.013,.2464,-.013,.2464,-.0116,.2444,-.0116,.2444,-.0093,.2413,-.0093,.2413,-.0071,.2382,-.0071,.2382,-.0058,.2362,-.0058,.2362,-.0026,.2366,-.0026,.2366,.0019,.2379,.0019,.2379,.0064,.2395,.0064,.2395,.0095,.2406,.0095,.2406,.0216,.2477,.0216,.2477,.0315,.2579,.0315,.2579,.0374,.2702,.0374,.2702,.0375,.2831,.0375,.2831,.0367,.2799,.0367,.2799,.0362,.2766,.0362,.2766,.0355,.2733,.0355,.2733,.0343,.2703,.0343,.2703,.0335,.2697,.0335,.2697,.0333,.2707,.0333,.2707,.0335,.2725,.0335,.2725,.0339,.2746,.0339,.2746,.0344,.2783,.0344,.2783,.0345,.2821,.0345,.2821,.034,.2859,.034,.2859,.033,.2895,.033,.2895,.0322,.289,.0322,.289,.0313,.2892,.0313,.2892,.0303,.2897,.0303,.2897,.0293,.2904,.0293,.2904,.0302,.2885,.0302,.2885,.0312,.2867,.0312,.2867,.032,.2848,.032,.2848,.0325,.2828,.0325,.2828,.032,.2836,.032,.2836,.0317,.2845,.0317,.2845,.0313,.2854,.0313,.2854,.0307,.2861,.0307,.2861,.0302,.2857,.0302,.2857,.0297,.2851,.0297,.2851,.0291,.2846,.0291,.2846,.0286,.2841,.0286,.2841,.0281,.2848,.0281,.2848,.0277,.2859,.0277,.2859,.0274,.2871,.0274,.2871,.0272,.288,.0272,.288,.0263,.2867,.0263,.2867,.0257,.2853,.0257,.2853,.025,.2838,.025,.2838,.024,.2826,.024,.2826,.0228,.2813,.0228,.2813,.0219,.2796,.0219,.2796,.0211,.2785,.0211,.2785,.0203,.2789,.0203,.2789,.0209,.2814,.0209,.2814,.0222,.2837,.0222,.2837,.0236,.286,.0236,.286,.0245,.2885,.0245,.2885,.0236,.2885,.0236,.2885,.0221,.287,.0221,.287,.0204,.2854,.0204,.2854,.0191,.2852,.0191,.2852,.0196,.287,.0196,.287,.0201,.2889,.0201,.2889,.0202,.2907,.0202,.2907,.0195,.2922,.0195,.2922,.0176,.2915,.0176,.2915,.0151,.29,.0151,.29,.0126,.2883,.0126,.2883,.0109,.287,.0109,.287,.0058,.2839,.0058,.2839,7e-4,.281,7e-4,.281,-.0046,.2783,-.0046,.2783,-.01,.2758,-.01,.2758,-.0119,.2753,-.0119,.2753,-.0128,.2753,-.0128,.2753,-.0126,.2759,-.0126,.2759,-.0112,.2772,-.0112,.2772,-.0059,.281,-.0059,.281,-4e-4,.2847,-4e-4,.2847,.005,.2884,.005,.2884,.0102,.2923,.0102,.2923,.011,.293,.011,.293,.0118,.2937,.0118,.2937,.0123,.2944,.0123,.2944,.0123,.2952,.0123,.2952,.0084,.2948,.0084,.2948,.003,.2934,.003,.2934,-.0024,.2916,-.0024,.2916,-.0062,.2902,-.1175,.3557,-.1261,.3469,-.1261,.3469,-.1326,.3362,-.1326,.3362,-.1369,.3244,-.1369,.3244,-.1385,.3124,-.1385,.3124,-.1381,.3088,-.1381,.3088,-.1375,.3053,-.1375,.3053,-.1365,.3018,-.1365,.3018,-.1354,.2984,-.1354,.2984,-.135,.298,-.135,.298,-.1348,.2981,-.1348,.2981,-.1346,.2984,-.1346,.2984,-.1344,.299,-.1344,.299,-.1338,.299,-.1338,.299,-.1332,.2986,-.1332,.2986,-.1326,.2982,-.1326,.2982,-.132,.2979,-.132,.2979,-.1315,.2984,-.1315,.2984,-.1311,.2993,-.1311,.2993,-.1307,.2999,-.1307,.2999,-.1302,.3001,-.1302,.3001,-.1292,.2982,-.1292,.2982,-.1273,.2956,-.1273,.2956,-.1254,.2931,-.1254,.2931,-.1241,.2914,-.1241,.2914,-.1242,.2958,-.1242,.2958,-.1243,.3003,-.1243,.3003,-.124,.3047,-.124,.3047,-.1233,.3091,-.1233,.3091,-.1232,.3094,-.1232,.3094,-.1231,.3097,-.1231,.3097,-.123,.3099,-.123,.3099,-.1228,.3101,-.1228,.3101,-.122,.3057,-.122,.3057,-.1219,.301,-.1219,.301,-.1218,.2964,-.1218,.2964,-.1207,.2921,-.1207,.2921,-.1194,.2904,-.1194,.2904,-.1179,.2889,-.1179,.2889,-.1162,.2875,-.1162,.2875,-.1145,.2862,-.1145,.2862,-.1139,.2954,-.1139,.2954,-.1131,.3047,-.1131,.3047,-.1117,.3138,-.1117,.3138,-.1092,.3227,-.1092,.3227,-.1052,.33,-.1052,.33,-.0999,.3367,-.0999,.3367,-.0937,.3425,-.0937,.3425,-.0868,.3474,-.0868,.3474,-.0852,.3482,-.0852,.3482,-.0833,.349,-.0833,.349,-.0817,.3501,-.0817,.3501,-.0811,.3514,-.0811,.3514,-.0821,.3518,-.0821,.3518,-.0834,.3519,-.0834,.3519,-.0845,.3521,-.0845,.3521,-.0849,.3528,-.0849,.3528,-.0863,.3525,-.0863,.3525,-.0888,.352,-.0888,.352,-.0913,.3519,-.0913,.3519,-.0925,.3528,-.0925,.3528,-.0918,.3532,-.0918,.3532,-.0905,.353,-.0905,.353,-.0891,.3527,-.0891,.3527,-.0881,.353,-.0881,.353,-.0892,.3541,-.0892,.3541,-.0909,.3548,-.0909,.3548,-.0927,.3552,-.0927,.3552,-.0944,.3553,-.0944,.3553,-.0948,.3544,-.0948,.3544,-.0945,.3531,-.0945,.3531,-.0939,.3516,-.0939,.3516,-.0937,.3503,-.0937,.3503,-.0943,.3503,-.0943,.3503,-.0948,.3506,-.0948,.3506,-.0953,.351,-.0953,.351,-.0957,.3515,-.0957,.3515,-.0985,.3543,-.0985,.3543,-.1028,.3546,-.1028,.3546,-.1079,.3535,-.1079,.3535,-.1129,.352,-.1129,.352,-.1131,.352,-.1131,.352,-.1133,.352,-.1133,.352,-.1134,.3521,-.1134,.3521,-.1136,.3522,-.1136,.3522,-.1106,.3539,-.1106,.3539,-.1053,.3556,-.1053,.3556,-.1002,.3573,-.1002,.3573,-.0976,.3592,-.0976,.3592,-.102,.3601,-.102,.3601,-.1076,.3595,-.1076,.3595,-.1131,.3578,-.1131,.3578,-.1175,.3557,.341,.0396,.3406,.0381,.3406,.0381,.3417,.0357,.3417,.0357,.3437,.0334,.3437,.0334,.346,.0322,.346,.0322,.3466,.0335,.3466,.0335,.3459,.035,.3459,.035,.3445,.0367,.3445,.0367,.3435,.0385,.3435,.0385,.3447,.0389,.3447,.0389,.3472,.0366,.3472,.0366,.3502,.0339,.3502,.0339,.353,.0329,.353,.0329,.3543,.0321,.3543,.0321,.3558,.0308,.3558,.0308,.357,.0293,.357,.0293,.3577,.028,.3577,.028,.3558,.0289,.3558,.0289,.3544,.0304,.3544,.0304,.3534,.0313,.3534,.0313,.3527,.0305,.3527,.0305,.3519,.0299,.3519,.0299,.3509,.0294,.3509,.0294,.3499,.0288,.3499,.0288,.3491,.0283,.3491,.0283,.3492,.0274,.3492,.0274,.3499,.0267,.3499,.0267,.3508,.0264,.3508,.0264,.3515,.0268,.3515,.0268,.3518,.0279,.3518,.0279,.3527,.0283,.3527,.0283,.3538,.0282,.3538,.0282,.3551,.0276,.3551,.0276,.3562,.026,.3562,.026,.3569,.0242,.3569,.0242,.3575,.0223,.3575,.0223,.3581,.0204,.3581,.0204,.3582,.0226,.3582,.0226,.3583,.0248,.3583,.0248,.3587,.0264,.3587,.0264,.3596,.0263,.3596,.0263,.3601,.025,.3601,.025,.3607,.0241,.3607,.0241,.3615,.0236,.3615,.0236,.3625,.0239,.3625,.0239,.3638,.0239,.3638,.0239,.365,.0233,.365,.0233,.3659,.0223,.3659,.0223,.3662,.0211,.3662,.0211,.3659,.0198,.3659,.0198,.3667,.0191,.3667,.0191,.3684,.019,.3684,.019,.3702,.0195,.3702,.0195,.3708,.0201,.3708,.0201,.3712,.0208,.3712,.0208,.3716,.0216,.3716,.0216,.372,.0222,.372,.0222,.3723,.0221,.3723,.0221,.3726,.0218,.3726,.0218,.3728,.0214,.3728,.0214,.3731,.0211,.3731,.0211,.3734,.0211,.3734,.0211,.3738,.0212,.3738,.0212,.3741,.0214,.3741,.0214,.3745,.0214,.3745,.0214,.3752,.0204,.3752,.0204,.3757,.0192,.3757,.0192,.3763,.018,.3763,.018,.3771,.0171,.3771,.0171,.3776,.0173,.3776,.0173,.3779,.0176,.3779,.0176,.3781,.018,.3781,.018,.3781,.0185,.3781,.0185,.3783,.0192,.3783,.0192,.3788,.0193,.3788,.0193,.3795,.019,.3795,.019,.3801,.0183,.3801,.0183,.3805,.0176,.3805,.0176,.3815,.0175,.3815,.0175,.3828,.0175,.3828,.0175,.3839,.0173,.3839,.0173,.3847,.0167,.3847,.0167,.3855,.016,.3855,.016,.3862,.0156,.3862,.0156,.3869,.0159,.3869,.0159,.3854,.0176,.3854,.0176,.3829,.0193,.3829,.0193,.3801,.0207,.3801,.0207,.378,.0218,.378,.0218,.3708,.0259,.3708,.0259,.3605,.0319,.3605,.0319,.35,.0375,.35,.0375,.3425,.0401,.3425,.0401,.3421,.04,.3421,.04,.3417,.0399,.3417,.0399,.3412,.0397,.3412,.0397,.341,.0396,.4323,-.0158,.4334,-.0166,.4334,-.0166,.4349,-.0173,.4349,-.0173,.4362,-.0181,.4362,-.0181,.4365,-.0191,.4365,-.0191,.436,-.0192,.436,-.0192,.4354,-.0192,.4354,-.0192,.4349,-.0192,.4349,-.0192,.4346,-.0194,.4346,-.0194,.4358,-.0215,.4358,-.0215,.4377,-.0243,.4377,-.0243,.4394,-.027,.4394,-.027,.44,-.0292,.44,-.0292,.4389,-.0279,.4389,-.0279,.4377,-.026,.4377,-.026,.4364,-.0241,.4364,-.0241,.4351,-.0233,.4351,-.0233,.4345,-.0229,.4345,-.0229,.434,-.0223,.434,-.0223,.4336,-.0217,.4336,-.0217,.4331,-.021,.4331,-.021,.4331,-.0219,.4331,-.0219,.4332,-.0228,.4332,-.0228,.4333,-.0236,.4333,-.0236,.4332,-.0245,.4332,-.0245,.4308,-.0254,.4308,-.0254,.4279,-.0255,.4279,-.0255,.4253,-.0257,.4253,-.0257,.424,-.0272,.424,-.0272,.4244,-.0284,.4244,-.0284,.4253,-.029,.4253,-.029,.4265,-.0289,.4265,-.0289,.4277,-.0283,.4277,-.0283,.429,-.0272,.429,-.0272,.4298,-.0269,.4298,-.0269,.4301,-.0275,.4301,-.0275,.4295,-.029,.4295,-.029,.4281,-.0298,.4281,-.0298,.4264,-.0303,.4264,-.0303,.4252,-.0307,.4252,-.0307,.4255,-.0313,.4255,-.0313,.4272,-.0312,.4272,-.0312,.4298,-.031,.4298,-.031,.4324,-.0306,.4324,-.0306,.4341,-.0303,.4341,-.0303,.4337,-.0294,.4337,-.0294,.4326,-.0281,.4326,-.0281,.4318,-.0269,.4318,-.0269,.4323,-.0267,.4323,-.0267,.4333,-.0275,.4333,-.0275,.4343,-.028,.4343,-.028,.435,-.028,.435,-.028,.4352,-.0272,.4352,-.0272,.4349,-.0266,.4349,-.0266,.4346,-.0261,.4346,-.0261,.4344,-.0256,.4344,-.0256,.4344,-.025,.4344,-.025,.4355,-.0246,.4355,-.0246,.4363,-.026,.4363,-.026,.4371,-.0282,.4371,-.0282,.4381,-.0302,.4381,-.0302,.4401,-.0312,.4401,-.0312,.4422,-.0318,.4422,-.0318,.444,-.0317,.444,-.0317,.445,-.0304,.445,-.0304,.4456,-.0311,.4456,-.0311,.4459,-.032,.4459,-.032,.4462,-.033,.4462,-.033,.4468,-.0338,.4468,-.0338,.4472,-.0322,.4472,-.0322,.4473,-.0304,.4473,-.0304,.4474,-.0287,.4474,-.0287,.4477,-.027,.4477,-.027,.4482,-.0262,.4482,-.0262,.4489,-.026,.4489,-.026,.4495,-.0265,.4495,-.0265,.4499,-.0276,.4499,-.0276,.4499,-.029,.4499,-.029,.4499,-.0303,.4499,-.0303,.4503,-.0313,.4503,-.0313,.4512,-.0319,.4512,-.0319,.4516,-.0325,.4516,-.0325,.452,-.0331,.452,-.0331,.4523,-.0337,.4523,-.0337,.4528,-.0343,.4528,-.0343,.4536,-.0342,.4536,-.0342,.4545,-.0338,.4545,-.0338,.4554,-.0336,.4554,-.0336,.4561,-.0338,.4561,-.0338,.4562,-.0345,.4562,-.0345,.4563,-.0356,.4563,-.0356,.4563,-.0368,.4563,-.0368,.4563,-.0376,.4563,-.0376,.4584,-.0414,.4584,-.0414,.4618,-.0446,.4618,-.0446,.4655,-.0476,.4655,-.0476,.4684,-.0512,.4684,-.0512,.4659,-.0498,.4659,-.0498,.4625,-.0473,.4625,-.0473,.459,-.045,.459,-.045,.4565,-.0441,.4565,-.0441,.4569,-.0449,.4569,-.0449,.4574,-.0457,.4574,-.0457,.4578,-.0465,.4578,-.0465,.4582,-.0473,.4582,-.0473,.4614,-.0501,.4614,-.0501,.4651,-.0527,.4651,-.0527,.4673,-.0548,.4673,-.0548,.4661,-.0563,.4661,-.0563,.4632,-.0563,.4632,-.0563,.4603,-.056,.4603,-.056,.4574,-.0553,.4574,-.0553,.4548,-.0542,.4548,-.0542,.4522,-.0517,.4522,-.0517,.4499,-.0488,.4499,-.0488,.4477,-.0459,.4477,-.0459,.445,-.0435,.445,-.0435,.443,-.0427,.443,-.0427,.4409,-.0421,.4409,-.0421,.4388,-.0415,.4388,-.0415,.4369,-.0405,.4369,-.0405,.4354,-.0402,.4354,-.0402,.4334,-.0409,.4334,-.0409,.4314,-.0415,.4314,-.0415,.4299,-.0411,.4299,-.0411,.4312,-.0387,.4312,-.0387,.434,-.0375,.434,-.0375,.4375,-.037,.4375,-.037,.4409,-.0369,.4409,-.0369,.4371,-.036,.4371,-.036,.4331,-.0357,.4331,-.0357,.4291,-.0363,.4291,-.0363,.4257,-.038,.4257,-.038,.4245,-.0419,.4245,-.0419,.4248,-.0462,.4248,-.0462,.4263,-.0505,.4263,-.0505,.4286,-.0541,.4286,-.0541,.4344,-.0588,.4344,-.0588,.4409,-.0627,.4409,-.0627,.4479,-.0657,.4479,-.0657,.4551,-.0679,.4551,-.0679,.46,-.0696,.46,-.0696,.4648,-.0716,.4648,-.0716,.4693,-.074,.4693,-.074,.4736,-.0769,.4736,-.0769,.4743,-.0778,.4743,-.0778,.475,-.0787,.475,-.0787,.4757,-.0793,.4757,-.0793,.4765,-.0791,.4765,-.0791,.4776,-.0743,.4776,-.0743,.4784,-.0677,.4784,-.0677,.4785,-.0612,.4785,-.0612,.4776,-.0564,.4776,-.0564,.477,-.0567,.477,-.0567,.4768,-.0576,.4768,-.0576,.4769,-.0586,.4769,-.0586,.4771,-.0597,.4771,-.0597,.4771,-.063,.4771,-.063,.4768,-.0671,.4768,-.0671,.4761,-.071,.4761,-.071,.4746,-.0736,.4746,-.0736,.4731,-.0721,.4731,-.0721,.4725,-.0695,.4725,-.0695,.4724,-.0666,.4724,-.0666,.4727,-.064,.4727,-.064,.4727,-.0637,.4727,-.0637,.4727,-.0634,.4727,-.0634,.4726,-.0631,.4726,-.0631,.4723,-.063,.4723,-.063,.4704,-.0633,.4704,-.0633,.4697,-.0607,.4697,-.0607,.4702,-.0569,.4702,-.0569,.4716,-.0533,.4716,-.0533,.4721,-.0529,.4721,-.0529,.4724,-.0527,.4724,-.0527,.4724,-.0523,.4724,-.0523,.4724,-.0518,.4724,-.0518,.4693,-.0466,.4693,-.0466,.4656,-.0418,.4656,-.0418,.4615,-.0372,.4615,-.0372,.4576,-.0324,.4576,-.0324,.4568,-.0314,.4568,-.0314,.4557,-.0302,.4557,-.0302,.4546,-.0292,.4546,-.0292,.4535,-.0289,.4535,-.0289,.4536,-.0296,.4536,-.0296,.4539,-.0302,.4539,-.0302,.4543,-.0309,.4543,-.0309,.4547,-.0315,.4547,-.0315,.4534,-.0312,.4534,-.0312,.4523,-.0305,.4523,-.0305,.4516,-.0294,.4516,-.0294,.4513,-.0282,.4513,-.0282,.4508,-.0266,.4508,-.0266,.4498,-.0256,.4498,-.0256,.4485,-.0252,.4485,-.0252,.447,-.0258,.447,-.0258,.4465,-.0265,.4465,-.0265,.446,-.0271,.446,-.0271,.4455,-.0277,.4455,-.0277,.4448,-.028,.4448,-.028,.4442,-.0278,.4442,-.0278,.4437,-.0276,.4437,-.0276,.4431,-.0274,.4431,-.0274,.4426,-.0275,.4426,-.0275,.4424,-.0288,.4424,-.0288,.4422,-.029,.4422,-.029,.4418,-.0283,.4418,-.0283,.441,-.0268,.441,-.0268,.4401,-.0253,.4401,-.0253,.4388,-.0232,.4388,-.0232,.4376,-.0211,.4376,-.0211,.437,-.0195,.437,-.0195,.4378,-.0198,.4378,-.0198,.4386,-.0201,.4386,-.0201,.4394,-.0204,.4394,-.0204,.4402,-.0205,.4402,-.0205,.4385,-.0189,.4385,-.0189,.436,-.017,.436,-.017,.4333,-.0153,.4333,-.0153,.4312,-.0143,.4312,-.0143,.4314,-.0146,.4314,-.0146,.4317,-.0151,.4317,-.0151,.4321,-.0156,.4321,-.0156,.4323,-.0158]};var ve=(i,e,t)=>Math.min(t,Math.max(e,i)),s1=i=>i*i*(3-2*i),ft=(i,e,t)=>s1(ve((i-e)/(t-e),0,1)),rl=new R(0,1,0);function Ze(i,e,t=1){let n=i*he,s=e*he;return new R(t*Math.cos(n)*Math.cos(s),t*Math.sin(n),-t*Math.cos(n)*Math.sin(s))}function r1(i,e){let t=Ze(i,e),n=new R(-Math.sin(e*he),0,-Math.cos(e*he));return{up:t,east:n,north:t.clone().cross(n).normalize()}}function fs(i,e,t,n=0,s=new R){let r=Ze(i,e,t),a=s.clone().sub(r).normalize(),o=rl.clone().applyAxisAngle(a,-n*he);return{cam:r,aim:s,up:o}}var q4=new oe;function sl(i){return new Ce().setFromRotationMatrix(q4.lookAt(i.cam,i.aim,i.up))}function In(i,e,t){if(t<=0)return i;if(t>=1)return e;let n=i.cam.clone().normalize(),s=e.cam.clone().normalize(),r=new Ce().setFromUnitVectors(n,s),a=n.applyQuaternion(new Ce().slerp(r,t)).multiplyScalar(zt.lerp(i.cam.length(),e.cam.length(),t)),o=sl(i).slerp(sl(e),t),l=new R(0,0,-1).applyQuaternion(o),c=new R(0,1,0).applyQuaternion(o),h=zt.lerp(i.cam.distanceTo(i.aim),e.cam.distanceTo(e.aim),t);return{cam:a,aim:a.clone().addScaledVector(l,h),up:c,field:zt.lerp(i.field??1,e.field??1,t),look:zt.lerp(i.look??0,e.look??0,t)}}function a1(i,e){if(!e.yaw&&!e.pitch&&!e.zoom)return i;let t=i.look??0,s=i.aim.clone().sub(i.cam).normalize().clone().cross(i.up).normalize(),r=1-2*t,a=new Ce().setFromAxisAngle(i.up,e.yaw*r*he).multiply(new Ce().setFromAxisAngle(s,-e.pitch*r*he)),o=i.cam.clone().applyQuaternion(a).lerp(i.cam,t),l=o.clone().add(i.aim.clone().sub(i.cam).applyQuaternion(a)),c=Math.exp(e.zoom);return{cam:o,aim:l,up:i.up.clone().applyQuaternion(a),field:(i.field??1)*c,look:t}}var Y4=[[165.9317,61.751],[165.4604,56.3824],[178.4575,53.6948],[183.8565,57.0326],[193.5073,55.9598],[200.9814,54.9253],[206.8852,49.3133]],Z4=[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]],J4=[[[-.76,-.34],[-.66,-.2],[-.57,-.16],[-.58,-.06],[-.5,-.05],[-.44,-.15],[-.34,-.13],[-.21,-.08],[-.03,-.11],[.16,-.17],[.36,-.22],[.47,-.28],[.62,-.25],[.69,-.32],[.56,-.39],[.49,-.47],[.42,-.57],[.44,-.71],[.38,-.75],[.29,-.73],[.32,-.64],[.25,-.6],[.09,-.62],[-.09,-.66],[-.21,-.66],[-.24,-.79],[-.35,-.8],[-.39,-.75],[-.34,-.64],[-.45,-.54],[-.47,-.45],[-.6,-.41],[-.69,-.42],[-.76,-.34]],[[-.7,-.34],[-.62,-.35],[-.56,-.28],[-.51,-.24],[-.46,-.25]],[[-.46,-.25],[-.36,-.31],[-.34,-.42],[-.43,-.5],[-.41,-.59]],[[-.29,-.22],[-.2,-.26],[-.14,-.38],[-.12,-.5],[-.16,-.6]],[[.06,-.22],[.18,-.29],[.24,-.41],[.19,-.52],[.1,-.58]],[[.31,-.34],[.39,-.38],[.43,-.46],[.38,-.56],[.28,-.58]],[[-.65,-.33],[-.6,-.31],[-.58,-.33]],[[-.43,-.55],[-.52,-.65],[-.55,-.77],[-.46,-.79]],[[.33,-.6],[.24,-.67],[.13,-.72],[.05,-.72]]],$4=[[271.452,-30.424],[276.043,-34.385],[275.249,-29.828],[276.992,-25.422],[281.414,-26.991],[283.816,-26.297],[286.735,-27.67],[285.653,-29.88]],K4=[[0,1],[1,2],[2,0],[2,3],[3,4],[4,2],[4,5],[5,6],[6,7],[7,4],[7,1]],Q4=[[[-.76,-.28],[-.65,-.19],[-.52,-.11],[-.36,-.09],[-.28,-.14],[-.25,-.23],[-.3,-.31],[-.43,-.34],[-.63,-.52],[-.78,-.77]],[[-.76,-.28],[-.84,-.23],[-.85,-.16],[-.82,-.1],[-.75,-.1],[-.71,-.16],[-.76,-.22]],[[-.68,-.3],[-.62,-.42],[-.51,-.47],[-.43,-.39],[-.23,-.27],[.02,-.25]],[[-.52,-.42],[-.58,-.54],[-.65,-.67],[-.62,-.81]],[[-.51,-.48],[-.38,-.55],[-.32,-.69],[-.36,-.83]],[[-.02,.13],[.13,.03],[.17,-.13],[.14,-.27],[.08,-.43],[-.07,-.63]],[[-.02,.13],[-.3,-.24],[-.07,-.63]],[[-.37,-.25],[-.02,-.25],[.25,-.24],[.65,-.23]],[[.52,-.29],[.65,-.23],[.52,-.17]]];function al(i,e,t,{lineColor:n,haloColor:s,station:r,up:a,makeGlow:o}){let h=(280.46061837+360.98564736629*(Date.UTC(2026,11,21,21)/864e5+24405875e-1-2451545))%360,u=i.map(([Y,e0])=>Ze(e0,Y-h)),f=u.reduce((Y,e0)=>Y.add(e0),new R).normalize(),p=f.clone().cross(a).normalize(),_=p.clone().cross(f).normalize(),v=1580,m=u.map(Y=>r.clone().addScaledVector(Y,v)),d=r.clone().addScaledVector(f,v),E=u.map(Y=>[Y.dot(p)/Y.dot(f),Y.dot(_)/Y.dot(f)]),b=Math.min(...E.map(([Y])=>Y)),S=Math.max(...E.map(([Y])=>Y)),D=Math.max(...E.map(([,Y])=>Y)),A=S-b,P=(b+S)/2,N=([Y,e0])=>d.clone().addScaledVector(p,(P+Y*A)*v).addScaledVector(_,(D+e0*A)*v),M=new Ue,y=(Y,e0,x0)=>{let _0=new _e().setFromPoints(Y);_0.setDrawRange(0,0);let F0=new xt({color:new L0(e0).multiplyScalar(1.7),transparent:!0,opacity:x0,depthWrite:!1,toneMapped:!1}),O0=new vt(_0,F0);return M.add(O0),O0},I=e.map(([Y,e0])=>y([m[Y],m[e0]],s,.87)),V=65,z=5,G=t.map(Y=>{let e0=new Qt(Y.map(N)),x0=[[1.65,1],[4.4,.28]].map(([_0,F0])=>{let O0=new yn(e0,V,_0,z,!1);O0.setDrawRange(0,0);let D0=new Ge({color:new L0(n).multiplyScalar(2.2),transparent:!0,blending:St,opacity:F0,depthWrite:!1,toneMapped:!1}),W0=new ce(O0,D0);return M.add(W0),{mesh:W0,opacity:F0}});return{curve:e0,layers:x0}}),Z=new Ge({color:new L0("#fff7cf").multiplyScalar(4),toneMapped:!1}),W=new yt(5.1,12,8),t0=m.map(Y=>{let e0=new ce(W,Z);e0.position.copy(Y),M.add(e0);let x0=o(s,52);return x0.position.copy(Y),M.add(x0),{core:e0,halo:x0}}),k=o(n,92);M.add(k);let o0=t.flat().map(([,Y])=>D+Y*A),d0=Math.max(D,...o0),T0=Math.min(...E.map(([,Y])=>Y),...o0),V0=p.clone().multiplyScalar(P).addScaledVector(_,(d0+T0)*.5-A*.08),j0=f.clone().add(V0).normalize();function q(Y,e0,x0){let _0=e0?.57:Y,F0=Math.sin((_0-.38)*2.7),O0=r.clone().addScaledVector(p,27*F0).addScaledVector(_,12*s1(_0)),D0=j0.clone().addScaledVector(p,-A*.27*(1-_0)).addScaledVector(_,A*.1*Math.sin(_0*Math.PI)),W0=a.clone().applyAxisAngle(D0.clone().normalize(),-.09+.13*_0),C=ve((d0-T0)/A-.85,0,.7),ie=(.59+.19*s1(_0)+C*.17)*(x0?1.12:1);return{cam:O0,aim:O0.clone().addScaledVector(D0,180),up:W0,look:1,field:ie}}function i0(Y,e0){if(M.visible=Y>=0,Y<0)return;let x0=1-ft(Y,.89,1);for(let[O0,{core:D0,halo:W0}]of t0.entries()){let C=ft(Y,.065+O0*.023,.2+O0*.025),ie=.8+.2*Math.sin(e0*.0039+O0*2.39);D0.scale.setScalar(C*(.85+.32*ie)),W0.visible=C>0,W0.material.opacity=C*(.49+.44*ie)*x0,D0.visible=C>0&&x0>.12}for(let O0 of I)O0.geometry.setDrawRange(0,Y>.27?2:0),O0.material.opacity=.88*ft(Y,.27,.39)*x0;for(let[O0,{layers:D0}]of G.entries()){let W0=ft(Y,.33+O0*.016,.63+O0*.015);for(let{mesh:C,opacity:ie}of D0)C.geometry.setDrawRange(0,Math.floor(V*W0)*z*6),C.material.opacity=ie*x0*(.84+.16*Math.sin(e0*.0035+O0*.61))}let _0=ve((Y-.33)/.34,0,1),F0=G[Math.min(G.length-1,Math.floor(_0*G.length))];k.visible=Y>.33&&Y<.67,k.visible&&(F0.curve.getPoint(_0*G.length%1,k.position),k.material.opacity=(.32+.46*Math.sin(_0*Math.PI))*x0)}return i0(-1,0),{group:M,shot:q,show:i0}}function ol(i){let e=r1(59.9343,30.3351),t=e.up.clone().multiplyScalar(85.02);return al(Y4,Z4,J4,{lineColor:"#ffc575",haloColor:"#96ddff",station:t,up:e.up,makeGlow:i})}function ll(i){let e=Ze(-27,82,216);return al($4,K4,Q4,{lineColor:"#ff6cae",haloColor:"#dcb5ff",station:e,up:rl,makeGlow:i})}var He = 85,
  j4 = { p: [0, 0, 0], m: [0, 0, 0], o: [69, 15, -15], d: 243, u: "Y" },
  ed = { lat: 59.9343, lon: 30.3351 },
  $5 = ds.route.map(([i, e, t, n]) => [0, 0, 0, i, e, t, n, 0, 0, 0, 0]);
var pi = i1(La),
  o1 = Ze(31, -46),
  cl = Ze(pi.lat, pi.lon),
  hl = `
varying vec2 tex;
varying vec3 worldPoint;
varying vec3 worldNormal;
void main(){
 tex=uv;
 worldPoint=(modelMatrix*vec4(position,1.)).xyz;
 worldNormal=normalize(mat3(modelMatrix)*normal);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,
  td = `
uniform sampler2D earthMap, cloudMap;
uniform vec3 sunVector;
uniform float fill, cloudAmount, saturation;
varying vec2 tex;
varying vec3 worldPoint, worldNormal;
void main(){
 #include <clipping_planes_fragment>
 vec3 n=normalize(worldNormal);
 vec3 viewDir=normalize(cameraPosition-worldPoint);
 float sunDot=dot(n,sunVector);
 float day=smoothstep(-.07,.06,sunDot);
 float incidence=max(sunDot,0.);
 vec3 ground=texture2D(earthMap,tex).rgb;
 ground=mix(ground,ground*vec3(.61,1.10,1.47)+vec3(.012,.036,.082),.32);
 float luma=dot(ground,vec3(.2126,.7152,.0722));
 ground=max(vec3(0.),mix(vec3(luma),ground,saturation));
 float clouds=texture2D(cloudMap,vec2(fract(tex.x+.002),tex.y)).a;
 clouds=smoothstep(.06,.84,clouds)*cloudAmount;
 vec3 cloudLit=vec3(.69,.78,.92);
 ground=mix(ground,cloudLit,clouds*.85);
 vec3 shaded=ground*(fill+1.18*pow(incidence,.66)) + ground*vec3(.009,.025,.060)*(1.-day);
 float spec=pow(max(0.,dot(reflect(-sunVector,n),viewDir)),80.)*day;
 shaded+=vec3(.16,.27,.39)*spec*(1.-clouds);
 float air=pow(1.-max(0.,dot(n,viewDir)),3.45);
 shaded+=air*(.042+day*.35)*vec3(.13,.5,1.0);
 gl_FragColor=vec4(shaded,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,
  nd = `
uniform sampler2D starMap;
uniform float strength, saturation;
uniform sampler2D studioSky, studioStars, studioWarp, dotsTexture;
uniform vec2 viewport;
uniform bool showStudioSky, showStudioStars, showStudioWarp, showDots;
varying vec3 worldPoint;
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){
 vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
void main(){
 vec3 d=normalize(worldPoint-cameraPosition);
 vec2 uv=vec2(atan(-d.z,d.x)/6.2831853+.5,asin(d.y)/3.1415927+.5);
 vec3 stars=texture2D(starMap,uv).rgb*(.96-.79*smoothstep(.86,.997,abs(d.y)));
 float haze=.61*n3(d*12.)+.26*n3(d*28.)+.13*n3(d*66.);
 float band=1.-smoothstep(.02,.46,abs(dot(d,normalize(vec3(.29,.83,-.47)))+.12));
 float purple=pow(max(0.,dot(d,normalize(vec3(-.69,.06,-.66)))),9.);
 float ember=pow(max(0.,dot(d,normalize(vec3(-.85,-.22,.47)))),4.);
 vec3 color=stars+vec3(.004,.004,.014)+strength*(vec3(.35,.028,.48)*purple+vec3(.49,.073,.065)*ember)*band*pow(haze,2.);
 color+=strength*band*vec3(.041,.019,.073)*haze*haze;
 color=max(vec3(0.),mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,saturation));
 vec2 screen=gl_FragCoord.xy/viewport;
 if(showStudioSky){
   vec4 layer=texture2D(studioSky,screen);
   color=mix(color,layer.rgb,layer.a);
 }
 if(showStudioStars){
   vec4 layer=texture2D(studioStars,screen);
   color=mix(color,layer.rgb,layer.a);
 }

 if(showDots){
   vec4 layer=texture2D(dotsTexture,screen);
   color=mix(color,layer.rgb,layer.a);
 }
 if(showStudioWarp){
   vec4 layer=texture2D(studioWarp,screen);
   color=mix(color,layer.rgb,layer.a);
 }
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
function id(i, e) {
  return e
    .loadAsync(new URL(i, import.meta.url).href)
    .then((t) => ((t.colorSpace = Ae), (t.anisotropy = 4), t));
}
function rn(i, e) {
  return new Ge({ color: new L0(i).multiplyScalar(e), toneMapped: !1 });
}
function pl(i, e, t, n = !0) {
  return new ce(new yn(new Qt(i, n), 176, e, 6, n), t);
}
function l1(i, e, t, n) {
  return pl(
    Array.from({ length: 128 }, (s, r) => Ze(i, (r * 360) / 128, e)),
    n,
    t,
  );
}
function sd(i, e) {
  let t = document.createElement("canvas");
  ((t.width = 128), (t.height = 128));
  let n = t.getContext("2d");
  ((n.font = "800 95px Arial"),
    (n.textAlign = "center"),
    (n.textBaseline = "middle"),
    (n.fillStyle = e),
    n.fillText(i, 64, 69));
  let s = new xn(t);
  return ((s.colorSpace = Ae), s);
}
function ul(i, e, t, n, s, r, a) {
  let o = new Ue(),
    l = new Map();
  for (let c = 0; c < i.length; c++) {
    let h = i[c];
    if (h === " ") continue;
    let u = t + (c - (i.length - 1) / 2) * s,
      f = Ze(e, u),
      p = new R(-Math.sin(u * he), 0, -Math.cos(u * he)),
      _ = f.clone().cross(p);
    l.has(h) || l.set(h, sd(h, a));
    let v = new Ge({
        map: l.get(h),
        color: new L0("#ffffff").multiplyScalar(1.7),
        alphaTest: 0.23,
        side: nt,
        toneMapped: !1,
      }),
      m = new ce(new vn(r, r), v);
    (m.position.copy(f).multiplyScalar(n),
      m.quaternion.setFromRotationMatrix(new oe().makeBasis(p, _, f)),
      o.add(m));
  }
  return o;
}
function rd() {
  let i = [],
    e = [],
    t = [],
    n = 246193,
    s = () => (
      (n = (Math.imul(n, 1664525) + 1013904223) >>> 0),
      n / 4294967296
    ),
    r = ["#b9dfff", "#f8e6bf", "#fff4f7", "#ffbddc", "#b2c5ff"].map(
      (l) => new L0(l),
    );
  for (let l = 0; l < 2150; l++) {
    let c = Ze(Math.asin(s() * 2 - 1) / he, s() * 360, 1920);
    (i.push(...c),
      r[Math.floor(s() * r.length)].toArray(e, e.length),
      t.push(0.65 + 3.1 * s() ** 6));
  }
  let a = new _e();
  (a.setAttribute("position", new re(i, 3)),
    a.setAttribute("tint", new re(e, 3)),
    a.setAttribute("size", new re(t, 1)));
  let o = new xe({
    transparent: !0,
    depthWrite: !1,
    blending: St,
    uniforms: { density: { value: 1 } },
    vertexShader: `
      attribute vec3 tint;attribute float size;uniform float density;varying vec3 color;
      void main(){color=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=size*density*2.7;}
    `,
    fragmentShader: `
      varying vec3 color;
      void main(){vec2 p=(gl_PointCoord-.5)*2.;float r=dot(p,p);if(r>1.)discard;
      float core=exp(-r*22.);float wing=exp(-r*5.)*.18;
      float flare=(exp(-abs(p.x)*55.-abs(p.y)*4.)+exp(-abs(p.y)*55.-abs(p.x)*4.))*.19;
      gl_FragColor=vec4(color*1.9,core+wing+flare);
      }
    `,
  });
  return new Yi(a, o);
}
function ad() {
  let i = [];
  for (let n = 0; n < ds.goat.length; n += 2)
    i.push(ds.goat[n], ds.goat[n + 1], 0);
  let e = new _e();
  e.setAttribute("position", new re(i, 3));
  let t = new L0("#31ff70").multiplyScalar(2.15);
  return new Xi(
    e,
    new xt({
      color: t,
      toneMapped: !1,
      transparent: !0,
      opacity: 0.81,
      depthWrite: !1,
    }),
  );
}
var ps = (i) => i / he,
  od = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }),
  ld = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow",
    day: "numeric",
    month: "long",
  }),
  dl = { birthday: 15, solstice: Infinity, terminator: 9, almucantar: Infinity },
  rt = { bow: 4.1, bear: 8.6, return: 13.45 },
  solarArrival = 5.3, solarDaySeconds = 24,
  cd = { yaw: 0, pitch: 0, zoom: 0 },
  Ua = { brightness: 1.28, saturation: 1.36, glow: 1.32, clouds: 0.52 };
function c1(i, e) {
  let t = document.createElement("canvas");
  t.width = t.height = 64;
  let n = t.getContext("2d"),
    s = n.createRadialGradient(32, 32, 1, 32, 32, 31);
  (s.addColorStop(0, "rgba(255,255,255,0.9)"),
    s.addColorStop(0.24, "rgba(255,255,255,.25)"),
    s.addColorStop(0.6, "rgba(255,255,255,.065)"),
    s.addColorStop(1, "rgba(255,255,255,0)"),
    (n.fillStyle = s),
    n.fillRect(0, 0, 64, 64));
  let r = new xn(t),
    a = new Hi(
      new ti({
        map: r,
        color: new L0(i).multiplyScalar(1.7),
        blending: St,
        depthWrite: !1,
        toneMapped: !1,
      }),
    );
  return (a.scale.set(e, e, 1), a);
}
function fl(i, e, t = 0.8) {
  return new vt(
    new _e().setFromPoints(i),
    new xt({
      color: new L0(e).multiplyScalar(1.36),
      transparent: !0,
      opacity: t,
      depthWrite: !1,
      toneMapped: !1,
    }),
  );
}
function ms(i, e, t, n = 12) {
  let s = new Ue();
  return (s.add(new ce(new yt(i, 15, 12), rn(e, t))), s.add(c1(e, n)), s);
}
function hd() {
  let i = new Ue(),
    e = new ce(new ni(0.36, 0.36, 1, 9), rn("#ffc779", 2.7)),
    t = new ce(new Ki(1.05, 3, 10), rn("#ffe5a7", 3.1));
  i.add(e, t);
  function n(s, r) {
    let a = r.clone().sub(s),
      o = a.length(),
      l = new Ce().setFromUnitVectors(new R(0, 1, 0), a.normalize());
    (e.position.copy(s).lerp(r, 0.5),
      e.quaternion.copy(l),
      e.scale.set(1, Math.max(0.1, o - 1.6), 1),
      t.position.copy(r),
      t.quaternion.copy(l));
  }
  return { group: i, place: n };
}
async function K5(i, e, t) {
  let n = new es(),
    [s, r, a] = await Promise.all(
      ["earth.webp", "clouds.webp", "stars.jpg"].map((j) => id(j, n)),
    ),
    o = matchMedia("(prefers-reduced-motion: reduce)").matches,
    l = matchMedia("(pointer:coarse)").matches,
    c = new wa({
      antialias: !l,
      alpha: !1,
      powerPreference: "high-performance",
    });
  (c.setPixelRatio(Math.min(window.devicePixelRatio || 1, l ? 1.2 : 1.55)),
    (c.toneMapping = ai),
    (c.domElement.id = "glbScene36"),
    (c.domElement.className = "tropic-canvas"),
    c.domElement.setAttribute(
      "aria-label",
      "\u0417\u0435\u043C\u043B\u044F \u0432 3D",
    ),
    i.after(c.domElement));
  let h = new ki(),
    u = new De(49, 1, 0.04, 4600),
    f = c.getContext(),
    p = f.getExtension("WEBGL_debug_renderer_info"),
    _ =
      p &&
      /swiftshader|llvmpipe|software/i.test(
        f.getParameter(p.UNMASKED_RENDERER_WEBGL),
      ),
    v = l || _ ? null : new Pa(c),
    m = v ? new di(new g0(640, 360), 0.52, 0.62, 0.92) : null;
  v && (v.addPass(new Ia(h, u)), v.addPass(m), v.addPass(new Da()));
  let d = new xe({
      vertexShader: hl,
      fragmentShader: td,
      uniforms: {
        earthMap: { value: s },
        cloudMap: { value: r },
        sunVector: { value: o1.clone() },
        fill: { value: 0.44 },
        cloudAmount: { value: Ua.clouds },
        saturation: { value: Ua.saturation },
      },
    }),
    E = new ce(new yt(He, l ? 96 : 144, l ? 64 : 96), d);
  h.add(E);
  let b = t.skyLayers ?? {};
  function S(canvas) {
    if (!canvas) return null;
    const texture = new xn(canvas);
    texture.colorSpace = Ae;
    texture.userData.canvasWidth = canvas.width;
    texture.userData.canvasHeight = canvas.height;
    return texture;
  }
  function refreshSkyTexture(uniform, layer) {
    const canvas = layer.canvas;
    const texture = uniform.value;
    if (texture.userData.canvasWidth !== canvas.width || texture.userData.canvasHeight !== canvas.height) {
      texture.dispose();
      uniform.value = S(canvas);
    }
    uniform.value.needsUpdate = true;
  }
  let D = S(b.sky?.canvas),
    A = S(b.stars?.canvas),
    P = S(b.warp?.canvas),
    skyDots = S(b.dots?.canvas),
    N = new g0(),
    M = rd(),
    y = new ce(
      new yt(2240, 32, 24),
      new xe({
        vertexShader: hl,
        fragmentShader: nd,
        side: Re,
        depthWrite: !1,
        uniforms: {
          starMap: { value: a },
          strength: { value: 1 },
          saturation: { value: Ua.saturation },
          studioSky: { value: D },
          studioStars: { value: A },
          studioWarp: { value: P },
          dotsTexture: { value: skyDots },
          showDots: { value: false },
          viewport: { value: N },
          showStudioSky: { value: !1 },
          showStudioStars: { value: !1 },
          showStudioWarp: { value: !1 },
        },
      }),
    );
  ((y.renderOrder = -5), h.add(M, y));
  let I = l1(fi, He + 1.4, rn("#48e5ff", 2.7), 0.24),
    V = l1(46, He + 1.8, rn("#74dfff", 1.5), 0.15),
    z = ul("TROPIC OF CAPRICORN", fi + 6, -21, He + 4, 3.8, 8.2, "#ffc193"),
    G = ul(
      "\u0410\u041B\u042C\u041C\u0423\u041A\u0410\u041D\u0422\u0410\u0420\u0410\u0422",
      50,
      -22,
      He + 6.6,
      6.6,
      6.85,
      "#ffa983",
    );
  h.add(I, V, z, G);
  let Z = ad();
  Z.geometry.computeBoundingBox();
  const capricornCenter = Z.geometry.boundingBox.getCenter(new R());
  const capricornSize = Z.geometry.boundingBox.getSize(new R());
  Z.material.depthTest = false;
  Z.renderOrder = 8;
  h.add(Z);
  function frameCapricorn(growth, inFlyby) {
    const right = new R(1,0,0).applyQuaternion(u.quaternion);
    const up = new R(0,1,0).applyQuaternion(u.quaternion);
    const direction = u.getWorldDirection(new R());
    const earth = new R().project(u);
    const distance = Math.max(He+1,n0.clone().sub(u.position).dot(direction));
    const tangent = Math.tan(u.fov * he / 2);
    const earthRadiusX = He / (Math.sqrt(distance * distance-He*He) * tangent * u.aspect);
    const boxHeight = zt.lerp(.34, .46, ft(u.aspect, .8, 1.35));
    const width = Math.min(.42, boxHeight * capricornSize.x / (capricornSize.y * u.aspect));
    const height = width * capricornSize.y * u.aspect / capricornSize.x;
    // Keep the figure to the left. When space runs out, slide it up along the limb.
    const westEdge = earth.x - earthRadiusX;
    const minX = -.94 + width * .5;
    const near = westEdge - .055 - width * .5;
    const x = ve(near, minX, .94 - width * .5);
    const rise = ft(minX - near, -.06, .30);
    const upperLeft = ve(earth.y + earthRadiusX * u.aspect * .86 + height * .48, .30, .71);
    const y = zt.lerp(inFlyby ? .15 : .21, upperLeft, rise);
    const depth = 46, half = depth*tangent;
    const scale = height*half/capricornSize.y*growth;
    Z.quaternion.copy(u.quaternion);
    Z.scale.setScalar(scale);
    Z.position.copy(u.position).addScaledVector(direction,depth)
      .addScaledVector(right,x*half*u.aspect).addScaledVector(up,y*half)
      .sub(capricornCenter.clone().applyQuaternion(u.quaternion).multiplyScalar(scale));
    Z.material.opacity = inFlyby ? .99*growth : .94;
  }
  let W = ol(c1),
    t0 = ll(c1);
  h.add(W.group, t0.group);
  let k = new Ue(),
    o0 = new ce(new yt(1.6, 14, 9), rn("#fef2c0", 1.25)),
    d0 = ms(5.8, "#ffb04e", 4.4, 32),
    T0 = hd(),
    V0 = new Ue(),
    j0 = new vt(
      new _e().setFromPoints(
        Array.from({ length: 96 }, (j, s0) =>
          Ze((fi * s0) / 95, pi.lon, He + 1.48),
        ),
      ),
      new ii({
        color: "#69c7ff",
        transparent: !0,
        opacity: 0.69,
        dashSize: 0.66,
        gapSize: 0.68,
      }),
    );
  j0.computeLineDistances();
  const zenithWake = fl(Array.from({length:48}, () => new R()), "#7be7ff", .74);
  zenithWake.frustumCulled = false;
  k.add(zenithWake);
  function trailAlongTropic(longitude, elapsed) {
    zenithWake.visible = elapsed > solarArrival && !o;
    if (!zenithWake.visible) return;
    const span = Math.min(42, (elapsed - solarArrival) * 360 / solarDaySeconds);
    const positions = zenithWake.geometry.attributes.position;
    for (let index = 0; index < positions.count; index++) {
      const along = index / (positions.count - 1);
      const point = Ze(fi, longitude + span * along, He + 1.86);
      positions.setXYZ(index, point.x, point.y, point.z);
    }
    positions.needsUpdate = true;
  }

  let q = l1(0, He + 0.88, rn("#c5d5ff", 0.8), 0.115);
  (V0.add(o0, d0, q, j0, T0.group), k.add(V0), h.add(k));
  let i0 = ms(0.83, "#d7f8ff", 2.8, 14);
  h.add(i0);
  let Y = new Ue();
  h.add(Y);
  let e0 = document.createElement("div");
  ((e0.className = "tropic-annotations"),
    e0.setAttribute("aria-hidden", "true"),
    c.domElement.after(e0));
  let x0 = Array.from({ length: 4 }, () => {
      let j = document.createElement("span");
      return ((j.hidden = !0), e0.append(j), j);
    }),
    _0 = new R(),
    F0 = new R();
  function O0(j, s0, w0, C0 = 0) {
    let g = x0[j],
      w = F0.subVectors(w0, u.position).dot(u.getWorldDirection(_0)) > 0;
    (_0.copy(w0).project(u),
      !(
        !w ||
        Math.abs(_0.x) > 1.1 ||
        Math.abs(_0.y) > 1.1 ||
        Math.abs(_0.z) > 1.05
      ) &&
        ((g.textContent = s0),
        (g.style.left = ve(50 + 50 * _0.x, 16, 84) + "%"),
        (g.style.top = ve(50 - 50 * _0.y + C0, 10, 65) + "%"),
        (g.hidden = !1)));
  }
  let D0 = "hero",
    W0 = { ...ed },
    C = 30,
    ie = { ...Ua },
    b0 = null,
    X0 = null,
    previousView = null,
    previousFrameTime = 0,
    frameTime = 0,
    A0 = -1 / 0,
    ee = 1,
    M0 = 1,
    T,
    x,
    B,
    $,
    Q,
    X,
    S0,
    c0,
    m0,
    secondAngle,
    J0 = "",
    n0 = new R(),
    y0 = t.report,
    P0 = ms(0.86, "#fff2c3", 2.5, 8),
    U0 = ms(0.38, "#9de9ff", 2.7, 6),
    v0 = ms(0.3, "#ffe9b5", 1.8, 4);
  h.add(P0, U0, v0);
  let q0 = 74,
    z0 = 31 * he,
    ae = 111 * he;
  function L(j, s0) {
    return Q.clone()
      .multiplyScalar(Math.sin(s0))
      .addScaledVector(B, Math.cos(j) * Math.cos(s0))
      .addScaledVector($, Math.sin(j) * Math.cos(s0));
  }
  function r0(j, s0, w0 = q0) {
    return x.clone().addScaledVector(L(j, s0), w0);
  }
  function H() {
    let j = r1(W0.lat, W0.lon);
    ((Q = j.up),
      ($ = j.east),
      (B = j.north),
      (x = Q.clone().multiplyScalar(He + 0.003)),
      P0.position.copy(x).addScaledVector(Q, 1.25));
    for (let g of Y.children) (g.geometry.dispose(), g.material.dispose());
    Y.clear();
    let s0 = C * he,
      w0 = Array.from({ length: 128 }, (g, w) => r0((w * Math.PI) / 64, s0));
    Y.add(pl(w0, 0.17, rn("#42d9ff", 2.4)));
    let C0 = Array.from({ length: 128 }, (g, w) => r0((w * Math.PI) / 64, 0));
    ((X = new qi(
      new _e().setFromPoints(C0),
      new ii({
        color: "#bed8ff",
        transparent: !0,
        opacity: 0.68,
        dashSize: 1.9,
        gapSize: 1.18,
        depthWrite: !1,
      }),
    )),
      X.computeLineDistances(),
      (m0 = fl([x, x], "#83e9ff", 0.36)),
      (S0 = fl(
        Array.from({ length: 31 }, () => x),
        "#ffce87",
        0.95,
      )),
      (c0 = r0(z0, s0)),
      (secondAngle = fl(Array.from({length:31}, () => x), "#a5dfef", .78)),
      Y.add(X, m0, S0, secondAngle));
  }
  function J(seconds) {
    if (o) return z0;
    const firstSweep = zt.lerp(z0, ae, ft(seconds, 4.4, 10.8));
    return firstSweep + .14 * Math.sin(Math.max(0, seconds - 10.8) * .68);
  }
  function starSeparation() {
    return ve(.38 / Math.cos(C * he), .39, .87);
  }
  function drawAngle(line, azimuth, elevation) {
    const arc = line.geometry.attributes.position;
    for (let index = 0; index < arc.count; index++) {
      const point = r0(azimuth, elevation * index / (arc.count - 1), q0 - .65);
      arc.setXYZ(index, point.x, point.y, point.z);
    }
    arc.needsUpdate = true;
    line.frustumCulled = false;
  }
  function f0(seconds) {
    const azimuth = J(seconds), elevation = C * he;
    const secondAzimuth = azimuth + starSeparation();
    c0 = r0(azimuth, elevation);
    U0.position.copy(c0);
    v0.position.copy(r0(secondAzimuth, elevation));
    U0.scale.setScalar(1 + .14 * Math.sin(seconds * 5));
    v0.scale.setScalar(1 + .16 * Math.sin(seconds * 4 + 1.3));
    drawAngle(S0, azimuth, elevation);
    drawAngle(secondAngle, secondAzimuth, elevation);
    const sight = m0.geometry.attributes.position,
      tip = r0(azimuth, elevation, q0 - .3),
      foot = r0(azimuth, elevation, 17);
    sight.setXYZ(0, foot.x, foot.y, foot.z);
    sight.setXYZ(1, tip.x, tip.y, tip.z);
    sight.needsUpdate = true;
    m0.frustumCulled = false;
  }
  H();
  function a0(j, s0) {
    let w0 =
      j +
      `
` +
      s0;
    J0 !== w0 && ((J0 = w0), y0(j, s0));
  }
  function B0() {
    let j = e(),
      s0 = new R(j.target.x, j.target.y, j.target.z),
      w0 = new R(j.up.x, j.up.y, j.up.z),
      C0 = new R(j.cam.x, j.cam.y, j.cam.z);
    return (
      ee < M0 * 0.77 && C0.sub(s0).multiplyScalar(1.14).add(s0),
      { cam: C0, aim: s0, up: w0 }
    );
  }
  function me() {
    t.setOrbit(j4);
  }
  function Te(j, s0 = !0) {
    if (j === "hero") {
      (!b0 && s0 && me(), te());
      return;
    }
    if (Object.hasOwn(dl, j)) {
      if (D0 === j && j !== "solstice") {
        te();
        return;
      }
      ((b0 = {
        name: j,
        start: performance.now(),
        ...departingCamera(),
        turn: { ...cd },
      }),
        (D0 = j),
        t.onMode?.(D0),
        Je(performance.now(), !0));
    }
  }
  function te() {
    ((D0 = "hero"),
      (b0 = {name:"return", start:performance.now(), ...departingCamera()}),
      t.onMode?.(D0),
      Je(performance.now(), !0));
  }
  // Continue the outgoing shot for a short distance when switching modes.
  function departingCamera(){
    const view = X0 || B0();
    const dt = (frameTime - previousFrameTime) / 1000;
    return {from:view, prior:dt>.006&&dt<.17?previousView:null, dt};
  }
  function carry(active, elapsed){
    const from = active.from;
    if(!active.prior || elapsed<=0) return from;
    const time = .16 * (1 - Math.exp(-elapsed / .16));
    const delta = time / active.dt;
    const limit = vector => vector.multiplyScalar(delta).clampLength(0, He * .18);
    const cam = from.cam.clone().add(limit(from.cam.clone().sub(active.prior.cam)));
    const aim = from.aim.clone().add(limit(from.aim.clone().sub(active.prior.aim)));
    return {...from,cam,aim};
  }
  const ue = (seconds, start, end) => {
    const t = ve((seconds-start)/(end-start),0,1);
    return t*t*t*(t*(t*6-15)+10);
  };
  function at(j) {
    let s0 = x.clone().addScaledVector(Q, 0.012),
      w0 = J(j),
      C0 = C * he * 0.43,
      g = L(w0 + starSeparation() * .48, C0),
      w = ve((C + 15) / 54, 0.83, 1.53);
    return {
      cam: s0,
      up: Q,
      aim: s0.clone().addScaledVector(g, 75),
      look: 1,
      field: w,
    };
  }
  function mi(mode, seconds) {
    const portrait = ee < M0 * .77, zoom = portrait ? 1.17 : 1;
    if (mode === "birthday") {
      const radius = (254 - 26 * ue(seconds, .1, 5.05)) * zoom;
      const longitude = -32 + 214 * (o ? .36 : ve((seconds - .15) / 4.9, 0, 1));
      const flyby = fs(fi + 8 * ue(seconds, 1.5, 3.7), longitude, radius, -13);
      const bow = t0.shot(ve((seconds - 2.8) / 6.7, 0, 1), o, portrait);
      if (seconds < 7.65) return In(flyby, bow, ue(seconds, 3.1, 4.85));
      const bear = W.shot(ve((seconds - 7.35) / 8.1, 0, 1), o, portrait);
      if (!o) {
        // Begin looking left of the Bear and sweep right to reveal it at the frame edge.
        const sight = bear.aim.clone().sub(bear.cam);
        const right = sight.clone().cross(bear.up).normalize();
        const settle = ue(seconds, rt.bear, rt.bear + 2.15);
        bear.aim.addScaledVector(right, -.49 * sight.length() * (1 - settle));
      }
      return In(bow, bear, ue(seconds, 7.65, 9.55));
    }
    if (mode === "solstice") {
      const solar = xs(seconds);
      const approach = ue(seconds, .15, solarArrival + .85);
      const orbitDelay = (o ? 0 : 7 * Math.sin(Math.max(0, seconds - 3.5) * .64) * ue(seconds, 3.5, 6));
      const frameLongitude = solar.longitude + 48 - 15 * approach + orbitDelay;
      const aim = Ze(solar.latitude, solar.longitude, portrait ? 21 : 15);
      aim.y -= portrait ? 6 : 8;
      return fs(3 - 20 * approach, frameLongitude, (318 - 15 * approach) * zoom, -7, aim);
    }
    if (mode === "terminator")
      return fs(6, pi.lon + 74 + 14 * ue(seconds, 0, 6), (245 - 10 * ue(seconds, 2, 5)) * zoom, -13);
    const site = fs(W0.lat - 12, W0.lon - 22, (250 - 58 * ue(seconds, 0, 3.4)) * zoom, -9);
    return In(site, at(seconds), ue(seconds, .9, 4.6));
  }
  function Et(j, s0) {
    if (!b0) return { view: s0, name: "hero", t: 0, weight: 0 };
    let w0 = Math.max(0, (j - b0.start) / 1e3),
      C0 = b0.name;
    if (C0 === "return") {
      let K = ue(w0, 0, 1.1),
        l0 = In(carry(b0,w0), s0, K);
      return (
        K === 1 && (b0 = null),
        { view: l0, name: "hero", t: w0, weight: 0 }
      );
    }
    let g = dl[C0];
    if (w0 >= g)
      return (
        (b0 = null),
        (D0 = "hero"),
        t.onMode?.(D0),
        { view: s0, name: "hero", t: w0, weight: 0 }
      );
    let w = ue(w0, 0, .8),
      F =
        (C0 === "solstice" || C0 === "almucantar")
          ? 0
          : ue(w0, C0 === "birthday" ? rt.return : g - 2.65, g),
      O = a1(mi(C0, w0), Dn(b0, w0));
    return {
      view: In(In(carry(b0,w0), O, w), s0, F),
      name: C0,
      t: w0,
      weight: w * (1 - F),
    };
  }
  function Dn(j, s0) {
    let w0 = j.turn;
    if (j.name !== "birthday") return w0;
    let C0 = s0 >= 7.65 ? 7.65 : s0 >= 3.1 ? 3.1 : 0;
    if (!C0 || (w0.inputAt ?? 0) >= C0) return w0;
    let g = 1 - ft(s0, C0, C0 + 1.25);
    return { yaw: w0.yaw * g, pitch: w0.pitch * g, zoom: w0.zoom * g };
  }
  function _s(j, s0, w0 = 1) {
    if (!b0?.turn) return;
    let C0 = (performance.now() - b0.start) / 1e3,
      g = Dn(b0, C0);
    ((b0.turn = g),
      (g.inputAt = C0),
      (g.yaw = (g.yaw + j) % 360),
      (g.pitch = ve(g.pitch + s0, -68, 68)),
      (g.zoom = ve(g.zoom + Math.log(w0), -0.58, 0.52)));
  }
  function xs(seconds) {
    const p = ft(seconds, .62, solarArrival);
    const date = n1 + (La - n1) * p;
    const run = Math.max(0, seconds - solarArrival), rampTime = .64;
    const travelSeconds = run < rampTime ? run * run / (2 * rampTime) : run - rampTime * .5;
    const travelled = travelSeconds / solarDaySeconds;
    return {p, date, latitude: p < 1 ? i1(date).lat : fi,
      longitude: pi.lon - travelled * 360, travelled};
  }
  const frameInterval = l ? 28 : _ ? 26 : 14;
  function Je(j = performance.now(), s0 = !1) {
    if (!s0 && j - A0 < frameInterval) return;
    A0 = j;
    let w0 = Et(j, B0()),
      { view: C0, name: g, t: w, weight: F } = w0;
    document.documentElement.dataset.tropicMode !== g &&
      (document.documentElement.dataset.tropicMode = g);
    let O = Math.max(
        49,
        Math.min(95, ps(2 * Math.atan(Math.tan(24 * he) / u.aspect))),
      ),
      U = ve(O * (C0.field ?? 1), 21, 111);
    (Math.abs(u.fov - U) > 0.015 && ((u.fov = U), u.updateProjectionMatrix()),
      u.position.copy(C0.cam),
      u.up.copy(C0.up),
      u.lookAt(C0.aim),
      u.updateMatrixWorld(),
      (j-frameTime>5&&(previousView=X0,previousFrameTime=frameTime,frameTime=j),X0=C0),
      y.position.copy(u.position),
      M.position.copy(u.position));
    for (let le of x0) le.hidden = !0;
    let K = t.effects(),
      l0 = g === "solstice" || g === "terminator",
      u0 = g === "almucantar",
      p0 = u0 && w >= 4.25,
      E0 = g === "birthday",
      N0 = E0 && w >= rt.bow && w < rt.return,
      R0 = Math.max(0, 1 - (l0 ? F : 0)),
      $0 = 0.315 + (p0 ? 0.062 : 0);
    ((c.toneMappingExposure = ie.brightness),
      (d.uniforms.saturation.value = ie.saturation),
      (d.uniforms.cloudAmount.value = ie.clouds),
      (d.uniforms.fill.value = zt.lerp(
        $0,
        g === "terminator" ? 0.009 : 0.074,
        1 - R0,
      )),
      d.uniforms.sunVector.value
        .copy(o1)
        .lerp(cl, 1 - R0)
        .normalize(),
      (y.material.uniforms.saturation.value = ie.saturation),
      (y.material.uniforms.strength.value =
        ie.glow * (K ? (p0 ? 0.32 : N0 ? 0.47 : 1) : 0.31)),
      m && (m.strength = K ? 0.23 + 0.21 * ie.glow : 0));
    let Z0 = y.material.uniforms;
    ((Z0.showStudioSky.value = !!(K && b.sky?.active())),
      (Z0.showStudioStars.value = !!(K && b.stars?.active())),
      (Z0.showStudioWarp.value = !!(K && b.warp?.active())),
      (Z0.showDots.value = !!(K && b.dots?.active())),
      Z0.showDots.value && refreshSkyTexture(Z0.dotsTexture,b.dots),
      Z0.showStudioWarp.value && refreshSkyTexture(Z0.studioWarp,b.warp),
      Z0.showStudioSky.value && refreshSkyTexture(Z0.studioSky,b.sky),
      Z0.showStudioStars.value && refreshSkyTexture(Z0.studioStars,b.stars),
      (M.visible = K),
      (k.visible = g === "solstice" && F > 0.045));
    let de = !T?.mode || T.mode === "fire";
    if (
      ((I.visible = de && !p0 && !N0),
      (V.visible = G.visible = de && !l0 && !u0 && !E0),
      (z.visible = de && !l0 && !u0 && !N0),
      (Y.visible = u0 && p0 && F > 0.08),
      (P0.visible = u0 && w < 3.65 && F > 0.22),
      (U0.visible = v0.visible = Y.visible),
      Y.visible && f0(w),
      (Z.visible = de && !l0 && !u0 && !N0),
      Z.visible)
    ) {
      let le = E0 ? ft(w, .65, 2.3) * (1 - ft(w, 3.2, 4.4)) : 0.8;
      Z.visible = le > 0.01;
      if(Z.visible)frameCapricorn(le,E0);
    }
    let fe = E0 && w < 4.15;
    ((i0.visible = fe),
      fe &&
        i0.position.copy(
          Ze(fi, -23 + 188 * ve((w - 0.22) / 3.8, 0, 1), He + 2.35),
        ));
    const bearStart = rt.bear - .4;
    const bearProgress = E0 && w >= bearStart ? ve((w - bearStart)/5.45, 0, 1) : -1;
    const bowProgress = E0 && w >= rt.bow && w < rt.bear + .5 ? ve((w - rt.bow)/4.85, 0, 1) : -1;
    W.show(bearProgress, o ? 0 : j);
    t0.show(bowProgress, o ? 0 : j);
    if (g === "solstice") {
      const solar = xs(w);
      const normal = Ze(solar.latitude, solar.longitude);
      d.uniforms.sunVector.value.copy(o1).lerp(normal,F).normalize();
      o0.position.copy(normal).multiplyScalar(He + 1.6);
      d0.position.copy(normal).multiplyScalar(He + 72);
      T0.place(d0.position.clone().addScaledVector(normal,-7.2),o0.position.clone().addScaledVector(normal,2.4));
      j0.geometry.setDrawRange(0, Math.round(96 * solar.p));
      j0.visible = w < solarArrival + 1.15;
      trailAlongTropic(solar.longitude, w);
      if (F > .3) {
        O0(0, "Солнце", d0.position, -4.5);
        if (normal.dot(C0.cam.clone().sub(o0.position)) > 0) {
          O0(1, w >= solarArrival ? "Зенит · 23,44° ю. ш." : "Солнце над головой", o0.position, 4.5);
        }
      }
      if (w < solarArrival) {
        a0("Солнцестояние", `${ld.format(solar.date)} · точка зенита идёт от экватора на юг`);
      } else {
        const hour = String(Math.floor((solar.travelled % 1) * 24)).padStart(2, "0");
        a0("Солнце над тропиком", `Солнечный полдень движется на запад. Час ${hour} из 24 · сутки за 24 с`);
      }
    } else if (g === "terminator") {
      a0("Терминатор","По этой границе солнечный свет отделяет день от ночи");
    } else if (u0) {
      if (!p0) {
        a0("Альмукантарат","Спускаемся к наблюдателю. Найдём две точки на одной высоте в разных частях неба.");
      } else {
        a0("Одна высота, два направления",`Обе метки на ${C}° над горизонтом. Смени угол и посмотри, куда переместится дуга.`);
        if (F > .4) {
          O0(0,`A · ${C}°`,c0,-4.5);
          O0(2,`B · ${C}°`,v0.position,-4.5);
          O0(1,"Горизонт · 0°",r0(J(w) + starSeparation() * .88,0),.5);
        }
      }
    } else if (E0) {
      if (w < rt.bow) a0("22 декабря", "Тропик Козерога · 23,44° ю. ш.");
      else if (w < rt.bear - .6) a0("Стрелец", "Найди «чайник» из восьми звёзд рядом с луком");
      else if (w < rt.bear + 1.15) a0("Где твой медведь?", "");
      else a0("Большая Медведица", "Четыре звезды рисуют чашу Ковша, три — его ручку");
    } else a0("Тропик Козерога", "");
    v ? v.render() : c.render(h, u);
  }
  function gi() {
    ((ee = Math.max(1, i.clientWidth)),
      (M0 = Math.max(1, i.clientHeight)),
      c.setSize(ee, M0),
      v?.setSize(ee, M0),
      c.getDrawingBufferSize(N),
      (u.aspect = ee / M0),
      (u.fov = Math.max(
        49,
        Math.min(95, ps(2 * Math.atan(Math.tan(24 * he) / u.aspect))),
      )),
      u.updateProjectionMatrix(),
      (M.material.uniforms.density.value = c.getPixelRatio()),
      Je(performance.now(), !0));
  }
  let an = new ResizeObserver(gi);
  (an.observe(i), gi());
  let Ln = 0,
    _i = 0,
    vs = !1;
  function ys(j) {
    Ln = requestAnimationFrame(ys);
    let s0 =
      t.effects() &&
      !!(b.sky?.active() || b.stars?.active() || b.warp?.active() || b.dots?.active());
    !document.hidden &&
      (b0 || s0 || vs) &&
      j - _i >= frameInterval &&
      ((_i = j), Je(j), (vs = s0));
  }
  return (
    (Ln = requestAnimationFrame(ys)),
    window.addEventListener("pagehide", (j) => {
      j.persisted ||
        (cancelAnimationFrame(Ln),
        an.disconnect(),
        y.material.uniforms.studioSky.value?.dispose(),
        y.material.uniforms.studioStars.value?.dispose(),
        y.material.uniforms.studioWarp.value?.dispose(),
        y.material.uniforms.dotsTexture.value?.dispose(),
        c.dispose(),
        v?.dispose());
    }),
    {
      draw: Je,
      viewMode: Te,
      moveDuringEffect: _s,
      connectEffects(j, s0) {
        let w0 = new ce(E.geometry, new Ge({ map: s }));
        return (
          (T = j(E, h, () => Je(performance.now(), !0), s0.label, {
            sampleRoot: w0,
            textureLimit: l ? 640 : 1024,
            timed: !0,
            read: s0.read,
            firePoints: s0.firePoints,
            labelSource: s0.labelSource,
            onStop: s0.onStop,
            labelBasis() {
              let [C0, g, w] = [
                new R(1, 0, 0),
                new R(0, 1, 0),
                new R(0, 0, -1),
              ].map((F) => F.applyQuaternion(u.quaternion));
              return s0.savedBasis?.() || { right: C0, up: g, f: w };
            },
            labelLayout(C0) {
              let g = Math.tan((u.fov * he) / 2) * Math.min(u.aspect, 1),
                w = u.position.length() * g * 0.87;
              return { center: [0, 0, 0], maxScale: Math.max(1, w) / C0 };
            },
          })),
          T
        );
      },
      get mode() {
        return D0;
      },
      tune(j) {
        (Number.isFinite(j.glow) && (ie.glow = ve(j.glow, 0, 2)),
          Number.isFinite(j.clouds) && (ie.clouds = ve(j.clouds, 0, 1)),
          Number.isFinite(j.brightness) &&
            (ie.brightness = ve(j.brightness, 0.6, 1.75)),
          Number.isFinite(j.saturation) &&
            (ie.saturation = ve(j.saturation, 0.6, 1.95)),
          (Number.isFinite(j.lat) ||
            Number.isFinite(j.lon) ||
            Number.isFinite(j.height)) &&
            (Number.isFinite(j.lat) && (W0.lat = ve(j.lat, -89.9, 89.9)),
            Number.isFinite(j.lon) && (W0.lon = ve(j.lon, -180, 180)),
            Number.isFinite(j.height) && (C = ve(j.height, 5, 75)),
            H()),
          Je(performance.now(), !0));
      },
    }
  );
}
export {
  He as R,
  Ua as defaultColor,
  ed as defaultObserver,
  j4 as heroPose,
  K5 as openTropic,
  $5 as route,
  Ze as xyz,
};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
