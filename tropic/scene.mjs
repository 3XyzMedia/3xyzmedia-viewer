var D1=0,co=1,U1=2;var ho=1,N1=2,xt=3,Lt=0,Me=1,je=2,ht=0,pn=1,vt=2,uo=3,fo=4,F1=5,qt=100,O1=101,B1=102,z1=103,V1=104,k1=200,G1=201,H1=202,W1=203,Gs=204,Hs=205,X1=206,q1=207,Y1=208,Z1=209,J1=210,$1=211,K1=212,Q1=213,j1=214,Sr=0,br=1,Tr=2,mn=3,wr=4,Er=5,Ar=6,Cr=7,po=0,e2=1,t2=2,Nt=0,Rr=1,Pr=2,Ir=3,oi=4,n2=5,Lr=6,Dr=7;var mo=300,Mn=301,Sn=302,Ur=303,Nr=304,ji=306,Ws=1e3,Xt=1001,Xs=1002,$e=1003,i2=1004;var es=1005;var ct=1006,Fr=1007;var jt=1008;var yt=1009,go=1010,_o=1011,li=1012,Or=1013,en=1014,Mt=1015,et=1016,Br=1017,zr=1018,bn=1020,xo=35902,vo=1021,yo=1022,tt=1023,Mo=1024,So=1025,fn=1026,gn=1027,bo=1028,Vr=1029,To=1030,kr=1031;var Gr=1033,ts=33776,ns=33777,is=33778,ss=33779,Hr=35840,Wr=35841,Xr=35842,qr=35843,Yr=36196,Zr=37492,Jr=37496,$r=37808,Kr=37809,Qr=37810,jr=37811,ea=37812,ta=37813,na=37814,ia=37815,sa=37816,ra=37817,aa=37818,oa=37819,la=37820,ca=37821,rs=36492,ha=36494,ua=36495,wo=36283,da=36284,fa=36285,pa=36286;var Ri=2300,qs=2301,ks=2302,no=2400,io=2401,so=2402;var s2=3200,r2=3201;var a2=0,o2=1,Ft="",Ee="srgb",_n="srgb-linear",Pi="linear",Q0="srgb";var dn=7680;var ro=519,l2=512,c2=513,h2=514,Eo=515,u2=516,d2=517,f2=518,p2=519,Ys=35044;var Ao="300 es",pt=2e3,Ii=2001,Dt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],r1=1234567,wi=Math.PI/180,Qn=180/Math.PI;function Pt(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[e&255]+Te[e>>8&255]+"-"+Te[e>>16&15|64]+Te[e>>24&255]+"-"+Te[t&63|128]+Te[t>>8&255]+"-"+Te[t>>16&255]+Te[t>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function H0(i,e,t){return Math.max(e,Math.min(t,i))}function Co(i,e){return(i%e+e)%e}function ol(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ll(i,e,t){return i!==e?(t-i)/(e-i):0}function Ei(i,e,t){return(1-t)*i+t*e}function cl(i,e,t,n){return Ei(i,e,1-Math.exp(-t*n))}function hl(i,e=1){return e-Math.abs(Co(i,e*2)-e)}function ul(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dl(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fl(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pl(i,e){return i+Math.random()*(e-i)}function ml(i){return i*(.5-Math.random())}function gl(i){i!==void 0&&(r1=i);let e=r1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _l(i){return i*wi}function xl(i){return i*Qn}function vl(i){return(i&i-1)===0&&i!==0}function yl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ml(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sl(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function te(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var as={DEG2RAD:wi,RAD2DEG:Qn,generateUUID:Pt,clamp:H0,euclideanModulo:Co,mapLinear:ol,inverseLerp:ll,lerp:Ei,damp:cl,pingpong:hl,smoothstep:ul,smootherstep:dl,randInt:fl,randFloat:pl,randFloatSpread:ml,seededRandom:gl,degToRad:_l,radToDeg:xl,isPowerOfTwo:vl,ceilPowerOfTwo:yl,floorPowerOfTwo:Ml,setQuaternionFromProperEuler:Sl,normalize:te,denormalize:lt},p0=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H0(this.x,e.x,t.x),this.y=H0(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H0(this.x,e,t),this.y=H0(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},z0=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],w=s[1],T=s[4],S=s[7],I=s[2],E=s[5],R=s[8];return r[0]=a*x+o*w+l*I,r[3]=a*m+o*T+l*E,r[6]=a*d+o*S+l*R,r[1]=c*x+h*w+u*I,r[4]=c*m+h*T+u*E,r[7]=c*d+h*S+u*R,r[2]=f*x+p*w+g*I,r[5]=f*m+p*T+g*E,r[8]=f*d+p*S+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ia.makeScale(e,t)),this}rotate(e){return this.premultiply(Ia.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ia=new z0;function Ro(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m2(){let i=jn("canvas");return i.style.display="block",i}var a1={};function Tn(i){i in a1||(a1[i]=!0,console.warn(i))}function g2(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _2(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function x2(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var o1=new z0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),l1=new z0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bl(){let i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Q0&&(s.r=It(s.r),s.g=It(s.g),s.b=It(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Q0&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ft?Pi:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:Pi,toXYZ:o1,fromXYZ:l1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:e,whitePoint:n,transfer:Q0,toXYZ:o1,fromXYZ:l1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var Y0=bl();function It(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nn,Zs=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nn===void 0&&(Nn=jn("canvas")),Nn.width=e.width,Nn.height=e.height;let n=Nn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Nn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jn("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=It(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(It(t[n]/255)*255):t[n]=It(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tl=0,Li=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=Pt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wl=0,Ue=class i extends Dt{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xt,s=Xt,r=ct,a=jt,o=tt,l=yt,c=i.DEFAULT_ANISOTROPY,h=Ft){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=Pt(),this.name="",this.source=new Li(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new p0(0,0),this.repeat=new p0(1,1),this.center=new p0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ws:e.x=e.x-Math.floor(e.x);break;case Xt:e.x=e.x<0?0:1;break;case Xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ws:e.y=e.y-Math.floor(e.y);break;case Xt:e.y=e.y<0?0:1;break;case Xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=mo;Ue.DEFAULT_ANISOTROPY=1;var de=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(p+1)/2,I=(d+1)/2,E=(h+f)/4,R=(u+x)/4,U=(g+m)/4;return T>S&&T>I?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=R/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=U/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=U/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H0(this.x,e.x,t.x),this.y=H0(this.y,e.y,t.y),this.z=H0(this.z,e.z,t.z),this.w=H0(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H0(this.x,e,t),this.y=H0(this.y,e,t),this.z=H0(this.z,e,t),this.w=H0(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Js=class extends Dt{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new de(0,0,e,t),this.scissorTest=!1,this.viewport=new de(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ue(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Li(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends Js{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Di=class extends Ue{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $s=class extends Ue{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*x,w=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let I=Math.sqrt(T),E=Math.atan2(I,d*w);m=Math.sin(m*E)/I,o=Math.sin(o*E)/I}let S=o*w;if(l=l*m+f*S,c=c*m+p*S,h=h*m+g*S,u=u*m+x*S,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H0(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(c1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(c1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H0(this.x,e.x,t.x),this.y=H0(this.y,e.y,t.y),this.z=H0(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H0(this.x,e,t),this.y=H0(this.y,e,t),this.z=H0(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new A,c1=new ze,Yt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rt):rt.fromBufferAttribute(r,a),rt.applyMatrix4(e.matrixWorld),this.expandByPoint(rt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ms.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)),ms.applyMatrix4(e.matrixWorld),this.union(ms)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rt),rt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_i),gs.subVectors(this.max,_i),Fn.subVectors(e.a,_i),On.subVectors(e.b,_i),Bn.subVectors(e.c,_i),zt.subVectors(On,Fn),Vt.subVectors(Bn,On),ln.subVectors(Fn,Bn);let t=[0,-zt.z,zt.y,0,-Vt.z,Vt.y,0,-ln.z,ln.y,zt.z,0,-zt.x,Vt.z,0,-Vt.x,ln.z,0,-ln.x,-zt.y,zt.x,0,-Vt.y,Vt.x,0,-ln.y,ln.x,0];return!Ua(t,Fn,On,Bn,gs)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,Fn,On,Bn,gs))?!1:(_s.crossVectors(zt,Vt),t=[_s.x,_s.y,_s.z],Ua(t,Fn,On,Bn,gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Tt=[new A,new A,new A,new A,new A,new A,new A,new A],rt=new A,ms=new Yt,Fn=new A,On=new A,Bn=new A,zt=new A,Vt=new A,ln=new A,_i=new A,gs=new A,_s=new A,cn=new A;function Ua(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cn.fromArray(i,r);let o=s.x*Math.abs(cn.x)+s.y*Math.abs(cn.y)+s.z*Math.abs(cn.z),l=e.dot(cn),c=t.dot(cn),h=n.dot(cn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var El=new Yt,xi=new A,Na=new A,Zt=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):El.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xi.subVectors(e,this.center);let t=xi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xi.copy(e.center).add(Na)),this.expandByPoint(xi.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wt=new A,Fa=new A,xs=new A,kt=new A,Oa=new A,vs=new A,Ba=new A,ei=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wt.copy(this.origin).addScaledVector(this.direction,t),wt.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fa.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),kt.copy(this.origin).sub(Fa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xs),o=kt.dot(this.direction),l=-kt.dot(xs),c=kt.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(xs,f),p}intersectSphere(e,t){wt.subVectors(e.center,this.origin);let n=wt.dot(this.direction),s=wt.dot(wt)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wt)!==null}intersectTriangle(e,t,n,s,r){Oa.subVectors(t,e),vs.subVectors(n,e),Ba.crossVectors(Oa,vs);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kt.subVectors(this.origin,e);let l=o*this.direction.dot(vs.crossVectors(kt,vs));if(l<0)return null;let c=o*this.direction.dot(Oa.cross(kt));if(c<0||l+c>a)return null;let h=-o*kt.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zn.setFromMatrixColumn(e,0).length(),r=1/zn.setFromMatrixColumn(e,1).length(),a=1/zn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Al,e,Cl)}lookAt(e,t,n){let s=this.elements;return Ge.subVectors(e,t),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Gt.crossVectors(n,Ge),Gt.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Gt.crossVectors(n,Ge)),Gt.normalize(),ys.crossVectors(Ge,Gt),s[0]=Gt.x,s[4]=ys.x,s[8]=Ge.x,s[1]=Gt.y,s[5]=ys.y,s[9]=Ge.y,s[2]=Gt.z,s[6]=ys.z,s[10]=Ge.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],w=n[3],T=n[7],S=n[11],I=n[15],E=s[0],R=s[4],U=s[8],M=s[12],y=s[1],P=s[5],k=s[9],O=s[13],H=s[2],$=s[6],X=s[10],n0=s[14],W=s[3],o0=s[7],l0=s[11],Q=s[15];return r[0]=a*E+o*y+l*H+c*W,r[4]=a*R+o*P+l*$+c*o0,r[8]=a*U+o*k+l*X+c*l0,r[12]=a*M+o*O+l*n0+c*Q,r[1]=h*E+u*y+f*H+p*W,r[5]=h*R+u*P+f*$+p*o0,r[9]=h*U+u*k+f*X+p*l0,r[13]=h*M+u*O+f*n0+p*Q,r[2]=g*E+x*y+m*H+d*W,r[6]=g*R+x*P+m*$+d*o0,r[10]=g*U+x*k+m*X+d*l0,r[14]=g*M+x*O+m*n0+d*Q,r[3]=w*E+T*y+S*H+I*W,r[7]=w*R+T*P+S*$+I*o0,r[11]=w*U+T*k+S*X+I*l0,r[15]=w*M+T*O+S*n0+I*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+x*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],w=u*m*c-x*f*c+x*l*p-o*m*p-u*l*d+o*f*d,T=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,S=h*x*c-g*u*c+g*o*p-a*x*p-h*o*d+a*u*d,I=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,E=t*w+n*T+s*S+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=w*R,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*R,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*d+n*l*d)*R,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*R,e[4]=T*R,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*R,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*R,e[8]=S*R,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*R,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*d+t*o*d)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*R,e[12]=I*R,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,x=a*h,m=a*u,d=o*u,w=l*c,T=l*h,S=l*u,I=n.x,E=n.y,R=n.z;return s[0]=(1-(x+d))*I,s[1]=(p+S)*I,s[2]=(g-T)*I,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(f+d))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+T)*R,s[9]=(m-w)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zn.set(s[0],s[1],s[2]).length(),a=zn.set(s[4],s[5],s[6]).length(),o=zn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],at.copy(this);let c=1/r,h=1/a,u=1/o;return at.elements[0]*=c,at.elements[1]*=c,at.elements[2]*=c,at.elements[4]*=h,at.elements[5]*=h,at.elements[6]*=h,at.elements[8]*=u,at.elements[9]*=u,at.elements[10]*=u,t.setFromRotationMatrix(at),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=pt){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===pt)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ii)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pt){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,x;if(o===pt)g=(a+r)*u,x=-2*u;else if(o===Ii)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zn=new A,at=new ae,Al=new A(0,0,0),Cl=new A(1,1,1),Gt=new A,ys=new A,Ge=new A,h1=new ae,u1=new ze,mt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(H0(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-H0(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(H0(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-H0(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(H0(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-H0(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return h1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(h1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return u1.setFromEuler(this),this.setFromQuaternion(u1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mt.DEFAULT_ORDER="XYZ";var Ui=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rl=0,d1=new A,Vn=new ze,Et=new ae,Ms=new A,vi=new A,Pl=new A,Il=new ze,f1=new A(1,0,0),p1=new A(0,1,0),m1=new A(0,0,1),g1={type:"added"},Ll={type:"removed"},kn={type:"childadded",child:null},za={type:"childremoved",child:null},Ne=class i extends Dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rl++}),this.uuid=Pt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new mt,n=new ze,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new z0}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ui,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.premultiply(Vn),this}rotateX(e){return this.rotateOnAxis(f1,e)}rotateY(e){return this.rotateOnAxis(p1,e)}rotateZ(e){return this.rotateOnAxis(m1,e)}translateOnAxis(e,t){return d1.copy(e).applyQuaternion(this.quaternion),this.position.add(d1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(f1,e)}translateY(e){return this.translateOnAxis(p1,e)}translateZ(e){return this.translateOnAxis(m1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Et.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ms.copy(e):Ms.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Et.lookAt(vi,Ms,this.up):Et.lookAt(Ms,vi,this.up),this.quaternion.setFromRotationMatrix(Et),s&&(Et.extractRotation(s.matrixWorld),Vn.setFromRotationMatrix(Et),this.quaternion.premultiply(Vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(g1),kn.child=e,this.dispatchEvent(kn),kn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ll),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Et.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Et.multiply(e.parent.matrixWorld)),e.applyMatrix4(Et),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(g1),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vi,e,Pl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vi,Il,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new A(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=new A,At=new A,Va=new A,Ct=new A,Gn=new A,Hn=new A,_1=new A,ka=new A,Ga=new A,Ha=new A,Wa=new de,Xa=new de,qa=new de,Rt=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ot.subVectors(e,t),s.cross(ot);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ot.subVectors(s,t),At.subVectors(n,t),Va.subVectors(e,t);let a=ot.dot(ot),o=ot.dot(At),l=ot.dot(Va),c=At.dot(At),h=At.dot(Va),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ct)===null?!1:Ct.x>=0&&Ct.y>=0&&Ct.x+Ct.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ct)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ct.x),l.addScaledVector(a,Ct.y),l.addScaledVector(o,Ct.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wa.setScalar(0),Xa.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(e,t),Xa.fromBufferAttribute(e,n),qa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wa,r.x),a.addScaledVector(Xa,r.y),a.addScaledVector(qa,r.z),a}static isFrontFacing(e,t,n,s){return ot.subVectors(n,t),At.subVectors(e,t),ot.cross(At).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ot.subVectors(this.c,this.b),At.subVectors(this.a,this.b),ot.cross(At).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gn.subVectors(s,n),Hn.subVectors(r,n),ka.subVectors(e,n);let l=Gn.dot(ka),c=Hn.dot(ka);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,s);let h=Gn.dot(Ga),u=Hn.dot(Ga);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Gn,a);Ha.subVectors(e,r);let p=Gn.dot(Ha),g=Hn.dot(Ha);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Hn,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return _1.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(_1,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(n).addScaledVector(Gn,a).addScaledVector(Hn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},v2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ht={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Ya(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var R0=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ee){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Y0.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Y0.workingColorSpace){return this.r=e,this.g=t,this.b=n,Y0.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Y0.workingColorSpace){if(e=Co(e,1),t=H0(t,0,1),n=H0(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ya(a,r,e+1/3),this.g=Ya(a,r,e),this.b=Ya(a,r,e-1/3)}return Y0.toWorkingColorSpace(this,s),this}setStyle(e,t=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ee){let n=v2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ee){return Y0.fromWorkingColorSpace(we.copy(this),e),Math.round(H0(we.r*255,0,255))*65536+Math.round(H0(we.g*255,0,255))*256+Math.round(H0(we.b*255,0,255))}getHexString(e=Ee){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Y0.workingColorSpace){Y0.fromWorkingColorSpace(we.copy(this),t);let n=we.r,s=we.g,r=we.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Y0.workingColorSpace){return Y0.fromWorkingColorSpace(we.copy(this),t),e.r=we.r,e.g=we.g,e.b=we.b,e}getStyle(e=Ee){Y0.fromWorkingColorSpace(we.copy(this),e);let t=we.r,n=we.g,s=we.b;return e!==Ee?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ht),this.setHSL(Ht.h+e,Ht.s+t,Ht.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ht),e.getHSL(Ss);let n=Ei(Ht.h,Ss.h,t),s=Ei(Ht.s,Ss.s,t),r=Ei(Ht.l,Ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},we=new R0;R0.NAMES=v2;var Dl=0,gt=class extends Dt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dl++}),this.uuid=Pt(),this.name="",this.type="Material",this.blending=pn,this.side=Lt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Hs,this.blendEquation=qt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R0(0,0,0),this.blendAlpha=0,this.depthFunc=mn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ro,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dn,this.stencilZFail=dn,this.stencilZPass=dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pn&&(n.blending=this.blending),this.side!==Lt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Hs&&(n.blendDst=this.blendDst),this.blendEquation!==qt&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ro&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},We=class extends gt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new R0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mt,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var me=new A,bs=new p0,Be=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ys,this.updateRanges=[],this.gpuType=Mt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXY(t,bs.x,bs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)me.fromBufferAttribute(this,t),me.applyMatrix3(e),this.setXYZ(t,me.x,me.y,me.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)me.fromBufferAttribute(this,t),me.applyMatrix4(e),this.setXYZ(t,me.x,me.y,me.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)me.fromBufferAttribute(this,t),me.applyNormalMatrix(e),this.setXYZ(t,me.x,me.y,me.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)me.fromBufferAttribute(this,t),me.transformDirection(e),this.setXYZ(t,me.x,me.y,me.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=lt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=te(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=lt(t,this.array)),t}setX(e,t){return this.normalized&&(t=te(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=lt(t,this.array)),t}setY(e,t){return this.normalized&&(t=te(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=lt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=te(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=lt(t,this.array)),t}setW(e,t){return this.normalized&&(t=te(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=te(t,this.array),n=te(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=te(t,this.array),n=te(n,this.array),s=te(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=te(t,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ys&&(e.usage=this.usage),e}};var Ni=class extends Be{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fi=class extends Be{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ne=class extends Be{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ul=0,Je=new ae,Za=new Ne,Wn=new A,He=new Yt,yi=new Yt,ve=new A,fe=class i extends Dt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ul++}),this.uuid=Pt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ro(e)?Fi:Ni)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new z0().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Je.makeRotationFromQuaternion(e),this.applyMatrix4(Je),this}rotateX(e){return Je.makeRotationX(e),this.applyMatrix4(Je),this}rotateY(e){return Je.makeRotationY(e),this.applyMatrix4(Je),this}rotateZ(e){return Je.makeRotationZ(e),this.applyMatrix4(Je),this}translate(e,t,n){return Je.makeTranslation(e,t,n),this.applyMatrix4(Je),this}scale(e,t,n){return Je.makeScale(e,t,n),this.applyMatrix4(Je),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yi.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(He.min,yi.min),He.expandByPoint(ve),ve.addVectors(He.max,yi.max),He.expandByPoint(ve)):(He.expandByPoint(yi.min),He.expandByPoint(yi.max))}He.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ve.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ve));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ve.fromBufferAttribute(o,c),l&&(Wn.fromBufferAttribute(e,c),ve.add(Wn)),s=Math.max(s,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new A,l[U]=new A;let c=new A,h=new A,u=new A,f=new p0,p=new p0,g=new p0,x=new A,m=new A;function d(U,M,y){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[U].add(x),o[M].add(x),o[y].add(x),l[U].add(m),l[M].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,M=w.length;U<M;++U){let y=w[U],P=y.start,k=y.count;for(let O=P,H=P+k;O<H;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new A,S=new A,I=new A,E=new A;function R(U){I.fromBufferAttribute(s,U),E.copy(I);let M=o[U];T.copy(M),T.sub(I.multiplyScalar(I.dot(M))).normalize(),S.crossVectors(E,M);let P=S.dot(l[U])<0?-1:1;a.setXYZW(U,T.x,T.y,T.z,P)}for(let U=0,M=w.length;U<M;++U){let y=w[U],P=y.start,k=y.count;for(let O=P,H=P+k;O<H;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ve.fromBufferAttribute(e,t),ve.normalize(),e.setXYZ(t,ve.x,ve.y,ve.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},x1=new ae,hn=new ei,Ts=new Zt,v1=new A,ws=new A,Es=new A,As=new A,Ja=new A,Cs=new A,y1=new A,Rs=new A,oe=class extends Ne{constructor(e=new fe,t=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Cs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ja.fromBufferAttribute(u,e),a?Cs.addScaledVector(Ja,h):Cs.addScaledVector(Ja.sub(t),h))}t.add(Cs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(r),hn.copy(e.ray).recast(e.near),!(Ts.containsPoint(hn.origin)===!1&&(hn.intersectSphere(Ts,v1)===null||hn.origin.distanceToSquared(v1)>(e.far-e.near)**2))&&(x1.copy(r).invert(),hn.copy(e.ray).applyMatrix4(x1),!(n.boundingBox!==null&&hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,I=T;S<I;S+=3){let E=o.getX(S),R=o.getX(S+1),U=o.getX(S+2);s=Ps(this,d,e,n,c,h,u,E,R,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let w=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=Ps(this,a,e,n,c,h,u,w,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,I=T;S<I;S+=3){let E=S,R=S+1,U=S+2;s=Ps(this,d,e,n,c,h,u,E,R,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let w=m,T=m+1,S=m+2;s=Ps(this,a,e,n,c,h,u,w,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nl(i,e,t,n,s,r,a,o){let l;if(e.side===Me?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Lt,o),l===null)return null;Rs.copy(o),Rs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rs);return c<t.near||c>t.far?null:{distance:c,point:Rs.clone(),object:i}}function Ps(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ws),i.getVertexPosition(l,Es),i.getVertexPosition(c,As);let h=Nl(i,e,t,n,ws,Es,As,y1);if(h){let u=new A;Rt.getBarycoord(y1,ws,Es,As,u),s&&(h.uv=Rt.getInterpolatedAttribute(s,o,l,c,u,new p0)),r&&(h.uv1=Rt.getInterpolatedAttribute(r,o,l,c,u,new p0)),a&&(h.normal=Rt.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};Rt.getNormal(ws,Es,As,f.normal),h.face=f,h.barycoord=u}return h}var ti=class i extends fe{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(x,m,d,w,T,S,I,E,R,U,M){let y=S/R,P=I/U,k=S/2,O=I/2,H=E/2,$=R+1,X=U+1,n0=0,W=0,o0=new A;for(let l0=0;l0<X;l0++){let Q=l0*P-O;for(let y0=0;y0<$;y0++){let P0=y0*y-k;o0[x]=P0*w,o0[m]=Q*T,o0[d]=H,c.push(o0.x,o0.y,o0.z),o0[x]=0,o0[m]=0,o0[d]=E>0?1:-1,h.push(o0.x,o0.y,o0.z),u.push(y0/R),u.push(1-l0/U),n0+=1}}for(let l0=0;l0<U;l0++)for(let Q=0;Q<R;Q++){let y0=f+Q+$*l0,P0=f+Q+$*(l0+1),q=f+(Q+1)+$*(l0+1),j=f+(Q+1)+$*l0;l.push(y0,P0,j),l.push(P0,q,j),W+=6}o.addGroup(p,W,M),p+=W,f+=n0}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wn(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pe(i){let e={};for(let t=0;t<i.length;t++){let n=wn(i[t]);for(let s in n)e[s]=n[s]}return e}function Fl(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Po(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Y0.workingColorSpace}var Ot={clone:wn,merge:Pe},Ol=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends gt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ol,this.fragmentShader=Bl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wn(e.uniforms),this.uniformsGroups=Fl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oi=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=pt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wt=new A,M1=new p0,S1=new p0,Ae=class extends Oi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qn*2*Math.atan(Math.tan(wi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wt.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wt.x,Wt.y).multiplyScalar(-e/Wt.z),Wt.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wt.x,Wt.y).multiplyScalar(-e/Wt.z)}getViewSize(e,t){return this.getViewBounds(e,M1,S1),t.subVectors(S1,M1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wi*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xn=-90,qn=1,Ks=class extends Ne{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ae(Xn,qn,e,t);s.layers=this.layers,this.add(s);let r=new Ae(Xn,qn,e,t);r.layers=this.layers,this.add(r);let a=new Ae(Xn,qn,e,t);a.layers=this.layers,this.add(a);let o=new Ae(Xn,qn,e,t);o.layers=this.layers,this.add(o);let l=new Ae(Xn,qn,e,t);l.layers=this.layers,this.add(l);let c=new Ae(Xn,qn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ii)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bi=class extends Ue{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Mn,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qs=class extends Ce{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bi(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ct}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:wn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:ht});r.uniforms.tEquirect.value=t;let a=new oe(s,r),o=t.minFilter;return t.minFilter===jt&&(t.minFilter=ct),new Ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var zi=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mt,this.environmentIntensity=1,this.environmentRotation=new mt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ys,this.updateRanges=[],this.version=0,this.uuid=Pt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},De=new A,Vi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)De.fromBufferAttribute(this,t),De.applyMatrix4(e),this.setXYZ(t,De.x,De.y,De.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)De.fromBufferAttribute(this,t),De.applyNormalMatrix(e),this.setXYZ(t,De.x,De.y,De.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)De.fromBufferAttribute(this,t),De.transformDirection(e),this.setXYZ(t,De.x,De.y,De.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=lt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=te(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=te(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=te(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=te(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=te(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=lt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=lt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=lt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=lt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=te(t,this.array),n=te(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=te(t,this.array),n=te(n,this.array),s=te(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=te(t,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Be(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ni=class extends gt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new R0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yn,Mi=new A,Zn=new A,Jn=new A,$n=new p0,Si=new p0,y2=new ae,Is=new A,bi=new A,Ls=new A,b1=new p0,$a=new p0,T1=new p0,ki=class extends Ne{constructor(e=new ni){if(super(),this.isSprite=!0,this.type="Sprite",Yn===void 0){Yn=new fe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new js(t,5);Yn.setIndex([0,1,2,0,2,3]),Yn.setAttribute("position",new Vi(n,3,0,!1)),Yn.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=Yn,this.material=e,this.center=new p0(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zn.setFromMatrixScale(this.matrixWorld),y2.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zn.multiplyScalar(-Jn.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ds(Is.set(-.5,-.5,0),Jn,a,Zn,s,r),Ds(bi.set(.5,-.5,0),Jn,a,Zn,s,r),Ds(Ls.set(.5,.5,0),Jn,a,Zn,s,r),b1.set(0,0),$a.set(1,0),T1.set(1,1);let o=e.ray.intersectTriangle(Is,bi,Ls,!1,Mi);if(o===null&&(Ds(bi.set(-.5,.5,0),Jn,a,Zn,s,r),$a.set(0,1),o=e.ray.intersectTriangle(Is,Ls,bi,!1,Mi),o===null))return;let l=e.ray.origin.distanceTo(Mi);l<e.near||l>e.far||t.push({distance:l,point:Mi.clone(),uv:Rt.getInterpolation(Mi,Is,bi,Ls,b1,$a,T1,new p0),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ds(i,e,t,n,s,r){$n.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Si.x=r*$n.x-s*$n.y,Si.y=s*$n.x+r*$n.y):Si.copy($n),i.copy(e),i.x+=Si.x,i.y+=Si.y,i.applyMatrix4(y2)}var Ka=new A,zl=new A,Vl=new z0,ft=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ka.subVectors(n,t).cross(zl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vl.getNormalMatrix(e),s=this.coplanarPoint(Ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},un=new Zt,Us=new A,Gi=class{constructor(e=new ft,t=new ft,n=new ft,s=new ft,r=new ft,a=new ft){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pt){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],w=s[13],T=s[14],S=s[15];if(n[0].setComponents(l-r,f-c,m-p,S-d).normalize(),n[1].setComponents(l+r,f+c,m+p,S+d).normalize(),n[2].setComponents(l+a,f+h,m+g,S+w).normalize(),n[3].setComponents(l-a,f-h,m-g,S-w).normalize(),n[4].setComponents(l-o,f-u,m-x,S-T).normalize(),t===pt)n[5].setComponents(l+o,f+u,m+x,S+T).normalize();else if(t===Ii)n[5].setComponents(o,u,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(e){return un.center.set(0,0,0),un.radius=.7071067811865476,un.applyMatrix4(e.matrixWorld),this.intersectsSphere(un)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Us.x=s.normal.x>0?e.max.x:e.min.x,Us.y=s.normal.y>0?e.max.y:e.min.y,Us.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ut=class extends gt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new R0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},er=new A,tr=new A,w1=new ae,Ti=new ei,Ns=new Zt,Qa=new A,E1=new A,Jt=class extends Ne{constructor(e=new fe,t=new Ut){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)er.fromBufferAttribute(t,s-1),tr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=er.distanceTo(tr);e.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(s),Ns.radius+=r,e.ray.intersectsSphere(Ns)===!1)return;w1.copy(s).invert(),Ti.copy(e.ray).applyMatrix4(w1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),w=h.getX(x+1),T=Fs(this,e,Ti,l,d,w);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=Fs(this,e,Ti,l,x,m);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let d=Fs(this,e,Ti,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=Fs(this,e,Ti,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fs(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(er.fromBufferAttribute(a,s),tr.fromBufferAttribute(a,r),t.distanceSqToSegment(er,tr,Qa,E1)>n)return;Qa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Qa);if(!(l<e.near||l>e.far))return{distance:l,point:E1.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var A1=new A,C1=new A,Hi=class extends Jt{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)A1.fromBufferAttribute(t,s),C1.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+A1.distanceTo(C1);e.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nr=class extends gt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new R0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},R1=new ae,ao=new ei,Os=new Zt,Bs=new A,Wi=class extends Ne{constructor(e=new fe,t=new nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(s),Os.radius+=r,e.ray.intersectsSphere(Os)===!1)return;R1.copy(s).invert(),ao.copy(e.ray).applyMatrix4(R1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Bs.fromBufferAttribute(u,m),P1(Bs,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Bs.fromBufferAttribute(u,g),P1(Bs,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function P1(i,e,t,n,s,r,a){let o=ao.distanceSqToPoint(i);if(o<t){let l=new A;ao.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Re=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ii=class extends Ue{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class extends Ue{constructor(e,t,n,s,r,a,o,l,c,h=fn){if(h!==fn&&h!==gn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fn&&(n=en),n===void 0&&h===gn&&(n=bn),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ke=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new p0:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,s=[],r=[],a=[],o=new A,l=new ae;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(H0(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(H0(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qi=class extends Ke{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new p0){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ir=class extends qi{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Io(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var zs=new A,ja=new Io,eo=new Io,to=new Io,$t=class extends Ke{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zs.subVectors(s[0],s[1]).add(s[0]),c=zs);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),eo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),to.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),eo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),to.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(l),eo.calc(l),to.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function I1(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function kl(i,e){let t=1-i;return t*t*e}function Gl(i,e){return 2*(1-i)*i*e}function Hl(i,e){return i*i*e}function Ai(i,e,t,n){return kl(i,e)+Gl(i,t)+Hl(i,n)}function Wl(i,e){let t=1-i;return t*t*t*e}function Xl(i,e){let t=1-i;return 3*t*t*i*e}function ql(i,e){return 3*(1-i)*i*i*e}function Yl(i,e){return i*i*i*e}function Ci(i,e,t,n,s){return Wl(i,e)+Xl(i,t)+ql(i,n)+Yl(i,s)}var sr=class extends Ke{constructor(e=new p0,t=new p0,n=new p0,s=new p0){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new p0){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ci(e,s.x,r.x,a.x,o.x),Ci(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rr=class extends Ke{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ci(e,s.x,r.x,a.x,o.x),Ci(e,s.y,r.y,a.y,o.y),Ci(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ar=class extends Ke{constructor(e=new p0,t=new p0){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new p0){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new p0){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends Ke{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends Ke{constructor(e=new p0,t=new p0,n=new p0){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new p0){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ai(e,s.x,r.x,a.x),Ai(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yi=class extends Ke{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ai(e,s.x,r.x,a.x),Ai(e,s.y,r.y,a.y),Ai(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends Ke{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new p0){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(I1(o,l.x,c.x,h.x,u.x),I1(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new p0().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:ir,CatmullRomCurve3:$t,CubicBezierCurve:sr,CubicBezierCurve3:rr,EllipseCurve:qi,LineCurve:ar,LineCurve3:or,QuadraticBezierCurve:lr,QuadraticBezierCurve3:Yi,SplineCurve:cr});var si=class i extends fe{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function w(){let S=new A,I=new A,E=0,R=(t-e)/n;for(let U=0;U<=r;U++){let M=[],y=U/r,P=y*(t-e)+e;for(let k=0;k<=s;k++){let O=k/s,H=O*l+o,$=Math.sin(H),X=Math.cos(H);I.x=P*$,I.y=-y*n+m,I.z=P*X,u.push(I.x,I.y,I.z),S.set($,R,X).normalize(),f.push(S.x,S.y,S.z),p.push(O,1-y),M.push(g++)}x.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){let y=x[M][U],P=x[M+1][U],k=x[M+1][U+1],O=x[M][U+1];(e>0||M!==0)&&(h.push(y,P,O),E+=3),(t>0||M!==r-1)&&(h.push(P,k,O),E+=3)}c.addGroup(d,E,0),d+=E}function T(S){let I=g,E=new p0,R=new A,U=0,M=S===!0?e:t,y=S===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let P=g;for(let k=0;k<=s;k++){let H=k/s*l+o,$=Math.cos(H),X=Math.sin(H);R.x=M*X,R.y=m*y,R.z=M*$,u.push(R.x,R.y,R.z),f.push(0,y,0),E.x=$*.5+.5,E.y=X*.5*y+.5,p.push(E.x,E.y),g++}for(let k=0;k<s;k++){let O=I+k,H=P+k;S===!0?h.push(H,H+1,O):h.push(H+1,H,O),U+=3}c.addGroup(d,U,S===!0?1:2),d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zi=class i extends si{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class i extends fe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let w=d*f-a;for(let T=0;T<c;T++){let S=T*u-r;g.push(S,-w,0),x.push(0,0,1),m.push(T/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let T=w+c*d,S=w+c*(d+1),I=w+1+c*(d+1),E=w+1+c*d;p.push(T,S,E),p.push(S,I,E)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _t=class i extends fe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,f=new A,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let w=[],T=d/n,S=0;d===0&&a===0?S=.5/t:d===n&&l===Math.PI&&(S=-.5/t);for(let I=0;I<=t;I++){let E=I/t;u.x=-e*Math.cos(s+E*r)*Math.sin(a+T*o),u.y=e*Math.cos(a+T*o),u.z=e*Math.sin(s+E*r)*Math.sin(a+T*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+S,1-T),w.push(c++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<t;w++){let T=h[d][w+1],S=h[d][w],I=h[d+1][w],E=h[d+1][w+1];(d!==0||a>0)&&p.push(T,S,E),(d!==n-1||l<Math.PI)&&p.push(S,I,E)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class i extends fe{constructor(e=new Yi(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new p0,h=new A,u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function x(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),w(),d()}function m(T){h=e.getPointAt(T/t,h);let S=a.normals[T],I=a.binormals[T];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,U=Math.sin(R),M=-Math.cos(R);l.x=M*S.x+U*I.x,l.y=M*S.y+U*I.y,l.z=M*S.z+U*I.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let I=(s+1)*(T-1)+(S-1),E=(s+1)*T+(S-1),R=(s+1)*T+S,U=(s+1)*(T-1)+S;g.push(I,E,U),g.push(E,R,U)}}function w(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)c.x=T/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ji=class extends he{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hr=class extends gt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ur=class extends gt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jl(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dr=class extends yn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:no,endingEnd:no}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case io:r=e,o=2*t-n;break;case so:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case io:a=e,l=2*n-t;break;case so:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,w=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,T=(-1-p)*m+(1.5+p)*x+.5*g,S=p*m-p*x;for(let I=0;I!==o;++I)r[I]=d*a[h+I]+w*a[c+I]+T*a[l+I]+S*a[u+I];return r}},fr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},pr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qe=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ri:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case ks:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ri;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return ks}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Jl(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ks,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=qs;var Kt=class extends Qe{constructor(e,t,n){super(e,t,n)}};Kt.prototype.ValueTypeName="bool";Kt.prototype.ValueBufferType=Array;Kt.prototype.DefaultInterpolation=Ri;Kt.prototype.InterpolantFactoryMethodLinear=void 0;Kt.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Qe{};mr.prototype.ValueTypeName="color";var gr=class extends Qe{};gr.prototype.ValueTypeName="number";var _r=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},$i=class extends Qe{InterpolantFactoryMethodLinear(e){return new _r(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Qt=class extends Qe{constructor(e,t,n){super(e,t,n)}};Qt.prototype.ValueTypeName="string";Qt.prototype.ValueBufferType=Array;Qt.prototype.DefaultInterpolation=Ri;Qt.prototype.InterpolantFactoryMethodLinear=void 0;Qt.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends Qe{};xr.prototype.ValueTypeName="vector";var oo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},vr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},M2=new vr,ri=class{constructor(e){this.manager=e!==void 0?e:M2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends ri{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oo.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=jn("img");function l(){h(),oo.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ki=class extends ri{constructor(e){super(e)}load(e,t,n,s){let r=new Ue,a=new yr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ai=class extends Oi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Mr=class extends Ae{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qi=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=L1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=L1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function L1(){return performance.now()}var Lo="\\[\\]\\.:\\/",$l=new RegExp("["+Lo+"]","g"),Do="[^"+Lo+"]",Kl="[^"+Lo.replace("\\.","")+"]",Ql=/((?:WC+[\/:])*)/.source.replace("WC",Do),jl=/(WCOD+)?/.source.replace("WCOD",Kl),ec=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Do),tc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Do),nc=new RegExp("^"+Ql+jl+ec+tc+"$"),ic=["material","materials","bones","map"],lo=class{constructor(e,t,n){let s=n||le.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},le=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($l,"")}static parseTrackName(e){let t=nc.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ic.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=lo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sd=new Float32Array(1);function Uo(i,e,t,n){let s=sc(n);switch(t){case vo:return i*e;case Mo:return i*e;case So:return i*e*2;case bo:return i*e/s.components*s.byteLength;case Vr:return i*e/s.components*s.byteLength;case To:return i*e*2/s.components*s.byteLength;case kr:return i*e*2/s.components*s.byteLength;case yo:return i*e*3/s.components*s.byteLength;case tt:return i*e*4/s.components*s.byteLength;case Gr:return i*e*4/s.components*s.byteLength;case ts:case ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case is:case ss:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wr:case qr:return Math.max(i,16)*Math.max(e,8)/4;case Hr:case Xr:return Math.max(i,8)*Math.max(e,8)/2;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rs:case ha:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wo:case da:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fa:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sc(i){switch(i){case yt:case go:return{byteLength:1,components:1};case li:case _o:case et:return{byteLength:2,components:1};case Br:case zr:return{byteLength:2,components:4};case en:case Or:case Mt:return{byteLength:4,components:1};case xo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function X2(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ac(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var oc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lc=`#ifdef USE_ALPHAHASH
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
#endif`,cc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fc=`#ifdef USE_AOMAP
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
#endif`,pc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mc=`#ifdef USE_BATCHING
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
#endif`,gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_c=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yc=`#ifdef USE_IRIDESCENCE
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
#endif`,Mc=`#ifdef USE_BUMPMAP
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
#endif`,Sc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ec=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ac=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pc=`#define PI 3.141592653589793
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
} // validated`,Ic=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lc=`vec3 transformedNormal = objectNormal;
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
#endif`,Dc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zc=`#ifdef USE_ENVMAP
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
#endif`,Vc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kc=`#ifdef USE_ENVMAP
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
#endif`,Gc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hc=`#ifdef USE_ENVMAP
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
#endif`,Wc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zc=`#ifdef USE_GRADIENTMAP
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
}`,Jc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$c=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qc=`uniform bool receiveShadow;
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
#endif`,jc=`#ifdef USE_ENVMAP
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
#endif`,e3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s3=`PhysicalMaterial material;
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
#endif`,r3=`struct PhysicalMaterial {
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
}`,a3=`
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
#endif`,o3=`#if defined( RE_IndirectDiffuse )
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
#endif`,l3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c3=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h3=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u3=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d3=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g3=`#if defined( USE_POINTS_UV )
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
#endif`,_3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S3=`#ifdef USE_MORPHTARGETS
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
#endif`,b3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R3=`#ifdef USE_NORMALMAP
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
#endif`,P3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X3=`float getShadowMask() {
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
}`,q3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y3=`#ifdef USE_SKINNING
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
#endif`,Z3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J3=`#ifdef USE_SKINNING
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
#endif`,$3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eh=`#ifdef USE_TRANSMISSION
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
#endif`,th=`#ifdef USE_TRANSMISSION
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
#endif`,nh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ah=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oh=`uniform sampler2D t2D;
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
}`,lh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ch=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dh=`#include <common>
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
}`,fh=`#if DEPTH_PACKING == 3200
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
}`,ph=`#define DISTANCE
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
}`,mh=`#define DISTANCE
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
}`,gh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_h=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xh=`uniform float scale;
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
}`,vh=`uniform vec3 diffuse;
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
}`,yh=`#include <common>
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
}`,Mh=`uniform vec3 diffuse;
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
}`,Sh=`#define LAMBERT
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
}`,bh=`#define LAMBERT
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
}`,Th=`#define MATCAP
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
}`,wh=`#define MATCAP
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
}`,Eh=`#define NORMAL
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
}`,Ah=`#define NORMAL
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
}`,Ch=`#define PHONG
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
}`,Rh=`#define PHONG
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
}`,Ph=`#define STANDARD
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
}`,Ih=`#define STANDARD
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
}`,Lh=`#define TOON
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
}`,Dh=`#define TOON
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
}`,Uh=`uniform float size;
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
}`,Nh=`uniform vec3 diffuse;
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
}`,Fh=`#include <common>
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
}`,Oh=`uniform vec3 color;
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
}`,Bh=`uniform float rotation;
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
}`,zh=`uniform vec3 diffuse;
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
}`,V0={alphahash_fragment:oc,alphahash_pars_fragment:lc,alphamap_fragment:cc,alphamap_pars_fragment:hc,alphatest_fragment:uc,alphatest_pars_fragment:dc,aomap_fragment:fc,aomap_pars_fragment:pc,batching_pars_vertex:mc,batching_vertex:gc,begin_vertex:_c,beginnormal_vertex:xc,bsdfs:vc,iridescence_fragment:yc,bumpmap_pars_fragment:Mc,clipping_planes_fragment:Sc,clipping_planes_pars_fragment:bc,clipping_planes_pars_vertex:Tc,clipping_planes_vertex:wc,color_fragment:Ec,color_pars_fragment:Ac,color_pars_vertex:Cc,color_vertex:Rc,common:Pc,cube_uv_reflection_fragment:Ic,defaultnormal_vertex:Lc,displacementmap_pars_vertex:Dc,displacementmap_vertex:Uc,emissivemap_fragment:Nc,emissivemap_pars_fragment:Fc,colorspace_fragment:Oc,colorspace_pars_fragment:Bc,envmap_fragment:zc,envmap_common_pars_fragment:Vc,envmap_pars_fragment:kc,envmap_pars_vertex:Gc,envmap_physical_pars_fragment:jc,envmap_vertex:Hc,fog_vertex:Wc,fog_pars_vertex:Xc,fog_fragment:qc,fog_pars_fragment:Yc,gradientmap_pars_fragment:Zc,lightmap_pars_fragment:Jc,lights_lambert_fragment:$c,lights_lambert_pars_fragment:Kc,lights_pars_begin:Qc,lights_toon_fragment:e3,lights_toon_pars_fragment:t3,lights_phong_fragment:n3,lights_phong_pars_fragment:i3,lights_physical_fragment:s3,lights_physical_pars_fragment:r3,lights_fragment_begin:a3,lights_fragment_maps:o3,lights_fragment_end:l3,logdepthbuf_fragment:c3,logdepthbuf_pars_fragment:h3,logdepthbuf_pars_vertex:u3,logdepthbuf_vertex:d3,map_fragment:f3,map_pars_fragment:p3,map_particle_fragment:m3,map_particle_pars_fragment:g3,metalnessmap_fragment:_3,metalnessmap_pars_fragment:x3,morphinstance_vertex:v3,morphcolor_vertex:y3,morphnormal_vertex:M3,morphtarget_pars_vertex:S3,morphtarget_vertex:b3,normal_fragment_begin:T3,normal_fragment_maps:w3,normal_pars_fragment:E3,normal_pars_vertex:A3,normal_vertex:C3,normalmap_pars_fragment:R3,clearcoat_normal_fragment_begin:P3,clearcoat_normal_fragment_maps:I3,clearcoat_pars_fragment:L3,iridescence_pars_fragment:D3,opaque_fragment:U3,packing:N3,premultiplied_alpha_fragment:F3,project_vertex:O3,dithering_fragment:B3,dithering_pars_fragment:z3,roughnessmap_fragment:V3,roughnessmap_pars_fragment:k3,shadowmap_pars_fragment:G3,shadowmap_pars_vertex:H3,shadowmap_vertex:W3,shadowmask_pars_fragment:X3,skinbase_vertex:q3,skinning_pars_vertex:Y3,skinning_vertex:Z3,skinnormal_vertex:J3,specularmap_fragment:$3,specularmap_pars_fragment:K3,tonemapping_fragment:Q3,tonemapping_pars_fragment:j3,transmission_fragment:eh,transmission_pars_fragment:th,uv_pars_fragment:nh,uv_pars_vertex:ih,uv_vertex:sh,worldpos_vertex:rh,background_vert:ah,background_frag:oh,backgroundCube_vert:lh,backgroundCube_frag:ch,cube_vert:hh,cube_frag:uh,depth_vert:dh,depth_frag:fh,distanceRGBA_vert:ph,distanceRGBA_frag:mh,equirect_vert:gh,equirect_frag:_h,linedashed_vert:xh,linedashed_frag:vh,meshbasic_vert:yh,meshbasic_frag:Mh,meshlambert_vert:Sh,meshlambert_frag:bh,meshmatcap_vert:Th,meshmatcap_frag:wh,meshnormal_vert:Eh,meshnormal_frag:Ah,meshphong_vert:Ch,meshphong_frag:Rh,meshphysical_vert:Ph,meshphysical_frag:Ih,meshtoon_vert:Lh,meshtoon_frag:Dh,points_vert:Uh,points_frag:Nh,shadow_vert:Fh,shadow_frag:Oh,sprite_vert:Bh,sprite_frag:zh},h0={common:{diffuse:{value:new R0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z0},alphaMap:{value:null},alphaMapTransform:{value:new z0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z0}},envmap:{envMap:{value:null},envMapRotation:{value:new z0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z0},normalScale:{value:new p0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new R0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z0},alphaTest:{value:0},uvTransform:{value:new z0}},sprite:{diffuse:{value:new R0(16777215)},opacity:{value:1},center:{value:new p0(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z0},alphaMap:{value:null},alphaMapTransform:{value:new z0},alphaTest:{value:0}}},St={basic:{uniforms:Pe([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.fog]),vertexShader:V0.meshbasic_vert,fragmentShader:V0.meshbasic_frag},lambert:{uniforms:Pe([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,h0.lights,{emissive:{value:new R0(0)}}]),vertexShader:V0.meshlambert_vert,fragmentShader:V0.meshlambert_frag},phong:{uniforms:Pe([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,h0.lights,{emissive:{value:new R0(0)},specular:{value:new R0(1118481)},shininess:{value:30}}]),vertexShader:V0.meshphong_vert,fragmentShader:V0.meshphong_frag},standard:{uniforms:Pe([h0.common,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.roughnessmap,h0.metalnessmap,h0.fog,h0.lights,{emissive:{value:new R0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:V0.meshphysical_vert,fragmentShader:V0.meshphysical_frag},toon:{uniforms:Pe([h0.common,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.gradientmap,h0.fog,h0.lights,{emissive:{value:new R0(0)}}]),vertexShader:V0.meshtoon_vert,fragmentShader:V0.meshtoon_frag},matcap:{uniforms:Pe([h0.common,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,{matcap:{value:null}}]),vertexShader:V0.meshmatcap_vert,fragmentShader:V0.meshmatcap_frag},points:{uniforms:Pe([h0.points,h0.fog]),vertexShader:V0.points_vert,fragmentShader:V0.points_frag},dashed:{uniforms:Pe([h0.common,h0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:V0.linedashed_vert,fragmentShader:V0.linedashed_frag},depth:{uniforms:Pe([h0.common,h0.displacementmap]),vertexShader:V0.depth_vert,fragmentShader:V0.depth_frag},normal:{uniforms:Pe([h0.common,h0.bumpmap,h0.normalmap,h0.displacementmap,{opacity:{value:1}}]),vertexShader:V0.meshnormal_vert,fragmentShader:V0.meshnormal_frag},sprite:{uniforms:Pe([h0.sprite,h0.fog]),vertexShader:V0.sprite_vert,fragmentShader:V0.sprite_frag},background:{uniforms:{uvTransform:{value:new z0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:V0.background_vert,fragmentShader:V0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z0}},vertexShader:V0.backgroundCube_vert,fragmentShader:V0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:V0.cube_vert,fragmentShader:V0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:V0.equirect_vert,fragmentShader:V0.equirect_frag},distanceRGBA:{uniforms:Pe([h0.common,h0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:V0.distanceRGBA_vert,fragmentShader:V0.distanceRGBA_frag},shadow:{uniforms:Pe([h0.lights,h0.fog,{color:{value:new R0(0)},opacity:{value:1}}]),vertexShader:V0.shadow_vert,fragmentShader:V0.shadow_frag}};St.physical={uniforms:Pe([St.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z0},clearcoatNormalScale:{value:new p0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z0},sheen:{value:0},sheenColor:{value:new R0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z0},transmissionSamplerSize:{value:new p0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z0},attenuationDistance:{value:0},attenuationColor:{value:new R0(0)},specularColor:{value:new R0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z0},anisotropyVector:{value:new p0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z0}}]),vertexShader:V0.meshphysical_vert,fragmentShader:V0.meshphysical_frag};var ma={r:0,b:0,g:0},En=new mt,Vh=new ae;function kh(i,e,t,n,s,r,a){let o=new R0(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function x(T){let S=!1,I=g(T);I===null?d(o,l):I&&I.isColor&&(d(I,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,S){let I=g(S);I&&(I.isCubeTexture||I.mapping===ji)?(h===void 0&&(h=new oe(new ti(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:wn(St.backgroundCube.uniforms),vertexShader:St.backgroundCube.vertexShader,fragmentShader:St.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),En.copy(S.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vh.makeRotationFromEuler(En)),h.material.toneMapped=Y0.getTransfer(I.colorSpace)!==Q0,(u!==I||f!==I.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new oe(new xn(2,2),new he({name:"BackgroundMaterial",uniforms:wn(St.background.uniforms),vertexShader:St.background.vertexShader,fragmentShader:St.background.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Y0.getTransfer(I.colorSpace)!==Q0,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=I,f=I.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,S){T.getRGB(ma,Po(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,S,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(o,l)},render:x,addToRenderList:m,dispose:w}}function Gh(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,P,k,O,H){let $=!1,X=u(O,k,P);r!==X&&(r=X,c(r.object)),$=p(y,O,k,H),$&&g(y,O,k,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(y,P,k,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,k){let O=k.wireframe===!0,H=n[y.id];H===void 0&&(H={},n[y.id]=H);let $=H[P.id];$===void 0&&($={},H[P.id]=$);let X=$[O];return X===void 0&&(X=f(l()),$[O]=X),X}function f(y){let P=[],k=[],O=[];for(let H=0;H<t;H++)P[H]=0,k[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,P,k,O){let H=r.attributes,$=P.attributes,X=0,n0=k.getAttributes();for(let W in n0)if(n0[W].location>=0){let l0=H[W],Q=$[W];if(Q===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),l0===void 0||l0.attribute!==Q||Q&&l0.data!==Q.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function g(y,P,k,O){let H={},$=P.attributes,X=0,n0=k.getAttributes();for(let W in n0)if(n0[W].location>=0){let l0=$[W];l0===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(l0=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(l0=y.instanceColor));let Q={};Q.attribute=l0,l0&&l0.data&&(Q.data=l0.data),H[W]=Q,X++}r.attributes=H,r.attributesNum=X,r.index=O}function x(){let y=r.newAttributes;for(let P=0,k=y.length;P<k;P++)y[P]=0}function m(y){d(y,0)}function d(y,P){let k=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;k[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),H[y]!==P&&(i.vertexAttribDivisor(y,P),H[y]=P)}function w(){let y=r.newAttributes,P=r.enabledAttributes;for(let k=0,O=P.length;k<O;k++)P[k]!==y[k]&&(i.disableVertexAttribArray(k),P[k]=0)}function T(y,P,k,O,H,$,X){X===!0?i.vertexAttribIPointer(y,P,k,H,$):i.vertexAttribPointer(y,P,k,O,H,$)}function S(y,P,k,O){x();let H=O.attributes,$=k.getAttributes(),X=P.defaultAttributeValues;for(let n0 in $){let W=$[n0];if(W.location>=0){let o0=H[n0];if(o0===void 0&&(n0==="instanceMatrix"&&y.instanceMatrix&&(o0=y.instanceMatrix),n0==="instanceColor"&&y.instanceColor&&(o0=y.instanceColor)),o0!==void 0){let l0=o0.normalized,Q=o0.itemSize,y0=e.get(o0);if(y0===void 0)continue;let P0=y0.buffer,q=y0.type,j=y0.bytesPerElement,r0=q===i.INT||q===i.UNSIGNED_INT||o0.gpuType===Or;if(o0.isInterleavedBufferAttribute){let a0=o0.data,w0=a0.stride,E0=o0.offset;if(a0.isInstancedInterleavedBuffer){for(let D0=0;D0<W.locationSize;D0++)d(W.location+D0,a0.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=a0.meshPerAttribute*a0.count)}else for(let D0=0;D0<W.locationSize;D0++)m(W.location+D0);i.bindBuffer(i.ARRAY_BUFFER,P0);for(let D0=0;D0<W.locationSize;D0++)T(W.location+D0,Q/W.locationSize,q,l0,w0*j,(E0+Q/W.locationSize*D0)*j,r0)}else{if(o0.isInstancedBufferAttribute){for(let a0=0;a0<W.locationSize;a0++)d(W.location+a0,o0.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=o0.meshPerAttribute*o0.count)}else for(let a0=0;a0<W.locationSize;a0++)m(W.location+a0);i.bindBuffer(i.ARRAY_BUFFER,P0);for(let a0=0;a0<W.locationSize;a0++)T(W.location+a0,Q/W.locationSize,q,l0,Q*j,Q/W.locationSize*a0*j,r0)}}else if(X!==void 0){let l0=X[n0];if(l0!==void 0)switch(l0.length){case 2:i.vertexAttrib2fv(W.location,l0);break;case 3:i.vertexAttrib3fv(W.location,l0);break;case 4:i.vertexAttrib4fv(W.location,l0);break;default:i.vertexAttrib1fv(W.location,l0)}}}}w()}function I(){U();for(let y in n){let P=n[y];for(let k in P){let O=P[k];for(let H in O)h(O[H].object),delete O[H];delete P[k]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let k in P){let O=P[k];for(let H in O)h(O[H].object),delete O[H];delete P[k]}delete n[y.id]}function R(y){for(let P in n){let k=n[P];if(k[y.id]===void 0)continue;let O=k[y.id];for(let H in O)h(O[H].object),delete O[H];delete k[y.id]}}function U(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Hh(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wh(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==tt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let U=R===et&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==yt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Mt&&!U)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:I,maxSamples:E}}function Xh(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ft,o=new z0,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,T=w*4,S=d.clippingState||null;l.value=S,S=h(g,f,T,p);for(let I=0;I!==T;++I)S[I]=t[I];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,S=p;T!==x;++T,S+=4)a.copy(u[T]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function qh(i){let e=new WeakMap;function t(a,o){return o===Ur?a.mapping=Mn:o===Nr&&(a.mapping=Sn),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ur||o===Nr)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Qs(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var hi=4,S2=[.125,.215,.35,.446,.526,.582],Rn=20,No=new ai,b2=new R0,Fo=null,Oo=0,Bo=0,zo=!1,Cn=(1+Math.sqrt(5))/2,ci=1/Cn,T2=[new A(-Cn,ci,0),new A(Cn,ci,0),new A(-ci,0,Cn),new A(ci,0,Cn),new A(0,Cn,-ci),new A(0,Cn,ci),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fo,Oo,Bo),this._renderer.xr.enabled=zo,e.scissorTest=!1,ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mn||e.mapping===Sn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ct,minFilter:ct,generateMipmaps:!1,type:et,format:tt,colorSpace:_n,depthBuffer:!1},s=w2(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w2(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yh(r)),this._blurMaterial=Zh(r,e,t)}return s}_compileMaterial(e){let t=new oe(this._lodPlanes[0],e);this._renderer.compile(t,No)}_sceneToCubeUV(e,t,n,s){let o=new Ae(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(b2),h.toneMapping=Nt,h.autoClear=!1;let p=new We({name:"PMREM.Background",side:Me,depthWrite:!1,depthTest:!1}),g=new oe(new ti,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(b2),x=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):w===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let T=this._cubeSize;ga(s,w*T,d>2?T:0,T,T),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Mn||e.mapping===Sn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=A2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E2());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ga(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,No)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=T2[(s-r-1)%T2.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Rn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Rn;m>Rn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rn}`);let d=[],w=0;for(let R=0;R<Rn;++R){let U=R/x,M=Math.exp(-U*U/2);d.push(M),R===0?w+=M:R<m&&(w+=2*M)}for(let R=0;R<d.length;R++)d[R]=d[R]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let S=this._sizeLods[s],I=3*S*(s>T-hi?s-T+hi:0),E=4*(this._cubeSize-S);ga(t,I,E,3*S,2*S),l.setRenderTarget(t),l.render(u,No)}};function Yh(i){let e=[],t=[],n=[],s=i,r=i-hi+1+S2.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-hi?l=S2[a-i+hi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,w=new Float32Array(x*g*p),T=new Float32Array(m*g*p),S=new Float32Array(d*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,U=E>2?0:-1,M=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];w.set(M,x*g*E),T.set(f,m*g*E);let y=[E,E,E,E,E,E];S.set(y,d*g*E)}let I=new fe;I.setAttribute("position",new Be(w,x)),I.setAttribute("uv",new Be(T,m)),I.setAttribute("faceIndex",new Be(S,d)),e.push(I),s>hi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function w2(i,e,t){let n=new Ce(i,e,t);return n.texture.mapping=ji,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Zh(i,e,t){let n=new Float32Array(Rn),s=new A(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Rn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:ht,depthTest:!1,depthWrite:!1})}function E2(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:ht,depthTest:!1,depthWrite:!1})}function A2(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ht,depthTest:!1,depthWrite:!1})}function Jo(){return`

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
	`}function Jh(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ur||l===Nr,h=l===Mn||l===Sn;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new xa(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new xa(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function $h(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kh(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let T=0,S=w.length;T<S;T+=3){let I=w[T+0],E=w[T+1],R=w[T+2];f.push(I,E,E,R,R,I)}}else if(g!==void 0){let w=g.array;x=g.version;for(let T=0,S=w.length/3-1;T<S;T+=3){let I=T+0,E=T+1,R=T+2;f.push(I,E,E,R,R,I)}}else return;let m=new(Ro(f)?Fi:Ni)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Qh(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*x[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jh(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function eu(i,e,t){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let S=o.attributes.position.count*T,I=1;S>e.maxTextureSize&&(I=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*I*4*u),R=new Di(E,S,I,u);R.type=Mt,R.needsUpdate=!0;let U=T*4;for(let y=0;y<u;y++){let P=m[y],k=d[y],O=w[y],H=S*I*4*y;for(let $=0;$<P.count;$++){let X=$*U;p===!0&&(s.fromBufferAttribute(P,$),E[H+X+0]=s.x,E[H+X+1]=s.y,E[H+X+2]=s.z,E[H+X+3]=0),g===!0&&(s.fromBufferAttribute(k,$),E[H+X+4]=s.x,E[H+X+5]=s.y,E[H+X+6]=s.z,E[H+X+7]=0),x===!0&&(s.fromBufferAttribute(O,$),E[H+X+8]=s.x,E[H+X+9]=s.y,E[H+X+10]=s.z,E[H+X+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new p0(S,I)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tu(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var q2=new Ue,C2=new Xi(1,1),Y2=new Di,Z2=new $s,J2=new Bi,R2=[],P2=[],I2=new Float32Array(16),L2=new Float32Array(9),D2=new Float32Array(4);function di(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=R2[s];if(r===void 0&&(r=new Float32Array(s),R2[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ge(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _e(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ya(i,e){let t=P2[e];t===void 0&&(t=new Int32Array(e),P2[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function iu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ge(t,e))return;i.uniform2fv(this.addr,e),_e(t,e)}}function su(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ge(t,e))return;i.uniform3fv(this.addr,e),_e(t,e)}}function ru(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ge(t,e))return;i.uniform4fv(this.addr,e),_e(t,e)}}function au(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ge(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_e(t,e)}else{if(ge(t,n))return;D2.set(n),i.uniformMatrix2fv(this.addr,!1,D2),_e(t,n)}}function ou(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ge(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_e(t,e)}else{if(ge(t,n))return;L2.set(n),i.uniformMatrix3fv(this.addr,!1,L2),_e(t,n)}}function lu(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ge(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_e(t,e)}else{if(ge(t,n))return;I2.set(n),i.uniformMatrix4fv(this.addr,!1,I2),_e(t,n)}}function cu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ge(t,e))return;i.uniform2iv(this.addr,e),_e(t,e)}}function uu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ge(t,e))return;i.uniform3iv(this.addr,e),_e(t,e)}}function du(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ge(t,e))return;i.uniform4iv(this.addr,e),_e(t,e)}}function fu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ge(t,e))return;i.uniform2uiv(this.addr,e),_e(t,e)}}function mu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ge(t,e))return;i.uniform3uiv(this.addr,e),_e(t,e)}}function gu(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ge(t,e))return;i.uniform4uiv(this.addr,e),_e(t,e)}}function _u(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(C2.compareFunction=Eo,r=C2):r=q2,t.setTexture2D(e||r,s)}function xu(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Z2,s)}function vu(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||J2,s)}function yu(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Y2,s)}function Mu(i){switch(i){case 5126:return nu;case 35664:return iu;case 35665:return su;case 35666:return ru;case 35674:return au;case 35675:return ou;case 35676:return lu;case 5124:case 35670:return cu;case 35667:case 35671:return hu;case 35668:case 35672:return uu;case 35669:case 35673:return du;case 5125:return fu;case 36294:return pu;case 36295:return mu;case 36296:return gu;case 35678:case 36198:case 36298:case 36306:case 35682:return _u;case 35679:case 36299:case 36307:return xu;case 35680:case 36300:case 36308:case 36293:return vu;case 36289:case 36303:case 36311:case 36292:return yu}}function Su(i,e){i.uniform1fv(this.addr,e)}function bu(i,e){let t=di(e,this.size,2);i.uniform2fv(this.addr,t)}function Tu(i,e){let t=di(e,this.size,3);i.uniform3fv(this.addr,t)}function wu(i,e){let t=di(e,this.size,4);i.uniform4fv(this.addr,t)}function Eu(i,e){let t=di(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Au(i,e){let t=di(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cu(i,e){let t=di(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ru(i,e){i.uniform1iv(this.addr,e)}function Pu(i,e){i.uniform2iv(this.addr,e)}function Iu(i,e){i.uniform3iv(this.addr,e)}function Lu(i,e){i.uniform4iv(this.addr,e)}function Du(i,e){i.uniform1uiv(this.addr,e)}function Uu(i,e){i.uniform2uiv(this.addr,e)}function Nu(i,e){i.uniform3uiv(this.addr,e)}function Fu(i,e){i.uniform4uiv(this.addr,e)}function Ou(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||q2,r[a])}function Bu(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Z2,r[a])}function zu(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||J2,r[a])}function Vu(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Y2,r[a])}function ku(i){switch(i){case 5126:return Su;case 35664:return bu;case 35665:return Tu;case 35666:return wu;case 35674:return Eu;case 35675:return Au;case 35676:return Cu;case 5124:case 35670:return Ru;case 35667:case 35671:return Pu;case 35668:case 35672:return Iu;case 35669:case 35673:return Lu;case 5125:return Du;case 36294:return Uu;case 36295:return Nu;case 36296:return Fu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ou;case 35679:case 36299:case 36307:return Bu;case 35680:case 36300:case 36308:case 36293:return zu;case 36289:case 36303:case 36311:case 36292:return Vu}}var ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mu(t.type)}},Go=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ku(t.type)}},Ho=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vo=/(\w+)(\])?(\[|\.)?/g;function U2(i,e){i.seq.push(e),i.map[e.id]=e}function Gu(i,e,t){let n=i.name,s=n.length;for(Vo.lastIndex=0;;){let r=Vo.exec(n),a=Vo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){U2(t,c===void 0?new ko(o,i,e):new Go(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ho(o),U2(t,u)),t=u}}}var ui=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Gu(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function N2(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Hu=37297,Wu=0;function Xu(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var F2=new z0;function qu(i){Y0._getMatrix(F2,Y0.workingColorSpace,i);let e=`mat3( ${F2.elements.map(t=>t.toFixed(4))} )`;switch(Y0.getTransfer(i)){case Pi:return[e,"LinearTransferOETF"];case Q0:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function O2(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Xu(i.getShaderSource(e),a)}else return s}function Yu(i,e){let t=qu(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zu(i,e){let t;switch(e){case Rr:t="Linear";break;case Pr:t="Reinhard";break;case Ir:t="Cineon";break;case oi:t="ACESFilmic";break;case Lr:t="AgX";break;case Dr:t="Neutral";break;case n2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _a=new A;function Ju(){Y0.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $u(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function Ku(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qu(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function os(i){return i!==""}function B2(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function z2(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ju=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(i){return i.replace(ju,t4)}var e4=new Map;function t4(i,e){let t=V0[e];if(t===void 0){let n=e4.get(e);if(n!==void 0)t=V0[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wo(t)}var n4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function V2(i){return i.replace(n4,i4)}function i4(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function k2(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s4(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ho?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===N1?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xt&&(e="SHADOWMAP_TYPE_VSM"),e}function r4(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mn:case Sn:e="ENVMAP_TYPE_CUBE";break;case ji:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a4(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Sn&&(e="ENVMAP_MODE_REFRACTION"),e}function o4(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case po:e="ENVMAP_BLENDING_MULTIPLY";break;case e2:e="ENVMAP_BLENDING_MIX";break;case t2:e="ENVMAP_BLENDING_ADD";break}return e}function l4(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function c4(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=s4(t),c=r4(t),h=a4(t),u=o4(t),f=l4(t),p=$u(t),g=Ku(r),x=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),d.length>0&&(d+=`
`)):(m=[k2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),d=[k2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nt?"#define TONE_MAPPING":"",t.toneMapping!==Nt?V0.tonemapping_pars_fragment:"",t.toneMapping!==Nt?Zu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",V0.colorspace_pars_fragment,Yu("linearToOutputTexel",t.outputColorSpace),Ju(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=Wo(a),a=B2(a,t),a=z2(a,t),o=Wo(o),o=B2(o,t),o=z2(o,t),a=V2(a),o=V2(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=w+m+a,S=w+d+o,I=N2(s,s.VERTEX_SHADER,T),E=N2(s,s.FRAGMENT_SHADER,S);s.attachShader(x,I),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(I).trim(),H=s.getShaderInfoLog(E).trim(),$=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,E);else{let n0=O2(s,I,"vertex"),W=O2(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+n0+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||H==="")&&(X=!1);X&&(P.diagnostics={runnable:$,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(I),s.deleteShader(E),U=new ui(s,x),M=Qu(s,x)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Hu)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wu++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=E,this}var h4=0,Xo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qo(e),t.set(e,n)),n}},qo=class{constructor(e){this.id=h4++,this.code=e,this.usedTimes=0}};function u4(i,e,t,n,s,r,a){let o=new Ui,l=new Xo,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,k,O){let H=k.fog,$=O.geometry,X=M.isMeshStandardMaterial?k.environment:null,n0=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),W=n0&&n0.mapping===ji?n0.image.height:null,o0=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let l0=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Q=l0!==void 0?l0.length:0,y0=0;$.morphAttributes.position!==void 0&&(y0=1),$.morphAttributes.normal!==void 0&&(y0=2),$.morphAttributes.color!==void 0&&(y0=3);let P0,q,j,r0;if(o0){let L0=St[o0];P0=L0.vertexShader,q=L0.fragmentShader}else P0=M.vertexShader,q=M.fragmentShader,l.update(M),j=l.getVertexShaderID(M),r0=l.getFragmentShaderID(M);let a0=i.getRenderTarget(),w0=i.state.buffers.depth.getReversed(),E0=O.isInstancedMesh===!0,D0=O.isBatchedMesh===!0,re=!!M.map,W0=!!M.matcap,ie=!!n0,C=!!M.aoMap,Se=!!M.lightMap,k0=!!M.bumpMap,G0=!!M.normalMap,M0=!!M.displacementMap,se=!!M.emissiveMap,b0=!!M.metalnessMap,b=!!M.roughnessMap,_=M.anisotropy>0,F=M.clearcoat>0,Z=M.dispersion>0,K=M.iridescence>0,Y=M.sheen>0,S0=M.transmission>0,s0=_&&!!M.anisotropyMap,f0=F&&!!M.clearcoatMap,q0=F&&!!M.clearcoatNormalMap,i0=F&&!!M.clearcoatRoughnessMap,m0=K&&!!M.iridescenceMap,g0=K&&!!M.iridescenceThicknessMap,N0=Y&&!!M.sheenColorMap,_0=Y&&!!M.sheenRoughnessMap,X0=!!M.specularMap,B0=!!M.specularColorMap,J0=!!M.specularIntensityMap,L=S0&&!!M.transmissionMap,c0=S0&&!!M.thicknessMap,G=!!M.gradientMap,J=!!M.alphaMap,u0=M.alphaTest>0,B=!!M.alphaHash,t0=!!M.extensions,A0=Nt;M.toneMapped&&(a0===null||a0.isXRRenderTarget===!0)&&(A0=i.toneMapping);let U0={shaderID:o0,shaderType:M.type,shaderName:M.name,vertexShader:P0,fragmentShader:q,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:r0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:D0,batchingColor:D0&&O._colorsTexture!==null,instancing:E0,instancingColor:E0&&O.instanceColor!==null,instancingMorph:E0&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:a0===null?i.outputColorSpace:a0.isXRRenderTarget===!0?a0.texture.colorSpace:_n,alphaToCoverage:!!M.alphaToCoverage,map:re,matcap:W0,envMap:ie,envMapMode:ie&&n0.mapping,envMapCubeUVHeight:W,aoMap:C,lightMap:Se,bumpMap:k0,normalMap:G0,displacementMap:f&&M0,emissiveMap:se,normalMapObjectSpace:G0&&M.normalMapType===o2,normalMapTangentSpace:G0&&M.normalMapType===a2,metalnessMap:b0,roughnessMap:b,anisotropy:_,anisotropyMap:s0,clearcoat:F,clearcoatMap:f0,clearcoatNormalMap:q0,clearcoatRoughnessMap:i0,dispersion:Z,iridescence:K,iridescenceMap:m0,iridescenceThicknessMap:g0,sheen:Y,sheenColorMap:N0,sheenRoughnessMap:_0,specularMap:X0,specularColorMap:B0,specularIntensityMap:J0,transmission:S0,transmissionMap:L,thicknessMap:c0,gradientMap:G,opaque:M.transparent===!1&&M.blending===pn&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:u0,alphaHash:B,combine:M.combine,mapUv:re&&x(M.map.channel),aoMapUv:C&&x(M.aoMap.channel),lightMapUv:Se&&x(M.lightMap.channel),bumpMapUv:k0&&x(M.bumpMap.channel),normalMapUv:G0&&x(M.normalMap.channel),displacementMapUv:M0&&x(M.displacementMap.channel),emissiveMapUv:se&&x(M.emissiveMap.channel),metalnessMapUv:b0&&x(M.metalnessMap.channel),roughnessMapUv:b&&x(M.roughnessMap.channel),anisotropyMapUv:s0&&x(M.anisotropyMap.channel),clearcoatMapUv:f0&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:q0&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:i0&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:m0&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:g0&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:N0&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:_0&&x(M.sheenRoughnessMap.channel),specularMapUv:X0&&x(M.specularMap.channel),specularColorMapUv:B0&&x(M.specularColorMap.channel),specularIntensityMapUv:J0&&x(M.specularIntensityMap.channel),transmissionMapUv:L&&x(M.transmissionMap.channel),thicknessMapUv:c0&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(G0||_),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(re||J),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:w0,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:y0,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:A0,decodeVideoTexture:re&&M.map.isVideoTexture===!0&&Y0.getTransfer(M.map.colorSpace)===Q0,decodeVideoTextureEmissive:se&&M.emissiveMap.isVideoTexture===!0&&Y0.getTransfer(M.emissiveMap.colorSpace)===Q0,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===je,flipSided:M.side===Me,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:t0&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(t0&&M.extensions.multiDraw===!0||D0)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return U0.vertexUv1s=c.has(1),U0.vertexUv2s=c.has(2),U0.vertexUv3s=c.has(3),c.clear(),U0}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(w(y,M),T(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function T(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let y=g[M.type],P;if(y){let k=St[y];P=Ot.clone(k.uniforms)}else P=M.uniforms;return P}function I(M,y){let P;for(let k=0,O=h.length;k<O;k++){let H=h[k];if(H.cacheKey===y){P=H,++P.usedTimes;break}}return P===void 0&&(P=new c4(i,y,M,r),h.push(P)),P}function E(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:I,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:U}}function d4(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function G2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function H2(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function o(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||f4),n.length>1&&n.sort(f||G2),s.length>1&&s.sort(f||G2)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function p4(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new H2,i.set(n,[a])):s>=r.length?(a=new H2,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function m4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new R0};break;case"SpotLight":t={position:new A,direction:new A,color:new R0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new R0,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new R0,groundColor:new R0};break;case"RectAreaLight":t={color:new R0,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function g4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p0};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p0};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p0,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _4=0;function x4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v4(i){let e=new m4,t=g4(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new ae,a=new ae;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,w=0,T=0,S=0,I=0,E=0,R=0;c.sort(x4);for(let M=0,y=c.length;M<y;M++){let P=c[M],k=P.color,O=P.intensity,H=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*O,u+=k.g*O,f+=k.b*O;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],O);R++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let n0=P.shadow,W=t.get(P);W.shadowIntensity=n0.intensity,W.shadowBias=n0.bias,W.shadowNormalBias=n0.normalBias,W.shadowRadius=n0.radius,W.shadowMapSize=n0.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=X,p++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(O),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[x]=X;let n0=P.shadow;if(P.map&&(n.spotLightMap[I]=P.map,I++,n0.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=n0.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=n0.intensity,W.shadowBias=n0.bias,W.shadowNormalBias=n0.normalBias,W.shadowRadius=n0.radius,W.shadowMapSize=n0.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=$,S++}x++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(k).multiplyScalar(O),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let n0=P.shadow,W=t.get(P);W.shadowIntensity=n0.intensity,W.shadowBias=n0.bias,W.shadowNormalBias=n0.normalBias,W.shadowRadius=n0.radius,W.shadowMapSize=n0.mapSize,W.shadowCameraNear=n0.camera.near,W.shadowCameraFar=n0.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(O),X.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=h0.LTC_FLOAT_1,n.rectAreaLTC2=h0.LTC_FLOAT_2):(n.rectAreaLTC1=h0.LTC_HALF_1,n.rectAreaLTC2=h0.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==d||U.numDirectionalShadows!==w||U.numPointShadows!==T||U.numSpotShadows!==S||U.numSpotMaps!==I||U.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=S+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,U.directionalLength=p,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=d,U.numDirectionalShadows=w,U.numPointShadows=T,U.numSpotShadows=S,U.numSpotMaps=I,U.numLightProbes=R,n.version=_4++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let T=c[d];if(T.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(T.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function W2(i){let e=new v4(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function y4(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new W2(i),e.set(s,[o])):r>=a.length?(o=new W2(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var M4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S4=`uniform sampler2D shadow_pass;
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
}`;function b4(i,e,t){let n=new Gi,s=new p0,r=new p0,a=new de,o=new hr({depthPacking:r2}),l=new ur,c={},h=t.maxTextureSize,u={[Lt]:Me,[Me]:Lt,[je]:je},f=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new p0},radius:{value:4}},vertexShader:M4,fragmentShader:S4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let d=this.type;this.render=function(E,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ht),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=d!==xt&&this.type===xt,H=d===xt&&this.type!==xt;for(let $=0,X=E.length;$<X;$++){let n0=E[$],W=n0.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",n0,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let o0=W.getFrameExtents();if(s.multiply(o0),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/o0.x),s.x=r.x*o0.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/o0.y),s.y=r.y*o0.y,W.mapSize.y=r.y)),W.map===null||O===!0||H===!0){let Q=this.type!==xt?{minFilter:$e,magFilter:$e}:{};W.map!==null&&W.map.dispose(),W.map=new Ce(s.x,s.y,Q),W.map.texture.name=n0.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let l0=W.getViewportCount();for(let Q=0;Q<l0;Q++){let y0=W.getViewport(Q);a.set(r.x*y0.x,r.y*y0.y,r.x*y0.z,r.y*y0.w),k.viewport(a),W.updateMatrices(n0,Q),n=W.getFrustum(),S(R,U,W.camera,n0,this.type)}W.isPointLightShadow!==!0&&this.type===xt&&w(W,U),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,P)};function w(E,R){let U=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ce(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,U,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,U,p,x,null)}function T(E,R,U,M){let y=null,P=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=U.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=y.uuid,O=R.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let $=H[O];$===void 0&&($=y.clone(),H[O]=$,R.addEventListener("dispose",I)),y=$}if(y.visible=R.visible,y.wireframe=R.wireframe,M===xt?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=i.properties.get(y);k.light=U}return y}function S(E,R,U,M,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===xt)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let O=e.update(E),H=E.material;if(Array.isArray(H)){let $=O.groups;for(let X=0,n0=$.length;X<n0;X++){let W=$[X],o0=H[W.materialIndex];if(o0&&o0.visible){let l0=T(E,o0,M,y);E.onBeforeShadow(i,E,R,U,O,l0,W),i.renderBufferDirect(U,null,O,l0,E,W),E.onAfterShadow(i,E,R,U,O,l0,W)}}}else if(H.visible){let $=T(E,H,M,y);E.onBeforeShadow(i,E,R,U,O,$,null),i.renderBufferDirect(U,null,O,$,E,null),E.onAfterShadow(i,E,R,U,O,$,null)}}let k=E.children;for(let O=0,H=k.length;O<H;O++)S(k[O],R,U,M,y)}function I(E){E.target.removeEventListener("dispose",I);for(let U in c){let M=c[U],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var T4={[Sr]:br,[Tr]:Ar,[wr]:Cr,[mn]:Er,[br]:Sr,[Ar]:Tr,[Cr]:wr,[Er]:mn};function w4(i,e){function t(){let L=!1,c0=new de,G=null,J=new de(0,0,0,0);return{setMask:function(u0){G!==u0&&!L&&(i.colorMask(u0,u0,u0,u0),G=u0)},setLocked:function(u0){L=u0},setClear:function(u0,B,t0,A0,U0){U0===!0&&(u0*=A0,B*=A0,t0*=A0),c0.set(u0,B,t0,A0),J.equals(c0)===!1&&(i.clearColor(u0,B,t0,A0),J.copy(c0))},reset:function(){L=!1,G=null,J.set(-1,0,0,0)}}}function n(){let L=!1,c0=!1,G=null,J=null,u0=null;return{setReversed:function(B){if(c0!==B){let t0=e.get("EXT_clip_control");c0?t0.clipControlEXT(t0.LOWER_LEFT_EXT,t0.ZERO_TO_ONE_EXT):t0.clipControlEXT(t0.LOWER_LEFT_EXT,t0.NEGATIVE_ONE_TO_ONE_EXT);let A0=u0;u0=null,this.setClear(A0)}c0=B},getReversed:function(){return c0},setTest:function(B){B?a0(i.DEPTH_TEST):w0(i.DEPTH_TEST)},setMask:function(B){G!==B&&!L&&(i.depthMask(B),G=B)},setFunc:function(B){if(c0&&(B=T4[B]),J!==B){switch(B){case Sr:i.depthFunc(i.NEVER);break;case br:i.depthFunc(i.ALWAYS);break;case Tr:i.depthFunc(i.LESS);break;case mn:i.depthFunc(i.LEQUAL);break;case wr:i.depthFunc(i.EQUAL);break;case Er:i.depthFunc(i.GEQUAL);break;case Ar:i.depthFunc(i.GREATER);break;case Cr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=B}},setLocked:function(B){L=B},setClear:function(B){u0!==B&&(c0&&(B=1-B),i.clearDepth(B),u0=B)},reset:function(){L=!1,G=null,J=null,u0=null,c0=!1}}}function s(){let L=!1,c0=null,G=null,J=null,u0=null,B=null,t0=null,A0=null,U0=null;return{setTest:function(L0){L||(L0?a0(i.STENCIL_TEST):w0(i.STENCIL_TEST))},setMask:function(L0){c0!==L0&&!L&&(i.stencilMask(L0),c0=L0)},setFunc:function(L0,T0,Z0){(G!==L0||J!==T0||u0!==Z0)&&(i.stencilFunc(L0,T0,Z0),G=L0,J=T0,u0=Z0)},setOp:function(L0,T0,Z0){(B!==L0||t0!==T0||A0!==Z0)&&(i.stencilOp(L0,T0,Z0),B=L0,t0=T0,A0=Z0)},setLocked:function(L0){L=L0},setClear:function(L0){U0!==L0&&(i.clearStencil(L0),U0=L0)},reset:function(){L=!1,c0=null,G=null,J=null,u0=null,B=null,t0=null,A0=null,U0=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,w=null,T=null,S=null,I=null,E=null,R=new R0(0,0,0),U=0,M=!1,y=null,P=null,k=null,O=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,n0=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(n0=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=n0>=1):W.indexOf("OpenGL ES")!==-1&&(n0=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=n0>=2);let o0=null,l0={},Q=i.getParameter(i.SCISSOR_BOX),y0=i.getParameter(i.VIEWPORT),P0=new de().fromArray(Q),q=new de().fromArray(y0);function j(L,c0,G,J){let u0=new Uint8Array(4),B=i.createTexture();i.bindTexture(L,B),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let t0=0;t0<G;t0++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(c0,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,u0):i.texImage2D(c0+t0,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,u0);return B}let r0={};r0[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),r0[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),r0[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),r0[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),a0(i.DEPTH_TEST),a.setFunc(mn),k0(!1),G0(co),a0(i.CULL_FACE),C(ht);function a0(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function w0(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function E0(L,c0){return u[L]!==c0?(i.bindFramebuffer(L,c0),u[L]=c0,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=c0),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=c0),!0):!1}function D0(L,c0){let G=p,J=!1;if(L){G=f.get(c0),G===void 0&&(G=[],f.set(c0,G));let u0=L.textures;if(G.length!==u0.length||G[0]!==i.COLOR_ATTACHMENT0){for(let B=0,t0=u0.length;B<t0;B++)G[B]=i.COLOR_ATTACHMENT0+B;G.length=u0.length,J=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,J=!0);J&&i.drawBuffers(G)}function re(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let W0={[qt]:i.FUNC_ADD,[O1]:i.FUNC_SUBTRACT,[B1]:i.FUNC_REVERSE_SUBTRACT};W0[z1]=i.MIN,W0[V1]=i.MAX;let ie={[k1]:i.ZERO,[G1]:i.ONE,[H1]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[J1]:i.SRC_ALPHA_SATURATE,[Y1]:i.DST_COLOR,[X1]:i.DST_ALPHA,[W1]:i.ONE_MINUS_SRC_COLOR,[Hs]:i.ONE_MINUS_SRC_ALPHA,[Z1]:i.ONE_MINUS_DST_COLOR,[q1]:i.ONE_MINUS_DST_ALPHA,[$1]:i.CONSTANT_COLOR,[K1]:i.ONE_MINUS_CONSTANT_COLOR,[Q1]:i.CONSTANT_ALPHA,[j1]:i.ONE_MINUS_CONSTANT_ALPHA};function C(L,c0,G,J,u0,B,t0,A0,U0,L0){if(L===ht){x===!0&&(w0(i.BLEND),x=!1);return}if(x===!1&&(a0(i.BLEND),x=!0),L!==F1){if(L!==m||L0!==M){if((d!==qt||S!==qt)&&(i.blendEquation(i.FUNC_ADD),d=qt,S=qt),L0)switch(L){case pn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vt:i.blendFunc(i.ONE,i.ONE);break;case uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,T=null,I=null,E=null,R.set(0,0,0),U=0,m=L,M=L0}return}u0=u0||c0,B=B||G,t0=t0||J,(c0!==d||u0!==S)&&(i.blendEquationSeparate(W0[c0],W0[u0]),d=c0,S=u0),(G!==w||J!==T||B!==I||t0!==E)&&(i.blendFuncSeparate(ie[G],ie[J],ie[B],ie[t0]),w=G,T=J,I=B,E=t0),(A0.equals(R)===!1||U0!==U)&&(i.blendColor(A0.r,A0.g,A0.b,U0),R.copy(A0),U=U0),m=L,M=!1}function Se(L,c0){L.side===je?w0(i.CULL_FACE):a0(i.CULL_FACE);let G=L.side===Me;c0&&(G=!G),k0(G),L.blending===pn&&L.transparent===!1?C(ht):C(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?a0(i.SAMPLE_ALPHA_TO_COVERAGE):w0(i.SAMPLE_ALPHA_TO_COVERAGE)}function k0(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function G0(L){L!==D1?(a0(i.CULL_FACE),L!==P&&(L===co?i.cullFace(i.BACK):L===U1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):w0(i.CULL_FACE),P=L}function M0(L){L!==k&&(X&&i.lineWidth(L),k=L)}function se(L,c0,G){L?(a0(i.POLYGON_OFFSET_FILL),(O!==c0||H!==G)&&(i.polygonOffset(c0,G),O=c0,H=G)):w0(i.POLYGON_OFFSET_FILL)}function b0(L){L?a0(i.SCISSOR_TEST):w0(i.SCISSOR_TEST)}function b(L){L===void 0&&(L=i.TEXTURE0+$-1),o0!==L&&(i.activeTexture(L),o0=L)}function _(L,c0,G){G===void 0&&(o0===null?G=i.TEXTURE0+$-1:G=o0);let J=l0[G];J===void 0&&(J={type:void 0,texture:void 0},l0[G]=J),(J.type!==L||J.texture!==c0)&&(o0!==G&&(i.activeTexture(G),o0=G),i.bindTexture(L,c0||r0[L]),J.type=L,J.texture=c0)}function F(){let L=l0[o0];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function S0(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function s0(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function f0(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q0(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function i0(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function m0(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function g0(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N0(L){P0.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),P0.copy(L))}function _0(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function X0(L,c0){let G=c.get(c0);G===void 0&&(G=new WeakMap,c.set(c0,G));let J=G.get(L);J===void 0&&(J=i.getUniformBlockIndex(c0,L.name),G.set(L,J))}function B0(L,c0){let J=c.get(c0).get(L);l.get(c0)!==J&&(i.uniformBlockBinding(c0,J,L.__bindingPointIndex),l.set(c0,J))}function J0(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},o0=null,l0={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,w=null,T=null,S=null,I=null,E=null,R=new R0(0,0,0),U=0,M=!1,y=null,P=null,k=null,O=null,H=null,P0.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:a0,disable:w0,bindFramebuffer:E0,drawBuffers:D0,useProgram:re,setBlending:C,setMaterial:Se,setFlipSided:k0,setCullFace:G0,setLineWidth:M0,setPolygonOffset:se,setScissorTest:b0,activeTexture:b,bindTexture:_,unbindTexture:F,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:m0,texImage3D:g0,updateUBOMapping:X0,uniformBlockBinding:B0,texStorage2D:q0,texStorage3D:i0,texSubImage2D:Y,texSubImage3D:S0,compressedTexSubImage2D:s0,compressedTexSubImage3D:f0,scissor:N0,viewport:_0,reset:J0}}function E4(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new p0,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return p?new OffscreenCanvas(b,_):jn("canvas")}function x(b,_,F){let Z=1,K=b0(b);if((K.width>F||K.height>F)&&(Z=F/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Y=Math.floor(Z*K.width),S0=Math.floor(Z*K.height);u===void 0&&(u=g(Y,S0));let s0=_?g(Y,S0):u;return s0.width=Y,s0.height=S0,s0.getContext("2d").drawImage(b,0,0,Y,S0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+S0+")."),s0}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function m(b){return b.generateMipmaps}function d(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,_,F,Z,K=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=_;if(_===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),_===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),_===i.RGBA){let S0=K?Pi:Y0.getTransfer(Z);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=S0===Q0?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(b,_){let F;return b?_===null||_===en||_===bn?F=i.DEPTH24_STENCIL8:_===Mt?F=i.DEPTH32F_STENCIL8:_===li&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===en||_===bn?F=i.DEPTH_COMPONENT24:_===Mt?F=i.DEPTH_COMPONENT32F:_===li&&(F=i.DEPTH_COMPONENT16),F}function I(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==$e&&b.minFilter!==ct?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function E(b){let _=b.target;_.removeEventListener("dispose",E),U(_),_.isVideoTexture&&h.delete(_)}function R(b){let _=b.target;_.removeEventListener("dispose",R),y(_)}function U(b){let _=n.get(b);if(_.__webglInit===void 0)return;let F=b.source,Z=f.get(F);if(Z){let K=Z[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(b),Object.keys(Z).length===0&&f.delete(F)}n.remove(b)}function M(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let F=b.source,Z=f.get(F);delete Z[_.__cacheKey],a.memory.textures--}function y(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let K=0;K<_.__webglFramebuffer[Z].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[Z][K]);else i.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[Z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=b.textures;for(let Z=0,K=F.length;Z<K;Z++){let Y=n.get(F[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[Z])}n.remove(b)}let P=0;function k(){P=0}function O(){let b=P;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),P+=1,b}function H(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function $(b,_){let F=n.get(b);if(b.isVideoTexture&&M0(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){let Z=b.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,b,_);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function X(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){q(F,b,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function n0(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){q(F,b,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function W(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){j(F,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let o0={[Ws]:i.REPEAT,[Xt]:i.CLAMP_TO_EDGE,[Xs]:i.MIRRORED_REPEAT},l0={[$e]:i.NEAREST,[i2]:i.NEAREST_MIPMAP_NEAREST,[es]:i.NEAREST_MIPMAP_LINEAR,[ct]:i.LINEAR,[Fr]:i.LINEAR_MIPMAP_NEAREST,[jt]:i.LINEAR_MIPMAP_LINEAR},Q={[l2]:i.NEVER,[p2]:i.ALWAYS,[c2]:i.LESS,[Eo]:i.LEQUAL,[h2]:i.EQUAL,[f2]:i.GEQUAL,[u2]:i.GREATER,[d2]:i.NOTEQUAL};function y0(b,_){if(_.type===Mt&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===ct||_.magFilter===Fr||_.magFilter===es||_.magFilter===jt||_.minFilter===ct||_.minFilter===Fr||_.minFilter===es||_.minFilter===jt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,o0[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,o0[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,o0[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,l0[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,l0[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Q[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===$e||_.minFilter!==es&&_.minFilter!==jt||_.type===Mt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function P0(b,_){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",E));let Z=_.source,K=f.get(Z);K===void 0&&(K={},f.set(Z,K));let Y=H(_);if(Y!==b.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[Y].usedTimes++;let S0=K[b.__cacheKey];S0!==void 0&&(K[b.__cacheKey].usedTimes--,S0.usedTimes===0&&M(_)),b.__cacheKey=Y,b.__webglTexture=K[Y].texture}return F}function q(b,_,F){let Z=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=i.TEXTURE_3D);let K=P0(b,_),Y=_.source;t.bindTexture(Z,b.__webglTexture,i.TEXTURE0+F);let S0=n.get(Y);if(Y.version!==S0.__version||K===!0){t.activeTexture(i.TEXTURE0+F);let s0=Y0.getPrimaries(Y0.workingColorSpace),f0=_.colorSpace===Ft?null:Y0.getPrimaries(_.colorSpace),q0=_.colorSpace===Ft||s0===f0?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q0);let i0=x(_.image,!1,s.maxTextureSize);i0=se(_,i0);let m0=r.convert(_.format,_.colorSpace),g0=r.convert(_.type),N0=T(_.internalFormat,m0,g0,_.colorSpace,_.isVideoTexture);y0(Z,_);let _0,X0=_.mipmaps,B0=_.isVideoTexture!==!0,J0=S0.__version===void 0||K===!0,L=Y.dataReady,c0=I(_,i0);if(_.isDepthTexture)N0=S(_.format===gn,_.type),J0&&(B0?t.texStorage2D(i.TEXTURE_2D,1,N0,i0.width,i0.height):t.texImage2D(i.TEXTURE_2D,0,N0,i0.width,i0.height,0,m0,g0,null));else if(_.isDataTexture)if(X0.length>0){B0&&J0&&t.texStorage2D(i.TEXTURE_2D,c0,N0,X0[0].width,X0[0].height);for(let G=0,J=X0.length;G<J;G++)_0=X0[G],B0?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,_0.width,_0.height,m0,g0,_0.data):t.texImage2D(i.TEXTURE_2D,G,N0,_0.width,_0.height,0,m0,g0,_0.data);_.generateMipmaps=!1}else B0?(J0&&t.texStorage2D(i.TEXTURE_2D,c0,N0,i0.width,i0.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,i0.width,i0.height,m0,g0,i0.data)):t.texImage2D(i.TEXTURE_2D,0,N0,i0.width,i0.height,0,m0,g0,i0.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){B0&&J0&&t.texStorage3D(i.TEXTURE_2D_ARRAY,c0,N0,X0[0].width,X0[0].height,i0.depth);for(let G=0,J=X0.length;G<J;G++)if(_0=X0[G],_.format!==tt)if(m0!==null)if(B0){if(L)if(_.layerUpdates.size>0){let u0=Uo(_0.width,_0.height,_.format,_.type);for(let B of _.layerUpdates){let t0=_0.data.subarray(B*u0/_0.data.BYTES_PER_ELEMENT,(B+1)*u0/_0.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,B,_0.width,_0.height,1,m0,t0)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,_0.width,_0.height,i0.depth,m0,_0.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,N0,_0.width,_0.height,i0.depth,0,_0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B0?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,_0.width,_0.height,i0.depth,m0,g0,_0.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,N0,_0.width,_0.height,i0.depth,0,m0,g0,_0.data)}else{B0&&J0&&t.texStorage2D(i.TEXTURE_2D,c0,N0,X0[0].width,X0[0].height);for(let G=0,J=X0.length;G<J;G++)_0=X0[G],_.format!==tt?m0!==null?B0?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,_0.width,_0.height,m0,_0.data):t.compressedTexImage2D(i.TEXTURE_2D,G,N0,_0.width,_0.height,0,_0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B0?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,_0.width,_0.height,m0,g0,_0.data):t.texImage2D(i.TEXTURE_2D,G,N0,_0.width,_0.height,0,m0,g0,_0.data)}else if(_.isDataArrayTexture)if(B0){if(J0&&t.texStorage3D(i.TEXTURE_2D_ARRAY,c0,N0,i0.width,i0.height,i0.depth),L)if(_.layerUpdates.size>0){let G=Uo(i0.width,i0.height,_.format,_.type);for(let J of _.layerUpdates){let u0=i0.data.subarray(J*G/i0.data.BYTES_PER_ELEMENT,(J+1)*G/i0.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,i0.width,i0.height,1,m0,g0,u0)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,i0.width,i0.height,i0.depth,m0,g0,i0.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N0,i0.width,i0.height,i0.depth,0,m0,g0,i0.data);else if(_.isData3DTexture)B0?(J0&&t.texStorage3D(i.TEXTURE_3D,c0,N0,i0.width,i0.height,i0.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,i0.width,i0.height,i0.depth,m0,g0,i0.data)):t.texImage3D(i.TEXTURE_3D,0,N0,i0.width,i0.height,i0.depth,0,m0,g0,i0.data);else if(_.isFramebufferTexture){if(J0)if(B0)t.texStorage2D(i.TEXTURE_2D,c0,N0,i0.width,i0.height);else{let G=i0.width,J=i0.height;for(let u0=0;u0<c0;u0++)t.texImage2D(i.TEXTURE_2D,u0,N0,G,J,0,m0,g0,null),G>>=1,J>>=1}}else if(X0.length>0){if(B0&&J0){let G=b0(X0[0]);t.texStorage2D(i.TEXTURE_2D,c0,N0,G.width,G.height)}for(let G=0,J=X0.length;G<J;G++)_0=X0[G],B0?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,m0,g0,_0):t.texImage2D(i.TEXTURE_2D,G,N0,m0,g0,_0);_.generateMipmaps=!1}else if(B0){if(J0){let G=b0(i0);t.texStorage2D(i.TEXTURE_2D,c0,N0,G.width,G.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,m0,g0,i0)}else t.texImage2D(i.TEXTURE_2D,0,N0,m0,g0,i0);m(_)&&d(Z),S0.__version=Y.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function j(b,_,F){if(_.image.length!==6)return;let Z=P0(b,_),K=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F);let Y=n.get(K);if(K.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+F);let S0=Y0.getPrimaries(Y0.workingColorSpace),s0=_.colorSpace===Ft?null:Y0.getPrimaries(_.colorSpace),f0=_.colorSpace===Ft||S0===s0?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,f0);let q0=_.isCompressedTexture||_.image[0].isCompressedTexture,i0=_.image[0]&&_.image[0].isDataTexture,m0=[];for(let J=0;J<6;J++)!q0&&!i0?m0[J]=x(_.image[J],!0,s.maxCubemapSize):m0[J]=i0?_.image[J].image:_.image[J],m0[J]=se(_,m0[J]);let g0=m0[0],N0=r.convert(_.format,_.colorSpace),_0=r.convert(_.type),X0=T(_.internalFormat,N0,_0,_.colorSpace),B0=_.isVideoTexture!==!0,J0=Y.__version===void 0||Z===!0,L=K.dataReady,c0=I(_,g0);y0(i.TEXTURE_CUBE_MAP,_);let G;if(q0){B0&&J0&&t.texStorage2D(i.TEXTURE_CUBE_MAP,c0,X0,g0.width,g0.height);for(let J=0;J<6;J++){G=m0[J].mipmaps;for(let u0=0;u0<G.length;u0++){let B=G[u0];_.format!==tt?N0!==null?B0?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,u0,0,0,B.width,B.height,N0,B.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,u0,X0,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,u0,0,0,B.width,B.height,N0,_0,B.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,u0,X0,B.width,B.height,0,N0,_0,B.data)}}}else{if(G=_.mipmaps,B0&&J0){G.length>0&&c0++;let J=b0(m0[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,c0,X0,J.width,J.height)}for(let J=0;J<6;J++)if(i0){B0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,m0[J].width,m0[J].height,N0,_0,m0[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,X0,m0[J].width,m0[J].height,0,N0,_0,m0[J].data);for(let u0=0;u0<G.length;u0++){let t0=G[u0].image[J].image;B0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,u0+1,0,0,t0.width,t0.height,N0,_0,t0.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,u0+1,X0,t0.width,t0.height,0,N0,_0,t0.data)}}else{B0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,N0,_0,m0[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,X0,N0,_0,m0[J]);for(let u0=0;u0<G.length;u0++){let B=G[u0];B0?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,u0+1,0,0,N0,_0,B.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,u0+1,X0,N0,_0,B.image[J])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),Y.__version=K.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function r0(b,_,F,Z,K,Y){let S0=r.convert(F.format,F.colorSpace),s0=r.convert(F.type),f0=T(F.internalFormat,S0,s0,F.colorSpace),q0=n.get(_),i0=n.get(F);if(i0.__renderTarget=_,!q0.__hasExternalTextures){let m0=Math.max(1,_.width>>Y),g0=Math.max(1,_.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Y,f0,m0,g0,_.depth,0,S0,s0,null):t.texImage2D(K,Y,f0,m0,g0,0,S0,s0,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),G0(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,K,i0.__webglTexture,0,k0(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,K,i0.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function a0(b,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let Z=_.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,Y=S(_.stencilBuffer,K),S0=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,s0=k0(_);G0(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,s0,Y,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,s0,Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,S0,i.RENDERBUFFER,b)}else{let Z=_.textures;for(let K=0;K<Z.length;K++){let Y=Z[K],S0=r.convert(Y.format,Y.colorSpace),s0=r.convert(Y.type),f0=T(Y.internalFormat,S0,s0,Y.colorSpace),q0=k0(_);F&&G0(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q0,f0,_.width,_.height):G0(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q0,f0,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,f0,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function w0(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let K=Z.__webglTexture,Y=k0(_);if(_.depthTexture.format===fn)G0(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===gn)G0(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function E0(b){let _=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let Z=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=Z}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");w0(_.__webglFramebuffer,b)}else if(F){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=i.createRenderbuffer(),a0(_.__webglDepthbuffer[Z],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),a0(_.__webglDepthbuffer,b,!1);else{let Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function D0(b,_,F){let Z=n.get(b);_!==void 0&&r0(Z.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&E0(b)}function re(b){let _=b.texture,F=n.get(b),Z=n.get(_);b.addEventListener("dispose",R);let K=b.textures,Y=b.isWebGLCubeRenderTarget===!0,S0=K.length>1;if(S0||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=_.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let s0=0;s0<6;s0++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[s0]=[];for(let f0=0;f0<_.mipmaps.length;f0++)F.__webglFramebuffer[s0][f0]=i.createFramebuffer()}else F.__webglFramebuffer[s0]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let s0=0;s0<_.mipmaps.length;s0++)F.__webglFramebuffer[s0]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(S0)for(let s0=0,f0=K.length;s0<f0;s0++){let q0=n.get(K[s0]);q0.__webglTexture===void 0&&(q0.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&G0(b)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let s0=0;s0<K.length;s0++){let f0=K[s0];F.__webglColorRenderbuffer[s0]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[s0]);let q0=r.convert(f0.format,f0.colorSpace),i0=r.convert(f0.type),m0=T(f0.internalFormat,q0,i0,f0.colorSpace,b.isXRRenderTarget===!0),g0=k0(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,g0,m0,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+s0,i.RENDERBUFFER,F.__webglColorRenderbuffer[s0])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),a0(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),y0(i.TEXTURE_CUBE_MAP,_);for(let s0=0;s0<6;s0++)if(_.mipmaps&&_.mipmaps.length>0)for(let f0=0;f0<_.mipmaps.length;f0++)r0(F.__webglFramebuffer[s0][f0],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+s0,f0);else r0(F.__webglFramebuffer[s0],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+s0,0);m(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S0){for(let s0=0,f0=K.length;s0<f0;s0++){let q0=K[s0],i0=n.get(q0);t.bindTexture(i.TEXTURE_2D,i0.__webglTexture),y0(i.TEXTURE_2D,q0),r0(F.__webglFramebuffer,b,q0,i.COLOR_ATTACHMENT0+s0,i.TEXTURE_2D,0),m(q0)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let s0=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(s0=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(s0,Z.__webglTexture),y0(s0,_),_.mipmaps&&_.mipmaps.length>0)for(let f0=0;f0<_.mipmaps.length;f0++)r0(F.__webglFramebuffer[f0],b,_,i.COLOR_ATTACHMENT0,s0,f0);else r0(F.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,s0,0);m(_)&&d(s0),t.unbindTexture()}b.depthBuffer&&E0(b)}function W0(b){let _=b.textures;for(let F=0,Z=_.length;F<Z;F++){let K=_[F];if(m(K)){let Y=w(b),S0=n.get(K).__webglTexture;t.bindTexture(Y,S0),d(Y),t.unbindTexture()}}}let ie=[],C=[];function Se(b){if(b.samples>0){if(G0(b)===!1){let _=b.textures,F=b.width,Z=b.height,K=i.COLOR_BUFFER_BIT,Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S0=n.get(b),s0=_.length>1;if(s0)for(let f0=0;f0<_.length;f0++)t.bindFramebuffer(i.FRAMEBUFFER,S0.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+f0,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,S0.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+f0,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,S0.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S0.__webglFramebuffer);for(let f0=0;f0<_.length;f0++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),s0){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,S0.__webglColorRenderbuffer[f0]);let q0=n.get(_[f0]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q0,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,K,i.NEAREST),l===!0&&(ie.length=0,C.length=0,ie.push(i.COLOR_ATTACHMENT0+f0),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ie.push(Y),C.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),s0)for(let f0=0;f0<_.length;f0++){t.bindFramebuffer(i.FRAMEBUFFER,S0.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+f0,i.RENDERBUFFER,S0.__webglColorRenderbuffer[f0]);let q0=n.get(_[f0]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,S0.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+f0,i.TEXTURE_2D,q0,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S0.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function k0(b){return Math.min(s.maxSamples,b.samples)}function G0(b){let _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function M0(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function se(b,_){let F=b.colorSpace,Z=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==_n&&F!==Ft&&(Y0.getTransfer(F)===Q0?(Z!==tt||K!==yt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function b0(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=n0,this.setTextureCube=W,this.rebindTextures=D0,this.setupRenderTarget=re,this.updateRenderTargetMipmap=W0,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=E0,this.setupFrameBufferTexture=r0,this.useMultisampledRTT=G0}function A4(i,e){function t(n,s=Ft){let r,a=Y0.getTransfer(s);if(n===yt)return i.UNSIGNED_BYTE;if(n===Br)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===go)return i.BYTE;if(n===_o)return i.SHORT;if(n===li)return i.UNSIGNED_SHORT;if(n===Or)return i.INT;if(n===en)return i.UNSIGNED_INT;if(n===Mt)return i.FLOAT;if(n===et)return i.HALF_FLOAT;if(n===vo)return i.ALPHA;if(n===yo)return i.RGB;if(n===tt)return i.RGBA;if(n===Mo)return i.LUMINANCE;if(n===So)return i.LUMINANCE_ALPHA;if(n===fn)return i.DEPTH_COMPONENT;if(n===gn)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===Vr)return i.RED_INTEGER;if(n===To)return i.RG;if(n===kr)return i.RG_INTEGER;if(n===Gr)return i.RGBA_INTEGER;if(n===ts||n===ns||n===is||n===ss)if(a===Q0)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ts)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ts)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hr||n===Wr||n===Xr||n===qr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yr||n===Zr||n===Jr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yr||n===Zr)return a===Q0?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jr)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$r||n===Kr||n===Qr||n===jr||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$r)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kr)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qr)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jr)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ta)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oa)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ca)return a===Q0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rs||n===ha||n===ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rs)return a===Q0?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wo||n===da||n===fa||n===pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bn?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var C4={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C4)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},R4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P4=`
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

}`,Yo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ue,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new he({vertexShader:R4,fragmentShader:P4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zo=class extends Dt{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=new Yo,m=t.getContextAttributes(),d=null,w=null,T=[],S=[],I=new p0,E=null,R=new Ae;R.viewport=new de;let U=new Ae;U.viewport=new de;let M=[R,U],y=new Mr,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=T[q];return j===void 0&&(j=new ls,T[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=T[q];return j===void 0&&(j=new ls,T[q]=j),j.getGripSpace()},this.getHand=function(q){let j=T[q];return j===void 0&&(j=new ls,T[q]=j),j.getHandSpace()};function O(q){let j=S.indexOf(q.inputSource);if(j===-1)return;let r0=T[j];r0!==void 0&&(r0.update(q.inputSource,q.frame,c||a),r0.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let q=0;q<T.length;q++){let j=S[q];j!==null&&(S[q]=null,T[q].disconnect(j))}P=null,k=null,x.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,w=null,P0.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(I),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let r0=null,a0=null,w0=null;m.depth&&(w0=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,r0=m.stencil?gn:fn,a0=m.stencil?bn:en);let E0={colorFormat:t.RGBA8,depthFormat:w0,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(E0),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Ce(f.textureWidth,f.textureHeight,{format:tt,type:yt,depthTexture:new Xi(f.textureWidth,f.textureHeight,a0,void 0,void 0,void 0,void 0,void 0,void 0,r0),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let r0={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,r0),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Ce(p.framebufferWidth,p.framebufferHeight,{format:tt,type:yt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),P0.setContext(s),P0.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(q){for(let j=0;j<q.removed.length;j++){let r0=q.removed[j],a0=S.indexOf(r0);a0>=0&&(S[a0]=null,T[a0].disconnect(r0))}for(let j=0;j<q.added.length;j++){let r0=q.added[j],a0=S.indexOf(r0);if(a0===-1){for(let E0=0;E0<T.length;E0++)if(E0>=S.length){S.push(r0),a0=E0;break}else if(S[E0]===null){S[E0]=r0,a0=E0;break}if(a0===-1)break}let w0=T[a0];w0&&w0.connect(r0)}}let X=new A,n0=new A;function W(q,j,r0){X.setFromMatrixPosition(j.matrixWorld),n0.setFromMatrixPosition(r0.matrixWorld);let a0=X.distanceTo(n0),w0=j.projectionMatrix.elements,E0=r0.projectionMatrix.elements,D0=w0[14]/(w0[10]-1),re=w0[14]/(w0[10]+1),W0=(w0[9]+1)/w0[5],ie=(w0[9]-1)/w0[5],C=(w0[8]-1)/w0[0],Se=(E0[8]+1)/E0[0],k0=D0*C,G0=D0*Se,M0=a0/(-C+Se),se=M0*-C;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(se),q.translateZ(M0),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),w0[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let b0=D0+M0,b=re+M0,_=k0-se,F=G0+(a0-se),Z=W0*re/b*b0,K=ie*re/b*b0;q.projectionMatrix.makePerspective(_,F,Z,K,b0,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function o0(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,r0=q.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(r0=x.depthFar)),y.near=U.near=R.near=j,y.far=U.far=R.far=r0,(P!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,k=y.far),R.layers.mask=q.layers.mask|2,U.layers.mask=q.layers.mask|4,y.layers.mask=R.layers.mask|U.layers.mask;let a0=q.parent,w0=y.cameras;o0(y,a0);for(let E0=0;E0<w0.length;E0++)o0(w0[E0],a0);w0.length===2?W(y,R,U):y.projectionMatrix.copy(R.projectionMatrix),l0(q,y,a0)};function l0(q,j,r0){r0===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(r0.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Qn*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Q=null;function y0(q,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let r0=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let a0=!1;r0.length!==y.cameras.length&&(y.cameras.length=0,a0=!0);for(let E0=0;E0<r0.length;E0++){let D0=r0[E0],re=null;if(p!==null)re=p.getViewport(D0);else{let ie=u.getViewSubImage(f,D0);re=ie.viewport,E0===0&&(e.setRenderTargetTextures(w,ie.colorTexture,f.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(w))}let W0=M[E0];W0===void 0&&(W0=new Ae,W0.layers.enable(E0),W0.viewport=new de,M[E0]=W0),W0.matrix.fromArray(D0.transform.matrix),W0.matrix.decompose(W0.position,W0.quaternion,W0.scale),W0.projectionMatrix.fromArray(D0.projectionMatrix),W0.projectionMatrixInverse.copy(W0.projectionMatrix).invert(),W0.viewport.set(re.x,re.y,re.width,re.height),E0===0&&(y.matrix.copy(W0.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),a0===!0&&y.cameras.push(W0)}let w0=s.enabledFeatures;if(w0&&w0.includes("depth-sensing")){let E0=u.getDepthInformation(r0[0]);E0&&E0.isValid&&E0.texture&&x.init(e,E0,s.renderState)}}for(let r0=0;r0<T.length;r0++){let a0=S[r0],w0=T[r0];a0!==null&&w0!==void 0&&w0.update(a0,j,c||a)}Q&&Q(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let P0=new X2;P0.setAnimationLoop(y0),this.setAnimationLoop=function(q){Q=q},this.dispose=function(){}}},An=new mt,I4=new ae;function L4(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Po(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,T,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Me&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Me&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),T=w.envMap,S=w.envMapRotation;T&&(m.envMap.value=T,An.copy(S),An.x*=-1,An.y*=-1,An.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),m.envMapRotation.value.setFromMatrix4(I4.makeRotationFromEuler(An)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Me&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D4(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){let S=T.program;n.uniformBlockBinding(w,S)}function c(w,T){let S=s[w.id];S===void 0&&(g(w),S=h(w),s[w.id]=S,w.addEventListener("dispose",m));let I=T.program;n.updateUBOMapping(w,I);let E=e.render.frame;r[w.id]!==E&&(f(w),r[w.id]=E)}function h(w){let T=u();w.__bindingPointIndex=T;let S=i.createBuffer(),I=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,S),S}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let T=s[w.id],S=w.uniforms,I=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,R=S.length;E<R;E++){let U=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,y=U.length;M<y;M++){let P=U[M];if(p(P,E,M,I)===!0){let k=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],H=0;for(let $=0;$<O.length;$++){let X=O[$],n0=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,k+H,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,H),H+=n0.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,T,S,I){let E=w.value,R=T+"_"+S;if(I[R]===void 0)return typeof E=="number"||typeof E=="boolean"?I[R]=E:I[R]=E.clone(),!0;{let U=I[R];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return I[R]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function g(w){let T=w.uniforms,S=0,I=16;for(let R=0,U=T.length;R<U;R++){let M=Array.isArray(T[R])?T[R]:[T[R]];for(let y=0,P=M.length;y<P;y++){let k=M[y],O=Array.isArray(k.value)?k.value:[k.value];for(let H=0,$=O.length;H<$;H++){let X=O[H],n0=x(X),W=S%I,o0=W%n0.boundary,l0=W+o0;S+=o0,l0!==0&&I-l0<n0.storage&&(S+=I-l0),k.__data=new Float32Array(n0.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=n0.storage}}}let E=S%I;return E>0&&(S+=I-E),w.__size=S,w.__cache={},this}function x(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){let T=w.target;T.removeEventListener("dispose",m);let S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var va=class{constructor(e={}){let{canvas:t=m2(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this.toneMapping=Nt,this.toneMappingExposure=1;let S=this,I=!1,E=0,R=0,U=null,M=-1,y=null,P=new de,k=new de,O=null,H=new R0(0),$=0,X=t.width,n0=t.height,W=1,o0=null,l0=null,Q=new de(0,0,X,n0),y0=new de(0,0,X,n0),P0=!1,q=new Gi,j=!1,r0=!1;this.transmissionResolutionScale=1;let a0=new ae,w0=new ae,E0=new A,D0=new de,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W0=!1;function ie(){return U===null?W:1}let C=n;function Se(v,D){return t.getContext(v,D)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",u0,!1),t.addEventListener("webglcontextcreationerror",B,!1),C===null){let D="webgl2";if(C=Se(D,v),C===null)throw Se(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let k0,G0,M0,se,b0,b,_,F,Z,K,Y,S0,s0,f0,q0,i0,m0,g0,N0,_0,X0,B0,J0,L;function c0(){k0=new $h(C),k0.init(),B0=new A4(C,k0),G0=new Wh(C,k0,e,B0),M0=new w4(C,k0),G0.reverseDepthBuffer&&f&&M0.buffers.depth.setReversed(!0),se=new jh(C),b0=new d4,b=new E4(C,k0,M0,b0,G0,B0,se),_=new qh(S),F=new Jh(S),Z=new ac(C),J0=new Gh(C,Z),K=new Kh(C,Z,se,J0),Y=new tu(C,K,Z,se),N0=new eu(C,G0,b),i0=new Xh(b0),S0=new u4(S,_,F,k0,G0,J0,i0),s0=new L4(S,b0),f0=new p4,q0=new y4(k0),g0=new kh(S,_,F,M0,Y,p,l),m0=new b4(S,Y,G0),L=new D4(C,se,G0,M0),_0=new Hh(C,k0,se),X0=new Qh(C,k0,se),se.programs=S0.programs,S.capabilities=G0,S.extensions=k0,S.properties=b0,S.renderLists=f0,S.shadowMap=m0,S.state=M0,S.info=se}c0();let G=new Zo(S,C);this.xr=G,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=k0.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=k0.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(v){v!==void 0&&(W=v,this.setSize(X,n0,!1))},this.getSize=function(v){return v.set(X,n0)},this.setSize=function(v,D,z=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=v,n0=D,t.width=Math.floor(v*W),t.height=Math.floor(D*W),z===!0&&(t.style.width=v+"px",t.style.height=D+"px"),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(X*W,n0*W).floor()},this.setDrawingBufferSize=function(v,D,z){X=v,n0=D,W=z,t.width=Math.floor(v*z),t.height=Math.floor(D*z),this.setViewport(0,0,v,D)},this.getCurrentViewport=function(v){return v.copy(P)},this.getViewport=function(v){return v.copy(Q)},this.setViewport=function(v,D,z,V){v.isVector4?Q.set(v.x,v.y,v.z,v.w):Q.set(v,D,z,V),M0.viewport(P.copy(Q).multiplyScalar(W).round())},this.getScissor=function(v){return v.copy(y0)},this.setScissor=function(v,D,z,V){v.isVector4?y0.set(v.x,v.y,v.z,v.w):y0.set(v,D,z,V),M0.scissor(k.copy(y0).multiplyScalar(W).round())},this.getScissorTest=function(){return P0},this.setScissorTest=function(v){M0.setScissorTest(P0=v)},this.setOpaqueSort=function(v){o0=v},this.setTransparentSort=function(v){l0=v},this.getClearColor=function(v){return v.copy(g0.getClearColor())},this.setClearColor=function(){g0.setClearColor.apply(g0,arguments)},this.getClearAlpha=function(){return g0.getClearAlpha()},this.setClearAlpha=function(){g0.setClearAlpha.apply(g0,arguments)},this.clear=function(v=!0,D=!0,z=!0){let V=0;if(v){let N=!1;if(U!==null){let e0=U.texture.format;N=e0===Gr||e0===kr||e0===Vr}if(N){let e0=U.texture.type,d0=e0===yt||e0===en||e0===li||e0===bn||e0===Br||e0===zr,x0=g0.getClearColor(),v0=g0.getClearAlpha(),F0=x0.r,O0=x0.g,C0=x0.b;d0?(g[0]=F0,g[1]=O0,g[2]=C0,g[3]=v0,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=F0,x[1]=O0,x[2]=C0,x[3]=v0,C.clearBufferiv(C.COLOR,0,x))}else V|=C.COLOR_BUFFER_BIT}D&&(V|=C.DEPTH_BUFFER_BIT),z&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",u0,!1),t.removeEventListener("webglcontextcreationerror",B,!1),g0.dispose(),f0.dispose(),q0.dispose(),b0.dispose(),_.dispose(),F.dispose(),Y.dispose(),J0.dispose(),L.dispose(),S0.dispose(),G.dispose(),G.removeEventListener("sessionstart",ut),G.removeEventListener("sessionend",dt),be.stop()};function J(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function u0(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let v=se.autoReset,D=m0.enabled,z=m0.autoUpdate,V=m0.needsUpdate,N=m0.type;c0(),se.autoReset=v,m0.enabled=D,m0.autoUpdate=z,m0.needsUpdate=V,m0.type=N}function B(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function t0(v){let D=v.target;D.removeEventListener("dispose",t0),A0(D)}function A0(v){U0(v),b0.remove(v)}function U0(v){let D=b0.get(v).programs;D!==void 0&&(D.forEach(function(z){S0.releaseProgram(z)}),v.isShaderMaterial&&S0.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,z,V,N,e0){D===null&&(D=re);let d0=N.isMesh&&N.matrixWorld.determinant()<0,x0=nt(v,D,z,V,N);M0.setMaterial(V,d0);let v0=z.index,F0=1;if(V.wireframe===!0){if(v0=K.getWireframeAttribute(z),v0===void 0)return;F0=2}let O0=z.drawRange,C0=z.attributes.position,$0=O0.start*F0,j0=(O0.start+O0.count)*F0;e0!==null&&($0=Math.max($0,e0.start*F0),j0=Math.min(j0,(e0.start+e0.count)*F0)),v0!==null?($0=Math.max($0,0),j0=Math.min(j0,v0.count)):C0!=null&&($0=Math.max($0,0),j0=Math.min(j0,C0.count));let pe=j0-$0;if(pe<0||pe===1/0)return;J0.setup(N,V,x0,z,v0);let ue,K0=_0;if(v0!==null&&(ue=Z.get(v0),K0=X0,K0.setIndex(ue)),N.isMesh)V.wireframe===!0?(M0.setLineWidth(V.wireframeLinewidth*ie()),K0.setMode(C.LINES)):K0.setMode(C.TRIANGLES);else if(N.isLine){let I0=V.linewidth;I0===void 0&&(I0=1),M0.setLineWidth(I0*ie()),N.isLineSegments?K0.setMode(C.LINES):N.isLineLoop?K0.setMode(C.LINE_LOOP):K0.setMode(C.LINE_STRIP)}else N.isPoints?K0.setMode(C.POINTS):N.isSprite&&K0.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)K0.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(k0.get("WEBGL_multi_draw"))K0.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let I0=N._multiDrawStarts,ye=N._multiDrawCounts,ee=N._multiDrawCount,st=v0?Z.get(v0).bytesPerElement:1,Un=b0.get(V).currentProgram.getUniforms();for(let ke=0;ke<ee;ke++)Un.setValue(C,"_gl_DrawID",ke),K0.render(I0[ke]/st,ye[ke])}else if(N.isInstancedMesh)K0.renderInstances($0,pe,N.count);else if(z.isInstancedBufferGeometry){let I0=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ye=Math.min(z.instanceCount,I0);K0.renderInstances($0,pe,ye)}else K0.render($0,pe)};function L0(v,D,z){v.transparent===!0&&v.side===je&&v.forceSinglePass===!1?(v.side=Me,v.needsUpdate=!0,rn(v,D,z),v.side=Lt,v.needsUpdate=!0,rn(v,D,z),v.side=je):rn(v,D,z)}this.compile=function(v,D,z=null){z===null&&(z=v),d=q0.get(z),d.init(D),T.push(d),z.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),v!==z&&v.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let V=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let e0=N.material;if(e0)if(Array.isArray(e0))for(let d0=0;d0<e0.length;d0++){let x0=e0[d0];L0(x0,z,N),V.add(x0)}else L0(e0,z,N),V.add(e0)}),T.pop(),d=null,V},this.compileAsync=function(v,D,z=null){let V=this.compile(v,D,z);return new Promise(N=>{function e0(){if(V.forEach(function(d0){b0.get(d0).currentProgram.isReady()&&V.delete(d0)}),V.size===0){N(v);return}setTimeout(e0,10)}k0.get("KHR_parallel_shader_compile")!==null?e0():setTimeout(e0,10)})};let T0=null;function Z0(v){T0&&T0(v)}function ut(){be.stop()}function dt(){be.start()}let be=new X2;be.setAnimationLoop(Z0),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(v){T0=v,G.setAnimationLoop(v),v===null?be.stop():be.start()},G.addEventListener("sessionstart",ut),G.addEventListener("sessionend",dt),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,D,U),d=q0.get(v,T.length),d.init(D),T.push(d),w0.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(w0),r0=this.localClippingEnabled,j=i0.init(this.clippingPlanes,r0),m=f0.get(v,w.length),m.init(),w.push(m),G.enabled===!0&&G.isPresenting===!0){let e0=S.xr.getDepthSensingMesh();e0!==null&&bt(e0,D,-1/0,S.sortObjects)}bt(v,D,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(o0,l0),W0=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,W0&&g0.addToRenderList(m,v),this.info.render.frame++,j===!0&&i0.beginShadows();let z=d.state.shadowsArray;m0.render(z,v,D),j===!0&&i0.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(d.setupLights(),D.isArrayCamera){let e0=D.cameras;if(N.length>0)for(let d0=0,x0=e0.length;d0<x0;d0++){let v0=e0[d0];In(V,N,v,v0)}W0&&g0.render(v);for(let d0=0,x0=e0.length;d0<x0;d0++){let v0=e0[d0];Fe(m,v,v0,v0.viewport)}}else N.length>0&&In(V,N,v,D),W0&&g0.render(v),Fe(m,v,D);U!==null&&R===0&&(b.updateMultisampleRenderTarget(U),b.updateRenderTargetMipmap(U)),v.isScene===!0&&v.onAfterRender(S,v,D),J0.resetDefaultState(),M=-1,y=null,T.pop(),T.length>0?(d=T[T.length-1],j===!0&&i0.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function bt(v,D,z,V){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)d.pushLight(v),v.castShadow&&d.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||q.intersectsSprite(v)){V&&D0.setFromMatrixPosition(v.matrixWorld).applyMatrix4(w0);let d0=Y.update(v),x0=v.material;x0.visible&&m.push(v,d0,x0,z,D0.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||q.intersectsObject(v))){let d0=Y.update(v),x0=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),D0.copy(v.boundingSphere.center)):(d0.boundingSphere===null&&d0.computeBoundingSphere(),D0.copy(d0.boundingSphere.center)),D0.applyMatrix4(v.matrixWorld).applyMatrix4(w0)),Array.isArray(x0)){let v0=d0.groups;for(let F0=0,O0=v0.length;F0<O0;F0++){let C0=v0[F0],$0=x0[C0.materialIndex];$0&&$0.visible&&m.push(v,d0,$0,z,D0.z,C0)}}else x0.visible&&m.push(v,d0,x0,z,D0.z,null)}}let e0=v.children;for(let d0=0,x0=e0.length;d0<x0;d0++)bt(e0[d0],D,z,V)}function Fe(v,D,z,V){let N=v.opaque,e0=v.transmissive,d0=v.transparent;d.setupLightsView(z),j===!0&&i0.setGlobalState(S.clippingPlanes,z),V&&M0.viewport(P.copy(V)),N.length>0&&sn(N,D,z),e0.length>0&&sn(e0,D,z),d0.length>0&&sn(d0,D,z),M0.buffers.depth.setTest(!0),M0.buffers.depth.setMask(!0),M0.buffers.color.setMask(!0),M0.setPolygonOffset(!1)}function In(v,D,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new Ce(1,1,{generateMipmaps:!0,type:k0.has("EXT_color_buffer_half_float")||k0.has("EXT_color_buffer_float")?et:yt,minFilter:jt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Y0.workingColorSpace}));let e0=d.state.transmissionRenderTarget[V.id],d0=V.viewport||P;e0.setSize(d0.z*S.transmissionResolutionScale,d0.w*S.transmissionResolutionScale);let x0=S.getRenderTarget();S.setRenderTarget(e0),S.getClearColor(H),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),W0&&g0.render(z);let v0=S.toneMapping;S.toneMapping=Nt;let F0=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),j===!0&&i0.setGlobalState(S.clippingPlanes,V),sn(v,z,V),b.updateMultisampleRenderTarget(e0),b.updateRenderTargetMipmap(e0),k0.has("WEBGL_multisampled_render_to_texture")===!1){let O0=!1;for(let C0=0,$0=D.length;C0<$0;C0++){let j0=D[C0],pe=j0.object,ue=j0.geometry,K0=j0.material,I0=j0.group;if(K0.side===je&&pe.layers.test(V.layers)){let ye=K0.side;K0.side=Me,K0.needsUpdate=!0,ds(pe,z,V,ue,K0,I0),K0.side=ye,K0.needsUpdate=!0,O0=!0}}O0===!0&&(b.updateMultisampleRenderTarget(e0),b.updateRenderTargetMipmap(e0))}S.setRenderTarget(x0),S.setClearColor(H,$),F0!==void 0&&(V.viewport=F0),S.toneMapping=v0}function sn(v,D,z){let V=D.isScene===!0?D.overrideMaterial:null;for(let N=0,e0=v.length;N<e0;N++){let d0=v[N],x0=d0.object,v0=d0.geometry,F0=V===null?d0.material:V,O0=d0.group;x0.layers.test(z.layers)&&ds(x0,D,z,v0,F0,O0)}}function ds(v,D,z,V,N,e0){v.onBeforeRender(S,D,z,V,N,e0),v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(S,D,z,V,v,e0),N.transparent===!0&&N.side===je&&N.forceSinglePass===!1?(N.side=Me,N.needsUpdate=!0,S.renderBufferDirect(z,D,V,N,v,e0),N.side=Lt,N.needsUpdate=!0,S.renderBufferDirect(z,D,V,N,v,e0),N.side=je):S.renderBufferDirect(z,D,V,N,v,e0),v.onAfterRender(S,D,z,V,N,e0)}function rn(v,D,z){D.isScene!==!0&&(D=re);let V=b0.get(v),N=d.state.lights,e0=d.state.shadowsArray,d0=N.state.version,x0=S0.getParameters(v,N.state,e0,D,z),v0=S0.getProgramCacheKey(x0),F0=V.programs;V.environment=v.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(v.isMeshStandardMaterial?F:_).get(v.envMap||V.environment),V.envMapRotation=V.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,F0===void 0&&(v.addEventListener("dispose",t0),F0=new Map,V.programs=F0);let O0=F0.get(v0);if(O0!==void 0){if(V.currentProgram===O0&&V.lightsStateVersion===d0)return ps(v,x0),O0}else x0.uniforms=S0.getUniforms(v),v.onBeforeCompile(x0,S),O0=S0.acquireProgram(x0,v0),F0.set(v0,O0),V.uniforms=x0.uniforms;let C0=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(C0.clippingPlanes=i0.uniform),ps(v,x0),V.needsLights=Ln(v),V.lightsStateVersion=d0,V.needsLights&&(C0.ambientLightColor.value=N.state.ambient,C0.lightProbe.value=N.state.probe,C0.directionalLights.value=N.state.directional,C0.directionalLightShadows.value=N.state.directionalShadow,C0.spotLights.value=N.state.spot,C0.spotLightShadows.value=N.state.spotShadow,C0.rectAreaLights.value=N.state.rectArea,C0.ltc_1.value=N.state.rectAreaLTC1,C0.ltc_2.value=N.state.rectAreaLTC2,C0.pointLights.value=N.state.point,C0.pointLightShadows.value=N.state.pointShadow,C0.hemisphereLights.value=N.state.hemi,C0.directionalShadowMap.value=N.state.directionalShadowMap,C0.directionalShadowMatrix.value=N.state.directionalShadowMatrix,C0.spotShadowMap.value=N.state.spotShadowMap,C0.spotLightMatrix.value=N.state.spotLightMatrix,C0.spotLightMap.value=N.state.spotLightMap,C0.pointShadowMap.value=N.state.pointShadowMap,C0.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=O0,V.uniformsList=null,O0}function fs(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=ui.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function ps(v,D){let z=b0.get(v);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function nt(v,D,z,V,N){D.isScene!==!0&&(D=re),b.resetTextureUnits();let e0=D.fog,d0=V.isMeshStandardMaterial?D.environment:null,x0=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:_n,v0=(V.isMeshStandardMaterial?F:_).get(V.envMap||d0),F0=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,O0=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),C0=!!z.morphAttributes.position,$0=!!z.morphAttributes.normal,j0=!!z.morphAttributes.color,pe=Nt;V.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(pe=S.toneMapping);let ue=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,K0=ue!==void 0?ue.length:0,I0=b0.get(V),ye=d.state.lights;if(j===!0&&(r0===!0||v!==y)){let Le=v===y&&V.id===M;i0.setState(V,v,Le)}let ee=!1;V.version===I0.__version?(I0.needsLights&&I0.lightsStateVersion!==ye.state.version||I0.outputColorSpace!==x0||N.isBatchedMesh&&I0.batching===!1||!N.isBatchedMesh&&I0.batching===!0||N.isBatchedMesh&&I0.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&I0.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&I0.instancing===!1||!N.isInstancedMesh&&I0.instancing===!0||N.isSkinnedMesh&&I0.skinning===!1||!N.isSkinnedMesh&&I0.skinning===!0||N.isInstancedMesh&&I0.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&I0.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&I0.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&I0.instancingMorph===!1&&N.morphTexture!==null||I0.envMap!==v0||V.fog===!0&&I0.fog!==e0||I0.numClippingPlanes!==void 0&&(I0.numClippingPlanes!==i0.numPlanes||I0.numIntersection!==i0.numIntersection)||I0.vertexAlphas!==F0||I0.vertexTangents!==O0||I0.morphTargets!==C0||I0.morphNormals!==$0||I0.morphColors!==j0||I0.toneMapping!==pe||I0.morphTargetsCount!==K0)&&(ee=!0):(ee=!0,I0.__version=V.version);let st=I0.currentProgram;ee===!0&&(st=rn(V,D,N));let Un=!1,ke=!1,gi=!1,ce=st.getUniforms(),Ye=I0.uniforms;if(M0.useProgram(st.program)&&(Un=!0,ke=!0,gi=!0),V.id!==M&&(M=V.id,ke=!0),Un||y!==v){M0.buffers.depth.getReversed()?(a0.copy(v.projectionMatrix),_2(a0),x2(a0),ce.setValue(C,"projectionMatrix",a0)):ce.setValue(C,"projectionMatrix",v.projectionMatrix),ce.setValue(C,"viewMatrix",v.matrixWorldInverse);let Oe=ce.map.cameraPosition;Oe!==void 0&&Oe.setValue(C,E0.setFromMatrixPosition(v.matrixWorld)),G0.logarithmicDepthBuffer&&ce.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ce.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,ke=!0,gi=!0)}if(N.isSkinnedMesh){ce.setOptional(C,N,"bindMatrix"),ce.setOptional(C,N,"bindMatrixInverse");let Le=N.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ce.setValue(C,"boneTexture",Le.boneTexture,b))}N.isBatchedMesh&&(ce.setOptional(C,N,"batchingTexture"),ce.setValue(C,"batchingTexture",N._matricesTexture,b),ce.setOptional(C,N,"batchingIdTexture"),ce.setValue(C,"batchingIdTexture",N._indirectTexture,b),ce.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&ce.setValue(C,"batchingColorTexture",N._colorsTexture,b));let Ze=z.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&N0.update(N,z,st),(ke||I0.receiveShadow!==N.receiveShadow)&&(I0.receiveShadow=N.receiveShadow,ce.setValue(C,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ye.envMap.value=v0,Ye.flipEnvMap.value=v0.isCubeTexture&&v0.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Ye.envMapIntensity.value=D.environmentIntensity),ke&&(ce.setValue(C,"toneMappingExposure",S.toneMappingExposure),I0.needsLights&&it(Ye,gi),e0&&V.fog===!0&&s0.refreshFogUniforms(Ye,e0),s0.refreshMaterialUniforms(Ye,V,W,n0,d.state.transmissionRenderTarget[v.id]),ui.upload(C,fs(I0),Ye,b)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ui.upload(C,fs(I0),Ye,b),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ce.setValue(C,"center",N.center),ce.setValue(C,"modelViewMatrix",N.modelViewMatrix),ce.setValue(C,"normalMatrix",N.normalMatrix),ce.setValue(C,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Le=V.uniformsGroups;for(let Oe=0,Pa=Le.length;Oe<Pa;Oe++){let on=Le[Oe];L.update(on,st),L.bind(on,st)}}return st}function it(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function Ln(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,D,z){b0.get(v.texture).__webglTexture=D,b0.get(v.depthTexture).__webglTexture=z;let V=b0.get(v);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||k0.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,D){let z=b0.get(v);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0};let Dn=C.createFramebuffer();this.setRenderTarget=function(v,D=0,z=0){U=v,E=D,R=z;let V=!0,N=null,e0=!1,d0=!1;if(v){let v0=b0.get(v);if(v0.__useDefaultFramebuffer!==void 0)M0.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(v0.__webglFramebuffer===void 0)b.setupRenderTarget(v);else if(v0.__hasExternalTextures)b.rebindTextures(v,b0.get(v.texture).__webglTexture,b0.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let C0=v.depthTexture;if(v0.__boundDepthTexture!==C0){if(C0!==null&&b0.has(C0)&&(v.width!==C0.image.width||v.height!==C0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(v)}}let F0=v.texture;(F0.isData3DTexture||F0.isDataArrayTexture||F0.isCompressedArrayTexture)&&(d0=!0);let O0=b0.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(O0[D])?N=O0[D][z]:N=O0[D],e0=!0):v.samples>0&&b.useMultisampledRTT(v)===!1?N=b0.get(v).__webglMultisampledFramebuffer:Array.isArray(O0)?N=O0[z]:N=O0,P.copy(v.viewport),k.copy(v.scissor),O=v.scissorTest}else P.copy(Q).multiplyScalar(W).floor(),k.copy(y0).multiplyScalar(W).floor(),O=P0;if(z!==0&&(N=Dn),M0.bindFramebuffer(C.FRAMEBUFFER,N)&&V&&M0.drawBuffers(v,N),M0.viewport(P),M0.scissor(k),M0.setScissorTest(O),e0){let v0=b0.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,v0.__webglTexture,z)}else if(d0){let v0=b0.get(v.texture),F0=D;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,v0.__webglTexture,z,F0)}else if(v!==null&&z!==0){let v0=b0.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,v0.__webglTexture,z)}M=-1},this.readRenderTargetPixels=function(v,D,z,V,N,e0,d0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let x0=b0.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&d0!==void 0&&(x0=x0[d0]),x0){M0.bindFramebuffer(C.FRAMEBUFFER,x0);try{let v0=v.texture,F0=v0.format,O0=v0.type;if(!G0.textureFormatReadable(F0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G0.textureTypeReadable(O0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-V&&z>=0&&z<=v.height-N&&C.readPixels(D,z,V,N,B0.convert(F0),B0.convert(O0),e0)}finally{let v0=U!==null?b0.get(U).__webglFramebuffer:null;M0.bindFramebuffer(C.FRAMEBUFFER,v0)}}},this.readRenderTargetPixelsAsync=async function(v,D,z,V,N,e0,d0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let x0=b0.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&d0!==void 0&&(x0=x0[d0]),x0){let v0=v.texture,F0=v0.format,O0=v0.type;if(!G0.textureFormatReadable(F0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G0.textureTypeReadable(O0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=v.width-V&&z>=0&&z<=v.height-N){M0.bindFramebuffer(C.FRAMEBUFFER,x0);let C0=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,C0),C.bufferData(C.PIXEL_PACK_BUFFER,e0.byteLength,C.STREAM_READ),C.readPixels(D,z,V,N,B0.convert(F0),B0.convert(O0),0);let $0=U!==null?b0.get(U).__webglFramebuffer:null;M0.bindFramebuffer(C.FRAMEBUFFER,$0);let j0=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await g2(C,j0,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,C0),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,e0),C.deleteBuffer(C0),C.deleteSync(j0),e0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,D=null,z=0){v.isTexture!==!0&&(Tn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,v=arguments[1]);let V=Math.pow(2,-z),N=Math.floor(v.image.width*V),e0=Math.floor(v.image.height*V),d0=D!==null?D.x:0,x0=D!==null?D.y:0;b.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,d0,x0,N,e0),M0.unbindTexture()};let an=C.createFramebuffer(),Ra=C.createFramebuffer();this.copyTextureToTexture=function(v,D,z=null,V=null,N=0,e0=null){v.isTexture!==!0&&(Tn("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,v=arguments[1],D=arguments[2],e0=arguments[3]||0,z=null),e0===null&&(N!==0?(Tn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),e0=N,N=0):e0=0);let d0,x0,v0,F0,O0,C0,$0,j0,pe,ue=v.isCompressedTexture?v.mipmaps[e0]:v.image;if(z!==null)d0=z.max.x-z.min.x,x0=z.max.y-z.min.y,v0=z.isBox3?z.max.z-z.min.z:1,F0=z.min.x,O0=z.min.y,C0=z.isBox3?z.min.z:0;else{let Ze=Math.pow(2,-N);d0=Math.floor(ue.width*Ze),x0=Math.floor(ue.height*Ze),v.isDataArrayTexture?v0=ue.depth:v.isData3DTexture?v0=Math.floor(ue.depth*Ze):v0=1,F0=0,O0=0,C0=0}V!==null?($0=V.x,j0=V.y,pe=V.z):($0=0,j0=0,pe=0);let K0=B0.convert(D.format),I0=B0.convert(D.type),ye;D.isData3DTexture?(b.setTexture3D(D,0),ye=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(b.setTexture2DArray(D,0),ye=C.TEXTURE_2D_ARRAY):(b.setTexture2D(D,0),ye=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let ee=C.getParameter(C.UNPACK_ROW_LENGTH),st=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Un=C.getParameter(C.UNPACK_SKIP_PIXELS),ke=C.getParameter(C.UNPACK_SKIP_ROWS),gi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ue.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ue.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,F0),C.pixelStorei(C.UNPACK_SKIP_ROWS,O0),C.pixelStorei(C.UNPACK_SKIP_IMAGES,C0);let ce=v.isDataArrayTexture||v.isData3DTexture,Ye=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let Ze=b0.get(v),Le=b0.get(D),Oe=b0.get(Ze.__renderTarget),Pa=b0.get(Le.__renderTarget);M0.bindFramebuffer(C.READ_FRAMEBUFFER,Oe.__webglFramebuffer),M0.bindFramebuffer(C.DRAW_FRAMEBUFFER,Pa.__webglFramebuffer);for(let on=0;on<v0;on++)ce&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,b0.get(v).__webglTexture,N,C0+on),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,b0.get(D).__webglTexture,e0,pe+on)),C.blitFramebuffer(F0,O0,d0,x0,$0,j0,d0,x0,C.DEPTH_BUFFER_BIT,C.NEAREST);M0.bindFramebuffer(C.READ_FRAMEBUFFER,null),M0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||b0.has(v)){let Ze=b0.get(v),Le=b0.get(D);M0.bindFramebuffer(C.READ_FRAMEBUFFER,an),M0.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ra);for(let Oe=0;Oe<v0;Oe++)ce?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ze.__webglTexture,N,C0+Oe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ze.__webglTexture,N),Ye?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Le.__webglTexture,e0,pe+Oe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Le.__webglTexture,e0),N!==0?C.blitFramebuffer(F0,O0,d0,x0,$0,j0,d0,x0,C.COLOR_BUFFER_BIT,C.NEAREST):Ye?C.copyTexSubImage3D(ye,e0,$0,j0,pe+Oe,F0,O0,d0,x0):C.copyTexSubImage2D(ye,e0,$0,j0,F0,O0,d0,x0);M0.bindFramebuffer(C.READ_FRAMEBUFFER,null),M0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ye?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(ye,e0,$0,j0,pe,d0,x0,v0,K0,I0,ue.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(ye,e0,$0,j0,pe,d0,x0,v0,K0,ue.data):C.texSubImage3D(ye,e0,$0,j0,pe,d0,x0,v0,K0,I0,ue):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,e0,$0,j0,d0,x0,K0,I0,ue.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,e0,$0,j0,ue.width,ue.height,K0,ue.data):C.texSubImage2D(C.TEXTURE_2D,e0,$0,j0,d0,x0,K0,I0,ue);C.pixelStorei(C.UNPACK_ROW_LENGTH,ee),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,st),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Un),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,gi),e0===0&&D.generateMipmaps&&C.generateMipmap(ye),M0.unbindTexture()},this.copyTextureToTexture3D=function(v,D,z=null,V=null,N=0){return v.isTexture!==!0&&(Tn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,v=arguments[2],D=arguments[3],N=arguments[4]||0),Tn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,D,z,V,N)},this.initRenderTarget=function(v){b0.get(v).__webglFramebuffer===void 0&&b.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?b.setTextureCube(v,0):v.isData3DTexture?b.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?b.setTexture2DArray(v,0):b.setTexture2D(v,0),M0.unbindTexture()},this.resetState=function(){E=0,R=0,U=null,M0.reset(),J0.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Y0._getDrawingBufferColorSpace(e),t.unpackColorSpace=Y0._getUnpackColorSpace()}};var Ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xe=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},U4=new ai(-1,1,1,-1,0,1),$o=class extends fe{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},N4=new $o,tn=class{constructor(e){this._mesh=new oe(N4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,U4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Sa=class extends Xe{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof he?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ot.clone(e.uniforms),this.material=new he({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new tn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var cs=class extends Xe{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ba=class extends Xe{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ta=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new p0);this._width=n.width,this._height=n.height,t=new Ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:et}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sa(Ma),this.copyPass.material.blending=ht,this.clock=new Qi}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}cs!==void 0&&(a instanceof cs?n=!0:a instanceof ba&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new p0);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wa=class extends Xe{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new R0}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var K2={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new R0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fi=class i extends Xe{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new p0(e.x,e.y):new p0(256,256),this.clearColor=new R0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ce(r,a,{type:et}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ce(r,a,{type:et});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Ce(r,a,{type:et});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=K2;this.highPassUniforms=Ot.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new p0(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ma;this.copyUniforms=Ot.clone(h.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:vt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new R0,this.oldClearAlpha=1,this.basic=new We,this.fsQuad=new tn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new p0(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new he({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new p0(.5,.5)},direction:{value:new p0(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new he({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};fi.BlurDirectionX=new p0(1,0);fi.BlurDirectionY=new p0(0,1);var Q2={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ea=class extends Xe{constructor(){super();let e=Q2;this.uniforms=Ot.clone(e.uniforms),this.material=new Ji({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new tn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Y0.getTransfer(this._outputColorSpace)===Q0&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dr&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Aa=Date.UTC(2026,11,21,20,50),Ko=Date.UTC(2026,8,23,0,5),pi=-23.436,xe=Math.PI/180,F4=i=>((i+180)%360+360)%360-180;function Qo(i){let e=i/864e5+24405875e-1,t=(e-2451545)/36525,n=e-2451545,s=280.46646+t*(36000.76983+t*3032e-7),r=(357.52911+t*(35999.05029-1537e-7*t))*xe,a=(1.914602-t*(.004817+14e-6*t))*Math.sin(r)+(.019993-101e-6*t)*Math.sin(2*r)+289e-6*Math.sin(3*r),o=(125.04-1934.136*t)*xe,l=(s+a-.00569-.00478*Math.sin(o))*xe,c=(23.439291-.0130042*t+.00256*Math.cos(o))*xe,h=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l))/xe,u=280.46061837+360.98564736629*n+387933e-9*t*t;return{lat:Math.asin(Math.sin(c)*Math.sin(l))/xe,lon:F4(h-u)}}var hs={route:[[69,15,-15,222],[68.9999,15.0011,-15,222.0088],[69.0005,15.0007,-15,222.0053],[69.0016,15.0009,-15,222.0073],[69.0022,15.0005,-15,222.0039],[69.0043,15.0009,-15,222.0077],[69.0022,15.0005,-15,222.0039],[68.9936,15.0051,-15,222.231],[68.8968,15.0491,-15,224.2095],[68.7177,15.1277,-15,227.9379],[68.4775,15.2359,-15,233.1664],[68.195,15.3618,-15,239.5868],[67.895,15.4972,-15,246.9034],[67.586,15.6375,-15,254.8657],[67.289,15.773,-15,263.1409],[67.0074,15.9033,-15,271.479],[66.7502,16.0212,-15,279.5576],[66.5256,16.1263,-15,287.1121],[66.3323,16.2155,-15,293.8383],[66.1815,16.2874,-15,299.4451],[66.0711,16.339,-15,303.6332],[66.0072,16.3689,-15,306.1239],[65.9948,16.3763,-15,306.7013],[65.9912,16.3755,-15,306.6458],[65.9846,16.3709,-15,306.3733],[65.9649,16.3609,-15,305.7281],[65.9287,16.3427,-15,304.5376],[65.8716,16.3128,-15,302.6352],[65.7848,16.268,-15,299.8422],[65.6614,16.2069,-15,296.0312],[65.4948,16.1223,-15,290.9845],[65.2724,16.0115,-15,284.5756],[64.9825,15.8674,-15,276.6262],[64.6056,15.6809,-15,266.9796],[64.1179,15.4421,-15,255.4836],[63.4777,15.134,-15,241.9679],[62.6364,14.7325,-15,226.2971],[61.4675,14.0766,-15,206.1703],[59.7635,12.9,-15,180.1188],[57.3079,11.0956,-15,151.7363],[53.8195,8.5912,-15,124.7414],[49.2945,5.5864,-15,102.7171],[44.8386,2.9294,-15,102],[43.8942,2.347,-15,102],[54.8438,8.2043,-15,142.9006],[61.5247,12.7313,-15,268.9363],[64.2797,14.8164,-15,443.2594],[65.5613,15.8315,-15,643.4145],[66.2357,16.3764,-15,847.4133],[66.6149,16.6868,-15,1033.4867],[66.8295,16.8628,-15,1179.9489],[66.9309,16.9463,-15,1265.118],[66.9037,16.9591,-15,1246.5574],[66.525,16.967,-15,1015.5919],[65.4815,16.9934,-15,672.4799],[62.6711,17.1005,-15,352.3254],[57.6091,17.4192,-15,189.9917],[57.4539,17.4321,-15,187.3385],[57.4557,17.4317,-15,187.3359],[57.4548,17.4311,-15,187.3308],[57.4557,17.4317,-15,187.3359]],goat:[.3719,-.4022,.3783,-.412,.3783,-.412,.3836,-.4226,.3836,-.4226,.3874,-.4338,.3874,-.4338,.3896,-.4454,.3896,-.4454,.389,-.4567,.389,-.4567,.387,-.471,.387,-.471,.3833,-.4847,.3833,-.4847,.3779,-.494,.3779,-.494,.3782,-.4921,.3782,-.4921,.379,-.4895,.379,-.4895,.3799,-.4868,.3799,-.4868,.3805,-.485,.3805,-.485,.3828,-.476,.3828,-.476,.3848,-.4668,.3848,-.4668,.3861,-.4577,.3861,-.4577,.3864,-.4485,.3864,-.4485,.3837,-.4352,.3837,-.4352,.3787,-.4225,.3787,-.4225,.3728,-.4101,.3728,-.4101,.3672,-.3975,.3672,-.3975,.3682,-.3983,.3682,-.3983,.3698,-.3999,.3698,-.3999,.3712,-.4015,.3712,-.4015,.3719,-.4022,.274,-.4389,.2861,-.4428,.2861,-.4428,.2985,-.4457,.2985,-.4457,.3111,-.4472,.3111,-.4472,.3237,-.4471,.3237,-.4471,.3069,-.4487,.3069,-.4487,.2899,-.4471,.2899,-.4471,.2732,-.443,.2732,-.443,.2573,-.437,.2573,-.437,.2544,-.4356,.2544,-.4356,.2514,-.4338,.2514,-.4338,.2496,-.4322,.2496,-.4322,.2504,-.4309,.2504,-.4309,.255,-.4323,.255,-.4323,.2622,-.4348,.2622,-.4348,.2694,-.4373,.2694,-.4373,.274,-.4389,.2978,-.3925,.3046,-.3999,.3046,-.3999,.3108,-.4079,.3108,-.4079,.3162,-.4165,.3162,-.4165,.3206,-.4256,.3206,-.4256,.3251,-.4392,.3251,-.4392,.3287,-.4531,.3287,-.4531,.3311,-.4673,.3311,-.4673,.3321,-.4816,.3321,-.4816,.3319,-.4855,.3319,-.4855,.3315,-.491,.3315,-.491,.3308,-.4964,.3308,-.4964,.3298,-.5,.3298,-.5,.3293,-.4991,.3293,-.4991,.3292,-.4978,.3292,-.4978,.3293,-.4964,.3293,-.4964,.3295,-.4952,.3295,-.4952,.3286,-.4761,.3286,-.4761,.3259,-.457,.3259,-.457,.3208,-.4387,.3208,-.4387,.3129,-.4216,.3129,-.4216,.3109,-.4184,.3109,-.4184,.3081,-.4137,.3081,-.4137,.3054,-.4089,.3054,-.4089,.304,-.4054,.304,-.4054,.3039,-.4038,.3039,-.4038,.3035,-.4022,.3035,-.4022,.3028,-.4007,.3028,-.4007,.3016,-.3997,.3016,-.3997,.302,-.4006,.302,-.4006,.3024,-.4014,.3024,-.4014,.3029,-.4023,.3029,-.4023,.3031,-.4032,.3031,-.4032,.3019,-.4034,.3019,-.4034,.3012,-.402,.3012,-.402,.3007,-.3999,.3007,-.3999,.3002,-.3978,.3002,-.3978,.2975,-.3946,.2975,-.3946,.293,-.3903,.293,-.3903,.2882,-.3863,.2882,-.3863,.2849,-.3835,.2849,-.3835,.2883,-.3854,.2883,-.3854,.2916,-.3875,.2916,-.3875,.2948,-.3899,.2948,-.3899,.2978,-.3925,.303,-.3661,.3078,-.3676,.3078,-.3676,.3125,-.3692,.3125,-.3692,.3172,-.3707,.3172,-.3707,.3219,-.3724,.3219,-.3724,.3351,-.3793,.3351,-.3793,.3473,-.3881,.3473,-.3881,.3584,-.3984,.3584,-.3984,.3683,-.4096,.3683,-.4096,.3744,-.4218,.3744,-.4218,.3781,-.4367,.3781,-.4367,.3785,-.4517,.3785,-.4517,.3744,-.4642,.3744,-.4642,.3739,-.462,.3739,-.462,.3743,-.459,.3743,-.459,.375,-.4558,.375,-.4558,.3754,-.4533,.3754,-.4533,.374,-.4375,.374,-.4375,.3693,-.422,.3693,-.422,.3615,-.4081,.3615,-.4081,.3506,-.3972,.3506,-.3972,.352,-.4001,.352,-.4001,.3548,-.4041,.3548,-.4041,.3578,-.4079,.3578,-.4079,.3598,-.4106,.3598,-.4106,.3652,-.4233,.3652,-.4233,.3699,-.4398,.3699,-.4398,.3723,-.4564,.3723,-.4564,.3704,-.4694,.3704,-.4694,.3702,-.4678,.3702,-.4678,.3701,-.4654,.3701,-.4654,.37,-.463,.37,-.463,.37,-.4615,.37,-.4615,.3689,-.452,.3689,-.452,.367,-.4426,.367,-.4426,.3644,-.4334,.3644,-.4334,.3613,-.4243,.3613,-.4243,.3559,-.4139,.3559,-.4139,.3493,-.4041,.3493,-.4041,.3418,-.395,.3418,-.395,.3335,-.3866,.3335,-.3866,.3278,-.383,.3278,-.383,.3215,-.3801,.3215,-.3801,.315,-.3775,.315,-.3775,.3086,-.3749,.3086,-.3749,.3051,-.3728,.3051,-.3728,.3004,-.3696,.3004,-.3696,.2959,-.3662,.2959,-.3662,.2931,-.3634,.2931,-.3634,.2952,-.3635,.2952,-.3635,.2981,-.3643,.2981,-.3643,.3009,-.3653,.3009,-.3653,.303,-.3661,.299,-.3706,.3172,-.3859,.3172,-.3859,.3337,-.4034,.3337,-.4034,.3472,-.4231,.3472,-.4231,.3563,-.4449,.3563,-.4449,.3585,-.4539,.3585,-.4539,.3613,-.4666,.3613,-.4666,.3633,-.4793,.3633,-.4793,.3632,-.4883,.3632,-.4883,.3612,-.4824,.3612,-.4824,.3591,-.4732,.3591,-.4732,.3572,-.464,.3572,-.464,.356,-.4578,.356,-.4578,.3486,-.4361,.3486,-.4361,.3383,-.4156,.3383,-.4156,.3251,-.3968,.3251,-.3968,.3093,-.3807,.3093,-.3807,.3039,-.3768,.3039,-.3768,.2956,-.3712,.2956,-.3712,.2875,-.3653,.2875,-.3653,.2826,-.361,.2826,-.361,.2862,-.3623,.2862,-.3623,.291,-.3651,.291,-.3651,.2957,-.3683,.2957,-.3683,.299,-.3706,.044,-.3288,.061,-.3358,.061,-.3358,.0787,-.3416,.0787,-.3416,.096,-.3479,.096,-.3479,.1123,-.3563,.1123,-.3563,.1176,-.3609,.1176,-.3609,.1226,-.3659,.1226,-.3659,.1272,-.3714,.1272,-.3714,.1313,-.3771,.1313,-.3771,.1336,-.3811,.1336,-.3811,.1362,-.3857,.1362,-.3857,.1378,-.3902,.1378,-.3902,.137,-.3939,.137,-.3939,.1332,-.3893,.1332,-.3893,.1283,-.3815,.1283,-.3815,.1235,-.3735,.1235,-.3735,.12,-.3686,.12,-.3686,.0981,-.3546,.0981,-.3546,.0735,-.3445,.0735,-.3445,.0487,-.3345,.0487,-.3345,.0263,-.3211,.0263,-.3211,.0258,-.3206,.0258,-.3206,.0254,-.3201,.0254,-.3201,.0253,-.3198,.0253,-.3198,.0256,-.3196,.0256,-.3196,.0293,-.3213,.0293,-.3213,.0349,-.3241,.0349,-.3241,.0405,-.327,.0405,-.327,.044,-.3288,.1971,-.283,.2026,-.2944,.2026,-.2944,.2075,-.3061,.2075,-.3061,.2115,-.3182,.2115,-.3182,.2145,-.3305,.2145,-.3305,.2159,-.3439,.2159,-.3439,.2169,-.3574,.2169,-.3574,.2175,-.3708,.2175,-.3708,.2177,-.3844,.2177,-.3844,.2174,-.3865,.2174,-.3865,.2172,-.3887,.2172,-.3887,.2172,-.3909,.2172,-.3909,.2177,-.3929,.2177,-.3929,.2179,-.3935,.2179,-.3935,.218,-.3939,.218,-.3939,.2179,-.3942,.2179,-.3942,.2175,-.3943,.2175,-.3943,.2158,-.398,.2158,-.398,.2139,-.404,.2139,-.404,.2122,-.41,.2122,-.41,.2109,-.414,.2109,-.414,.2103,-.4152,.2103,-.4152,.2095,-.4168,.2095,-.4168,.2088,-.4185,.2088,-.4185,.2085,-.4197,.2085,-.4197,.2095,-.419,.2095,-.419,.2109,-.4178,.2109,-.4178,.2121,-.417,.2121,-.417,.212,-.4177,.212,-.4177,.2084,-.4222,.2084,-.4222,.2033,-.4269,.2033,-.4269,.1978,-.4307,.1978,-.4307,.1926,-.4321,.1926,-.4321,.1935,-.4302,.1935,-.4302,.1962,-.4284,.1962,-.4284,.1994,-.4268,.1994,-.4268,.2015,-.4251,.2015,-.4251,.205,-.4197,.205,-.4197,.2092,-.414,.2092,-.414,.2118,-.4085,.2118,-.4085,.2106,-.4038,.2106,-.4038,.2104,-.4018,.2104,-.4018,.2103,-.3997,.2103,-.3997,.2103,-.3976,.2103,-.3976,.2102,-.3955,.2102,-.3955,.2087,-.3884,.2087,-.3884,.2059,-.3774,.2059,-.3774,.2033,-.3664,.2033,-.3664,.2022,-.3593,.2022,-.3593,.2045,-.3656,.2045,-.3656,.2073,-.3758,.2073,-.3758,.2101,-.3861,.2101,-.3861,.2121,-.3925,.2124,-.3923,.2128,-.3801,.2128,-.3801,.2119,-.362,.2119,-.362,.2103,-.344,.2103,-.344,.2087,-.3319,.2087,-.3319,.206,-.3206,.206,-.3206,.2026,-.3096,.2026,-.3096,.1989,-.2986,.1989,-.2986,.1953,-.2877,.1953,-.2877,.1943,-.2843,.1943,-.2843,.1927,-.2795,.1927,-.2795,.1909,-.2747,.1909,-.2747,.1894,-.2717,.1894,-.2717,.192,-.2726,.192,-.2726,.194,-.2757,.194,-.2757,.1956,-.2797,.1956,-.2797,.1971,-.283,.016,-.3216,.0245,-.3251,.0245,-.3251,.0374,-.3329,.0374,-.3329,.0503,-.3407,.0503,-.3407,.0588,-.3444,.0588,-.3444,.0643,-.3464,.0643,-.3464,.0729,-.3498,.0729,-.3498,.0814,-.3533,.0814,-.3533,.0868,-.3553,.0868,-.3553,.1,-.3624,.1,-.3624,.1117,-.3725,.1117,-.3725,.1204,-.3849,.1204,-.3849,.1249,-.3989,.1249,-.3989,.1254,-.4023,.1254,-.4023,.126,-.4068,.126,-.4068,.1261,-.411,.1261,-.411,.1251,-.414,.1251,-.414,.1241,-.4117,.1241,-.4117,.1232,-.4083,.1232,-.4083,.1223,-.4047,.1223,-.4047,.1218,-.4023,.1218,-.4023,.1182,-.3927,.1182,-.3927,.113,-.3839,.113,-.3839,.1065,-.3759,.1065,-.3759,.0991,-.3691,.0991,-.3691,.0865,-.362,.0865,-.362,.073,-.3568,.073,-.3568,.0591,-.3522,.0591,-.3522,.0455,-.3469,.0455,-.3469,.0441,-.3461,.0441,-.3461,.0427,-.3452,.0427,-.3452,.0415,-.3441,.0415,-.3441,.0404,-.3429,.0404,-.3429,.0412,-.3425,.0412,-.3425,.0423,-.3429,.0423,-.3429,.0435,-.3436,.0435,-.3436,.0446,-.3443,.0446,-.3443,.048,-.3457,.048,-.3457,.0516,-.3466,.0516,-.3466,.0553,-.3471,.0553,-.3471,.059,-.347,.0588,-.3466,.0463,-.3416,.0463,-.3416,.0339,-.3363,.0339,-.3363,.0223,-.3299,.0223,-.3299,.0121,-.3216,.0121,-.3216,.0131,-.3217,.0131,-.3217,.0142,-.3219,.0142,-.3219,.0151,-.3219,.0151,-.3219,.016,-.3216,.0425,-.3113,.0571,-.317,.0571,-.317,.0812,-.325,.0812,-.325,.1054,-.333,.1054,-.333,.12,-.3386,.12,-.3386,.1285,-.3449,.1285,-.3449,.1361,-.3522,.1361,-.3522,.1426,-.3606,.1426,-.3606,.1474,-.3698,.1474,-.3698,.1478,-.371,.1478,-.371,.1481,-.3721,.1481,-.3721,.148,-.373,.148,-.373,.1473,-.3734,.1473,-.3734,.1454,-.3712,.1454,-.3712,.1428,-.3676,.1428,-.3676,.1403,-.364,.1403,-.364,.1386,-.3615,.1386,-.3615,.1276,-.3514,.1276,-.3514,.1149,-.3432,.1149,-.3432,.1011,-.3366,.1011,-.3366,.0869,-.3313,.0869,-.3313,.0733,-.3273,.0733,-.3273,.0599,-.3226,.0599,-.3226,.0471,-.3165,.0471,-.3165,.0357,-.3087,.0357,-.3087,.0375,-.3088,.0375,-.3088,.0393,-.3094,.0393,-.3094,.0409,-.3102,.0409,-.3102,.0425,-.3113,.2038,-.2696,.206,-.2723,.206,-.2723,.2084,-.2751,.2084,-.2751,.2108,-.2777,.2108,-.2777,.2133,-.2803,.2133,-.2803,.2149,-.282,.2149,-.282,.2165,-.2839,.2165,-.2839,.218,-.2852,.218,-.2852,.2195,-.2854,.2195,-.2854,.2197,-.286,.2197,-.286,.2197,-.2867,.2197,-.2867,.2197,-.2875,.2197,-.2875,.2197,-.2882,.2197,-.2882,.2209,-.2884,.2209,-.2884,.2221,-.289,.2221,-.289,.2232,-.2898,.2232,-.2898,.2242,-.2906,.2242,-.2906,.2347,-.2978,.2347,-.2978,.2514,-.3073,.2514,-.3073,.2685,-.3163,.2685,-.3163,.28,-.3222,.28,-.3222,.2909,-.3292,.2909,-.3292,.3012,-.3373,.3012,-.3373,.3113,-.3456,.3113,-.3456,.3217,-.3535,.3217,-.3535,.3264,-.356,.3264,-.356,.3315,-.3577,.3315,-.3577,.3367,-.3589,.3367,-.3589,.342,-.3596,.342,-.3596,.3434,-.3595,.3434,-.3595,.3447,-.3596,.3447,-.3596,.3456,-.3599,.3456,-.3599,.3456,-.3608,.3456,-.3608,.3426,-.3613,.3426,-.3613,.3383,-.3612,.3383,-.3612,.3339,-.3608,.3339,-.3608,.3308,-.3604,.3308,-.3604,.3219,-.3571,.3219,-.3571,.3137,-.3522,.3137,-.3522,.306,-.3464,.306,-.3464,.2986,-.3402,.2986,-.3402,.2851,-.3305,.2851,-.3305,.2708,-.3222,.2708,-.3222,.2557,-.315,.2557,-.315,.2402,-.309,.2402,-.309,.2457,-.3128,.2457,-.3128,.2547,-.318,.2547,-.318,.2637,-.3231,.2637,-.3231,.2696,-.3264,.2696,-.3264,.2757,-.33,.2757,-.33,.2818,-.3337,.2818,-.3337,.2876,-.3378,.2876,-.3378,.293,-.3425,.293,-.3425,.2965,-.3466,.2965,-.3466,.3016,-.3528,.3016,-.3528,.3065,-.3592,.3065,-.3592,.3093,-.3639,.3093,-.3639,.3009,-.3592,.3009,-.3592,.2893,-.3511,.2893,-.3511,.278,-.3425,.278,-.3425,.2705,-.3364,.2705,-.3364,.2588,-.3276,.2588,-.3276,.2468,-.3191,.2468,-.3191,.235,-.3103,.235,-.3103,.2239,-.3008,.2239,-.3008,.2171,-.2923,.2171,-.2923,.2075,-.279,.2075,-.279,.1982,-.2654,.1982,-.2654,.1925,-.2561,.1925,-.2561,.1949,-.2586,.1949,-.2586,.1983,-.2627,.1983,-.2627,.2016,-.2668,.2016,-.2668,.2038,-.2696,-.0106,-.3182,-.0074,-.3217,-.0074,-.3217,-.004,-.3251,-.004,-.3251,-5e-4,-.3284,-5e-4,-.3284,.0031,-.3315,.0031,-.3315,.0205,-.3411,.0205,-.3411,.0391,-.3487,.0391,-.3487,.0578,-.3561,.0578,-.3561,.0755,-.3652,.0755,-.3652,.0799,-.3692,.0799,-.3692,.0838,-.3736,.0838,-.3736,.0872,-.3785,.0872,-.3785,.0898,-.3838,.0898,-.3838,.0908,-.3935,.0908,-.3935,.09,-.4034,.09,-.4034,.0877,-.4132,.0877,-.4132,.0844,-.4226,.0844,-.4226,.0818,-.4289,.0818,-.4289,.0795,-.4353,.0795,-.4353,.0776,-.4418,.0776,-.4418,.076,-.4483,.076,-.4483,.075,-.4443,.075,-.4443,.0743,-.4403,.0743,-.4403,.0738,-.4362,.0738,-.4362,.0736,-.432,.0736,-.432,.0739,-.4276,.0739,-.4276,.0743,-.4215,.0743,-.4215,.0752,-.4154,.0752,-.4154,.0765,-.4113,.0765,-.4113,.0765,-.4165,.0765,-.4165,.0761,-.4245,.0761,-.4245,.0756,-.4325,.0756,-.4325,.0753,-.4377,.0753,-.4377,.0753,-.4397,.0753,-.4397,.0754,-.4408,.0754,-.4408,.0758,-.4407,.0758,-.4407,.0764,-.4391,.0764,-.4391,.0793,-.4303,.0793,-.4303,.0824,-.4214,.0824,-.4214,.085,-.4125,.085,-.4125,.0865,-.4035,.0865,-.4035,.0858,-.397,.0858,-.397,.0841,-.3906,.0841,-.3906,.0817,-.3845,.0817,-.3845,.0786,-.3788,.0786,-.3788,.073,-.3732,.073,-.3732,.0666,-.3685,.0666,-.3685,.0597,-.3644,.0597,-.3644,.0526,-.3607,.0526,-.3607,.0441,-.3569,.0441,-.3569,.0357,-.3531,.0357,-.3531,.0272,-.3494,.0272,-.3494,.0186,-.346,.0186,-.346,.0047,-.3374,.0047,-.3374,-.0099,-.3244,-.0099,-.3244,-.0217,-.3094,-.0217,-.3094,-.0272,-.2948,-.0268,-.2948,-.0228,-.3006,-.0228,-.3006,-.0189,-.3066,-.0189,-.3066,-.0149,-.3126,-.0149,-.3126,-.0106,-.3182,.4218,-.1467,.4221,-.1479,.4221,-.1479,.4226,-.1481,.4226,-.1481,.4233,-.1475,.4233,-.1475,.4237,-.1462,.4237,-.1462,.426,-.154,.426,-.154,.4248,-.1656,.4248,-.1656,.4224,-.1778,.4224,-.1778,.4212,-.1871,.4212,-.1871,.4224,-.1924,.4224,-.1924,.4238,-.1976,.4238,-.1976,.4243,-.2006,.4243,-.2006,.4226,-.1996,.4226,-.1996,.4202,-.1961,.4202,-.1961,.4184,-.1921,.4184,-.1921,.4172,-.1879,.4172,-.1879,.4164,-.1837,.4164,-.1837,.4163,-.1782,.4163,-.1782,.4165,-.1728,.4165,-.1728,.4168,-.1673,.4168,-.1673,.4169,-.1618,.4169,-.1618,.4167,-.1588,.4167,-.1588,.4165,-.1548,.4165,-.1548,.4167,-.151,.4167,-.151,.4177,-.1484,.4177,-.1484,.4184,-.1505,.4184,-.1505,.4187,-.1538,.4187,-.1538,.4189,-.1571,.4189,-.1571,.4191,-.1594,.4191,-.1594,.4203,-.1573,.4203,-.1573,.4208,-.1544,.4208,-.1544,.4207,-.1512,.4207,-.1512,.4204,-.1486,.4204,-.1486,.4204,-.1476,.4204,-.1476,.4205,-.1465,.4205,-.1465,.4209,-.1456,.4209,-.1456,.4216,-.145,.4216,-.145,.4217,-.1454,.4217,-.1454,.4217,-.146,.4217,-.146,.4218,-.1465,.4218,-.1465,.4218,-.1467,.4287,-.1462,.4288,-.147,.4288,-.147,.4289,-.1483,.4289,-.1483,.4291,-.1496,.4291,-.1496,.4292,-.1505,.4292,-.1505,.4293,-.1486,.4293,-.1486,.4295,-.1457,.4295,-.1457,.4297,-.1428,.4297,-.1428,.4298,-.141,.4298,-.141,.4316,-.1505,.4316,-.1505,.4329,-.1602,.4329,-.1602,.4349,-.1696,.4349,-.1696,.4387,-.1782,.4387,-.1782,.4414,-.181,.4414,-.181,.4446,-.1832,.4446,-.1832,.448,-.1853,.448,-.1853,.4512,-.1874,.4512,-.1874,.4516,-.1877,.4516,-.1877,.452,-.188,.452,-.188,.4522,-.1884,.4522,-.1884,.4522,-.1887,.4522,-.1887,.4463,-.1871,.4463,-.1871,.4402,-.1834,.4402,-.1834,.435,-.1787,.435,-.1787,.4318,-.1735,.4318,-.1735,.4315,-.1727,.4315,-.1727,.4312,-.1719,.4312,-.1719,.4307,-.1712,.4307,-.1712,.4301,-.171,.4301,-.171,.4297,-.1727,.4297,-.1727,.4298,-.1745,.4298,-.1745,.4302,-.1763,.4302,-.1763,.4306,-.1781,.4306,-.1781,.4321,-.1824,.4321,-.1824,.434,-.1867,.434,-.1867,.4366,-.1905,.4366,-.1905,.4399,-.1933,.4399,-.1933,.4413,-.194,.4413,-.194,.4426,-.1947,.4426,-.1947,.4433,-.1954,.4433,-.1954,.443,-.1963,.443,-.1963,.4363,-.194,.4363,-.194,.4313,-.1886,.4313,-.1886,.4281,-.1815,.4281,-.1815,.4269,-.1737,.4269,-.1737,.4276,-.1688,.4276,-.1688,.4283,-.1638,.4283,-.1638,.4286,-.1588,.4286,-.1588,.4282,-.1539,.4282,-.1539,.4274,-.1513,.4274,-.1513,.4268,-.1479,.4268,-.1479,.4267,-.1447,.4267,-.1447,.4275,-.1422,.4275,-.1422,.428,-.143,.428,-.143,.4283,-.1443,.4283,-.1443,.4286,-.1456,.4286,-.1456,.4287,-.1462,-.1563,-.2929,-.1656,-.3201,-.1656,-.3201,-.175,-.3477,-.175,-.3477,-.1809,-.3754,-.1809,-.3754,-.1798,-.4028,-.1798,-.4028,-.1767,-.4134,-.1767,-.4134,-.173,-.4238,-.173,-.4238,-.1688,-.434,-.1688,-.434,-.1641,-.444,-.1641,-.444,-.1647,-.4438,-.1647,-.4438,-.1654,-.4434,-.1654,-.4434,-.166,-.4428,-.166,-.4428,-.1665,-.4423,-.1665,-.4423,-.179,-.4176,-.179,-.4176,-.1844,-.3894,-.1844,-.3894,-.1834,-.3601,-.1834,-.3601,-.1766,-.3324,-.1766,-.3324,-.1729,-.3239,-.1729,-.3239,-.1671,-.3114,-.1671,-.3114,-.1609,-.2992,-.1609,-.2992,-.1561,-.2914,-.1561,-.2914,-.1561,-.2917,-.1561,-.2917,-.1562,-.2922,-.1562,-.2922,-.1563,-.2927,-.1563,-.2927,-.1563,-.2929,.3987,-.1394,.3983,-.1432,.3983,-.1432,.3984,-.1458,.3984,-.1458,.3992,-.1466,.3992,-.1466,.4009,-.1446,.4009,-.1446,.4013,-.1466,.4013,-.1466,.4018,-.151,.4018,-.151,.4023,-.1559,.4023,-.1559,.4028,-.1591,.4028,-.1591,.4038,-.1601,.4038,-.1601,.4045,-.1583,.4045,-.1583,.405,-.1552,.405,-.1552,.4053,-.1519,.4053,-.1519,.4054,-.1501,.4054,-.1501,.4056,-.1477,.4056,-.1477,.4059,-.1452,.4059,-.1452,.4063,-.1436,.4063,-.1436,.4072,-.144,.4072,-.144,.4079,-.145,.4079,-.145,.4087,-.1458,.4087,-.1458,.4096,-.146,.4096,-.146,.4098,-.1446,.4098,-.1446,.4097,-.1424,.4097,-.1424,.4097,-.1401,.4097,-.1401,.4099,-.1387,.4099,-.1387,.4105,-.1393,.4105,-.1393,.4109,-.14,.4109,-.14,.4112,-.1408,.4112,-.1408,.4115,-.1415,.4115,-.1415,.4131,-.1481,.4131,-.1481,.4144,-.1566,.4144,-.1566,.4149,-.1652,.4149,-.1652,.4136,-.1715,.4136,-.1715,.4128,-.1691,.4128,-.1691,.4121,-.1634,.4121,-.1634,.4115,-.1573,.4115,-.1573,.411,-.1541,.411,-.1541,.4104,-.1545,.4104,-.1545,.4102,-.1553,.4102,-.1553,.4101,-.1562,.4101,-.1562,.41,-.1571,.41,-.1571,.4093,-.1621,.4093,-.1621,.4086,-.1671,.4086,-.1671,.4081,-.1721,.4081,-.1721,.408,-.1771,.408,-.1771,.4097,-.1849,.4097,-.1849,.4129,-.1924,.4129,-.1924,.4176,-.1988,.4176,-.1988,.4238,-.2034,.4238,-.2034,.4255,-.2041,.4255,-.2041,.4278,-.2051,.4278,-.2051,.4302,-.2061,.4302,-.2061,.4316,-.207,.4316,-.207,.4202,-.205,.4202,-.205,.4113,-.1974,.4113,-.1974,.4053,-.1863,.4053,-.1863,.4026,-.1737,.4026,-.1737,.4023,-.1679,.4023,-.1679,.4017,-.1629,.4017,-.1629,.4006,-.1606,.4006,-.1606,.3992,-.163,.3992,-.163,.3976,-.1712,.3976,-.1712,.3967,-.1797,.3967,-.1797,.3969,-.188,.3969,-.188,.3988,-.196,.3988,-.196,.3997,-.198,.3997,-.198,.4012,-.201,.4012,-.201,.4025,-.204,.4025,-.204,.4032,-.2061,.4032,-.2061,.4014,-.2047,.4014,-.2047,.3996,-.2022,.3996,-.2022,.398,-.1994,.398,-.1994,.3969,-.1973,.3969,-.1973,.3933,-.1824,.3933,-.1824,.3925,-.1668,.3925,-.1668,.3943,-.1513,.3943,-.1513,.3983,-.1363,.3983,-.1363,.3987,-.136,.3987,-.136,.3988,-.1372,.3988,-.1372,.3988,-.1387,.3988,-.1387,.3987,-.1394,-.0446,-.2703,-.0391,-.292,-.0391,-.292,-.0292,-.3124,-.0292,-.3124,-.0157,-.3309,-.0157,-.3309,4e-4,-.3466,4e-4,-.3466,.0089,-.3527,.0089,-.3527,.0173,-.3589,.0173,-.3589,.0256,-.3654,.0256,-.3654,.0334,-.3722,.0334,-.3722,.0343,-.3732,.0343,-.3732,.0352,-.3742,.0352,-.3742,.0356,-.3751,.0356,-.3751,.0352,-.3759,.0352,-.3759,.0285,-.3724,.0285,-.3724,.0193,-.3659,.0193,-.3659,.0103,-.359,.0103,-.359,.0042,-.3543,.0042,-.3543,.0019,-.353,.0019,-.353,-.0019,-.3511,-.0019,-.3511,-.0055,-.3492,-.0055,-.3492,-.0078,-.3477,-.0078,-.3477,-.0068,-.3479,-.0068,-.3479,-.0058,-.3483,-.0058,-.3483,-.0049,-.3485,-.0049,-.3485,-.0043,-.3481,-.0043,-.3481,-.0067,-.3457,-.0067,-.3457,-.0106,-.3423,-.0106,-.3423,-.0146,-.3388,-.0146,-.3388,-.0172,-.3366,-.0172,-.3366,-.0251,-.3262,-.0251,-.3262,-.0314,-.3147,-.0314,-.3147,-.0368,-.3026,-.0368,-.3026,-.0417,-.2904,-.0417,-.2904,-.0414,-.2954,-.0414,-.2954,-.0398,-.3028,-.0398,-.3028,-.0378,-.3101,-.0378,-.3101,-.0367,-.3152,-.0367,-.3152,-.0378,-.314,-.0378,-.314,-.0388,-.3121,-.0388,-.3121,-.0397,-.31,-.0397,-.31,-.0403,-.3084,-.0403,-.3084,-.0429,-.2977,-.0429,-.2977,-.0458,-.2827,-.0458,-.2827,-.0475,-.2677,-.0475,-.2677,-.047,-.2569,-.047,-.2569,-.0452,-.259,-.0452,-.259,-.0447,-.2627,-.0447,-.2627,-.0447,-.2669,-.0447,-.2669,-.0446,-.2703,-.0899,-.2479,-.0918,-.2562,-.0918,-.2562,-.0932,-.2647,-.0932,-.2647,-.0941,-.2731,-.0941,-.2731,-.0942,-.2816,-.0942,-.2816,-.0929,-.2893,-.0929,-.2893,-.0911,-.2969,-.0911,-.2969,-.0892,-.3045,-.0892,-.3045,-.0876,-.3121,-.0876,-.3121,-.0876,-.314,-.0876,-.314,-.0881,-.3146,-.0881,-.3146,-.089,-.3142,-.089,-.3142,-.0903,-.3128,-.0903,-.3128,-.0956,-.2994,-.0956,-.2994,-.098,-.2847,-.098,-.2847,-.0977,-.2697,-.0977,-.2697,-.0948,-.2551,-.0948,-.2551,-.0933,-.2509,-.0933,-.2509,-.0918,-.2468,-.0918,-.2468,-.0903,-.2426,-.0903,-.2426,-.0892,-.2383,-.0892,-.2383,-.0882,-.2359,-.0882,-.2359,-.0886,-.2396,-.0886,-.2396,-.0895,-.2451,-.0895,-.2451,-.0899,-.2479,-.1567,-.253,-.163,-.2714,-.163,-.2714,-.1712,-.2892,-.1712,-.2892,-.1797,-.307,-.1797,-.307,-.1868,-.3252,-.1868,-.3252,-.1888,-.3422,-.1888,-.3422,-.1888,-.3594,-.1888,-.3594,-.1888,-.3767,-.1888,-.3767,-.1904,-.3938,-.1904,-.3938,-.1909,-.3929,-.1909,-.3929,-.1912,-.3918,-.1912,-.3918,-.1914,-.3908,-.1914,-.3908,-.1915,-.3897,-.1915,-.3897,-.1936,-.3694,-.1936,-.3694,-.1942,-.3488,-.1942,-.3488,-.1923,-.3286,-.1923,-.3286,-.1868,-.3092,-.1868,-.3092,-.1791,-.2947,-.1791,-.2947,-.1707,-.2805,-.1707,-.2805,-.163,-.2661,-.163,-.2661,-.1576,-.2509,-.1576,-.2509,-.1574,-.2502,-.1574,-.2502,-.1572,-.2493,-.1572,-.2493,-.1568,-.2485,-.1568,-.2485,-.1564,-.248,-.1564,-.248,-.1563,-.2491,-.1563,-.2491,-.1565,-.2508,-.1565,-.2508,-.1566,-.2524,-.1566,-.2524,-.1567,-.253,.268,-.1258,.2698,-.1257,.2698,-.1257,.2704,-.1258,.2704,-.1258,.27,-.1263,.27,-.1263,.2686,-.1275,.2686,-.1275,.2701,-.1275,.2701,-.1275,.2722,-.1272,.2722,-.1272,.2742,-.1267,.2742,-.1267,.2757,-.1263,.2757,-.1263,.2798,-.1257,.2798,-.1257,.284,-.1253,.284,-.1253,.2882,-.1251,.2882,-.1251,.2924,-.1253,.2924,-.1253,.302,-.1266,.302,-.1266,.3172,-.1281,.3172,-.1281,.3325,-.1295,.3325,-.1295,.3422,-.1302,.3422,-.1302,.3478,-.1295,.3478,-.1295,.3533,-.1281,.3533,-.1281,.3587,-.1263,.3587,-.1263,.364,-.1244,.364,-.1244,.3656,-.1238,.3656,-.1238,.3672,-.1232,.3672,-.1232,.3687,-.123,.3687,-.123,.3696,-.1237,.3696,-.1237,.3686,-.1246,.3686,-.1246,.3674,-.1253,.3674,-.1253,.366,-.1257,.366,-.1257,.3646,-.1261,.3646,-.1261,.3605,-.128,.3605,-.128,.3564,-.1301,.3564,-.1301,.3525,-.1324,.3525,-.1324,.3487,-.135,.3487,-.135,.3469,-.1365,.3469,-.1365,.345,-.1378,.345,-.1378,.3437,-.1382,.3437,-.1382,.3434,-.137,.3434,-.137,.3446,-.1348,.3446,-.1348,.3456,-.133,.3456,-.133,.3456,-.1319,.3456,-.1319,.3439,-.1317,.3439,-.1317,.3316,-.1319,.3316,-.1319,.3191,-.1318,.3191,-.1318,.3068,-.1325,.3068,-.1325,.295,-.1354,.295,-.1354,.2902,-.1385,.2902,-.1385,.2859,-.142,.2859,-.142,.2832,-.1438,.2832,-.1438,.2833,-.1417,.2833,-.1417,.285,-.1392,.285,-.1392,.2871,-.1369,.2871,-.1369,.2894,-.1348,.2894,-.1348,.2919,-.133,.2919,-.133,.2932,-.1323,.2932,-.1323,.2949,-.1315,.2949,-.1315,.2965,-.1305,.2965,-.1305,.2974,-.1295,.2974,-.1295,.2938,-.1291,.2938,-.1291,.2892,-.1301,.2892,-.1301,.2845,-.1316,.2845,-.1316,.2809,-.133,.2809,-.133,.2768,-.1356,.2768,-.1356,.2731,-.1387,.2731,-.1387,.2697,-.1421,.2697,-.1421,.2666,-.1458,.2666,-.1458,.2654,-.1475,.2654,-.1475,.2636,-.1501,.2636,-.1501,.2618,-.1526,.2618,-.1526,.2606,-.1542,.2606,-.1542,.2614,-.1514,.2614,-.1514,.2632,-.1472,.2632,-.1472,.265,-.1431,.265,-.1431,.2657,-.1403,.2657,-.1403,.2671,-.1377,.2671,-.1377,.2699,-.1343,.2699,-.1343,.2729,-.1311,.2729,-.1311,.2751,-.1288,.2751,-.1288,.2692,-.1313,.2692,-.1313,.2635,-.1341,.2635,-.1341,.258,-.1374,.258,-.1374,.2529,-.1412,.2529,-.1412,.251,-.143,.251,-.143,.2492,-.1446,.2492,-.1446,.248,-.1451,.248,-.1451,.248,-.1439,.248,-.1439,.2512,-.1393,.2512,-.1393,.2553,-.1353,.2553,-.1353,.2598,-.1317,.2598,-.1317,.2645,-.1284,.2645,-.1284,.2578,-.1304,.2578,-.1304,.2513,-.1329,.2513,-.1329,.245,-.1359,.245,-.1359,.239,-.1394,.239,-.1394,.2384,-.1399,.2384,-.1399,.2375,-.1406,.2375,-.1406,.2366,-.1413,.2366,-.1413,.236,-.1417,.236,-.1417,.2403,-.1352,.2403,-.1352,.2485,-.1305,.2485,-.1305,.2582,-.1275,.2582,-.1275,.2671,-.1259,.2671,-.1259,.2673,-.1258,.2673,-.1258,.2676,-.1258,.2676,-.1258,.2679,-.1258,.2401,-.1271,.2434,-.1266,.2434,-.1266,.2466,-.126,.2466,-.126,.2499,-.1255,.2499,-.1255,.2531,-.125,.2531,-.125,.2413,-.1283,.2413,-.1283,.2241,-.1332,.2241,-.1332,.2071,-.1387,.2071,-.1387,.1962,-.1438,.1962,-.1438,.19,-.1512,.19,-.1512,.1854,-.1598,.1854,-.1598,.182,-.1692,.182,-.1692,.1797,-.1787,.1797,-.1787,.1823,-.1901,.1823,-.1901,.185,-.2015,.185,-.2015,.188,-.2128,.188,-.2128,.1915,-.2239,.1915,-.2239,.1968,-.2345,.1968,-.2345,.2029,-.2446,.2029,-.2446,.2091,-.2546,.2091,-.2546,.2147,-.265,.2147,-.265,.2234,-.2746,.2234,-.2746,.234,-.2825,.234,-.2825,.2458,-.2883,.2458,-.2883,.2583,-.292,.2583,-.292,.2606,-.2921,.2606,-.2921,.2629,-.2921,.2629,-.2921,.2644,-.2923,.2644,-.2923,.2642,-.2932,.2642,-.2932,.2571,-.2939,.2571,-.2939,.2499,-.2935,.2499,-.2935,.2428,-.2921,.2428,-.2921,.2359,-.29,.2359,-.29,.2349,-.2895,.2349,-.2895,.2339,-.2889,.2339,-.2889,.2333,-.2888,.2333,-.2888,.2334,-.2892,.2334,-.2892,.2387,-.2928,.2387,-.2928,.2442,-.296,.2442,-.296,.2499,-.2988,.2499,-.2988,.2557,-.3013,.2557,-.3013,.264,-.3034,.264,-.3034,.2724,-.3052,.2724,-.3052,.2808,-.307,.2808,-.307,.2891,-.3091,.2891,-.3091,.2895,-.3093,.2895,-.3093,.2899,-.3094,.2899,-.3094,.2902,-.3097,.2902,-.3097,.2905,-.31,.2905,-.31,.2828,-.31,.2828,-.31,.2718,-.3088,.2718,-.3088,.261,-.307,.261,-.307,.2534,-.3052,.2534,-.3052,.2437,-.3001,.2437,-.3001,.2348,-.2935,.2348,-.2935,.2266,-.286,.2266,-.286,.2191,-.2778,.2191,-.2778,.2132,-.2696,.2132,-.2696,.2079,-.261,.2079,-.261,.2028,-.2522,.2028,-.2522,.1977,-.2435,.1977,-.2435,.1926,-.234,.1926,-.234,.1882,-.2241,.1882,-.2241,.1845,-.214,.1845,-.214,.1816,-.2036,.1816,-.2036,.1811,-.2004,.1811,-.2004,.1802,-.1955,.1802,-.1955,.1793,-.1906,.1793,-.1906,.1786,-.1875,.1786,-.1875,.1782,-.1874,.1782,-.1874,.1781,-.1878,.1781,-.1878,.178,-.1884,.178,-.1884,.1779,-.189,.1779,-.189,.1769,-.2011,.1769,-.2011,.1765,-.2132,.1765,-.2132,.1768,-.2253,.1768,-.2253,.1779,-.2373,.1779,-.2373,.1805,-.2506,.1805,-.2506,.1834,-.2638,.1834,-.2638,.1859,-.277,.1859,-.277,.187,-.2904,.187,-.2904,.1863,-.2972,.1863,-.2972,.185,-.304,.185,-.304,.1832,-.3106,.1832,-.3106,.1807,-.3169,.1807,-.3169,.1804,-.3118,.1804,-.3118,.1815,-.3041,.1815,-.3041,.1829,-.2964,.1829,-.2964,.1838,-.291,.1838,-.291,.1824,-.2774,.1824,-.2774,.1794,-.2641,.1794,-.2641,.1758,-.2507,.1758,-.2507,.1729,-.2373,.1729,-.2373,.1725,-.2204,.1725,-.2204,.1738,-.1962,.1738,-.1962,.1763,-.1721,.1763,-.1721,.1795,-.1556,.1795,-.1556,.1803,-.1538,.1803,-.1538,.1812,-.1522,.1812,-.1522,.1819,-.1515,.1819,-.1515,.1823,-.1522,.1823,-.1522,.182,-.1534,.182,-.1534,.1815,-.1547,.1815,-.1547,.1814,-.1558,.1814,-.1558,.1819,-.1564,.1819,-.1564,.1839,-.1539,.1839,-.1539,.1866,-.1497,.1866,-.1497,.1892,-.1454,.1892,-.1454,.191,-.1426,.191,-.1426,.2005,-.1377,.2005,-.1377,.2147,-.1331,.2147,-.1331,.2294,-.1293,.2294,-.1293,.2401,-.1271,-.0584,-.2078,-.0589,-.2244,-.0589,-.2244,-.0616,-.2411,-.0616,-.2411,-.0664,-.2573,-.0664,-.2573,-.0735,-.2725,-.0735,-.2725,-.0734,-.266,-.0734,-.266,-.071,-.257,-.071,-.257,-.0679,-.248,-.0679,-.248,-.0656,-.2414,-.0656,-.2414,-.0632,-.2314,-.0632,-.2314,-.0609,-.2204,-.0609,-.2204,-.0591,-.2115,-.0591,-.2115,-.0584,-.2078,.0696,-.1774,.0786,-.1954,.0786,-.1954,.0905,-.2118,.0905,-.2118,.1048,-.2263,.1048,-.2263,.1209,-.2383,.1209,-.2383,.126,-.2407,.126,-.2407,.1337,-.2444,.1337,-.2444,.1414,-.2483,.1414,-.2483,.1462,-.2511,.1462,-.2511,.1374,-.2477,.1374,-.2477,.1254,-.2414,.1254,-.2414,.1137,-.2345,.1137,-.2345,.1059,-.2292,.1059,-.2292,.1043,-.2279,.1043,-.2279,.1019,-.226,.1019,-.226,.0995,-.2242,.0995,-.2242,.0977,-.2232,.0977,-.2236,.1023,-.2293,.1023,-.2293,.1101,-.2379,.1101,-.2379,.1179,-.2463,.1179,-.2463,.1228,-.2518,.1228,-.2518,.1256,-.2568,.1256,-.2568,.1278,-.2622,.1278,-.2622,.1296,-.2677,.1296,-.2677,.1312,-.2733,.1312,-.2733,.1272,-.28,.1272,-.28,.1223,-.2863,.1223,-.2863,.1165,-.2914,.1165,-.2914,.1096,-.2944,.1096,-.2944,.1112,-.2928,.1112,-.2928,.1138,-.2908,.1138,-.2908,.1167,-.2891,.1167,-.2891,.1187,-.2878,.1187,-.2878,.122,-.2846,.122,-.2846,.125,-.281,.125,-.281,.1272,-.277,.1272,-.277,.1286,-.2728,.1286,-.2728,.1278,-.2668,.1278,-.2668,.1256,-.2612,.1256,-.2612,.1225,-.2558,.1225,-.2558,.1191,-.2507,.1191,-.2507,.1066,-.235,.1066,-.235,.0937,-.2195,.0937,-.2195,.0814,-.2036,.0814,-.2036,.0708,-.1867,.0708,-.1867,.0696,-.185,.0696,-.185,.0682,-.1827,.0682,-.1827,.0669,-.1803,.0669,-.1803,.0665,-.1784,.0665,-.1784,.0664,-.175,.0664,-.175,.0654,-.1716,.0654,-.1716,.0642,-.1683,.0642,-.1683,.0637,-.1649,.0637,-.1649,.0651,-.1672,.0651,-.1672,.0669,-.171,.0669,-.171,.0685,-.1748,.0685,-.1748,.0696,-.1774,-.064,-.2059,-.0652,-.2156,-.0652,-.2156,-.0669,-.2252,-.0669,-.2252,-.0689,-.2347,-.0689,-.2347,-.0713,-.2442,-.0713,-.2442,-.0744,-.2544,-.0744,-.2544,-.0773,-.2647,-.0773,-.2647,-.0795,-.2751,-.0795,-.2751,-.0805,-.2856,-.0805,-.2856,-.0779,-.302,-.0779,-.302,-.0727,-.3227,-.0727,-.3227,-.0653,-.3423,-.0653,-.3423,-.0563,-.3552,-.0563,-.3552,-.0558,-.3557,-.0558,-.3557,-.0555,-.3561,-.0555,-.3561,-.0555,-.3565,-.0555,-.3565,-.0559,-.3568,-.0559,-.3568,-.0646,-.3468,-.0646,-.3468,-.0726,-.3307,-.0726,-.3307,-.0791,-.3133,-.0791,-.3133,-.0834,-.2998,-.0834,-.2998,-.0855,-.2831,-.0855,-.2831,-.085,-.266,-.085,-.266,-.0815,-.2493,-.0815,-.2493,-.0747,-.2339,-.0747,-.2339,-.0757,-.2402,-.0757,-.2402,-.078,-.2501,-.078,-.2501,-.0801,-.2601,-.0801,-.2601,-.081,-.2664,-.081,-.2664,-.0775,-.2558,-.0775,-.2558,-.0735,-.2395,-.0735,-.2395,-.0701,-.223,-.0701,-.223,-.068,-.212,-.068,-.212,-.0679,-.2097,-.0679,-.2097,-.0676,-.2067,-.0676,-.2067,-.067,-.2037,-.067,-.2037,-.0662,-.2017,-.0662,-.2017,-.0655,-.2013,-.0655,-.2013,-.0658,-.2004,-.0658,-.2004,-.0665,-.1992,-.0665,-.1992,-.067,-.1979,-.067,-.1979,-.0664,-.1982,-.0664,-.1982,-.0659,-.1985,-.0659,-.1985,-.0654,-.1989,-.0654,-.1989,-.0648,-.1991,-.0648,-.1991,-.0651,-.197,-.0651,-.197,-.0651,-.1948,-.0651,-.1948,-.0651,-.1926,-.0651,-.1926,-.0653,-.1905,-.0653,-.1905,-.064,-.1934,-.064,-.1934,-.0636,-.1978,-.0636,-.1978,-.0638,-.2023,-.0638,-.2023,-.064,-.2059,-.1755,-.2308,-.1789,-.2392,-.1789,-.2392,-.1832,-.2517,-.1832,-.2517,-.1878,-.2639,-.1878,-.2639,-.1924,-.2712,-.1924,-.2712,-.1924,-.2584,-.1924,-.2584,-.1863,-.2408,-.1863,-.2408,-.1766,-.2241,-.1766,-.2241,-.166,-.2139,-.166,-.2139,-.1675,-.217,-.1675,-.217,-.1708,-.2228,-.1708,-.2228,-.174,-.2284,-.174,-.2284,-.1755,-.2308,-.1052,-.1858,-.1149,-.2059,-.1149,-.2059,-.1205,-.2279,-.1205,-.2279,-.1213,-.2504,-.1213,-.2504,-.1167,-.2716,-.1167,-.2716,-.1157,-.2728,-.1157,-.2728,-.1152,-.2725,-.1152,-.2725,-.115,-.2711,-.115,-.2711,-.115,-.269,-.115,-.269,-.1137,-.2631,-.1137,-.2631,-.1115,-.2573,-.1115,-.2573,-.1088,-.2518,-.1088,-.2518,-.1058,-.2463,-.1058,-.2463,-.0977,-.2325,-.0977,-.2325,-.0901,-.2184,-.0901,-.2184,-.0835,-.2039,-.0835,-.2039,-.0781,-.189,-.0781,-.189,-.077,-.1851,-.077,-.1851,-.0754,-.1792,-.0754,-.1792,-.0736,-.1732,-.0736,-.1732,-.0723,-.1695,-.0723,-.1695,-.0727,-.1789,-.0727,-.1789,-.0751,-.1922,-.0751,-.1922,-.0782,-.2055,-.0782,-.2055,-.0809,-.2148,-.0809,-.2148,-.0877,-.2285,-.0877,-.2285,-.0956,-.2417,-.0956,-.2417,-.1028,-.2552,-.1028,-.2552,-.1076,-.2694,-.1076,-.2694,-.1074,-.2765,-.1074,-.2765,-.1065,-.2835,-.1065,-.2835,-.1051,-.2905,-.1051,-.2905,-.1038,-.2975,-.1038,-.2975,-.1037,-.2982,-.1037,-.2982,-.1036,-.2989,-.1036,-.2989,-.1037,-.2994,-.1037,-.2994,-.1042,-.2994,-.1042,-.2994,-.1076,-.2928,-.1076,-.2928,-.1098,-.2855,-.1098,-.2855,-.1107,-.2778,-.1107,-.2778,-.1104,-.2703,-.1104,-.2703,-.11,-.2689,-.11,-.2689,-.1096,-.2676,-.1096,-.2676,-.1093,-.2662,-.1093,-.2662,-.1093,-.2649,-.1093,-.2649,-.1111,-.2675,-.1111,-.2675,-.1124,-.2713,-.1124,-.2713,-.1131,-.2754,-.1131,-.2754,-.1132,-.2788,-.1132,-.2788,-.111,-.2907,-.111,-.2907,-.1069,-.3021,-.1069,-.3021,-.1017,-.3132,-.1017,-.3132,-.096,-.3241,-.096,-.3241,-.0867,-.341,-.0867,-.341,-.0794,-.359,-.0794,-.359,-.0779,-.3758,-.0779,-.3758,-.0866,-.389,-.0866,-.389,-.0883,-.3893,-.0883,-.3893,-.088,-.3883,-.088,-.3883,-.0866,-.3866,-.0866,-.3866,-.0846,-.3844,-.0846,-.3844,-.0808,-.3736,-.0808,-.3736,-.0826,-.3604,-.0826,-.3604,-.0877,-.3471,-.0877,-.3471,-.0937,-.3356,-.0937,-.3356,-.1061,-.3139,-.1061,-.3139,-.1162,-.2909,-.1162,-.2909,-.1237,-.2669,-.1237,-.2669,-.1281,-.2423,-.1281,-.2423,-.1272,-.2302,-.1272,-.2302,-.125,-.2181,-.125,-.2181,-.1213,-.2064,-.1213,-.2064,-.1163,-.1953,-.1163,-.1953,-.1128,-.1902,-.1128,-.1902,-.1074,-.1832,-.1074,-.1832,-.1018,-.1764,-.1018,-.1764,-.0974,-.1722,-.0974,-.1722,-.0988,-.1749,-.0988,-.1749,-.1012,-.1791,-.1012,-.1791,-.1037,-.1832,-.1037,-.1832,-.1052,-.1858,-.0473,-.1719,-.0463,-.188,-.0463,-.188,-.0455,-.2041,-.0455,-.2041,-.0454,-.2202,-.0454,-.2202,-.0464,-.2363,-.0464,-.2363,-.0484,-.2449,-.0484,-.2449,-.0509,-.2534,-.0509,-.2534,-.0536,-.2619,-.0536,-.2619,-.0558,-.2705,-.0558,-.2705,-.0563,-.2898,-.0563,-.2898,-.0528,-.3093,-.0528,-.3093,-.045,-.327,-.045,-.327,-.0327,-.3408,-.0327,-.3408,-.0245,-.3453,-.0245,-.3453,-.0118,-.3522,-.0118,-.3522,6e-4,-.3593,6e-4,-.3593,.0083,-.3645,.0083,-.3645,6e-4,-.363,6e-4,-.363,-.0097,-.3586,-.0097,-.3586,-.0198,-.3535,-.0198,-.3535,-.027,-.3496,-.027,-.3496,-.0407,-.3379,-.0407,-.3379,-.0507,-.322,-.0507,-.322,-.0569,-.304,-.0569,-.304,-.0593,-.2855,-.0593,-.2855,-.0591,-.2829,-.0591,-.2829,-.0589,-.279,-.0589,-.279,-.0587,-.275,-.0587,-.275,-.0587,-.2725,-.0587,-.2725,-.0604,-.2739,-.0604,-.2739,-.0612,-.2767,-.0612,-.2767,-.0615,-.28,-.0615,-.28,-.0618,-.2827,-.0618,-.2827,-.0612,-.303,-.0612,-.303,-.0543,-.3228,-.0543,-.3228,-.0425,-.3405,-.0425,-.3405,-.0276,-.3547,-.0276,-.3547,-.0229,-.3577,-.0229,-.3577,-.0159,-.3622,-.0159,-.3622,-.0091,-.3668,-.0091,-.3668,-.005,-.3704,-.005,-.3704,-.0109,-.3686,-.0109,-.3686,-.0186,-.3643,-.0186,-.3643,-.0261,-.3594,-.0261,-.3594,-.0315,-.3558,-.0315,-.3558,-.0506,-.3385,-.0506,-.3385,-.0626,-.3181,-.0626,-.3181,-.0674,-.2955,-.0674,-.2955,-.0646,-.2711,-.0646,-.2711,-.063,-.2653,-.063,-.2653,-.0608,-.2569,-.0608,-.2569,-.0583,-.2487,-.0583,-.2487,-.0557,-.2435,-.0557,-.2435,-.0557,-.2454,-.0557,-.2454,-.0563,-.2486,-.0563,-.2486,-.0568,-.2517,-.0568,-.2517,-.0569,-.2537,-.0569,-.2537,-.0551,-.2509,-.0551,-.2509,-.0536,-.2466,-.0536,-.2466,-.0525,-.242,-.0525,-.242,-.0517,-.2385,-.0517,-.2385,-.0499,-.2233,-.0499,-.2233,-.049,-.208,-.049,-.208,-.0487,-.1927,-.0487,-.1927,-.0489,-.1774,-.0489,-.1774,-.0492,-.1732,-.0492,-.1732,-.0495,-.1671,-.0495,-.1671,-.0495,-.1611,-.0495,-.1611,-.049,-.157,-.049,-.157,-.0485,-.1595,-.0485,-.1595,-.0479,-.1646,-.0479,-.1646,-.0475,-.1697,-.0475,-.1697,-.0473,-.1719,-.0854,-.1296,-.0908,-.141,-.0908,-.141,-.0969,-.152,-.0969,-.152,-.1036,-.1627,-.1036,-.1627,-.1105,-.1733,-.1105,-.1733,-.112,-.1753,-.112,-.1753,-.1125,-.1754,-.1125,-.1754,-.1126,-.1738,-.1126,-.1738,-.1131,-.1708,-.1131,-.1708,-.1081,-.1619,-.1081,-.1619,-.0987,-.148,-.0987,-.148,-.0895,-.1352,-.0895,-.1352,-.0854,-.1296,.2939,-.0197,.2978,-.0196,.2978,-.0196,.3016,-.0194,.3016,-.0194,.3055,-.019,.3055,-.019,.3093,-.0183,.3093,-.0183,.3164,-.0182,.3164,-.0182,.3236,-.0194,.3236,-.0194,.3304,-.0219,.3304,-.0219,.3366,-.0254,.3366,-.0254,.3376,-.0267,.3376,-.0267,.3387,-.0282,.3387,-.0282,.3399,-.0296,.3399,-.0296,.3413,-.0303,.3413,-.0303,.3421,-.0301,.3421,-.0301,.3431,-.0304,.3431,-.0304,.344,-.031,.344,-.031,.3448,-.0317,.3448,-.0317,.3473,-.0335,.3473,-.0335,.3499,-.0352,.3499,-.0352,.3527,-.0366,.3527,-.0366,.3556,-.0376,.3556,-.0376,.3579,-.0386,.3579,-.0386,.3607,-.0407,.3607,-.0407,.3633,-.0432,.3633,-.0432,.3652,-.0452,.3652,-.0452,.3571,-.0408,.3571,-.0408,.3447,-.0341,.3447,-.0341,.3322,-.0277,.3322,-.0277,.3238,-.024,.3238,-.024,.314,-.0226,.314,-.0226,.3042,-.0221,.3042,-.0221,.2943,-.0218,.2943,-.0218,.2845,-.021,.2845,-.021,.2839,-.0208,.2839,-.0208,.2829,-.0206,.2829,-.0206,.282,-.0203,.282,-.0203,.2814,-.0201,.2814,-.0201,.2839,-.0199,.2839,-.0199,.2877,-.0198,.2877,-.0198,.2914,-.0197,.2914,-.0197,.2939,-.0197,-.1816,-.1402,-.169,-.1411,-.169,-.1411,-.1563,-.14,-.1563,-.14,-.1438,-.1372,-.1438,-.1372,-.1318,-.1329,-.1318,-.1329,-.1297,-.1317,-.1297,-.1317,-.1269,-.1301,-.1269,-.1301,-.1241,-.1289,-.1241,-.1289,-.1219,-.1287,-.1219,-.1287,-.1219,-.1283,-.1219,-.1283,-.1221,-.1279,-.1221,-.1279,-.1225,-.1275,-.1225,-.1275,-.1227,-.1271,-.1227,-.1271,-.1223,-.1268,-.1223,-.1268,-.1217,-.1268,-.1217,-.1268,-.121,-.1268,-.121,-.1268,-.1204,-.1269,-.1204,-.1269,-.1186,-.1264,-.1186,-.1264,-.117,-.1257,-.117,-.1257,-.1161,-.1247,-.1161,-.1247,-.1164,-.1235,-.1164,-.1235,-.1161,-.1233,-.1161,-.1233,-.1158,-.1232,-.1158,-.1232,-.1155,-.1231,-.1155,-.1231,-.1151,-.1231,-.1151,-.1231,-.1096,-.1201,-.1096,-.1201,-.1011,-.1146,-.1011,-.1146,-.0926,-.1091,-.0926,-.1091,-.0871,-.1062,-.0871,-.1062,-.0897,-.1097,-.0897,-.1097,-.0941,-.1142,-.0941,-.1142,-.0989,-.1185,-.0989,-.1185,-.1024,-.1214,-.1024,-.1214,-.1173,-.134,-.1173,-.134,-.1313,-.1479,-.1313,-.1479,-.1431,-.1634,-.1431,-.1634,-.1513,-.1806,-.1513,-.1806,-.1539,-.1937,-.1539,-.1937,-.1553,-.2069,-.1553,-.2069,-.1554,-.2202,-.1554,-.2202,-.1536,-.2332,-.1536,-.2332,-.1513,-.2388,-.1513,-.2388,-.1475,-.2463,-.1475,-.2463,-.1433,-.2536,-.1433,-.2536,-.1396,-.2583,-.1396,-.2583,-.1392,-.2572,-.1392,-.2572,-.1393,-.2557,-.1393,-.2557,-.1395,-.2542,-.1395,-.2542,-.1398,-.2529,-.1398,-.2529,-.1413,-.2451,-.1413,-.2451,-.1427,-.2373,-.1427,-.2373,-.1438,-.2294,-.1438,-.2294,-.1445,-.2215,-.1445,-.2215,-.1443,-.2195,-.1443,-.2195,-.144,-.2174,-.144,-.2174,-.1442,-.216,-.1442,-.216,-.1452,-.2159,-.1452,-.2159,-.1457,-.2184,-.1457,-.2184,-.1459,-.2223,-.1459,-.2223,-.146,-.2262,-.146,-.2262,-.1462,-.2288,-.1462,-.2288,-.1472,-.2248,-.1472,-.2248,-.1474,-.2194,-.1474,-.2194,-.147,-.214,-.147,-.214,-.146,-.2098,-.146,-.2098,-.1452,-.2094,-.1452,-.2094,-.1451,-.2089,-.1451,-.2089,-.1452,-.2083,-.1452,-.2083,-.1457,-.2075,-.1457,-.2075,-.1461,-.2053,-.1461,-.2053,-.146,-.2032,-.146,-.2032,-.1454,-.2016,-.1454,-.2016,-.1437,-.201,-.1437,-.201,-.1437,-.1999,-.1437,-.1999,-.1443,-.1986,-.1443,-.1986,-.1447,-.1976,-.1447,-.1976,-.1443,-.1971,-.1443,-.1971,-.1431,-.195,-.1431,-.195,-.1421,-.1917,-.1421,-.1917,-.1412,-.1883,-.1412,-.1883,-.1406,-.1859,-.1406,-.1859,-.137,-.1773,-.137,-.1773,-.1323,-.169,-.1323,-.169,-.1268,-.1613,-.1268,-.1613,-.1206,-.1541,-.1206,-.1541,-.1123,-.1441,-.1123,-.1441,-.0999,-.1287,-.0999,-.1287,-.0872,-.1137,-.0872,-.1137,-.0781,-.1046,-.078,-.1051,-.0863,-.1199,-.0863,-.1199,-.0963,-.1338,-.0963,-.1338,-.1076,-.1468,-.1076,-.1468,-.1196,-.1591,-.1196,-.1591,-.1233,-.1638,-.1233,-.1638,-.1268,-.1687,-.1268,-.1687,-.1299,-.1738,-.1299,-.1738,-.1327,-.1791,-.1327,-.1791,-.1363,-.1917,-.1363,-.1917,-.1384,-.2047,-.1384,-.2047,-.139,-.2179,-.139,-.2179,-.1384,-.231,-.1384,-.231,-.135,-.2492,-.135,-.2492,-.1306,-.2673,-.1306,-.2673,-.125,-.2851,-.125,-.2851,-.1182,-.3024,-.1182,-.3024,-.1177,-.3034,-.1177,-.3034,-.1172,-.3047,-.1172,-.3047,-.1169,-.3059,-.1169,-.3059,-.1171,-.3069,-.1171,-.3069,-.1211,-.3008,-.1211,-.3008,-.1255,-.2909,-.1255,-.2909,-.1296,-.2808,-.1296,-.2808,-.1325,-.2739,-.1325,-.2739,-.1328,-.2735,-.1328,-.2735,-.1331,-.2731,-.1331,-.2731,-.1335,-.2728,-.1335,-.2728,-.134,-.2726,-.134,-.2726,-.1344,-.2741,-.1344,-.2741,-.1343,-.2763,-.1343,-.2763,-.134,-.2785,-.134,-.2785,-.1336,-.2802,-.1336,-.2802,-.1321,-.2869,-.1321,-.2869,-.13,-.2935,-.13,-.2935,-.1275,-.2999,-.1275,-.2999,-.1242,-.3059,-.1242,-.3059,-.1217,-.3093,-.1217,-.3093,-.1189,-.3125,-.1189,-.3125,-.116,-.3156,-.116,-.3156,-.1131,-.3187,-.1131,-.3187,-.1144,-.318,-.1144,-.318,-.1167,-.3168,-.1167,-.3168,-.1189,-.3156,-.1189,-.3156,-.1203,-.3149,-.1203,-.3149,-.1158,-.3253,-.1158,-.3253,-.1111,-.3357,-.1111,-.3357,-.1057,-.3457,-.1057,-.3457,-.0991,-.3548,-.0991,-.3548,-.0977,-.356,-.0977,-.356,-.0956,-.358,-.0956,-.358,-.0935,-.3599,-.0935,-.3599,-.0922,-.3613,-.0922,-.3613,-.096,-.3601,-.096,-.3601,-.0998,-.3567,-.0998,-.3567,-.1032,-.3524,-.1032,-.3524,-.1059,-.3488,-.1059,-.3488,-.1128,-.3371,-.1128,-.3371,-.1225,-.3195,-.1225,-.3195,-.1317,-.3015,-.1317,-.3015,-.137,-.2892,-.137,-.2892,-.1381,-.2837,-.1381,-.2837,-.1389,-.2781,-.1389,-.2781,-.1398,-.2726,-.1398,-.2726,-.141,-.2671,-.141,-.2671,-.1452,-.2581,-.1452,-.2581,-.1501,-.2495,-.1501,-.2495,-.1547,-.2408,-.1547,-.2408,-.1581,-.2316,-.1581,-.2316,-.1601,-.2439,-.1601,-.2439,-.1643,-.256,-.1643,-.256,-.1705,-.2673,-.1705,-.2673,-.1782,-.2775,-.1782,-.2775,-.1844,-.284,-.1844,-.284,-.1904,-.2907,-.1904,-.2907,-.1961,-.2977,-.1961,-.2977,-.2012,-.3051,-.2012,-.3051,-.2021,-.3069,-.2021,-.3069,-.2034,-.3097,-.2034,-.3097,-.2048,-.3124,-.2048,-.3124,-.2059,-.3141,-.2059,-.3141,-.2056,-.3115,-.2056,-.3115,-.2052,-.3088,-.2052,-.3088,-.2045,-.3062,-.2045,-.3062,-.2037,-.3036,-.2037,-.3036,-.1971,-.2926,-.1971,-.2926,-.189,-.2824,-.189,-.2824,-.1805,-.2724,-.1805,-.2724,-.1728,-.262,-.1728,-.262,-.1697,-.2562,-.1697,-.2562,-.167,-.2503,-.167,-.2503,-.165,-.2441,-.165,-.2441,-.1636,-.2378,-.1636,-.2378,-.1635,-.2287,-.1635,-.2287,-.164,-.2195,-.164,-.2195,-.1644,-.2104,-.1644,-.2104,-.1642,-.2013,-.1642,-.2013,-.1603,-.1863,-.1603,-.1863,-.1542,-.1718,-.1542,-.1718,-.1463,-.1581,-.1463,-.1581,-.1371,-.1453,-.1371,-.1453,-.1358,-.1438,-.1358,-.1438,-.1344,-.1423,-.1344,-.1423,-.133,-.1408,-.133,-.1408,-.1318,-.1392,-.1318,-.1392,-.1352,-.1398,-.1352,-.1398,-.1402,-.1413,-.1402,-.1413,-.1452,-.1429,-.1452,-.1429,-.1486,-.1441,-.1486,-.1441,-.1557,-.1454,-.1557,-.1454,-.1628,-.1461,-.1628,-.1461,-.17,-.1461,-.17,-.1461,-.1771,-.1454,-.1771,-.1454,-.1827,-.1437,-.1827,-.1437,-.1897,-.141,-.1897,-.141,-.1963,-.1376,-.1963,-.1376,-.2002,-.1339,-.2002,-.1339,-.1991,-.1333,-.1991,-.1333,-.1976,-.134,-.1976,-.134,-.1959,-.1351,-.1959,-.1351,-.1944,-.1362,-.1944,-.1362,-.1913,-.1375,-.1913,-.1375,-.1881,-.1386,-.1881,-.1386,-.1849,-.1395,-.1849,-.1395,-.1816,-.1402,.348,.0131,.3487,.0106,.3487,.0106,.3501,.0084,.3501,.0084,.352,.0065,.352,.0065,.3541,.005,.3541,.005,.3557,.0043,.3557,.0043,.3573,.0034,.3573,.0034,.3582,.0026,.3582,.0026,.3577,.0019,.3577,.0019,.3562,.0024,.3562,.0024,.3547,.0032,.3547,.0032,.3534,.0035,.3534,.0035,.3527,.0029,.3527,.0029,.3548,.0013,.3548,.0013,.3574,4e-4,.3574,4e-4,.3602,-0,.3602,-0,.363,-4e-4,.363,-4e-4,.3634,4e-4,.3634,4e-4,.3625,9e-4,.3625,9e-4,.3611,.0012,.3611,.0012,.3595,.0013,.3595,.0013,.3591,.0016,.3591,.0016,.3589,.0021,.3589,.0021,.3589,.0026,.3589,.0026,.3592,.0031,.3592,.0031,.3617,.0027,.3617,.0027,.3652,.0011,.3652,.0011,.3689,-6e-4,.3689,-6e-4,.3714,-.0014,.3714,-.0014,.3724,-.0012,.3724,-.0012,.3735,-.0014,.3735,-.0014,.3746,-.002,.3746,-.002,.3755,-.0027,.3755,-.0027,.375,-.0027,.375,-.0027,.3746,-.0027,.3746,-.0027,.3741,-.0026,.3741,-.0026,.3736,-.0026,.3736,-.0026,.3741,-.0039,.3741,-.0039,.3754,-.005,.3754,-.005,.3771,-.006,.3771,-.006,.3786,-.0069,.3786,-.0069,.3806,-.0087,.3806,-.0087,.3824,-.0109,.3824,-.0109,.3838,-.0134,.3838,-.0134,.385,-.0159,.385,-.0159,.381,-.0113,.381,-.0113,.3763,-.0074,.3763,-.0074,.3711,-.0041,.3711,-.0041,.3656,-.0015,.3656,-.0015,.3651,-.0014,.3651,-.0014,.3648,-.0014,.3648,-.0014,.3647,-.0015,.3647,-.0015,.3647,-.0018,.3647,-.0018,.3689,-.0049,.3689,-.0049,.3733,-.0077,.3733,-.0077,.3776,-.0106,.3776,-.0106,.3815,-.014,.3815,-.014,.382,-.0147,.382,-.0147,.3826,-.0155,.3826,-.0155,.3832,-.0162,.3832,-.0162,.384,-.0167,.384,-.0167,.3848,-.0169,.3848,-.0169,.3854,-.0174,.3854,-.0174,.3856,-.0181,.3856,-.0181,.3852,-.0188,.3852,-.0188,.3839,-.0184,.3839,-.0184,.3826,-.0173,.3826,-.0173,.3813,-.016,.3813,-.016,.3804,-.0148,.3804,-.0148,.3776,-.0123,.3776,-.0123,.3747,-.01,.3747,-.01,.3715,-.008,.3715,-.008,.3682,-.0063,.3682,-.0063,.3637,-.0043,.3637,-.0043,.3592,-.0022,.3592,-.0022,.3548,-0,.3548,-0,.3503,.002,.3503,.002,.3492,.0024,.3492,.0024,.3482,.0027,.3482,.0027,.3472,.0032,.3472,.0032,.3465,.0039,.3465,.0039,.3464,.0051,.3464,.0051,.3466,.0064,.3466,.0064,.3467,.0077,.3467,.0077,.3465,.0088,.3465,.0088,.3449,.0101,.3449,.0101,.3431,.0112,.3431,.0112,.3419,.0124,.3419,.0124,.342,.0138,.342,.0138,.3433,.0134,.3433,.0134,.3451,.0125,.3451,.0125,.3468,.0115,.3468,.0115,.348,.0108,.348,.0108,.3472,.0125,.3472,.0125,.3461,.0148,.3461,.0148,.3452,.0172,.3452,.0172,.3449,.019,.3449,.019,.3462,.0179,.3462,.0179,.3471,.0165,.3471,.0165,.3477,.0148,.3477,.0148,.348,.0131,-.0435,-.0702,-.0487,-.0794,-.0487,-.0794,-.0545,-.0884,-.0545,-.0884,-.0602,-.0973,-.0602,-.0973,-.0656,-.1065,-.0656,-.1065,-.0727,-.1234,-.0727,-.1234,-.0789,-.1406,-.0789,-.1406,-.085,-.1578,-.085,-.1578,-.092,-.1748,-.092,-.1748,-.0971,-.1849,-.0971,-.1849,-.1022,-.195,-.1022,-.195,-.1068,-.2052,-.1068,-.2052,-.1105,-.2158,-.1105,-.2158,-.1116,-.2236,-.1116,-.2236,-.1129,-.2358,-.1129,-.2358,-.1144,-.248,-.1144,-.248,-.116,-.2557,-.116,-.2557,-.1174,-.248,-.1174,-.248,-.1178,-.2371,-.1178,-.2371,-.1173,-.226,-.1173,-.226,-.1165,-.218,-.1165,-.218,-.1102,-.2001,-.1102,-.2001,-.1016,-.183,-.1016,-.183,-.0924,-.1661,-.0924,-.1661,-.0843,-.1488,-.0843,-.1488,-.0807,-.1368,-.0807,-.1368,-.0775,-.1247,-.0775,-.1247,-.0738,-.1129,-.0738,-.1129,-.0687,-.1016,-.0687,-.1016,-.0635,-.0938,-.0635,-.0938,-.0554,-.0823,-.0554,-.0823,-.047,-.0712,-.047,-.0712,-.0408,-.0641,-.0408,-.0641,-.0413,-.0655,-.0413,-.0655,-.0422,-.0675,-.0422,-.0675,-.0431,-.0694,-.0431,-.0694,-.0435,-.0702,.0517,-.0417,.0571,-.0591,.0571,-.0591,.0641,-.076,.0641,-.076,.0726,-.0922,.0726,-.0922,.0825,-.1077,.0825,-.1077,.0856,-.111,.0856,-.111,.0899,-.1153,.0899,-.1153,.0945,-.1192,.0945,-.1192,.0984,-.1213,.0984,-.1213,.0989,-.1208,.0989,-.1208,.0996,-.121,.0996,-.121,.1004,-.1215,.1004,-.1215,.1013,-.1221,.1013,-.1221,.106,-.1241,.106,-.1241,.1133,-.1268,.1133,-.1268,.1207,-.1292,.1207,-.1292,.1257,-.1306,.1257,-.1306,.1389,-.1322,.1389,-.1322,.1523,-.1327,.1523,-.1327,.1657,-.1323,.1657,-.1323,.179,-.1312,.179,-.1312,.1865,-.1301,.1865,-.1301,.1975,-.1286,.1975,-.1286,.2085,-.1274,.2085,-.1274,.2159,-.1275,.2159,-.1275,.2154,-.1278,.2154,-.1278,.2148,-.128,.2148,-.128,.2143,-.1281,.2143,-.1281,.2138,-.1283,.2138,-.1283,.1995,-.1313,.1995,-.1313,.185,-.1337,.185,-.1337,.1705,-.1354,.1705,-.1354,.1559,-.1363,.1559,-.1363,.1405,-.1352,.1405,-.1352,.1252,-.1326,.1252,-.1326,.1104,-.1284,.1104,-.1284,.0963,-.1224,.0963,-.1224,.0919,-.1194,.0919,-.1194,.0878,-.1158,.0878,-.1158,.0842,-.1118,.0842,-.1118,.0808,-.1076,.0808,-.1076,.0706,-.0925,.0706,-.0925,.0617,-.0766,.0617,-.0766,.0544,-.0599,.0544,-.0599,.0493,-.0425,.0493,-.0425,.0489,-.0405,.0489,-.0405,.0486,-.0385,.0486,-.0385,.0487,-.0365,.0487,-.0365,.0492,-.0346,.0492,-.0346,.0501,-.0359,.0501,-.0359,.0508,-.0379,.0508,-.0379,.0514,-.04,.0514,-.04,.0517,-.0417,.2027,.009,.2114,.0085,.2114,.0085,.2201,.0075,.2201,.0075,.2286,.0055,.2286,.0055,.2365,.0024,.2365,.0024,.2427,-.0031,.2427,-.0031,.2476,-.01,.2476,-.01,.2508,-.0178,.2508,-.0178,.252,-.0259,.252,-.0259,.2514,-.0305,.2514,-.0305,.2501,-.036,.2501,-.036,.2481,-.0411,.2481,-.0411,.2454,-.0444,.2454,-.0444,.2455,-.0433,.2455,-.0433,.2457,-.0422,.2457,-.0422,.2459,-.0411,.2459,-.0411,.2459,-.04,.2459,-.04,.2465,-.0395,.2465,-.0395,.2477,-.0388,.2477,-.0388,.2488,-.038,.2488,-.038,.2492,-.037,.2492,-.037,.2495,-.0325,.2495,-.0325,.2501,-.028,.2501,-.028,.2505,-.0236,.2505,-.0236,.2503,-.0191,.2503,-.0191,.248,-.0138,.248,-.0138,.2449,-.0088,.2449,-.0088,.2409,-.0045,.2409,-.0045,.2364,-.001,.2364,-.001,.2302,.0016,.2302,.0016,.2238,.0035,.2238,.0035,.2172,.0049,.2172,.0049,.2105,.0057,.2105,.0057,.2033,.0062,.2033,.0062,.196,.0069,.196,.0069,.1888,.0072,.1888,.0072,.1816,.0068,.1816,.0068,.1858,.0079,.1858,.0079,.192,.0086,.192,.0086,.1983,.0089,.1983,.0089,.2027,.009,-.044,-.0448,-.052,-.0572,-.052,-.0572,-.0659,-.0729,-.0659,-.0729,-.081,-.0879,-.081,-.0879,-.0923,-.0981,-.0923,-.0981,-.1011,-.1042,-.1011,-.1042,-.1104,-.1095,-.1104,-.1095,-.1202,-.114,-.1202,-.114,-.1302,-.1178,-.1302,-.1178,-.1311,-.118,-.1311,-.118,-.132,-.1181,-.132,-.1181,-.1329,-.1182,-.1329,-.1182,-.1337,-.1181,-.1337,-.1181,-.1352,-.1183,-.1352,-.1183,-.1366,-.1188,-.1366,-.1188,-.1379,-.1194,-.1379,-.1194,-.1393,-.12,-.1393,-.12,-.1448,-.122,-.1448,-.122,-.1505,-.1234,-.1505,-.1234,-.1563,-.1242,-.1563,-.1242,-.1621,-.1242,-.1621,-.1242,-.1642,-.1238,-.1642,-.1238,-.1662,-.1231,-.1662,-.1231,-.1682,-.1224,-.1682,-.1224,-.1702,-.1216,-.1702,-.1216,-.1718,-.1209,-.1718,-.1209,-.1738,-.1199,-.1738,-.1199,-.1757,-.1187,-.1757,-.1187,-.1767,-.1174,-.1767,-.1174,-.1756,-.1174,-.1756,-.1174,-.1741,-.1178,-.1741,-.1178,-.1726,-.1184,-.1726,-.1184,-.1715,-.1189,-.1715,-.1189,-.1646,-.1198,-.1646,-.1198,-.1576,-.1198,-.1576,-.1198,-.1506,-.1189,-.1506,-.1189,-.1437,-.1172,-.1437,-.1172,-.1519,-.1175,-.1519,-.1175,-.1601,-.1165,-.1601,-.1165,-.1679,-.1142,-.1679,-.1142,-.1749,-.1104,-.1749,-.1104,-.1719,-.1113,-.1719,-.1113,-.169,-.1122,-.169,-.1122,-.166,-.113,-.166,-.113,-.1629,-.1137,-.1629,-.1137,-.1524,-.1133,-.1524,-.1133,-.1419,-.1103,-.1419,-.1103,-.1322,-.1051,-.1322,-.1051,-.124,-.0983,-.124,-.0983,-.1236,-.0977,-.1236,-.0977,-.1232,-.0972,-.1232,-.0972,-.1227,-.0968,-.1227,-.0968,-.1221,-.0966,-.1221,-.0966,-.1239,-.0996,-.1239,-.0996,-.127,-.104,-.127,-.104,-.1302,-.1083,-.1302,-.1083,-.1323,-.1112,-.1323,-.1112,-.131,-.1106,-.131,-.1106,-.1297,-.11,-.1297,-.11,-.1285,-.1094,-.1285,-.1094,-.1272,-.1088,-.1272,-.1088,-.1216,-.1049,-.1216,-.1049,-.1163,-.1006,-.1163,-.1006,-.111,-.0962,-.111,-.0962,-.1055,-.0923,-.1055,-.0923,-.1055,-.0924,-.1055,-.0924,-.1056,-.0926,-.1056,-.0926,-.1056,-.0927,-.1056,-.0927,-.1057,-.0929,-.1057,-.0929,-.109,-.0962,-.109,-.0962,-.1144,-.1015,-.1144,-.1015,-.1198,-.1068,-.1198,-.1068,-.123,-.1102,-.123,-.1102,-.1225,-.1102,-.1225,-.1102,-.122,-.1101,-.122,-.1101,-.1215,-.1099,-.1215,-.1099,-.121,-.1097,-.121,-.1097,-.1102,-.1033,-.1102,-.1033,-.0998,-.0962,-.0998,-.0962,-.09,-.0884,-.09,-.0884,-.0808,-.08,-.0808,-.08,-.0742,-.0732,-.0742,-.0732,-.0639,-.0622,-.0639,-.0622,-.0535,-.0514,-.0535,-.0514,-.0467,-.0448,-.0467,-.0448,-.0468,-.0456,-.0468,-.0456,-.0468,-.0462,-.0468,-.0462,-.0466,-.0466,-.0466,-.0466,-.046,-.0467,-.046,-.0467,-.0456,-.0456,-.0456,-.0456,-.0453,-.0441,-.0453,-.0441,-.0449,-.0426,-.0449,-.0426,-.0443,-.0419,-.0443,-.0419,-.0441,-.0425,-.0441,-.0425,-.044,-.0435,-.044,-.0435,-.044,-.0444,-.044,-.0444,-.044,-.0448,.1658,.0272,.1661,.0277,.1661,.0277,.1664,.0282,.1664,.0282,.1667,.0284,.1667,.0284,.1667,.0281,.1667,.0281,.1661,.0253,.1661,.0253,.167,.023,.167,.023,.169,.0211,.169,.0211,.1718,.0196,.1718,.0196,.1726,.0196,.1726,.0196,.1732,.0199,.1732,.0199,.1737,.0205,.1737,.0205,.1742,.0211,.1742,.0211,.1746,.0206,.1746,.0206,.1751,.0197,.1751,.0197,.1758,.0193,.1758,.0193,.1768,.0199,.1768,.0199,.1781,.0202,.1781,.0202,.1793,.0198,.1793,.0198,.1801,.0188,.1801,.0188,.1806,.0173,.1806,.0173,.1823,.0183,.1823,.0183,.1839,.0208,.1839,.0208,.1853,.0237,.1853,.0237,.1866,.0258,.1866,.0258,.1872,.0259,.1872,.0259,.1873,.0252,.1873,.0252,.187,.0241,.187,.0241,.1866,.023,.1866,.023,.1851,.0199,.1851,.0199,.1842,.0174,.1842,.0174,.184,.0165,.184,.0165,.1849,.0182,.1849,.0182,.1857,.0184,.1857,.0184,.1865,.0179,.1865,.0179,.1872,.0172,.1872,.0172,.1877,.0167,.1877,.0167,.1888,.0185,.1888,.0185,.1901,.0213,.1901,.0213,.1915,.0239,.1915,.0239,.1928,.0253,.1928,.0253,.1931,.0247,.1931,.0247,.1933,.0236,.1933,.0236,.1937,.0226,.1937,.0226,.1943,.0222,.1943,.0222,.1949,.0213,.1949,.0213,.1952,.0202,.1952,.0202,.1952,.0189,.1952,.0189,.1954,.0178,.1954,.0178,.196,.0171,.196,.0171,.1967,.0172,.1967,.0172,.1972,.0177,.1972,.0177,.1973,.0187,.1973,.0187,.1983,.0203,.1983,.0203,.1996,.0217,.1996,.0217,.201,.023,.201,.023,.2019,.0246,.2019,.0246,.202,.0253,.202,.0253,.2021,.026,.2021,.026,.2023,.0267,.2023,.0267,.2026,.0273,.2026,.0273,.2039,.0273,.2039,.0273,.2047,.0272,.2047,.0272,.2052,.0276,.2052,.0276,.2053,.0286,.2053,.0286,.2065,.0305,.2065,.0305,.2085,.0318,.2085,.0318,.2109,.033,.2109,.033,.2131,.0342,.2131,.0342,.2147,.0348,.2147,.0348,.2168,.0343,.2168,.0343,.2189,.0333,.2189,.0333,.2207,.0323,.2207,.0323,.2199,.0332,.2199,.0332,.2188,.0343,.2188,.0343,.2177,.0355,.2177,.0355,.2172,.0365,.2172,.0365,.2197,.0356,.2197,.0356,.2216,.0349,.2216,.0349,.2226,.0349,.2226,.0349,.222,.0362,.222,.0362,.2248,.0348,.2248,.0348,.229,.0323,.229,.0323,.2331,.0297,.2331,.0297,.2358,.028,.2358,.028,.2374,.0267,.2374,.0267,.2393,.0254,.2393,.0254,.2412,.0246,.2412,.0246,.2429,.0249,.2429,.0249,.2477,.0172,.2477,.0172,.2553,.0051,.2553,.0051,.263,-.0068,.263,-.0068,.2683,-.0142,.2683,-.0142,.27,-.0156,.27,-.0156,.2719,-.0167,.2719,-.0167,.2738,-.0178,.2738,-.0178,.2757,-.019,.2757,-.019,.2747,-.019,.2747,-.019,.2734,-.0187,.2734,-.0187,.2721,-.0182,.2721,-.0182,.2711,-.0177,.2711,-.0177,.2666,-.0141,.2666,-.0141,.2629,-.0095,.2629,-.0095,.2598,-.0045,.2598,-.0045,.2569,7e-4,.2569,7e-4,.2517,.0081,.2517,.0081,.2456,.015,.2456,.015,.2384,.0202,.2384,.0202,.2302,.0227,.2302,.0227,.2201,.0213,.2201,.0213,.2102,.0185,.2102,.0185,.2003,.0155,.2003,.0155,.1902,.0134,.1902,.0134,.1818,.0142,.1818,.0142,.1734,.0169,.1734,.0169,.166,.0213,.166,.0213,.1604,.0274,.1604,.0274,.16,.0285,.16,.0285,.1596,.0295,.1596,.0295,.1595,.0301,.1595,.0301,.1601,.0301,.1601,.0301,.1611,.029,.1611,.029,.1622,.0277,.1622,.0277,.1634,.0265,.1634,.0265,.1646,.0261,.1646,.0261,.1648,.0263,.1648,.0263,.1652,.0267,.1652,.0267,.1656,.0271,.1656,.0271,.1658,.0272,-.0606,-.0164,-.0692,-.0284,-.0692,-.0284,-.0834,-.0419,-.0834,-.0419,-.0991,-.054,-.0991,-.054,-.1121,-.0621,-.1121,-.0621,-.1182,-.0645,-.1182,-.0645,-.1256,-.0667,-.1256,-.0667,-.1327,-.0674,-.1327,-.0674,-.1381,-.0656,-.1381,-.0656,-.137,-.065,-.137,-.065,-.1354,-.0649,-.1354,-.0649,-.1336,-.065,-.1336,-.065,-.1322,-.065,-.1322,-.065,-.1173,-.0602,-.1173,-.0602,-.1034,-.0525,-.1034,-.0525,-.0903,-.043,-.0903,-.043,-.0781,-.0326,-.0781,-.0326,-.0746,-.0291,-.0746,-.0291,-.0693,-.0236,-.0693,-.0236,-.0639,-.0182,-.0639,-.0182,-.0602,-.015,-.0602,-.015,-.0603,-.0153,-.0603,-.0153,-.0604,-.0158,-.0604,-.0158,-.0606,-.0162,-.0606,-.0162,-.0606,-.0164,.172,.0495,.1764,.0469,.1764,.0469,.1812,.0449,.1812,.0449,.1863,.0438,.1863,.0438,.1915,.0434,.1915,.0434,.1977,.045,.1977,.045,.2057,.0477,.2057,.0477,.2134,.0494,.2134,.0494,.2187,.0485,.2187,.0485,.2148,.0452,.2148,.0452,.2087,.0423,.2087,.0423,.2022,.04,.2022,.04,.197,.0387,.197,.0387,.1875,.0389,.1875,.0389,.1774,.0413,.1774,.0413,.1687,.0457,.1687,.0457,.1634,.0524,.1634,.0524,.1652,.0524,.1652,.0524,.1681,.0514,.1681,.0514,.1708,.0501,.1708,.0501,.172,.0495,-.0697,-.0159,-.073,-.0192,-.073,-.0192,-.0763,-.0226,-.0763,-.0226,-.0795,-.0261,-.0795,-.0261,-.0826,-.0296,-.0826,-.0296,-.0909,-.0365,-.0909,-.0365,-.1024,-.0439,-.1024,-.0439,-.1144,-.0498,-.1144,-.0498,-.1245,-.052,-.1245,-.052,-.1297,-.0514,-.1297,-.0514,-.1356,-.0503,-.1356,-.0503,-.1407,-.0482,-.1407,-.0482,-.1435,-.0448,-.1435,-.0448,-.1399,-.0457,-.1399,-.0457,-.1363,-.0468,-.1363,-.0468,-.1327,-.0476,-.1327,-.0476,-.1291,-.0478,-.1291,-.0478,-.1188,-.0455,-.1188,-.0455,-.1088,-.0416,-.1088,-.0416,-.0993,-.0365,-.0993,-.0365,-.0905,-.0305,-.0905,-.0305,-.0854,-.026,-.0854,-.026,-.0774,-.0194,-.0774,-.0194,-.0693,-.013,-.0693,-.013,-.0638,-.009,-.0638,-.009,-.0649,-.0106,-.0649,-.0106,-.0669,-.0129,-.0669,-.0129,-.0688,-.015,-.0688,-.015,-.0697,-.0159,-.0308,.0022,-.0374,-.011,-.0374,-.011,-.0458,-.0233,-.0458,-.0233,-.0551,-.0351,-.0551,-.0351,-.0647,-.0466,-.0647,-.0466,-.085,-.0659,-.085,-.0659,-.11,-.0841,-.11,-.0841,-.1363,-.0955,-.1363,-.0955,-.1608,-.0941,-.1608,-.0941,-.1617,-.0937,-.1617,-.0937,-.1626,-.0932,-.1626,-.0932,-.1633,-.0926,-.1633,-.0926,-.1636,-.0918,-.1636,-.0918,-.1618,-.0917,-.1618,-.0917,-.1592,-.0921,-.1592,-.0921,-.1566,-.0926,-.1566,-.0926,-.1547,-.093,-.1547,-.093,-.1408,-.0919,-.1408,-.0919,-.1271,-.0874,-.1271,-.0874,-.1141,-.0804,-.1141,-.0804,-.1023,-.0721,-.1023,-.0721,-.1005,-.0703,-.1005,-.0703,-.0995,-.0691,-.0995,-.0691,-.0997,-.0686,-.0997,-.0686,-.1013,-.0694,-.1013,-.0694,-.1113,-.0742,-.1113,-.0742,-.1236,-.0789,-.1236,-.0789,-.1359,-.0813,-.1359,-.0813,-.1454,-.0794,-.1454,-.0794,-.1438,-.0789,-.1438,-.0789,-.1412,-.0786,-.1412,-.0786,-.1386,-.0783,-.1386,-.0783,-.1368,-.078,-.1368,-.078,-.1249,-.074,-.1249,-.074,-.1134,-.0689,-.1134,-.0689,-.1021,-.0631,-.1021,-.0631,-.091,-.057,-.091,-.057,-.0888,-.0557,-.0888,-.0557,-.0854,-.0537,-.0854,-.0537,-.0821,-.0518,-.0821,-.0518,-.0798,-.0508,-.0798,-.0508,-.0812,-.0531,-.0812,-.0531,-.0839,-.0563,-.0839,-.0563,-.0867,-.0594,-.0867,-.0594,-.0885,-.0616,-.0885,-.0616,-.0791,-.0537,-.0791,-.0537,-.0665,-.0407,-.0665,-.0407,-.0543,-.0272,-.0543,-.0272,-.0462,-.0179,-.0462,-.0179,-.0414,-.0121,-.0414,-.0121,-.037,-.006,-.037,-.006,-.0332,4e-4,-.0332,4e-4,-.0302,.0071,-.0302,.0071,-.0299,.008,-.0299,.008,-.0294,.0091,-.0294,.0091,-.0288,.0101,-.0288,.0101,-.0282,.0108,-.0282,.0108,-.0286,.0089,-.0286,.0089,-.0295,.006,-.0295,.006,-.0304,.0034,-.0304,.0034,-.0308,.0022,-.0453,.0134,-.0615,.0035,-.0615,.0035,-.0773,-.0071,-.0773,-.0071,-.0927,-.0182,-.0927,-.0182,-.1078,-.0298,-.1078,-.0298,-.109,-.031,-.109,-.031,-.1099,-.032,-.1099,-.032,-.1101,-.0326,-.1101,-.0326,-.1092,-.0325,-.1092,-.0325,-.1064,-.031,-.1064,-.031,-.1038,-.0293,-.1038,-.0293,-.1012,-.0275,-.1012,-.0275,-.0986,-.0256,-.0986,-.0256,-.0915,-.0206,-.0915,-.0206,-.0841,-.016,-.0841,-.016,-.0764,-.0117,-.0764,-.0117,-.0687,-.0077,-.0687,-.0077,-.0678,-.0073,-.0678,-.0073,-.067,-.0069,-.067,-.0069,-.0664,-.0068,-.0664,-.0068,-.0662,-.0073,-.0662,-.0073,-.0714,-.0117,-.0714,-.0117,-.0796,-.0181,-.0796,-.0181,-.088,-.0243,-.088,-.0243,-.0935,-.0283,-.0935,-.0283,-.0963,-.0304,-.0963,-.0304,-.1008,-.0338,-.1008,-.0338,-.1053,-.0372,-.1053,-.0372,-.1082,-.0392,-.1082,-.0392,-.1121,-.041,-.1121,-.041,-.1162,-.0425,-.1162,-.0425,-.1203,-.0436,-.1203,-.0436,-.1246,-.0442,-.1246,-.0442,-.1267,-.044,-.1267,-.044,-.1289,-.0436,-.1289,-.0436,-.1311,-.0432,-.1311,-.0432,-.1332,-.0427,-.1332,-.0427,-.128,-.0422,-.128,-.0422,-.1228,-.0415,-.1228,-.0415,-.1177,-.0404,-.1177,-.0404,-.113,-.0383,-.113,-.0383,-.1121,-.0377,-.1121,-.0377,-.1106,-.0366,-.1106,-.0366,-.1091,-.0355,-.1091,-.0355,-.1082,-.0349,-.1082,-.0349,-.1117,-.0362,-.1117,-.0362,-.1167,-.0379,-.1167,-.0379,-.1216,-.0394,-.1216,-.0394,-.1252,-.0398,-.1252,-.0398,-.1262,-.0394,-.1262,-.0394,-.1271,-.0389,-.1271,-.0389,-.128,-.0385,-.128,-.0385,-.129,-.0382,-.129,-.0382,-.1306,-.0383,-.1306,-.0383,-.1321,-.0381,-.1321,-.0381,-.1336,-.0376,-.1336,-.0376,-.1349,-.0368,-.1349,-.0368,-.1339,-.0367,-.1339,-.0367,-.1323,-.0366,-.1323,-.0366,-.1307,-.0365,-.1307,-.0365,-.1297,-.0365,-.1297,-.0365,-.1265,-.0358,-.1265,-.0358,-.1233,-.0347,-.1233,-.0347,-.1203,-.0333,-.1203,-.0333,-.1173,-.0317,-.1173,-.0317,-.1114,-.0277,-.1114,-.0277,-.1032,-.0215,-.1032,-.0215,-.0954,-.015,-.0954,-.015,-.0906,-.0098,-.0906,-.0098,-.0852,-.0055,-.0852,-.0055,-.0766,-1e-4,-.0766,-1e-4,-.0677,.005,-.0677,.005,-.0615,.0083,-.0615,.0083,-.0566,.0104,-.0566,.0104,-.0516,.0123,-.0516,.0123,-.0465,.014,-.0465,.014,-.0414,.0155,-.0414,.0155,-.0422,.0151,-.0422,.0151,-.0434,.0144,-.0434,.0144,-.0446,.0138,-.0446,.0138,-.0453,.0134,.2078,.0794,.2174,.0717,.2174,.0717,.2254,.0619,.2254,.0619,.2331,.0517,.2331,.0517,.2418,.0425,.2418,.0425,.2431,.0414,.2431,.0414,.2444,.0402,.2444,.0402,.245,.0391,.245,.0391,.2444,.0381,.2444,.0381,.2366,.0446,.2366,.0446,.2257,.056,.2257,.056,.215,.0677,.215,.0677,.2076,.0748,.2076,.0748,.2051,.0765,.2051,.0765,.2023,.0785,.2023,.0785,.1999,.0798,.1999,.0798,.1986,.0797,.1986,.0797,.1956,.0782,.1956,.0782,.191,.0767,.191,.0767,.1863,.0753,.1863,.0753,.1831,.0743,.1831,.0743,.1796,.0725,.1796,.0725,.1742,.0695,.1742,.0695,.1688,.0666,.1688,.0666,.1651,.0651,.1651,.0651,.1652,.066,.1652,.066,.1659,.067,.1659,.067,.1667,.0679,.1667,.0679,.1674,.0687,.1674,.0687,.1723,.073,.1723,.073,.1779,.0765,.1779,.0765,.184,.079,.184,.079,.1903,.0805,.1903,.0805,.1916,.0806,.1916,.0806,.1935,.0806,.1935,.0806,.1953,.0808,.1953,.0808,.1966,.081,.1966,.081,.1966,.0815,.1966,.0815,.1965,.0821,.1965,.0821,.1966,.0827,.1966,.0827,.1972,.0831,.1972,.0831,.2,.0826,.2,.0826,.2026,.0817,.2026,.0817,.2052,.0806,.2052,.0806,.2078,.0794,.0464,.0416,.0498,.043,.0498,.043,.0545,.0444,.0545,.0444,.0593,.0455,.0593,.0455,.0629,.0462,.0629,.0462,.0581,.0426,.0581,.0426,.0509,.0384,.0509,.0384,.0434,.0347,.0434,.0347,.0377,.0327,.0377,.0327,.0326,.0322,.0326,.0322,.026,.0319,.026,.0319,.0197,.0323,.0197,.0323,.0153,.0339,.0153,.0339,.019,.0366,.019,.0366,.0251,.0373,.0251,.0373,.0319,.0369,.0319,.0369,.0376,.0367,.0376,.0367,.0392,.0376,.0392,.0376,.0422,.0393,.0422,.0393,.0451,.0409,.0451,.0409,.0464,.0416,-.0588,.0284,-.0581,.0284,-.0581,.0284,-.057,.0284,-.057,.0284,-.056,.0285,-.056,.0285,-.0553,.0285,-.0553,.0285,-.0594,.0266,-.0594,.0266,-.0645,.0242,-.0645,.0242,-.069,.0213,-.069,.0213,-.0715,.0181,-.0715,.0181,-.0795,.013,-.0795,.013,-.088,.0087,-.088,.0087,-.0964,.0042,-.0964,.0042,-.1041,-.0013,-.1041,-.0013,-.1045,-.0018,-.1045,-.0018,-.1049,-.0023,-.1049,-.0023,-.1051,-.0028,-.1051,-.0028,-.105,-.0033,-.105,-.0033,-.103,-.0027,-.103,-.0027,-.1004,-.0014,-.1004,-.0014,-.0979,2e-4,-.0979,2e-4,-.0961,.0013,-.0961,.0013,-.0893,.0058,-.0893,.0058,-.0824,.0101,-.0824,.0101,-.0754,.0142,-.0754,.0142,-.0682,.0178,-.0682,.0178,-.0594,.0211,-.0594,.0211,-.0475,.0246,-.0475,.0246,-.0357,.0269,-.0357,.0269,-.0268,.0264,-.0268,.0261,-.0287,.0252,-.0287,.0252,-.0315,.0242,-.0315,.0242,-.0344,.0233,-.0344,.0233,-.0364,.0228,-.0364,.0228,-.0518,.017,-.0518,.017,-.0753,.0074,-.0753,.0074,-.0985,-.0026,-.0985,-.0026,-.1135,-.0098,-.1135,-.0098,-.1082,-.0037,-.1082,-.0037,-.1024,.0019,-.1024,.0019,-.0963,.0071,-.0963,.0071,-.0898,.0119,-.0898,.0119,-.0879,.0131,-.0879,.0131,-.085,.0151,-.085,.0151,-.0821,.017,-.0821,.017,-.0803,.0185,-.0803,.0185,-.0854,.0178,-.0854,.0178,-.0928,.0156,-.0928,.0156,-.1001,.0131,-.1001,.0131,-.1052,.0116,-.1052,.0116,-.1051,.0119,-.1051,.0119,-.1049,.0122,-.1049,.0122,-.1046,.0124,-.1046,.0124,-.1043,.0126,-.1043,.0126,-.0948,.0178,-.0948,.0178,-.0846,.0218,-.0846,.0218,-.0741,.025,-.0741,.025,-.0636,.0276,-.0636,.0276,-.0625,.0278,-.0625,.0278,-.0609,.028,-.0609,.028,-.0594,.0283,-.0594,.0283,-.0588,.0284,.2528,.1236,.2562,.1188,.2562,.1188,.2588,.1135,.2588,.1135,.2607,.1079,.2607,.1079,.262,.1022,.262,.1022,.2619,.0972,.2619,.0972,.2614,.0922,.2614,.0922,.2611,.0872,.2611,.0872,.262,.0825,.262,.0825,.2671,.0745,.2671,.0745,.2735,.0673,.2735,.0673,.2806,.0607,.2806,.0607,.2879,.0543,.2879,.0543,.2947,.0493,.2947,.0493,.3017,.0446,.3017,.0446,.3086,.0398,.3086,.0398,.3154,.0348,.3154,.0348,.3172,.0333,.3172,.0333,.3192,.0319,.3192,.0319,.3213,.0308,.3213,.0308,.3236,.0304,.3236,.0304,.325,.0296,.325,.0296,.3263,.0285,.3263,.0285,.3276,.0274,.3276,.0274,.329,.0267,.329,.0267,.3297,.0257,.3297,.0257,.3301,.0246,.3301,.0246,.3306,.0234,.3306,.0234,.3312,.0225,.3312,.0225,.3321,.0222,.3321,.0222,.333,.0222,.333,.0222,.3341,.0223,.3341,.0223,.335,.0222,.335,.0222,.3352,.0217,.3352,.0217,.3353,.0212,.3353,.0212,.3354,.0206,.3354,.0206,.3357,.0201,.3357,.0201,.3365,.0203,.3365,.0203,.3373,.0205,.3373,.0205,.338,.0203,.338,.0203,.3385,.0195,.3385,.0195,.3393,.0179,.3393,.0179,.3401,.0164,.3401,.0164,.3403,.0153,.3403,.0153,.3393,.0148,.3393,.0148,.3366,.0158,.3366,.0158,.3342,.0174,.3342,.0174,.3319,.0192,.3319,.0192,.3296,.021,.3296,.021,.3236,.025,.3236,.025,.3142,.0316,.3142,.0316,.3049,.0382,.3049,.0382,.2991,.0423,.2991,.0423,.2892,.0498,.2892,.0498,.2765,.0603,.2765,.0603,.2651,.0717,.2651,.0717,.2589,.0817,.2589,.0817,.2588,.0851,.2588,.0851,.2591,.0885,.2591,.0885,.2596,.0919,.2596,.0919,.26,.0953,.26,.0953,.2598,.1004,.2598,.1004,.2588,.1055,.2588,.1055,.257,.1103,.257,.1103,.254,.1142,.254,.1142,.2534,.1148,.2534,.1148,.2529,.1154,.2529,.1154,.2525,.1161,.2525,.1161,.2522,.1169,.2522,.1169,.2481,.1225,.2481,.1225,.243,.1274,.243,.1274,.2376,.132,.2376,.132,.2325,.1369,.2325,.1372,.2372,.1351,.2372,.1351,.2432,.1312,.2432,.1312,.249,.1269,.249,.1269,.2528,.1236,.1719,.1218,.1743,.1212,.1743,.1212,.1766,.1205,.1766,.1205,.1788,.1195,.1788,.1195,.181,.1184,.181,.1184,.1838,.116,.1838,.116,.1881,.1123,.1881,.1123,.1925,.1087,.1925,.1087,.1955,.1067,.1957,.1069,.1943,.1092,.1943,.1092,.1919,.1125,.1919,.1125,.1894,.1157,.1894,.1157,.1877,.1178,.1877,.1178,.1877,.1188,.1877,.1188,.1892,.1179,.1892,.1179,.1915,.1159,.1915,.1159,.1937,.1139,.1937,.1139,.1964,.1117,.1964,.1117,.1991,.1096,.1991,.1096,.2019,.1077,.2019,.1077,.2049,.1061,.2049,.1061,.2041,.1074,.2041,.1074,.2026,.1091,.2026,.1091,.2013,.1109,.2013,.1109,.2007,.1122,.2007,.1122,.2024,.111,.2024,.111,.2046,.1089,.2046,.1089,.2068,.1068,.2068,.1068,.2085,.1058,.2085,.1058,.207,.1084,.207,.1084,.2041,.1116,.2041,.1116,.201,.1146,.201,.1146,.1987,.1168,.1989,.117,.2021,.115,.2021,.115,.206,.1113,.206,.1113,.2098,.1074,.2098,.1074,.2125,.1046,.2125,.1046,.2132,.1039,.2132,.1039,.2139,.1031,.2139,.1031,.2145,.1028,.2145,.1028,.2147,.1032,.2147,.1032,.2124,.1061,.2124,.1061,.2085,.1107,.2085,.1107,.2046,.1153,.2046,.1153,.2022,.1183,.2022,.1183,.2058,.1164,.2058,.1164,.2099,.1124,.2099,.1124,.2138,.1078,.2138,.1078,.2168,.1045,.2168,.1045,.2267,.0917,.2267,.0917,.2342,.0768,.2342,.0768,.2421,.0624,.2421,.0624,.2532,.0511,.2532,.0511,.2553,.0502,.2553,.0502,.2575,.0495,.2575,.0495,.2597,.0489,.2597,.0489,.2619,.0484,.2619,.0484,.2653,.047,.2653,.047,.2685,.0453,.2685,.0453,.2716,.0433,.2716,.0433,.2744,.0411,.2744,.0411,.2752,.0403,.2752,.0403,.2761,.0394,.2761,.0394,.277,.0387,.277,.0387,.2779,.0384,.2779,.0384,.276,.0412,.276,.0412,.2726,.0448,.2726,.0448,.269,.0483,.269,.0483,.2667,.0508,.2667,.0508,.266,.0516,.266,.0516,.2652,.0525,.2652,.0525,.2643,.0531,.2643,.0531,.2634,.0533,.2634,.0533,.2617,.0559,.2617,.0559,.2597,.06,.2597,.06,.2579,.0642,.2579,.0642,.2567,.0672,.2571,.0672,.2601,.0633,.2601,.0633,.2648,.0569,.2648,.0569,.2694,.0505,.2694,.0505,.2724,.0465,.2724,.0465,.2737,.045,.2737,.045,.2756,.0428,.2756,.0428,.2775,.0404,.2775,.0404,.2786,.0388,.2786,.0388,.2789,.0377,.2789,.0377,.2799,.0366,.2799,.0366,.2806,.0356,.2806,.0356,.2807,.0345,.2807,.0345,.2796,.0346,.2796,.0346,.2786,.0352,.2786,.0352,.2776,.0359,.2776,.0359,.2765,.0364,.2765,.0364,.2758,.0361,.2758,.0361,.2752,.0355,.2752,.0355,.2747,.0349,.2747,.0349,.274,.0343,.274,.0343,.2731,.0348,.2731,.0348,.2722,.0357,.2722,.0357,.2713,.0368,.2713,.0368,.2707,.0377,.2707,.0377,.2681,.04,.2681,.04,.2653,.0419,.2653,.0419,.2622,.0435,.2622,.0435,.259,.0446,.259,.0446,.2581,.0446,.2581,.0446,.2568,.0446,.2568,.0446,.2555,.0446,.2555,.0446,.2546,.0446,.2546,.0446,.2555,.0454,.2555,.0454,.2567,.046,.2567,.046,.2576,.0467,.2576,.0467,.2576,.0474,.2576,.0474,.2539,.0466,.2539,.0466,.2501,.0458,.2501,.0458,.2478,.0456,.2478,.0456,.2482,.0469,.2482,.0469,.2489,.0473,.2489,.0473,.2496,.0476,.2496,.0476,.2502,.048,.2502,.048,.2506,.0486,.2506,.0486,.2494,.0501,.2494,.0501,.2475,.051,.2475,.051,.2457,.052,.2457,.052,.2448,.0535,.2448,.0535,.2438,.0541,.2438,.0541,.2428,.0538,.2428,.0538,.242,.0527,.242,.0527,.2413,.0514,.2413,.0514,.2407,.0524,.2407,.0524,.2409,.0538,.2409,.0538,.2413,.0554,.2413,.0554,.2417,.0568,.2417,.0568,.2409,.0564,.2409,.0564,.2401,.0559,.2401,.0559,.2394,.0555,.2394,.0555,.2389,.0557,.2389,.0557,.2394,.0566,.2394,.0566,.2398,.0575,.2398,.0575,.24,.0585,.24,.0585,.2399,.0594,.2399,.0594,.2392,.0593,.2392,.0593,.2385,.0584,.2385,.0584,.2377,.0575,.2377,.0575,.237,.0569,.237,.0569,.2364,.0582,.2364,.0582,.2365,.0599,.2365,.0599,.2367,.0617,.2367,.0617,.2364,.0632,.2364,.0632,.2338,.0635,.2338,.0635,.2324,.0637,.2324,.0637,.2325,.0642,.2325,.0642,.2342,.0655,.2342,.0655,.2344,.0664,.2344,.0664,.2342,.0674,.2342,.0674,.2339,.0683,.2339,.0683,.2335,.0693,.2335,.0693,.2311,.0751,.2311,.0751,.2286,.0808,.2286,.0808,.2256,.0863,.2256,.0863,.2219,.0913,.2219,.0913,.2184,.0939,.2184,.0939,.2146,.096,.2146,.096,.2104,.0975,.2104,.0975,.2062,.0985,.2062,.0985,.1967,.0982,.1967,.0982,.1872,.0965,.1872,.0965,.1778,.0943,.1778,.0943,.1684,.0922,.1684,.0922,.166,.0918,.166,.0918,.1642,.0914,.1642,.0914,.1635,.0907,.1635,.0907,.1644,.0895,.1644,.0895,.1689,.0888,.1689,.0888,.1736,.0895,.1736,.0895,.1784,.0903,.1784,.0903,.1831,.0901,.1831,.0901,.1837,.0899,.1837,.0899,.1845,.0904,.1845,.0904,.1854,.0912,.1854,.0912,.1863,.0918,.1863,.0918,.1882,.0919,.1882,.0919,.1908,.0926,.1908,.0926,.1933,.093,.1933,.093,.195,.0927,.195,.0927,.1954,.0919,.1954,.0919,.1957,.091,.1957,.091,.1959,.09,.1959,.09,.1959,.089,.1959,.089,.1944,.0879,.1944,.0879,.1919,.087,.1919,.087,.1893,.0862,.1893,.0862,.1873,.0857,.1873,.0857,.1819,.0836,.1819,.0836,.1765,.0812,.1765,.0812,.1713,.0786,.1713,.0786,.1662,.0759,.1662,.0759,.1613,.0732,.1613,.0732,.1559,.071,.1559,.071,.1505,.0702,.1505,.0702,.1457,.0715,.1457,.0715,.1472,.0725,.1472,.0725,.1493,.0731,.1493,.0731,.151,.0739,.151,.0739,.1514,.075,.1514,.075,.1523,.0759,.1523,.0759,.154,.0764,.154,.0764,.156,.0767,.156,.0767,.1576,.0771,.1576,.0771,.1554,.0775,.1554,.0775,.1532,.0778,.1532,.0778,.1511,.0783,.1511,.0783,.1493,.0794,.1493,.0794,.1508,.0803,.1508,.0803,.154,.0806,.154,.0806,.1573,.0809,.1573,.0809,.1593,.0816,.1593,.0816,.158,.0826,.158,.0826,.1561,.0827,.1561,.0827,.154,.0825,.154,.0825,.1521,.0823,.1521,.0823,.1515,.0829,.1515,.0829,.1509,.0837,.1509,.0837,.1501,.0843,.1501,.0843,.1493,.0844,.1493,.0844,.1485,.0845,.1485,.0845,.148,.0847,.148,.0847,.1477,.0852,.1477,.0852,.1474,.0858,.1474,.0858,.1486,.0863,.1486,.0863,.1499,.0864,.1499,.0864,.1512,.0864,.1512,.0864,.1524,.0869,.1524,.0869,.1519,.0881,.1519,.0881,.152,.0888,.152,.0888,.1528,.089,.1528,.089,.1545,.089,.1545,.089,.1567,.088,.1567,.088,.1586,.0865,.1586,.0865,.1606,.0849,.1606,.0849,.1628,.0838,.1628,.0838,.164,.0838,.164,.0838,.1652,.0839,.1652,.0839,.1664,.0841,.1664,.0841,.1676,.0844,.1676,.0844,.168,.0852,.168,.0852,.1674,.0858,.1674,.0858,.1663,.0864,.1663,.0864,.1649,.0868,.1649,.0868,.1616,.0877,.1616,.0877,.1581,.0891,.1581,.0891,.1553,.0912,.1553,.0912,.154,.0938,.154,.0938,.1556,.0949,.1556,.0949,.1586,.096,.1586,.096,.1616,.0971,.1616,.0971,.1633,.0981,.1633,.0981,.162,.1001,.162,.1001,.1602,.1018,.1602,.1018,.1584,.1035,.1584,.1035,.1572,.1054,.1572,.1054,.1598,.1043,.1598,.1043,.1631,.1021,.1631,.1021,.1663,.1003,.1663,.1003,.1687,.1,.1687,.1,.1691,.101,.1691,.101,.1691,.1021,.1691,.1021,.1687,.1031,.1687,.1031,.168,.104,.168,.104,.1669,.1048,.1669,.1048,.1655,.1059,.1655,.1059,.1643,.107,.1643,.107,.1636,.1082,.1636,.1082,.1657,.1075,.1657,.1075,.1688,.1059,.1688,.1059,.172,.1042,.172,.1042,.174,.1035,.174,.1035,.176,.1039,.176,.1039,.1777,.1036,.1777,.1036,.1786,.1036,.1786,.1036,.1784,.1046,.1784,.1046,.1769,.1064,.1769,.1064,.1749,.1087,.1749,.1087,.1731,.1111,.1731,.1111,.1724,.1131,.1724,.1131,.1744,.1117,.1744,.1117,.1773,.109,.1773,.109,.1802,.1063,.1802,.1063,.1822,.1049,.1822,.1049,.1815,.1067,.1815,.1067,.1799,.109,.1799,.109,.1782,.1112,.1782,.1112,.1769,.1128,.1769,.1128,.1799,.1111,.1799,.1111,.1836,.1082,.1836,.1082,.1873,.1057,.1873,.1057,.1902,.1051,.1902,.1051,.1885,.1084,.1885,.1084,.1851,.1123,.1851,.1123,.1813,.116,.1813,.116,.1783,.1186,.1783,.1186,.1753,.1199,.1753,.1199,.1721,.1205,.1721,.1205,.1687,.121,.1687,.121,.1655,.1218,.1655,.1218,.1667,.1223,.1667,.1223,.1685,.1223,.1685,.1223,.1704,.1221,.1704,.1221,.1719,.1218,-.3916,-.0014,-.3912,-.0023,-.3912,-.0023,-.3909,-.0022,-.3909,-.0022,-.3905,-.0015,-.3905,-.0015,-.39,-2e-4,-.39,-2e-4,-.3888,9e-4,-.3888,9e-4,-.3874,.0015,-.3874,.0015,-.386,.0016,-.386,.0016,-.3846,.001,-.3846,.001,-.3838,2e-4,-.3838,2e-4,-.3829,-5e-4,-.3829,-5e-4,-.3818,-.0011,-.3818,-.0011,-.3807,-.0014,-.3807,-.0014,-.3799,-.0021,-.3799,-.0021,-.3793,-.003,-.3793,-.003,-.3786,-.0038,-.3786,-.0038,-.3778,-.0044,-.3778,-.0044,-.3767,-.004,-.3767,-.004,-.3756,-.0031,-.3756,-.0031,-.3746,-.0023,-.3746,-.0023,-.3734,-.0018,-.3734,-.0018,-.3716,-.0027,-.3716,-.0027,-.3701,-.004,-.3701,-.004,-.3685,-.0054,-.3685,-.0054,-.3667,-.006,-.3667,-.006,-.3656,-.0058,-.3656,-.0058,-.3645,-.0057,-.3645,-.0057,-.3635,-.0056,-.3635,-.0056,-.3624,-.0058,-.3624,-.0058,-.361,-.0057,-.361,-.0057,-.3595,-.0051,-.3595,-.0051,-.3581,-.0046,-.3581,-.0046,-.3567,-.0044,-.3567,-.0044,-.356,-.005,-.356,-.005,-.3555,-.0057,-.3555,-.0057,-.355,-.0065,-.355,-.0065,-.3543,-.0071,-.3543,-.0071,-.3533,-.0067,-.3533,-.0067,-.3523,-.0061,-.3523,-.0061,-.3514,-.0054,-.3514,-.0054,-.3503,-.005,-.3503,-.005,-.3496,-.005,-.3496,-.005,-.3488,-.0052,-.3488,-.0052,-.348,-.0055,-.348,-.0055,-.3472,-.0056,-.3472,-.0056,-.3457,-.0051,-.3457,-.0051,-.3442,-.0042,-.3442,-.0042,-.3429,-.0031,-.3429,-.0031,-.3414,-.0022,-.3414,-.0022,-.3409,-.0023,-.3409,-.0023,-.3405,-.0028,-.3405,-.0028,-.3403,-.0034,-.3403,-.0034,-.3401,-.0041,-.3401,-.0041,-.3388,-.0043,-.3388,-.0043,-.3372,-.0035,-.3372,-.0035,-.3357,-.0023,-.3357,-.0023,-.3347,-.0017,-.3347,-.0017,-.3336,-.0018,-.3336,-.0018,-.3325,-.002,-.3325,-.002,-.3314,-.0018,-.3314,-.0018,-.3304,-.001,-.3304,-.001,-.3286,-0,-.3286,-0,-.3255,.0013,-.3255,.0013,-.3225,.0025,-.3225,.0025,-.3206,.0034,-.3206,.0034,-.3195,.0044,-.3195,.0044,-.3183,.0052,-.3183,.0052,-.317,.0058,-.317,.0058,-.3157,.0058,-.3157,.0058,-.314,.007,-.314,.007,-.3127,.0086,-.3127,.0086,-.3114,.0103,-.3114,.0103,-.3098,.0116,-.3098,.0116,-.3055,.0153,-.3055,.0153,-.3019,.0204,-.3019,.0204,-.2994,.0237,-.2994,.0237,-.2987,.0223,-.2987,.0223,-.2996,.02,-.2996,.02,-.301,.0174,-.301,.0174,-.3028,.0151,-.3028,.0151,-.3047,.0138,-.3047,.0138,-.3062,.0123,-.3062,.0123,-.3074,.0105,-.3074,.0105,-.3088,.0089,-.3088,.0089,-.3105,.0078,-.3105,.0078,-.3114,.0077,-.3114,.0077,-.3119,.0075,-.3119,.0075,-.3121,.0069,-.3121,.0069,-.3122,.0059,-.3122,.0059,-.3134,.0044,-.3134,.0044,-.3151,.0032,-.3151,.0032,-.3171,.0026,-.3171,.0026,-.319,.0026,-.319,.0026,-.319,.0022,-.319,.0022,-.319,.0018,-.319,.0018,-.3191,.0015,-.3191,.0015,-.3193,.0011,-.3193,.0011,-.3214,-5e-4,-.3214,-5e-4,-.3237,-.0019,-.3237,-.0019,-.3262,-.0029,-.3262,-.0029,-.3288,-.0035,-.3288,-.0035,-.3297,-.0043,-.3297,-.0043,-.3305,-.0054,-.3305,-.0054,-.3311,-.0066,-.3311,-.0066,-.3319,-.0075,-.3319,-.0075,-.3323,-.0068,-.3323,-.0068,-.3326,-.006,-.3326,-.006,-.333,-.0053,-.333,-.0053,-.3335,-.0047,-.3335,-.0047,-.3351,-.0056,-.3351,-.0056,-.3363,-.0076,-.3363,-.0076,-.3373,-.01,-.3373,-.01,-.338,-.0121,-.338,-.0121,-.3393,-.0091,-.3393,-.0091,-.3409,-.0071,-.3409,-.0071,-.3422,-.0068,-.3422,-.0068,-.3425,-.0089,-.3425,-.0089,-.3427,-.01,-.3427,-.01,-.3431,-.0112,-.3431,-.0112,-.3438,-.0122,-.3438,-.0122,-.3447,-.0128,-.3447,-.0128,-.3454,-.0117,-.3454,-.0117,-.3458,-.0103,-.3458,-.0103,-.3462,-.0089,-.3462,-.0089,-.3468,-.0077,-.3468,-.0077,-.348,-.0075,-.348,-.0075,-.3489,-.0084,-.3489,-.0084,-.3495,-.01,-.3495,-.01,-.3502,-.0116,-.3502,-.0116,-.3512,-.0116,-.3512,-.0116,-.3526,-.0108,-.3526,-.0108,-.3539,-.0099,-.3539,-.0099,-.3551,-.0093,-.3551,-.0093,-.3558,-.01,-.3558,-.01,-.3562,-.0112,-.3562,-.0112,-.3565,-.0126,-.3565,-.0126,-.3567,-.0138,-.3567,-.0138,-.3578,-.0126,-.3578,-.0126,-.3585,-.011,-.3585,-.011,-.3592,-.0094,-.3592,-.0094,-.3603,-.0084,-.3603,-.0084,-.3609,-.0092,-.3609,-.0092,-.3618,-.0107,-.3618,-.0107,-.3628,-.0119,-.3628,-.0119,-.3638,-.0122,-.3638,-.0122,-.3649,-.0109,-.3649,-.0109,-.366,-.01,-.366,-.01,-.3672,-.0096,-.3672,-.0096,-.3685,-.0101,-.3685,-.0101,-.369,-.0107,-.369,-.0107,-.3695,-.0115,-.3695,-.0115,-.3701,-.0124,-.3701,-.0124,-.3706,-.0128,-.3706,-.0128,-.3715,-.011,-.3715,-.011,-.3723,-.0082,-.3723,-.0082,-.373,-.0053,-.373,-.0053,-.3734,-.0033,-.3734,-.0033,-.3749,-.0057,-.3749,-.0057,-.3765,-.0081,-.3765,-.0081,-.3781,-.0106,-.3781,-.0106,-.3796,-.013,-.3796,-.013,-.3797,-.0116,-.3797,-.0116,-.3798,-.0095,-.3798,-.0095,-.38,-.0075,-.38,-.0075,-.3802,-.0062,-.3802,-.0062,-.3812,-.0059,-.3812,-.0059,-.3823,-.0063,-.3823,-.0063,-.3835,-.0069,-.3835,-.0069,-.3846,-.007,-.3846,-.007,-.385,-.0043,-.385,-.0043,-.3852,-.0019,-.3852,-.0019,-.3858,-7e-4,-.3858,-7e-4,-.3871,-.0014,-.3871,-.0014,-.3878,-.0029,-.3878,-.0029,-.3888,-.0049,-.3888,-.0049,-.3898,-.0068,-.3898,-.0068,-.3909,-.0078,-.3909,-.0078,-.3909,-.0069,-.3909,-.0069,-.3909,-.0059,-.3909,-.0059,-.391,-.005,-.391,-.005,-.3913,-.0042,-.3913,-.0042,-.3919,-.0043,-.3919,-.0043,-.3925,-.0046,-.3925,-.0046,-.3931,-.0049,-.3931,-.0049,-.3937,-.0051,-.3937,-.0051,-.3949,-.0031,-.3949,-.0031,-.3944,-8e-4,-.3944,-8e-4,-.393,3e-4,-.393,3e-4,-.3916,-.0014,.1501,.1527,.1537,.1481,.1537,.1481,.1562,.1429,.1562,.1429,.1583,.1373,.1583,.1373,.1601,.1316,.1601,.1316,.1725,.1297,.1725,.1297,.1852,.1287,.1852,.1287,.1976,.1271,.1976,.1271,.2094,.1234,.2094,.1234,.2104,.1228,.2104,.1228,.212,.122,.212,.122,.2137,.1212,.2137,.1212,.2148,.1208,.2148,.1208,.214,.1243,.214,.1243,.2123,.1295,.2123,.1295,.2103,.1346,.2103,.1346,.2092,.138,.2092,.138,.2098,.1375,.2098,.1375,.2104,.1365,.2104,.1365,.2109,.1354,.2109,.1354,.2113,.1345,.2113,.1345,.2124,.1317,.2124,.1317,.2141,.1277,.2141,.1277,.2155,.1236,.2155,.1236,.2161,.1207,.2161,.1207,.2165,.1202,.2165,.1202,.217,.1198,.217,.1198,.2176,.1194,.2176,.1194,.2182,.1191,.2182,.1191,.2206,.1165,.2206,.1165,.222,.1138,.222,.1138,.2218,.1117,.2218,.1117,.2195,.111,.2195,.111,.2179,.1118,.2179,.1118,.2167,.1131,.2167,.1131,.2156,.1147,.2156,.1147,.2145,.1162,.2145,.1162,.2134,.117,.2134,.117,.2123,.1177,.2123,.1177,.2112,.1184,.2112,.1184,.21,.1191,.21,.1191,.1997,.1219,.1997,.1219,.189,.1235,.189,.1235,.1782,.1247,.1782,.1247,.1676,.1267,.1676,.1267,.1659,.1272,.1659,.1272,.1634,.1279,.1634,.1279,.161,.1284,.161,.1284,.1592,.1285,.1592,.1285,.1582,.1273,.1582,.1273,.1574,.1259,.1574,.1259,.1566,.1246,.1566,.1246,.1559,.1232,.1559,.1232,.1521,.1203,.1521,.1203,.1477,.1201,.1477,.1201,.1435,.1221,.1435,.1221,.1401,.126,.1401,.126,.1415,.1256,.1415,.1256,.1431,.1245,.1431,.1245,.1447,.1233,.1447,.1233,.1459,.1223,.1459,.1223,.1518,.1213,.1518,.1213,.1556,.1252,.1556,.1252,.1571,.132,.1571,.132,.156,.1398,.156,.1398,.1541,.1431,.1541,.1431,.1506,.1481,.1506,.1481,.1472,.1532,.1472,.1532,.1453,.1565,.1453,.1565,.1465,.1561,.1465,.1561,.1479,.155,.1479,.155,.1492,.1537,.1492,.1537,.1501,.1527,.2151,.1737,.2222,.1721,.2222,.1721,.229,.1694,.229,.1694,.2356,.1661,.2356,.1661,.2419,.1624,.2419,.1624,.2456,.1592,.2456,.1592,.2498,.1544,.2498,.1544,.2533,.1492,.2533,.1492,.2551,.1448,.2551,.1448,.2542,.1456,.2542,.1456,.2532,.1467,.2532,.1467,.2523,.1474,.2523,.1474,.2514,.1473,.2514,.1473,.2551,.1424,.2551,.1424,.2612,.1352,.2612,.1352,.2675,.1281,.2675,.1281,.2716,.1235,.2716,.1235,.2749,.119,.2749,.119,.2802,.1116,.2802,.1116,.2854,.1042,.2854,.1042,.2888,.0997,.2891,.1001,.2883,.1028,.2883,.1028,.2868,.1065,.2868,.1065,.2852,.1101,.2852,.1101,.2838,.1125,.2838,.1125,.276,.1214,.276,.1214,.2659,.1346,.2659,.1346,.2565,.1483,.2565,.1483,.2513,.1587,.2513,.1587,.2509,.1625,.2509,.1625,.2509,.1676,.2509,.1676,.2513,.1727,.2513,.1727,.2523,.1763,.2523,.1763,.2535,.1722,.2535,.1722,.2548,.1654,.2548,.1654,.256,.1587,.256,.1587,.2571,.1545,.2571,.1545,.2588,.1518,.2588,.1518,.2614,.1479,.2614,.1479,.2641,.144,.2641,.144,.2661,.1415,.2661,.1415,.2657,.1431,.2657,.1431,.2647,.1453,.2647,.1453,.2635,.1475,.2635,.1475,.2627,.1491,.2627,.1491,.2622,.1526,.2622,.1526,.2619,.1571,.2619,.1571,.2621,.1615,.2621,.1615,.2631,.1646,.2631,.1646,.264,.1631,.264,.1631,.2646,.1607,.2646,.1607,.265,.1583,.265,.1583,.2653,.1564,.2653,.1564,.2686,.1472,.2686,.1472,.2729,.1384,.2729,.1384,.2778,.1298,.2778,.1298,.283,.1214,.283,.1214,.2825,.1244,.2825,.1244,.2817,.129,.2817,.129,.2811,.1335,.2811,.1335,.2808,.1365,.2808,.1365,.2816,.1356,.2816,.1356,.2823,.1342,.2823,.1342,.2828,.1326,.2828,.1326,.2833,.1313,.2833,.1313,.2857,.1242,.2857,.1242,.288,.1169,.288,.1169,.2902,.1096,.2902,.1096,.2922,.1023,.2922,.1023,.296,.0916,.296,.0916,.3012,.0814,.3012,.0814,.3076,.072,.3076,.072,.3153,.0638,.3153,.0638,.3158,.0636,.3158,.0636,.3157,.0639,.3157,.0639,.3154,.0646,.3154,.0646,.3148,.0653,.3148,.0653,.3099,.0724,.3099,.0724,.3046,.082,.3046,.082,.3007,.092,.3007,.092,.2999,.1001,.2999,.1001,.3011,.0986,.3011,.0986,.3018,.0968,.3018,.0968,.3023,.0949,.3023,.0949,.3028,.0929,.3028,.0929,.3071,.0839,.3071,.0839,.3127,.0754,.3127,.0754,.3191,.0676,.3191,.0676,.326,.0602,.326,.0602,.3435,.0468,.3435,.0468,.3625,.0352,.3625,.0352,.3817,.0239,.3817,.0239,.4,.0114,.4,.0114,.4081,.006,.4081,.006,.4165,.0012,.4165,.0012,.425,-.0035,.425,-.0035,.4333,-.0087,.4333,-.0087,.4391,-.0128,.4391,-.0128,.448,-.0189,.448,-.0189,.4569,-.0253,.4569,-.0253,.4624,-.0297,.4624,-.0297,.4636,-.0311,.4636,-.0311,.4649,-.0326,.4649,-.0326,.4662,-.0339,.4662,-.0339,.4676,-.0352,.4676,-.0352,.4717,-.0375,.4717,-.0375,.4761,-.0395,.4761,-.0395,.4801,-.0418,.4801,-.0418,.483,-.0452,.483,-.0452,.4833,-.0504,.4833,-.0504,.4826,-.0558,.4826,-.0558,.4817,-.0611,.4817,-.0611,.4814,-.0664,.4814,-.0664,.4813,-.0699,.4813,-.0699,.4805,-.0734,.4805,-.0734,.4796,-.0768,.4796,-.0768,.4787,-.0803,.4787,-.0803,.4787,-.0859,.4787,-.0859,.4794,-.0916,.4794,-.0916,.4797,-.0971,.4797,-.0971,.4787,-.1025,.4787,-.1025,.4761,-.1057,.4761,-.1057,.4727,-.1083,.4727,-.1083,.4694,-.1109,.4694,-.1109,.4668,-.1141,.4668,-.1141,.4666,-.1152,.4666,-.1152,.4665,-.1163,.4665,-.1163,.4665,-.1174,.4665,-.1174,.4666,-.1185,.4666,-.1185,.4643,-.1276,.4643,-.1276,.4575,-.1337,.4575,-.1337,.448,-.1369,.448,-.1369,.4373,-.1377,.4373,-.1377,.4305,-.136,.4305,-.136,.4239,-.1337,.4239,-.1337,.4175,-.1309,.4175,-.1309,.4112,-.1276,.4112,-.1276,.4063,-.1244,.4063,-.1244,.4012,-.1212,.4012,-.1212,.396,-.1186,.396,-.1186,.3904,-.117,.3904,-.117,.3857,-.1177,.3857,-.1177,.3811,-.1193,.3811,-.1193,.3766,-.1212,.3766,-.1212,.372,-.1228,.372,-.1228,.3718,-.1228,.3718,-.1228,.3715,-.1229,.3715,-.1229,.3713,-.1228,.3713,-.1228,.371,-.1228,.371,-.1228,.3729,-.1205,.3729,-.1205,.3761,-.119,.3761,-.119,.3789,-.1174,.3789,-.1174,.3799,-.1151,.3799,-.1151,.3815,-.1139,.3815,-.1139,.3838,-.113,.3838,-.113,.3863,-.1125,.3863,-.1125,.3884,-.1124,.3884,-.1124,.3895,-.1128,.3895,-.1128,.3907,-.1129,.3907,-.1129,.3919,-.1132,.3919,-.1132,.3926,-.1139,.3926,-.1139,.3938,-.1146,.3938,-.1146,.395,-.1151,.395,-.1151,.3963,-.1155,.3963,-.1155,.3977,-.1158,.3977,-.1158,.4005,-.1169,.4005,-.1169,.4032,-.1182,.4032,-.1182,.406,-.1192,.406,-.1192,.409,-.1199,.409,-.1199,.4091,-.1203,.4091,-.1203,.4092,-.1208,.4092,-.1208,.4094,-.1213,.4094,-.1213,.4096,-.1217,.4096,-.1217,.415,-.1247,.415,-.1247,.4227,-.1279,.4227,-.1279,.4306,-.1305,.4306,-.1305,.4366,-.1316,.4366,-.1316,.4372,-.1308,.4372,-.1308,.4375,-.1298,.4375,-.1298,.4376,-.1287,.4376,-.1287,.4377,-.1277,.4377,-.1277,.4387,-.1258,.4387,-.1258,.4401,-.1244,.4401,-.1244,.4413,-.1238,.4413,-.1238,.4418,-.1248,.4418,-.1248,.4415,-.1253,.4415,-.1253,.4411,-.1256,.4411,-.1256,.4406,-.1259,.4406,-.1259,.44,-.1261,.44,-.1261,.4393,-.1274,.4393,-.1274,.4389,-.1289,.4389,-.1289,.4389,-.1304,.4389,-.1304,.4395,-.1316,.4395,-.1316,.4398,-.131,.4398,-.131,.4401,-.1298,.4401,-.1298,.4405,-.1287,.4405,-.1287,.4411,-.1283,.4411,-.1283,.4416,-.1288,.4416,-.1288,.4419,-.1294,.4419,-.1294,.4423,-.1301,.4423,-.1301,.4427,-.1307,.4427,-.1307,.4439,-.1295,.4439,-.1295,.4444,-.1264,.4444,-.1264,.4449,-.1235,.4449,-.1235,.4458,-.1228,.4458,-.1228,.4461,-.1245,.4461,-.1245,.4464,-.1268,.4464,-.1268,.4468,-.1291,.4468,-.1291,.4475,-.1305,.4475,-.1305,.4481,-.129,.4481,-.129,.4482,-.1264,.4482,-.1264,.4484,-.1239,.4484,-.1239,.4492,-.1227,.4492,-.1227,.4498,-.1243,.4498,-.1243,.45,-.126,.45,-.126,.4502,-.1278,.4502,-.1278,.4506,-.1295,.4506,-.1295,.4513,-.1296,.4513,-.1296,.4517,-.129,.4517,-.129,.4519,-.128,.4519,-.128,.4521,-.1269,.4521,-.1269,.4522,-.1254,.4522,-.1254,.4522,-.1239,.4522,-.1239,.4523,-.1224,.4523,-.1224,.4523,-.1209,.4523,-.1209,.4526,-.1224,.4526,-.1224,.453,-.1247,.453,-.1247,.4534,-.1271,.4534,-.1271,.4537,-.1286,.4537,-.1286,.4542,-.1272,.4542,-.1272,.4545,-.1257,.4545,-.1257,.4549,-.1244,.4549,-.1244,.4558,-.1235,.4558,-.1235,.4563,-.1235,.4563,-.1235,.4562,-.123,.4562,-.123,.4558,-.1222,.4558,-.1222,.4554,-.1213,.4554,-.1213,.4557,-.1206,.4557,-.1206,.4564,-.1203,.4564,-.1203,.4573,-.1204,.4573,-.1204,.4582,-.1208,.4582,-.1208,.4586,-.1218,.4586,-.1218,.4589,-.123,.4589,-.123,.4593,-.1242,.4593,-.1242,.46,-.1248,.46,-.1248,.4608,-.123,.4608,-.123,.4613,-.1204,.4613,-.1204,.4615,-.1176,.4615,-.1176,.4616,-.1155,.4616,-.1155,.4652,-.1106,.4652,-.1106,.4714,-.1052,.4714,-.1052,.4768,-.0999,.4768,-.0999,.4778,-.0954,.4778,-.0954,.4728,-.0979,.4728,-.0979,.4663,-.1027,.4663,-.1027,.4599,-.1078,.4599,-.1078,.4554,-.1115,.4554,-.1115,.4515,-.1131,.4515,-.1131,.4472,-.1135,.4472,-.1135,.4428,-.1132,.4428,-.1132,.4384,-.1129,.4384,-.1129,.4283,-.1116,.4283,-.1116,.4182,-.1099,.4182,-.1099,.4082,-.1076,.4082,-.1076,.3986,-.1045,.3986,-.1045,.3897,-.101,.3897,-.101,.3809,-.0974,.3809,-.0974,.3724,-.0932,.3724,-.0932,.3649,-.0877,.3649,-.0877,.3632,-.086,.3632,-.086,.3614,-.0845,.3614,-.0845,.3595,-.0832,.3595,-.0832,.3573,-.0823,.3573,-.0823,.3567,-.0822,.3567,-.0822,.3558,-.0821,.3558,-.0821,.3548,-.0819,.3548,-.0819,.3542,-.0818,.3542,-.0818,.3557,-.0812,.3557,-.0812,.3573,-.0808,.3573,-.0808,.3589,-.0808,.3589,-.0808,.3605,-.081,.3605,-.081,.3633,-.0823,.3633,-.0823,.366,-.084,.366,-.084,.3686,-.0858,.3686,-.0858,.3711,-.0876,.3711,-.0876,.3724,-.0884,.3724,-.0884,.3736,-.089,.3736,-.089,.3744,-.0891,.3744,-.0891,.3745,-.0884,.3745,-.0884,.3732,-.0874,.3732,-.0874,.3712,-.0863,.3712,-.0863,.3694,-.0851,.3694,-.0851,.3684,-.084,.3684,-.084,.3704,-.0841,.3704,-.0841,.3733,-.0851,.3733,-.0851,.3762,-.0861,.3762,-.0861,.3782,-.0865,.3782,-.0865,.3781,-.0871,.3781,-.0871,.3776,-.0876,.3776,-.0876,.3772,-.0882,.3772,-.0882,.3771,-.0888,.3771,-.0888,.3785,-.089,.3785,-.089,.3799,-.089,.3799,-.089,.3813,-.0889,.3813,-.0889,.3827,-.089,.3827,-.089,.383,-.0896,.383,-.0896,.3829,-.0903,.3829,-.0903,.3826,-.0911,.3826,-.0911,.3823,-.0919,.3823,-.0919,.3835,-.0918,.3835,-.0918,.3844,-.0923,.3844,-.0923,.3852,-.093,.3852,-.093,.386,-.0937,.386,-.0937,.3876,-.094,.3876,-.094,.3894,-.0937,.3894,-.0937,.3912,-.0934,.3912,-.0934,.3929,-.0936,.3929,-.0936,.3935,-.0942,.3935,-.0942,.3943,-.0946,.3943,-.0946,.3951,-.0948,.3951,-.0948,.396,-.0949,.396,-.0949,.3989,-.0956,.3989,-.0956,.4028,-.0968,.4028,-.0968,.4067,-.0978,.4067,-.0978,.4094,-.0977,.4094,-.0977,.411,-.0985,.411,-.0985,.4113,-.1003,.4113,-.1003,.4107,-.1015,.4107,-.1015,.4099,-.1007,.4099,-.1007,.4092,-.1002,.4092,-.1002,.4085,-.1001,.4085,-.1001,.4078,-.1003,.4078,-.1003,.4072,-.1009,.4072,-.1009,.4081,-.1025,.4081,-.1025,.4098,-.1036,.4098,-.1036,.4119,-.1041,.4119,-.1041,.4136,-.1036,.4136,-.1036,.4137,-.1027,.4137,-.1027,.4145,-.1023,.4145,-.1023,.4156,-.1024,.4156,-.1024,.4167,-.1028,.4167,-.1028,.4167,-.1032,.4167,-.1032,.4165,-.1036,.4165,-.1036,.4163,-.104,.4163,-.104,.4162,-.1044,.4162,-.1044,.4174,-.1049,.4174,-.1049,.419,-.1046,.419,-.1046,.4206,-.104,.4206,-.104,.4221,-.1033,.4221,-.1033,.4217,-.104,.4217,-.104,.4212,-.1047,.4212,-.1047,.4209,-.1053,.4209,-.1053,.421,-.1058,.421,-.1058,.4228,-.1062,.4228,-.1062,.4252,-.1065,.4252,-.1065,.4276,-.1066,.4276,-.1066,.4293,-.1063,.4293,-.1063,.4291,-.1056,.4291,-.1056,.4287,-.105,.4287,-.105,.4285,-.1044,.4285,-.1044,.4286,-.1039,.4286,-.1039,.43,-.1036,.43,-.1036,.4315,-.1023,.4315,-.1023,.4331,-.1007,.4331,-.1007,.4346,-.0992,.4346,-.0992,.4335,-.0992,.4335,-.0992,.4321,-.0996,.4321,-.0996,.4306,-.1002,.4306,-.1002,.4295,-.1005,.4295,-.1005,.4301,-.0999,.4301,-.0999,.4306,-.0993,.4306,-.0993,.431,-.0985,.431,-.0985,.4314,-.0977,.4314,-.0977,.4326,-.0976,.4326,-.0976,.4338,-.0978,.4338,-.0978,.4351,-.098,.4351,-.098,.4363,-.098,.4363,-.098,.4366,-.0967,.4366,-.0967,.4362,-.0948,.4362,-.0948,.4354,-.0929,.4354,-.0929,.4344,-.0919,.4344,-.0919,.4329,-.0916,.4329,-.0916,.4314,-.0913,.4314,-.0913,.4299,-.091,.4299,-.091,.4284,-.0909,.4284,-.0909,.4287,-.0902,.4287,-.0902,.4292,-.0892,.4292,-.0892,.4296,-.0881,.4296,-.0881,.4295,-.0872,.4295,-.0872,.4288,-.0856,.4288,-.0856,.4311,-.0851,.4311,-.0851,.4349,-.0846,.4349,-.0846,.4384,-.083,.4384,-.083,.4378,-.081,.4378,-.081,.4344,-.0802,.4344,-.0802,.4301,-.0797,.4301,-.0797,.4267,-.0782,.4267,-.0782,.4271,-.0774,.4271,-.0774,.4281,-.0773,.4281,-.0773,.4293,-.0776,.4293,-.0776,.4304,-.0782,.4304,-.0782,.4312,-.0781,.4312,-.0781,.432,-.0776,.432,-.0776,.4328,-.077,.4328,-.077,.4336,-.0766,.4336,-.0766,.4347,-.0766,.4347,-.0766,.436,-.0771,.436,-.0771,.4371,-.0775,.4371,-.0775,.4382,-.0774,.4382,-.0774,.4381,-.0762,.4381,-.0762,.4377,-.0747,.4377,-.0747,.4372,-.0732,.4372,-.0732,.4368,-.0722,.4368,-.0722,.4357,-.072,.4357,-.072,.4348,-.0729,.4348,-.0729,.4337,-.0744,.4337,-.0744,.4326,-.0755,.4326,-.0755,.4322,-.0753,.4322,-.0753,.4318,-.075,.4318,-.075,.4311,-.0748,.4311,-.0748,.4303,-.0752,.4303,-.0752,.4291,-.0751,.4291,-.0751,.4279,-.0744,.4279,-.0744,.427,-.0735,.427,-.0735,.4262,-.0725,.4262,-.0725,.4257,-.071,.4257,-.071,.4253,-.0695,.4253,-.0695,.4247,-.068,.4247,-.068,.4238,-.0669,.4238,-.0669,.423,-.066,.423,-.066,.4237,-.0656,.4237,-.0656,.4251,-.066,.4251,-.066,.4262,-.0674,.4262,-.0674,.427,-.0683,.427,-.0683,.4279,-.0689,.4279,-.0689,.4287,-.0696,.4287,-.0696,.4294,-.0704,.4294,-.0704,.4288,-.0709,.4288,-.0709,.428,-.0715,.428,-.0715,.4275,-.0721,.4275,-.0721,.4274,-.0727,.4274,-.0727,.4295,-.0734,.4295,-.0734,.4316,-.0731,.4316,-.0731,.4328,-.0723,.4328,-.0723,.4323,-.0711,.4323,-.0711,.4309,-.0693,.4309,-.0693,.43,-.0671,.43,-.0671,.4291,-.0649,.4291,-.0649,.4277,-.063,.4277,-.063,.4268,-.0631,.4268,-.0631,.4258,-.0628,.4258,-.0628,.4249,-.0623,.4249,-.0623,.4241,-.0618,.4241,-.0618,.4227,-.0614,.4227,-.0614,.4208,-.0609,.4208,-.0609,.4189,-.0604,.4189,-.0604,.4178,-.0598,.4178,-.0598,.4182,-.0594,.4182,-.0594,.4191,-.0593,.4191,-.0593,.4201,-.0593,.4201,-.0593,.4208,-.0591,.4208,-.0591,.4203,-.0581,.4203,-.0581,.4197,-.0573,.4197,-.0573,.419,-.0566,.419,-.0566,.4181,-.0564,.4181,-.0564,.417,-.0562,.417,-.0562,.4161,-.0549,.4161,-.0549,.4152,-.0531,.4152,-.0531,.414,-.052,.414,-.052,.413,-.0498,.413,-.0498,.4123,-.0476,.4123,-.0476,.412,-.0452,.412,-.0452,.412,-.0428,.412,-.0428,.4122,-.042,.4122,-.042,.4122,-.0413,.4122,-.0413,.4118,-.0409,.4118,-.0409,.4111,-.0405,.4111,-.0405,.4105,-.0399,.4105,-.0399,.4105,-.0393,.4105,-.0393,.4109,-.0388,.4109,-.0388,.4117,-.0387,.4117,-.0387,.4124,-.0388,.4124,-.0388,.4132,-.0391,.4132,-.0391,.4139,-.0393,.4139,-.0393,.4146,-.0394,.4146,-.0394,.4149,-.0388,.4149,-.0388,.4152,-.0382,.4152,-.0382,.4155,-.0375,.4155,-.0375,.4158,-.037,.4158,-.037,.4175,-.0351,.4175,-.0351,.4176,-.0332,.4176,-.0332,.4162,-.0316,.4162,-.0316,.4137,-.0308,.4137,-.0308,.414,-.0316,.414,-.0316,.4143,-.0324,.4143,-.0324,.4146,-.0332,.4146,-.0332,.4145,-.034,.4145,-.034,.4123,-.0349,.4123,-.0349,.4096,-.0347,.4096,-.0347,.4072,-.0335,.4072,-.0335,.4058,-.0317,.4058,-.0317,.4077,-.0321,.4077,-.0321,.4097,-.0327,.4097,-.0327,.4116,-.0333,.4116,-.0333,.4136,-.0336,.4136,-.0336,.4136,-.0326,.4136,-.0326,.4134,-.0317,.4134,-.0317,.413,-.0307,.413,-.0307,.4129,-.0297,.4129,-.0297,.414,-.0286,.414,-.0286,.4155,-.0278,.4155,-.0278,.4168,-.027,.4168,-.027,.4171,-.0258,.4171,-.0258,.4152,-.0239,.4152,-.0239,.4121,-.0212,.4121,-.0212,.409,-.0185,.409,-.0185,.4069,-.0168,.4069,-.0168,.4098,-.0187,.4098,-.0187,.4128,-.0206,.4128,-.0206,.4158,-.0225,.4158,-.0225,.4189,-.0242,.4189,-.0242,.4194,-.0244,.4194,-.0244,.4199,-.0246,.4199,-.0246,.4203,-.0246,.4203,-.0246,.4205,-.0242,.4205,-.0242,.4189,-.022,.4189,-.022,.4169,-.0198,.4169,-.0198,.4159,-.0183,.4159,-.0183,.4168,-.0178,.4168,-.0178,.4192,-.0191,.4192,-.0191,.4217,-.0207,.4217,-.0207,.4239,-.0216,.4239,-.0216,.4254,-.0207,.4254,-.0207,.4247,-.0197,.4247,-.0197,.4236,-.0184,.4236,-.0184,.4227,-.0171,.4227,-.0171,.4224,-.0161,.4224,-.0161,.4249,-.0173,.4249,-.0173,.4277,-.0188,.4277,-.0188,.4305,-.0198,.4305,-.0198,.4326,-.0193,.4326,-.0193,.432,-.0178,.432,-.0178,.4308,-.0168,.4308,-.0168,.4299,-.0169,.4299,-.0169,.4304,-.0184,.4304,-.0184,.4287,-.018,.4287,-.018,.4268,-.017,.4268,-.017,.4251,-.0158,.4251,-.0158,.424,-.0145,.424,-.0145,.4247,-.0142,.4247,-.0142,.4255,-.0143,.4255,-.0143,.4265,-.0147,.4265,-.0147,.4274,-.0151,.4274,-.0151,.4263,-.0142,.4263,-.0142,.4247,-.0138,.4247,-.0138,.4231,-.0133,.4231,-.0133,.4221,-.0124,.4221,-.0124,.4163,-.0067,.4163,-.0067,.4072,3e-4,.4072,3e-4,.3976,.0068,.3976,.0068,.3905,.0109,.3905,.0109,.3783,.014,.3783,.014,.3661,.0177,.3661,.0177,.3545,.0227,.3545,.0227,.3442,.0295,.3442,.0295,.3415,.0325,.3415,.0325,.338,.0369,.338,.0369,.3349,.0414,.3349,.0414,.3332,.045,.3332,.045,.3341,.0449,.3341,.0449,.3357,.0429,.3357,.0429,.3375,.0409,.3375,.0409,.3386,.0407,.3386,.0407,.3379,.0425,.3379,.0425,.3366,.0445,.3366,.0445,.335,.0463,.335,.0463,.3335,.0476,.3335,.0476,.3284,.0515,.3284,.0515,.3205,.0579,.3205,.0579,.3126,.0644,.3126,.0644,.3076,.0683,.3076,.0683,.3071,.0686,.3071,.0686,.3067,.0689,.3067,.0689,.3062,.0692,.3062,.0692,.3057,.0693,.3057,.0693,.3063,.0682,.3063,.0682,.3071,.0673,.3071,.0673,.308,.0663,.308,.0663,.3087,.0652,.3087,.0652,.3082,.0652,.3082,.0652,.3077,.0652,.3077,.0652,.3073,.0651,.3073,.0651,.307,.0649,.307,.0649,.3099,.0614,.3099,.0614,.3149,.0569,.3149,.0569,.3201,.0525,.3201,.0525,.3237,.0495,.3237,.0495,.3261,.0469,.3261,.0469,.3284,.0442,.3284,.0442,.3307,.0415,.3307,.0415,.333,.0388,.333,.0388,.3321,.0385,.3321,.0385,.3313,.0382,.3313,.0382,.3304,.038,.3304,.038,.3294,.0379,.3294,.0379,.3265,.0402,.3265,.0402,.3227,.0444,.3227,.0444,.3189,.0483,.3189,.0483,.3159,.0499,.3159,.0499,.3158,.0475,.3158,.0475,.318,.044,.318,.044,.32,.0408,.32,.0408,.3196,.0395,.3196,.0395,.3169,.0423,.3169,.0423,.3132,.0471,.3132,.0471,.3097,.0519,.3097,.0519,.3073,.0551,.3073,.0551,.3022,.0607,.3022,.0607,.2975,.0665,.2975,.0665,.2931,.0727,.2931,.0727,.289,.079,.289,.079,.2884,.0801,.2884,.0801,.2876,.0819,.2876,.0819,.2867,.0837,.2867,.0837,.2861,.0848,.2861,.0848,.286,.084,.286,.084,.2858,.0829,.2858,.0829,.2857,.0818,.2857,.0818,.2856,.0811,.2856,.0811,.2851,.082,.2851,.082,.2847,.0834,.2847,.0834,.2843,.0849,.2843,.0849,.284,.086,.284,.086,.283,.0883,.283,.0883,.2818,.0907,.2818,.0907,.2805,.093,.2805,.093,.2793,.0953,.2793,.0953,.2773,.0994,.2773,.0994,.2743,.1055,.2743,.1055,.2711,.1114,.2711,.1114,.2685,.1151,.2685,.1151,.2673,.1166,.2673,.1166,.2657,.1188,.2657,.1188,.2643,.1211,.2643,.1211,.2635,.1228,.2636,.1229,.2637,.1229,.2637,.1229,.2639,.123,.264,.1231,.263,.1252,.263,.1252,.261,.1278,.261,.1278,.2588,.1303,.2588,.1303,.257,.132,.257,.132,.2576,.1305,.2576,.1305,.2591,.1283,.2591,.1283,.2607,.126,.2607,.126,.2613,.1245,.2613,.1245,.2596,.1256,.2596,.1256,.2582,.1273,.2582,.1273,.2568,.1289,.2568,.1289,.255,.1299,.255,.1299,.2543,.1298,.2543,.1298,.2535,.1302,.2535,.1302,.2528,.1309,.2528,.1309,.2522,.1315,.2522,.1315,.2464,.1367,.2464,.1367,.2385,.1433,.2385,.1433,.2316,.1503,.2316,.1503,.2287,.1567,.2287,.1567,.2296,.1568,.2296,.1568,.2306,.1564,.2306,.1564,.2317,.1557,.2317,.1557,.2325,.1551,.2325,.1551,.2368,.1515,.2368,.1515,.2433,.1456,.2433,.1456,.2499,.1397,.2499,.1397,.2542,.1363,.2542,.1363,.251,.1407,.251,.1407,.2455,.1465,.2455,.1465,.2396,.152,.2396,.152,.2355,.1558,.2355,.1558,.2341,.157,.2341,.157,.2321,.1587,.2321,.1587,.2302,.1604,.2302,.1604,.2292,.1619,.2292,.1619,.2301,.1618,.2301,.1618,.231,.1615,.231,.1615,.2317,.1613,.2317,.1613,.2318,.1617,.2318,.1617,.2277,.1652,.2277,.1652,.2232,.1682,.2232,.1682,.2183,.1706,.2183,.1706,.2131,.1723,.2131,.1723,.2113,.1727,.2113,.1727,.2095,.173,.2095,.173,.2077,.1734,.2077,.1734,.206,.1738,.206,.1738,.2078,.1744,.2078,.1744,.2103,.1744,.2103,.1744,.213,.174,.213,.174,.2151,.1737,.1734,.1633,.1865,.151,.1865,.151,.1935,.1378,.1935,.1378,.1947,.1313,.1947,.1313,.1905,.1391,.1905,.1391,.1831,.1492,.1831,.1492,.1733,.1574,.1733,.1574,.1622,.1643,.1622,.1643,.1508,.1705,.1508,.1705,.1566,.1692,.1566,.1692,.1624,.1677,.1624,.1677,.168,.1657,.168,.1657,.1734,.1633,.1814,.1718,.1817,.1716,.1817,.1716,.1823,.1716,.1823,.1716,.1828,.1718,.1828,.1718,.1834,.1721,.1834,.1721,.1849,.1718,.1849,.1718,.1867,.1708,.1867,.1708,.1885,.1696,.1885,.1696,.1898,.1686,.1898,.1686,.1972,.1635,.1972,.1635,.2047,.1587,.2047,.1587,.2122,.1537,.2122,.1537,.2193,.1483,.2193,.1483,.2257,.1416,.2257,.1416,.2311,.1339,.2311,.1339,.235,.1254,.235,.1254,.2366,.1165,.2366,.1165,.2357,.1134,.2357,.1134,.2338,.1098,.2338,.1098,.2315,.1065,.2315,.1065,.229,.1043,.229,.1043,.2274,.1036,.2274,.1036,.2254,.1029,.2254,.1029,.2233,.1026,.2233,.1026,.2217,.1029,.2217,.1029,.2222,.1046,.2222,.1046,.2257,.1062,.2257,.1062,.2297,.1079,.2297,.1079,.2318,.1102,.2318,.1102,.2315,.1107,.2315,.1107,.2314,.1111,.2314,.1111,.2316,.1112,.2316,.1112,.2322,.1111,.2322,.1111,.2331,.1121,.2331,.1121,.2337,.1136,.2337,.1136,.234,.1153,.234,.1153,.2342,.1167,.2342,.1167,.2344,.1181,.2344,.1181,.2345,.1195,.2345,.1195,.2343,.1203,.2343,.1203,.2336,.1202,.2336,.1202,.2328,.1181,.2328,.1181,.2317,.1154,.2317,.1154,.2305,.1128,.2305,.1128,.2291,.1113,.2291,.1113,.2295,.113,.2295,.113,.23,.1146,.23,.1146,.2306,.1163,.2306,.1163,.2309,.118,.2309,.118,.2305,.1195,.2305,.1195,.2296,.1216,.2296,.1216,.2286,.1235,.2286,.1235,.2277,.1249,.2277,.1249,.2278,.1226,.2278,.1226,.2282,.1203,.2282,.1203,.2283,.1181,.2283,.1181,.2275,.1162,.227,.1164,.2257,.1203,.2257,.1203,.2248,.1245,.2248,.1245,.2235,.1284,.2235,.1284,.2212,.1317,.2212,.1317,.2184,.1341,.2184,.1341,.2142,.1377,.2142,.1377,.2099,.1413,.2099,.1413,.2069,.1434,.2066,.1432,.2069,.1423,.2069,.1423,.2076,.1411,.2076,.1411,.2082,.1399,.2082,.1399,.2086,.139,.2086,.139,.2069,.1405,.2069,.1405,.2045,.1427,.2045,.1427,.2022,.1449,.2022,.1449,.2008,.1466,.2008,.1466,.2003,.1475,.2003,.1475,.1998,.1484,.1998,.1484,.1991,.1492,.1991,.1492,.1985,.15,.1985,.15,.1923,.1573,.1923,.1573,.1859,.1645,.1859,.1645,.1793,.1715,.1793,.1715,.1726,.1784,.1726,.1784,.1745,.1771,.1745,.1771,.1772,.1754,.1772,.1754,.1798,.1734,.1798,.1734,.1814,.1718,.0373,.1515,.0453,.1418,.0453,.1418,.0512,.1262,.0512,.1262,.0546,.1123,.0546,.1123,.0553,.1074,.0553,.1074,.0505,.1195,.0505,.1195,.0443,.131,.0443,.131,.0375,.1423,.0375,.1423,.0308,.1536,.0308,.1536,.0322,.1532,.0322,.1532,.0344,.1525,.0344,.1525,.0364,.1518,.0364,.1518,.0373,.1515,-.2678,.0738,-.2723,.053,-.2723,.053,-.2795,.0327,-.2795,.0327,-.2898,.0138,-.2898,.0138,-.3031,-.0029,-.3031,-.0029,-.3052,-.004,-.3052,-.004,-.3058,-.0031,-.3058,-.0031,-.3049,-9e-4,-.3049,-9e-4,-.3028,.0019,-.3028,.0019,-.292,.0173,-.292,.0173,-.2835,.0341,-.2835,.0341,-.2769,.0519,-.2769,.0519,-.272,.07,-.272,.07,-.2714,.0729,-.2714,.0729,-.2707,.0766,-.2707,.0766,-.2696,.0802,-.2696,.0802,-.2681,.0825,-.2681,.0825,-.2678,.0808,-.2678,.0808,-.2677,.0779,-.2677,.0779,-.2678,.075,-.2678,.075,-.2678,.0738,-.0826,.1326,-.0812,.1323,-.0812,.1323,-.0797,.1313,-.0797,.1313,-.0782,.13,-.0782,.13,-.0771,.1289,-.0771,.1289,-.0737,.1256,-.0737,.1256,-.0704,.1221,-.0704,.1221,-.0673,.1185,-.0673,.1185,-.0647,.1145,-.0647,.1145,-.0646,.1136,-.0646,.1136,-.0645,.1132,-.0645,.1132,-.0642,.1133,-.0642,.1133,-.0633,.1134,-.0633,.1134,-.0571,.1094,-.0571,.1094,-.0489,.1022,-.0489,.1022,-.041,.0945,-.041,.0945,-.0355,.0893,-.0355,.0893,-.0321,.0866,-.0321,.0866,-.0283,.0844,-.0283,.0844,-.0243,.0829,-.0243,.0829,-.0201,.0825,-.0201,.0825,-.0193,.0827,-.0193,.0827,-.0183,.0829,-.0183,.0829,-.0173,.083,-.0173,.083,-.0165,.083,-.0165,.083,-.0177,.0816,-.0177,.0816,-.0197,.0809,-.0197,.0809,-.0221,.0806,-.0221,.0806,-.0243,.0805,-.0243,.0805,-.0225,.0794,-.0225,.0794,-.0207,.0782,-.0207,.0782,-.0189,.0772,-.0189,.0772,-.017,.0765,-.017,.0765,-.0117,.0762,-.0117,.0762,-.0034,.0765,-.0034,.0765,.0048,.0767,.0048,.0767,.01,.0761,.01,.0761,.015,.0745,.015,.0745,.0201,.073,.0201,.073,.025,.0713,.025,.0713,.0297,.0691,.0297,.0691,.0315,.0678,.0315,.0678,.0345,.0658,.0345,.0658,.0375,.0639,.0375,.0639,.0394,.0626,.0394,.0626,.0388,.0623,.0388,.0623,.0382,.0618,.0382,.0618,.0378,.0613,.0378,.0613,.0373,.0608,.0373,.0608,.0353,.0608,.0353,.0608,.0328,.0617,.0328,.0617,.0304,.0631,.0304,.0631,.0284,.0643,.0284,.0643,.0209,.0674,.0209,.0674,.0128,.069,.0128,.069,.0044,.0698,.0044,.0698,-.004,.0699,-.004,.0699,-.0135,.0719,-.0135,.0719,-.0227,.0753,-.0227,.0753,-.0315,.0798,-.0315,.0798,-.0396,.0852,-.0396,.0852,-.0449,.09,-.0449,.09,-.0534,.0979,-.0534,.0979,-.0619,.1057,-.0619,.1057,-.0671,.1106,-.0671,.1106,-.0716,.1151,-.0716,.1151,-.0777,.1214,-.0777,.1214,-.0832,.128,-.0832,.128,-.086,.1333,-.086,.1333,-.0852,.1332,-.0852,.1332,-.0841,.1329,-.0841,.1329,-.083,.1327,-.083,.1327,-.0826,.1326,.145,.1935,.1422,.1809,.1422,.1809,.1349,.1693,.1349,.1693,.1245,.1594,.1245,.1594,.1129,.152,.1129,.152,.11,.1509,.11,.1509,.1073,.15,.1073,.15,.1056,.1499,.1056,.1499,.1061,.1511,.1061,.1511,.118,.1602,.118,.1602,.1298,.1701,.1298,.1701,.1389,.1813,.1389,.1813,.1429,.1942,.1429,.1942,.143,.1961,.143,.1961,.1437,.1957,.1437,.1957,.1446,.1943,.1446,.1943,.145,.1935,.1857,.2466,.1842,.238,.1842,.238,.1769,.2316,.1769,.2316,.1665,.2272,.1665,.2272,.1557,.2243,.1557,.2243,.151,.2238,.151,.2238,.1462,.2237,.1462,.2237,.1414,.2238,.1414,.2238,.1367,.2242,.1367,.2242,.135,.2246,.135,.2246,.1333,.2251,.1333,.2251,.1324,.2258,.1324,.2258,.1329,.2267,.1329,.2267,.1456,.2277,.1456,.2277,.1584,.2302,.1584,.2302,.17,.235,.17,.235,.179,.2429,.179,.2429,.1821,.2465,.1821,.2465,.1842,.2474,.1842,.2474,.1853,.247,.1853,.247,.1857,.2466,-.0523,.1877,-.052,.1882,-.052,.1882,-.0517,.1886,-.0517,.1886,-.0513,.189,-.0513,.189,-.0509,.1893,-.0509,.1893,-.0504,.1889,-.0504,.1889,-.05,.1884,-.05,.1884,-.0496,.1879,-.0496,.1879,-.0492,.1874,-.0492,.1874,-.0476,.1864,-.0476,.1864,-.0458,.1858,-.0458,.1858,-.0438,.1854,-.0438,.1854,-.0419,.1854,-.0419,.1854,-.0413,.1855,-.0413,.1855,-.0408,.1855,-.0408,.1855,-.0402,.1856,-.0402,.1856,-.0397,.1855,-.0397,.1855,-.039,.183,-.039,.183,-.0391,.1785,-.0391,.1785,-.0392,.174,-.0392,.174,-.0387,.1713,-.0387,.1713,-.0377,.1719,-.0377,.1719,-.0371,.173,-.0371,.173,-.0367,.1744,-.0367,.1744,-.0364,.1757,-.0364,.1757,-.036,.1774,-.036,.1774,-.0353,.1799,-.0353,.1799,-.0345,.1824,-.0345,.1824,-.034,.1841,-.034,.1841,-.0322,.1834,-.0322,.1834,-.0295,.1825,-.0295,.1825,-.0268,.1817,-.0268,.1817,-.0249,.1813,-.0249,.1813,-.021,.1809,-.021,.1809,-.0171,.1796,-.0171,.1796,-.0133,.1783,-.0133,.1783,-.0093,.1777,-.0093,.1777,0,.1744,0,.1744,.0084,.169,.0084,.169,.0162,.1622,.0162,.1622,.0234,.1551,.0234,.1551,.0268,.1515,.0268,.1515,.0302,.1477,.0302,.1477,.0334,.1438,.0334,.1438,.0361,.1396,.0361,.1396,.0386,.1326,.0386,.1326,.0419,.1216,.0419,.1216,.0451,.1105,.0451,.1105,.047,.1033,.047,.1033,.0471,.1027,.0471,.1027,.0471,.1022,.0471,.1022,.0472,.1016,.0472,.1016,.0472,.101,.0472,.101,.0459,.1018,.0459,.1018,.0447,.1034,.0447,.1034,.0437,.1052,.0437,.1052,.043,.1067,.043,.1067,.0403,.1142,.0403,.1142,.0378,.1218,.0378,.1218,.0354,.1295,.0354,.1295,.0329,.1371,.0329,.1371,.0271,.1438,.0271,.1438,.0213,.1504,.0213,.1504,.0153,.1569,.0153,.1569,.0092,.1632,.0092,.1632,.0063,.1658,.0063,.1658,.0032,.1684,.0032,.1684,0,.1707,0,.1707,-.0034,.1726,-.0034,.1726,-.0056,.1714,-.0056,.1714,-.0069,.1681,-.0069,.1681,-.0076,.1654,-.0076,.1654,-.0082,.1657,-.0082,.1657,-.0087,.1678,-.0087,.1678,-.0095,.1708,-.0095,.1708,-.0105,.1738,-.0105,.1738,-.0112,.1758,-.0112,.1758,-.0121,.1753,-.0121,.1753,-.0125,.1741,-.0125,.1741,-.0127,.1726,-.0127,.1726,-.0129,.1712,-.0129,.1712,-.0138,.1722,-.0138,.1722,-.0152,.1738,-.0152,.1738,-.0165,.1754,-.0165,.1754,-.0174,.1764,-.0174,.1764,-.0172,.1739,-.0172,.1739,-.017,.1714,-.017,.1714,-.0167,.1689,-.0167,.1689,-.0164,.1664,-.0164,.1664,-.017,.1683,-.017,.1683,-.0178,.1712,-.0178,.1712,-.0188,.174,-.0188,.174,-.0196,.1758,-.0196,.1758,-.0197,.1743,-.0197,.1743,-.0196,.1725,-.0196,.1725,-.0198,.1709,-.0198,.1709,-.0205,.17,-.0205,.17,-.0216,.1709,-.0216,.1709,-.0224,.172,-.0224,.172,-.0232,.1731,-.0232,.1731,-.0243,.1739,-.0243,.1739,-.0254,.1744,-.0254,.1744,-.0261,.1756,-.0261,.1756,-.0268,.177,-.0268,.177,-.0278,.178,-.0278,.178,-.0291,.1779,-.0291,.1779,-.0302,.1771,-.0302,.1771,-.031,.1759,-.031,.1759,-.0312,.1745,-.0312,.1745,-.03,.1729,-.03,.1729,-.0286,.1715,-.0286,.1715,-.027,.1701,-.027,.1701,-.0259,.1684,-.0259,.1684,-.0265,.166,-.0265,.166,-.0286,.1643,-.0286,.1643,-.0316,.163,-.0316,.163,-.0346,.162,-.0346,.162,-.0339,.1637,-.0339,.1637,-.0332,.1659,-.0332,.1659,-.0327,.168,-.0327,.168,-.033,.1696,-.033,.1696,-.0351,.1701,-.0351,.1701,-.0374,.1698,-.0374,.1698,-.0395,.1688,-.0395,.1688,-.0411,.1673,-.0411,.1673,-.0415,.1665,-.0415,.1665,-.0418,.1657,-.0418,.1657,-.0421,.1653,-.0421,.1653,-.0426,.1655,-.0426,.1655,-.0427,.1684,-.0427,.1684,-.0428,.1727,-.0428,.1727,-.043,.1769,-.043,.1769,-.0436,.1797,-.0436,.1797,-.045,.1804,-.045,.1804,-.0464,.1803,-.0464,.1803,-.0476,.1796,-.0476,.1796,-.0482,.1783,-.0482,.1783,-.0485,.1792,-.0485,.1792,-.0487,.1805,-.0487,.1805,-.049,.1816,-.049,.1816,-.0496,.1823,-.0496,.1823,-.0511,.1803,-.0511,.1803,-.0527,.1768,-.0527,.1768,-.054,.1732,-.054,.1732,-.0552,.1707,-.0552,.1707,-.0557,.1708,-.0557,.1708,-.0557,.1715,-.0557,.1715,-.0555,.1724,-.0555,.1724,-.0552,.1733,-.0552,.1733,-.0546,.1763,-.0546,.1763,-.0546,.1793,-.0546,.1793,-.0551,.1824,-.0551,.1824,-.0559,.1853,-.0559,.1853,-.0572,.1819,-.0572,.1819,-.0591,.1769,-.0591,.1769,-.0612,.172,-.0612,.172,-.0628,.1689,-.0628,.1689,-.0624,.1718,-.0624,.1718,-.0614,.1763,-.0614,.1763,-.0604,.1809,-.0604,.1809,-.06,.1837,-.06,.1837,-.0601,.1841,-.0601,.1841,-.0603,.1844,-.0603,.1844,-.0605,.1846,-.0605,.1846,-.0608,.1848,-.0608,.1848,-.0624,.1831,-.0624,.1831,-.0635,.1809,-.0635,.1809,-.0646,.1787,-.0646,.1787,-.0661,.1767,-.0661,.1767,-.0662,.179,-.0662,.179,-.0656,.182,-.0656,.182,-.0646,.1851,-.0646,.1851,-.0637,.1873,-.0637,.1873,-.0623,.1885,-.0623,.1885,-.0607,.1889,-.0607,.1889,-.0589,.1887,-.0589,.1887,-.0572,.1879,-.0572,.1879,-.0564,.1873,-.0564,.1873,-.0553,.1867,-.0553,.1867,-.0543,.1863,-.0543,.1863,-.0534,.1863,-.0534,.1863,-.0532,.1866,-.0532,.1866,-.0528,.1871,-.0528,.1871,-.0525,.1875,-.0525,.1875,-.0523,.1877,-.1439,.1671,-.1377,.167,-.1377,.167,-.1314,.1669,-.1314,.1669,-.1252,.1669,-.1252,.1669,-.119,.1667,-.119,.1667,-.102,.1647,-.102,.1647,-.0852,.1617,-.0852,.1617,-.0685,.1577,-.0685,.1577,-.0522,.1529,-.0522,.1529,-.0428,.1494,-.0428,.1494,-.0334,.1455,-.0334,.1455,-.0244,.1411,-.0244,.1411,-.0159,.1359,-.0159,.1359,-.0066,.1274,-.0066,.1274,.0019,.1181,.0019,.1181,.0106,.1089,.0106,.1089,.0203,.1009,.0203,.1009,.0235,.0994,.0235,.0994,.0267,.098,.0267,.098,.03,.0967,.03,.0967,.0333,.0953,.0333,.0953,.0342,.0949,.0342,.0949,.0353,.0943,.0353,.0943,.0362,.0936,.0362,.0936,.0366,.0928,.0366,.0928,.0356,.0929,.0356,.0929,.034,.0931,.034,.0931,.0326,.0932,.0326,.0932,.0319,.093,.0319,.093,.0352,.0909,.0352,.0909,.0405,.0879,.0405,.0879,.0458,.0849,.0458,.0849,.0492,.083,.0492,.083,.0546,.0804,.0546,.0804,.0602,.0781,.0602,.0781,.0659,.0764,.0659,.0764,.0718,.0757,.0718,.0757,.081,.0778,.081,.0778,.0898,.0818,.0898,.0818,.0978,.0874,.0978,.0874,.1047,.0941,.1047,.0941,.1058,.0962,.1058,.0962,.1074,.0993,.1074,.0993,.1091,.1024,.1091,.1024,.1104,.1043,.1104,.1043,.1093,.0989,.1093,.0989,.106,.0926,.106,.0926,.1017,.0866,.1017,.0866,.0979,.0822,.0979,.0822,.096,.0827,.096,.0827,.0941,.0816,.0941,.0816,.0922,.0798,.0922,.0798,.0903,.0779,.0903,.0779,.0831,.0746,.0831,.0746,.0754,.0725,.0754,.0725,.0674,.0719,.0674,.0719,.0596,.073,.0596,.073,.0541,.0758,.0541,.0758,.0455,.0806,.0455,.0806,.037,.0855,.037,.0855,.0316,.0885,.0316,.0885,.0276,.0903,.0276,.0903,.0218,.093,.0218,.093,.0161,.096,.0161,.096,.0125,.0983,.0125,.0983,.006,.1053,.006,.1053,-2e-4,.1126,-2e-4,.1126,-.0064,.1199,-.0064,.1199,-.0131,.1269,-.0131,.1269,-.0238,.1341,-.0238,.1341,-.0353,.1403,-.0353,.1403,-.0473,.1456,-.0473,.1456,-.0594,.1505,-.0594,.1505,-.0756,.155,-.0756,.155,-.0983,.1597,-.0983,.1597,-.1211,.1629,-.1211,.1629,-.1377,.1627,-.1377,.1627,-.1369,.1621,-.1369,.1621,-.1357,.1619,-.1357,.1619,-.1343,.1619,-.1343,.1619,-.1332,.1619,-.1332,.1619,-.1195,.1586,-.1195,.1586,-.0982,.1528,-.0982,.1528,-.0769,.1468,-.0769,.1468,-.0634,.1428,-.0634,.1428,-.0475,.1365,-.0475,.1365,-.0323,.1287,-.0323,.1287,-.018,.1193,-.018,.1193,-.0052,.1082,-.0052,.1082,-.0021,.1048,-.0021,.1048,.001,.1014,.001,.1014,.0043,.0981,.0043,.0981,.0078,.0951,.0078,.0951,.0093,.094,.0093,.094,.0115,.0924,.0115,.0924,.0136,.0908,.0136,.0908,.015,.0895,.015,.0895,.0136,.0901,.0136,.0901,.0124,.0909,.0124,.0909,.0111,.0916,.0111,.0916,.0097,.0921,.0097,.0921,.0102,.0907,.0102,.0907,.0115,.0895,.0115,.0895,.0124,.0886,.0124,.0886,.0121,.0881,.0121,.0881,.0077,.0907,.0077,.0907,.0038,.0941,.0038,.0941,1e-4,.0978,1e-4,.0978,-.0034,.1016,-.0034,.1016,-.0087,.1061,-.0087,.1061,-.0146,.1099,-.0146,.1099,-.0209,.1133,-.0209,.1133,-.0273,.1162,-.0273,.1162,-.0278,.1165,-.0278,.1165,-.0283,.1167,-.0283,.1167,-.0288,.1171,-.0288,.1171,-.0291,.1175,-.0291,.1175,-.0273,.1177,-.0273,.1177,-.0249,.1173,-.0249,.1173,-.0225,.1167,-.0225,.1167,-.0207,.1163,-.0207,.1163,-.028,.1213,-.028,.1213,-.0356,.1259,-.0356,.1259,-.0434,.1301,-.0434,.1301,-.0514,.1339,-.0514,.1339,-.0594,.1365,-.0594,.1365,-.0674,.1388,-.0674,.1388,-.0755,.141,-.0755,.141,-.0835,.1435,-.0835,.1435,-.085,.1441,-.085,.1441,-.0869,.1449,-.0869,.1449,-.0888,.1454,-.0888,.1454,-.0902,.1451,-.0902,.1451,-.0899,.1444,-.0899,.1444,-.0894,.1438,-.0894,.1438,-.0891,.1433,-.0891,.1433,-.0895,.1431,-.0895,.1431,-.0923,.1444,-.0923,.1444,-.095,.1457,-.095,.1457,-.0976,.1471,-.0976,.1471,-.1004,.1485,-.1004,.1485,-.1115,.1524,-.1115,.1524,-.1229,.1558,-.1229,.1558,-.1344,.159,-.1344,.159,-.1457,.1626,-.1457,.1626,-.148,.1626,-.148,.1626,-.151,.1624,-.151,.1624,-.1538,.1618,-.1538,.1618,-.1559,.161,-.1559,.161,-.1559,.1608,-.1559,.1608,-.1559,.1606,-.1559,.1606,-.1559,.1604,-.1559,.1604,-.156,.1602,-.156,.1602,-.1529,.1578,-.1529,.1578,-.1481,.155,-.1481,.155,-.143,.1525,-.143,.1525,-.1394,.1508,-.1394,.1508,-.1318,.1462,-.1318,.1462,-.1245,.1411,-.1245,.1411,-.1176,.1355,-.1176,.1355,-.1112,.1294,-.1112,.1294,-.1071,.1245,-.1071,.1245,-.1013,.1178,-.1013,.1178,-.0953,.1116,-.0953,.1116,-.0902,.1082,-.0902,.1082,-.0939,.1141,-.0939,.1141,-.1004,.1222,-.1004,.1222,-.1071,.1301,-.1071,.1301,-.1117,.1353,-.1117,.1353,-.1163,.1397,-.1163,.1397,-.1212,.1437,-.1212,.1437,-.1262,.1476,-.1262,.1476,-.1313,.1513,-.1313,.1513,-.1327,.1523,-.1327,.1523,-.1345,.1537,-.1345,.1537,-.1362,.1552,-.1362,.1552,-.1371,.1565,-.1371,.1565,-.1338,.1548,-.1338,.1548,-.1289,.1519,-.1289,.1519,-.124,.1491,-.124,.1491,-.1207,.1476,-.1207,.1476,-.1222,.15,-.1222,.15,-.1254,.1523,-.1254,.1523,-.1292,.1542,-.1292,.1542,-.1322,.1557,-.1322,.1557,-.1228,.1521,-.1228,.1521,-.1137,.1477,-.1137,.1477,-.1051,.1424,-.1051,.1424,-.0974,.1361,-.0974,.1361,-.0989,.1366,-.0989,.1366,-.1007,.1378,-.1007,.1378,-.1025,.1391,-.1025,.1391,-.1038,.1401,-.1038,.1401,-.1066,.142,-.1066,.142,-.1096,.1436,-.1096,.1436,-.1127,.1451,-.1127,.1451,-.1158,.1466,-.1158,.1466,-.1114,.1434,-.1114,.1434,-.107,.1403,-.107,.1403,-.1024,.1374,-.1024,.1374,-.0978,.1346,-.0978,.1346,-.0965,.1339,-.0965,.1339,-.0947,.1328,-.0947,.1328,-.093,.1316,-.093,.1316,-.0919,.1307,-.0919,.1307,-.0937,.131,-.0937,.131,-.0963,.1318,-.0963,.1318,-.0988,.1327,-.0988,.1327,-.1005,.1334,-.1005,.1334,-.1012,.1339,-.1012,.1339,-.1018,.1343,-.1018,.1343,-.1022,.1344,-.1022,.1344,-.1024,.134,-.1024,.134,-.1006,.1316,-.1006,.1316,-.0985,.1294,-.0985,.1294,-.0963,.1274,-.0963,.1274,-.0937,.1259,-.0937,.1259,-.0929,.1255,-.0929,.1255,-.0933,.1255,-.0933,.1255,-.0943,.1253,-.0943,.1253,-.0956,.1248,-.0956,.1248,-.0951,.1238,-.0951,.1238,-.094,.1232,-.094,.1232,-.0927,.1227,-.0927,.1227,-.0917,.1219,-.0917,.1219,-.092,.1216,-.092,.1216,-.0924,.1214,-.0924,.1214,-.0928,.1212,-.0928,.1212,-.0931,.121,-.0931,.121,-.0922,.1201,-.0922,.1201,-.0911,.1195,-.0911,.1195,-.0899,.1191,-.0899,.1191,-.0888,.1185,-.0888,.1185,-.0895,.1182,-.0895,.1182,-.0904,.1182,-.0904,.1182,-.0912,.1182,-.0912,.1182,-.0915,.1178,-.0915,.1178,-.0893,.1157,-.0893,.1157,-.0868,.1127,-.0868,.1127,-.0848,.1095,-.0848,.1095,-.0838,.1066,-.0838,.1066,-.0824,.106,-.0824,.106,-.0803,.1056,-.0803,.1056,-.0782,.105,-.0782,.105,-.077,.1043,-.077,.1043,-.0767,.102,-.0767,.102,-.0744,.1,-.0744,.1,-.0715,.0979,-.0715,.0979,-.07,.0953,-.07,.0953,-.0636,.0889,-.0636,.0889,-.0546,.0815,-.0546,.0815,-.0449,.0754,-.0449,.0754,-.0367,.0726,-.0367,.0726,-.0358,.0728,-.0358,.0728,-.0349,.0729,-.0349,.0729,-.0341,.0727,-.0341,.0727,-.0334,.0722,-.0334,.0722,-.0343,.0721,-.0343,.0721,-.0349,.0719,-.0349,.0719,-.0352,.0716,-.0352,.0716,-.0351,.071,-.0351,.071,-.0329,.07,-.0329,.07,-.0306,.0695,-.0306,.0695,-.0281,.0693,-.0281,.0693,-.0257,.0692,-.0257,.0692,-.0241,.0693,-.0241,.0693,-.0221,.0694,-.0221,.0694,-.0202,.0693,-.0202,.0693,-.0189,.0688,-.0189,.0688,-.0199,.0683,-.0199,.0683,-.0212,.0681,-.0212,.0681,-.0225,.068,-.0225,.068,-.0235,.0674,-.0235,.0674,-.0233,.0662,-.0233,.0662,-.0244,.0664,-.0244,.0664,-.0263,.067,-.0263,.067,-.0286,.0675,-.0286,.0675,-.0281,.0669,-.0281,.0669,-.0275,.0664,-.0275,.0664,-.0268,.066,-.0268,.066,-.0262,.0656,-.0262,.0656,-.0215,.0626,-.0215,.0626,-.0145,.0585,-.0145,.0585,-.0074,.0547,-.0074,.0547,-.0023,.0527,-.0023,.0527,.0025,.0532,.0025,.0532,.0072,.0543,.0072,.0543,.0119,.0555,.0119,.0555,.0166,.0561,.0166,.0561,.0182,.0557,.0182,.0557,.0204,.0553,.0204,.0553,.0224,.0548,.0224,.0548,.0232,.0544,.0232,.0544,.0184,.0527,.0184,.0527,.0113,.0508,.0113,.0508,.0041,.0492,.0041,.0492,-9e-4,.0484,-9e-4,.0484,-.0083,.0512,-.0083,.0512,-.0187,.0565,-.0187,.0565,-.0289,.0622,-.0289,.0622,-.0358,.0662,-.0358,.0662,-.0435,.0708,-.0435,.0708,-.051,.0755,-.051,.0755,-.0585,.0805,-.0585,.0805,-.0656,.0858,-.0656,.0858,-.0707,.09,-.0707,.09,-.0758,.0943,-.0758,.0943,-.0811,.0983,-.0811,.0983,-.0866,.1021,-.0866,.1021,-.0939,.1079,-.0939,.1079,-.1006,.1144,-.1006,.1144,-.1072,.1211,-.1072,.1211,-.1138,.1277,-.1138,.1277,-.1188,.1319,-.1188,.1319,-.1239,.1359,-.1239,.1359,-.1292,.1397,-.1292,.1397,-.1346,.1434,-.1346,.1434,-.1401,.1467,-.1401,.1467,-.1483,.1515,-.1483,.1515,-.1562,.1566,-.1562,.1566,-.161,.1607,-.161,.1607,-.1602,.1627,-.1602,.1627,-.1581,.164,-.1581,.164,-.1555,.165,-.1555,.165,-.153,.1657,-.153,.1657,-.1507,.1662,-.1507,.1662,-.1485,.1666,-.1485,.1666,-.1462,.1669,-.1462,.1669,-.1439,.1671,.1908,.2581,.191,.2535,.191,.2535,.1918,.2482,.1918,.2482,.1934,.2434,.1934,.2434,.1963,.2405,.1963,.2405,.1985,.24,.1985,.24,.1999,.2379,.1999,.2379,.2008,.235,.2008,.235,.2015,.2321,.2015,.2321,.2042,.2246,.2042,.2246,.2074,.2172,.2074,.2172,.2097,.2098,.2097,.2098,.2099,.2023,.2099,.2023,.2088,.1989,.2088,.1989,.208,.1962,.208,.1962,.2081,.1949,.2081,.1949,.2097,.196,.2097,.196,.2121,.1982,.2121,.1982,.2146,.2002,.2146,.2002,.2171,.2022,.2171,.2022,.2196,.2041,.2196,.2041,.2137,.1971,.2137,.1971,.2064,.1914,.2064,.1914,.1981,.1867,.1981,.1867,.1896,.1826,.1896,.1826,.1871,.1818,.1871,.1818,.1836,.1809,.1836,.1809,.1801,.1803,.1801,.1803,.1776,.1805,.1774,.1809,.1787,.1815,.1787,.1815,.1808,.1823,.1808,.1823,.1829,.1829,.1829,.1829,.1843,.1834,.1843,.1834,.1895,.1857,.1895,.1857,.1944,.1886,.1944,.1886,.1989,.1921,.1989,.1921,.2027,.1963,.2027,.1963,.2044,.2001,.2044,.2001,.2057,.2041,.2057,.2041,.2064,.2082,.2064,.2082,.2064,.2124,.2064,.2124,.2061,.2139,.2061,.2139,.2056,.2156,.2056,.2156,.2049,.2172,.2049,.2172,.2039,.218,.2039,.218,.2033,.2172,.2033,.2172,.2028,.216,.2028,.216,.2025,.2146,.2025,.2146,.2023,.2135,.2023,.2135,.1993,.207,.1993,.207,.1953,.2018,.1953,.2018,.19,.1979,.19,.1979,.1834,.1952,.1834,.1952,.1823,.1953,.1823,.1953,.1826,.1958,.1826,.1958,.1838,.1966,.1838,.1966,.1854,.1973,.1854,.1973,.1883,.1991,.1883,.1991,.1909,.2013,.1909,.2013,.1933,.2036,.1933,.2036,.1957,.2061,.1957,.2061,.1974,.2093,.1974,.2093,.1994,.2137,.1994,.2137,.201,.2181,.201,.2181,.2014,.2215,.2014,.2215,.2008,.221,.2008,.221,.2002,.22,.2002,.22,.1997,.219,.1997,.219,.1993,.2182,.1993,.2182,.1981,.2158,.1981,.2158,.1968,.2136,.1968,.2136,.1951,.2115,.1951,.2115,.1934,.2096,.1934,.2096,.187,.2057,.187,.2057,.18,.203,.18,.203,.1726,.2013,.1726,.2013,.1652,.2004,.1652,.2004,.1724,.2032,.1724,.2032,.1795,.2064,.1795,.2064,.1859,.2105,.1859,.2105,.1913,.2157,.1913,.2157,.1925,.2181,.1925,.2181,.1936,.2207,.1936,.2207,.1944,.2233,.1944,.2233,.195,.226,.195,.226,.1951,.2274,.1951,.2274,.1952,.2289,.1952,.2289,.195,.2303,.195,.2303,.1943,.2311,.1943,.2311,.1925,.2309,.1925,.2309,.1912,.2323,.1912,.2323,.1899,.2345,.1899,.2345,.1883,.2365,.1883,.2365,.1876,.2422,.1876,.2422,.1876,.2496,.1876,.2496,.1884,.2569,.1884,.2569,.1903,.2622,.1903,.2622,.1905,.2613,.1905,.2613,.1907,.2599,.1907,.2599,.1908,.2587,.1908,.2587,.1908,.2581,-.4651,.0913,-.4651,.0882,-.4651,.0882,-.4638,.0852,-.4638,.0852,-.462,.0822,-.462,.0822,-.4604,.0792,-.4604,.0792,-.4609,.0789,-.4609,.0789,-.4615,.0787,-.4615,.0787,-.4621,.0784,-.4621,.0784,-.4626,.0781,-.4626,.0781,-.4621,.0772,-.4621,.0772,-.4615,.0764,-.4615,.0764,-.4607,.0757,-.4607,.0757,-.4602,.0749,-.4602,.0749,-.4602,.0739,-.4602,.0739,-.4605,.073,-.4605,.073,-.461,.072,-.461,.072,-.4613,.071,-.4613,.071,-.4605,.0696,-.4605,.0696,-.4588,.0683,-.4588,.0683,-.4568,.0673,-.4568,.0673,-.4551,.0665,-.4551,.0665,-.4567,.0656,-.4567,.0656,-.4582,.0646,-.4582,.0646,-.4591,.0635,-.4591,.0635,-.459,.0621,-.459,.0621,-.4579,.0614,-.4579,.0614,-.4567,.0608,-.4567,.0608,-.4557,.0601,-.4557,.0601,-.455,.0592,-.455,.0592,-.4562,.0581,-.4562,.0581,-.4582,.0574,-.4582,.0574,-.4603,.057,-.4603,.057,-.4621,.0569,-.4621,.0569,-.4637,.0568,-.4637,.0568,-.4653,.0567,-.4653,.0567,-.4662,.057,-.4662,.057,-.466,.0577,-.466,.0577,-.4648,.0584,-.4648,.0584,-.4636,.0595,-.4636,.0595,-.4626,.0607,-.4626,.0607,-.4624,.062,-.4624,.062,-.4637,.0619,-.4637,.0619,-.4657,.0615,-.4657,.0615,-.4677,.0611,-.4677,.0611,-.469,.0608,-.469,.0608,-.466,.0623,-.466,.0623,-.4628,.064,-.4628,.064,-.4608,.0656,-.4608,.0656,-.4615,.0669,-.4615,.0669,-.4646,.0667,-.4646,.0667,-.4667,.0668,-.4667,.0668,-.4672,.0673,-.4672,.0673,-.4655,.0685,-.4655,.0685,-.4643,.0696,-.4643,.0696,-.4628,.0714,-.4628,.0714,-.4616,.073,-.4616,.073,-.4611,.0741,-.4611,.0741,-.4634,.0743,-.4634,.0743,-.4672,.0741,-.4672,.0741,-.4711,.0738,-.4711,.0738,-.4734,.074,-.4734,.074,-.4718,.0751,-.4718,.0751,-.4696,.076,-.4696,.076,-.4676,.077,-.4676,.077,-.4668,.0783,-.4668,.0783,-.4678,.0788,-.4678,.0788,-.4693,.079,-.4693,.079,-.4709,.0789,-.4709,.0789,-.4722,.0788,-.4722,.0788,-.4708,.0795,-.4708,.0795,-.4694,.08,-.4694,.08,-.4679,.0806,-.4679,.0806,-.4665,.0813,-.4665,.0813,-.4665,.0826,-.4665,.0826,-.4684,.0828,-.4684,.0828,-.4713,.0826,-.4713,.0826,-.474,.0825,-.474,.0825,-.4731,.0834,-.4731,.0834,-.4718,.084,-.4718,.084,-.4706,.0846,-.4706,.0846,-.4699,.0855,-.4699,.0855,-.4714,.0859,-.4714,.0859,-.4739,.0857,-.4739,.0857,-.4765,.0855,-.4765,.0855,-.4781,.0857,-.4781,.0857,-.4779,.0862,-.4779,.0862,-.4774,.0865,-.4774,.0865,-.4768,.0866,-.4768,.0866,-.4762,.0866,-.4762,.0866,-.4737,.0871,-.4737,.0871,-.4714,.088,-.4714,.088,-.4691,.0891,-.4691,.0891,-.4668,.0903,-.4668,.0903,-.4699,.0901,-.4699,.0901,-.4732,.0898,-.4732,.0898,-.4756,.0901,-.4756,.0901,-.4759,.0914,-.4759,.0914,-.4721,.0933,-.4721,.0933,-.4682,.0943,-.4682,.0943,-.4655,.0938,-.4655,.0938,-.4651,.0913,.1672,.2708,.1712,.2657,.1712,.2657,.1751,.259,.1751,.259,.1776,.2521,.1776,.2521,.1774,.246,.1774,.246,.1765,.2444,.1765,.2444,.1753,.2426,.1753,.2426,.1739,.2411,.1739,.2411,.1724,.2404,.1724,.2404,.1722,.2422,.1722,.2422,.1731,.2443,.1731,.2443,.1745,.2465,.1745,.2465,.1757,.2483,.1757,.2483,.1677,.2423,.1677,.2423,.1586,.2378,.1586,.2378,.1489,.2348,.1489,.2348,.1389,.2331,.1389,.2331,.1385,.2331,.1385,.2331,.1381,.2331,.1381,.2331,.1377,.2331,.1377,.2331,.1373,.2332,.1373,.2332,.1397,.2343,.1397,.2343,.1435,.2354,.1435,.2354,.1473,.2363,.1473,.2363,.1499,.237,.1499,.237,.1542,.2382,.1542,.2382,.1584,.2398,.1584,.2398,.1625,.2416,.1625,.2416,.1662,.244,.1662,.244,.169,.2475,.169,.2475,.1706,.2514,.1706,.2514,.1705,.255,.1705,.255,.1682,.258,.1681,.2575,.168,.255,.168,.255,.1668,.2522,.1668,.2522,.165,.2496,.165,.2496,.1631,.2476,.1631,.2476,.1618,.2466,.1618,.2466,.1605,.2457,.1605,.2457,.1593,.2454,.1593,.2454,.1586,.246,.1586,.246,.1594,.2474,.1594,.2474,.1606,.249,.1606,.249,.1614,.2506,.1614,.2506,.1613,.252,.1613,.252,.1609,.2517,.1609,.2517,.1607,.2512,.1607,.2512,.1605,.2507,.1605,.2507,.1603,.2503,.1603,.2503,.1595,.2498,.1595,.2498,.1585,.2495,.1585,.2495,.1575,.2496,.1575,.2496,.1567,.25,.1567,.25,.159,.252,.159,.252,.1616,.2538,.1616,.2538,.1631,.2552,.1631,.2552,.1623,.2557,.1623,.2557,.1605,.2551,.1605,.2551,.1587,.2545,.1587,.2545,.157,.2544,.157,.2544,.1559,.2553,.1559,.2553,.1563,.2558,.1563,.2558,.1571,.256,.1571,.256,.158,.256,.158,.256,.1588,.2561,.1588,.2561,.1582,.2574,.1582,.2574,.1563,.2576,.1563,.2576,.1539,.2572,.1539,.2572,.1515,.2566,.1515,.2566,.1532,.2576,.1532,.2576,.1548,.2587,.1548,.2587,.1561,.26,.1561,.26,.1567,.2616,.1567,.2616,.1574,.2622,.1574,.2622,.1582,.2626,.1582,.2626,.159,.263,.159,.263,.1598,.2635,.1598,.2635,.1607,.2654,.1607,.2654,.1616,.2685,.1616,.2685,.1626,.2715,.1626,.2715,.1638,.2732,.1638,.2732,.1646,.2728,.1646,.2728,.1657,.272,.1657,.272,.1667,.2712,.1667,.2712,.1672,.2708,-.1522,.196,-.1517,.1958,-.1517,.1958,-.1512,.1956,-.1512,.1956,-.1506,.1955,-.1506,.1955,-.15,.1954,-.15,.1954,-.1486,.1961,-.1486,.1961,-.1473,.1972,-.1473,.1972,-.1459,.1982,-.1459,.1982,-.1445,.1986,-.1445,.1986,-.143,.1977,-.143,.1977,-.1412,.1964,-.1412,.1964,-.1394,.1953,-.1394,.1953,-.138,.1952,-.138,.1952,-.1375,.1961,-.1375,.1961,-.1371,.197,-.1371,.197,-.1366,.1979,-.1366,.1979,-.136,.1986,-.136,.1986,-.1351,.1984,-.1351,.1984,-.1339,.1979,-.1339,.1979,-.1328,.1974,-.1328,.1974,-.132,.1969,-.132,.1969,-.1301,.1966,-.1301,.1966,-.1282,.1966,-.1282,.1966,-.1262,.1968,-.1262,.1968,-.1242,.1967,-.1242,.1967,-.1228,.1967,-.1228,.1967,-.1214,.197,-.1214,.197,-.12,.1977,-.12,.1977,-.1187,.1984,-.1187,.1984,-.1179,.1983,-.1179,.1983,-.1172,.1978,-.1172,.1978,-.1166,.1973,-.1166,.1973,-.1159,.1967,-.1159,.1967,-.1147,.1962,-.1147,.1962,-.1133,.1959,-.1133,.1959,-.112,.1955,-.112,.1955,-.1112,.1947,-.1112,.1947,-.1105,.1949,-.1105,.1949,-.1099,.1955,-.1099,.1955,-.1093,.1962,-.1093,.1962,-.1087,.1968,-.1087,.1968,-.1075,.1966,-.1075,.1966,-.1062,.1955,-.1062,.1955,-.1048,.1942,-.1048,.1942,-.1037,.1933,-.1037,.1933,-.1027,.1939,-.1027,.1939,-.1018,.1947,-.1018,.1947,-.1008,.1954,-.1008,.1954,-.0998,.1956,-.0998,.1956,-.0986,.1951,-.0986,.1951,-.0974,.1944,-.0974,.1944,-.0962,.1936,-.0962,.1936,-.095,.193,-.095,.193,-.0944,.1933,-.0944,.1933,-.0939,.194,-.0939,.194,-.0934,.1948,-.0934,.1948,-.0929,.1954,-.0929,.1954,-.092,.1951,-.092,.1951,-.0912,.1946,-.0912,.1946,-.0904,.194,-.0904,.194,-.0896,.1934,-.0896,.1934,-.087,.193,-.087,.193,-.0841,.1932,-.0841,.1932,-.0814,.1932,-.0814,.1932,-.0794,.1921,-.0794,.1921,-.0764,.1908,-.0764,.1908,-.0729,.1906,-.0729,.1906,-.0693,.1905,-.0693,.1905,-.0663,.1893,-.0663,.1893,-.066,.186,-.066,.186,-.0665,.1821,-.0665,.1821,-.0678,.1784,-.0678,.1784,-.0697,.1758,-.0697,.1758,-.0704,.1761,-.0704,.1761,-.0704,.1769,-.0704,.1769,-.0701,.178,-.0701,.178,-.0697,.1791,-.0697,.1791,-.0694,.1815,-.0694,.1815,-.0693,.184,-.0693,.184,-.0698,.1863,-.0698,.1863,-.0711,.1877,-.0711,.1877,-.0725,.1855,-.0725,.1855,-.0741,.1819,-.0741,.1819,-.0757,.1783,-.0757,.1783,-.0769,.1759,-.0769,.1759,-.0773,.1765,-.0773,.1765,-.0772,.1775,-.0772,.1775,-.0768,.1785,-.0768,.1785,-.0765,.1794,-.0765,.1794,-.0765,.1823,-.0765,.1823,-.0771,.185,-.0771,.185,-.0785,.1872,-.0785,.1872,-.0808,.1884,-.0808,.1884,-.0819,.1865,-.0819,.1865,-.0825,.1827,-.0825,.1827,-.0831,.1788,-.0831,.1788,-.0841,.1767,-.0841,.1767,-.0846,.1799,-.0846,.1799,-.0847,.1832,-.0847,.1832,-.085,.1864,-.085,.1864,-.0858,.1895,-.0858,.1895,-.0871,.1902,-.0871,.1902,-.088,.1885,-.088,.1885,-.0886,.1855,-.0886,.1855,-.0892,.1824,-.0892,.1824,-.0901,.1853,-.0901,.1853,-.0912,.1884,-.0912,.1884,-.0925,.1904,-.0925,.1904,-.0944,.1903,-.0944,.1903,-.095,.1888,-.095,.1888,-.0953,.1872,-.0953,.1872,-.0954,.1856,-.0954,.1856,-.0955,.184,-.0955,.184,-.0958,.185,-.0958,.185,-.0962,.1863,-.0962,.1863,-.0967,.1876,-.0967,.1876,-.0972,.1884,-.0972,.1884,-.0975,.188,-.0975,.188,-.0978,.1874,-.0978,.1874,-.098,.1869,-.098,.1869,-.0984,.1865,-.0984,.1865,-.0991,.1877,-.0991,.1877,-.0996,.189,-.0996,.189,-.1002,.1902,-.1002,.1902,-.1011,.1911,-.1011,.1911,-.1022,.1914,-.1022,.1914,-.1031,.1913,-.1031,.1913,-.1038,.1907,-.1038,.1907,-.1041,.1896,-.1041,.1896,-.1041,.1872,-.1041,.1872,-.104,.1834,-.104,.1834,-.104,.1796,-.104,.1796,-.1039,.1772,-.1039,.1772,-.1049,.1803,-.1049,.1803,-.1058,.1835,-.1058,.1835,-.1069,.1866,-.1069,.1866,-.1081,.1896,-.1081,.1896,-.1085,.1904,-.1085,.1904,-.109,.1912,-.109,.1912,-.1096,.1917,-.1096,.1917,-.1103,.1917,-.1103,.1917,-.1103,.1909,-.1103,.1909,-.1102,.1902,-.1102,.1902,-.1102,.1895,-.1102,.1895,-.1103,.1888,-.1103,.1888,-.1114,.1889,-.1114,.1889,-.1125,.19,-.1125,.19,-.1136,.1914,-.1136,.1914,-.1147,.1924,-.1147,.1924,-.1157,.1921,-.1157,.1921,-.116,.1911,-.116,.1911,-.116,.1899,-.116,.1899,-.1157,.1886,-.1157,.1886,-.1155,.1863,-.1155,.1863,-.1155,.1839,-.1155,.1839,-.1156,.1816,-.1156,.1816,-.1159,.1792,-.1159,.1792,-.1167,.1821,-.1167,.1821,-.1176,.1863,-.1176,.1863,-.1186,.1904,-.1186,.1904,-.1199,.1929,-.1199,.1929,-.121,.1914,-.121,.1914,-.1213,.1889,-.1213,.1889,-.1212,.1863,-.1212,.1863,-.1211,.1841,-.1211,.1841,-.1219,.187,-.1219,.187,-.123,.1899,-.123,.1899,-.1244,.1925,-.1244,.1925,-.1266,.1943,-.1266,.1943,-.127,.1939,-.127,.1939,-.1271,.1931,-.1271,.1931,-.1271,.1923,-.1271,.1923,-.1273,.1915,-.1273,.1915,-.1281,.1927,-.1281,.1927,-.1287,.1938,-.1287,.1938,-.1292,.1943,-.1292,.1943,-.1295,.1937,-.1295,.1937,-.1291,.1915,-.1291,.1915,-.1287,.1883,-.1287,.1883,-.1284,.185,-.1284,.185,-.1284,.1828,-.1287,.183,-.1304,.1873,-.1304,.1873,-.1319,.1916,-.1319,.1916,-.134,.1943,-.134,.1943,-.1368,.1938,-.1368,.1938,-.1365,.1907,-.1365,.1907,-.1349,.1867,-.1349,.1867,-.1335,.1829,-.1335,.1829,-.1342,.1808,-.1342,.1808,-.1356,.1829,-.1356,.1829,-.1373,.1865,-.1373,.1865,-.1388,.1901,-.1388,.1901,-.1401,.1924,-.1401,.1924,-.1418,.1931,-.1418,.1931,-.1423,.1908,-.1423,.1908,-.1421,.187,-.1421,.187,-.1419,.183,-.1419,.183,-.1425,.1852,-.1425,.1852,-.1433,.1884,-.1433,.1884,-.1443,.1915,-.1443,.1915,-.1452,.1935,-.1452,.1935,-.1459,.1931,-.1459,.1931,-.1463,.1923,-.1463,.1923,-.1467,.1915,-.1467,.1915,-.1473,.1908,-.1473,.1908,-.1478,.191,-.1478,.191,-.1483,.1914,-.1483,.1914,-.1487,.1917,-.1487,.1917,-.1493,.1918,-.1493,.1918,-.1495,.1911,-.1495,.1911,-.1498,.1904,-.1498,.1904,-.1501,.1898,-.1501,.1898,-.1507,.1894,-.1507,.1894,-.1517,.1901,-.1517,.1901,-.1529,.1914,-.1529,.1914,-.1542,.1929,-.1542,.1929,-.1552,.1937,-.1552,.1937,-.1562,.1939,-.1562,.1939,-.1568,.1946,-.1568,.1946,-.157,.1956,-.157,.1956,-.1566,.1966,-.1566,.1966,-.1557,.1967,-.1557,.1967,-.1542,.1965,-.1542,.1965,-.1528,.1962,-.1528,.1962,-.1522,.196,.1632,.2961,.1636,.2873,.1636,.2873,.1624,.2783,.1624,.2783,.1595,.2699,.1595,.2699,.1544,.2628,.1544,.2628,.1401,.2555,.1401,.2555,.1236,.2524,.1236,.2524,.1074,.2542,.1074,.2542,.094,.2615,.094,.2615,.0952,.2611,.0952,.2611,.0969,.2602,.0969,.2602,.0985,.2593,.0985,.2593,.0996,.2588,.0996,.2588,.1207,.2555,.1207,.2555,.1401,.2603,.1401,.2603,.1545,.2727,.1545,.2727,.1608,.2916,.1608,.2916,.1607,.2937,.1607,.2937,.1607,.2968,.1607,.2968,.1608,.2998,.1608,.2998,.1611,.3018,.1611,.3018,.1623,.3011,.1623,.3011,.1629,.2991,.1629,.2991,.1631,.297,.1631,.297,.1632,.2961,-.4652,.1399,-.4648,.138,-.4648,.138,-.4654,.1349,-.4654,.1349,-.466,.1317,-.466,.1317,-.4659,.1296,-.4659,.1296,-.4654,.1291,-.4654,.1291,-.4649,.1287,-.4649,.1287,-.4643,.1283,-.4643,.1283,-.4638,.1278,-.4638,.1278,-.4642,.1265,-.4642,.1265,-.4658,.1255,-.4658,.1255,-.4675,.1244,-.4675,.1244,-.468,.1231,-.468,.1231,-.4673,.1226,-.4673,.1226,-.4665,.122,-.4665,.122,-.4659,.1213,-.4659,.1213,-.4658,.1206,-.4658,.1206,-.4663,.1201,-.4663,.1201,-.467,.1198,-.467,.1198,-.4677,.1194,-.4677,.1194,-.4683,.119,-.4683,.119,-.4681,.118,-.4681,.118,-.4673,.1172,-.4673,.1172,-.4663,.1164,-.4663,.1164,-.4655,.1156,-.4655,.1156,-.4657,.115,-.4657,.115,-.4661,.1144,-.4661,.1144,-.4665,.1139,-.4665,.1139,-.467,.1134,-.467,.1134,-.4674,.1121,-.4674,.1121,-.4675,.1107,-.4675,.1107,-.4672,.1094,-.4672,.1094,-.4665,.1083,-.4665,.1083,-.4658,.1079,-.4658,.1079,-.4652,.1075,-.4652,.1075,-.4647,.107,-.4647,.107,-.4645,.1064,-.4645,.1064,-.4652,.1055,-.4652,.1055,-.4662,.1047,-.4662,.1047,-.4672,.104,-.4672,.104,-.4677,.103,-.4677,.103,-.4673,.1015,-.4673,.1015,-.4668,.1001,-.4668,.1001,-.4665,.0988,-.4665,.0988,-.4672,.098,-.4672,.098,-.4699,.0973,-.4699,.0973,-.4738,.0967,-.4738,.0967,-.4776,.0962,-.4776,.0962,-.4803,.0963,-.4803,.0963,-.4782,.0973,-.4782,.0973,-.4749,.0982,-.4749,.0982,-.4716,.0992,-.4716,.0992,-.4699,.1005,-.4699,.1005,-.4703,.1009,-.4703,.1009,-.4709,.1011,-.4709,.1011,-.4715,.1012,-.4715,.1012,-.4721,.1012,-.4721,.1012,-.4744,.1015,-.4744,.1015,-.4766,.1024,-.4766,.1024,-.4787,.1035,-.4787,.1035,-.4808,.1046,-.4808,.1046,-.4789,.1051,-.4789,.1051,-.477,.1055,-.477,.1055,-.4751,.1058,-.4751,.1058,-.4732,.1059,-.4732,.1059,-.4722,.1058,-.4722,.1058,-.4711,.1057,-.4711,.1057,-.4701,.1058,-.4701,.1058,-.4691,.1062,-.4691,.1062,-.4699,.1069,-.4699,.1069,-.4717,.1075,-.4717,.1075,-.4739,.1082,-.4739,.1082,-.4753,.109,-.4753,.109,-.4744,.1091,-.4744,.1091,-.4735,.1091,-.4735,.1091,-.4727,.1091,-.4727,.1091,-.472,.1095,-.472,.1095,-.4736,.1109,-.4736,.1109,-.4763,.1116,-.4763,.1116,-.4792,.112,-.4792,.112,-.4817,.1123,-.4817,.1123,-.4797,.1125,-.4797,.1125,-.4778,.1127,-.4778,.1127,-.4758,.1129,-.4758,.1129,-.4739,.113,-.4739,.113,-.4728,.113,-.4728,.113,-.4718,.1131,-.4718,.1131,-.471,.1134,-.471,.1134,-.4707,.1141,-.4707,.1141,-.473,.115,-.473,.115,-.4768,.1158,-.4768,.1158,-.4807,.1165,-.4807,.1165,-.4831,.1172,-.4831,.1172,-.4807,.1181,-.4807,.1181,-.4767,.1188,-.4767,.1188,-.4728,.1195,-.4728,.1195,-.4707,.1207,-.4707,.1207,-.4729,.122,-.4729,.122,-.4766,.1228,-.4766,.1228,-.4805,.1234,-.4805,.1234,-.4833,.124,-.4833,.124,-.4832,.1241,-.4832,.1241,-.4831,.1242,-.4831,.1242,-.4831,.1243,-.483,.1244,-.4795,.1247,-.4795,.1247,-.4757,.1249,-.4757,.1249,-.4725,.1257,-.4725,.1257,-.4711,.1278,-.4711,.1278,-.4731,.1282,-.4731,.1282,-.4758,.1292,-.4758,.1292,-.4786,.1304,-.4786,.1304,-.4805,.1312,-.4805,.1312,-.4785,.1309,-.4785,.1309,-.4756,.1305,-.4756,.1305,-.4727,.1303,-.4727,.1303,-.4707,.1304,-.4707,.1304,-.4713,.1311,-.4713,.1311,-.4722,.1315,-.4722,.1315,-.4732,.1319,-.4732,.1319,-.474,.1325,-.474,.1325,-.4731,.1328,-.4731,.1328,-.4714,.1327,-.4714,.1327,-.4698,.1324,-.4698,.1324,-.4685,.1325,-.4685,.1325,-.4702,.1341,-.4702,.1341,-.4731,.1357,-.4731,.1357,-.4761,.1372,-.4761,.1372,-.4784,.1382,-.4784,.1382,-.4756,.1387,-.4756,.1387,-.4717,.1395,-.4717,.1395,-.4679,.14,-.4679,.14,-.4652,.1399,.1319,.3026,.1323,.302,.1323,.302,.1328,.3017,.1328,.3017,.1333,.3015,.1333,.3015,.1341,.3016,.1341,.3016,.1381,.299,.1381,.299,.1423,.2944,.1423,.2944,.1461,.2891,.1461,.2891,.1487,.2849,.1487,.2849,.15,.2813,.15,.2813,.1504,.2782,.1504,.2782,.15,.2752,.15,.2752,.1487,.2716,.1487,.2716,.1454,.2678,.1454,.2678,.141,.265,.141,.265,.136,.263,.136,.263,.1309,.2616,.1309,.2616,.128,.2612,.128,.2612,.1239,.2607,.1239,.2607,.1199,.2604,.1199,.2604,.1171,.2606,.1171,.2606,.1198,.262,.1198,.262,.1244,.2633,.1244,.2633,.129,.2645,.129,.2645,.1321,.2655,.1321,.2655,.134,.2668,.134,.2668,.1358,.2683,.1358,.2683,.1375,.27,.1375,.27,.1389,.2718,.1389,.2718,.1388,.2732,.1388,.2732,.1386,.2749,.1386,.2749,.1382,.2765,.1382,.2765,.1375,.2775,.1375,.2775,.1366,.2766,.1366,.2766,.1353,.275,.1353,.275,.1341,.2734,.1341,.2734,.1332,.2724,.1332,.2724,.1315,.2717,.1315,.2717,.1296,.2714,.1296,.2714,.1277,.2713,.1277,.2713,.1259,.2713,.1259,.2713,.1268,.2725,.1268,.2725,.128,.2743,.128,.2743,.1291,.2761,.1291,.2761,.1296,.2775,.1296,.2775,.1286,.2771,.1286,.2771,.1277,.2764,.1277,.2764,.1268,.2756,.1268,.2756,.126,.2748,.126,.2748,.1241,.2736,.1241,.2736,.122,.2726,.122,.2726,.1198,.2719,.1198,.2719,.1176,.2714,.1176,.2714,.1196,.2724,.1196,.2724,.1215,.2734,.1215,.2734,.1233,.2746,.1233,.2746,.1249,.2761,.1249,.2761,.126,.2774,.126,.2774,.1274,.2789,.1274,.2789,.1287,.2806,.1287,.2806,.129,.282,.129,.282,.1276,.2826,.1276,.2826,.1258,.2828,.1258,.2828,.1241,.2827,.1241,.2827,.1227,.2822,.1227,.2822,.1219,.2816,.1219,.2816,.121,.2811,.121,.2811,.1201,.2808,.1201,.2808,.1192,.281,.1192,.281,.1171,.281,.1171,.281,.115,.2807,.115,.2807,.1129,.2803,.1129,.2803,.1108,.2797,.1108,.2797,.1132,.2812,.1132,.2812,.117,.2837,.117,.2837,.1207,.2861,.1207,.2861,.1231,.2876,.1231,.2876,.1252,.2901,.1252,.2901,.1278,.2936,.1278,.2936,.1302,.2972,.1302,.2972,.1314,.3001,.1314,.3001,.1304,.2996,.1304,.2996,.1294,.2984,.1294,.2984,.1285,.2971,.1285,.2971,.1278,.2959,.1278,.2959,.122,.2909,.122,.2909,.1129,.2851,.1129,.2851,.1034,.2798,.1034,.2798,.0963,.2765,.0963,.2765,.0932,.2757,.0932,.2757,.0889,.2748,.0889,.2748,.0846,.2741,.0846,.2741,.0815,.274,.0815,.274,.0838,.2752,.0838,.2752,.0864,.2761,.0864,.2761,.089,.2767,.089,.2767,.0915,.2774,.0915,.2774,.1009,.2812,.1009,.2812,.1096,.2864,.1096,.2864,.1177,.2927,.1177,.2927,.125,.2996,.125,.2996,.1262,.301,.1262,.301,.1277,.3026,.1277,.3026,.1293,.3039,.1293,.3039,.1308,.3043,.1308,.3043,.1311,.3039,.1311,.3039,.1315,.3034,.1315,.3034,.1318,.3028,.1318,.3028,.1319,.3026,.0742,.3513,.0748,.3504,.0748,.3504,.0752,.3495,.0752,.3495,.0754,.3484,.0754,.3484,.0754,.3474,.0754,.3474,.0757,.346,.0757,.346,.0769,.3449,.0769,.3449,.0786,.3441,.0786,.3441,.0803,.3434,.0803,.3434,.0864,.3389,.0864,.3389,.092,.3331,.092,.3331,.0957,.3265,.0957,.3265,.096,.3198,.096,.3198,.0947,.3179,.0947,.3179,.0931,.3157,.0931,.3157,.0917,.3139,.0917,.3139,.0914,.313,.0914,.313,.0973,.316,.0973,.316,.1019,.3211,.1019,.3211,.1056,.3272,.1056,.3272,.1082,.3336,.1082,.3336,.1085,.3351,.1085,.3351,.1089,.3373,.1089,.3373,.1095,.3394,.1095,.3394,.1101,.3408,.1101,.3408,.1115,.3377,.1115,.3377,.1118,.3336,.1118,.3336,.1112,.3293,.1112,.3293,.1102,.3257,.1102,.3257,.1095,.3245,.1095,.3245,.1086,.3229,.1086,.3229,.1079,.3213,.1079,.3213,.1078,.32,.1078,.32,.109,.321,.109,.321,.1102,.3229,.1102,.3229,.1114,.3249,.1114,.3249,.1123,.3263,.1123,.3263,.1141,.3246,.1141,.3246,.1158,.3218,.1158,.3218,.1171,.3187,.1171,.3187,.118,.3162,.118,.3162,.1183,.3136,.1183,.3136,.1182,.3106,.1182,.3106,.1176,.3076,.1176,.3076,.1164,.3055,.1164,.3055,.1148,.306,.1148,.306,.1139,.308,.1139,.308,.1133,.3106,.1133,.3106,.1125,.313,.1125,.313,.1115,.3139,.1115,.3139,.1106,.3145,.1106,.3145,.1094,.3146,.1094,.3146,.108,.3143,.108,.3143,.1073,.314,.1073,.314,.1066,.3136,.1066,.3136,.1058,.3134,.1058,.3134,.1051,.3133,.1051,.3133,.1047,.3147,.1047,.3147,.1045,.3155,.1045,.3155,.104,.3157,.104,.3157,.103,.3152,.103,.3152,.0952,.3116,.0952,.3116,.0873,.3082,.0873,.3082,.0795,.3047,.0795,.3047,.072,.3006,.072,.3006,.0707,.2997,.0707,.2997,.0688,.2984,.0688,.2984,.0669,.2972,.0669,.2972,.0655,.2965,.0655,.2965,.0684,.2998,.0684,.2998,.0731,.3036,.0731,.3036,.0782,.3072,.0782,.3072,.0821,.3095,.0821,.3095,.0848,.3122,.0848,.3122,.0873,.3152,.0873,.3152,.0895,.3184,.0895,.3184,.0914,.3217,.0914,.3217,.092,.3242,.092,.3242,.0919,.3269,.0919,.3269,.0914,.3295,.0914,.3295,.0904,.3319,.0904,.3319,.0894,.3321,.0894,.3321,.0892,.3306,.0892,.3306,.0895,.3282,.0895,.3282,.09,.3259,.09,.3259,.0897,.3227,.0897,.3227,.0889,.3194,.0889,.3194,.0876,.3172,.0876,.3172,.0859,.3175,.0859,.3175,.0872,.3213,.0872,.3213,.0883,.3239,.0883,.3239,.0884,.3247,.0884,.3247,.0866,.3231,.0866,.3231,.0841,.3215,.0841,.3215,.0815,.3202,.0815,.3202,.0788,.319,.0788,.319,.076,.318,.076,.318,.0751,.3182,.0751,.3182,.0761,.3189,.0761,.3189,.078,.32,.078,.32,.08,.3209,.08,.3209,.0814,.3217,.0814,.3217,.0831,.3228,.0831,.3228,.0845,.324,.0845,.324,.0853,.3253,.0853,.3253,.0846,.3254,.0846,.3254,.0836,.3247,.0836,.3247,.0826,.3237,.0826,.3237,.0815,.3231,.0815,.3231,.0803,.3241,.0803,.3241,.079,.3253,.079,.3253,.078,.3266,.078,.3266,.0778,.328,.0778,.328,.078,.3314,.078,.3314,.077,.335,.077,.335,.0751,.3378,.0751,.3378,.0724,.339,.0724,.339,.0718,.3385,.0718,.3385,.071,.3378,.071,.3378,.0703,.3369,.0703,.3369,.0697,.3364,.0697,.3364,.0653,.3326,.0653,.3326,.0588,.3274,.0588,.3274,.0522,.3224,.0522,.3224,.0472,.3196,.0472,.3196,.0507,.3271,.0507,.3271,.0571,.3333,.0571,.3333,.0641,.3394,.0641,.3394,.0692,.3465,.0692,.3465,.0696,.3479,.0696,.3479,.0702,.3498,.0702,.3498,.0709,.3516,.0709,.3516,.0718,.3527,.0718,.3527,.0725,.3525,.0725,.3525,.0732,.352,.0732,.352,.0739,.3516,.0739,.3516,.0742,.3513,-.3944,.2706,-.3931,.27,-.3931,.27,-.3913,.2694,-.3913,.2694,-.3895,.2687,-.3895,.2687,-.3885,.2679,-.3885,.2679,-.3893,.2668,-.3893,.2668,-.3909,.2658,-.3909,.2658,-.3929,.2651,-.3929,.2651,-.3944,.2643,-.3944,.2643,-.3952,.2634,-.3952,.2634,-.3957,.2624,-.3957,.2624,-.3962,.2613,-.3962,.2613,-.3969,.2603,-.3969,.2603,-.398,.2598,-.398,.2598,-.3992,.2596,-.3992,.2596,-.4004,.2595,-.4004,.2595,-.4016,.2592,-.4016,.2592,-.4022,.2585,-.4022,.2585,-.4026,.2576,-.4026,.2576,-.4028,.2566,-.4028,.2566,-.403,.2556,-.403,.2556,-.4047,.2541,-.4047,.2541,-.4073,.2528,-.4073,.2528,-.4095,.2514,-.4095,.2514,-.4101,.2499,-.4101,.2499,-.4094,.2479,-.4094,.2479,-.4097,.2466,-.4097,.2466,-.4107,.2463,-.4107,.2463,-.4121,.2477,-.4121,.2477,-.4133,.2489,-.4133,.2489,-.4151,.2506,-.4151,.2506,-.4169,.2523,-.4169,.2523,-.418,.2536,-.418,.2536,-.4171,.2539,-.4171,.2539,-.416,.2534,-.416,.2534,-.4149,.2527,-.4149,.2527,-.4138,.2521,-.4138,.2521,-.4136,.2525,-.4136,.2525,-.4134,.2529,-.4134,.2529,-.4131,.2534,-.4131,.2534,-.4126,.2537,-.4126,.2537,-.4109,.2544,-.4109,.2544,-.4121,.256,-.4121,.256,-.4148,.2584,-.4148,.2584,-.4173,.2613,-.4173,.2613,-.415,.2608,-.415,.2608,-.4114,.2594,-.4114,.2594,-.408,.2578,-.408,.2578,-.4063,.2567,-.4063,.2567,-.4055,.2567,-.4055,.2567,-.4048,.2573,-.4048,.2573,-.4042,.2582,-.4042,.2582,-.404,.2592,-.404,.2592,-.4054,.2607,-.4054,.2607,-.408,.2627,-.408,.2627,-.4104,.2648,-.4104,.2648,-.4116,.2664,-.4116,.2664,-.4087,.2654,-.4087,.2654,-.4059,.2639,-.4059,.2639,-.403,.2626,-.403,.2626,-.4001,.2622,-.4001,.2622,-.3991,.2628,-.3991,.2628,-.399,.2636,-.399,.2636,-.3996,.2645,-.3996,.2645,-.4008,.2653,-.4008,.2653,-.4025,.2668,-.4025,.2668,-.4047,.2691,-.4047,.2691,-.4068,.2716,-.4068,.2716,-.4081,.2733,-.4081,.2733,-.4072,.273,-.4072,.273,-.4062,.2723,-.4062,.2723,-.4052,.2715,-.4052,.2715,-.4044,.2709,-.4044,.2709,-.4015,.2687,-.4015,.2687,-.3984,.2668,-.3984,.2668,-.3962,.266,-.3962,.266,-.3959,.2674,-.3959,.2674,-.3977,.2705,-.3977,.2705,-.3999,.2733,-.3999,.2733,-.402,.2762,-.402,.2762,-.4038,.2793,-.4038,.2793,-.4033,.2797,-.4033,.2797,-.4026,.2792,-.4026,.2792,-.4017,.2781,-.4017,.2781,-.401,.2771,-.401,.2771,-.3994,.2754,-.3994,.2754,-.3978,.2737,-.3978,.2737,-.3961,.2721,-.3961,.2721,-.3944,.2706,-.0986,.3644,-.097,.3638,-.097,.3638,-.0954,.3633,-.0954,.3633,-.0938,.3629,-.0938,.3629,-.0921,.3627,-.0921,.3627,-.088,.3613,-.088,.3613,-.0832,.3588,-.0832,.3588,-.079,.3558,-.079,.3558,-.0763,.3526,-.0763,.3526,-.0728,.3519,-.0728,.3519,-.0675,.3524,-.0675,.3524,-.0621,.3533,-.0621,.3533,-.0582,.3537,-.0582,.3537,-.0532,.353,-.0532,.353,-.0482,.3519,-.0482,.3519,-.0433,.3505,-.0433,.3505,-.0386,.3488,-.0386,.3488,-.0366,.348,-.0366,.348,-.0346,.3469,-.0346,.3469,-.0331,.3455,-.0331,.3455,-.0327,.3438,-.0327,.3438,-.0335,.3438,-.0335,.3438,-.0343,.3441,-.0343,.3441,-.0351,.3445,-.0351,.3445,-.0359,.3449,-.0359,.3449,-.0412,.3467,-.0412,.3467,-.0467,.3478,-.0467,.3478,-.0523,.3482,-.0523,.3482,-.058,.3479,-.058,.3479,-.0699,.3423,-.0699,.3423,-.0775,.3324,-.0775,.3324,-.0805,.32,-.0805,.32,-.0785,.3067,-.0785,.3067,-.074,.3004,-.074,.3004,-.068,.2955,-.068,.2955,-.0611,.293,-.0611,.293,-.0539,.2939,-.0539,.2939,-.0511,.2968,-.0511,.2968,-.0498,.3001,-.0498,.3001,-.05,.3036,-.05,.3036,-.0519,.3069,-.0519,.3069,-.0529,.3074,-.0529,.3074,-.0543,.3082,-.0543,.3082,-.0556,.309,-.0556,.309,-.0564,.3097,-.0564,.3097,-.054,.3095,-.054,.3095,-.0516,.3082,-.0516,.3082,-.0494,.3062,-.0494,.3062,-.0478,.3042,-.0478,.3042,-.0473,.3004,-.0473,.3004,-.0485,.2966,-.0485,.2966,-.0509,.2932,-.0509,.2932,-.054,.2906,-.054,.2906,-.068,.2904,-.068,.2904,-.0785,.2981,-.0785,.2981,-.0845,.3109,-.0845,.3109,-.0846,.3261,-.0846,.3261,-.0823,.3318,-.0823,.3318,-.0796,.3373,-.0796,.3373,-.0766,.3427,-.0766,.3427,-.0733,.348,-.0733,.348,-.0761,.3469,-.0761,.3469,-.0788,.3457,-.0788,.3457,-.0815,.3446,-.0815,.3446,-.0841,.3433,-.0841,.3433,-.0936,.3366,-.0936,.3366,-.1009,.329,-.1009,.329,-.1064,.3201,-.1064,.3201,-.1105,.3093,-.1105,.3093,-.1118,.3009,-.1118,.3009,-.1122,.2919,-.1122,.2919,-.1105,.284,-.1105,.284,-.1055,.2791,-.1055,.2791,-.1059,.2809,-.1059,.2809,-.1072,.2832,-.1072,.2832,-.1086,.2855,-.1086,.2855,-.1096,.2873,-.1096,.2873,-.11,.2885,-.11,.2885,-.1104,.2899,-.1104,.2899,-.1106,.2913,-.1106,.2913,-.1102,.2923,-.1102,.2923,-.1096,.2916,-.1096,.2916,-.1091,.2907,-.1091,.2907,-.1087,.2898,-.1087,.2898,-.1084,.2889,-.1084,.2889,-.1067,.2856,-.1067,.2856,-.1046,.2825,-.1046,.2825,-.1023,.2796,-.1023,.2796,-.0998,.2769,-.0998,.2769,-.0985,.2757,-.0985,.2757,-.0974,.2754,-.0974,.2754,-.0971,.276,-.0971,.276,-.0979,.2775,-.0979,.2775,-.0992,.279,-.0992,.279,-.1003,.2807,-.1003,.2807,-.1012,.2825,-.1012,.2825,-.1017,.2844,-.1017,.2844,-.1017,.2846,-.1017,.2846,-.1017,.2848,-.1017,.2848,-.1016,.285,-.1016,.285,-.1015,.2851,-.1015,.2851,-.0977,.2817,-.0977,.2817,-.0937,.2764,-.0937,.2764,-.0896,.272,-.0896,.272,-.0857,.2709,-.0857,.2709,-.0877,.2733,-.0877,.2733,-.091,.2765,-.091,.2765,-.0943,.2798,-.0943,.2798,-.096,.2823,-.096,.2823,-.0944,.2812,-.0944,.2812,-.0921,.2793,-.0921,.2793,-.0898,.2774,-.0898,.2774,-.0883,.2762,-.0883,.2762,-.088,.2763,-.088,.2763,-.0881,.2765,-.0881,.2765,-.0883,.2767,-.0883,.2767,-.0885,.2771,-.0885,.2771,-.0907,.2797,-.0907,.2797,-.0935,.2832,-.0935,.2832,-.0959,.2868,-.0959,.2868,-.0969,.2898,-.0969,.2898,-.0953,.2885,-.0953,.2885,-.0939,.2868,-.0939,.2868,-.0928,.2849,-.0928,.2849,-.0916,.2831,-.0916,.2831,-.0878,.2795,-.0878,.2795,-.0834,.2764,-.0834,.2764,-.0787,.2739,-.0787,.2739,-.0738,.2722,-.0738,.2722,-.0671,.2716,-.0671,.2716,-.0603,.2718,-.0603,.2718,-.0536,.2727,-.0536,.2727,-.0471,.2745,-.0471,.2745,-.0445,.2761,-.0445,.2761,-.0419,.2777,-.0419,.2777,-.0394,.2795,-.0394,.2795,-.037,.2814,-.037,.2814,-.0329,.2868,-.0329,.2868,-.0296,.2927,-.0296,.2927,-.0274,.299,-.0274,.299,-.0268,.3054,-.0268,.3054,-.0282,.3107,-.0282,.3107,-.0304,.3157,-.0304,.3157,-.0333,.3204,-.0333,.3204,-.0368,.3245,-.0368,.3245,-.0413,.327,-.0413,.327,-.046,.3284,-.046,.3284,-.0509,.3288,-.0509,.3288,-.0559,.328,-.0559,.328,-.0603,.3255,-.0603,.3255,-.0634,.3221,-.0634,.3221,-.0653,.3177,-.0653,.3177,-.0659,.3123,-.0659,.3123,-.0656,.3112,-.0656,.3112,-.0655,.31,-.0655,.31,-.0656,.3091,-.0656,.3091,-.0663,.3085,-.0663,.3085,-.068,.3095,-.068,.3095,-.0689,.3113,-.0689,.3113,-.0693,.3136,-.0693,.3136,-.0692,.3159,-.0692,.3159,-.068,.3203,-.068,.3203,-.0659,.3245,-.0659,.3245,-.063,.3283,-.063,.3283,-.0595,.3313,-.0595,.3313,-.0493,.3331,-.0493,.3331,-.0401,.3297,-.0401,.3297,-.0325,.3225,-.0325,.3225,-.0274,.3128,-.0274,.3128,-.0271,.3114,-.0271,.3114,-.0268,.31,-.0268,.31,-.0264,.3087,-.0264,.3087,-.0257,.3075,-.0257,.3075,-.0255,.3101,-.0255,.3101,-.0258,.314,-.0258,.314,-.0262,.3179,-.0262,.3179,-.0266,.3206,-.0266,.3206,-.0261,.3182,-.0261,.3182,-.0256,.3158,-.0256,.3158,-.0252,.3134,-.0252,.3134,-.0248,.3109,-.0248,.3109,-.0251,.3016,-.0251,.3016,-.0274,.2923,-.0274,.2923,-.0317,.2838,-.0317,.2838,-.0378,.2768,-.0378,.2768,-.0453,.2727,-.0453,.2727,-.0535,.2696,-.0535,.2696,-.062,.2679,-.062,.2679,-.0705,.2678,-.0705,.2678,-.075,.2694,-.075,.2694,-.0792,.2719,-.0792,.2719,-.0834,.2744,-.0834,.2744,-.0879,.276,-.0879,.276,-.0843,.2728,-.0843,.2728,-.0787,.2697,-.0787,.2697,-.0726,.2672,-.0726,.2672,-.0678,.2658,-.0678,.2658,-.066,.2656,-.066,.2656,-.0653,.2653,-.0653,.2653,-.0654,.2647,-.0654,.2647,-.0661,.2633,-.0661,.2633,-.0656,.2633,-.0656,.2633,-.065,.2633,-.065,.2633,-.0644,.2634,-.0644,.2634,-.0639,.2633,-.0639,.2633,-.0646,.2631,-.0646,.2631,-.0653,.263,-.0653,.263,-.0661,.263,-.0661,.263,-.0668,.2631,-.0668,.2631,-.0733,.2646,-.0733,.2646,-.0797,.2665,-.0797,.2665,-.0859,.2687,-.0859,.2687,-.092,.2713,-.092,.2713,-.0935,.2719,-.0935,.2719,-.095,.2724,-.095,.2724,-.0966,.2728,-.0966,.2728,-.0982,.2727,-.0982,.2727,-.1023,.2743,-.1023,.2743,-.1082,.2776,-.1082,.2776,-.1141,.281,-.1141,.281,-.1181,.2829,-.1181,.2829,-.1221,.2841,-.1221,.2841,-.1269,.2868,-.1269,.2868,-.1314,.2901,-.1314,.2901,-.1346,.2929,-.1346,.2929,-.1378,.2991,-.1378,.2991,-.1394,.306,-.1394,.306,-.1399,.3133,-.1399,.3133,-.1396,.3204,-.1396,.3204,-.1395,.3217,-.1395,.3217,-.1395,.323,-.1395,.323,-.1397,.3243,-.1397,.3243,-.14,.3256,-.14,.3256,-.1394,.3264,-.1394,.3264,-.1387,.3273,-.1387,.3273,-.1383,.3282,-.1383,.3282,-.1383,.329,-.1383,.329,-.1391,.3297,-.1391,.3297,-.1389,.3317,-.1389,.3317,-.1379,.3337,-.1379,.3337,-.1365,.3345,-.1365,.3345,-.1361,.335,-.1361,.335,-.1358,.3356,-.1358,.3356,-.1356,.3363,-.1356,.3363,-.1354,.3369,-.1354,.3369,-.1334,.3431,-.1334,.3431,-.1292,.3502,-.1292,.3502,-.124,.3568,-.124,.3568,-.1191,.3613,-.1191,.3613,-.1146,.3631,-.1146,.3631,-.1088,.3645,-.1088,.3645,-.1031,.3651,-.1031,.3651,-.0986,.3644,-.1669,.3807,-.1649,.3805,-.1649,.3805,-.1617,.3803,-.1617,.3803,-.1586,.3801,-.1586,.3801,-.1566,.38,-.1566,.38,-.1477,.3783,-.1477,.3783,-.1388,.3762,-.1388,.3762,-.1301,.3739,-.1301,.3739,-.1215,.3711,-.1215,.3711,-.1168,.3699,-.1168,.3699,-.1122,.3688,-.1122,.3688,-.1095,.3675,-.1095,.3675,-.1108,.3658,-.1108,.3658,-.1197,.3644,-.1197,.3644,-.1288,.3646,-.1288,.3646,-.1379,.3648,-.1379,.3648,-.1467,.3634,-.1467,.3634,-.152,.3601,-.152,.3601,-.1568,.3558,-.1568,.3558,-.1613,.3513,-.1613,.3513,-.1659,.3469,-.1662,.3471,-.1619,.3551,-.1619,.3551,-.155,.3616,-.155,.3616,-.1465,.3667,-.1465,.3667,-.1376,.3705,-.1376,.3705,-.1422,.3696,-.1422,.3696,-.1483,.3674,-.1483,.3674,-.1544,.3648,-.1544,.3648,-.1586,.3627,-.1586,.3627,-.172,.3468,-.172,.3468,-.1776,.3278,-.1776,.3278,-.1753,.3083,-.1753,.3083,-.1648,.2909,-.1648,.2909,-.1636,.2899,-.1636,.2899,-.1619,.2885,-.1619,.2885,-.1603,.2871,-.1603,.2871,-.1593,.286,-.1593,.286,-.1632,.2872,-.1632,.2872,-.1682,.2912,-.1682,.2912,-.1733,.2954,-.1733,.2954,-.1772,.2975,-.1772,.2975,-.1791,.2973,-.1791,.2973,-.1809,.2971,-.1809,.2971,-.1824,.2974,-.1824,.2974,-.1831,.2986,-.1831,.2986,-.1823,.2989,-.1823,.2989,-.1813,.2989,-.1813,.2989,-.1804,.299,-.1804,.299,-.1797,.2994,-.1797,.2994,-.1813,.3006,-.1813,.3006,-.184,.3019,-.184,.3019,-.1867,.3032,-.1867,.3032,-.1885,.3041,-.1885,.3041,-.1896,.308,-.1896,.308,-.1914,.3143,-.1914,.3143,-.1932,.3206,-.1932,.3206,-.1941,.3246,-.1941,.3246,-.1941,.3249,-.194,.325,-.1938,.3249,-.1938,.3249,-.193,.3228,-.193,.3228,-.192,.3199,-.192,.3199,-.1911,.3174,-.1911,.3174,-.1901,.3164,-.1901,.3164,-.1876,.3136,-.1876,.3136,-.1858,.31,-.1858,.31,-.1839,.3068,-.1839,.3068,-.181,.305,-.181,.305,-.1801,.3045,-.1801,.3045,-.1793,.3037,-.1793,.3037,-.1785,.303,-.1785,.303,-.1775,.3027,-.1775,.3027,-.1772,.3044,-.1772,.3044,-.1774,.3067,-.1774,.3067,-.1778,.309,-.1778,.309,-.1783,.3109,-.1783,.3109,-.1789,.3147,-.1789,.3147,-.1794,.3186,-.1794,.3186,-.1798,.3224,-.1798,.3224,-.1801,.3263,-.1801,.3263,-.179,.3337,-.179,.3337,-.1773,.341,-.1773,.341,-.1748,.3481,-.1748,.3481,-.1717,.3549,-.1717,.3549,-.1695,.3578,-.1695,.3578,-.1671,.3607,-.1671,.3607,-.1647,.3635,-.1647,.3635,-.1622,.3661,-.1622,.3661,-.1584,.3686,-.1584,.3686,-.1545,.3711,-.1545,.3711,-.1522,.3733,-.1522,.3733,-.1535,.3745,-.1535,.3745,-.16,.3746,-.16,.3746,-.1666,.3742,-.1666,.3742,-.173,.3729,-.173,.3729,-.1789,.3704,-.1789,.3704,-.1854,.3651,-.1854,.3651,-.191,.3586,-.191,.3586,-.1957,.3514,-.1957,.3514,-.1997,.3439,-.1997,.3439,-.1975,.3505,-.1975,.3505,-.1947,.357,-.1947,.357,-.1912,.363,-.1912,.363,-.1868,.3684,-.1868,.3684,-.1855,.3697,-.1855,.3697,-.1835,.3715,-.1835,.3715,-.1816,.3733,-.1816,.3733,-.1806,.3747,-.1806,.3747,-.1828,.3742,-.1828,.3742,-.186,.3723,-.186,.3723,-.1893,.3703,-.1893,.3703,-.1916,.3695,-.1916,.3695,-.1922,.3701,-.1922,.3701,-.1922,.3706,-.1922,.3706,-.1916,.3709,-.1916,.3709,-.1906,.3711,-.1906,.3711,-.1889,.3724,-.1889,.3724,-.1866,.3748,-.1866,.3748,-.1842,.3772,-.1842,.3772,-.1826,.3787,-.1826,.3787,-.1788,.3799,-.1788,.3799,-.1748,.3807,-.1748,.3807,-.1708,.381,-.1708,.381,-.1669,.3807,-.246,.3848,-.2433,.3846,-.2433,.3846,-.2431,.3838,-.2431,.3838,-.2449,.3827,-.2449,.3827,-.2484,.3813,-.2484,.3813,-.2534,.3792,-.2534,.3792,-.2583,.3768,-.2583,.3768,-.2631,.3742,-.2631,.3742,-.2678,.3713,-.2678,.3713,-.2688,.3705,-.2688,.3705,-.2698,.3697,-.2698,.3697,-.2706,.3693,-.2706,.3693,-.2711,.3699,-.2711,.3699,-.2691,.372,-.2691,.372,-.2657,.375,-.2657,.375,-.2622,.378,-.2622,.378,-.2601,.3801,-.2601,.3801,-.2644,.3791,-.2644,.3791,-.2693,.376,-.2693,.376,-.274,.3721,-.274,.3721,-.2775,.3688,-.2775,.3688,-.2824,.3621,-.2824,.3621,-.2861,.3545,-.2861,.3545,-.2881,.3464,-.2881,.3464,-.2881,.3384,-.2881,.3384,-.287,.3336,-.287,.3336,-.2859,.3288,-.2859,.3288,-.2847,.324,-.2847,.324,-.2834,.3192,-.2834,.3192,-.2809,.318,-.2809,.318,-.277,.3165,-.277,.3165,-.2733,.3149,-.2733,.3149,-.271,.3135,-.271,.3135,-.2714,.3121,-.2714,.3121,-.2729,.3117,-.2729,.3117,-.2749,.3121,-.2749,.3121,-.277,.3128,-.277,.3128,-.2832,.3184,-.2832,.3184,-.2872,.3263,-.2872,.3263,-.2892,.3352,-.2892,.3352,-.2895,.3441,-.2895,.3441,-.2882,.3512,-.2882,.3512,-.2861,.3581,-.2861,.3581,-.2833,.3648,-.2833,.3648,-.2796,.3711,-.2796,.3711,-.2727,.3768,-.2727,.3768,-.2644,.3807,-.2644,.3807,-.2552,.3832,-.2552,.3832,-.246,.3848,-.2055,.3948,-.1992,.394,-.1992,.394,-.193,.3928,-.193,.3928,-.1869,.3913,-.1869,.3913,-.1808,.3897,-.1808,.3897,-.1702,.3886,-.1702,.3886,-.1595,.3881,-.1595,.3881,-.149,.387,-.149,.387,-.1393,.3837,-.1393,.3837,-.139,.3833,-.139,.3833,-.1396,.3831,-.1396,.3831,-.1406,.3831,-.1406,.3831,-.1416,.3832,-.1416,.3832,-.1504,.3837,-.1504,.3837,-.1591,.3837,-.1591,.3837,-.1679,.3834,-.1679,.3834,-.1766,.3827,-.1766,.3827,-.1868,.3803,-.1868,.3803,-.1965,.3758,-.1965,.3758,-.205,.3695,-.205,.3695,-.2112,.3615,-.2112,.3615,-.2129,.3576,-.2129,.3576,-.2143,.3536,-.2143,.3536,-.2156,.3495,-.2156,.3495,-.2166,.3454,-.2166,.3454,-.2169,.3391,-.2169,.3391,-.2165,.331,-.2165,.331,-.2152,.3231,-.2152,.3231,-.213,.3175,-.213,.3175,-.2128,.3179,-.2128,.3179,-.2128,.3185,-.2128,.3185,-.2127,.319,-.2127,.319,-.2124,.3193,-.2124,.3193,-.2104,.3167,-.2104,.3167,-.2076,.3125,-.2076,.3125,-.2049,.3084,-.2049,.3084,-.2031,.3057,-.2031,.3057,-.2031,.3049,-.2031,.3049,-.2038,.3045,-.2038,.3045,-.2048,.3044,-.2048,.3044,-.2058,.3045,-.2058,.3045,-.2094,.3077,-.2094,.3077,-.2128,.313,-.2128,.313,-.2157,.3187,-.2157,.3187,-.2175,.3233,-.2175,.3233,-.2185,.3342,-.2185,.3342,-.2175,.3453,-.2175,.3453,-.2147,.3561,-.2147,.3561,-.2102,.3663,-.2102,.3663,-.206,.3718,-.206,.3718,-.2011,.3768,-.2011,.3768,-.1956,.3812,-.1956,.3812,-.1897,.3849,-.1897,.3849,-.1881,.3855,-.1881,.3855,-.1858,.3865,-.1858,.3865,-.1835,.3875,-.1835,.3875,-.182,.3883,-.182,.3883,-.1823,.3891,-.1823,.3891,-.1834,.389,-.1834,.389,-.185,.3885,-.185,.3885,-.1866,.3879,-.1866,.3879,-.1926,.3867,-.1926,.3867,-.1988,.3862,-.1988,.3862,-.205,.3856,-.205,.3856,-.211,.3843,-.211,.3843,-.2174,.3805,-.2174,.3805,-.2231,.3755,-.2231,.3755,-.228,.3697,-.228,.3697,-.232,.3634,-.232,.3634,-.236,.3508,-.236,.3508,-.2373,.3372,-.2373,.3372,-.2346,.3249,-.2346,.3249,-.2269,.3161,-.2269,.3161,-.2269,.3175,-.2269,.3175,-.228,.3194,-.228,.3194,-.2292,.3213,-.2292,.3213,-.2299,.3229,-.2299,.3229,-.2298,.3235,-.2298,.3235,-.2297,.3238,-.2297,.3238,-.2294,.3236,-.2294,.3236,-.2292,.323,-.2292,.323,-.2281,.3213,-.2281,.3213,-.2265,.3191,-.2265,.3191,-.2247,.3171,-.2247,.3171,-.2232,.3157,-.2232,.3157,-.2234,.3174,-.2234,.3174,-.2244,.3195,-.2244,.3195,-.2257,.3216,-.2257,.3216,-.2266,.3232,-.2266,.3232,-.227,.3251,-.227,.3251,-.227,.3265,-.227,.3265,-.2266,.3271,-.2266,.3271,-.2257,.3264,-.2257,.3264,-.2236,.3231,-.2236,.3231,-.2217,.3196,-.2217,.3196,-.2197,.3163,-.2197,.3163,-.2172,.3133,-.2172,.3133,-.2157,.3118,-.2157,.3118,-.2154,.3106,-.2154,.3106,-.2163,.31,-.2163,.31,-.2184,.3101,-.2184,.3101,-.2224,.3115,-.2224,.3115,-.2263,.3133,-.2263,.3133,-.2302,.3152,-.2302,.3152,-.234,.3171,-.234,.3171,-.2353,.3227,-.2353,.3227,-.2367,.3284,-.2367,.3284,-.2378,.334,-.2378,.334,-.2386,.3397,-.2386,.3397,-.2376,.3518,-.2376,.3518,-.2341,.3638,-.2341,.3638,-.2283,.3747,-.2283,.3747,-.2204,.384,-.2204,.384,-.2183,.3858,-.2183,.3858,-.217,.3872,-.217,.3872,-.217,.3881,-.217,.3881,-.2188,.3884,-.2188,.3884,-.2417,.3791,-.2417,.3791,-.257,.3615,-.257,.3615,-.2622,.3396,-.2622,.3396,-.2548,.3175,-.2548,.3175,-.2535,.3162,-.2535,.3162,-.2521,.315,-.2521,.315,-.2507,.3141,-.2507,.3141,-.249,.3135,-.249,.3135,-.2484,.3142,-.2484,.3142,-.2489,.3153,-.2489,.3153,-.2498,.3166,-.2498,.3166,-.2506,.3178,-.2506,.3178,-.2517,.3215,-.2517,.3215,-.2524,.3254,-.2524,.3254,-.2527,.3294,-.2527,.3294,-.253,.3333,-.253,.3333,-.2519,.3294,-.2519,.3294,-.2507,.3254,-.2507,.3254,-.2493,.3216,-.2493,.3216,-.2474,.318,-.2474,.318,-.2464,.3168,-.2464,.3168,-.245,.315,-.245,.315,-.2437,.3131,-.2437,.3131,-.243,.3118,-.243,.3118,-.2448,.3114,-.2448,.3114,-.2472,.3115,-.2472,.3115,-.2497,.3118,-.2497,.3118,-.2516,.3123,-.2516,.3123,-.2589,.3179,-.2589,.3179,-.2627,.3274,-.2627,.3274,-.2639,.3384,-.2639,.3384,-.2632,.3489,-.2632,.3489,-.2609,.3558,-.2609,.3558,-.2579,.3624,-.2579,.3624,-.2543,.3687,-.2543,.3687,-.2501,.3747,-.2501,.3747,-.2474,.3773,-.2474,.3773,-.2446,.3798,-.2446,.3798,-.2417,.3823,-.2417,.3823,-.2388,.3847,-.2388,.3847,-.231,.3887,-.231,.3887,-.2228,.3918,-.2228,.3918,-.2142,.3939,-.2142,.3939,-.2055,.3948,.0187,.4533,.0192,.4514,.0192,.4514,.0198,.4496,.0198,.4496,.0205,.4477,.0205,.4477,.0215,.4461,.0215,.4461,.025,.4459,.025,.4459,.0304,.4469,.0304,.4469,.0358,.448,.0358,.448,.0395,.4482,.0395,.4482,.0391,.4452,.0391,.4452,.0354,.4434,.0354,.4434,.0302,.4422,.0302,.4422,.0253,.441,.0253,.441,.0244,.4381,.0244,.4381,.025,.4331,.025,.4331,.0255,.4283,.0255,.4283,.0245,.4261,.0245,.4261,.0232,.4285,.0232,.4285,.0217,.4323,.0217,.4323,.0204,.4362,.0204,.4362,.0196,.4389,.0196,.4389,.0137,.4378,.0137,.4378,.0073,.4367,.0073,.4367,.0031,.4367,.0031,.4367,.0036,.4387,.0036,.4387,.007,.4401,.007,.4401,.0104,.4413,.0104,.4413,.014,.4424,.014,.4424,.0175,.4434,.0175,.4434,.0167,.447,.0167,.447,.0156,.4514,.0156,.4514,.0153,.4556,.0153,.4556,.0164,.4586,.0164,.4586,.017,.4576,.017,.4576,.0178,.4558,.0178,.4558,.0184,.4541,.0184,.4541,.0187,.4533,-.2296,.4993,-.2253,.4954,-.2253,.4954,-.2214,.491,-.2214,.491,-.2175,.4866,-.2175,.4866,-.2132,.4826,-.2132,.4826,-.2049,.4774,-.2049,.4774,-.1963,.4728,-.1963,.4728,-.1873,.4687,-.1873,.4687,-.1782,.465,-.1782,.465,-.1716,.4629,-.1716,.4629,-.1622,.4601,-.1622,.4601,-.1526,.4579,-.1526,.4579,-.1459,.4573,-.1459,.4573,-.1446,.4567,-.1446,.4567,-.1434,.4559,-.1434,.4559,-.1422,.4553,-.1422,.4553,-.1409,.455,-.1409,.455,-.14,.4553,-.14,.4553,-.1391,.4557,-.1391,.4557,-.1382,.4559,-.1382,.4559,-.1373,.4561,-.1373,.4561,-.1358,.4555,-.1358,.4555,-.1346,.4546,-.1346,.4546,-.1333,.4537,-.1333,.4537,-.1319,.4531,-.1319,.4531,-.1309,.4532,-.1309,.4532,-.1299,.4534,-.1299,.4534,-.1288,.4537,-.1288,.4537,-.1278,.4537,-.1278,.4537,-.1266,.4532,-.1266,.4532,-.1254,.4525,-.1254,.4525,-.1242,.4519,-.1242,.4519,-.1229,.4516,-.1229,.4516,-.1223,.4517,-.1223,.4517,-.1217,.4517,-.1217,.4517,-.1211,.4516,-.1211,.4516,-.1205,.4515,-.1205,.4515,-.119,.4507,-.119,.4507,-.1167,.4508,-.1167,.4508,-.1145,.451,-.1145,.451,-.1129,.4502,-.1129,.4502,-.1097,.4491,-.1097,.4491,-.1062,.4489,-.1062,.4489,-.1027,.4487,-.1027,.4487,-.0995,.4476,-.0995,.4476,-.097,.4468,-.097,.4468,-.0944,.4463,-.0944,.4463,-.0918,.4458,-.0918,.4458,-.0894,.4448,-.0894,.4448,-.0882,.4439,-.0882,.4439,-.0869,.4432,-.0869,.4432,-.0856,.4429,-.0856,.4429,-.0842,.4433,-.0842,.4433,-.0829,.4436,-.0829,.4436,-.0815,.4437,-.0815,.4437,-.0801,.4435,-.0801,.4435,-.079,.4428,-.079,.4428,-.0777,.4418,-.0777,.4418,-.0757,.4415,-.0757,.4415,-.0735,.4416,-.0735,.4416,-.0715,.4413,-.0715,.4413,-.0706,.4405,-.0706,.4405,-.0699,.4395,-.0699,.4395,-.0691,.4385,-.0691,.4385,-.0682,.4378,-.0682,.4378,-.0665,.4375,-.0665,.4375,-.0648,.4375,-.0648,.4375,-.063,.4377,-.063,.4377,-.0612,.4379,-.0612,.4379,-.0539,.4377,-.0539,.4377,-.0465,.4362,-.0465,.4362,-.0395,.4338,-.0395,.4338,-.033,.4304,-.033,.4304,-.0318,.4293,-.0318,.4293,-.0309,.428,-.0309,.428,-.03,.4267,-.03,.4267,-.0291,.4254,-.0291,.4254,-.0279,.425,-.0279,.425,-.0261,.4251,-.0261,.4251,-.0243,.4253,-.0243,.4253,-.023,.4254,-.023,.4254,-.0179,.4236,-.0179,.4236,-.0131,.4211,-.0131,.4211,-.0083,.4185,-.0083,.4185,-.0032,.4167,-.0032,.4167,.0015,.4159,.0015,.4159,.0061,.4145,.0061,.4145,.0105,.4124,.0105,.4124,.0145,.4098,.0145,.4098,.0158,.4084,.0158,.4084,.0178,.4064,.0178,.4064,.0199,.4045,.0199,.4045,.0214,.4033,.0214,.4033,.0219,.4031,.0219,.4031,.0223,.4028,.0223,.4028,.0227,.4024,.0227,.4024,.0228,.402,.0228,.402,.0219,.4011,.0219,.4011,.0204,.4005,.0204,.4005,.0191,.3999,.0191,.3999,.0189,.3991,.0189,.3991,.0206,.3986,.0206,.3986,.0233,.3977,.0233,.3977,.026,.3969,.026,.3969,.0277,.3964,.0277,.3964,.0341,.3929,.0341,.3929,.04,.3883,.04,.3883,.0449,.3829,.0449,.3829,.0488,.3768,.0488,.3768,.0494,.3749,.0494,.3749,.05,.3729,.05,.3729,.0507,.371,.0507,.371,.0517,.3692,.0517,.3692,.0552,.3655,.0552,.3655,.0592,.3621,.0592,.3621,.063,.3587,.063,.3587,.0661,.3547,.0661,.3547,.0671,.3508,.0671,.3508,.067,.3467,.067,.3467,.0659,.3428,.0659,.3428,.0637,.3396,.0637,.3396,.0623,.3399,.0623,.3399,.0625,.3426,.0625,.3426,.0632,.3463,.0632,.3463,.0629,.3497,.0629,.3497,.0619,.3476,.0619,.3476,.0607,.3442,.0607,.3442,.0596,.3408,.0596,.3408,.0588,.3386,.0588,.3386,.0575,.3377,.0575,.3377,.0563,.3375,.0563,.3375,.0555,.338,.0555,.338,.0558,.3393,.0558,.3393,.0581,.341,.0581,.341,.0589,.3444,.0589,.3444,.0587,.3483,.0587,.3483,.0576,.3517,.0576,.3517,.0572,.3507,.0572,.3507,.057,.3497,.057,.3497,.0569,.3485,.0569,.3485,.0566,.3475,.0566,.3475,.0547,.3472,.0547,.3472,.0521,.3477,.0521,.3477,.0495,.349,.0495,.349,.0477,.3506,.0477,.3506,.048,.351,.048,.351,.0485,.3513,.0485,.3513,.0491,.3515,.0491,.3515,.0497,.3517,.0497,.3517,.0493,.3521,.0493,.3521,.0488,.3524,.0488,.3524,.0482,.3526,.0482,.3526,.0478,.3529,.0478,.3529,.0482,.3545,.0482,.3545,.0489,.3553,.0489,.3553,.0497,.3552,.0497,.3552,.0504,.354,.0504,.354,.051,.3527,.051,.3527,.0518,.3514,.0518,.3514,.0528,.3505,.0528,.3505,.054,.3503,.054,.3503,.054,.3522,.054,.3522,.0535,.3544,.0535,.3544,.0526,.3565,.0526,.3565,.0514,.3579,.0514,.3579,.0509,.3579,.0509,.3579,.0508,.3587,.0508,.3587,.0508,.3597,.0508,.3597,.0503,.3606,.0503,.3606,.0487,.3593,.0487,.3593,.0471,.357,.0471,.357,.0456,.3544,.0456,.3544,.0444,.3525,.0444,.3525,.0336,.3427,.0336,.3427,.0196,.3362,.0196,.3362,.0047,.3341,.0047,.3341,-.0092,.3375,-.0092,.3375,-.0109,.3388,-.0109,.3388,-.0126,.3402,-.0126,.3402,-.0141,.3417,-.0141,.3417,-.0156,.3433,-.0156,.3433,-.0179,.348,-.0179,.348,-.0195,.3535,-.0195,.3535,-.0198,.3589,-.0198,.3589,-.0181,.3633,-.0181,.3633,-.0175,.3629,-.0175,.3629,-.0171,.3632,-.0171,.3632,-.0168,.364,-.0168,.364,-.0165,.3651,-.0165,.3651,-.0079,.3743,-.0079,.3743,.0048,.3788,.0048,.3788,.0181,.3779,.0181,.3779,.0284,.3713,.0284,.3713,.0291,.3699,.0291,.3699,.0297,.3684,.0297,.3684,.0302,.3668,.0302,.3668,.0305,.3652,.0305,.3652,.0305,.3643,.0305,.3643,.0304,.3633,.0304,.3633,.0301,.3626,.0301,.3626,.0295,.3622,.0295,.3622,.0287,.3631,.0287,.3631,.028,.3646,.028,.3646,.0273,.3662,.0273,.3662,.0269,.3674,.0269,.3674,.0142,.375,.0142,.375,-9e-4,.3735,-9e-4,.3735,-.013,.3648,-.013,.3648,-.017,.351,-.017,.351,-.0158,.3481,-.0158,.3481,-.0143,.3453,-.0143,.3453,-.0124,.3427,-.0124,.3427,-.0102,.3404,-.0102,.3404,9e-4,.3371,9e-4,.3371,.014,.3381,.014,.3381,.0268,.3424,.0268,.3424,.0374,.3489,.0374,.3489,.0408,.3536,.0408,.3536,.0434,.3588,.0434,.3588,.045,.3644,.045,.3644,.0455,.3701,.0455,.3701,.0425,.3778,.0425,.3778,.0367,.3852,.0367,.3852,.0294,.3912,.0294,.3912,.0217,.3944,.0217,.3944,.023,.3933,.023,.3933,.025,.3919,.025,.3919,.0271,.3906,.0271,.3906,.0286,.3897,.0286,.3897,.0337,.3847,.0337,.3847,.0376,.3784,.0376,.3784,.0398,.3714,.0398,.3714,.0398,.3644,.0398,.3644,.0387,.3615,.0387,.3615,.0372,.3587,.0372,.3587,.0354,.3561,.0354,.3561,.0335,.3536,.0335,.3536,.0221,.3461,.0221,.3461,.0095,.3425,.0095,.3425,-.0028,.3437,-.0028,.3437,-.0132,.3506,-.0132,.3506,-.0133,.3515,-.0133,.3515,-.0122,.351,-.0122,.351,-.0108,.3499,-.0108,.3499,-.0097,.3489,-.0097,.3489,-3e-4,.3454,-3e-4,.3454,.0106,.3461,.0106,.3461,.0211,.35,.0211,.35,.03,.3562,.03,.3562,.0316,.3585,.0316,.3585,.033,.3609,.033,.3609,.0342,.3634,.0342,.3634,.0353,.366,.0353,.366,.0353,.3679,.0353,.3679,.0353,.3698,.0353,.3698,.0351,.3717,.0351,.3717,.0348,.3735,.0348,.3735,.0327,.3773,.0327,.3773,.0299,.3808,.0299,.3808,.0268,.3839,.0268,.3839,.0233,.3867,.0233,.3867,.0199,.3883,.0199,.3883,.0163,.3896,.0163,.3896,.0126,.3907,.0126,.3907,.0089,.3915,.0089,.3915,.0014,.3912,.0014,.3912,-.0061,.3897,-.0061,.3897,-.0132,.387,-.0132,.387,-.0196,.3831,-.0196,.3831,-.0239,.3782,-.0239,.3782,-.0273,.3724,-.0273,.3724,-.0295,.3662,-.0295,.3662,-.0303,.3598,-.0303,.3598,-.0278,.3514,-.0278,.3514,-.0236,.3434,-.0236,.3434,-.0184,.3359,-.0184,.3359,-.0128,.3288,-.0128,.3288,-.0102,.326,-.0102,.326,-.0074,.3235,-.0074,.3235,-.0046,.3209,-.0046,.3209,-.0018,.3184,-.0018,.3184,-.001,.3177,-.001,.3177,-1e-4,.3172,-1e-4,.3172,9e-4,.3168,9e-4,.3168,.0019,.3168,.0019,.3168,.0026,.317,.0026,.317,.003,.3167,.003,.3167,.0032,.3161,.0032,.3161,.0032,.3152,.0032,.3152,.004,.3132,.004,.3132,.0051,.3116,.0051,.3116,.0066,.3106,.0066,.3106,.0085,.3106,.0085,.3106,.0082,.3084,.0082,.3084,.0097,.3066,.0097,.3066,.0118,.3061,.0118,.3061,.0134,.3076,.0134,.3076,.0139,.3073,.0139,.3073,.0142,.3065,.0142,.3065,.0142,.3056,.0142,.3056,.0139,.3049,.0139,.3049,.013,.303,.013,.303,.0146,.3012,.0146,.3012,.0171,.3005,.0171,.3005,.019,.3019,.019,.3019,.0198,.3026,.0198,.3026,.0207,.3031,.0207,.3031,.0217,.3034,.0217,.3034,.0227,.3036,.0227,.3036,.0225,.3028,.0225,.3028,.0218,.3017,.0218,.3017,.0211,.3006,.0211,.3006,.0208,.2998,.0208,.2998,.0221,.2986,.0221,.2986,.0245,.2974,.0245,.2974,.0269,.2966,.0269,.2966,.0286,.2965,.0286,.2965,.029,.2981,.029,.2981,.0289,.3003,.0289,.3003,.0289,.3022,.0289,.3022,.0297,.3029,.0297,.3029,.0302,.301,.0302,.301,.0304,.2989,.0304,.2989,.0306,.2969,.0306,.2969,.0314,.2951,.0314,.2951,.0325,.2941,.0325,.2941,.0341,.2927,.0341,.2927,.0357,.2914,.0357,.2914,.037,.2906,.037,.2906,.0367,.2934,.0367,.2934,.0364,.2963,.0364,.2963,.0365,.2991,.0365,.2991,.0372,.3017,.0372,.3017,.038,.2978,.038,.2978,.0387,.2938,.0387,.2938,.0399,.2902,.0399,.2902,.0422,.2872,.0422,.2872,.0437,.2867,.0437,.2867,.0452,.2862,.0452,.2862,.0467,.2858,.0467,.2858,.0481,.2851,.0481,.2851,.0505,.2833,.0505,.2833,.0542,.2805,.0542,.2805,.0579,.2776,.0579,.2776,.0602,.2757,.0602,.2757,.0615,.275,.0615,.275,.0632,.2751,.0632,.2751,.065,.2751,.065,.2751,.0665,.2747,.0665,.2747,.0664,.2741,.0664,.2741,.0661,.2736,.0661,.2736,.0658,.2732,.0658,.2732,.0655,.2727,.0655,.2727,.0658,.2701,.0658,.2701,.0673,.2676,.0673,.2676,.0696,.2657,.0696,.2657,.0722,.2647,.0722,.2647,.0735,.2659,.0735,.2659,.0731,.268,.0731,.268,.0719,.2704,.0719,.2704,.0707,.2728,.0707,.2728,.0726,.2699,.0726,.2699,.0753,.2654,.0753,.2654,.0781,.2611,.0781,.2611,.0803,.2584,.0803,.2584,.0835,.2562,.0835,.2562,.0862,.2533,.0862,.2533,.0883,.2499,.0883,.2499,.09,.2463,.09,.2463,.0907,.2439,.0907,.2439,.0915,.2415,.0915,.2415,.0923,.24,.0923,.24,.0932,.2406,.0932,.2406,.0933,.2423,.0933,.2423,.093,.244,.093,.244,.0927,.2458,.0927,.2458,.0929,.2474,.0929,.2474,.0984,.2456,.0984,.2456,.1058,.2419,.1058,.2419,.113,.2377,.113,.2377,.1181,.2345,.1181,.2345,.1219,.2316,.1219,.2316,.1257,.2285,.1257,.2285,.1292,.2252,.1292,.2252,.1324,.2216,.1324,.2216,.1359,.2153,.1359,.2153,.1384,.2085,.1384,.2085,.1398,.2014,.1398,.2014,.1399,.1942,.1399,.1942,.1359,.1841,.1359,.1841,.1295,.1749,.1295,.1749,.1211,.1675,.1211,.1675,.1113,.1629,.1113,.1629,.1152,.1663,.1152,.1663,.1195,.1692,.1195,.1692,.1237,.1721,.1237,.1721,.1275,.1755,.1275,.1755,.13,.1796,.13,.1796,.132,.1841,.132,.1841,.1335,.1887,.1335,.1887,.1349,.1934,.1349,.1934,.1353,.2011,.1353,.2011,.134,.2089,.134,.2089,.1311,.2163,.1311,.2163,.127,.2229,.127,.2229,.1258,.2245,.1258,.2245,.1241,.2266,.1241,.2266,.1223,.2285,.1223,.2285,.1207,.2295,.1207,.2295,.1209,.2285,.1209,.2285,.1215,.2273,.1215,.2273,.1221,.2261,.1221,.2261,.1226,.2253,.1226,.2253,.1234,.2121,.1234,.2121,.1171,.2003,.1171,.2003,.106,.1907,.106,.1907,.0924,.1838,.0924,.1838,.0918,.1838,.0918,.1838,.092,.1841,.092,.1841,.0926,.1847,.0926,.1847,.0934,.1853,.0934,.1853,.0999,.1901,.0999,.1901,.106,.1955,.106,.1955,.1115,.2015,.1115,.2015,.116,.2081,.116,.2081,.1163,.2086,.1163,.2086,.1165,.2091,.1165,.2091,.1164,.2094,.1164,.2094,.1161,.2095,.1161,.2095,.1146,.2077,.1146,.2077,.1132,.2058,.1132,.2058,.1119,.2039,.1119,.2039,.1103,.2022,.1102,.2025,.1117,.2056,.1117,.2056,.1142,.2103,.1142,.2103,.1167,.215,.1167,.215,.1185,.2179,.1185,.2179,.119,.2197,.119,.2197,.1192,.2215,.1192,.2215,.1191,.2233,.1191,.2233,.1191,.2252,.1191,.2252,.1178,.223,.1178,.223,.1166,.2208,.1166,.2208,.1156,.2185,.1156,.2185,.1152,.2162,.1152,.2162,.1145,.2162,.1145,.2162,.1137,.2166,.1137,.2166,.1131,.2172,.1131,.2172,.1129,.2179,.1129,.2179,.1131,.2186,.1131,.2186,.1135,.2196,.1135,.2196,.1139,.2207,.1139,.2207,.1142,.2214,.1142,.2214,.1144,.2233,.1144,.2233,.1144,.2254,.1144,.2254,.1145,.2274,.1145,.2274,.115,.2293,.115,.2293,.1153,.2301,.1153,.2301,.1157,.231,.1157,.231,.116,.2318,.116,.2318,.1161,.2327,.1161,.2327,.1154,.234,.1154,.234,.1137,.2357,.1137,.2357,.112,.237,.112,.237,.1108,.2374,.1108,.2374,.1108,.2353,.1108,.2353,.1113,.2321,.1113,.2321,.1118,.229,.1118,.229,.1122,.2268,.1122,.2268,.1113,.221,.1113,.221,.1087,.2146,.1087,.2146,.1049,.209,.1049,.209,.1003,.2054,.1003,.2054,.1003,.2057,.1003,.2057,.1003,.2059,.1003,.2059,.1004,.2062,.1004,.2062,.1004,.2064,.1004,.2064,.1034,.2106,.1034,.2106,.1069,.2157,.1069,.2157,.1094,.2208,.1094,.2208,.1092,.2251,.1092,.2251,.1083,.2248,.1083,.2248,.107,.2241,.107,.2241,.1058,.2233,.1058,.2233,.1049,.2228,.1049,.2228,.1044,.2234,.1044,.2234,.1041,.2244,.1041,.2244,.1041,.2255,.1041,.2255,.1044,.2265,.1044,.2265,.1057,.2273,.1057,.2273,.1072,.2277,.1072,.2277,.1087,.2282,.1087,.2282,.1096,.2292,.1096,.2292,.1089,.2302,.1089,.2302,.1076,.2301,.1076,.2301,.106,.2296,.106,.2296,.1043,.2291,.1043,.2291,.1031,.2295,.1031,.2295,.1021,.2303,.1021,.2303,.1011,.2312,.1011,.2312,.1,.232,.1,.232,.0997,.2302,.0997,.2302,.0993,.2292,.0993,.2292,.0987,.2291,.0987,.2291,.0979,.2302,.0979,.2302,.097,.2323,.097,.2323,.0959,.2343,.0959,.2343,.0945,.2361,.0945,.2361,.0928,.2375,.0928,.2375,.092,.237,.092,.237,.0918,.2359,.0918,.2359,.0919,.2345,.0919,.2345,.092,.2332,.092,.2332,.091,.2274,.091,.2274,.0894,.2216,.0894,.2216,.0872,.216,.0872,.216,.0843,.2108,.0843,.2108,.0769,.2024,.0769,.2024,.0681,.1951,.0681,.1951,.0582,.1893,.0582,.1893,.0477,.1855,.0477,.1855,.0444,.1848,.0444,.1848,.0414,.1841,.0414,.1841,.0397,.1833,.0397,.1833,.0407,.1824,.0407,.1824,.0495,.1816,.0495,.1816,.0585,.1822,.0585,.1822,.0673,.1841,.0673,.1841,.0755,.1873,.0755,.1873,.0774,.1884,.0774,.1884,.0803,.19,.0803,.19,.0832,.1917,.0832,.1917,.0851,.1926,.0851,.1923,.0786,.187,.0786,.187,.0709,.183,.0709,.183,.0626,.1805,.0626,.1805,.0542,.1793,.0542,.1793,.0441,.1803,.0441,.1803,.0342,.1829,.0342,.1829,.0248,.1869,.0248,.1869,.0163,.1921,.0163,.1921,.0142,.1938,.0142,.1938,.0112,.1963,.0112,.1963,.0083,.199,.0083,.199,.0065,.2009,.0065,.2009,.0084,.2002,.0084,.2002,.0102,.1994,.0102,.1994,.012,.1987,.012,.1987,.0139,.1986,.0139,.1986,.0145,.1975,.0145,.1975,.0152,.1964,.0152,.1964,.016,.1955,.016,.1955,.017,.1949,.017,.1949,.0208,.1937,.0208,.1937,.0246,.1923,.0246,.1923,.0284,.1913,.0284,.1913,.0322,.1912,.0322,.1912,.0322,.191,.0322,.191,.0321,.1908,.0321,.1908,.032,.1907,.032,.1907,.0319,.1905,.0319,.1905,.0292,.1904,.0292,.1904,.0254,.1911,.0254,.1911,.0216,.192,.0216,.192,.0189,.1927,.0189,.1927,.023,.1905,.023,.1905,.0274,.1886,.0274,.1886,.032,.1872,.032,.1872,.0366,.1862,.0366,.1862,.0454,.1868,.0454,.1868,.0555,.1898,.0555,.1898,.065,.1944,.065,.1944,.0718,.2,.0718,.2,.0768,.2072,.0768,.2072,.0812,.2148,.0812,.2148,.0847,.2228,.0847,.2228,.087,.2311,.087,.2311,.0872,.2345,.0872,.2345,.0871,.2378,.0871,.2378,.0867,.2412,.0867,.2412,.0858,.2444,.0858,.2444,.0843,.245,.0843,.245,.0828,.2434,.0828,.2434,.0814,.2406,.0814,.2406,.0799,.2379,.0799,.2379,.0786,.2358,.0786,.2358,.0767,.233,.0767,.233,.0746,.2305,.0746,.2305,.0727,.2291,.0727,.2291,.0732,.2307,.0732,.2307,.0746,.2331,.0746,.2331,.076,.2354,.076,.2354,.0766,.237,.0766,.237,.0728,.2373,.0728,.2373,.0702,.2396,.0702,.2396,.0697,.2424,.0697,.2424,.0721,.2442,.0721,.2442,.072,.2436,.072,.2436,.0718,.243,.0718,.243,.0716,.2425,.0716,.2425,.0714,.2419,.0714,.2419,.0728,.2395,.0728,.2395,.0754,.2387,.0754,.2387,.0779,.2394,.0779,.2394,.0786,.2419,.0786,.2419,.0786,.2428,.0786,.2428,.0787,.2437,.0787,.2437,.0786,.2446,.0786,.2446,.0783,.2454,.0783,.2454,.0771,.2455,.0771,.2455,.0759,.2452,.0759,.2452,.0746,.2449,.0746,.2449,.0734,.2449,.0734,.2449,.0742,.2457,.0742,.2457,.0753,.2467,.0753,.2467,.0762,.2477,.0762,.2477,.0765,.2486,.0765,.2486,.0749,.2498,.0749,.2498,.0731,.2509,.0731,.2509,.0713,.252,.0713,.252,.0698,.2533,.0698,.2533,.069,.2548,.069,.2548,.0685,.2564,.0685,.2564,.0681,.2581,.0681,.2581,.0676,.2598,.0676,.2598,.0665,.2574,.0665,.2574,.0656,.2537,.0656,.2537,.0648,.2499,.0648,.2499,.0643,.2472,.0643,.2472,.0577,.2346,.0577,.2346,.0478,.2238,.0478,.2238,.0357,.2155,.0357,.2155,.0224,.2107,.0224,.2107,.014,.2112,.014,.2112,.0059,.2133,.0059,.2133,-.0022,.2163,-.0022,.2163,-.01,.2195,-.01,.2195,-.0107,.2198,-.0107,.2198,-.0113,.2202,-.0113,.2202,-.0118,.2207,-.0118,.2207,-.012,.2213,-.012,.2213,-.0093,.2209,-.0093,.2209,-.0056,.2197,-.0056,.2197,-.0019,.2184,-.0019,.2184,7e-4,.2174,7e-4,.2174,.0034,.2166,.0034,.2166,.0062,.2159,.0062,.2159,.009,.2153,.009,.2153,.0118,.215,.0118,.215,.0168,.2155,.0168,.2155,.0217,.2164,.0217,.2164,.0266,.2176,.0266,.2176,.0314,.2192,.0314,.2192,.0373,.2224,.0373,.2224,.0429,.2262,.0429,.2262,.0482,.2304,.0482,.2304,.053,.2351,.053,.2351,.055,.2385,.055,.2385,.0569,.242,.0569,.242,.0584,.2456,.0584,.2456,.0596,.2494,.0596,.2494,.0567,.2458,.0567,.2458,.0523,.2409,.0523,.2409,.0476,.2362,.0476,.2362,.0441,.2333,.0441,.2333,.0455,.2358,.0455,.2358,.0482,.2391,.0482,.2391,.0511,.2423,.0511,.2423,.0531,.2446,.0531,.2446,.0553,.2477,.0553,.2477,.0573,.251,.0573,.251,.0591,.2544,.0591,.2544,.0605,.258,.0605,.258,.0608,.2591,.0608,.2591,.061,.2604,.061,.2604,.061,.2616,.061,.2616,.0606,.2625,.0606,.2625,.0595,.2624,.0595,.2624,.0584,.2619,.0584,.2619,.0575,.2611,.0575,.2611,.0568,.2601,.0568,.2601,.0554,.2589,.0554,.2589,.0538,.2604,.0538,.2604,.0517,.263,.0517,.263,.049,.265,.049,.265,.0473,.2673,.0473,.2673,.0464,.2706,.0464,.2706,.0461,.2741,.0461,.2741,.0464,.2771,.0464,.2771,.0472,.2776,.0472,.2776,.0478,.2782,.0478,.2782,.048,.2788,.048,.2788,.0476,.2795,.0476,.2795,.0461,.2797,.0461,.2797,.0448,.2795,.0448,.2795,.0439,.2787,.0439,.2787,.0435,.2773,.0435,.2773,.0427,.2711,.0427,.2711,.0406,.265,.0406,.265,.0375,.2591,.0375,.2591,.0339,.2536,.0339,.2536,.0303,.2493,.0303,.2493,.0263,.2451,.0263,.2451,.022,.2413,.022,.2413,.0173,.238,.0173,.238,.0101,.2346,.0101,.2346,.0024,.2322,.0024,.2322,-.0055,.231,-.0055,.231,-.0132,.2317,-.0132,.2317,-.0204,.2366,-.0204,.2366,-.0253,.2442,-.0253,.2442,-.0279,.2533,-.0279,.2533,-.0279,.2623,-.0279,.2623,-.0274,.2634,-.0274,.2634,-.0268,.265,-.0268,.265,-.0261,.2666,-.0261,.2666,-.0258,.2677,-.0258,.2677,-.028,.2671,-.028,.2671,-.0308,.2657,-.0308,.2657,-.0336,.264,-.0336,.264,-.0356,.2628,-.0356,.2628,-.0447,.2598,-.0447,.2598,-.0543,.2582,-.0543,.2582,-.0639,.2585,-.0639,.2585,-.0728,.261,-.0728,.261,-.0742,.2614,-.0742,.2614,-.0757,.2613,-.0757,.2613,-.0772,.2614,-.0772,.2614,-.0785,.2618,-.0785,.2618,-.0785,.2626,-.0785,.2626,-.0781,.263,-.0781,.263,-.0775,.2633,-.0775,.2633,-.0767,.2634,-.0767,.2634,-.0741,.2631,-.0741,.2631,-.0702,.2625,-.0702,.2625,-.0663,.262,-.0663,.262,-.0637,.2619,-.0637,.2619,-.0621,.2627,-.0621,.2627,-.0604,.2629,-.0604,.2629,-.0589,.2624,-.0589,.2624,-.0577,.2612,-.0577,.2612,-.0565,.261,-.0565,.261,-.0548,.2612,-.0548,.2612,-.0531,.2616,-.0531,.2616,-.0517,.2619,-.0517,.2619,-.0476,.2629,-.0476,.2629,-.0436,.264,-.0436,.264,-.0396,.2654,-.0396,.2654,-.0358,.2673,-.0358,.2673,-.0292,.2731,-.0292,.2731,-.0236,.2802,-.0236,.2802,-.0195,.2881,-.0195,.2881,-.0173,.2965,-.0173,.2965,-.0192,.3129,-.0192,.3129,-.0255,.3275,-.0255,.3275,-.0362,.3379,-.0362,.3379,-.051,.3417,-.051,.3417,-.055,.3412,-.055,.3412,-.0588,.3404,-.0588,.3404,-.0627,.3394,-.0627,.3394,-.0665,.3382,-.0665,.3382,-.0692,.3368,-.0692,.3368,-.0716,.3351,-.0716,.3351,-.0739,.3332,-.0739,.3332,-.0761,.3313,-.0761,.3313,-.076,.3322,-.076,.3322,-.0755,.333,-.0755,.333,-.075,.3337,-.075,.3337,-.0744,.3345,-.0744,.3345,-.0686,.3394,-.0686,.3394,-.0622,.3429,-.0622,.3429,-.0553,.345,-.0553,.345,-.0477,.3457,-.0477,.3457,-.0455,.3453,-.0455,.3453,-.0432,.3448,-.0432,.3448,-.041,.3442,-.041,.3442,-.0389,.3435,-.0389,.3435,-.0287,.3369,-.0287,.3369,-.021,.3282,-.021,.3282,-.0158,.3179,-.0158,.3179,-.0134,.306,-.0134,.306,-.0133,.3027,-.0133,.3027,-.0131,.2977,-.0131,.2977,-.0128,.2927,-.0128,.2927,-.0123,.2895,-.0123,.2895,-.0116,.2894,-.0116,.2894,-.0108,.2899,-.0108,.2899,-.0101,.2907,-.0101,.2907,-.0093,.2914,-.0093,.2914,-.0053,.2939,-.0053,.2939,-.0012,.2961,-.0012,.2961,.003,.2983,.003,.2983,.007,.3008,.007,.3008,.0072,.302,.0072,.302,.0063,.3035,.0063,.3035,.005,.3051,.005,.3051,.0043,.3066,.0043,.3066,.0043,.307,.0043,.307,.0043,.3074,.0043,.3074,.0042,.3078,.0042,.3078,.004,.3082,.004,.3082,.0023,.3079,.0023,.3079,.0019,.3059,.0019,.3059,.0019,.3029,.0019,.3029,.0016,.3,.0016,.3,9e-4,.2991,9e-4,.2991,0,.2989,0,.2989,-7e-4,.2995,-7e-4,.2995,-.0012,.3007,-.0012,.3007,-.0025,.3013,-.0025,.3013,-.0042,.3014,-.0042,.3014,-.0059,.3011,-.0059,.3011,-.0073,.3005,-.0073,.3005,-.0089,.2996,-.0089,.2996,-.0095,.3009,-.0095,.3009,-.0095,.3033,-.0095,.3033,-.0093,.3063,-.0093,.3063,-.0128,.3173,-.0128,.3173,-.0187,.3275,-.0187,.3275,-.0254,.3374,-.0254,.3374,-.0318,.3474,-.0318,.3474,-.034,.3534,-.034,.3534,-.0349,.3598,-.0349,.3598,-.0348,.3663,-.0348,.3663,-.0335,.3726,-.0335,.3726,-.0317,.3762,-.0317,.3762,-.0296,.3796,-.0296,.3796,-.0272,.3828,-.0272,.3828,-.0246,.3859,-.0246,.3859,-.0176,.3913,-.0176,.3913,-.0097,.3956,-.0097,.3956,-.0014,.3993,-.0014,.3993,.0069,.4029,.0069,.4029,.0083,.4035,.0083,.4035,.0098,.4042,.0098,.4042,.0112,.405,.0112,.405,.0125,.4059,.0125,.4059,.0115,.4073,.0115,.4073,.0097,.4082,.0097,.4082,.0077,.4085,.0077,.4085,.0058,.4082,.0058,.4082,.0031,.4084,.0031,.4084,6e-4,.4092,6e-4,.4092,-.002,.4103,-.002,.4103,-.0045,.4113,-.0045,.4113,-.0063,.4115,-.0063,.4115,-.0081,.4115,-.0081,.4115,-.0099,.4112,-.0099,.4112,-.0116,.4108,-.0116,.4108,-.0233,.4035,-.0233,.4035,-.0342,.3931,-.0342,.3931,-.042,.3809,-.042,.3809,-.0445,.3684,-.0445,.3684,-.044,.3666,-.044,.3666,-.0435,.3643,-.0435,.3643,-.0434,.3621,-.0434,.3621,-.044,.3606,-.044,.3606,-.0448,.3609,-.0448,.3609,-.0454,.3618,-.0454,.3618,-.0458,.3628,-.0458,.3628,-.0461,.3638,-.0461,.3638,-.0465,.367,-.0465,.367,-.0466,.3702,-.0466,.3702,-.0464,.3734,-.0464,.3734,-.046,.3766,-.046,.3766,-.0426,.3855,-.0426,.3855,-.0376,.3938,-.0376,.3938,-.0315,.4014,-.0315,.4014,-.0246,.4083,-.0246,.4083,-.023,.4095,-.023,.4095,-.0205,.4114,-.0205,.4114,-.0181,.4134,-.0181,.4134,-.0166,.4148,-.0166,.4148,-.0172,.4151,-.0172,.4151,-.0179,.415,-.0179,.415,-.0186,.4149,-.0186,.4149,-.0193,.4149,-.0193,.4149,-.0192,.4156,-.0192,.4156,-.0189,.4163,-.0189,.4163,-.0186,.417,-.0186,.417,-.0184,.4177,-.0184,.4177,-.0191,.4175,-.0191,.4175,-.0202,.4172,-.0202,.4172,-.0214,.4171,-.0214,.4171,-.0225,.4174,-.0225,.4174,-.0238,.4177,-.0238,.4177,-.0253,.4178,-.0253,.4178,-.0266,.4181,-.0266,.4181,-.0276,.4189,-.0276,.4189,-.0299,.419,-.0299,.419,-.0329,.4182,-.0329,.4182,-.0359,.4171,-.0359,.4171,-.0382,.4161,-.0382,.4161,-.0427,.4136,-.0427,.4136,-.0471,.4108,-.0471,.4108,-.0511,.4075,-.0511,.4075,-.0546,.4038,-.0546,.4038,-.0554,.4027,-.0554,.4027,-.0562,.4018,-.0562,.4018,-.0568,.4015,-.0568,.4015,-.0571,.4021,-.0571,.4021,-.0546,.4059,-.0546,.4059,-.0518,.4096,-.0518,.4096,-.0487,.413,-.0487,.413,-.0455,.4163,-.0455,.4163,-.0442,.4174,-.0442,.4174,-.0439,.4183,-.0439,.4183,-.0444,.4188,-.0444,.4188,-.046,.4188,-.046,.4188,-.0539,.4147,-.0539,.4147,-.061,.4089,-.061,.4089,-.0664,.4019,-.0664,.4019,-.0692,.3939,-.0692,.3939,-.0685,.3911,-.0685,.3911,-.0684,.3876,-.0684,.3876,-.0687,.3841,-.0687,.3841,-.0696,.3814,-.0696,.3814,-.0707,.3823,-.0707,.3823,-.0715,.3845,-.0715,.3845,-.0723,.3868,-.0723,.3868,-.0732,.3884,-.0732,.3884,-.074,.3885,-.074,.3885,-.0749,.3885,-.0749,.3885,-.0758,.3886,-.0758,.3886,-.0765,.3888,-.0765,.3888,-.0772,.3897,-.0772,.3897,-.0777,.3907,-.0777,.3907,-.0781,.3918,-.0781,.3918,-.0785,.3929,-.0785,.3929,-.0803,.3952,-.0803,.3952,-.0824,.3972,-.0824,.3972,-.0849,.3988,-.0849,.3988,-.0876,.3996,-.0876,.3996,-.0883,.3993,-.0883,.3993,-.0888,.3991,-.0888,.3991,-.0892,.3991,-.0892,.3991,-.0894,.3996,-.0894,.3996,-.0921,.4022,-.0921,.4022,-.0953,.4043,-.0953,.4043,-.0985,.4064,-.0985,.4064,-.1005,.4093,-.1005,.4093,-.1021,.4106,-.1021,.4106,-.1042,.4114,-.1042,.4114,-.1062,.4121,-.1062,.4121,-.1078,.4134,-.1078,.4134,-.108,.4141,-.108,.4141,-.1081,.4149,-.1081,.4149,-.1082,.4156,-.1082,.4156,-.1083,.4163,-.1083,.4163,-.1086,.4168,-.1086,.4168,-.1091,.4172,-.1091,.4172,-.1096,.4175,-.1096,.4175,-.11,.4179,-.11,.4179,-.1102,.4187,-.1102,.4187,-.11,.4194,-.11,.4194,-.1095,.4199,-.1095,.4199,-.1088,.4204,-.1088,.4204,-.1079,.4195,-.1079,.4195,-.1072,.4178,-.1072,.4178,-.1065,.4161,-.1065,.4161,-.1059,.4149,-.1059,.4149,-.1054,.4149,-.1054,.4149,-.1049,.415,-.1049,.415,-.1044,.4152,-.1044,.4152,-.104,.4154,-.104,.4154,-.1027,.415,-.1027,.415,-.1014,.4138,-.1014,.4138,-.1003,.4123,-.1003,.4123,-.0995,.4111,-.0995,.4111,-.0983,.4149,-.0983,.4149,-.0972,.4187,-.0972,.4187,-.0959,.4225,-.0959,.4225,-.0943,.4261,-.0943,.4261,-.0936,.428,-.0936,.428,-.0931,.43,-.0931,.43,-.0926,.4319,-.0926,.4319,-.0916,.4336,-.0916,.4336,-.0913,.4349,-.0913,.4349,-.0913,.4365,-.0913,.4365,-.0915,.438,-.0915,.438,-.0922,.4391,-.0922,.4391,-.0933,.4387,-.0933,.4387,-.0942,.4375,-.0942,.4375,-.0951,.4362,-.0951,.4362,-.0963,.4355,-.0963,.4355,-.0967,.4368,-.0967,.4368,-.0971,.4382,-.0971,.4382,-.0976,.4395,-.0976,.4395,-.0985,.4405,-.0985,.4405,-.1005,.44,-.1005,.44,-.102,.4379,-.102,.4379,-.1035,.4353,-.1035,.4353,-.1051,.4332,-.1051,.4332,-.1052,.4354,-.1052,.4354,-.1043,.4382,-.1043,.4382,-.1031,.4411,-.1031,.4411,-.102,.4433,-.102,.4433,-.1033,.4433,-.1033,.4433,-.1045,.4432,-.1045,.4432,-.1058,.4431,-.1058,.4431,-.107,.4428,-.107,.4428,-.109,.4414,-.109,.4414,-.111,.4392,-.111,.4392,-.1127,.4367,-.1127,.4367,-.1136,.4345,-.1136,.4345,-.1137,.4335,-.1137,.4335,-.114,.4327,-.114,.4327,-.1145,.4324,-.1145,.4324,-.1152,.4328,-.1152,.4328,-.1152,.4352,-.1152,.4352,-.1144,.4376,-.1144,.4376,-.1136,.4401,-.1136,.4401,-.1134,.4425,-.1134,.4425,-.1133,.4433,-.1133,.4433,-.113,.444,-.113,.444,-.1128,.4445,-.1128,.4445,-.1129,.4448,-.1129,.4448,-.1144,.4444,-.1144,.4444,-.1167,.4441,-.1167,.4441,-.119,.4438,-.119,.4438,-.1205,.4434,-.1205,.4434,-.1214,.4421,-.1214,.4421,-.1227,.4431,-.1227,.4431,-.1246,.445,-.1246,.445,-.1271,.4466,-.1271,.4466,-.1277,.4467,-.1277,.4467,-.1283,.447,-.1283,.447,-.1288,.4474,-.1288,.4474,-.1291,.448,-.1291,.448,-.1297,.448,-.1297,.448,-.1302,.4479,-.1302,.4479,-.1308,.4476,-.1308,.4476,-.1313,.4474,-.1313,.4474,-.1321,.4477,-.1321,.4477,-.1327,.4482,-.1327,.4482,-.1333,.4487,-.1333,.4487,-.134,.4492,-.134,.4492,-.1347,.4483,-.1347,.4483,-.1352,.4471,-.1352,.4471,-.1355,.4464,-.1355,.4464,-.1361,.4465,-.1361,.4465,-.1365,.4486,-.1365,.4486,-.1373,.4502,-.1373,.4502,-.1381,.4506,-.1381,.4506,-.1385,.4494,-.1385,.4494,-.1389,.4485,-.1389,.4485,-.1395,.4483,-.1395,.4483,-.14,.4487,-.14,.4487,-.1401,.4496,-.1401,.4496,-.1407,.4505,-.1407,.4505,-.1415,.4511,-.1415,.4511,-.1425,.4513,-.1425,.4513,-.1435,.451,-.1435,.451,-.1446,.4485,-.1446,.4485,-.1452,.4448,-.1452,.4448,-.1456,.4411,-.1456,.4411,-.1458,.4382,-.1458,.4382,-.1462,.4415,-.1462,.4415,-.1469,.4459,-.1469,.4459,-.1479,.4501,-.1479,.4501,-.1493,.4528,-.1493,.4528,-.1507,.4529,-.1507,.4529,-.1516,.4519,-.1516,.4519,-.152,.4502,-.152,.4502,-.1519,.4484,-.1519,.4484,-.1517,.4464,-.1517,.4464,-.1518,.4447,-.1518,.4447,-.1522,.444,-.1522,.444,-.1528,.4448,-.1528,.4448,-.1541,.4489,-.1541,.4489,-.1553,.4528,-.1553,.4528,-.1565,.4548,-.1565,.4548,-.1579,.4534,-.1579,.4534,-.1593,.4538,-.1593,.4538,-.1613,.4549,-.1613,.4549,-.1632,.456,-.1632,.456,-.1647,.4567,-.1647,.4567,-.166,.4567,-.166,.4567,-.1674,.4569,-.1674,.4569,-.1687,.4571,-.1687,.4571,-.17,.4575,-.17,.4575,-.1837,.4626,-.1837,.4626,-.1971,.4685,-.1971,.4685,-.2096,.4757,-.2096,.4757,-.2207,.4847,-.2207,.4847,-.2233,.4875,-.2233,.4875,-.227,.4915,-.227,.4915,-.2309,.4952,-.2309,.4952,-.234,.4973,-.234,.4973,-.2344,.497,-.2344,.497,-.2346,.4967,-.2346,.4967,-.2347,.4963,-.2347,.4963,-.2349,.4959,-.2349,.4959,-.234,.4921,-.234,.4921,-.2326,.4885,-.2326,.4885,-.2307,.4851,-.2307,.4851,-.2284,.4819,-.2284,.4819,-.2236,.4766,-.2236,.4766,-.2186,.4716,-.2186,.4716,-.2131,.4671,-.2131,.4671,-.207,.4633,-.207,.4633,-.2035,.4614,-.2035,.4614,-.1981,.4584,-.1981,.4584,-.1927,.4553,-.1927,.4553,-.1894,.4531,-.1894,.4531,-.1843,.4499,-.1843,.4499,-.1763,.446,-.1763,.446,-.1681,.4423,-.1681,.4423,-.1626,.4399,-.1626,.4399,-.1585,.4384,-.1585,.4384,-.1543,.4372,-.1543,.4372,-.1501,.4363,-.1501,.4363,-.1457,.4362,-.1457,.4362,-.1452,.435,-.1452,.435,-.1447,.4337,-.1447,.4337,-.1442,.4325,-.1442,.4325,-.1435,.4314,-.1435,.4314,-.1408,.4305,-.1408,.4305,-.1379,.4301,-.1379,.4301,-.1351,.4295,-.1351,.4295,-.1329,.428,-.1329,.428,-.1318,.4264,-.1318,.4264,-.13,.4252,-.13,.4252,-.1279,.4246,-.1279,.4246,-.1258,.4245,-.1258,.4245,-.1247,.4248,-.1247,.4248,-.1233,.4251,-.1233,.4251,-.122,.4252,-.122,.4252,-.1211,.425,-.1211,.425,-.1209,.4245,-.1209,.4245,-.1208,.4239,-.1208,.4239,-.1207,.4233,-.1207,.4233,-.1206,.4228,-.1206,.4228,-.1201,.422,-.1201,.422,-.1193,.4212,-.1193,.4212,-.1183,.4208,-.1183,.4208,-.1174,.4207,-.1174,.4207,-.1173,.4211,-.1173,.4211,-.1173,.4217,-.1173,.4217,-.1173,.4224,-.1173,.4224,-.1173,.4228,-.1173,.4228,-.1165,.4236,-.1165,.4236,-.1157,.4236,-.1157,.4236,-.1151,.4231,-.1151,.4231,-.1148,.422,-.1148,.422,-.1137,.4199,-.1137,.4199,-.1122,.4179,-.1122,.4179,-.1107,.416,-.1107,.416,-.1096,.4138,-.1096,.4138,-.1106,.4132,-.1106,.4132,-.1118,.414,-.1118,.414,-.1132,.4156,-.1132,.4156,-.1146,.4172,-.1146,.4172,-.1159,.4177,-.1159,.4177,-.1175,.4177,-.1175,.4177,-.119,.4177,-.119,.4177,-.1205,.4179,-.1205,.4179,-.1211,.4185,-.1211,.4185,-.1215,.4192,-.1215,.4192,-.1218,.42,-.1218,.42,-.122,.4208,-.122,.4208,-.1249,.4226,-.1249,.4226,-.1286,.4234,-.1286,.4234,-.1322,.4241,-.1322,.4241,-.135,.426,-.135,.426,-.137,.4272,-.137,.4272,-.1403,.4284,-.1403,.4284,-.1438,.4294,-.1438,.4294,-.1461,.4303,-.1461,.4303,-.147,.4311,-.147,.4311,-.1477,.432,-.1477,.432,-.1485,.4328,-.1485,.4328,-.1494,.4336,-.1494,.4336,-.1508,.4337,-.1508,.4337,-.1523,.4333,-.1523,.4333,-.1537,.433,-.1537,.433,-.1551,.4331,-.1551,.4331,-.1556,.4335,-.1556,.4335,-.156,.434,-.156,.434,-.1564,.4346,-.1564,.4346,-.1567,.4351,-.1567,.4351,-.1579,.4361,-.1579,.4361,-.1592,.4368,-.1592,.4368,-.1606,.4373,-.1606,.4373,-.1621,.4378,-.1621,.4378,-.177,.4439,-.177,.4439,-.1916,.4507,-.1916,.4507,-.2056,.4585,-.2056,.4585,-.2187,.4675,-.2187,.4675,-.2231,.4716,-.2231,.4716,-.2271,.4761,-.2271,.4761,-.2308,.4809,-.2308,.4809,-.2341,.4859,-.2341,.4859,-.2355,.4886,-.2355,.4886,-.2368,.4916,-.2368,.4916,-.2374,.4946,-.2374,.4946,-.2371,.4975,-.2371,.4975,-.2356,.4991,-.2356,.4991,-.2338,.4999,-.2338,.4999,-.2317,.5,-.2317,.5,-.2296,.4993,-.0859,.4363,-.0908,.4299,-.0908,.4299,-.0944,.4225,-.0944,.4225,-.0961,.4146,-.0961,.4146,-.0953,.4069,-.0953,.4069,-.0944,.4056,-.0944,.4056,-.0931,.4044,-.0931,.4044,-.0917,.4035,-.0917,.4035,-.0901,.4028,-.0901,.4028,-.0881,.4032,-.0881,.4032,-.0872,.4056,-.0872,.4056,-.0867,.4089,-.0867,.4089,-.0858,.4119,-.0858,.4119,-.0849,.4149,-.0849,.4149,-.0842,.4179,-.0842,.4179,-.0835,.4209,-.0835,.4209,-.0825,.4238,-.0825,.4238,-.0822,.4245,-.0822,.4245,-.082,.4252,-.082,.4252,-.0819,.4259,-.0819,.4259,-.0819,.4267,-.0819,.4267,-.0823,.4283,-.0823,.4283,-.0818,.4298,-.0818,.4298,-.0806,.4313,-.0806,.4313,-.0792,.4325,-.0792,.4325,-.0776,.4333,-.0776,.4333,-.0769,.4342,-.0769,.4342,-.0769,.4354,-.0769,.4354,-.0775,.4371,-.0775,.4371,-.0781,.437,-.0781,.437,-.0786,.4365,-.0786,.4365,-.0791,.4358,-.0791,.4358,-.0795,.4351,-.0795,.4351,-.0809,.434,-.0809,.434,-.0825,.4334,-.0825,.4334,-.0839,.4335,-.0839,.4335,-.0846,.4345,-.0846,.4345,-.0842,.4354,-.0842,.4354,-.0835,.4364,-.0835,.4364,-.0829,.4375,-.0829,.4375,-.0828,.4383,-.0828,.4383,-.0835,.4379,-.0835,.4379,-.0845,.4372,-.0845,.4372,-.0855,.4366,-.0855,.4366,-.0859,.4363,-.0637,.4325,-.0647,.4322,-.0647,.4322,-.0663,.4316,-.0663,.4316,-.0679,.4311,-.0679,.4311,-.0688,.4307,-.0688,.4307,-.0674,.4292,-.0674,.4292,-.0661,.4275,-.0661,.4275,-.065,.4257,-.065,.4257,-.0643,.4238,-.0643,.4238,-.0643,.4226,-.0643,.4226,-.0642,.4214,-.0642,.4214,-.0642,.4203,-.0642,.4203,-.0642,.4191,-.0642,.4191,-.0648,.4203,-.0648,.4203,-.0658,.4222,-.0658,.4222,-.0667,.424,-.0667,.424,-.0675,.4251,-.0675,.4251,-.0679,.4245,-.0679,.4245,-.0684,.4231,-.0684,.4231,-.069,.4217,-.069,.4217,-.0697,.4207,-.0697,.4207,-.0709,.4201,-.0709,.4201,-.0718,.4189,-.0718,.4189,-.0728,.4177,-.0728,.4177,-.074,.4172,-.074,.4172,-.0733,.4197,-.0733,.4197,-.0716,.4233,-.0716,.4233,-.07,.4267,-.07,.4267,-.0698,.429,-.0698,.429,-.0713,.4286,-.0713,.4286,-.0731,.4276,-.0731,.4276,-.0748,.4263,-.0748,.4263,-.076,.4252,-.076,.4252,-.0798,.4202,-.0798,.4202,-.0824,.4144,-.0824,.4144,-.0842,.4082,-.0842,.4082,-.0855,.4019,-.0855,.4019,-.083,.4,-.083,.4,-.0805,.398,-.0805,.398,-.0781,.3959,-.0781,.3959,-.0761,.3935,-.0761,.3935,-.0756,.3925,-.0756,.3925,-.075,.3914,-.075,.3914,-.0742,.3905,-.0742,.3905,-.0733,.3899,-.0733,.3899,-.0722,.391,-.0722,.391,-.0715,.393,-.0715,.393,-.071,.3952,-.071,.3952,-.0707,.397,-.0707,.397,-.0673,.4044,-.0673,.4044,-.0627,.4113,-.0627,.4113,-.0569,.4172,-.0569,.4172,-.05,.4215,-.05,.4215,-.0484,.4222,-.0484,.4222,-.0464,.4231,-.0464,.4231,-.0445,.4242,-.0445,.4242,-.0434,.4254,-.0434,.4254,-.0436,.4274,-.0436,.4274,-.0446,.4283,-.0446,.4283,-.0461,.4281,-.0461,.4281,-.0477,.4268,-.0477,.4268,-.0485,.4269,-.0485,.4269,-.0493,.4275,-.0493,.4275,-.0501,.4282,-.0501,.4282,-.051,.4286,-.051,.4286,-.0514,.4281,-.0514,.4281,-.0517,.4276,-.0517,.4276,-.052,.427,-.052,.427,-.0524,.4265,-.0524,.4265,-.0532,.4269,-.0532,.4269,-.0539,.4276,-.0539,.4276,-.0546,.4281,-.0546,.4281,-.0554,.4283,-.0554,.4283,-.0559,.4274,-.0559,.4274,-.0561,.4263,-.0561,.4263,-.0564,.4252,-.0564,.4252,-.0569,.4243,-.0569,.4243,-.0577,.4244,-.0577,.4244,-.0586,.425,-.0586,.425,-.0594,.4256,-.0594,.4256,-.0603,.4259,-.0603,.4259,-.0623,.4261,-.0623,.4261,-.0629,.4282,-.0629,.4282,-.0621,.4303,-.0621,.4303,-.0601,.4306,-.0601,.4306,-.0583,.431,-.0583,.431,-.0562,.4321,-.0562,.4321,-.0542,.4333,-.0542,.4333,-.0528,.4345,-.053,.4348,-.0557,.4345,-.0557,.4345,-.0584,.4339,-.0584,.4339,-.0611,.4333,-.0611,.4333,-.0637,.4325,-.0062,.2902,-.0111,.2867,-.0111,.2867,-.0149,.2817,-.0149,.2817,-.0185,.2763,-.0185,.2763,-.0225,.2714,-.0225,.2714,-.0247,.266,-.0247,.266,-.0255,.2588,-.0255,.2588,-.0253,.2513,-.0253,.2513,-.0242,.2454,-.0242,.2454,-.0223,.2419,-.0223,.2419,-.0199,.2387,-.0199,.2387,-.0168,.2363,-.0168,.2363,-.0133,.2353,-.0133,.2353,-.0125,.2355,-.0125,.2355,-.0118,.2359,-.0118,.2359,-.0111,.2362,-.0111,.2362,-.0104,.2363,-.0104,.2363,-.0096,.2359,-.0096,.2359,-.0087,.2355,-.0087,.2355,-.0081,.2353,-.0081,.2353,-.0076,.2357,-.0076,.2357,-.0083,.2369,-.0083,.2369,-.0095,.2386,-.0095,.2386,-.0107,.2401,-.0107,.2401,-.0117,.2412,-.0117,.2412,-.0148,.2463,-.0148,.2463,-.0171,.2519,-.0171,.2519,-.0182,.2578,-.0182,.2578,-.0176,.2636,-.0176,.2636,-.0175,.264,-.0175,.264,-.0173,.2644,-.0173,.2644,-.017,.2645,-.017,.2645,-.0166,.2644,-.0166,.2644,-.0165,.2613,-.0165,.2613,-.0165,.2582,-.0165,.2582,-.0162,.2551,-.0162,.2551,-.0153,.2522,-.0153,.2522,-.0097,.2477,-.0097,.2477,-.0026,.2471,-.0026,.2471,.0049,.2496,.0049,.2496,.0115,.2544,.0115,.2544,.0131,.2567,.0131,.2567,.0143,.2593,.0143,.2593,.0152,.262,.0152,.262,.0156,.2647,.0156,.2647,.0154,.2658,.0154,.2658,.0151,.2675,.0151,.2675,.0148,.2693,.0148,.2693,.0147,.2703,.0147,.2703,.0155,.2699,.0155,.2699,.0162,.269,.0162,.269,.0169,.268,.0169,.268,.0173,.267,.0173,.267,.0171,.258,.0171,.258,.0122,.2507,.0122,.2507,.0042,.2458,.0042,.2458,-.0055,.2442,-.0055,.2442,-.0074,.2447,-.0074,.2447,-.0093,.2453,-.0093,.2453,-.0111,.2458,-.0111,.2458,-.013,.2464,-.013,.2464,-.0116,.2444,-.0116,.2444,-.0093,.2413,-.0093,.2413,-.0071,.2382,-.0071,.2382,-.0058,.2362,-.0058,.2362,-.0026,.2366,-.0026,.2366,.0019,.2379,.0019,.2379,.0064,.2395,.0064,.2395,.0095,.2406,.0095,.2406,.0216,.2477,.0216,.2477,.0315,.2579,.0315,.2579,.0374,.2702,.0374,.2702,.0375,.2831,.0375,.2831,.0367,.2799,.0367,.2799,.0362,.2766,.0362,.2766,.0355,.2733,.0355,.2733,.0343,.2703,.0343,.2703,.0335,.2697,.0335,.2697,.0333,.2707,.0333,.2707,.0335,.2725,.0335,.2725,.0339,.2746,.0339,.2746,.0344,.2783,.0344,.2783,.0345,.2821,.0345,.2821,.034,.2859,.034,.2859,.033,.2895,.033,.2895,.0322,.289,.0322,.289,.0313,.2892,.0313,.2892,.0303,.2897,.0303,.2897,.0293,.2904,.0293,.2904,.0302,.2885,.0302,.2885,.0312,.2867,.0312,.2867,.032,.2848,.032,.2848,.0325,.2828,.0325,.2828,.032,.2836,.032,.2836,.0317,.2845,.0317,.2845,.0313,.2854,.0313,.2854,.0307,.2861,.0307,.2861,.0302,.2857,.0302,.2857,.0297,.2851,.0297,.2851,.0291,.2846,.0291,.2846,.0286,.2841,.0286,.2841,.0281,.2848,.0281,.2848,.0277,.2859,.0277,.2859,.0274,.2871,.0274,.2871,.0272,.288,.0272,.288,.0263,.2867,.0263,.2867,.0257,.2853,.0257,.2853,.025,.2838,.025,.2838,.024,.2826,.024,.2826,.0228,.2813,.0228,.2813,.0219,.2796,.0219,.2796,.0211,.2785,.0211,.2785,.0203,.2789,.0203,.2789,.0209,.2814,.0209,.2814,.0222,.2837,.0222,.2837,.0236,.286,.0236,.286,.0245,.2885,.0245,.2885,.0236,.2885,.0236,.2885,.0221,.287,.0221,.287,.0204,.2854,.0204,.2854,.0191,.2852,.0191,.2852,.0196,.287,.0196,.287,.0201,.2889,.0201,.2889,.0202,.2907,.0202,.2907,.0195,.2922,.0195,.2922,.0176,.2915,.0176,.2915,.0151,.29,.0151,.29,.0126,.2883,.0126,.2883,.0109,.287,.0109,.287,.0058,.2839,.0058,.2839,7e-4,.281,7e-4,.281,-.0046,.2783,-.0046,.2783,-.01,.2758,-.01,.2758,-.0119,.2753,-.0119,.2753,-.0128,.2753,-.0128,.2753,-.0126,.2759,-.0126,.2759,-.0112,.2772,-.0112,.2772,-.0059,.281,-.0059,.281,-4e-4,.2847,-4e-4,.2847,.005,.2884,.005,.2884,.0102,.2923,.0102,.2923,.011,.293,.011,.293,.0118,.2937,.0118,.2937,.0123,.2944,.0123,.2944,.0123,.2952,.0123,.2952,.0084,.2948,.0084,.2948,.003,.2934,.003,.2934,-.0024,.2916,-.0024,.2916,-.0062,.2902,-.1175,.3557,-.1261,.3469,-.1261,.3469,-.1326,.3362,-.1326,.3362,-.1369,.3244,-.1369,.3244,-.1385,.3124,-.1385,.3124,-.1381,.3088,-.1381,.3088,-.1375,.3053,-.1375,.3053,-.1365,.3018,-.1365,.3018,-.1354,.2984,-.1354,.2984,-.135,.298,-.135,.298,-.1348,.2981,-.1348,.2981,-.1346,.2984,-.1346,.2984,-.1344,.299,-.1344,.299,-.1338,.299,-.1338,.299,-.1332,.2986,-.1332,.2986,-.1326,.2982,-.1326,.2982,-.132,.2979,-.132,.2979,-.1315,.2984,-.1315,.2984,-.1311,.2993,-.1311,.2993,-.1307,.2999,-.1307,.2999,-.1302,.3001,-.1302,.3001,-.1292,.2982,-.1292,.2982,-.1273,.2956,-.1273,.2956,-.1254,.2931,-.1254,.2931,-.1241,.2914,-.1241,.2914,-.1242,.2958,-.1242,.2958,-.1243,.3003,-.1243,.3003,-.124,.3047,-.124,.3047,-.1233,.3091,-.1233,.3091,-.1232,.3094,-.1232,.3094,-.1231,.3097,-.1231,.3097,-.123,.3099,-.123,.3099,-.1228,.3101,-.1228,.3101,-.122,.3057,-.122,.3057,-.1219,.301,-.1219,.301,-.1218,.2964,-.1218,.2964,-.1207,.2921,-.1207,.2921,-.1194,.2904,-.1194,.2904,-.1179,.2889,-.1179,.2889,-.1162,.2875,-.1162,.2875,-.1145,.2862,-.1145,.2862,-.1139,.2954,-.1139,.2954,-.1131,.3047,-.1131,.3047,-.1117,.3138,-.1117,.3138,-.1092,.3227,-.1092,.3227,-.1052,.33,-.1052,.33,-.0999,.3367,-.0999,.3367,-.0937,.3425,-.0937,.3425,-.0868,.3474,-.0868,.3474,-.0852,.3482,-.0852,.3482,-.0833,.349,-.0833,.349,-.0817,.3501,-.0817,.3501,-.0811,.3514,-.0811,.3514,-.0821,.3518,-.0821,.3518,-.0834,.3519,-.0834,.3519,-.0845,.3521,-.0845,.3521,-.0849,.3528,-.0849,.3528,-.0863,.3525,-.0863,.3525,-.0888,.352,-.0888,.352,-.0913,.3519,-.0913,.3519,-.0925,.3528,-.0925,.3528,-.0918,.3532,-.0918,.3532,-.0905,.353,-.0905,.353,-.0891,.3527,-.0891,.3527,-.0881,.353,-.0881,.353,-.0892,.3541,-.0892,.3541,-.0909,.3548,-.0909,.3548,-.0927,.3552,-.0927,.3552,-.0944,.3553,-.0944,.3553,-.0948,.3544,-.0948,.3544,-.0945,.3531,-.0945,.3531,-.0939,.3516,-.0939,.3516,-.0937,.3503,-.0937,.3503,-.0943,.3503,-.0943,.3503,-.0948,.3506,-.0948,.3506,-.0953,.351,-.0953,.351,-.0957,.3515,-.0957,.3515,-.0985,.3543,-.0985,.3543,-.1028,.3546,-.1028,.3546,-.1079,.3535,-.1079,.3535,-.1129,.352,-.1129,.352,-.1131,.352,-.1131,.352,-.1133,.352,-.1133,.352,-.1134,.3521,-.1134,.3521,-.1136,.3522,-.1136,.3522,-.1106,.3539,-.1106,.3539,-.1053,.3556,-.1053,.3556,-.1002,.3573,-.1002,.3573,-.0976,.3592,-.0976,.3592,-.102,.3601,-.102,.3601,-.1076,.3595,-.1076,.3595,-.1131,.3578,-.1131,.3578,-.1175,.3557,.341,.0396,.3406,.0381,.3406,.0381,.3417,.0357,.3417,.0357,.3437,.0334,.3437,.0334,.346,.0322,.346,.0322,.3466,.0335,.3466,.0335,.3459,.035,.3459,.035,.3445,.0367,.3445,.0367,.3435,.0385,.3435,.0385,.3447,.0389,.3447,.0389,.3472,.0366,.3472,.0366,.3502,.0339,.3502,.0339,.353,.0329,.353,.0329,.3543,.0321,.3543,.0321,.3558,.0308,.3558,.0308,.357,.0293,.357,.0293,.3577,.028,.3577,.028,.3558,.0289,.3558,.0289,.3544,.0304,.3544,.0304,.3534,.0313,.3534,.0313,.3527,.0305,.3527,.0305,.3519,.0299,.3519,.0299,.3509,.0294,.3509,.0294,.3499,.0288,.3499,.0288,.3491,.0283,.3491,.0283,.3492,.0274,.3492,.0274,.3499,.0267,.3499,.0267,.3508,.0264,.3508,.0264,.3515,.0268,.3515,.0268,.3518,.0279,.3518,.0279,.3527,.0283,.3527,.0283,.3538,.0282,.3538,.0282,.3551,.0276,.3551,.0276,.3562,.026,.3562,.026,.3569,.0242,.3569,.0242,.3575,.0223,.3575,.0223,.3581,.0204,.3581,.0204,.3582,.0226,.3582,.0226,.3583,.0248,.3583,.0248,.3587,.0264,.3587,.0264,.3596,.0263,.3596,.0263,.3601,.025,.3601,.025,.3607,.0241,.3607,.0241,.3615,.0236,.3615,.0236,.3625,.0239,.3625,.0239,.3638,.0239,.3638,.0239,.365,.0233,.365,.0233,.3659,.0223,.3659,.0223,.3662,.0211,.3662,.0211,.3659,.0198,.3659,.0198,.3667,.0191,.3667,.0191,.3684,.019,.3684,.019,.3702,.0195,.3702,.0195,.3708,.0201,.3708,.0201,.3712,.0208,.3712,.0208,.3716,.0216,.3716,.0216,.372,.0222,.372,.0222,.3723,.0221,.3723,.0221,.3726,.0218,.3726,.0218,.3728,.0214,.3728,.0214,.3731,.0211,.3731,.0211,.3734,.0211,.3734,.0211,.3738,.0212,.3738,.0212,.3741,.0214,.3741,.0214,.3745,.0214,.3745,.0214,.3752,.0204,.3752,.0204,.3757,.0192,.3757,.0192,.3763,.018,.3763,.018,.3771,.0171,.3771,.0171,.3776,.0173,.3776,.0173,.3779,.0176,.3779,.0176,.3781,.018,.3781,.018,.3781,.0185,.3781,.0185,.3783,.0192,.3783,.0192,.3788,.0193,.3788,.0193,.3795,.019,.3795,.019,.3801,.0183,.3801,.0183,.3805,.0176,.3805,.0176,.3815,.0175,.3815,.0175,.3828,.0175,.3828,.0175,.3839,.0173,.3839,.0173,.3847,.0167,.3847,.0167,.3855,.016,.3855,.016,.3862,.0156,.3862,.0156,.3869,.0159,.3869,.0159,.3854,.0176,.3854,.0176,.3829,.0193,.3829,.0193,.3801,.0207,.3801,.0207,.378,.0218,.378,.0218,.3708,.0259,.3708,.0259,.3605,.0319,.3605,.0319,.35,.0375,.35,.0375,.3425,.0401,.3425,.0401,.3421,.04,.3421,.04,.3417,.0399,.3417,.0399,.3412,.0397,.3412,.0397,.341,.0396,.4323,-.0158,.4334,-.0166,.4334,-.0166,.4349,-.0173,.4349,-.0173,.4362,-.0181,.4362,-.0181,.4365,-.0191,.4365,-.0191,.436,-.0192,.436,-.0192,.4354,-.0192,.4354,-.0192,.4349,-.0192,.4349,-.0192,.4346,-.0194,.4346,-.0194,.4358,-.0215,.4358,-.0215,.4377,-.0243,.4377,-.0243,.4394,-.027,.4394,-.027,.44,-.0292,.44,-.0292,.4389,-.0279,.4389,-.0279,.4377,-.026,.4377,-.026,.4364,-.0241,.4364,-.0241,.4351,-.0233,.4351,-.0233,.4345,-.0229,.4345,-.0229,.434,-.0223,.434,-.0223,.4336,-.0217,.4336,-.0217,.4331,-.021,.4331,-.021,.4331,-.0219,.4331,-.0219,.4332,-.0228,.4332,-.0228,.4333,-.0236,.4333,-.0236,.4332,-.0245,.4332,-.0245,.4308,-.0254,.4308,-.0254,.4279,-.0255,.4279,-.0255,.4253,-.0257,.4253,-.0257,.424,-.0272,.424,-.0272,.4244,-.0284,.4244,-.0284,.4253,-.029,.4253,-.029,.4265,-.0289,.4265,-.0289,.4277,-.0283,.4277,-.0283,.429,-.0272,.429,-.0272,.4298,-.0269,.4298,-.0269,.4301,-.0275,.4301,-.0275,.4295,-.029,.4295,-.029,.4281,-.0298,.4281,-.0298,.4264,-.0303,.4264,-.0303,.4252,-.0307,.4252,-.0307,.4255,-.0313,.4255,-.0313,.4272,-.0312,.4272,-.0312,.4298,-.031,.4298,-.031,.4324,-.0306,.4324,-.0306,.4341,-.0303,.4341,-.0303,.4337,-.0294,.4337,-.0294,.4326,-.0281,.4326,-.0281,.4318,-.0269,.4318,-.0269,.4323,-.0267,.4323,-.0267,.4333,-.0275,.4333,-.0275,.4343,-.028,.4343,-.028,.435,-.028,.435,-.028,.4352,-.0272,.4352,-.0272,.4349,-.0266,.4349,-.0266,.4346,-.0261,.4346,-.0261,.4344,-.0256,.4344,-.0256,.4344,-.025,.4344,-.025,.4355,-.0246,.4355,-.0246,.4363,-.026,.4363,-.026,.4371,-.0282,.4371,-.0282,.4381,-.0302,.4381,-.0302,.4401,-.0312,.4401,-.0312,.4422,-.0318,.4422,-.0318,.444,-.0317,.444,-.0317,.445,-.0304,.445,-.0304,.4456,-.0311,.4456,-.0311,.4459,-.032,.4459,-.032,.4462,-.033,.4462,-.033,.4468,-.0338,.4468,-.0338,.4472,-.0322,.4472,-.0322,.4473,-.0304,.4473,-.0304,.4474,-.0287,.4474,-.0287,.4477,-.027,.4477,-.027,.4482,-.0262,.4482,-.0262,.4489,-.026,.4489,-.026,.4495,-.0265,.4495,-.0265,.4499,-.0276,.4499,-.0276,.4499,-.029,.4499,-.029,.4499,-.0303,.4499,-.0303,.4503,-.0313,.4503,-.0313,.4512,-.0319,.4512,-.0319,.4516,-.0325,.4516,-.0325,.452,-.0331,.452,-.0331,.4523,-.0337,.4523,-.0337,.4528,-.0343,.4528,-.0343,.4536,-.0342,.4536,-.0342,.4545,-.0338,.4545,-.0338,.4554,-.0336,.4554,-.0336,.4561,-.0338,.4561,-.0338,.4562,-.0345,.4562,-.0345,.4563,-.0356,.4563,-.0356,.4563,-.0368,.4563,-.0368,.4563,-.0376,.4563,-.0376,.4584,-.0414,.4584,-.0414,.4618,-.0446,.4618,-.0446,.4655,-.0476,.4655,-.0476,.4684,-.0512,.4684,-.0512,.4659,-.0498,.4659,-.0498,.4625,-.0473,.4625,-.0473,.459,-.045,.459,-.045,.4565,-.0441,.4565,-.0441,.4569,-.0449,.4569,-.0449,.4574,-.0457,.4574,-.0457,.4578,-.0465,.4578,-.0465,.4582,-.0473,.4582,-.0473,.4614,-.0501,.4614,-.0501,.4651,-.0527,.4651,-.0527,.4673,-.0548,.4673,-.0548,.4661,-.0563,.4661,-.0563,.4632,-.0563,.4632,-.0563,.4603,-.056,.4603,-.056,.4574,-.0553,.4574,-.0553,.4548,-.0542,.4548,-.0542,.4522,-.0517,.4522,-.0517,.4499,-.0488,.4499,-.0488,.4477,-.0459,.4477,-.0459,.445,-.0435,.445,-.0435,.443,-.0427,.443,-.0427,.4409,-.0421,.4409,-.0421,.4388,-.0415,.4388,-.0415,.4369,-.0405,.4369,-.0405,.4354,-.0402,.4354,-.0402,.4334,-.0409,.4334,-.0409,.4314,-.0415,.4314,-.0415,.4299,-.0411,.4299,-.0411,.4312,-.0387,.4312,-.0387,.434,-.0375,.434,-.0375,.4375,-.037,.4375,-.037,.4409,-.0369,.4409,-.0369,.4371,-.036,.4371,-.036,.4331,-.0357,.4331,-.0357,.4291,-.0363,.4291,-.0363,.4257,-.038,.4257,-.038,.4245,-.0419,.4245,-.0419,.4248,-.0462,.4248,-.0462,.4263,-.0505,.4263,-.0505,.4286,-.0541,.4286,-.0541,.4344,-.0588,.4344,-.0588,.4409,-.0627,.4409,-.0627,.4479,-.0657,.4479,-.0657,.4551,-.0679,.4551,-.0679,.46,-.0696,.46,-.0696,.4648,-.0716,.4648,-.0716,.4693,-.074,.4693,-.074,.4736,-.0769,.4736,-.0769,.4743,-.0778,.4743,-.0778,.475,-.0787,.475,-.0787,.4757,-.0793,.4757,-.0793,.4765,-.0791,.4765,-.0791,.4776,-.0743,.4776,-.0743,.4784,-.0677,.4784,-.0677,.4785,-.0612,.4785,-.0612,.4776,-.0564,.4776,-.0564,.477,-.0567,.477,-.0567,.4768,-.0576,.4768,-.0576,.4769,-.0586,.4769,-.0586,.4771,-.0597,.4771,-.0597,.4771,-.063,.4771,-.063,.4768,-.0671,.4768,-.0671,.4761,-.071,.4761,-.071,.4746,-.0736,.4746,-.0736,.4731,-.0721,.4731,-.0721,.4725,-.0695,.4725,-.0695,.4724,-.0666,.4724,-.0666,.4727,-.064,.4727,-.064,.4727,-.0637,.4727,-.0637,.4727,-.0634,.4727,-.0634,.4726,-.0631,.4726,-.0631,.4723,-.063,.4723,-.063,.4704,-.0633,.4704,-.0633,.4697,-.0607,.4697,-.0607,.4702,-.0569,.4702,-.0569,.4716,-.0533,.4716,-.0533,.4721,-.0529,.4721,-.0529,.4724,-.0527,.4724,-.0527,.4724,-.0523,.4724,-.0523,.4724,-.0518,.4724,-.0518,.4693,-.0466,.4693,-.0466,.4656,-.0418,.4656,-.0418,.4615,-.0372,.4615,-.0372,.4576,-.0324,.4576,-.0324,.4568,-.0314,.4568,-.0314,.4557,-.0302,.4557,-.0302,.4546,-.0292,.4546,-.0292,.4535,-.0289,.4535,-.0289,.4536,-.0296,.4536,-.0296,.4539,-.0302,.4539,-.0302,.4543,-.0309,.4543,-.0309,.4547,-.0315,.4547,-.0315,.4534,-.0312,.4534,-.0312,.4523,-.0305,.4523,-.0305,.4516,-.0294,.4516,-.0294,.4513,-.0282,.4513,-.0282,.4508,-.0266,.4508,-.0266,.4498,-.0256,.4498,-.0256,.4485,-.0252,.4485,-.0252,.447,-.0258,.447,-.0258,.4465,-.0265,.4465,-.0265,.446,-.0271,.446,-.0271,.4455,-.0277,.4455,-.0277,.4448,-.028,.4448,-.028,.4442,-.0278,.4442,-.0278,.4437,-.0276,.4437,-.0276,.4431,-.0274,.4431,-.0274,.4426,-.0275,.4426,-.0275,.4424,-.0288,.4424,-.0288,.4422,-.029,.4422,-.029,.4418,-.0283,.4418,-.0283,.441,-.0268,.441,-.0268,.4401,-.0253,.4401,-.0253,.4388,-.0232,.4388,-.0232,.4376,-.0211,.4376,-.0211,.437,-.0195,.437,-.0195,.4378,-.0198,.4378,-.0198,.4386,-.0201,.4386,-.0201,.4394,-.0204,.4394,-.0204,.4402,-.0205,.4402,-.0205,.4385,-.0189,.4385,-.0189,.436,-.017,.436,-.017,.4333,-.0153,.4333,-.0153,.4312,-.0143,.4312,-.0143,.4314,-.0146,.4314,-.0146,.4317,-.0151,.4317,-.0151,.4321,-.0156,.4321,-.0156,.4323,-.0158]};var Ie=(i,e,t)=>Math.min(t,Math.max(e,i)),B4=i=>i*i*(3-2*i),Bt=(i,e,t)=>B4(Ie((i-e)/(t-e),0,1)),j2=new A(0,1,0);function qe(i,e,t=1){let n=i*xe,s=e*xe;return new A(t*Math.cos(n)*Math.cos(s),t*Math.sin(n),-t*Math.cos(n)*Math.sin(s))}function jo(i,e){let t=qe(i,e),n=new A(-Math.sin(e*xe),0,-Math.cos(e*xe));return{up:t,east:n,north:t.clone().cross(n).normalize()}}function us(i,e,t,n=0,s=new A){let r=qe(i,e,t),a=s.clone().sub(r).normalize(),o=j2.clone().applyAxisAngle(a,-n*xe);return{cam:r,aim:s,up:o}}function Pn(i,e,t){if(t<=0)return i;if(t>=1)return e;let n=i.cam.clone().normalize(),s=e.cam.clone().normalize(),r=new ze().setFromUnitVectors(n,s);return{cam:n.applyQuaternion(new ze().slerp(r,t)).multiplyScalar(as.lerp(i.cam.length(),e.cam.length(),t)),aim:i.aim.clone().lerp(e.aim,t),up:i.up.clone().lerp(e.up,t).normalize()}}var z4=[[165.9317,61.751],[165.4604,56.3824],[178.4575,53.6948],[183.8565,57.0326],[193.5073,55.9598],[200.9814,54.9253],[206.8852,49.3133]],V4=[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]],k4=[[[-.76,-.34],[-.66,-.2],[-.57,-.16],[-.58,-.06],[-.5,-.05],[-.44,-.15],[-.34,-.13],[-.21,-.08],[-.03,-.11],[.16,-.17],[.36,-.22],[.47,-.28],[.62,-.25],[.69,-.32],[.56,-.39],[.49,-.47],[.42,-.57],[.44,-.71],[.38,-.75],[.29,-.73],[.32,-.64],[.25,-.6],[.09,-.62],[-.09,-.66],[-.21,-.66],[-.24,-.79],[-.35,-.8],[-.39,-.75],[-.34,-.64],[-.45,-.54],[-.47,-.45],[-.6,-.41],[-.69,-.42],[-.76,-.34]],[[-.7,-.34],[-.62,-.35],[-.56,-.28],[-.51,-.24],[-.46,-.25]],[[-.46,-.25],[-.36,-.31],[-.34,-.42],[-.43,-.5],[-.41,-.59]],[[-.29,-.22],[-.2,-.26],[-.14,-.38],[-.12,-.5],[-.16,-.6]],[[.06,-.22],[.18,-.29],[.24,-.41],[.19,-.52],[.1,-.58]],[[.31,-.34],[.39,-.38],[.43,-.46],[.38,-.56],[.28,-.58]],[[-.65,-.33],[-.6,-.31],[-.58,-.33]],[[-.43,-.55],[-.52,-.65],[-.55,-.77],[-.46,-.79]],[[.33,-.6],[.24,-.67],[.13,-.72],[.05,-.72]]],G4=[[271.452,-30.424],[276.043,-34.385],[275.249,-29.828],[276.992,-25.422],[281.414,-26.991],[283.816,-26.297],[286.735,-27.67],[285.653,-29.88]],H4=[[0,1],[1,2],[2,0],[2,3],[3,4],[4,2],[4,5],[5,6],[6,7],[7,4],[7,1]],W4=[[[-.76,-.28],[-.65,-.19],[-.52,-.11],[-.36,-.09],[-.28,-.14],[-.25,-.23],[-.3,-.31],[-.43,-.34],[-.63,-.52],[-.78,-.77]],[[-.76,-.28],[-.84,-.23],[-.85,-.16],[-.82,-.1],[-.75,-.1],[-.71,-.16],[-.76,-.22]],[[-.68,-.3],[-.62,-.42],[-.51,-.47],[-.43,-.39],[-.23,-.27],[.02,-.25]],[[-.52,-.42],[-.58,-.54],[-.65,-.67],[-.62,-.81]],[[-.51,-.48],[-.38,-.55],[-.32,-.69],[-.36,-.83]],[[-.02,.13],[.13,.03],[.17,-.13],[.14,-.27],[.08,-.43],[-.07,-.63]],[[-.02,.13],[-.3,-.24],[-.07,-.63]],[[-.37,-.25],[-.02,-.25],[.25,-.24],[.65,-.23]],[[.52,-.29],[.65,-.23],[.52,-.17]]];function el(i,e,t,{lineColor:n,haloColor:s,station:r,up:a,makeGlow:o}){let h=(280.46061837+360.98564736629*(Date.UTC(2026,11,21,21)/864e5+24405875e-1-2451545))%360,u=i.map(([Q,y0])=>qe(y0,Q-h)),f=u.reduce((Q,y0)=>Q.add(y0),new A).normalize(),p=f.clone().cross(a).normalize(),g=p.clone().cross(f).normalize(),x=1580,m=u.map(Q=>r.clone().addScaledVector(Q,x)),d=r.clone().addScaledVector(f,x),w=u.map(Q=>[Q.dot(p)/Q.dot(f),Q.dot(g)/Q.dot(f)]),T=Math.min(...w.map(([Q])=>Q)),S=Math.max(...w.map(([Q])=>Q)),I=Math.max(...w.map(([,Q])=>Q)),E=S-T,R=(T+S)/2,U=([Q,y0])=>d.clone().addScaledVector(p,(R+Q*E)*x).addScaledVector(g,(I+y0*E)*x),M=new Re,y=(Q,y0,P0)=>{let q=new fe().setFromPoints(Q);q.setDrawRange(0,0);let j=new Ut({color:new R0(y0).multiplyScalar(1.7),transparent:!0,opacity:P0,depthWrite:!1,toneMapped:!1}),r0=new Jt(q,j);return M.add(r0),r0},P=e.map(([Q,y0])=>y([m[Q],m[y0]],s,.87)),k=65,O=5,H=t.map(Q=>{let y0=new $t(Q.map(U));return[[.92,1],[3.1,.24]].map(([q,j])=>{let r0=new vn(y0,k,q,O,!1);r0.setDrawRange(0,0);let a0=new We({color:new R0(n).multiplyScalar(2.2),transparent:!0,blending:vt,opacity:j,depthWrite:!1,toneMapped:!1}),w0=new oe(r0,a0);return M.add(w0),{mesh:w0,opacity:j}})}),$=new We({color:new R0("#fff7cf").multiplyScalar(4),toneMapped:!1}),X=new _t(5.1,12,8),n0=m.map(Q=>{let y0=new oe(X,$);y0.position.copy(Q),M.add(y0);let P0=o(s,52);return P0.position.copy(Q),M.add(P0),{core:y0,halo:P0}}),W=d.clone().addScaledVector(g,-x*E*.51),o0={cam:r,aim:r.clone().addScaledVector(f,190),up:a};function l0(Q){if(M.visible=Q>=0,Q<0)return;let y0=1-Bt(Q,.89,1);for(let[P0,{core:q,halo:j}]of n0.entries()){let r0=Bt(Q,.065+P0*.023,.2+P0*.025);q.scale.setScalar(r0),j.visible=r0>0,j.material.opacity=r0*.88*y0,q.visible=r0>0&&y0>.12}for(let P0 of P)P0.geometry.setDrawRange(0,Q>.27?2:0),P0.material.opacity=.88*Bt(Q,.27,.39)*y0;for(let[P0,q]of H.entries()){let j=Bt(Q,.33+P0*.016,.63+P0*.015);for(let{mesh:r0,opacity:a0}of q)r0.geometry.setDrawRange(0,Math.floor(k*j)*O*6),r0.material.opacity=a0*y0}}return l0(-1),{group:M,view:o0,title:W,show:l0}}function tl(i){let e=jo(59.9343,30.3351),t=e.up.clone().multiplyScalar(85.02);return el(z4,V4,k4,{lineColor:"#ffc575",haloColor:"#96ddff",station:t,up:e.up,makeGlow:i})}function nl(i){let e=qe(-27,82,216);return el(G4,H4,W4,{lineColor:"#ff6cae",haloColor:"#dcb5ff",station:e,up:j2,makeGlow:i})}var Ve=85,X4={p:[0,0,0],m:[0,0,0],o:[69,15,-15],d:243,u:"Y"},q4={lat:59.9343,lon:30.3351},X5=hs.route.map(([i,e,t,n])=>[0,0,0,i,e,t,n,0,0,0,0]);var mi=Qo(Aa),e1=qe(31,-46),Y4=qe(mi.lat,mi.lon),il=`
varying vec2 tex;
varying vec3 worldPoint;
varying vec3 worldNormal;
void main(){
 tex=uv;
 worldPoint=(modelMatrix*vec4(position,1.)).xyz;
 worldNormal=normalize(mat3(modelMatrix)*normal);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Z4=`
uniform sampler2D earthMap, cloudMap;
uniform vec3 sunVector;
uniform float fill, cloudAmount, saturation;
varying vec2 tex;
varying vec3 worldPoint, worldNormal;
void main(){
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
}`,J4=`
uniform sampler2D starMap;
uniform float strength, saturation;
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
 vec3 stars=texture2D(starMap,uv).rgb*.96;
 float haze=.61*n3(d*12.)+.26*n3(d*28.)+.13*n3(d*66.);
 float band=1.-smoothstep(.02,.46,abs(dot(d,normalize(vec3(.29,.83,-.47)))+.12));
 float purple=pow(max(0.,dot(d,normalize(vec3(-.69,.06,-.66)))),9.);
 float ember=pow(max(0.,dot(d,normalize(vec3(-.85,-.22,.47)))),4.);
 vec3 color=stars+vec3(.004,.004,.014)+strength*(vec3(.35,.028,.48)*purple+vec3(.49,.073,.065)*ember)*band*pow(haze,2.);
 color+=strength*band*vec3(.041,.019,.073)*haze*haze;
 color=max(vec3(0.),mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,saturation));
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function $4(i,e){return e.loadAsync(new URL(i,import.meta.url).href).then(t=>(t.colorSpace=Ee,t.anisotropy=4,t))}function nn(i,e){return new We({color:new R0(i).multiplyScalar(e),toneMapped:!1})}function al(i,e,t,n=!0){return new oe(new vn(new $t(i,n),176,e,6,n),t)}function t1(i,e,t,n){return al(Array.from({length:128},(s,r)=>qe(i,r*360/128,e)),n,t)}function K4(i,e){let t=document.createElement("canvas");t.width=128,t.height=128;let n=t.getContext("2d");n.font="800 95px Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle=e,n.fillText(i,64,69);let s=new ii(t);return s.colorSpace=Ee,s}function sl(i,e,t,n,s,r,a){let o=new Re,l=new Map;for(let c=0;c<i.length;c++){let h=i[c];if(h===" ")continue;let u=t+(c-(i.length-1)/2)*s,f=qe(e,u),p=new A(-Math.sin(u*xe),0,-Math.cos(u*xe)),g=f.clone().cross(p);l.has(h)||l.set(h,K4(h,a));let x=new We({map:l.get(h),color:new R0("#ffffff").multiplyScalar(1.7),alphaTest:.23,side:je,toneMapped:!1}),m=new oe(new xn(r,r),x);m.position.copy(f).multiplyScalar(n),m.quaternion.setFromRotationMatrix(new ae().makeBasis(p,g,f)),o.add(m)}return o}function Q4(){let i=[],e=[],t=[],n=246193,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=["#b9dfff","#f8e6bf","#fff4f7","#ffbddc","#b2c5ff"].map(l=>new R0(l));for(let l=0;l<2150;l++){let c=qe(Math.asin(s()*2-1)/xe,s()*360,1920);i.push(...c),r[Math.floor(s()*r.length)].toArray(e,e.length),t.push(.65+3.1*s()**6)}let a=new fe;a.setAttribute("position",new ne(i,3)),a.setAttribute("tint",new ne(e,3)),a.setAttribute("size",new ne(t,1));let o=new he({transparent:!0,depthWrite:!1,blending:vt,uniforms:{density:{value:1}},vertexShader:`
      attribute vec3 tint;attribute float size;uniform float density;varying vec3 color;
      void main(){color=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=size*density*2.7;}
    `,fragmentShader:`
      varying vec3 color;
      void main(){vec2 p=(gl_PointCoord-.5)*2.;float r=dot(p,p);if(r>1.)discard;
      float core=exp(-r*22.);float wing=exp(-r*5.)*.18;
      float flare=(exp(-abs(p.x)*55.-abs(p.y)*4.)+exp(-abs(p.y)*55.-abs(p.x)*4.))*.19;
      gl_FragColor=vec4(color*1.9,core+wing+flare);
      }
    `});return new Wi(a,o)}function j4(){let i=[];for(let n=0;n<hs.goat.length;n+=2)i.push(hs.goat[n],hs.goat[n+1],0);let e=new fe;e.setAttribute("position",new ne(i,3));let t=new R0("#31ff70").multiplyScalar(2.15);return new Hi(e,new Ut({color:t,toneMapped:!1,transparent:!0,opacity:.81,depthWrite:!1}))}var ed=i=>i/xe,td=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}),nd=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"numeric",month:"long"}),rl={birthday:27,solstice:16,terminator:9,almucantar:17},Ca={brightness:1.28,saturation:1.36,glow:1.32,clouds:.52};function s1(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"rgba(255,255,255,0.9)"),s.addColorStop(.24,"rgba(255,255,255,.25)"),s.addColorStop(.6,"rgba(255,255,255,.065)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new ii(t),a=new ki(new ni({map:r,color:new R0(i).multiplyScalar(1.7),blending:vt,depthWrite:!1,toneMapped:!1}));return a.scale.set(e,e,1),a}function n1(i,e,t=.8){return new Jt(new fe().setFromPoints(i),new Ut({color:new R0(e).multiplyScalar(1.36),transparent:!0,opacity:t,depthWrite:!1,toneMapped:!1}))}function i1(i,e,t,n=12){let s=new Re;return s.add(new oe(new _t(i,15,12),nn(e,t))),s.add(s1(e,n)),s}function id(){let i=new Re,e=new oe(new si(.13,.13,1,5),nn("#ffc779",2.45)),t=new oe(new Zi(.52,1.9,8),nn("#ffe5a7",3.3));i.add(e,t);function n(s,r){let a=r.clone().sub(s),o=a.length(),l=new ze().setFromUnitVectors(new A(0,1,0),a.normalize());e.position.copy(s).lerp(r,.5),e.quaternion.copy(l),e.scale.set(1,Math.max(.1,o-1.6),1),t.position.copy(r),t.quaternion.copy(l)}return{group:i,place:n}}async function q5(i,e,t){let n=new Ki,[s,r,a]=await Promise.all(["earth.webp","clouds.webp","stars.jpg"].map(B=>$4(B,n))),o=matchMedia("(prefers-reduced-motion: reduce)").matches,l=matchMedia("(pointer:coarse)").matches,c=new va({antialias:!l,alpha:!1,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio||1,l?1.2:1.55)),c.toneMapping=oi,c.domElement.id="glbScene36",c.domElement.className="tropic-canvas",c.domElement.setAttribute("aria-label","\u0417\u0435\u043C\u043B\u044F \u0432 3D"),i.after(c.domElement);let h=new zi,u=new Ae(49,1,.04,4600),f=c.getContext(),p=f.getExtension("WEBGL_debug_renderer_info"),g=p&&/swiftshader|llvmpipe|software/i.test(f.getParameter(p.UNMASKED_RENDERER_WEBGL)),x=l||g?null:new Ta(c),m=x?new fi(new p0(640,360),.52,.62,.92):null;x&&(x.addPass(new wa(h,u)),x.addPass(m),x.addPass(new Ea));let d=new he({vertexShader:il,fragmentShader:Z4,uniforms:{earthMap:{value:s},cloudMap:{value:r},sunVector:{value:e1.clone()},fill:{value:.44},cloudAmount:{value:Ca.clouds},saturation:{value:Ca.saturation}}}),w=new oe(new _t(Ve,l?96:144,l?64:96),d);h.add(w);let T=Q4(),S=new oe(new _t(2240,32,24),new he({vertexShader:il,fragmentShader:J4,side:Me,depthWrite:!1,uniforms:{starMap:{value:a},strength:{value:1},saturation:{value:Ca.saturation}}}));S.renderOrder=-5,h.add(T,S);let I=t1(pi,Ve+1.4,nn("#48e5ff",2.7),.24),E=t1(46,Ve+1.8,nn("#74dfff",1.5),.15),R=sl("TROPIC OF CAPRICORN",pi+6,-21,Ve+4,3.8,8.2,"#ffc193"),U=sl("\u0410\u041B\u042C\u041C\u0423\u041A\u0410\u041D\u0422\u0410\u0420\u0410\u0422",50,-22,Ve+6.6,6.6,6.85,"#ffa983");h.add(I,E,R,U);let M=j4();h.add(M);let y=tl(s1),P=nl(s1);h.add(y.group,P.group);let k=new Re,O=i1(1.35,"#ffd375",3.4,14),H=i1(5.2,"#ffb04e",4.4,35),$=Array.from({length:5},id),X=new Re,n0=n1(Array.from({length:96},(B,t0)=>qe(pi*t0/95,mi.lon,Ve+1.48)),"#ffe692",.88),W=t1(0,Ve+.88,nn("#c5d5ff",.8),.115);X.add(O,H,W,n0,...$.map(B=>B.group)),k.add(X),h.add(k);let o0=i1(.83,"#d7f8ff",2.8,14);h.add(o0);let l0=new Re;h.add(l0);let Q=document.createElement("div");Q.className="tropic-annotations",Q.setAttribute("aria-hidden","true"),c.domElement.after(Q);let y0=Array.from({length:3},()=>{let B=document.createElement("span");return B.hidden=!0,Q.append(B),B}),P0=new A,q=new A;function j(B,t0,A0){let U0=y0[B],L0=q.subVectors(A0,u.position).dot(u.getWorldDirection(P0))>0;P0.copy(A0).project(u),!(!L0||Math.abs(P0.x)>1.1||Math.abs(P0.y)>1.1||Math.abs(P0.z)>1.05)&&(U0.textContent=t0,U0.style.left=Ie(50+50*P0.x,7,93)+"%",U0.style.top=Ie(50-50*P0.y,10,75)+"%",U0.hidden=!1)}let r0="hero",a0={...q4},w0=30,E0={...Ca},D0=null,re=null,W0=-1/0,ie=1,C=1,Se,k0,G0,M0,se,b0,b,_,F,Z="",K=new A,Y=t.report;function S0(){let B=jo(a0.lat,a0.lon);M0=B.up,G0=B.east,k0=B.north,Se=M0.clone().multiplyScalar(Ve+.004),se=k0.clone().multiplyScalar(.78).addScaledVector(G0,.63).normalize();for(let T0 of l0.children)T0.geometry.dispose(),T0.material.dispose();l0.clear();let t0=88,A0=w0*xe,U0=(T0,Z0)=>Se.clone().addScaledVector(M0,Math.sin(Z0)*t0).addScaledVector(G0,Math.cos(T0)*Math.cos(Z0)*t0).addScaledVector(k0,Math.sin(T0)*Math.cos(Z0)*t0);l0.add(al(Array.from({length:120},(T0,Z0)=>U0(Z0*Math.PI/60,A0)),.15,nn("#70e9ff",2.35))),b0=n1(Array.from({length:121},(T0,Z0)=>U0(Z0*Math.PI/60,0)),"#c7dcff",.78),l0.add(b0);for(let T0=0;T0<36;T0++){let Z0=new oe(new _t(T0%3===0?.34:.17,7,5),nn(T0%3===0?"#ffe9b5":"#84d9ff",1.8));Z0.position.copy(U0(T0*Math.PI/18,A0)),l0.add(Z0)}let L0=Math.atan2(.78,.63);_=U0(L0,A0),F=U0(L0,0),b=n1(Array.from({length:25},(T0,Z0)=>U0(L0,A0*Z0/24)),"#ffd073",.9),l0.add(b)}S0();function s0(B,t0){let A0=B+`
`+t0;Z!==A0&&(Z=A0,Y(B,t0))}function f0(){let B=e(),t0=new A(B.target.x,B.target.y,B.target.z),A0=new A(B.up.x,B.up.y,B.up.z),U0=new A(B.cam.x,B.cam.y,B.cam.z);return ie<C*.77&&U0.sub(t0).multiplyScalar(1.14).add(t0),{cam:U0,aim:t0,up:A0}}function q0(){t.setOrbit(X4)}function i0(B,t0=!0){if(B==="hero"){!D0&&t0&&q0(),m0();return}if(Object.hasOwn(rl,B)){if(r0===B){m0();return}D0={name:B,start:performance.now(),from:re||f0()},r0=B,t.onMode?.(r0),J0(performance.now(),!0)}}function m0(){r0="hero",D0={name:"return",start:performance.now(),from:re||f0()},t.onMode?.(r0),J0(performance.now(),!0)}let g0=(B,t0,A0)=>o?B>=A0?1:0:Bt(B,t0,A0);function N0(B){let t0=Se.clone().addScaledVector(M0,.014),A0=se.clone().applyAxisAngle(M0,o?0:-.29*g0(B,6.8,13.7));return{cam:t0,up:M0,aim:t0.clone().addScaledVector(A0,66).addScaledVector(M0,16)}}function _0(B,t0){let U0=ie<C*.77?1.16:1;if(B==="birthday"){let T0=(244-29*g0(t0,1.6,8.8))*U0,Z0=-30+318*(o?.36:Ie((t0-.8)/9.3,0,1)),ut=us(pi+11*g0(t0,4.2,8.2),Z0,T0,-13);return t0<10.5?ut:t0<17.3?Pn(ut,P.view,g0(t0,10.5,12)):Pn(P.view,y.view,g0(t0,17.3,19.5))}if(B==="solstice"){let T0=mi.lon+56-21*g0(t0,2,12.8);return us(7-20*g0(t0,2,13),T0,(261-27*g0(t0,2,12))*U0,-11)}if(B==="terminator")return us(6,mi.lon+74+14*g0(t0,0,6),(245-10*g0(t0,2,5))*U0,-13);let L0=us(a0.lat-22,a0.lon-28,(273-24*g0(t0,0,4))*U0,-9);return Pn(L0,N0(t0),g0(t0,3.2,7.35))}function X0(B,t0){if(!D0)return{view:t0,name:"hero",t:0,weight:0};let A0=Math.max(0,(B-D0.start)/1e3),U0=D0.name;if(U0==="return"){let dt=g0(A0,0,1.1),be=Pn(D0.from,t0,dt);return dt===1&&(D0=null),{view:be,name:"hero",t:A0,weight:0}}let L0=rl[U0];if(A0>=L0)return D0=null,r0="hero",t.onMode?.(r0),{view:t0,name:"hero",t:A0,weight:0};let T0=g0(A0,0,1.35),Z0=g0(A0,L0-2.25,L0);return{view:Pn(Pn(D0.from,_0(U0,A0),T0),t0,Z0),name:U0,t:A0,weight:T0*(1-Z0)}}function B0(B){let t0=Bt(B,2.1,10.4),A0=Ko+(Aa-Ko)*t0,U0=Qo(A0).lat;return{p:t0,date:A0,latitude:U0}}function J0(B=performance.now(),t0=!1){if(!t0&&B-W0<27)return;W0=B;let A0=X0(B,f0()),{view:U0,name:L0,t:T0,weight:Z0}=A0;u.position.copy(U0.cam),u.up.copy(U0.up),u.lookAt(U0.aim),u.updateMatrixWorld(),re=U0,S.position.copy(u.position),T.position.copy(u.position);for(let nt of y0)nt.hidden=!0;let ut=t.effects(),dt=L0==="solstice"||L0==="terminator",be=L0==="almucantar",bt=be&&T0>=6.9,Fe=L0==="birthday",In=Fe&&T0>=10.9&&T0<24.75,sn=Math.max(0,1-(dt?Z0:0)),ds=.315+(bt?.062:0);if(c.toneMappingExposure=E0.brightness,d.uniforms.saturation.value=E0.saturation,d.uniforms.cloudAmount.value=E0.clouds,d.uniforms.fill.value=as.lerp(ds,L0==="terminator"?.009:.074,1-sn),d.uniforms.sunVector.value.copy(e1).lerp(Y4,1-sn).normalize(),S.material.uniforms.saturation.value=E0.saturation,S.material.uniforms.strength.value=E0.glow*(ut?bt?.55:1:.31),m&&(m.strength=ut?.23+.21*E0.glow:0),T.visible=ut,k.visible=L0==="solstice"&&Z0>.045,I.visible=!bt&&!In,E.visible=U.visible=!dt&&!be&&!Fe,R.visible=!dt&&!be&&!In,l0.visible=be&&Z0>.04,b0.visible=b.visible=bt&&T0<14.9,M.visible=!dt&&!be&&!In,M.visible){let nt=Fe?Bt(T0,2.3,5.9)*(1-Bt(T0,9.3,10.85)):.8;M.visible=nt>.01;let it=new A(1,0,0).applyQuaternion(u.quaternion),Ln=new A(0,1,0).applyQuaternion(u.quaternion),Dn=new A(0,0,1).applyQuaternion(u.quaternion),an=u.aspect>.95;M.quaternion.copy(u.quaternion),M.position.copy(K).addScaledVector(it,an?Fe?107:-Ve*1.35:-Ve*.66).addScaledVector(Ln,an?Fe?-21:-26:-59).addScaledVector(Dn,Ve*.33),M.scale.setScalar((an?69:37)*(Fe?nt:1)*Ie(U0.cam.length()/243,.78,1.18)),M.material.opacity=Fe?.99*nt:.9}let rn=Fe&&T0<10.8;o0.visible=rn,rn&&o0.position.copy(qe(pi,-23+319*Ie((T0-.4)/9.7,0,1),Ve+2.35));let fs=Fe&&T0>=18.65?Ie((T0-18.65)/6.1,0,1):-1,ps=Fe&&T0>=10.9&&T0<18.65?Ie((T0-10.9)/6.6,0,1):-1;if(y.show(fs),P.show(ps),L0==="solstice"){let nt=B0(T0),it=qe(nt.latitude,mi.lon);d.uniforms.sunVector.value.copy(e1).lerp(it,Z0).normalize(),O.position.copy(it).multiplyScalar(Ve+1.7),H.position.copy(it).multiplyScalar(Ve+68);let Ln=new A(0,1,0).cross(it).normalize(),Dn=it.clone().cross(Ln).normalize();for(let[an,Ra]of $.entries()){let v=an-2,D=O.position.clone().addScaledVector(Ln,v*9).addScaledVector(Dn,v*3);Ra.place(D.clone().addScaledVector(it,57),D.clone().addScaledVector(it,v===0?2.2:5.2))}n0.geometry.setDrawRange(0,Math.max(2,Math.round(96*nt.p))),Z0>.3&&(T0<10.6&&j(0,"\u0421\u043E\u043B\u043D\u0446\u0435",H.position),T0>=2.3&&j(1,T0>=10.4?"\u0422\u0440\u043E\u043F\u0438\u043A \xB7 23,44\xB0 \u044E. \u0448.":"\u0422\u043E\u0447\u043A\u0430 \u0437\u0435\u043D\u0438\u0442\u0430",O.position.clone().addScaledVector(Dn,4.8))),T0<2.8?s0("\u0421\u043E\u043B\u043D\u0446\u0435\u0441\u0442\u043E\u044F\u043D\u0438\u0435","\u0421 \u043B\u0443\u0447\u0430\u043C\u0438 \u0421\u043E\u043B\u043D\u0446\u0430 \u043F\u0440\u043E\u0441\u043B\u0435\u0434\u0438\u043C, \u0433\u0434\u0435 \u043E\u043D\u043E \u0432\u0441\u0442\u0430\u0451\u0442 \u0442\u043E\u0447\u043D\u043E \u043D\u0430\u0434 \u0433\u043E\u043B\u043E\u0432\u043E\u0439"):T0<10.4?s0("\u0421\u043E\u043B\u043D\u0446\u0435 \u0432 \u0437\u0435\u043D\u0438\u0442\u0435",`${nd.format(nt.date)} \xB7 \u0442\u043E\u0447\u043A\u0430 \u0437\u0435\u043D\u0438\u0442\u0430 \u0434\u0432\u0438\u0436\u0435\u0442\u0441\u044F \u043E\u0442 \u044D\u043A\u0432\u0430\u0442\u043E\u0440\u0430 \u043D\u0430 \u044E\u0433`):s0("\u0421\u043E\u043B\u043D\u0446\u0435 \u043D\u0430\u0434 \u0442\u0440\u043E\u043F\u0438\u043A\u043E\u043C",`23,44\xB0 \u044E. \u0448. \xB7 ${td.format(Aa)} \u041C\u0421\u041A`)}else L0==="terminator"?s0("\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u0442\u043E\u0440","\u041F\u043E \u044D\u0442\u043E\u0439 \u0433\u0440\u0430\u043D\u0438\u0446\u0435 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u043E\u0442\u0434\u0435\u043B\u044F\u0435\u0442 \u0434\u0435\u043D\u044C \u043E\u0442 \u043D\u043E\u0447\u0438"):be?(T0<3.2?s0("\u0410\u043B\u044C\u043C\u0443\u043A\u0430\u043D\u0442\u0430\u0440\u0430\u0442","\u0412\u0437\u0433\u043B\u044F\u043D\u0435\u043C \u0438\u0437 \u043E\u0434\u043D\u043E\u0439 \u0442\u043E\u0447\u043A\u0438 \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u0417\u0435\u043C\u043B\u0438"):T0<7.3?s0("\u0410\u043B\u044C\u043C\u0443\u043A\u0430\u043D\u0442\u0430\u0440\u0430\u0442","\u0421\u043F\u0443\u0441\u043A\u0430\u0435\u043C\u0441\u044F \u043A \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0442\u0435\u043B\u044E \xB7 \u0441\u0440\u0430\u0432\u043D\u0438\u043C \u0434\u0443\u0433\u0443 \u0441 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u043E\u043C"):s0("\u0410\u043B\u044C\u043C\u0443\u043A\u0430\u043D\u0442\u0430\u0440\u0430\u0442",`\u0412 \u043A\u0430\u0436\u0434\u043E\u0439 \u0442\u043E\u0447\u043A\u0435 \u0433\u043E\u043B\u0443\u0431\u043E\u0439 \u0434\u0443\u0433\u0438 \u043E\u0434\u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0430 \u2014 ${w0}\xB0 \u043D\u0430\u0434 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u043E\u043C`),bt&&Z0>.38&&(j(0,`\u0414\u0443\u0433\u0430 \xB7 ${w0}\xB0`,_),j(1,"\u0413\u043E\u0440\u0438\u0437\u043E\u043D\u0442 \xB7 0\xB0",F))):Fe?T0<10.9?s0("22 \u0434\u0435\u043A\u0430\u0431\u0440\u044F",T0<2.3?"\u041B\u0435\u0442\u0438\u043C \u0432\u0434\u043E\u043B\u044C \u0442\u0440\u043E\u043F\u0438\u043A\u0430 \u041A\u043E\u0437\u0435\u0440\u043E\u0433\u0430 \xB7 23,44\xB0 \u044E. \u0448.":"\u0422\u0440\u043E\u043F\u0438\u043A \u041A\u043E\u0437\u0435\u0440\u043E\u0433\u0430"):T0<18.65?s0("\u0421\u0442\u0440\u0435\u043B\u0435\u0446","\u0417\u0432\u0451\u0437\u0434\u044B \u044E\u0436\u043D\u043E\u0433\u043E \u0441\u043E\u0437\u0432\u0435\u0437\u0434\u0438\u044F \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u043B\u0443\u043A \u0438 \u0441\u0442\u0440\u0435\u043B\u0443"):s0("\u0411\u043E\u043B\u044C\u0448\u0430\u044F \u041C\u0435\u0434\u0432\u0435\u0434\u0438\u0446\u0430","\u0421\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u043D\u0435\u0431\u043E \xB7 \u0441\u0435\u043C\u044C \u0437\u0432\u0451\u0437\u0434 \u041A\u043E\u0432\u0448\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432\u0437\u0433\u043B\u044F\u0434 \u043A \u041C\u0435\u0434\u0432\u0435\u0434\u0438\u0446\u0435"):s0("\u0422\u0440\u043E\u043F\u0438\u043A \u041A\u043E\u0437\u0435\u0440\u043E\u0433\u0430","");x?x.render():c.render(h,u)}function L(){ie=Math.max(1,i.clientWidth),C=Math.max(1,i.clientHeight),c.setSize(ie,C),x?.setSize(ie,C),u.aspect=ie/C,u.fov=Math.max(49,Math.min(95,ed(2*Math.atan(Math.tan(24*xe)/u.aspect)))),u.updateProjectionMatrix(),T.material.uniforms.density.value=c.getPixelRatio(),J0(performance.now(),!0)}let c0=new ResizeObserver(L);c0.observe(i),L();let G=0,J=0;function u0(B){G=requestAnimationFrame(u0),!document.hidden&&D0&&B-J>(l?48:32)&&(J=B,J0(B))}return G=requestAnimationFrame(u0),window.addEventListener("pagehide",B=>{B.persisted||(cancelAnimationFrame(G),c0.disconnect(),c.dispose(),x?.dispose())}),{draw:J0,viewMode:i0,get mode(){return r0},tune(B){Number.isFinite(B.glow)&&(E0.glow=Ie(B.glow,0,2)),Number.isFinite(B.clouds)&&(E0.clouds=Ie(B.clouds,0,1)),Number.isFinite(B.brightness)&&(E0.brightness=Ie(B.brightness,.6,1.75)),Number.isFinite(B.saturation)&&(E0.saturation=Ie(B.saturation,.6,1.95)),(Number.isFinite(B.lat)||Number.isFinite(B.lon)||Number.isFinite(B.height))&&(Number.isFinite(B.lat)&&(a0.lat=Ie(B.lat,-89.9,89.9)),Number.isFinite(B.lon)&&(a0.lon=Ie(B.lon,-180,180)),Number.isFinite(B.height)&&(w0=Ie(B.height,5,75)),S0()),J0(performance.now(),!0)}}}export{Ve as R,Ca as defaultColor,q4 as defaultObserver,X4 as heroPose,q5 as openTropic,X5 as route,qe as xyz};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
