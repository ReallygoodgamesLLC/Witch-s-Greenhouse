(()=>{var O0=Object.defineProperty;var B0=(n,t)=>{for(var e in t)O0(n,e,{get:t[e],enumerable:!0})};var Vh="169";var k0=0,qu=1,z0=2;var lf=1,Wh=2,Vi=3,xs=0,Sn=1,$t=2,ms=0,gs=1,ui=2,Zu=3,$u=4,G0=5,Os=100,V0=101,W0=102,X0=103,Y0=104,q0=200,Z0=201,$0=202,J0=203,_l=204,vl=205,K0=206,j0=207,Q0=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,Ml=0,El=1,bl=2,Ir=3,Sl=4,Tl=5,wl=6,Rl=7,hf=0,op=1,ap=2,ys=0,cp=1,lp=2,hp=3,Xh=4,up=5,dp=6,fp=7;var uf=300,Dr=301,Lr=302,Al=303,Cl=304,ac=306,Xi=1e3,ks=1001,Pl=1002,Un=1003,pp=1004;var Zo=1005;var ci=1006,Fc=1007;var zs=1008;var Yi=1009,df=1010,ff=1011,xo=1012,Yh=1013,Gs=1014,Mi=1015,No=1016,qh=1017,Zh=1018,Ur=1020,pf=35902,mf=1021,gf=1022,hi=1023,yf=1024,xf=1025,Ar=1026,Nr=1027,$h=1028,Jh=1029,_f=1030,Kh=1031;var jh=1033,Ra=33776,Aa=33777,Ca=33778,Pa=33779,Il=35840,Dl=35841,Ll=35842,Ul=35843,Nl=36196,Hl=37492,Fl=37496,Ol=37808,Bl=37809,kl=37810,zl=37811,Gl=37812,Vl=37813,Wl=37814,Xl=37815,Yl=37816,ql=37817,Zl=37818,$l=37819,Jl=37820,Kl=37821,Ia=36492,jl=36494,Ql=36495,vf=36283,th=36284,eh=36285,nh=36286;var La=2300,ih=2301,Oc=2302,Ju=2400,Ku=2401,ju=2402;var mp=3200,Gr=3201;var Mf=0,gp=1,fs="",en="srgb",bs="srgb-linear",Qh="display-p3",cc="display-p3-linear",Ua="linear",Xe="srgb",Na="rec709",Ha="p3";var ar=7680;var Qu=519,yp=512,xp=513,_p=514,Ef=515,vp=516,Mp=517,Ep=518,bp=519,sh=35044;var td="300 es",Wi=2e3,Fa=2001,_s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,uo=Math.PI/180,_o=180/Math.PI;function Ei(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function dn(n,t,e){return Math.max(t,Math.min(e,n))}function tu(n,t){return(n%t+t)%t}function Sp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Tp(n,t,e){return n!==t?(e-n)/(t-n):0}function fo(n,t,e){return(1-e)*n+e*t}function wp(n,t,e,i){return fo(n,t,1-Math.exp(-e*i))}function Rp(n,t=1){return t-Math.abs(tu(n,t*2)-t)}function Ap(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Cp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Pp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ip(n,t){return n+Math.random()*(t-n)}function Dp(n){return n*(.5-Math.random())}function Lp(n){n!==void 0&&(ed=n);let t=ed+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Up(n){return n*uo}function Np(n){return n*_o}function Hp(n){return(n&n-1)===0&&n!==0}function Fp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Op(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function He(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var wn={DEG2RAD:uo,RAD2DEG:_o,generateUUID:Ei,clamp:dn,euclideanModulo:tu,mapLinear:Sp,inverseLerp:Tp,lerp:fo,damp:wp,pingpong:Rp,smoothstep:Ap,smootherstep:Cp,randInt:Pp,randFloat:Ip,randFloatSpread:Dp,seededRandom:Lp,degToRad:Up,radToDeg:Np,isPowerOfTwo:Hp,ceilPowerOfTwo:Fp,floorPowerOfTwo:Op,setQuaternionFromProperEuler:Bp,normalize:He,denormalize:li},ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],m=s[3],g=s[6],x=s[1],_=s[4],v=s[7],L=s[2],S=s[5],I=s[8];return r[0]=o*y+a*x+c*L,r[3]=o*m+a*_+c*S,r[6]=o*g+a*v+c*I,r[1]=l*y+h*x+u*L,r[4]=l*m+h*_+u*S,r[7]=l*g+h*v+u*I,r[2]=f*y+d*x+p*L,r[5]=f*m+d*_+p*S,r[8]=f*g+d*v+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*l-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new de;function bf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kp(){let n=vo("canvas");return n.style.display="block",n}var nd={};function Da(n){n in nd||(nd[n]=!0,console.warn(n))}function zp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Gp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var id=new de().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),sd=new de().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jr={[bs]:{transfer:Ua,primaries:Na,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[en]:{transfer:Xe,primaries:Na,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[cc]:{transfer:Ua,primaries:Ha,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(sd),fromReference:n=>n.applyMatrix3(id)},[Qh]:{transfer:Xe,primaries:Ha,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(sd),fromReference:n=>n.applyMatrix3(id).convertLinearToSRGB()}},Wp=new Set([bs,cc]),Le={enabled:!0,_workingColorSpace:bs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Wp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=jr[t].toReference,s=jr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return jr[n].primaries},getTransfer:function(n){return n===fs?Ua:jr[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(jr[t].luminanceCoefficients)}};function Cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cr,rh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cr===void 0&&(cr=vo("canvas")),cr.width=t.width,cr.height=t.height;let i=cr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cr(e[i]/255)*255):e[i]=Cr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yp=0,In=class n extends _s{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ks,s=ks,r=ci,o=zs,a=hi,c=Yi,l=n.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Ei(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case ks:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case ks:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=uf;In.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(d+1)/2,L=(g+1)/2,S=(h+f)/4,I=(u+y)/4,k=(p+m)/4;return _>v&&_>L?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=I/i):v>L?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=k/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=I/r,s=k/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oh=class extends _s{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new In(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends oh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ba=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ah=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==p){let m=1-a,g=c*f+l*d+h*p+u*y,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let L=Math.sqrt(_),S=Math.atan2(L,g*x);m=Math.sin(m*S)/L,a=Math.sin(a*S)/L}let v=a*x;if(c=c*m+f*v,l=l*m+d*v,h=h*m+p*v,u=u*m+y*v,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new D,rd=new $n,Tn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),Jo.subVectors(this.max,Qr),lr.subVectors(t.a,Qr),hr.subVectors(t.b,Qr),ur.subVectors(t.c,Qr),as.subVectors(hr,lr),cs.subVectors(ur,hr),Is.subVectors(lr,ur);let e=[0,-as.z,as.y,0,-cs.z,cs.y,0,-Is.z,Is.y,as.z,0,-as.x,cs.z,0,-cs.x,Is.z,0,-Is.x,-as.y,as.x,0,-cs.y,cs.x,0,-Is.y,Is.x,0];return!Vc(e,lr,hr,ur,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Vc(e,lr,hr,ur,Jo))?!1:(Ko.crossVectors(as,cs),e=[Ko.x,Ko.y,Ko.z],Vc(e,lr,hr,ur,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Oi=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,$o=new Tn,lr=new D,hr=new D,ur=new D,as=new D,cs=new D,Is=new D,Qr=new D,Jo=new D,Ko=new D,Ds=new D;function Vc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ds.fromArray(n,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=t.dot(Ds),l=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var qp=new Tn,to=new D,Wc=new D,qi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(to,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(Wc)),this.expandByPoint(to.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new D,Xc=new D,jo=new D,ls=new D,Yc=new D,Qo=new D,qc=new D,Hr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Xc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=ls.dot(this.direction),c=-ls.dot(jo),l=ls.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xc).addScaledVector(jo,f),d}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){Yc.subVectors(e,t),Qo.subVectors(i,t),qc.crossVectors(Yc,Qo);let o=this.direction.dot(qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,t);let c=a*this.direction.dot(Qo.crossVectors(ls,Qo));if(c<0)return null;let l=a*this.direction.dot(Yc.cross(ls));if(l<0||c+l>o)return null;let h=-a*ls.dot(qc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,p,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,y,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,y=l*u;e[0]=f+y*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,$p)}lookAt(t,e,i){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),hs.crossVectors(i,zn),hs.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),hs.crossVectors(i,zn)),hs.normalize(),ta.crossVectors(zn,hs),s[0]=hs.x,s[4]=ta.x,s[8]=zn.x,s[1]=hs.y,s[5]=ta.y,s[9]=zn.y,s[2]=hs.z,s[6]=ta.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],x=i[3],_=i[7],v=i[11],L=i[15],S=s[0],I=s[4],k=s[8],rt=s[12],M=s[1],R=s[5],Z=s[9],K=s[13],it=s[2],ut=s[6],j=s[10],mt=s[14],st=s[3],It=s[7],Mt=s[11],Ft=s[15];return r[0]=o*S+a*M+c*it+l*st,r[4]=o*I+a*R+c*ut+l*It,r[8]=o*k+a*Z+c*j+l*Mt,r[12]=o*rt+a*K+c*mt+l*Ft,r[1]=h*S+u*M+f*it+d*st,r[5]=h*I+u*R+f*ut+d*It,r[9]=h*k+u*Z+f*j+d*Mt,r[13]=h*rt+u*K+f*mt+d*Ft,r[2]=p*S+y*M+m*it+g*st,r[6]=p*I+y*R+m*ut+g*It,r[10]=p*k+y*Z+m*j+g*Mt,r[14]=p*rt+y*K+m*mt+g*Ft,r[3]=x*S+_*M+v*it+L*st,r[7]=x*I+_*R+v*ut+L*It,r[11]=x*k+_*Z+v*j+L*Mt,r[15]=x*rt+_*K+v*mt+L*Ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],m=t[11],g=t[15];return p*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+y*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+g*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],m=t[14],g=t[15],x=u*m*l-y*f*l+y*c*d-a*m*d-u*c*g+a*f*g,_=p*f*l-h*m*l-p*c*d+o*m*d+h*c*g-o*f*g,v=h*y*l-p*u*l+p*a*d-o*y*d-h*a*g+o*u*g,L=p*u*c-h*y*c-p*a*f+o*y*f+h*a*m-o*u*m,S=e*x+i*_+s*v+r*L;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return t[0]=x*I,t[1]=(y*f*r-u*m*r-y*s*d+i*m*d+u*s*g-i*f*g)*I,t[2]=(a*m*r-y*c*r+y*s*l-i*m*l-a*s*g+i*c*g)*I,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*I,t[4]=_*I,t[5]=(h*m*r-p*f*r+p*s*d-e*m*d-h*s*g+e*f*g)*I,t[6]=(p*c*r-o*m*r-p*s*l+e*m*l+o*s*g-e*c*g)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*I,t[8]=v*I,t[9]=(p*u*r-h*y*r-p*i*d+e*y*d+h*i*g-e*u*g)*I,t[10]=(o*y*r-p*a*r+p*i*l-e*y*l-o*i*g+e*a*g)*I,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*I,t[12]=L*I,t[13]=(h*y*s-p*u*s+p*i*f-e*y*f-h*i*m+e*u*m)*I,t[14]=(p*a*s-o*y*s-p*i*c+e*y*c+o*i*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,y=o*h,m=o*u,g=a*u,x=c*l,_=c*h,v=c*u,L=i.x,S=i.y,I=i.z;return s[0]=(1-(y+g))*L,s[1]=(d+v)*L,s[2]=(p-_)*L,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+g))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(p+_)*I,s[9]=(m-x)*I,s[10]=(1-(f+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),a=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ri.copy(this);let l=1/r,h=1/o,u=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Wi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,p;if(a===Wi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Fa)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wi){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*l,d=(i+s)*h,p,y;if(a===Wi)p=(o+r)*u,y=-2*u;else if(a===Fa)p=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},dr=new D,ri=new ge,Zp=new D(0,0,0),$p=new D(1,1,1),hs=new D,ta=new D,zn=new D,od=new ge,ad=new $n,Jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ad.setFromEuler(this),this.setFromQuaternion(ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,cd=new D,fr=new $n,ki=new ge,ea=new D,eo=new D,Kp=new D,jp=new $n,ld=new D(1,0,0),hd=new D(0,1,0),ud=new D(0,0,1),dd={type:"added"},Qp={type:"removed"},pr={type:"childadded",child:null},Zc={type:"childremoved",child:null},gn=class n extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Jn,i=new $n,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new de}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(ld,t)}rotateY(t){return this.rotateOnAxis(hd,t)}rotateZ(t){return this.rotateOnAxis(ud,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ld,t)}translateY(t){return this.translateOnAxis(hd,t)}translateZ(t){return this.translateOnAxis(ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(eo,ea,this.up):ki.lookAt(ea,eo,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(ki),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};gn.DEFAULT_UP=new D(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new D,zi=new D,$c=new D,Gi=new D,mr=new D,gr=new D,fd=new D,Jc=new D,Kc=new D,jc=new D,Qc=new Be,tl=new Be,el=new Be,ps=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){oi.subVectors(s,e),zi.subVectors(i,e),$c.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(zi),c=oi.dot($c),l=zi.dot(zi),h=zi.dot($c),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(o,Gi.y),c.addScaledVector(a,Gi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qc.setScalar(0),tl.setScalar(0),el.setScalar(0),Qc.fromBufferAttribute(t,e),tl.fromBufferAttribute(t,i),el.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(tl,r.y),o.addScaledVector(el,r.z),o}static isFrontFacing(t,e,i,s){return oi.subVectors(i,e),zi.subVectors(t,e),oi.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),oi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;mr.subVectors(s,i),gr.subVectors(r,i),Jc.subVectors(t,i);let c=mr.dot(Jc),l=gr.dot(Jc);if(c<=0&&l<=0)return e.copy(i);Kc.subVectors(t,s);let h=mr.dot(Kc),u=gr.dot(Kc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(mr,o);jc.subVectors(t,r);let d=mr.dot(jc),p=gr.dot(jc);if(p>=0&&d<=p)return e.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(gr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return fd.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(fd,a);let g=1/(m+y+f);return o=y*g,a=f*g,e.copy(i).addScaledVector(mr,o).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},na={h:0,s:0,l:0};function nl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=tu(t,1),e=dn(e,0,1),i=dn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=nl(o,r,t+1/3),this.g=nl(o,r,t),this.b=nl(o,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=Sf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}copyLinearToSRGB(t){return this.r=kc(t.r),this.g=kc(t.g),this.b=kc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Le.fromWorkingColorSpace(bn.copy(this),t),Math.round(dn(bn.r*255,0,255))*65536+Math.round(dn(bn.g*255,0,255))*256+Math.round(dn(bn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=en){Le.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(na);let i=fo(us.h,na.h,e),s=fo(us.s,na.s,e),r=fo(us.l,na.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new kt;kt.NAMES=Sf;var tm=0,bi=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=gs,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=vl,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_l&&(i.blendSrc=this.blendSrc),this.blendDst!==vl&&(i.blendDst=this.blendDst),this.blendEquation!==Os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yn=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new D,ia=new ht,Ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sh,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sh&&(t.usage=this.usage),t}};var ka=class extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var za=class extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},em=0,Zn=new ge,il=new gn,yr=new D,Gn=new Tn,no=new Tn,mn=new D,Re=class n extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?za:ka)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Gn.min,no.min),Gn.expandByPoint(mn),mn.addVectors(Gn.max,no.max),Gn.expandByPoint(mn)):(Gn.expandByPoint(no.min),Gn.expandByPoint(no.max))}Gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)mn.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(t,l),mn.add(yr)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<i.count;k++)a[k]=new D,c[k]=new D;let l=new D,h=new D,u=new D,f=new ht,d=new ht,p=new ht,y=new D,m=new D;function g(k,rt,M){l.fromBufferAttribute(i,k),h.fromBufferAttribute(i,rt),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,k),d.fromBufferAttribute(r,rt),p.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[k].add(y),a[rt].add(y),a[M].add(y),c[k].add(m),c[rt].add(m),c[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let k=0,rt=x.length;k<rt;++k){let M=x[k],R=M.start,Z=M.count;for(let K=R,it=R+Z;K<it;K+=3)g(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let _=new D,v=new D,L=new D,S=new D;function I(k){L.fromBufferAttribute(s,k),S.copy(L);let rt=a[k];_.copy(rt),_.sub(L.multiplyScalar(L.dot(rt))).normalize(),v.crossVectors(S,rt);let R=v.dot(c[k])<0?-1:1;o.setXYZW(k,_.x,_.y,_.z,R)}for(let k=0,rt=x.length;k<rt;++k){let M=x[k],R=M.start,Z=M.count;for(let K=R,it=R+Z;K<it;K+=3)I(t.getX(K+0)),I(t.getX(K+1)),I(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pd=new ge,Ls=new Hr,sa=new qi,md=new D,ra=new D,oa=new D,aa=new D,sl=new D,ca=new D,gd=new D,la=new D,Gt=class extends gn{constructor(t=new Re,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(sl.fromBufferAttribute(u,t),o?ca.addScaledVector(sl,h):ca.addScaledVector(sl.sub(e),h))}e.add(ca)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(sa.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(sa,md)===null||Ls.origin.distanceToSquared(md)>(t.far-t.near)**2))&&(pd.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(pd),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,L=_;v<L;v+=3){let S=a.getX(v),I=a.getX(v+1),k=a.getX(v+2);s=ha(this,g,t,i,l,h,u,S,I,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=ha(this,o,t,i,l,h,u,x,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,L=_;v<L;v+=3){let S=v,I=v+1,k=v+2;s=ha(this,g,t,i,l,h,u,S,I,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=m,_=m+1,v=m+2;s=ha(this,o,t,i,l,h,u,x,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function nm(n,t,e,i,s,r,o,a){let c;if(t.side===Sn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===xs,a),c===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(la);return l<e.near||l>e.far?null:{distance:l,point:la.clone(),object:n}}function ha(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ra),n.getVertexPosition(c,oa),n.getVertexPosition(l,aa);let h=nm(n,t,e,i,ra,oa,aa,gd);if(h){let u=new D;ps.getBarycoord(gd,ra,oa,aa,u),s&&(h.uv=ps.getInterpolatedAttribute(s,a,c,l,u,new ht)),r&&(h.uv1=ps.getInterpolatedAttribute(r,a,c,l,u,new ht)),o&&(h.normal=ps.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};ps.getNormal(ra,oa,aa,f.normal),h.face=f,h.barycoord=u}return h}var se=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function p(y,m,g,x,_,v,L,S,I,k,rt){let M=v/I,R=L/k,Z=v/2,K=L/2,it=S/2,ut=I+1,j=k+1,mt=0,st=0,It=new D;for(let Mt=0;Mt<j;Mt++){let Ft=Mt*R-K;for(let le=0;le<ut;le++){let re=le*M-Z;It[y]=re*x,It[m]=Ft*_,It[g]=it,l.push(It.x,It.y,It.z),It[y]=0,It[m]=0,It[g]=S>0?1:-1,h.push(It.x,It.y,It.z),u.push(le/I),u.push(1-Mt/k),mt+=1}}for(let Mt=0;Mt<k;Mt++)for(let Ft=0;Ft<I;Ft++){let le=f+Ft+ut*Mt,re=f+Ft+ut*(Mt+1),lt=f+(Ft+1)+ut*(Mt+1),ft=f+(Ft+1)+ut*Mt;c.push(le,re,ft),c.push(re,lt,ft),st+=6}a.addGroup(d,st,rt),d+=st,f+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Pn(n){let t={};for(let e=0;e<n.length;e++){let i=Fr(n[e]);for(let s in i)t[s]=i[s]}return t}function im(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Tf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var sm={clone:Fr,merge:Pn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ga=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ds=new D,yd=new ht,xd=new ht,_n=class extends Ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,yd,xd),e.subVectors(xd,yd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xr=-90,_r=1,ch=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(xr,_r,t,e);s.layers=this.layers,this.add(s);let r=new _n(xr,_r,t,e);r.layers=this.layers,this.add(r);let o=new _n(xr,_r,t,e);o.layers=this.layers,this.add(o);let a=new _n(xr,_r,t,e);a.layers=this.layers,this.add(a);let c=new _n(xr,_r,t,e);c.layers=this.layers,this.add(c);let l=new _n(xr,_r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Va=class extends In{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Dr,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lh=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Va(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:ms});r.uniforms.tEquirect.value=e;let o=new Gt(s,r),a=e.minFilter;return e.minFilter===zs&&(e.minFilter=ci),new ch(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},rl=new D,am=new D,cm=new de,ai=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rl.subVectors(i,e).cross(am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cm.getNormalMatrix(t),s=this.coplanarPoint(rl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new qi,ua=new D,Eo=class{constructor(t=new ai,e=new ai,i=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],y=s[10],m=s[11],g=s[12],x=s[13],_=s[14],v=s[15];if(i[0].setComponents(c-r,f-l,m-d,v-g).normalize(),i[1].setComponents(c+r,f+l,m+d,v+g).normalize(),i[2].setComponents(c+o,f+h,m+p,v+x).normalize(),i[3].setComponents(c-o,f-h,m-p,v-x).normalize(),i[4].setComponents(c-a,f-u,m-y,v-_).normalize(),e===Wi)i[5].setComponents(c+a,f+u,m+y,v+_).normalize();else if(e===Fa)i[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function lm(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ye=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let x=g*f-o;for(let _=0;_<l;_++){let v=_*u-r;p.push(v,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let _=x+l*g,v=x+l*(g+1),L=x+1+l*(g+1),S=x+1+l*g;d.push(_,v,S),d.push(v,L,S)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,cg=`struct PhysicalMaterial {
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
}`,lg=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,E1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,T1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,P1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,D1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
}`,N1=`#define TOON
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
}`,H1=`#define TOON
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
}`,F1=`uniform float size;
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,G1=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:ym,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:vm,beginnormal_vertex:Mm,bsdfs:Em,iridescence_fragment:bm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Am,color_fragment:Cm,color_pars_fragment:Pm,color_pars_vertex:Im,color_vertex:Dm,common:Lm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:km,colorspace_pars_fragment:zm,envmap_fragment:Gm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:ng,envmap_vertex:Ym,fog_vertex:qm,fog_pars_vertex:Zm,fog_fragment:$m,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:tg,lights_pars_begin:eg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:og,lights_physical_fragment:ag,lights_physical_pars_fragment:cg,lights_fragment_begin:lg,lights_fragment_maps:hg,lights_fragment_end:ug,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:yg,map_particle_fragment:xg,map_particle_pars_fragment:_g,metalnessmap_fragment:vg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Eg,morphcolor_vertex:bg,morphnormal_vertex:Sg,morphtarget_pars_vertex:Tg,morphtarget_vertex:wg,normal_fragment_begin:Rg,normal_fragment_maps:Ag,normal_pars_fragment:Cg,normal_pars_vertex:Pg,normal_vertex:Ig,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Hg,opaque_fragment:Fg,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:kg,dithering_fragment:zg,dithering_pars_fragment:Gg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:Yg,shadowmap_vertex:qg,shadowmask_pars_fragment:Zg,skinbase_vertex:$g,skinning_pars_vertex:Jg,skinning_vertex:Kg,skinnormal_vertex:jg,specularmap_fragment:Qg,specularmap_pars_fragment:t1,tonemapping_fragment:e1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:c1,background_vert:l1,background_frag:h1,backgroundCube_vert:u1,backgroundCube_frag:d1,cube_vert:f1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distanceRGBA_vert:y1,distanceRGBA_frag:x1,equirect_vert:_1,equirect_frag:v1,linedashed_vert:M1,linedashed_frag:E1,meshbasic_vert:b1,meshbasic_frag:S1,meshlambert_vert:T1,meshlambert_frag:w1,meshmatcap_vert:R1,meshmatcap_frag:A1,meshnormal_vert:C1,meshnormal_frag:P1,meshphong_vert:I1,meshphong_frag:D1,meshphysical_vert:L1,meshphysical_frag:U1,meshtoon_vert:N1,meshtoon_frag:H1,points_vert:F1,points_frag:O1,shadow_vert:B1,shadow_frag:k1,sprite_vert:z1,sprite_frag:G1},Dt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},vi={basic:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Pn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Pn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Pn([Dt.points,Dt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Pn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Pn([Dt.common,Dt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Pn([Dt.sprite,Dt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Pn([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Pn([Dt.lights,Dt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};vi.physical={uniforms:Pn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var da={r:0,b:0,g:0},Ns=new Jn,V1=new ge;function W1(n,t,e,i,s,r,o){let a=new kt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function y(x){let _=!1,v=p(x);v===null?g(a,c):v&&v.isColor&&(g(v,1),_=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){let v=p(_);v&&(v.isCubeTexture||v.mapping===ac)?(h===void 0&&(h=new Gt(new se(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Fr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,S,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ns.copy(_.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(Ns)),h.material.toneMapped=Le.getTransfer(v.colorSpace)!==Xe,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Gt(new ye(2,2),new Si({name:"BackgroundMaterial",uniforms:Fr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Le.getTransfer(v.colorSpace)!==Xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(da,Tf(n)),i.buffers.color.setClear(da.r,da.g,da.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,g(a,c)},render:y,addToRenderList:m}}function X1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,R,Z,K,it){let ut=!1,j=u(K,Z,R);r!==j&&(r=j,l(r.object)),ut=d(M,K,Z,it),ut&&p(M,K,Z,it),it!==null&&t.update(it,n.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,v(M,R,Z,K),it!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,R,Z){let K=Z.wireframe===!0,it=i[M.id];it===void 0&&(it={},i[M.id]=it);let ut=it[R.id];ut===void 0&&(ut={},it[R.id]=ut);let j=ut[K];return j===void 0&&(j=f(c()),ut[K]=j),j}function f(M){let R=[],Z=[],K=[];for(let it=0;it<e;it++)R[it]=0,Z[it]=0,K[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:Z,attributeDivisors:K,object:M,attributes:{},index:null}}function d(M,R,Z,K){let it=r.attributes,ut=R.attributes,j=0,mt=Z.getAttributes();for(let st in mt)if(mt[st].location>=0){let Mt=it[st],Ft=ut[st];if(Ft===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(Ft=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(Ft=M.instanceColor)),Mt===void 0||Mt.attribute!==Ft||Ft&&Mt.data!==Ft.data)return!0;j++}return r.attributesNum!==j||r.index!==K}function p(M,R,Z,K){let it={},ut=R.attributes,j=0,mt=Z.getAttributes();for(let st in mt)if(mt[st].location>=0){let Mt=ut[st];Mt===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor));let Ft={};Ft.attribute=Mt,Mt&&Mt.data&&(Ft.data=Mt.data),it[st]=Ft,j++}r.attributes=it,r.attributesNum=j,r.index=K}function y(){let M=r.newAttributes;for(let R=0,Z=M.length;R<Z;R++)M[R]=0}function m(M){g(M,0)}function g(M,R){let Z=r.newAttributes,K=r.enabledAttributes,it=r.attributeDivisors;Z[M]=1,K[M]===0&&(n.enableVertexAttribArray(M),K[M]=1),it[M]!==R&&(n.vertexAttribDivisor(M,R),it[M]=R)}function x(){let M=r.newAttributes,R=r.enabledAttributes;for(let Z=0,K=R.length;Z<K;Z++)R[Z]!==M[Z]&&(n.disableVertexAttribArray(Z),R[Z]=0)}function _(M,R,Z,K,it,ut,j){j===!0?n.vertexAttribIPointer(M,R,Z,it,ut):n.vertexAttribPointer(M,R,Z,K,it,ut)}function v(M,R,Z,K){y();let it=K.attributes,ut=Z.getAttributes(),j=R.defaultAttributeValues;for(let mt in ut){let st=ut[mt];if(st.location>=0){let It=it[mt];if(It===void 0&&(mt==="instanceMatrix"&&M.instanceMatrix&&(It=M.instanceMatrix),mt==="instanceColor"&&M.instanceColor&&(It=M.instanceColor)),It!==void 0){let Mt=It.normalized,Ft=It.itemSize,le=t.get(It);if(le===void 0)continue;let re=le.buffer,lt=le.type,ft=le.bytesPerElement,Lt=lt===n.INT||lt===n.UNSIGNED_INT||It.gpuType===Yh;if(It.isInterleavedBufferAttribute){let gt=It.data,ne=gt.stride,Jt=It.offset;if(gt.isInstancedInterleavedBuffer){for(let oe=0;oe<st.locationSize;oe++)g(st.location+oe,gt.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let oe=0;oe<st.locationSize;oe++)m(st.location+oe);n.bindBuffer(n.ARRAY_BUFFER,re);for(let oe=0;oe<st.locationSize;oe++)_(st.location+oe,Ft/st.locationSize,lt,Mt,ne*ft,(Jt+Ft/st.locationSize*oe)*ft,Lt)}else{if(It.isInstancedBufferAttribute){for(let gt=0;gt<st.locationSize;gt++)g(st.location+gt,It.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let gt=0;gt<st.locationSize;gt++)m(st.location+gt);n.bindBuffer(n.ARRAY_BUFFER,re);for(let gt=0;gt<st.locationSize;gt++)_(st.location+gt,Ft/st.locationSize,lt,Mt,Ft*ft,Ft/st.locationSize*gt*ft,Lt)}}else if(j!==void 0){let Mt=j[mt];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(st.location,Mt);break;case 3:n.vertexAttrib3fv(st.location,Mt);break;case 4:n.vertexAttrib4fv(st.location,Mt);break;default:n.vertexAttrib1fv(st.location,Mt)}}}}x()}function L(){k();for(let M in i){let R=i[M];for(let Z in R){let K=R[Z];for(let it in K)h(K[it].object),delete K[it];delete R[Z]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let Z in R){let K=R[Z];for(let it in K)h(K[it].object),delete K[it];delete R[Z]}delete i[M.id]}function I(M){for(let R in i){let Z=i[R];if(Z[M.id]===void 0)continue;let K=Z[M.id];for(let it in K)h(K[it].object),delete K[it];delete Z[M.id]}}function k(){rt(),o=!0,r!==s&&(r=s,l(r.object))}function rt(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:rt,dispose:L,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function Y1(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y];for(let y=0;y<f.length;y++)e.update(p,i,f[y])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function q1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==hi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let k=I===No&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Yi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Mi&&!k)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let I=t.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:L,maxSamples:S}}function Z1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ai,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let x=r?0:i,_=x*4,v=g.clippingState||null;c.value=v,v=h(p,f,_,d);for(let L=0;L!==_;++L)v[L]=e[L];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=d+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,v=d;_!==y;++_,v+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function $1(n){let t=new WeakMap;function e(o,a){return a===Al?o.mapping=Dr:a===Cl&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Al||a===Cl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new lh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Wa=class extends Ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wr=4,_d=[.125,.215,.35,.446,.526,.582],Bs=20,ol=new Wa,vd=new kt,al=null,cl=0,ll=0,hl=!1,Fs=(1+Math.sqrt(5))/2,vr=1/Fs,Md=[new D(-Fs,vr,0),new D(Fs,vr,0),new D(-vr,0,Fs),new D(vr,0,Fs),new D(0,Fs,-vr),new D(0,Fs,vr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){al=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(al,cl,ll),this._renderer.xr.enabled=hl,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Dr||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),al=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:No,format:hi,colorSpace:bs,depthBuffer:!1},s=Ed(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(r)),this._blurMaterial=K1(r,t,e)}return s}_compileMaterial(t){let e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,ol)}_sceneToCubeUV(t,e,i,s){let a=new _n(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(vd),h.toneMapping=ys,h.autoClear=!1;let d=new yn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),p=new Gt(new se,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(vd),y=!0);for(let g=0;g<6;g++){let x=g%3;x===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):x===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let _=this._cubeSize;fa(s,x*_,g>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Dr||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;fa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ol)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Md[(s-r-1)%Md.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bs-1),y=r/p,m=isFinite(r)?1+Math.floor(h*y):Bs;m>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);let g=[],x=0;for(let I=0;I<Bs;++I){let k=I/y,rt=Math.exp(-k*k/2);g.push(rt),I===0?x+=rt:I<m&&(x+=2*rt)}for(let I=0;I<g.length;I++)g[I]=g[I]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-i;let v=this._sizeLods[s],L=3*v*(s>_-wr?s-_+wr:0),S=4*(this._cubeSize-v);fa(e,L,S,3*v,2*v),c.setRenderTarget(e),c.render(u,ol)}};function J1(n){let t=[],e=[],i=[],s=n,r=n-wr+1+_d.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-wr?c=_d[o-n+wr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,y=3,m=2,g=1,x=new Float32Array(y*p*d),_=new Float32Array(m*p*d),v=new Float32Array(g*p*d);for(let S=0;S<d;S++){let I=S%3*2/3-1,k=S>2?0:-1,rt=[I,k,0,I+2/3,k,0,I+2/3,k+1,0,I,k,0,I+2/3,k+1,0,I,k+1,0];x.set(rt,y*p*S),_.set(f,m*p*S);let M=[S,S,S,S,S,S];v.set(M,g*p*S)}let L=new Re;L.setAttribute("position",new Ke(x,y)),L.setAttribute("uv",new Ke(_,m)),L.setAttribute("faceIndex",new Ke(v,g)),t.push(L),s>wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ed(n,t,e){let i=new di(n,t,e);return i.texture.mapping=ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function K1(n,t,e){let i=new Float32Array(Bs),s=new D(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function bd(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Sd(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function eu(){return`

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
	`}function j1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Al||c===Cl,h=c===Dr||c===Lr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Or(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Or(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Q1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Da("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ty(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let y=f.morphAttributes[p];for(let m=0,g=y.length;m<g;m++)t.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let y=d[p];for(let m=0,g=y.length;m<g;m++)t.update(y[m],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,y=0;if(d!==null){let x=d.array;y=d.version;for(let _=0,v=x.length;_<v;_+=3){let L=x[_+0],S=x[_+1],I=x[_+2];f.push(L,S,S,I,I,L)}}else if(p!==void 0){let x=p.array;y=p.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let L=_+0,S=_+1,I=_+2;f.push(L,S,S,I,I,L)}}else return;let m=new(bf(f)?za:ka)(f,1);m.version=y;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ey(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,i,1)}function u(f,d,p,y){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],y[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,y,0,p);let g=0;for(let x=0;x<p;x++)g+=d[x];for(let x=0;x<y.length;x++)e.update(g,i,y[x])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ny(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function iy(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let rt=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",rt)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),y===!0&&(_=3);let v=a.attributes.position.count*_,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*L*4*u),I=new Ba(S,v,L,u);I.type=Mi,I.needsUpdate=!0;let k=_*4;for(let M=0;M<u;M++){let R=m[M],Z=g[M],K=x[M],it=v*L*4*M;for(let ut=0;ut<R.count;ut++){let j=ut*k;d===!0&&(s.fromBufferAttribute(R,ut),S[it+j+0]=s.x,S[it+j+1]=s.y,S[it+j+2]=s.z,S[it+j+3]=0),p===!0&&(s.fromBufferAttribute(Z,ut),S[it+j+4]=s.x,S[it+j+5]=s.y,S[it+j+6]=s.z,S[it+j+7]=0),y===!0&&(s.fromBufferAttribute(K,ut),S[it+j+8]=s.x,S[it+j+9]=s.y,S[it+j+10]=s.z,S[it+j+11]=K.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new ht(v,L)},i.set(a,f),a.addEventListener("dispose",rt)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function sy(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Xa=class extends In{constructor(t,e,i,s,r,o,a,c,l,h=Ar){if(h!==Ar&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ar&&(i=Gs),i===void 0&&h===Nr&&(i=Ur),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Un,this.minFilter=c!==void 0?c:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rf=new In,Td=new Xa(1,1),Af=new Ba,Cf=new ah,Pf=new Va,wd=[],Rd=[],Ad=new Float32Array(16),Cd=new Float32Array(9),Pd=new Float32Array(4);function Vr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function lc(n,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ry(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),pn(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),pn(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),pn(e,t)}}function ly(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;Pd.set(i),n.uniformMatrix2fv(this.addr,!1,Pd),pn(e,i)}}function hy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;Cd.set(i),n.uniformMatrix3fv(this.addr,!1,Cd),pn(e,i)}}function uy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;Ad.set(i),n.uniformMatrix4fv(this.addr,!1,Ad),pn(e,i)}}function dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),pn(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),pn(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),pn(e,t)}}function gy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),pn(e,t)}}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),pn(e,t)}}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),pn(e,t)}}function vy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Td.compareFunction=Ef,r=Td):r=Rf,e.setTexture2D(t||r,s)}function My(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cf,s)}function Ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Pf,s)}function by(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Af,s)}function Sy(n){switch(n){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return cy;case 35674:return ly;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return yy;case 36295:return xy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return by}}function Ty(n,t){n.uniform1fv(this.addr,t)}function wy(n,t){let e=Vr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ry(n,t){let e=Vr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ay(n,t){let e=Vr(t,this.size,4);n.uniform4fv(this.addr,e)}function Cy(n,t){let e=Vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Py(n,t){let e=Vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Iy(n,t){let e=Vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Dy(n,t){n.uniform1iv(this.addr,t)}function Ly(n,t){n.uniform2iv(this.addr,t)}function Uy(n,t){n.uniform3iv(this.addr,t)}function Ny(n,t){n.uniform4iv(this.addr,t)}function Hy(n,t){n.uniform1uiv(this.addr,t)}function Fy(n,t){n.uniform2uiv(this.addr,t)}function Oy(n,t){n.uniform3uiv(this.addr,t)}function By(n,t){n.uniform4uiv(this.addr,t)}function ky(n,t,e){let i=this.cache,s=t.length,r=lc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Rf,r[o])}function zy(n,t,e){let i=this.cache,s=t.length,r=lc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cf,r[o])}function Gy(n,t,e){let i=this.cache,s=t.length,r=lc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pf,r[o])}function Vy(n,t,e){let i=this.cache,s=t.length,r=lc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Af,r[o])}function Wy(n){switch(n){case 5126:return Ty;case 35664:return wy;case 35665:return Ry;case 35666:return Ay;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Dy;case 35667:case 35671:return Ly;case 35668:case 35672:return Uy;case 35669:case 35673:return Ny;case 5125:return Hy;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Vy}}var hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sy(e.type)}},uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ul=/(\w+)(\])?(\[|\.)?/g;function Id(n,t){n.seq.push(t),n.map[t.id]=t}function Xy(n,t,e){let i=n.name,s=i.length;for(ul.lastIndex=0;;){let r=ul.exec(i),o=ul.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Id(e,l===void 0?new hh(a,n,t):new uh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new dh(a),Id(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Xy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Dd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yy=37297,qy=0;function Zy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function $y(n){let t=Le.getPrimaries(Le.workingColorSpace),e=Le.getPrimaries(n),i;switch(t===e?i="":t===Ha&&e===Na?i="LinearDisplayP3ToLinearSRGB":t===Na&&e===Ha&&(i="LinearSRGBToLinearDisplayP3"),n){case bs:case cc:return[i,"LinearTransferOETF"];case en:case Qh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ld(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zy(n.getShaderSource(t),o)}else return s}function Jy(n,t){let e=$y(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ky(n,t){let e;switch(t){case cp:e="Linear";break;case lp:e="Reinhard";break;case hp:e="Cineon";break;case Xh:e="ACESFilmic";break;case dp:e="AgX";break;case fp:e="Neutral";break;case up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new D;function jy(){Le.getLuminanceCoefficients(pa);let n=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function tx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ex(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ho(n){return n!==""}function Ud(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(n){return n.replace(nx,sx)}var ix=new Map;function sx(n,t){let e=ue[t];if(e===void 0){let i=ix.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return fh(e)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(n){return n.replace(rx,ox)}function ox(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ax(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function cx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Dr:case Lr:t="ENVMAP_TYPE_CUBE";break;case ac:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Lr:t="ENVMAP_MODE_REFRACTION";break}return t}function hx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hf:t="ENVMAP_BLENDING_MULTIPLY";break;case op:t="ENVMAP_BLENDING_MIX";break;case ap:t="ENVMAP_BLENDING_ADD";break}return t}function ux(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function dx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ax(e),l=cx(e),h=lx(e),u=hx(e),f=ux(e),d=Qy(e),p=tx(r),y=s.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ho).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ho).join(`
`),g.length>0&&(g+=`
`)):(m=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),g=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?ue.tonemapping_pars_fragment:"",e.toneMapping!==ys?Ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Jy("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=fh(o),o=Ud(o,e),o=Nd(o,e),a=fh(a),a=Ud(a,e),a=Nd(a,e),o=Hd(o),a=Hd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+o,v=x+g+a,L=Dd(s,s.VERTEX_SHADER,_),S=Dd(s,s.FRAGMENT_SHADER,v);s.attachShader(y,L),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(R){if(n.debug.checkShaderErrors){let Z=s.getProgramInfoLog(y).trim(),K=s.getShaderInfoLog(L).trim(),it=s.getShaderInfoLog(S).trim(),ut=!0,j=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ut=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,L,S);else{let mt=Ld(s,L,"vertex"),st=Ld(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Z+`
`+mt+`
`+st)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(K===""||it==="")&&(j=!1);j&&(R.diagnostics={runnable:ut,programLog:Z,vertexShader:{log:K,prefix:m},fragmentShader:{log:it,prefix:g}})}s.deleteShader(L),s.deleteShader(S),k=new Pr(s,y),rt=ex(s,y)}let k;this.getUniforms=function(){return k===void 0&&I(this),k};let rt;this.getAttributes=function(){return rt===void 0&&I(this),rt};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,Yy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=S,this}var fx=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mh(t),e.set(t,i)),i}},mh=class{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}};function px(n,t,e,i,s,r,o){let a=new Mo,c=new ph,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,R,Z,K,it){let ut=K.fog,j=it.geometry,mt=M.isMeshStandardMaterial?K.environment:null,st=(M.isMeshStandardMaterial?e:t).get(M.envMap||mt),It=st&&st.mapping===ac?st.image.height:null,Mt=y[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let Ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,le=Ft!==void 0?Ft.length:0,re=0;j.morphAttributes.position!==void 0&&(re=1),j.morphAttributes.normal!==void 0&&(re=2),j.morphAttributes.color!==void 0&&(re=3);let lt,ft,Lt,gt;if(Mt){let Yt=vi[Mt];lt=Yt.vertexShader,ft=Yt.fragmentShader}else lt=M.vertexShader,ft=M.fragmentShader,c.update(M),Lt=c.getVertexShaderID(M),gt=c.getFragmentShaderID(M);let ne=n.getRenderTarget(),Jt=it.isInstancedMesh===!0,oe=it.isBatchedMesh===!0,_e=!!M.map,Kt=!!M.matcap,B=!!st,dt=!!M.aoMap,yt=!!M.lightMap,Pt=!!M.bumpMap,_t=!!M.normalMap,Xt=!!M.displacementMap,Ut=!!M.emissiveMap,P=!!M.metalnessMap,b=!!M.roughnessMap,X=M.anisotropy>0,ct=M.clearcoat>0,J=M.dispersion>0,ot=M.iridescence>0,zt=M.sheen>0,St=M.transmission>0,Ot=X&&!!M.anisotropyMap,ae=ct&&!!M.clearcoatMap,Et=ct&&!!M.clearcoatNormalMap,Nt=ct&&!!M.clearcoatRoughnessMap,w=ot&&!!M.iridescenceMap,C=ot&&!!M.iridescenceThicknessMap,E=zt&&!!M.sheenColorMap,U=zt&&!!M.sheenRoughnessMap,F=!!M.specularMap,z=!!M.specularColorMap,A=!!M.specularIntensityMap,Y=St&&!!M.transmissionMap,H=St&&!!M.thicknessMap,O=!!M.gradientMap,V=!!M.alphaMap,q=M.alphaTest>0,pt=!!M.alphaHash,wt=!!M.extensions,jt=ys;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(jt=n.toneMapping);let Ct={shaderID:Mt,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:ft,defines:M.defines,customVertexShaderID:Lt,customFragmentShaderID:gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:oe,batchingColor:oe&&it._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&it.instanceColor!==null,instancingMorph:Jt&&it.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:bs,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:Kt,envMap:B,envMapMode:B&&st.mapping,envMapCubeUVHeight:It,aoMap:dt,lightMap:yt,bumpMap:Pt,normalMap:_t,displacementMap:d&&Xt,emissiveMap:Ut,normalMapObjectSpace:_t&&M.normalMapType===gp,normalMapTangentSpace:_t&&M.normalMapType===Mf,metalnessMap:P,roughnessMap:b,anisotropy:X,anisotropyMap:Ot,clearcoat:ct,clearcoatMap:ae,clearcoatNormalMap:Et,clearcoatRoughnessMap:Nt,dispersion:J,iridescence:ot,iridescenceMap:w,iridescenceThicknessMap:C,sheen:zt,sheenColorMap:E,sheenRoughnessMap:U,specularMap:F,specularColorMap:z,specularIntensityMap:A,transmission:St,transmissionMap:Y,thicknessMap:H,gradientMap:O,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:V,alphaTest:q,alphaHash:pt,combine:M.combine,mapUv:_e&&m(M.map.channel),aoMapUv:dt&&m(M.aoMap.channel),lightMapUv:yt&&m(M.lightMap.channel),bumpMapUv:Pt&&m(M.bumpMap.channel),normalMapUv:_t&&m(M.normalMap.channel),displacementMapUv:Xt&&m(M.displacementMap.channel),emissiveMapUv:Ut&&m(M.emissiveMap.channel),metalnessMapUv:P&&m(M.metalnessMap.channel),roughnessMapUv:b&&m(M.roughnessMap.channel),anisotropyMapUv:Ot&&m(M.anisotropyMap.channel),clearcoatMapUv:ae&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Et&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:w&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:C&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:E&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:U&&m(M.sheenRoughnessMap.channel),specularMapUv:F&&m(M.specularMap.channel),specularColorMapUv:z&&m(M.specularColorMap.channel),specularIntensityMapUv:A&&m(M.specularIntensityMap.channel),transmissionMapUv:Y&&m(M.transmissionMap.channel),thicknessMapUv:H&&m(M.thicknessMap.channel),alphaMapUv:V&&m(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(_t||X),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!j.attributes.uv&&(_e||V),fog:!!ut,useFog:M.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:it.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:re,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&Z.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&Le.getTransfer(M.map.colorSpace)===Xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$t,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:wt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&M.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function x(M){let R=[];if(M.shaderID?R.push(M.shaderID):(R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID)),M.defines!==void 0)for(let Z in M.defines)R.push(Z),R.push(M.defines[Z]);return M.isRawShaderMaterial===!1&&(_(R,M),v(R,M),R.push(n.outputColorSpace)),R.push(M.customProgramCacheKey),R.join()}function _(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapCubeUVHeight),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.morphAttributeCount),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbes),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function v(M,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reverseDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.alphaToCoverage&&a.enable(20),M.push(a.mask)}function L(M){let R=y[M.type],Z;if(R){let K=vi[R];Z=sm.clone(K.uniforms)}else Z=M.uniforms;return Z}function S(M,R){let Z;for(let K=0,it=h.length;K<it;K++){let ut=h[K];if(ut.cacheKey===R){Z=ut,++Z.usedTimes;break}}return Z===void 0&&(Z=new dx(n,R,M,r),h.push(Z)),Z}function I(M){if(--M.usedTimes===0){let R=h.indexOf(M);h[R]=h[h.length-1],h.pop(),M.destroy()}}function k(M){c.remove(M)}function rt(){c.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:L,acquireProgram:S,releaseProgram:I,releaseShaderCache:k,programs:h,dispose:rt}}function mx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Od(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,y,m){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:y,group:m},n[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=y,g.group=m),t++,g}function a(u,f,d,p,y,m){let g=o(u,f,d,p,y,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(u,f,d,p,y,m){let g=o(u,f,d,p,y,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,f){e.length>1&&e.sort(u||gx),i.length>1&&i.sort(f||Od),s.length>1&&s.sort(f||Od)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function yx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Bd,n.set(i,[o])):s>=r.length?(o=new Bd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function xx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function _x(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var vx=0;function Mx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ex(n){let t=new xx,e=_x(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new ge,o=new ge;function a(l){let h=0,u=0,f=0;for(let rt=0;rt<9;rt++)i.probe[rt].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,x=0,_=0,v=0,L=0,S=0,I=0;l.sort(Mx);for(let rt=0,M=l.length;rt<M;rt++){let R=l[rt],Z=R.color,K=R.intensity,it=R.distance,ut=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=Z.r*K,u+=Z.g*K,f+=Z.b*K;else if(R.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(R.sh.coefficients[j],K);I++}else if(R.isDirectionalLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let mt=R.shadow,st=e.get(R);st.shadowIntensity=mt.intensity,st.shadowBias=mt.bias,st.shadowNormalBias=mt.normalBias,st.shadowRadius=mt.radius,st.shadowMapSize=mt.mapSize,i.directionalShadow[d]=st,i.directionalShadowMap[d]=ut,i.directionalShadowMatrix[d]=R.shadow.matrix,x++}i.directional[d]=j,d++}else if(R.isSpotLight){let j=t.get(R);j.position.setFromMatrixPosition(R.matrixWorld),j.color.copy(Z).multiplyScalar(K),j.distance=it,j.coneCos=Math.cos(R.angle),j.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),j.decay=R.decay,i.spot[y]=j;let mt=R.shadow;if(R.map&&(i.spotLightMap[L]=R.map,L++,mt.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[y]=mt.matrix,R.castShadow){let st=e.get(R);st.shadowIntensity=mt.intensity,st.shadowBias=mt.bias,st.shadowNormalBias=mt.normalBias,st.shadowRadius=mt.radius,st.shadowMapSize=mt.mapSize,i.spotShadow[y]=st,i.spotShadowMap[y]=ut,v++}y++}else if(R.isRectAreaLight){let j=t.get(R);j.color.copy(Z).multiplyScalar(K),j.halfWidth.set(R.width*.5,0,0),j.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=j,m++}else if(R.isPointLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),j.distance=R.distance,j.decay=R.decay,R.castShadow){let mt=R.shadow,st=e.get(R);st.shadowIntensity=mt.intensity,st.shadowBias=mt.bias,st.shadowNormalBias=mt.normalBias,st.shadowRadius=mt.radius,st.shadowMapSize=mt.mapSize,st.shadowCameraNear=mt.camera.near,st.shadowCameraFar=mt.camera.far,i.pointShadow[p]=st,i.pointShadowMap[p]=ut,i.pointShadowMatrix[p]=R.shadow.matrix,_++}i.point[p]=j,p++}else if(R.isHemisphereLight){let j=t.get(R);j.skyColor.copy(R.color).multiplyScalar(K),j.groundColor.copy(R.groundColor).multiplyScalar(K),i.hemi[g]=j,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let k=i.hash;(k.directionalLength!==d||k.pointLength!==p||k.spotLength!==y||k.rectAreaLength!==m||k.hemiLength!==g||k.numDirectionalShadows!==x||k.numPointShadows!==_||k.numSpotShadows!==v||k.numSpotMaps!==L||k.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+L-S,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=I,k.directionalLength=d,k.pointLength=p,k.spotLength=y,k.rectAreaLength=m,k.hemiLength=g,k.numDirectionalShadows=x,k.numPointShadows=_,k.numSpotShadows=v,k.numSpotMaps=L,k.numLightProbes=I,i.version=vx++)}function c(l,h){let u=0,f=0,d=0,p=0,y=0,m=h.matrixWorldInverse;for(let g=0,x=l.length;g<x;g++){let _=l[g];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function kd(n){let t=new Ex(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function bx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kd(n),t.set(s,[a])):r>=o.length?(a=new kd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var vs=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gh=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function wx(n,t,e){let i=new Eo,s=new ht,r=new ht,o=new Be,a=new vs({depthPacking:Gr}),c=new gh,l={},h=e.maxTextureSize,u={[xs]:Sn,[Sn]:xs,[$t]:$t},f=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Sx,fragmentShader:Tx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Gt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let g=this.type;this.render=function(S,I,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let rt=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(ms),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let K=g!==Vi&&this.type===Vi,it=g===Vi&&this.type!==Vi;for(let ut=0,j=S.length;ut<j;ut++){let mt=S[ut],st=mt.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let It=st.getFrameExtents();if(s.multiply(It),r.copy(st.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/It.x),s.x=r.x*It.x,st.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/It.y),s.y=r.y*It.y,st.mapSize.y=r.y)),st.map===null||K===!0||it===!0){let Ft=this.type!==Vi?{minFilter:Un,magFilter:Un}:{};st.map!==null&&st.map.dispose(),st.map=new di(s.x,s.y,Ft),st.map.texture.name=mt.name+".shadowMap",st.camera.updateProjectionMatrix()}n.setRenderTarget(st.map),n.clear();let Mt=st.getViewportCount();for(let Ft=0;Ft<Mt;Ft++){let le=st.getViewport(Ft);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),Z.viewport(o),st.updateMatrices(mt,Ft),i=st.getFrustum(),v(I,k,st.camera,mt,this.type)}st.isPointLightShadow!==!0&&this.type===Vi&&x(st,k),st.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(rt,M,R)};function x(S,I){let k=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new di(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(I,null,k,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(I,null,k,d,y,null)}function _(S,I,k,rt){let M=null,R=k.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=k.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let Z=M.uuid,K=I.uuid,it=l[Z];it===void 0&&(it={},l[Z]=it);let ut=it[K];ut===void 0&&(ut=M.clone(),it[K]=ut,I.addEventListener("dispose",L)),M=ut}if(M.visible=I.visible,M.wireframe=I.wireframe,rt===Vi?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,k.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Z=n.properties.get(M);Z.light=k}return M}function v(S,I,k,rt,M){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Vi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld);let K=t.update(S),it=S.material;if(Array.isArray(it)){let ut=K.groups;for(let j=0,mt=ut.length;j<mt;j++){let st=ut[j],It=it[st.materialIndex];if(It&&It.visible){let Mt=_(S,It,rt,M);S.onBeforeShadow(n,S,I,k,K,Mt,st),n.renderBufferDirect(k,null,K,Mt,S,st),S.onAfterShadow(n,S,I,k,K,Mt,st)}}}else if(it.visible){let ut=_(S,it,rt,M);S.onBeforeShadow(n,S,I,k,K,ut,null),n.renderBufferDirect(k,null,K,ut,S,null),S.onAfterShadow(n,S,I,k,K,ut,null)}}let Z=S.children;for(let K=0,it=Z.length;K<it;K++)v(Z[K],I,k,rt,M)}function L(S){S.target.removeEventListener("dispose",L);for(let k in l){let rt=l[k],M=S.target.uuid;M in rt&&(rt[M].dispose(),delete rt[M])}}}var Rx={[Ml]:El,[bl]:wl,[Sl]:Rl,[Ir]:Tl,[El]:Ml,[wl]:bl,[Rl]:Sl,[Tl]:Ir};function Ax(n){function t(){let A=!1,Y=new Be,H=null,O=new Be(0,0,0,0);return{setMask:function(V){H!==V&&!A&&(n.colorMask(V,V,V,V),H=V)},setLocked:function(V){A=V},setClear:function(V,q,pt,wt,jt){jt===!0&&(V*=wt,q*=wt,pt*=wt),Y.set(V,q,pt,wt),O.equals(Y)===!1&&(n.clearColor(V,q,pt,wt),O.copy(Y))},reset:function(){A=!1,H=null,O.set(-1,0,0,0)}}}function e(){let A=!1,Y=!1,H=null,O=null,V=null;return{setReversed:function(q){Y=q},setTest:function(q){q?Lt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(q){H!==q&&!A&&(n.depthMask(q),H=q)},setFunc:function(q){if(Y&&(q=Rx[q]),O!==q){switch(q){case Ml:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case Sl:n.depthFunc(n.EQUAL);break;case Tl:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case Rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=q}},setLocked:function(q){A=q},setClear:function(q){V!==q&&(n.clearDepth(q),V=q)},reset:function(){A=!1,H=null,O=null,V=null}}}function i(){let A=!1,Y=null,H=null,O=null,V=null,q=null,pt=null,wt=null,jt=null;return{setTest:function(Ct){A||(Ct?Lt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(Ct){Y!==Ct&&!A&&(n.stencilMask(Ct),Y=Ct)},setFunc:function(Ct,Yt,he){(H!==Ct||O!==Yt||V!==he)&&(n.stencilFunc(Ct,Yt,he),H=Ct,O=Yt,V=he)},setOp:function(Ct,Yt,he){(q!==Ct||pt!==Yt||wt!==he)&&(n.stencilOp(Ct,Yt,he),q=Ct,pt=Yt,wt=he)},setLocked:function(Ct){A=Ct},setClear:function(Ct){jt!==Ct&&(n.clearStencil(Ct),jt=Ct)},reset:function(){A=!1,Y=null,H=null,O=null,V=null,q=null,pt=null,wt=null,jt=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,f=[],d=null,p=!1,y=null,m=null,g=null,x=null,_=null,v=null,L=null,S=new kt(0,0,0),I=0,k=!1,rt=null,M=null,R=null,Z=null,K=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ut=!1,j=0,mt=n.getParameter(n.VERSION);mt.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(mt)[1]),ut=j>=1):mt.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),ut=j>=2);let st=null,It={},Mt=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),le=new Be().fromArray(Mt),re=new Be().fromArray(Ft);function lt(A,Y,H,O){let V=new Uint8Array(4),q=n.createTexture();n.bindTexture(A,q),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pt=0;pt<H;pt++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,V):n.texImage2D(Y+pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,V);return q}let ft={};ft[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),ft[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ft[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Lt(n.DEPTH_TEST),r.setFunc(Ir),yt(!1),Pt(qu),Lt(n.CULL_FACE),B(ms);function Lt(A){l[A]!==!0&&(n.enable(A),l[A]=!0)}function gt(A){l[A]!==!1&&(n.disable(A),l[A]=!1)}function ne(A,Y){return h[A]!==Y?(n.bindFramebuffer(A,Y),h[A]=Y,A===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Y),A===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Y),!0):!1}function Jt(A,Y){let H=f,O=!1;if(A){H=u.get(Y),H===void 0&&(H=[],u.set(Y,H));let V=A.textures;if(H.length!==V.length||H[0]!==n.COLOR_ATTACHMENT0){for(let q=0,pt=V.length;q<pt;q++)H[q]=n.COLOR_ATTACHMENT0+q;H.length=V.length,O=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,O=!0);O&&n.drawBuffers(H)}function oe(A){return d!==A?(n.useProgram(A),d=A,!0):!1}let _e={[Os]:n.FUNC_ADD,[V0]:n.FUNC_SUBTRACT,[W0]:n.FUNC_REVERSE_SUBTRACT};_e[X0]=n.MIN,_e[Y0]=n.MAX;let Kt={[q0]:n.ZERO,[Z0]:n.ONE,[$0]:n.SRC_COLOR,[_l]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[Q0]:n.DST_COLOR,[K0]:n.DST_ALPHA,[J0]:n.ONE_MINUS_SRC_COLOR,[vl]:n.ONE_MINUS_SRC_ALPHA,[tp]:n.ONE_MINUS_DST_COLOR,[j0]:n.ONE_MINUS_DST_ALPHA,[np]:n.CONSTANT_COLOR,[ip]:n.ONE_MINUS_CONSTANT_COLOR,[sp]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function B(A,Y,H,O,V,q,pt,wt,jt,Ct){if(A===ms){p===!0&&(gt(n.BLEND),p=!1);return}if(p===!1&&(Lt(n.BLEND),p=!0),A!==G0){if(A!==y||Ct!==k){if((m!==Os||_!==Os)&&(n.blendEquation(n.FUNC_ADD),m=Os,_=Os),Ct)switch(A){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.ONE,n.ONE);break;case Zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $u:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}g=null,x=null,v=null,L=null,S.set(0,0,0),I=0,y=A,k=Ct}return}V=V||Y,q=q||H,pt=pt||O,(Y!==m||V!==_)&&(n.blendEquationSeparate(_e[Y],_e[V]),m=Y,_=V),(H!==g||O!==x||q!==v||pt!==L)&&(n.blendFuncSeparate(Kt[H],Kt[O],Kt[q],Kt[pt]),g=H,x=O,v=q,L=pt),(wt.equals(S)===!1||jt!==I)&&(n.blendColor(wt.r,wt.g,wt.b,jt),S.copy(wt),I=jt),y=A,k=!1}function dt(A,Y){A.side===$t?gt(n.CULL_FACE):Lt(n.CULL_FACE);let H=A.side===Sn;Y&&(H=!H),yt(H),A.blending===gs&&A.transparent===!1?B(ms):B(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),s.setMask(A.colorWrite);let O=A.stencilWrite;o.setTest(O),O&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Xt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Lt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(A){rt!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),rt=A)}function Pt(A){A!==k0?(Lt(n.CULL_FACE),A!==M&&(A===qu?n.cullFace(n.BACK):A===z0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),M=A}function _t(A){A!==R&&(ut&&n.lineWidth(A),R=A)}function Xt(A,Y,H){A?(Lt(n.POLYGON_OFFSET_FILL),(Z!==Y||K!==H)&&(n.polygonOffset(Y,H),Z=Y,K=H)):gt(n.POLYGON_OFFSET_FILL)}function Ut(A){A?Lt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function P(A){A===void 0&&(A=n.TEXTURE0+it-1),st!==A&&(n.activeTexture(A),st=A)}function b(A,Y,H){H===void 0&&(st===null?H=n.TEXTURE0+it-1:H=st);let O=It[H];O===void 0&&(O={type:void 0,texture:void 0},It[H]=O),(O.type!==A||O.texture!==Y)&&(st!==H&&(n.activeTexture(H),st=H),n.bindTexture(A,Y||ft[A]),O.type=A,O.texture=Y)}function X(){let A=It[st];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function ct(){try{n.compressedTexImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function zt(){try{n.texSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function St(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ae(){try{n.texStorage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Et(){try{n.texStorage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Nt(){try{n.texImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function w(){try{n.texImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function C(A){le.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),le.copy(A))}function E(A){re.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),re.copy(A))}function U(A,Y){let H=c.get(Y);H===void 0&&(H=new WeakMap,c.set(Y,H));let O=H.get(A);O===void 0&&(O=n.getUniformBlockIndex(Y,A.name),H.set(A,O))}function F(A,Y){let O=c.get(Y).get(A);a.get(Y)!==O&&(n.uniformBlockBinding(Y,O,A.__bindingPointIndex),a.set(Y,O))}function z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},st=null,It={},h={},u=new WeakMap,f=[],d=null,p=!1,y=null,m=null,g=null,x=null,_=null,v=null,L=null,S=new kt(0,0,0),I=0,k=!1,rt=null,M=null,R=null,Z=null,K=null,le.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Lt,disable:gt,bindFramebuffer:ne,drawBuffers:Jt,useProgram:oe,setBlending:B,setMaterial:dt,setFlipSided:yt,setCullFace:Pt,setLineWidth:_t,setPolygonOffset:Xt,setScissorTest:Ut,activeTexture:P,bindTexture:b,unbindTexture:X,compressedTexImage2D:ct,compressedTexImage3D:J,texImage2D:Nt,texImage3D:w,updateUBOMapping:U,uniformBlockBinding:F,texStorage2D:ae,texStorage3D:Et,texSubImage2D:ot,texSubImage3D:zt,compressedTexSubImage2D:St,compressedTexSubImage3D:Ot,scissor:C,viewport:E,reset:z}}function zd(n,t,e,i){let s=Cx(i);switch(e){case mf:return n*t;case yf:return n*t;case xf:return n*t*2;case $h:return n*t/s.components*s.byteLength;case Jh:return n*t/s.components*s.byteLength;case _f:return n*t*2/s.components*s.byteLength;case Kh:return n*t*2/s.components*s.byteLength;case gf:return n*t*3/s.components*s.byteLength;case hi:return n*t*4/s.components*s.byteLength;case jh:return n*t*4/s.components*s.byteLength;case Ra:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(t,8)/4;case Il:case Ll:return Math.max(n,8)*Math.max(t,8)/2;case Nl:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ia:case jl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vf:case th:return Math.ceil(n/4)*Math.ceil(t/4)*8;case eh:case nh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cx(n){switch(n){case Yi:case df:return{byteLength:1,components:1};case xo:case ff:case No:return{byteLength:2,components:1};case qh:case Zh:return{byteLength:2,components:4};case Gs:case Yh:case Mi:return{byteLength:4,components:1};case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Px(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,b){return d?new OffscreenCanvas(P,b):vo("canvas")}function y(P,b,X){let ct=1,J=Ut(P);if((J.width>X||J.height>X)&&(ct=X/Math.max(J.width,J.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ot=Math.floor(ct*J.width),zt=Math.floor(ct*J.height);u===void 0&&(u=p(ot,zt));let St=b?p(ot,zt):u;return St.width=ot,St.height=zt,St.getContext("2d").drawImage(P,0,0,ot,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+zt+")."),St}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps&&P.minFilter!==Un&&P.minFilter!==ci}function g(P){n.generateMipmap(P)}function x(P,b,X,ct,J=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ot=b;if(b===n.RED&&(X===n.FLOAT&&(ot=n.R32F),X===n.HALF_FLOAT&&(ot=n.R16F),X===n.UNSIGNED_BYTE&&(ot=n.R8)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ot=n.R8UI),X===n.UNSIGNED_SHORT&&(ot=n.R16UI),X===n.UNSIGNED_INT&&(ot=n.R32UI),X===n.BYTE&&(ot=n.R8I),X===n.SHORT&&(ot=n.R16I),X===n.INT&&(ot=n.R32I)),b===n.RG&&(X===n.FLOAT&&(ot=n.RG32F),X===n.HALF_FLOAT&&(ot=n.RG16F),X===n.UNSIGNED_BYTE&&(ot=n.RG8)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ot=n.RG8UI),X===n.UNSIGNED_SHORT&&(ot=n.RG16UI),X===n.UNSIGNED_INT&&(ot=n.RG32UI),X===n.BYTE&&(ot=n.RG8I),X===n.SHORT&&(ot=n.RG16I),X===n.INT&&(ot=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),X===n.UNSIGNED_INT&&(ot=n.RGB32UI),X===n.BYTE&&(ot=n.RGB8I),X===n.SHORT&&(ot=n.RGB16I),X===n.INT&&(ot=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),X===n.UNSIGNED_INT&&(ot=n.RGBA32UI),X===n.BYTE&&(ot=n.RGBA8I),X===n.SHORT&&(ot=n.RGBA16I),X===n.INT&&(ot=n.RGBA32I)),b===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),b===n.RGBA){let zt=J?Ua:Le.getTransfer(ct);X===n.FLOAT&&(ot=n.RGBA32F),X===n.HALF_FLOAT&&(ot=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ot=zt===Xe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(P,b){let X;return P?b===null||b===Gs||b===Ur?X=n.DEPTH24_STENCIL8:b===Mi?X=n.DEPTH32F_STENCIL8:b===xo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gs||b===Ur?X=n.DEPTH_COMPONENT24:b===Mi?X=n.DEPTH_COMPONENT32F:b===xo&&(X=n.DEPTH_COMPONENT16),X}function v(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==ci?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function L(P){let b=P.target;b.removeEventListener("dispose",L),I(b),b.isVideoTexture&&h.delete(b)}function S(P){let b=P.target;b.removeEventListener("dispose",S),rt(b)}function I(P){let b=i.get(P);if(b.__webglInit===void 0)return;let X=P.source,ct=f.get(X);if(ct){let J=ct[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(P),Object.keys(ct).length===0&&f.delete(X)}i.remove(P)}function k(P){let b=i.get(P);n.deleteTexture(b.__webglTexture);let X=P.source,ct=f.get(X);delete ct[b.__cacheKey],o.memory.textures--}function rt(P){let b=i.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(b.__webglFramebuffer[ct]))for(let J=0;J<b.__webglFramebuffer[ct].length;J++)n.deleteFramebuffer(b.__webglFramebuffer[ct][J]);else n.deleteFramebuffer(b.__webglFramebuffer[ct]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ct])}else{if(Array.isArray(b.__webglFramebuffer))for(let ct=0;ct<b.__webglFramebuffer.length;ct++)n.deleteFramebuffer(b.__webglFramebuffer[ct]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ct=0;ct<b.__webglColorRenderbuffer.length;ct++)b.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ct]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=P.textures;for(let ct=0,J=X.length;ct<J;ct++){let ot=i.get(X[ct]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(X[ct])}i.remove(P)}let M=0;function R(){M=0}function Z(){let P=M;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),M+=1,P}function K(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function it(P,b){let X=i.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let ct=P.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(X,P,b);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function ut(P,b){let X=i.get(P);if(P.version>0&&X.__version!==P.version){re(X,P,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function j(P,b){let X=i.get(P);if(P.version>0&&X.__version!==P.version){re(X,P,b);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function mt(P,b){let X=i.get(P);if(P.version>0&&X.__version!==P.version){lt(X,P,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}let st={[Xi]:n.REPEAT,[ks]:n.CLAMP_TO_EDGE,[Pl]:n.MIRRORED_REPEAT},It={[Un]:n.NEAREST,[pp]:n.NEAREST_MIPMAP_NEAREST,[Zo]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Fc]:n.LINEAR_MIPMAP_NEAREST,[zs]:n.LINEAR_MIPMAP_LINEAR},Mt={[yp]:n.NEVER,[bp]:n.ALWAYS,[xp]:n.LESS,[Ef]:n.LEQUAL,[_p]:n.EQUAL,[Ep]:n.GEQUAL,[vp]:n.GREATER,[Mp]:n.NOTEQUAL};function Ft(P,b){if(b.type===Mi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ci||b.magFilter===Fc||b.magFilter===Zo||b.magFilter===zs||b.minFilter===ci||b.minFilter===Fc||b.minFilter===Zo||b.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,st[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,st[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,st[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,It[b.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,It[b.minFilter]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Un||b.minFilter!==Zo&&b.minFilter!==zs||b.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function le(P,b){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",L));let ct=b.source,J=f.get(ct);J===void 0&&(J={},f.set(ct,J));let ot=K(b);if(ot!==P.__cacheKey){J[ot]===void 0&&(J[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),J[ot].usedTimes++;let zt=J[P.__cacheKey];zt!==void 0&&(J[P.__cacheKey].usedTimes--,zt.usedTimes===0&&k(b)),P.__cacheKey=ot,P.__webglTexture=J[ot].texture}return X}function re(P,b,X){let ct=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ct=n.TEXTURE_3D);let J=le(P,b),ot=b.source;e.bindTexture(ct,P.__webglTexture,n.TEXTURE0+X);let zt=i.get(ot);if(ot.version!==zt.__version||J===!0){e.activeTexture(n.TEXTURE0+X);let St=Le.getPrimaries(Le.workingColorSpace),Ot=b.colorSpace===fs?null:Le.getPrimaries(b.colorSpace),ae=b.colorSpace===fs||St===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Et=y(b.image,!1,s.maxTextureSize);Et=Xt(b,Et);let Nt=r.convert(b.format,b.colorSpace),w=r.convert(b.type),C=x(b.internalFormat,Nt,w,b.colorSpace,b.isVideoTexture);Ft(ct,b);let E,U=b.mipmaps,F=b.isVideoTexture!==!0,z=zt.__version===void 0||J===!0,A=ot.dataReady,Y=v(b,Et);if(b.isDepthTexture)C=_(b.format===Nr,b.type),z&&(F?e.texStorage2D(n.TEXTURE_2D,1,C,Et.width,Et.height):e.texImage2D(n.TEXTURE_2D,0,C,Et.width,Et.height,0,Nt,w,null));else if(b.isDataTexture)if(U.length>0){F&&z&&e.texStorage2D(n.TEXTURE_2D,Y,C,U[0].width,U[0].height);for(let H=0,O=U.length;H<O;H++)E=U[H],F?A&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,E.width,E.height,Nt,w,E.data):e.texImage2D(n.TEXTURE_2D,H,C,E.width,E.height,0,Nt,w,E.data);b.generateMipmaps=!1}else F?(z&&e.texStorage2D(n.TEXTURE_2D,Y,C,Et.width,Et.height),A&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et.width,Et.height,Nt,w,Et.data)):e.texImage2D(n.TEXTURE_2D,0,C,Et.width,Et.height,0,Nt,w,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&z&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Y,C,U[0].width,U[0].height,Et.depth);for(let H=0,O=U.length;H<O;H++)if(E=U[H],b.format!==hi)if(Nt!==null)if(F){if(A)if(b.layerUpdates.size>0){let V=zd(E.width,E.height,b.format,b.type);for(let q of b.layerUpdates){let pt=E.data.subarray(q*V/E.data.BYTES_PER_ELEMENT,(q+1)*V/E.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,q,E.width,E.height,1,Nt,pt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,E.width,E.height,Et.depth,Nt,E.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,H,C,E.width,E.height,Et.depth,0,E.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?A&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,E.width,E.height,Et.depth,Nt,w,E.data):e.texImage3D(n.TEXTURE_2D_ARRAY,H,C,E.width,E.height,Et.depth,0,Nt,w,E.data)}else{F&&z&&e.texStorage2D(n.TEXTURE_2D,Y,C,U[0].width,U[0].height);for(let H=0,O=U.length;H<O;H++)E=U[H],b.format!==hi?Nt!==null?F?A&&e.compressedTexSubImage2D(n.TEXTURE_2D,H,0,0,E.width,E.height,Nt,E.data):e.compressedTexImage2D(n.TEXTURE_2D,H,C,E.width,E.height,0,E.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?A&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,E.width,E.height,Nt,w,E.data):e.texImage2D(n.TEXTURE_2D,H,C,E.width,E.height,0,Nt,w,E.data)}else if(b.isDataArrayTexture)if(F){if(z&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Y,C,Et.width,Et.height,Et.depth),A)if(b.layerUpdates.size>0){let H=zd(Et.width,Et.height,b.format,b.type);for(let O of b.layerUpdates){let V=Et.data.subarray(O*H/Et.data.BYTES_PER_ELEMENT,(O+1)*H/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,O,Et.width,Et.height,1,Nt,w,V)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Nt,w,Et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Et.width,Et.height,Et.depth,0,Nt,w,Et.data);else if(b.isData3DTexture)F?(z&&e.texStorage3D(n.TEXTURE_3D,Y,C,Et.width,Et.height,Et.depth),A&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Nt,w,Et.data)):e.texImage3D(n.TEXTURE_3D,0,C,Et.width,Et.height,Et.depth,0,Nt,w,Et.data);else if(b.isFramebufferTexture){if(z)if(F)e.texStorage2D(n.TEXTURE_2D,Y,C,Et.width,Et.height);else{let H=Et.width,O=Et.height;for(let V=0;V<Y;V++)e.texImage2D(n.TEXTURE_2D,V,C,H,O,0,Nt,w,null),H>>=1,O>>=1}}else if(U.length>0){if(F&&z){let H=Ut(U[0]);e.texStorage2D(n.TEXTURE_2D,Y,C,H.width,H.height)}for(let H=0,O=U.length;H<O;H++)E=U[H],F?A&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,Nt,w,E):e.texImage2D(n.TEXTURE_2D,H,C,Nt,w,E);b.generateMipmaps=!1}else if(F){if(z){let H=Ut(Et);e.texStorage2D(n.TEXTURE_2D,Y,C,H.width,H.height)}A&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,w,Et)}else e.texImage2D(n.TEXTURE_2D,0,C,Nt,w,Et);m(b)&&g(ct),zt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function lt(P,b,X){if(b.image.length!==6)return;let ct=le(P,b),J=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);let ot=i.get(J);if(J.version!==ot.__version||ct===!0){e.activeTexture(n.TEXTURE0+X);let zt=Le.getPrimaries(Le.workingColorSpace),St=b.colorSpace===fs?null:Le.getPrimaries(b.colorSpace),Ot=b.colorSpace===fs||zt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ae=b.isCompressedTexture||b.image[0].isCompressedTexture,Et=b.image[0]&&b.image[0].isDataTexture,Nt=[];for(let O=0;O<6;O++)!ae&&!Et?Nt[O]=y(b.image[O],!0,s.maxCubemapSize):Nt[O]=Et?b.image[O].image:b.image[O],Nt[O]=Xt(b,Nt[O]);let w=Nt[0],C=r.convert(b.format,b.colorSpace),E=r.convert(b.type),U=x(b.internalFormat,C,E,b.colorSpace),F=b.isVideoTexture!==!0,z=ot.__version===void 0||ct===!0,A=J.dataReady,Y=v(b,w);Ft(n.TEXTURE_CUBE_MAP,b);let H;if(ae){F&&z&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,U,w.width,w.height);for(let O=0;O<6;O++){H=Nt[O].mipmaps;for(let V=0;V<H.length;V++){let q=H[V];b.format!==hi?C!==null?F?A&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,V,0,0,q.width,q.height,C,q.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,V,U,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,V,0,0,q.width,q.height,C,E,q.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,V,U,q.width,q.height,0,C,E,q.data)}}}else{if(H=b.mipmaps,F&&z){H.length>0&&Y++;let O=Ut(Nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,U,O.width,O.height)}for(let O=0;O<6;O++)if(Et){F?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Nt[O].width,Nt[O].height,C,E,Nt[O].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,U,Nt[O].width,Nt[O].height,0,C,E,Nt[O].data);for(let V=0;V<H.length;V++){let pt=H[V].image[O].image;F?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,V+1,0,0,pt.width,pt.height,C,E,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,V+1,U,pt.width,pt.height,0,C,E,pt.data)}}else{F?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,C,E,Nt[O]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,U,C,E,Nt[O]);for(let V=0;V<H.length;V++){let q=H[V];F?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,V+1,0,0,C,E,q.image[O]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,V+1,U,C,E,q.image[O])}}}m(b)&&g(n.TEXTURE_CUBE_MAP),ot.__version=J.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ft(P,b,X,ct,J,ot){let zt=r.convert(X.format,X.colorSpace),St=r.convert(X.type),Ot=x(X.internalFormat,zt,St,X.colorSpace);if(!i.get(b).__hasExternalTextures){let Et=Math.max(1,b.width>>ot),Nt=Math.max(1,b.height>>ot);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,Ot,Et,Nt,b.depth,0,zt,St,null):e.texImage2D(J,ot,Ot,Et,Nt,0,zt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Pt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,J,i.get(X).__webglTexture,0,yt(b)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,J,i.get(X).__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(P,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){let ct=b.depthTexture,J=ct&&ct.isDepthTexture?ct.type:null,ot=_(b.stencilBuffer,J),zt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=yt(b);Pt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,ot,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,ot,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ot,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,P)}else{let ct=b.textures;for(let J=0;J<ct.length;J++){let ot=ct[J],zt=r.convert(ot.format,ot.colorSpace),St=r.convert(ot.type),Ot=x(ot.internalFormat,zt,St,ot.colorSpace),ae=yt(b);X&&Pt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,Ot,b.width,b.height):Pt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,Ot,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),it(b.depthTexture,0);let ct=i.get(b.depthTexture).__webglTexture,J=yt(b);if(b.depthTexture.format===Ar)Pt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(b.depthTexture.format===Nr)Pt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function ne(P){let b=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ct){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ct.removeEventListener("dispose",J)};ct.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=ct}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");gt(b.__webglFramebuffer,P)}else if(X){b.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ct]),b.__webglDepthbuffer[ct]===void 0)b.__webglDepthbuffer[ct]=n.createRenderbuffer(),Lt(b.__webglDepthbuffer[ct],P,!1);else{let J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Lt(b.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,J)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(P,b,X){let ct=i.get(P);b!==void 0&&ft(ct.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ne(P)}function oe(P){let b=P.texture,X=i.get(P),ct=i.get(b);P.addEventListener("dispose",S);let J=P.textures,ot=P.isWebGLCubeRenderTarget===!0,zt=J.length>1;if(zt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=b.version,o.memory.textures++),ot){X.__webglFramebuffer=[];for(let St=0;St<6;St++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[St]=[];for(let Ot=0;Ot<b.mipmaps.length;Ot++)X.__webglFramebuffer[St][Ot]=n.createFramebuffer()}else X.__webglFramebuffer[St]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let St=0;St<b.mipmaps.length;St++)X.__webglFramebuffer[St]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(zt)for(let St=0,Ot=J.length;St<Ot;St++){let ae=i.get(J[St]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Pt(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let St=0;St<J.length;St++){let Ot=J[St];X.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[St]);let ae=r.convert(Ot.format,Ot.colorSpace),Et=r.convert(Ot.type),Nt=x(Ot.internalFormat,ae,Et,Ot.colorSpace,P.isXRRenderTarget===!0),w=yt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,w,Nt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,X.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,b);for(let St=0;St<6;St++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ot=0;Ot<b.mipmaps.length;Ot++)ft(X.__webglFramebuffer[St][Ot],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot);else ft(X.__webglFramebuffer[St],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(b)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let St=0,Ot=J.length;St<Ot;St++){let ae=J[St],Et=i.get(ae);e.bindTexture(n.TEXTURE_2D,Et.__webglTexture),Ft(n.TEXTURE_2D,ae),ft(X.__webglFramebuffer,P,ae,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),m(ae)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(St=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,ct.__webglTexture),Ft(St,b),b.mipmaps&&b.mipmaps.length>0)for(let Ot=0;Ot<b.mipmaps.length;Ot++)ft(X.__webglFramebuffer[Ot],P,b,n.COLOR_ATTACHMENT0,St,Ot);else ft(X.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,St,0);m(b)&&g(St),e.unbindTexture()}P.depthBuffer&&ne(P)}function _e(P){let b=P.textures;for(let X=0,ct=b.length;X<ct;X++){let J=b[X];if(m(J)){let ot=P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,zt=i.get(J).__webglTexture;e.bindTexture(ot,zt),g(ot),e.unbindTexture()}}}let Kt=[],B=[];function dt(P){if(P.samples>0){if(Pt(P)===!1){let b=P.textures,X=P.width,ct=P.height,J=n.COLOR_BUFFER_BIT,ot=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(P),St=b.length>1;if(St)for(let Ot=0;Ot<b.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ot=0;Ot<b.length;Ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Ot]);let ae=i.get(b[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,X,ct,0,0,X,ct,J,n.NEAREST),c===!0&&(Kt.length=0,B.length=0,Kt.push(n.COLOR_ATTACHMENT0+Ot),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Kt.push(ot),B.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Ot=0;Ot<b.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Ot]);let ae=i.get(b[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,ae,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function Pt(P){let b=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Xt(P,b){let X=P.colorSpace,ct=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==bs&&X!==fs&&(Le.getTransfer(X)===Xe?(ct!==hi||J!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Ut(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=R,this.setTexture2D=it,this.setTexture2DArray=ut,this.setTexture3D=j,this.setTextureCube=mt,this.rebindTextures=Jt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Pt}function Ix(n,t){function e(i,s=fs){let r,o=Le.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===qh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===df)return n.BYTE;if(i===ff)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Yh)return n.INT;if(i===Gs)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===No)return n.HALF_FLOAT;if(i===mf)return n.ALPHA;if(i===gf)return n.RGB;if(i===hi)return n.RGBA;if(i===yf)return n.LUMINANCE;if(i===xf)return n.LUMINANCE_ALPHA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===$h)return n.RED;if(i===Jh)return n.RED_INTEGER;if(i===_f)return n.RG;if(i===Kh)return n.RG_INTEGER;if(i===jh)return n.RGBA_INTEGER;if(i===Ra||i===Aa||i===Ca||i===Pa)if(o===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Dl||i===Ll||i===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Hl||i===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nl||i===Hl)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===Bl||i===kl||i===zl||i===Gl||i===Vl||i===Wl||i===Xl||i===Yl||i===ql||i===Zl||i===$l||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ol)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ia||i===jl||i===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ia)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vf||i===th||i===eh||i===nh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var yh=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},nt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dx={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new In,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Si({vertexShader:Lx,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends _s{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,y=new xh,m=e.getContextAttributes(),g=null,x=null,_=[],v=[],L=new ht,S=null,I=new _n;I.layers.enable(1),I.viewport=new Be;let k=new _n;k.layers.enable(2),k.viewport=new Be;let rt=[I,k],M=new yh;M.layers.enable(1),M.layers.enable(2);let R=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let ft=_[lt];return ft===void 0&&(ft=new po,_[lt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(lt){let ft=_[lt];return ft===void 0&&(ft=new po,_[lt]=ft),ft.getGripSpace()},this.getHand=function(lt){let ft=_[lt];return ft===void 0&&(ft=new po,_[lt]=ft),ft.getHandSpace()};function K(lt){let ft=v.indexOf(lt.inputSource);if(ft===-1)return;let Lt=_[ft];Lt!==void 0&&(Lt.update(lt.inputSource,lt.frame,l||o),Lt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function it(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",ut);for(let lt=0;lt<_.length;lt++){let ft=v[lt];ft!==null&&(v[lt]=null,_[lt].disconnect(ft))}R=null,Z=null,y.reset(),t.setRenderTarget(g),d=null,f=null,u=null,s=null,x=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",it),s.addEventListener("inputsourceschange",ut),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new di(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ft=null,Lt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?Nr:Ar,Lt=m.stencil?Ur:Gs);let ne={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ne),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new di(f.textureWidth,f.textureHeight,{format:hi,type:Yi,depthTexture:new Xa(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ut(lt){for(let ft=0;ft<lt.removed.length;ft++){let Lt=lt.removed[ft],gt=v.indexOf(Lt);gt>=0&&(v[gt]=null,_[gt].disconnect(Lt))}for(let ft=0;ft<lt.added.length;ft++){let Lt=lt.added[ft],gt=v.indexOf(Lt);if(gt===-1){for(let Jt=0;Jt<_.length;Jt++)if(Jt>=v.length){v.push(Lt),gt=Jt;break}else if(v[Jt]===null){v[Jt]=Lt,gt=Jt;break}if(gt===-1)break}let ne=_[gt];ne&&ne.connect(Lt)}}let j=new D,mt=new D;function st(lt,ft,Lt){j.setFromMatrixPosition(ft.matrixWorld),mt.setFromMatrixPosition(Lt.matrixWorld);let gt=j.distanceTo(mt),ne=ft.projectionMatrix.elements,Jt=Lt.projectionMatrix.elements,oe=ne[14]/(ne[10]-1),_e=ne[14]/(ne[10]+1),Kt=(ne[9]+1)/ne[5],B=(ne[9]-1)/ne[5],dt=(ne[8]-1)/ne[0],yt=(Jt[8]+1)/Jt[0],Pt=oe*dt,_t=oe*yt,Xt=gt/(-dt+yt),Ut=Xt*-dt;if(ft.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(Ut),lt.translateZ(Xt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),ne[10]===-1)lt.projectionMatrix.copy(ft.projectionMatrix),lt.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let P=oe+Xt,b=_e+Xt,X=Pt-Ut,ct=_t+(gt-Ut),J=Kt*_e/b*P,ot=B*_e/b*P;lt.projectionMatrix.makePerspective(X,ct,J,ot,P,b),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function It(lt,ft){ft===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(ft.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let ft=lt.near,Lt=lt.far;y.texture!==null&&(y.depthNear>0&&(ft=y.depthNear),y.depthFar>0&&(Lt=y.depthFar)),M.near=k.near=I.near=ft,M.far=k.far=I.far=Lt,(R!==M.near||Z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,Z=M.far);let gt=lt.parent,ne=M.cameras;It(M,gt);for(let Jt=0;Jt<ne.length;Jt++)It(ne[Jt],gt);ne.length===2?st(M,I,k):M.projectionMatrix.copy(I.projectionMatrix),Mt(lt,M,gt)};function Mt(lt,ft,Lt){Lt===null?lt.matrix.copy(ft.matrixWorld):(lt.matrix.copy(Lt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(ft.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(ft.projectionMatrix),lt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=_o*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(lt){c=lt,f!==null&&(f.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let Ft=null;function le(lt,ft){if(h=ft.getViewerPose(l||o),p=ft,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let gt=!1;Lt.length!==M.cameras.length&&(M.cameras.length=0,gt=!0);for(let Jt=0;Jt<Lt.length;Jt++){let oe=Lt[Jt],_e=null;if(d!==null)_e=d.getViewport(oe);else{let B=u.getViewSubImage(f,oe);_e=B.viewport,Jt===0&&(t.setRenderTargetTextures(x,B.colorTexture,f.ignoreDepthValues?void 0:B.depthStencilTexture),t.setRenderTarget(x))}let Kt=rt[Jt];Kt===void 0&&(Kt=new _n,Kt.layers.enable(Jt),Kt.viewport=new Be,rt[Jt]=Kt),Kt.matrix.fromArray(oe.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(oe.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(_e.x,_e.y,_e.width,_e.height),Jt===0&&(M.matrix.copy(Kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),gt===!0&&M.cameras.push(Kt)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")){let Jt=u.getDepthInformation(Lt[0]);Jt&&Jt.isValid&&Jt.texture&&y.init(t,Jt,s.renderState)}}for(let Lt=0;Lt<_.length;Lt++){let gt=v[Lt],ne=_[Lt];gt!==null&&ne!==void 0&&ne.update(gt,ft,l||o)}Ft&&Ft(lt,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),p=null}let re=new wf;re.setAnimationLoop(le),this.setAnimationLoop=function(lt){Ft=lt},this.dispose=function(){}}},Hs=new Jn,Nx=new ge;function Hx(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Tf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,_,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,x,_):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,Hs.copy(v),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),m.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(Hs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fx(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let v=_.program;i.uniformBlockBinding(x,v)}function l(x,_){let v=s[x.id];v===void 0&&(p(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let L=_.program;i.updateUBOMapping(x,L);let S=t.render.frame;r[x.id]!==S&&(f(x),r[x.id]=S)}function h(x){let _=u();x.__bindingPointIndex=_;let v=n.createBuffer(),L=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,L,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],v=x.uniforms,L=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,I=v.length;S<I;S++){let k=Array.isArray(v[S])?v[S]:[v[S]];for(let rt=0,M=k.length;rt<M;rt++){let R=k[rt];if(d(R,S,rt,L)===!0){let Z=R.__offset,K=Array.isArray(R.value)?R.value:[R.value],it=0;for(let ut=0;ut<K.length;ut++){let j=K[ut],mt=y(j);typeof j=="number"||typeof j=="boolean"?(R.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,Z+it,R.__data)):j.isMatrix3?(R.__data[0]=j.elements[0],R.__data[1]=j.elements[1],R.__data[2]=j.elements[2],R.__data[3]=0,R.__data[4]=j.elements[3],R.__data[5]=j.elements[4],R.__data[6]=j.elements[5],R.__data[7]=0,R.__data[8]=j.elements[6],R.__data[9]=j.elements[7],R.__data[10]=j.elements[8],R.__data[11]=0):(j.toArray(R.__data,it),it+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Z,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,_,v,L){let S=x.value,I=_+"_"+v;if(L[I]===void 0)return typeof S=="number"||typeof S=="boolean"?L[I]=S:L[I]=S.clone(),!0;{let k=L[I];if(typeof S=="number"||typeof S=="boolean"){if(k!==S)return L[I]=S,!0}else if(k.equals(S)===!1)return k.copy(S),!0}return!1}function p(x){let _=x.uniforms,v=0,L=16;for(let I=0,k=_.length;I<k;I++){let rt=Array.isArray(_[I])?_[I]:[_[I]];for(let M=0,R=rt.length;M<R;M++){let Z=rt[M],K=Array.isArray(Z.value)?Z.value:[Z.value];for(let it=0,ut=K.length;it<ut;it++){let j=K[it],mt=y(j),st=v%L,It=st%mt.boundary,Mt=st+It;v+=It,Mt!==0&&L-Mt<mt.storage&&(v+=L-Mt),Z.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=v,v+=mt.storage}}}let S=v%L;return S>0&&(v+=L-S),x.__size=v,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var Ya=class{constructor(t={}){let{canvas:e=kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),p=new Int32Array(4),y=null,m=null,g=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=ys,this.toneMappingExposure=1;let _=this,v=!1,L=0,S=0,I=null,k=-1,rt=null,M=new Be,R=new Be,Z=null,K=new kt(0),it=0,ut=e.width,j=e.height,mt=1,st=null,It=null,Mt=new Be(0,0,ut,j),Ft=new Be(0,0,ut,j),le=!1,re=new Eo,lt=!1,ft=!1,Lt=new ge,gt=new ge,ne=new D,Jt=new Be,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Kt(){return I===null?mt:1}let B=i;function dt(T,G){return e.getContext(T,G)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vh}`),e.addEventListener("webglcontextlost",O,!1),e.addEventListener("webglcontextrestored",V,!1),e.addEventListener("webglcontextcreationerror",q,!1),B===null){let G="webgl2";if(B=dt(G,T),B===null)throw dt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let yt,Pt,_t,Xt,Ut,P,b,X,ct,J,ot,zt,St,Ot,ae,Et,Nt,w,C,E,U,F,z,A;function Y(){yt=new Q1(B),yt.init(),F=new Ix(B,yt),Pt=new q1(B,yt,t,F),_t=new Ax(B),Pt.reverseDepthBuffer&&_t.buffers.depth.setReversed(!0),Xt=new ny(B),Ut=new mx,P=new Px(B,yt,_t,Ut,Pt,F,Xt),b=new $1(_),X=new j1(_),ct=new lm(B),z=new X1(B,ct),J=new ty(B,ct,Xt,z),ot=new sy(B,J,ct,Xt),C=new iy(B,Pt,P),Et=new Z1(Ut),zt=new px(_,b,X,yt,Pt,z,Et),St=new Hx(_,Ut),Ot=new yx,ae=new bx(yt),w=new W1(_,b,X,_t,ot,f,c),Nt=new wx(_,ot,Pt),A=new Fx(B,Xt,Pt,_t),E=new Y1(B,yt,Xt),U=new ey(B,yt,Xt),Xt.programs=zt.programs,_.capabilities=Pt,_.extensions=yt,_.properties=Ut,_.renderLists=Ot,_.shadowMap=Nt,_.state=_t,_.info=Xt}Y();let H=new _h(_,B);this.xr=H,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T!==void 0&&(mt=T,this.setSize(ut,j,!1))},this.getSize=function(T){return T.set(ut,j)},this.setSize=function(T,G,Q=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ut=T,j=G,e.width=Math.floor(T*mt),e.height=Math.floor(G*mt),Q===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(ut*mt,j*mt).floor()},this.setDrawingBufferSize=function(T,G,Q){ut=T,j=G,mt=Q,e.width=Math.floor(T*Q),e.height=Math.floor(G*Q),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(Mt)},this.setViewport=function(T,G,Q,et){T.isVector4?Mt.set(T.x,T.y,T.z,T.w):Mt.set(T,G,Q,et),_t.viewport(M.copy(Mt).multiplyScalar(mt).round())},this.getScissor=function(T){return T.copy(Ft)},this.setScissor=function(T,G,Q,et){T.isVector4?Ft.set(T.x,T.y,T.z,T.w):Ft.set(T,G,Q,et),_t.scissor(R.copy(Ft).multiplyScalar(mt).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){_t.setScissorTest(le=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){It=T},this.getClearColor=function(T){return T.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor.apply(w,arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha.apply(w,arguments)},this.clear=function(T=!0,G=!0,Q=!0){let et=0;if(T){let W=!1;if(I!==null){let bt=I.texture.format;W=bt===jh||bt===Kh||bt===Jh}if(W){let bt=I.texture.type,Ht=bt===Yi||bt===Gs||bt===xo||bt===Ur||bt===qh||bt===Zh,Vt=w.getClearColor(),Wt=w.getClearAlpha(),te=Vt.r,ie=Vt.g,qt=Vt.b;Ht?(d[0]=te,d[1]=ie,d[2]=qt,d[3]=Wt,B.clearBufferuiv(B.COLOR,0,d)):(p[0]=te,p[1]=ie,p[2]=qt,p[3]=Wt,B.clearBufferiv(B.COLOR,0,p))}else et|=B.COLOR_BUFFER_BIT}G&&(et|=B.DEPTH_BUFFER_BIT,B.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Q&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",V,!1),e.removeEventListener("webglcontextcreationerror",q,!1),Ot.dispose(),ae.dispose(),Ut.dispose(),b.dispose(),X.dispose(),ot.dispose(),z.dispose(),A.dispose(),zt.dispose(),H.dispose(),H.removeEventListener("sessionstart",Ue),H.removeEventListener("sessionend",Pe),Ve.stop()};function O(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let T=Xt.autoReset,G=Nt.enabled,Q=Nt.autoUpdate,et=Nt.needsUpdate,W=Nt.type;Y(),Xt.autoReset=T,Nt.enabled=G,Nt.autoUpdate=Q,Nt.needsUpdate=et,Nt.type=W}function q(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pt(T){let G=T.target;G.removeEventListener("dispose",pt),wt(G)}function wt(T){jt(T),Ut.remove(T)}function jt(T){let G=Ut.get(T).programs;G!==void 0&&(G.forEach(function(Q){zt.releaseProgram(Q)}),T.isShaderMaterial&&zt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Q,et,W,bt){G===null&&(G=oe);let Ht=W.isMesh&&W.matrixWorld.determinant()<0,Vt=U0(T,G,Q,et,W);_t.setMaterial(et,Ht);let Wt=Q.index,te=1;if(et.wireframe===!0){if(Wt=J.getWireframeAttribute(Q),Wt===void 0)return;te=2}let ie=Q.drawRange,qt=Q.attributes.position,Ne=ie.start*te,We=(ie.start+ie.count)*te;bt!==null&&(Ne=Math.max(Ne,bt.start*te),We=Math.min(We,(bt.start+bt.count)*te)),Wt!==null?(Ne=Math.max(Ne,0),We=Math.min(We,Wt.count)):qt!=null&&(Ne=Math.max(Ne,0),We=Math.min(We,qt.count));let tn=We-Ne;if(tn<0||tn===1/0)return;z.setup(W,et,Vt,Q,Wt);let Bn,Ie=E;if(Wt!==null&&(Bn=ct.get(Wt),Ie=U,Ie.setIndex(Bn)),W.isMesh)et.wireframe===!0?(_t.setLineWidth(et.wireframeLinewidth*Kt()),Ie.setMode(B.LINES)):Ie.setMode(B.TRIANGLES);else if(W.isLine){let Zt=et.linewidth;Zt===void 0&&(Zt=1),_t.setLineWidth(Zt*Kt()),W.isLineSegments?Ie.setMode(B.LINES):W.isLineLoop?Ie.setMode(B.LINE_LOOP):Ie.setMode(B.LINE_STRIP)}else W.isPoints?Ie.setMode(B.POINTS):W.isSprite&&Ie.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ie.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Zt=W._multiDrawStarts,xn=W._multiDrawCounts,De=W._multiDrawCount,ii=Wt?ct.get(Wt).bytesPerElement:1,or=Ut.get(et).currentProgram.getUniforms();for(let kn=0;kn<De;kn++)or.setValue(B,"_gl_DrawID",kn),Ie.render(Zt[kn]/ii,xn[kn])}else if(W.isInstancedMesh)Ie.renderInstances(Ne,tn,W.count);else if(Q.isInstancedBufferGeometry){let Zt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,xn=Math.min(Q.instanceCount,Zt);Ie.renderInstances(Ne,tn,xn)}else Ie.render(Ne,tn)};function Ct(T,G,Q){T.transparent===!0&&T.side===$t&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,qo(T,G,Q),T.side=xs,T.needsUpdate=!0,qo(T,G,Q),T.side=$t):qo(T,G,Q)}this.compile=function(T,G,Q=null){Q===null&&(Q=T),m=ae.get(Q),m.init(G),x.push(m),Q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),T!==Q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let et=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let bt=W.material;if(bt)if(Array.isArray(bt))for(let Ht=0;Ht<bt.length;Ht++){let Vt=bt[Ht];Ct(Vt,Q,W),et.add(Vt)}else Ct(bt,Q,W),et.add(bt)}),x.pop(),m=null,et},this.compileAsync=function(T,G,Q=null){let et=this.compile(T,G,Q);return new Promise(W=>{function bt(){if(et.forEach(function(Ht){Ut.get(Ht).currentProgram.isReady()&&et.delete(Ht)}),et.size===0){W(T);return}setTimeout(bt,10)}yt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Yt=null;function he(T){Yt&&Yt(T)}function Ue(){Ve.stop()}function Pe(){Ve.start()}let Ve=new wf;Ve.setAnimationLoop(he),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(T){Yt=T,H.setAnimationLoop(T),T===null?Ve.stop():Ve.start()},H.addEventListener("sessionstart",Ue),H.addEventListener("sessionend",Pe),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(G),G=H.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,G,I),m=ae.get(T,x.length),m.init(G),x.push(m),gt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),re.setFromProjectionMatrix(gt),ft=this.localClippingEnabled,lt=Et.init(this.clippingPlanes,ft),y=Ot.get(T,g.length),y.init(),g.push(y),H.enabled===!0&&H.isPresenting===!0){let bt=_.xr.getDepthSensingMesh();bt!==null&&$e(bt,G,-1/0,_.sortObjects)}$e(T,G,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(st,It),_e=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,_e&&w.addToRenderList(y,T),this.info.render.frame++,lt===!0&&Et.beginShadows();let Q=m.state.shadowsArray;Nt.render(Q,T,G),lt===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=y.opaque,W=y.transmissive;if(m.setupLights(),G.isArrayCamera){let bt=G.cameras;if(W.length>0)for(let Ht=0,Vt=bt.length;Ht<Vt;Ht++){let Wt=bt[Ht];rn(et,W,T,Wt)}_e&&w.render(T);for(let Ht=0,Vt=bt.length;Ht<Vt;Ht++){let Wt=bt[Ht];sn(y,T,Wt,Wt.viewport)}}else W.length>0&&rn(et,W,T,G),_e&&w.render(T),sn(y,T,G);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,G),z.resetDefaultState(),k=-1,rt=null,x.pop(),x.length>0?(m=x[x.length-1],lt===!0&&Et.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function $e(T,G,Q,et){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||re.intersectsSprite(T)){et&&Jt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let Ht=ot.update(T),Vt=T.material;Vt.visible&&y.push(T,Ht,Vt,Q,Jt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||re.intersectsObject(T))){let Ht=ot.update(T),Vt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Jt.copy(T.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Jt.copy(Ht.boundingSphere.center)),Jt.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(Vt)){let Wt=Ht.groups;for(let te=0,ie=Wt.length;te<ie;te++){let qt=Wt[te],Ne=Vt[qt.materialIndex];Ne&&Ne.visible&&y.push(T,Ht,Ne,Q,Jt.z,qt)}}else Vt.visible&&y.push(T,Ht,Vt,Q,Jt.z,null)}}let bt=T.children;for(let Ht=0,Vt=bt.length;Ht<Vt;Ht++)$e(bt[Ht],G,Q,et)}function sn(T,G,Q,et){let W=T.opaque,bt=T.transmissive,Ht=T.transparent;m.setupLightsView(Q),lt===!0&&Et.setGlobalState(_.clippingPlanes,Q),et&&_t.viewport(M.copy(et)),W.length>0&&Fi(W,G,Q),bt.length>0&&Fi(bt,G,Q),Ht.length>0&&Fi(Ht,G,Q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function rn(T,G,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new di(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?No:Yi,minFilter:zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));let bt=m.state.transmissionRenderTarget[et.id],Ht=et.viewport||M;bt.setSize(Ht.z,Ht.w);let Vt=_.getRenderTarget();_.setRenderTarget(bt),_.getClearColor(K),it=_.getClearAlpha(),it<1&&_.setClearColor(16777215,.5),_.clear(),_e&&w.render(Q);let Wt=_.toneMapping;_.toneMapping=ys;let te=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),lt===!0&&Et.setGlobalState(_.clippingPlanes,et),Fi(T,Q,et),P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt),yt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let qt=0,Ne=G.length;qt<Ne;qt++){let We=G[qt],tn=We.object,Bn=We.geometry,Ie=We.material,Zt=We.group;if(Ie.side===$t&&tn.layers.test(et.layers)){let xn=Ie.side;Ie.side=Sn,Ie.needsUpdate=!0,Ps(tn,Q,et,Bn,Ie,Zt),Ie.side=xn,Ie.needsUpdate=!0,ie=!0}}ie===!0&&(P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt))}_.setRenderTarget(Vt),_.setClearColor(K,it),te!==void 0&&(et.viewport=te),_.toneMapping=Wt}function Fi(T,G,Q){let et=G.isScene===!0?G.overrideMaterial:null;for(let W=0,bt=T.length;W<bt;W++){let Ht=T[W],Vt=Ht.object,Wt=Ht.geometry,te=et===null?Ht.material:et,ie=Ht.group;Vt.layers.test(Q.layers)&&Ps(Vt,G,Q,Wt,te,ie)}}function Ps(T,G,Q,et,W,bt){T.onBeforeRender(_,G,Q,et,W,bt),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(_,G,Q,et,T,bt),W.transparent===!0&&W.side===$t&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,_.renderBufferDirect(Q,G,et,W,T,bt),W.side=xs,W.needsUpdate=!0,_.renderBufferDirect(Q,G,et,W,T,bt),W.side=$t):_.renderBufferDirect(Q,G,et,W,T,bt),T.onAfterRender(_,G,Q,et,W,bt)}function qo(T,G,Q){G.isScene!==!0&&(G=oe);let et=Ut.get(T),W=m.state.lights,bt=m.state.shadowsArray,Ht=W.state.version,Vt=zt.getParameters(T,W.state,bt,G,Q),Wt=zt.getProgramCacheKey(Vt),te=et.programs;et.environment=T.isMeshStandardMaterial?G.environment:null,et.fog=G.fog,et.envMap=(T.isMeshStandardMaterial?X:b).get(T.envMap||et.environment),et.envMapRotation=et.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,te===void 0&&(T.addEventListener("dispose",pt),te=new Map,et.programs=te);let ie=te.get(Wt);if(ie!==void 0){if(et.currentProgram===ie&&et.lightsStateVersion===Ht)return Xu(T,Vt),ie}else Vt.uniforms=zt.getUniforms(T),T.onBeforeCompile(Vt,_),ie=zt.acquireProgram(Vt,Wt),te.set(Wt,ie),et.uniforms=Vt.uniforms;let qt=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=Et.uniform),Xu(T,Vt),et.needsLights=H0(T),et.lightsStateVersion=Ht,et.needsLights&&(qt.ambientLightColor.value=W.state.ambient,qt.lightProbe.value=W.state.probe,qt.directionalLights.value=W.state.directional,qt.directionalLightShadows.value=W.state.directionalShadow,qt.spotLights.value=W.state.spot,qt.spotLightShadows.value=W.state.spotShadow,qt.rectAreaLights.value=W.state.rectArea,qt.ltc_1.value=W.state.rectAreaLTC1,qt.ltc_2.value=W.state.rectAreaLTC2,qt.pointLights.value=W.state.point,qt.pointLightShadows.value=W.state.pointShadow,qt.hemisphereLights.value=W.state.hemi,qt.directionalShadowMap.value=W.state.directionalShadowMap,qt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,qt.spotShadowMap.value=W.state.spotShadowMap,qt.spotLightMatrix.value=W.state.spotLightMatrix,qt.spotLightMap.value=W.state.spotLightMap,qt.pointShadowMap.value=W.state.pointShadowMap,qt.pointShadowMatrix.value=W.state.pointShadowMatrix),et.currentProgram=ie,et.uniformsList=null,ie}function Wu(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Pr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Xu(T,G){let Q=Ut.get(T);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function U0(T,G,Q,et,W){G.isScene!==!0&&(G=oe),P.resetTextureUnits();let bt=G.fog,Ht=et.isMeshStandardMaterial?G.environment:null,Vt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:bs,Wt=(et.isMeshStandardMaterial?X:b).get(et.envMap||Ht),te=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ie=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),qt=!!Q.morphAttributes.position,Ne=!!Q.morphAttributes.normal,We=!!Q.morphAttributes.color,tn=ys;et.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(tn=_.toneMapping);let Bn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ie=Bn!==void 0?Bn.length:0,Zt=Ut.get(et),xn=m.state.lights;if(lt===!0&&(ft===!0||T!==rt)){let qn=T===rt&&et.id===k;Et.setState(et,T,qn)}let De=!1;et.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==xn.state.version||Zt.outputColorSpace!==Vt||W.isBatchedMesh&&Zt.batching===!1||!W.isBatchedMesh&&Zt.batching===!0||W.isBatchedMesh&&Zt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Zt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Zt.instancing===!1||!W.isInstancedMesh&&Zt.instancing===!0||W.isSkinnedMesh&&Zt.skinning===!1||!W.isSkinnedMesh&&Zt.skinning===!0||W.isInstancedMesh&&Zt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Zt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Zt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Zt.instancingMorph===!1&&W.morphTexture!==null||Zt.envMap!==Wt||et.fog===!0&&Zt.fog!==bt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Et.numPlanes||Zt.numIntersection!==Et.numIntersection)||Zt.vertexAlphas!==te||Zt.vertexTangents!==ie||Zt.morphTargets!==qt||Zt.morphNormals!==Ne||Zt.morphColors!==We||Zt.toneMapping!==tn||Zt.morphTargetsCount!==Ie)&&(De=!0):(De=!0,Zt.__version=et.version);let ii=Zt.currentProgram;De===!0&&(ii=qo(et,G,W));let or=!1,kn=!1,Uc=!1,on=ii.getUniforms(),os=Zt.uniforms;if(_t.useProgram(ii.program)&&(or=!0,kn=!0,Uc=!0),et.id!==k&&(k=et.id,kn=!0),or||rt!==T){Pt.reverseDepthBuffer?(Lt.copy(T.projectionMatrix),Gp(Lt),Vp(Lt),on.setValue(B,"projectionMatrix",Lt)):on.setValue(B,"projectionMatrix",T.projectionMatrix),on.setValue(B,"viewMatrix",T.matrixWorldInverse);let qn=on.map.cameraPosition;qn!==void 0&&qn.setValue(B,ne.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&on.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&on.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),rt!==T&&(rt=T,kn=!0,Uc=!0)}if(W.isSkinnedMesh){on.setOptional(B,W,"bindMatrix"),on.setOptional(B,W,"bindMatrixInverse");let qn=W.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),on.setValue(B,"boneTexture",qn.boneTexture,P))}W.isBatchedMesh&&(on.setOptional(B,W,"batchingTexture"),on.setValue(B,"batchingTexture",W._matricesTexture,P),on.setOptional(B,W,"batchingIdTexture"),on.setValue(B,"batchingIdTexture",W._indirectTexture,P),on.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&on.setValue(B,"batchingColorTexture",W._colorsTexture,P));let Nc=Q.morphAttributes;if((Nc.position!==void 0||Nc.normal!==void 0||Nc.color!==void 0)&&C.update(W,Q,ii),(kn||Zt.receiveShadow!==W.receiveShadow)&&(Zt.receiveShadow=W.receiveShadow,on.setValue(B,"receiveShadow",W.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(os.envMap.value=Wt,os.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&G.environment!==null&&(os.envMapIntensity.value=G.environmentIntensity),kn&&(on.setValue(B,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&N0(os,Uc),bt&&et.fog===!0&&St.refreshFogUniforms(os,bt),St.refreshMaterialUniforms(os,et,mt,j,m.state.transmissionRenderTarget[T.id]),Pr.upload(B,Wu(Zt),os,P)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Pr.upload(B,Wu(Zt),os,P),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&on.setValue(B,"center",W.center),on.setValue(B,"modelViewMatrix",W.modelViewMatrix),on.setValue(B,"normalMatrix",W.normalMatrix),on.setValue(B,"modelMatrix",W.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let qn=et.uniformsGroups;for(let Hc=0,F0=qn.length;Hc<F0;Hc++){let Yu=qn[Hc];A.update(Yu,ii),A.bind(Yu,ii)}}return ii}function N0(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function H0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,G,Q){Ut.get(T.texture).__webglTexture=G,Ut.get(T.depthTexture).__webglTexture=Q;let et=Ut.get(T);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Q===void 0,et.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){let Q=Ut.get(T);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,Q=0){I=T,L=G,S=Q;let et=!0,W=null,bt=!1,Ht=!1;if(T){let Wt=Ut.get(T);if(Wt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(Wt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Wt.__hasExternalTextures)P.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(Wt.__boundDepthTexture!==qt){if(qt!==null&&Ut.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let te=T.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ht=!0);let ie=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ie[G])?W=ie[G][Q]:W=ie[G],bt=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?W=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(ie)?W=ie[Q]:W=ie,M.copy(T.viewport),R.copy(T.scissor),Z=T.scissorTest}else M.copy(Mt).multiplyScalar(mt).floor(),R.copy(Ft).multiplyScalar(mt).floor(),Z=le;if(_t.bindFramebuffer(B.FRAMEBUFFER,W)&&et&&_t.drawBuffers(T,W),_t.viewport(M),_t.scissor(R),_t.setScissorTest(Z),bt){let Wt=Ut.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Wt.__webglTexture,Q)}else if(Ht){let Wt=Ut.get(T.texture),te=G||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.__webglTexture,Q||0,te)}k=-1},this.readRenderTargetPixels=function(T,G,Q,et,W,bt,Ht){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Vt=Vt[Ht]),Vt){_t.bindFramebuffer(B.FRAMEBUFFER,Vt);try{let Wt=T.texture,te=Wt.format,ie=Wt.type;if(!Pt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-et&&Q>=0&&Q<=T.height-W&&B.readPixels(G,Q,et,W,F.convert(te),F.convert(ie),bt)}finally{let Wt=I!==null?Ut.get(I).__webglFramebuffer:null;_t.bindFramebuffer(B.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,G,Q,et,W,bt,Ht){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Vt=Vt[Ht]),Vt){let Wt=T.texture,te=Wt.format,ie=Wt.type;if(!Pt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-et&&Q>=0&&Q<=T.height-W){_t.bindFramebuffer(B.FRAMEBUFFER,Vt);let qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,qt),B.bufferData(B.PIXEL_PACK_BUFFER,bt.byteLength,B.STREAM_READ),B.readPixels(G,Q,et,W,F.convert(te),F.convert(ie),0);let Ne=I!==null?Ut.get(I).__webglFramebuffer:null;_t.bindFramebuffer(B.FRAMEBUFFER,Ne);let We=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zp(B,We,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,bt),B.deleteBuffer(qt),B.deleteSync(We),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,Q=0){T.isTexture!==!0&&(Da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);let et=Math.pow(2,-Q),W=Math.floor(T.image.width*et),bt=Math.floor(T.image.height*et),Ht=G!==null?G.x:0,Vt=G!==null?G.y:0;P.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ht,Vt,W,bt),_t.unbindTexture()},this.copyTextureToTexture=function(T,G,Q=null,et=null,W=0){T.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,T=arguments[1],G=arguments[2],W=arguments[3]||0,Q=null);let bt,Ht,Vt,Wt,te,ie;Q!==null?(bt=Q.max.x-Q.min.x,Ht=Q.max.y-Q.min.y,Vt=Q.min.x,Wt=Q.min.y):(bt=T.image.width,Ht=T.image.height,Vt=0,Wt=0),et!==null?(te=et.x,ie=et.y):(te=0,ie=0);let qt=F.convert(G.format),Ne=F.convert(G.type);P.setTexture2D(G,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let We=B.getParameter(B.UNPACK_ROW_LENGTH),tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Bn=B.getParameter(B.UNPACK_SKIP_PIXELS),Ie=B.getParameter(B.UNPACK_SKIP_ROWS),Zt=B.getParameter(B.UNPACK_SKIP_IMAGES),xn=T.isCompressedTexture?T.mipmaps[W]:T.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,xn.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xn.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Vt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,W,te,ie,bt,Ht,qt,Ne,xn.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,W,te,ie,xn.width,xn.height,qt,xn.data):B.texSubImage2D(B.TEXTURE_2D,W,te,ie,bt,Ht,qt,Ne,xn),B.pixelStorei(B.UNPACK_ROW_LENGTH,We),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Bn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ie),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Zt),W===0&&G.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),_t.unbindTexture()},this.copyTextureToTexture3D=function(T,G,Q=null,et=null,W=0){T.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,et=arguments[1]||null,T=arguments[2],G=arguments[3],W=arguments[4]||0);let bt,Ht,Vt,Wt,te,ie,qt,Ne,We,tn=T.isCompressedTexture?T.mipmaps[W]:T.image;Q!==null?(bt=Q.max.x-Q.min.x,Ht=Q.max.y-Q.min.y,Vt=Q.max.z-Q.min.z,Wt=Q.min.x,te=Q.min.y,ie=Q.min.z):(bt=tn.width,Ht=tn.height,Vt=tn.depth,Wt=0,te=0,ie=0),et!==null?(qt=et.x,Ne=et.y,We=et.z):(qt=0,Ne=0,We=0);let Bn=F.convert(G.format),Ie=F.convert(G.type),Zt;if(G.isData3DTexture)P.setTexture3D(G,0),Zt=B.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)P.setTexture2DArray(G,0),Zt=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let xn=B.getParameter(B.UNPACK_ROW_LENGTH),De=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ii=B.getParameter(B.UNPACK_SKIP_PIXELS),or=B.getParameter(B.UNPACK_SKIP_ROWS),kn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,tn.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tn.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Wt),B.pixelStorei(B.UNPACK_SKIP_ROWS,te),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ie),T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Zt,W,qt,Ne,We,bt,Ht,Vt,Bn,Ie,tn.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Zt,W,qt,Ne,We,bt,Ht,Vt,Bn,tn.data):B.texSubImage3D(Zt,W,qt,Ne,We,bt,Ht,Vt,Bn,Ie,tn),B.pixelStorei(B.UNPACK_ROW_LENGTH,xn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,De),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ii),B.pixelStorei(B.UNPACK_SKIP_ROWS,or),B.pixelStorei(B.UNPACK_SKIP_IMAGES,kn),W===0&&G.generateMipmaps&&B.generateMipmap(Zt),_t.unbindTexture()},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){L=0,S=0,I=null,_t.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Qh?"display-p3":"srgb",e.unpackColorSpace=Le.workingColorSpace===cc?"display-p3":"srgb"}};var Br=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new D,bo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array),r=He(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zi=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mr,io=new D,Er=new D,br=new D,Sr=new ht,so=new ht,If=new ge,ma=new D,ro=new D,ga=new D,Gd=new ht,dl=new ht,Vd=new ht,Ms=class extends gn{constructor(t=new Zi){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qa(e,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new bo(i,3,0,!1)),Mr.setAttribute("uv",new bo(i,2,3,!1))}this.geometry=Mr,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),If.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-br.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ya(ma.set(-.5,-.5,0),br,o,Er,s,r),ya(ro.set(.5,-.5,0),br,o,Er,s,r),ya(ga.set(.5,.5,0),br,o,Er,s,r),Gd.set(0,0),dl.set(1,0),Vd.set(1,1);let a=t.ray.intersectTriangle(ma,ro,ga,!1,io);if(a===null&&(ya(ro.set(-.5,.5,0),br,o,Er,s,r),dl.set(0,1),a=t.ray.intersectTriangle(ma,ga,ro,!1,io),a===null))return;let c=t.ray.origin.distanceTo(io);c<t.near||c>t.far||e.push({distance:c,point:io.clone(),uv:ps.getInterpolation(io,ma,ro,ga,Gd,dl,Vd,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ya(n,t,e,i,s,r){Sr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(so.x=r*Sr.x-s*Sr.y,so.y=s*Sr.x+r*Sr.y):so.copy(Sr),n.copy(t),n.x+=so.x,n.y+=so.y,n.applyMatrix4(If)}var vh=class extends In{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Un,h=Un,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var So=class extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new ge,Wd=new ge,xa=[],Xd=new Tn,Ox=new ge,oo=new Gt,ao=new qi,kr=class extends Gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new So(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),Xd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),ao.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),t.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Wd.multiplyMatrices(i,Tr),oo.matrixWorld=Wd,oo.raycast(t,xa);for(let o=0,a=xa.length;o<a;o++){let c=xa[o];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new So(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vh(new Float32Array(s*this.count),s,this.count,$h,Mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var To=class extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Za=new D,$a=new D,Yd=new ge,co=new Hr,_a=new qi,fl=new D,qd=new D,Mh=class extends gn{constructor(t=new Re,e=new To){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Za.fromBufferAttribute(e,s-1),$a.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Za.distanceTo($a);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Yd.copy(s).invert(),co.copy(t.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=l){let g=h.getX(y),x=h.getX(y+1),_=va(this,t,co,c,g,x);_&&e.push(_)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=va(this,t,co,c,y,m);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=l){let g=va(this,t,co,c,y,y+1);g&&e.push(g)}if(this.isLineLoop){let y=va(this,t,co,c,p-1,d);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function va(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Za.fromBufferAttribute(o,s),$a.fromBufferAttribute(o,r),e.distanceSqToSegment(Za,$a,fl,qd)>i)return;fl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fl);if(!(c<t.near||c>t.far))return{distance:c,point:qd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Zd=new D,$d=new D,Ja=class extends Mh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Zd.fromBufferAttribute(e,s),$d.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Zd.distanceTo($d);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Es=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jd=new ge,Eh=new Hr,Ma=new qi,Ea=new D,Ws=class extends gn{constructor(t=new Re,e=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;Jd.copy(s).invert(),Eh.copy(t.ray).applyMatrix4(Jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let m=l.getX(p);Ea.fromBufferAttribute(u,m),Kd(Ea,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)Ea.fromBufferAttribute(u,p),Kd(Ea,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kd(n,t,e,i,s,r,o){let a=Eh.distanceSqToPoint(n);if(a<e){let c=new D;Eh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ti=class extends In{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ht:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,c=new ge;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(dn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(dn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wo=class extends Kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bh=class extends wo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ba=new D,pl=new nu,ml=new nu,gl=new nu,ln=class extends Kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ba.subVectors(s[0],s[1]).add(s[0]),l=ba);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),pl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,y,m),ml.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,y,m),gl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ml.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),gl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(pl.calc(c),ml.calc(c),gl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Bx(n,t){let e=1-n;return e*e*t}function kx(n,t){return 2*(1-n)*n*t}function zx(n,t){return n*n*t}function mo(n,t,e,i){return Bx(n,t)+kx(n,e)+zx(n,i)}function Gx(n,t){let e=1-n;return e*e*e*t}function Vx(n,t){let e=1-n;return 3*e*e*n*t}function Wx(n,t){return 3*(1-n)*n*n*t}function Xx(n,t){return n*n*n*t}function go(n,t,e,i,s){return Gx(n,t)+Vx(n,e)+Wx(n,i)+Xx(n,s)}var Ka=class extends Kn{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sh=class extends Kn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y),go(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends Kn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Th=class extends Kn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Kn{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tc=class extends Kn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y),mo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(jd(a,c.x,l.x,h.x,u.x),jd(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:bh,CatmullRomCurve3:ln,CubicBezierCurve:Ka,CubicBezierCurve3:Sh,EllipseCurve:wo,LineCurve:ja,LineCurve3:Th,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:tc,SplineCurve:ec}),Rh=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new wh[s.type]().fromJSON(s))}return this}},Xs=class extends Rh{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ja(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Qa(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ka(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ec(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new wo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nn=class n extends Re{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=dn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new ht,d=new D,p=new D,y=new D,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let x=0;x<=e;x++){let _=i+x*h*s,v=Math.sin(_),L=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*L,o.push(u.x,u.y,u.z),f.x=x/e,f.y=S/(t.length-1),a.push(f.x,f.y);let I=c[3*S+0]*v,k=c[3*S+1],rt=c[3*S+0]*L;l.push(I,k,rt)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let v=_+x*t.length,L=v,S=v+t.length,I=v+t.length+1,k=v+1;r.push(L,S,k),r.push(I,k,S)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},wi=class n extends nn{constructor(t=1,e=1,i=4,s=8){let r=new Xs;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Te=class n extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xt=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=i/2,g=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function x(){let v=new D,L=new D,S=0,I=(e-t)/i;for(let k=0;k<=r;k++){let rt=[],M=k/r,R=M*(e-t)+t;for(let Z=0;Z<=s;Z++){let K=Z/s,it=K*c+a,ut=Math.sin(it),j=Math.cos(it);L.x=R*ut,L.y=-M*i+m,L.z=R*j,u.push(L.x,L.y,L.z),v.set(ut,I,j).normalize(),f.push(v.x,v.y,v.z),d.push(K,1-M),rt.push(p++)}y.push(rt)}for(let k=0;k<s;k++)for(let rt=0;rt<r;rt++){let M=y[rt][k],R=y[rt+1][k],Z=y[rt+1][k+1],K=y[rt][k+1];t>0&&(h.push(M,R,K),S+=3),e>0&&(h.push(R,Z,K),S+=3)}l.addGroup(g,S,0),g+=S}function _(v){let L=p,S=new ht,I=new D,k=0,rt=v===!0?t:e,M=v===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),p++;let R=p;for(let Z=0;Z<=s;Z++){let it=Z/s*c+a,ut=Math.cos(it),j=Math.sin(it);I.x=rt*j,I.y=m*M,I.z=rt*ut,u.push(I.x,I.y,I.z),f.push(0,M,0),S.x=ut*.5+.5,S.y=j*.5*M+.5,d.push(S.x,S.y),p++}for(let Z=0;Z<s;Z++){let K=L+Z,it=R+Z;v===!0?h.push(it,it+1,K):h.push(it+1,it,K),k+=3}l.addGroup(g,k,v===!0?1:2),g+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},je=class n extends xt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class n extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new D,v=new D,L=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],v),d(e[S+2],L),c(_,v,L,x)}function c(x,_,v,L){let S=L+1,I=[];for(let k=0;k<=S;k++){I[k]=[];let rt=x.clone().lerp(v,k/S),M=_.clone().lerp(v,k/S),R=S-k;for(let Z=0;Z<=R;Z++)Z===0&&k===S?I[k][Z]=rt:I[k][Z]=rt.clone().lerp(M,Z/R)}for(let k=0;k<S;k++)for(let rt=0;rt<2*(S-k)-1;rt++){let M=Math.floor(rt/2);rt%2===0?(f(I[k][M+1]),f(I[k+1][M]),f(I[k][M])):(f(I[k][M+1]),f(I[k+1][M+1]),f(I[k+1][M]))}}function l(x){let _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(x),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let x=new D;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let v=m(x)/2/Math.PI+.5,L=g(x)/Math.PI+.5;o.push(v,1-L)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],v=o[x+2],L=o[x+4],S=Math.max(_,v,L),I=Math.min(_,v,L);S>.9&&I<.1&&(_<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),L<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let v=x*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let x=new D,_=new D,v=new D,L=new D,S=new ht,I=new ht,k=new ht;for(let rt=0,M=0;rt<r.length;rt+=9,M+=6){x.set(r[rt+0],r[rt+1],r[rt+2]),_.set(r[rt+3],r[rt+4],r[rt+5]),v.set(r[rt+6],r[rt+7],r[rt+8]),S.set(o[M+0],o[M+1]),I.set(o[M+2],o[M+3]),k.set(o[M+4],o[M+5]),L.copy(x).add(_).add(v).divideScalar(3);let R=m(L);y(S,M+0,x,R),y(I,M+2,_,R),y(k,M+4,v,R)}}function y(x,_,v,L){L<0&&x.x===1&&(o[_]=x.x-1),v.x===0&&v.z===0&&(o[_]=L/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Ys=class n extends Ro{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ri=class extends Xs{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Xs().fromJSON(s))}return this}},Yx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Df(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(i&&(r=Kx(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let p=e;p<s;p+=e)u=n[p],f=n[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ao(r,o,e,a,c,d,0),o}};function Df(n,t,e,i,s){let r,o;if(s===c_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Qd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Qd(r,n[r],n[r+1],o);return o&&hc(o,o.next)&&(Po(o),o=o.next),o}function qs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(hc(e,e.next)||Je(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ao(n,t,e,i,s,r,o){if(!n)return;!o&&r&&n_(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Zx(n,i,s,r):qx(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Po(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=$x(qs(n),t,e),Ao(n,t,e,i,s,r,2)):o===2&&Jx(n,t,e,i,s,r):Ao(qs(n),t,e,i,s,r,1);break}}}function qx(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Rr(s,a,r,c,o,l,p.x,p.y)&&Je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,y=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,g=Ah(d,p,t,e,i),x=Ah(y,m,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=g&&v&&v.z<=x;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Rr(a,h,c,u,l,f,_.x,_.y)&&Je(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Rr(a,h,c,u,l,f,v.x,v.y)&&Je(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Rr(a,h,c,u,l,f,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Rr(a,h,c,u,l,f,v.x,v.y)&&Je(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $x(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!hc(s,r)&&Lf(s,i,i.next,r)&&Co(s,r)&&Co(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Po(i),Po(i.next),i=n=r),i=i.next}while(i!==n);return qs(i)}function Jx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r_(o,a)){let c=Uf(o,a);o=qs(o,o.next),c=qs(c,c.next),Ao(o,t,e,i,s,r,0),Ao(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Kx(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Df(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(s_(l));for(s.sort(jx),r=0;r<s.length;r++)e=Qx(s[r],e);return e}function jx(n,t){return n.x-t.x}function Qx(n,t){let e=t_(n,t);if(!e)return t;let i=Uf(e,n);return qs(i,i.next),qs(e,e.next)}function t_(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Rr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Co(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&e_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function e_(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function n_(n,t,e,i){let s=n;do s.z===0&&(s.z=Ah(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,i_(s)}function i_(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Ah(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function s_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Rr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function r_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!o_(n,t)&&(Co(n,t)&&Co(t,n)&&a_(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||hc(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function hc(n,t){return n.x===t.x&&n.y===t.y}function Lf(n,t,e,i){let s=Ta(Je(n,t,e)),r=Ta(Je(n,t,i)),o=Ta(Je(e,i,n)),a=Ta(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&Sa(n,e,t)||r===0&&Sa(n,i,t)||o===0&&Sa(e,n,i)||a===0&&Sa(e,t,i))}function Sa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ta(n){return n>0?1:n<0?-1:0}function o_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Co(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function a_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Uf(n,t){let e=new Ch(n.i,n.x,n.y),i=new Ch(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Qd(n,t,e,i){let s=new Ch(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ch(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var yo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];tf(t),ef(i,t);let o=t.length;e.forEach(tf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ef(i,e[c]);let a=Yx.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function tf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ef(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fi=class n extends Ro{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var $i=class n extends Re{constructor(t=new Ri([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;yo.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];yo.isClockWise(x)===!0&&(p[m]=x.reverse())}let y=yo.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=y.length;m<g;m++){let x=y[m],_=x[0]+u,v=x[1]+u,L=x[2]+u;i.push(_,v,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return l_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function l_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Rt=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let x=[],_=g/i,v=0;g===0&&o===0?v=.5/e:g===i&&c===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let S=L/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(S+v,1-_),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let _=h[g][x+1],v=h[g][x],L=h[g+1][x],S=h[g+1][x+1];(g!==0||o>0)&&d.push(_,v,S),(g!==i-1||c<Math.PI)&&d.push(v,L,S)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},nc=class n extends Ro{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},fe=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let y=p/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let y=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,x=(s+1)*d+p;o.push(y,m,x),o.push(m,g,x)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zs=class n extends Re{constructor(t=new tc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new ht,h=new D,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function y(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),g()}function m(_){h=t.getPointAt(_/e,h);let v=o.normals[_],L=o.binormals[_];for(let S=0;S<=s;S++){let I=S/s*Math.PI*2,k=Math.sin(I),rt=-Math.cos(I);c.x=rt*v.x+k*L.x,c.y=rt*v.y+k*L.y,c.z=rt*v.z+k*L.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let L=(s+1)*(_-1)+(v-1),S=(s+1)*_+(v-1),I=(s+1)*_+v,k=(s+1)*(_-1)+v;p.push(L,S,k),p.push(S,I,k)}}function x(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new wh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vt=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ee=class extends vt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function wa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function h_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ph=class extends zr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ju,endingEnd:Ju}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ku:r=t,a=2*e-i;break;case ju:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ku:o=t,c=2*i-e;break;case ju:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*y+.5*p,v=d*m-d*y;for(let L=0;L!==a;++L)r[L]=g*o[h+L]+x*o[l+L]+_*o[c+L]+v*o[u+L];return r}},Ih=class extends zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Dh=class extends zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case ih:e=this.InterpolantFactoryMethodLinear;break;case Oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return ih;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&h_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=ih;var $s=class extends pi{constructor(t,e,i){super(t,e,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=La;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends pi{};Lh.prototype.ValueTypeName="color";var Uh=class extends pi{};Uh.prototype.ValueTypeName="number";var Nh=class extends zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)$n.slerpFlat(r,0,o,l-a,o,l,c);return r}},ic=class extends pi{InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends pi{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=La;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends pi{};Hh.prototype.ValueTypeName="vector";var nf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Fh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},u_=new Fh,Io=class{constructor(t){this.manager=t!==void 0?t:u_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oh=class extends Io{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=nf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=vo("img");function c(){h(),nf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var sc=class extends Io{constructor(t){super(t)}load(t,e,i,s){let r=new In,o=new Oh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Do=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lo=class extends Do{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yl=new ge,sf=new D,rf=new D,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var of=new ge,lo=new D,xl=new D,Bh=class extends rc{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),lo.setFromMatrixPosition(t.matrixWorld),i.position.copy(lo),xl.copy(i.position),xl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(xl),i.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),of.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of)}},Dn=class extends Do{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},kh=class extends rc{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Do{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new kh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var iu="\\[\\]\\.:\\/",d_=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",f_="[^"+iu.replace("\\.","")+"]",p_=/((?:WC+[\/:])*)/.source.replace("WC",su),m_=/(WCOD+)?/.source.replace("WCOD",f_),g_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),x_=new RegExp("^"+p_+m_+g_+y_+"$"),__=["material","materials","bones","map"],zh=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d_,"")}static parseTrackName(t){let e=x_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);__.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=zh;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var af=new ge,oc=class{constructor(t,e,i=0,s=1/0){this.ray=new Hr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(t,e=!0,i=[]){return Gh(t,this,i,e),i.sort(cf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Gh(t[s],this,i,e);return i.sort(cf),i}};function cf(n,t){return n.distance-t.distance}function Gh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Gh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vh);var uc=class extends Vs{constructor(){super();let t=new se;t.deleteAttribute("uv");let e=new vt({side:Sn}),i=new vt,s=new Dn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Gt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Gt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Gt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Gt(t,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Gt(t,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Gt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Gt(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new Gt(t,Wr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Gt(t,Wr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let p=new Gt(t,Wr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let y=new Gt(t,Wr(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new Gt(t,Wr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new Gt(t,Wr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Wr(n){let t=new yn;return t.color.setScalar(n),t}function we(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ru=new Map;function Fe(n,t,e,i,s={}){if(ru.has(n))return ru.get(n);let r=document.createElement("canvas");r.width=t,r.height=e;let o=r.getContext("2d");i(o,t,e);let a=new Ti(r);return s.srgb!==!1&&(a.colorSpace=en),a.wrapS=a.wrapT=Xi,a.anisotropy=8,ru.set(n,a),a}function Ks(n,t,e,i=1){return"hsla("+n+","+t+"%,"+e+"%,"+i+")"}function Nf(n){return Fe("floor"+(n?"D":""),1024,1024,(t,e)=>{let i=we(n?11:7),s=4,r=e/s;t.fillStyle=n?"#5d564a":"#9c8a72",t.fillRect(0,0,e,e);for(let o=0;o<s;o++)for(let a=0;a<s;a++){let c=o*r+5,l=a*r+5,h=r-10,u=30+i()*12,f=n?40+i()*8:70+i()*9,d=t.createLinearGradient(c,l,c+h,l+h);d.addColorStop(0,Ks(u,n?14:38,f+4)),d.addColorStop(1,Ks(u,n?12:34,f-5)),t.fillStyle=d,t.beginPath(),t.roundRect(c,l,h,h,10),t.fill();for(let p=0;p<500;p++)t.fillStyle=Ks(u,30,f+(i()-.5)*22,.25),t.fillRect(c+i()*h,l+i()*h,2+i()*3,2+i()*3);t.strokeStyle="rgba(255,255,255,.22)",t.lineWidth=4,t.beginPath(),t.moveTo(c+6,l+h-6),t.lineTo(c+6,l+6),t.lineTo(c+h-6,l+6),t.stroke(),t.strokeStyle="rgba(0,0,0,.18)",t.beginPath(),t.moveTo(c+h-4,l+6),t.lineTo(c+h-4,l+h-4),t.lineTo(c+6,l+h-4),t.stroke()}if(n)for(let o=0;o<40;o++){let a=i()*e,c=i()*e,l=20+i()*90,h=t.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,o%3?"rgba(40,32,20,.45)":"rgba(70,90,40,.45)"),h.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=h,t.fillRect(a-l,c-l,l*2,l*2)}})}function Hf(n=0){return Fe("wood"+n,512,256,(t,e,i)=>{let s=we(3+n),r=[[26,40,40],[22,28,28],[32,42,56]][n];t.fillStyle=Ks(r[0],r[1],r[2]),t.fillRect(0,0,e,i);for(let o=0;o<140;o++){let a=s()*i;t.strokeStyle=Ks(r[0],r[1],r[2]+(s()-.55)*18,.5),t.lineWidth=1+s()*3,t.beginPath(),t.moveTo(0,a);for(let c=0;c<=e;c+=32)t.lineTo(c,a+Math.sin(c*.02+o)*3);t.stroke()}for(let o=0;o<4;o++){let a=s()*e,c=s()*i;t.fillStyle=Ks(r[0],r[1],r[2]-14,.6),t.beginPath(),t.ellipse(a,c,10,5,0,0,7),t.fill()}})}function Ff(){return Fe("stone",512,256,(n,t,e)=>{let i=we(5);n.fillStyle="#7d7468",n.fillRect(0,0,t,e);let s=4,r=e/s;for(let o=0;o<s;o++)for(let a=-(o%2*40);a<t;a+=80){let c=52+i()*14;n.fillStyle=Ks(30,10,c),n.beginPath(),n.roundRect(a+3,o*r+3,74,r-6,8),n.fill(),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(a+6,o*r+5,66,4)}})}function mi(n,t,e){return Fe(n,256,256,(i,s)=>{let r=we(9);i.fillStyle=t,i.fillRect(0,0,s,s);for(let o=0;o<3e3;o++){let a=(r()-.5)*e;i.fillStyle=a>0?"rgba(255,255,255,"+a+")":"rgba(0,0,0,"+-a+")",i.fillRect(r()*s,r()*s,2,2)}})}function Of(n,t){return Fe("stripe"+n+t,64,64,e=>{e.fillStyle=n,e.fillRect(0,0,64,64),e.fillStyle=t,e.fillRect(0,0,64,32)})}function js(){return Fe("glow",128,128,n=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)})}function Bf(){return Fe("blob",128,128,n=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(0,0,0,.75)"),t.addColorStop(.55,"rgba(0,0,0,.35)"),t.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)})}function kf(){return Fe("ray",64,256,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e);let s=n.createLinearGradient(0,0,t,0);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.5,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,1)"),n.globalCompositeOperation="destination-out",n.fillStyle=s,n.fillRect(0,0,t,e)})}function zf(n,t){return Fe("sky"+(n?"N":t?"O":"D"),64,512,(e,i,s)=>{let r=e.createLinearGradient(0,0,0,s);n?(r.addColorStop(0,"#0e1236"),r.addColorStop(.55,"#3a2a78"),r.addColorStop(1,"#8a5ab0")):t?(r.addColorStop(0,"#8d9aa6"),r.addColorStop(1,"#d4d6cf")):(r.addColorStop(0,"#5fa8e8"),r.addColorStop(.6,"#a9d6f5"),r.addColorStop(1,"#f2f7ea")),e.fillStyle=r,e.fillRect(0,0,i,s)})}function Gf(){return Fe("rug",1024,640,(n,t,e)=>{let i=we(2),s="#7a2632",r="#23354f",o="#c99a45",a="#e9d6ae";n.fillStyle=s,n.fillRect(0,0,t,e);let c=(l,h,u)=>{n.strokeStyle=h,n.lineWidth=u,n.strokeRect(l,l,t-l*2,e-l*2)};c(18,r,36),c(44,o,6),c(70,a,22),c(92,o,4);for(let l=90;l<t-80;l+=46)[26,e-26].forEach(h=>{n.fillStyle=o,n.beginPath(),n.moveTo(l,h-10),n.lineTo(l+10,h),n.lineTo(l,h+10),n.lineTo(l-10,h),n.fill()});n.save(),n.translate(t/2,e/2),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,230,170,0,0,7),n.fill(),n.strokeStyle=o,n.lineWidth=6,n.stroke();for(let l=0;l<12;l++)n.rotate(Math.PI/6),n.fillStyle=l%2?a:o,n.beginPath(),n.ellipse(120,0,70,22,0,0,7),n.fill();n.fillStyle=s,n.beginPath(),n.arc(0,0,50,0,7),n.fill(),n.fillStyle=o,n.beginPath(),n.arc(0,0,22,0,7),n.fill(),n.restore(),[[150,160],[t-150,160],[150,e-160],[t-150,e-160]].forEach(([l,h])=>{n.fillStyle=r,n.beginPath(),n.ellipse(l,h,60,44,0,0,7),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(l,h,24,16,0,0,7),n.fill()});for(let l=0;l<4e4;l++)n.fillStyle="rgba("+(i()>.5?"255,240,220":"0,0,0")+","+i()*.07+")",n.fillRect(i()*t,i()*e,2,2)})}function Vf(){return Fe("runner",128,512,n=>{n.fillStyle="#9a3d5c",n.fillRect(0,0,128,512),n.fillStyle="#e8c070",n.fillRect(8,0,6,512),n.fillRect(114,0,6,512);for(let t=20;t<512;t+=64)n.save(),n.translate(64,t+20),n.rotate(Math.PI/4),n.fillRect(-14,-14,28,28),n.restore()})}function ou(n){return Fe("leaf_"+n,256,512,(t,e,i)=>{let s={broad:["#1f6e34","#4fa83f","#9bd86a"],long:["#2a7a3a","#5bb04a","#a8e07a"],fern:["#2d7a33","#58ad45","#9ad46b"],heart:["#1f6a3a","#3f9c4a","#86cf6a"],monstera:["#16583a","#2f8a46","#6fc05a"],dry:["#6b4a22","#a8742e","#d9a650"],dead:["#5a4a2a","#7a6a3a","#a08a50"]}[n],r=c=>{t.beginPath(),t.moveTo(e/2,i-4),c==="long"?(t.bezierCurveTo(e*.95,i*.7,e*.75,i*.2,e/2,4),t.bezierCurveTo(e*.25,i*.2,e*.05,i*.7,e/2,i-4)):c==="heart"?(t.bezierCurveTo(e*.1,i*.95,-e*.1,i*.45,e/2,8),t.bezierCurveTo(e*1.1,i*.45,e*.9,i*.95,e/2,i-4)):(t.bezierCurveTo(e*1.08,i*.8,e*.98,i*.18,e/2,4),t.bezierCurveTo(e*.02,i*.18,-e*.08,i*.8,e/2,i-4))};if(n==="fern"){t.strokeStyle=s[0],t.lineWidth=6,t.beginPath(),t.moveTo(e/2,i),t.lineTo(e/2,6),t.stroke();for(let c=i-30;c>20;c-=22){let l=1-c/i,h=e*.46*Math.sin(Math.PI*(.15+l*.85));[-1,1].forEach(u=>{let f=t.createLinearGradient(e/2,c,e/2+u*h,c);f.addColorStop(0,s[0]),f.addColorStop(1,s[2]),t.fillStyle=f,t.beginPath(),t.moveTo(e/2,c),t.quadraticCurveTo(e/2+u*h*.5,c-26,e/2+u*h,c-18),t.quadraticCurveTo(e/2+u*h*.5,c+4,e/2,c+10),t.fill()})}return}r(n);let o=t.createLinearGradient(0,0,e,i);o.addColorStop(0,s[2]),o.addColorStop(.45,s[1]),o.addColorStop(1,s[0]),t.fillStyle=o,t.fill(),t.save(),t.clip();let a=t.createRadialGradient(e*.35,i*.35,10,e*.35,i*.35,i*.6);a.addColorStop(0,"rgba(255,255,220,.25)"),a.addColorStop(1,"rgba(0,0,0,.15)"),t.fillStyle=a,t.fillRect(0,0,e,i),t.strokeStyle="rgba(230,255,200,.55)",t.lineWidth=5,t.beginPath(),t.moveTo(e/2,i),t.quadraticCurveTo(e*.52,i/2,e/2,10),t.stroke(),t.lineWidth=2.2,t.strokeStyle="rgba(220,255,190,.35)";for(let c=i-50;c>40;c-=34)[-1,1].forEach(l=>{t.beginPath(),t.moveTo(e/2,c),t.quadraticCurveTo(e/2+l*e*.2,c-30,e/2+l*e*.45,c-60),t.stroke()});if(t.restore(),t.strokeStyle="rgba(10,40,10,.35)",t.lineWidth=3,r(n),t.stroke(),n==="monstera"){t.globalCompositeOperation="destination-out";for(let c=0;c<5;c++){let l=i*(.25+c*.13);[-1,1].forEach(h=>{t.beginPath(),t.moveTo(e/2+h*e*.16,l),t.quadraticCurveTo(e/2+h*e*.4,l-20,e/2+h*e*.62,l-46),t.lineWidth=12,t.stroke()})}t.globalCompositeOperation="source-over"}})}function au(n,t,e,i,s=2){return Fe(n,t,e,r=>{let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");i(a,t,e);let c=a.getImageData(0,0,t,e).data,l=r.createImageData(t,e),h=(u,f)=>c[((f+e)%e*t+(u+t)%t)*4]/255;for(let u=0;u<e;u++)for(let f=0;f<t;f++){let d=(h(f+1,u)-h(f-1,u))*s,p=(h(f,u+1)-h(f,u-1))*s,y=Math.hypot(d,p,1),m=(u*t+f)*4;l.data[m]=(-d/y*.5+.5)*255,l.data[m+1]=(p/y*.5+.5)*255,l.data[m+2]=(1/y*.5+.5)*255,l.data[m+3]=255}r.putImageData(l,0,0)},{srgb:!1})}function Wf(){return au("floorN",512,512,(n,t)=>{let e=we(77),i=4,s=t/i;n.fillStyle="#000",n.fillRect(0,0,t,t),n.filter="blur(3px)";for(let r=0;r<i;r++)for(let o=0;o<i;o++)n.fillStyle="#d0d0d0",n.beginPath(),n.roundRect(r*s+3,o*s+3,s-6,s-6,6),n.fill();n.filter="none";for(let r=0;r<2500;r++)n.fillStyle="rgba("+(e()>.5?"255,255,255":"0,0,0")+",.12)",n.fillRect(e()*t,e()*t,2,2)},3)}function Xf(){return au("woodN",256,128,(n,t,e)=>{let i=we(4);n.fillStyle="#808080",n.fillRect(0,0,t,e);for(let s=0;s<70;s++){let r=i()*e;n.strokeStyle="rgba("+(i()>.5?"255,255,255":"0,0,0")+",.35)",n.lineWidth=1+i()*2,n.beginPath(),n.moveTo(0,r);for(let o=0;o<=t;o+=16)n.lineTo(o,r+Math.sin(o*.04+s)*2);n.stroke()}},2)}function Yf(){return au("stoneN",512,256,(n,t,e)=>{n.fillStyle="#000",n.fillRect(0,0,t,e),n.filter="blur(4px)";let i=4,s=e/i;for(let r=0;r<i;r++)for(let o=-(r%2*40);o<t;o+=80)n.fillStyle="#ddd",n.beginPath(),n.roundRect(o+4,r*s+4,72,s-8,10),n.fill()},3)}var yc={};B0(yc,{M:()=>$,armchair:()=>fu,at:()=>at,bake:()=>Ki,basket:()=>gu,beam:()=>hu,bed:()=>_u,box:()=>Ln,bush:()=>vu,cat:()=>gc,crystals:()=>xu,curtain:()=>Mu,flowerHead:()=>Qs,flowering:()=>uu,fountain:()=>yu,group:()=>$f,junk:()=>Eu,lantern:()=>pc,leaf:()=>ke,leafMat:()=>Jf,mat:()=>Tt,mesh:()=>N,plant:()=>Ss,pot:()=>Ts,potted:()=>Qi,rbox:()=>Me,shelves:()=>du,sofa:()=>pu,stove:()=>mu,succulent:()=>Kf,sway:()=>ji,table:()=>fc,trail:()=>Fo,wateringCan:()=>mc,witch:()=>b_});var Ho=new D;function jn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ho.copy(t),Ho[i]=0,Ho.normalize();let l=.5*o/(o+a),h=1-Ho.angleTo(n)/c;return Math.sign(Ho[e])===1?h*l:a/(o+a)+l+l*(1-h)}var hn=class extends se{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,c=new D,l=new D(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new D,y=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),f[g+0]=jn(p,c,"z","y",r,i),f[g+1]=1-jn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[g+0]=1-jn(p,c,"z","y",r,i),f[g+1]=1-jn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[g+0]=1-jn(p,c,"x","z",r,t),f[g+1]=jn(p,c,"z","x",r,i);break;case 3:p.set(0,-1,0),f[g+0]=1-jn(p,c,"x","z",r,t),f[g+1]=1-jn(p,c,"z","x",r,i);break;case 4:p.set(0,0,1),f[g+0]=1-jn(p,c,"x","y",r,t),f[g+1]=1-jn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[g+0]=jn(p,c,"x","y",r,t),f[g+1]=1-jn(p,c,"y","x",r,e);break}}};function Zf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Re,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=qf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let p=qf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function qf(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ke(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);a.setComponent(f+u,p,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Ki(n){n.updateMatrixWorld(!0);let t=new ge().copy(n.matrixWorld).invert(),e=new Map,i=[],s=o=>{o.children.forEach(a=>{if(!a.userData.noBake){if(a.isMesh&&!a.userData.tap&&!a.isSkinnedMesh){let c=a.material.uuid;e.has(c)||e.set(c,{m:a.material,depth:a.customDepthMaterial,cast:a.castShadow,recv:a.receiveShadow,geos:[]});let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();if(["uv1","uv2"].forEach(h=>l.deleteAttribute(h)),l.applyMatrix4(new ge().multiplyMatrices(t,a.matrixWorld)),!l.attributes.uv)return;e.get(c).geos.push(l),i.push(a)}s(a)}})};if(s(n),i.length<2)return n;i.forEach(o=>{let a=o.children.slice();o.parent.remove(o),a.forEach(c=>{c.isMesh})});let r=o=>{o.children.slice().forEach(a=>{r(a),a.type==="Group"&&a.children.length===0&&!a.userData.tap&&!a.userData.sway&&o.remove(a)})};return r(n),e.forEach(o=>{if(!o.geos.length)return;let a=Zf(o.geos,!1);if(!a)return;let c=new Gt(a,o.m);c.castShadow=o.cast,c.receiveShadow=o.recv,o.depth&&(c.customDepthMaterial=o.depth),n.add(c)}),n}var Qn=(n,t,e)=>new D(n,t,e),cu=new Map;function Tt(n,t){return cu.has(n)||cu.set(n,t()),cu.get(n)}var $={std:(n,t=.6,e=0)=>Tt("s"+n+t+e,()=>new vt({color:n,roughness:t,metalness:e})),wood:(n=0,t="#ffffff")=>Tt("w"+n+t,()=>new vt({map:Hf(n),normalMap:Xf(),normalScale:new ht(.6,.6),color:t,roughness:.7})),fabric:n=>Tt("f"+n,()=>new ee({color:n,roughness:.85,sheen:1,sheenRoughness:.5,sheenColor:new kt(n).lerp(new kt("#ffffff"),.5)})),terracotta:(n="#c8643a")=>Tt("tc"+n,()=>new vt({color:n,map:mi("tcn","#ffffff",.18),roughness:.85})),glaze:n=>Tt("gl"+n,()=>new ee({color:n,roughness:.25,clearcoat:.8,clearcoatRoughness:.2})),metal:(n,t=.35)=>Tt("m"+n+t,()=>new vt({color:n,roughness:t,metalness:.85})),glow:(n,t=2)=>Tt("e"+n+t,()=>new vt({color:n,emissive:n,emissiveIntensity:t,roughness:.4}))};function N(n,t,{cast:e=!0,recv:i=!0}={}){let s=new Gt(n,t);return s.castShadow=e,s.receiveShadow=i,s}function Me(n,t,e,i,s){return N(new hn(n,t,e,3,Math.min(i,n/2,t/2,e/2)),s)}function Ln(n,t,e,i){return N(new se(n,t,e),i)}function at(n,t,e,i,s=0,r=0,o=0){return n.position.set(t,e,i),n.rotation.set(s,r,o),n}function $f(...n){let t=new nt;return n.forEach(e=>e&&t.add(e)),t}function hu(n,t,e,i){let s=t.clone().sub(n),r=Ln(e,e,s.length(),i);return r.position.copy(n).addScaledVector(s,.5),r.lookAt(t),r}var lu=new Map;function v_(n,t){let e=n.toFixed(2)+"_"+t.toFixed(2);if(lu.has(e))return lu.get(e);let i=new ye(1,1,4,10);i.translate(0,.5,0);let s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r);s.setZ(r,n*a*a-t*o*o)}return i.computeVertexNormals(),lu.set(e,i),i}function Jf(n,t="#ffffff"){return Tt("leaf"+n+t,()=>new vt({map:ou(n),color:t,alphaTest:.45,side:$t,roughness:.55}))}function M_(n){return Tt("ld"+n,()=>new vs({depthPacking:Gr,map:ou(n),alphaTest:.45}))}function ke(n,t,e,i=.3,s=.25,r){let o=new Gt(v_(Math.round(i*20)/20,Math.round(s*20)/20),Jf(n,r));return o.scale.set(e,t,t),o.castShadow=!0,o.receiveShadow=!0,o.customDepthMaterial=M_(n),o}var ji=[];function Ss(n,t){let{n:e=7,len:i=.45,w:s=.22,kind:r="broad",spread:o=.75,bend:a=.35,cup:c=.3,tint:l,up:h=0}=n,u=new nt;for(let f=0;f<e;f++){let d=new nt;d.rotation.y=f*2.39996+t()*.4,d.position.y=h*t();let p=ke(r,i*(.75+t()*.45),s*(.8+t()*.4),a+(t()-.5)*.2,c,l);p.rotation.x=o*(.55+t()*.6),d.add(p),u.add(d)}return u.userData.isPlant=!0,Ki(u),u.userData.sway={amp:.04+t()*.03,ph:t()*6,sp:.8+t()*.6},ji.push(u),u}function Qs(n,t){let e=new nt,i=$.std(n,.5),s=new Rt(1,10,8);for(let o=0;o<6;o++){let a=new Gt(s,i);a.scale.set(t*.32,t*.1,t*.55);let c=o/6*Math.PI*2;a.position.set(Math.sin(c)*t*.45,0,Math.cos(c)*t*.45),a.rotation.y=c,a.rotation.x=-.25,a.castShadow=!0,e.add(a)}let r=new Gt(s,$.std("#ffd34a",.6));return r.scale.set(t*.25,t*.15,t*.25),e.add(r),Ki(e)}function uu(n,t,e=1){let i=Ss({n:6,len:.32*e,w:.16*e,kind:"long",spread:.9,bend:.2},t);for(let s=0;s<4;s++){let r=Qs(n,.11*e),o=s*1.7+t();r.position.set(Math.sin(o)*.12*e,(.26+t()*.14)*e,Math.cos(o)*.12*e),r.rotation.set(Math.cos(o)*.5,0,-Math.sin(o)*.5),i.add(r)}return i}function Kf(n,t=1){let e=new nt,i=$.std("#7fb88a",.5),s=new Rt(1,8,6);for(let r=0;r<3;r++)for(let o=0;o<6+r*2;o++){let a=new Gt(s,i),c=o/(6+r*2)*Math.PI*2+r;a.scale.set(.035*t,.03*t,.09*t*(1-r*.25)),a.position.set(Math.sin(c)*(.07-r*.02)*t,(.02+r*.025)*t,Math.cos(c)*(.07-r*.02)*t),a.rotation.y=c,a.rotation.x=-.6+r*.3,a.castShadow=!0,e.add(a)}return e}var E_=(()=>{let n=[[0,0],[.17,0],[.21,.06],[.25,.3],[.29,.31],[.3,.38],[.27,.39],[.255,.35],[0,.35]].map(([t,e])=>new ht(t,e));return new nn(n,28)})();function Ts(n,t=0){let e=[$.terracotta(),$.terracotta("#d98a5a"),$.glaze("#3d7fa8"),$.glaze("#e8dcc4"),$.glaze("#7a4a9a")],i=new nt,s=N(E_,e[t%e.length]);s.scale.setScalar(n),i.add(s);let r=N(new Te(.255*n,20),$.std("#3a2414",.95));return r.rotation.x=-Math.PI/2,r.position.y=.33*n,i.add(r),i.userData.top=.33*n,i}function Qi(n,t,e,i){let s=Ts(t,i??Math.floor(e()*5)),r;return n==="fern"?r=Ss({n:9,len:.6*t,w:.3*t,kind:"fern",spread:1.05,bend:.5,cup:.05},e):n==="tall"?r=Ss({n:8,len:.75*t,w:.2*t,kind:"long",spread:.35,bend:.25,cup:.25},e):n==="heart"?r=Ss({n:10,len:.3*t,w:.26*t,kind:"heart",spread:1.1,bend:.3,cup:.3,up:.05},e):n==="succ"?r=Kf(e,t*1.2):n.startsWith("#")?r=uu(n,e,t*.95):r=Ss({n:7,len:.45*t,w:.28*t,kind:"broad",spread:.7,bend:.35},e),r.position.y=s.userData.top,s.add(r),s.userData.tap="pot",s}function du(n,t,e,i){let s=new nt,r=$.wood(0);[[-n/2,-.25],[n/2,-.25],[-n/2,.25],[n/2,.25]].forEach(([a,c],l)=>{let h=Ln(.08,t,.08,r);h.position.set(a,t/2,c),e&&l===1&&(h.rotation.z=.35,h.position.x-=.3,h.position.y-=.2),s.add(h)});for(let a=0;a<3;a++){let c=.35+a*(t-.5)/2,l=Me(n+.1,.06,.6,.02,r);l.position.set(0,c,0),e&&a===1&&(l.rotation.z=-.28,l.position.y-=.25),e&&a===2&&(l.rotation.z=.5,l.position.set(n*.25,.25,.5)),s.add(l)}return s.userData.tap="shelf",s.userData.tiers=[0,1,2].map(a=>.38+a*(t-.5)/2),s}function fc(n,t,e,i=0){let s=new nt,r=$.wood(i);return s.add(at(Me(n,.08,t,.03,r),0,e,0)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([o,a])=>s.add(at(Ln(.07,e,.07,r),o*(n/2-.08),e/2,a*(t/2-.08)))),s.add(at(Ln(n-.15,.04,t-.15,r),0,e*.3,0)),s.userData.tap="table",s.userData.top=e+.04,s}function fu(n){let t=new nt,e=$.fabric(n);return t.add(at(Me(1.1,.3,.9,.12,e),0,.35,0)),t.add(at(Me(1.1,.75,.25,.12,e),0,.75,-.35,-.12)),t.add(at(Me(.22,.5,.9,.1,e),-.55,.55,0)),t.add(at(Me(.22,.5,.9,.1,e),.55,.55,0)),t.add(at(Me(.85,.14,.7,.07,$.fabric("#f2e6c8")),0,.55,.05)),[[-.45,-.35],[.45,-.35],[-.45,.35],[.45,.35]].forEach(([i,s])=>t.add(at(N(new xt(.04,.03,.2,8),$.wood(1)),i,.1,s))),t.userData.tap="chair",t}function pu(n,t){let e=new nt,i=$.fabric(n);return e.add(at(Me(2,.32,.95,.14,i),0,.36,0)),e.add(at(Me(2,.7,.28,.14,i),0,.78,-.36,-.1)),e.add(at(Me(.25,.55,.95,.12,i),-1,.6,0)),e.add(at(Me(.25,.55,.95,.12,i),1,.6,0)),t.forEach((s,r)=>e.add(at(Me(.42,.4,.14,.07,$.fabric(s)),-.45+r*.9,.78,-.12,-.2,0,(r?-1:1)*.15))),e.userData.tap="chair",e}function mu(){let n=new nt,t=$.metal("#2b2a2e",.5);n.add(at(N(new xt(.42,.46,1,24),t),0,.6,0)),n.add(at(N(new xt(.48,.48,.08,24),t),0,1.12,0)),n.add(at(N(new xt(.1,.1,3.2,12),t),0,2.7,0)),[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(([s,r])=>n.add(at(N(new xt(.05,.03,.12,8),t),s,.06,r)));let e=N(new Te(.2,20),$.glow("#ff8a2a",3));e.position.set(0,.6,.425),n.add(e);let i=N(new fe(.21,.025,8,24),$.metal("#c8a050",.3));return i.position.set(0,.6,.43),n.add(i),n.userData.tap="stove",n.userData.fire=e,n}function pc(n,t){let e=new nt,i=$.metal("#c89a3a",.3);e.add(at(N(new xt(.004,.004,1.2,4),$.metal("#3a3030")),0,-.6,0)),e.add(at(N(new je(.2,.16,6),i),0,-1.25,0)),e.add(at(N(new xt(.15,.15,.32,6),$.glow(n,2.4)),0,-1.5,0)),[0,1,2,3,4,5].forEach(r=>{let o=r/6*Math.PI*2+Math.PI/6;e.add(at(Ln(.02,.34,.02,i),Math.sin(o)*.155,-1.5,Math.cos(o)*.155))}),e.add(at(N(new xt(.18,.18,.04,6),i),0,-1.68,0));let s=new Ms(new Zi({map:js(),color:n,transparent:!0,opacity:.55*t,depthWrite:!1,blending:ui}));return s.scale.setScalar(1.1),s.position.y=-1.5,e.add(s),e.userData.tap="lantern",e.userData.swing=!0,e}function gu(n,t){let e=new nt;[0,1,2].forEach(r=>{let o=r/3*Math.PI*2,a=hu(Qn(0,0,0),Qn(Math.sin(o)*.3,-.9,Math.cos(o)*.3),.012,$.metal("#5a4a3a"));e.add(a)});let i=N(new Rt(.34,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),$.wood(2));i.position.y=-.9,e.add(i);let s=Ss({n:10,len:.6,w:.22,kind:"heart",spread:1.9,bend:.6,cup:.2},n);s.position.y=-.92,e.add(s);for(let r=0;r<5;r++){let o=r*1.3,a=Fo(.5+n()*.5,n);a.position.set(Math.sin(o)*.3,-1,Math.cos(o)*.3),e.add(a)}if(t)for(let r=0;r<5;r++){let o=Qs(t,.12),a=r*1.25;o.position.set(Math.sin(a)*.22,-.82,Math.cos(a)*.22),e.add(o)}return e.userData.tap="basket",e.userData.swing=!0,e}function Fo(n,t){let e=new nt,i=Math.round(n/.09);for(let s=0;s<i;s++){let r=ke("heart",.13,.11,.2,.2);r.position.set((t()-.5)*.05,-s*.09,0),r.rotation.set(Math.PI+(t()-.5)*.8,t()*6,(t()-.5)*.6),e.add(r)}return Ki(e)}function yu(n){let t=new nt,e=$.std(n?"#cfd6ee":"#c9bfae",.8),i=[[0,0],[1.05,0],[1.1,.08],[1.12,.38],[1,.42],[.95,.12],[0,.12]].map(([l,h])=>new ht(l,h));t.add(N(new nn(i,40),e)),t.add(at(N(new xt(.14,.2,1,16),e),0,.6,0));let s=[[0,0],[.5,.02],[.55,.12],[.5,.15],[.45,.06],[0,.06]].map(([l,h])=>new ht(l,h));t.add(at(N(new nn(s,32),e),0,1.08,0));let r=new ee({color:n?"#7a9cff":"#5fb0d8",roughness:.05,metalness:0,transmission:0,transparent:!0,opacity:.85,clearcoat:1,emissive:n?"#4a5cff":"#000000",emissiveIntensity:n?.8:0}),o=N(new Te(.97,40),r,{cast:!1});o.rotation.x=-Math.PI/2,o.position.y=.32,t.add(o);let a=N(new Te(.46,24),r,{cast:!1});a.rotation.x=-Math.PI/2,a.position.y=1.18,t.add(a);let c=N(new xt(.02,.05,.35,8),new vt({color:"#dff4ff",transparent:!0,opacity:.7,emissive:n?"#8aa0ff":"#000",emissiveIntensity:1}),{cast:!1});if(c.position.y=1.35,t.add(c),n){let l=new Ms(new Zi({map:js(),color:"#8aa0ff",transparent:!0,opacity:.6,depthWrite:!1,blending:ui}));l.scale.setScalar(3),l.position.y=.8,t.add(l)}return t.userData.tap="fountain",t.userData.jet=c,t}function xu(n){let t=new nt,e=["#b28bff","#7ad4ff","#ff8ad8"];for(let s=0;s<7;s++){let r=e[s%3],o=Tt("cr"+r,()=>new ee({color:r,emissive:r,emissiveIntensity:.6,roughness:.08,metalness:.1,clearcoat:1,flatShading:!0})),a=.35+n()*.6,c=N(new je(.09+n()*.06,a,6),o);c.position.set((n()-.5)*.5,a/2-.02,(n()-.5)*.4),c.rotation.set((n()-.5)*.6,n()*3,(n()-.5)*.6),t.add(c)}let i=new Ms(new Zi({map:js(),color:"#b28bff",transparent:!0,opacity:.45,depthWrite:!1,blending:ui}));return i.scale.setScalar(1.6),i.position.y=.35,t.add(i),t.add(at(N(new Ys(.28,0),$.std("#8a8478",.9)),0,.05,0,0,0,0)),t.children[t.children.length-1].scale.y=.4,t.userData.tap="crystal",t}function _u(n,t,e){let i=new nt;i.add(at(Me(n,.45,.8,.06,$.wood(1)),0,.22,0));let s=Ln(n-.12,.05,.68,$.std("#3a2414",.95));s.position.y=.44,i.add(s);for(let r=0;r<Math.round(n*3);r++){let o=uu(e[r%e.length],t,1.1);o.position.set(-n/2+.2+r*(n-.4)/Math.max(1,Math.round(n*3)-1),.46,(t()-.5)*.35),i.add(o)}return i.userData.tap="plant",i}function vu(n,t,e){let i=Ss({n:16,len:.9*t,w:.42*t,kind:"monstera",spread:.9,bend:.45,cup:.3},n);if(e)for(let s=0;s<8;s++){let r=Qs(e,.14*t),o=s*.8;r.position.set(Math.sin(o)*.45*t,(.5+n()*.3)*t,Math.cos(o)*.45*t),i.add(r)}return i.userData.tap="plant",i}function mc(){let n=new nt,t=$.metal("#b8763a",.3);return n.add(at(N(new xt(.11,.12,.2,18),t),0,.1,0)),n.add(at(N(new xt(.015,.025,.28,8),t),.18,.18,0,0,0,-.9)),n.add(at(N(new fe(.08,.012,6,16,Math.PI),t),-.02,.2,0,0,0,0)),n.userData.tap="can",n}function Mu(n,t){let e=new ye(1.1,t,24,6),i=e.attributes.position;for(let o=0;o<i.count;o++){let a=i.getX(o),c=i.getY(o),l=1-.55*Math.exp(-Math.pow((c+t*.15)/(t*.12),2));i.setX(o,a*l),i.setZ(o,Math.sin(a*14)*.06)}e.computeVertexNormals();let s=N(e,Tt("cur"+n,()=>new ee({color:n,roughness:.7,sheen:1,sheenColor:"#ff9ad8",side:$t}))),r=$f(s);return s.position.y=-t/2,r.add(at(N(new xt(.03,.03,1.4,8),$.metal("#c89a3a")),0,0,0,0,0,Math.PI/2)),r.userData.tap="plant",r}function b_(){let n=new nt,t=Tt("skin",()=>new ee({color:"#f6c4a2",roughness:.55,sheen:.6,sheenColor:"#ff9a7a"})),e=Tt("hair",()=>new ee({color:"#d9541e",roughness:.45,sheen:1,sheenColor:"#ffb070"})),i=$.fabric("#5b3a8a"),s=$.fabric("#6f9a44"),r=$.fabric("#3e3b46"),o=$.fabric("#5a2fa0"),a=[[0,.98],[.17,.98],[.21,.86],[.33,.55],[.44,.34],[.45,.31],[0,.31]].map(([L,S])=>new ht(L,S));n.add(N(new nn(a,32),i));let c=new nn(a.slice(1,6).map(L=>new ht(L.x*1.03+.004,L.y)),16,-.75,1.5),l=N(c,r);n.add(l),n.add(at(N(new fe(.445,.018,6,40),$.fabric("#b98cff")),0,.325,0,Math.PI/2));let h=[];[-1,1].forEach(L=>{let S=new nt;S.position.set(L*.11,.34,0),S.add(at(N(new xt(.055,.05,.3,12),Tt("stock",()=>{let I=Of("#f4ecff","#6a3fb0").clone();return I.repeat.set(1,4),I.needsUpdate=!0,new vt({map:I,roughness:.8})})),0,-.15,0)),S.add(at(Me(.13,.1,.22,.04,$.std("#4a2a1a",.5)),0,-.3,.04)),n.add(S),h.push(S)}),n.add(at(N(new wi(.17,.18,6,16),s),0,1.08,0)),n.children[n.children.length-1].scale.set(1,1,.82),n.add(at(Me(.22,.2,.05,.02,r),0,1.04,.13));let u=[];[-1,1].forEach(L=>{let S=new nt;S.position.set(L*.2,1.2,0),S.rotation.z=L*.25,S.add(at(N(new wi(.055,.26,4,10),s),0,-.16,0)),S.add(at(N(new Rt(.06,12,10),t),0,-.34,0)),n.add(S),u.push(S)});let f=mc();f.scale.setScalar(.9),f.position.set(.02,-.5,.04),u[0].add(f),f.userData.tap=void 0,n.add(at(N(new xt(.06,.07,.1,12),t),0,1.33,0));let d=new nt;d.position.set(0,1.62,0),n.add(d);let p=N(new Rt(.3,32,24),t);p.scale.set(1,.96,.94),d.add(p);let y=new nt;d.add(y),[-1,1].forEach(L=>{let S=new nt;S.position.set(L*.105,.02,.245);let I=N(new Rt(.068,20,16),$.std("#ffffff",.3));I.scale.set(1,1.15,.5),S.add(I),S.add(at(N(new Rt(.046,16,12),$.std("#3fa860",.25)),0,-.005,.022)),S.children[1].scale.set(1,1.1,.5),S.add(at(N(new Rt(.024,12,10),$.std("#10200f",.2)),0,-.005,.038)),S.children[2].scale.z=.4,S.add(at(N(new Rt(.012,8,6),$.glow("#ffffff",1.5)),.016,.02,.045)),S.add(at(N(new wi(.012,.07,4,8),$.std("#a8401a",.6)),0,.105,.02,0,0,Math.PI/2+L*.15)),y.add(S)}),d.add(at(N(new Rt(.026,10,8),t),0,-.05,.285)),d.add(at(N(new fe(.05,.012,8,16,Math.PI),$.std("#a8343a",.5)),0,-.105,.262,0,0,Math.PI)),[-1,1].forEach(L=>{let S=N(new Te(.05,16),Tt("blush",()=>new yn({color:"#ff7a8a",transparent:!0,opacity:.35,depthWrite:!1})),{cast:!1});S.position.set(L*.175,-.07,.235),S.rotation.y=L*.6,d.add(S)});let m=N(new Rt(.33,24,18),e);m.position.set(0,.03,-.07),m.scale.set(1.04,1.02,.95),d.add(m);for(let L=0;L<5;L++){let S=N(new Rt(.11,14,10),e);S.position.set(-.2+L*.1,.19-Math.abs(L-2)*.02,.2),S.scale.set(1,.6,.6),S.rotation.z=(L-2)*.3,d.add(S)}[-1,1].forEach(L=>{for(let S=0;S<3;S++){let I=N(new wi(.075-S*.012,.22,4,10),e);I.position.set(L*(.27-S*.02),-.2-S*.15,-.04-S*.04),I.rotation.z=L*(.15+S*.1),d.add(I)}}),d.add(at(N(new wi(.2,.35,6,12),e),0,-.32,-.18,.2)),d.children[d.children.length-1].scale.z=.6;let g=new nt;g.position.set(0,.22,-.02),g.rotation.z=.12,d.add(g),g.add(N(new xt(.56,.58,.03,40),o));let x=new nn([[.28,0],[.24,.15],[.16,.4],[.07,.62],[0,.8]].map(([L,S])=>new ht(L,S)),28),_=x.attributes.position;for(let L=0;L<_.count;L++){let S=_.getY(L);_.setX(L,_.getX(L)-.32*Math.pow(S/.8,2.4)),_.setY(L,S-.08*Math.pow(S/.8,3))}x.computeVertexNormals();let v=N(x,o);return v.position.y=.01,g.add(v),g.add(at(N(new xt(.275,.285,.08,28),$.fabric("#5a3a22")),0,.055,0)),g.add(at(Me(.1,.08,.03,.01,$.metal("#e8c050",.25)),0,.055,.28)),n.traverse(L=>{L.isMesh&&(L.receiveShadow=!1)}),n.userData={tap:"witch",legs:h,arms:u,head:d,eyes:y,hat:g},n}function gc(){let n=new nt,t=Tt("fur",()=>new ee({color:"#1e1b22",roughness:.6,sheen:1,sheenColor:"#6a5a8a"})),e=N(new Rt(.2,20,16),t);e.scale.set(.9,1.05,1.1),e.position.y=.2,n.add(e);let i=new nt;i.position.set(0,.47,.06),n.add(i),i.add(N(new Rt(.15,20,16),t)),[-1,1].forEach(r=>{i.add(at(N(new je(.06,.13,8),t),r*.08,.13,-.01,0,0,-r*.3));let o=N(new Rt(.035,12,10),$.glow("#f6d040",.8));o.position.set(r*.055,.02,.125),o.scale.z=.5,i.add(o);let a=N(new Rt(.016,8,8),$.std("#000",.2));a.scale.set(.5,1.4,.5),a.position.set(r*.055,.02,.145),i.add(a)}),i.add(at(N(new Rt(.015,8,8),$.std("#ff8aa8",.4)),0,-.03,.148));let s=N(new Zs(new ln([Qn(0,.08,-.2),Qn(.15,.05,-.3),Qn(.3,.2,-.2),Qn(.3,.4,-.12)]),20,.035,8),t);return n.add(s),[-1,1].forEach(r=>n.add(at(N(new Rt(.05,10,8),t),r*.08,.03,.16))),n.userData={tap:"cat",head:i},n}function Eu(n,t){let e=new nt;if(n==="crate"){let i=new nt,s=$.wood(1,"#b8a890");for(let r=0;r<3;r++)i.add(at(Ln(.7,.16,.06,s),0,.12+r*.2,.32));for(let r=0;r<3;r++)i.add(at(Ln(.7,.16,.06,s),0,.12+r*.2,-.32));i.add(at(Ln(.06,.6,.7,s),.35,.3,0)),i.add(at(Ln(.06,.6,.7,s),-.35,.3,0,0,0,.15)),i.add(at(Ln(.7,.05,.7,s),0,.03,0)),i.rotation.y=t()*3,e.add(i),e.add(at(Ln(.6,.05,.14,s),.5,.03,.3,0,.8,0))}else if(n==="plank"){let i=$.wood(1,"#b0a088");e.add(at(Ln(1.6,.06,.2,i),0,.12,0,0,t()*3,.12)),e.add(at(Ln(1.1,.06,.18,i),.2,.03,.3,0,t()*3,0))}else if(n==="leaves"||n==="soil"){let i=n==="leaves"?18:6;for(let s=0;s<i;s++)if(n==="leaves"){let r=ke(s%2?"dry":"dead",.22,.12,.1,.25);r.position.set((t()-.5)*.9,.02+t()*.05,(t()-.5)*.6),r.rotation.set(-Math.PI/2+(t()-.5)*.6,0,t()*6),e.add(r)}else{let r=N(new fi(.12+t()*.1,1),$.std("#5a3a20",.95));r.scale.y=.4,r.position.set((t()-.5)*.7,.02,(t()-.5)*.5),e.add(r)}}else if(n==="puddle"){let i=N(new Te(.6,32),Tt("puddle",()=>new ee({color:"#4a5a60",roughness:.05,metalness:.3,clearcoat:1,transparent:!0,opacity:.8})),{cast:!1});i.rotation.x=-Math.PI/2,i.scale.set(1,.6,1),i.position.y=.012,e.add(i)}else if(n==="deadpot"){let i=Ts(.9,0);i.rotation.z=1.4,i.position.y=.17,e.add(i);for(let s=0;s<3;s++)e.add(hu(Qn(.3,.12,0),Qn(.75+t()*.3,.1+t()*.3,(t()-.5)*.4),.025,$.std("#6b5030",.9)))}else if(n==="bucket"){let i=N(new xt(.2,.15,.34,18,1,!0),Tt("bucket",()=>new vt({color:"#8a96a0",metalness:.7,roughness:.45,side:$t})));i.rotation.z=Math.PI/2,i.position.y=.19,e.add(i)}else if(n==="shards")for(let i=0;i<5;i++){let s=N(new nc(.09+t()*.06),$.terracotta());s.position.set((t()-.5)*.6,.04,(t()-.5)*.4),s.rotation.set(t()*3,t()*3,t()*3),e.add(s)}else if(n==="weeds")for(let i=0;i<7;i++){let s=ke("long",.4+t()*.3,.08,.5,.1,"#c8d890");s.position.set((t()-.5)*.3,0,(t()-.5)*.3),s.rotation.set(.3+t()*.4,t()*6,0,"YXZ"),e.add(s)}else if(n==="web"){let i=[];for(let r=0;r<=4;r++){let o=r/4*Math.PI/2;i.push(Qn(0,0,0),Qn(Math.cos(o)*.9,-Math.sin(o)*.9,0))}for(let r=.3;r<1.05;r+=.22)for(let o=0;o<4;o++){let a=o/4*Math.PI/2,c=(o+1)/4*Math.PI/2;i.push(Qn(Math.cos(a)*.9*r,-Math.sin(a)*.9*r,0),Qn(Math.cos(c)*.9*r*.97,-Math.sin(c)*.9*r*.97,0))}e.add(new Ja(new Re().setFromPoints(i),new To({color:"#f0f0ff",transparent:!0,opacity:.7}))),e.add(at(N(new Rt(.05,10,8),$.std("#1a1018",.4)),.9*.35,-.9*.4,.02))}return e.userData.tap="junk",e}var ti=(n,t,e)=>new D(n,t,e);function bu(n,t,e,i,s=.4){let r=new ln(n),o=24,a=8,c=[],l=[],h=[],u=ti(0,1,0);for(let p=0;p<=o;p++){let y=p/o,m=r.getPointAt(y),g=r.getTangentAt(y),x=ti(m.x,0,m.z);x.lengthSq()<1e-6&&x.set(0,0,1),x.normalize();let _=new D().crossVectors(g,x).normalize(),v=new D().crossVectors(_,g).normalize(),L=t+(e-t)*Math.pow(y,.8)+0;for(let S=0;S<=a;S++){let I=S/a*Math.PI*2,k=Math.cos(I),rt=Math.sin(I),M=m.clone().addScaledVector(_,k*L).addScaledVector(v,rt*L*s);c.push(M.x,M.y,M.z)}}for(let p=0;p<o;p++)for(let y=0;y<a;y++){let m=p*(a+1)+y,g=m+a+1;h.push(m,g,m+1,g,g+1,m+1)}let f=new Re;f.setAttribute("position",new Qt(c,3)),f.setIndex(h),f.computeVertexNormals();let d=[];for(let p=0;p<=o;p++)for(let y=0;y<=a;y++)d.push(y/a,p/o);return f.setAttribute("uv",new Qt(d,2)),N(f,i)}function Su(n,t,e){return N(new wi(n,t,6,12),e)}function jf(){let n=new nt,t=Tt("skin2",()=>new ee({color:"#f7c3a0",roughness:.5,sheen:.8,sheenRoughness:.6,sheenColor:"#ff9070"})),e=Tt("hairA",()=>new ee({color:"#b8441a",roughness:.42,sheen:1,sheenRoughness:.35,sheenColor:"#ffb070",side:$t})),i=Tt("hairB",()=>new ee({color:"#d9622a",roughness:.42,sheen:1,sheenRoughness:.35,sheenColor:"#ffc890",side:$t})),s=Tt("hairC",()=>new ee({color:"#8e3012",roughness:.5,sheen:.8,sheenColor:"#ff9a60",side:$t})),r=$.fabric("#5e6a3c"),o=$.fabric("#4b5530"),a=$.fabric("#36363d"),c=$.fabric("#46464e"),l=Tt("leather",()=>new vt({color:"#6b3f22",roughness:.55})),h=$.metal("#e0b44c",.25),u=Tt("hatV",()=>new ee({color:"#5b2aa6",roughness:.7,sheen:1,sheenRoughness:.4,sheenColor:"#b48cff",side:$t})),f=[[0,.3],[.3,.3],[.3,.32],[.29,.45],[.22,.7],[.16,.9],[.135,.99],[0,.99]].map(([dt,yt])=>new ht(dt,yt)),d=(dt,yt)=>{let Pt=dt.attributes.position;for(let _t=0;_t<Pt.count;_t++){let Xt=Pt.getX(_t),Ut=Pt.getY(_t),P=Pt.getZ(_t),b=Math.atan2(Xt,P),X=1+yt*Math.sin(b*9)*Math.max(0,(.99-Ut)/.71);Pt.setX(_t,Xt*X),Pt.setZ(_t,P*X*.85)}return dt.computeVertexNormals(),dt};n.add(N(d(new nn(f,48),.05),a));let p=f.slice(2,6).map(dt=>new ht(dt.x*1.03+.003,dt.y));n.add(N(d(new nn(p,20,-.8,1.6),.03),c)),n.add(at(Me(.13,.1,.03,.01,c),.05,.68,.235,-.28)),n.add(at(N(new fe(.14,.017,8,32),l),0,.985,0,Math.PI/2)),n.children[n.children.length-1].scale.set(1,.78,1),n.add(at(Me(.035,.035,.012,.004,h),0,.985,.112)),n.add(at(Me(.07,.09,.05,.015,l),.13,.92,.05,0,.5,0));let y=[];[-1,1].forEach(dt=>{let yt=new nt;yt.position.set(dt*.075,.86,0),yt.add(at(Su(.042,.55,$.fabric("#2a2630")),0,-.4,0)),yt.add(at(Me(.09,.14,.17,.035,l),0,-.79,.025)),n.add(yt),y.push(yt)});let m=[[0,-.02],[.135,-.02],[.13,.06],[.15,.17],[.158,.24],[.152,.3],[.168,.36],[.12,.405],[.05,.42],[0,.42]].map(([dt,yt])=>new ht(dt,yt)),g=N(new nn(m,32),r);g.scale.z=.74,g.position.y=.98,n.add(g);let x=Me(.2,.2,.025,.01,c);x.position.set(0,1.12,.1),x.rotation.x=-.12,n.add(x),[-1,1].forEach(dt=>{let yt=Me(.03,.3,.012,.004,l);yt.position.set(dt*.085,1.26,.09),yt.rotation.set(-.35,0,dt*.08),n.add(yt),n.add(at(Me(.032,.028,.01,.004,h),dt*.08,1.2,.118,-.2));let Pt=Me(.03,.34,.012,.004,l);Pt.position.set(dt*.07,1.2,-.105),Pt.rotation.set(.25,0,-dt*.15),n.add(Pt);let _t=N(new $i(new Ri([new ht(0,0),new ht(dt*.07,.01),new ht(dt*.02,-.07)])),Tt("collar",()=>new ee({color:"#4b5530",roughness:.85,sheen:1,sheenColor:"#a0b070",side:$t})));_t.position.set(dt*.012,1.395,.088),_t.rotation.x=-.35,n.add(_t)}),n.add(at(N(new xt(.042,.05,.12,16),t),0,1.42,0));let _=N(new Te(.035,16),t,{cast:!1});_.position.set(0,1.36,.095),_.rotation.x=-.4,n.add(_);let v=[],L=(dt,yt,Pt,_t)=>{let Xt=new nt;Xt.position.set(dt*.175,1.345,0),Xt.rotation.set(yt,0,Pt),Xt.userData.bx=yt,Xt.add(at(Su(.048,.2,r),0,-.13,0));let Ut=new nt;Ut.position.y=-.27,Ut.rotation.x=_t,Xt.add(Ut),Ut.add(at(N(new fe(.046,.02,8,18),o),0,0,0,Math.PI/2)),Ut.add(at(Su(.035,.17,t),0,-.11,0));let P=N(new Rt(.042,14,12),t);return P.scale.set(.8,1.1,.6),P.position.y=-.235,Ut.add(P),Xt.userData.elbow=Ut,Xt.userData.hand=P,n.add(Xt),v.push(Xt),Xt},S=L(-1,-.25,-.12,-1.25);L(1,.05,.12,-.25);let I=new nt,k=$.metal("#b97b3e",.32);I.add(at(N(new xt(.075,.085,.15,22),k),0,0,0)),I.add(at(N(new fe(.077,.008,6,22),k),0,.075,0,Math.PI/2));let rt=N(new xt(.009,.018,.26,10),k);rt.position.set(.15,.03,0),rt.rotation.z=-1,I.add(rt);let M=N(new je(.028,.04,14),k);M.position.set(.26,.105,0),M.rotation.z=-1+Math.PI,I.add(M),I.add(at(N(new fe(.06,.01,6,18,Math.PI),k),-.01,.075,0,0,0,.2)),n.updateMatrixWorld(!0);let R=S.userData.hand.getWorldPosition(new D);n.worldToLocal(R),I.position.set(R.x+.01,R.y-.12,R.z+.02),I.rotation.set(0,-.5,.05),n.add(I);let Z=new nt;Z.position.set(0,1.57,.01),n.add(Z);let K=.13,it=dt=>{let yt=dt.attributes.position;for(let Pt=0;Pt<yt.count;Pt++){let _t=yt.getX(Pt),Xt=yt.getY(Pt),Ut=yt.getZ(Pt);if(Xt<0){let P=Math.pow(Math.min(1,-Xt/K),1.6);_t*=1-.38*P,Ut*=1-.2*P,Ut>0&&(Ut+=.012*P)}yt.setXYZ(Pt,_t,Xt*1.1,Ut)}return dt.computeVertexNormals(),dt};Z.add(N(it(new Rt(K,40,32)),t)),Z.add(at(N(new Rt(.0085,12,10),t),0,-.03,.118)),Z.children[Z.children.length-1].scale.set(.8,1.3,.7);let ut=(dt,yt)=>new vt({map:dt,transparent:!0,depthWrite:!1,roughness:yt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),j={aC:0,aW:1.7,tC:Math.PI*.575,tH:Math.PI*.55},mt=T_(j,K),st=N(it(new Rt(K+.0012,48,40,Math.PI/2-j.aW/2,j.aW,j.tC-j.tH/2,j.tH)),ut(mt,.5),{cast:!1});st.renderOrder=3,Z.add(st);let It=new nt;Z.add(It);let Mt=S_();[-1,1].forEach(dt=>{let yt=dt*.046,_t=Math.acos(.008/K),Xt=Math.asin(yt/(K*Math.sin(_t))),Ut=.56,P=.35,b=it(new Rt(K+.0024,16,10,Math.PI/2+Xt-Ut/2,Ut,_t-P/2,P));b.computeBoundingBox();let X=b.boundingBox.getCenter(new D);b.translate(-X.x,-X.y,-X.z);let ct=Mt;dt<0&&(ct=Mt.clone(),ct.wrapS=Xi,ct.repeat.x=-1,ct.offset.x=1,ct.needsUpdate=!0);let J=N(b,ut(ct,.15),{cast:!1});J.position.copy(X),J.renderOrder=4,It.add(J)}),[-1,1].forEach(dt=>Z.add(at(N(new Rt(.008,8,8),h),dt*.122,-.05,-.005)));let Ft=N(new Rt(.135,32,24,0,Math.PI*2,0,Math.PI*.62),e);Ft.position.set(0,.012,-.03),Ft.rotation.x=-.62,Ft.scale.set(1.04,1.08,1.06),Z.add(Ft);let le=N(new Rt(.14,24,18),s);le.position.set(0,-.01,-.045),le.scale.set(1.02,1.05,.95),Z.add(le);let re=[e,i,s],lt=[[.12,.06],[.15,-.02],[.17,-.12],[.185,-.25],[.19,-.38],[.18,-.5],[.17,-.55]].map(([dt,yt])=>new ht(dt,yt)),ft=new nn(lt,48,Math.PI*.3,Math.PI*1.4),Lt=ft.attributes.position;for(let dt=0;dt<Lt.count;dt++){let yt=Lt.getX(dt),Pt=Lt.getY(dt),_t=Lt.getZ(dt),Xt=Math.atan2(yt,_t),Ut=1+.08*Math.sin(Xt*10+Pt*8)*Math.min(1,-Pt*3+.2);Lt.setXYZ(dt,yt*Ut,Pt,_t*Ut*.8-.03)}ft.computeVertexNormals(),Z.add(N(ft,s)),[[-.115,.04,.08,.042],[-.085,.085,.1,.036],[.11,.04,.085,.04],[.085,.085,.1,.032]].forEach(([dt,yt,Pt,_t],Xt)=>{Z.add(bu([ti(.025,.14,.03),ti((.025+dt)/2,.12,.11),ti(dt,yt,Pt),ti(dt*1.15,yt-.05,Pt-.03)],_t,.006,re[Xt%2],.45))});for(let dt=0;dt<22;dt++){let yt=-Math.PI*.8+dt/21*Math.PI*1.6,Pt=Math.sin(yt),_t=-Math.cos(yt),Xt=[ti(Pt*.1,.07,_t*.1-.02),ti(Pt*.145,-.03,_t*.13-.03)],Ut=.42+dt*7%5*.03;for(let P=1;P<=5;P++){let b=P/5,X=.15+b*.06,ct=Math.sin(b*9+dt)*.03;Xt.push(ti(Pt*X+ct*Math.cos(yt),-.03-b*Ut,_t*X*.9-.04+ct*.4))}Z.add(bu(Xt,.068,.012,re[dt%3],.32))}[-1,1].forEach(dt=>{[0,1,2].forEach(yt=>{let Pt=[ti(dt*.1,.06,.04),ti(dt*.135,-.05,.05-yt*.02)];for(let _t=1;_t<=4;_t++)Pt.push(ti(dt*(.14+_t*.01+Math.sin(_t*2.2+yt)*.022),-.05-_t*.085,.06+_t*.008-yt*.03));Z.add(bu(Pt,.062,.01,re[(yt+(dt>0?1:0))%3],.35))})});let gt=new nt;gt.position.set(-.01,.115,-.01),gt.rotation.set(-.08,0,.13),Z.add(gt);let ne=[[.12,.008],[.2,0],[.3,-.012],[.37,-.004],[.385,.012],[.37,.004],[.3,-.002],[.2,.01],[.12,.02]].map(([dt,yt])=>new ht(dt,yt)),Jt=new nn(ne,64),oe=Jt.attributes.position;for(let dt=0;dt<oe.count;dt++){let yt=oe.getX(dt),Pt=oe.getZ(dt),_t=Math.hypot(yt,Pt),Xt=Math.atan2(yt,Pt),Ut=Math.pow(Math.max(0,_t-.13)/.25,2);oe.setY(dt,oe.getY(dt)+Ut*(.04*Math.sin(Xt*2+.6)+.025*Math.sin(Xt*5+1.3)-.02))}Jt.computeVertexNormals(),gt.add(N(Jt,u));let _e=new nn([[.145,0],[.14,.06],[.11,.17],[.075,.27],[.04,.36],[0,.44]].map(([dt,yt])=>new ht(dt,yt)),36),Kt=_e.attributes.position;for(let dt=0;dt<Kt.count;dt++){let yt=Kt.getY(dt),Pt=yt/.44;Kt.setX(dt,Kt.getX(dt)-.2*Math.pow(Pt,2.3)),Kt.setY(dt,yt-.09*Math.pow(Pt,4));let _t=Math.atan2(Kt.getX(dt),Kt.getZ(dt));Kt.setZ(dt,Kt.getZ(dt)*(1+.05*Math.sin(_t*3+Pt*6)))}_e.computeVertexNormals(),gt.add(at(N(_e,u),0,.01,0)),gt.add(at(N(new xt(.142,.147,.05,36),l),0,.035,0));let B=new nt;return B.position.set(0,.035,.145),gt.add(B),B.add(Me(.06,.052,.012,.006,h)),B.add(at(Me(.035,.028,.014,.004,l),0,0,.002)),n.scale.setScalar(1.3),n.traverse(dt=>{dt.isMesh&&(dt.receiveShadow=!1)}),n.userData={tap:"witch",legs:y,arms:v,head:Z,eyes:It,hat:gt},n}function Qf(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ti(i);return s.colorSpace=en,s.anisotropy=8,s}function S_(){return Qf(256,160,(n,t,e)=>{let i=()=>{n.beginPath(),n.moveTo(16,92),n.bezierCurveTo(50,22,190,14,240,70),n.bezierCurveTo(200,130,70,140,16,92),n.closePath()},s=n.createRadialGradient(128,60,10,128,70,130);s.addColorStop(0,"rgba(150,70,60,.25)"),s.addColorStop(1,"rgba(150,70,60,0)"),n.fillStyle=s,n.fillRect(0,0,t,e),n.save(),i(),n.clip();let r=n.createLinearGradient(0,20,0,140);r.addColorStop(0,"#d9cfcf"),r.addColorStop(.35,"#fbf8f6"),r.addColorStop(1,"#f2ece8"),n.fillStyle=r,n.fillRect(0,0,t,e);let o=n.createRadialGradient(132,84,6,132,84,46);o.addColorStop(0,"#b8f0a0"),o.addColorStop(.35,"#5cc06a"),o.addColorStop(.8,"#2e8a44"),o.addColorStop(1,"#174a24"),n.fillStyle=o,n.beginPath(),n.arc(132,84,46,0,7),n.fill(),n.strokeStyle="rgba(20,60,30,.5)",n.lineWidth=1.5;for(let c=0;c<24;c++){let l=c/24*Math.PI*2;n.beginPath(),n.moveTo(132+Math.cos(l)*20,84+Math.sin(l)*20),n.lineTo(132+Math.cos(l)*42,84+Math.sin(l)*42),n.stroke()}n.fillStyle="#0d150e",n.beginPath(),n.arc(132,84,18,0,7),n.fill();let a=n.createLinearGradient(0,20,0,70);a.addColorStop(0,"rgba(60,30,20,.55)"),a.addColorStop(1,"rgba(60,30,20,0)"),n.fillStyle=a,n.fillRect(0,0,t,70),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(150,64,11,9,0,0,7),n.fill(),n.globalAlpha=.8,n.beginPath(),n.arc(114,104,5,0,7),n.fill(),n.globalAlpha=1,n.restore(),n.strokeStyle="#2a120a",n.lineCap="round",n.lineWidth=10,n.beginPath(),n.moveTo(18,90),n.bezierCurveTo(50,22,190,14,240,70),n.lineTo(252,58),n.stroke(),n.lineWidth=4,[[200,30,214,12],[222,42,240,26],[236,58,254,46],[176,24,186,6]].forEach(([c,l,h,u])=>{n.beginPath(),n.moveTo(c,l),n.quadraticCurveTo((c+h)/2+4,(l+u)/2,h,u),n.stroke()}),n.strokeStyle="rgba(120,60,45,.7)",n.lineWidth=3,n.beginPath(),n.moveTo(40,104),n.bezierCurveTo(90,132,190,124,236,74),n.stroke(),n.strokeStyle="rgba(170,90,70,.45)",n.lineWidth=3,n.beginPath(),n.moveTo(40,40),n.bezierCurveTo(90,4,180,2,226,30),n.stroke()})}function T_(n,t){return Qf(512,512,(e,i,s)=>{let r=(x,_)=>{let v=Math.acos(Math.max(-1,Math.min(1,_/t)));return[(Math.asin(Math.max(-1,Math.min(1,x/(t*Math.sin(v)))))-(n.aC-n.aW/2))/n.aW*i,(v-(n.tC-n.tH/2))/n.tH*s]},o=(x,_,v,L)=>{let[S,I]=r(x,_),k=e.createRadialGradient(S,I,0,S,I,v);k.addColorStop(0,L),k.addColorStop(1,L.replace(/[\d.]+\)$/,"0)")),e.fillStyle=k,e.fillRect(S-v,I-v,v*2,v*2)};o(-.075,-.045,70,"rgba(220,120,100,.18)"),o(.075,-.045,70,"rgba(220,120,100,.18)"),o(-.062,-.028,42,"rgba(255,105,120,.32)"),o(.062,-.028,42,"rgba(255,105,120,.32)"),o(0,-.035,18,"rgba(255,120,120,.18)"),o(-.011,-.022,16,"rgba(160,80,60,.22)"),[-1,1].forEach(x=>{let[_,v]=r(x*.0075,-.0335);e.fillStyle="rgba(120,50,40,.45)",e.beginPath(),e.ellipse(_,v,4.5,2.5,x*.4,0,7),e.fill()}),o(.003,-.026,7,"rgba(255,240,230,.5)"),[-1,1].forEach(x=>{let _=r(x*.017,.045),v=r(x*.047,.058),L=r(x*.077,.043);e.fillStyle="#7a3014",e.beginPath(),e.moveTo(_[0],_[1]+6),e.quadraticCurveTo(v[0],v[1]-10,L[0],L[1]),e.quadraticCurveTo(v[0],v[1]+2,_[0],_[1]-6),e.closePath(),e.fill()});let a=(x,_)=>r(x,_),c=a(-.03,-.057),l=a(.03,-.057),h=a(0,-.062),u=a(-.008,-.0585),f=a(.008,-.0585),d=a(0,-.074),p=a(0,-.065);e.fillStyle="#c8485e",e.beginPath(),e.moveTo(...c),e.quadraticCurveTo(u[0]-8,u[1]-4,u[0],u[1]),e.quadraticCurveTo(h[0],h[1]-2,f[0],f[1]),e.quadraticCurveTo(f[0]+8,f[1]-4,...l),e.quadraticCurveTo(p[0],p[1]+6,...c),e.fill(),e.fillStyle="#e06878",e.beginPath(),e.moveTo(...c),e.quadraticCurveTo(p[0],p[1]+6,...l),e.quadraticCurveTo(d[0],d[1]+8,...c),e.fill(),e.strokeStyle="#7a2030",e.lineWidth=2.5,e.beginPath(),e.moveTo(c[0]-2,c[1]-2),e.quadraticCurveTo(p[0],p[1]+6,l[0]+2,l[1]-2),e.stroke();let y=a(.006,-.069);e.fillStyle="rgba(255,255,255,.55)",e.beginPath(),e.ellipse(y[0],y[1],9,3,0,0,7),e.fill();let m=7,g=()=>(m=m*16807%2147483647,m/2147483647);for(let x=0;x<34;x++){let v=(x%2?1:-1)*(.012+g()*.06),L=-.012-g()*.03,[S,I]=r(v,L);e.fillStyle="rgba(170,85,50,"+(.35+g()*.3)+")",e.beginPath(),e.arc(S,I,1.4+g()*1.8,0,7),e.fill()}})}var qv=new sc;var tr=null,t0={value:0};function Tu(n){if(!tr||!n)return!0;let t=Math.min(tr.w-1,Math.max(0,Math.floor(n.x*tr.w))),e=Math.min(tr.h-1,Math.max(0,Math.floor((1-n.y)*tr.h)));return tr.d[(e*tr.w+t)*4+3]>60}function e0(n,t){let e=new nt,i=n===0,s=i?$.wood(2,"#a89880"):$.wood(0),r=i?$.wood(2,"#b8a890"):$.wood(2,"#e0c8a0");e.add(at(Me(2.1,.72,.72,.04,s),0,.36,0)),e.add(at(Me(2.25,.08,.84,.03,r),0,.76,0));for(let o=0;o<3;o++)e.add(at(Me(.62,.62,.03,.02,i?$.wood(1,"#9a8a78"):$.wood(0,"#d8b890")),-.68+o*.68,.38,.37));if([-1,0,1].forEach(o=>e.add(at(N(new Rt(.025,10,8),$.metal("#c89a3a")),o*.68,.52,.4))),e.add(at(Me(2.2,.1,.78,.03,i?$.wood(1,"#7a6a58"):$.wood(1)),0,.05,0)),i){let o=Ts(.75,0);o.rotation.z=1.3,o.position.set(-.7,.91,.1),e.add(o),e.add(at(N(new xt(.05,.05,.16,12),$.std("#e8e0c8",.8)),.75,.88,.1))}else{let o=Qi("#ff7aa8",.85,t);o.position.set(-.8,.8,.05),e.add(o);let a=Qi("heart",.7,t);a.position.set(.85,.8,.12),e.add(a);let c=N(new Rt(.09,16,12),Tt("potionJar",()=>new ee({color:"#b07aff",roughness:.05,transparent:!0,opacity:.75,emissive:"#7a3aff",emissiveIntensity:.6,clearcoat:1})));c.position.set(.45,.89,.18),e.add(c),e.add(at(N(new xt(.03,.035,.07,10),$.wood(1)),.45,.99,.18));let l=Me(.28,.06,.2,.01,$.fabric("#7a2f3a"));l.position.set(-.3,.83,.22),l.rotation.y=.3,e.add(l)}return e.userData.tap="table",e.userData.top=.8,e}var At=(n,t,e)=>new D(n,t,e),Ci=!1,Oo=()=>Tt("soilR",()=>new vt({map:mi("soilR","#3a2616",.5),roughness:1})),xc=()=>Tt("stoneR",()=>new vt({color:"#9a9690",map:mi("stn","#ffffff",.22),roughness:.92})),w_=()=>Fe("barkR",256,256,(n,t,e)=>{let i=we(9);n.fillStyle="#5a3c24",n.fillRect(0,0,t,e);for(let s=0;s<160;s++){n.strokeStyle="rgba("+(i()>.5?"30,18,8":"140,100,60")+",.5)",n.lineWidth=1+i()*3;let r=i()*t;n.beginPath(),n.moveTo(r,0);for(let o=0;o<=e;o+=16)n.lineTo(r+Math.sin(o*.05+s)*4,o);n.stroke()}}),ei=(n="#ffffff")=>Tt("bark"+n,()=>new vt({map:w_(),color:n,roughness:.9})),ws=(n="#3f7a2e")=>Tt("stem"+n,()=>new vt({color:n,roughness:.6}));function ce(n,t,e,i=24,s=8){let r=new ln(n);return N(new Zs(r,i,t,s,!1),e)}function gi(n,t,e,i){let s=new ln(n),r=new Zs(s,32,1,10,!1),o=r.attributes.position,a=33,c=11;for(let l=0;l<a;l++){let h=l/(a-1),u=s.getPointAt(h),f=t+(e-t)*h;for(let d=0;d<c;d++){let p=l*c+d,y=At(o.getX(p),o.getY(p),o.getZ(p)).sub(u).multiplyScalar(f).add(u);o.setXYZ(p,y.x,y.y,y.z)}}return r.computeVertexNormals(),N(r,i)}function ve(n,t,e=32){return N(new nn(n.map(([i,s])=>new ht(i,s)),e),t)}function Rn(n,t=1){let e=new nt,i={terra:$.terracotta(),purple:$.glaze("#5a2e8a"),stone:xc(),cream:$.glaze("#e8dcc4")},r=ve(n==="stone"?[[0,0],[.2,0],[.24,.02],[.26,.34],[.27,.36],[.23,.36],[.22,.33],[0,.33]]:[[0,0],[.17,0],[.19,.02],[.24,.29],[.28,.3],[.29,.37],[.265,.375],[.25,.33],[0,.33]],i[n]||i.terra,40);r.scale.setScalar(t),e.add(r);let o=N(new Te(.245*t,32),Oo());return o.rotation.x=-Math.PI/2,o.position.y=.336*t,e.add(o),e.userData.top=.336*t,e}function n0(n,t,e,i,s={}){return Tt(n,()=>new vt(Object.assign({map:Fe(n,t,e,i),side:$t,alphaTest:.4,roughness:.5},s)))}function wu(n,t,e,i=.15,s=.3){let r=new ye(1,1,3,14);r.translate(0,.5,0);let o=r.attributes.position;for(let c=0;c<o.count;c++){let l=o.getX(c),h=o.getY(c),u=Math.pow(1-h,.55)*(.65+.35*Math.sin(Math.min(1,h*3)*Math.PI/2));o.setX(c,l*u),o.setZ(c,i*h*h-s*l*l*u)}r.computeVertexNormals();let a=N(r,e);return a.scale.set(t,n,n),a}function i0(n,t,e,i,s=.55,r=1){let o=new Rt(n,64,40),a=o.attributes.position;for(let c=0;c<a.count;c++){let l=At(a.getX(c),a.getY(c),a.getZ(c)),h=Math.atan2(l.z,l.x),u=1-e*Math.pow(Math.abs(Math.cos(h*t/2)),.6)*(1-Math.abs(l.y/n));l.x*=u,l.z*=u,l.y*=r,a.setXYZ(c,l.x,l.y,l.z)}return o.computeVertexNormals(),N(o,$.std(i,s))}var Ye={};Ye.monstera=()=>{let n=Rn("terra",1.15),t=n.userData.top,e=we(3);for(let i=0;i<7;i++){let s=i*2.39+.3,r=.35+e()*.4,o=.12+e()*.14,a=At(Math.sin(s)*o,t+r,Math.cos(s)*o);n.add(ce([At(0,t,0),At(Math.sin(s)*o*.3,t+r*.6,Math.cos(s)*o*.3),a],.012,ws("#3a7a2a")));let c=new nt;c.position.copy(a),c.rotation.y=s;let l=ke("monstera",.66+e()*.16,.62+e()*.12,.2,.1,"#a8d098");l.rotation.x=.35+e()*.5,c.add(l),n.add(c)}return n};Ye.snake=()=>{let n=Rn("stone",1.05),t=n.userData.top,e=we(5),i=n0("snakeB",128,512,(s,r,o)=>{let a=we(2);s.fillStyle="#1f4a26",s.fillRect(0,0,r,o);for(let c=0;c<o;c+=14+a()*10){s.strokeStyle="rgba(150,190,110,.55)",s.lineWidth=3+a()*4,s.beginPath(),s.moveTo(0,c);for(let l=0;l<=r;l+=16)s.lineTo(l,c+Math.sin(l*.08+c)*6);s.stroke()}s.fillStyle="#d8c84a",s.fillRect(0,0,9,o),s.fillRect(r-9,0,9,o)},{roughness:.4,alphaTest:0});for(let s=0;s<8;s++){let r=s*2.4,o=.06+e()*.07,a=wu(.55+e()*.45,.13+e()*.04,i,.1+e()*.15,.4);a.position.set(Math.sin(r)*o,t,Math.cos(r)*o),a.rotation.set(Math.cos(r)*.18,r+1.2,-Math.sin(r)*.18),n.add(a)}return n};Ye.pothos=()=>{let n=new nt,t=we(8),e=Tt("weave",()=>new vt({map:Fe("weave",256,128,(o,a,c)=>{o.fillStyle="#7a5428",o.fillRect(0,0,a,c);for(let l=0;l<c;l+=12)for(let h=l/12%2*12;h<a;h+=24){let u=o.createLinearGradient(h,l,h+24,l+12);u.addColorStop(0,"#c8944a"),u.addColorStop(1,"#8a5a2a"),o.fillStyle=u,o.beginPath(),o.roundRect(h+1,l+1,22,10,5),o.fill()}}),roughness:.85,side:$t})),i=ve([[0,0],[.12,.01],[.22,.06],[.28,.16],[.3,.24],[.29,.25],[0,.22]],e,40);i.position.y=.9,n.add(i);let s=N(new fe(.295,.018,10,48),$.wood(1));s.rotation.x=Math.PI/2,s.position.y=1.14,n.add(s),[0,2.1,4.2].forEach(o=>n.add(ce([At(Math.sin(o)*.29,1.14,Math.cos(o)*.29),At(0,1.72,0)],.006,$.std("#c8b08a",.9),4,5)));let r=N(new fe(.035,.008,8,20),$.metal("#8a8a8a"));r.position.y=1.75,n.add(r);for(let o=0;o<14;o++){let a=ke("heart",.22,.2,.3,.3),c=o*.8;a.position.set(Math.sin(c)*.12,1.12,Math.cos(c)*.12),a.rotation.set(.6,c,0),n.add(a)}for(let o=0;o<6;o++){let a=o*1.05+t()*.3,c=.45+t()*.45,l=[];for(let u=0;u<=6;u++){let f=u/6;l.push(At(Math.sin(a)*(.29+f*.06),1.13-f*c,Math.cos(a)*(.29+f*.06)+Math.sin(f*6+o)*.02))}n.add(ce(l,.006,ws("#4a8a2e"),20,5));let h=new ln(l);for(let u=1;u<9;u++){let f=u/9,d=h.getPointAt(f),p=ke("heart",.16*(1-f*.3),.15*(1-f*.3),.3,.3,u%3?"#ffffff":"#d8f0a0");p.position.copy(d),p.rotation.set(-1.4+u%2*.4,a+(u%2?1.2:-1.2),.3),n.add(p)}}return n};Ye.cactus=()=>{let n=Rn("terra",.9),t=n.userData.top;for(let c=0;c<40;c++){let l=N(new Ys(.016+c%3*.006,0),$.std(["#c8c0b0","#8a847a","#e8e0d0"][c%3],.8)),h=c*2.3;l.position.set(Math.sin(h)*(.07+c%5*.03),t+.005,Math.cos(h)*(.07+c%5*.03)),n.add(l)}let e=N(new xt(.055,.06,.32,24),$.std("#3f8a3a",.55));e.position.y=t+.16,n.add(e);let i=i0(.14,10,.12,"#e8456a",.5,.92);i.position.y=t+.42,n.add(i);let s=$.std("#fff4e0",.6),r=new je(.004,.035,4);for(let c=0;c<60;c++){let l=c*2.399,h=-.8+c/60*1.6,u=At(Math.cos(l)*Math.sqrt(1-h*h),h,Math.sin(l)*Math.sqrt(1-h*h)),f=N(r,s,{cast:!1});f.position.copy(u.clone().multiplyScalar(.14)).add(At(0,t+.42,0)),f.lookAt(u.clone().multiplyScalar(2).add(f.position)),f.rotateX(Math.PI/2),n.add(f)}let o=$.std("#ffd0e8",.5);for(let c=0;c<10;c++){let l=wu(.08,.05,o,.2,.3);l.position.set(0,t+.55,0),l.rotation.set(.9,c*.628,0),n.add(l)}let a=N(new Rt(.02,12,8),$.std("#ffd84a",.6));return a.position.y=t+.56,n.add(a),n};Ye.glowcap=()=>{let n=Rn("purple",1),t=n.userData.top,e=N(new Rt(.24,32,12,0,Math.PI*2,0,Math.PI/2),Tt("moss",()=>new vt({color:"#4a7a2a",map:mi("mossN","#ffffff",.5),roughness:1})));return e.scale.y=.25,e.position.y=t-.01,n.add(e),[[0,0,.42,.14,"#1a8ad8"],[.12,.05,.28,.1,"#2ab85a"],[-.11,.06,.24,.09,"#3a6ad8"],[.03,-.12,.18,.07,"#6a4ad8"]].forEach(([i,s,r,o,a])=>{let c=ve([[0,0],[.03*o/.1,0],[.022*o/.1,r*.6],[.026*o/.1,r],[0,r]],$.std("#f4ecd8",.7),16);c.position.set(i,t,s),n.add(c);let l=ve([[0,o*.75],[o*.5,o*.68],[o*.9,o*.4],[o,o*.1],[o*.9,0],[.01,.02]],Tt("cap"+a,()=>new vt({color:a,emissive:a,emissiveIntensity:.22,roughness:.35})),32);l.position.set(i,t+r-.01,s),n.add(l);for(let h=0;h<6;h++){let u=h*1.1,f=N(new Rt(o*.09,8,6),$.std("#f8f8ff",.5));f.position.set(i+Math.sin(u)*o*.55,t+r+o*.55-h%2*o*.12,s+Math.cos(u)*o*.55),n.add(f)}if(!Ci){let h=new Dn(a,.15,.5,2);h.position.set(i,t+r-.05,s),n.add(h)}}),n};Ye.pumpkin=()=>{let n=new nt,t=new Gt(new hn(.9,.3,.42,3,.02),$.wood(2));t.position.y=.15,t.castShadow=t.receiveShadow=!0,n.add(t);let e=N(new ye(.84,.36),Oo());e.rotation.x=-Math.PI/2,e.position.y=.29,n.add(e),[[-.22,.02,.17],[.16,-.02,.2],[0,.08,.12]].forEach(([i,s,r])=>{let o=i0(r,10,.1,"#e0701c",.45,.72);o.position.set(i,.29+r*.68,s),o.rotation.y=i*4,n.add(o),n.add(gi([At(i,.29+r*1.38,s),At(i+.01,.29+r*1.38+.04,s),At(i+.035,.29+r*1.38+.06,s)],.016,.01,$.std("#6a7a2a",.8)))}),n.add(ce([At(-.42,.3,.1),At(-.3,.42,-.05),At(-.05,.38,-.12),At(.2,.44,-.1),At(.4,.34,.05)],.008,ws("#4a7a2a")));for(let i=0;i<6;i++){let s=ke("broad",.22,.24,.2,.35,"#c8e0a0");s.position.set(-.38+i*.15,.36+i%2*.05,-.1+i%2*.05),s.rotation.set(-1.1,i*.9,.2),n.add(s)}for(let i=0;i<3;i++){let s=[];for(let r=0;r<=12;r++){let o=r/12*10;s.push(At(.4+Math.cos(o)*.02*(1-r/12)+r*.006,.34+Math.sin(o)*.02*(1-r/12)+i*.02,.05+i*.03))}n.add(ce(s,.002,ws("#6a9a3a"),40,4))}return n};Ye.bat=()=>{let n=Rn("purple",1),t=n.userData.top,e=we(12);for(let s=0;s<6;s++){let r=new nt;r.position.y=t,r.rotation.y=s*1.05;let o=ke("broad",.5,.3,.3,.3,"#6a8a6a");o.rotation.x=.7+e()*.3,r.add(o),n.add(r)}n.add(ce([At(0,t,0),At(.02,t+.35,0),At(0,t+.62,.02)],.012,ws("#3a4a2a")));let i=n0("batwing",256,256,(s,r,o)=>{let a=s.createRadialGradient(r/2,o,10,r/2,o/2,r*.7);a.addColorStop(0,"#3a1a3a"),a.addColorStop(1,"#12060e"),s.fillStyle=a,s.beginPath(),s.moveTo(r/2,o-4),s.bezierCurveTo(r*.05,o*.75,0,o*.25,r*.3,8),s.bezierCurveTo(r*.45,o*.15,r*.55,o*.15,r*.7,8),s.bezierCurveTo(r,o*.25,r*.95,o*.75,r/2,o-4),s.fill(),s.strokeStyle="rgba(160,80,140,.4)",s.lineWidth=2;for(let c=0;c<7;c++)s.beginPath(),s.moveTo(r/2,o-10),s.lineTo(r*(.15+c*.12),o*.15),s.stroke()},{roughness:.35});[-1,1].forEach(s=>{let r=wu(.32,.36,i,.25,.25),o=new nt;o.position.set(0,t+.6,.03),o.rotation.set(-.5,0,s*.75),r.geometry=new ye(1,1,6,6).translate(0,.5,0);{let a=r.geometry.attributes.position;for(let c=0;c<a.count;c++){let l=a.getX(c),h=a.getY(c);a.setZ(c,.25*h*h-.25*l*l)}r.geometry.computeVertexNormals()}o.add(r),n.add(o)});for(let s=0;s<7;s++){let r=N(new Rt(.025,12,8),$.std("#2a0e22",.4)),o=s*.9;r.position.set(Math.sin(o)*.05,t+.58-s%3*.02,.06+Math.cos(o)*.03),n.add(r)}for(let s=0;s<12;s++){let r=-.9+s*.16,o=[At(0,t+.58,.07),At(Math.sin(r)*.12,t+.42,.12+Math.cos(r)*.04),At(Math.sin(r)*.18,t+.12-s%3*.05,.14)];n.add(ce(o,.0025,$.std("#3a1a30",.5),16,4))}return n};Ye.crystal=()=>{let n=Rn("stone",1.05),t=n.userData.top,e=we(17);for(let s=0;s<10;s++){let r=new nt;r.position.y=t,r.rotation.y=s*2.39;let o=ke("fern",.7+e()*.2,.36,.45,.05);o.rotation.x=.25+e()*.5,r.add(o),n.add(r)}let i=Ci?Tt("crysLite",()=>new ee({color:"#a8dcff",roughness:.05,transparent:!0,opacity:.78,clearcoat:1,iridescence:.6,emissive:"#3a7ab8",emissiveIntensity:.25})):Tt("crys",()=>new ee({color:"#bfe8ff",roughness:.04,transmission:.92,thickness:.3,ior:1.6,iridescence:.6,iridescenceIOR:1.4,clearcoat:1,attenuationColor:"#7ab8ff",attenuationDistance:.6}));if([[0,.03,.5,.085,0],[.09,.07,.34,.06,.35],[-.08,.08,.28,.055,-.4],[.03,-.06,.24,.05,.3]].forEach(([s,r,o,a,c])=>{let l=new xt(0,a,o*.25,6).translate(0,o*.875,0),h=new xt(a,a*1.05,o*.75,6).translate(0,o*.375,0),u=N(l,i),f=N(h,i),d=new nt;d.add(u,f),d.position.set(s,t-.02,r),d.rotation.set(c*.6,s*10,c),n.add(d)}),!Ci){let s=new Dn("#9ad8ff",.5,.8,2);s.position.set(0,t+.2,.1),n.add(s)}return n};Ye.lantern=()=>{let n=Rn("purple",1),t=n.userData.top,e=we(21);for(let s=0;s<6;s++){let r=new nt;r.position.y=t,r.rotation.y=s*1.1;let o=ke("long",.35,.12,.3,.3);o.rotation.x=.5+e()*.4,r.add(o),n.add(r)}let i=Tt("bell",()=>new ee({color:"#e8641a",emissive:"#ff6a10",emissiveIntensity:.12,roughness:.45,sheen:1,sheenColor:new kt("#ffd8a0"),side:$t}));return[[.7,.95,.28],[-.9,.8,.22],[2.2,.7,.25]].forEach(([s,r,o])=>{let a=[At(0,t,0),At(Math.sin(s)*o*.2,t+r*.75,Math.cos(s)*o*.2),At(Math.sin(s)*o*.7,t+r,Math.cos(s)*o*.7),At(Math.sin(s)*o,t+r*.85,Math.cos(s)*o)];n.add(ce(a,.007,ws("#3a6a2a")));let c=new ln(a);for(let l=0;l<4;l++){let h=.55+l*.14,u=c.getPointAt(Math.min(1,h)),f=ve([[.002,0],[.03,-.01],[.045,-.04],[.044,-.07],[.034,-.085],[.05,-.095],[.04,-.1]],i,24);if(f.position.copy(u).add(At(0,-.01,0)),n.add(f),n.add(ce([u,u.clone().add(At(0,-.012,0))],.002,ws("#3a6a2a"),2,4)),!Ci){let d=new Dn("#ff9a3a",.06,.3,2);d.position.copy(u).add(At(0,-.06,0)),n.add(d)}}}),n};Ye.bonsai=()=>{let n=new nt,t=new Gt(new hn(.75,.12,.42,3,.03),$.glaze("#2f5a8a"));t.position.y=.06,t.castShadow=t.receiveShadow=!0,n.add(t);let e=N(new se(.7,.01,.37),Tt("moss",()=>new vt({color:"#4a7a2a",map:mi("mossN","#ffffff",.5),roughness:1})));e.position.y=.12,n.add(e);let i=N(new Ys(.06,1),xc());i.position.set(.22,.14,.08),i.scale.set(1.3,.7,1),n.add(i),n.add(gi([At(-.05,.12,0),At(.02,.25,0),At(-.1,.4,.02),At(-.02,.55,0),At(.08,.62,-.02)],.06,.018,ei())),n.add(gi([At(-.06,.38,.02),At(-.2,.44,.03),At(-.3,.46,0)],.026,.01,ei())),n.add(gi([At(0,.52,0),At(.15,.5,.02),At(.26,.5,.04)],.022,.009,ei()));let s=Tt("bonsaiF",()=>new vt({color:"#3a7a2a",map:mi("folN","#ffffff",.6),roughness:.8,flatShading:!0}));return[[-.3,.5,0,.13],[.27,.54,.04,.12],[.08,.7,-.02,.15],[-.08,.62,.05,.1]].forEach(([r,o,a,c])=>{let l=new fi(1,3),h=l.attributes.position,u=we(Math.round(r*100+50));for(let d=0;d<h.count;d++){let p=.85+u()*.3;h.setXYZ(d,h.getX(d)*p,h.getY(d)*p*.5,h.getZ(d)*p)}l.computeVertexNormals();let f=N(l,s);f.scale.setScalar(c),f.position.set(r,o,a),n.add(f)}),n};Ye.mandrake=()=>{let n=Rn("purple",1.05),t=n.userData.top,e=Tt("mandr",()=>new vt({color:"#c89a6a",map:Fe("mandrT",256,256,(r,o,a)=>{let c=we(4);r.fillStyle="#d8aa78",r.fillRect(0,0,o,a);for(let l=0;l<40;l++){r.strokeStyle="rgba(120,80,40,.35)",r.lineWidth=1+c()*2,r.beginPath();let h=c()*a;r.moveTo(0,h),r.bezierCurveTo(o*.3,h+10,o*.6,h-10,o,h+4),r.stroke()}}),roughness:.8})),i=ve([[0,-.02],[.08,0],[.13,.06],[.14,.13],[.12,.2],[.07,.25],[0,.26]],e,32);i.position.y=t-.03,n.add(i);let s=$.std("#1a0e08",.3);[-.045,.045].forEach(r=>{let o=N(new Rt(.016,12,8),s);o.position.set(r,t+.13,.125),n.add(o);let a=N(new Rt(.005,8,6),$.glow("#ffffff",1));a.position.set(r+.005,t+.135,.139),n.add(a);let c=ce([At(r-.02,t+.16+(r>0?0:.008),.125),At(r+.02,t+.16+(r>0?.008:0),.125)],.004,s,2,4);n.add(c)}),n.add(ce([At(-.03,t+.085,.13),At(0,t+.095,.138),At(.03,t+.085,.13)],.005,$.std("#5a2a1a",.5),8,4)),[-1,1].forEach(r=>n.add(gi([At(r*.12,t+.1,.02),At(r*.18,t+.06,.06),At(r*.2,t+0,.1)],.02,.006,e)));for(let r=0;r<7;r++){let o=new nt;o.position.y=t+.24,o.rotation.y=r*.9;let a=ke("broad",.32,.18,.35,.3,"#d0f0b0");a.rotation.x=.35+r%3*.2,o.add(a),n.add(o)}return n};Ye.moonarch=()=>{let n=new nt,t=ei("#d8b890"),e=we(31);[-.45,.45].forEach(a=>{let c=N(new xt(.03,.035,1.1,10),t);c.position.set(a,.55,0),n.add(c)});let i=N(new fe(.45,.03,10,40,Math.PI),t);i.position.y=1.1,n.add(i),[-.45,.45].forEach(a=>{let c=Rn("stone",.75);c.position.set(a,0,0),n.add(c)});let s=[];for(let a=0;a<=40;a++){let c=a/40,l;if(c<.35)l=At(-.45+Math.sin(c*40)*.04,.25+c/.35*.85,Math.cos(c*40)*.04);else if(c<.65){let h=Math.PI-(c-.35)/.3*Math.PI;l=At(Math.cos(h)*.45,1.1+Math.sin(h)*.45,Math.sin(c*40)*.04)}else l=At(.45+Math.sin(c*40)*.04,1.1-(c-.65)/.35*.85,Math.cos(c*40)*.04);s.push(l)}n.add(ce(s,.008,ws("#3a6a2a"),200,5));let r=new ln(s);for(let a=0;a<34;a++){let c=r.getPointAt(a/34),l=ke("heart",.12,.11,.3,.3);l.position.copy(c),l.rotation.set(-.4+e(),e()*6,e()-.5),n.add(l)}let o=Tt("moonF",()=>new ee({color:"#f8f6ff",emissive:"#d8e0ff",emissiveIntensity:.25,roughness:.5,sheen:1,sheenColor:new kt("#ffffff"),side:$t}));for(let a=0;a<11;a++){let c=r.getPointAt(.04+a*.088),l=ve([[.004,0],[.012,.03],[.03,.06],[.07,.075],[.075,.072]],o,5);l.position.copy(c),l.position.z+=.05,l.rotation.set(1.2+e()*.3,0,e()-.5),n.add(l);let h=N(new Rt(.012,8,6),$.std("#f0e080",.5));h.position.copy(l.position),n.add(h)}return n};var Kv=Object.keys(Ye);function _c(n){Ci=!0;let t=Ye[n]();return Ci=!1,Ki(t),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),t}var pe={},ts=(n,t)=>$.wood(n,t),Ai=()=>$.metal("#2a2a30",.5);pe.teatable=()=>{let n=new nt,t=N(new xt(.62,.62,.06,40),ts(2));t.position.y=.74,n.add(t);let e=N(new fe(.62,.03,8,48),ts(1));e.rotation.x=Math.PI/2,e.position.y=.74,n.add(e),n.add(ve([[0,0],[.32,0],[.34,.04],[.08,.1],[.06,.5],[.09,.7],[0,.72]],ts(1),24));let i=N(new xt(.45,.45,.005,32),$.fabric("#c8dcf0"));i.position.y=.775,n.add(i);let s=ve([[0,0],[.1,0],[.13,.06],[.12,.13],[.07,.17],[.03,.18],[.035,.2],[0,.21]],$.glaze("#f4ecdc"),24);s.position.set(-.1,.78,0),n.add(s),n.add(ce([At(.02,.86,0),At(.14,.9,0),At(.2,.96,0)],.018,$.glaze("#f4ecdc"),8,6));let r=N(new fe(.06,.014,6,16,Math.PI),$.glaze("#f4ecdc"));return r.position.set(-.23,.88,0),r.rotation.z=Math.PI/2,n.add(r),[[.25,.15],[.12,-.28]].forEach(([o,a])=>{let c=ve([[0,0],[.05,0],[.065,.07],[.06,.07],[.045,.01],[0,.01]],$.glaze("#9ad0f0"),20);c.position.set(o,.78,a),n.add(c);let l=N(new xt(.09,.09,.01,24),$.glaze("#9ad0f0"));l.position.set(o,.78,a),n.add(l)}),n};pe.bench=()=>{let n=new nt,t=ts(0,"#d8b080");for(let e=0;e<4;e++){let i=N(new se(1.8,.04,.1),t);i.position.set(0,.48,-.18+e*.12),n.add(i)}for(let e=0;e<3;e++){let i=N(new se(1.8,.1,.04),t);i.position.set(0,.68+e*.14,-.26),i.rotation.x=-.15,n.add(i)}return[-.8,.8].forEach(e=>{n.add(ce([At(e,0,.22),At(e,.46,.18),At(e,.62,.1),At(e+Math.sign(e)*.04,.66,.2)],.03,Ai(),20,6)),n.add(ce([At(e,0,-.22),At(e,.5,-.24),At(e,1.05,-.32)],.03,Ai(),20,6));let i=N(new fe(.06,.015,6,20),Ai());i.position.set(e,.3,0),i.rotation.y=Math.PI/2,n.add(i)}),n};pe.bookcase=()=>{let n=new nt,t=ts(1),e=1.3,i=2.1,s=.38;n.add(at(N(new se(e,.06,s),t),0,i,0)),n.add(at(N(new se(e+.1,.08,s+.06),t),0,i+.06,0)),[-e/2,e/2].forEach(a=>n.add(at(N(new se(.06,i,s),t),a,i/2,0))),n.add(at(N(new se(e,i,.03),ts(0)),0,i/2,-s/2));let r=["#7a2f8a","#2f5a8a","#8a2f2f","#2f7a4a","#c89a3a","#4a2f7a","#8a5a2f"],o=we(5);return[.05,.55,1.05,1.55].forEach((a,c)=>{n.add(at(N(new se(e,.04,s),t),0,a,0));let l=-e/2+.06;for(;l<e/2-.12;){let h=.05+o()*.05,u=.28+o()*.14;if(o()<.12&&c){let p=ve([[0,0],[.06,0],[.06,.12],[.03,.15],[.03,.18],[0,.18]],Tt("jar"+c,()=>new ee({color:["#9ad8ff","#c8ffb0","#ffb0e0"][c%3],roughness:.1,transparent:!0,opacity:.75,clearcoat:1})),16);p.position.set(l+.07,a+.02,.02),n.add(p),l+=.16;continue}let f=N(new se(h,u,s*.8),$.std(r[Math.floor(o()*r.length)],.7));f.position.set(l+h/2,a+.02+u/2,.02),o()<.15&&(f.rotation.z=.2),n.add(f);let d=N(new se(h+.004,.02,s*.8+.004),$.metal("#d8b04a"));d.position.set(l+h/2,a+.06+u*.6,.02),n.add(d),l+=h+.008}}),n};pe.apothecary=()=>{let n=new nt,t=ts(2),e=1.2,i=1.2,s=.45;n.add(at(new Gt(new hn(e,i,s,2,.03),t),0,i/2+.08,0)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([r,o])=>n.add(at(N(new xt(.03,.025,.1,8),ts(1)),r*(e/2-.06),.05,o*(s/2-.06))));for(let r=0;r<4;r++)for(let o=0;o<4;o++){let a=new Gt(new hn(.25,.24,.03,2,.01),ts(0,"#e8c898"));a.position.set(-.42+o*.28,.24+r*.27,s/2+.005),a.castShadow=a.receiveShadow=!0,n.add(a);let c=N(new Rt(.018,8,6),$.metal("#d8b04a"));c.position.set(a.position.x,a.position.y-.03,s/2+.03),n.add(c);let l=N(new ye(.12,.05),$.std("#f4ecd8",.9));l.position.set(a.position.x,a.position.y+.05,s/2+.022),n.add(l)}return[["#7ad05a",-.4],["#c86aff",-.1],["#ff9a4a",.25],["#5ab8ff",.45]].forEach(([r,o],a)=>{let c=ve([[0,0],[.08,0],[.09,.03],[.08,.16],[.04,.2],[.04,.24],[0,.24]],Tt("apj"+r,()=>new ee({color:r,roughness:.08,transparent:!0,opacity:.78,clearcoat:1,emissive:r,emissiveIntensity:.15})),20);c.position.set(o,i+.08,0),c.scale.setScalar(.8+a%2*.3),n.add(c);let l=N(new xt(.035,.03,.05,10),$.std("#b08050",.9));l.position.set(o,i+.08+.25*(.8+a%2*.3),0),n.add(l)}),n};pe.peacock=()=>{let n=new nt,t=Tt("wicker",()=>new vt({map:Fe("wickT",256,256,(a,c,l)=>{a.fillStyle="#b8884a",a.fillRect(0,0,c,l);for(let h=0;h<l;h+=10)for(let u=h/10%2*10;u<c;u+=20)a.fillStyle="#d8a860",a.beginPath(),a.ellipse(u+5,h+5,9,4,.5,0,7),a.fill()}),roughness:.85,side:$t})),e=N(new Te(.85,40,0,Math.PI),t);e.position.set(0,.85,-.3),e.rotation.x=-.12,n.add(e);let i=N(new fe(.85,.04,8,48,Math.PI),t);i.position.copy(e.position),i.rotation.x=-.12,n.add(i);let s=N(new xt(.42,.45,.12,32),t);s.position.y=.5,n.add(s),n.add(ve([[0,0],[.38,0],[.22,.25],[.3,.44],[0,.44]],t,32));let r=N(new xt(.4,.4,.1,32),$.fabric("#7a3a9a"));r.position.y=.6,r.scale.y=1,n.add(r);let o=N(new Rt(.22,20,14),$.fabric("#e8b84a"));return o.scale.set(1,.8,.45),o.position.set(0,.85,-.18),n.add(o),n};pe.floorlamp=()=>{let n=new nt;n.add(ve([[0,0],[.26,0],[.26,.04],[.08,.1],[0,.1]],Ai(),24)),n.add(at(N(new xt(.03,.035,1.9,10),Ai()),0,1,0)),n.add(ce([At(0,1.9,0),At(.1,2.05,0),At(.3,2.05,0),At(.38,1.95,0)],.022,Ai(),16,6));let t=new nt;t.position.set(.38,1.62,0);let e=N(new xt(.11,.11,.24,12,1,!0),Tt("lampGl",()=>new ee({color:"#fff0c8",emissive:"#ffb84a",emissiveIntensity:.9,transparent:!0,opacity:.7,roughness:.2,side:$t})),{cast:!1});t.add(e),t.add(at(N(new je(.15,.12,12),Ai()),0,.18,0)),t.add(at(N(new xt(.13,.13,.03,12),Ai()),0,-.13,0));let i=N(new Rt(.04,10,8),$.glow("#ffd88a",3),{cast:!1});if(i.scale.y=1.6,t.add(i),[0,1,2,3].forEach(s=>{let r=N(new se(.012,.26,.012),Ai()),o=s*Math.PI/2;r.position.set(Math.sin(o)*.115,0,Math.cos(o)*.115),t.add(r)}),t.add(ce([At(0,.24,0),At(0,.33,0)],.008,Ai(),2,4)),n.add(t),!Ci){let s=new Dn("#ffb060",1.2,3,2);s.position.set(.38,1.62,.1),n.add(s)}return n};pe.catbed=()=>{let n=new nt,t=N(new fe(.42,.14,16,40),$.fabric("#c87a5a"));t.rotation.x=Math.PI/2,t.position.y=.14,t.scale.z=1.3,n.add(t);let e=N(new xt(.42,.44,.1,32),$.fabric("#e8c8a8"));e.position.y=.06,n.add(e);let i=N(new Rt(.34,24,12),$.fabric("#f4e0c8"));i.scale.set(1,.22,1),i.position.y=.12,n.add(i);for(let r=0;r<10;r++){let o=r/10*Math.PI*2,a=N(new Rt(.025,8,6),$.fabric("#ffffff"));a.position.set(Math.sin(o)*.42,.26,Math.cos(o)*.42),n.add(a)}let s=N(new Rt(.09,16,12),$.fabric("#9a4ad8"));return s.position.set(.55,.09,.35),n.add(s),n.add(ce([At(.6,.06,.4),At(.75,.01,.5),At(.9,.01,.42)],.008,$.fabric("#9a4ad8"),10,4)),n};pe.bigcauldron=()=>{let n=new nt,t=Tt("cauldronPot",()=>new vt({color:"#2a2230",roughness:.45,metalness:.6}));n.add(ve([[0,.12],[.3,.13],[.5,.25],[.58,.45],[.55,.65],[.48,.75],[.52,.78],[.5,.82],[.44,.78],[0,.72]],t,40)),[0,2.1,4.2].forEach(i=>n.add(ce([At(Math.sin(i)*.35,.2,Math.cos(i)*.35),At(Math.sin(i)*.45,.06,Math.cos(i)*.45),At(Math.sin(i)*.5,0,Math.cos(i)*.5)],.04,t,8,6)));let e=N(new Te(.46,40),Tt("brewG",()=>new vt({color:"#6fe04a",emissive:"#4ad02a",emissiveIntensity:.8,roughness:.3})),{cast:!1});e.rotation.x=-Math.PI/2,e.position.y=.74,n.add(e);for(let i=0;i<7;i++){let s=N(new Rt(.03+i%3*.02,12,8),Tt("brewB",()=>new vt({color:"#b8ff8a",emissive:"#6fe04a",emissiveIntensity:.6,roughness:.2}))),r=i*2.1;s.position.set(Math.sin(r)*.25*(i%3/2+.3),.76,Math.cos(r)*.25*(i%3/2+.3)),n.add(s)}if(n.add(gi([At(.1,.7,.05),At(.25,1,.1),At(.32,1.15,.12)],.025,.02,ei())),!Ci){let i=new Dn("#7aff5a",1.4,2.5,2);i.position.set(0,1,0),n.add(i)}return n};var jv=Object.keys(pe);function vc(n){Ci=!0;let t=pe[n]();return Ci=!1,Ki(t),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),t}var Bt=(n,t,e)=>new D(n,t,e),zo=(n="#3f7a2e")=>Tt("stem"+n,()=>new vt({color:n,roughness:.6})),Mc=()=>$.metal("#2a2a30",.5),es=()=>$.metal("#c8a050",.3),Vn=(n,t)=>$.wood(n,t),Bo=(n,t=.55,e={})=>Tt("dbl"+n+t+JSON.stringify(e),()=>new vt(Object.assign({color:n,roughness:t,side:$t},e))),Ru=(n,t,e,i,s={})=>Tt(n,()=>new vt(Object.assign({map:Fe(n,t,e,i),side:$t,alphaTest:.4,roughness:.55},s)));function ko(n,t,e,i=.3,s=.3,r=8){let o=new ye(1,1,4,r);o.translate(0,.5,0);let a=o.attributes.position;for(let l=0;l<a.count;l++){let h=a.getX(l),u=a.getY(l),f=Math.sin(Math.min(1,u*1.15)*Math.PI)*.8+.2*(1-u);a.setX(l,h*f),a.setZ(l,i*u*u-s*h*h)}o.computeVertexNormals();let c=N(o,e);return c.scale.set(t,n,n),c}var R_=()=>Tt("moss2",()=>new vt({color:"#4a7a2a",map:mi("mossN","#ffffff",.5),roughness:1}));function Xr(n,t,e=.3){let i=N(new Rt(n,28,10,0,Math.PI*2,0,Math.PI/2),R_());return i.scale.y=e,i.position.y=t,i}Ye.flytrap=()=>{let n=Rn("terra",.85),t=n.userData.top;n.add(Xr(.21,t-.01,.2));let e=Ru("trapIn",128,128,(o,a,c)=>{let l=o.createRadialGradient(a/2,c,4,a/2,c/2,a*.7);l.addColorStop(0,"#c8202a"),l.addColorStop(1,"#6a1a1a"),o.fillStyle=l,o.fillRect(0,0,a,c)},{alphaTest:0,roughness:.4}),i=Bo("#5aa83a",.5),s=$.std("#d8e8a0",.6),r=new je(.003,.03,4);for(let o=0;o<6;o++){let a=o*1.05,c=.12+o%2*.05,l=.06+o%3*.04,h=Bt(Math.sin(a)*c,t+l,Math.cos(a)*c);n.add(ce([Bt(0,t,0),Bt(Math.sin(a)*c*.5,t+l*.6,Math.cos(a)*c*.5),h],.008,zo("#5a9a3a"),8,5));let u=new nt;u.position.copy(h),u.rotation.y=a,u.rotation.x=-.5,u.userData.noBake=!0,[-1,1].forEach(f=>{let d=new nt;d.rotation.z=f*.55,d.userData.noBake=!0,d.userData.trapLobe=f;let p=N(new Te(.05,16,0,Math.PI),f>0?e:i);p.rotation.z=-Math.PI/2*f,p.userData.noBake=!0,p.rotation.x=-Math.PI/2,d.add(p);for(let y=0;y<9;y++){let m=(y+.5)/9*Math.PI,g=N(r,s,{cast:!1});g.userData.noBake=!0,g.position.set(f*Math.sin(m)*.05,0,Math.cos(m)*.05),g.rotation.z=-f*1.2,d.add(g)}u.add(d)}),n.add(u)}return n.userData.flytrap=!0,n};Ye.moonstone=()=>{let n=new nt,t=ve([[0,0],[.26,0],[.32,.05],[.34,.12],[.31,.12],[.28,.07],[0,.07]],$.glaze("#d8d0e8"),40);n.add(t);let e=N(new Te(.3,32),Oo());e.rotation.x=-Math.PI/2,e.position.y=.1,n.add(e);let i=Bo("#9ab8c8",.45),s=Bo("#b8a8d8",.45);[[0,0,1],[.15,.07,.75],[-.14,.08,.7],[.03,-.15,.65]].forEach(([o,a,c],l)=>{for(let h=0;h<24;h++){let u=Math.floor(h/8),f=h*2.399,d=ko(.13*c*(1-u*.22),.09*c,l%2?s:i,.25,.55);d.position.set(o,.1,a),d.rotation.set(1.05-u*.4,f,0,"YXZ"),n.add(d)}});let r=Tt("moonstoneM",()=>new ee({color:"#eef0ff",roughness:.15,iridescence:.9,iridescenceIOR:1.5,clearcoat:1,sheen:1,sheenColor:new kt("#a8c8ff")}));return[[.2,-.08],[-.2,-.1],[.08,.2],[-.06,.18]].forEach(([o,a],c)=>{let l=N(new Rt(.03+c*.005,14,10),r);l.scale.y=.6,l.position.set(o,.11,a),n.add(l)}),n.userData.top=.1,n};Ye.thimble=()=>{let n=Rn("purple",.9),t=n.userData.top;for(let s=0;s<7;s++){let r=new nt;r.position.y=t,r.rotation.y=s*.9;let o=ke("broad",.24,.13,.3,.3,"#b8d8a0");o.rotation.x=1,r.add(o),n.add(r)}let e=Tt("thimbleBell",()=>new ee({color:"#9a5ad8",roughness:.45,sheen:1,sheenColor:new kt("#e8c8ff"),side:$t})),i=$.std("#f8f0ff",.5);return[[0,.62,0],[.08,.5,.6],[-.07,.45,-.5]].forEach(([s,r,o])=>{let a=[Bt(s*.3,t,0),Bt(s*.6+o*.02,t+r*.6,0),Bt(s+o*.05,t+r,.02)];n.add(ce(a,.008,zo("#4a7a3a"),10,5));let c=new ln(a);for(let l=0;l<7;l++){let h=.35+l*.095,u=c.getPointAt(Math.min(1,h)),f=1-l*.08,d=ve([[.003,0],[.018*f,-.012],[.026*f,-.04*f],[.03*f,-.065*f],[.036*f,-.072*f]],e,18);d.position.copy(u).add(Bt((l%2?1:-1)*.02,0,.02)),d.rotation.set(.5,l*1.3,0),n.add(d);let p=N(new Rt(.004,6,4),i,{cast:!1});p.position.copy(d.position).add(Bt(0,-.05*f,.01)),n.add(p)}}),n};Ye.teacup=()=>{let n=new nt,t=$.glaze("#f6f2ea"),e=$.metal("#d8b04a",.25),i=ve([[0,0],[.18,0],[.24,.025],[.25,.03],[.2,.02],[0,.015]],t,40);n.add(i);let s=ve([[0,.015],[.07,.015],[.08,.025],[.15,.1],[.17,.19],[.16,.19],[.14,.11],[.07,.04],[0,.04]],t,40);n.add(s);let r=N(new fe(.165,.005,6,40),e);r.rotation.x=Math.PI/2,r.position.y=.19,n.add(r);let o=N(new fe(.05,.012,8,20,Math.PI*1.3),t);o.position.set(.18,.12,0),o.rotation.z=-.6,n.add(o);let a=N(new fe(.155,.004,6,40),Tt("cupBand",()=>new vt({color:"#7a9ad8",roughness:.3})));a.rotation.x=Math.PI/2,a.position.y=.15,n.add(a),n.add(Xr(.155,.17,.45));for(let h=0;h<4;h++){let u=new nt;u.position.set(-.04+h*.02,.2,-.02),u.rotation.y=h*1.6;let f=ke("fern",.16,.08,.4,.05);f.rotation.x=.4,u.add(f),n.add(u)}let c=ve([[0,0],[.008,0],[.006,.05],[0,.05]],$.std("#f4ecd8",.7),10);c.position.set(.05,.2,.05),n.add(c);let l=ve([[0,.03],[.02,.025],[.03,.01],[.028,0],[0,.005]],$.std("#c8402a",.4),18);return l.position.set(.05,.25,.05),n.add(l),n.userData.top=.19,n};Ye.pixie=()=>{let n=new nt,t=N(new xt(.2,.22,.24,24),ei());t.position.y=.12,n.add(t);let e=N(new Te(.2,24),Tt("logTop",()=>new vt({map:Fe("logRings",128,128,(a,c,l)=>{a.fillStyle="#c8a070",a.fillRect(0,0,c,l);for(let h=4;h<c/2;h+=5)a.strokeStyle=`rgba(110,70,30,${.25+h%3*.1})`,a.lineWidth=1.5,a.beginPath(),a.arc(c/2,l/2,h,0,7),a.stroke()}),roughness:.8})));e.rotation.x=-Math.PI/2,e.position.y=.241,n.add(e),n.add(Xr(.12,.24,.3));let i=Xr(.08,.15,.6);i.position.set(.17,.08,.08),i.rotation.z=-1.2,n.add(i);let s=Tt("pixieCap",()=>new vt({color:"#d8302a",roughness:.35})),r=$.std("#fff8f0",.5),o=$.std("#f4ecd8",.7);return[[0,0,.13,.05],[.07,.04,.09,.035],[-.06,.05,.08,.03],[.02,-.08,.07,.03],[-.09,-.04,.05,.022],[.12,-.03,.05,.02]].forEach(([a,c,l,h])=>{let u=ve([[0,0],[h*.35,0],[h*.25,l],[0,l]],o,12);u.position.set(a,.24,c),n.add(u);let f=ve([[0,h*.9],[h*.6,h*.75],[h,h*.2],[h*.9,0],[.002,.01]],s,20);f.position.set(a,.24+l-.005,c),n.add(f);for(let d=0;d<5;d++){let p=d*1.3,y=N(new Rt(h*.12,6,4),r,{cast:!1});y.position.set(a+Math.sin(p)*h*.55,.24+l+h*.55,c+Math.cos(p)*h*.55),n.add(y)}}),n.userData.top=.24,n};Ye.dragon=()=>{let n=Rn("terra",1.3),t=n.userData.top,e=we(41);n.add(gi([Bt(0,t,0),Bt(.02,t+.35,0),Bt(-.01,t+.6,.01)],.07,.05,ei("#c8b8a0")));let i=[];for(let r=0;r<6;r++){let o=r*1.05+e()*.3,a=Bt(Math.sin(o)*.32,t+.95+e()*.1,Math.cos(o)*.32);i.push(a),n.add(gi([Bt(-.01,t+.58,.01),Bt(Math.sin(o)*.14,t+.78,Math.cos(o)*.14),a],.035,.018,ei("#c8b8a0")))}let s=Bo("#3a6a3a",.55);return i.forEach((r,o)=>{for(let a=0;a<16;a++){let c=ko(.26+e()*.06,.035,s,-.1,.4,5);c.position.copy(r);let l=a*.39;c.rotation.set(Math.cos(l)*(.5+e()*.5),l,Math.sin(l)*(.5+e()*.5)),n.add(c)}}),n};Ye.ghostorchid=()=>{let n=Rn("stone",1),t=n.userData.top;n.add(Xr(.24,t-.01,.25)),n.add(gi([Bt(-.15,t,0),Bt(-.05,t+.25,.02),Bt(.05,t+.45,-.02),Bt(.1,t+.62,0)],.03,.015,ei("#a89880")));for(let i=0;i<6;i++){let s=i/6,r=new nt;r.position.set(-.12+s*.2,t+.05+s*.5,.02),r.rotation.y=i*2.2;let o=ke("long",.16,.06,.2,.2,"#c8e0b0");o.rotation.x=1,r.add(o),n.add(r)}let e=Tt("ghostP",()=>new ee({color:"#ffffff",emissive:"#d8e8ff",emissiveIntensity:.35,roughness:.4,sheen:1,sheenColor:new kt("#ffffff"),side:$t,transparent:!0,opacity:.95}));return[[.02,t+.7,.08],[.16,t+.55,.06],[-.1,t+.48,.1]].forEach(([i,s,r],o)=>{n.add(ce([Bt(i*.5,s-.15,r*.3),Bt(i,s-.05,r),Bt(i,s,r+.02)],.003,zo("#8aa08a"),6,4));let a=new nt;a.position.set(i,s,r+.02),a.rotation.y=o*.4,a.scale.setScalar(1.7),[-.5,.5,0].forEach((l,h)=>{let u=ko(.06,.035,e,.1,.2);u.rotation.set(-.3,0,Math.PI/2+l*2.2),h===2&&(u.rotation.z=0),a.add(u)}),[-1,1].forEach(l=>{let h=ce([Bt(0,0,0),Bt(l*.04,-.06,.01),Bt(l*.03,-.14,.03),Bt(l*.06,-.2,.02)],.004,e,12,4);a.add(h)});let c=ko(.05,.05,e,.3,.4);c.rotation.set(.4,0,Math.PI),a.add(c),n.add(a)}),n};Ye.ivytrellis=()=>{let n=new nt,t=we(51),e=new Gt(new hn(.9,.32,.36,3,.02),Vn(2));e.position.y=.16,e.castShadow=e.receiveShadow=!0,n.add(e);let i=N(new ye(.84,.3),Oo());i.rotation.x=-Math.PI/2,i.position.y=.31,n.add(i);let s=Vn(0,"#e8d0a8");[-.38,.38].forEach(a=>n.add(at(N(new se(.04,1.5,.04),s),a,.95,-.1)));for(let a=-3;a<=3;a++)[1,-1].forEach(c=>{let l=N(new se(.02,1.12,.015),s);l.position.set(a*.11,.98,-.1),l.rotation.z=c*.62,n.add(l)});n.add(at(N(new se(.84,.04,.05),s),0,1.7,-.1));for(let a=0;a<5;a++){let c=[],l=-.32+a*.16;for(let u=0;u<=8;u++){let f=u/8;c.push(Bt(l+Math.sin(f*6+a)*.1,.3+f*(1.15+t()*.2),-.08+Math.cos(f*5+a)*.02))}n.add(ce(c,.006,zo("#4a6a2a"),30,4));let h=new ln(c);for(let u=1;u<12;u++){let f=h.getPointAt(u/12),d=ke("heart",.1,.09,.3,.3,u%3?"#ffffff":"#c8e8a0");d.position.copy(f).add(Bt(0,0,.02)),d.rotation.set(-.3+t()*.6,(t()-.5)*1.2,(t()-.5)*2),n.add(d)}}let r=Ru("tinyWeb",128,128,(a,c,l)=>{a.strokeStyle="rgba(255,255,255,.75)",a.lineWidth=1.2;for(let h=0;h<7;h++){let u=h/6*Math.PI/2;a.beginPath(),a.moveTo(0,0),a.lineTo(Math.cos(u)*c,Math.sin(u)*l),a.stroke()}for(let h=16;h<c;h+=16){a.beginPath();for(let u=0;u<=6;u++){let f=u/6*Math.PI/2;a.lineTo(Math.cos(f)*h,Math.sin(f)*h)}a.stroke()}},{alphaTest:.1,transparent:!0,roughness:.3}),o=N(new ye(.3,.3),r,{cast:!1});return o.position.set(.25,1.53,-.07),o.rotation.z=Math.PI,n.add(o),n.userData.top=.31,n};Ye.pitcher=()=>{let n=Rn("stone",1.1),t=n.userData.top,e=we(61);for(let r=0;r<7;r++){let o=new nt;o.position.y=t,o.rotation.y=r*.9;let a=ke("long",.34,.1,.2,.3,"#c8e0a0");a.rotation.x=.8,o.add(a),n.add(o)}let i=Ru("pitcherT",256,256,(r,o,a)=>{let c=r.createLinearGradient(0,a,0,0);c.addColorStop(0,"#6aa83a"),c.addColorStop(.6,"#a8c84a"),c.addColorStop(1,"#b83a3a"),r.fillStyle=c,r.fillRect(0,0,o,a);for(let l=0;l<40;l++){r.strokeStyle="rgba(120,20,30,.55)",r.lineWidth=1+l%3,r.beginPath();let h=l/40*o;r.moveTo(h,a),r.bezierCurveTo(h+10,a*.6,h-10,a*.3,h+5,0),r.stroke()}},{alphaTest:0,roughness:.35}),s=Bo("#9a2a2a",.45);return[[0,.42,.05,0],[.16,.32,.04,1.2],[-.15,.36,.045,-1.1],[.05,.28,.035,2.6]].forEach(([r,o,a,c])=>{let l=Math.cos(c)*.08,h=ve([[0,0],[a*.5,.02],[a,o*.35],[a*1.05,o*.7],[a*.85,o*.92],[a*1.1,o],[a*1,o*1.01]],i,20);h.position.set(r,t+.02,l),h.rotation.z=-r*.8,n.add(h);let u=N(new Te(a*1.2,16),s);u.position.set(r-r*.4*o,t+.02+o+a*.9,l-a*.6),u.rotation.x=-.7,n.add(u);let f=N(new fe(a*1.05,a*.12,6,20),s);f.rotation.x=Math.PI/2,f.position.set(r-r*.4*o,t+.02+o,l),n.add(f)}),n};Ye.midnightrose=()=>{let n=Rn("purple",1.3),t=n.userData.top,e=we(71),i=Tt("roseFol",()=>new vt({color:"#2a4a2a",map:mi("folN","#ffffff",.6),roughness:.7}));for(let r=0;r<7;r++){let o=new fi(1,2),a=o.attributes.position;for(let h=0;h<a.count;h++){let u=.8+e()*.35;a.setXYZ(h,a.getX(h)*u,a.getY(h)*u,a.getZ(h)*u)}o.computeVertexNormals();let c=N(o,i),l=r*.9;c.scale.set(.18,.15,.18),c.position.set(Math.sin(l)*.16,t+.25+r%3*.12,Math.cos(l)*.16),n.add(c)}for(let r=0;r<14;r++){let o=ke("broad",.12,.08,.3,.3,"#80a070"),a=r*2.4;o.position.set(Math.sin(a)*.24,t+.2+r%4*.08,Math.cos(a)*.24),o.rotation.set(-.6,a,0),n.add(o)}let s=Tt("rosePet",()=>new ee({color:"#5a1450",emissive:"#2a0628",emissiveIntensity:.3,roughness:.4,sheen:1,sheenColor:new kt("#b04ad8"),side:$t}));return[[0,.66,.12],[.2,.52,.12],[-.2,.5,.12],[.1,.4,.26],[-.12,.38,.24],[.26,.38,-.05],[-.26,.42,-.05],[0,.58,-.2]].forEach(([r,o,a])=>{let c=new nt;c.position.set(r,t+o,a),c.scale.setScalar(1.6),c.lookAt(r*3,t+o+.4,a*3+.2),c.rotateX(Math.PI/2);for(let l=0;l<14;l++){let h=Math.floor(l/5),u=ko(.05+h*.012,.05+h*.01,s,.25,.5,5);u.rotation.set(.25+h*.35,l*2.4,0,"YXZ"),c.add(u)}n.add(c)}),n};pe.spiralstand=()=>{let n=new nt,t=Mc();n.add(ve([[0,0],[.3,0],[.3,.03],[.06,.06],[0,.06]],t,24)),n.add(at(N(new xt(.025,.03,1.95,10),t),0,1,0));let e=[];for(let r=0;r<=60;r++){let o=r/60,a=o*Math.PI*4;e.push(Bt(Math.cos(a)*.12,.1+o*1.8,Math.sin(a)*.12))}n.add(ce(e,.012,t,120,6));let i=[[.4,.46,0],[1.02,.44,2.2],[1.64,.42,4.2]];i.forEach(([r,o,a])=>{let c=Math.cos(a)*.26,l=Math.sin(a)*.26,h=N(new xt(o*.62,o*.62,.03,28),Vn(1));h.position.set(c,r,l),n.add(h);let u=N(new fe(o*.62,.012,6,32),t);u.rotation.x=Math.PI/2,u.position.set(c,r+.02,l),n.add(u),n.add(ce([Bt(0,r-.12,0),Bt(c*.6,r-.05,l*.6),Bt(c,r-.015,l)],.01,t,8,5))});let s=N(new Rt(.04,12,8),es());return s.position.y=2,n.add(s),n.userData.standSlots=i.map(([r,,o])=>[Math.cos(o)*.26,r+.016,Math.sin(o)*.26]),n};pe.potionshelf=()=>{let n=new nt,t=Vn(1),e=1.2;[-e/2,e/2].forEach(s=>n.add(at(N(new se(.06,1.6,.32),t),s,.8,0))),n.add(at(N(new se(e,1.6,.02),Vn(0)),0,.8,-.15));let i=["#ff4a8a","#4ad8ff","#8aff4a","#c86aff","#ffb84a","#4affc8"];return[.1,.62,1.14,1.6].forEach((s,r)=>{if(n.add(at(N(new se(e+.04,.04,.34),t),0,s,0)),r!==3)for(let o=0;o<5;o++){let a=i[(o+r*2)%i.length],c=.18+(o+r)%3*.06,l=(o+r)%3,h=l===0?[[0,0],[.06,0],[.065,c*.6],[.025,c*.8],[.025,c],[0,c]]:l===1?[[0,0],[.04,0],[.075,c*.35],[.05,c*.7],[.02,c*.8],[.02,c],[0,c]]:[[0,0],[.05,0],[.05,c*.85],[.03,c*.9],[.03,c],[0,c]],u=ve(h,Tt("potion"+a,()=>new ee({color:a,emissive:a,emissiveIntensity:.55,roughness:.08,transparent:!0,opacity:.85,clearcoat:1})),18);u.position.set(-.46+o*.23,s+.02,.02),n.add(u);let f=N(new xt(.022,.018,.04,8),$.std("#b08050",.9));f.position.set(u.position.x,s+.02+c+.015,.02),n.add(f)}}),n};pe.crystalball=()=>{let n=new nt,t=Vn(1);n.add(ve([[0,0],[.24,0],[.24,.04],[.1,.1],[.06,.5],[.09,.8],[.14,.86],[0,.86]],t,28)),[0,2.1,4.2].forEach(r=>n.add(ce([Bt(Math.sin(r)*.13,.84,Math.cos(r)*.13),Bt(Math.sin(r)*.17,.92,Math.cos(r)*.17),Bt(Math.sin(r)*.12,1,Math.cos(r)*.12)],.012,es(),10,5)));let e=N(new Rt(.17,40,28),Tt("cball",()=>new ee({color:"#d8c8ff",roughness:.02,transmission:.6,thickness:.4,transparent:!0,opacity:.6,clearcoat:1,emissive:"#5a2aa8",emissiveIntensity:.25})));e.position.y=1.03,n.add(e);let i=N(new Rt(.08,20,14),$.glow("#b88aff",1.4),{cast:!1});i.position.y=1.03,n.add(i);let s=[];for(let r=0;r<=40;r++){let o=r/40,a=o*9;s.push(Bt(Math.cos(a)*.1*(1-o*.5),.95+o*.16,Math.sin(a)*.1*(1-o*.5)))}return n.add(ce(s,.006,$.glow("#e8d8ff",1.2),60,4)),n};pe.rocker=()=>{let n=new nt,t=Vn(2,"#c8945a");[-.28,.28].forEach(r=>{let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push(Bt(r,.05+(c-.5)*(c-.5)*.5,-.45+c*.95))}n.add(ce(o,.025,t,20,6))}),[[-.24,-.2],[.24,-.2],[-.24,.25],[.24,.25]].forEach(([r,o])=>n.add(at(N(new xt(.025,.025,.44,8),t),r,.3,o))),n.add(at(new Gt(new hn(.58,.05,.52,2,.02),t),0,.5,.03)),[-.24,.24].forEach(r=>n.add(at(N(new xt(.022,.025,.95,8),t),r,.95,-.22,-.12)));for(let r=0;r<6;r++)n.add(at(N(new se(.035,.7,.02),t),-.2+r*.08,.9,-.25,-.12));n.add(at(new Gt(new hn(.6,.08,.06,2,.02),t),0,1.4,-.29,-.12)),[-.3,.3].forEach(r=>n.add(ce([Bt(r,.72,-.2),Bt(r,.75,.05),Bt(r,.7,.28)],.02,t,10,6)));let e=Tt("knit",()=>new ee({map:Fe("knitT",128,128,(r,o,a)=>{r.fillStyle="#c84a5a",r.fillRect(0,0,o,a);for(let c=0;c<a;c+=8)for(let l=0;l<o;l+=8)r.fillStyle=Math.floor(c/32)%2?"#f0d8b0":"#d85a6a",r.beginPath(),r.ellipse(l+2,c+4,2.5,4,.5,0,7),r.ellipse(l+6,c+4,2.5,4,-.5,0,7),r.fill()}),roughness:.95,sheen:1,sheenColor:new kt("#ffd0d0"),side:$t})),i=N(new ye(.56,.62,6,8),e);i.position.set(0,1.02,-.2),i.rotation.x=-.12,n.add(i);let s=new Gt(new hn(.56,.05,.22,2,.02),e);return s.position.set(0,.55,-.08),s.castShadow=s.receiveShadow=!0,n.add(s),n};pe.owlperch=()=>{let n=new nt,t=Vn(1);n.add(ve([[0,0],[.26,0],[.26,.05],[.05,.08],[0,.08]],t,24)),n.add(at(N(new xt(.035,.045,1.3,10),t),0,.72,0)),n.add(gi([Bt(-.32,1.36,0),Bt(0,1.38,0),Bt(.32,1.37,0)],.035,.028,ei()));let e=Tt("owlF",()=>new vt({map:Fe("owlT",128,128,(a,c,l)=>{a.fillStyle="#8a6a4a",a.fillRect(0,0,c,l);for(let h=0;h<l;h+=6)for(let u=h%12/2;u<c;u+=8)a.fillStyle="rgba(240,220,190,.6)",a.beginPath(),a.arc(u,h,2,0,Math.PI),a.fill()}),roughness:.9})),i=N(new Rt(.17,24,18),e);i.scale.set(1,1.25,.95),i.position.set(.05,1.6,0),n.add(i);let s=N(new Rt(.12,20,14),$.std("#e8d8c0",.9));s.scale.set(1,1.3,.6),s.position.set(.05,1.57,.1),n.add(s);let r=N(new Rt(.14,24,18),e);r.scale.set(1.1,.9,1),r.position.set(.05,1.86,.01),n.add(r),[-1,1].forEach(a=>{let c=N(new Te(.055,20),$.std("#f0e0c8",.9));c.position.set(.05+a*.06,1.87,.13),n.add(c);let l=N(new fe(.025,.006,6,12,Math.PI),$.std("#3a2a1a",.6));l.position.set(.05+a*.06,1.87,.135),l.rotation.z=Math.PI,n.add(l);let h=N(new je(.03,.08,6),e);h.position.set(.05+a*.09,1.98,0),h.rotation.z=-a*.3,n.add(h);let u=N(new Rt(.1,16,12),e);u.scale.set(.35,1,.8),u.position.set(.05+a*.15,1.6,-.01),n.add(u)});let o=N(new je(.018,.05,6),$.std("#d8a83a",.5));return o.position.set(.05,1.83,.15),o.rotation.x=Math.PI*.85,n.add(o),[-.03,.03].forEach(a=>n.add(at(N(new Rt(.02,8,6),$.std("#d8a83a",.5)),.05+a,1.41,.04))),n};pe.rainbarrel=()=>{let n=new nt,t=.95,e=Tt("staves",()=>new vt({map:Fe("stavesT",256,128,(o,a,c)=>{for(let l=0;l<a;l+=16)o.fillStyle=`hsl(28,${35+l%48/4}%,${32+l%32/4}%)`,o.fillRect(l,0,16,c),o.fillStyle="rgba(0,0,0,.35)",o.fillRect(l,0,1.5,c)}),roughness:.85}));n.add(ve([[0,0],[.32,0],[.38,t*.25],[.4,t*.5],[.38,t*.75],[.33,t],[.3,t],[0,t*.9]],e,32)),[.08,.3,.65,.88].forEach(o=>{let a=.32+Math.sin(o*Math.PI)*.085,c=N(new fe(a+.008,.012,6,40),Mc());c.rotation.x=Math.PI/2,c.position.y=t*o,n.add(c)});let i=N(new Te(.31,32),Tt("barrelW",()=>new ee({color:"#2a5a6a",roughness:.05,clearcoat:1,metalness:.1})),{cast:!1});i.rotation.x=-Math.PI/2,i.position.y=t-.06,n.add(i);let s=ke("heart",.08,.08,.1,.1,"#d8c060");s.rotation.x=-Math.PI/2+.1,s.position.set(.1,t-.055,.05),n.add(s),n.add(ce([Bt(0,.2,.38),Bt(0,.2,.45),Bt(0,.15,.48)],.02,es(),8,6));let r=N(new se(.06,.02,.02),es());return r.position.set(0,.24,.44),n.add(r),n};pe.globe=()=>{let n=new nt,t=Vn(1);[0,2.1,4.2].forEach(a=>n.add(ce([Bt(0,.55,0),Bt(Math.sin(a)*.2,.25,Math.cos(a)*.2),Bt(Math.sin(a)*.3,0,Math.cos(a)*.3)],.025,t,12,6))),n.add(at(N(new xt(.05,.07,.12,12),t),0,.6,0));let e=N(new fe(.31,.012,8,48),es());e.position.y=.98,e.rotation.set(0,0,.4),n.add(e);let i=N(new fe(.33,.016,8,48),es());i.rotation.x=Math.PI/2,i.position.y=.98,n.add(i);let s=Tt("starGlobe",()=>new vt({roughness:.4,map:Fe("starMap",512,256,(a,c,l)=>{a.fillStyle="#16204a",a.fillRect(0,0,c,l);let h=we(77);for(let u=0;u<260;u++)a.fillStyle=`rgba(255,${220+h()*35},${150+h()*80},${.5+h()*.5})`,a.beginPath(),a.arc(h()*c,h()*l,.6+h()*1.6,0,7),a.fill();a.strokeStyle="rgba(230,200,120,.6)",a.lineWidth=1;for(let u=0;u<12;u++){a.beginPath();let f=h()*c,d=h()*l;a.moveTo(f,d);for(let p=0;p<4;p++)f+=(h()-.5)*60,d+=(h()-.5)*40,a.lineTo(f,d),a.arc(f,d,2,0,7);a.stroke()}a.strokeStyle="rgba(230,200,120,.25)";for(let u=0;u<c;u+=c/12)a.beginPath(),a.moveTo(u,0),a.lineTo(u,l),a.stroke();for(let u=l/6;u<l;u+=l/6)a.beginPath(),a.moveTo(0,u),a.lineTo(c,u),a.stroke()})})),r=N(new Rt(.28,40,28),s);r.position.y=.98,r.rotation.z=.4,n.add(r);let o=N(new Rt(.025,10,8),es());return o.position.set(-.12,1.27,0),n.add(o),n};pe.herbrack=()=>{let n=new nt,t=Vn(0,"#d8b080");[0,.35].forEach(i=>n.add(at(N(new xt(.025,.025,1.4,8),t),0,i,0,0,0,Math.PI/2))),[-.68,.68].forEach(i=>n.add(at(N(new se(.05,.42,.05),t),i,.17,0))),[-.6,.6].forEach(i=>n.add(ce([Bt(i,.36,0),Bt(i*.5,1.2,0),Bt(0,1.75,0)],.006,$.std("#c8b08a",.9),6,4)));let e=[["dry","#d8c8a0"],["long","#a8c890"],["fern","#b8c8a0"],["dry","#c8a888"],["long","#c8b8e8"]];for(let i=0;i<9;i++){let s=-.56+i*.14,r=i%2?.35:0,[o,a]=e[i%e.length];n.add(ce([Bt(s,r,0),Bt(s,r-.08,0)],.004,$.std("#c8b08a",.9),2,4));let c=N(new xt(.02,.02,.025,8),$.std("#8a5a3a",.8));c.position.set(s,r-.09,0),n.add(c);for(let l=0;l<6;l++){let h=ke(o,.24+l%3*.04,.07,.15,.2,a);h.position.set(s,r-.09,0),h.rotation.set(Math.PI+(l-2.5)*.12,l*1.05,(l-2.5)*.1),n.add(h)}if(i%4===1)for(let l=0;l<8;l++){let h=N(new Rt(.012,6,4),$.std("#b88ad8",.6));h.position.set(s+(l%3-1)*.02,r-.25-l%4*.03,(l%2-.5)*.02),n.add(h)}}return n.position.y=0,n};pe.fairylights=()=>{let n=new nt,t=1.5,e=.35,i=[];for(let o=0;o<=24;o++){let a=o/24*2-1;i.push(Bt(a*t,1.75-e*(1-a*a),Math.sin(o)*.02))}n.add(ce(i,.009,$.std("#3a3a2a",.7),60,4));let s=new ln(i),r=["#ffd88a","#ffb8e0","#a8e0ff","#c8ffb0"];for(let o=0;o<22;o++){let a=s.getPointAt((o+.5)/22),c=N(new Rt(.05,12,10),$.glow(r[o%4],2.2),{cast:!1});c.scale.y=1.3,c.position.copy(a).add(Bt(0,-.04,0)),n.add(c),n.add(ce([a,a.clone().add(Bt(0,-.02,0))],.003,$.std("#3a3a2a",.7),2,3))}return n};pe.nookrug=()=>{let n=new nt,t=N(new Te(1,64),Tt("nookRug",()=>new vt({roughness:1,map:Fe("nookRugT",512,512,(o,a,c)=>{let l=a/2,h=["#7a3a6a","#d8a84a","#3a5a7a","#e8d8c0","#9a4a3a"];for(let f=a/2;f>0;f-=18)o.fillStyle=h[Math.floor(f/18)%h.length],o.beginPath(),o.arc(l,l,f,0,7),o.fill();let u=we(3);for(let f=0;f<3e3;f++)o.fillStyle=`rgba(0,0,0,${u()*.08})`,o.fillRect(u()*a,u()*c,2,2)})})),{cast:!1});t.rotation.x=-Math.PI/2,t.position.y=.012,n.add(t);let e=N(new fe(1,.015,4,64),$.fabric("#e8d8c0"));e.rotation.x=Math.PI/2,e.position.y=.012,n.add(e),[[-.38,.1,"#5a8a7a"],[.35,-.2,"#d8a84a"]].forEach(([o,a,c])=>{let l=new Gt(new hn(.55,.16,.55,3,.07),$.fabric(c));l.position.set(o,.09,a),l.rotation.y=o*2,l.castShadow=l.receiveShadow=!0,n.add(l);let h=N(new Rt(.025,8,6),$.fabric("#ffffff"));h.position.set(o,.175,a),n.add(h)}),["#7a2f3a","#2f5a7a","#4a7a3a","#c89a3a"].forEach((o,a)=>{let c=new Gt(new hn(.26-a*.02,.05,.19,2,.008),$.std(o,.7));c.position.set(.1,.04+a*.05,.42),c.rotation.y=a*.25,c.castShadow=!0,n.add(c)});let s=ve([[0,0],[.045,0],[.05,.1],[.045,.1],[.04,.01],[0,.01]],$.glaze("#e86a4a"),18);s.position.set(-.05,.02,-.4),n.add(s);let r=N(new Te(.042,16),$.std("#6a3a1a",.2));return r.rotation.x=-Math.PI/2,r.position.set(-.05,.11,-.4),n.add(r),n};pe.plantladder=()=>{let n=new nt,t=Vn(0,"#e0c090"),e=1.56,i=[[.34,.5,.42],[.86,0,.42],[1.38,-.5,.42]];return[-1,1].forEach(s=>{let r=s*(e/2-.03),o=N(new se(.06,.06,1.62),t);o.position.set(r,.9,-0),o.rotation.x=Math.atan2(1.04,1),n.add(o),[[.71,.34],[.21,.86],[-.29,1.38]].forEach(([c,l])=>{let h=N(new se(.05,l,.05),t);h.position.set(r,l/2,c),n.add(h)});let a=N(new se(.05,1.4,.05),t);a.position.set(r,.7,-.71),n.add(a)}),i.forEach(([s,r,o])=>{let a=new Gt(new hn(e,.05,o,2,.012),Vn(1));a.position.set(0,s,r),a.castShadow=a.receiveShadow=!0,n.add(a);let c=N(new se(e,.06,.02),t);c.position.set(0,s+.04,r+o/2),n.add(c)}),n.userData.standSlots=[],i.forEach(([s,r])=>[-.38,.38].forEach(o=>n.userData.standSlots.push([o,s+.025,r,1.3,.74]))),n};pe.bistro=()=>{let n=new nt,t=Mc(),e=Tt("marble",()=>new ee({roughness:.25,clearcoat:.6,map:Fe("marbleT",256,256,(r,o,a)=>{r.fillStyle="#f2eee6",r.fillRect(0,0,o,a);let c=we(5);for(let l=0;l<14;l++){r.strokeStyle=`rgba(150,140,130,${.15+c()*.3})`,r.lineWidth=.6+c()*1.6,r.beginPath();let h=c()*o,u=0;for(r.moveTo(h,u);u<a;)h+=(c()-.5)*30,u+=10+c()*20,r.lineTo(h,u);r.stroke()}})})),i=N(new xt(.48,.48,.05,40),e);i.position.y=.76,n.add(i);let s=N(new fe(.48,.015,6,48),t);return s.rotation.x=Math.PI/2,s.position.y=.76,n.add(s),n.add(at(N(new xt(.03,.03,.62,10),t),0,.42,0)),[0,2.1,4.2].forEach(r=>{n.add(ce([Bt(0,.2,0),Bt(Math.sin(r)*.2,.08,Math.cos(r)*.2),Bt(Math.sin(r)*.32,.02,Math.cos(r)*.32),Bt(Math.sin(r)*.36,.06,Math.cos(r)*.36)],.02,t,16,6));let o=N(new fe(.06,.012,6,20,Math.PI*1.5),t);o.position.set(Math.sin(r)*.12,.62,Math.cos(r)*.12),o.rotation.y=r+Math.PI/2,n.add(o)}),n.userData.standSlots=[[-.2,.785,.05,1.8,.85],[.22,.785,-.07,1.8,.85]],n};pe.plantcart=()=>{let n=new nt,t=Vn(2),e=Mc();return[.3,.96].forEach(i=>{let s=new Gt(new hn(1.2,.05,.56,2,.015),t);s.position.y=i,s.castShadow=s.receiveShadow=!0,n.add(s),[[0,.29],[0,-.29]].forEach(([r,o])=>n.add(at(N(new se(1.2,.08,.025),t),r,i+.05,o))),[-.6,.6].forEach(r=>n.add(at(N(new se(.025,.08,.56),t),r,i+.05,0)))}),[[-.56,-.25],[.56,-.25],[-.56,.25],[.56,.25]].forEach(([i,s])=>n.add(at(N(new xt(.02,.02,.94,8),e),i,.57,s))),[[-.5,-.27],[.5,-.27],[-.5,.27],[.5,.27]].forEach(([i,s])=>{let r=N(new xt(.08,.08,.04,20),$.std("#2a2a2a",.6));r.rotation.x=Math.PI/2,r.position.set(i,.08,s+Math.sign(s)*.03),n.add(r);let o=N(new xt(.03,.03,.05,10),es());o.rotation.x=Math.PI/2,o.position.copy(r.position),n.add(o)}),n.add(ce([Bt(.6,.99,-.25),Bt(.78,1.14,-.25),Bt(.78,1.14,.25),Bt(.6,.99,.25)],.018,e,20,6)),n.userData.standSlots=[[-.3,.965,0,1.8,.72],[.28,.965,0,1.8,.72],[-.3,.325,0,.6,.66],[.28,.325,0,.6,.66]],n};pe.pedestal=()=>{let n=new nt,t=xc();n.add(at(new Gt(new hn(.5,.1,.5,2,.02),t),0,.05,0));let e=new xt(.15,.17,.66,24,1);{let r=e.attributes.position;for(let o=0;o<r.count;o++){let a=Math.atan2(r.getZ(o),r.getX(o)),c=1-Math.pow(Math.abs(Math.cos(a*6)),8)*.06;r.setX(o,r.getX(o)*c),r.setZ(o,r.getZ(o)*c)}e.computeVertexNormals()}n.add(at(N(e,t),0,.43,0)),n.add(ve([[0,0],[.2,0],[.22,.03],[.17,.06],[0,.06]],t,24)).position.y=.1,n.add(at(ve([[0,0],[.17,0],[.24,.05],[.26,.08],[0,.08]],t,24),0,.76,0)),n.add(at(new Gt(new hn(.54,.06,.54,2,.015),t),0,.87,0));let i=[];for(let r=0;r<=10;r++){let o=r/10;i.push(Bt(Math.cos(o*6)*.18,.12+o*.7,Math.sin(o*6)*.18))}n.add(ce(i,.006,zo("#3a6a2a"),40,4));let s=new ln(i);for(let r=1;r<10;r++){let o=ke("heart",.07,.065,.3,.3);o.position.copy(s.getPointAt(r/10)),o.rotation.set(.2,r*1.3,.4),n.add(o)}return n.userData.standSlots=[[0,.9,0,2.2,1.05]],n};pe.etagere=()=>{let n=new nt,t=$.metal("#e8e4dc",.4),e=[.22,1.12,2.02];[0,2.1,4.2].forEach(s=>n.add(ce([Bt(Math.sin(s)*.34,0,Math.cos(s)*.34),Bt(Math.sin(s)*.32,1,Math.cos(s)*.32),Bt(Math.sin(s)*.29,2.2,Math.cos(s)*.29)],.012,t,12,6))),e.forEach((s,r)=>{let o=.34-r*.02,a=N(new fe(o,.01,6,40),t);a.rotation.x=Math.PI/2,a.position.y=s+.03,n.add(a);for(let l=0;l<8;l++){let h=l/8*Math.PI,u=N(new xt(.005,.005,o*2,4),t);u.rotation.set(0,h,Math.PI/2),u.position.y=s,n.add(u)}let c=N(new Te(o,32),Tt("etGl",()=>new ee({color:"#e8f4ff",roughness:.05,transparent:!0,opacity:.35,side:$t})));c.rotation.x=-Math.PI/2,c.position.y=s+.006,n.add(c)});let i=N(new Rt(.03,10,8),es());return i.position.y=2.23,n.add(i),n.userData.standSlots=e.map((s,r)=>[0,s+.012,0,r===2?1.1:.86,.72]),n};pe.stumpstool=()=>{let n=new nt,t=new xt(.34,.42,.5,28,3);{let o=t.attributes.position;for(let a=0;a<o.count;a++){let c=Math.atan2(o.getZ(a),o.getX(a)),l=o.getY(a),h=1+Math.sin(c*7)*.04+(l<-.2?Math.max(0,Math.sin(c*4))*.18:0);o.setX(a,o.getX(a)*h),o.setZ(a,o.getZ(a)*h)}t.computeVertexNormals()}n.add(at(N(t,ei()),0,.25,0));let e=N(new Te(.34,32),Tt("logTop",()=>new vt({map:Fe("logRings",128,128,(o,a,c)=>{o.fillStyle="#c8a070",o.fillRect(0,0,a,c);for(let l=4;l<a/2;l+=5)o.strokeStyle=`rgba(110,70,30,${.25+l%3*.1})`,o.lineWidth=1.5,o.beginPath(),o.arc(a/2,c/2,l,0,7),o.stroke()}),roughness:.8})));e.rotation.x=-Math.PI/2,e.position.y=.501,n.add(e);let i=Xr(.12,.2,.6);i.position.set(.32,.18,.15),i.rotation.z=-1.2,n.add(i);let s=ve([[0,0],[.012,0],[.008,.06],[0,.06]],$.std("#f4ecd8",.7),10);s.position.set(-.3,.02,.32),n.add(s);let r=ve([[0,.04],[.03,.03],[.045,.01],[.04,0],[0,.005]],$.std("#d8a04a",.5),16);return r.position.set(-.3,.075,.32),n.add(r),n.userData.standSlots=[[0,.5,0,2.2,1.05]],n};var Yr=640,qr=1100,bc=320,Sc=1080,Au={},r0=!1;function A_(){if(Au.body)return;let n={body:"img/witch_body.png",head:"img/witch_head.png",blink:"img/witch_head_blink.png"},t=3;Object.entries(n).forEach(([e,i])=>{let s=new Image;s.onload=()=>{--t===0&&(r0=!0)},s.src=i,Au[e]=s})}var Tc=document.createElement("canvas");Tc.width=Yr;Tc.height=qr;var tt=Tc.getContext("2d",{willReadFrequently:!0}),C_=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");for(let e=0;e<2600;e++)t.fillStyle=Math.random()<.5?"rgba(255,235,210,.05)":"rgba(0,0,0,.10)",t.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,1+Math.random()*2);return tt.createPattern(n,"repeat")})();function s0(n,t,e,i,s,r){tt.save(),tt.translate(n,t),tt.rotate(-e);let o=175,a=200;tt.fillStyle=r?"#1c1922":"#2a2632",tt.beginPath(),tt.moveTo(-17,0),tt.lineTo(17,0),tt.lineTo(14,o),tt.lineTo(-14,o),tt.fill(),tt.translate(0,o),tt.rotate(i);let c=tt.createLinearGradient(-14,0,14,0);c.addColorStop(0,r?"#16131b":"#221e29"),c.addColorStop(.5,r?"#2a2632":"#3e3848"),c.addColorStop(1,r?"#14111a":"#1e1a24"),tt.fillStyle=c,tt.beginPath(),tt.moveTo(-14,0),tt.lineTo(14,0),tt.lineTo(11,a-40),tt.lineTo(-11,a-40),tt.fill(),tt.translate(0,a-52),tt.rotate(e-i+s*.004);let l=tt.createLinearGradient(-16,0,22,56);l.addColorStop(0,r?"#6a4224":"#9a6232"),l.addColorStop(1,r?"#2a1608":"#4a2a12"),tt.fillStyle=l,tt.beginPath(),tt.moveTo(-15,0),tt.lineTo(14,0),tt.lineTo(15,38),tt.quadraticCurveTo(44,38,46,54),tt.lineTo(-17,56),tt.closePath(),tt.fill(),tt.fillStyle="#1e1006",tt.fillRect(-18,52,66,7),tt.strokeStyle="rgba(240,210,160,.55)",tt.lineWidth=2;for(let h=0;h<4;h++)tt.beginPath(),tt.moveTo(-6,6+h*8),tt.lineTo(8,10+h*8),tt.stroke();tt.fillStyle="rgba(255,225,180,.22)",tt.fillRect(-11,4,4,30),tt.restore()}function P_(n,t,e=330,i=146,s=0){i+=s;let a=f=>e+Math.sin(f*Math.PI*4+n*3)*6+Math.sin(f*Math.PI)*8,c=()=>{tt.beginPath(),tt.moveTo(-98,0),tt.lineTo(98,0),tt.bezierCurveTo(116,120,i+t*30,230,i+t*40,a(1));for(let f=10;f>=0;f--){let d=f/10;tt.lineTo(-i+t*40+d*(i*2),a(d))}tt.bezierCurveTo(-i+t*30,230,-116,120,-98,0),tt.closePath()};c();let l=tt.createLinearGradient(-i,0,i,0);l.addColorStop(0,"#1a1614"),l.addColorStop(.3,"#342c26"),l.addColorStop(.55,"#40362d"),l.addColorStop(.8,"#2c2520"),l.addColorStop(1,"#16120f"),tt.fillStyle=l,tt.fill(),tt.save(),c(),tt.clip();for(let f=0;f<9;f++){let d=-88+f*24,p=-i+14+f*40+t*40,y=tt.createLinearGradient(p-18,0,p+18,0);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(.5,f%2?"rgba(0,0,0,.32)":"rgba(255,220,180,.09)"),y.addColorStop(1,"rgba(0,0,0,0)"),tt.fillStyle=y,tt.beginPath(),tt.moveTo(d-5,0),tt.lineTo(d+5,0),tt.lineTo(p+20,e+20),tt.lineTo(p-20,e+20),tt.fill()}tt.fillStyle="rgba(78,68,58,.55)",tt.beginPath(),tt.moveTo(-62,0),tt.lineTo(62,0),tt.lineTo(78+t*30,270),tt.quadraticCurveTo(0+t*30,284,-78+t*30,270),tt.fill(),tt.strokeStyle="rgba(210,180,130,.45)",tt.setLineDash([6,5]),tt.lineWidth=2.2,tt.beginPath(),tt.moveTo(-72+t*30,262),tt.quadraticCurveTo(t*30,276,72+t*30,262),tt.stroke(),tt.setLineDash([]),tt.fillStyle="rgba(60,50,42,.9)",tt.beginPath(),tt.roundRect(18+t*12,120,46,40,6),tt.fill(),tt.strokeStyle="rgba(210,180,130,.4)",tt.setLineDash([4,4]),tt.stroke(),tt.setLineDash([]),tt.fillStyle=C_,tt.fillRect(-260,-20,520,400);let h=tt.createLinearGradient(0,e-60,0,e+20);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,.5)"),tt.fillStyle=h,tt.fillRect(-260,e-60,520,90);let u=tt.createLinearGradient(0,0,0,40);u.addColorStop(0,"rgba(0,0,0,.45)"),u.addColorStop(1,"rgba(0,0,0,0)"),tt.fillStyle=u,tt.fillRect(-260,0,520,40),tt.restore(),tt.fillStyle="#5a3418",tt.beginPath(),tt.roundRect(-104,-14,104*2,22,6),tt.fill(),tt.fillStyle="rgba(255,210,150,.25)",tt.fillRect(-98,-11,98*2,3),tt.fillStyle="#6b3f1e",tt.beginPath(),tt.roundRect(-92,-6,44,46,8),tt.fill(),tt.fillStyle="#4a2a12",tt.beginPath(),tt.roundRect(-92,-6,44,16,6),tt.fill(),tt.fillStyle="#e0b44c",tt.beginPath(),tt.arc(-70,8,4,0,7),tt.fill()}var Ec=[];function I_(n){if(tt.clearRect(0,0,Yr,qr),!r0)return;let{body:t,head:e,blink:i}=Au,s=n.walk?n.ph:0,r=n.walk?Math.sin(s):0,o=n.walk?Math.abs(Math.cos(s))*9:Math.sin(n.t*2.2)*1.5;tt.save(),tt.translate(bc,Sc),tt.scale(n.face,1);let a=-378-o,c=r*.32,l=n.walk?Math.max(0,Math.cos(s))*.55:0,h=n.walk?Math.max(0,-Math.cos(s))*.55:0;if(s0(-34,a,-c,h,0,!0),s0(34,a,c,l,0,!1),tt.translate(0,-o),tt.rotate((n.lean||0)+r*.015),tt.save(),tt.translate(0,-400),P_(s,r*.12+(n.lean||0)*.6),tt.restore(),tt.save(),tt.translate(-240*.88,-400-632*.88),tt.scale(.88,.88),tt.drawImage(t,0,0),tt.save(),tt.translate(255,320),tt.rotate((n.tilt||0)-r*.015),tt.translate(-255,-320),tt.drawImage(n.blink?i:e,0,0),tt.restore(),tt.restore(),n.water>.75&&n.canvasDrops){let u=n.lean||0,f=101,d=-488;for(let p=0;p<2;p++)Ec.push({x:f*Math.cos(u)-d*Math.sin(u),y:f*Math.sin(u)+d*Math.cos(u)-o,vx:3+Math.random()*1.5,vy:1+Math.random(),r:4+Math.random()*3,life:1})}tt.restore(),tt.save(),tt.translate(bc,Sc),tt.scale(n.face,1);for(let u=Ec.length-1;u>=0;u--){let f=Ec[u];if(f.x+=f.vx,f.y+=f.vy,f.vy+=.7,f.life-=.02,f.life<=0||f.y>-150||f.x>bc-6){Ec.splice(u,1);continue}tt.globalAlpha=Math.min(1,f.life+.2),tt.fillStyle="rgba(160,215,255,.95)",tt.beginPath(),tt.arc(f.x,f.y,f.r,0,7),tt.fill()}tt.globalAlpha=1,tt.restore()}function o0(n,t=2.75){A_();let e=new Ti(Tc);e.colorSpace=en,e.anisotropy=4;let i=t/(Sc-70),s=Yr*i,r=qr*i,o=new ye(s,r);o.translate((Yr/2-bc)*i,r/2-(qr-Sc)*i,0);let a=new yn({map:e,color:n||"#ffffff",transparent:!0,alphaTest:.08,side:$t,fog:!1}),c=new Gt(o,a);c.castShadow=!0,c.customDepthMaterial=new vs({depthPacking:Gr,map:e,alphaTest:.5}),c.userData.witchCard=!0,c.userData.solid=h=>{if(!h)return!0;let u=Math.floor(h.x*Yr),f=Math.floor((1-h.y)*qr);return u<0||f<0||u>=Yr||f>=qr?!1:tt.getImageData(u,f,1,1).data[3]>60};let l=new nt;return l.add(c),l.userData={tap:"witch",walker:!0,card:c,update:h=>{I_(h),e.needsUpdate=!0}},l}function Wn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function D_(n,t,e){let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)}function As(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=n-i,a=t-s,c=e-r,l=o*o*(3-2*o),h=a*a*(3-2*a),u=c*c*(3-2*c),f=(p,y,m)=>p+(y-p)*m,d=(p,y,m)=>D_(i+p,s+y,r+m);return f(f(f(d(0,0,0),d(1,0,0),l),f(d(0,1,0),d(1,1,0),l),h),f(f(d(0,0,1),d(1,0,1),l),f(d(0,1,1),d(1,1,1),l),h),u)}var yi=(n,t,e)=>As(n,t,e)*.55+As(n*2.1,t*2.1,e*2.1)*.3+As(n*4.3,t*4.3,e*4.3)*.15,Nn=(n,t,e,i=1)=>`hsla(${n},${t}%,${e}%,${i})`,Cu={};function Hn(n,t,e,i){if(Cu[n])return Cu[n];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d");e(r,t);let o=new Ti(s);return o.colorSpace=en,o.anisotropy=8,i&&(o.wrapS=o.wrapT=Xi),Cu[n]=o}var Rs=(n,t,e)=>new D(n,t,e);function L_(n){return Hn("ground:"+JSON.stringify(n),1024,(t,e)=>{let i=Wn(7);t.fillStyle=n.base,t.fillRect(0,0,e,e);let[s,r,o,a,c,l]=n.tone,h=()=>Nn(s+i()*(r-s),o+i()*(a-o),c+i()*(l-c));if(n.kind==="grass"||n.kind==="moss"){let u=n.kind==="moss";for(let f=0;f<(u?3e4:52e3);f++){let d=i()*e,p=i()*e,y=(u?2:4)+i()*(u?4:10),m=-Math.PI/2+(i()-.5)*(u?6:.9);t.strokeStyle=h(),t.lineWidth=.8+i()*1.4,t.beginPath(),t.moveTo(d,p),t.lineTo(d+Math.cos(m)*y,p+Math.sin(m)*y),t.stroke()}}else if(n.kind==="sand"||n.kind==="snow"){for(let u=0;u<4e4;u++)t.fillStyle=h(),t.fillRect(i()*e,i()*e,1+i()*2,1+i()*2);t.lineWidth=3;for(let u=0;u<e;u+=14+i()*10){t.strokeStyle=n.kind==="snow"?"rgba(150,170,210,0.10)":"rgba(90,60,30,0.10)",t.beginPath();for(let f=0;f<=e;f+=16)t.lineTo(f,u+Math.sin(f*.02+u)*5);t.stroke()}}else{for(let u=0;u<3e3;u++)t.fillStyle=h(),t.globalAlpha=.5,t.beginPath(),t.ellipse(i()*e,i()*e,2+i()*14,2+i()*9,i()*3,0,7),t.fill();t.globalAlpha=1;for(let u=0;u<2e4;u++)t.fillStyle=h(),t.fillRect(i()*e,i()*e,1+i()*2,1+i()*2)}for(let u=0;u<900;u++)t.fillStyle=`rgba(60,45,30,${.08+i()*.12})`,t.beginPath(),t.arc(i()*e,i()*e,1+i()*2.5,0,7),t.fill()},!0)}function a0(n){return Hn("gravel"+n,512,(t,e)=>{let i=Wn(11);t.fillStyle=n,t.fillRect(0,0,e,e);let s={};new kt(n).getHSL(s);for(let r=0;r<9e3;r++){let o=i()*e,a=i()*e,c=1.2+i()*3.4;t.fillStyle="rgba(0,0,0,0.25)",t.beginPath(),t.ellipse(o+.8,a+.8,c,c*.75,i()*3,0,7),t.fill(),t.fillStyle=Nn(s.h*360+(i()-.5)*20,Math.min(100,s.s*100*(.5+i())),Math.min(92,s.l*100*(.7+i()*.6))),t.beginPath(),t.ellipse(o,a,c,c*.75,i()*3,0,7),t.fill()}},!0)}function U_(){return Hn("soil",512,(n,t)=>{let e=Wn(13);n.fillStyle="#4a3526",n.fillRect(0,0,t,t);for(let i=0;i<12e3;i++)n.fillStyle=Nn(22+e()*12,25+e()*20,12+e()*18),n.fillRect(e()*t,e()*t,1+e()*3,1+e()*3)},!0)}function Pu(n,t=30,e=0){return Hn("leaf"+n+":"+t+":"+e,512,(i,s)=>{let r=Wn(n*7+t);i.fillStyle=Nn(n,t,Math.max(4,9+e*.6)),i.fillRect(0,0,s,s);for(let o=0;o<5200;o++){let a=r()*s,c=r()*s,l=3+r()*6,h=11+e+r()*24;i.save(),i.translate(a,c),i.rotate(r()*6.3),i.fillStyle=Nn(n-10+r()*22,Math.min(100,t*.75+r()*t*.7),h),i.beginPath(),i.ellipse(0,0,l,l*.45,0,0,7),i.fill(),i.strokeStyle=Nn(n,t,h+10),i.lineWidth=.6,i.beginPath(),i.moveTo(-l,0),i.lineTo(l,0),i.stroke(),i.restore()}},!0)}function N_(n=30){return Hn("bark"+n,256,(t,e)=>{let i=Wn(17);t.fillStyle=Nn(n,22,23),t.fillRect(0,0,e,e);for(let s=0;s<260;s++){let r=i()*e;t.strokeStyle=Nn(n-5+i()*10,12+i()*12,10+i()*22),t.lineWidth=1+i()*3,t.beginPath(),t.moveTo(r,0);for(let o=0;o<=e;o+=16)t.lineTo(r+Math.sin(o*.05+s)*3,o);t.stroke()}},!0)}function c0(n=75,t=34,e=0){return Hn("blade"+n+":"+t+":"+e,256,(i,s)=>{let r=Wn(19);for(let o=0;o<70;o++){let a=s*.1+r()*s*.8,c=s*(.45+r()*.55),l=(r()-.5)*60,h=2+r()*3;i.fillStyle=Nn(n-12+r()*30,t*.75+r()*t*.65,18+e+r()*22),i.beginPath(),i.moveTo(a-h,s),i.quadraticCurveTo(a+l*.3,s-c*.6,a+l,s-c),i.quadraticCurveTo(a+l*.3+h*.4,s-c*.6,a+h,s),i.fill()}})}function H_(){return Hn("frond",256,(n,t)=>{let e=Wn(29);n.strokeStyle="#5a4a2a",n.lineWidth=4,n.beginPath(),n.moveTo(t/2,t),n.lineTo(t/2,0),n.stroke();for(let i=6;i<t;i+=7){let s=Math.sin(i/t*Math.PI)*t*.48;[-1,1].forEach(r=>{n.strokeStyle=Nn(88+e()*25,40+e()*20,22+e()*16),n.lineWidth=4,n.beginPath(),n.moveTo(t/2,i),n.lineTo(t/2+r*s,i+18),n.stroke()})}})}function F_(){return Hn("bigleaf",256,(n,t)=>{let e=n.createLinearGradient(0,0,t,0);e.addColorStop(0,"#1f4a1a"),e.addColorStop(.5,"#3f7a2a"),e.addColorStop(1,"#1f4a1a"),n.fillStyle=e,n.beginPath(),n.moveTo(t/2,t),n.bezierCurveTo(-t*.1,t*.6,t*.15,t*.05,t/2,0),n.bezierCurveTo(t*.85,t*.05,t*1.1,t*.6,t/2,t),n.fill(),n.strokeStyle="rgba(200,230,150,0.5)",n.lineWidth=2,n.beginPath(),n.moveTo(t/2,t),n.lineTo(t/2,4),n.stroke();for(let i=30;i<t-20;i+=22)[-1,1].forEach(s=>{n.beginPath(),n.moveTo(t/2,i+16),n.quadraticCurveTo(t/2+s*t*.2,i+6,t/2+s*t*.36,i-8),n.stroke()})})}function O_(){return Hn("glow",64,(n,t)=>{let e=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,t,t)})}function B_(){return Hn("lava",512,(n,t)=>{let e=Wn(31);n.fillStyle="#ff7a10",n.fillRect(0,0,t,t);for(let i=0;i<260;i++)n.fillStyle=Nn(10+e()*20,60,6+e()*10),n.beginPath(),n.ellipse(e()*t,e()*t,10+e()*40,8+e()*26,e()*3,0,7),n.fill();for(let i=0;i<1500;i++)n.fillStyle=Nn(40+e()*15,100,60+e()*25),n.fillRect(e()*t,e()*t,2,2)},!0)}function k_(n){return Hn("strata"+n,512,(t,e)=>{let i=Wn(37),s={};new kt(n).getHSL(s);for(let r=0;r<e;r+=3+i()*10)t.fillStyle=Nn(s.h*360+(i()-.5)*12,s.s*100*(.7+i()*.5),s.l*100*(.7+i()*.55)),t.fillRect(0,r,e,14);for(let r=0;r<6e3;r++)t.fillStyle=`rgba(0,0,0,${i()*.15})`,t.fillRect(i()*e,i()*e,2,1+i()*4)},!0)}function Iu(n){return Hn("rock"+n,512,(t,e)=>{let i=Wn(41);t.fillStyle=n,t.fillRect(0,0,e,e);for(let s=0;s<2500;s++)t.fillStyle=`rgba(${i()<.5?"0,0,0":"255,255,255"},${i()*.12})`,t.beginPath(),t.ellipse(i()*e,i()*e,3+i()*20,2+i()*10,i()*3,0,7),t.fill()},!0)}function z_(){return Hn("mossstrand",128,(n,t)=>{let e=Wn(43);for(let i=0;i<40;i++){let s=e()*t;n.strokeStyle=Nn(80+e()*20,15+e()*15,35+e()*20),n.lineWidth=1+e()*2,n.beginPath(),n.moveTo(s,0);for(let r=0;r<t*(.5+e()*.5);r+=6)n.lineTo(s+Math.sin(r*.2+i)*3,r);n.stroke()}})}function G_(n){return Hn("sky:"+JSON.stringify(n),2048,(t,e)=>{let i=Wn(23),s=t.createLinearGradient(0,0,0,e);if(n.stops.forEach(([a,c])=>s.addColorStop(a,c)),t.fillStyle=s,t.fillRect(0,0,e,e),n.sun){let[a,c,l,h]=n.sun,u=t.createRadialGradient(a*e,c*e,0,a*e,c*e,h*e);u.addColorStop(0,l),u.addColorStop(.08,l),u.addColorStop(.2,"rgba(255,220,160,0.45)"),u.addColorStop(1,"rgba(255,200,140,0)"),t.fillStyle=u,t.fillRect(0,0,e,e)}if(n.stars)for(let a=0;a<n.stars;a++){t.fillStyle=`rgba(255,255,255,${.3+i()*.7})`;let c=i()<.05?2.4:1.2;t.fillRect(i()*e,i()*e*.6,c,c)}if(n.aurora)for(let a=0;a<4;a++){let c=e*(.1+a*.06);for(let l=0;l<e;l+=3){let h=c+Math.sin(l*.004+a*2)*60+Math.sin(l*.013+a)*20,u=140+Math.sin(l*.01+a)*90,f=t.createLinearGradient(0,h,0,h+u),d=a%2?"120,255,170":"170,120,255";f.addColorStop(0,`rgba(${d},0)`),f.addColorStop(.25,`rgba(${d},0.45)`),f.addColorStop(1,`rgba(${d},0)`),t.fillStyle=f,t.fillRect(l,h,3,u)}}if(n.moon){let[a,c]=n.moon,l=t.createRadialGradient(a*e,c*e,0,a*e,c*e,160);l.addColorStop(0,"rgba(255,250,230,1)"),l.addColorStop(.18,"rgba(255,250,230,1)"),l.addColorStop(.21,"rgba(255,250,230,0.35)"),l.addColorStop(1,"rgba(255,250,230,0)"),t.fillStyle=l,t.fillRect(0,0,e,e)}if(n.rays)for(let a=0;a<14;a++){let c=i()*e;t.save(),t.translate(c,0),t.rotate((i()-.5)*.4);let l=t.createLinearGradient(0,0,0,e*.8);l.addColorStop(0,"rgba(200,240,255,0.35)"),l.addColorStop(1,"rgba(200,240,255,0)"),t.fillStyle=l,t.fillRect(-20-i()*40,0,40+i()*80,e*.8),t.restore()}let r=n.clouds||0,o=n.cloud||[245,245,248];for(let a=0;a<r;a++){let c=i()*e,l=e*(.1+i()*.38),h=e*(.06+i()*.12)*(1.3-l/e);for(let u=0;u<46;u++){let f=c+(i()-.5)*h*2,d=l+(i()-.6)*h*.45,p=h*(.12+i()*.28),y=.9+i()*.1,m=t.createRadialGradient(f,d-p*.2,0,f,d,p);m.addColorStop(0,`rgba(${o[0]*y|0},${o[1]*y|0},${o[2]*y|0},0.55)`),m.addColorStop(.6,`rgba(${o[0]*.85|0},${o[1]*.86|0},${o[2]*.9|0},0.25)`),m.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=m,t.beginPath(),t.arc(f,d,p,0,7),t.fill()}}})}var Zr={};function ns(n,t=3,e=.38,i=1.6){let s=[n,t,e,i].join(":");if(Zr[s])return Zr[s];let r=new fi(1,t),o=r.attributes.position,a=new D,c=new Float32Array(o.count*3);for(let l=0;l<o.count;l++){a.fromBufferAttribute(o,l);let h=yi(a.x*i+n,a.y*i+n*.7,a.z*i-n);a.multiplyScalar(1+(h-.5)*e*2),o.setXYZ(l,a.x,a.y,a.z);let u=.55+.45*Math.max(0,Math.min(1,(a.y+1)/2))*(.75+h*.5);c[l*3]=c[l*3+1]=c[l*3+2]=u}return r.setAttribute("color",new Ke(c,3)),r.computeVertexNormals(),Zr[s]=r}function l0(){if(Zr.tuft)return Zr.tuft;let n=new Re,t=[],e=[],i=[];for(let s=0;s<3;s++){let r=s*Math.PI/3,o=Math.cos(r)*.5,a=Math.sin(r)*.5,c=t.length/3;t.push(-o,0,-a,o,0,a,o,1,a,-o,1,-a),e.push(0,0,1,0,1,1,0,1),i.push(c,c+1,c+2,c,c+2,c+3)}return n.setAttribute("position",new Qt(t,3)),n.setAttribute("uv",new Qt(e,2)),n.setIndex(i),n.computeVertexNormals(),Zr.tuft=n}var Du={sun:["#fff0d8",2.5],hemi:["#d4e4ff","#55623c",.75],exp:.88},h0={grandma:{sky:{stops:[[0,"#5f8fc9"],[.35,"#8fb3dc"],[.58,"#c9dbe9"],[.68,"#c8d4da"],[1,"#c8d4da"]],clouds:14},fog:["#c8d4da",26,120],light:Du,ground:{kind:"grass",base:"#3f5427",tone:[62,94,22,46,16,40]},apron:"#9b9182",beds:[["mix","side"],["lav","front"]],hedge:!0,trees:{near:"deciduous",far:[["deciduous",.7],["conifer",.3]]},tufts:[75,34,0]},desert:{sky:{stops:[[0,"#4f8ccf"],[.4,"#9cc0dc"],[.6,"#f2dcb8"],[.7,"#ecd2a8"],[1,"#ecd2a8"]],clouds:3,sun:[.85,.2,"#fffbe8",.3]},fog:["#ecd2a8",30,170],light:{sun:["#fff0d0",3],hemi:["#ffe8c8","#c8945a",.85],exp:.85},ground:{kind:"sand",base:"#d6b07a",tone:[28,40,40,60,52,74]},dunes:2.2,apron:"#c89a6a",beds:[["cactus","side"],["cactus","front"]],features:["oasis","mesas","saguaros","rocks"],tufts:[45,40,10,.25],tuftDensity:.12},tundra:{sky:{stops:[[0,"#8fb2d6"],[.45,"#c6d8ea"],[.62,"#e4ecf4"],[1,"#e4ecf4"]],clouds:10,cloud:[235,240,248]},fog:["#e4ecf4",20,100],light:{sun:["#f4f6ff",2],hemi:["#e8f0ff","#b8c4d8",1],exp:.95},ground:{kind:"snow",base:"#e8eef6",tone:[205,220,20,40,82,96]},apron:"#b8c0c8",beds:[],trees:{near:"snowpine",far:[["snowpine",1]]},features:["snowrocks","snowfall"]},beach:{sky:{stops:[[0,"#2f86d0"],[.4,"#79c0ea"],[.6,"#cdeaf4"],[1,"#cdeaf4"]],clouds:8},fog:["#cdeaf4",40,200],light:{sun:["#fff4dc",3],hemi:["#d8f0ff","#e0c890",.85],exp:.85},ground:{kind:"sand",base:"#e6cf9a",tone:[36,46,40,60,66,84]},apron:"#d8c8a8",beds:[["tropical","side"],["tropical","front"]],shore:-16,features:["sea","palms","beachrocks"],tufts:[70,40,4,.2],tuftDensity:.2},rain:{sky:{stops:[[0,"#8aa8a0"],[.45,"#b8ccc0"],[.62,"#a8bca8"],[1,"#a8bca8"]],clouds:6,cloud:[225,232,228]},fog:["#a8bca8",18,90],light:{sun:["#f0ffe8",2],hemi:["#d8f0e0","#2a4a2a",.9],exp:.92},ground:{kind:"grass",base:"#2a4a1e",tone:[85,120,30,55,12,30]},apron:"#7a7a6a",beds:[["fern","side"],["fern","front"]],trees:{near:"jungle",far:[["jungle",1]]},features:["waterfall","bigleaves"],tufts:[100,45,0]},bamboo:{sky:{stops:[[0,"#79a8c8"],[.45,"#b8d4c8"],[.62,"#d8e4d0"],[1,"#d8e4d0"]],clouds:8},fog:["#d8e4d0",22,110],light:Du,ground:{kind:"moss",base:"#3a5428",tone:[70,110,25,45,18,36]},apron:"#b0aca0",beds:[["fern","side"],["moss","front"]],features:["bamboo","lanterns","rocks"],tufts:[85,40,4]},cherry:{sky:{stops:[[0,"#7aa6d8"],[.4,"#b8cfe8"],[.6,"#f0dce4"],[1,"#f0dce4"]],clouds:10,cloud:[255,240,246]},fog:["#f0dce4",28,130],light:{sun:["#fff0e8",2.5],hemi:["#ffe8f0","#6a7a4a",.85],exp:.9},ground:{kind:"grass",base:"#4a6430",tone:[70,100,25,45,22,44]},apron:"#b0a49a",beds:[["pink","side"],["pink","front"]],trees:{near:"cherry",far:[["cherry",.75],["deciduous",.25]]},features:["petals","pond"],tufts:[80,34,6]},mush:{sky:{stops:[[0,"#1e1838"],[.4,"#3a2e62"],[.62,"#5a4a7a"],[1,"#4a3e66"]],stars:300},fog:["#4a3e66",14,70],light:{sun:["#b8a8ff",.8],hemi:["#8a7ad8","#2a3a2a",1.1],exp:1.15},ground:{kind:"moss",base:"#22361e",tone:[80,130,25,45,10,26]},apron:"#5a5468",beds:[["glow","side"],["glow","front"]],trees:{near:"toadstool",far:[["toadstool",.6],["deciduousDark",.4]]},features:["fireflies"],tufts:[100,30,-4]},volcano:{sky:{stops:[[0,"#2a1418"],[.35,"#5a2428"],[.58,"#b8482a"],[.66,"#7a3a2e"],[1,"#7a3a2e"]],clouds:10,cloud:[90,60,60]},fog:["#7a3a2e",30,200],light:{sun:["#ffb07a",2.4],hemi:["#ffa07a","#3a2a2a",1.3],exp:1.15},ground:{kind:"rock",base:"#2a2424",tone:[10,30,5,15,8,22]},apron:"#3a3434",beds:[],features:["volcano","lavariver","deadtrees","rocksDark","embers"]},lavender:{sky:{stops:[[0,"#6a8cc8"],[.38,"#b8b0dc"],[.58,"#f4d8c0"],[.66,"#f0d4c0"],[1,"#f0d4c0"]],clouds:8,cloud:[255,236,226],sun:[.18,.42,"#fff4d8",.25]},fog:["#f0d4c0",30,160],light:{sun:["#ffd8a8",2.8],hemi:["#f0d8ff","#6a5a3a",.8],exp:.88},ground:{kind:"grass",base:"#4a5a2a",tone:[60,90,25,45,20,40]},apron:"#c8b8a0",beds:[["lav","side"],["lav","front"]],features:["lavrows","cypress"],tufts:[70,34,6]},peaks:{sky:{stops:[[0,"#5a7ab0"],[.4,"#98b0d0"],[.58,"#d0dae6"],[1,"#d0dae6"]],clouds:12},fog:["#d0dae6",40,420],light:{sun:["#f8f4ff",2.6],hemi:["#dce6ff","#4a5a3a",.85],exp:.88},ground:{kind:"grass",base:"#3e5228",tone:[65,100,22,42,18,40]},apron:"#8a8a88",beds:[["alpine","side"],["alpine","front"]],trees:{near:"conifer",far:[["conifer",1]],open:!0},features:["mountains","rocks"],tufts:[75,30,2]},reef:{sky:{stops:[[0,"#4ac0e0"],[.3,"#1e88b8"],[.6,"#0e5a8a"],[1,"#0e5a8a"]],rays:!0},fog:["#0e5a8a",8,60],light:{sun:["#c8f0ff",2],hemi:["#8ad8ff","#1a4a6a",1.2],exp:1},ground:{kind:"sand",base:"#c8b890",tone:[38,50,20,40,58,78]},apron:"#a8a090",noPath:!0,beds:[["coralbed","side"],["coralbed","front"]],features:["corals","kelp","fish","bubbles","reefrocks"]},autumn:{sky:{stops:[[0,"#6a92c8"],[.4,"#b0c4d8"],[.6,"#ecd8c0"],[1,"#ecd8c0"]],clouds:10},fog:["#ecd8c0",26,130],light:{sun:["#ffd8a0",2.7],hemi:["#ffe8d0","#6a4a2a",.8],exp:.88},ground:{kind:"grass",base:"#4a4a24",tone:[40,80,30,50,18,40]},apron:"#9a8a78",beds:[["autumnbed","side"],["autumnbed","front"]],trees:{near:"autumn",far:[["autumn",.85],["conifer",.15]]},features:["fallenleaves","pumpkins"],tufts:[55,40,4]},savanna:{sky:{stops:[[0,"#4a5a9a"],[.35,"#c87a6a"],[.55,"#ffb070"],[.64,"#f0b880"],[1,"#e8b080"]],clouds:6,cloud:[255,190,150],sun:[.25,.55,"#fff4c8",.35]},fog:["#e8b080",30,170],light:{sun:["#ffb070",2.8],hemi:["#ffc8a0","#6a4a2a",.75],exp:.88},ground:{kind:"grass",base:"#8a6a30",tone:[35,50,40,60,30,54]},apron:"#b8946a",beds:[],features:["acacias","tallgrass","hills"],tufts:[42,50,14,.5]},glacier:{sky:{stops:[[0,"#4f86c0"],[.42,"#a0c8e8"],[.6,"#e0eef8"],[1,"#e0eef8"]],clouds:8},fog:["#e0eef8",30,180],light:{sun:["#ffffff",2.4],hemi:["#e0f0ff","#a0b8d0",1],exp:.92},ground:{kind:"snow",base:"#e4ecf6",tone:[200,215,20,40,80,95]},apron:"#a8b4c0",beds:[],trees:{near:"snowpine",far:[]},shore:-14,features:["lake","icecliffs","snowrocks"]},swamp:{sky:{stops:[[0,"#28343a"],[.4,"#4a5a52"],[.62,"#6a7a62"],[1,"#5a6a54"]],clouds:6,cloud:[120,130,120]},fog:["#5a6a54",12,70],light:{sun:["#d8e8b0",1],hemi:["#a8c0a0","#2a3a2a",1],exp:1.05},ground:{kind:"moss",base:"#2a3a1e",tone:[70,100,25,45,12,28]},wet:!0,apron:"#5a5a4a",beds:[["fern","side"]],trees:{near:"cypress",far:[["cypress",1]]},features:["bayou","fireflies","reeds"],tufts:[80,30,-2]},crystal:{sky:{stops:[[0,"#06040e"],[.5,"#140e28"],[.7,"#1e1638"],[1,"#1e1638"]]},fog:["#1e1638",12,60],light:{sun:["#b0a0ff",.9],hemi:["#7a6ad8","#2a2040",1.5],exp:1.3},ground:{kind:"rock",base:"#2a2438",tone:[250,280,10,25,10,28]},apron:"#3a344a",noPath:!0,beds:[["crystalbed","side"],["crystalbed","front"]],features:["crystals","stalagmites","cavewall","sparkles"]},cloud:{sky:{stops:[[0,"#4a8ad8"],[.4,"#8ec0f0"],[.62,"#d8ecfc"],[1,"#f4f8ff"]],clouds:16},fog:["#eaf2fc",40,200],light:Du,ground:{kind:"grass",base:"#466a2c",tone:[70,100,28,48,22,44]},island:19,apron:"#a8a49a",beds:[["mix","side"],["mix","front"]],trees:{near:"deciduous",far:[]},features:["cloudsea"],tufts:[80,36,4]},moor:{sky:{stops:[[0,"#0a0c1e"],[.4,"#1e2244"],[.6,"#3a3e62"],[1,"#3a3e5a"]],stars:500,moon:[.72,.18],clouds:5,cloud:[80,84,110]},fog:["#3a3e5a",12,70],light:{sun:["#b8c4ff",1],hemi:["#7a84c8","#1e2a1e",1],exp:1.15},ground:{kind:"grass",base:"#28301e",tone:[60,100,15,30,12,26]},apron:"#4a4a52",beds:[["heather","side"],["heather","front"]],features:["crookedtrees","heather","stonewall","bats"],tufts:[70,22,-4]},canyon:{sky:{stops:[[0,"#3a7ac0"],[.4,"#8ab4dc"],[.6,"#f0d0b0"],[1,"#e8c0a0"]],clouds:5,sun:[.8,.25,"#fffbe8",.25]},fog:["#e8c0a0",40,240],light:{sun:["#ffe0c0",3],hemi:["#ffd8c0","#a0502a",.85],exp:.86},ground:{kind:"sand",base:"#b8683a",tone:[14,26,45,65,34,56]},apron:"#a86a48",beds:[["cactus","side"]],features:["bigmesas","saguaros","rocksRed"],tufts:[45,35,10,.25],tuftDensity:.12},aurora:{sky:{stops:[[0,"#040a1e"],[.4,"#0a1e3a"],[.62,"#1a3a5a"],[1,"#1e3a52"]],stars:700,aurora:!0},fog:["#1e3a52",30,200],light:{sun:["#d8f0ff",.9],hemi:["#8a9ac8","#2a3040",1.1],exp:1.2},ground:{kind:"snow",base:"#c8d4e4",tone:[205,220,20,35,70,86]},apron:"#5a6474",beds:[],trees:{near:"snowpine",far:[["snowpine",1]]},shore:-18,features:["fjord","darkmountains","snowrocks"]}};function u0(n,t,e={}){let{scene:i,sun:s,hemi:r,renderer:o,BACK:a,FRONT:c,W:l,night:h}=t,u=!!e.lite,f=h0[e.biome||"grandma"]||h0.grandma,d=Wn(101),p=u?0:6,y=(w,C,E=!u,U=!0)=>{let F=new Gt(w,C);return F.castShadow=E,F.receiveShadow=U,F},m=w=>(w.userData.noBake=!0,w),g={},x=(w,C)=>g[w]||(g[w]=C());if(!h){i.background=G_(f.sky),i.fog=new Br(f.fog[0],f.fog[1],f.fog[2]);let w=f.light;s.color.set(w.sun[0]),s.intensity=w.sun[1],r.color.set(w.hemi[0]),r.groundColor.set(w.hemi[1]),r.intensity=w.hemi[2],o.toneMappingExposure=w.exp,u||(s.position.set(18,22,12),Object.assign(s.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:90}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(4096,4096),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null))}let _=f.island,v=(w,C)=>{let E=0,U=Math.max(0,Math.hypot(Math.max(0,Math.abs(w)-12),Math.max(0,Math.abs(C+1)-10))-6);if(E+=Math.min(1,U/30)*(yi(w*.03,0,C*.03)-.4)*5,f.dunes&&(E+=Math.min(1,U/14)*(Math.sin(w*.18+C*.07)*.5+.5)*f.dunes),f.wet){let F=Math.max(0,Math.hypot(Math.max(0,Math.abs(w)-10),Math.max(0,Math.abs(C+1)-6.5)));E=Math.min(1,F/5)*(yi(w*.09,5,C*.09)-.6)*2.5}if(f.shore!=null&&C<f.shore+6){let F=Math.min(1,(f.shore+6-C)/8);E=E*(1-F)-F*Math.min(3,(f.shore+6-C)*.12)}if(_){let F=Math.hypot(w*.9,C+2);F>_&&(E-=(F-_)*(2.5+yi(w*.1,1,C*.1)*2))}return E-.03},L=L_(f.ground).clone();L.needsUpdate=!0,L.repeat.set(70,70);let S=u?110:200,I=new ye(260,260,S,S);I.rotateX(-Math.PI/2);{let w=I.attributes.position,C=new Float32Array(w.count*3);for(let E=0;E<w.count;E++){let U=w.getX(E),F=w.getZ(E),z=v(U,F);w.setY(E,Math.max(z,-80));let A=yi(U*.06,3,F*.06),Y=As(U*.25,9,F*.25),H=.6+A*.55+Y*.12,O=.66+A*.4+Y*.1,V=.5+A*.3;if((f.ground.kind==="snow"||f.ground.kind==="sand"||f.ground.kind==="rock")&&(H=O=V=.85+A*.25),_&&z<-1){let q=Math.min(1,-z/6);H=H*(1-q)+.55*q,O=O*(1-q)+.4*q,V=V*(1-q)+.3*q}C[E*3]=H,C[E*3+1]=O,C[E*3+2]=V}I.setAttribute("color",new Ke(C,3)),I.computeVertexNormals()}n.add(y(I,new vt({map:L,vertexColors:!0,roughness:.95}),!1,!0));let k=a0(f.apron).clone();k.needsUpdate=!0,k.repeat.set(.4,.4);let rt=new Ri([[-l-1.6,a-1.5],[l+1.6,a-1.5],[l+1.6,c+2.4],[-l-1.6,c+2.4]].map(([w,C])=>new ht(w,-C)));rt.holes.push(new Xs([[-l-.15,a-.2],[-l-.15,c+.2],[l+.15,c+.2],[l+.15,a-.2]].map(([w,C])=>new ht(w,-C))));let M=new $i(rt);M.rotateX(-Math.PI/2);let R=y(M,new vt({map:k,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),!1,!0);R.position.y=.015,n.add(R);let Z=new vt({color:new kt(f.apron).multiplyScalar(.85),roughness:.9}),K=(w,C,E,U)=>{let F=Math.hypot(E-w,U-C),z=Math.round(F/.42);for(let A=0;A<z;A++){let Y=(A+.5)/z,H=y(new se(.38,.1+d()*.04,.16),Z,!1);H.position.set(w+(E-w)*Y,.05,C+(U-C)*Y),H.rotation.y=Math.atan2(-(U-C),E-w)+(d()-.5)*.08,n.add(H)}};K(-l-1.6,c+2.4,l+1.6,c+2.4),K(l+1.6,a-1.5,l+1.6,c+2.4),K(-l-1.6,a-1.5,-l-1.6,c+2.4);let it=new ln([[0,a-1.5],[-4,a-3.6],[-l-3.2,a-1.6],[-l-4.2,2],[-l-6,c+8],[-l-10,c+16]].map(([w,C])=>new D(w,0,C))),ut=f.noPath?[]:it.getSpacedPoints(80);if(!f.noPath){let w=it.getSpacedPoints(120),C=[],E=[],U=[];w.forEach((z,A)=>{let Y=it.getTangentAt(A/120),H=new D(-Y.z,0,Y.x),O=.95+Math.sin(A*.3)*.08;if([-1,1].forEach(V=>{let q=z.clone().addScaledVector(H,V*O);C.push(q.x,Math.max(v(q.x,q.z),-.03)+.05,q.z),E.push(q.x*.4,q.z*.4)}),A){let V=(A-1)*2;U.push(V,V+2,V+1,V+1,V+2,V+3)}});let F=new Re;F.setAttribute("position",new Qt(C,3)),F.setAttribute("uv",new Qt(E,2)),F.setIndex(U),F.computeVertexNormals(),n.add(y(F,new vt({map:a0(f.apron),roughness:1,side:$t,polygonOffset:!0,polygonOffsetFactor:-2}),!1,!0))}let j=(w,C,E)=>ut.some(U=>Math.hypot(U.x-w,U.z-C)<E),mt=(w,C,E=0)=>w>-l-1.9-E&&w<l+3.6+E&&C>a-1.8-E&&C<c+4.4+E,st=(w,C=30,E=0)=>x("leaf"+w+":"+C+":"+E,()=>new vt({map:Pu(w,C,E),vertexColors:!0,roughness:.85})),It=(w=30)=>x("bark"+w,()=>new vt({map:N_(w),roughness:.95})),Mt=(w,C=.8,E={})=>x("std"+w+C+JSON.stringify(E),()=>new vt({color:w,roughness:C,...E})),Ft=(w,C=2)=>x("glow"+w+C,()=>new vt({color:w,emissive:w,emissiveIntensity:C,roughness:.4})),le=w=>x("rock"+w,()=>new vt({map:Iu(w),vertexColors:!0,roughness:.92})),re=(w,C,E,U,F=!0)=>{if(!E.length)return;let z=new kr(w,C,E.length),A=new ge,Y=new $n,H=new D,O=new D,V=new kt;return E.forEach((q,pt)=>{O.set(q[0],q[1],q[2]),Y.setFromEuler(new Jn(q[4]||0,q[3]||0,q[5]||0));let wt=q[6]||1;H.set(wt*(q[7]||1),wt*(q[8]||1),wt*(q[9]||1)),A.compose(O,Y,H),z.setMatrixAt(pt,A),U&&z.setColorAt(pt,V.set(U[pt%U.length]))}),z.castShadow=F&&!u,z.receiveShadow=!0,z.frustumCulled=!1,n.add(m(z)),z},lt=(w,C,E,U,F)=>{if(p<=0)return;p--;let z=new Dn(C,E,U,1.6);z.position.y=F,w.add(z)},ft=[0,1,2,3,4].map(w=>ns(w*3.7+1,u?2:3,.36,1.5)),Lt=[0,1,2,3].map(w=>ns(w*5.3+2,2,.32,2.2)),gt={};gt.deciduous=(w,C,E,U={})=>{let F=new nt,z=U.hues||[[92,30],[100,30],[84,30],[110,30]],A=Math.floor(d()*z.length),Y=It(U.bark||30),H=y(new xt(.2*E,.38*E,3.4*E,10),Y);H.position.y=1.7*E,F.add(H);for(let wt=0;wt<4;wt++){let jt=y(new xt(.06*E,.14*E,2*E,6),Y),Ct=wt*1.6+d();jt.position.set(Math.cos(Ct)*.5*E,3.4*E,Math.sin(Ct)*.5*E),jt.rotation.set(Math.sin(Ct)*.7,0,-Math.cos(Ct)*.7),F.add(jt)}let O=4.8*E*(U.tall||1),V=2.6*E*(U.wide||1),q=2.1*E*(U.flat||1),pt=u?16:30;for(let wt=0;wt<pt;wt++){let jt=d()*6.3,Ct=Math.acos(1-d()*1.7),Yt=.55+d()*.45,he=z[(A+(wt%3===0?1:0))%z.length],Ue=y(ft[wt%5],st(he[0],he[1],he[2]||0)),Pe=E*(.6+d()*.55)*(u?1.25:1);Ue.scale.set(Pe,Pe*.85*(U.flat||1),Pe),Ue.position.set(Math.sin(Ct)*Math.cos(jt)*V*Yt,O+Math.cos(Ct)*q*Yt-.3*E,Math.sin(Ct)*Math.sin(jt)*V*Yt),Ue.rotation.set(d()*3,d()*3,d()*3),F.add(Ue)}if(U.moss){let wt=x("mossS",()=>new vt({map:z_(),alphaTest:.4,side:$t,roughness:1}));for(let jt=0;jt<14;jt++){let Ct=y(new ye(.7*E,2.2*E),wt,!1),Yt=d()*6.3,he=(1+d()*1.4)*E;Ct.position.set(Math.cos(Yt)*he,O-1.6*E,Math.sin(Yt)*he),Ct.rotation.y=d()*3,F.add(Ct)}}return F.position.set(w,v(w,C),C),F.rotation.y=d()*6.3,n.add(F),F},gt.deciduousDark=(w,C,E)=>gt.deciduous(w,C,E,{hues:[[110,25,-4],[130,25,-4]]}),gt.autumn=(w,C,E)=>gt.deciduous(w,C,E,{hues:[[28,70,8],[12,65,4],[42,75,12],[20,70,6]],bark:25}),gt.cherry=(w,C,E)=>gt.deciduous(w,C,E*.9,{hues:[[335,55,40],[345,50,44],[325,45,36]],bark:15,wide:1.25,flat:.75,tall:.85}),gt.jungle=(w,C,E)=>gt.deciduous(w,C,E*1.2,{hues:[[105,40,-2],[120,40,-4],[95,40,0]],tall:1.12,wide:1.2,flat:.8,moss:!0}),gt.cypress=(w,C,E)=>{let U=gt.deciduous(w,C,E,{hues:[[90,22,-2],[80,20,-2]],tall:1.3,wide:.9,flat:.7,moss:!0,bark:35}),F=y(new je(.9*E,1.6*E,10,1,!0),It(35));return F.position.y=.6*E,U.add(F),U},gt.acacia=(w,C,E)=>{let U=new nt,F=It(28),z=y(new xt(.15*E,.3*E,2.6*E,8),F);z.position.y=1.3*E,U.add(z);for(let A=0;A<3;A++){let Y=A*2.1+d(),H=y(new xt(.07*E,.14*E,2.4*E,6),F);H.position.set(Math.cos(Y)*.7*E,3.3*E,Math.sin(Y)*.7*E),H.rotation.set(Math.sin(Y)*.65,0,-Math.cos(Y)*.65),U.add(H)}for(let A=0;A<(u?12:22);A++){let Y=d()*6.3,H=d()*3.2*E,O=y(ft[A%5],st(75,30,-2)),V=E*(.7+d()*.5);O.scale.set(V*1.2,V*.35,V*1.2),O.position.set(Math.cos(Y)*H,4.3*E+d()*.4*E,Math.sin(Y)*H),U.add(O)}return U.position.set(w,v(w,C),C),n.add(U),U};let ne=x("conM",()=>new vt({map:Pu(120,30,-3),vertexColors:!0,roughness:.85,side:$t})),Jt=x("snowCon",()=>new vt({vertexColors:!0,roughness:.8,side:$t})),oe=(w,C,E,U)=>{let F=new nt,z=y(new xt(.12*E,.3*E,2.4*E,8),It(25));z.position.y=1.2*E,F.add(z);for(let A=0;A<7;A++){let Y=1-A/7,H=new je(2.1*E*Y+.3*E,2.3*E,22,4,!0),O=H.attributes.position,V=new D;for(let wt=0;wt<O.count;wt++){V.fromBufferAttribute(O,wt);let Ct=1+(yi(V.x*2+A,V.y*2,V.z*2)-.5)*.6;O.setXYZ(wt,V.x*Ct,V.y,V.z*Ct)}let q=new Float32Array(O.count*3);for(let wt=0;wt<O.count;wt++){let jt=O.getY(wt)/(2.3*E)+.5,Ct=As(O.getX(wt)*3,jt*4,O.getZ(wt)*3);if(U){let Yt=jt<.8&&Ct>.4?1:0;q[wt*3]=Yt?.92:.08+jt*.08,q[wt*3+1]=Yt?.95:.18+jt*.12,q[wt*3+2]=Yt?1:.1+jt*.08}else{let Yt=.45+jt*.55;q[wt*3]=q[wt*3+1]=q[wt*3+2]=Yt}}H.setAttribute("color",new Ke(q,3)),H.computeVertexNormals();let pt=y(H,U?Jt:ne);pt.position.y=2.2*E+A*1.1*E,F.add(pt)}return F.position.set(w,v(w,C),C),n.add(F),F};gt.conifer=(w,C,E)=>oe(w,C,E,!1),gt.snowpine=(w,C,E)=>oe(w,C,E,!0),gt.toadstool=(w,C,E)=>{let U=new nt,F=["#c83a4a","#8a4ad8","#3aa8c8","#d87a2a"],z=F[Math.floor(d()*F.length)],A=[];for(let O=0;O<=10;O++){let V=O/10;A.push(new ht(.35*E*(1+.4*(1-V)**3)-.05*E*Math.sin(V*3),V*4*E))}U.add(y(new nn(A,16),Mt("#e8dcc8",.7)));let Y=y(new Rt(1.8*E,24,12,0,Math.PI*2,0,Math.PI/2),x("cap"+z,()=>new vt({color:z,emissive:z,emissiveIntensity:.35,roughness:.5})));Y.scale.y=.55,Y.position.y=3.9*E,U.add(Y);let H=y(new Te(1.78*E,24),Ft("#ffe8a8",1.2),!1);H.rotation.x=Math.PI/2,H.position.y=3.9*E,U.add(H);for(let O=0;O<9;O++){let V=d()*6.3,q=.2+d()*1,pt=y(new Rt(.14*E,8,6),Mt("#fff8ec",.6),!1);pt.position.set(Math.cos(V)*Math.sin(q)*1.8*E,3.9*E+Math.cos(q)*1.8*E*.55,Math.sin(V)*Math.sin(q)*1.8*E),U.add(pt)}return E>1&&lt(U,z,6,10,3*E),U.position.set(w,v(w,C),C),U.rotation.z=(d()-.5)*.15,n.add(U),U};let _e=(w,C,E)=>{let U=new nt,F=(d()-.5)*.8,z=9,A=0,Y=0;for(let O=0;O<z;O++){let V=.75*E,q=y(new xt(.17*E*(1-O/20),.2*E*(1-O/20),V,8),It(32)),pt=F*(O/z);q.position.set(A+Math.sin(pt)*V/2,Y+Math.cos(pt)*V/2,0),q.rotation.z=-pt,U.add(q),A+=Math.sin(pt)*V,Y+=Math.cos(pt)*V*.98}let H=x("frond",()=>new vt({map:H_(),alphaTest:.4,side:$t,roughness:.8}));for(let O=0;O<10;O++){let V=3.2*E,q=[],pt=[],wt=[],jt=8,Ct=.9+d()*.5;for(let Ue=0;Ue<=jt;Ue++){let Pe=Ue/jt,Ve=Math.sin(Pe*1.4)*.9*E-Pe*Pe*Ct*2*E,$e=Pe*V;if(q.push($e,Ve,-.45*E,$e,Ve,.45*E),pt.push(0,Pe,1,Pe),Ue){let sn=(Ue-1)*2;wt.push(sn,sn+1,sn+2,sn+1,sn+3,sn+2)}}let Yt=new Re;Yt.setAttribute("position",new Qt(q,3)),Yt.setAttribute("uv",new Qt(pt,2)),Yt.setIndex(wt),Yt.computeVertexNormals();let he=y(Yt,H);he.position.set(A,Y,0),he.rotation.y=O*.63+d()*.2,he.rotation.z=(d()-.3)*.3,U.add(he)}return U.position.set(w,v(w,C),C),U.rotation.y=d()*6.3,n.add(U),U},Kt=(w,C,E,U="#8a8680",F)=>{let z=y(ns(Math.floor(d()*9)+50,2,.45,1.1),le(F?"#e8eef6":U));return z.scale.set(E*(1+d()*.6),E*(.5+d()*.5),E*(1+d()*.6)),z.position.set(w,v(w,C)+E*.15,C),z.rotation.y=d()*6,n.add(z),z},B=(w,C)=>{let E=new xt(w,w,C,16,6),U=E.attributes.position;for(let F=0;F<U.count;F++){let z=Math.atan2(U.getZ(F),U.getX(F)),A=1+Math.cos(z*8)*.08;U.setX(F,U.getX(F)*A),U.setZ(F,U.getZ(F)*A)}return E.computeVertexNormals(),E},dt=(w,C,E)=>{let U=new nt,F=Mt("#4a7a3a",.7),z=y(B(.35*E,5*E),F);z.position.y=2.5*E,U.add(z);let A=y(new Rt(.35*E,16,8,0,6.3,0,Math.PI/2),F);return A.position.y=5*E,U.add(A),[-1,1].forEach(Y=>{if(d()<.25)return;let H=(1.6+d()*1.4)*E,O=y(B(.24*E,1*E),F);O.rotation.z=Math.PI/2,O.position.set(Y*.7*E,H,0),U.add(O);let V=(1.4+d())*E,q=y(B(.24*E,V),F);q.position.set(Y*1.15*E,H+V/2,0),U.add(q);let pt=y(new Rt(.24*E,12,6,0,6.3,0,Math.PI/2),F);pt.position.set(Y*1.15*E,H+V,0),U.add(pt)}),U.position.set(w,v(w,C),C),U.rotation.y=d()*6,n.add(U),U},yt=(w,C,E)=>{let U=new nt,F=Mt("#7a9a3a",.5),z=Mt("#5a7a2a",.6);for(let A=0;A<9;A++){let Y=d()*6.3,H=d()*.9*E,O=(6+d()*4)*E,V=y(new xt(.09*E,.11*E,O,8),F);V.position.set(Math.cos(Y)*H,O/2,Math.sin(Y)*H),U.add(V);for(let q=.8*E;q<O;q+=.8*E){let pt=y(new xt(.12*E,.12*E,.05*E,8),z,!1);pt.position.set(V.position.x,q,V.position.z),U.add(pt)}for(let q=0;q<(u?2:4);q++){let pt=y(ft[q%5],st(85,40,6)),wt=E*(.5+d()*.4);pt.scale.set(wt,wt*.45,wt),pt.position.set(V.position.x+(d()-.5)*1.2*E,O*(.6+d()*.4),V.position.z+(d()-.5)*1.2*E),U.add(pt)}}return U.position.set(w,v(w,C),C),n.add(U),U},Pt=(w,C,E,U="#2a2420")=>{let F=new nt,z=Mt(U,.95),A=(Y,H,O,V,q)=>{let pt=Y.clone().addScaledVector(H,O),wt=y(new xt(V*.65,V,O,6),z);if(wt.position.copy(Y).lerp(pt,.5),wt.quaternion.setFromUnitVectors(Rs(0,1,0),H.clone().normalize()),F.add(wt),q>0)for(let jt=0;jt<2+(d()<.4?1:0);jt++){let Ct=H.clone().add(Rs((d()-.5)*1.6,.2+d()*.5,(d()-.5)*1.6)).normalize();A(pt,Ct,O*(.6+d()*.2),V*.62,q-1)}};return A(Rs(0,0,0),Rs((d()-.5)*.3,1,(d()-.5)*.3).normalize(),2.6*E,.32*E,u?3:4),F.position.set(w,v(w,C),C),n.add(F),F},_t=(w,C,E,U)=>{let F=new nt,z=x("cry"+U,()=>new ee({color:U,emissive:U,emissiveIntensity:.6,roughness:.15,metalness:.1,transparent:!0,opacity:.9,clearcoat:1}));for(let A=0;A<7;A++){let Y=(1+d()*2.6)*E,H=y(new xt(.32*E,.32*E,Y,6),z),O=y(new xt(0,.32*E,.6*E,6),z);O.position.y=Y/2+.3*E,H.add(O);let V=new nt;H.position.y=Y/2,V.add(H),V.rotation.set((d()-.5)*1.1,d()*6,(d()-.5)*1.1),V.position.set((d()-.5)*.8*E,0,(d()-.5)*.8*E),F.add(V)}return E>.8&&lt(F,U,8,12,1.5*E),F.position.set(w,v(w,C),C),n.add(F),F},Xt=(w,C,E)=>{let U=new nt,F=["#ff7a8a","#ffb05a","#c87aff","#ff5aa0","#5ad8c8","#ffd85a"],z=F[Math.floor(d()*F.length)],A=Mt(z,.7),Y=d();if(Y<.4){let H=(O,V,q,pt,wt)=>{let jt=O.clone().addScaledVector(V,q),Ct=y(new xt(pt*.8,pt,q,6),A);if(Ct.position.copy(O).lerp(jt,.5),Ct.quaternion.setFromUnitVectors(Rs(0,1,0),V),U.add(Ct),wt>0)for(let Yt=0;Yt<2;Yt++)H(jt,V.clone().add(Rs((d()-.5)*1.4,.4,(d()-.5)*1.4)).normalize(),q*.8,pt*.8,wt-1)};H(Rs(0,0,0),Rs(0,1,0),.8*E,.14*E,3)}else if(Y<.7){let H=y(new Te(1.2*E,20,0,Math.PI),x("fan"+z,()=>new vt({color:z,side:$t,roughness:.8})));H.position.y=.1,U.add(H)}else{let H=y(ns(61,3,.25,6),x("brain"+z,()=>new vt({color:z,vertexColors:!0,roughness:.8})));H.scale.set(.9*E,.6*E,.9*E),H.position.y=.3*E,U.add(H)}return U.position.set(w,v(w,C),C),U.rotation.y=d()*6,n.add(U),U},Ut=(w,C,E)=>{let U=new nt,F=x("bigleaf",()=>new vt({map:F_(),alphaTest:.4,side:$t,roughness:.6}));for(let z=0;z<7;z++){let A=y(new ye(1.4*E,2.2*E),F);A.geometry.translate(0,1.1*E,0),A.rotation.set(-.5-d()*.6,z*.9+d()*.3,0,"YXZ"),U.add(A)}U.position.set(w,v(w,C),C),n.add(U)},P=x("soil",()=>{let w=U_().clone();return w.needsUpdate=!0,w.repeat.set(.5,.5),new vt({map:w,roughness:1,polygonOffset:!0,polygonOffsetFactor:-3})}),b={side:[l+1.9,a-1.2,l+3.4,c+2.1],front:[[-l+1,c+2.7,-1.2,c+4.1],[1.2,c+2.7,l-1,c+4.1]]},X=(w,C,E,U,F)=>{let z=F==="coralbed"||F==="crystalbed"||F==="cactus",A=new ye(Math.abs(E-w),Math.abs(U-C));A.rotateX(-Math.PI/2);let Y=y(A,z?Mt(f.apron,1,{polygonOffset:!0,polygonOffsetFactor:-3}):P,!1,!0);Y.position.set((w+E)/2,.03,(C+U)/2),n.add(Y);let H=Math.abs((E-w)*(U-C)),O=Math.round(H*(z?.8:2.2)),V=()=>[w+(E-w)*(.08+d()*.84),C+(U-C)*(.08+d()*.84)];if(F==="cactus"){for(let Yt=0;Yt<O;Yt++){let[he,Ue]=V();if(d()<.6){let Pe=.28+d()*.14,Ve=new Rt(Pe,24,12),$e=Ve.attributes.position;for(let rn=0;rn<$e.count;rn++){let Fi=Math.atan2($e.getZ(rn),$e.getX(rn)),Ps=1+Math.cos(Fi*12)*.07;$e.setX(rn,$e.getX(rn)*Ps),$e.setZ(rn,$e.getZ(rn)*Ps)}Ve.computeVertexNormals();let sn=y(Ve,Mt("#5a8a3a",.6));if(sn.scale.y=.8,sn.position.set(he,Pe*.7,Ue),n.add(sn),d()<.5){let rn=y(new Rt(Pe*.25,8,6),Mt(["#ff5a8a","#ffd23a","#ff8a3a"][Math.floor(d()*3)],.6),!1);rn.position.set(he,Pe*1.45,Ue),n.add(rn)}}else dt(he,Ue,.18+d()*.08)}return}if(F==="crystalbed"){for(let Yt=0;Yt<O;Yt++){let[he,Ue]=V();_t(he,Ue,.25+d()*.2,["#a080ff","#60c8ff","#ff80d0"][Yt%3])}return}if(F==="coralbed"){for(let Yt=0;Yt<O;Yt++){let[he,Ue]=V();Xt(he,Ue,.5+d()*.3)}return}let q={mix:["#f2c6d8","#e05a7a","#fbe7a0","#ffffff","#c74a6a","#f7a65c"],lav:["#7b62b8","#8f74c9","#6a52a6"],tropical:["#ff3a4a","#ff8a2a","#ffd23a","#ff5ab0"],pink:["#ffc0d8","#ff9ac0","#ffffff"],glow:["#7affe0","#b08aff","#ffe07a"],autumnbed:["#e8862a","#c8402a","#f0c040","#8a2a4a"],alpine:["#ffffff","#7aa0ff","#ffe060","#d87ad8"],heather:["#8a4a8a","#a05aa0","#6a3a7a"]}[F]||[],pt={lav:[85,22,4],heather:[70,18,-2],fern:[100,40,0],moss:[90,35,-2],glow:[140,30,-4],autumnbed:[60,30,0]}[F]||[95,30,0],wt=[];for(let Yt=0;Yt<O;Yt++){let[he,Ue]=V(),Pe=(F==="fern"?.35:.22)+d()*.2,Ve=y(Lt[Yt%4],st(...pt));if(Ve.scale.set(Pe,Pe*(F==="moss"?.4:.8),Pe),Ve.position.set(he,Pe*(F==="moss"?.2:.55),Ue),n.add(Ve),q.length)for(let $e=0;$e<6+Math.floor(d()*8);$e++){let sn=d()*6.3,rn=d()*Pe*.9;wt.push([he+Math.cos(sn)*rn,Pe*(.95+d()*.5)+(F==="lav"||F==="heather"?.12:0),Ue+Math.sin(sn)*rn,0,(d()-.5)*.4,(d()-.5)*.4])}}let Ct=F==="lav"||F==="heather"?new xt(.018,.03,.22,5):new fi(.055,1);re(Ct,F==="glow"?Ft("#ffffff",1.5):Mt("#ffffff",.7),wt,q)};if((f.beds||[]).forEach(([w,C])=>{C==="side"?X(...b.side,w):b.front.forEach(E=>X(...E,w))}),f.hedge){let w=new se(1,1,1,60,6,6),C=w.attributes.position,E=new D,U=new Float32Array(C.count*3);for(let A=0;A<C.count;A++){E.fromBufferAttribute(C,A);let H=1+(yi(E.x*18,E.y*3,E.z*3)-.5)*.12;C.setXYZ(A,E.x,E.y*H+.5,E.z*H);let O=.6+.4*(E.y+.5);U[A*3]=U[A*3+1]=U[A*3+2]=O}w.setAttribute("color",new Ke(U,3)),w.computeVertexNormals();let F=y(w,st(105,30));F.scale.set(34,1.5,1.3),F.position.set(-2,0,a-4.2),n.add(F);let z=y(w,st(105,30));z.scale.set(18,1.5,1.3),z.rotation.y=Math.PI/2,z.position.set(l+6.5,0,a+4),n.add(z)}let ct=[[-17,-9,1.45],[-9,-18,1.6],[4,-20,1.8],[15,-16,1.55],[21,-5,1.3],[-22,-3,1.2],[10,-24,1.4],[-3,-26,1.5],[-18,10,1.4]];if(f.trees){ct.forEach(([E,U,F])=>{f.trees.open&&U<-12&&Math.abs(E)<16||v(E,U)>-.3&&gt[f.trees.near](E,U,F)});let w=f.trees.far||[],C=u?34:70;if(w.length)for(let E=0;E<C;E++){let U=-2.6+d()*3.3,F=26+d()*30,z=Math.cos(U)*F*1.2,A=Math.sin(U)*F-4;if(A>8&&z>-10||v(z,A)<-.3||f.trees.open&&A<-14&&Math.abs(z)<40)continue;let Y=d(),H=w[0][0];for(let[O,V]of w){if(Y<V){H=O;break}Y-=V}gt[H](z,A,1.4+d()*1.2)}}let J=new Set(f.features||[]),ot=(w,C,E={})=>{let U=E.a0??-3,F=E.a1??.2,z=E.d0??14,A=E.d1??50;for(let Y=0,H=0;Y<w&&H<w*30;H++){let O=U+d()*(F-U),V=z+d()*(A-z),q=Math.cos(O)*V*1.15,pt=Math.sin(O)*V-2;mt(q,pt,2)||j(q,pt,2)||!E.front&&pt>6&&q>-12||f.shore!=null&&v(q,pt)<-.3||(C(q,pt,Y),Y++)}},zt=w=>new Ri(w.map(([C,E])=>new ht(C,-E))),St=(w,C,E=.05,U={})=>{let F=new $i(w,32);F.rotateX(-Math.PI/2);let z=y(F,new ee({color:C,roughness:U.rough??.06,metalness:.1,clearcoat:1,transparent:!0,opacity:U.op??.92,emissive:U.emissive||"#000000",emissiveIntensity:U.ei||0,map:U.map||null}),!1,!0);return z.position.y=E,n.add(m(z)),z},Ot=(w,C,E,U)=>{let F=[];for(let z=0;z<40;z++){let A=z/40*Math.PI*2,Y=1+(As(Math.cos(A)*2,Math.sin(A)*2,w)-.5)*.3;F.push([w+Math.cos(A)*E*Y,C+Math.sin(A)*U*Y])}return zt(F)},ae=(w,C,E,U,F=!0)=>{let z=new Re,A=[];for(let Y=0;Y<w;Y++)A.push(U[0]+d()*(U[1]-U[0]),U[2]+d()*(U[3]-U[2]),U[4]+d()*(U[5]-U[4]));z.setAttribute("position",new Qt(A,3)),n.add(new Ws(z,new Es({map:O_(),color:C,size:E,transparent:!0,depthWrite:!1,blending:F?ui:gs})))},Et=(w,C,E,U,F,z="#5a6070",A="#f4f8ff")=>{let Y=new je(E,U,48,24),H=Y.attributes.position,O=new Float32Array(H.count*3),V=new kt(z),q=new kt(A),pt=new kt;for(let Ct=0;Ct<H.count;Ct++){let Yt=H.getX(Ct),he=H.getY(Ct),Ue=H.getZ(Ct),Pe=he/U+.5,Ve=yi(Yt*.08+w,he*.08,Ue*.08),$e=1+(Ve-.5)*.7*(1-Pe*.3);H.setXYZ(Ct,Yt*$e,he+(Ve-.5)*U*.12,Ue*$e);let sn=Pe>F+(Ve-.5)*.25?1:0;pt.copy(V).multiplyScalar(.7+Ve*.6).lerp(q,sn),O[Ct*3]=pt.r,O[Ct*3+1]=pt.g,O[Ct*3+2]=pt.b}Y.setAttribute("color",new Ke(O,3)),Y.computeVertexNormals();let wt=F>1,jt=y(Y,x(wt?"mtnS":"mtn",()=>new vt({vertexColors:!0,roughness:.95,flatShading:!wt})),!1,!0);return jt.position.set(w,U/2-2,C),n.add(jt),jt},Nt=(w,C,E,U,F,z,A=1,Y=1)=>{let H=new ye(520,C-w,u?110:200,u?30:60);H.rotateX(-Math.PI/2);let O=H.attributes.position,V=new Float32Array(O.count*3),q=new kt(U),pt=new kt(F),wt=new kt;for(let Ct=0;Ct<O.count;Ct++){let Yt=O.getX(Ct),he=O.getZ(Ct),Ue=.5-he/(C-w),Pe=Math.min(1,Ue*2.2),Ve=Yt*.012*Y,$e=he*.012*Y,sn=1-Math.abs(yi(Ve+A,.5,$e)*2-1),rn=E*Pe*(sn*sn*.85+yi(Ve*3,A,$e*3)*.25);O.setY(Ct,rn-2);let Fi=As(Yt*.15,rn*.2,he*.15),Ps=rn>E*z+(Fi-.5)*E*.12?1:0;wt.copy(q).multiplyScalar(.75+Fi*.5).lerp(pt,Ps),V[Ct*3]=wt.r,V[Ct*3+1]=wt.g,V[Ct*3+2]=wt.b}H.setAttribute("color",new Ke(V,3)),H.computeVertexNormals();let jt=y(H,x("range",()=>new vt({vertexColors:!0,roughness:.95})),!1,!0);return jt.position.set(0,0,(w+C)/2),n.add(jt),jt};if(J.has("rocks")&&ot(u?8:16,(w,C)=>Kt(w,C,.5+d()*1.2)),J.has("rocksDark")&&ot(u?12:24,(w,C)=>Kt(w,C,.6+d()*1.6,"#2a2628"),{front:!0}),J.has("rocksRed")&&ot(u?10:20,(w,C)=>Kt(w,C,.6+d()*1.6,"#a8583a"),{front:!0}),J.has("beachrocks")&&ot(10,(w,C)=>Kt(w,C,.6+d()*1.2,"#7a7468"),{a0:-3,a1:-.2,d0:12,d1:20}),J.has("reefrocks")&&ot(16,(w,C)=>Kt(w,C,.8+d()*1.6,"#6a7a7a"),{front:!0}),J.has("snowrocks")&&ot(u?10:18,(w,C)=>Kt(w,C,.5+d()*1.4,"#7a8088",d()<.5)),J.has("oasis")){St(Ot(-17,9,6,4),"#2a8aa0"),[[-22,6],[-13,4],[-20,13.5],[-11,12]].forEach(([w,C])=>_e(w,C,1.1+d()*.4));for(let w=0;w<18;w++){let C=d()*6.3,E=y(Lt[w%4],st(95,35)),U=.4+d()*.3;E.scale.set(U,U*.8,U),E.position.set(-17+Math.cos(C)*6.4,U*.4,9+Math.sin(C)*4.4),n.add(E)}}if(J.has("saguaros")&&ot(u?8:14,(w,C)=>dt(w,C,.7+d()*.5),{front:!0,d0:14,d1:45}),J.has("mesas")||J.has("bigmesas")){let w=J.has("bigmesas"),C=x("strata",()=>new vt({map:k_(w?"#b85a32":"#c08050"),roughness:.95})),E=w?9:5;for(let U=0;U<E;U++){let F=-2.8+U/E*2.8+d()*.2,z=(w?75:70)+d()*40,A=10+d()*16,Y=(w?18:10)+d()*(w?22:8),H=new xt(A*.8,A,Y,9,4),O=H.attributes.position;for(let q=0;q<O.count;q++){let pt=As(O.getX(q)*.2,O.getY(q)*.2,O.getZ(q)*.2+U);O.setX(q,O.getX(q)*(.85+pt*.3)),O.setZ(q,O.getZ(q)*(.85+pt*.3))}H.computeVertexNormals();let V=y(H,C,!1);V.position.set(Math.cos(F)*z*1.2,Y/2-1,Math.sin(F)*z),n.add(V)}}if(J.has("snowfall")&&ae(u?400:1500,"#ffffff",.12,[-40,40,0,16,-40,22],!1),J.has("sea")&&St(zt([[-200,-16],[200,-16],[200,-200],[-200,-200]]),"#1aa0c0",.12,{op:.95}),J.has("palms")&&[[-15,-8],[-19,2],[13,-10],[19,-2],[-12,-13],[6,-13],[-20,12],[24,6]].forEach(([w,C])=>_e(w,C,1.2+d()*.5)),J.has("waterfall")){let w=x("cliff",()=>new vt({map:Iu("#5a5a50"),vertexColors:!0,roughness:.9})),C=y(ns(77,3,.35,1.2),w,!1);C.scale.set(16,14,6),C.position.set(-14,4,-27),n.add(C);let E=y(new ye(3.2,16),x("wf",()=>new vt({color:"#e8f6ff",emissive:"#b8d8f0",emissiveIntensity:.4,transparent:!0,opacity:.85,roughness:.3})),!1);E.position.set(-12,7,-20.6),n.add(m(E)),St(Ot(-12,-16,7,4),"#3a7a6a"),ae(400,"#ffffff",.25,[-15,-9,0,2,-20,-17],!1)}if(J.has("bigleaves")&&ot(u?10:22,(w,C)=>Ut(w,C,.9+d()*.6),{d0:12,d1:30,front:!0}),J.has("bamboo")&&ot(u?16:34,(w,C)=>yt(w,C,.9+d()*.4),{d0:13,d1:45}),J.has("lanterns")&&[[-11,7],[11,-9],[-12,-8]].forEach(([w,C])=>{let E=new nt,U=Mt("#8a8478",.9),F=y(new se(.9,.3,.9),U);F.position.y=.15,E.add(F);let z=y(new xt(.15,.2,1.2,8),U);z.position.y=.9,E.add(z);let A=y(new se(.7,.6,.7),U);A.position.y=1.8,E.add(A);let Y=y(new se(.45,.35,.72),Ft("#ffd890",1.2),!1);Y.position.y=1.8,E.add(Y);let H=y(new je(.75,.5,4),U);H.position.y=2.35,H.rotation.y=Math.PI/4,E.add(H),E.position.set(w,v(w,C),C),n.add(E)}),J.has("petals")&&ae(u?300:900,"#ffc0d8",.12,[-30,30,.2,9,-30,20],!1),J.has("pond")){St(Ot(-16,10,5,3.2),"#4a8a9a");for(let w=0;w<16;w++){let C=w/16*6.3;Kt(-16+Math.cos(C)*5.4,10+Math.sin(C)*3.6,.35+d()*.2)}}if(J.has("fireflies")&&ae(u?150:400,"#e8ff7a",.35,[-30,30,.3,5,-30,20]),J.has("volcano")){let w=[];for(let z=0;z<=30;z++){let A=z/30;w.push(new ht(70*(1-A)**1.8+9,A*46))}w.push(new ht(7,43));let C=new nn(w.reverse(),64),E=C.attributes.position;for(let z=0;z<E.count;z++){let A=yi(E.getX(z)*.06,E.getY(z)*.06,E.getZ(z)*.06);E.setX(z,E.getX(z)*(.9+A*.2)),E.setZ(z,E.getZ(z)*(.9+A*.2))}C.computeVertexNormals();let U=y(C,le("#2e2626"),!1,!0);U.scale.setScalar(.5),U.position.set(-14,-1,-150),U.material.vertexColors=!1,n.add(m(U));let F=y(new Te(8,24),Ft("#ff6a1a",3),!1);F.rotation.x=-Math.PI/2,F.scale.setScalar(.5),F.position.set(-14,20.3,-150),n.add(m(F)),ae(200,"#ff8a3a",.9,[-20,-8,21,36,-156,-144]),Nt(-170,-300,16,"#2a2224","#2a2224",2,3)}if(J.has("lavariver")){let w=[],C=[];for(let U=0;U<=30;U++){let F=U/30,z=-60+F*120,A=-14-Math.sin(F*5)*3-F*6;w.push([z,A-1.4]),C.push([z,A+1.4])}let E=B_().clone();E.needsUpdate=!0,E.repeat.set(.08,.08),St(zt(w.concat(C.reverse())),"#ff6a1a",.08,{emissive:"#ff5a10",ei:1.6,map:E,rough:.6,op:1})}if(J.has("deadtrees")&&ot(u?6:12,(w,C)=>Pt(w,C,.9+d()*.5),{d0:12,d1:40}),J.has("embers")&&ae(u?200:600,"#ff7a2a",.18,[-35,35,.2,14,-40,20]),J.has("lavrows")){let w=[],C=[];for(let E=0;E<(u?16:30);E++){let U=-10-E*2.4;for(let F=-60;F<60;F+=1.1){let z=.55+d()*.2,A=v(F,U);if(w.push([F+(d()-.5)*.3,z*.4+A,U,d()*6,0,0,z,1,.8,1]),E<10)for(let Y=0;Y<10;Y++)C.push([F+(d()-.5)*z*1.6,z*.75+.15+A,U+(d()-.5)*z*1.4,0,(d()-.5)*.4,0,1.6])}}re(Lt[0],x("lavrowM",()=>new vt({color:"#ffffff",roughness:.9,vertexColors:!0})),w,["#6a5aa0","#7a68b0","#5a4a90"]),re(new xt(.018,.03,.22,5),Mt("#ffffff",.7),C,["#7b62b8","#8f74c9","#6a52a6"])}if(J.has("cypress")&&[[-16,-8],[16,-12],[-24,-18],[22,-26],[-6,-34]].forEach(([w,C])=>{let E=new nt,U=y(new xt(.15,.25,1.5,8),It(30));U.position.y=.75,E.add(U);for(let F=0;F<(u?8:14);F++){let z=y(ft[F%5],st(110,25,-4)),A=.9-F*.04;z.scale.set(A,1.1,A),z.position.set((d()-.5)*.5,1.6+F*.55,(d()-.5)*.5),E.add(z)}E.position.set(w,v(w,C),C),n.add(E)}),J.has("mountains")&&Nt(-110,-320,34,"#5a6070","#f4f8ff",.5,2),J.has("darkmountains")&&Nt(-60,-220,55,"#1e2430","#c8d8f0",.5,5),J.has("mist")&&ae(u?40:90,"#ffffff",9,[-60,60,0,4,-60,-12],!1),J.has("corals")&&ot(u?30:60,(w,C)=>Xt(w,C,.8+d()*1),{d0:11,d1:40,front:!0}),J.has("kelp")&&ot(u?14:30,(w,C)=>{let E=new nt,U=x("kelp",()=>new vt({color:"#5a8a3a",side:$t,roughness:.8}));for(let F=0;F<4;F++){let z=5+d()*6,A=new ye(.4,z,1,16),Y=A.attributes.position;for(let O=0;O<Y.count;O++){let V=Y.getY(O)+z/2;Y.setX(O,Y.getX(O)+Math.sin(V*.6+F)*.4),Y.setY(O,V)}A.computeVertexNormals();let H=y(A,U);H.position.set(d()-.5,0,d()-.5),H.rotation.y=d()*3,E.add(H)}E.position.set(w,v(w,C),C),n.add(E)},{d0:13,d1:40}),J.has("fish")){let w=[];for(let C=0;C<120;C++)w.push([(d()-.5)*50,3+d()*8,-10-d()*30,d()*6,0,0,.3+d()*.2,1,.5,2.2]);re(new Rt(.4,8,6),Mt("#ffffff",.5),w,["#ffb030","#30b0ff","#ff5a8a","#ffe05a"])}if(J.has("bubbles")&&ae(u?150:400,"#d8f4ff",.25,[-30,30,0,16,-30,15],!1),J.has("fallenleaves")){let w=[];for(let C=0;C<(u?1500:4e3);C++){let E=-35+d()*70,U=-30+d()*52;mt(E,U,-.5)||w.push([E,v(E,U)+.06,U,d()*6,-Math.PI/2,0,.12+d()*.08,1,1,.7])}re(new Te(1,5),x("lf",()=>new vt({color:"#ffffff",side:$t,roughness:.9})),w,["#d8702a","#c84a2a","#e8a83a","#8a3a2a","#b8862a"],!1)}if(J.has("pumpkins")&&[[l+4.2,-2],[l+4.6,.6],[-l-2.6,5],[6,c+5]].forEach(([w,C])=>{let E=y(ns(91,3,.12,6),x("pk",()=>new vt({color:"#e8762a",vertexColors:!0,roughness:.6})));E.scale.set(.5,.38,.5),E.position.set(w,.35,C),n.add(E)}),J.has("acacias")&&[[-15,-10,1.3],[12,-16,1.6],[24,-4,1.2],[-28,-20,1.8],[-6,-30,1.5],[36,-26,1.4],[-22,8,1.2]].forEach(([w,C,E])=>gt.acacia(w,C,E)),J.has("tallgrass")){let w=[];for(let C=0;C<(u?2500:7e3);C++){let E=-45+d()*90,U=-40+d()*60;if(mt(E,U,.3)||j(E,U,1.3))continue;let F=.6+d()*.6;w.push([E,v(E,U),U,d()*6,0,0,F,1.2,1,1.2])}re(l0(),x("tallg",()=>new vt({map:c0(42,50,16),alphaTest:.45,side:$t,roughness:.9})),w,["#ffffff","#f0e0c0","#e8d0a0"],!1)}if(J.has("hills")&&Nt(-90,-220,16,"#8a6a3a","#8a6a3a",2,7,.6),J.has("lake")&&St(zt([[-200,-14],[200,-14],[200,-200],[-200,-200]]),"#4a8ab8",.1),J.has("icecliffs")&&(Nt(-48,-110,22,"#7ab8e0","#eaf6ff",.55,13,2.4),Nt(-110,-260,70,"#a8c8e0","#f4faff",.3,9)),J.has("bayou")&&St(zt([[-130,130],[130,130],[130,-130],[-130,-130]]),"#2a3a2a",-.12,{op:.9}),J.has("reeds")&&ot(u?20:40,(w,C)=>{let E=new nt;for(let U=0;U<8;U++){let F=1.2+d()*1.4,z=y(new xt(.02,.03,F,4),Mt("#6a7a3a",.8),!1);z.position.set((d()-.5)*.6,F/2,(d()-.5)*.6),z.rotation.set((d()-.5)*.3,0,(d()-.5)*.3),E.add(z);let A=y(new xt(.06,.06,.3,6),Mt("#5a3a20",.8),!1);A.position.set(z.position.x,F*.92,z.position.z),E.add(A)}E.position.set(w,Math.max(v(w,C),-.12),C),n.add(E)},{d0:11,d1:28,front:!0}),J.has("crystals")&&ot(u?20:44,(w,C,E)=>_t(w,C,.9+d()*1.8,["#a080ff","#60c8ff","#ff80d0","#80ffd0"][E%4]),{d0:11,d1:34,front:!0}),J.has("stalagmites")&&ot(u?14:30,(w,C)=>{let E=2+d()*7,U=y(new je(.6+d()*1.2,E,8,4),Mt("#3a3248",.9));U.position.set(w,v(w,C)+E/2,C),n.add(U)},{d0:13,d1:50}),J.has("cavewall")){let w=x("cave",()=>new vt({map:Iu("#2a2438"),vertexColors:!0,roughness:.95,side:$t}));for(let C=0;C<10;C++){let E=-3.1+C*.34,U=55,F=y(ns(80+C,2,.5,1),w,!1);F.scale.set(16,24,12),F.position.set(Math.cos(E)*U*1.2,10,Math.sin(E)*U-4),n.add(F)}for(let C=0;C<24;C++){let E=3+d()*8,U=y(new je(.8+d(),E,7),Mt("#2a2438",.9),!1);U.rotation.x=Math.PI,U.position.set(-50+d()*100,30-E/2+d()*4,-30-d()*30),n.add(U)}}if(J.has("sparkles")&&ae(u?200:500,"#c8b0ff",.2,[-40,40,.5,14,-40,20]),J.has("cloudsea")){let w=x("cloudM",()=>new vt({color:"#ffffff",roughness:1,vertexColors:!0,emissive:"#c8d8f0",emissiveIntensity:.25}));for(let C=0;C<(u?50:110);C++){let E=d()*6.3,U=_+2+d()*80,F=y(ns(Math.floor(d()*5)+100,2,.3,1.5),w,!1),z=4+d()*7;F.scale.set(z*1.6,z*.7,z*1.3),F.position.set(Math.cos(E)*U/.9,-3-d()*5,Math.sin(E)*U-2),n.add(F)}}if(J.has("crookedtrees")&&ot(u?8:14,(w,C)=>Pt(w,C,.8+d()*.5,"#1e1a1a"),{d0:12,d1:40}),J.has("heather")){let w=[];for(let C=0;C<(u?400:1200);C++){let E=-45+d()*90,U=-45+d()*65;if(mt(E,U,.5)||j(E,U,1.2))continue;let F=.35+d()*.35;w.push([E,v(E,U)+F*.3,U,d()*6,0,0,F,1.3,.6,1.3])}re(Lt[1],x("heatherM",()=>new vt({map:Pu(300,25,-2),vertexColors:!0,roughness:.9})),w,["#ffffff","#d8c0e0","#b8a0c0"],!1)}if(J.has("stonewall")){let w=le("#5a5a60"),C=(E,U,F,z)=>{let A=Math.hypot(F-E,z-U),Y=Math.round(A/.7);for(let H=0;H<Y;H++)for(let O=0;O<3;O++){let V=(H+.5+O%2*.5)/Y;if(V>1)continue;let q=y(ns(50+(H+O)%7,1,.3,1.5),w);q.scale.set(.42,.24,.3);let pt=E+(F-E)*V,wt=U+(z-U)*V;q.position.set(pt,v(pt,wt)+.2+O*.38,wt),q.rotation.y=Math.atan2(-(z-U),F-E),n.add(q)}};C(-30,-12,30,-14),C(16,-14,22,18)}if(J.has("bats")){let w=[];for(let C=0;C<26;C++)w.push([-20+d()*50,9+d()*10,-20-d()*20,d()*6,0,0,.35+d()*.2,1.6,.2,.6]);re(new je(.5,.5,3),Mt("#0a0a12",1),w,null,!1)}if(J.has("fjord")&&St(zt([[-200,-18],[200,-18],[200,-200],[-200,-200]]),"#1a3a5a",.1,{rough:.02}),f.tufts){let[w,C,E,U]=f.tufts,F=Math.round((u?2500:9e3)*(f.tuftDensity||1)),z=[];for(let H=0;z.length<F&&H<F*4;H++){let O=-32+d()*64,V=-14+d()*40;if(mt(O,V)||j(O,V,1.3)||_&&Math.hypot(O*.9,V+2)>_)continue;let q=v(O,V);if(f.wet&&q<-.1)continue;let pt=(.22+d()*.3)*(U?U/.25:1);z.push([O,q,V,d()*6.3,0,0,pt,1.2,1,1.2])}let A=[],Y=(e.biome||"grandma")==="grandma";for(let H=0;H<12;H++)A.push("#"+new kt().setHSL(.24+H/12*.05,Y?.4:.12,Y?.42+H%4*.08:.72+H%4*.07).getHexString());re(l0(),x("tuft"+w+C+E,()=>new vt({map:c0(w,C,E),alphaTest:.45,side:$t,roughness:.9})),z,A,!1)}}var Bu=!0,ni={x:-.6,z:2.9},d0={x:-.6,z:2.9},Vo={x:1.2,z:2.5},M0={pothos:1,moonarch:1,ivytrellis:1},E0=.8,qe={},{at:Go,box:sr,mesh:Ii,M:er,beam:Pi}=yc,xe=(n,t,e)=>new D(n,t,e),be=8,Ee=-6,Xn=4,un=3.4,is=6.2,xi=.8,Yn=n=>un+(be-Math.abs(n))/be*(is-un),Uu=[{x:-2.3,z:-5},{x:2.3,z:-5},{x:-1.6,z:-3.6},{x:1.6,z:-3.6},{x:-2.5,z:.9},{x:2.3,z:1.2},{x:-3.3,z:2},{x:3,z:2.2},{x:-1.9,z:-1.2},{x:1.9,z:-1},{x:-3.6,z:-1.4,hang:!0},{x:3.6,z:-1.4,hang:!0},{x:0,z:1,hang:!0}],Dc=1.35,Lc={monstera:.8,moonarch:.95,pumpkin:.95,bonsai:1.05,cactus:1.1,snake:1.05,teacup:1.25,moonstone:1.2,pixie:1.2,flytrap:1.15,thimble:1.1},ss={},Se,Di,Ce,Nu,f0,ku,On,ze,Ge,nr,Fn,rr,Ic,Wo,Jr={stage:-1,owned:{},junk:[],tidy:0,night:!1},Qe={},Xo=!0,b0=0,Hu=0,An=0,Cc=[],Fu=[],Oe={},Kr=[],me=null,Mn=null,Yo=[],Ae={x:-.7,z:2.3,tx:null,tz:null,face:.3,walk:0,blinkT:2},Pc=null,wc=0,Ui=0,Cs=0;function V_(n,t){Nu=n,Qe=t||{},Se=new Ya({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});let e=Math.min(innerWidth,innerHeight)<700;Se.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:1.75)),Se.shadowMap.enabled=!0,Se.shadowMap.type=Wh,Se.toneMapping=Xh,Se.toneMappingExposure=1.05,Se.outputColorSpace=en,Se.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y",n.appendChild(Se.domElement),Di=new Vs,f0=new Or(Se),ku=f0.fromScene(new uc,.04).texture,Ce=new _n(42,1,.1,120),Di.add(Ce),rr=new Lo("#d8ecff","#b08a60",.8),Di.add(rr),Fn=new Uo("#fff0d6",2.6),Fn.position.set(9,9,2),Fn.castShadow=!0,Fn.shadow.mapSize.set(e?1024:2048,e?1024:2048),Object.assign(Fn.shadow.camera,{left:-11,right:11,top:10,bottom:-8,near:1,far:40}),Fn.shadow.bias=-4e-4,Fn.shadow.normalBias=.02,Di.add(Fn,Fn.target),Fn.target.position.set(0,0,-1),On=new nt,Di.add(On),ov(),new ResizeObserver(p0).observe(n),p0(),Vu(0)}function p0(){if(!Se)return;let n=Nu.clientWidth||1,t=Nu.clientHeight||1,e=n/t;Se.setSize(n,t,!1),Ce.aspect=e,Ce.fov=e<.8?52:e<1.2?48:42,Ce.updateProjectionMatrix();let i=10.4,s=Math.tan(wn.degToRad(Ce.fov/2))*i*e;Ui=Math.max(0,7.6-s),Cs=wn.clamp(Cs,-Ui,Ui),S0()}function W_(n,t,e){ze&&On.remove(ze),ze=new nt,On.add(ze);let i=we(42);Di.background=zf(t,e),Di.fog=new Br(t?"#3a2a6a":e?"#b8bcb4":"#d8eef6",22,60),rr.color.set(t?"#7a8aff":e?"#c8d0d8":"#d8ecff"),rr.groundColor.set(t?"#3a2a50":"#b08a60"),rr.intensity=t?1.25:e?1.1:.85,Fn.color.set(t?"#9ab0ff":e?"#e8e8e0":"#fff0d6"),Fn.intensity=t?.9:e?1.2:3.2,Se.toneMappingExposure=t?1.4:e?.95:1.15,u0(ze,{scene:Di,sun:Fn,hemi:rr,renderer:Se,BACK:Ee,FRONT:Xn,W:be,night:t},{biome:"grandma",lite:!0});let s=Nf(e).clone();s.needsUpdate=!0,s.repeat.set(4,3);let r=Ii(new ye(16.2,12),new vt({map:s,normalMap:(()=>{let x=Wf().clone();return x.needsUpdate=!0,x.repeat.set(4,3),x})(),normalScale:new ht(1,1),color:e?"#ffffff":"#e8ddd0",roughness:e?.9:.42,metalness:0}),{cast:!1});r.rotation.x=-Math.PI/2,r.position.set(0,0,0),r.userData.tap="floor",ze.add(r);let o=new vt({map:Ff(),normalMap:Yf(),roughness:.9,color:e?"#9a9088":"#ffffff"}),a=1.3,c=3,l=8.2-a;[-1,1].forEach(x=>{let _=sr(l,xi,.3,o);_.position.set(x*(a+l/2),xi/2,Ee-.05),ze.add(_)}),[-1,1].forEach(x=>{let _=sr(.16,c,.34,o);_.position.set(x*a,c/2,Ee-.05),ze.add(_)});let h=sr(a*2+.3,.06,.6,o);h.position.set(0,.03,Ee+.1),ze.add(h),[-1,1].forEach(x=>{let _=sr(.3,xi,10.2,o);_.position.set(x*(be+.05),xi/2,-1),ze.add(_)});let u=n?er.std("#f4ecdc",.45):er.std("#8f8170",.85),f=.14;[Ee,-4,-2,0,2,Xn].forEach(x=>{ze.add(Pi(xe(-be,un,x),xe(0,is,x),f,u),Pi(xe(be,un,x),xe(0,is,x),f,u)),[-1,1].forEach(_=>ze.add(Pi(xe(_*be,xi,x),xe(_*be,un,x),f,u)))}),ze.add(Pi(xe(0,is,Ee),xe(0,is,Xn),f,u)),[-1,1].forEach(x=>{[un,2.1,xi].forEach(_=>ze.add(Pi(xe(x*be,_,Ee),xe(x*be,_,Xn),f,u))),[.36,.68].forEach(_=>{let v=x*be*(1-_);ze.add(Pi(xe(v,Yn(v),Ee),xe(v,Yn(v),Xn),f*.8,u))})});for(let x=-be;x<=be;x+=2)Math.abs(x)>1.2&&ze.add(Pi(xe(x,xi,Ee),xe(x,Yn(x),Ee),f,u));[xi,2.1].forEach(x=>[-1,1].forEach(_=>ze.add(Pi(xe(_*be,x,Ee),xe(_*a,x,Ee),f,u)))),ze.add(Pi(xe(-a,c,Ee),xe(a,c,Ee),f,u)),ze.add(Pi(xe(-be,un,Ee),xe(be,un,Ee),f,u));let p=n?Tt("glass",()=>new ee({color:"#e6f6ff",roughness:.04,metalness:0,transparent:!0,opacity:.14,envMapIntensity:2,side:$t,depthWrite:!1})):Tt("glassD",()=>new ee({color:"#a7b29c",roughness:.6,transparent:!0,opacity:.5,side:$t,depthWrite:!1})),y=(x,_,v)=>{if(!n&&i()<.28)return;let L=new Ri(x.map(([I,k])=>new ht(I,k))),S=Ii(new $i(L),p,{cast:!1,recv:!1});S.renderOrder=2,v?v(S):S.position.z=_,ze.add(S)};for(let x=-be;x<be;x+=2){if(x===-2||x===0){let _=x===-2?-2:a,v=x===-2?-a:2;[[xi,2.1],[2.1,un]].forEach(([L,S])=>y([[_,L],[v,L],[v,S],[_,S]],Ee+.02)),y([[x,c],[x+2,c],[x+2,un],[x,un]].map(([L,S])=>[Math.max(-a,Math.min(a,L)),S]),Ee+.02)}else[[xi,2.1],[2.1,un]].forEach(([_,v])=>y([[x,_],[x+2,_],[x+2,v],[x,v]],Ee+.02));y([[x,un],[x+2,un],[x+2,Yn(x+2)],[x,Yn(x)]],Ee+.02)}if([-1,1].forEach(x=>{for(let _=Ee;_<Xn;_+=2)[[xi,2.1],[2.1,un]].forEach(([v,L])=>y([[_,v],[_+2,v],[_+2,L],[_,L]],0,S=>{S.rotation.y=-x*Math.PI/2,S.position.x=x*(be-.02),x<0&&(S.scale.x=-1)}))}),[-1,1].forEach(x=>{let _=Math.hypot(be,is-un),v=Math.atan2(is-un,be);for(let L=Ee;L<Xn;L+=2){if(!n&&i()<.3)continue;let S=Ii(new ye(_,2),p,{cast:!1,recv:!1});S.renderOrder=2,S.position.set(x*be/2,(un+is)/2,L+1),S.rotation.set(-Math.PI/2,0,0),S.rotateOnWorldAxis(xe(0,0,1),-x*v),ze.add(S)}}),Ki(ze),Wo=new nt,ze.add(Wo),!e&&!t){let x=new yn({map:kf(),color:"#fff2c8",transparent:!0,opacity:.16,depthWrite:!1,blending:ui,side:$t,fog:!1});[[-3.5,-3],[-.5,-2],[2.5,-1],[5,-3.5]].forEach(([_,v],L)=>{let S=new Gt(new ye(1.4+L%2*.6,7.5),x);S.position.set(_,3.4,v),S.rotation.set(0,-.5,.45),S.userData.ph=L,Wo.add(S)})}let m=new Re,g=[];for(let x=0;x<160;x++)g.push((i()-.5)*14,i()*4.5,Ee+i()*9);if(m.setAttribute("position",new Qt(g,3)),Ic=new Ws(m,new Es({map:js(),color:t?"#c8b0ff":e?"#d8d0c0":"#fff4c8",size:t?.12:.06,transparent:!0,opacity:.8,depthWrite:!1,blending:ui})),ze.add(Ic),t){let x=new Ms(new Zi({map:js(),color:"#fff6d8",fog:!1}));x.scale.setScalar(8),x.position.set(9,16,-28),ze.add(x);let _=new Re,v=[];for(let L=0;L<400;L++){let S=i()*Math.PI,I=.15+i()*1.2;v.push(Math.cos(S)*50,8+Math.sin(I)*30,-20-Math.sin(S)*30)}_.setAttribute("position",new Qt(v,3)),ze.add(new Ws(_,new Es({color:"#ffffff",size:.25,fog:!1})))}}function S0(){if(!nr)return;let n=3.2,t=Math.tan(wn.degToRad(Ce.fov/2))*n,e=t*Ce.aspect;nr.children.forEach(i=>{let s=i.userData.corner;i.position.set(s[0]*e,s[1]*t,-n)})}function X_(n){nr&&Ce.remove(nr),nr=new nt,Ce.add(nr);let t=we(5),e=n===0,i=(s,r,o)=>{let a=new nt;a.userData.corner=[s,r];let c=o?4:6;for(let l=0;l<c;l++){let h=e?l%2?"dry":"dead":l%3===0?"monstera":l%3===1?"broad":"fern",u=ke(h,(o?1:1.35)*(.75+t()*.4),(h==="fern"?.65:.6)*(.8+t()*.3),.35,.2);u.castShadow=!1,u.material=u.material.clone(),u.material.fog=!1;let f=new nt;f.add(u);let d=(o?200:20)+l*(o?22:17)+(t()-.5)*10;f.rotation.z=wn.degToRad(s<0?-d+0:d),f.rotation.y=(t()-.5)*.6,u.rotation.x=.3+t()*.4,f.userData.sway={amp:.035,ph:t()*6,sp:.6+t()*.4},ji.push(f),a.add(f)}if(!e&&!o)for(let l=0;l<3;l++){let h=Qs(["#ff7aa8","#ffd25a","#c39bff"][l],.09);h.position.set(-s*(.25+l*.12),.35+l*.08,.15),h.rotation.x=1.2,a.add(h)}nr.add(a)};i(-1,-1),i(1,-1),n>=2&&(i(-1,1,!0),i(1,1,!0)),S0()}function an(n,t){return Oe[n]=t,t.userData.item=n,Ge.add(t),t}function zu(n){ss[n]||(ss[n]=pe[n]?vc(n):_c(n));let t=ss[n];if(!t.userData.size){t.updateMatrixWorld(!0);let e=new Tn().setFromObject(t);t.userData.size={h:Math.max(.1,e.max.y-e.min.y),w:Math.max(.1,e.max.x-e.min.x,e.max.z-e.min.z)}}return t.userData.size}function T0(n,t){let e=qe[n];return e.g.updateMatrix(),e.slots[t].p.clone().applyMatrix4(e.g.matrix)}function Y_(n,t){for(let e in Oe){let i=Oe[e];if(e.startsWith("decor:")&&i.userData.decor&&i.userData.decor.on===n&&i.userData.decor.slot===t)return i.userData.decor.id}return null}function w0(n,t,e){let i=qe[t].slots[e],s=zu(n),r=Dc*(Lc[n]||1);return{k:r,sc:Math.min(r,i.fitH/s.h,i.fitW/s.w)}}function R0(n,t,e){if(!qe[t]||pe[n]||M0[n]||t===n)return!1;let s=w0(n,t,e);if(s.sc<s.k*E0-1e-6)return!1;let r=Y_(t,e);return!r||r===n}var q_={bench:[1.9,1.3],desk:[1.4,.85],shelves:[1.05,.78],stand:[.58,.7]};function Z_(n){if(pe[n])return[];let t=["floor"];if(M0[n])return t;let e=zu(n),i=Dc*(Lc[n]||1);return Object.entries(q_).forEach(([s,[r,o]])=>{Math.min(i,r/e.h,o/e.w)>=i*E0-1e-6&&t.push(s)}),t}var $r=null;function $_(n,t){if($r&&($r.parent&&$r.parent.remove($r),$r=null,delete Oe.preview),!n||!t||!Ge)return null;ss[n]||(ss[n]=pe[n]?vc(n):_c(n));let e=new nt,i=ss[n].clone(),s=pe[n]?1:Dc*(Lc[n]||1);if(i.scale.setScalar(s),e.add(i),i.traverse(r=>{r.isMesh&&(r.material=r.material.clone(),r.material.transparent=!0,r.material.opacity=.7,r.material.emissive&&(r.material.emissive.set("#ffd86a"),r.material.emissiveIntensity=.22),r.castShadow=!1)}),e.position.set(t.x,t.hang?Yn(t.x)-.15-1.75*s:0,t.z),i.rotation.y=t.x>0?-.35:.35,!t.hang){let r=new yn({color:"#ffd23f",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),o=28;for(let a=0;a<o;a+=2){let c=new Gt(new fe(.7,.025,4,6,Math.PI*2/o),r);c.rotation.set(-Math.PI/2,0,a*Math.PI*2/o),c.position.y=.02,e.add(c)}}return Ge.add(e),$r=e,Oe.preview=e,L0(t.x+2.6),!0}function J_(n){let t={};return Object.keys(qe).forEach(e=>{t[e]=qe[e].slots.map((i,s)=>R0(n,e,s)?1:0).join("")}),t}function K_(n){let t={};return Object.keys(qe).forEach(e=>{let i=w0(n,e,0);t[e]=+(i.sc/i.k).toFixed(2)}),t}function A0(n,t,e){let i=qe[t],s=i.slots[e],r=n.userData.decor,o=zu(r.id),a=Math.min(r.k,s.fitH/o.h,s.fitW/o.w);n.scale.setScalar(a),n.position.copy(T0(t,e)),n.rotation.y=i.g.rotation.y,r.on=t,r.slot=e,s.stock&&(s.stock.visible=!1)}function m0(n){let t=n.userData.decor;if(!t.on)return;let e=qe[t.on],i=e&&e.slots[t.slot];i&&i.stock&&(i.stock.visible=!0),t.on=void 0,t.slot=void 0,n.scale.setScalar(t.k),n.rotation.y=.35}var g0=[];function j_(){g0.forEach(n=>n.parent&&n.parent.remove(n)),g0=[]}function Q_(n,t,e){let i=Se.domElement.getBoundingClientRect(),s=null,r=Math.max(46,i.width*.04);return Object.keys(qe).forEach(o=>qe[o].slots.forEach((a,c)=>{if(!R0(n,o,c))return;let l=T0(o,c).add(On.position);l.y+=.25;let h=l.project(Ce),u=i.left+(h.x+1)/2*i.width,f=i.top+(1-h.y)/2*i.height,d=Math.hypot(u-t,f-e);d<r&&(r=d,s={key:o,i:c})})),s}function tv(n,t){let e=Se.domElement.getBoundingClientRect();Hi.set((n-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),Ni.setFromCamera(Hi,Ce);for(let i of Ni.intersectObjects([Ge],!0)){if(i.object.isPoints||i.object.isSprite||!i.object.visible||i.object.userData.witchCard)continue;let s=i.object;for(;s&&s!==Ge;){if(s.userData&&s.userData.tap==="decor")return null;if(s.userData&&s.userData.furnKey&&qe[s.userData.furnKey])return s.userData.furnKey;s=s.parent}return null}return null}function _i(n,t,e,i,s=.45){let r=new Gt(new ye(e*2,i*2),Tt("blob"+s,()=>new yn({map:Bf(),transparent:!0,opacity:s,depthWrite:!1})));return r.rotation.x=-Math.PI/2,r.position.set(n,.006,t),Ge.add(r),r}function C0(n){Ge&&On.remove(Ge),ji.length=0,Fu=[],Object.keys(Oe).forEach(r=>delete Oe[r]),Kr=[],Ge=new nt,On.add(Ge),qe={};let t=r=>!!n.owned[r],e=we(7),i=n.stage,s=t("sky");{let r=new nt;r.position.set(0,0,Ee+.05);let o=t("doors")?er.std("#f4ecdc",.45):er.wood(1,"#a09080"),a=Tt("glass",()=>new ee({color:"#e6f6ff",roughness:.04,transparent:!0,opacity:.14,envMapIntensity:2,side:$t,depthWrite:!1}));if([-1,1].forEach(c=>{let l=new nt;l.position.set(c*1.1,0,0);let h=new nt;h.position.x=-c*.55,l.add(h),[[0,1.4,.1,2.8],[-.5,1.4,.1,2.8],[.5,1.4,.1,2.8]].forEach(([u,f,d,p])=>h.add(Go(sr(d,p,.1,o),u*c,f,0))),[.05,1,2.75].forEach(u=>h.add(Go(sr(1.1,.1,.1,o),0,u,0))),t("doors")?([.55,1.9].forEach(u=>{let f=Ii(new ye(1,u<1?.85:1.6),a,{cast:!1});f.position.set(0,u<1?.53:1.88,0),h.add(f)}),h.add(Go(Ii(new Rt(.05,10,8),er.metal("#c89a3a")),-c*.4,1.3,.08))):c>0&&(l.rotation.y=-.5,l.rotation.z=-.08),r.add(l)}),r.add(Go(sr(2.5,.16,.16,o),0,2.9,0)),t("doors")){let c=Ii(new fe(1.15,.08,8,28,Math.PI),o);c.position.y=2.9,r.add(c)}r.userData.tap="door",an("doors",r)}[-1,1].forEach(r=>{let o=r<0?"shelfL":"shelfR",a=(n.furn||{})[o]||{},c=a.x??r*4.7,l=a.z??Ee+.5,h=du(3,3,!t("shelves"),e);h.position.set(c,0,l),Ge.add(h);let u=_i(c,l,1.6,.5,.35);r<0?an("shelves",h):Oe.shelvesR=h;let f=r<0?"leftpots":"rightpots",d={},p=null;if(t("shelves")&&t(f))p=new nt,h.userData.tiers.forEach((y,m)=>{for(let g=0;g<3;g++){let x=r<0?["#6a8cff","#ff7aa8","broad","#ffd25a","succ","heart"]:["fern","fern","heart","tall","fern","broad"],_=Qi(x[(g+m*2)%6],.85+e()*.2,e);_.position.set(c-1+g*1,y+.03,l+(e()-.5)*.15),p.add(_),d[m*3+g]=_}}),an(f,p);else if(t("shelves")){p=new nt;for(let y=0;y<3;y++){let m=Ts(.85,0);m.position.set(c-.8+y*.8,h.userData.tiers[1]+.03,l),p.add(m),y!==1?d[3+y]=m:d[4]=m}Ge.add(p)}if(t("shelves")){let y=[];h.userData.tiers.forEach((m,g)=>{for(let x=0;x<3;x++)y.push({p:xe(-1+x*1,m+.03,0),stock:d[g*3+x]||null,fitH:1.05,fitW:.78,small:!0})}),qe[o]={g:h,kind:"shelf",slots:y,blob:u,deps:p?[p]:[]},h.userData.furnKey=o}});{let r=(n.furn||{}).bench||{},o=r.x??5.6,a=r.z??-2,c=fc(2.4,.9,.85,0);if(c.position.set(o,0,a),c.rotation.y=-.25,!t("bench"))c.children[0].rotation.z=.25,c.children[0].position.y-=.25,c.children[2].visible=!1;else{let h=mc();h.position.set(.7,c.userData.top,.05),c.add(h);let u=Qi("#ff9a5a",.8,e);u.position.set(-.6,c.userData.top,0),c.add(u);let f=Qi("succ",.7,e);f.position.set(-.15,c.userData.top,.1),c.add(f),c.userData.stockSlots=[u,f]}c.userData.tap="table",an("bench",c);let l=_i(o,a,1.6,.7);t("bench")&&(qe.bench={g:c,kind:"table",slots:[-.65,-.15,.3].map((h,u)=>({p:xe(h,c.userData.top,.02),stock:c.userData.stockSlots[u]||null,fitH:1.9,fitW:1.3})),blob:l,deps:[],half:1.2},c.userData.furnKey="bench")}if(t("baskets")){let r=new nt;[[-2.6,-3.2,.9],[2.6,-3.2,.9],[-5.6,-.5,.6],[5.6,-.6,.6]].forEach(([o,a,c])=>{let l=gu(e,t("blooms")?["#ff7aa8","#ffd25a","#c39bff","#ff9a5a"][Math.floor(e()*4)]:null);l.position.set(o,Yn(o)-.1-c,a),r.add(l)}),an("baskets",r)}if(t("tables")){let r=fc(1.8,.9,.8,1);r.position.set(-3,0,-2.8),r.rotation.y=.15,["#ff7aa8","heart","#ffd25a"].forEach((o,a)=>{let c=Qi(o,.8,e);c.position.set(-.55+a*.55,r.userData.top,0),r.add(c)}),an("tables",r),_i(-3,-2.8,1.2,.6)}if(t("runner")){let r=Ii(new ye(1.5,5.2),new vt({map:Vf(),roughness:.95}),{cast:!1});r.rotation.x=-Math.PI/2,r.position.set(0,.01,Ee+2.7),an("runner",r),r.userData.tap="rug"}if(t("lantern")){let r=pc(t("moonlamps")?"#9ab0ff":"#ffc060",1);r.position.set(0,is-.1,-2.2),r.scale.setScalar(1.3),an("lantern",r)}if(t("stove")){let r=mu();r.position.set(-6.7,0,-3.4),an("stove",r),_i(-6.7,-3.4,.8,.8);let o=new Dn("#ff9a4a",s?6:3,5,1.6);o.position.set(-6.7,.8,-2.8),r.add(o),o.position.set(0,.8,.6)}if(t("chair")){let r=fu("#3f8f86");r.position.set(-4.4,0,.6),r.rotation.y=.55,an("chair",r),_i(-4.4,.6,.9,.8)}if(t("rug")){let r=Ii(new ye(5.4,3.4),new vt({map:Gf(),roughness:1}),{cast:!1});r.rotation.x=-Math.PI/2,r.position.set(0,.015,.2),r.userData.tap="rug",an("rug",r)}if(t("vines")){let r=new nt;[-6,-2,2,6].forEach(o=>{for(let a=Ee;a<=Xn;a+=2){let c=Fo(.4+e()*.9,e);c.position.set(o,Yn(o)-.08,a),r.add(c)}}),[-1,1].forEach(o=>[Ee,-2,2].forEach(a=>{let c=Fo(2.6,e);c.position.set(o*(be-.1),un,a),r.add(c)})),r.userData.tap="plant",an("vines",r)}if(t("fountain")){let r=yu(t("moonfountain"));r.position.set(0,.02,-1.4),an("fountain",r),t("moonfountain")&&(Oe.moonfountain=r)}if(t("sofa")){let r=pu(t("velvet")?"#7a2f8a":"#a05ab8",["#ffd25a","#7ad4ff"]);r.position.set(3.7,0,.6),r.rotation.y=-.5,an("sofa",r),_i(3.7,.6,1.4,.9),t("velvet")&&(Oe.velvet=r)}if(t("crystals")){let r=new nt;[[-6.9,2],[6.8,2.4],[-6.6,-4.9]].forEach(([o,a])=>{let c=xu(e);c.position.set(o,0,a),r.add(c)}),r.userData.tap="crystal",an("crystals",r)}if(t("beds")){let r=new nt;[-1,1].forEach(o=>{let a=_u(3,e,["#ff7aa8","#ffd25a","#c39bff","#ff9a5a","#7ad4ff"]);a.position.set(o*5.6,0,3.5),r.add(a)}),r.userData.tap="plant",an("beds",r)}if(t("blooms")){let r=new nt;[[-7,-1.2],[7.1,-.2]].forEach(([o,a],c)=>{let l=Ts(1.9,2+c),h=vu(e,1.1,c?"#ff7aa8":"#ffd25a");h.position.y=l.userData.top,l.add(h),l.position.set(o,0,a),r.add(l)}),r.userData.tap="plant",an("blooms",r),t("baskets")}if(t("arch")){let r=new nt;r.position.set(0,0,Ee+.35),[-1,1].forEach(a=>r.add(Go(Ii(new xt(.06,.06,2.9,8),er.std("#3f7a3a",.7)),a*1.5,1.45,0)));let o=Ii(new fe(1.5,.06,8,30,Math.PI),er.std("#3f7a3a",.7));o.position.y=2.9,r.add(o);for(let a=0;a<34;a++){let c,l;if(a<10)c=-1.5,l=.3+a*.27;else if(a<20)c=1.5,l=.3+(a-10)*.27;else{let f=(a-20)/13*Math.PI;c=-1.5*Math.cos(f),l=2.9+1.5*Math.sin(f)}let h=Qs(["#ff9ac8","#ffffff","#c39bff","#ff7aa8"][a%4],.16);h.position.set(c+(e()-.5)*.1,l,.12),h.rotation.x=Math.PI/2,r.add(h);let u=ke("heart",.18,.15,.2,.2);u.position.set(c+.1,l-.1,.05),u.rotation.set(.6,0,e()*6),r.add(u)}r.userData.tap="plant",an("arch",r)}if(t("moonlamps")){let r=new nt;[-4.5,-1.6,1.6,4.5].forEach((o,a)=>{let c=pc("#9ab0ff",1);c.position.set(o,Yn(o)-.1,a%2?.5:-.8),r.add(c);let l=new Dn("#8aa0ff",4,6,1.5);l.position.y=-1.5,c.add(l)}),an("moonlamps",r)}if(t("velvet")){let r=new nt;[-1,1].forEach(o=>{let a=Mu("#7a2f8a",3.2);a.position.set(o*7.2,un-.1,3.2),a.rotation.y=o*.3,r.add(a)}),Ge.add(r)}if(Bu){{let h=(n.furn||{}).desk||{};ni.x=h.x??d0.x,ni.z=h.z??d0.z,Vo.x=ni.x+1.8,Vo.z=ni.z-.4}let r=e0(i,e);r.position.set(ni.x,0,ni.z),Ge.add(r);let o=_i(ni.x,ni.z,1.4,.7,.5);if(i>=1){let h=u=>r.children.find(f=>Math.abs(f.position.x-u)<.02&&f.position.y>.79)||null;qe.desk={g:r,kind:"table",slots:[[-.8,h(-.8)],[-.3,h(-.3)],[.15,null]].map(([u,f])=>({p:xe(u,r.userData.top,.05),stock:f,fitH:1.4,fitW:.85})),blob:o,deps:[],half:1.1},r.userData.furnKey="desk"}Ae.x=ni.x-.05,Ae.z=ni.z-.5,Ae.tx=null;let a=s?"#b8b4e0":i===0&&!t("roof")?"#dcd8cc":"#ffffff";me=o0(a);let c=Vo;Ae.wx===void 0&&(Ae.wx=c.x,Ae.wz=c.z),me.position.set(Ae.wx,0,Ae.wz),Ge.add(me);let l=_i(Ae.wx,Ae.wz,.55,.35,.45);me.userData.blob=l,Ae.plants=Object.keys(n.decor||{}).filter(h=>!pe[h]),i>=1?(Mn=gc(),Mn.scale.setScalar(1.1),Mn.position.set(ni.x+.78,r.userData.top,ni.z-.05),Mn.rotation.y=-.35,Ge.add(Mn),qe.desk.deps.push(Mn)):Mn=null}else{i>=1?(Mn=gc(),Mn.position.set(t("bench")?5.2:3.5,t("bench")?.9:0,-1.7),Mn.rotation.y=-.6,Ge.add(Mn)):Mn=null,me=jf(),me.position.set(Ae.x,0,Ae.z),me.rotation.y=Ae.face,Ge.add(me);let r=_i(0,0,.45,.35,.5);me.userData.blob=r}if(Object.entries(n.decor||{}).sort((r,o)=>(pe[o[0]]?1:0)-(pe[r[0]]?1:0)).forEach(([r,o])=>{let a=typeof o=="object"&&o?o:Uu[o];if(!a)return;ss[r]||(ss[r]=pe[r]?vc(r):_c(r));let c=ss[r].clone(),l=pe[r]?1:Dc*(Lc[r]||1);c.scale.setScalar(l),c.userData.tap="decor",c.userData.decor={id:r,hang:!!a.hang,k:l};let h=a.on&&qe[a.on];if(h&&h.slots[a.slot]){an("decor:"+r,c),A0(c,a.on,a.slot);let p=_i(a.x||0,a.z||0,.55,.45,.35);p.visible=!1,c.userData.blob=p;return}let f=a.on?0:a.x,d=a.on?1:a.z;if(c.position.set(f,a.hang?Yn(f)-.15-1.75*l:0,d),c.rotation.y=f>0?-.35:.35,an("decor:"+r,c),!a.hang){let p=_i(f,d,pe[r]?.8:.55,pe[r]?.6:.45,.35);c.userData.blob=p}c.userData.standSlots&&(qe[r]={g:c,kind:"shelf",slots:c.userData.standSlots.map(([p,y,m,g,x],_)=>({p:xe(p,y,m),stock:null,fitH:g??(_===2?.9:.58),fitW:x??.7})),blob:c.userData.blob,deps:[]})}),(n.spots||[]).forEach(r=>{let o=Uu[r];if(!o)return;let a=new nt;a.position.set(o.x,o.hang?Yn(o.x)-1.9:.03,o.z);let c=new yn({color:"#ffd23f",transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),l=new Gt(new fe(.55,.06,8,40),c);l.rotation.x=-Math.PI/2,a.add(l);let h=new Gt(new Te(.55,32),new yn({color:"#ffd23f",transparent:!0,opacity:.3,depthWrite:!1,toneMapped:!1}));if(h.rotation.x=-Math.PI/2,a.add(h),o.hang){let d=new Gt(new xt(.02,.02,1.8,6),c);d.position.y=.95,a.add(d)}let u=new Gt(new xt(.75,.75,1.6,12),new yn({visible:!1}));u.position.y=.8,u.visible=!0,u.material.colorWrite=!1,u.material.depthWrite=!1,a.add(u),a.userData.tap="spot",a.userData.spot=r,Ge.add(a);let f=r*.7;Fu.push((d,p)=>{let y=1+Math.sin(p*4+f)*.12;l.scale.set(y,y,y),h.material.opacity=.26+Math.sin(p*4+f)*.1})}),Yo=[],Ge.traverse(r=>{r.userData.swing&&Yo.push(r)}),(n.junk||[]).forEach((r,o)=>{if(o<(n.vanishFrom??n.tidy))return;let[a,c,l,h]=r,u=Eu(a,we(o*17+3));if(a==="web"){let f=(c-800)/100;u.position.set(f<0?Math.floor(f/2)*2+.1:Math.ceil(f/2)*2-.1,Math.min(Yn(f)-.15,3.3-(l-214)/160),Ee+.12),r[4]&&(u.scale.x=-1),u.scale.multiplyScalar((h||80)/80)}else u.position.set((c-800)/100,0,Math.min(3.2,(l-840)/40));u.userData.junk=o,Ge.add(u),Kr[o]=u}),n.vanishFrom!==void 0&&n.vanishFrom<n.tidy)for(let r=n.vanishFrom;r<n.tidy;r++){let o=Kr[r];o&&setTimeout(()=>ev(o),350+(r-n.vanishFrom)*220)}}function rs(n,t,e){Cc.push({t:0,dur:n,fn:t,done:e})}var P0=n=>1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2);function ev(n){let t=n.scale.clone(),e=n.rotation.y;Qe.onVanish&&Qe.onVanish(Li(n)),rs(.55,i=>{n.scale.copy(t).multiplyScalar(Math.max(.001,1-i*i)),n.rotation.y=e+i*3,n.position.y+=.01},()=>{n.parent&&n.parent.remove(n)})}function nv(n){let t=n.scale.clone();n.scale.setScalar(.001),rs(.8,e=>n.scale.copy(t).multiplyScalar(Math.max(.001,P0(e))))}function Lu(n,t=.25){let e=n.userData.rz0??(n.userData.rz0=n.rotation.z);rs(1.3,(i,s)=>{n.rotation.z=e+t*Math.sin(s*16)*Math.exp(-s*3.2)},()=>{n.rotation.z=e})}function iv(n,t=.35){let e=n.userData.y0??(n.userData.y0=n.position.y);rs(.55,i=>{n.position.y=e+Math.sin(i*Math.PI)*t},()=>{n.position.y=e})}function ir(n){let t=n.userData.s0??(n.userData.s0=n.scale.clone());rs(.5,(e,i)=>{let s=1+.12*Math.sin(i*22)*Math.exp(-i*6);n.scale.set(t.x/s,t.y*s,t.z/s)},()=>n.scale.copy(t))}function sv(n){let t=n.rotation.y;rs(.9,e=>{n.rotation.y=t+P0(e)*Math.PI*2},()=>{n.rotation.y=t})}var Ni=new oc,Hi=new ht,y0=new ai(new D(0,1,0),0),x0=new D;function rv(n,t){let e=Se.domElement.getBoundingClientRect();Hi.set((n-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),Ni.setFromCamera(Hi,Ce);for(let i of Ni.intersectObjects([Ge],!0)){if(i.object.isPoints||i.object.isSprite||!i.object.visible||i.object.userData.witchCard&&!(i.object.userData.solid?i.object.userData.solid(i.uv):Tu(i.uv)))continue;let s=Gu(i.object);if(s)return s.userData.tap==="decor"?s:null}return null}function Rc(n,t,e){let i=Se.domElement.getBoundingClientRect();return Hi.set((n-i.left)/i.width*2-1,-(t-i.top)/i.height*2+1),Ni.setFromCamera(Hi,Ce),y0.constant=-e,Ni.ray.intersectPlane(y0,x0)?x0.clone().sub(On.position):null}function ov(){let n=Se.domElement,t=null;n.addEventListener("pointerdown",e=>{let i=Qe.canDrag&&Qe.canDrag(),s=i?rv(e.clientX,e.clientY):null,r=i&&!s?tv(e.clientX,e.clientY):null;if(t={x:e.clientX,y:e.clientY,pan:Cs,moved:!1,decor:s,furn:r,fromOn:s?s.userData.decor.on:void 0},s){let o=Rc(e.clientX,e.clientY,s.userData.decor.hang?s.position.y+1.2*s.userData.decor.k:0);t.off=o&&!s.userData.decor.on?xe(s.position.x-o.x,0,s.position.z-o.z):xe();try{n.setPointerCapture(e.pointerId)}catch{}}if(r){let o=qe[r].g,a=Rc(e.clientX,e.clientY,0);t.off=a?xe(o.position.x-a.x,0,o.position.z-a.z):xe(),t.start=o.position.clone();try{n.setPointerCapture(e.pointerId)}catch{}}}),window.addEventListener("pointermove",e=>{if(!t)return;let i=e.clientX-t.x,s=e.clientY-t.y;if(Math.hypot(i,s)>8&&(t.moved=!0),!!t.moved){if(t.furn){let r=qe[t.furn],o=r.g,a=Rc(e.clientX,e.clientY,0);if(!a)return;let c=wn.clamp(a.x+t.off.x,-be+1.6,be-1.6),l=wn.clamp(a.z+t.off.z,Ee+.5,Xn-.8),h=c-o.position.x,u=l-o.position.z;o.position.x=c,o.position.z=l;let f=r.deps.slice();r.blob&&f.push(r.blob),Object.keys(Oe).forEach(d=>{let p=Oe[d];d.startsWith("decor:")&&p.userData.decor&&p.userData.decor.on===t.furn&&f.push(p)}),f.forEach(d=>{d.position.x+=h,d.position.z+=u}),t.started||(t.started=!0,Qe.onFurnDragStart&&Qe.onFurnDragStart(t.furn));return}if(t.decor){let r=t.decor,o=r.userData.decor;if(!o.hang){let f=Q_(o.id,e.clientX,e.clientY);if(f){(o.on!==f.key||o.slot!==f.i)&&(m0(r),A0(r,f.key,f.i)),r.userData.blob&&(r.userData.blob.visible=!1),t.snap=f,t.started||(t.started=!0,Qe.onDragStart&&Qe.onDragStart(r.userData.item));return}t.snap=null,o.on&&(m0(r),r.userData.blob&&(r.userData.blob.visible=!0))}let a=Rc(e.clientX,e.clientY,o.hang?r.position.y+1.2*o.k:0);if(!a)return;let c=wn.clamp(a.x+t.off.x,-be+.9,be-.9),l=wn.clamp(a.z+t.off.z,Ee+.8,Xn-.7),h=c-r.position.x,u=l-r.position.z;r.position.x=c,r.position.z=l,o.hang?r.position.y=Yn(c)-.15-1.75*o.k:r.position.y=.12,qe[o.id]&&Object.keys(Oe).forEach(f=>{let d=Oe[f];f.startsWith("decor:")&&d.userData.decor&&d.userData.decor.on===o.id&&(d.position.x+=h,d.position.z+=u)}),r.userData.blob&&(r.userData.blob.position.x=c,r.userData.blob.position.z=l),t.started||(t.started=!0,Qe.onDragStart&&Qe.onDragStart(r.userData.item)),Qe.onDragMove&&Qe.onDragMove(r.userData.item,Li(r));return}Cs=wn.clamp(t.pan-i/n.clientWidth*9,-Ui,Ui)}}),window.addEventListener("pointerup",e=>{if(t&&t.furn&&t.moved){let i=qe[t.furn].g;ir(i),Qe.onFurnMove&&Qe.onFurnMove(t.furn,{x:+i.position.x.toFixed(2),z:+i.position.z.toFixed(2)},Li(i))}else if(t&&t.decor&&t.moved){let i=t.decor,s=i.userData.decor;j_(),ir(i),s.on?Qe.onDecorMove&&Qe.onDecorMove(s.id,{on:s.on,slot:s.slot},Li(i),t.fromOn):(s.hang||(i.position.y=0),Qe.onDecorMove&&Qe.onDecorMove(s.id,{x:+i.position.x.toFixed(2),z:+i.position.z.toFixed(2),hang:s.hang||void 0},Li(i),t.fromOn))}else t&&!t.moved&&(e.target===n||t.decor)&&av(e.clientX,e.clientY);t=null})}function Gu(n){for(;n;){if(n.userData&&n.userData.tap)return n;n=n.parent}return null}function av(n,t){let e=Se.domElement.getBoundingClientRect();Hi.set((n-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),Ni.setFromCamera(Hi,Ce);let i=Ni.intersectObjects([Ge,ze],!0);for(let s of i){if(!s.object.visible||s.object.isSprite||s.object.isPoints||s.object.isLineSegments&&s.distance>30||s.object.userData.witchCard&&!(s.object.userData.solid?s.object.userData.solid(s.uv):Tu(s.uv)))continue;let r=Gu(s.object);if(!r)continue;let o=r.userData.tap,a={kind:o,x:n,y:t,point:s.point,spot:r.userData.spot};if(o==="floor")s.point.z<Xn-.3&&Math.abs(s.point.x)<be-.8&&s.point.z>Ee+1.2&&I0(s.point.x,s.point.z);else if(o==="witch")Bu?(Ou(),me.userData.card&&ir(me.userData.card)):(sv(me),Ou());else if(o==="cat")iv(r,.4),ir(r);else if(o==="pot")Lu(r,.3);else if(o==="lantern"||o==="basket")Lu(r,.18);else if(o==="junk")a.junk=r.userData.junk,Lu(r,.15);else if(o==="fountain"){let c=r.userData.jet;c&&rs(1,l=>{c.scale.y=1+Math.sin(l*Math.PI)*2.5,c.position.y=1.35+Math.sin(l*Math.PI)*.4})}else o==="crystal"||o==="stove"?ir(r):o==="decor"&&r.userData.decor&&r.userData.decor.id==="flytrap"?r.traverse(c=>{let l=c.userData.trapLobe;if(!l)return;let h=l*.55;rs(.9,u=>{let f=u<.18?u/.18:1-Math.max(0,(u-.55)/.45);c.rotation.z=h*(1-f*.95)},()=>{c.rotation.z=h})}):(o==="chair"||o==="table"||o==="shelf"||o==="door"||o==="can"||o==="plant"||o==="rug"||o==="decor")&&ir(r);Qe.onTap&&Qe.onTap(o,a,r.userData.item);return}}function I0(n,t){Bu||(Ae.tx=n,Ae.tz=Math.min(t,3))}function Vu(n){if(b0=requestAnimationFrame(Vu),!Xo)return;let t=Math.min(.05,(n-Hu)/1e3||.016);Hu=n,An+=t,wc+=(Cs-wc)*Math.min(1,t*6),Pc?(Ce.position.fromArray(Pc.p),Ce.lookAt(...Pc.t)):(Ce.position.set(wc,2.85,10.4),Ce.lookAt(wc*.85,2.15,-1.6));for(let e=Cc.length-1;e>=0;e--){let i=Cc[e];i.t+=t;let s=Math.min(1,i.t/i.dur);i.fn(s,i.t),s>=1&&(Cc.splice(e,1),i.done&&i.done())}if(ji.forEach(e=>{let i=e.userData.sway;e.rotation.z=Math.sin(An*i.sp+i.ph)*i.amp,e.rotation.x=Math.cos(An*i.sp*.8+i.ph)*i.amp*.6}),Yo.forEach(e=>{e.rotation.x=Math.sin(An*1.1+e.position.x)*.04}),Fu.forEach(e=>e(t,An)),Wo&&Wo.children.forEach(e=>{e.material.opacity=.12+Math.sin(An*.5+e.userData.ph)*.05}),Ic){let e=Ic.geometry.attributes.position;for(let i=0;i<e.count;i++){let s=e.getY(i)+t*.08*(.5+i%5/5);s>4.6&&(s=.1),e.setY(i,s),e.setX(i,e.getX(i)+Math.sin(An+i)*.002)}e.needsUpdate=!0}uv(t),Mn&&(Mn.userData.head.rotation.y=Math.sin(An*.7)*.4,Mn.userData.head.rotation.z=Math.sin(An*.45)*.1),Se.render(Di,Ce)}function D0(n,t){let e=Ae;e.task||(e.task={kind:"rest",t:2+Math.random()*2});let i=e.task,s=!1,r=0,o=0,a=0;if(i.kind==="go"){let l=i.x-e.wx,h=i.z-e.wz,u=Math.hypot(l,h);if(u<.06)e.task=i.then;else{let f=Math.min(u,n*1.25);e.wx+=l/u*f,e.wz+=h/u*f,e.ph=(e.ph||0)+n*7.5,s=!0,Math.abs(l)>.02&&(e.dir=l>0?1:-1)}}else if(i.kind==="water"){i.t+=n,e.dir=i.face;let l=Math.min(1,i.t/.6),h=Math.min(1,Math.max(0,(3.4-i.t)/.6));if(a=Math.min(l,h),r=.16*a,o=.05*a,i.t>1&&!i.sparkled&&(i.sparkled=!0,Qe.onWater)){let u=Oe["decor:"+i.id];u&&Qe.onWater(Li(u),i.id)}i.t>3.4&&(e.task={kind:"rest",t:1.5+Math.random()*2.5})}else i.kind==="rest"&&(i.t-=n,o=Math.sin(An*.7)*.04,i.t<=0&&(e.task=hv()));e.hop,me.position.set(e.wx,(e.hop||0)*.6,e.wz),t.blob&&(t.blob.position.x=e.wx,t.blob.position.z=e.wz),me.rotation.y=Math.atan2(Ce.position.x-e.wx-On.position.x,Ce.position.z-e.wz),e.blinkT-=n;let c=e.blinkT<.13&&e.blinkT>0;e.blinkT<0&&(e.blinkT=2.5+Math.random()*3),t.update({walk:s,ph:e.ph||0,t:An,face:e.dir||1,blink:c,lean:r,tilt:o,water:a}),lv(n,i.kind==="water"&&a>.75,r,e.dir||1,i.id)}var _0=2.75/1010,vn=null,Ac=new D(0,-9.8,0);function cv(n){let t=Oe["decor:"+n];if(!t)return null;t.updateMatrixWorld(!0);let e=null;t.traverse(o=>{!e&&o.userData&&o.userData.top!==void 0&&(e=o)});let i=()=>(Math.random()-.5)*.18;if(e)return e.localToWorld(new D(i(),e.userData.top,i()));let s=new Tn().setFromObject(t),r=s.getCenter(new D);return new D(r.x+i()*.6,s.max.y-(s.max.y-s.min.y)*.2,r.z+i()*.6)}function lv(n,t,e,i,s){if(!me)return;if(!vn){let d=new vt({color:"#a8dcff",emissive:"#3a78b0",emissiveIntensity:.35,roughness:.08,transparent:!0,opacity:.85}),p=new kr(new Rt(1,8,6),d,160);p.frustumCulled=!1,p.count=0,vn={mesh:p,drops:[],acc:0}}let r=me.parent;if(!r)return;if(vn.mesh.parent!==r&&r.add(vn.mesh),t)for(me.updateMatrixWorld(!0),r.updateMatrixWorld(!0),vn.acc+=n*38;vn.acc>=1&&vn.drops.length<150;){vn.acc-=1;let d=cv(s);if(!d)break;let p=Math.cos(e),y=Math.sin(e),m=101*p+488*y,g=101*y-488*p,x=r.worldToLocal(me.localToWorld(new D(i*m*_0,-g*_0,.04))),_=r.worldToLocal(d),v=.4+Math.random()*.08,L=_.clone().sub(x).addScaledVector(Ac,-.5*v*v).divideScalar(v);vn.drops.push({p0:x,v0:L,t:0,T:v,r:.018+Math.random()*.012})}else vn.acc=0;let o=new ge,a=new $n,c=new D,l=new D,h=new D(0,1,0),u=new D,f=0;for(let d=vn.drops.length-1;d>=0;d--){let p=vn.drops[d];if(p.t+=n,p.t>=p.T){if(!p.splash)for(let m=0;m<2;m++){let g=Math.random()*6.3;vn.drops.push({p0:p.p0.clone().addScaledVector(p.v0,p.T).addScaledVector(Ac,.5*p.T*p.T),v0:new D(Math.cos(g)*.5,.9+Math.random()*.5,Math.sin(g)*.5),t:0,T:.16,r:.01,splash:!0})}vn.drops.splice(d,1);continue}l.copy(p.p0).addScaledVector(p.v0,p.t).addScaledVector(Ac,.5*p.t*p.t),u.copy(p.v0).addScaledVector(Ac,p.t);let y=u.length();if(a.setFromUnitVectors(h,u.normalize()),c.set(p.r,p.r*(1+Math.min(1.6,y*.25)),p.r),o.compose(l,a,c),vn.mesh.setMatrixAt(f++,o),f>=160)break}vn.mesh.count=f,vn.mesh.instanceMatrix.needsUpdate=!0}function hv(){let n=Ae,t=(n.plants||[]).filter(e=>{let i=Oe["decor:"+e];if(!i||e===n.lastPlant)return!1;let s=i.userData.decor;return!s.hang&&!(s.on&&qe[s.on]&&qe[s.on].kind==="shelf")});if(t.length&&Math.random()<.85){let e=t[Math.floor(Math.random()*t.length)];n.lastPlant=e;let i=Oe["decor:"+e].position,s=i.x>5.5?-1:i.x<-5.5?1:n.wx<i.x?-1:1,r=Oe["decor:"+e].userData.decor.on,o=r&&qe[r];if(o){let l=o.g.position;if(l.z+.85<=Xn-.6)return{kind:"go",x:wn.clamp(i.x+s*.8,-be+.9,be-.9),z:l.z+.85,then:{kind:"water",t:0,id:e,face:-s}};let h=i.x>=l.x?1:-1;return{kind:"go",x:wn.clamp(l.x+h*(o.half+.45),-be+.9,be-.9),z:l.z+.1,then:{kind:"water",t:0,id:e,face:-h}}}let a=wn.clamp(i.x+s*1.05,-be+.9,be-.9),c=wn.clamp(i.z+.35,Ee+.9,Xn-.6);return{kind:"go",x:a,z:c,then:{kind:"water",t:0,id:e,face:-s}}}return n.lastPlant=null,Math.random()<.5?{kind:"go",x:Vo.x,z:Vo.z,then:{kind:"rest",t:3+Math.random()*3}}:{kind:"go",x:(Math.random()-.5)*9,z:-3+Math.random()*5,then:{kind:"rest",t:1.5+Math.random()*2}}}function uv(n){if(!me)return;let t=me.userData,e=Ae;if(t.walker){D0(n,t);return}if(t.art){t0.value=An,me.rotation.y=Math.atan2(Ce.position.x-me.position.x,Ce.position.z-me.position.z)*.85,me.position.y=(e.hop||0)*.6,e.blinkT-=n;let a=e.blinkT<.13&&e.blinkT>0?t.texBlink:t.texOpen;t.mat.map!==a&&(t.mat.map=a),e.blinkT<0&&(e.blinkT=2.5+Math.random()*3.5);return}let i=!1;if(e.tx!==null){let o=e.tx-e.x,a=e.tz-e.z,c=Math.hypot(o,a);if(c<.05)e.tx=null;else{let l=Math.min(c,n*2.1);e.x+=o/c*l,e.z+=a/c*l;let h=Math.atan2(o,a);e.face+=Math.atan2(Math.sin(h-e.face),Math.cos(h-e.face))*Math.min(1,n*10),i=!0}}else e.face+=Math.atan2(Math.sin(.25-e.face),Math.cos(.25-e.face))*Math.min(1,n*2);e.walk+=n*(i?11:0);let s=i?Math.sin(e.walk):0;t.legs[0].rotation.x=s*.6,t.legs[1].rotation.x=-s*.6,t.arms[1].rotation.x=t.arms[1].userData.bx+s*.5,t.arms[0].rotation.x=t.arms[0].userData.bx-s*.15,me.position.set(e.x,(e.hop||0)+(i?Math.abs(Math.sin(e.walk))*.05:Math.sin(An*2)*.008),e.z),me.rotation.y=e.face,t.head.rotation.z=Math.sin(An*1.3)*.05,t.hat.rotation.x=Math.sin(An*1.7)*.04,t.blob.position.set(e.x,.006,e.z),e.blinkT-=n;let r=e.blinkT<.12&&e.blinkT>0?.1:1;t.eyes.scale.y=r,e.blinkT<0&&(e.blinkT=2+Math.random()*3)}function Li(n){let t=Se.domElement.getBoundingClientRect(),i=new Tn().setFromObject(n).getCenter(new D);return i.project(Ce),{x:t.left+(i.x+1)/2*t.width,y:t.top+(1-i.y)/2*t.height}}function dv(n){let t=!!n.owned.roof||n.stage>=1,e=!!n.owned.sky,i=!t,s=t+"|"+e;Jr.key!==s&&W_(t,e,i),Jr.leafStage!==Math.min(n.stage,2)&&(X_(n.stage),Jr.leafStage=Math.min(n.stage,2)),C0(n),Jr=Object.assign({},n,{key:s,leafStage:Jr.leafStage}),v0(On),v0(Ce),n.reveal&&Oe[n.reveal]&&nv(Oe[n.reveal])}function v0(n){n.traverse(t=>{let e=t.material;if(!e||e.envMap||!e.isMeshStandardMaterial)return;(e.metalness>.5||e.clearcoat>0||e.transparent||e.roughness<.3)&&(e.envMap=ku,e.envMapIntensity=e.metalness>.5?.8:.5,e.needsUpdate=!0)})}function fv(n){let t=Oe[n];return t?Li(t):null}function pv(n){let t=Oe[n];if(!t)return;let e=new Tn().setFromObject(t).getCenter(new D);Cs=wn.clamp(e.x,-Ui,Ui)}function mv(){Cs=0}function gv(n){Xo=n,n&&(Hu=performance.now())}function yv(){Ou()}function Ou(){rs(.6,n=>{Ae.hop=Math.sin(n*Math.PI)*.35},()=>{Ae.hop=0})}function xv(n,t=240,e=180){let i=new Vs;i.environment=ku,i.background=null,i.add(new Lo("#ffffff","#b08a60",1.3));let s=new Uo("#fff0d6",2.2);s.position.set(3,6,5),i.add(s);let r=n;i.add(r);let o=new Tn().setFromObject(r),a=o.getCenter(new D),c=o.getSize(new D).length(),l=new _n(30,t/e,.05,100);l.position.copy(a).add(xe(0,c*.35,c*1.25)),l.lookAt(a);let h=new di(t,e,{samples:4});h.texture.colorSpace=en,Se.setRenderTarget(h),Se.setClearColor(0,0),Se.clear(),Se.render(i,l),Se.setRenderTarget(null);let u=new Uint8Array(t*e*4);Se.readRenderTargetPixels(h,0,0,t,e,u),h.dispose();let f=document.createElement("canvas");f.width=t,f.height=e;let d=f.getContext("2d"),p=d.createImageData(t,e);for(let y=0;y<e;y++)p.data.set(u.subarray((e-1-y)*t*4,(e-y)*t*4),y*t*4);return d.putImageData(p,0,0),f.toDataURL()}function _v(n,t){let e=Object.assign({},Jr,{owned:Object.assign({},t,{[n]:1}),junk:[],vanishFrom:void 0,reveal:void 0}),i={dyn:Ge,named:Object.assign({},Oe),junkObjs:Kr,wit:me,catObj:Mn,sway:ji.slice(),swingers:Yo};C0(e);let s=Oe[n],r=null;if(s){let o=s.clone(!0);o.position.set(0,0,0),o.rotation.y=0,o.isMesh&&o.rotation.x&&(o.rotation.x=-Math.PI/2),r=xv(o)}return On.remove(Ge),Ge=i.dyn,On.add(Ge),Object.keys(Oe).forEach(o=>delete Oe[o]),Object.assign(Oe,i.named),Kr=i.junkObjs,me=i.wit,Mn=i.catObj,Yo=i.swingers,ji.length=0,i.sway.forEach(o=>ji.push(o)),r}function vv(n,t,e){let i=Se.domElement.getBoundingClientRect(),s=xe(n,t,e).project(Ce);return{x:i.left+(s.x+1)/2*i.width,y:i.top+(1-s.y)/2*i.height}}function L0(n){Cs=wn.clamp(n,-Ui,Ui)}function Mv(){return me&&me.userData.walker?{x:Ae.wx,z:Ae.wz}:{x:Ae.x,z:Ae.z}}function Ev(n){let t=Kr[n];return t?Li(t):null}function bv(){return me?Li(me.userData.head||me):null}function Sv(){let n=Xo;return Xo=!0,Vu(performance.now()),cancelAnimationFrame(b0),Xo=n,Se.info.render}function Tv(n,t){let e=Se.domElement.getBoundingClientRect();return Hi.set((n-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),Ni.setFromCamera(Hi,Ce),Ni.intersectObjects([Ge,ze],!0).filter(i=>!i.object.isPoints).slice(0,8).map(i=>{let s=Gu(i.object);return(s?s.userData.tap:"-")+":"+i.object.type+":"+i.distance.toFixed(1)})}function wv(n){let t=Oe["decor:"+n];if(!t)return null;let e=new Tn().setFromObject(t),i=Se.domElement.getBoundingClientRect(),s=r=>(r.project(Ce),{x:i.left+(r.x+1)/2*i.width,y:i.top+(1-r.y)/2*i.height});return{box:[s(xe(e.min.x,e.min.y,e.max.z)),s(xe(e.max.x,e.min.y,e.max.z)),s(xe(e.max.x,e.max.y,e.max.z))],center:Li(t)}}function Rv(n){for(let t=0;t<n*20;t++)An+=.05,me&&me.userData.walker&&D0(.05,me.userData);return Ae.task&&Ae.task.kind}function Av(){if(!me||!me.userData.walker)return null;let n=Se.domElement.getBoundingClientRect(),t=xe(Ae.wx,2.95+(Ae.hop||0)*.6,Ae.wz).add(On.position);t.project(Ce);let e=xe(Ae.wx,0,Ae.wz).add(On.position).project(Ce);return{x:n.left+(t.x+1)/2*n.width,y:n.top+(1-t.y)/2*n.height,f:n.top+(1-e.y)/2*n.height}}window.Home3D={slotFits:J_,surfaceFit:K_,fitsFor:Z_,preview:$_,spots:Uu,witchTop:Av,simWitch:Rv,pick:Tv,decorScreen:wv,setCam(n){Pc=n},project:vv,panTo:L0,witchPos:Mv,get dbg(){return{scene:Di,sun:Fn,hemi:rr,renderer:Se,camera:Ce}},renderOnce:Sv,init:V_,set:dv,itemScreen:fv,junkScreen:Ev,witchScreen:bv,focusItem:pv,center:mv,setActive:gv,itemThumb:_v,walkTo:I0,sayHop:yv,get panLimit(){return Ui}};})();
