var Di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ip=0,mh=1,sp=2;var of=1,tc=2,Vn=3,Pn=0,Yt=1,ot=2,ui=0,fs=1,ro=2,gh=3,_h=4,rp=5,Ci=100,op=101,ap=102,lp=103,cp=104,hp=200,up=201,fp=202,dp=203,bl=204,Ml=205,pp=206,mp=207,gp=208,_p=209,xp=210,yp=211,vp=212,bp=213,Mp=214,wp=0,Sp=1,Ap=2,oo=3,Ep=4,Tp=5,Rp=6,Cp=7,nc=0,Pp=1,Ip=2,fi=0,Lp=1,Np=2,zp=3,Dp=4,kp=5,Up=6,Op=7,xh="attached",Fp="detached",af=300,gs=301,_s=302,wl=303,Sl=304,Ho=306,Li=1e3,Gn=1001,rr=1002,gt=1003,ic=1004;var hs=1005;var $t=1006,tr=1007;var Cn=1008;var un=1009,Bp=1010,Hp=1011,ao=1012,lf=1013,di=1014,rn=1015,Vo=1016,cf=1017,hf=1018,xs=1020,Vp=35902,Gp=1021,Wp=1022,on=1023,Xp=1024,$p=1025,ds=1026,ys=1027,Kn=1028,uf=1029,Yp=1030,ff=1031,df=1033,Fa=33776,Ba=33777,Ha=33778,Va=33779,yh=35840,vh=35841,bh=35842,Mh=35843,wh=36196,Sh=37492,Ah=37496,Eh=37808,Th=37809,Rh=37810,Ch=37811,Ph=37812,Ih=37813,Lh=37814,Nh=37815,zh=37816,Dh=37817,kh=37818,Uh=37819,Oh=37820,Fh=37821,Ga=36492,Bh=36494,Hh=36495,qp=36283,Vh=36284,Gh=36285,Wh=36286;var vs=2300,bs=2301,Wa=2302,Xh=2400,$h=2401,Yh=2402,jp=2500;var pf=0,Go=1,xr=2,Kp=3200,Zp=3201,sc=0,Jp=1,ci="",xt="srgb",Nt="srgb-linear",rc="display-p3",Wo="display-p3-linear",lo="linear",rt="srgb",co="rec709",ho="p3";var Vi=7680;var qh=519,Qp=512,em=513,tm=514,mf=515,nm=516,im=517,sm=518,rm=519,Al=35044;var jh="300 es",Wn=2e3,uo=2001,In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,nr=Math.PI/180,Ms=180/Math.PI;function wn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[s&255]+Ot[s>>8&255]+Ot[s>>16&255]+Ot[s>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function zt(s,e,t){return Math.max(e,Math.min(t,s))}function oc(s,e){return(s%e+e)%e}function om(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function am(s,e,t){return s!==e?(t-s)/(e-s):0}function ir(s,e,t){return(1-t)*s+t*e}function lm(s,e,t,n){return ir(s,e,1-Math.exp(-t*n))}function cm(s,e=1){return e-Math.abs(oc(s,e*2)-e)}function hm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function um(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function fm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function dm(s,e){return s+Math.random()*(e-s)}function pm(s){return s*(.5-Math.random())}function mm(s){s!==void 0&&(Kh=s);let e=Kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(s){return s*nr}function _m(s){return s*Ms}function xm(s){return(s&s-1)===0&&s!==0}function ym(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xo={DEG2RAD:nr,RAD2DEG:Ms,generateUUID:wn,clamp:zt,euclideanModulo:oc,mapLinear:om,inverseLerp:am,lerp:ir,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:fm,randFloat:dm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:_m,isPowerOfTwo:xm,ceilPowerOfTwo:ym,floorPowerOfTwo:vm,setQuaternionFromProperEuler:bm,normalize:et,denormalize:Mn},ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],x=i[4],A=i[7],L=i[2],T=i[5],v=i[8];return r[0]=o*_+a*y+l*L,r[3]=o*m+a*x+l*T,r[6]=o*p+a*A+l*v,r[1]=c*_+h*y+u*L,r[4]=c*m+h*x+u*T,r[7]=c*p+h*A+u*v,r[2]=f*_+d*y+g*L,r[5]=f*m+d*x+g*T,r[8]=f*p+d*A+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new ke;function gf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mm(){let s=or("canvas");return s.style.display="block",s}var Zh={};function ac(s){s in Zh||(Zh[s]=!0,console.warn(s))}function wm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jh=new ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qh=new ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rr={[Nt]:{transfer:lo,primaries:co,toReference:s=>s,fromReference:s=>s},[xt]:{transfer:rt,primaries:co,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Wo]:{transfer:lo,primaries:ho,toReference:s=>s.applyMatrix3(Qh),fromReference:s=>s.applyMatrix3(Jh)},[rc]:{transfer:rt,primaries:ho,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Qh),fromReference:s=>s.applyMatrix3(Jh).convertLinearToSRGB()}},Sm=new Set([Nt,Wo]),qe={enabled:!0,_workingColorSpace:Nt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Sm.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Rr[e].toReference,i=Rr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Rr[s].primaries},getTransfer:function(s){return s===ci?lo:Rr[s].transfer}};function ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $a(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Gi,El=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=or("canvas")),Gi.width=e.width,Gi.height=e.height;let n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Am=0,fo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ya(i[o].image)):r.push(Ya(i[o]))}else r=Ya(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ya(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?El.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Em=0,It=class s extends In{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Gn,i=Gn,r=$t,o=Cn,a=on,l=un,c=s.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=wn(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=af;It.DEFAULT_ANISOTROPY=1;var $e=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,A=(d+1)/2,L=(p+1)/2,T=(h+f)/4,v=(u+_)/4,C=(g+m)/4;return x>A&&x>L?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=v/n):A>L?A<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(A),n=T/i,r=C/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=v/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends In{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new It(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gt,this.minFilter=gt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gt,this.minFilter=gt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let L=Math.sqrt(x),T=Math.atan2(L,p*y);m=Math.sin(m*T)/L,a=Math.sin(a*T)/L}let A=a*y;if(l=l*m+f*A,c=c*m+d*A,h=h*m+g*A,u=u*m+_*A,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new I,eu=new qt,Wt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Pr.subVectors(this.max,Gs),Wi.subVectors(e.a,Gs),Xi.subVectors(e.b,Gs),$i.subVectors(e.c,Gs),ii.subVectors(Xi,Wi),si.subVectors($i,Xi),Mi.subVectors(Wi,$i);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Mi.z,Mi.y,ii.z,0,-ii.x,si.z,0,-si.x,Mi.z,0,-Mi.x,-ii.y,ii.x,0,-si.y,si.x,0,-Mi.y,Mi.x,0];return!ja(t,Wi,Xi,$i,Pr)||(t=[1,0,0,0,1,0,0,0,1],!ja(t,Wi,Xi,$i,Pr))?!1:(Ir.crossVectors(ii,si),t=[Ir.x,Ir.y,Ir.z],ja(t,Wi,Xi,$i,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,Cr=new Wt,Wi=new I,Xi=new I,$i=new I,ii=new I,si=new I,Mi=new I,Gs=new I,Pr=new I,Ir=new I,wi=new I;function ja(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){wi.fromArray(s,r);let a=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tm=new Wt,Ws=new I,Ka=new I,Lt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ws,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Ka)),this.expandByPoint(Ws.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new I,Za=new I,Lr=new I,ri=new I,Ja=new I,Nr=new I,Qa=new I,Xn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Za.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Za);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lr),a=ri.dot(this.direction),l=-ri.dot(Lr),c=ri.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Za).addScaledVector(Lr,f),d}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),i=Un.dot(Un)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,i,r){Ja.subVectors(t,e),Nr.subVectors(n,e),Qa.crossVectors(Ja,Nr);let o=this.direction.dot(Qa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,e);let l=a*this.direction.dot(Nr.crossVectors(ri,Nr));if(l<0)return null;let c=a*this.direction.dot(Ja.cross(ri));if(c<0||l+c>o)return null;let h=-a*ri.dot(Qa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,n){let i=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),oi.crossVectors(n,nn),oi.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),oi.crossVectors(n,nn)),oi.normalize(),zr.crossVectors(nn,oi),i[0]=oi.x,i[4]=zr.x,i[8]=nn.x,i[1]=oi.y,i[5]=zr.y,i[9]=nn.y,i[2]=oi.z,i[6]=zr.z,i[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],A=n[11],L=n[15],T=i[0],v=i[4],C=i[8],w=i[12],M=i[1],R=i[5],z=i[9],k=i[13],B=i[2],q=i[6],F=i[10],K=i[14],X=i[3],ae=i[7],he=i[11],fe=i[15];return r[0]=o*T+a*M+l*B+c*X,r[4]=o*v+a*R+l*q+c*ae,r[8]=o*C+a*z+l*F+c*he,r[12]=o*w+a*k+l*K+c*fe,r[1]=h*T+u*M+f*B+d*X,r[5]=h*v+u*R+f*q+d*ae,r[9]=h*C+u*z+f*F+d*he,r[13]=h*w+u*k+f*K+d*fe,r[2]=g*T+_*M+m*B+p*X,r[6]=g*v+_*R+m*q+p*ae,r[10]=g*C+_*z+m*F+p*he,r[14]=g*w+_*k+m*K+p*fe,r[3]=y*T+x*M+A*B+L*X,r[7]=y*v+x*R+A*q+L*ae,r[11]=y*C+x*z+A*F+L*he,r[15]=y*w+x*k+A*K+L*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,A=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,L=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,T=t*y+n*x+i*A+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/T;return e[0]=y*v,e[1]=(_*f*r-u*m*r-_*i*d+n*m*d+u*i*p-n*f*p)*v,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*v,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*v,e[4]=x*v,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*v,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*v,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*v,e[8]=A*v,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*v,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*v,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*v,e[12]=L*v,e[13]=(h*_*i-g*u*i+g*n*f-t*_*f-h*n*m+t*u*m)*v,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*v,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*v,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,x=l*h,A=l*u,L=n.x,T=n.y,v=n.z;return i[0]=(1-(_+p))*L,i[1]=(d+A)*L,i[2]=(g-x)*L,i[3]=0,i[4]=(d-A)*T,i[5]=(1-(f+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+x)*v,i[9]=(m-y)*v,i[10]=(1-(f+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Yi.set(i[0],i[1],i[2]).length(),o=Yi.set(i[4],i[5],i[6]).length(),a=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);let c=1/r,h=1/o,u=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Wn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===Wn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===uo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Wn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h,g,_;if(a===Wn)g=(o+r)*u,_=-2*u;else if(a===uo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new I,yn=new Ne,Rm=new I(0,0,0),Cm=new I(1,1,1),oi=new I,zr=new I,nn=new I,tu=new Ne,nu=new qt,An=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,iu=new I,qi=new qt,On=new Ne,Dr=new I,Xs=new I,Im=new I,Lm=new qt,su=new I(1,0,0),ru=new I(0,1,0),ou=new I(0,0,1),au={type:"added"},Nm={type:"removed"},ji={type:"childadded",child:null},el={type:"childremoved",child:null},lt=class s extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new An,n=new qt,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ke}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Xs,Dr,this.up):On.lookAt(Dr,Xs,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(On),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};lt.DEFAULT_UP=new I(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new I,Fn=new I,tl=new I,Bn=new I,Ki=new I,Zi=new I,lu=new I,nl=new I,il=new I,sl=new I,Ii=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vn.subVectors(e,t),i.cross(vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){vn.subVectors(i,t),Fn.subVectors(n,t),tl.subVectors(e,t);let o=vn.dot(vn),a=vn.dot(Fn),l=vn.dot(tl),c=Fn.dot(Fn),h=Fn.dot(tl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static isFrontFacing(e,t,n,i){return vn.subVectors(n,t),Fn.subVectors(e,t),vn.cross(Fn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),vn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ki.subVectors(i,n),Zi.subVectors(r,n),nl.subVectors(e,n);let l=Ki.dot(nl),c=Zi.dot(nl);if(l<=0&&c<=0)return t.copy(n);il.subVectors(e,i);let h=Ki.dot(il),u=Zi.dot(il);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ki,o);sl.subVectors(e,r);let d=Ki.dot(sl),g=Zi.dot(sl);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Zi,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return lu.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(lu,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(Ki,o).addScaledVector(Zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},kr={h:0,s:0,l:0};function rl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=oc(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rl(o,r,e+1/3),this.g=rl(o,r,e),this.b=rl(o,r,e-1/3)}return qe.toWorkingColorSpace(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=_f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=$a(e.r),this.g=$a(e.g),this.b=$a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return qe.fromWorkingColorSpace(Ft.copy(this),e),Math.round(zt(Ft.r*255,0,255))*65536+Math.round(zt(Ft.g*255,0,255))*256+Math.round(zt(Ft.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Ft.copy(this),t);let n=Ft.r,i=Ft.g,r=Ft.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=xt){qe.fromWorkingColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,i=Ft.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(kr);let n=ir(ai.h,kr.h,t),i=ir(ai.s,kr.s,t),r=ir(ai.l,kr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new pe;pe.NAMES=_f;var zm=0,Xt=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=fs,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Ml,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends Xt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new I,Ur=new ge,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return ac("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var mo=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=0,hn=new Ne,ol=new lt,Ji=new I,sn=new Wt,$s=new Wt,Pt=new I,ct=class s extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gf(e)?go:mo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new St(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(sn.min,$s.min),sn.expandByPoint(Pt),Pt.addVectors(sn.max,$s.max),sn.expandByPoint(Pt)):(sn.expandByPoint($s.min),sn.expandByPoint($s.max))}sn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pt.fromBufferAttribute(a,c),l&&(Ji.fromBufferAttribute(e,c),Pt.add(Ji)),i=Math.max(i,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new I,l[C]=new I;let c=new I,h=new I,u=new I,f=new ge,d=new ge,g=new ge,_=new I,m=new I;function p(C,w,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(_),a[w].add(_),a[M].add(_),l[C].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,w=y.length;C<w;++C){let M=y[C],R=M.start,z=M.count;for(let k=R,B=R+z;k<B;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new I,A=new I,L=new I,T=new I;function v(C){L.fromBufferAttribute(i,C),T.copy(L);let w=a[C];x.copy(w),x.sub(L.multiplyScalar(L.dot(w))).normalize(),A.crossVectors(T,w);let R=A.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,w=y.length;C<w;++C){let M=y[C],R=M.start,z=M.count;for(let k=R,B=R+z;k<B;k+=3)v(e.getX(k+0)),v(e.getX(k+1)),v(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new at(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new Ne,Si=new Xn,Or=new Lt,hu=new I,Qi=new I,es=new I,ts=new I,al=new I,Fr=new I,Br=new ge,Hr=new ge,Vr=new ge,uu=new I,fu=new I,du=new I,Gr=new I,Wr=new I,je=class extends lt{constructor(e=new ct,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(al.fromBufferAttribute(u,e),o?Fr.addScaledVector(al,h):Fr.addScaledVector(al.sub(t),h))}t.add(Fr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(Or.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Or,hu)===null||Si.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),Si.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let A=y,L=x;A<L;A+=3){let T=a.getX(A),v=a.getX(A+1),C=a.getX(A+2);i=Xr(this,p,e,n,c,h,u,T,v,C),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),A=a.getX(m+2);i=Xr(this,o,e,n,c,h,u,y,x,A),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let A=y,L=x;A<L;A+=3){let T=A,v=A+1,C=A+2;i=Xr(this,p,e,n,c,h,u,T,v,C),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=m,x=m+1,A=m+2;i=Xr(this,o,e,n,c,h,u,y,x,A),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function km(s,e,t,n,i,r,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Pn,a),l===null)return null;Wr.copy(a),Wr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Wr);return c<t.near||c>t.far?null:{distance:c,point:Wr.clone(),object:s}}function Xr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Qi),s.getVertexPosition(l,es),s.getVertexPosition(c,ts);let h=km(s,e,t,n,Qi,es,ts,Gr);if(h){i&&(Br.fromBufferAttribute(i,a),Hr.fromBufferAttribute(i,l),Vr.fromBufferAttribute(i,c),h.uv=Ii.getInterpolation(Gr,Qi,es,ts,Br,Hr,Vr,new ge)),r&&(Br.fromBufferAttribute(r,a),Hr.fromBufferAttribute(r,l),Vr.fromBufferAttribute(r,c),h.uv1=Ii.getInterpolation(Gr,Qi,es,ts,Br,Hr,Vr,new ge)),o&&(uu.fromBufferAttribute(o,a),fu.fromBufferAttribute(o,l),du.fromBufferAttribute(o,c),h.normal=Ii.getInterpolation(Gr,Qi,es,ts,uu,fu,du,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Ii.getNormal(Qi,es,ts,u.normal),h.face=u}return h}var lr=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(_,m,p,y,x,A,L,T,v,C,w){let M=A/v,R=L/C,z=A/2,k=L/2,B=T/2,q=v+1,F=C+1,K=0,X=0,ae=new I;for(let he=0;he<F;he++){let fe=he*R-k;for(let Ue=0;Ue<q;Ue++){let Ke=Ue*M-z;ae[_]=Ke*y,ae[m]=fe*x,ae[p]=B,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[m]=0,ae[p]=T>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Ue/v),u.push(1-he/C),K+=1}}for(let he=0;he<C;he++)for(let fe=0;fe<v;fe++){let Ue=f+fe+q*he,Ke=f+fe+q*(he+1),j=f+(fe+1)+q*(he+1),te=f+(fe+1)+q*he;l.push(Ue,Ke,te),l.push(Ke,j,te),X+=6}a.addGroup(d,X,w),d+=X,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Vt(s){let e={};for(let t=0;t<s.length;t++){let n=ws(s[t]);for(let i in n)e[i]=n[i]}return e}function Um(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Om={clone:ws,merge:Vt},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Xt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_o=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new I,pu=new ge,mu=new ge,yt=class extends _o{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=-90,is=1,Cl=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(ns,is,e,t);i.layers=this.layers,this.add(i);let r=new yt(ns,is,e,t);r.layers=this.layers,this.add(r);let o=new yt(ns,is,e,t);o.layers=this.layers,this.add(o);let a=new yt(ns,is,e,t);a.layers=this.layers,this.add(a);let l=new yt(ns,is,e,t);l.layers=this.layers,this.add(l);let c=new yt(ns,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends It{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:gs,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pl=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new lr(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:ui});r.uniforms.tEquirect.value=t;let o=new je(i,r),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=$t),new Cl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ll=new I,Hm=new I,Vm=new ke,bn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ll.subVectors(n,t).cross(Hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vm.getNormalMatrix(e),i=this.coplanarPoint(ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Lt,$r=new I,cr=class{constructor(e=new bn,t=new bn,n=new bn,i=new bn,r=new bn,o=new bn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],x=i[14],A=i[15];if(n[0].setComponents(l-r,f-c,m-d,A-p).normalize(),n[1].setComponents(l+r,f+c,m+d,A+p).normalize(),n[2].setComponents(l+o,f+h,m+g,A+y).normalize(),n[3].setComponents(l-o,f-h,m-g,A-y).normalize(),n[4].setComponents(l-a,f-u,m-_,A-x).normalize(),t===Wn)n[5].setComponents(l+a,f+u,m+_,A+x).normalize();else if(t===uo)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if($r.x=i.normal.x>0?e.max.x:e.min.x,$r.y=i.normal.y>0?e.max.y:e.min.y,$r.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gm(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l._updateRange,f=l.updateRanges;if(s.bindBuffer(c,a),u.count===-1&&f.length===0&&s.bufferSubData(c,0,h),f.length!==0){for(let d=0,g=f.length;d<g;d++){let _=f[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}u.count!==-1&&(s.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var yo=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let x=0;x<c;x++){let A=x*u-r;g.push(A,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,A=y+c*(p+1),L=y+1+c*(p+1),T=y+1+c*p;d.push(x,A,T),d.push(A,L,T)}this.setIndex(d),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ig=`#ifdef USE_IRIDESCENCE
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
#endif`,sg=`#ifdef USE_BUMPMAP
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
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
	vec3 batchingColor = getBatchingColor( batchId );
	vColor.xyz *= batchingColor.xyz;
#endif`,dg=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,pg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Mg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Vg=`struct PhysicalMaterial {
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
}`,Gg=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return shadow;
	}
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,K_=`#if DEPTH_PACKING == 3200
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
	#endif
}`,Z_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,M0=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:Wm,alphahash_pars_fragment:Xm,alphamap_fragment:$m,alphamap_pars_fragment:Ym,alphatest_fragment:qm,alphatest_pars_fragment:jm,aomap_fragment:Km,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:Qm,begin_vertex:eg,beginnormal_vertex:tg,bsdfs:ng,iridescence_fragment:ig,bumpmap_pars_fragment:sg,clipping_planes_fragment:rg,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:ag,clipping_planes_vertex:lg,color_fragment:cg,color_pars_fragment:hg,color_pars_vertex:ug,color_vertex:fg,common:dg,cube_uv_reflection_fragment:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:_g,emissivemap_fragment:xg,emissivemap_pars_fragment:yg,colorspace_fragment:vg,colorspace_pars_fragment:bg,envmap_fragment:Mg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Sg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:kg,envmap_vertex:Eg,fog_vertex:Tg,fog_pars_vertex:Rg,fog_fragment:Cg,fog_pars_fragment:Pg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Lg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:zg,lights_pars_begin:Dg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Og,lights_phong_fragment:Fg,lights_phong_pars_fragment:Bg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Gg,lights_fragment_maps:Wg,lights_fragment_end:Xg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:jg,map_fragment:Kg,map_pars_fragment:Zg,map_particle_fragment:Jg,map_particle_pars_fragment:Qg,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:o_,normal_fragment_begin:a_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:u_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:__,packing:x_,premultiplied_alpha_fragment:y_,project_vertex:v_,dithering_fragment:b_,dithering_pars_fragment:M_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:E_,shadowmap_vertex:T_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:P_,skinning_vertex:I_,skinnormal_vertex:L_,specularmap_fragment:N_,specularmap_pars_fragment:z_,tonemapping_fragment:D_,tonemapping_pars_fragment:k_,transmission_fragment:U_,transmission_pars_fragment:O_,uv_pars_fragment:F_,uv_pars_vertex:B_,uv_vertex:H_,worldpos_vertex:V_,background_vert:G_,background_frag:W_,backgroundCube_vert:X_,backgroundCube_frag:$_,cube_vert:Y_,cube_frag:q_,depth_vert:j_,depth_frag:K_,distanceRGBA_vert:Z_,distanceRGBA_frag:J_,equirect_vert:Q_,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:f0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:_0,points_frag:x0,shadow_vert:y0,shadow_frag:v0,sprite_vert:b0,sprite_frag:M0},oe={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Rn={basic:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new pe(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Vt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Vt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new pe(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Vt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Vt([oe.points,oe.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Vt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Vt([oe.common,oe.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Vt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Vt([oe.sprite,oe.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Vt([oe.common,oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Vt([oe.lights,oe.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Rn.physical={uniforms:Vt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Yr={r:0,b:0,g:0},Ei=new An,w0=new Ne;function S0(s,e,t,n,i,r,o){let a=new pe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1,A=g(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),x=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Ho)?(h===void 0&&(h=new je(new lr(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ws(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(x.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(Ei)),h.material.toneMapped=qe.getTransfer(A.colorSpace)!==rt,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new je(new yo(2,2),new fn({name:"BackgroundMaterial",uniforms:ws(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=qe.getTransfer(A.colorSpace)!==rt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Yr,xf(s)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m}}function A0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,R,z,k,B){let q=!1,F=u(k,z,R);r!==F&&(r=F,c(r.object)),q=d(M,k,z,B),q&&g(M,k,z,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,A(M,R,z,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,R,z){let k=z.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let q=B[R.id];q===void 0&&(q={},B[R.id]=q);let F=q[k];return F===void 0&&(F=f(l()),q[k]=F),F}function f(M){let R=[],z=[],k=[];for(let B=0;B<t;B++)R[B]=0,z[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,R,z,k){let B=r.attributes,q=R.attributes,F=0,K=z.getAttributes();for(let X in K)if(K[X].location>=0){let he=B[X],fe=q[X];if(fe===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),he===void 0||he.attribute!==fe||fe&&he.data!==fe.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function g(M,R,z,k){let B={},q=R.attributes,F=0,K=z.getAttributes();for(let X in K)if(K[X].location>=0){let he=q[X];he===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));let fe={};fe.attribute=he,he&&he.data&&(fe.data=he.data),B[X]=fe,F++}r.attributes=B,r.attributesNum=F,r.index=k}function _(){let M=r.newAttributes;for(let R=0,z=M.length;R<z;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let z=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;z[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),B[M]!==R&&(s.vertexAttribDivisor(M,R),B[M]=R)}function y(){let M=r.newAttributes,R=r.enabledAttributes;for(let z=0,k=R.length;z<k;z++)R[z]!==M[z]&&(s.disableVertexAttribArray(z),R[z]=0)}function x(M,R,z,k,B,q,F){F===!0?s.vertexAttribIPointer(M,R,z,B,q):s.vertexAttribPointer(M,R,z,k,B,q)}function A(M,R,z,k){_();let B=k.attributes,q=z.getAttributes(),F=R.defaultAttributeValues;for(let K in q){let X=q[K];if(X.location>=0){let ae=B[K];if(ae===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){let he=ae.normalized,fe=ae.itemSize,Ue=e.get(ae);if(Ue===void 0)continue;let Ke=Ue.buffer,j=Ue.type,te=Ue.bytesPerElement,de=j===s.INT||j===s.UNSIGNED_INT||ae.gpuType===lf;if(ae.isInterleavedBufferAttribute){let le=ae.data,Oe=le.stride,Re=ae.offset;if(le.isInstancedInterleavedBuffer){for(let Ge=0;Ge<X.locationSize;Ge++)p(X.location+Ge,le.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ge=0;Ge<X.locationSize;Ge++)m(X.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,Ke);for(let Ge=0;Ge<X.locationSize;Ge++)x(X.location+Ge,fe/X.locationSize,j,he,Oe*te,(Re+fe/X.locationSize*Ge)*te,de)}else{if(ae.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)p(X.location+le,ae.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let le=0;le<X.locationSize;le++)m(X.location+le);s.bindBuffer(s.ARRAY_BUFFER,Ke);for(let le=0;le<X.locationSize;le++)x(X.location+le,fe/X.locationSize,j,he,fe*te,fe/X.locationSize*le*te,de)}}else if(F!==void 0){let he=F[K];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(X.location,he);break;case 3:s.vertexAttrib3fv(X.location,he);break;case 4:s.vertexAttrib4fv(X.location,he);break;default:s.vertexAttrib1fv(X.location,he)}}}}y()}function L(){C();for(let M in n){let R=n[M];for(let z in R){let k=R[z];for(let B in k)h(k[B].object),delete k[B];delete R[z]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let z in R){let k=R[z];for(let B in k)h(k[B].object),delete k[B];delete R[z]}delete n[M.id]}function v(M){for(let R in n){let z=n[R];if(z[M.id]===void 0)continue;let k=z[M.id];for(let B in k)h(k[B].object),delete k[B];delete z[M.id]}}function C(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function E0(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<u;d++)this.render(c[d],h[d]);else{f.multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<f.length;_++)t.update(g,n,f[_])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==on&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let v=T===Vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==un&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==rn&&!v)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=d>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:p,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:L}}function R0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new bn,a=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,x=y*4,A=p.clippingState||null;l.value=A,A=h(g,f,x,d);for(let L=0;L!==x;++L)A[L]=t[L];p.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,A=d;x!==_;++x,A+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,A),m[A+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function C0(s){let e=new WeakMap;function t(o,a){return a===wl?o.mapping=gs:a===Sl&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wl||a===Sl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ss=class extends _o{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},us=4,gu=[.125,.215,.35,.446,.526,.582],Pi=20,cl=new Ss,_u=new pe,hl=null,ul=0,fl=0,dl=!1,Ri=(1+Math.sqrt(5))/2,ss=1/Ri,xu=[new I(-Ri,ss,0),new I(Ri,ss,0),new I(-ss,0,Ri),new I(ss,0,Ri),new I(0,Ri,-ss),new I(0,Ri,ss),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hl,ul,fl),this._renderer.xr.enabled=dl,e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Vo,format:on,colorSpace:Nt,depthBuffer:!1},i=yu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=I0(r,e,t)}return i}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,cl)}_sceneToCubeUV(e,t,n,i){let a=new yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(_u),h.toneMapping=fi,h.autoClear=!1;let d=new _t({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new je(new lr,d),_=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(_u),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;qr(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===gs||e.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,cl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xu[(i-r-1)%xu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let p=[],y=0;for(let v=0;v<Pi;++v){let C=v/_,w=Math.exp(-C*C/2);p.push(w),v===0?y+=w:v<m&&(y+=2*w)}for(let v=0;v<p.length;v++)p[v]=p[v]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let A=this._sizeLods[i],L=3*A*(i>x-us?i-x+us:0),T=4*(this._cubeSize-A);qr(t,L,T,3*A,2*A),l.setRenderTarget(t),l.render(u,cl)}};function P0(s){let e=[],t=[],n=[],i=s,r=s-us+1+gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-us?l=gu[o-s+us-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),x=new Float32Array(m*g*d),A=new Float32Array(p*g*d);for(let T=0;T<d;T++){let v=T%3*2/3-1,C=T>2?0:-1,w=[v,C,0,v+2/3,C,0,v+2/3,C+1,0,v,C,0,v+2/3,C+1,0,v,C+1,0];y.set(w,_*g*T),x.set(f,m*g*T);let M=[T,T,T,T,T,T];A.set(M,p*g*T)}let L=new ct;L.setAttribute("position",new at(y,_)),L.setAttribute("uv",new at(x,m)),L.setAttribute("faceIndex",new at(A,p)),e.push(L),i>us&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yu(s,e,t){let n=new Sn(s,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function I0(s,e,t){let n=new Float32Array(Pi),i=new I(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:lc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function vu(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function bu(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function L0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===wl||l===Sl,h=l===gs||l===_s;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new vo(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new vo(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function N0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ac("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function z0(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let x=0,A=y.length;x<A;x+=3){let L=y[x+0],T=y[x+1],v=y[x+2];f.push(L,T,T,v,v,L)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,A=y.length/3-1;x<A;x+=3){let L=x+0,T=x+1,v=x+2;f.push(L,T,T,v,v,L)}}else return;let m=new(gf(f)?go:mo)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function D0(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<g;m++)this.render(f[m]/o,d[m]);else{_.multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}}function u(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y];for(let y=0;y<_.length;y++)t.update(p,n,_[y])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function k0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function U0(s,e,t){let n=new WeakMap,i=new $e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let A=a.attributes.position.count*x,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let T=new Float32Array(A*L*4*u),v=new po(T,A,L,u);v.type=rn,v.needsUpdate=!0;let C=x*4;for(let M=0;M<u;M++){let R=m[M],z=p[M],k=y[M],B=A*L*4*M;for(let q=0;q<R.count;q++){let F=q*C;d===!0&&(i.fromBufferAttribute(R,q),T[B+F+0]=i.x,T[B+F+1]=i.y,T[B+F+2]=i.z,T[B+F+3]=0),g===!0&&(i.fromBufferAttribute(z,q),T[B+F+4]=i.x,T[B+F+5]=i.y,T[B+F+6]=i.z,T[B+F+7]=0),_===!0&&(i.fromBufferAttribute(k,q),T[B+F+8]=i.x,T[B+F+9]=i.y,T[B+F+10]=i.z,T[B+F+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new ge(A,L)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function O0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var As=class extends It{constructor(e,t,n,i,r,o,a,l,c,h=ds){if(h!==ds&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=di),n===void 0&&h===ys&&(n=xs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gt,this.minFilter=l!==void 0?l:gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vf=new It,bf=new As(1,1);bf.compareFunction=mf;var Mf=new po,wf=new Rl,Sf=new xo,Mu=[],wu=[],Su=new Float32Array(16),Au=new Float32Array(9),Eu=new Float32Array(4);function Ns(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Mu[i];if(r===void 0&&(r=new Float32Array(i),Mu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function At(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $o(s,e){let t=wu[e];t===void 0&&(t=new Int32Array(e),wu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function F0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function B0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function H0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function V0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function G0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;Eu.set(n),s.uniformMatrix2fv(this.addr,!1,Eu),Et(t,n)}}function W0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;Au.set(n),s.uniformMatrix3fv(this.addr,!1,Au),Et(t,n)}}function X0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;Su.set(n),s.uniformMatrix4fv(this.addr,!1,Su),Et(t,n)}}function $0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function q0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function j0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function K0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Z0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function J0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function Q0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function ex(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?bf:vf;t.setTexture2D(e||r,i)}function tx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wf,i)}function nx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Sf,i)}function ix(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Mf,i)}function sx(s){switch(s){case 5126:return F0;case 35664:return B0;case 35665:return H0;case 35666:return V0;case 35674:return G0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return $0;case 35667:case 35671:return Y0;case 35668:case 35672:return q0;case 35669:case 35673:return j0;case 5125:return K0;case 36294:return Z0;case 36295:return J0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(s,e){s.uniform1fv(this.addr,e)}function ox(s,e){let t=Ns(e,this.size,2);s.uniform2fv(this.addr,t)}function ax(s,e){let t=Ns(e,this.size,3);s.uniform3fv(this.addr,t)}function lx(s,e){let t=Ns(e,this.size,4);s.uniform4fv(this.addr,t)}function cx(s,e){let t=Ns(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hx(s,e){let t=Ns(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ux(s,e){let t=Ns(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function fx(s,e){s.uniform1iv(this.addr,e)}function dx(s,e){s.uniform2iv(this.addr,e)}function px(s,e){s.uniform3iv(this.addr,e)}function mx(s,e){s.uniform4iv(this.addr,e)}function gx(s,e){s.uniform1uiv(this.addr,e)}function _x(s,e){s.uniform2uiv(this.addr,e)}function xx(s,e){s.uniform3uiv(this.addr,e)}function yx(s,e){s.uniform4uiv(this.addr,e)}function vx(s,e,t){let n=this.cache,i=e.length,r=$o(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||vf,r[o])}function bx(s,e,t){let n=this.cache,i=e.length,r=$o(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||wf,r[o])}function Mx(s,e,t){let n=this.cache,i=e.length,r=$o(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Sf,r[o])}function wx(s,e,t){let n=this.cache,i=e.length,r=$o(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Mf,r[o])}function Sx(s){switch(s){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return xx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return wx}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}},Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sx(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},pl=/(\w+)(\])?(\[|\.)?/g;function Tu(s,e){s.seq.push(e),s.map[e.id]=e}function Ax(s,e,t){let n=s.name,i=n.length;for(pl.lastIndex=0;;){let r=pl.exec(n),o=pl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Tu(t,c===void 0?new Il(a,s,e):new Ll(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Nl(a),Tu(t,u)),t=u}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Ax(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ru(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ex=37297,Tx=0;function Rx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Cx(s){let e=qe.getPrimaries(qe.workingColorSpace),t=qe.getPrimaries(s),n;switch(e===t?n="":e===ho&&t===co?n="LinearDisplayP3ToLinearSRGB":e===co&&t===ho&&(n="LinearSRGBToLinearDisplayP3"),s){case Nt:case Wo:return[n,"LinearTransferOETF"];case xt:case rc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Cu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Rx(s.getShaderSource(e),o)}else return i}function Px(s,e){let t=Cx(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ix(s,e){let t;switch(e){case Lp:t="Linear";break;case Np:t="Reinhard";break;case zp:t="OptimizedCineon";break;case Dp:t="ACESFilmic";break;case Up:t="AgX";break;case Op:t="Neutral";break;case kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Lx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Nx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function er(s){return s!==""}function Pu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(s){return s.replace(Dx,Ux)}var kx=new Map;function Ux(s,e){let t=De[e];if(t===void 0){let n=kx.get(e);if(n!==void 0)t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zl(t)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(s){return s.replace(Ox,Fx)}function Fx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===of?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gs:case _s:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vx(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===_s&&(e="ENVMAP_MODE_REFRACTION"),e}function Gx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case Pp:e="ENVMAP_BLENDING_MIX";break;case Ip:e="ENVMAP_BLENDING_ADD";break}return e}function Wx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Xx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Bx(t),c=Hx(t),h=Vx(t),u=Gx(t),f=Wx(t),d=Lx(t),g=Nx(r),_=i.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(er).join(`
`),p.length>0&&(p+=`
`)):(m=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?De.tonemapping_pars_fragment:"",t.toneMapping!==fi?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),o=zl(o),o=Pu(o,t),o=Iu(o,t),a=zl(a),a=Pu(a,t),a=Iu(a,t),o=Lu(o),a=Lu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+m+o,A=y+p+a,L=Ru(i,i.VERTEX_SHADER,x),T=Ru(i,i.FRAGMENT_SHADER,A);i.attachShader(_,L),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function v(R){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(_).trim(),k=i.getShaderInfoLog(L).trim(),B=i.getShaderInfoLog(T).trim(),q=!0,F=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,T);else{let K=Cu(i,L,"vertex"),X=Cu(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+K+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||B==="")&&(F=!1);F&&(R.diagnostics={runnable:q,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(L),i.deleteShader(T),C=new ms(i,_),w=zx(i,_)}let C;this.getUniforms=function(){return C===void 0&&v(this),C};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Ex)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}var $x=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kl(e),t.set(e,n)),n}},kl=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};function Yx(s,e,t,n,i,r,o){let a=new ar,l=new Dl,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,R,z,k){let B=z.fog,q=k.geometry,F=w.isMeshStandardMaterial?z.environment:null,K=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),X=K&&K.mapping===Ho?K.image.height:null,ae=g[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=he!==void 0?he.length:0,Ue=0;q.morphAttributes.position!==void 0&&(Ue=1),q.morphAttributes.normal!==void 0&&(Ue=2),q.morphAttributes.color!==void 0&&(Ue=3);let Ke,j,te,de;if(ae){let Ze=Rn[ae];Ke=Ze.vertexShader,j=Ze.fragmentShader}else Ke=w.vertexShader,j=w.fragmentShader,l.update(w),te=l.getVertexShaderID(w),de=l.getFragmentShaderID(w);let le=s.getRenderTarget(),Oe=k.isInstancedMesh===!0,Re=k.isBatchedMesh===!0,Ge=!!w.map,N=!!w.matcap,We=!!K,He=!!w.aoMap,it=!!w.lightMap,Me=!!w.bumpMap,Xe=!!w.normalMap,Fe=!!w.displacementMap,Ce=!!w.emissiveMap,ut=!!w.metalnessMap,P=!!w.roughnessMap,S=w.anisotropy>0,G=w.clearcoat>0,Z=w.dispersion>0,Q=w.iridescence>0,ee=w.sheen>0,ye=w.transmission>0,re=S&&!!w.anisotropyMap,se=G&&!!w.clearcoatMap,Pe=G&&!!w.clearcoatNormalMap,ne=G&&!!w.clearcoatRoughnessMap,_e=Q&&!!w.iridescenceMap,Be=Q&&!!w.iridescenceThicknessMap,Se=ee&&!!w.sheenColorMap,ce=ee&&!!w.sheenRoughnessMap,Ie=!!w.specularMap,Le=!!w.specularColorMap,ft=!!w.specularIntensityMap,b=ye&&!!w.transmissionMap,W=ye&&!!w.thicknessMap,O=!!w.gradientMap,$=!!w.alphaMap,J=w.alphaTest>0,ve=!!w.alphaHash,Te=!!w.extensions,dt=fi;w.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(dt=s.toneMapping);let vt={shaderID:ae,shaderType:w.type,shaderName:w.name,vertexShader:Ke,fragmentShader:j,defines:w.defines,customVertexShaderID:te,customFragmentShaderID:de,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Re,batchingColor:Re&&k._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&k.instanceColor!==null,instancingMorph:Oe&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Nt,alphaToCoverage:!!w.alphaToCoverage,map:Ge,matcap:N,envMap:We,envMapMode:We&&K.mapping,envMapCubeUVHeight:X,aoMap:He,lightMap:it,bumpMap:Me,normalMap:Xe,displacementMap:f&&Fe,emissiveMap:Ce,normalMapObjectSpace:Xe&&w.normalMapType===Jp,normalMapTangentSpace:Xe&&w.normalMapType===sc,metalnessMap:ut,roughnessMap:P,anisotropy:S,anisotropyMap:re,clearcoat:G,clearcoatMap:se,clearcoatNormalMap:Pe,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:Be,sheen:ee,sheenColorMap:Se,sheenRoughnessMap:ce,specularMap:Ie,specularColorMap:Le,specularIntensityMap:ft,transmission:ye,transmissionMap:b,thicknessMap:W,gradientMap:O,opaque:w.transparent===!1&&w.blending===fs&&w.alphaToCoverage===!1,alphaMap:$,alphaTest:J,alphaHash:ve,combine:w.combine,mapUv:Ge&&_(w.map.channel),aoMapUv:He&&_(w.aoMap.channel),lightMapUv:it&&_(w.lightMap.channel),bumpMapUv:Me&&_(w.bumpMap.channel),normalMapUv:Xe&&_(w.normalMap.channel),displacementMapUv:Fe&&_(w.displacementMap.channel),emissiveMapUv:Ce&&_(w.emissiveMap.channel),metalnessMapUv:ut&&_(w.metalnessMap.channel),roughnessMapUv:P&&_(w.roughnessMap.channel),anisotropyMapUv:re&&_(w.anisotropyMap.channel),clearcoatMapUv:se&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ce&&_(w.sheenRoughnessMap.channel),specularMapUv:Ie&&_(w.specularMap.channel),specularColorMapUv:Le&&_(w.specularColorMap.channel),specularIntensityMapUv:ft&&_(w.specularIntensityMap.channel),transmissionMapUv:b&&_(w.transmissionMap.channel),thicknessMapUv:W&&_(w.thicknessMap.channel),alphaMapUv:$&&_(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Xe||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Ge||$),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:Ge&&w.map.isVideoTexture===!0&&qe.getTransfer(w.map.colorSpace)===rt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ot,flipSided:w.side===Yt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Te&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Te&&w.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.doubleSided&&a.enable(10),M.flipSided&&a.enable(11),M.useDepthPacking&&a.enable(12),M.dithering&&a.enable(13),M.transmission&&a.enable(14),M.sheen&&a.enable(15),M.opaque&&a.enable(16),M.pointsUvs&&a.enable(17),M.decodeVideoTexture&&a.enable(18),M.alphaToCoverage&&a.enable(19),w.push(a.mask)}function A(w){let M=g[w.type],R;if(M){let z=Rn[M];R=Om.clone(z.uniforms)}else R=w.uniforms;return R}function L(w,M){let R;for(let z=0,k=h.length;z<k;z++){let B=h[z];if(B.cacheKey===M){R=B,++R.usedTimes;break}}return R===void 0&&(R=new Xx(s,M,w,r),h.push(R)),R}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function v(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:A,acquireProgram:L,releaseProgram:T,releaseShaderCache:v,programs:h,dispose:C}}function qx(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function jx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function zu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Du(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||jx),n.length>1&&n.sort(f||zu),i.length>1&&i.sort(f||zu)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Kx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Du,s.set(n,[o])):i>=r.length?(o=new Du,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new pe};break;case"SpotLight":t={position:new I,direction:new I,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Jx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Qx=0;function ey(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ty(s){let e=new Zx,t=Jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new Ne,o=new Ne;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,x=0,A=0,L=0,T=0,v=0;c.sort(ey);for(let w=0,M=c.length;w<M;w++){let R=c[w],z=R.color,k=R.intensity,B=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],k);v++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,X=t.get(R);X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=F,d++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(z).multiplyScalar(k),F.distance=B,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;let K=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,K.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=K.matrix,R.castShadow){let X=t.get(R);X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=q,A++}_++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(z).multiplyScalar(k),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let K=R.shadow,X=t.get(R);X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(k),F.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=F,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==A||C.numSpotMaps!==L||C.numLightProbes!==v)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=A+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=v,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=A,C.numSpotMaps=L,C.numLightProbes=v,n.version=Qx++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let x=c[p];if(x.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(x.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let A=n.hemi[_];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function ku(s){let e=new ty(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ny(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new ku(s),e.set(i,[a])):r>=o.length?(a=new ku(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ul=class extends Xt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends Xt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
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
}`;function ry(s,e,t){let n=new cr,i=new ge,r=new ge,o=new $e,a=new Ul({depthPacking:Zp}),l=new Ol,c={},h=t.maxTextureSize,u={[Pn]:Yt,[Yt]:Pn,[ot]:ot},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=of;let p=this.type;this.render=function(T,v,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ui),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=p!==Vn&&this.type===Vn,B=p===Vn&&this.type!==Vn;for(let q=0,F=T.length;q<F;q++){let K=T[q],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let ae=X.getFrameExtents();if(i.multiply(ae),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ae.x),i.x=r.x*ae.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ae.y),i.y=r.y*ae.y,X.mapSize.y=r.y)),X.map===null||k===!0||B===!0){let fe=this.type!==Vn?{minFilter:gt,magFilter:gt}:{};X.map!==null&&X.map.dispose(),X.map=new Sn(i.x,i.y,fe),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let he=X.getViewportCount();for(let fe=0;fe<he;fe++){let Ue=X.getViewport(fe);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),z.viewport(o),X.updateMatrices(K,fe),n=X.getFrustum(),A(v,C,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===Vn&&y(X,C),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,R)};function y(T,v){let C=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Sn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(v,null,C,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(v,null,C,d,_,null)}function x(T,v,C,w){let M=null,R=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0){let z=M.uuid,k=v.uuid,B=c[z];B===void 0&&(B={},c[z]=B);let q=B[k];q===void 0&&(q=M.clone(),B[k]=q,v.addEventListener("dispose",L)),M=q}if(M.visible=v.visible,M.wireframe=v.wireframe,w===Vn?M.side=v.shadowSide!==null?v.shadowSide:v.side:M.side=v.shadowSide!==null?v.shadowSide:u[v.side],M.alphaMap=v.alphaMap,M.alphaTest=v.alphaTest,M.map=v.map,M.clipShadows=v.clipShadows,M.clippingPlanes=v.clippingPlanes,M.clipIntersection=v.clipIntersection,M.displacementMap=v.displacementMap,M.displacementScale=v.displacementScale,M.displacementBias=v.displacementBias,M.wireframeLinewidth=v.wireframeLinewidth,M.linewidth=v.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=s.properties.get(M);z.light=C}return M}function A(T,v,C,w,M){if(T.visible===!1)return;if(T.layers.test(v.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let k=e.update(T),B=T.material;if(Array.isArray(B)){let q=k.groups;for(let F=0,K=q.length;F<K;F++){let X=q[F],ae=B[X.materialIndex];if(ae&&ae.visible){let he=x(T,ae,w,M);T.onBeforeShadow(s,T,v,C,k,he,X),s.renderBufferDirect(C,null,k,he,T,X),T.onAfterShadow(s,T,v,C,k,he,X)}}}else if(B.visible){let q=x(T,B,w,M);T.onBeforeShadow(s,T,v,C,k,q,null),s.renderBufferDirect(C,null,k,q,T,null),T.onAfterShadow(s,T,v,C,k,q,null)}}let z=T.children;for(let k=0,B=z.length;k<B;k++)A(z[k],v,C,w,M)}function L(T){T.target.removeEventListener("dispose",L);for(let C in c){let w=c[C],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}function oy(s){function e(){let b=!1,W=new $e,O=null,$=new $e(0,0,0,0);return{setMask:function(J){O!==J&&!b&&(s.colorMask(J,J,J,J),O=J)},setLocked:function(J){b=J},setClear:function(J,ve,Te,dt,vt){vt===!0&&(J*=dt,ve*=dt,Te*=dt),W.set(J,ve,Te,dt),$.equals(W)===!1&&(s.clearColor(J,ve,Te,dt),$.copy(W))},reset:function(){b=!1,O=null,$.set(-1,0,0,0)}}}function t(){let b=!1,W=null,O=null,$=null;return{setTest:function(J){J?de(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(J){W!==J&&!b&&(s.depthMask(J),W=J)},setFunc:function(J){if(O!==J){switch(J){case wp:s.depthFunc(s.NEVER);break;case Sp:s.depthFunc(s.ALWAYS);break;case Ap:s.depthFunc(s.LESS);break;case oo:s.depthFunc(s.LEQUAL);break;case Ep:s.depthFunc(s.EQUAL);break;case Tp:s.depthFunc(s.GEQUAL);break;case Rp:s.depthFunc(s.GREATER);break;case Cp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}O=J}},setLocked:function(J){b=J},setClear:function(J){$!==J&&(s.clearDepth(J),$=J)},reset:function(){b=!1,W=null,O=null,$=null}}}function n(){let b=!1,W=null,O=null,$=null,J=null,ve=null,Te=null,dt=null,vt=null;return{setTest:function(Ze){b||(Ze?de(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(Ze){W!==Ze&&!b&&(s.stencilMask(Ze),W=Ze)},setFunc:function(Ze,bt,Mt){(O!==Ze||$!==bt||J!==Mt)&&(s.stencilFunc(Ze,bt,Mt),O=Ze,$=bt,J=Mt)},setOp:function(Ze,bt,Mt){(ve!==Ze||Te!==bt||dt!==Mt)&&(s.stencilOp(Ze,bt,Mt),ve=Ze,Te=bt,dt=Mt)},setLocked:function(Ze){b=Ze},setClear:function(Ze){vt!==Ze&&(s.clearStencil(Ze),vt=Ze)},reset:function(){b=!1,W=null,O=null,$=null,J=null,ve=null,Te=null,dt=null,vt=null}}}let i=new e,r=new t,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,m=null,p=null,y=null,x=null,A=null,L=null,T=new pe(0,0,0),v=0,C=!1,w=null,M=null,R=null,z=null,k=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,F=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=F>=1):K.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=F>=2);let X=null,ae={},he=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),Ue=new $e().fromArray(he),Ke=new $e().fromArray(fe);function j(b,W,O,$){let J=new Uint8Array(4),ve=s.createTexture();s.bindTexture(b,ve),s.texParameteri(b,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(b,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Te=0;Te<O;Te++)b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY?s.texImage3D(W,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(W+Te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return ve}let te={};te[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(s.DEPTH_TEST),r.setFunc(oo),Me(!1),Xe(mh),de(s.CULL_FACE),He(ui);function de(b){c[b]!==!0&&(s.enable(b),c[b]=!0)}function le(b){c[b]!==!1&&(s.disable(b),c[b]=!1)}function Oe(b,W){return h[b]!==W?(s.bindFramebuffer(b,W),h[b]=W,b===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=W),b===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=W),!0):!1}function Re(b,W){let O=f,$=!1;if(b){O=u.get(W),O===void 0&&(O=[],u.set(W,O));let J=b.textures;if(O.length!==J.length||O[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Te=J.length;ve<Te;ve++)O[ve]=s.COLOR_ATTACHMENT0+ve;O.length=J.length,$=!0}}else O[0]!==s.BACK&&(O[0]=s.BACK,$=!0);$&&s.drawBuffers(O)}function Ge(b){return d!==b?(s.useProgram(b),d=b,!0):!1}let N={[Ci]:s.FUNC_ADD,[op]:s.FUNC_SUBTRACT,[ap]:s.FUNC_REVERSE_SUBTRACT};N[lp]=s.MIN,N[cp]=s.MAX;let We={[hp]:s.ZERO,[up]:s.ONE,[fp]:s.SRC_COLOR,[bl]:s.SRC_ALPHA,[xp]:s.SRC_ALPHA_SATURATE,[gp]:s.DST_COLOR,[pp]:s.DST_ALPHA,[dp]:s.ONE_MINUS_SRC_COLOR,[Ml]:s.ONE_MINUS_SRC_ALPHA,[_p]:s.ONE_MINUS_DST_COLOR,[mp]:s.ONE_MINUS_DST_ALPHA,[yp]:s.CONSTANT_COLOR,[vp]:s.ONE_MINUS_CONSTANT_COLOR,[bp]:s.CONSTANT_ALPHA,[Mp]:s.ONE_MINUS_CONSTANT_ALPHA};function He(b,W,O,$,J,ve,Te,dt,vt,Ze){if(b===ui){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(de(s.BLEND),g=!0),b!==rp){if(b!==_||Ze!==C){if((m!==Ci||x!==Ci)&&(s.blendEquation(s.FUNC_ADD),m=Ci,x=Ci),Ze)switch(b){case fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ro:s.blendFunc(s.ONE,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _h:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ro:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _h:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}p=null,y=null,A=null,L=null,T.set(0,0,0),v=0,_=b,C=Ze}return}J=J||W,ve=ve||O,Te=Te||$,(W!==m||J!==x)&&(s.blendEquationSeparate(N[W],N[J]),m=W,x=J),(O!==p||$!==y||ve!==A||Te!==L)&&(s.blendFuncSeparate(We[O],We[$],We[ve],We[Te]),p=O,y=$,A=ve,L=Te),(dt.equals(T)===!1||vt!==v)&&(s.blendColor(dt.r,dt.g,dt.b,vt),T.copy(dt),v=vt),_=b,C=!1}function it(b,W){b.side===ot?le(s.CULL_FACE):de(s.CULL_FACE);let O=b.side===Yt;W&&(O=!O),Me(O),b.blending===fs&&b.transparent===!1?He(ui):He(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),r.setFunc(b.depthFunc),r.setTest(b.depthTest),r.setMask(b.depthWrite),i.setMask(b.colorWrite);let $=b.stencilWrite;o.setTest($),$&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Ce(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Me(b){w!==b&&(b?s.frontFace(s.CW):s.frontFace(s.CCW),w=b)}function Xe(b){b!==ip?(de(s.CULL_FACE),b!==M&&(b===mh?s.cullFace(s.BACK):b===sp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),M=b}function Fe(b){b!==R&&(q&&s.lineWidth(b),R=b)}function Ce(b,W,O){b?(de(s.POLYGON_OFFSET_FILL),(z!==W||k!==O)&&(s.polygonOffset(W,O),z=W,k=O)):le(s.POLYGON_OFFSET_FILL)}function ut(b){b?de(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function P(b){b===void 0&&(b=s.TEXTURE0+B-1),X!==b&&(s.activeTexture(b),X=b)}function S(b,W,O){O===void 0&&(X===null?O=s.TEXTURE0+B-1:O=X);let $=ae[O];$===void 0&&($={type:void 0,texture:void 0},ae[O]=$),($.type!==b||$.texture!==W)&&(X!==O&&(s.activeTexture(O),X=O),s.bindTexture(b,W||te[b]),$.type=b,$.texture=W)}function G(){let b=ae[X];b!==void 0&&b.type!==void 0&&(s.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ee(){try{s.texSubImage2D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ye(){try{s.texSubImage3D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function re(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function se(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Pe(){try{s.texStorage2D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Be(){try{s.texImage3D.apply(s,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Se(b){Ue.equals(b)===!1&&(s.scissor(b.x,b.y,b.z,b.w),Ue.copy(b))}function ce(b){Ke.equals(b)===!1&&(s.viewport(b.x,b.y,b.z,b.w),Ke.copy(b))}function Ie(b,W){let O=l.get(W);O===void 0&&(O=new WeakMap,l.set(W,O));let $=O.get(b);$===void 0&&($=s.getUniformBlockIndex(W,b.name),O.set(b,$))}function Le(b,W){let $=l.get(W).get(b);a.get(W)!==$&&(s.uniformBlockBinding(W,$,b.__bindingPointIndex),a.set(W,$))}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},X=null,ae={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,m=null,p=null,y=null,x=null,A=null,L=null,T=new pe(0,0,0),v=0,C=!1,w=null,M=null,R=null,z=null,k=null,Ue.set(0,0,s.canvas.width,s.canvas.height),Ke.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:de,disable:le,bindFramebuffer:Oe,drawBuffers:Re,useProgram:Ge,setBlending:He,setMaterial:it,setFlipSided:Me,setCullFace:Xe,setLineWidth:Fe,setPolygonOffset:Ce,setScissorTest:ut,activeTexture:P,bindTexture:S,unbindTexture:G,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:_e,texImage3D:Be,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Pe,texStorage3D:ne,texSubImage2D:ee,texSubImage3D:ye,compressedTexSubImage2D:re,compressedTexSubImage3D:se,scissor:Se,viewport:ce,reset:ft}}function ay(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return d?new OffscreenCanvas(P,S):or("canvas")}function _(P,S,G){let Z=1,Q=ut(P);if((Q.width>G||Q.height>G)&&(Z=G/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let ee=Math.floor(Z*Q.width),ye=Math.floor(Z*Q.height);u===void 0&&(u=g(ee,ye));let re=S?g(ee,ye):u;return re.width=ee,re.height=ye,re.getContext("2d").drawImage(P,0,0,ee,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ee+"x"+ye+")."),re}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps&&P.minFilter!==gt&&P.minFilter!==$t}function p(P){s.generateMipmap(P)}function y(P,S,G,Z,Q=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=S;if(S===s.RED&&(G===s.FLOAT&&(ee=s.R32F),G===s.HALF_FLOAT&&(ee=s.R16F),G===s.UNSIGNED_BYTE&&(ee=s.R8)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.R8UI),G===s.UNSIGNED_SHORT&&(ee=s.R16UI),G===s.UNSIGNED_INT&&(ee=s.R32UI),G===s.BYTE&&(ee=s.R8I),G===s.SHORT&&(ee=s.R16I),G===s.INT&&(ee=s.R32I)),S===s.RG&&(G===s.FLOAT&&(ee=s.RG32F),G===s.HALF_FLOAT&&(ee=s.RG16F),G===s.UNSIGNED_BYTE&&(ee=s.RG8)),S===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.RG8UI),G===s.UNSIGNED_SHORT&&(ee=s.RG16UI),G===s.UNSIGNED_INT&&(ee=s.RG32UI),G===s.BYTE&&(ee=s.RG8I),G===s.SHORT&&(ee=s.RG16I),G===s.INT&&(ee=s.RG32I)),S===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),S===s.RGBA){let ye=Q?lo:qe.getTransfer(Z);G===s.FLOAT&&(ee=s.RGBA32F),G===s.HALF_FLOAT&&(ee=s.RGBA16F),G===s.UNSIGNED_BYTE&&(ee=ye===rt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(P,S){let G;return P?S===null||S===di||S===xs?G=s.DEPTH24_STENCIL8:S===rn?G=s.DEPTH32F_STENCIL8:S===ao&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===di||S===xs?G=s.DEPTH_COMPONENT24:S===rn?G=s.DEPTH_COMPONENT32F:S===ao&&(G=s.DEPTH_COMPONENT16),G}function A(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==gt&&P.minFilter!==$t?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function L(P){let S=P.target;S.removeEventListener("dispose",L),v(S),S.isVideoTexture&&h.delete(S)}function T(P){let S=P.target;S.removeEventListener("dispose",T),w(S)}function v(P){let S=n.get(P);if(S.__webglInit===void 0)return;let G=P.source,Z=f.get(G);if(Z){let Q=Z[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&C(P),Object.keys(Z).length===0&&f.delete(G)}n.remove(P)}function C(P){let S=n.get(P);s.deleteTexture(S.__webglTexture);let G=P.source,Z=f.get(G);delete Z[S.__cacheKey],o.memory.textures--}function w(P){let S=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let Q=0;Q<S.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=P.textures;for(let Z=0,Q=G.length;Z<Q;Z++){let ee=n.get(G[Z]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(P)}let M=0;function R(){M=0}function z(){let P=M;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),M+=1,P}function k(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function B(P,S){let G=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(G,P,S);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function q(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Ke(G,P,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function F(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Ke(G,P,S);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function K(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){j(G,P,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}let X={[Li]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[rr]:s.MIRRORED_REPEAT},ae={[gt]:s.NEAREST,[ic]:s.NEAREST_MIPMAP_NEAREST,[hs]:s.NEAREST_MIPMAP_LINEAR,[$t]:s.LINEAR,[tr]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},he={[Qp]:s.NEVER,[rm]:s.ALWAYS,[em]:s.LESS,[mf]:s.LEQUAL,[tm]:s.EQUAL,[sm]:s.GEQUAL,[nm]:s.GREATER,[im]:s.NOTEQUAL};function fe(P,S){if(S.type===rn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===$t||S.magFilter===tr||S.magFilter===hs||S.magFilter===Cn||S.minFilter===$t||S.minFilter===tr||S.minFilter===hs||S.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,X[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,X[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,X[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ae[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ae[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,he[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===gt||S.minFilter!==hs&&S.minFilter!==Cn||S.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ue(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L));let Z=S.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let ee=k(S);if(ee!==P.__cacheKey){Q[ee]===void 0&&(Q[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[ee].usedTimes++;let ye=Q[P.__cacheKey];ye!==void 0&&(Q[P.__cacheKey].usedTimes--,ye.usedTimes===0&&C(S)),P.__cacheKey=ee,P.__webglTexture=Q[ee].texture}return G}function Ke(P,S,G){let Z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=s.TEXTURE_3D);let Q=Ue(P,S),ee=S.source;t.bindTexture(Z,P.__webglTexture,s.TEXTURE0+G);let ye=n.get(ee);if(ee.version!==ye.__version||Q===!0){t.activeTexture(s.TEXTURE0+G);let re=qe.getPrimaries(qe.workingColorSpace),se=S.colorSpace===ci?null:qe.getPrimaries(S.colorSpace),Pe=S.colorSpace===ci||re===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ne=_(S.image,!1,i.maxTextureSize);ne=Ce(S,ne);let _e=r.convert(S.format,S.colorSpace),Be=r.convert(S.type),Se=y(S.internalFormat,_e,Be,S.colorSpace,S.isVideoTexture);fe(Z,S);let ce,Ie=S.mipmaps,Le=S.isVideoTexture!==!0,ft=ye.__version===void 0||Q===!0,b=ee.dataReady,W=A(S,ne);if(S.isDepthTexture)Se=x(S.format===ys,S.type),ft&&(Le?t.texStorage2D(s.TEXTURE_2D,1,Se,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Se,ne.width,ne.height,0,_e,Be,null));else if(S.isDataTexture)if(Ie.length>0){Le&&ft&&t.texStorage2D(s.TEXTURE_2D,W,Se,Ie[0].width,Ie[0].height);for(let O=0,$=Ie.length;O<$;O++)ce=Ie[O],Le?b&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,ce.width,ce.height,_e,Be,ce.data):t.texImage2D(s.TEXTURE_2D,O,Se,ce.width,ce.height,0,_e,Be,ce.data);S.generateMipmaps=!1}else Le?(ft&&t.texStorage2D(s.TEXTURE_2D,W,Se,ne.width,ne.height),b&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,Be,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Se,ne.width,ne.height,0,_e,Be,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Le&&ft&&t.texStorage3D(s.TEXTURE_2D_ARRAY,W,Se,Ie[0].width,Ie[0].height,ne.depth);for(let O=0,$=Ie.length;O<$;O++)if(ce=Ie[O],S.format!==on)if(_e!==null)if(Le){if(b)if(S.layerUpdates.size>0){for(let J of S.layerUpdates){let ve=ce.width*ce.height;t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,J,ce.width,ce.height,1,_e,ce.data.slice(ve*J,ve*(J+1)),0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,ce.width,ce.height,ne.depth,_e,ce.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,O,Se,ce.width,ce.height,ne.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?b&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,ce.width,ce.height,ne.depth,_e,Be,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,O,Se,ce.width,ce.height,ne.depth,0,_e,Be,ce.data)}else{Le&&ft&&t.texStorage2D(s.TEXTURE_2D,W,Se,Ie[0].width,Ie[0].height);for(let O=0,$=Ie.length;O<$;O++)ce=Ie[O],S.format!==on?_e!==null?Le?b&&t.compressedTexSubImage2D(s.TEXTURE_2D,O,0,0,ce.width,ce.height,_e,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,O,Se,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?b&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,ce.width,ce.height,_e,Be,ce.data):t.texImage2D(s.TEXTURE_2D,O,Se,ce.width,ce.height,0,_e,Be,ce.data)}else if(S.isDataArrayTexture)if(Le){if(ft&&t.texStorage3D(s.TEXTURE_2D_ARRAY,W,Se,ne.width,ne.height,ne.depth),b)if(S.layerUpdates.size>0){let O;switch(Be){case s.UNSIGNED_BYTE:switch(_e){case s.ALPHA:O=1;break;case s.LUMINANCE:O=1;break;case s.LUMINANCE_ALPHA:O=2;break;case s.RGB:O=3;break;case s.RGBA:O=4;break;default:throw new Error(`Unknown texel size for format ${_e}.`)}break;case s.UNSIGNED_SHORT_4_4_4_4:case s.UNSIGNED_SHORT_5_5_5_1:case s.UNSIGNED_SHORT_5_6_5:O=1;break;default:throw new Error(`Unknown texel size for type ${Be}.`)}let $=ne.width*ne.height*O;for(let J of S.layerUpdates)t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,_e,Be,ne.data.slice($*J,$*(J+1)));S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,Be,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,ne.width,ne.height,ne.depth,0,_e,Be,ne.data);else if(S.isData3DTexture)Le?(ft&&t.texStorage3D(s.TEXTURE_3D,W,Se,ne.width,ne.height,ne.depth),b&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,Be,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Se,ne.width,ne.height,ne.depth,0,_e,Be,ne.data);else if(S.isFramebufferTexture){if(ft)if(Le)t.texStorage2D(s.TEXTURE_2D,W,Se,ne.width,ne.height);else{let O=ne.width,$=ne.height;for(let J=0;J<W;J++)t.texImage2D(s.TEXTURE_2D,J,Se,O,$,0,_e,Be,null),O>>=1,$>>=1}}else if(Ie.length>0){if(Le&&ft){let O=ut(Ie[0]);t.texStorage2D(s.TEXTURE_2D,W,Se,O.width,O.height)}for(let O=0,$=Ie.length;O<$;O++)ce=Ie[O],Le?b&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,_e,Be,ce):t.texImage2D(s.TEXTURE_2D,O,Se,_e,Be,ce);S.generateMipmaps=!1}else if(Le){if(ft){let O=ut(ne);t.texStorage2D(s.TEXTURE_2D,W,Se,O.width,O.height)}b&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,Be,ne)}else t.texImage2D(s.TEXTURE_2D,0,Se,_e,Be,ne);m(S)&&p(Z),ye.__version=ee.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function j(P,S,G){if(S.image.length!==6)return;let Z=Ue(P,S),Q=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let ee=n.get(Q);if(Q.version!==ee.__version||Z===!0){t.activeTexture(s.TEXTURE0+G);let ye=qe.getPrimaries(qe.workingColorSpace),re=S.colorSpace===ci?null:qe.getPrimaries(S.colorSpace),se=S.colorSpace===ci||ye===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Pe=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let $=0;$<6;$++)!Pe&&!ne?_e[$]=_(S.image[$],!0,i.maxCubemapSize):_e[$]=ne?S.image[$].image:S.image[$],_e[$]=Ce(S,_e[$]);let Be=_e[0],Se=r.convert(S.format,S.colorSpace),ce=r.convert(S.type),Ie=y(S.internalFormat,Se,ce,S.colorSpace),Le=S.isVideoTexture!==!0,ft=ee.__version===void 0||Z===!0,b=Q.dataReady,W=A(S,Be);fe(s.TEXTURE_CUBE_MAP,S);let O;if(Pe){Le&&ft&&t.texStorage2D(s.TEXTURE_CUBE_MAP,W,Ie,Be.width,Be.height);for(let $=0;$<6;$++){O=_e[$].mipmaps;for(let J=0;J<O.length;J++){let ve=O[J];S.format!==on?Se!==null?Le?b&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J,0,0,ve.width,ve.height,Se,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J,Ie,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?b&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J,0,0,ve.width,ve.height,Se,ce,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J,Ie,ve.width,ve.height,0,Se,ce,ve.data)}}}else{if(O=S.mipmaps,Le&&ft){O.length>0&&W++;let $=ut(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,W,Ie,$.width,$.height)}for(let $=0;$<6;$++)if(ne){Le?b&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_e[$].width,_e[$].height,Se,ce,_e[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ie,_e[$].width,_e[$].height,0,Se,ce,_e[$].data);for(let J=0;J<O.length;J++){let Te=O[J].image[$].image;Le?b&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J+1,0,0,Te.width,Te.height,Se,ce,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J+1,Ie,Te.width,Te.height,0,Se,ce,Te.data)}}else{Le?b&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se,ce,_e[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ie,Se,ce,_e[$]);for(let J=0;J<O.length;J++){let ve=O[J];Le?b&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J+1,0,0,Se,ce,ve.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J+1,Ie,Se,ce,ve.image[$])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),ee.__version=Q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function te(P,S,G,Z,Q,ee){let ye=r.convert(G.format,G.colorSpace),re=r.convert(G.type),se=y(G.internalFormat,ye,re,G.colorSpace);if(!n.get(S).__hasExternalTextures){let ne=Math.max(1,S.width>>ee),_e=Math.max(1,S.height>>ee);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ee,se,ne,_e,S.depth,0,ye,re,null):t.texImage2D(Q,ee,se,ne,_e,0,ye,re,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Xe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,n.get(G).__webglTexture,0,Me(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,n.get(G).__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){let Z=S.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,ee=x(S.stencilBuffer,Q),ye=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=Me(S);Xe(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,ee,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,ee,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ee,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,P)}else{let Z=S.textures;for(let Q=0;Q<Z.length;Q++){let ee=Z[Q],ye=r.convert(ee.format,ee.colorSpace),re=r.convert(ee.type),se=y(ee.internalFormat,ye,re,ee.colorSpace),Pe=Me(S);G&&Xe(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,se,S.width,S.height):Xe(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,se,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,se,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let Z=n.get(S.depthTexture).__webglTexture,Q=Me(S);if(S.depthTexture.format===ds)Xe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(S.depthTexture.format===ys)Xe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Oe(P){let S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");le(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]=s.createRenderbuffer(),de(S.__webglDepthbuffer[Z],P,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),de(S.__webglDepthbuffer,P,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(P,S,G){let Z=n.get(P);S!==void 0&&te(Z.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Oe(P)}function Ge(P){let S=P.texture,G=n.get(P),Z=n.get(S);P.addEventListener("dispose",T);let Q=P.textures,ee=P.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=S.version,o.memory.textures++),ee){G.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[re]=[];for(let se=0;se<S.mipmaps.length;se++)G.__webglFramebuffer[re][se]=s.createFramebuffer()}else G.__webglFramebuffer[re]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)G.__webglFramebuffer[re]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ye)for(let re=0,se=Q.length;re<se;re++){let Pe=n.get(Q[re]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Xe(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){let se=Q[re];G.__webglColorRenderbuffer[re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[re]);let Pe=r.convert(se.format,se.colorSpace),ne=r.convert(se.type),_e=y(se.internalFormat,Pe,ne,se.colorSpace,P.isXRRenderTarget===!0),Be=Me(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,_e,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,G.__webglColorRenderbuffer[re])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),de(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),fe(s.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)te(G.__webglFramebuffer[re][se],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else te(G.__webglFramebuffer[re],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let re=0,se=Q.length;re<se;re++){let Pe=Q[re],ne=n.get(Pe);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),fe(s.TEXTURE_2D,Pe),te(G.__webglFramebuffer,P,Pe,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,0),m(Pe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let re=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,Z.__webglTexture),fe(re,S),S.mipmaps&&S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)te(G.__webglFramebuffer[se],P,S,s.COLOR_ATTACHMENT0,re,se);else te(G.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,re,0);m(S)&&p(re),t.unbindTexture()}P.depthBuffer&&Oe(P)}function N(P){let S=P.textures;for(let G=0,Z=S.length;G<Z;G++){let Q=S[G];if(m(Q)){let ee=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ye=n.get(Q).__webglTexture;t.bindTexture(ee,ye),p(ee),t.unbindTexture()}}}let We=[],He=[];function it(P){if(P.samples>0){if(Xe(P)===!1){let S=P.textures,G=P.width,Z=P.height,Q=s.COLOR_BUFFER_BIT,ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(P),re=S.length>1;if(re)for(let se=0;se<S.length;se++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let se=0;se<S.length;se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[se]);let Pe=n.get(S[se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,G,Z,0,0,G,Z,Q,s.NEAREST),l===!0&&(We.length=0,He.length=0,We.push(s.COLOR_ATTACHMENT0+se),P.depthBuffer&&P.resolveDepthBuffer===!1&&(We.push(ee),He.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,He)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),re)for(let se=0;se<S.length;se++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,ye.__webglColorRenderbuffer[se]);let Pe=n.get(S[se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Me(P){return Math.min(i.maxSamples,P.samples)}function Xe(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Ce(P,S){let G=P.colorSpace,Z=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Nt&&G!==ci&&(qe.getTransfer(G)===rt?(Z!==on||Q!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function ut(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=F,this.setTextureCube=K,this.rebindTextures=Re,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Xe}function ly(s,e){function t(n,i=ci){let r,o=qe.getTransfer(i);if(n===un)return s.UNSIGNED_BYTE;if(n===cf)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Vp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bp)return s.BYTE;if(n===Hp)return s.SHORT;if(n===ao)return s.UNSIGNED_SHORT;if(n===lf)return s.INT;if(n===di)return s.UNSIGNED_INT;if(n===rn)return s.FLOAT;if(n===Vo)return s.HALF_FLOAT;if(n===Gp)return s.ALPHA;if(n===Wp)return s.RGB;if(n===on)return s.RGBA;if(n===Xp)return s.LUMINANCE;if(n===$p)return s.LUMINANCE_ALPHA;if(n===ds)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===Kn)return s.RED;if(n===uf)return s.RED_INTEGER;if(n===Yp)return s.RG;if(n===ff)return s.RG_INTEGER;if(n===df)return s.RGBA_INTEGER;if(n===Fa||n===Ba||n===Ha||n===Va)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===vh||n===bh||n===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wh||n===Sh||n===Ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wh||n===Sh)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ah)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eh||n===Th||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Nh||n===zh||n===Dh||n===kh||n===Uh||n===Oh||n===Fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Th)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fh)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ga||n===Bh||n===Hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ga)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qp||n===Vh||n===Gh||n===Wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Fl=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Gt=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cy={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new It,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:hy,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new yo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}},Hl=class extends In{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new Bl,m=t.getContextAttributes(),p=null,y=null,x=[],A=[],L=new ge,T=null,v=new yt;v.layers.enable(1),v.viewport=new $e;let C=new yt;C.layers.enable(2),C.viewport=new $e;let w=[v,C],M=new Fl;M.layers.enable(1),M.layers.enable(2);let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=x[j];return te===void 0&&(te=new sr,x[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=x[j];return te===void 0&&(te=new sr,x[j]=te),te.getGripSpace()},this.getHand=function(j){let te=x[j];return te===void 0&&(te=new sr,x[j]=te),te.getHandSpace()};function k(j){let te=A.indexOf(j.inputSource);if(te===-1)return;let de=x[te];de!==void 0&&(de.update(j.inputSource,j.frame,c||o),de.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",q);for(let j=0;j<x.length;j++){let te=A[j];te!==null&&(A[j]=null,x[j].disconnect(te))}R=null,z=null,_.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",B),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),i.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Sn(d.framebufferWidth,d.framebufferHeight,{format:on,type:un,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,de=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?ys:ds,de=m.stencil?xs:di);let Oe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Oe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Sn(f.textureWidth,f.textureHeight,{format:on,type:un,depthTexture:new As(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ke.setContext(i),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function q(j){for(let te=0;te<j.removed.length;te++){let de=j.removed[te],le=A.indexOf(de);le>=0&&(A[le]=null,x[le].disconnect(de))}for(let te=0;te<j.added.length;te++){let de=j.added[te],le=A.indexOf(de);if(le===-1){for(let Re=0;Re<x.length;Re++)if(Re>=A.length){A.push(de),le=Re;break}else if(A[Re]===null){A[Re]=de,le=Re;break}if(le===-1)break}let Oe=x[le];Oe&&Oe.connect(de)}}let F=new I,K=new I;function X(j,te,de){F.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(de.matrixWorld);let le=F.distanceTo(K),Oe=te.projectionMatrix.elements,Re=de.projectionMatrix.elements,Ge=Oe[14]/(Oe[10]-1),N=Oe[14]/(Oe[10]+1),We=(Oe[9]+1)/Oe[5],He=(Oe[9]-1)/Oe[5],it=(Oe[8]-1)/Oe[0],Me=(Re[8]+1)/Re[0],Xe=Ge*it,Fe=Ge*Me,Ce=le/(-it+Me),ut=Ce*-it;te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ut),j.translateZ(Ce),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let P=Ge+Ce,S=N+Ce,G=Xe-ut,Z=Fe+(le-ut),Q=We*N/S*P,ee=He*N/S*P;j.projectionMatrix.makePerspective(G,Z,Q,ee,P,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function ae(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;_.texture!==null&&(j.near=_.depthNear,j.far=_.depthFar),M.near=C.near=v.near=j.near,M.far=C.far=v.far=j.far,(R!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,z=M.far,v.near=R,v.far=z,C.near=R,C.far=z,v.updateProjectionMatrix(),C.updateProjectionMatrix(),j.updateProjectionMatrix());let te=j.parent,de=M.cameras;ae(M,te);for(let le=0;le<de.length;le++)ae(de[le],te);de.length===2?X(M,v,C):M.projectionMatrix.copy(v.projectionMatrix),he(j,M,te)};function he(j,te,de){de===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(de.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ms*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let fe=null;function Ue(j,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let le=!1;de.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let Re=0;Re<de.length;Re++){let Ge=de[Re],N=null;if(d!==null)N=d.getViewport(Ge);else{let He=u.getViewSubImage(f,Ge);N=He.viewport,Re===0&&(e.setRenderTargetTextures(y,He.colorTexture,f.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(y))}let We=w[Re];We===void 0&&(We=new yt,We.layers.enable(Re),We.viewport=new $e,w[Re]=We),We.matrix.fromArray(Ge.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ge.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(N.x,N.y,N.width,N.height),Re===0&&(M.matrix.copy(We.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push(We)}let Oe=i.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){let Re=u.getDepthInformation(de[0]);Re&&Re.isValid&&Re.texture&&_.init(e,Re,i.renderState)}}for(let de=0;de<x.length;de++){let le=A[de],Oe=x[de];le!==null&&Oe!==void 0&&Oe.update(le,te,c||o)}fe&&fe(j,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ke=new yf;Ke.setAnimationLoop(Ue),this.setAnimationLoop=function(j){fe=j},this.dispose=function(){}}},Ti=new An,fy=new Ne;function dy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xf(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,A){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,A)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),x=y.envMap,A=y.envMapRotation;x&&(m.envMap.value=x,Ti.copy(A),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(Ti)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function py(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let A=x.program;n.uniformBlockBinding(y,A)}function c(y,x){let A=i[y.id];A===void 0&&(g(y),A=h(y),i[y.id]=A,y.addEventListener("dispose",m));let L=x.program;n.updateUBOMapping(y,L);let T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){let x=u();y.__bindingPointIndex=x;let A=s.createBuffer(),L=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,L,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,A),A}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=i[y.id],A=y.uniforms,L=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,v=A.length;T<v;T++){let C=Array.isArray(A[T])?A[T]:[A[T]];for(let w=0,M=C.length;w<M;w++){let R=C[w];if(d(R,T,w,L)===!0){let z=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],B=0;for(let q=0;q<k.length;q++){let F=k[q],K=_(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,z+B,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,A,L){let T=y.value,v=x+"_"+A;if(L[v]===void 0)return typeof T=="number"||typeof T=="boolean"?L[v]=T:L[v]=T.clone(),!0;{let C=L[v];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return L[v]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(y){let x=y.uniforms,A=0,L=16;for(let v=0,C=x.length;v<C;v++){let w=Array.isArray(x[v])?x[v]:[x[v]];for(let M=0,R=w.length;M<R;M++){let z=w[M],k=Array.isArray(z.value)?z.value:[z.value];for(let B=0,q=k.length;B<q;B++){let F=k[B],K=_(F),X=A%L;X!==0&&L-X<K.boundary&&(A+=L-X),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=A,A+=K.storage}}}let T=A%L;return T>0&&(A+=L-T),y.__size=A,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let A=o.indexOf(x.__bindingPointIndex);o.splice(A,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var bo=class{constructor(e={}){let{canvas:t=Mm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this.toneMapping=fi,this.toneMappingExposure=1;let x=this,A=!1,L=0,T=0,v=null,C=-1,w=null,M=new $e,R=new $e,z=null,k=new pe(0),B=0,q=t.width,F=t.height,K=1,X=null,ae=null,he=new $e(0,0,q,F),fe=new $e(0,0,q,F),Ue=!1,Ke=new cr,j=!1,te=!1,de=new Ne,le=new I,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ge(){return v===null?K:1}let N=n;function We(E,D){return t.getContext(E,D)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r165"),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",$,!1),N===null){let D="webgl2";if(N=We(D,E),N===null)throw We(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let He,it,Me,Xe,Fe,Ce,ut,P,S,G,Z,Q,ee,ye,re,se,Pe,ne,_e,Be,Se,ce,Ie,Le;function ft(){He=new N0(N),He.init(),ce=new ly(N,He),it=new T0(N,He,e,ce),Me=new oy(N),Xe=new k0(N),Fe=new qx,Ce=new ay(N,He,Me,Fe,it,ce,Xe),ut=new C0(x),P=new L0(x),S=new Gm(N),Ie=new A0(N,S),G=new z0(N,S,Xe,Ie),Z=new O0(N,G,S,Xe),_e=new U0(N,it,Ce),se=new R0(Fe),Q=new Yx(x,ut,P,He,it,Ie,se),ee=new dy(x,Fe),ye=new Kx,re=new ny(He),ne=new S0(x,ut,P,Me,Z,f,l),Pe=new ry(x,Z,it),Le=new py(N,Xe,it,Me),Be=new E0(N,He,Xe),Se=new D0(N,He,Xe),Xe.programs=Q.programs,x.capabilities=it,x.extensions=He,x.properties=Fe,x.renderLists=ye,x.shadowMap=Pe,x.state=Me,x.info=Xe}ft();let b=new Hl(x,N);this.xr=b,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=He.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=He.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(q,F,!1))},this.getSize=function(E){return E.set(q,F)},this.setSize=function(E,D,H=!0){if(b.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,F=D,t.width=Math.floor(E*K),t.height=Math.floor(D*K),H===!0&&(t.style.width=E+"px",t.style.height=D+"px"),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(q*K,F*K).floor()},this.setDrawingBufferSize=function(E,D,H){q=E,F=D,K=H,t.width=Math.floor(E*H),t.height=Math.floor(D*H),this.setViewport(0,0,E,D)},this.getCurrentViewport=function(E){return E.copy(M)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,D,H,V){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,D,H,V),Me.viewport(M.copy(he).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,D,H,V){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,D,H,V),Me.scissor(R.copy(fe).multiplyScalar(K).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){Me.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(E=!0,D=!0,H=!0){let V=0;if(E){let U=!1;if(v!==null){let ie=v.texture.format;U=ie===df||ie===ff||ie===uf}if(U){let ie=v.texture.type,ue=ie===un||ie===di||ie===ao||ie===xs||ie===cf||ie===hf,me=ne.getClearColor(),xe=ne.getClearAlpha(),Ae=me.r,Ee=me.g,we=me.b;ue?(d[0]=Ae,d[1]=Ee,d[2]=we,d[3]=xe,N.clearBufferuiv(N.COLOR,0,d)):(g[0]=Ae,g[1]=Ee,g[2]=we,g[3]=xe,N.clearBufferiv(N.COLOR,0,g))}else V|=N.COLOR_BUFFER_BIT}D&&(V|=N.DEPTH_BUFFER_BIT),H&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",$,!1),ye.dispose(),re.dispose(),Fe.dispose(),ut.dispose(),P.dispose(),Z.dispose(),Ie.dispose(),Le.dispose(),Q.dispose(),b.dispose(),b.removeEventListener("sessionstart",bt),b.removeEventListener("sessionend",Mt),Qt.stop()};function W(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Xe.autoReset,D=Pe.enabled,H=Pe.autoUpdate,V=Pe.needsUpdate,U=Pe.type;ft(),Xe.autoReset=E,Pe.enabled=D,Pe.autoUpdate=H,Pe.needsUpdate=V,Pe.type=U}function $(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){let D=E.target;D.removeEventListener("dispose",J),ve(D)}function ve(E){Te(E),Fe.remove(E)}function Te(E){let D=Fe.get(E).programs;D!==void 0&&(D.forEach(function(H){Q.releaseProgram(H)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,H,V,U,ie){D===null&&(D=Oe);let ue=U.isMesh&&U.matrixWorld.determinant()<0,me=Qd(E,D,H,V,U);Me.setMaterial(V,ue);let xe=H.index,Ae=1;if(V.wireframe===!0){if(xe=G.getWireframeAttribute(H),xe===void 0)return;Ae=2}let Ee=H.drawRange,we=H.attributes.position,Je=Ee.start*Ae,pt=(Ee.start+Ee.count)*Ae;ie!==null&&(Je=Math.max(Je,ie.start*Ae),pt=Math.min(pt,(ie.start+ie.count)*Ae)),xe!==null?(Je=Math.max(Je,0),pt=Math.min(pt,xe.count)):we!=null&&(Je=Math.max(Je,0),pt=Math.min(pt,we.count));let mt=pt-Je;if(mt<0||mt===1/0)return;Ie.setup(U,V,me,H,xe);let tn,Qe=Be;if(xe!==null&&(tn=S.get(xe),Qe=Se,Qe.setIndex(tn)),U.isMesh)V.wireframe===!0?(Me.setLineWidth(V.wireframeLinewidth*Ge()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(U.isLine){let be=V.linewidth;be===void 0&&(be=1),Me.setLineWidth(be*Ge()),U.isLineSegments?Qe.setMode(N.LINES):U.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else U.isPoints?Qe.setMode(N.POINTS):U.isSprite&&Qe.setMode(N.TRIANGLES);if(U.isBatchedMesh)U._multiDrawInstances!==null?Qe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances):Qe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else if(U.isInstancedMesh)Qe.renderInstances(Je,mt,U.count);else if(H.isInstancedBufferGeometry){let be=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Bt=Math.min(H.instanceCount,be);Qe.renderInstances(Je,mt,Bt)}else Qe.render(Je,mt)};function dt(E,D,H){E.transparent===!0&&E.side===ot&&E.forceSinglePass===!1?(E.side=Yt,E.needsUpdate=!0,Er(E,D,H),E.side=Pn,E.needsUpdate=!0,Er(E,D,H),E.side=ot):Er(E,D,H)}this.compile=function(E,D,H=null){H===null&&(H=E),m=re.get(H),m.init(D),y.push(m),H.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),E!==H&&E.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let V=new Set;return E.traverse(function(U){let ie=U.material;if(ie)if(Array.isArray(ie))for(let ue=0;ue<ie.length;ue++){let me=ie[ue];dt(me,H,U),V.add(me)}else dt(ie,H,U),V.add(ie)}),y.pop(),m=null,V},this.compileAsync=function(E,D,H=null){let V=this.compile(E,D,H);return new Promise(U=>{function ie(){if(V.forEach(function(ue){Fe.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){U(E);return}setTimeout(ie,10)}He.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let vt=null;function Ze(E){vt&&vt(E)}function bt(){Qt.stop()}function Mt(){Qt.start()}let Qt=new yf;Qt.setAnimationLoop(Ze),typeof self!="undefined"&&Qt.setContext(self),this.setAnimationLoop=function(E){vt=E,b.setAnimationLoop(E),E===null?Qt.stop():Qt.start()},b.addEventListener("sessionstart",bt),b.addEventListener("sessionend",Mt),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),b.enabled===!0&&b.isPresenting===!0&&(b.cameraAutoUpdate===!0&&b.updateCamera(D),D=b.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,D,v),m=re.get(E,y.length),m.init(D),y.push(m),de.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ke.setFromProjectionMatrix(de),te=this.localClippingEnabled,j=se.init(this.clippingPlanes,te),_=ye.get(E,p.length),_.init(),p.push(_),b.enabled===!0&&b.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();ie!==null&&en(ie,D,-1/0,x.sortObjects)}en(E,D,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(X,ae),Re=b.enabled===!1||b.isPresenting===!1||b.hasDepthSensing()===!1,Re&&ne.addToRenderList(_,E),this.info.render.frame++,j===!0&&se.beginShadows();let H=m.state.shadowsArray;Pe.render(H,E,D),j===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=_.opaque,U=_.transmissive;if(m.setupLights(),D.isArrayCamera){let ie=D.cameras;if(U.length>0)for(let ue=0,me=ie.length;ue<me;ue++){let xe=ie[ue];yi(V,U,E,xe)}Re&&ne.render(E);for(let ue=0,me=ie.length;ue<me;ue++){let xe=ie[ue];ti(_,E,xe,xe.viewport)}}else U.length>0&&yi(V,U,E,D),Re&&ne.render(E),ti(_,E,D);v!==null&&(Ce.updateMultisampleRenderTarget(v),Ce.updateRenderTargetMipmap(v)),E.isScene===!0&&E.onAfterRender(x,E,D),Ie.resetDefaultState(),C=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],j===!0&&se.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function en(E,D,H,V){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ke.intersectsSprite(E)){V&&le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(de);let ue=Z.update(E),me=E.material;me.visible&&_.push(E,ue,me,H,le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ke.intersectsObject(E))){let ue=Z.update(E),me=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),le.copy(E.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),le.copy(ue.boundingSphere.center)),le.applyMatrix4(E.matrixWorld).applyMatrix4(de)),Array.isArray(me)){let xe=ue.groups;for(let Ae=0,Ee=xe.length;Ae<Ee;Ae++){let we=xe[Ae],Je=me[we.materialIndex];Je&&Je.visible&&_.push(E,ue,Je,H,le.z,we)}}else me.visible&&_.push(E,ue,me,H,le.z,null)}}let ie=E.children;for(let ue=0,me=ie.length;ue<me;ue++)en(ie[ue],D,H,V)}function ti(E,D,H,V){let U=E.opaque,ie=E.transmissive,ue=E.transparent;m.setupLightsView(H),j===!0&&se.setGlobalState(x.clippingPlanes,H),V&&Me.viewport(M.copy(V)),U.length>0&&vi(U,D,H),ie.length>0&&vi(ie,D,H),ue.length>0&&vi(ue,D,H),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function yi(E,D,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Sn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Vo:un,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ie=m.state.transmissionRenderTarget[V.id],ue=V.viewport||M;ie.setSize(ue.z,ue.w);let me=x.getRenderTarget();x.setRenderTarget(ie),x.getClearColor(k),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),Re?ne.render(H):x.clear();let xe=x.toneMapping;x.toneMapping=fi;let Ae=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),j===!0&&se.setGlobalState(x.clippingPlanes,V),vi(E,H,V),Ce.updateMultisampleRenderTarget(ie),Ce.updateRenderTargetMipmap(ie),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let we=0,Je=D.length;we<Je;we++){let pt=D[we],mt=pt.object,tn=pt.geometry,Qe=pt.material,be=pt.group;if(Qe.side===ot&&mt.layers.test(V.layers)){let Bt=Qe.side;Qe.side=Yt,Qe.needsUpdate=!0,uh(mt,H,V,tn,Qe,be),Qe.side=Bt,Qe.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ce.updateMultisampleRenderTarget(ie),Ce.updateRenderTargetMipmap(ie))}x.setRenderTarget(me),x.setClearColor(k,B),Ae!==void 0&&(V.viewport=Ae),x.toneMapping=xe}function vi(E,D,H){let V=D.isScene===!0?D.overrideMaterial:null;for(let U=0,ie=E.length;U<ie;U++){let ue=E[U],me=ue.object,xe=ue.geometry,Ae=V===null?ue.material:V,Ee=ue.group;me.layers.test(H.layers)&&uh(me,D,H,xe,Ae,Ee)}}function uh(E,D,H,V,U,ie){E.onBeforeRender(x,D,H,V,U,ie),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(x,D,H,V,E,ie),U.transparent===!0&&U.side===ot&&U.forceSinglePass===!1?(U.side=Yt,U.needsUpdate=!0,x.renderBufferDirect(H,D,V,U,E,ie),U.side=Pn,U.needsUpdate=!0,x.renderBufferDirect(H,D,V,U,E,ie),U.side=ot):x.renderBufferDirect(H,D,V,U,E,ie),E.onAfterRender(x,D,H,V,U,ie)}function Er(E,D,H){D.isScene!==!0&&(D=Oe);let V=Fe.get(E),U=m.state.lights,ie=m.state.shadowsArray,ue=U.state.version,me=Q.getParameters(E,U.state,ie,D,H),xe=Q.getProgramCacheKey(me),Ae=V.programs;V.environment=E.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(E.isMeshStandardMaterial?P:ut).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",J),Ae=new Map,V.programs=Ae);let Ee=Ae.get(xe);if(Ee!==void 0){if(V.currentProgram===Ee&&V.lightsStateVersion===ue)return dh(E,me),Ee}else me.uniforms=Q.getUniforms(E),E.onBuild(H,me,x),E.onBeforeCompile(me,x),Ee=Q.acquireProgram(me,xe),Ae.set(xe,Ee),V.uniforms=me.uniforms;let we=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=se.uniform),dh(E,me),V.needsLights=tp(E),V.lightsStateVersion=ue,V.needsLights&&(we.ambientLightColor.value=U.state.ambient,we.lightProbe.value=U.state.probe,we.directionalLights.value=U.state.directional,we.directionalLightShadows.value=U.state.directionalShadow,we.spotLights.value=U.state.spot,we.spotLightShadows.value=U.state.spotShadow,we.rectAreaLights.value=U.state.rectArea,we.ltc_1.value=U.state.rectAreaLTC1,we.ltc_2.value=U.state.rectAreaLTC2,we.pointLights.value=U.state.point,we.pointLightShadows.value=U.state.pointShadow,we.hemisphereLights.value=U.state.hemi,we.directionalShadowMap.value=U.state.directionalShadowMap,we.directionalShadowMatrix.value=U.state.directionalShadowMatrix,we.spotShadowMap.value=U.state.spotShadowMap,we.spotLightMatrix.value=U.state.spotLightMatrix,we.spotLightMap.value=U.state.spotLightMap,we.pointShadowMap.value=U.state.pointShadowMap,we.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Ee,V.uniformsList=null,Ee}function fh(E){if(E.uniformsList===null){let D=E.currentProgram.getUniforms();E.uniformsList=ms.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function dh(E,D){let H=Fe.get(E);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Qd(E,D,H,V,U){D.isScene!==!0&&(D=Oe),Ce.resetTextureUnits();let ie=D.fog,ue=V.isMeshStandardMaterial?D.environment:null,me=v===null?x.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Nt,xe=(V.isMeshStandardMaterial?P:ut).get(V.envMap||ue),Ae=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ee=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!H.morphAttributes.position,Je=!!H.morphAttributes.normal,pt=!!H.morphAttributes.color,mt=fi;V.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(mt=x.toneMapping);let tn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qe=tn!==void 0?tn.length:0,be=Fe.get(V),Bt=m.state.lights;if(j===!0&&(te===!0||E!==w)){let cn=E===w&&V.id===C;se.setState(V,E,cn)}let tt=!1;V.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Bt.state.version||be.outputColorSpace!==me||U.isBatchedMesh&&be.batching===!1||!U.isBatchedMesh&&be.batching===!0||U.isBatchedMesh&&be.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&be.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&be.instancing===!1||!U.isInstancedMesh&&be.instancing===!0||U.isSkinnedMesh&&be.skinning===!1||!U.isSkinnedMesh&&be.skinning===!0||U.isInstancedMesh&&be.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&be.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&be.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&be.instancingMorph===!1&&U.morphTexture!==null||be.envMap!==xe||V.fog===!0&&be.fog!==ie||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==se.numPlanes||be.numIntersection!==se.numIntersection)||be.vertexAlphas!==Ae||be.vertexTangents!==Ee||be.morphTargets!==we||be.morphNormals!==Je||be.morphColors!==pt||be.toneMapping!==mt||be.morphTargetsCount!==Qe)&&(tt=!0):(tt=!0,be.__version=V.version);let Dn=be.currentProgram;tt===!0&&(Dn=Er(V,D,U));let Tr=!1,bi=!1,ka=!1,Ct=Dn.getUniforms(),ni=be.uniforms;if(Me.useProgram(Dn.program)&&(Tr=!0,bi=!0,ka=!0),V.id!==C&&(C=V.id,bi=!0),Tr||w!==E){Ct.setValue(N,"projectionMatrix",E.projectionMatrix),Ct.setValue(N,"viewMatrix",E.matrixWorldInverse);let cn=Ct.map.cameraPosition;cn!==void 0&&cn.setValue(N,le.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&Ct.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ct.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,bi=!0,ka=!0)}if(U.isSkinnedMesh){Ct.setOptional(N,U,"bindMatrix"),Ct.setOptional(N,U,"bindMatrixInverse");let cn=U.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Ct.setValue(N,"boneTexture",cn.boneTexture,Ce))}U.isBatchedMesh&&(Ct.setOptional(N,U,"batchingTexture"),Ct.setValue(N,"batchingTexture",U._matricesTexture,Ce),Ct.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&Ct.setValue(N,"batchingColorTexture",U._colorsTexture,Ce));let Ua=H.morphAttributes;if((Ua.position!==void 0||Ua.normal!==void 0||Ua.color!==void 0)&&_e.update(U,H,Dn),(bi||be.receiveShadow!==U.receiveShadow)&&(be.receiveShadow=U.receiveShadow,Ct.setValue(N,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ni.envMap.value=xe,ni.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(ni.envMapIntensity.value=D.environmentIntensity),bi&&(Ct.setValue(N,"toneMappingExposure",x.toneMappingExposure),be.needsLights&&ep(ni,ka),ie&&V.fog===!0&&ee.refreshFogUniforms(ni,ie),ee.refreshMaterialUniforms(ni,V,K,F,m.state.transmissionRenderTarget[E.id]),ms.upload(N,fh(be),ni,Ce)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ms.upload(N,fh(be),ni,Ce),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ct.setValue(N,"center",U.center),Ct.setValue(N,"modelViewMatrix",U.modelViewMatrix),Ct.setValue(N,"normalMatrix",U.normalMatrix),Ct.setValue(N,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let cn=V.uniformsGroups;for(let Oa=0,np=cn.length;Oa<np;Oa++){let ph=cn[Oa];Le.update(ph,Dn),Le.bind(ph,Dn)}}return Dn}function ep(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function tp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(E,D,H){Fe.get(E.texture).__webglTexture=D,Fe.get(E.depthTexture).__webglTexture=H;let V=Fe.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,D){let H=Fe.get(E);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,H=0){v=E,L=D,T=H;let V=!0,U=null,ie=!1,ue=!1;if(E){let xe=Fe.get(E);xe.__useDefaultFramebuffer!==void 0?(Me.bindFramebuffer(N.FRAMEBUFFER,null),V=!1):xe.__webglFramebuffer===void 0?Ce.setupRenderTarget(E):xe.__hasExternalTextures&&Ce.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);let Ae=E.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ue=!0);let Ee=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ee[D])?U=Ee[D][H]:U=Ee[D],ie=!0):E.samples>0&&Ce.useMultisampledRTT(E)===!1?U=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ee)?U=Ee[H]:U=Ee,M.copy(E.viewport),R.copy(E.scissor),z=E.scissorTest}else M.copy(he).multiplyScalar(K).floor(),R.copy(fe).multiplyScalar(K).floor(),z=Ue;if(Me.bindFramebuffer(N.FRAMEBUFFER,U)&&V&&Me.drawBuffers(E,U),Me.viewport(M),Me.scissor(R),Me.setScissorTest(z),ie){let xe=Fe.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,xe.__webglTexture,H)}else if(ue){let xe=Fe.get(E.texture),Ae=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.__webglTexture,H||0,Ae)}C=-1},this.readRenderTargetPixels=function(E,D,H,V,U,ie,ue){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue]),me){Me.bindFramebuffer(N.FRAMEBUFFER,me);try{let xe=E.texture,Ae=xe.format,Ee=xe.type;if(!it.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-V&&H>=0&&H<=E.height-U&&N.readPixels(D,H,V,U,ce.convert(Ae),ce.convert(Ee),ie)}finally{let xe=v!==null?Fe.get(v).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(E,D,H,V,U,ie,ue){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue]),me){Me.bindFramebuffer(N.FRAMEBUFFER,me);try{let xe=E.texture,Ae=xe.format,Ee=xe.type;if(!it.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=E.width-V&&H>=0&&H<=E.height-U){let we=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),N.readPixels(D,H,V,U,ce.convert(Ae),ce.convert(Ee),0),N.flush();let Je=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);await wm(N,Je,4);try{N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie)}finally{N.deleteBuffer(we),N.deleteSync(Je)}return ie}}finally{let xe=v!==null?Fe.get(v).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,xe)}}},this.copyFramebufferToTexture=function(E,D=null,H=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,E=arguments[1]);let V=Math.pow(2,-H),U=Math.floor(E.image.width*V),ie=Math.floor(E.image.height*V),ue=D!==null?D.x:0,me=D!==null?D.y:0;Ce.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,ue,me,U,ie),Me.unbindTexture()},this.copyTextureToTexture=function(E,D,H=null,V=null,U=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],D=arguments[2],U=arguments[3]||0,H=null);let ie,ue,me,xe,Ae,Ee;H!==null?(ie=H.max.x-H.min.x,ue=H.max.y-H.min.y,me=H.min.x,xe=H.min.y):(ie=E.image.width,ue=E.image.height,me=0,xe=0),V!==null?(Ae=V.x,Ee=V.y):(Ae=0,Ee=0);let we=ce.convert(D.format),Je=ce.convert(D.type);Ce.setTexture2D(D,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let pt=N.getParameter(N.UNPACK_ROW_LENGTH),mt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),tn=N.getParameter(N.UNPACK_SKIP_PIXELS),Qe=N.getParameter(N.UNPACK_SKIP_ROWS),be=N.getParameter(N.UNPACK_SKIP_IMAGES),Bt=E.isCompressedTexture?E.mipmaps[U]:E.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Bt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Bt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,me),N.pixelStorei(N.UNPACK_SKIP_ROWS,xe),E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,Ae,Ee,ie,ue,we,Je,Bt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,Ae,Ee,Bt.width,Bt.height,we,Bt.data):N.texSubImage2D(N.TEXTURE_2D,U,Ae,Ee,we,Je,Bt),N.pixelStorei(N.UNPACK_ROW_LENGTH,pt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,tn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,be),U===0&&D.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),Me.unbindTexture()},this.copyTextureToTexture3D=function(E,D,H=null,V=null,U=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,E=arguments[2],D=arguments[3],U=arguments[4]||0);let ie,ue,me,xe,Ae,Ee,we,Je,pt,mt=E.isCompressedTexture?E.mipmaps[U]:E.image;H!==null?(ie=H.max.x-H.min.x,ue=H.max.y-H.min.y,me=H.max.z-H.min.z,xe=H.min.x,Ae=H.min.y,Ee=H.min.z):(ie=mt.width,ue=mt.height,me=mt.depth,xe=0,Ae=0,Ee=0),V!==null?(we=V.x,Je=V.y,pt=V.z):(we=0,Je=0,pt=0);let tn=ce.convert(D.format),Qe=ce.convert(D.type),be;if(D.isData3DTexture)Ce.setTexture3D(D,0),be=N.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)Ce.setTexture2DArray(D,0),be=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Bt=N.getParameter(N.UNPACK_ROW_LENGTH),tt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Dn=N.getParameter(N.UNPACK_SKIP_PIXELS),Tr=N.getParameter(N.UNPACK_SKIP_ROWS),bi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ae),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ee),E.isDataTexture||E.isData3DTexture?N.texSubImage3D(be,U,we,Je,pt,ie,ue,me,tn,Qe,mt.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(be,U,we,Je,pt,ie,ue,me,tn,mt.data):N.texSubImage3D(be,U,we,Je,pt,ie,ue,me,tn,Qe,mt),N.pixelStorei(N.UNPACK_ROW_LENGTH,Bt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Dn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,bi),U===0&&D.generateMipmaps&&N.generateMipmap(be),Me.unbindTexture()},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&Ce.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ce.setTextureCube(E,0):E.isData3DTexture?Ce.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ce.setTexture2DArray(E,0):Ce.setTexture2D(E,0),Me.unbindTexture()},this.resetState=function(){L=0,T=0,v=null,Me.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===rc?"display-p3":"srgb",t.unpackColorSpace=qe.workingColorSpace===Wo?"display-p3":"srgb"}};var Mo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return ac("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new I,Ni=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hr=class extends Xt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rs,Ys=new I,os=new I,as=new I,ls=new ge,qs=new ge,Af=new Ne,jr=new I,js=new I,Kr=new I,Uu=new ge,ml=new ge,Ou=new ge,wo=class extends lt{constructor(e=new hr){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ts(t,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new Ni(n,3,0,!1)),rs.setAttribute("uv",new Ni(n,2,3,!1))}this.geometry=rs,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-as.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Zr(jr.set(-.5,-.5,0),as,o,os,i,r),Zr(js.set(.5,-.5,0),as,o,os,i,r),Zr(Kr.set(.5,.5,0),as,o,os,i,r),Uu.set(0,0),ml.set(1,0),Ou.set(1,1);let a=e.ray.intersectTriangle(jr,js,Kr,!1,Ys);if(a===null&&(Zr(js.set(-.5,.5,0),as,o,os,i,r),ml.set(0,1),a=e.ray.intersectTriangle(jr,Kr,js,!1,Ys),a===null))return;let l=e.ray.origin.distanceTo(Ys);l<e.near||l>e.far||t.push({distance:l,point:Ys.clone(),uv:Ii.getInterpolation(Ys,jr,js,Kr,Uu,ml,Ou,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zr(s,e,t,n,i,r){ls.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qs.x=r*ls.x-i*ls.y,qs.y=i*ls.x+r*ls.y):qs.copy(ls),s.copy(e),s.x+=qs.x,s.y+=qs.y,s.applyMatrix4(Af)}var Fu=new I,Bu=new $e,Hu=new $e,my=new I,Vu=new Ne,Jr=new I,gl=new Lt,Gu=new Ne,_l=new Xn,So=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jr),this.boundingBox.expandByPoint(Jr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Lt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jr),this.boundingSphere.expandByPoint(Jr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gl.copy(this.boundingSphere),gl.applyMatrix4(i),e.ray.intersectsSphere(gl)!==!1&&(Gu.copy(i).invert(),_l.copy(e.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&_l.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_l)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Bu.fromBufferAttribute(i.attributes.skinIndex,e),Hu.fromBufferAttribute(i.attributes.skinWeight,e),Fu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Hu.getComponent(r);if(o!==0){let a=Bu.getComponent(r);Vu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(my.copy(Fu).applyMatrix4(Vu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ln=class extends It{constructor(e=null,t=1,n=1,i,r,o,a,l,c=gt,h=gt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wu=new Ne,gy=new Ne,Ao=class s{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:gy;Wu.multiplyMatrices(a,t[r]),Wu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ln(t,e,e,on,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ur),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},zi=class extends at{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new Ne,Xu=new Ne,Qr=[],$u=new Wt,_y=new Ne,Ks=new je,Zs=new Lt,Eo=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_y)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),$u.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union($u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Zs.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cs),Xu.multiplyMatrices(n,cs),Ks.matrixWorld=Xu,Ks.raycast(e,Qr);for(let o=0,a=Qr.length;o<a;o++){let l=Qr[o];l.instanceId=r,l.object=this,t.push(l)}Qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ln(new Float32Array(i*this.count),i,this.count,Kn,rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fr=class extends Xt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},To=new I,Ro=new I,Yu=new Ne,Js=new Xn,eo=new Lt,xl=new I,qu=new I,Rs=class extends lt{constructor(e=new ct,t=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)To.fromBufferAttribute(t,i-1),Ro.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=To.distanceTo(Ro);e.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;Yu.copy(i).invert(),Js.copy(e.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=h.getX(_),y=h.getX(_+1),x=to(this,e,Js,l,p,y);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),p=to(this,e,Js,l,_,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=to(this,e,Js,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=to(this,e,Js,l,g-1,d);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function to(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(To.fromBufferAttribute(o,i),Ro.fromBufferAttribute(o,r),t.distanceSqToSegment(To,Ro,xl,qu)>n)return;xl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(xl);if(!(l<e.near||l>e.far))return{distance:l,point:qu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,object:s}}var ju=new I,Ku=new I,Co=class extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ju.fromBufferAttribute(t,i),Ku.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ju.distanceTo(Ku);e.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends Rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},dr=class extends Xt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zu=new Ne,Vl=new Xn,no=new Lt,io=new I,Io=class extends lt{constructor(e=new ct,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(i),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;Zu.copy(i).invert(),Vl.copy(e.ray).applyMatrix4(Zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);io.fromBufferAttribute(u,m),Ju(io,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)io.fromBufferAttribute(u,g),Ju(io,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ju(s,e,t,n,i,r,o){let a=Vl.distanceSqToPoint(s);if(a<t){let l=new I;Vl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Cs=class extends It{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Lo=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function y(){let A=new I,L=new I,T=0,v=(t-e)/n;for(let C=0;C<=r;C++){let w=[],M=C/r,R=M*(t-e)+e;for(let z=0;z<=i;z++){let k=z/i,B=k*l+a,q=Math.sin(B),F=Math.cos(B);L.x=R*q,L.y=-M*n+m,L.z=R*F,u.push(L.x,L.y,L.z),A.set(q,v,F).normalize(),f.push(A.x,A.y,A.z),d.push(k,1-M),w.push(g++)}_.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){let M=_[w][C],R=_[w+1][C],z=_[w+1][C+1],k=_[w][C+1];h.push(M,R,k),h.push(R,z,k),T+=6}c.addGroup(p,T,0),p+=T}function x(A){let L=g,T=new ge,v=new I,C=0,w=A===!0?e:t,M=A===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let R=g;for(let z=0;z<=i;z++){let B=z/i*l+a,q=Math.cos(B),F=Math.sin(B);v.x=w*F,v.y=m*M,v.z=w*q,u.push(v.x,v.y,v.z),f.push(0,M,0),T.x=q*.5+.5,T.y=F*.5*M+.5,d.push(T.x,T.y),g++}for(let z=0;z<i;z++){let k=L+z,B=R+z;A===!0?h.push(B,B+1,k):h.push(B+1,B,k),C+=3}c.addGroup(p,C,A===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ps=class extends Xt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends Ps{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var No=class extends Xt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function so(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function xy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function yy(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Ef(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=e,a=2*t-n;break;case Yh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=e,l=2*n-t;break;case Yh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,A=d*m-d*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+y*o[c+L]+x*o[l+L]+A*o[u+L];return r}},Wl=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Xl=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case bs:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&xy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=bs;var mi=class extends dn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=vs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends dn{};zo.prototype.ValueTypeName="color";var $n=class extends dn{};$n.prototype.ValueTypeName="number";var $l=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yn=class extends dn{InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};Yn.prototype.ValueTypeName="quaternion";Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends dn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=vs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends dn{};qn.prototype.ValueTypeName="vector";var Do=class{constructor(e="",t=-1,n=[],i=jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(by(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(dn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=yy(l);l=Qu(l,1,h),c=Qu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new $n(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let m=[],p=[];Ef(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let x=f[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new $n(".morphTargetInfluence["+_+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(qn,d+".position",f,"pos",i),n(Yn,d+".quaternion",f,"rot",i),n(qn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function vy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $n;case"vector":case"vector2":case"vector3":case"vector4":return qn;case"color":return zo;case"quaternion":return Yn;case"bool":case"boolean":return mi;case"string":return gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function by(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=vy(s.type);if(s.times===void 0){let t=[],n=[];Ef(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var hi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Yl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},My=new Yl,jn=class{constructor(e){this.manager=e!==void 0?e:My,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hn={},ql=class extends Error{constructor(e,t){super(e),this.response=t}},pr=class extends jn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=hi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hn[e]!==void 0){Hn[e].push({onLoad:t,onProgress:n,onError:i});return}Hn[e]=[],Hn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=Hn[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:A})=>{if(x)p.close();else{_+=A.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,v=h.length;T<v;T++){let C=h[T];C.onProgress&&C.onProgress(L)}p.enqueue(A),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new ql(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{hi.add(e,c);let h=Hn[e];delete Hn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Hn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var jl=class extends jn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=or("img");function l(){h(),hi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ko=class extends jn{constructor(e){super(e)}load(e,t,n,i){let r=new It,o=new jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Is=class extends lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Uo=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yl=new Ne,ef=new I,tf=new I,mr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kl=class extends mr{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oo=class extends Is{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},nf=new Ne,Qs=new I,vl=new I,Zl=class extends mr{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qs),vl.copy(n.position),vl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vl),n.updateMatrixWorld(),i.makeTranslation(-Qs.x,-Qs.y,-Qs.z),nf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nf)}},Fo=class extends Is{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jl=class extends mr{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _i=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bo=class extends jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return hi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),hi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});hi.add(e,l),r.manager.itemStart(e)}};var cc="\\[\\]\\.:\\/",wy=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Sy="[^"+cc.replace("\\.","")+"]",Ay=/((?:WC+[\/:])*)/.source.replace("WC",hc),Ey=/(WCOD+)?/.source.replace("WCOD",Sy),Ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Cy=new RegExp("^"+Ay+Ey+Ty+Ry+"$"),Py=["material","materials","bones","map"],Ql=class{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(e){let t=Cy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Py.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Ql;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rb=new Float32Array(1);var sf=new Ne,gr=class{constructor(e,t,n=0,i=1/0){this.ray=new Xn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,n=[]){return ec(e,this,n,t),n.sort(rf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ec(e[i],this,n,t);return n.sort(rf),n}};function rf(s,e){return s.distance-e.distance}function ec(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ec(r[o],e,t,!0)}}var _r=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"165"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="165");var Iy=new Set(["unavailable","unknown"]);function jt(s,e){var n;let t=(n=s==null?void 0:s.states)==null?void 0:n[e];return t?Iy.has(t.state)?{art:"weg",an:!1,attribute:t.attributes||{}}:{art:"ok",an:t.state==="on",attribute:t.attributes||{}}:{art:"fehlt",an:!1,attribute:{}}}var nt=(s,e)=>{var t,n,i;return String(e.name||((i=(n=(t=s==null?void 0:s.states)==null?void 0:t[e.entity])==null?void 0:n.attributes)==null?void 0:i.friendly_name)||e.entity)};function pn(s,e){var i,r;let t=(i=s==null?void 0:s.states)==null?void 0:i[e];if(!t)return"nicht vorhanden";try{if(s.formatEntityState)return String(s.formatEntityState(t))}catch{}if(t.state==="unavailable")return"nicht erreichbar";if(t.state==="unknown")return"unbekannt";let n=(r=t.attributes)==null?void 0:r.unit_of_measurement;return n?`${t.state} ${n}`:String(t.state)}function Tt(s,e,t){var o,a;let n=(o=s==null?void 0:s.states)==null?void 0:o[e],i=t?(a=n==null?void 0:n.attributes)==null?void 0:a[t]:n==null?void 0:n.state;if(i==null||i==="")return null;let r=Number(i);return Number.isFinite(r)?r:null}var Rt=s=>`${s.toFixed(1).replace(".",",")}\xB0`,Yo=class{constructor(e){let t=typeof e=="function"?null:[...new Set(e)];this._ids=t?()=>t:e,this._alt=null}geaendert(e){let t=this._ids(e).map(i=>{var r;return(r=e==null?void 0:e.states)==null?void 0:r[i]}),n=!this._alt||t.length!==this._alt.length||t.some((i,r)=>i!==this._alt[r]);return this._alt=t,n}};var Ly="#ffc979";function jo(s,e){let{an:t,attribute:n}=jt(s,e.entity),i=n.rgb_color,r=new pe(e.farbe||Ly);!e.farbe&&Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&r.setRGB(...i.map(a=>a/255),xt);let o=Number.isFinite(n.brightness)?Math.max(0,Math.min(1,n.brightness/255)):1;return{an:t,farbe:r,hell:o}}function Ny(){let s=document.createElement("canvas");s.width=64,s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(.3,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new Cs(s);return n.colorSpace=xt,n}var qo=class{constructor({viewer:e,config:t}){this._viewer=e,this._schalter=t.schalter.filter(n=>n.leuchten),this._textur=Ny(),this._lampen=[]}ids(){return this._schalter.map(e=>e.entity)}verbinde(e){this._loeseLampen(),this._gruppe=new Gt,e.gruppe.add(this._gruppe);for(let t of this._schalter){let n=t.objekte.map(a=>e.objekt(a)).filter(Boolean);if(!n.length)continue;let i=[];for(let a of n)a.traverse(l=>{if(!l.isMesh||Array.isArray(l.material))return;let c=e.eigenesMaterial(l);i.push({m:c,aus:c.emissive.clone(),grund:c.color.clone()})});let r=new hr({map:this._textur,depthWrite:!1,transparent:!0}),o=new Gt;for(let a of t.objekte)for(let l of e.punkte(a)){let c=new wo(r);c.position.copy(l),c.raycast=()=>{},o.add(c)}o.visible=!1,this._gruppe.add(o),this._lampen.push({s:t,materialien:i,schein:r,gruppe:o})}}aktualisiere(e){for(let{s:t,materialien:n,schein:i,gruppe:r}of this._lampen){let{an:o,farbe:a,hell:l}=jo(e,t);for(let{m:h,aus:u,grund:f}of n)h.emissive.copy(o?a:u),h.emissiveIntensity=o?.5+.5*l:1,h.color.copy(f).multiplyScalar(o?.25:1);i.color.copy(a),i.opacity=.35+.6*l;let c=(.7+.7*l)*(this._viewer.lichtfeld?.6:1);for(let h of r.children)h.scale.setScalar(c);r.visible=o}this._viewer.zeichne()}_loeseLampen(){var e;for(let{materialien:t,schein:n}of this._lampen){n.dispose();for(let{m:i}of t)i.dispose()}this._lampen=[],(e=this._gruppe)==null||e.removeFromParent()}loese(){this._loeseLampen(),this._textur.dispose()}};var Ui=.05,yr=3.73,zy=192,Tf=.35;function Zn(s){let e=s.map(i=>{let r=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();r.applyMatrix4(i.matrixWorld);let o=r.attributes.position;return r.dispose(),o}),t=new Float32Array(e.reduce((i,r)=>i+r.count*3,0)),n=0;for(let i of e)for(let r=0;r<i.count;r+=1)t[n++]=i.getX(r),t[n++]=i.getY(r),t[n++]=i.getZ(r);return t}function Dy(s,e,t){let n=[];for(let i=0;i+8<s.length;i+=9){let[r,o,a,l,c,h,u,f,d]=[s[i],s[i+1],s[i+2],s[i+3],s[i+4],s[i+5],s[i+6],s[i+7],s[i+8]];if(Math.min(o,c,f)>e.y-Ui||Math.max(o,c,f)<e.y-t||Math.min(r,l,u)>e.x+t||Math.max(r,l,u)<e.x-t||Math.min(a,h,d)>e.z+t||Math.max(a,h,d)<e.z-t)continue;let g=(_,m,p)=>(_-e.x)**2+(m-e.y)**2+(p-e.z)**2<Tf*Tf;g(r,o,a)&&g(l,c,h)&&g(u,f,d)||n.push(i/3,i/3+1,i/3+2)}return n}var Ko=class{constructor(e,t){this.spalten=Math.max(1,Math.ceil(Math.sqrt(t))),this.feld=Math.min(zy,Math.floor(2048/this.spalten));let n=this.spalten*this.feld;this._ziel=new Sn(n,n,{format:Kn,minFilter:gt,magFilter:gt,depthTexture:new As(n,n,di)}),this._ziel.scissorTest=!0,this.textur=this._ziel.depthTexture,this._ecken=Zn(e),this._material=new _t({colorWrite:!1,side:ot}),this._netz=new je(new ct,this._material),this._netz.frustumCulled=!1,this._szene=new Es,this._szene.add(this._netz),this._kamera=new yt,this._kamera.up.set(0,0,-1),this._fertig=new Set}backe(e,t){let n=t.filter(i=>i.kachel>=0&&!this._fertig.has(i.kachel));if(n.length){for(let i of n){let r=Dy(this._ecken,i.p,i.reichweite),o=new ct;o.setAttribute("position",new at(Float32Array.from(r.flatMap(h=>[this._ecken[h*3],this._ecken[h*3+1],this._ecken[h*3+2]])),3)),this._netz.geometry=o;let a=this._kamera;a.fov=Math.atan(ky(i.aussen))*360/Math.PI,a.near=Ui,a.far=i.reichweite,a.position.copy(i.p),a.lookAt(new I(i.p.x,i.p.y-1,i.p.z)),a.updateProjectionMatrix();let l=i.kachel%this.spalten*this.feld,c=Math.floor(i.kachel/this.spalten)*this.feld;this._ziel.viewport.set(l,c,this.feld,this.feld),this._ziel.scissor.set(l,c,this.feld,this.feld),e.setRenderTarget(this._ziel),e.render(this._szene,a),this._fertig.add(i.kachel),o.dispose()}e.setRenderTarget(null)}}vergiss(){this._fertig.clear()}loese(){this._ziel.depthTexture.dispose(),this._ziel.dispose(),this._material.dispose(),this._ecken=new Float32Array(0)}},ky=s=>s>.1?Math.min(yr,1.05*Math.sqrt(1-s*s)/s):yr;var If=256,vr=128,Rf=4,mn=32,Uy=4,Oi=32,Oy=.12;function Jn(s,e=If,t=s){let n=t.flat(2);if(!n.length)return null;let i=n.filter((d,g)=>g%2===0),r=n.filter((d,g)=>g%2===1),[o,a,l,c]=[i.reduce((d,g)=>Math.min(d,g))-.5,i.reduce((d,g)=>Math.max(d,g))+.5,r.reduce((d,g)=>Math.min(d,g))-.5,r.reduce((d,g)=>Math.max(d,g))+.5],[h,u]=[(a-o)/e,(c-l)/e],f=new Uint8Array(e*e);s.forEach((d,g)=>{for(let[_,m,p,y,x,A]of d){let L=(v,C,w)=>Math.max(0,Math.floor((v-C)/w)),T=(v,C,w)=>Math.min(e-1,Math.ceil((v-C)/w));for(let v=L(Math.min(m,y,A),l,u);v<=T(Math.max(m,y,A),l,u);v+=1)for(let C=L(Math.min(_,p,x),o,h);C<=T(Math.max(_,p,x),o,h);C+=1){let w=o+(C+.5)*h,M=l+(v+.5)*u,R=(p-_)*(M-m)-(y-m)*(w-_),z=(x-p)*(M-y)-(A-y)*(w-p),k=(_-x)*(M-A)-(m-A)*(w-x);(R>=0&&z>=0&&k>=0||R<=0&&z<=0&&k<=0)&&(f[v*e+C]=g+1)}}});for(let d=Math.round(Oy/Math.max(h,u));d>0;d-=1){let g=f.slice();for(let _=1;_<e-1;_+=1)for(let m=1;m<e-1;m+=1){let p=_*e+m;f[p]||(g[p]=f[p-1]||f[p+1]||f[p-e]||f[p+e])}f=g}return{feld:f,raster:e,x0:o,z0:l,bx:a-o,bz:c-l,nummer:(d,g)=>{let _=Math.floor((d-o)/h),m=Math.floor((g-l)/u);return _<0||m<0||_>=e||m>=e?0:f[m*e+_]}}}function Lf(s){let e=[];for(let n of s.map(i=>i.hoehe).sort((i,r)=>i-r)){let i=e[e.length-1];i&&n-i.oben<1?i.oben=n:e.length<Uy&&e.push({unten:n,oben:n})}let t=s.map(n=>n.dreiecke);for(let n of e)n.karte=Jn(s.map(i=>i.hoehe>=n.unten&&i.hoehe<=n.oben?i.dreiecke:[]),If,t);return e}function Cf(s){let e=new Uint8Array(mn*mn*Oi);if(!s.length)return{liste:e,x0:0,z0:0,bx:1,bz:1};let t=(l,c)=>s.map(h=>h.p[l]+c*h.radius).reduce((h,u)=>c<0?Math.min(h,u):Math.max(h,u)),[n,i]=[t("x",-1),t("z",-1)],[r,o]=[t("x",1)-n,t("z",1)-i],a=(l,c,h)=>Math.max(c-l,0,l-c-h);for(let l=0;l<mn;l+=1)for(let c=0;c<mn;c+=1){let h=(l*mn+c)*Oi,u=s.map((f,d)=>({nr:d,r:Math.hypot(a(f.p.x,n+c*r/mn,r/mn),a(f.p.z,i+l*o/mn,o/mn))/f.radius})).filter(f=>f.r<1);u.length>=Oi&&(u.sort((f,d)=>f.r-d.r).length=Oi-1),e[h]=u.length,u.forEach((f,d)=>{e[h+1+d]=f.nr})}return{liste:e,x0:n,z0:i,bx:r,bz:o}}var Pf=`
varying vec3 vLichtP;
varying vec3 vLichtN;
`,Fy=`
uniform highp sampler2D lichtRaeume;
uniform highp sampler2D lichtLampen;
uniform highp sampler2D lichtListe;
uniform vec4 lichtFeld;
uniform vec4 lichtKacheln;
uniform int lichtAnzahl;
uniform vec4 lichtUnten; // je Geschoss: ab hier
uniform vec4 lichtOben;  // je Geschoss: h\xF6chster Boden
uniform int lichtStufen;
uniform highp sampler2D lichtSchatten;
uniform vec3 lichtFelder; // Spalten, Bildpunkte je Feld, an
uniform float schneeMenge;
uniform vec4 schneeFeld;
uniform highp sampler2D schneeHoehen;
float schneeKorn(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float schneeFleck(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(schneeKorn(i), schneeKorn(i + vec2(1.0, 0.0)), f.x), mix(schneeKorn(i + vec2(0.0, 1.0)), schneeKorn(i + vec2(1.0)), f.x), f.y);
}
// Schnee liegt auf allem, was nach oben zeigt und \xFCber sich nichts mehr hat
float schneeAuf(vec3 p, vec3 n) {
  vec2 uv = (p.xz - schneeFeld.xy) / schneeFeld.zw;
  ivec2 groesse = textureSize(schneeHoehen, 0);
  float hoechste = texelFetch(schneeHoehen, clamp(ivec2(uv * vec2(groesse)), ivec2(0), groesse - 1), 0).r;
  return smoothstep(0.5, 0.8, n.y) * step(hoechste - 0.45, p.y) * smoothstep(0.0, 0.35, schneeMenge * 1.35 - schneeFleck(p.xz * 1.3));
}
// 0 = im Schatten, 1 = frei. Gemittelt \xFCber 3 x 3 Bildpunkte, das macht den Rand weich
float schatten(vec3 v, vec3 n, float cosAussen, float weit, float feld) {
  float t = cosAussen > 0.1 ? min(${yr}, 1.05 * sqrt(1.0 - cosAussen * cosAussen) / cosAussen) : ${yr};
  float punkt = 2.0 * max(-v.y, 0.0) * t / lichtFelder.y;
  v += n * (0.02 + 1.5 * punkt);
  float d = -v.y;
  if (d <= ${Ui}) return 1.0;
  vec2 uv = vec2(v.x, -v.z) / (d * t);
  float rand = max(abs(uv.x), abs(uv.y));
  if (rand >= 0.98) return 1.0;
  float soll = 0.5 + 0.5 * ((weit + ${Ui}) - 2.0 * weit * ${Ui} / (d - 0.02)) / (weit - ${Ui});
  vec2 q = (uv * 0.5 + 0.5) * lichtFelder.y;
  ivec2 mitte = ivec2(q);
  vec2 f = fract(q);
  ivec2 ecke = ivec2(mod(feld, lichtFelder.x), floor(feld / lichtFelder.x)) * int(lichtFelder.y);
  int letzter = int(lichtFelder.y) - 1;
  float summe = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    float gx = i == 0 ? 1.0 : (i < 0 ? 1.0 - f.x : f.x);
    float gy = j == 0 ? 1.0 : (j < 0 ? 1.0 - f.y : f.y);
    summe += gx * gy * step(soll, texelFetch(lichtSchatten, ecke + clamp(mitte + ivec2(i, j), 0, letzter), 0).r);
  }
  return mix(summe / 4.0, 1.0, smoothstep(0.85, 0.98, rand) * step(cosAussen, 0.1));
}
vec3 lampenlicht(vec3 p, vec3 n) {
  if (lichtAnzahl == 0) return vec3(0.0);
  vec2 k = (p.xz - lichtKacheln.xy) / lichtKacheln.zw;
  ivec2 kachel = ivec2(clamp(k, 0.0, 0.9999) * ${mn}.0);
  int anzahl = k == clamp(k, 0.0, 1.0) ? int(texelFetch(lichtListe, ivec2(kachel.x * ${Oi}, kachel.y), 0).r * 255.0 + 0.5) : 0;
  float raum = 0.0;
  int stufe = 0;
  for (int g = 1; g < lichtStufen; g++) if (p.y + n.y * 0.1 > lichtUnten[g] - 0.15) stufe = g;
  if (lichtFeld.z > 0.0) {
    vec2 uv = (p.xz + n.xz * 0.1 - lichtFeld.xy) / lichtFeld.zw;
    if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) raum = floor(texture2D(lichtRaeume, vec2(uv.x, (uv.y + float(stufe)) / float(lichtStufen))).r * 255.0 + 0.5);
  }
  // Streulicht im Raum, aber nicht oben auf den Wandkronen
  vec3 summe = raum > 0.5 && (n.y < 0.3 || p.y < lichtOben[stufe] + 1.9) ? texelFetch(lichtLampen, ivec2(int(raum), 3), 0).rgb : vec3(0.0);
  for (int n1 = 1; n1 <= anzahl; n1++) {
    int i = int(texelFetch(lichtListe, ivec2(kachel.x * ${Oi} + n1, kachel.y), 0).r * 255.0 + 0.5);
    vec4 form = texelFetch(lichtLampen, ivec2(i, 2), 0);
    if (abs(form.y - raum) > 0.5) continue;
    vec4 ort = texelFetch(lichtLampen, ivec2(i, 0), 0);
    vec3 weg = ort.xyz - p;
    float d2 = dot(weg, weg);
    float anteil = d2 / (ort.w * ort.w);
    float rest = 1.0 - anteil * anteil;
    if (rest <= 0.0) continue;
    vec4 farbe = texelFetch(lichtLampen, ivec2(i, 1), 0);
    weg *= inversesqrt(max(d2, 1e-4));
    float kegel = smoothstep(farbe.w, form.x, weg.y * form.z);
    float hell = rest * rest * max(dot(n, weg), 0.0) * kegel / (0.35 + 0.3 * d2);
    if (hell <= 0.0) continue;
    if (form.w >= 0.0 && lichtFelder.z > 0.0) hell *= schatten(p - ort.xyz, n, farbe.w, ort.w, form.w);
    summe += farbe.rgb * hell;
  }
  return summe / (1.0 + 0.3 * max(summe.r, max(summe.g, summe.b)));
}
`,Zo=class{constructor(){this._daten=new Float32Array(vr*Rf*4),this._lampen=new Ln(this._daten,vr,Rf,on,rn),this._raeume=this._leer(),this._liste=new Ln(Cf([]).liste,mn*Oi,mn,Kn,un),this._liste.needsUpdate=!0,this.uniforms={lichtRaeume:{value:this._raeume},lichtLampen:{value:this._lampen},lichtListe:{value:this._liste},lichtFeld:{value:new $e},lichtKacheln:{value:new $e(0,0,1,1)},lichtAnzahl:{value:0},lichtUnten:{value:new $e},lichtOben:{value:new $e},lichtStufen:{value:1}},Object.assign(this.uniforms,{lichtSchatten:{value:this._raeume},lichtFelder:{value:new I(1,1,0)}}),Object.assign(this.uniforms,{schneeMenge:{value:0},schneeFeld:{value:new $e(0,0,1,1)},schneeHoehen:{value:this._raeume}}),this._an=[],this._lampen.needsUpdate=!0}_leer(){let e=new Ln(new Uint8Array(1),1,1,Kn,un);return e.needsUpdate=!0,e}haenge(e){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uniforms),t.vertexShader=Pf+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vLichtP = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vLichtN = mat3(modelMatrix) * objectNormal;`),t.fragmentShader=Pf+t.fragmentShader.replace("void main() {",`${Fy}
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 lichtN = normalize(vLichtN);
        #ifdef DOUBLE_SIDED
          lichtN *= faceDirection;
        #endif
        if (schneeMenge > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.35, 1.39, 1.45), schneeAuf(vLichtP, lichtN));
        totalEmissiveRadiance += diffuseColor.rgb * lampenlicht(vLichtP, lichtN);`)},e.customProgramCacheKey=()=>"lichtfeld",e}setzeRaeume(e){var n;this._raeume.dispose();let t=(n=e[0])==null?void 0:n.karte;if(this.uniforms.lichtStufen.value=Math.max(1,e.length),this.uniforms.lichtUnten.value.fromArray([0,1,2,3].map(i=>{var r,o;return(o=(r=e[i])==null?void 0:r.unten)!=null?o:0})),this.uniforms.lichtOben.value.fromArray([0,1,2,3].map(i=>{var r,o;return(o=(r=e[i])==null?void 0:r.oben)!=null?o:0})),t){let i=new Uint8Array(t.feld.length*e.length);e.forEach((r,o)=>i.set(r.karte.feld,o*t.feld.length)),this._raeume=new Ln(i,t.raster,t.raster*e.length,Kn,un),this._raeume.minFilter=gt,this._raeume.magFilter=gt,this._raeume.unpackAlignment=1,this._raeume.needsUpdate=!0,this.uniforms.lichtFeld.value.set(t.x0,t.z0,t.bx,t.bz)}else this._raeume=this._leer(),this.uniforms.lichtFeld.value.set(0,0,0,0);this.uniforms.lichtRaeume.value=this._raeume}setzeSchatten(e,t){var i;(i=this._schatten)==null||i.loese(),this._schatten=t?new Ko(e,t):null;let n=this._schatten;this.uniforms.lichtSchatten.value=n?n.textur:this._raeume,this.uniforms.lichtFelder.value.set((n==null?void 0:n.spalten)||1,(n==null?void 0:n.feld)||1,n?1:0)}setzeSchnee(e,t){var n;this.uniforms.schneeMenge.value=e,e&&t&&t!==this._schneekarte&&((n=this._schnee)==null||n.dispose(),this._schneekarte=t,this._schnee=new Ln(t.feld,t.n,t.n,Kn,rn),this._schnee.needsUpdate=!0,this.uniforms.schneeHoehen.value=this._schnee,this.uniforms.schneeFeld.value.set(t.x0,t.z0,t.bx,t.bz))}backe(e){var t;(t=this._schatten)==null||t.backe(e,this._an)}vergissSchatten(){var e;(e=this._schatten)==null||e.vergiss()}setzeLampen(e,t=[]){let n=e.slice(0,vr);this._an=n;let i=this._daten.fill(0),r=(a,l,...c)=>i.set(c,(l*vr+a)*4);n.forEach((a,l)=>{r(l,0,a.p.x,a.p.y,a.p.z,a.reichweite),r(l,1,a.farbe.r*a.staerke,a.farbe.g*a.staerke,a.farbe.b*a.staerke,a.aussen),r(l,2,a.innen,a.raum,a.richtung,a.kachel)});for(let a of[...n,...t])a.raum&&["r","g","b"].forEach((l,c)=>{i[(3*vr+a.raum)*4+c]+=a.farbe[l]*a.streu});this._lampen.needsUpdate=!0;let o=Cf(n);this._liste.image.data.set(o.liste),this._liste.needsUpdate=!0,this.uniforms.lichtKacheln.value.set(o.x0,o.z0,o.bx,o.bz),this.uniforms.lichtAnzahl.value=n.length+t.length}loese(){var e,t;this._raeume.dispose(),this._lampen.dispose(),this._liste.dispose(),(e=this._schnee)==null||e.dispose(),(t=this._schatten)==null||t.loese(),this._schatten=null}};var Nf=100,By=6,uc=.75,Hy=()=>new fn({transparent:!0,depthWrite:!1,side:ot,blending:ro,uniforms:{farbe:{value:new pe}},vertexShader:`varying float vH; varying vec3 vN; varying vec3 vB;
    void main() { vH = uv.y; vec4 q = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vB = -q.xyz; gl_Position = projectionMatrix * q; }`,fragmentShader:`uniform vec3 farbe; varying float vH; varying vec3 vN; varying vec3 vB;
    void main() { float rand = abs(dot(normalize(vN), normalize(vB))); gl_FragColor = vec4(farbe * vH * vH * rand * rand, 1.0);
    #include <colorspace_fragment>
    }`}),zf=s=>Math.cos(s*Math.PI/180);function Qn(s){let e=[],t=0,n=-1/0,[i,r,o,a,l,c]=Array.from({length:6},()=>new I);return s.updateWorldMatrix(!0,!0),s.traverse(h=>{if(!h.isMesh)return;let u=h.geometry.attributes.position,f=h.geometry.index;for(let d=0;d+2<(f?f.count:u.count);d+=3){[i,r,o].forEach((_,m)=>_.fromBufferAttribute(u,f?f.getX(d+m):d+m).applyMatrix4(h.matrixWorld)),c.crossVectors(a.subVectors(r,i),l.subVectors(o,i));let g=c.length()/2;c.normalize(),c.y>.9&&(t+=g,e.push([i.x,i.z,r.x,r.z,o.x,o.z]),n=Math.max(n,i.y))}}),{dreiecke:e,groesse:t,hoehe:n}}var fc=s=>Math.round(Math.max(0,Math.min(1,(s+6)/14))*20)/20;function Vy(s){var n,i;let e=(n=s==null?void 0:s.states)==null?void 0:n["sun.sun"];if(!e||!["above_horizon","below_horizon"].includes(e.state))return 1;let t=(i=e.attributes)==null?void 0:i.elevation;return Number.isFinite(t)?fc(t):e.state==="above_horizon"?1:0}var Jo=class{constructor({viewer:e,config:t}){var n;this._viewer=e,this._config=t,this._feld=e.lichtfeld,this._schalter=t.schalter.filter(i=>i.leuchten&&i.licht),this._raeume=[...new Set([...Object.values(((n=t.waerme)==null?void 0:n.etagen)||{}).flat().map(i=>i.boden),...t.licht.raeume])],this._lampen=[],this._innen=[],this._schein=[]}ids(){return["sun.sun",...this._feld?this._schalter.map(e=>e.entity):[]]}verbinde(e,t){if(this._lampen=[],this._innen=[],this._schein=[],!this._feld)return;let n=this._raeume.map(h=>e.objekt(h)).filter(Boolean).map(Qn).filter(h=>h.dreiecke.length),i=t===this._config.uebersicht,r=Lf(i?n:n.map(h=>({...h,hoehe:n.reduce((u,f)=>Math.max(u,f.hoehe),-100)})));this._feld.setzeRaeume(r);let o=h=>{for(let u=r.length-1;u>=0;u-=1)if(u===0||h.y>r[u].unten-.1)return!i||h.y>r[u].unten-.1&&h.y<r[u].oben+4?r[u].karte.nummer(h.x,h.z):0;return 0},{schatten:a}=this._config.licht,l=0,c=[];for(let h of this._schalter){let u=h.objekte.flatMap(m=>e.punkte(m)),{form:f,reichweite:d,oeffnung:g,staerke:_}=h.licht;for(let m of u){let p=o(m),y=f==="kegel"||f==="pendel",x=f==="linie",A=(T,v)=>({s:h,p:m,raum:p,reichweite:d,richtung:v,radius:y?d*Math.sin(T*Math.PI/360):d,staerke:_*(y?2.5:x?1.6/Math.sqrt(u.length):1),aussen:y?zf(T/2):-2,innen:y?zf(T/4):-1.5,kachel:v>0&&a?l++:-1,streu:p?.5*_/(Math.max(4,n[p-1].groesse)*(x?u.length:1)):0});if(i&&p){this._innen.push({s:h,raum:p,streu:By*.5*_/(Math.max(4,n[p-1].groesse)*(x?u.length:1))});continue}if(this._lampen.push(A(g,1)),f!=="pendel")continue;let L=A(Nf,-1);this._lampen.push({...L,streu:L.streu*3}),c.push({s:h,p:m,grad:g,richtung:1},{s:h,p:m,grad:Nf*.7,richtung:-1})}}this._feld.setzeSchatten(l?this._werfer(e):[],l),this._zeigeSchein(e,c)}_werfer(e){var i;let t=new Set,n=[...this._config.schalter.filter(r=>r.leuchten).flatMap(r=>r.objekte),...[...this._config.rolllaeden,...this._config.tore].map(r=>r.objekt)];for(let r of n)(i=e.objekt(r))==null||i.traverse(o=>t.add(o));return e.netze.filter(r=>!t.has(r)&&!Array.isArray(r.material)&&!r.material.transparent)}_zeigeSchein(e,t){this._schein=t.map(({s:n,p:i,grad:r,richtung:o})=>{let a=Math.tan(r*Math.PI/360)*uc,l=new je(new Lo(.06,a+.06,uc,32,1,!0),Hy());return l.position.set(i.x,i.y-o*uc/2,i.z),o<0&&(l.rotation.x=Math.PI),l.raycast=()=>{},l.visible=!1,e.gruppe.add(l),{s:n,netz:l}})}aktualisiere(e){let{tag:t,nacht:n}=this._config.licht;this._viewer.sonneLaeuft||this._viewer.setzeUmgebung(n+(t-n)*Vy(e));let i=r=>r.map(o=>({...o,...jo(e,o.s)})).filter(o=>o.an).map(o=>({...o,staerke:o.staerke*(.25+.75*o.hell),streu:o.streu*o.hell}));this._feld&&this._feld.setzeLampen(i(this._lampen),i(this._innen));for(let{s:r,netz:o}of this._schein){let{an:a,farbe:l,hell:c}=jo(e,r);o.visible=a,o.material.uniforms.farbe.value.copy(l).multiplyScalar(.5*(.3+.7*c))}this._viewer.zeichne()}loese(){this._lampen=[],this._innen=[],this._schein=[]}};var Gy=[1.55,1.8],Wy=.2;function Xy(s,e,t){let n=[];for(let[i,r]of[[0,3],[3,6],[6,0]]){let o=s[e+i+1]-t,a=s[e+r+1]-t;if(o<0==a<0)continue;let l=o/(o-a);n.push(s[e+i]+l*(s[e+r]-s[e+i]),s[e+i+2]+l*(s[e+r+2]-s[e+i+2]))}return n.length===4?n:null}function Df(s,e){let[t,n,i,r,o]=[1/0,-1/0,1/0,-1/0,0],a=0,l=0;for(let v of e)for(let C=0;C<v.length;C+=3)t=Math.min(t,v[C]),n=Math.max(n,v[C]),i=Math.min(i,v[C+2]),r=Math.max(r,v[C+2]),a+=v[C+1],l+=1;if(!l)return null;o=a/l;let c=Math.max(.1,Math.max(n-t,r-i)/236);t-=2*c,i-=2*c;let h=Math.ceil((n-t)/c)+2,u=Math.ceil((r-i)/c)+2,f=v=>Math.floor((v-t)/c),d=v=>Math.floor((v-i)/c),g=new Uint8Array(h*u);e.forEach((v,C)=>{for(let w=0;w+8<v.length;w+=9){let[M,R,z,k,B,q]=[v[w],v[w+2],v[w+3],v[w+5],v[w+6],v[w+8]],F=(z-M)*(q-R)-(B-M)*(k-R);if(F)for(let K=d(Math.min(R,k,q));K<=d(Math.max(R,k,q));K+=1)for(let X=f(Math.min(M,z,B));X<=f(Math.max(M,z,B));X+=1){let ae=t+(X+.5)*c-M,he=i+(K+.5)*c-R,fe=(ae*(q-R)-(B-M)*he)/F,Ue=((z-M)*he-ae*(k-R))/F;fe>=-1e-6&&Ue>=-1e-6&&fe+Ue<=1+1e-6&&(g[K*h+X]=C+1)}}});let _=new Uint8Array(h*u),m=Math.round(Wy/c),p=(v,C)=>{let w=f(v),M=d(C);for(let R=-m;R<=m;R+=1)for(let z=-m;z<=m;z+=1)z*z+R*R>m*m+.5||w+z<0||w+z>=h||M+R<0||M+R>=u||(_[(M+R)*h+w+z]=1)};for(let v of Gy)for(let C=0;C+8<s.length;C+=9){let w=Xy(s,C,o+v);if(!w)continue;let M=Math.min(4e3,Math.ceil(Math.hypot(w[2]-w[0],w[3]-w[1])/(c*.5)));for(let R=0;R<=M;R+=1)p(w[0]+(w[2]-w[0])*R/(M||1),w[1]+(w[3]-w[1])*R/(M||1))}let y=new Int32Array(h*u).fill(-1),x=[];for(let v=0;v<y.length;v+=1)g[v]&&!_[v]&&(y[v]=v,x.push(v));for(;x.length;){let v=[];for(let C of x)for(let w of[C-1,C+1,C-h,C+h])g[w]===g[C]&&y[w]<0&&(y[w]=y[C],v.push(w));x=v}let A=(v,C)=>{let w=f(v),M=d(C);return w<0||w>=h||M<0||M>=u?-1:M*h+w},L=(v,C,w)=>{let M=-1,R=1/0;for(let z=0;z<y.length;z+=1){if(y[z]!==z||g[z]!==w+1)continue;let k=(t+(z%h+.5)*c-v)**2+(i+(Math.floor(z/h)+.5)*c-C)**2;k<R&&(R=k,M=z)}return M};return{nx:h,nz:u,zelle:c,raum:g,wege:(v,C,w)=>{let M=new Float32Array(h*u).fill(1/0),R=L(v,C,w);if(R<0)return M;M[R]=0;let z=[[R]];for(let k=0;k<z.length;k+=1)for(let B of z[k]||[]){if(Math.floor(M[B]*2)!==k)continue;let q=B%h;for(let F=-1;F<=1;F+=1)for(let K=-1;K<=1;K+=1){if(!K&&!F||q+K<0||q+K>=h)continue;let X=B+F*h+K;if(X<0||X>=_.length||_[X]||K&&F&&(_[B+K]||_[B+F*h]))continue;let ae=M[B]+(K&&F?Math.SQRT2:1);if(ae>=M[X]-1e-4)continue;M[X]=ae;let he=Math.floor(ae*2);(z[he]||(z[he]=[])).push(X)}}for(let k=0;k<M.length;k+=1)M[k]*=c;return M},start:L,bei:(v,C,w)=>{let M=A(v,C);if(M<0)return-1;if(g[M]===w+1)return y[M];for(let R of[M-1,M+1,M-h,M+h,M-h-1,M-h+1,M+h-1,M+h+1])if(g[R]===w+1)return y[R];return-1}}}var Y=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},Ye=(s,e,t)=>{let n=Y("button",s,e);return n.type="button",n.addEventListener("click",t),n},En=(s,e,t,n)=>{let i=Ye(s,void 0,n);return i.append(e,Y("span","",t)),i.setAttribute("aria-label",t),i.title=t,i},Nn=()=>{var s;return!!((s=window.matchMedia)!=null&&s.call(window,"(prefers-reduced-motion: reduce)").matches)};var kf=["pointerdown","pointerup","pointercancel","change"],ht=(s,e,t)=>{let n=t?Ye("zeile",void 0,t):Y("div","zeile");return n.append(Y("span","",s),Y("span",e?"":"leerwert",e||"noch nicht eingetragen")),n},ea=(s,e,{an:t,weg:n=!1,info:i,schalten:r})=>{let o=Y("div","zeile schaltzeile"),a=Ye("dazu",void 0,i);a.append(Y("span","",s),Y("small","",e));let l=Ye("wippe",void 0,r);return l.setAttribute("role","switch"),l.setAttribute("aria-checked",String(t)),l.setAttribute("aria-label",s),l.disabled=n,o.append(a,l),o},Qo=class{constructor(e){this._el=e,this._seiten=new Map,this.offen=null,this._taste=t=>{t.key==="Escape"&&(t.stopPropagation(),this.schliesse())},e.addEventListener("keydown",this._taste),this._zieht=t=>{var n;this._regler=t.type==="pointerdown"&&((n=t.target)==null?void 0:n.type)==="range"};for(let t of kf)e.addEventListener(t,this._zieht)}melde(e,t,{beimSchliessen:n}={}){this._seiten.set(e,{fn:t,beimSchliessen:n})}zeigt(e,t=""){var n;return((n=this.offen)==null?void 0:n.art)===e&&this.offen.id===t}oeffne(e,t="",{links:n=!1}={}){var i,r,o;if(this.zeigt(e,t)){this.schliesse();return}this.offen&&this.offen.art!==e&&((r=(i=this._seiten.get(this.offen.art))==null?void 0:i.beimSchliessen)==null||r.call(i,this.offen.id)),this.offen={art:e,id:t},this._regler=!1,this._el.replaceChildren(),this._sig="",this._el.classList.toggle("links",n),this._el.parentNode.dataset.blatt=n?"links":"rechts",this.aktualisiere(),this._el.scrollTop=0,(o=this._el.querySelector(".zu"))==null||o.focus({preventScroll:!0})}schliesse(){var t,n;let e=this.offen;this.offen=null,this._sig="",this._el.hidden=!0,this._el.replaceChildren(),delete this._el.parentNode.dataset.blatt,e&&((n=(t=this._seiten.get(e.art))==null?void 0:t.beimSchliessen)==null||n.call(t,e.id))}aktualisiere(){var h,u;if(!this.offen||this._regler||this._el.querySelector("textarea"))return;let e=(h=this._seiten.get(this.offen.art))==null?void 0:h.fn(this.offen.id);if(!e){this.schliesse();return}let t=Y("div","kopf"),n=Y("div");n.append(Y("h2","",e.titel),Y("small","",e.unter));let i=Ye("zu","\xD7",()=>this.schliesse());i.setAttribute("aria-label","Schlie\xDFen"),t.append(n,i);let r=[t,...e.inhalt],o=r.map(f=>f.outerHTML).join("");if(o===this._sig)return;this._sig=o;let a=()=>[...this._el.querySelectorAll("button, a, input")],l=a().indexOf(this._el.getRootNode().activeElement),c=this._el.scrollTop;this._el.replaceChildren(...r),this._el.setAttribute("aria-label",e.titel),this._el.hidden=!1,this._el.scrollTop=c,l>=0&&((u=a()[l])==null||u.focus({preventScroll:!0}))}loese(){this._el.removeEventListener("keydown",this._taste);for(let e of kf)this._el.removeEventListener(e,this._zieht);this.offen=null,this._el.hidden=!0,this._el.replaceChildren()}};var dc="http://www.w3.org/2000/svg",$y={sonne:"M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4",waerme:"M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0zM12 9v7",geraete:"M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM8 7.5h3",warnung:"M12 4l9 16H3zM12 10v4M12 17v.5",wasser:"M12 3.5C9 7.5 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15 7.5 12 3.5zM9.5 15a2.5 2.5 0 0 0 2 2.3",feuer:"M12 3c1 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1 2 1.5 2C10.5 8.5 10.5 6 12 3z",strom:"M13 3L5 13.5h6L10.5 21 19 10.5h-6z",wolke:"M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 11.5 3.3 3.3 0 0 0 7 18z",regen:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM8.5 17l-1 3M12.5 17l-1 3M16.5 17l-1 3",schnee:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM8 18v.01M12 18v.01M16 18v.01M10 21v.01M14 21v.01",blitz:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM12.5 14.5L10 18h3l-1.5 3.5",nebel:"M4 8h13M7 12h13M4 16h13M9 20h8",mond:"M19.5 14.5A8 8 0 0 1 9.5 4.5 8 8 0 1 0 19.5 14.5z",teils:"M8 19h9a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 8.2 13 3 3 0 0 0 8 19zM5.3 12.3a4 4 0 0 1 6-4.6M8.5 3v1.5M3 8.5h1.5M4.6 4.6l1 1M12.5 4.6l-1 1",wind:"M3 9h11a2.5 2.5 0 1 0-2.4-3.2M3 13h15.5a2.5 2.5 0 1 1-2.4 3.2M3 17h8",spiel:"M8 5l11 7-11 7z",halt:"M8 5v14M16 5v14"};function Uf(s,e,t){let n=document.createElementNS(dc,"svg");n.setAttribute("viewBox",s),n.setAttribute("class",t),n.setAttribute("aria-hidden","true");let i=document.createElementNS(dc,"path");return i.setAttribute("d",e),n.append(i),n}var Dt=s=>Uf("0 0 24 24",$y[s],"zeichen");function Of(s,e,t){let n=Uf("0 0 28 28","M14 3L24 11V25H4V11Z","hauszeichen"),i=(h,u)=>{let f=document.createElementNS(dc,"path");f.setAttribute("d",h),u&&f.setAttribute("class",u),n.append(f)};if(t===null)return i("M11.5 25V17.5H16.5V25"),n;let r=e?25-14*(e/(s+e+.4)):25,o=s>1?11+(r-11)*(.4/(s-.6)):r,a=(h,u)=>`M4 ${h.toFixed(1)}H24V${u.toFixed(1)}H4Z`,l=(r-o)/Math.max(1,s-1),c=(25-r)/Math.max(1,e);return i(t===0?`M14 3L24 11V${o.toFixed(1)}H4V11Z`:t<s?a(o+(t-1)*l,o+t*l):a(r+(t-s)*c,r+(t-s+1)*c),"voll"),e&&i(`M1 ${r.toFixed(1)}H27`),n}var zs=[[0,[49,84,178]],[.25,[56,163,214]],[.5,[82,184,112]],[.75,[245,196,66]],[1,[217,68,54]]],kt=64,Yy=[125,130,138];function qy(s){let e=Math.max(0,Math.min(1,s));for(let t=1;t<zs.length;t+=1){let[n,i]=zs[t-1],[r,o]=zs[t];if(e<=r)return i.map((a,l)=>Math.round(a+(o[l]-a)*(e-n)/(r-n)))}return zs[zs.length-1][1]}var Ff=s=>1/(s+.35);function jy(s,e,t){let n=0,i=0;for(let r of s){let o=Ff((e-r.x)**2+(t-r.z)**2);n+=o,i+=o*r.v}return i/n}function Fi(s){let e=[],[t,n,i,r,o,a]=Array.from({length:6},()=>new I);if(s.updateWorldMatrix(!0,!0),s.traverse(m=>{if(!m.isMesh)return;let p=m.geometry.attributes.position,y=m.geometry.index,x=y?y.count:p.count;for(let A=0;A+2<x;A+=3)if([t,n,i].forEach((L,T)=>L.fromBufferAttribute(p,y?y.getX(A+T):A+T).applyMatrix4(m.matrixWorld)),a.crossVectors(r.subVectors(n,t),o.subVectors(i,t)).normalize(),a.y>.9)for(let L of[t,n,i])e.push(L.x,L.y+.03,L.z)}),!e.length)return null;let[l,c,h,u]=[1/0,-1/0,1/0,-1/0];for(let m=0;m<e.length;m+=3)l=Math.min(l,e[m]),c=Math.max(c,e[m]),h=Math.min(h,e[m+2]),u=Math.max(u,e[m+2]);let[f,d]=[c-l||1,u-h||1],g=[];for(let m=0;m<e.length;m+=3)g.push((e[m]-l)/f,(e[m+2]-h)/d);let _=new ct;return _.setAttribute("position",new St(e,3)),_.setAttribute("uv",new St(g,2)),{geo:_,pos:e,x0:l,z0:h,bx:f,bz:d}}var ta=class{constructor(e){this._b=e,this._w=e.config.waerme,this._netze=[],this._raeume=[],this._knopf=En("waerme",Dt("waerme"),"W\xE4rme",()=>e.setzeModus(e.modus==="waerme"?"normal":"waerme")),this._fuehler=Ye("fuehler","",()=>e.blatt.oeffne("fuehler")),this._legende=Y("div","legende");let t=Y("div","skala"),n=Y("div","balken");n.style.background=`linear-gradient(90deg, ${zs.map(([i,r])=>`rgb(${r.join(",")}) ${i*100}%`).join(", ")})`,t.append(Y("span","",`${this._w.min}\xB0`),n,Y("span","",`${this._w.max}\xB0`)),this._text=Y("div"),this._legende.append(t,this._text);for(let i of[this._knopf,this._fuehler,this._legende])i.hidden=!0;e.leiste.append(this._knopf),e.unten.append(this._legende,this._fuehler),e.blatt.melde("fuehler",()=>this._seite())}ids(){return Object.values(this._w.etagen).flat().flatMap(e=>e.punkte.map(t=>t.entity))}verbinde(e,t){this._modell=e,this._etage=t,this._raeume=this._w.etagen[t]||[],this._netze=null}aktualisiere(e){var n;this._hass=e;let t=this._b.waermeAktiv();if(this._knopf.hidden=!this._raeume.length,this._knopf.setAttribute("aria-pressed",String(t)),this._fuehler.hidden=!t,this._legende.hidden=!t,!t){if(this._b.schilder.setze("waerme",[]),this._b.blatt.zeigt("fuehler")&&this._b.blatt.schliesse(),(n=this._netze)!=null&&n.some(i=>i.netz.visible)){for(let i of this._netze)i.netz.visible=!1;this._b.viewer.zeichne()}return}this._male(),this._schilder(),this._b.blatt.aktualisiere()}_baue(){this._netze=[];for(let t of this._raeume){let n=this._modell.objekt(t.boden),i=n&&Fi(n);if(!i)continue;let r=Y("canvas");r.width=kt,r.height=kt;let o=new Cs(r);o.flipY=!1,o.colorSpace=xt;let a=new je(i.geo,new _t({map:o,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1,side:ot}));a.renderOrder=4,a.raycast=()=>{},this._modell.gruppe.add(a),this._netze.push({raum:t,netz:a,textur:o,cv:r,...i})}let e=this._netze.length?Df(Zn(this._modell.netze),this._netze.map(t=>t.pos)):null;this._quellen=this._netze.flatMap((t,n)=>t.raum.punkte.map(i=>({p:i,wege:e.wege(i.x,i.z,n)}))),this._netze.forEach((t,n)=>{t.zellen=new Int32Array(kt*kt);for(let i=0;i<kt;i+=1)for(let r=0;r<kt;r+=1)t.zellen[i*kt+r]=e.bei(t.x0+t.bx*(r+.5)/kt,t.z0+t.bz*(i+.5)/kt,n)})}_male(){this._netze||(this._baue(),this._sig=null);let e=a=>Tt(this._hass,a.entity,a.attribute),t=this._quellen.map(a=>({wege:a.wege,v:e(a.p)})).filter(a=>a.v!==null),n=this._quellen.map(a=>`${a.p.entity}:${e(a.p)}`).join("|"),i=[];for(let a of this._netze){let l=a.raum.punkte.map(c=>({...c,v:e(c)})).filter(c=>c.v!==null);l.length&&i.push([a.raum.name,l.reduce((c,h)=>c+h.v,0)/l.length]),a.netz.visible=!0,n!==this._sig&&this._faerbe(a,l,t)}this._sig=n,i.sort((a,l)=>l[1]-a[1]);let r=i[0],o=i[i.length-1];this._text.textContent=r?i.length===1?`${r[0]} ${Rt(r[1])}`:`W\xE4rmster: ${r[0]} ${Rt(r[1])} | K\xE4ltester: ${o[0]} ${Rt(o[1])}`:"Keine Messwerte",this._b.viewer.zeichne()}_faerbe(e,t,n){let i=e.cv.getContext("2d").createImageData(kt,kt),r=!1;for(let o=0;o<kt;o+=1)for(let a=0;a<kt;a+=1){let l=e.zellen[o*kt+a],c=0,h=0;if(l>=0)for(let f of n){let d=Ff(f.wege[l]**2);c+=d,h+=d*f.v}let u=c>0?h/c:t.length?jy(t,e.x0+e.bx*(a+.5)/kt,e.z0+e.bz*(o+.5)/kt):null;u!==null&&(r=!0),i.data.set([...u===null?Yy:qy((u-this._w.min)/(this._w.max-this._w.min)),255],(o*kt+a)*4)}e.cv.getContext("2d").putImageData(i,0,0),e.netz.material.opacity=r?.9:.55,e.textur.needsUpdate=!0}_schilder(){var i;let e=((i=this._hass)==null?void 0:i.states)||{},t=0,n=this._raeume.flatMap(r=>r.punkte.map(o=>({r,p:o})));this._b.schilder.setze("waerme",n.map(({r,p:o},a)=>{let l=Tt(this._hass,o.entity,o.attribute),c=!!e[o.entity];return l!==null&&(t+=1),{id:`${this._etage}|${o.entity}|${a}`,p:new I(o.x,this._w.hoehe,o.z),text:l!==null?Rt(l):c?"\u2013":"fehlt",klasse:`grad${l!==null?"":c?" weg":" fehlt"}`,titel:`${r.name}, ${nt(this._hass,o)}: ${l!==null?Rt(l):c?"nicht erreichbar":"gibt es in Home Assistant nicht"}`,tippen:()=>c?this._b.info(o.entity):this._b.blatt.oeffne("fuehler"),halten:()=>c&&this._b.info(o.entity)}})),this._fuehler.textContent=`${t} von ${n.length} F\xFChlern`}_freie(){var i,r,o,a,l;let e=this._hass||{},t=new Set(this.ids()),n=[];for(let[c,h]of Object.entries(e.states||{})){if(t.has(c))continue;let u=h.attributes||{},f=c.startsWith("climate.")&&u.current_temperature!==void 0&&u.current_temperature!==null;if(!f&&!(c.startsWith("sensor.")&&(u.device_class==="temperature"||/^°[CF]$/.test(u.unit_of_measurement||""))))continue;let d=(i=e.entities)==null?void 0:i[c];if(d!=null&&d.hidden)continue;let g=((l=(a=e.areas)==null?void 0:a[(d==null?void 0:d.area_id)||((o=(r=e.devices)==null?void 0:r[d==null?void 0:d.device_id])==null?void 0:o.area_id)])==null?void 0:l.name)||"";n.push({id:c,name:nt(e,{entity:c}),wert:f?u.current_temperature:h.state,bereich:String(g)})}return n.sort((c,h)=>c.bereich.localeCompare(h.bereich,"de")||c.name.localeCompare(h.name,"de"))}_seite(){var i;let e=((i=this._hass)==null?void 0:i.states)||{},t=[];for(let[r,o]of Object.entries(this._w.etagen)){let a=o.flatMap(l=>l.punkte.map(c=>{let h=Tt(this._hass,c.entity,c.attribute);return ht(`${l.name}: ${nt(this._hass,c)}`,h!==null?Rt(h):e[c.entity]?"nicht erreichbar":"gibt es in HA nicht",e[c.entity]?()=>this._b.info(c.entity):null)}));a.length&&t.push(Y("h3","",this._b.etagenName(r)),...a)}let n=this._freie();t.push(Y("h3","",`Noch keinem Raum zugeordnet (${n.length})`));for(let r of n){let o=r.wert===""?NaN:Number(r.wert);t.push(ht(r.name+(r.bereich?`, ${r.bereich}`:""),Number.isFinite(o)?Rt(o):String(r.wert),()=>this._b.info(r.id)))}return t.push(this._b.kopierKnopf("Liste kopieren",()=>this._liste(n))),{titel:"Temperaturf\xFChler",unter:"Zuordnung zu den R\xE4umen",inhalt:t}}_liste(e){var i;let t=((i=this._hass)==null?void 0:i.states)||{},n=(...r)=>r.map(o=>String(o!=null?o:"").replace(/[;\n]/g," ")).join(";");return["entity;name;wert;bereich",...Object.values(this._w.etagen).flat().flatMap(r=>r.punkte.filter(o=>t[o.entity]).map(o=>{var a;return n(o.entity,nt(this._hass,o),(a=Tt(this._hass,o.entity,o.attribute))!=null?a:t[o.entity].state,r.name)})),...e.map(r=>n(r.id,r.name,r.wert,r.bereich))].join(`
`)}loese(){for(let e of[this._knopf,this._fuehler,this._legende])e.remove()}};var Ky=["motion","occupancy","presence"],Zy=3e5,Jy=15e3,Qy=.4,ev=1,tv=(s,e,t)=>s?1:e?Math.max(0,.7*(1-(t-e)/Zy)):0;function pc(s,e,t){for(let n=0;n<=ev;n+=.1)for(let i=0;i<16;i+=1){let r=e+n*Math.cos(i*Math.PI/8),o=t+n*Math.sin(i*Math.PI/8),a=s.nummer(r,o);if(a)return{nr:a,x:r,z:o}}return null}var mc=(s,e,t)=>{var n;return((n=pc(s,e,t))==null?void 0:n.nr)||0},na=class{constructor(e){var n;this._b=e;let t=e.config;this._boeden=[...new Set([...Object.values(((n=t.waerme)==null?void 0:n.etagen)||{}).flat().map(i=>i.boden),...t.licht.raeume])],this._melder=t.symbole.filter(i=>i.entity.startsWith("binary_sensor.")),this._zuletzt=new Map,this._an=new Set,this._flaechen=[]}ids(){return this._melder.map(e=>e.entity)}verbinde(e,t){clearTimeout(this._uhr),this._flaechen=[],this._modell=e,this._etage=t}_flaeche(e){var l;let t=this._flaechen.find(c=>c.s===e);if(t)return t;t={s:e,netz:null},this._flaechen.push(t);let n=this._modell.ort(e),i=this._boeden.map(c=>this._modell.objekt(c)).filter(Boolean),r=n&&i.length?Jn(i.map(c=>Qn(c).dreiecke)):null,o=r?mc(r,n.x,n.z):0,a=o?Fi(i[o-1]):null;return a?(t.boden=i[o-1].userData.name||i[o-1].name,t.netz=(l=this._flaechen.find(c=>c!==t&&c.boden===t.boden))==null?void 0:l.netz,t.netz?(a.geo.dispose(),t):(t.netz=new je(a.geo,new _t({color:"#29b6f6",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,side:ot})),t.netz.renderOrder=3,t.netz.raycast=()=>{},t.netz.visible=!1,this._modell.gruppe.add(t.netz),t)):t}aktualisiere(e){this._hass=e;let t=Date.now(),n=this._melder.filter(i=>{var r,o,a;return Ky.includes((a=(o=(r=e==null?void 0:e.states)==null?void 0:r[i.entity])==null?void 0:o.attributes)==null?void 0:a.device_class)});for(let{entity:i}of n){let r=e.states[i].state==="on";(r||this._an.has(i))&&this._zuletzt.set(i,t),r?this._an.add(i):this._an.delete(i)}this._male(n.filter(i=>i.etage===this._etage),t)}_male(e,t){clearTimeout(this._uhr);let n=this._etage!==this._b.config.uebersicht&&!this._b.waermeAktiv(),i=!1,r=!1,o=new Map;for(let a of e){let l=tv(this._an.has(a.entity),this._zuletzt.get(a.entity),t);if(l>0&&!this._an.has(a.entity)&&(r=!0),!l&&!this._flaechen.some(h=>h.s===a))continue;let{netz:c}=this._flaeche(a);c&&o.set(c,Math.max(l,o.get(c)||0))}for(let[a,l]of o){let c=n?Qy*l:0;a.material.opacity!==c&&(a.material.opacity=c,a.visible=c>0,i=!0)}r&&(this._uhr=setTimeout(()=>this._male(e,Date.now()),Jy)),i&&this._b.viewer.zeichne()}loese(){clearTimeout(this._uhr),this._flaechen=[]}};var Kt={rauch:{klasse:"smoke",kurz:"Rauch",ruhig:"kein Rauch",alarm:"mdi:smoke-detector-alert",icon:"mdi:smoke-detector-variant",knopf:"feuer",zeile:"\u{1F525}"},kohlenmonoxid:{klasse:"carbon_monoxide",kurz:"Kohlenmonoxid",ruhig:"kein Kohlenmonoxid",alarm:"mdi:molecule-co",icon:"mdi:molecule-co",knopf:"warnung",zeile:"\u2620\uFE0F"},gas:{klasse:"gas",kurz:"Gas",ruhig:"kein Gas",alarm:"mdi:alert",icon:"mdi:smoke-detector-variant",knopf:"warnung",zeile:"\u2620\uFE0F"},hitze:{kurz:"Hitze",ruhig:"keine Hitze",alarm:"mdi:fire-alert",icon:"mdi:smoke-detector-variant",knopf:"feuer",zeile:"\u{1F525}"},wasser:{klasse:"moisture",kurz:"Wasser",ruhig:"trocken",alarm:"mdi:water",icon:"mdi:water-check",knopf:"wasser",zeile:"\u{1F4A7}"}},Tn=Object.keys(Kt),Ds=s=>`${Kt[s].kurz} erkannt`,gc=s=>Tn.find(e=>Kt[e].klasse&&Kt[e].klasse===s)||null;var Bf={problem:"Meldet ein Problem",moisture:"Feuchtigkeit erkannt",smoke:"Rauch erkannt",gas:"Gas erkannt",carbon_monoxide:"Kohlenmonoxid erkannt",heat:"\xDCberhitzung erkannt"},nv=864e5,xc=(s,e)=>{var t,n,i;return String(((i=(n=(t=s.states)==null?void 0:t[e])==null?void 0:n.attributes)==null?void 0:i.friendly_name)||e)},Hf=s=>{let e=s!=null&&s.last_changed?new Date(s.last_changed):null;return e&&!Number.isNaN(e.getTime())?e:null},_c=new WeakMap;function ks(s,e){var r;let t=s==null?void 0:s.entities,n=(r=t==null?void 0:t[e])==null?void 0:r.device_id;if(!n)return[e];if(!_c.has(t)){let o=new Map;for(let a of Object.values(t))a.device_id&&!a.hidden&&o.set(a.device_id,[...o.get(a.device_id)||[],a.entity_id]);_c.set(t,o)}let i=_c.get(t).get(n)||[];return i.includes(e)?i:[e,...i]}var Us=(s,e)=>{var n,i,r;if(e.name)return String(e.name);let t=(r=s==null?void 0:s.devices)==null?void 0:r[(i=(n=s.entities)==null?void 0:n[e.entity])==null?void 0:i.device_id];return String((t==null?void 0:t.name_by_user)||(t==null?void 0:t.name)||xc(s||{},e.entity))},Os=s=>s.entity?[s.entity]:s.werte||[],ia=(s,e)=>{var t,n,i,r,o;return((t=s.gefahr)==null?void 0:t.art)||((n=s.entity)!=null&&n.startsWith("binary_sensor.")?gc((o=(r=(i=e==null?void 0:e.states)==null?void 0:i[s.entity])==null?void 0:r.attributes)==null?void 0:o.device_class):null)},br=(s,e)=>{var n,i;let t=(n=e==null?void 0:e.states)==null?void 0:n[s.entity];return!!t&&Vf({zustand:((i=s.gefahr)==null?void 0:i.zustand)||["on"]},t)};function sa({zwilling:s,symbole:e,uebersicht:t}){let n=s.geraete.map(o=>({...o,eingetragen:!0})),i=new Set(n.flatMap(o=>[o.entity,...o.werte||[]]).filter(Boolean)),r=new Map;for(let o of e)i.has(o.entity)||s.ignorieren.has(o.entity)||r.has(o.entity)&&o.etage===t||r.set(o.entity,{id:o.entity,entity:o.entity,etage:o.etage,objekt:o.objekt,x:o.x,y:o.y,z:o.z,...o.gefahr?{gefahr:o.gefahr,name:o.name}:{}});return[...n,...[...r.values()].sort((o,a)=>!!a.gefahr-!!o.gefahr)]}var iv=s=>s===!0?["on","true"]:s===!1?["off","false"]:[String(s)];function Vf(s,e){var r;let t=s.attribute?(r=e.attributes)==null?void 0:r[s.attribute]:e.state,n=Number(t),i=t!=null&&t!==""&&Number.isFinite(n);return s.zustand!==void 0&&[].concat(s.zustand).flatMap(iv).includes(String(t))||s.ueber!==void 0&&i&&n>Number(s.ueber)||s.unter!==void 0&&i&&n<Number(s.unter)}function yc(s,e){var i,r;let t=e.entity?(r=(i=s==null?void 0:s.states)==null?void 0:i[e.entity])==null?void 0:r.state:e.letzte,n=t?new Date(t):null;return!n||Number.isNaN(n.getTime())?{letzte:null,naechste:null}:{letzte:n,naechste:e.tage?new Date(n.getTime()+e.tage*nv):null}}var Bi=s=>s.gefahr?Tn.indexOf(s.gefahr):s.stufe==="stoerung"?Tn.length:Tn.length+1;function sv(s,e,{batterie:t,offline:n,ignorieren:i,eigene:r},o=Date.now()){var f,d,g,_,m;let a=e==null?void 0:e.states;if(!a)return[];let l=[],c=(p,y,x,A=null)=>{l.some(L=>L.text===y)||l.push({stufe:p,text:y,seit:Hf(x),...A?{gefahr:A}:{}})};s.gefahr&&br(s,e)&&c("stoerung",Ds(s.gefahr.art),a[s.entity],s.gefahr.art),s.gefahr&&!a[s.entity]&&Object.keys(a).length&&c("warnung",`Melder f\xFCr ${Kt[s.gefahr.art].kurz} fehlt in Home Assistant`);for(let p of s.stoerung||[]){let y=a[p.entity];y&&Vf(p,y)&&c(p.stufe==="warnung"?"warnung":"stoerung",p.text||`${xc(e,p.entity)}: ${pn(e,p.entity)}`,y)}let h=[...new Set(Os(s))].filter(p=>!i.has(p)),u=((f=a["sun.sun"])==null?void 0:f.state)==="below_horizon";for(let p of h){let y=a[p];(y==null?void 0:y.state)==="unavailable"&&!(s.nachts_offline&&u)&&o-((g=(d=Hf(y))==null?void 0:d.getTime())!=null?g:0)>=n&&c("stoerung",s.messung?"Messger\xE4t nicht erreichbar":"Nicht erreichbar",y),(y==null?void 0:y.state)==="error"&&/^(vacuum|lawn_mower)\./.test(p)&&c("stoerung","Ger\xE4t meldet einen Fehler",y),(y==null?void 0:y.state)==="jammed"&&c("stoerung","Schloss klemmt",y)}for(let p of new Set(h.flatMap(y=>ks(e,y)))){let y=a[p];if(!y||i.has(p))continue;let x=(_=y.attributes)==null?void 0:_.device_class;p.startsWith("binary_sensor.")&&y.state==="on"&&(Bf[x]?r!=null&&r.has(p)||c("stoerung",`${Bf[x]} (${xc(e,p)})`,y,gc(x)):x==="battery"&&c("warnung","Batterie schwach",y)),p.startsWith("sensor.")&&x==="battery"&&y.state!==""&&Number(y.state)<t&&c("warnung",`Batterie ${pn(e,p)}`,y)}if((m=s.wartung)!=null&&m.tage){let{naechste:p}=yc(e,s.wartung);p&&o>p.getTime()&&c("warnung",`${s.wartung.text||"Wartung"} f\xE4llig`,null)}return l.sort((p,y)=>Bi(p)-Bi(y))}function Gf(s,e,t,n){let i=new Set,r=l=>{var c,h;return(h=(c=e==null?void 0:e.entities)==null?void 0:c[l])==null?void 0:h.device_id},o=new Set(s.filter(l=>l.eingetragen&&l.entity).map(l=>r(l.entity)).filter(Boolean)),a=new Set(s.filter(l=>l.gefahr).map(l=>l.entity));return s.map(l=>({g:l,m:sv(l,e,{...t,eigene:a},n)})).filter(({g:l,m:c})=>{if(l.eingetragen||!c.length)return!0;let h=r(l.entity);return l.gefahr?(i.add(h||l.entity),!0):h&&(i.has(h)||o.has(h))?!1:(i.add(h||l.entity),!0)})}var rv=.9,ov=1.5,vc=48;function av(s,e,t,n){return Array.from({length:vc},(i,r)=>{let o=r/vc*2*Math.PI,a=rv*(.82+.11*Math.sin(3*o+1)+.07*Math.sin(5*o+2)),l=0;for(;l<a&&s.nummer(t+(l+.05)*Math.cos(o),n+(l+.05)*Math.sin(o))===e;)l+=.05;return[Math.min(l,a)*Math.cos(o),Math.min(l,a)*Math.sin(o)]})}function lv(s){let e=new ct;return e.setAttribute("position",new at(new Float32Array([0,0,0,...s.flatMap(([t,n])=>[t,0,n])]),3)),e.setIndex(s.flatMap((t,n)=>[0,1+(n+1)%vc,1+n])),e}var ra=class{constructor(e){var n;this._b=e;let t=e.config;this._boeden=[...new Set([...Object.values(((n=t.waerme)==null?void 0:n.etagen)||{}).flat().map(i=>i.boden),...t.licht.raeume])],this._melder=t.symbole.filter(i=>i.gefahr||i.entity.startsWith("binary_sensor.")),this._flecken=new Map,this._takt=i=>this._wachse(i),e.viewer.takt.add(this._takt)}ids(){return this._melder.map(e=>e.entity)}verbinde(e,t){this._flecken.clear(),this._karte=void 0,this._modell=e,this._etage=t}_baue(e,t){var c;let n=this._modell.ort(e);this._karte===void 0&&(this._flaechen=this._boeden.map(h=>this._modell.objekt(h)).filter(Boolean).map(h=>({boden:h,...Qn(h)})).filter(h=>h.dreiecke.length),this._karte=this._flaechen.length?Jn(this._flaechen.map(h=>h.dreiecke)):null);let i=n&&this._karte?pc(this._karte,n.x,n.z):null;if(!i)return null;let r=t==="wasser",o=this._flaechen[i.nr-1],a=r?lv(av(this._karte,i.nr,i.x,i.z)):(c=Fi(o.boden))==null?void 0:c.geo;if(!a)return null;let l=new je(a,new _t({color:r?"#0277bd":"#d32f2f",transparent:!0,opacity:r?.75:.6,depthWrite:!1,toneMapped:!1,side:ot}));return r&&l.position.set(i.x,o.hoehe+.02,i.z),l.renderOrder=5,l.raycast=()=>{},this._modell.gruppe.add(l),{netz:l,waechst:r}}aktualisiere(e){if(this._etage===this._b.config.uebersicht)return;let t=!1;for(let n of this._melder){if(n.etage!==this._etage)continue;let i=ia(n,e),r=!!i&&br(n,e);r&&!this._flecken.has(n)&&this._flecken.set(n,this._baue(n,i));let o=this._flecken.get(n);!o||o.an===r||(o.an=r,o.netz.visible=r,o.groesse=r&&o.waechst&&!Nn()?.15:1,o.netz.scale.set(o.groesse,1,o.groesse),t=!0)}t&&this._b.viewer.zeichne()}_wachse(e){let t=!1;for(let n of this._flecken.values()){if(!(n!=null&&n.an)||n.groesse>=1)continue;n.groesse=Math.min(1,n.groesse+e/ov);let i=1-(1-n.groesse)**2;n.netz.scale.set(i,1,i),t=!0}return t}loese(){this._b.viewer.takt.delete(this._takt),this._flecken.clear()}};var cv=3,hv=1.8,uv=.05,fv=s=>Math.abs(s)<.2?Math.sign(s)||1:s;function dv(s){var t,n;if(!s||["unavailable","unknown"].includes(s.state))return null;let e=(t=s.attributes)==null?void 0:t.current_position;return Number.isFinite(e)?Math.max(0,Math.min(1,1-e/100)):(n={closed:1,open:0}[s.state])!=null?n:null}function bc(s){var t,n;if(!s||["unavailable","unknown"].includes(s.state))return null;let e=(t=s.attributes)==null?void 0:t.current_position;return Number.isFinite(e)?Math.max(0,Math.min(1,e/100)):(n={on:1,open:1,off:0,closed:0}[s.state])!=null?n:null}var oa=class{constructor({viewer:e,config:t}){this._viewer=e,this._bekannt=new Map,this._teile=[],this._alle=[...t.rolllaeden.map(n=>({...n,lies:dv,dauer:cv,stelle:(i,r,o)=>{i.scale.y=r.sy*Math.max(uv,o)}})),...t.tore.map(n=>({...n,lies:bc,dauer:hv,stelle:(i,r,o)=>{i.rotation.x=r.rx+o*n.winkel*Math.PI/180,i.position.z=r.z+o*n.einschub,i.position.y=r.y-o*.03}}))],this._takt=n=>this._fahre(n),e.takt.add(this._takt)}ids(){return this._alle.map(e=>e.entity)}verbinde(e){this._teile=this._alle.map(t=>({r:t,o:e.objekt(t.objekt)})).filter(t=>t.o).map(({r:t,o:n})=>({r:t,o:n,ist:null,soll:0,g:{sy:fv(n.scale.y),rx:n.rotation.x,y:n.position.y,z:n.position.z}}))}aktualisiere(e){var n,i;let t=Nn();for(let r of this._teile){let o=`${r.r.objekt}|${r.r.entity}`,a=r.r.lies((n=e==null?void 0:e.states)==null?void 0:n[r.r.entity]);a!==null&&this._bekannt.set(o,a),r.soll=(i=this._bekannt.get(o))!=null?i:0,(r.ist===null||t)&&(r.ist=r.soll,r.r.stelle(r.o,r.g,r.ist),this._viewer.erneuereSchatten())}this._viewer.zeichne()}_fahre(e){let t=!1;for(let n of this._teile){if(n.ist===null||n.ist===n.soll)continue;let i=e/n.r.dauer;n.ist=n.ist<n.soll?Math.min(n.soll,n.ist+i):Math.max(n.soll,n.ist-i),n.r.stelle(n.o,n.g,n.ist),n.ist!==n.soll&&(t=!0);let r=Math.floor(n.ist*10);(n.ist===n.soll||r!==n.zehntel)&&(n.zehntel=r,this._viewer.erneuereSchatten())}return t}loese(){this._viewer.takt.delete(this._takt),this._teile=[]}};function aa(s){let e=new Map,t=(n,i,r)=>{e.has(n)||e.set(n,{entity:n,name:null,orte:[],licht:n.startsWith("light."),schalten:!0,rollladen:!1,tor:!1});let o=e.get(n);o.orte.push(i),o.name||(o.name=r.name||null),o.licht||(o.licht=!!r.licht),o.rollladen||(o.rollladen=!!r.rollladen),o.tor||(o.tor=!!r.tor),r.schalten===!1&&(o.schalten=!1)};for(let n of s.symbole)t(n.entity,{etage:n.etage,objekt:n.objekt,x:n.x,y:n.y,z:n.z},{name:n.name,schalten:n.tippen==="schalten"});for(let n of s.schalter)for(let i of n.objekte)t(n.entity,{etage:null,objekt:i},{name:n.name,licht:n.leuchten,schalten:n.tippen==="schalten"});for(let n of s.rolllaeden)t(n.entity,{etage:null,objekt:n.objekt},{name:n.name,rollladen:!0,schalten:!1});for(let n of s.tore)t(n.entity,{etage:null,objekt:n.objekt},{name:n.name,tor:!0,schalten:!1});for(let n of s.raeume)for(let i of n.geraete)t(i,{etage:null,objekt:n.boden},{schalten:/^(light|switch|input_boolean|fan)\./.test(i)});return[...e.values()]}var Wf={window:"Fenster",opening:"Fenster",door:"T\xFCr",garage_door:"Tor"};function Mc(s,e,t=!1){var r,o,a;let n=(r=s==null?void 0:s.states)==null?void 0:r[e],i=(o=n==null?void 0:n.attributes)==null?void 0:o.device_class;if(!n)return null;if(t||e.startsWith("cover.")&&["garage","gate"].includes(i)){let l=bc(n);return{art:"Tor",offen:l===null?null:l>0}}return!e.startsWith("binary_sensor.")||!Wf[i]?null:{art:Wf[i],offen:(a={on:!0,off:!1}[n.state])!=null?a:null}}var Xf=s=>{var e;return(((e=s==null?void 0:s.attributes)==null?void 0:e.supported_color_modes)||[]).some(t=>!["onoff","unknown"].includes(t))},Fs=s=>{var e;return(s==null?void 0:s.state)==="on"&&Number.isFinite((e=s.attributes)==null?void 0:e.brightness)?Math.max(1,Math.round(s.attributes.brightness/255*100)):null};function $f(s,e){let t=s.split(".")[0];if((e==null?void 0:e.state)==="off")return{bereich:t,dienst:"turn_off",daten:{entity_id:s}};if((e==null?void 0:e.state)!=="on")return null;let n=e.attributes||{},i={entity_id:s};return t==="light"&&(Number.isFinite(n.brightness)&&(i.brightness=n.brightness),n.color_mode==="color_temp"&&Number.isFinite(n.color_temp_kelvin)?i.color_temp_kelvin=n.color_temp_kelvin:["hs","xy","rgb","rgbw","rgbww"].includes(n.color_mode)&&Array.isArray(n.hs_color)&&(i.hs_color=[...n.hs_color])),t==="fan"&&n.percentage>0&&(i.percentage=n.percentage),{bereich:t,dienst:"turn_on",daten:i}}var Bs=(s,e)=>[...e].sort((t,n)=>nt(s,t).localeCompare(nt(s,n),"de"));var pv={toggle:"schalten","more-info":"info",none:"nichts"},mv=/^(light|switch|input_boolean|fan)\./,la=(s,e)=>{if(s==null||s==="auto")return;let t=pv[s]||"info";return t==="schalten"&&!mv.test(e)?"info":t},gv={spot:"kegel",lamp:"rund",linear:"linie"};function _v(s){var t;let e=((t=s.licht)==null?void 0:t.form)||gv[s.light_type];if(e)return{form:e,reichweite:["rund","linie"].includes(e)&&s.light_radius>0?s.light_radius:void 0,staerke:s.light_intensity>0?s.light_intensity/100:void 0,...s.licht}}function ca(s){if(Array.isArray(s))return s.map(ca);if(!s||typeof s!="object"||s instanceof Date)return s;let e="x"in s||"z"in s,t=n=>n==="true"?e?"y":"on":n==="false"&&!e?"off":n;return Object.fromEntries(Object.entries(s).map(([n,i])=>[t(n),ca(i)]))}var Yf=s=>!!(s!=null&&s.karte&&!s.etagen);function qf(s){let{karte:e,...t}=s,n=[],i=[],r=new Map,o=new Set,a=new Map((e.floors||[]).flatMap(l=>l.markers||[]).filter(l=>(l==null?void 0:l.light_type)||(l==null?void 0:l.licht)).map(l=>[l.entity,_v(l)]));for(let l of e.floors||[]){let c=l.default_view;n.push({id:l.id,name:l.name,modell:l.model,ansicht:c!=null&&c.position&&(c!=null&&c.target)?{kamera:c.position,ziel:c.target}:void 0});for(let h of l.markers||[])h!=null&&h.entity&&i.push({etage:l.id,entity:h.entity,name:h.name,icon:h.icon,x:h.x,y:h.y,z:h.z,art:{value:"wert",icon:"symbol"}[h.marker_display],tippen:la(h.tap_action,h.entity),halten:la(h.hold_action,h.entity),zeigen:h.zeigen});for(let h of l.interactive_objects||[]){if(!(h!=null&&h.entity)||!h.object_name||o.has(h.object_name))continue;o.add(h.object_name);let u=la(h.tap_action,h.entity),f=la(h.hold_action,h.entity),d=Object.fromEntries(Object.entries(h.state_styles||{}).filter(([,p])=>p==null?void 0:p.color).map(([p,y])=>[p,y.color])),g=u==="schalten"&&!!d.on,_={entity:h.entity,objekt:[],tippen:u,halten:f,leuchten:g,...g&&a.get(h.entity)?{licht:a.get(h.entity)}:{},...!g&&Object.keys(d).length?{farben:d}:{}},m=JSON.stringify(_);r.has(m)||r.set(m,_),r.get(m).objekt.push(h.object_name)}}return{...t,etagen:n,symbole:i,schalter:[...r.values()]}}var xv=Tn.filter(s=>s!=="wasser"),jf=["schalten","info","nichts"],wc=["light","switch","input_boolean","fan"],ze=s=>{throw new Error(`haus-3d-karte: ${s}`)},Zt=(s,e)=>s==null?[]:(Array.isArray(s)||ze(`'${e}' muss eine Liste sein`),s),Kf=(s,e)=>((!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite))&&ze(`'${e}' braucht drei Zahlen [x, y, z]`),[...s]),ha=(s,e,t)=>s==null?e:(jf.includes(s)||ze(`'${t}' kennt nur ${jf.join(", ")}`),s),gn=(s,e)=>((typeof s!="string"||!/^[a-z_]+\.[a-z0-9_]+$/.test(s))&&ze(`${e}: 'entity' fehlt oder ist ung\xFCltig`),s),Jt=(s,e,t)=>{let n=s==null?e:Number(s);return Number.isFinite(n)||ze(`'${t}' muss eine Zahl sein`),n},Zf=(s,e)=>(/^#[0-9a-f]{6}$/i.test(s)||ze(`${e}: Farben brauchen die Form "#ffd9a0"`),s),Jf=s=>wc.includes(s.split(".")[0])?"schalten":"info",Qf=(s,e)=>(s==="schalten"&&!wc.includes(e.split(".")[0])&&ze(`${e}: 'schalten' geht nur bei ${wc.join(", ")}`),s),Sc=(s,e,t)=>s.objekt?{objekt:String(s.objekt)}:[s.x,s.y,s.z].every(n=>Number.isFinite(n))?{x:s.x,y:s.y,z:s.z}:(t&&ze(`${e}: 'objekt' oder x, y, z fehlt`),{}),ua={kegel:{reichweite:5,staerke:.6},pendel:{reichweite:5,staerke:.6},rund:{reichweite:3,staerke:.6},linie:{reichweite:3,staerke:.5}};function yv(s,e){var i;if(s===!1||(s==null?void 0:s.form)==="aus")return null;let t=(i=s==null?void 0:s.form)!=null?i:"rund";ua[t]||ze(`${e}: 'licht.form' kennt nur ${Object.keys(ua).join(", ")}, aus`);let n=(r,o)=>{let a=Jt(s==null?void 0:s[r],o,`licht.${r}`);return a>0||ze(`${e}: 'licht.${r}' muss gr\xF6\xDFer als 0 sein`),a};return{form:t,reichweite:n("reichweite",ua[t].reichweite),staerke:n("staerke",ua[t].staerke),oeffnung:Math.min(170,n("oeffnung",55))}}function vv(s){if(!s)return null;let e=Jt(s.min,16,"waerme.min"),t=Jt(s.max,24,"waerme.max");t>e||ze("'waerme.max' muss gr\xF6\xDFer als 'waerme.min' sein");let n={};for(let[i,r]of Object.entries(s.etagen||{}))n[i]=Zt(r,`waerme.etagen.${i}`).map(o=>{var a,l;return{name:String((a=o.name)!=null?a:o.boden),boden:String((l=o.boden)!=null?l:ze(`W\xE4rme ${i}: 'boden' fehlt`)),punkte:Zt(o.punkte,"punkte").map(c=>{var h;return{entity:gn(c.entity,`W\xE4rme ${o.name}`),attribute:(h=c.attribute)!=null?h:null,x:Jt(c.x,NaN,"x"),z:Jt(c.z,NaN,"z")}})}});return{min:e,max:t,etagen:n,start:s.start===!0,hoehe:Jt(s.hoehe,1.4,"waerme.hoehe")}}function bv(s){if(!s)return null;let e=new Set,t=Zt(s.geraete,"zwilling.geraete").map((n,i)=>{var u,f;n!=null&&n.id||ze(`Ger\xE4t ${i+1}: 'id' fehlt`);let r=String(n.id);e.has(r)&&ze(`Ger\xE4t '${r}' ist doppelt`),e.add(r);for(let d of[n.entity,(u=n.wartung)==null?void 0:u.entity,...n.werte||[],...(n.stoerung||[]).map(g=>g.entity)])d&&gn(d,`Ger\xE4t ${r}`);let{x:o,y:a,z:l,objekt:c,...h}=n;return{...h,id:r,etage:String((f=n.etage)!=null?f:""),...Sc(n,`Ger\xE4t ${r}`,!1)}});return{batterie:Jt(s.batterie_min,15,"batterie_min"),offline:Jt(s.offline_minuten,10,"offline_minuten")*6e4,hoehen:{...s.hoehen},ignorieren:new Set(s.ignorieren||[]),geraete:t}}var Mr=(s,e)=>{let t=gn(s,e);return t.startsWith("sensor.")||ze(`${e}: ${t} ist kein sensor`),t};function Mv(s,e){var a;if(!s)return null;let t=s===!0?{}:s,n=l=>typeof l=="string"?{entity:l}:l||{},i=(l,c)=>{l.etage!==void 0&&!e.has(String(l.etage))&&ze(`${c}: 'etage: ${l.etage}' gibt es nicht`);let h=Sc(l,c,!1);return Object.keys(h).length?{...h,etage:l.etage===void 0?void 0:String(l.etage)}:null},r=(l,c,h,u)=>{if(!l)return null;let f=n(l),d=i(f,c),g=f.stand?{stand:Mr(f.stand,`${c}.stand`)}:{};return f.entity?{entity:Mr(f.entity,c),umgekehrt:f.umgekehrt===!0,ort:d,...g}:(f[h]||ze(`${c}: 'entity' oder '${h}' und '${u}' fehlt`),{plus:Mr(f[h],`${c}.${h}`),minus:f[u]?Mr(f[u],`${c}.${u}`):null,ort:d,...g})},o=(l,c)=>{let h=n(l);return{entity:Mr(h.entity,c),name:h.name?String(h.name):null,ort:i(h,c)}};return{pv:[].concat((a=t.pv)!=null?a:[]).map((l,c)=>o(l,`energie.pv ${c+1}`)),netz:r(t.netz,"energie.netz","bezug","einspeisung"),akku:r(t.akku,"energie.akku","entladen","laden"),haus:t.haus?o(t.haus,"energie.haus"):null,verbraucher:t.verbraucher===void 0||t.verbraucher===null?null:Zt(t.verbraucher,"energie.verbraucher").map((l,c)=>o(l,`energie.verbraucher ${c+1}`))}}var ed=["temperatur","gefuehlt","feuchte","wind","windrichtung","regen","schneehoehe","einstrahlung"];function wv(s,e){var i,r;if(!s)return null;let t=typeof s=="string"?{entity:s}:s;t.entity&&!gn(t.entity,"wetter").startsWith("weather.")&&ze(`wetter: ${t.entity} ist keine weather-Entit\xE4t`);let n={entity:(i=t.entity)!=null?i:null,effekte:t.effekte!==!1,bewegung:(r=t.bewegung)!=null?r:!e};for(let o of ed)n[o]=t[o]?gn(t[o],`wetter.${o}`):null,n[o]&&!(o==="regen"?/^(sensor|binary_sensor)\./:/^sensor\./).test(n[o])&&ze(`wetter.${o}: ${n[o]} ist kein sensor`);return!n.entity&&!ed.some(o=>n[o])&&ze("wetter: 'entity' fehlt, z. B. entity: weather.beispiel_wetter"),n}function Sv(s,e,t,n){var o,a,l;if(!s)return null;let i=Jt(s.nach,5,"ruhe.nach");i>0||ze("'ruhe.nach' muss gr\xF6\xDFer als 0 sein (Minuten)");let r=String((a=(o=s.etage)!=null?o:t)!=null?a:n);return e.has(r)||ze(`'ruhe.etage: ${r}' gibt es nicht`),s.temperatur&&!/^(sensor|weather)\./.test(gn(s.temperatur,"ruhe.temperatur"))&&ze("'ruhe.temperatur' geht nur mit sensor oder weather"),{nach:i*6e4,etage:r,temperatur:(l=s.temperatur)!=null?l:null,wecken:Zt(s.wecken,"ruhe.wecken").map(c=>gn(c,"ruhe.wecken")),handy:s.handy===!0}}function td(s){var m,p,y,x,A,L,T;(!s||typeof s!="object")&&ze("Konfiguration fehlt");let e=ca(s),t=Yf(e)?qf(e):e,n=Zt(t.etagen,"etagen").map((v,C)=>{var M;v!=null&&v.id||ze(`Etage ${C+1}: 'id' fehlt`),(!v.modell||typeof v.modell!="string")&&ze(`Etage '${v.id}': 'modell' fehlt`);let w=v.ansicht?{kamera:Kf(v.ansicht.kamera,"ansicht.kamera"),ziel:Kf(v.ansicht.ziel,"ansicht.ziel")}:null;return{id:String(v.id),name:String((M=v.name)!=null?M:v.id),titel:v.titel?String(v.titel):null,modell:v.modell,ansicht:w}});n.length||ze("'etagen' fehlt oder ist leer"),new Set(n.map(v=>v.id)).size!==n.length&&ze("Etagen-IDs m\xFCssen eindeutig sein");let i=new Set,r=Zt(t.schalter,"schalter").map((v,C)=>{var k,B,q;gn(v==null?void 0:v.entity,`Schalter ${C+1}`);let w=[].concat((k=v.objekt)!=null?k:[]).map(String);w.length||ze(`${v.entity}: 'objekt' fehlt`);for(let F of w)i.has(F)&&ze(`Objekt '${F}' ist doppelt vergeben`),i.add(F);v.farbe!==void 0&&Zf(v.farbe,v.entity);let M=v.farben?new Map(Object.entries(v.farben).map(([F,K])=>[F,Zf(K,v.entity)])):null;M&&v.leuchten&&ze(`${v.entity}: 'leuchten' und 'farben' schlie\xDFen sich aus`);let R=v.entity.split(".")[0],z=Qf(ha(v.tippen,Jf(v.entity),"tippen"),v.entity);return{entity:v.entity,objekte:w,name:v.name?String(v.name):null,tippen:z,halten:ha(v.halten,"info","halten"),leuchten:(B=v.leuchten)!=null?B:R==="light"&&!M,farben:M,licht:yv(v.licht,v.entity),farbe:(q=v.farbe)!=null?q:null}}),o=new Set(n.map(v=>v.id)),a=(v,C,w,M=[w])=>{let R=gn(v==null?void 0:v.entity,C);/^(binary_sensor|sensor)\./.test(R)||ze(`${C} ${R}: geht nur mit binary_sensor oder sensor`),M.includes(w)||ze(`${C} ${R}: 'art' kennt nur ${M.join(", ")}`);let z=v.zustand===void 0?R.startsWith("sensor.")?ze(`${C} ${R}: 'zustand' fehlt, z. B. zustand: wet`):["on"]:[].concat(v.zustand);return{etage:v.etage,entity:R,name:v.name,icon:v.icon,objekt:v.objekt,x:v.x,y:v.y,z:v.z,zeigen:v.zeigen,art:"symbol",gefahr:{art:w,zustand:z}}},l=[...Zt(t.leckagen,"leckagen").map((v,C)=>a(v,`Leckage ${C+1}`,"wasser")),...Zt(t.rauchmelder,"rauchmelder").map((v,C)=>{var w;return a(v,`Rauchmelder ${C+1}`,(w=v==null?void 0:v.art)!=null?w:"rauch",xv)})],c=[...Zt(t.symbole,"symbole"),...l].map((v,C)=>{var z,k,B;let w=gn(v==null?void 0:v.entity,`Symbol ${C+1}`),M=String((z=v.etage)!=null?z:"");o.has(M)||ze(`Symbol ${w}: 'etage: ${M}' gibt es nicht`),v.art!==void 0&&!["symbol","wert"].includes(v.art)&&ze(`Symbol ${w}: 'art' kennt nur symbol, wert`),v.zeigen!==void 0&&!["immer","geraete"].includes(v.zeigen)&&ze(`Symbol ${w}: 'zeigen' kennt nur immer, geraete`);let R=w.split(".")[0];return{zeigen:(k=v.zeigen)!=null?k:null,gefahr:l.includes(v)?v.gefahr:null,id:`${M}|${w}|${C}`,etage:M,entity:w,name:v.name?String(v.name):null,icon:v.icon?String(v.icon):null,art:(B=v.art)!=null?B:R==="climate"||R==="sensor"&&!v.icon?"wert":"symbol",tippen:Qf(ha(v.tippen,Jf(w),"tippen"),w),halten:ha(v.halten,"info","halten"),...Sc(v,`Symbol ${w}`,!0)}}),h=(v,C)=>Zt(v,C).map(w=>(w!=null&&w.objekt||ze(`${C}: 'objekt' fehlt`),{...w,objekt:String(w.objekt),entity:gn(w.entity,`${C} ${w.objekt}`)})),u=Zt(t.raeume,"raeume").map((v,C)=>(v!=null&&v.boden||ze(`Raum ${C+1}: 'boden' fehlt`),{boden:String(v.boden),name:v.name?String(v.name):null,geraete:Zt(v.geraete,`raeume ${v.boden}: geraete`).map(w=>gn(w,`Raum ${v.boden}`))})),f=t.start===void 0?n[0].id:String(t.start);n.some(v=>v.id===f)||ze(`'start: ${f}' ist keine Etage`),t.leistung!==void 0&&!["normal","niedrig"].includes(t.leistung)&&ze("'leistung' kennt nur normal, niedrig");let d=t.uebersicht?String(t.uebersicht):o.has("haus")?"haus":null,g=t.licht||{},_=(m=t.sonne)!=null?m:{};return{etagen:n,sonne:{an:_!==!1&&((p=_.an)!=null?p:t.leistung!=="niedrig"),nord:Jt(_.nord,0,"sonne.nord"),regler:(y=_.regler)!=null?y:!0},licht:{kegel:(x=g.kegel)!=null?x:t.leistung!=="niedrig",schatten:(A=g.schatten)!=null?A:!0,tag:Jt(g.tag,1,"licht.tag"),nacht:Jt(g.nacht,.25,"licht.nacht"),raeume:Zt(g.raeume,"licht.raeume").map(String)},schalter:r,symbole:c,bewegung:t.bewegung!==!1,raeume:u,raumblatt:t.raumblatt!==!1,waerme:vv(t.waerme),zwilling:bv(t.zwilling||(l.length?{}:null)),rolllaeden:h(t.rolllaeden,"rolllaeden"),tore:h(t.tore,"tore").map(v=>({...v,winkel:Jt(v.winkel,84,"winkel"),einschub:Jt(v.einschub,1.5,"einschub")})),uebersicht:d,wetter:wv(t.wetter,t.leistung==="niedrig"),energie:Mv(t.energie,o),ruhe:Sv(t.ruhe,o,d,f),start:f,hoehe:typeof t.hoehe=="number"?`${t.hoehe}px`:String((L=t.hoehe)!=null?L:"min(80vh, 700px)"),hintergrund:t.hintergrund?String(t.hintergrund):null,leistung:(T=t.leistung)!=null?T:"normal"}}var fa=class{constructor(e){var n,i,r,o,a;this._b=e,this._gesehen=new Set,this._gefunden=new Set,this._knopf=Ye("info","v0.14.0",()=>e.blatt.oeffne("diagnose")),this._knopf.setAttribute("aria-label","Diagnose"),e.unten.append(this._knopf),e.blatt.melde("diagnose",()=>this._seite());let t=e.config;this._objekte=[...new Set([...t.schalter.flatMap(l=>l.objekte),...t.rolllaeden.map(l=>l.objekt),...t.tore.map(l=>l.objekt),...t.symbole.map(l=>l.objekt),...(((n=t.zwilling)==null?void 0:n.geraete)||[]).map(l=>l.objekt),...Object.values(((i=t.waerme)==null?void 0:i.etagen)||{}).flat().map(l=>l.boden)].filter(Boolean))],this._entitaeten=[...new Set([...t.schalter,...t.symbole,...t.rolllaeden,...t.tore,...((r=t.zwilling)==null?void 0:r.geraete)||[]].map(l=>l.entity).concat(Object.values(((o=t.waerme)==null?void 0:o.etagen)||{}).flat().flatMap(l=>l.punkte.map(c=>c.entity)),(((a=t.zwilling)==null?void 0:a.geraete)||[]).flatMap(l=>l.werte||[])).filter(Boolean))]}ids(){return[]}verbinde(e,t){this._etage=t,this._modell=e,this._gesehen.add(t);for(let n of this._objekte)e.objekt(n)&&this._gefunden.add(n)}aktualisiere(e){this._hass=e,this._knopf.hidden=this._b.modus!=="geraete"}zeilen(){var l;let e=this._b.config,t=((l=this._hass)==null?void 0:l.states)||{},n=e.schalter.filter(c=>c.leuchten).map(c=>c.entity),i=new Set(n.filter(c=>{var h;return((h=t[c])==null?void 0:h.state)==="on"})),r=e.symbole.filter(c=>c.etage===this._etage),o=this._objekte.filter(c=>!this._gefunden.has(c)),a=this._gesehen.size===e.etagen.length;return[["Version","0.14.0"],["Etage",this._b.etagenName(this._etage)],["Symbole",`${r.filter(c=>t[c.entity]).length} von ${r.length} in HA`],["Lampen an",`${i.size} von ${new Set(n).size}`],["Rolll\xE4den",`${e.rolllaeden.filter(c=>t[c.entity]).length} von ${e.rolllaeden.length} in HA, ${e.rolllaeden.filter(c=>{var h;return(h=this._modell)==null?void 0:h.objekt(c.objekt)}).length} im Modell dieser Etage`],...e.rolllaeden.filter(c=>t[c.entity]).map(c=>{var h,u;return[c.entity,`${t[c.entity].state}, Position ${(u=(h=t[c.entity].attributes)==null?void 0:h.current_position)!=null?u:"fehlt"}`]}),["Nicht in HA",this._entitaeten.filter(c=>!t[c]).join(", ")||"keine"],["Nicht im Modell",a?o.join(", ")||"keine":"erst nach dem \xD6ffnen aller Etagen bekannt"]]}_seite(){let e=this.zeilen();return{titel:"Diagnose",unter:"Hilft, wenn etwas nicht angezeigt wird",inhalt:[...e.map(([t,n])=>ht(t,String(n))),this._b.kopierKnopf("Diagnose kopieren",()=>e.map(t=>t.join(": ")).join(`
`))]}}loese(){this._knopf.remove()}};var Ac={mW:.001,W:1,kW:1e3,MW:1e6},Av=5,Ev=100,ln=10,Ut=s=>{let e=Math.abs(s);return e<999.5?`${Math.round(e)} W`:`${(e/1e3).toFixed(1).replace(".",",")} kW`};function Hs(s,e){var o;let{art:t,attribute:n}=jt(s,e);if(t==="fehlt")return{w:null,grund:"nicht vorhanden"};if(t==="weg")return{w:null,grund:"antwortet nicht"};let i=n.unit_of_measurement,r=Tt(s,e);return i&&!(i in Ac)?{w:null,grund:`misst ${i}, keine Leistung`}:r===null?{w:null,grund:"liefert keine Zahl"}:{w:r*((o=Ac[i])!=null?o:1)}}var Tv=s=>{var n,i,r;let e=(n=s==null?void 0:s.states)==null?void 0:n["sun.sun"],t=Number((r=(i=e==null?void 0:e.attributes)==null?void 0:i.elevation)!=null?r:NaN);return Number.isFinite(t)?t<Av:(e==null?void 0:e.state)==="below_horizon"};function nd(s,e){if(e.entity){let i=Hs(s,e.entity);return i.w===null?i:{w:e.umgekehrt?-i.w:i.w}}let t=Hs(s,e.plus),n=e.minus?Hs(s,e.minus):{w:0};return t.w===null?t:n.w===null?n:{w:Math.abs(t.w)-Math.abs(n.w)}}var Ec=s=>[...s.pv.map(e=>e.entity),...[s.netz,s.akku,s.haus].flatMap(e=>e?[e.entity,e.plus,e.minus,e.stand]:[])].filter(Boolean);function wr(s,e){var t;return((t=s.zwilling)==null?void 0:t.geraete.find(n=>{var i;return n.entity===e||((i=n.werte)==null?void 0:i.includes(e))}))||s.symbole.find(n=>n.entity===e)||null}function rd(s,e){let t=e.energie,n=t.pv.map(h=>{var f;let u=Hs(s,h.entity);return u.grund==="antwortet nicht"&&Tv(s)&&(u={w:0}),{...h,name:h.name||((f=wr(e,h.entity))==null?void 0:f.name)||(t.pv.length>1?nt(s,h):"Solar"),...u,w:u.w===null?null:Math.max(0,u.w)}}),i=t.netz&&nd(s,t.netz),r=t.akku&&{...nd(s,t.akku),stand:t.akku.stand?Tt(s,t.akku.stand):null},o=t.haus&&Hs(s,t.haus.entity),l=(h=>h.every(u=>u.w!==null)?h.reduce((u,f)=>u+f.w,0):null)([...n,...r?[r]:[]]),c=[...n,...i?[{name:"Netz",...i}]:[],...r?[{name:"Akku",...r}]:[]].filter(h=>h.w===null);return!o&&i?o=l===null||i.w===null?{w:null,grund:c.map(h=>`${h.name} ${h.grund}`).join(", ")}:l+i.w<-Ev?{w:null,grund:"die Werte passen nicht zusammen, vielleicht fehlt `umgekehrt: true`"}:{w:Math.max(0,l+i.w)}:o&&!i&&(n.length||r)&&(i=o.w===null||l===null?null:{w:o.w-l}),{pv:n,netz:i||null,akku:r||null,haus:o||null}}var id=s=>typeof s=="string"&&s.startsWith("sensor.");function od(s,e){let t=e.energie,n=new Set(Ec(t));if(t.verbraucher)return t.verbraucher.map(o=>{let a=wr(e,o.entity);return{name:o.name||(a==null?void 0:a.name)||null,ort:o.ort||a,fest:[o.entity],dazu:[]}});let i=o=>{var a,l;return(l=(a=s==null?void 0:s.entities)==null?void 0:a[o])==null?void 0:l.device_id},r=new Set([...n].map(i).filter(Boolean));return sa({...e,zwilling:e.zwilling||{geraete:[],ignorieren:new Set}}).flatMap(o=>{var h;let a=[o.entity,...o.werte||[]].filter(Boolean);if(a.some(u=>n.has(u)||r.has(i(u))))return[];let l=a.filter(id),c=[...new Set(Os(o).flatMap(u=>ks(s,u)))].filter(u=>id(u)&&!l.includes(u));return l.length||c.length?[{name:o.name||((h=wr(e,o.entity))==null?void 0:h.name)||null,benennt:o.entity,ort:o,fest:l,dazu:c}]:[]})}var sd=(s,e)=>{var n,i;let t=(i=(n=s==null?void 0:s.states)==null?void 0:n[e])==null?void 0:i.attributes;return!!t&&t.unit_of_measurement in Ac};function ad(s,e,t){let n=new Set,i=[];for(let r of t){let o=e.energie.verbraucher?r.fest[0]:r.fest.find(l=>sd(s,l));if(!o){let l=r.dazu.filter(c=>sd(s,c));o=l.length===1?l[0]:null}if(!o||n.has(o))continue;n.add(o);let a=Hs(s,o);i.push({entity:o,name:r.name||nt(s,{entity:r.benennt||o}),ort:r.ort,...a,w:a.w===null?null:Math.abs(a.w)})}return i.sort((r,o)=>{var a,l;return((a=o.w)!=null?a:-1)-((l=r.w)!=null?l:-1)||r.name.localeCompare(o.name,"de")})}function ld({pv:s,netz:e,haus:t}){let n=[];return t&&t.w!==null?n.push(`Haus braucht ${Ut(t.w)}`):s.length&&s.every(i=>i.w!==null)&&n.push(`Solar liefert ${Ut(s.reduce((i,r)=>i+r.w,0))}`),e&&e.w!==null&&n.push(e.w>ln?`${Ut(e.w)} aus dem Netz`:e.w<-ln?`${Ut(e.w)} gehen ins Netz`:"nichts aus dem Netz"),n.join(", ")||"Stromwerte fehlen"}var cd=({netz:s,haus:e})=>(e==null?void 0:e.w)>ln&&s&&s.w!==null?Math.round(100*Math.max(0,Math.min(1,1-Math.max(0,s.w)/e.w))):null;function hd({pv:s,netz:e,akku:t}){let n=s.map((i,r)=>({id:`pv${r}`,w:i.w,hin:!0,farbe:"pv"}));return e&&n.push({id:"netz",w:e.w,hin:!(e.w<0),farbe:e.w<0?"pv":"netz"}),t&&n.push({id:"akku",w:t.w,hin:!(t.w<0),farbe:t.w<0&&!s.some(i=>i.w>ln)?"netz":t.w<0?"pv":"akku"}),n}var ud=s=>s===null||Math.abs(s)<ln?0:1+[200,800,2500,6e3].filter(e=>Math.abs(s)>=e).length;var Rv="http://www.w3.org/2000/svg",da=18,pa=(s,e)=>{let t=document.createElementNS(Rv,s);return e&&t.setAttribute("class",e),t};function Cv(s,e,t){let n=e+(t-e)*.55,[i,r,o,a,l,c]=[0,0,0,0,0,0];for(let u=0;u+8<s.length;u+=9){let f=(s[u+1]+s[u+4]+s[u+7])/3;if(f<n)continue;let[d,g,_,m,p,y]=[s[u+3]-s[u],s[u+4]-s[u+1],s[u+5]-s[u+2],s[u+6]-s[u],s[u+7]-s[u+1],s[u+8]-s[u+2]],x=Math.hypot(g*y-_*p,_*m-d*y,d*p-g*m),A=(s[u]+s[u+3]+s[u+6])/3,L=(s[u+2]+s[u+5]+s[u+8])/3;i+=x,a+=x*f,r+=x*A,o+=x*L,l+=x*A*A,c+=x*L*L}if(!i)return null;r/=i,o/=i;let h=(u,f)=>Math.max(2,Math.sqrt(Math.max(0,u/i-f*f)));return{x:r,y:a/i,z:o,bx:h(l,r),bz:h(c,o)}}var ma=class{constructor(e){this._b=e,this._linien=new Map,this._ruhig=Nn()||e.config.leistung==="niedrig",this._bild=pa("svg","stromlinien"),this._bild.setAttribute("aria-hidden","true"),this._bild.style.display="none",e.schilder.ebene.prepend(this._bild),this._knopf=En("strom",Dt("strom"),"Strom",()=>this._schalte()),this._karte=Ye("strominfo",void 0,()=>e.blatt.oeffne("strom")),this._satz=Y("strong","",""),this._karte.append(this._satz,Y("span","","Was braucht gerade Strom?")),this._karte.hidden=!0,e.leiste.append(this._knopf),e.unten.append(this._karte),e.blatt.melde("strom",()=>this._seite()),this._nach=()=>this._lege(),e.viewer.nachBild.add(this._nach)}get _an(){return this._b.modus==="strom"}ids(e){let t=e==null?void 0:e.entities;return(!this._liste||this._reg!==t)&&(this._reg=t,this._liste=od(e,this._b.config),this._ids=["sun.sun",...new Set([...Ec(this._b.config.energie),...this._liste.flatMap(n=>[...n.fest,...n.dazu])])]),this._ids}verbinde(e,t){this._modell=e,this._etage=t,this._orte=null,this._sig=""}aktualisiere(e){var o;this.ids(e),this._hass=e,this._stand=rd(e,this._b.config),this._wer=ad(e,this._b.config,this._liste);let{haus:t}=this._stand,n=this._an,i=ld(this._stand),r=t&&t.w!==null?Ut(t.w):"Strom";this._knopf.lastChild.textContent!==r&&(this._knopf.lastChild.textContent=r),this._knopf.setAttribute("aria-label",`Strom, ${i}`),this._knopf.setAttribute("aria-pressed",String(n)),this._karte.hidden=!n,this._satz.textContent!==i&&(this._satz.textContent=i),this._zeichneLinien(n&&this._etage===this._b.config.uebersicht),this._b.schilder.setze("strom",n?this._etage===this._b.config.uebersicht?this._knoten():this._hier():[]),((o=this._b.blatt.offen)==null?void 0:o.art)==="strom"&&this._b.blatt.aktualisiere()}_schalte(){if(this._an){this._b.blatt.zeigt("strom")&&this._b.blatt.schliesse(),this._b.setzeModus("normal");return}this._b.setzeModus("strom");let{uebersicht:e}=this._b.config;e&&this._etage!==e&&!this._hier().length&&this._b.wechsle(e)}_hier(){return(this._wer||[]).filter(e=>{var t;return((t=e.ort)==null?void 0:t.etage)===this._etage&&e.w!==null}).map(e=>{var n;let t=(n=this._modell)==null?void 0:n.ort(e.ort);return t&&{id:e.entity,p:t,text:`${e.name} ${Ut(e.w)}`,ganz:!0,klasse:`kwatt${e.w<1?" weg":""}`,titel:`${e.name}: ${Ut(e.w)}`,tippen:()=>this._b.info(e.entity),halten:()=>this._b.info(e.entity)}}).filter(Boolean)}_stelle(e){var n;if(!e)return null;if(e.objekt)return this._modell.ort(e);if(!Number.isFinite(e.x))return null;let t=!e.etage||e.etage===this._etage?0:Number((n=this._b.config.zwilling)==null?void 0:n.hoehen[e.etage]);return Number.isFinite(t)?new I(e.x,e.y+t,e.z):null}_plaetze(){var a,l,c;if(this._orte)return this._orte;let{energie:e}=this._b.config,{min:t,max:n}=this._modell.kasten,i=Cv(Zn(this._modell.netze),t.y,n.y)||{x:(t.x+n.x)/2,y:n.y,z:(t.z+n.z)/2,bx:(n.x-t.x)/4,bz:(n.z-t.z)/4},r=h=>t.y+(i.y-t.y)*h,o=new Map([["haus",this._stelle((a=e.haus)==null?void 0:a.ort)||new I(i.x,r(.3),i.z)]]);return e.pv.forEach((h,u)=>o.set(`pv${u}`,this._stelle(h.ort)||this._stelle(wr(this._b.config,h.entity))||new I(i.x+(u-(e.pv.length-1)/2)*i.bx,i.y+.3,i.z-i.bz))),o.set("netz",this._stelle((l=e.netz)==null?void 0:l.ort)||new I(i.x-i.bx*2,r(.15),i.z+i.bz*1.7)),o.set("akku",this._stelle((c=e.akku)==null?void 0:c.ort)||new I(i.x+i.bx*1.8,r(.15),i.z+i.bz*1.8)),this._orte=o}_knoten(){let{pv:e,netz:t,akku:n,haus:i}=this._stand,r=this._plaetze(),o=()=>this._b.blatt.oeffne("strom"),a=(l,c,h,u,f,d=o)=>({id:l,p:r.get(l),text:`${c} ${h===null?"\u2013":Ut(h)}`,ganz:!0,rand:!0,klasse:`kwatt ${u}${h===null?" weg":""}`,titel:`${c}: ${h===null?"kein Wert":Ut(h)}`,rang:f,tippen:d,halten:d});return[...e.map((l,c)=>a(`pv${c}`,l.name,l.w,"pv",1,()=>this._b.info(l.entity))),...t?[a("netz",t.w<-ln?"Ins Netz":"Netz",t.w,t.w<-ln?"pv":"netz",1)]:[],...n?[a("akku",n.w<-ln?"Akku l\xE4dt":"Akku",n.w,"akku",1)]:[],...i?[a("haus","Haus",i.w,"haus",2)]:[]]}_zeichneLinien(e){if(this._bild.style.display=e?"":"none",this._zeigen=e,!e)return;let t=new Set;for(let n of hd(this._stand)){t.add(n.id);let i=this._linien.get(n.id);i||(i={g:pa("g"),wege:["rand","ader","strom"].map(a=>pa("path",a)),pfeil:pa("path","pfeil")},i.pfeil.setAttribute("d","M-5 -7L4 0L-5 7"),i.g.append(...i.wege,i.pfeil),this._bild.append(i.g),this._linien.set(n.id,i));let r=ud(n.w),o=`fluss ${n.farbe} s${r}${this._ruhig||!r?" steht":""}`;i.g.getAttribute("class")!==o&&i.g.setAttribute("class",o),i.hin!==n.hin&&(i.hin=n.hin,this._sig="")}for(let[n,i]of this._linien)t.has(n)||(i.g.remove(),this._linien.delete(n));this._lege()}_lege(){if(!this._zeigen||!this._modell)return;let{viewer:e}=this._b,t=e.kamera;t.updateMatrixWorld();let n=`${t.matrixWorld.elements}|${t.projectionMatrix.elements}|${[...this._linien.keys()]}|${e.leinwand.clientWidth}|${e.leinwand.clientHeight}`;if(n===this._sig)return;this._sig=n;let i=this._plaetze(),r=i.get("haus");for(let[o,a]of this._linien){let[l,c]=a.hin?[i.get(o),r]:[r,i.get(o)],h=l.clone().add(c).multiplyScalar(.5);h.y=Math.max(l.y,c.y)+l.distanceTo(c)*.12;let u=[],f=!0;for(let m=0;m<=da;m+=1){let p=m/da,y=1-p,x=new I().addScaledVector(l,y*y).addScaledVector(h,2*y*p).addScaledVector(c,p*p);f&&(f=x.clone().applyMatrix4(t.matrixWorldInverse).z<-t.near),u.push(e.projiziere(x))}if(a.g.style.display=f?"":"none",!f)continue;let d=`M${u.map(m=>`${m.x.toFixed(1)} ${m.y.toFixed(1)}`).join("L")}`;for(let m of a.wege)m.setAttribute("d",d);let g=u[da/2],_=u[da/2+1];a.pfeil.setAttribute("transform",`translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${(Math.atan2(_.y-g.y,_.x-g.x)*180/Math.PI).toFixed(1)})`)}}_seite(){var A,L;if(!this._stand)return null;let{pv:e,netz:t,akku:n,haus:i}=this._stand,r=this._wer,o=[],a=(T,v)=>T.w===null?T.grund:v(T.w),l=(T,v,C)=>ht(T,v,C?()=>this._b.info(C):null),{energie:c}=this._b.config,h=[...e.map(T=>l(T.name,a(T,Ut),T.entity)),...n?[l(`Akku${n.stand===null?"":`, ${Math.round(n.stand)} %`}`,a(n,T=>T>ln?`gibt ${Ut(T)} ab`:T<-ln?`l\xE4dt mit ${Ut(T)}`:"ruht"),c.akku.entity||c.akku.plus)]:[],...t?[l("Netz",a(t,T=>T>ln?`${Ut(T)} Bezug`:T<-ln?`${Ut(T)} Einspeisung`:"0 W"),((A=c.netz)==null?void 0:A.entity)||((L=c.netz)==null?void 0:L.plus))]:[]];h.length&&o.push(Y("h3","","Woher"),...h);let u=r.filter(T=>T.w>=1),f=r.filter(T=>T.w!==null&&T.w<1),d=r.filter(T=>T.w===null),g=u.reduce((T,v)=>T+v.w,0),_=i&&i.w!==null&&i.w-g>=1?i.w-g:0,m=Math.max(g+_,1),p=(T,v,C)=>{let w=C?Ye("verbrauch",void 0,C):Y("div","verbrauch"),M=Y("i","anteil");return M.style.width=`${Math.max(1,100*v/m).toFixed(1)}%`,w.append(Y("span","",T),Y("b","",Ut(v)),M),w},y=T=>()=>{let v=T.ort;if(!(v!=null&&v.etage)||!(v.objekt||Number.isFinite(v.x))){this._b.info(T.entity);return}this._b.rahmen.classList.contains("schmal")&&this._b.blatt.schliesse(),this._b.zeigeOrt(v)};(r.length||_)&&o.push(Y("h3","","Was braucht gerade Strom")),o.push(...u.map(T=>p(T.name,T.w,y(T)))),_&&o.push(p(r.length?"\xDCbriges Haus":"Haus",_)),!u.length&&!_&&r.length&&o.push(Y("small","","Gerade nichts Messbares")),f.length&&o.push(Y("small","absatz",`Ohne Verbrauch: ${f.map(T=>T.name).join(", ")}`)),d.length&&o.push(Y("h3","","Kein Wert"),...d.map(T=>ht(T.name,T.grund,()=>this._b.info(T.entity))));let x=cd(this._stand);return{titel:i&&i.w!==null?`Haus braucht ${Ut(i.w)}`:"Strom",unter:i&&i.w===null?`Hausverbrauch unbekannt: ${i.grund}`:x!==null?`Davon ${x} % nicht aus dem Netz`:"",inhalt:o}}loese(){this._b.viewer.nachBild.delete(this._nach),this._modell=null,this._bild.remove(),this._knopf.remove(),this._karte.remove()}};var ga=class{constructor(e){this._viewer=e.viewer,this._schalter=e.config.schalter.filter(t=>t.farben),this._teile=[]}ids(){return this._schalter.map(e=>e.entity)}verbinde(e){var t;this._teile=[];for(let n of this._schalter)for(let i of n.objekte)(t=e.objekt(i))==null||t.traverse(r=>{if(!r.isMesh||Array.isArray(r.material))return;let o=e.eigenesMaterial(r);this._teile.push({s:n,m:o,farbe:o.color.clone(),schein:o.emissive.clone(),deckung:o.opacity})})}aktualisiere(e){var t,n;for(let{s:i,m:r,farbe:o,schein:a,deckung:l}of this._teile){let c=i.farben.get(String((n=(t=e==null?void 0:e.states)==null?void 0:t[i.entity])==null?void 0:n.state));r.color.copy(c?new pe(c):o),r.emissive.copy(c?new pe(c).multiplyScalar(.45):a),r.transparent&&(r.opacity=c?Math.max(l,.9):l)}this._viewer.zeichne()}loese(){this._teile=[]}};var Pv=s=>typeof s=="string"&&(/^https?:\/\//i.test(s)||/^\/(?!\/)/.test(s)),Iv=s=>`seit ${s.toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}`,fd=(s,e,t)=>`${s} ${s===1?e:t}`,_a=class{constructor(e){this._b=e,this._z=e.config.zwilling,this._geraete=sa(e.config),this._stand=[],this._stoer=En("stoer",Dt("warnung"),"",()=>e.blatt.oeffne("meldungen")),this._stoer.hidden=!0,e.unten.append(this._stoer),e.blatt.melde("geraet",t=>this._datenblatt(t),{beimSchliessen:t=>e.schilder.fokus("geraete",t)}),e.blatt.melde("meldungen",()=>this._uebersicht()),e.lage.meldungen=()=>{let t=this._stand.filter(n=>n.m.length);return{gefahr:t.some(n=>n.m[0].gefahr),stufe:t.some(n=>n.m[0].stufe==="stoerung")?"stoerung":t.length?"warnung":null,zeilen:this._uebersicht().inhalt}},this._uhr=setInterval(()=>{!document.hidden&&this._modell&&this.aktualisiere(this._hass)},3e4)}ids(e){var n;let t=e==null?void 0:e.entities;if(!this._ids||this._reg!==t){this._reg=t;let i=new Set(["sun.sun"]);for(let r of this._geraete){for(let o of Os(r))for(let a of ks(e,o))i.add(a);for(let o of[...r.werte||[],...(r.stoerung||[]).map(a=>a.entity),(n=r.wartung)==null?void 0:n.entity])o&&i.add(o)}this._ids=[...i]}return this._ids}verbinde(e,t){this._modell=e,this._etage=t}_ort(e){if(e.etage===this._etage||e.objekt)return this._modell.ort(e);let t=this._z.hoehen[e.etage];return t===void 0||e.x===void 0?null:new I(e.x,e.y+Number(t),e.z)}aktualisiere(e){var c,h,u,f;this._hass=e,this._stand=Gf(this._geraete,e,this._z);let t=this._stand.filter(d=>d.m.length),n=t.filter(d=>d.m[0].gefahr).sort((d,g)=>Bi(d.m[0])-Bi(g.m[0])),i=t.filter(d=>d.m[0].stufe==="stoerung").length-n.length,r=t.length-i-n.length;this._stoer.hidden=!t.length,this._stoer.classList.toggle("rot",i+n.length>0);let o=n.length?Kt[n[0].m[0].gefahr].knopf:"warnung";o!==this._bild&&(this._bild=o,this._stoer.firstChild.replaceWith(Dt(o)));let a=t.length===1?`${Us(e,t[0].g)}: ${t[0].m[0].text}`:[...Tn.map(d=>{let g=n.filter(_=>_.m[0].gefahr===d);return g.length&&`${Kt[d].kurz}${g.length===1?`: ${Us(e,g[0].g)}`:` an ${g.length} Stellen`}`}),i&&fd(i,"St\xF6rung","St\xF6rungen"),r&&fd(r,"Warnung","Warnungen")].filter(Boolean).join(", ");this._stoer.lastChild.textContent=a,this._stoer.setAttribute("aria-label",a),this._stoer.title=a;let l=[];for(let{g:d,m:g}of this._stand){let _=(c=g[0])==null?void 0:c.gefahr;if(this._b.waermeAktiv()&&!_)continue;let y=(d.etage===this._etage?g.length||this._b.modus==="geraete"&&d.eingetragen:g.length&&this._etage===this._b.config.uebersicht)?this._ort(d):null;if(!y)continue;let x=((h=g[0])==null?void 0:h.stufe)||"info",A=()=>this._b.oeffneNeben("geraet",d.id,this._b.schilder.lage("geraete",d.id));l.push({id:d.id,p:y,text:x==="info"?"i":"!",icon:_?Kt[_].alarm:null,klasse:`nadel ${x}${_?" gefahr":""}`,rang:_?5+Tn.length-Tn.indexOf(_):{stoerung:4,warnung:3,info:2}[x],titel:`${Us(e,d)}${_?`, ${Ds(_)}`:{stoerung:", St\xF6rung",warnung:", Warnung",info:""}[x]}`,tippen:A,halten:A})}this._b.schilder.setze("geraete",l),this._fahreHin(),(f=(u=this._b.lage).neu)==null||f.call(u),this._b.blatt.aktualisiere()}_fahreHin(){let e=this._hin&&this._geraete.find(n=>n.id===this._hin);if(!e||e.etage!==this._etage)return;this._hin=null;let t=this._ort(e);t&&this._b.viewer.fahreZu(t)}_uebersicht(){let e=this._stand.filter(t=>t.m.length).sort((t,n)=>Bi(t.m[0])-Bi(n.m[0]));return{titel:"Meldungen",unter:e.length?"Antippen zeigt das Ger\xE4t im Modell":"Alles in Ordnung",inhalt:e.map(({g:t,m:n})=>ht(`${n[0].gefahr?Kt[n[0].gefahr].zeile:n[0].stufe==="stoerung"?"\u2757":"\u26A0\uFE0F"} ${Us(this._hass,t)}, ${this._b.etagenName(t.etage)}`,n[0].text,()=>{this._b.modus==="waerme"&&this._b.setzeModus("normal"),this._hin=t.id,t.etage!==this._etage?this._b.wechsle(t.etage):this._fahreHin(),this._b.blatt.oeffne("geraet",t.id)}))}}_datenblatt(e){var g,_,m,p;let t=this._stand.find(y=>y.g.id===e);if(!t)return null;let{g:n,m:i}=t,r=this._hass||{},o=r.entities||{},a=Os(n)[0],l=(_=r.devices)==null?void 0:_[(g=o[a])==null?void 0:g.device_id],c=[];for(let y of i){let x=Y("div",`meldung-zeile ${y.stufe}`,y.text);y.seit&&x.append(Y("small","",Iv(y.seit))),c.push(x)}let h=(m=n.werte)!=null&&m.length?n.werte:n.entity?ks(r,n.entity).filter(y=>{var x,A;return((x=r.states)==null?void 0:x[y])&&!((A=o[y])!=null&&A.entity_category)}).slice(0,8):[];h.length&&c.push(Y("h3","","Werte"),...h.map(y=>{var x;return ht(nt(r,{entity:y}),pn(r,y),(x=r.states)!=null&&x[y]?()=>this._b.info(y):null)}));let u=l&&!n.messung?{Hersteller:l.manufacturer,Typ:l.model,Firmware:l.sw_version}:{};for(let[y,x]of Object.entries(n.info||{}))(x||!u[y])&&(u[y]=x);l&&n.messung&&(u["Gemessen \xFCber"]=[l.manufacturer,l.model].filter(Boolean).join(" "));let f=Object.entries(u).filter(([y,x])=>x||y in(n.info||{}));if(f.length&&c.push(Y("h3","","Ger\xE4tedaten"),...f.map(([y,x])=>ht(y,x?String(x):""))),n.wartung){let{letzte:y,naechste:x}=yc(r,n.wartung);c.push(Y("h3","",n.wartung.text||"Wartung"),ht("Zuletzt",y?y.toLocaleDateString("de-DE"):"")),x&&c.push(ht("N\xE4chste",x.toLocaleDateString("de-DE")))}let d=(n.anleitungen||[]).filter(y=>Pv(y.url));if(d.length||n.eingetragen){c.push(Y("h3","","Anleitungen"));for(let y of d){let x=Y("a","",y.name||"Anleitung");x.href=y.url,x.target="_blank",x.rel="noopener noreferrer",c.push(x)}d.length||c.push(Y("small","","noch keine hinterlegt"))}return n.notiz&&c.push(Y("h3","","Notiz"),Y("div","",String(n.notiz))),l&&((p=r.user)!=null&&p.is_admin)&&c.push(Ye("breit","In Home Assistant \xF6ffnen",()=>{history.pushState(null,"",`/config/devices/device/${l.id}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))})),{titel:Us(r,n),unter:this._b.etagenName(n.etage),inhalt:c}}loese(){clearInterval(this._uhr),this._modell=null,this._stoer.remove()}};async function dd(s,{signal:e,fortschritt:t,stille:n=45e3,holen:i=fetch}={}){var h;let r=new AbortController,o=()=>r.abort();e!=null&&e.aborted&&o(),e==null||e.addEventListener("abort",o);let a,l=!1,c=()=>{clearTimeout(a),a=setTimeout(()=>{l=!0,r.abort()},n)};try{c();let u=await i(s,{signal:r.signal});if(!u.ok)throw new Error(`HTTP ${u.status}`);let f=u.headers.get("content-encoding")?0:Number(u.headers.get("content-length"))||0;if(!((h=u.body)!=null&&h.getReader))return await u.arrayBuffer();let d=u.body.getReader(),g=[],_=0;for(;;){c();let{done:y,value:x}=await d.read();if(y)break;g.push(x),_+=x.length,e!=null&&e.aborted||t==null||t(_,f)}let m=new Uint8Array(_),p=0;for(let y of g)m.set(y,p),p+=y.length;return m.buffer}catch(u){throw l&&!(e!=null&&e.aborted)?new Error(`STILLE ${Math.round(n/1e3)}`):u}finally{clearTimeout(a),e==null||e.removeEventListener("abort",o)}}async function pd(s,e){let t=await dd(s,e),[n,i]=new Uint8Array(t,0,Math.min(2,t.byteLength));return n!==31||i!==139?t:typeof DecompressionStream=="undefined"?dd(s.replace(/\.gz(?=$|[?#])/,""),e):new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function md(s,e){let t=n=>(n/1e6).toFixed(1).replace(".",",");return e>=s&&e?`Modell wird geladen \u2026 ${Math.floor(s/e*100)} % von ${t(e)} MB`:`Modell wird geladen \u2026 ${t(s)} MB`}var Lv=.15,gd=s=>{let e=s.replace(/^.*(boden|floor)[_ -]?/i,"").replace(/[_-]+/g," ").trim()||s;return e[0].toUpperCase()+e.slice(1)};function Nv(s){var t,n,i;let e=new Map;for(let r of Object.values(((t=s.waerme)==null?void 0:t.etagen)||{}).flat())e.set(r.boden,{boden:r.boden,name:r.name,punkte:r.punkte,dazu:[]});for(let r of s.licht.raeume)e.has(r)||e.set(r,{boden:r,name:gd(r),punkte:[],dazu:[]});for(let r of s.raeume)e.set(r.boden,{boden:r.boden,punkte:((n=e.get(r.boden))==null?void 0:n.punkte)||[],name:r.name||((i=e.get(r.boden))==null?void 0:i.name)||gd(r.boden),dazu:r.geraete});return[...e.values()]}var xa=class{constructor(e){this._b=e,this._raeume=Nv(e.config),this._bestand=aa(e.config),e.blatt.melde("raum",t=>this._seite(t),{beimSchliessen:()=>{this._faerbe(null),e.schiebe(0)}})}ids(){return[...this._bestand.map(e=>e.entity),...this._raeume.flatMap(e=>e.punkte.map(t=>t.entity))]}verbinde(e,t){var n;this._modell=e,this._etage=t,this._karte=void 0,this._netz=null,((n=this._b.blatt.offen)==null?void 0:n.art)==="raum"&&this._b.blatt.schliesse()}_lies(){if(this._karte!==void 0)return;let e=this._raeume.map(t=>({r:t,o:this._modell.objekt(t.boden)})).filter(t=>t.o).map(t=>({...t,d:Qn(t.o).dreiecke})).filter(t=>t.d.length);if(this._karte=e.length?Jn(e.map(t=>t.d)):null,this._hier=e.map(({r:t,o:n})=>({r:t,o:n,geraete:this._bestand.filter(i=>t.dazu.includes(i.entity))})),!!this._karte)for(let t of this._bestand)for(let n of t.orte){if(n.etage!==null&&n.etage!==this._etage)continue;let i=this._modell.ort(n),r=i&&this._hier[mc(this._karte,i.x,i.z)-1];r&&!r.geraete.includes(t)&&r.geraete.push(t)}}tippe(e,t){var a;if(!this._modell||this._etage===this._b.config.uebersicht)return!1;let n=this._b.viewer.stelle(e,t);if(!n)return!1;this._lies();let i=Math.abs(n.normal.y)<.5?Lv:0,r=this._karte&&this._hier[this._karte.nummer(n.punkt.x+n.normal.x*i,n.punkt.z+n.normal.z*i)-1];if(!r)return((a=this._b.blatt.offen)==null?void 0:a.art)==="raum"&&this._b.blatt.schliesse(),!1;this._b.oeffneNeben("raum",r.r.boden,{x:e});let o=this._b.blatt.zeigt("raum",r.r.boden);return this._faerbe(o?r:null),o&&this._b.schiebe(this._b.viewer.projiziere(this._modell.mitte(r.r.boden)).y),!0}_faerbe(e){var n;this._netz&&(this._netz.removeFromParent(),this._netz.geometry.dispose(),this._netz.material.dispose(),this._netz=null);let t=e&&((n=Fi(e.o))==null?void 0:n.geo);t&&(this._netz=new je(t,new _t({color:"#0b6fae",transparent:!0,opacity:.4,depthWrite:!1,toneMapped:!1,side:ot})),this._netz.renderOrder=4,this._netz.raycast=()=>{},this._modell.gruppe.add(this._netz)),this._b.viewer.zeichne()}aktualisiere(e){var t;this._hass=e,((t=this._b.blatt.offen)==null?void 0:t.art)==="raum"&&this._b.blatt.aktualisiere()}_seite(e){var p;let t=(p=this._hier)==null?void 0:p.find(y=>y.r.boden===e);if(!t)return null;let n=this._hass,i=(n==null?void 0:n.states)||{},r=Bs(n,t.geraete.filter(y=>i[y.entity])),o=r.filter(y=>y.licht),a=r.filter(y=>!y.licht&&y.rollladen),l=r.filter(y=>!y.licht&&!y.rollladen),c=l.filter(y=>/^(sensor|binary_sensor)\./.test(y.entity)),h=l.filter(y=>!c.includes(y)),u=o.filter(y=>i[y.entity].state==="on"),f=t.r.punkte.map(y=>Tt(n,y.entity,y.attribute)).filter(y=>y!==null),d=[f.length&&Rt(f.reduce((y,x)=>y+x,0)/f.length),o.length&&(u.length?`${u.length} von ${o.length} ${o.length===1?"Licht":"Lichtern"} an`:"kein Licht an")].filter(Boolean).join(", ").replace(/^kein/,"Kein"),g=[],_=o.filter(y=>y.schalten&&jt(n,y.entity).art==="ok"),m=_.filter(y=>Xf(i[y.entity]));if(m.length&&g.push(this._regler(m,i)),o.length&&g.push(Y("h3","","Licht"),...o.map(y=>this._zeile(y))),_.length>1){let y=_.filter(A=>i[A.entity].state==="on"),x=!y.length;g.push(Ye("breit",x?"Alle Lichter an":"Alle Lichter aus",()=>this._b.schalte((x?_:y).map(A=>A.entity),x,`${t.r.name}: Licht ${x?"an":"aus"}`)))}return a.length&&g.push(Y("h3","","Rolll\xE4den"),...a.map(y=>this._rollo(y))),h.length&&g.push(Y("h3","","Ger\xE4te"),...h.map(y=>this._zeile(y))),c.length&&g.push(Y("h3","","Melder und Messwerte"),...c.map(y=>ht(nt(n,y),pn(n,y.entity),()=>this._b.info(y.entity)))),g.length||g.push(Y("small","","Hier ist noch kein Ger\xE4t eingetragen.")),{titel:t.r.name,unter:d||this._b.etagenName(this._etage),inhalt:g}}_zeile(e){let t=this._hass.states[e.entity],{art:n,an:i}=jt(this._hass,e.entity),r=e.licht?Fs(t):null,o=r!==null?`${r} %`:pn(this._hass,e.entity);return e.schalten?ea(nt(this._hass,e),o,{an:i,weg:n!=="ok",info:()=>this._b.info(e.entity),schalten:()=>this._b.fuehreAus({entity:e.entity,name:e.name,tippen:"schalten"},"tippen")}):ht(nt(this._hass,e),o,()=>this._b.info(e.entity))}_regler(e,t){let n=e.map(l=>Fs(t[l.entity])).filter(l=>l!==null),i=n.length?Math.round(n.reduce((l,c)=>l+c,0)/n.length):0,r=Y("label","helligkeit"),o=Y("b","",i?`${i} %`:"aus"),a=Y("input");return a.type="range",a.min="0",a.max="100",a.setAttribute("value",String(i)),a.setAttribute("aria-label","Helligkeit aller Lichter"),r.style.setProperty("--voll",`${i}%`),a.addEventListener("input",()=>{o.textContent=Number(a.value)?`${a.value} %`:"aus",r.style.setProperty("--voll",`${a.value}%`)}),a.addEventListener("change",()=>this._b.schalte(e.map(l=>l.entity),Number(a.value)>0,`Helligkeit ${o.textContent}`,Number(a.value)?{brightness_pct:Number(a.value)}:{})),r.append(Y("span","","Helligkeit"),o,a),r}_rollo(e){let t=Y("div","zeile rollo"),n=this._hass,i=nt(n,e),r=jt(n,e.entity).art!=="ok";t.append(Ye("dazu",void 0,()=>this._b.info(e.entity))),t.firstChild.append(Y("span","",i),Y("small","",pn(n,e.entity)));for(let[o,a]of[["Auf","open_cover"],["Stopp","stop_cover"],["Zu","close_cover"]]){let l=Ye("klein",o,()=>this._b.fahre(e.entity,a,`${i}: ${o}`));l.disabled=r,l.setAttribute("aria-label",`${i} ${o}`),t.append(l)}return t}loese(){this._netz=null,this._modell=null}};var _d=["pointerdown","keydown","wheel"],xd=[[0,0],[6,4],[12,8],[6,12],[0,8]],zv=s=>`${s.getHours()}:${String(s.getMinutes()).padStart(2,"0")}`;function Dv(s,e,t){let n=i=>!i||["unavailable","unknown"].includes(i.state);return n(t)||!e||e.state===t.state?!1:s.startsWith("event.")?e.state!=="unavailable":!n(e)&&t.state==="on"}var kv=s=>/^(Klar|Sonnig|Teils|Bewölkt|Windig)/.test(s||"")?s[0].toLowerCase()+s.slice(1):s,ya=class{constructor(e){this._b=e,this._c=e.config.ruhe,this._zuletzt=performance.now(),this._alt=new Map,this._el=Y("button","ruhe"),this._el.type="button",this._el.hidden=!0,this._el.setAttribute("aria-label","Karte aufwecken"),this._uhr=Y("span","ruheuhr"),this._tag=Y("span","ruhetag"),this._satz=Y("span","ruhesatz"),this._block=Y("span","ruheblock"),this._block.append(this._uhr,this._tag,this._satz),this._el.append(this._block),this._los=()=>{clearTimeout(this._losUhr),this._losUhr=setTimeout(()=>this.wecke(),60)};for(let t of["pointerup","pointercancel","click"])this._el.addEventListener(t,this._los);e.rahmen.append(this._el),this._regung=t=>{this._zuletzt=performance.now(),this.an&&!t.composedPath().includes(this._el)&&this.wecke()};for(let t of _d)window.addEventListener(t,this._regung,{capture:!0,passive:!0});e.lage.ruhe=()=>this._pruefe(),this._warte()}get an(){return!this._el.hidden}ids(){return["sun.sun",...this._c.temperatur?[this._c.temperatur]:[],...this._c.wecken]}verbinde(){this._da=!0}aktualisiere(e){var t;this._hass=e;for(let n of this._c.wecken){let i=(t=e==null?void 0:e.states)==null?void 0:t[n];Dv(n,this._alt.get(n),i)&&this._regt(),i&&this._alt.set(n,i)}this._pruefe()}_regt(){this._zuletzt=performance.now(),this.wecke()}_gefahr(){var e,t;return!!((t=(e=this._b.lage).meldungen)!=null&&t.call(e).gefahr)}_pruefe(){this.an&&this._gefahr()?this._regt():this.an&&this._schreibe()}_warte(){clearTimeout(this._uhrwerk);let e=this._c.nach-(performance.now()-this._zuletzt);this._uhrwerk=setTimeout(()=>performance.now()-this._zuletzt>=this._c.nach?this._ruhe():this._warte(),Math.max(20,e))}_ruhe(){if(!this._da||this._gefahr()||!this._b.darfRuhen()){this._zuletzt=performance.now(),this._warte();return}this._el.hidden=!1,this._schreibe(),this._b.ruhe(!0,this._nacht()),this._tick()}wecke(){this.an&&(clearTimeout(this._uhrwerk),this._el.hidden=!0,this._b.ruhe(!1,!1),this._zuletzt=performance.now(),this._warte())}_nacht(){var e,t,n;return((n=(t=(e=this._hass)==null?void 0:e.states)==null?void 0:t["sun.sun"])==null?void 0:n.state)==="below_horizon"}_tick(){clearTimeout(this._uhrwerk),this._uhrwerk=setTimeout(()=>{this._schreibe(),this._tick()},60050-Date.now()%6e4)}_schreibe(){var h;let e=new Date,t=this._c.temperatur,n=this._b.lage.wetter,i=t?Tt(this._hass,t,t.startsWith("weather.")?"temperature":void 0):(h=n==null?void 0:n.grad)!=null?h:null,r=(u,f)=>{u.textContent!==f&&(u.textContent=f)};r(this._uhr,zv(e)),r(this._tag,[e.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"}),i!==null&&`${Rt(i)} drau\xDFen`,kv(n==null?void 0:n.text)].filter(Boolean).join(", "));let{text:o="",farbe:a=""}=this._b.lage.satz||{};(this._satz.dataset.lage!==a||this._satz.textContent!==o)&&(this._satz.dataset.lage=a,this._satz.replaceChildren(...o?[Y("i","punkt"),Y("span","",o)]:[]));let[l,c]=xd[e.getMinutes()%xd.length];this._block.style.transform=`translate(${l}px, ${c}px)`,this._b.nachts(this._nacht())}loese(){clearTimeout(this._uhrwerk),clearTimeout(this._losUhr);for(let e of _d)window.removeEventListener(e,this._regung,{capture:!0});this.an&&(this._el.hidden=!0,this._b.ruhe(!1,!1)),this._el.remove()}};var yd=5,vd=2,Uv=2.5,Ov=72,va=class{constructor(e,t){this._platz=e,this._viewer=t,this._schichten=new Map,this._sig=""}get ebene(){return this._platz}setze(e,t){let n=this._schichten.get(e)||new Map,i=new Map,r=n.size!==t.length;for(let o of t){let a=n.get(o.id);if(!a){let h=Y("button");h.type="button",h.addEventListener("click",()=>a.e.tippen()),this._platz.append(h),a={b:h,id:o.id},r=!0}let l=o.icon?`i:${o.icon}`:`t:${o.text}`;if(a.inhalt!==l){if(a.inhalt=l,a.breite=0,o.icon){let h=Y("ha-icon");h.setAttribute("icon",o.icon),a.b.replaceChildren(h)}else a.b.replaceChildren(Y("span","",o.text));r=!0}let c=`schild ${o.klasse}`;a.b.className!==c&&(a.b.className=c,a.breite=0,r=!0),a.b.getAttribute("aria-label")!==o.titel&&a.b.setAttribute("aria-label",o.titel),(!a.e||!a.e.p.equals(o.p))&&(r=!0),a.e=o,n.delete(o.id),i.set(o.id,a)}for(let o of n.values())o.b.remove(),r=!0;this._schichten.set(e,i),r&&(this._sig="",this._spaeter())}_alle(){return[...this._schichten.values()].flatMap(e=>[...e.values()])}_spaeter(){this._wartet||(this._wartet=!0,queueMicrotask(()=>{this._wartet=!1,this._zu||this.platziere()}))}platziere(){let e=this._viewer.kamera,{clientWidth:t,clientHeight:n}=this._platz;if(!t||!n)return;e.updateMatrixWorld();let i=`${e.matrixWorld.elements}|${e.projectionMatrix.elements}|${t}|${n}`;if(i===this._sig)return;this._sig=i;let r=this._alle();for(let c of r)c.breite||(c.breite=c.b.offsetWidth,c.hoehe=c.b.offsetHeight);let o=new I,a=[];for(let c of r){o.copy(c.e.p).project(e);let h=c.e.rand?Uv:1.02;c.sichtbar=o.z<1&&Math.abs(o.x)<h&&Math.abs(o.y)<h,c.sichtbar&&(c.x=(o.x+1)/2*t,c.y=(1-o.y)/2*n,a.push(c))}let l=a.filter(c=>c.e.ganz);for(let c=0;c<(l.length?3:1);c+=1){for(let h of l)h.x=Math.max(h.breite/2+4,Math.min(t-h.breite/2-4,h.x)),h.y=Math.max(h.hoehe/2+4,Math.min(n-h.hoehe/2-Ov,h.y));Fv(a)}for(let c of r)c.b.style.visibility=c.sichtbar?"":"hidden",c.sichtbar&&(c.b.style.transform=`translate(${(c.x-c.breite/2).toFixed(1)}px, ${(c.y-c.hoehe/2).toFixed(1)}px)`)}triff(e,t){var n;return((n=this._alle().filter(i=>i.sichtbar&&Math.abs(i.x-e)<=i.breite/2+yd&&Math.abs(i.y-t)<=i.hoehe/2+yd).sort((i,r)=>(r.e.rang||0)-(i.e.rang||0)||Math.hypot(i.x-e,i.y-t)-Math.hypot(r.x-e,r.y-t))[0])==null?void 0:n.e)||null}lage(e,t){var i;let n=(i=this._schichten.get(e))==null?void 0:i.get(t);return n!=null&&n.sichtbar?{x:n.x,y:n.y}:null}fokus(e,t){var n,i;(i=(n=this._schichten.get(e))==null?void 0:n.get(t))==null||i.b.focus({preventScroll:!0})}leere(){for(let e of this._schichten.keys())this.setze(e,[])}loese(){this._zu=!0;for(let e of this._alle())e.b.remove();this._schichten.clear()}};function Fv(s){for(let e=0;e<25;e+=1){let t=!1;for(let n=0;n<s.length;n+=1)for(let i=n+1;i<s.length;i+=1){let r=s[n],o=s[i],a=(r.breite+o.breite)/2+vd-Math.abs(r.x-o.x),l=(r.hoehe+o.hoehe)/2+vd-Math.abs(r.y-o.y);if(!(a<=.5||l<=.5))if(t=!0,l<=a){let c=(r.y<=o.y?-1:1)*l/2;r.y+=c,o.y-=c}else{let c=(r.x<=o.x?-1:1)*a/2;r.x+=c,o.x-=c}}if(!t)return}}var bd=1.9,Bv=1,Hv=.12,Vv=220;function Gv(s,e,t){let n=e+(t?Bv:bd),[i,r,o,a]=[1/0,-1/0,1/0,-1/0];for(let x=0;x<s.length;x+=3)s[x+1]>=n&&(i=Math.min(i,s[x]),r=Math.max(r,s[x]),o=Math.min(o,s[x+2]),a=Math.max(a,s[x+2]));if(!(r>i)||!(a>o))return null;let l=Math.max(Hv,Math.max(r-i,a-o)/(Vv-5));i-=2*l,o-=2*l;let c=Math.ceil((r-i)/l)+3,h=Math.ceil((a-o)/l)+3,u=new Float32Array(c*h).fill(-1/0),f=s;for(let x=0;x+8<f.length;x+=9){if(Math.max(f[x+1],f[x+4],f[x+7])<n)continue;let A=Math.max(Math.hypot(f[x+3]-f[x],f[x+5]-f[x+2]),Math.hypot(f[x+6]-f[x],f[x+8]-f[x+2]),Math.hypot(f[x+6]-f[x+3],f[x+8]-f[x+5])),L=Math.max(1,Math.ceil(A/(l*.7)));for(let T=0;T<=L;T+=1)for(let v=0;T+v<=L;v+=1){let C=T/L,w=v/L,M=1-C-w,R=M*f[x+1]+C*f[x+4]+w*f[x+7];if(R<n)continue;let z=Math.floor((M*f[x+2]+C*f[x+5]+w*f[x+8]-o)/l)*c+Math.floor((M*f[x]+C*f[x+3]+w*f[x+6]-i)/l);R>u[z]&&(u[z]=R)}}if(t)for(let x=0;x<u.length;x+=1)u[x]<e+bd&&u[x]>-1/0&&t(i+(x%c+.5)*l,o+(Math.floor(x/c)+.5)*l)&&(u[x]=-1/0);for(let x of[Math.max,Math.min]){let A=u.slice();for(let L=2;L<h-2;L+=1)for(let T=2;T<c-2;T+=1){let v=L*c+T;if(A[v]!==-1/0)for(let C=-2;C<=2;C+=1)for(let w=-2;w<=2;w+=1){let M=A[v+C*c+w];M>-1/0&&(u[v]=x(u[v],M))}}}let d=new Uint8Array(c*h),g=[0];for(d[0]=1;g.length;){let x=g.pop(),A=x%c;for(let L of[A>0?x-1:-1,A<c-1?x+1:-1,x-c,x+c])L<0||L>=d.length||d[L]||u[L]>-1/0||(d[L]=1,g.push(L))}let _=[],m=0,p=0;for(let x=0;x<u.length;x+=1)u[x]>-1/0?(m+=u[x],p+=1):(!d[x]||t!=null&&t(i+(x%c+.5)*l,o+(Math.floor(x/c)+.5)*l))&&_.push(x);let y=Float32Array.from(u,x=>x>-1/0?x-.03:NaN);for(let x of _)y[x]=m/p;for(let x=0;x<150;x+=1)for(let A of _){let L=0,T=0;for(let v of[A-1,A+1,A-c,A+c])y[v]===y[v]&&(L+=y[v],T+=1);T&&(y[A]=L/T)}return{hoehe:y,innen:new Set(_),nx:c,nz:h,x0:i,z0:o,zelle:l,bei:(x,A)=>y[Math.floor((A-o)/l)*c+Math.floor((x-i)/l)]}}function Md(s,e,t){let n=Gv(s,e,t);if(!n||!n.innen.size)return null;let i=new Set(n.innen);for(let l of n.innen)for(let c of[-n.nx,0,n.nx])for(let h of[-1,0,1])i.add(l+h+c);let r=[];for(let l=0;l<n.nz-1;l+=1)for(let c=0;c<n.nx-1;c+=1){let h=l*n.nx+c,u=[h,h+n.nx,h+1,h+n.nx+1];if(!(u.some(f=>Number.isNaN(n.hoehe[f]))||!u.some(f=>i.has(f))))for(let f of[0,1,2,2,1,3])r.push(n.x0+(u[f]%n.nx+.5)*n.zelle,n.hoehe[u[f]],n.z0+(Math.floor(u[f]/n.nx)+.5)*n.zelle)}let o=new ct;o.setAttribute("position",new St(r,3));let a=new je(o,new _t({colorWrite:!1,depthWrite:!1,side:ot}));return a.castShadow=!0,a.raycast=()=>{},a}var zn=Math.PI/180,Sr=5,Wv=20;function Tc(s,e,t){let n=(s-946728e6)/864e5,i=(357.529+.98560028*n)*zn,r=(280.459+.98564736*n+1.915*Math.sin(i)+.02*Math.sin(2*i))*zn,o=(23.439-36e-8*n)*zn,a=Math.atan2(Math.cos(o)*Math.sin(r),Math.cos(r)),l=Math.asin(Math.sin(o)*Math.sin(r)),c=((18.697374558+24.06570982441908*n)*15+t)*zn-a,h=e*zn;return{hoehe:Math.asin(Math.sin(h)*Math.sin(l)+Math.cos(h)*Math.cos(l)*Math.cos(c))/zn,azimut:(Math.atan2(-Math.sin(c),Math.tan(l)*Math.cos(h)-Math.sin(h)*Math.cos(c))/zn+360)%360}}function Rc({hoehe:s,azimut:e},t=0){let n=(e-t)*zn,i=Math.cos(s*zn);return[Math.sin(n)*i,Math.sin(s*zn),-Math.cos(n)*i]}var wd=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`,ba=s=>`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;function Xv(s,e,t){let n=[];for(let i=0;i<1440;i+=Sr)Tc(new Date(s.getFullYear(),s.getMonth(),s.getDate(),0,i).getTime(),e,t).hoehe>-.8&&n.push(i);return n.length&&n.length<1440/Sr?{auf:n[0],unter:n[n.length-1]}:null}var Ma=(s,e,t,n,i)=>{let r=Y("input");return Object.assign(r,{type:"range",min:e,max:t,step:n}),r.setAttribute("aria-label",s),r.addEventListener("input",i),r},Sd=(s,e)=>{let t=Y("label","",s);return t.append(e),t},$v=["Nord","Nordost","Ost","S\xFCdost","S\xFCd","S\xFCdwest","West","Nordwest"],Yv=s=>$v[Math.round((s%360+360)%360/45)%8],wa=class{constructor(e){this._b=e,this._gewaehlt=null,this._frei=null,this._nord=e.config.sonne.nord,this._art="zeit",this._knopf=En("sonne",Dt("sonne"),"Sonne",()=>this._klappe(this._feld.hidden)),this._knopf.setAttribute("aria-pressed","false"),this._feld=Y("div","sonnenfeld"),this._uhr=Y("div","uhrzeit"),this._text=Y("span","sonnentext"),this._tag=Y("input"),this._tag.type="date",this._tag.setAttribute("aria-label","Datum"),this._tag.addEventListener("change",()=>{this._tag.value&&this._waehle()});let t=Y("div","datumzeile");t.append(this._text,this._tag);let n=Y("div","sonnenkopf");n.append(this._uhr,t),this._spiel=En("spiel",Dt("spiel"),"Abspielen",()=>this._laeuft?this._halte():this._spiele()),this._arten=new Map([["frei","Von Hand"],["nord","Norden"]].map(([a,l])=>[a,Ye("art",l,()=>this._waehleArt(this._art===a?"zeit":a))])),this._jetzt=Ye("","Jetzt",()=>{this._halte(),this._gewaehlt=null,this._frei=null,this._nord=this._b.config.sonne.nord,this._waehleArt("zeit")}),this._regler=Ma("Uhrzeit",0,1435,Sr,()=>this._waehle()),this._linie=Y("div","tagbogen"),this._knauf=Y("div","knauf");let i=Y("div","kurve");i.append(this._regler,this._linie,this._knauf),this._azimut=Ma("Richtung",0,359,1,()=>this._schiebe()),this._hoehe=Ma("H\xF6he",-10,90,1,()=>this._schiebe()),this._norden=Ma("Norden",-180,180,1,()=>{this._nord=Number(this._norden.value),this._stelle()}),this._zeilen={zeit:[i],frei:[Sd("Richtung",this._azimut),Sd("H\xF6he",this._hoehe)],nord:[this._norden]};let r=Y("div","sonnenmitte");r.append(...Object.values(this._zeilen).flat());let o=Y("div","sonnenarten");o.append(...this._arten.values(),this._jetzt),this._feld.append(n,this._spiel,r,o),this._feld.hidden=!0,this._knopf.hidden=!0,this._takt=()=>this._laufe(),e.viewer.takt.add(this._takt),e.leiste.append(this._knopf),e.fuss.append(this._feld)}ids(){return["sun.sun"]}verbinde(e,t){var a;this._schluessel=null;let n=this._b.config;if(t===n.uebersicht)return;let i=[...new Set([...Object.values(((a=n.waerme)==null?void 0:a.etagen)||{}).flat().map(l=>l.boden),...n.licht.raeume])].map(l=>e.objekt(l)).filter(Boolean).map(Qn).filter(l=>l.dreiecke.length),r=Jn(i.map(l=>l.dreiecke)),o=Md(Zn(e.netze),i.length?Math.max(...i.map(l=>l.hoehe)):0,r?(l,c)=>r.nummer(l,c)>0:void 0);o&&e.gruppe.add(o)}aktualisiere(e){let{latitude:t,longitude:n}=(e==null?void 0:e.config)||{};this._ort=Number.isFinite(t)&&Number.isFinite(n)?{breite:t,laenge:n}:null,this._knopf.hidden=!this._ort||!this._b.config.sonne.regler,this._stelle()}_klappe(e){this._halte(),this._feld.hidden=!e,this._knopf.setAttribute("aria-pressed",String(e)),e||(this._gewaehlt=null,this._frei=null,this._art="zeit"),this._stelle()}_waehleArt(e){this._halte(),this._art=e,e==="frei"?this._frei||(this._frei={azimut:Math.round(this._stand.azimut)%360,hoehe:Math.round(Math.max(-10,this._stand.hoehe))}):this._frei=null,this._stelle()}_waehle(){this._halte();let[e,t,n]=this._tag.value.split("-").map(Number);this._gewaehlt={tag:e?new Date(e,t-1,n):new Date,minute:Number(this._regler.value)},this._stelle()}_schiebe(){this._frei={azimut:Number(this._azimut.value),hoehe:Number(this._hoehe.value)},this._stelle()}_spiele(){var n;let e=((n=this._gewaehlt)==null?void 0:n.tag)||new Date,t=Xv(e,this._ort.breite,this._ort.laenge)||{auf:0,unter:1435};this._laeuft={minute:Math.max(0,t.auf-30),bis:Math.min(1435,t.unter+30),tempo:(t.unter-t.auf+60)/Wv},this._gewaehlt={tag:e,minute:this._laeuft.minute},this._zuletzt=performance.now(),this._stelle(),this._b.viewer.zeichne()}_laufe(){let e=this._laeuft;if(!e)return!1;let t=performance.now(),n=Math.min(1,(t-this._zuletzt)/1e3);return this._zuletzt=t,e.minute=Math.min(e.bis,e.minute+n*e.tempo),e.minute===e.bis&&(this._laeuft=null),this._gewaehlt.minute=Math.round(e.minute),this._stelle(),!!this._laeuft}_halte(){this._laeuft&&(this._laeuft=null,this._zeigeFeld())}_stelle(){var u,f,d;if(!this._ort)return;let{breite:e,laenge:t}=this._ort,n=new Date;this._heute=((u=this._gewaehlt)==null?void 0:u.tag)||n,this._minute=(d=(f=this._gewaehlt)==null?void 0:f.minute)!=null?d:Math.floor((n.getHours()*60+n.getMinutes())/Sr)*Sr;let i=this._heute,r=this._stand=this._frei||Tc(new Date(i.getFullYear(),i.getMonth(),i.getDate(),0,this._minute).getTime(),e,t);this._zeigeFeld();let o=!this._gewaehlt&&!this._frei,a=this._frei?`${r.azimut} ${r.hoehe} ${this._nord}`:`${ba(i)} ${this._minute} ${this._nord} ${o}`;if(a===this._schluessel)return;this._schluessel=a;let{tag:l,nacht:c}=this._b.config.licht,h=Math.max(0,Math.min(1,r.hoehe/12));this._b.viewer.setzeSonne(new I(...Rc(r,this._nord)),{echt:o,himmel:c+(l-c)*fc(r.hoehe),sonne:l*Math.sqrt(h),farbe:new pe("#ff9d52").lerp(new pe("#fff4e2"),Math.max(0,Math.min(1,r.hoehe/25)))})}_zeigeFeld(){if(this._feld.hidden||!this._stand)return;let{azimut:e,hoehe:t}=this._stand,n=this._art==="zeit";for(let[r,o]of this._arten)o.setAttribute("aria-pressed",String(r===this._art));for(let[r,o]of Object.entries(this._zeilen))for(let a of o)a.hidden=r!==this._art;let i=!!this._laeuft;this._spiel.lastChild.textContent!==(i?"Anhalten":"Abspielen")&&(this._spiel.replaceChildren(Dt(i?"halt":"spiel"),Y("span","",i?"Anhalten":"Abspielen")),this._spiel.setAttribute("aria-label",i?"Anhalten":"Abspielen"),this._spiel.title=i?"Anhalten":"Abspielen"),this._spiel.hidden=!n,this._tag.hidden=!n,this._jetzt.disabled=!this._gewaehlt&&!this._frei&&this._nord===this._b.config.sonne.nord,this._regler.value=this._minute,this._regler.setAttribute("aria-valuetext",`${wd(this._minute)} Uhr`),this._tag.value!==ba(this._heute)&&(this._tag.value=ba(this._heute)),this._norden.value=this._nord,this._frei&&(this._azimut.value=e,this._hoehe.value=t),n&&this._zeigeKurve(t),this._uhr.textContent=n?wd(this._minute):this._art==="frei"?`${Math.round(t)}\xB0`:`${this._nord}\xB0`,this._text.textContent=n?`${this._heute.toLocaleDateString("de-DE",{day:"numeric",month:"long"})}, ${t>0?`${Math.round(t)}\xB0 hoch`:"Sonne unten"}`:this._art==="frei"?`${t>0?"hoch":"unter dem Horizont"}, aus ${Yv(e)} (${Math.round(e)}\xB0)`:t<=0?"Ohne Sonne keine Schatten. Stell zuerst mit der Kurve eine Uhrzeit ein, zu der du die Schatten am Haus kennst.":`Schieben, bis die Schatten zu drau\xDFen passen. Dann in die YAML: sonne: { nord: ${this._nord} }`}_zeigeKurve(e){let{breite:t,laenge:n}=this._ort,i=this._heute,r=Math.min(90,90-Math.abs(t)+23.5),o=c=>Math.max(0,Math.min(1,c/r)),a=`${ba(i)} ${t} ${n}`;if(a!==this._kurveFuer){this._kurveFuer=a;let c=[];for(let h=0;h<=1440;h+=15)c.push(`${(h/1440*100).toFixed(2)}% ${(100-100*o(Tc(new Date(i.getFullYear(),i.getMonth(),i.getDate(),0,h).getTime(),t,n).hoehe)).toFixed(1)}%`);this._linie.style.clipPath=`polygon(0% 100%, ${c.join(", ")}, 100% 100%)`}let l=`${(this._minute/1440*100).toFixed(2)}%`;this._knauf.style.left=l,this._knauf.style.setProperty("--hoch",o(e).toFixed(3))}ruhe(e){e&&this._klappe(!1)}loese(){this._laeuft=null,this._b.viewer.takt.delete(this._takt),this._knopf.remove(),this._feld.remove()}};var qv={UG:"Untergeschoss",KG:"Kellergeschoss",EG:"Erdgeschoss",OG:"Obergeschoss",DG:"Dachgeschoss"},Td=s=>s.titel||qv[s.name]||s.name,Ad=/^(ug|kg|keller|untergeschoss|kellergeschoss)/i,Ed=s=>Ad.test(s.name)||Ad.test(s.id)?-1:/^(eg|erdgeschoss)/i.test(s.name)?0:/^(dg|dach)/i.test(s.name)?9:1;function Rd({etagen:s,uebersicht:e,zwilling:t}){let n=(t==null?void 0:t.hoehen)||{},i=s.filter(c=>c.id!==e),r=i.every(c=>Number.isFinite(n[c.id])),o=c=>r?n[c.id]:Ed(c),a=[...i].sort((c,h)=>o(h)-o(c)),l=a.filter(c=>Ed(c)<0).length;return{ids:a.map(c=>c.id),unten:Math.min(l,Math.max(0,a.length-1))}}function jv(s,e,t,n=new Set){let i=(s==null?void 0:s.states)||{},r=[],o=e.filter(u=>i[u]),a=o.filter(u=>i[u].state==="on").length;a?r.push(`${a} ${a===1?"Licht":"Lichter"} an`):o.length&&r.push("Kein Licht an");let l=new Map,c=0,h=0;for(let u of t){let f=Mc(s,u,n.has(u));f&&(f.offen&&l.set(f.art,(l.get(f.art)||0)+1),f.offen===null?h+=1:c+=1)}for(let[u,f]of l)r.push(`${f} ${u==="T\xFCr"&&f>1?"T\xFCren":u==="Tor"&&f>1?"Tore":u} offen`);return!l.size&&c&&!h&&r.push("alles zu"),r.join(", ")}var Sa=class{constructor(e){this._b=e,this._lichter=[],this._sensoren=[],this._alle=aa(e.config),this._tore=new Set(e.config.tore.map(t=>t.entity)),e.lage.neu=()=>this._zeige(),e.blatt.melde("lage",()=>this._seite())}ids(){return this._alle.map(e=>e.entity)}verbinde(e,t){let n=t===this._b.config.uebersicht,i=this._alle.filter(r=>n||r.orte.some(o=>o.etage===null?e.objekt(o.objekt):o.etage===t));this._lichter=i.filter(r=>r.licht).map(r=>r.entity),this._sensoren=i.map(r=>r.entity).filter(r=>/^(binary_sensor|cover)\./.test(r))}aktualisiere(e){this._hass=e,this._zeige()}_kontakte(){let e=this._alle.map(n=>({e:n,o:Mc(this._hass,n.entity,n.tor)})).filter(n=>n.o),t=n=>e.filter(i=>i.o.offen===n).map(i=>i.e);return{offen:t(!0),unklar:t(null),da:e.length>0}}_zeige(){var c,h,u,f;let{meldungen:e}=this._b.lage,{offen:t,unklar:n}=this._kontakte(),i=e?e().stufe:null,r=!!(e&&((c=this._hass)!=null&&c.states)&&!i&&!t.length&&!n.length),o=jv(this._hass,this._lichter,this._sensoren,this._tore);r&&(o=["Alles gut",o.replace(/(, )?alles zu$/,"").replace(/^Kein/,"kein")].filter(Boolean).join(", "));let a=this._b.stand,l=i||(r?"gut":"");a.textContent!==o&&a.replaceChildren(...o?[Y("i","punkt"),Y("span","",o)]:[]),a.dataset.lage!==l&&(a.dataset.lage=l),a.hidden=!o,this._b.lage.satz={text:o,farbe:l},(u=(h=this._b.lage).ruhe)==null||u.call(h),((f=this._b.blatt.offen)==null?void 0:f.art)==="lage"&&this._b.blatt.aktualisiere()}_seite(){let e=this._hass,t=(e==null?void 0:e.states)||{},{meldungen:n}=this._b.lage,{offen:i,unklar:r,da:o}=this._kontakte(),a=(n==null?void 0:n())||{zeilen:[]},l=Bs(e,this._alle.filter(d=>{var g;return d.licht&&((g=t[d.entity])==null?void 0:g.state)==="on"})),c=d=>{let g=d.orte.find(_=>_.etage!==null&&_.etage!==this._b.config.uebersicht);return g?this._b.etagenName(g.etage):""},h=d=>()=>{let g=d.orte.find(_=>_.etage!==null&&_.etage!==this._b.config.uebersicht);g?this._b.zeigeOrt(g):this._b.info(d.entity)},u=[];if(a.zeilen.length&&u.push(Y("h3","","Meldungen"),...a.zeilen),i.length&&u.push(Y("h3","","Offen"),...Bs(e,i).map(d=>ht(nt(e,d),c(d)||"offen",h(d)))),r.length&&u.push(Y("h3","","Antwortet nicht"),...Bs(e,r).map(d=>ht(nt(e,d),c(d)||"unbekannt",h(d)))),l.length){u.push(Y("h3","",l.length===1?"1 Licht an":`${l.length} Lichter an`),...l.map(g=>{let _=[c(g),Fs(t[g.entity])&&`${Fs(t[g.entity])} %`].filter(Boolean).join(", ");return g.schalten?ea(nt(e,g),_,{an:!0,info:h(g),schalten:()=>this._b.fuehreAus({entity:g.entity,name:g.name,tippen:"schalten"},"tippen")}):ht(nt(e,g),_||"an",h(g))}));let d=l.filter(g=>g.schalten).map(g=>g.entity);d.length>1&&u.push(Ye("breit","Alle Lichter ausschalten",()=>this._b.schalte(d,!1,`${d.length} Lichter aus`)))}let f=!a.zeilen.length&&!i.length&&!r.length;return{titel:f&&n?"Alles gut":"Was ist los?",unter:f?o?"Keine Meldung, alles zu":"Keine Meldung":"Ganzes Haus. Antippen zeigt die Stelle",inhalt:u}}loese(){this._b.stand.replaceChildren()}};var Cd=`
  :host { display: block; }
  .rahmen { --fl: #fff; --ink: #1c2024; --leise: #4a535c; --akzent: #0b6fae; --aufakzent: #fff; --spur: #e9edef; --schatten: 0 1px 4px rgba(20,30,40,.22);
    position: relative; overflow: hidden; isolation: isolate; display: flex; flex-direction: column; color: var(--ink);
    border-radius: var(--ha-card-border-radius, 12px); font: 15px/1.35 var(--primary-font-family, Roboto, sans-serif); }
  .rahmen.dunkel { --fl: #2b3136; --ink: #f2f4f5; --leise: #bcc4ca; --akzent: #5bb8ee; --aufakzent: #0c1d28; --spur: #1f2428; --schatten: none; }
  .bild { position: relative; flex: 1 1 0; min-height: 0; }
  .platz { position: absolute; top: 0; right: 0; bottom: 0; left: 0; }
  .platz, .schilder { transform: translateY(var(--hub, 0px)); transition: transform .25s; }
  canvas { display: block; outline: none; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
  button { font: 700 15px/1.2 var(--primary-font-family, Roboto, sans-serif); min-height: 48px; min-width: 44px; padding: 0 14px; border-radius: 12px; border: 0; background: var(--fl); color: var(--ink); cursor: pointer; }
  button:focus-visible { outline: 3px solid var(--akzent); outline-offset: 2px; }
  .zeichen { width: 22px; height: 22px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

  .bar { flex: none; display: flex; align-items: center; min-height: 72px; box-sizing: border-box; padding: 8px 16px; background: var(--fl); box-shadow: var(--schatten); z-index: 1; }
  .etagen { display: flex; flex: none; max-width: 62%; overflow-x: auto; padding: 4px; border-radius: 14px; background: var(--spur); }
  .etagen button { display: flex; align-items: center; justify-content: center; flex: none; padding: 0 14px; border-radius: 10px; background: none; white-space: nowrap; }
  .etagen button:focus-visible { outline-offset: -3px; }
  .etagen [aria-pressed="true"] { background: var(--akzent); color: var(--aufakzent); }
  .hauszeichen { width: 26px; height: 26px; flex: none; margin-right: 8px; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; fill: none; }
  .hauszeichen .voll { fill: currentColor; }
  .titel { flex: 1 1 0; min-width: 0; margin: 0 16px; }
  .name { font-size: 22px; font-weight: 700; line-height: 1.15; }
  .name, .stand { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .stand { display: flex; align-items: center; min-height: 0; max-width: 100%; padding: 4px 8px 4px 0; margin: 0; border-radius: 8px; background: none; color: var(--leise); font-weight: 400; text-align: left; position: relative; }
  .stand::after { content: ""; position: absolute; left: -8px; right: -8px; top: -10px; bottom: -10px; } /* Fl\xE4che zum Antippen */
  .stand span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .punkt { flex: none; width: 10px; height: 10px; margin-right: 8px; border-radius: 50%; background: var(--leise); }
  .stand[data-lage="gut"] .punkt { background: #2e9e4f; }
  .stand[data-lage="warnung"] .punkt { background: #f9a825; }
  .stand[data-lage="stoerung"] .punkt { background: #d32f2f; }
  .leiste { flex: none; display: flex; }
  .leiste button { display: flex; align-items: center; justify-content: center; }
  .leiste .zeichen { margin-right: 8px; }
  .leiste .strom span { min-width: 3.9em; text-align: left; font-variant-numeric: tabular-nums; }
  .leiste button[aria-pressed="true"] { background: var(--akzent); color: var(--aufakzent); }
  .mittel .leiste button { width: 52px; padding: 0; }
  .mittel .leiste .zeichen { margin: 0; }
  .mittel .leiste span { display: none; }
  .mittel .etagen button { padding: 0 10px; }
  .mittel .hauszeichen { margin-right: 6px; }
  .schmal .bar { order: 3; display: block; min-height: 0; padding: 10px 10px 8px; border-radius: 18px 18px 0 0; }
  .schmal .etagen { max-width: none; justify-content: space-between; }
  .schmal .etagen button { flex: 1 0 auto; padding: 0 6px; }
  .schmal .hauszeichen { margin-right: 6px; }
  .schmal .leiste { margin-top: 6px; }
  .schmal .leiste button { flex: 1 1 0; padding: 0 4px; }
  .schmal .titel { position: absolute; left: 18px; right: 18px; top: 14px; margin: 0; pointer-events: none; }
  .schmal .name { font-size: 26px; }
  .schmal .stand { pointer-events: auto; }

  .meldung { position: absolute; left: 50%; top: 45%; transform: translate(-50%, -50%); box-sizing: border-box; width: max-content; max-width: calc(100% - 32px);
    display: flex; flex-direction: column; align-items: center; padding: 14px 18px; border-radius: 12px; text-align: center; z-index: 2;
    background: var(--fl); box-shadow: var(--schatten); }
  .meldung button { margin-top: 12px; background: var(--akzent); color: var(--aufakzent); }
  .schilder { position: absolute; top: 0; right: 0; bottom: 0; left: 0; overflow: hidden; isolation: isolate; pointer-events: none; }
  .schild { position: absolute; left: 0; top: 0; min-width: 0; min-height: 0; padding: 0; box-sizing: border-box; pointer-events: none; will-change: transform; box-shadow: var(--schatten);
    font: 700 13px/1 var(--primary-font-family, Roboto, sans-serif); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .symbol { width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; }
  .symbol ha-icon { --mdc-icon-size: 18px; display: block; width: 18px; height: 18px; }
  .symbol.an { background: #ffd45c; color: #3b2c00; }
  .wert { height: 25px; padding: 0 7px; border-radius: 8px; font-size: 16px; }
  .schmal .symbol { width: 26px; height: 26px; }
  .schmal .wert { height: 22px; padding: 0 5px; font-size: 14px; }
  .symbol.weg, .wert.weg { opacity: .6; }
  .grad { height: 28px; min-width: 50px; padding: 0 7px; border-radius: 8px; font-size: 16px; z-index: 1; }
  .grad.weg { background: #5d6167; color: #fff; }
  .grad.fehlt { background: #a34a18; color: #fff; }
  .nadel { width: 26px; height: 26px; border-radius: 50%; border: 2px solid #fff; background: #0b6fae; color: #fff; font-size: 15px; z-index: 1; }
  .nadel.warnung { background: #f9a825; color: #1b1b1b; z-index: 2; }
  .nadel.stoerung { width: 32px; height: 32px; font-size: 20px; background: #b3261e; z-index: 3; animation: puls 1.6s ease-out infinite; }
  .nadel ha-icon { --mdc-icon-size: 20px; display: block; width: 20px; height: 20px; margin: 0 auto; }
  .nadel.gefahr { width: 36px; height: 36px; z-index: 4; }
  .symbol.alarm { background: #b3261e; color: #fff; }
  @keyframes puls { 0% { box-shadow: 0 0 0 0 rgba(211,47,47,.7); } 100% { box-shadow: 0 0 0 14px rgba(211,47,47,0); } }
  @media (prefers-reduced-motion: reduce) { .nadel.stoerung { animation: none; } }

  .wetterknopf { position: absolute; right: 16px; top: 16px; display: flex; align-items: center; padding: 0 14px 0 11px; box-shadow: var(--schatten); font-variant-numeric: tabular-nums; }
  .wetterknopf .zeichen { margin-right: 7px; width: 24px; height: 24px; }
  .schmal .wetterknopf { right: 10px; top: 12px; }
  .schmal.mitwetter .titel { right: 118px; }
  .ruht .wetterknopf { display: none; }
  .himmel { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: hidden; pointer-events: none; }
  .fall { display: none; position: absolute; left: -30%; top: -40%; width: 160%; height: 180%; transform: rotate(var(--neigung, 0deg)); }
  .regen .fall, .schnee .fall, .schneeregen .fall, .hagel .fall { display: block; }
  .fall i { position: absolute; left: 0; right: 0; top: -280px; bottom: 0; animation: regnet .6s linear infinite; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cg stroke='%235f7f99' stroke-width='1.6' stroke-linecap='round'%3E%3Cpath d='M60 27v16'/%3E%3Cpath d='M41 20v16'/%3E%3Cpath d='M215 169v20'/%3E%3Cpath d='M57 115v15'/%3E%3Cpath d='M45 28v14'/%3E%3Cpath d='M217 175v20'/%3E%3Cpath d='M189 45v15'/%3E%3Cpath d='M149 155v21'/%3E%3Cpath d='M207 24v18'/%3E%3Cpath d='M159 109v14'/%3E%3Cpath d='M114 24v21'/%3E%3C/g%3E%3C/svg%3E"); opacity: .7; }
  .dunkel .fall i { filter: brightness(1.5); }
  .fall.fern i { background-size: 170px 170px; opacity: .45; animation: regnetfern .7s linear infinite; }
  .st1 .fall.nah { display: none; } .st3 .fall i { opacity: 1; animation-duration: .45s; }
  .schnee .fall i, .schneeregen .fall.nah i, .hagel .fall.nah i { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cg fill='%23ffffff' stroke='%238fa3b3' stroke-width='.7'%3E%3Ccircle cx='238' cy='140' r='1.8'/%3E%3Ccircle cx='250' cy='146' r='2.6'/%3E%3Ccircle cx='233' cy='130' r='2.0'/%3E%3Ccircle cx='167' cy='111' r='1.6'/%3E%3Ccircle cx='88' cy='204' r='1.5'/%3E%3Ccircle cx='18' cy='159' r='1.8'/%3E%3Ccircle cx='149' cy='121' r='1.9'/%3E%3Ccircle cx='273' cy='54' r='2.0'/%3E%3Ccircle cx='60' cy='160' r='1.8'/%3E%3Ccircle cx='101' cy='188' r='1.8'/%3E%3Ccircle cx='156' cy='227' r='1.5'/%3E%3Ccircle cx='23' cy='62' r='2.5'/%3E%3Ccircle cx='171' cy='64' r='1.9'/%3E%3Ccircle cx='54' cy='118' r='1.5'/%3E%3Ccircle cx='193' cy='225' r='2.7'/%3E%3Ccircle cx='203' cy='240' r='1.4'/%3E%3C/g%3E%3C/svg%3E"); opacity: .95; animation: schneit 9s linear infinite; }
  .schnee .fall.fern i { background-size: 190px 190px; opacity: .8; animation: schneitfern 11s linear infinite; }
  .hagel .fall.nah i { animation-duration: .8s; }
  .dunkel .schnee .fall i { filter: none; }
  @keyframes regnet { to { transform: translateY(240px); } } @keyframes regnetfern { to { transform: translateY(170px); } }
  @keyframes schneit { to { transform: translateY(280px); } } @keyframes schneitfern { to { transform: translateY(190px); } }
  .blitz { display: none; position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: #fff; opacity: 0; }
  .gewitter .blitz { display: block; animation: blitzt 13s linear infinite; }
  @keyframes blitzt { 0%, 90%, 92%, 95%, 100% { opacity: 0; } 91% { opacity: .4; } 93% { opacity: .22; } }
  .stunde { display: grid; grid-template-columns: 62px 26px minmax(0, 1fr) auto 92px; align-items: center; min-height: 38px; border-top: 1px solid var(--divider-color, rgba(128,128,128,.4)); font-variant-numeric: tabular-nums; }
  .stunde .lage { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-left: 6px; } .regenmenge { text-align: right; font-size: 13px; }

  .stromlinien { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: hidden; }
  .stromlinien path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .fluss { --farbe: #ffc83d; --breit: 5px; }
  .fluss.netz { --farbe: #6db7ea; } .fluss.akku { --farbe: #6fd08c; }
  .fluss.s0 { --breit: 3px; opacity: .55; } .fluss.s1 { --breit: 5px; --dauer: 2.4s; } .fluss.s2 { --breit: 6px; --dauer: 1.7s; } .fluss.s3 { --breit: 7px; --dauer: 1.2s; } .fluss.s4 { --breit: 8px; --dauer: .9s; } .fluss.s5 { --breit: 9px; --dauer: .6s; }
  .fluss .rand { stroke: #1b2226; stroke-width: calc(var(--breit) + 3px); }
  .fluss .ader { stroke: var(--farbe); stroke-width: var(--breit); }
  .fluss .strom { stroke: #1b2226; stroke-width: 3px; stroke-dasharray: .1 23.9; animation: fliesst var(--dauer, 1s) steps(24) infinite; }
  .fluss.steht .strom { display: none; }
  .fluss .pfeil { stroke: #1b2226; stroke-width: 3px; }
  .fluss:not(.steht) .pfeil, .fluss.s0 .pfeil { display: none; }
  @keyframes fliesst { to { stroke-dashoffset: -24; } }
  .kwatt { height: 28px; padding: 0 9px; border-radius: 8px; font-size: 15px; z-index: 1; }
  .kwatt.pv { background: #ffc83d; color: #2b2000; } .kwatt.netz { background: #6db7ea; color: #08202f; } .kwatt.akku { background: #6fd08c; color: #0a2713; }
  .kwatt.haus { height: 34px; font-size: 18px; background: var(--ink); color: var(--fl); z-index: 2; }
  .kwatt.weg { opacity: .7; }
  .strominfo { max-width: 100%; box-sizing: border-box; min-height: 52px; padding: 6px 14px; text-align: left; font-weight: 400; }
  .strominfo strong, .strominfo span { display: block; font-variant-numeric: tabular-nums; }
  .strominfo span { margin-top: 1px; font-size: 13px; color: var(--leise); text-decoration: underline; }

  .unten { position: absolute; left: 16px; right: 16px; bottom: 8px; display: flex; flex-wrap: wrap; align-items: center; pointer-events: none; }
  .unten > * { margin: 0 8px 8px 0; pointer-events: auto; box-shadow: var(--schatten); }
  .hinweis { position: absolute; left: 50%; top: 16px; transform: translateX(-50%); width: max-content; max-width: calc(100% - 32px); box-sizing: border-box; padding: 10px 14px; border-radius: 12px;
    display: flex; align-items: center; background: var(--ink); color: var(--fl); pointer-events: none; z-index: 4; }
  .hinweis button { flex: none; min-height: 44px; margin: -8px -10px -8px 12px; background: none; color: inherit; text-decoration: underline; pointer-events: auto; }
  .rahmen[data-blatt="rechts"]:not(.schmal) .hinweis { left: 16px; transform: none; max-width: calc(100% - 404px); }
  .rahmen[data-blatt="links"]:not(.schmal) .hinweis { left: auto; right: 16px; transform: none; max-width: calc(100% - 404px); }
  .schmal .hinweis { top: 74px; }
  .stoer { display: flex; align-items: center; max-width: 100%; box-sizing: border-box; background: #f9a825; color: #1b1b1b; }
  .stoer.rot { background: #b3261e; color: #fff; }
  .stoer .zeichen { margin-right: 8px; }
  .stoer span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .schmal .unten { left: 10px; right: 10px; bottom: 2px; }
  .schmal .stoer { order: 1; width: 100%; margin-right: 0; justify-content: center; }
  .unten .info { margin-left: auto; margin-right: 0; padding: 0 12px; font-weight: 400; font-size: 13px; color: var(--leise); }
  .legende { padding: 7px 12px; border-radius: 12px; background: var(--fl); font-size: 13px; }
  .skala { display: flex; align-items: center; }
  .balken { width: 110px; height: 8px; margin: 0 6px; border-radius: 4px; }

  .fuss { flex: none; order: 2; position: relative; }
  .sonnenfeld { display: grid; grid-template: "kopf mitte spiel" auto "kopf mitte arten" auto / 180px minmax(0, 1fr) auto; grid-gap: 6px 22px; align-items: center;
    margin: 0 16px 16px; padding: 12px 18px; border-radius: 16px; background: #ffc83d; color: #10292e; }
  .sonnenkopf { grid-area: kopf; }
  .uhrzeit { font-size: 40px; font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums; }
  .datumzeile { position: relative; margin-top: 4px; font-size: 14px; }
  .datumzeile input { position: absolute; left: 0; top: -12px; width: 100%; height: 44px; margin: 0; padding: 0; border: 0; opacity: 0; cursor: pointer; }
  .datumzeile input::-webkit-calendar-picker-indicator { position: absolute; left: 0; top: 0; width: 100%; height: 100%; margin: 0; padding: 0; cursor: pointer; }
  .datumzeile:focus-within .sonnentext { outline: 3px solid #10292e; outline-offset: 3px; }
  .datumzeile input:not([hidden]) { display: block; }
  .sonnenmitte { grid-area: mitte; min-width: 0; }
  .sonnenmitte label { display: flex; align-items: center; font-weight: 700; }
  .sonnenmitte input[type="range"] { flex: 1 1 0; width: 100%; min-width: 0; height: 44px; margin: 0; accent-color: #10292e; touch-action: none; }
  .sonnenmitte label input[type="range"] { margin-left: 12px; }
  .kurve { position: relative; height: 92px; border-bottom: 2px solid #10292e; margin-bottom: 8px; }
  .kurve input[type="range"] { position: absolute; left: -8px; top: 0; width: calc(100% + 16px); height: 100px; opacity: 0; cursor: pointer; z-index: 1; }
  .tagbogen { position: absolute; left: 0; right: 0; top: 14px; bottom: 0; background: #ffe08a; }
  .knauf { position: absolute; top: 0; bottom: -7px; width: 2px; margin-left: -1px; background: #10292e; pointer-events: none; }
  .knauf::after { content: ""; position: absolute; left: -12px; bottom: calc(7px + 76px * var(--hoch, 0) - 12px); width: 26px; height: 26px; border-radius: 50%; background: #10292e; }
  .kurve input:focus-visible ~ .knauf::after { outline: 3px solid #fff; outline-offset: 2px; }
  .sonnenfeld button { min-height: 44px; border-radius: 10px; background: #ffe08a; color: #10292e; }
  .sonnenfeld button:focus-visible { outline-color: #10292e; }
  .sonnenfeld button[aria-pressed="true"], .sonnenfeld .spiel { background: #10292e; color: #fff; }
  .sonnenfeld button:disabled { opacity: .5; cursor: default; }
  .spiel { grid-area: spiel; display: flex; align-items: center; justify-content: center; }
  .spiel .zeichen { margin-right: 8px; }
  .sonnenarten { grid-area: arten; display: grid; grid-template-columns: repeat(3, auto); grid-gap: 6px; }
  .sonnenarten button { padding: 0 11px; font-size: 14px; }
  .schmal .sonnenfeld { grid-template: "kopf spiel" auto "mitte mitte" auto "arten arten" auto / minmax(0, 1fr) auto; grid-gap: 8px; margin: 0 10px 10px; padding: 12px 14px; }
  .schmal .kurve { height: 74px; }
  .schmal .kurve input[type="range"] { height: 82px; }
  .schmal .knauf::after { bottom: calc(7px + 58px * var(--hoch, 0) - 12px); }

  .ruhe { display: block; position: absolute; top: 0; right: 0; bottom: 0; left: 0; z-index: 5; width: 100%; height: 100%; padding: 0; border-radius: 0; background: none; font-weight: 400; text-align: left; touch-action: none; cursor: default; }
  .ruhe::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: radial-gradient(ellipse 78% 66% at 0 0, var(--grund) 68%, transparent); } /* h\xE4lt die Schrift lesbar, auch vor dunklem Dach */
  .schmal .ruhe::before { background: linear-gradient(var(--grund) 24%, transparent 38%); }
  .ruheblock { position: absolute; left: 5%; top: 7%; max-width: 88%; }
  .ruheuhr, .ruhetag { display: block; }
  .ruheuhr { font-size: 120px; font-weight: 700; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
  .ruhetag { margin-top: 10px; font-size: 24px; }
  .ruhesatz { display: flex; align-items: center; margin-top: 14px; font-size: 20px; color: var(--leise); }
  .ruhesatz .punkt { width: 12px; height: 12px; }
  .ruhesatz[data-lage="gut"] .punkt { background: #2e9e4f; }
  .ruhesatz[data-lage="warnung"] .punkt { background: #f9a825; }
  .ruhesatz[data-lage="stoerung"] .punkt { background: #d32f2f; }
  .schmal .ruheuhr { font-size: 84px; }
  .schmal .ruhetag { font-size: 19px; }
  .schmal .ruhesatz { font-size: 17px; }
  .ruht .bar, .ruht .fuss, .ruht .schilder, .ruht .hinweis, .ruht .unten > :not(.stoer) { display: none; }

  .blatt { position: absolute; top: 12px; right: 12px; width: 360px; max-width: calc(100% - 16px); max-height: calc(100% - 24px); box-sizing: border-box; overflow-y: auto; overscroll-behavior: contain; z-index: 3;
    padding: 14px 16px 16px; border-radius: 12px; background: var(--card-background-color, var(--fl)); color: var(--primary-text-color, var(--ink));
    box-shadow: 0 4px 24px rgba(0,0,0,.45); font: 14px/1.4 var(--primary-font-family, sans-serif); }
  .blatt.links { left: 12px; right: auto; max-height: calc(100% - 80px); }
  .schmal .blatt { top: auto; left: 8px; right: 8px; bottom: 8px; width: auto; max-height: 62%; }
  .kopf { display: flex; align-items: flex-start; }
  .kopf div { flex: 1; min-width: 0; margin-right: 8px; }
  .blatt h2 { margin: 0; font-size: 18px; line-height: 1.25; overflow-wrap: anywhere; }
  .blatt h3 { margin: 16px 0 4px; font-size: 14px; }
  .blatt small { color: var(--secondary-text-color, var(--leise)); font-size: 13px; }
  .blatt button { background: none; color: inherit; border: 1px solid var(--divider-color, rgba(128,128,128,.5)); }
  .blatt .zu { padding: 0; font-size: 22px; font-weight: 400; }
  .meldung-zeile { margin-top: 10px; padding: 10px 12px; border-radius: 8px; background: #c62828; color: #fff; }
  .meldung-zeile.warnung { background: #f9a825; color: #1b1b1b; }
  .blatt .meldung-zeile small { display: block; color: inherit; }
  .zeile { display: flex; justify-content: space-between; align-items: center; width: 100%; min-height: 36px; box-sizing: border-box; padding: 4px 0; border: 0;
    border-top: 1px solid var(--divider-color, rgba(128,128,128,.4)); font: inherit; text-align: left; }
  .blatt .zeile[type] { border: 0; border-top: 1px solid var(--divider-color, rgba(128,128,128,.4)); border-radius: 0; min-height: 44px; }
  .zeile span { min-width: 0; overflow-wrap: anywhere; }
  .zeile span:last-child { max-width: 60%; margin-left: 12px; text-align: right; }
  .blatt .dazu { flex: 1 1 0; min-width: 0; min-height: 48px; padding: 4px 8px 4px 0; border: 0; border-radius: 6px; font: inherit; text-align: left; }
  .blatt .dazu span, .blatt .dazu small { display: block; max-width: none; margin: 0; text-align: left; }
  .blatt .wippe { flex: none; position: relative; width: 60px; min-width: 60px; padding: 0; border: 0; }
  .wippe::before { content: ""; position: absolute; left: 6px; top: 10px; width: 48px; height: 28px; border-radius: 14px; background: #8a939b; }
  .wippe::after { content: ""; position: absolute; left: 9px; top: 13px; width: 22px; height: 22px; border-radius: 50%; background: #fff; transition: transform .15s; }
  .wippe[aria-checked="true"]::before { background: #c98a00; }
  .wippe[aria-checked="true"]::after { transform: translateX(20px); }
  .blatt button:disabled { opacity: .45; cursor: default; }
  .blatt .klein { flex: none; min-height: 44px; padding: 0 10px; margin-left: 6px; font-size: 14px; }
  .helligkeit { position: relative; display: flex; justify-content: space-between; align-items: center; height: 60px; margin-top: 14px; padding: 0 18px; overflow: hidden; border-radius: 14px; font-size: 16px;
    color: #2b2000; background: linear-gradient(90deg, #ffc83d var(--voll), #f2e6c4 var(--voll)); }
  .helligkeit input { position: absolute; left: 0; top: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; touch-action: none; }
  .helligkeit:focus-within { outline: 3px solid var(--akzent); outline-offset: 2px; }
  .verbrauch { position: relative; display: flex; justify-content: space-between; align-items: center; width: 100%; box-sizing: border-box; min-height: 48px; padding: 4px 0 10px; font: inherit; text-align: left; }
  .blatt .verbrauch { border: 0; border-radius: 6px; font: inherit; }
  .verbrauch span { min-width: 0; overflow-wrap: anywhere; } .verbrauch b { flex: none; margin-left: 12px; font-variant-numeric: tabular-nums; }
  .anteil { position: absolute; left: 0; bottom: 3px; height: 6px; border-radius: 3px; background: #c98a00; }
  div.verbrauch .anteil { background: #8a939b; }
  .blatt .absatz { display: block; margin-top: 10px; }
  .leerwert { color: var(--secondary-text-color, var(--leise)); }
  .blatt a { display: flex; align-items: center; min-height: 44px; color: var(--primary-color, #4fa3ff); font-weight: 600; }
  .blatt textarea { width: 100%; height: 120px; box-sizing: border-box; margin-top: 6px; background: transparent; color: inherit; border: 1px solid var(--divider-color, rgba(128,128,128,.5)); border-radius: 8px; font: 12px monospace; }
  .blatt .breit { width: 100%; margin-top: 14px; }
  .hinweis:empty, [hidden] { display: none !important; }
`;var Kv=new Set(["on","open","opening","closing","unlocked","cleaning","returning","mowing","playing"]),Pd={light:"mdi:lightbulb",switch:"mdi:power-socket-de",input_boolean:"mdi:toggle-switch",binary_sensor:"mdi:radiobox-marked",sensor:"mdi:gauge",climate:"mdi:thermostat",cover:"mdi:window-shutter",lock:"mdi:lock",camera:"mdi:cctv",vacuum:"mdi:robot-vacuum",lawn_mower:"mdi:robot-mower",fan:"mdi:fan",media_player:"mdi:speaker"},Zv={motion:"mdi:motion-sensor",occupancy:"mdi:motion-sensor",door:"mdi:door",window:"mdi:window-closed-variant",garage_door:"mdi:garage"},Jv=/^°[CF]$/,Id=s=>(s==null?void 0:s.device_class)==="temperature"||Jv.test((s==null?void 0:s.unit_of_measurement)||""),Ld=(s,e,t)=>{var n;return t.has(s.entity)&&((n=e==null?void 0:e.attributes)==null?void 0:n.device_class)!=="outlet"&&!/steckdose/i.test(s.entity)};function Qv(s,e,t){if(s.zeigen)return s.zeigen==="immer";if(s.gefahr)return!1;let[n]=s.entity.split(".");return n==="sensor"?Id(e==null?void 0:e.attributes):!["switch","input_boolean","binary_sensor"].includes(n)||Ld(s,e,t)}var Aa=class{constructor(e){this._b=e,this._hier=[],this._lampen=new Set(e.config.schalter.filter(t=>t.leuchten).map(t=>t.entity)),this._knopf=En("geraete",Dt("geraete"),"Ger\xE4te",()=>e.setzeModus(e.modus==="geraete"?"normal":"geraete")),e.leiste.append(this._knopf)}ids(){return this._b.config.symbole.map(e=>e.entity)}verbinde(e,t){this._hier=this._b.config.symbole.filter(n=>n.etage===t).map(n=>({s:n,p:e.ort(n)})).filter(n=>n.p)}aktualisiere(e){var r,o,a;let t=!this._b.waermeAktiv()&&this._b.modus!=="strom",n=this._b.modus==="geraete";this._knopf.setAttribute("aria-pressed",String(n));let i=[];if(t)for(let{s:l,p:c}of this._hier){let h=(r=e==null?void 0:e.states)==null?void 0:r[l.entity];if(!h||!(n||Qv(l,h,this._lampen)))continue;let[u]=l.entity.split("."),f=ia(l,e),d=f&&br(l,e);if(d&&this._b.config.zwilling&&!this._b.config.zwilling.ignorieren.has(l.entity))continue;let g=["unavailable","unknown"].includes(h.state),_=null;if(l.art==="wert"){let m=u==="climate"?Tt(e,l.entity,"current_temperature"):Id(h.attributes)?Tt(e,l.entity):null;_=g?"\u2013":m!==null?Rt(m):pn(e,l.entity)}i.push({id:l.id,p:c,text:_,icon:_===null?l.icon||(f?Kt[f][d?"alarm":"icon"]:null)||((o=h.attributes)==null?void 0:o.icon)||Zv[(a=h.attributes)==null?void 0:a.device_class]||(u==="switch"&&Ld(l,h,this._lampen)?Pd.light:Pd[u])||"mdi:circle-medium":null,klasse:`${_===null?"symbol":"wert"}${g?" weg":d?" alarm":f?"":Kv.has(h.state)?" an":""}`,titel:`${nt(e,l)}: ${f&&!g?d?Ds(f):Kt[f].ruhig:pn(e,l.entity)}`,rang:l.tippen==="schalten"?1:0,tippen:()=>this._b.fuehreAus(l,"tippen"),halten:()=>this._b.fuehreAus(l,"halten")})}this._b.schilder.setze("symbole",i)}loese(){this._knopf.remove()}};var Ea=class{constructor(e,{tippen:t,halten:n}){this._leinwand=e,this._finger=new Set,this._start=null;let i=r=>{let o=e.getBoundingClientRect();return[r.clientX-o.left,r.clientY-o.top]};this._hoerer={pointerdown:r=>{if(this._finger.add(r.pointerId),this._vergiss(),this._finger.size>1||r.button!==0)return;let[o,a]=i(r);this._start={id:r.pointerId,x:o,y:a},this._uhr=setTimeout(()=>{this._vergiss(),n(o,a)},550)},pointermove:r=>{if(!this._start||r.pointerId!==this._start.id)return;let[o,a]=i(r);Math.hypot(o-this._start.x,a-this._start.y)>9&&this._vergiss()},pointerup:r=>{this._finger.delete(r.pointerId);let o=this._start;this._vergiss(),o&&o.id===r.pointerId&&t(o.x,o.y)},pointercancel:r=>{this._finger.delete(r.pointerId),this._vergiss()},contextmenu:r=>r.preventDefault()};for(let[r,o]of Object.entries(this._hoerer))e.addEventListener(r,o)}_vergiss(){clearTimeout(this._uhr),this._start=null}loese(){this._vergiss();for(let[e,t]of Object.entries(this._hoerer))this._leinwand.removeEventListener(e,t)}};function eb(s,e){let t=(n,i)=>{let r=new Float32Array(e*e);for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){let l=n[o*e+a];for(let c=Math.max(0,o-1);c<=Math.min(e-1,o+1);c+=1)for(let h=Math.max(0,a-1);h<=Math.min(e-1,a+1);h+=1)l=i(l,n[c*e+h]);r[o*e+a]=l}return r};return t(t(s,Math.min),Math.max)}function Nd(s,e=256){let[t,n,i,r]=[1/0,-1/0,1/0,-1/0];for(let f=0;f<s.length;f+=3)t=Math.min(t,s[f]),n=Math.max(n,s[f]),i=Math.min(i,s[f+2]),r=Math.max(r,s[f+2]);if(!(n>t)||!(r>i))return null;let o=n-t,a=r-i,l=new Float32Array(e*e).fill(-1e4),c=f=>(f-t)/o*e,h=f=>(f-i)/a*e,u=(f,d,g)=>{let _=Math.min(e-1,Math.max(0,d))*e+Math.min(e-1,Math.max(0,f));g>l[_]&&(l[_]=g)};for(let f=0;f+8<s.length;f+=9){let[d,g,_,m,p,y,x,A,L]=[c(s[f]),s[f+1],h(s[f+2]),c(s[f+3]),s[f+4],h(s[f+5]),c(s[f+6]),s[f+7],h(s[f+8])],T=(m-d)*(L-_)-(x-d)*(y-_);if(u(Math.floor(d),Math.floor(_),g),u(Math.floor(m),Math.floor(y),p),u(Math.floor(x),Math.floor(L),A),!(Math.abs(T)<1e-9))for(let v=Math.max(0,Math.floor(Math.min(_,y,L)));v<=Math.min(e-1,Math.floor(Math.max(_,y,L)));v+=1)for(let C=Math.max(0,Math.floor(Math.min(d,m,x)));C<=Math.min(e-1,Math.floor(Math.max(d,m,x)));C+=1){let w=C+.5-d,M=v+.5-_,R=(w*(L-_)-(x-d)*M)/T,z=((m-d)*M-w*(y-_))/T;R>=0&&z>=0&&R+z<=1&&u(C,v,g+R*(p-g)+z*(A-g))}}return{feld:eb(l,e),n:e,x0:t,z0:i,bx:o,bz:a}}var Ta={"clear-night":["Klar","mond",0],sunny:["Sonnig","sonne",0],partlycloudy:["Teils bew\xF6lkt","teils",.4],cloudy:["Bew\xF6lkt","wolke",.85],fog:["Nebel","nebel",.9],rainy:["Regen","regen",.9,"regen",2],pouring:["Starkregen","regen",1,"regen",3],snowy:["Schnee","schnee",.9,"schnee",2],"snowy-rainy":["Schneeregen","schnee",.9,"schneeregen",2],hail:["Hagel","schnee",1,"hagel",3],lightning:["Gewitter","blitz",.85],"lightning-rainy":["Gewitter mit Regen","blitz",1,"regen",3],windy:["Windig","wind",.2],"windy-variant":["Windig, Wolken","wind",.6],exceptional:["Unwetter","warnung",.7]},tb={"km/h":1,"m/s":3.6,mph:1.609,kn:1.852,"ft/s":1.097},nb={"mm/h":1,"in/h":25.4,"mm/d":1/24,"in/d":25.4/24},ib={cm:1,mm:.1,m:100,in:2.54},Cc={temperatur:"Temperatur",gefuehlt:"Gef\xFChlt",feuchte:"Luftfeuchte",wind:"Wind",regen:"Regen",schneehoehe:"Schneeh\xF6he",einstrahlung:"Sonnenstrahlung"},Pc=s=>{var e;return((e=Ta[s])==null?void 0:e[0])||null},Ic=s=>{var e;return((e=Ta[s])==null?void 0:e[1])||"wolke"};function sb(s,e,t){let n=jt(s,e),i=n.attribute.unit_of_measurement,r=Tt(s,e);return n.art!=="ok"||r===null?{v:null,grund:n.art==="fehlt"?"nicht vorhanden":"antwortet nicht"}:t&&!(i in t)?{v:null,grund:`misst ${i||"ohne Einheit"}, gebraucht wird ${Object.keys(t)[0]}`}:{v:r*(t?t[i]:1),roh:r,e:i}}var rb=s=>{let e=Math.sin(s*Math.PI/180);return e>0?1098*e*Math.exp(-.057/e):0};function Dd(s,e){var y,x,A,L,T,v,C,w,M;let t=e.entity?jt(s,e.entity):{art:"fehlt",attribute:{}},n=t.attribute,i=t.art==="ok"&&Ta[s.states[e.entity].state]?s.states[e.entity].state:null,r=[],o=(R,z,k,B)=>{var F;if(e[R]){let K=sb(s,e[R],k);if(K.v!==null)return{...K,id:e[R]};r.push({name:R,id:e[R],grund:K.grund})}let q=z&&t.art==="ok"?Tt(s,e.entity,z):null;return q===null?null:{v:q*((F=k==null?void 0:k[B])!=null?F:1),roh:q,e:B}},a=o("temperatur","temperature",null,n.temperature_unit),l=o("wind","wind_speed",tb,n.wind_speed_unit),c=o("windrichtung","wind_bearing",null),h={temperatur:a,gefuehlt:o("gefuehlt","apparent_temperature",null,n.temperature_unit),feuchte:o("feuchte","humidity",null,"%"),wind:l,schneehoehe:o("schneehoehe",null,ib),einstrahlung:null,regen:null},u=a&&(/F/.test(a.e||"")?(a.v-32)*5/9:a.v),[,,f,d=null,g=0]=Ta[i]||[null,null,0],_=t.art==="ok"?Tt(s,e.entity,"cloud_coverage"):null;if(_!==null&&(f=Math.max(d?.7:0,Math.min(1,_/100))),e.regen){let R=null;if(e.regen.startsWith("binary_sensor.")){let z=jt(s,e.regen);z.art==="ok"?R=z.an?2:0:r.push({name:"regen",id:e.regen,grund:z.art==="fehlt"?"nicht vorhanden":"antwortet nicht"})}else h.regen=o("regen",null,nb),R=(x=(y=h.regen)==null?void 0:y.v)!=null?x:null;R>0?(d||(d=u!==null&&u<=0?"schnee":"regen",i=i!=null&&i.startsWith("lightning")?"lightning-rainy":d==="schnee"?"snowy":"rainy"),g=R<1?1:R<5?2:3,f=Math.max(f,.7),i==="pouring"&&g<3?i="rainy":i==="rainy"&&g===3&&(i="pouring")):R===0&&d==="regen"&&(d=null,g=0,i=i==="lightning-rainy"?"lightning":"cloudy")}let m=Number((v=(T=(L=(A=s==null?void 0:s.states)==null?void 0:A["sun.sun"])==null?void 0:L.attributes)==null?void 0:T.elevation)!=null?v:NaN);e.einstrahlung&&(h.einstrahlung=o("einstrahlung",null,{"W/m\xB2":1,"W/m2":1,lx:1/120,klx:1e3/120}),h.einstrahlung&&m>=10&&(f=Math.max(0,Math.min(1,(1-h.einstrahlung.v/rb(m))/.75))));let p=h.schneehoehe?Math.min(1,h.schneehoehe.v/3):e.schneehoehe?0:d==="schnee"?.85:d==="schneeregen"?.4:0;return{art:i,text:Pc(i),zeichen:Ic(i),grad:(C=a==null?void 0:a.v)!=null?C:null,werte:h,fehler:r,richtung:(w=c==null?void 0:c.v)!=null?w:null,wind:(M=l==null?void 0:l.v)!=null?M:0,faellt:d,staerke:g,wolken:f,nebel:i==="fog",gewitter:!!(i!=null&&i.startsWith("lightning")),schnee:p}}var ob=new Set(["rainy","pouring","snowy","snowy-rainy","hail","lightning-rainy"]),zd=s=>ob.has(s.condition)||s.precipitation>=.1&&!(s.precipitation_probability<40),ab=s=>{var e;return(e=s.condition)!=null&&e.startsWith("snowy")?"Schnee":s.condition==="lightning-rainy"?"Gewitter":s.condition==="hail"?"Hagel":"Regen"};function kd(s,e,t=Date.now()){let n=e==="hourly"?36e5:e==="daily"?864e5:432e5;return(s||[]).filter(i=>new Date(i.datetime).getTime()+n>t).slice(0,e==="hourly"?12:7)}var Ra=(s,e)=>{let t=new Date(s.datetime);return e==="hourly"?`${t.getHours()} Uhr`:`${t.toLocaleDateString("de-DE",{weekday:"short",day:"numeric"})}${e==="twice_daily"?s.is_daytime===!1?" nachts":" tags":""}`};function Ud(s,e){if(!s.length)return"";let t=s.length;if(e){let i=s.findIndex((o,a)=>a>0&&!zd(o)),r={schnee:"Schnee",schneeregen:"Schneeregen",hagel:"Hagel"}[e]||"Regen";return i<0?`${r} auch in den n\xE4chsten ${t} Stunden`:`${r} bis etwa ${Ra(s[i],"hourly")}`}let n=s.find((i,r)=>r>0&&zd(i));return n?`${ab(n)} ab etwa ${Ra(n,"hourly")}`:`N\xE4chste ${t} Stunden trocken`}var Od=(s,e=1)=>s.toFixed(e).replace(".",",").replace(/,0$/,""),lb=["Nord","Nordost","Ost","S\xFCdost","S\xFCd","S\xFCdwest","West","Nordwest"],cb=.12,Ca=class{constructor(e){this._b=e,this._c=e.config.wetter,this._bewegt=this._c.bewegung&&!Nn(),this._wolken=0,this._knopf=Ye("wetterknopf",void 0,()=>this._oeffne()),this._text=Y("span",""),this._knopf.append(Dt("wolke"),this._text),this._knopf.hidden=!0;let{ebene:t}=e.schilder;t.parentNode.append(this._knopf),this._himmel=Y("div","himmel"),this._himmel.setAttribute("aria-hidden","true"),this._himmel.hidden=!0;for(let n of["fern","nah"]){let i=Y("div",`fall ${n}`);i.append(Y("i")),this._himmel.append(i)}this._himmel.append(Y("div","blitz")),t.before(this._himmel),e.blatt.melde("wetter",()=>this._seite(),{beimSchliessen:()=>this._kuendige()}),this._nach=()=>this._neige(),e.viewer.nachBild.add(this._nach)}ids(){return["sun.sun",...["entity","temperatur","gefuehlt","feuchte","wind","windrichtung","regen","schneehoehe","einstrahlung"].map(e=>this._c[e]).filter(Boolean)]}verbinde(e,t){var n;this._modell=e,this._oben=t===this._b.config.uebersicht,this._karte=void 0,(n=this._b.viewer.lichtfeld)==null||n.setzeSchnee(0),this._schnee=0}aktualisiere(e){var o,a,l;this._hass=e;let t=this._lage=Dd(e,this._c),{viewer:n}=this._b,i=t.grad!==null?Rt(t.grad):t.text||"";this._knopf.hidden=!i,this._b.rahmen.classList.toggle("mitwetter",!!i),this._text.textContent!==i&&(this._text.textContent=i);let r=t.text?t.zeichen:"waerme";if(r!==this._bild&&(this._bild=r,this._knopf.firstChild.replaceWith(Dt(r))),this._knopf.setAttribute("aria-label",`Wetter: ${[t.text,t.grad!==null&&Rt(t.grad)].filter(Boolean).join(", ")}`),this._b.lage.wetter=t,(a=(o=this._b.lage).ruhe)==null||a.call(o),this._c.effekte){(Math.abs(t.wolken-this._wolken)>=cb||t.wolken===0&&this._wolken)&&(this._wolken=t.wolken,n.setzeWolken(t.wolken)),n.setzeNebel(this._oben&&t.nebel),this._schneie(this._oben?t.schnee:0);let h=`himmel${this._oben&&this._bewegt&&t.faellt?` ${t.faellt} st${t.staerke}`:""}${this._oben&&this._bewegt&&t.gewitter?" gewitter":""}`;this._himmel.className!==h&&(this._himmel.className=h),this._himmel.hidden=h==="himmel",this._neige()}((l=this._b.blatt.offen)==null?void 0:l.art)==="wetter"&&this._b.blatt.aktualisiere()}_schneie(e){let t=this._b.viewer.lichtfeld,n=Math.round(e*20)/20;!t||n===this._schnee||(this._schnee=n,n&&this._karte===void 0&&(this._karte=Nd(Zn(this._modell.netze.filter(i=>!i.material.transparent)))),t.setzeSchnee(this._karte?n:0,this._karte),this._b.viewer.zeichne())}_neige(){if(this._himmel.hidden||!this._lage)return;let{richtung:e,wind:t}=this._lage,n=0;if(e!==null){let i=new I().setFromMatrixColumn(this._b.viewer.kamera.matrixWorld,0);n=Math.round(Math.min(30,t*.55)*new I(...Rc({azimut:e,hoehe:0},this._b.config.sonne.nord)).dot(i))}n!==this._winkel&&(this._winkel=n,this._himmel.style.setProperty("--neigung",`${n}deg`))}_oeffne(){if(this._b.blatt.zeigt("wetter")){this._b.blatt.schliesse();return}this._vorschau=null,this._b.blatt.oeffne("wetter"),this._abonniere()}async _abonniere(){var o,a,l,c,h;let e=this._abo={},{entity:t}=this._c,n=((c=(l=(a=(o=this._hass)==null?void 0:o.states)==null?void 0:a[t])==null?void 0:l.attributes)==null?void 0:c.supported_features)||0,i=n&2?"hourly":n&1?"daily":n&4?"twice_daily":null,r=u=>{this._abo===e&&(this._vorschau=u,this._b.blatt.aktualisiere())};if(!i||!((h=this._hass.connection)!=null&&h.subscribeMessage)){r({grund:t?"Diese Wetter-Entit\xE4t liefert keine Vorhersage":""});return}try{let u=await this._hass.connection.subscribeMessage(f=>r({typ:i,liste:f.forecast||[]}),{type:"weather/subscribe_forecast",forecast_type:i,entity_id:t});this._abo===e?this._ab=u:Fd(u)}catch{r({grund:"Vorhersage gerade nicht erreichbar"})}}_kuendige(){this._abo=null,this._ab&&Fd(this._ab),this._ab=null}_seite(){var o,a;let e=this._lage,t=this._vorschau,n=[];if(!e)return null;let i=t!=null&&t.liste?kd(t.liste,t.typ):[];i.length?n.push(Y("h3","",t.typ==="hourly"?"N\xE4chste Stunden":"N\xE4chste Tage"),...i.map(l=>{var _,m;let c=Y("div","stunde"),h=Dt(Ic(l.condition)),u=Y("span","regenmenge"),f=l.precipitation>0?`${Od(l.precipitation)} ${((m=(_=this._hass.states[this._c.entity])==null?void 0:_.attributes)==null?void 0:m.precipitation_unit)||"mm"}`:"",d=l.precipitation_probability>0?`${Math.round(l.precipitation_probability)} %`:"";u.textContent=[f,d].filter(Boolean).join(", ");let g=Number.isFinite(l.temperature)?`${Math.round(l.temperature)}\xB0${Number.isFinite(l.templow)?` / ${Math.round(l.templow)}\xB0`:""}`:"";return c.append(Y("span","wann",Ra(l,t.typ)),h,Y("span","lage",Pc(l.condition)||""),Y("b","",g),u),c})):t!=null&&t.grund||t!=null&&t.liste?n.push(Y("small","absatz",t.grund||"Keine Vorhersage vorhanden")):this._c.entity&&n.push(Y("small","absatz","Vorhersage wird geladen \u2026"));let r=Object.entries(e.werte).filter(([l,c])=>c&&l!=="temperatur").map(([l,c])=>{let h=l==="wind"&&e.richtung!==null?` aus ${lb[Math.round((e.richtung%360+360)%360/45)%8]}`:"";return ht(Cc[l],l==="gefuehlt"?Rt(c.roh):`${Od(c.roh)} ${c.e||""}${h}`.trim(),c.id?()=>this._b.info(c.id):null)});return r.length&&n.push(Y("h3","","Jetzt"),...r),e.fehler.length&&n.push(Y("h3","","Kein Wert"),...e.fehler.map(l=>ht(Cc[l.name]||"Windrichtung",l.grund,()=>this._b.info(l.id)))),this._c.entity&&((a=(o=this._hass)==null?void 0:o.states)!=null&&a[this._c.entity])&&n.push(Ye("breit","Mehr in Home Assistant",()=>this._b.info(this._c.entity))),{titel:[e.text,e.grad!==null&&Rt(e.grad)].filter(Boolean).join(", ")||"Wetter",unter:(t==null?void 0:t.typ)==="hourly"?Ud(i,e.faellt):"",inhalt:n}}loese(){this._kuendige(),this._b.viewer.nachBild.delete(this._nach),this._modell=null,this._knopf.remove(),this._himmel.remove(),this._b.rahmen.classList.remove("mitwetter")}};function Fd(s){try{Promise.resolve(s()).catch(()=>{})}catch{}}var Bd={type:"change"},Lc={type:"start"},Hd={type:"end"},Pa=new Xn,Vd=new bn,hb=Math.cos(70*Xo.DEG2RAD),Ia=class extends In{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:ki.ROTATE,TWO:ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(b){b.addEventListener("keydown",se),this._domElementKeyEvents=b},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",se),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Bd),n.update(),r=i.NONE},this.update=(function(){let b=new I,W=new qt().setFromUnitVectors(e.up,new I(0,1,0)),O=W.clone().invert(),$=new I,J=new qt,ve=new I,Te=2*Math.PI;return function(vt=null){let Ze=n.object.position;b.copy(Ze).sub(n.target),b.applyQuaternion(W),a.setFromVector3(b),n.autoRotate&&r===i.NONE&&z(M(vt)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let bt=n.minAzimuthAngle,Mt=n.maxAzimuthAngle;isFinite(bt)&&isFinite(Mt)&&(bt<-Math.PI?bt+=Te:bt>Math.PI&&(bt-=Te),Mt<-Math.PI?Mt+=Te:Mt>Math.PI&&(Mt-=Te),bt<=Mt?a.theta=Math.max(bt,Math.min(Mt,a.theta)):a.theta=a.theta>(bt+Mt)/2?Math.max(bt,a.theta):Math.min(Mt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor);let Qt=!1;if(n.zoomToCursor&&T||n.object.isOrthographicCamera)a.radius=he(a.radius);else{let en=a.radius;a.radius=he(a.radius*c),Qt=en!=a.radius}if(b.setFromSpherical(a),b.applyQuaternion(O),Ze.copy(n.target).add(b),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0)),n.zoomToCursor&&T){let en=null;if(n.object.isPerspectiveCamera){let ti=b.length();en=he(ti*c);let yi=ti-en;n.object.position.addScaledVector(A,yi),n.object.updateMatrixWorld(),Qt=!!yi}else if(n.object.isOrthographicCamera){let ti=new I(L.x,L.y,0);ti.unproject(n.object);let yi=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Qt=yi!==n.object.zoom;let vi=new I(L.x,L.y,0);vi.unproject(n.object),n.object.position.sub(vi).add(ti),n.object.updateMatrixWorld(),en=b.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;en!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(en).add(n.object.position):(Pa.origin.copy(n.object.position),Pa.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Pa.direction))<hb?e.lookAt(n.target):(Vd.setFromNormalAndCoplanarPoint(n.object.up,n.target),Pa.intersectPlane(Vd,n.target))))}else if(n.object.isOrthographicCamera){let en=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),en!==n.object.zoom&&(n.object.updateProjectionMatrix(),Qt=!0)}return c=1,T=!1,Qt||$.distanceToSquared(n.object.position)>o||8*(1-J.dot(n.object.quaternion))>o||ve.distanceToSquared(n.target)>o?(n.dispatchEvent(Bd),$.copy(n.object.position),J.copy(n.object.quaternion),ve.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",_e),n.domElement.removeEventListener("pointerdown",ut),n.domElement.removeEventListener("pointercancel",S),n.domElement.removeEventListener("wheel",Q),n.domElement.removeEventListener("pointermove",P),n.domElement.removeEventListener("pointerup",S),n.domElement.getRootNode().removeEventListener("keydown",ye,{capture:!0}),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",se),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,a=new _r,l=new _r,c=1,h=new I,u=new ge,f=new ge,d=new ge,g=new ge,_=new ge,m=new ge,p=new ge,y=new ge,x=new ge,A=new I,L=new ge,T=!1,v=[],C={},w=!1;function M(b){return b!==null?2*Math.PI/60*n.autoRotateSpeed*b:2*Math.PI/60/60*n.autoRotateSpeed}function R(b){let W=Math.abs(b*.01);return Math.pow(.95,n.zoomSpeed*W)}function z(b){l.theta-=b}function k(b){l.phi-=b}let B=(function(){let b=new I;return function(O,$){b.setFromMatrixColumn($,0),b.multiplyScalar(-O),h.add(b)}})(),q=(function(){let b=new I;return function(O,$){n.screenSpacePanning===!0?b.setFromMatrixColumn($,1):(b.setFromMatrixColumn($,0),b.crossVectors(n.object.up,b)),b.multiplyScalar(O),h.add(b)}})(),F=(function(){let b=new I;return function(O,$){let J=n.domElement;if(n.object.isPerspectiveCamera){let ve=n.object.position;b.copy(ve).sub(n.target);let Te=b.length();Te*=Math.tan(n.object.fov/2*Math.PI/180),B(2*O*Te/J.clientHeight,n.object.matrix),q(2*$*Te/J.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(B(O*(n.object.right-n.object.left)/n.object.zoom/J.clientWidth,n.object.matrix),q($*(n.object.top-n.object.bottom)/n.object.zoom/J.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function K(b){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=b:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function X(b){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=b:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ae(b,W){if(!n.zoomToCursor)return;T=!0;let O=n.domElement.getBoundingClientRect(),$=b-O.left,J=W-O.top,ve=O.width,Te=O.height;L.x=$/ve*2-1,L.y=-(J/Te)*2+1,A.set(L.x,L.y,1).unproject(n.object).sub(n.object.position).normalize()}function he(b){return Math.max(n.minDistance,Math.min(n.maxDistance,b))}function fe(b){u.set(b.clientX,b.clientY)}function Ue(b){ae(b.clientX,b.clientX),p.set(b.clientX,b.clientY)}function Ke(b){g.set(b.clientX,b.clientY)}function j(b){f.set(b.clientX,b.clientY),d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let W=n.domElement;z(2*Math.PI*d.x/W.clientHeight),k(2*Math.PI*d.y/W.clientHeight),u.copy(f),n.update()}function te(b){y.set(b.clientX,b.clientY),x.subVectors(y,p),x.y>0?K(R(x.y)):x.y<0&&X(R(x.y)),p.copy(y),n.update()}function de(b){_.set(b.clientX,b.clientY),m.subVectors(_,g).multiplyScalar(n.panSpeed),F(m.x,m.y),g.copy(_),n.update()}function le(b){ae(b.clientX,b.clientY),b.deltaY<0?X(R(b.deltaY)):b.deltaY>0&&K(R(b.deltaY)),n.update()}function Oe(b){let W=!1;switch(b.code){case n.keys.UP:b.ctrlKey||b.metaKey||b.shiftKey?k(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),W=!0;break;case n.keys.BOTTOM:b.ctrlKey||b.metaKey||b.shiftKey?k(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),W=!0;break;case n.keys.LEFT:b.ctrlKey||b.metaKey||b.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),W=!0;break;case n.keys.RIGHT:b.ctrlKey||b.metaKey||b.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),W=!0;break}W&&(b.preventDefault(),n.update())}function Re(b){if(v.length===1)u.set(b.pageX,b.pageY);else{let W=Le(b),O=.5*(b.pageX+W.x),$=.5*(b.pageY+W.y);u.set(O,$)}}function Ge(b){if(v.length===1)g.set(b.pageX,b.pageY);else{let W=Le(b),O=.5*(b.pageX+W.x),$=.5*(b.pageY+W.y);g.set(O,$)}}function N(b){let W=Le(b),O=b.pageX-W.x,$=b.pageY-W.y,J=Math.sqrt(O*O+$*$);p.set(0,J)}function We(b){n.enableZoom&&N(b),n.enablePan&&Ge(b)}function He(b){n.enableZoom&&N(b),n.enableRotate&&Re(b)}function it(b){if(v.length==1)f.set(b.pageX,b.pageY);else{let O=Le(b),$=.5*(b.pageX+O.x),J=.5*(b.pageY+O.y);f.set($,J)}d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let W=n.domElement;z(2*Math.PI*d.x/W.clientHeight),k(2*Math.PI*d.y/W.clientHeight),u.copy(f)}function Me(b){if(v.length===1)_.set(b.pageX,b.pageY);else{let W=Le(b),O=.5*(b.pageX+W.x),$=.5*(b.pageY+W.y);_.set(O,$)}m.subVectors(_,g).multiplyScalar(n.panSpeed),F(m.x,m.y),g.copy(_)}function Xe(b){let W=Le(b),O=b.pageX-W.x,$=b.pageY-W.y,J=Math.sqrt(O*O+$*$);y.set(0,J),x.set(0,Math.pow(y.y/p.y,n.zoomSpeed)),K(x.y),p.copy(y);let ve=(b.pageX+W.x)*.5,Te=(b.pageY+W.y)*.5;ae(ve,Te)}function Fe(b){n.enableZoom&&Xe(b),n.enablePan&&Me(b)}function Ce(b){n.enableZoom&&Xe(b),n.enableRotate&&it(b)}function ut(b){n.enabled!==!1&&(v.length===0&&(n.domElement.setPointerCapture(b.pointerId),n.domElement.addEventListener("pointermove",P),n.domElement.addEventListener("pointerup",S)),!ce(b)&&(Be(b),b.pointerType==="touch"?Pe(b):G(b)))}function P(b){n.enabled!==!1&&(b.pointerType==="touch"?ne(b):Z(b))}function S(b){switch(Se(b),v.length){case 0:n.domElement.releasePointerCapture(b.pointerId),n.domElement.removeEventListener("pointermove",P),n.domElement.removeEventListener("pointerup",S),n.dispatchEvent(Hd),r=i.NONE;break;case 1:let W=v[0],O=C[W];Pe({pointerId:W,pageX:O.x,pageY:O.y});break}}function G(b){let W;switch(b.button){case 0:W=n.mouseButtons.LEFT;break;case 1:W=n.mouseButtons.MIDDLE;break;case 2:W=n.mouseButtons.RIGHT;break;default:W=-1}switch(W){case Di.DOLLY:if(n.enableZoom===!1)return;Ue(b),r=i.DOLLY;break;case Di.ROTATE:if(b.ctrlKey||b.metaKey||b.shiftKey){if(n.enablePan===!1)return;Ke(b),r=i.PAN}else{if(n.enableRotate===!1)return;fe(b),r=i.ROTATE}break;case Di.PAN:if(b.ctrlKey||b.metaKey||b.shiftKey){if(n.enableRotate===!1)return;fe(b),r=i.ROTATE}else{if(n.enablePan===!1)return;Ke(b),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Lc)}function Z(b){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;j(b);break;case i.DOLLY:if(n.enableZoom===!1)return;te(b);break;case i.PAN:if(n.enablePan===!1)return;de(b);break}}function Q(b){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(b.preventDefault(),n.dispatchEvent(Lc),le(ee(b)),n.dispatchEvent(Hd))}function ee(b){let W=b.deltaMode,O={clientX:b.clientX,clientY:b.clientY,deltaY:b.deltaY};switch(W){case 1:O.deltaY*=16;break;case 2:O.deltaY*=100;break}return b.ctrlKey&&!w&&(O.deltaY*=10),O}function ye(b){b.key==="Control"&&(w=!0,n.domElement.getRootNode().addEventListener("keyup",re,{passive:!0,capture:!0}))}function re(b){b.key==="Control"&&(w=!1,n.domElement.getRootNode().removeEventListener("keyup",re,{passive:!0,capture:!0}))}function se(b){n.enabled===!1||n.enablePan===!1||Oe(b)}function Pe(b){switch(Ie(b),v.length){case 1:switch(n.touches.ONE){case ki.ROTATE:if(n.enableRotate===!1)return;Re(b),r=i.TOUCH_ROTATE;break;case ki.PAN:if(n.enablePan===!1)return;Ge(b),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case ki.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;We(b),r=i.TOUCH_DOLLY_PAN;break;case ki.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;He(b),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Lc)}function ne(b){switch(Ie(b),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;it(b),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Me(b),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Fe(b),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Ce(b),n.update();break;default:r=i.NONE}}function _e(b){n.enabled!==!1&&b.preventDefault()}function Be(b){v.push(b.pointerId)}function Se(b){delete C[b.pointerId];for(let W=0;W<v.length;W++)if(v[W]==b.pointerId){v.splice(W,1);return}}function ce(b){for(let W=0;W<v.length;W++)if(v[W]==b.pointerId)return!0;return!1}function Ie(b){let W=C[b.pointerId];W===void 0&&(W=new ge,C[b.pointerId]=W),W.set(b.pageX,b.pageY)}function Le(b){let W=b.pointerId===v[0]?v[1]:v[0];return C[W]}n.domElement.addEventListener("contextmenu",_e),n.domElement.addEventListener("pointerdown",ut),n.domElement.addEventListener("pointercancel",S),n.domElement.addEventListener("wheel",Q,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",ye,{passive:!0,capture:!0}),this.update()}};function Wd(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ct,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=Gd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Gd(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new at(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Nc(s,e){if(e===pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===xr||e===Go){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===xr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var La=class extends jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bc(t)}),this.register(function(t){return new Hc(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new Fc(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new eh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=_i.extractUrlBase(e);o=_i.resolveURL(c,this.path)}else o=_i.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new pr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jd){try{o[Ve.KHR_BINARY_GLTF]=new th(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Ve.KHR_MATERIALS_UNLIT:o[u]=new Oc;break;case Ve.KHR_DRACO_MESH_COMPRESSION:o[u]=new nh(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:o[u]=new ih;break;case Ve.KHR_MESH_QUANTIZATION:o[u]=new sh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ub(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Uc=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Nt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ls(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fo(h),c.distance=u;break;case"spot":c=new Oo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ei(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Oc=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let i=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},Fc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Bc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}},Hc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Gc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Wc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Xc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(a[0],a[1],a[2],Nt),Promise.all(r)}},$c=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Yc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(a[0],a[1],a[2],Nt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(r)}},qc=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},jc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Kc=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Zc=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Jc=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qc=class{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},eh=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==_n.TRIANGLES&&c.mode!==_n.TRIANGLE_STRIP&&c.mode!==_n.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new Ne,m=new I,p=new qt,y=new I(1,1,1),x=new Eo(g.geometry,g.material,f);for(let A=0;A<f;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,A),l.SCALE&&y.fromBufferAttribute(l.SCALE,A),x.setMatrixAt(A,_.compose(m,p,y));for(let A in l)if(A==="_COLOR_0"){let L=l[A];x.instanceColor=new zi(L.array,L.itemSize,L.normalized)}else A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&g.geometry.setAttribute(A,l[A]);lt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},jd="glTF",Ar=12,Xd={JSON:1313821514,BIN:5130562},th=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ar),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ar,r=new DataView(e,Ar),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Xd.JSON){let c=new Uint8Array(e,Ar+o,a);this.content=n.decode(c)}else if(l===Xd.BIN){let c=Ar+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=oh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=oh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Vs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},a,c,Nt,f)})})}},ih=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sh=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},Na=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,y=1-m,x=p-f+u;for(let A=0;A!==a;A++){let L=o[_+A+a],T=o[_+A+l]*h,v=o[g+A+a],C=o[g+A]*h;r[A]=y*L+x*T+m*v+p*C}return r}},fb=new qt,rh=class extends Na{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return fb.fromArray(r).normalize().toArray(r),r}},_n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$d={9728:gt,9729:$t,9984:ic,9985:tr,9986:hs,9987:Cn},Yd={33071:Gn,33648:rr,10497:Li},zc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},db={CUBICSPLINE:void 0,LINEAR:bs,STEP:vs},Dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ps({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pn})),s.DefaultMaterial}function Hi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ei(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mb(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function gb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _b(s){let e,t=s.extensions&&s.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kc(t.attributes):e=s.indices+":"+kc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+kc(s.targets[n]);return e}function kc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ah(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var yb=new Ne,lh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ub,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator!="undefined"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||n||i&&r<98?this.textureLoader=new ko(this.options.manager):this.textureLoader=new Bo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Hi(r,a,i),ei(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(_i.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=zc[i.type],a=Vs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new at(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=zc[i.type],c=Vs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(y);x||(_=new c(a,p*d,i.count*d/h),x=new Ts(_,d/h),t.cache.add(y,x)),m=new Ni(x,l,f%d/h,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),m=new at(_,l,g);if(i.sparse!==void 0){let p=zc.SCALAR,y=Vs[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,A=i.sparse.values.byteOffset||0,L=new y(o[1],x,i.sparse.count*p),T=new c(o[2],A,i.sparse.count*l);a!==null&&(m=new at(m.array.slice(),m.itemSize,m.normalized));for(let v=0,C=L.length;v<C;v++){let w=L[v];if(m.setX(w,T[v*l]),l>=2&&m.setY(w,T[v*l+1]),l>=3&&m.setZ(w,T[v*l+2]),l>=4&&m.setW(w,T[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=$d[f.magFilter]||$t,h.minFilter=$d[f.minFilter]||Cn,h.wrapS=Yd[f.wrapS]||Li,h.wrapT=Yd[f.wrapT]||Li,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new It(_);m.needsUpdate=!0,f(m)}),t.load(_i.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ei(u,o),u.userData.mimeType=o.mimeType||xb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new dr,Xt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new fr,Xt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ps}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ve.KHR_MATERIALS_UNLIT]){let u=i[Ve.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new pe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Nt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ot);let h=r.alphaMode||Dc.OPAQUE;if(h===Dc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Dc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==_t){let u=r.emissiveFactor;a.emissive=new pe().setRGB(u[0],u[1],u[2],Nt)}return r.emissiveTexture!==void 0&&o!==_t&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,xt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ei(u,r),t.associations.set(u,{materials:e}),r.extensions&&Hi(i,u,r),u})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return qd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=_b(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=qd(new ct,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?pb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],m=o[d],p,y=c[d];if(m.mode===_n.TRIANGLES||m.mode===_n.TRIANGLE_STRIP||m.mode===_n.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new So(_,y):new je(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===_n.TRIANGLE_STRIP?p.geometry=Nc(p.geometry,Go):m.mode===_n.TRIANGLE_FAN&&(p.geometry=Nc(p.geometry,xr));else if(m.mode===_n.LINES)p=new Co(_,y);else if(m.mode===_n.LINE_STRIP)p=new Rs(_,y);else if(m.mode===_n.LINE_LOOP)p=new Po(_,y);else if(m.mode===_n.POINTS)p=new Io(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&gb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ei(p,r),m.extensions&&Hi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Hi(i,u[0],r),u[0];let f=new Gt;r.extensions&&Hi(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yt(Xo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ne;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ao(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],_=d.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,x=f.length;y<x;y++){let A=f[y],L=d[y],T=g[y],v=_[y],C=m[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let w=n._createAnimationTracks(A,L,T,v,C);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new Do(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,yb)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ur:c.length>1?h=new Gt:c.length===1?h=c[0]:h=new lt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ei(h,r),r.extensions&&Hi(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Gt;n.name&&(r.name=i.createUniqueName(n.name)),ei(r,n),n.extensions&&Hi(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Xt||f instanceof It)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];xi[r.path]===xi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(xi[r.path]){case xi.weights:c=$n;break;case xi.rotation:c=Yn;break;case xi.position:case xi.scale:c=qn;break;default:n.itemSize===1?c=$n:c=qn;break}let h=i.interpolation!==void 0?db[i.interpolation]:bs,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+xi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ah(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Yn?rh:Na;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vb(s,e,t){let n=e.attributes,i=new Wt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=ah(Vs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=ah(Vs[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Lt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function qd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=oh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return qe.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),ei(s,e),vb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?mb(s,e.targets,t):s})}function bb(s){let e=new No({name:s.name,map:s.map||null,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest,side:s.side,vertexColors:s.vertexColors,depthWrite:s.depthWrite});return s.color&&e.color.copy(s.color),s.emissive&&e.emissive.copy(s.emissive),e}var Mb=s=>{var e,t;return[(e=s.color)==null?void 0:e.getHex(),(t=s.emissive)==null?void 0:t.getHex(),s.opacity,s.transparent,s.alphaTest,s.side,s.vertexColors,s.depthWrite,s.map?[s.map.source.uuid,s.map.wrapS,s.map.wrapT,s.map.channel,s.map.offset.toArray(),s.map.repeat.toArray(),s.map.rotation].join():""].join("|")},wb=.4;function Sb(s,e=40){let t=[],[n,i,r]=[new I,new I,new I];return s.updateWorldMatrix(!0,!0),s.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.attributes.position,l=o.geometry.index,c=l?l.count:a.count;for(let h=0;h+2<c;h+=3){[n,i,r].forEach((f,d)=>f.fromBufferAttribute(a,l?l.getX(h+d):h+d).applyMatrix4(o.matrixWorld)),n.add(i).add(r).divideScalar(3);let u=t.find(f=>f.mitte.distanceTo(n)<wb);u?(u.n+=1,u.mitte.lerp(n,1/u.n)):t.length<e&&t.push({mitte:n.clone(),n:1})}}),t.map(o=>o.mitte)}var za=class s{static async lade(e,t,n,i,r={}){var l;let o=await pd(e,{signal:n,fortschritt:r.fortschritt,holen:r.holen});if((l=r.aufbau)==null||l.call(r),await new Promise(c=>{setTimeout(c,30)}),n!=null&&n.aborted)throw new DOMException("\xFCberholt","AbortError");let a=await new La().parseAsync(o,"");return new s(a.scene,t,i)}constructor(e,t,n){this._lichtfeld=n,this.gruppe=new Gt,this.gruppe.add(e),this.gruppe.updateMatrixWorld(!0),this._namen=new Map,this._punkte=new Map,this.netze=[];let i=new Map;e.traverse(r=>{let o=r.userData.name||r.name;if(o&&!this._namen.has(o)&&this._namen.set(o,r),!r.isMesh||(this.netze.push(r),r.receiveShadow=!0,Array.isArray(r.material)))return;r.castShadow=!r.material.transparent;let a=Mb(r.material);i.has(a)||i.set(a,this._mitLicht(bb(r.material))),r.material.dispose(),r.material=i.get(a)}),this.kasten=new Wt().setFromObject(this.gruppe),this._fasseZusammen(new Set(t))}_mitLicht(e){return this._lichtfeld?this._lichtfeld.haenge(e):e}eigenesMaterial(e){return e.material=this._mitLicht(e.material.clone()),e.material}objekt(e){return this._namen.get(e)||null}mitte(e){let t=this.objekt(e);return t?new Wt().setFromObject(t).getCenter(new I):null}ort({objekt:e,x:t,y:n,z:i}){return e?this.mitte(e):Number.isFinite(t)?new I(t,n,i):null}punkte(e){if(!this._punkte.has(e)){let t=this.objekt(e);this._punkte.set(e,t?Sb(t):[])}return this._punkte.get(e)}_fasseZusammen(e){var i;let t=new Set;for(let r of e)(i=this.objekt(r))==null||i.traverse(o=>t.add(o));let n=new Map;for(let r of this.netze){let o=Object.entries(r.geometry.attributes);if(!(!t.has(r)&&!Array.isArray(r.material)&&!r.isSkinnedMesh&&!r.isInstancedMesh&&!r.morphTargetInfluences&&r.matrixWorld.determinant()>0&&o.every(([,h])=>!h.isInterleavedBufferAttribute)))continue;let l=o.map(([h,u])=>`${h}:${u.itemSize}:${u.array.constructor.name}:${u.normalized}`).sort().join(),c=`${r.material.uuid}|${!!r.geometry.index}|${l}`;n.has(c)||n.set(c,[]),n.get(c).push(r)}for(let r of n.values()){if(r.length<2)continue;let o=r.map(c=>c.geometry.clone().applyMatrix4(c.matrixWorld)),a=Wd(o);if(!a)continue;let l=new je(a,r[0].material);l.castShadow=r[0].castShadow,l.receiveShadow=!0,l.raycast=()=>{},this.gruppe.add(l);for(let c of r)c.visible=!1}}loese(){var t,n,i,r,o;let e=new Set;this.gruppe.traverse(a=>{var l;(l=a.geometry)==null||l.dispose();for(let c of[].concat(a.material||[]))e.add(c)});for(let a of e)(t=a.map)==null||t.dispose(),(o=(r=(i=(n=a.map)==null?void 0:n.source)==null?void 0:i.data)==null?void 0:r.close)==null||o.call(r),a.dispose();this.gruppe.removeFromParent(),this._namen.clear(),this.netze=[]}};var Ab=1.1,Da=class{constructor(e,{hintergrund:t,leistung:n,licht:i,sonne:{an:r},beiVerlust:o,beiGroesse:a}){this.bilder=0,this.modell=null,this.takt=new Set,this.nachBild=new Set,this._platz=e,this._zu=!1,this._beiGroesse=a;let l=n==="niedrig";this._renderer=new bo({antialias:!l}),this._renderer.setPixelRatio(l?1:Math.min(globalThis.devicePixelRatio||1,2)),Object.assign(this._renderer.shadowMap,{enabled:r,type:tc,autoUpdate:!1}),this.sonneLaeuft=!1,this.leinwand=this._renderer.domElement,e.append(this.leinwand),this.szene=new Es,this.szene.background=new pe(t||"#dfe4e6"),this.lichtfeld=i.kegel?new Zo:null;let c=new Uo("#ffffff","#8a8378",1.7);this.szene.add(c);let h=new Ls("#fff4e2",1.5);h.position.set(.5,1,.7),this.szene.add(h,h.target),this._umgebung=[c,h].map(u=>({l:u,voll:u.intensity})),this.kamera=new yt(40,1,.1,500),this._steuerung=new Ia(this.kamera,this.leinwand),this._steuerung.maxPolarAngle=Math.PI*.49,this._steuerung.addEventListener("change",()=>this.zeichne()),this._steuerung.addEventListener("start",()=>{this._flug=null}),this.takt.add(u=>this._fliege(u)),this._verlust=u=>{u.preventDefault(),o(!0)},this._zurueck=()=>{var u;(u=this.lichtfeld)==null||u.vergissSchatten(),this.erneuereSchatten(),o(!1),this.zeichne()},this.leinwand.addEventListener("webglcontextlost",this._verlust),this.leinwand.addEventListener("webglcontextrestored",this._zurueck),this._groesse=new ResizeObserver(()=>this._passeAn()),this._groesse.observe(e),this._passeAn()}zeichne(){this._zu||this._bild||(this._bild=requestAnimationFrame(()=>{var n;if(this._bild=0,!this._sichtbar||this._renderer.getContext().isContextLost())return;let e=performance.now(),t=this._laeuft?Math.min(.1,(e-this._zuletzt)/1e3):1/60;this._zuletzt=e,this._laeuft=!1;for(let i of this.takt)i(t)&&(this._laeuft=!0);(n=this.lichtfeld)==null||n.backe(this._renderer),this._nebele(),this._renderer.render(this.szene,this.kamera),this.bilder+=1;for(let i of this.nachBild)i();this._laeuft&&this.zeichne()}))}setzeHintergrund(e){var t;this.szene.background.set(e),(t=this.szene.fog)==null||t.color.set(e),this.zeichne()}setzeUmgebung(e){this._licht={himmel:e/1.15,sonne:e/1.7,echt:!0},this._mische()}setzeWolken(e){this._wolken=e,this._mische(),this.zeichne()}_mische(){if(!this._licht)return;let[e,t]=this._umgebung,n=this._licht.echt&&this._wolken||0;e.l.intensity=e.voll*this._licht.himmel*1.15*(1-.2*n),t.l.intensity=t.voll*this._licht.sonne*1.7*(1-.93*n)}setzeNebel(e){!!this.szene.fog!=!!e&&(this.szene.fog=e?new Mo(this.szene.background.getHex(),1,100):null,this.zeichne())}_nebele(){if(!this.szene.fog||!this.modell)return;let{center:e,radius:t}=this.modell.kasten.getBoundingSphere(new Lt),n=this.kamera.position.distanceTo(e);this.szene.fog.near=Math.max(.1,n-t*1.2),this.szene.fog.far=n+t*1.1}setzeSonne(e,{himmel:t,sonne:n,farbe:i,echt:r=!0}){if(!this.modell)return;let o=this._umgebung[1],{center:a,radius:l}=this.modell.kasten.getBoundingSphere(new Lt);this.sonneLaeuft||(this.sonneLaeuft=!0,o.l.castShadow=!0,o.l.shadow.mapSize.set(2048,2048),o.l.shadow.bias=-4e-4,o.l.shadow.normalBias=.03),this._licht={himmel:t,sonne:n,echt:r},this._mische(),o.l.color.copy(i),o.l.target.position.copy(a),o.l.position.copy(a).addScaledVector(e,l*2),Object.assign(o.l.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:l*.9,far:l*3.1}),o.l.shadow.camera.updateProjectionMatrix(),this.erneuereSchatten(),this.zeichne()}erneuereSchatten(){this._renderer.shadowMap.needsUpdate=!0}get zeichenaufrufe(){return this._renderer.info.render.calls}_passeAn(){var o;let{clientWidth:e,clientHeight:t}=this._platz;if(this._sichtbar=e>0&&t>0,!this._sichtbar)return;(o=this._beiGroesse)==null||o.call(this,e),this._renderer.setSize(e,t),this.kamera.aspect=e/t;let[n,i,r]=this._versatz||[0,0,1];this.kamera.zoom=r,n||i?this.kamera.setViewOffset(e,t,-n*e,-i*t,e,t):this.kamera.clearViewOffset(),this.kamera.updateProjectionMatrix(),this.zeichne()}versetze(e,t,n){this._versatz=[e,t,n],this._passeAn()}async lade(e,t,n){var o;(o=this._abbruch)==null||o.abort();let i=this._abbruch=new AbortController,r=await za.lade(e,t,i.signal,this.lichtfeld,n);if(this._zu||i.signal.aborted)throw r.loese(),new DOMException("\xFCberholt","AbortError");return this.raeume(),this.modell=r,this.szene.add(r.gruppe),this.zeichne(),r}raeume(){var e;(e=this.modell)==null||e.loese(),this.modell=null,this.zeichne()}get ansicht(){return{kamera:this.kamera.position.toArray(),ziel:this._steuerung.target.toArray()}}zeige(e,t=!1){this._flug=null;let n=this.modell.kasten.getBoundingSphere(new Lt),i=Math.max(n.radius,.5);if(this.kamera.near=i/100,this.kamera.far=i*20,this.kamera.updateProjectionMatrix(),this._steuerung.minDistance=i/20,this._steuerung.maxDistance=i*6,e)this.kamera.position.fromArray(e.kamera),this._steuerung.target.fromArray(e.ziel),t&&this.kamera.position.sub(this._steuerung.target).multiplyScalar(Math.max(1,1.35/this.kamera.aspect)).add(this._steuerung.target);else{let r=new I(.35,.95,.75).normalize();this._steuerung.target.copy(n.center),this.kamera.position.copy(n.center).add(r),this.kamera.lookAt(n.center);let o=this.kamera.quaternion.clone().invert(),a=Math.tan(this.kamera.fov*Math.PI/360)*.82,l=Math.tan(this.kamera.fov*Math.PI/360)*this.kamera.aspect*.94,{min:c,max:h}=this.modell.kasten,u=0;for(let f of[c.x,h.x])for(let d of[c.y,h.y])for(let g of[c.z,h.z]){let _=new I(f,d,g).sub(n.center).applyQuaternion(o);u=Math.max(u,_.z+Math.abs(_.x)/l,_.z+Math.abs(_.y)/a)}this.kamera.position.copy(n.center).addScaledVector(r,u)}this._steuerung.update(),this.zeichne()}fahreHeim(e){let t=this.ansicht;this.zeige(e,!0);let n=this.ansicht;this.zeige(t),this.fahre(n)}fahre(e){if(Nn()){this._flug=null,this.kamera.position.fromArray(e.kamera),this._steuerung.target.fromArray(e.ziel),this._steuerung.update(),this.zeichne();return}this._flug={t:0,von:[this.kamera.position.clone(),this._steuerung.target.clone()],nach:[new I(...e.kamera),new I(...e.ziel)]},this.zeichne()}fahreZu(e){let t=this.kamera.position.clone().sub(this._steuerung.target).normalize();t.y=Math.max(t.y,2.6);let{radius:n}=this.modell.kasten.getBoundingSphere(new Lt),i=Math.min(Math.max(7,n*.65),this.kamera.position.distanceTo(e));this.fahre({kamera:e.clone().addScaledVector(t.normalize(),i).toArray(),ziel:e.toArray()})}_fliege(e){let t=this._flug;if(!t)return!1;t.t=Math.min(1,t.t+e/Ab);let n=t.t*t.t*(3-2*t.t);return this.kamera.position.lerpVectors(t.von[0],t.nach[0],n),this._steuerung.target.lerpVectors(t.von[1],t.nach[1],n),this._steuerung.update(),t.t===1&&(this._flug=null),t.t<1}projiziere(e){let t=e.clone().project(this.kamera);return{x:(t.x+1)/2*this._platz.clientWidth,y:(1-t.y)/2*this._platz.clientHeight,sichtbar:t.z<1&&Math.abs(t.x)<=1&&Math.abs(t.y)<=1}}stelle(e,t){if(!this.modell)return null;let n=new gr;n.setFromCamera(new ge(e/this._platz.clientWidth*2-1,1-t/this._platz.clientHeight*2),this.kamera);let i=n.intersectObjects(this.modell.netze,!1).find(o=>o.face&&!o.object.material.transparent);if(!i)return null;let r=i.face.normal.clone().transformDirection(i.object.matrixWorld);return r.dot(n.ray.direction)>0&&r.negate(),{punkt:i.point,normal:r}}triff(e,t,n,i=26){var h,u;if(!this.modell)return null;let r=new Map;for(let f of n.keys())(h=this.modell.objekt(f))==null||h.traverse(d=>r.set(d,f));let o=new gr,a=(f,d)=>{let g=new ge(f/this._platz.clientWidth*2-1,1-d/this._platz.clientHeight*2);o.setFromCamera(g,this.kamera);let _=o.intersectObjects(this.modell.netze,!1).find(m=>r.has(m.object)||!m.object.material.transparent);return _&&r.get(_.object)||null},l=a(e,t);if(l)return l;let c=[];for(let f of new Set(r.values()))for(let d of this.modell.punkte(f)){let g=this.projiziere(d),_=Math.hypot(g.x-e,g.y-t);g.sichtbar&&_<=i&&c.push({name:f,p:g,weg:_})}return c.sort((f,d)=>f.weg-d.weg),((u=c.find(f=>n.get(a(f.p.x,f.p.y))===n.get(f.name)))==null?void 0:u.name)||null}loese(){var e,t,n;this._zu=!0,(e=this._abbruch)==null||e.abort(),cancelAnimationFrame(this._bild),this._groesse.disconnect(),this.leinwand.removeEventListener("webglcontextlost",this._verlust),this.leinwand.removeEventListener("webglcontextrestored",this._zurueck),this._steuerung.dispose(),(t=this.modell)==null||t.loese(),this.modell=null,(n=this.lichtfeld)==null||n.loese(),this._renderer.dispose(),this._renderer.forceContextLoss(),this.leinwand.remove()}};var Kd=["touchstart","touchmove","touchend","touchcancel"],Zd="haus-waerme-an",ch=760,Eb=980,Jd=/^\/api\/live_twin\//,Tb={hell:"#dfe4e6",dunkel:"#1a1e21"},hh=class extends HTMLElement{static getStubConfig(){return{etagen:[{id:"haus",name:"Haus",modell:"/local/haus/haus.glb"}]}}setConfig(e){let t=td(e);this._stoppe(),this._config=t,t.etagen.some(n=>n.id===this._etage)||(this._etage=t.start),this._ansichten=new Map,this._modus=this._gemerkt(t)?"waerme":"normal",this._baue(),this.isConnected&&this._starte()}set hass(e){var t;if(this._hass=e,(t=this._hassDa)==null||t.call(this),this._thema(),!!this._bereit){for(let n of this._bausteine)n.waechter.geaendert(e)&&this._rufe(n,"aktualisiere",e);this._blatt.offen&&performance.now()-(this._blattZeit||0)>1e3&&(this._blattZeit=performance.now(),this._diagnose.aktualisiere(e),this._blatt.aktualisiere())}}get hass(){return this._hass}connectedCallback(){this._config&&this._starte()}disconnectedCallback(){this._stoppe()}getCardSize(){return 10}getGridOptions(){return{columns:"full",min_columns:6}}_thema(){var i,r,o,a,l;if(!this._el)return;let e=!!(this._nachtruhe||((a=(r=(i=this._hass)==null?void 0:i.themes)==null?void 0:r.darkMode)!=null?a:(o=window.matchMedia)!=null&&o.call(window,"(prefers-color-scheme: dark)").matches)),t=!!this._nachtruhe;if(this._dunkel===e&&this._themaNacht===t&&this._themaFuer===this._viewer)return;this._themaNacht=t,this._dunkel=e,this._themaFuer=this._viewer,this._el.rahmen.classList.toggle("dunkel",e);let n=!t&&this._config.hintergrund||Tb[e?"dunkel":"hell"];this._el.rahmen.style.background=n,this._el.rahmen.style.setProperty("--grund",n),(l=this._viewer)==null||l.setzeHintergrund(n)}_gemerkt(e){if(!e.waerme)return!1;try{let t=localStorage.getItem(Zd);if(t!==null)return t==="1"}catch{}return e.waerme.start}_baue(){this.shadowRoot||this.attachShadow({mode:"open"});let e=Y("style","",Cd),t=Y("div","rahmen");t.style.height=this._config.hoehe;let n=Y("div","platz"),i=Y("div","schilder"),r=Y("div","etagen");r.setAttribute("role","group"),r.setAttribute("aria-label","Etage"),r.hidden=this._config.etagen.length<2;let{ids:o,unten:a}=Rd(this._config);for(let x of this._config.etagen){let A=Ye("",void 0,()=>this._wechsle(x.id));A.append(Of(o.length-a,a,x.id===this._config.uebersicht?null:o.indexOf(x.id)),Y("span","",x.name)),A.dataset.etage=x.id,r.append(A)}let l=Y("div","meldung");l.hidden=!0;let c=Y("div","titel"),h=Y("div","name"),u=Ye("stand",void 0,()=>{var x;return(x=this._blatt)==null?void 0:x.oeffne("lage")});u.hidden=!0,c.append(h,u);let f=Y("div","unten"),d=Y("div","hinweis");d.setAttribute("role","status");let g=Y("div","leiste"),_=Y("div","bar");_.append(r,c,g);let m=Y("div","bild");m.append(n,i,d,f);let p=Y("div","fuss"),y=Y("div","blatt");y.setAttribute("role","dialog"),y.hidden=!0,t.append(_,m,p,l,y),this.shadowRoot.replaceChildren(e,t),this._el={rahmen:t,platz:n,schilder:i,etagen:r,meldung:l,hinweis:d,leiste:g,blatt:y,unten:f,fuss:p,name:h,stand:u},this._themaFuer=void 0,this._thema(),this._markiere()}_starte(){if(this._viewer)return;let e=this._config;try{this._viewer=new Da(this._el.platz,{...e,beiVerlust:r=>this._melde(r?"3D-Anzeige wird wiederhergestellt \u2026":null),beiGroesse:r=>{this._el.rahmen.classList.toggle("schmal",r<ch),this._el.rahmen.classList.toggle("mittel",r>=ch&&r<Eb)}})}catch{this._melde("3D-Anzeige nicht m\xF6glich: Dieser Browser unterst\xFCtzt kein WebGL 2.");return}this._thema();let{leinwand:t}=this._viewer;this._wisch=r=>{r.composedPath().some(o=>o===t||o.type==="range")&&r.stopPropagation()};for(let r of Kd)window.addEventListener(r,this._wisch,{capture:!0,passive:!0});this._schilder=new va(this._el.schilder,this._viewer),this._viewer.nachBild.add(()=>this._schilder.platziere()),this._blatt=new Qo(this._el.blatt);let n=this._buehne();this._diagnose=null;let i=[...e.sonne.an?[new wa(n)]:[],new qo(n),new Jo(n),new ga(n),new oa(n)];e.waerme&&i.push(new ta(n)),e.zwilling&&i.push(new _a(n)),e.bewegung&&i.push(new na(n)),i.push(new ra(n)),this._raum=e.raumblatt?new xa(n):null,this._raum&&i.push(this._raum),e.wetter&&i.push(new Ca(n)),e.ruhe&&i.push(new ya(n)),i.push(new Aa(n),...e.energie?[new ma(n)]:[],new Sa(n),this._diagnose=new fa(n)),this._bausteine=i.map(r=>({b:r,waechter:new Yo(o=>r.ids(o))})),this._einzeln=[...e.schalter.filter(r=>r.leuchten||r.farben).flatMap(r=>r.objekte),...e.rolllaeden.map(r=>r.objekt),...e.tore.map(r=>r.objekt)],this._auswahl=new Map(e.schalter.flatMap(r=>r.objekte.map(o=>[o,r.entity]))),this._tippen=new Ea(t,{tippen:(r,o)=>this._bediene(r,o,"tippen"),halten:(r,o)=>this._bediene(r,o,"halten")}),this._lade()}_buehne(){let e=this;return{viewer:this._viewer,config:this._config,schilder:this._schilder,blatt:this._blatt,leiste:this._el.leiste,unten:this._el.unten,fuss:this._el.fuss,stand:this._el.stand,rahmen:this._el.rahmen,lage:{},get modus(){return e._modus},waermeAktiv:()=>{var t,n;return this._modus==="waerme"&&!!((n=(t=this._config.waerme)==null?void 0:t.etagen[this._etage])!=null&&n.length)},setzeModus:t=>this._setzeModus(t),etagenName:t=>{var n;return((n=this._config.etagen.find(i=>i.id===t))==null?void 0:n.name)||t},wechsle:t=>this._wechsle(t),info:t=>this._info(t),fuehreAus:(t,n)=>this._fuehreAus(t,n),schalte:(t,n,i,r)=>this._schalte(t,n,i,r),fahre:(t,n,i)=>this._rufeDienst(i,[{bereich:"cover",dienst:n,daten:{entity_id:t}}]),darfRuhen:()=>this._bereit&&!this.preview&&(this._config.ruhe.handy||!this._el.rahmen.classList.contains("schmal")),ruhe:(t,n)=>this._ruhe(t,n),nachts:t=>{this._nachtruhe=t,this._thema()},schiebe:t=>{let{rahmen:n,blatt:i}=this._el,r=i.offsetTop,o=t&&n.classList.contains("schmal")?Math.min(0,(74+r)/2-t):0;n.style.setProperty("--hub",`${Math.round(o)}px`)},zeigeOrt:t=>this._zeigeOrt(t),kopierKnopf:(t,n)=>this._kopierKnopf(t,n),oeffneNeben:(t,n,i)=>this._blatt.oeffne(t,n,{links:!!(i&&i.x>this._el.rahmen.clientWidth-400&&this._el.rahmen.clientWidth>=ch)})}}_ruhe(e,t){var o,a;let{rahmen:n}=this._el,{etage:i}=this._config.ruhe;if(e){this._blatt.schliesse();for(let l of this._bausteine)(a=(o=l.b).ruhe)==null||a.call(o,!0)}n.classList.toggle("ruht",e),this._nachtruhe=t,this._thema();let r=n.classList.contains("schmal");this._viewer.versetze(...e?r?[0,.12,.9]:[.15,.06,.8]:[0,0,1]),e&&(this._ansichten.delete(i),this._wechsle(i))}_stoppe(){if(this._viewer){this._merkeAnsicht(),clearTimeout(this._hinweisUhr),this._el.hinweis.replaceChildren(),this._bereit=!1;for(let e of Kd)window.removeEventListener(e,this._wisch,{capture:!0});this._tippen.loese();for(let{b:e}of this._bausteine)e.loese();this._blatt.loese(),this._schilder.loese(),this._viewer.loese(),this._viewer=null}}_rufe(e,t,...n){try{e.b[t](...n)}catch(i){e.gemeldet||(e.gemeldet=!0,console.warn(`haus-3d-karte: ${t} fehlgeschlagen`,i))}}_merkeAnsicht(){this._bereit&&this._ansichten.set(this._etage,this._viewer.ansicht)}_markiere(){let e=this._config.etagen.find(t=>t.id===this._etage);this._el.name.textContent=Td(e),this._el.stand.replaceChildren();for(let t of this._el.etagen.children)t.setAttribute("aria-pressed",String(t.dataset.etage===this._etage))}_setzeModus(e){if(this._modus=e,this._config.waerme)try{localStorage.setItem(Zd,e==="waerme"?"1":"0")}catch{}this._bereit&&this._aktualisiere()}_wechsle(e){if(e===this._etage&&this._bereit){this._viewer.fahreHeim(this._config.etagen.find(t=>t.id===e).ansicht);return}e===this._etage||!this._viewer||!this._config.etagen.some(t=>t.id===e)||(this._merkeAnsicht(),this._etage=e,this._markiere(),this._lade())}async _hole(e,t){var n;return Jd.test(e)?(this._hass||await((n=this._warteHass)!=null?n:this._warteHass=new Promise(i=>{this._hassDa=i})),this._hass.fetchWithAuth(e,t)):fetch(e,t)}async _lade(){let e=this._viewer,t=this._config.etagen.find(i=>i.id===this._etage);this._bereit=!1;let n="Modell wird geladen \u2026";this._melde(n);try{let i=await e.lade(t.modell,this._einzeln,{fortschritt:(r,o)=>{let a=md(r,o);a!==n&&this._melde(n=a)},holen:(r,o)=>this._hole(r,o),aufbau:()=>this._melde("Modell wird aufgebaut \u2026")});for(let r of this._bausteine)this._rufe(r,"verbinde",i,t.id);this._ansichten.has(t.id)?e.zeige(this._ansichten.get(t.id)):e.zeige(t.ansicht,!0),this._melde(null),this._bereit=!0,this._aktualisiere(),this._fahreHin(),this.dispatchEvent(new CustomEvent("haus-3d-bereit",{detail:{etage:t.id}}))}catch(i){if(i.name==="AbortError"||e!==this._viewer)return;e.raeume(),this._schilder.leere();let r=Jd.test(t.modell)&&i.message==="HTTP 404"?"Datei liegt nicht in /config/live_twin, oder die Integration HA Live Twin Core ist nicht eingerichtet":/^HTTP/.test(i.message)?i.message:/^STILLE/.test(i.message)?`seit ${i.message.slice(7)} Sekunden kommen keine Daten`:"Datei nicht lesbar oder Verbindung weg";this._melde(`Modell \u201E${t.name}\u201C nicht geladen (${r}).`,()=>this._lade())}}_aktualisiere(){for(let e of this._bausteine)e.waechter.geaendert(this._hass),this._rufe(e,"aktualisiere",this._hass)}_melde(e,t){let n=this._el.meldung;n.hidden=!e,n.replaceChildren(),e&&(n.append(Y("span","",e)),t&&n.append(Ye("","Erneut laden",t)))}_sage(e,t){clearTimeout(this._hinweisUhr);let n=this._sagt={};return this._el.hinweis.replaceChildren(Y("span","",e),...t?[Ye("","R\xFCckg\xE4ngig",t)]:[]),this._hinweisUhr=setTimeout(()=>{this._el.hinweis.replaceChildren()},t?6e3:2500),n}async _rufeDienst(e,t,n){let i=this._sage(e),r=await Promise.allSettled(t.map(async o=>this._hass.callService(o.bereich,o.dienst,o.daten)));if(!(!this._viewer||this._sagt!==i)){if(r.some(o=>o.status==="rejected")){this._sage(`${e.split(":")[0]}: Schalten fehlgeschlagen`);return}n!=null&&n.length&&this._sage(e,()=>this._rufeDienst("R\xFCckg\xE4ngig gemacht",n))}}_schalte(e,t,n,i={}){let r=e.map(a=>{var l,c;return $f(a,(c=(l=this._hass)==null?void 0:l.states)==null?void 0:c[a])}).filter(Boolean),o=new Map;for(let a of e){let l=a.split(".")[0];o.set(l,[...o.get(l)||[],a])}return this._rufeDienst(n,[...o].map(([a,l])=>({bereich:a,dienst:t?"turn_on":"turn_off",daten:{entity_id:l.length===1?l[0]:l,...i}})),r)}_zeigeOrt(e){this._hin=e,this._modus==="waerme"&&this._setzeModus("normal"),e.etage!==this._etage?(this._blatt.schliesse(),this._wechsle(e.etage)):this._fahreHin()}_fahreHin(){var n;let e=this._hin;this._hin=null;let t=e&&e.etage===this._etage&&((n=this._viewer.modell)==null?void 0:n.ort(e));t&&this._viewer.fahreZu(t)}_kopierKnopf(e,t){let n=Ye("breit",e,async()=>{let i=t();try{await navigator.clipboard.writeText(i),this._sage("Kopiert")}catch{let o=Y("textarea");o.readOnly=!0,o.value=i,o.setAttribute("aria-label","Text zum Kopieren"),n.replaceWith(Y("small","","Bitte markieren und von Hand kopieren:"),o),o.focus(),o.select()}});return n}_info(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_bediene(e,t,n){var a;if(!this._bereit||!this._hass)return;let i=this._schilder.triff(e,t);if(i){i[n]();return}let r=this._viewer.triff(e,t,this._auswahl),o=r&&this._config.schalter.find(l=>l.objekte.includes(r));if(o){this._fuehreAus(o,n);return}n==="tippen"&&((a=this._raum)==null||a.tippe(e,t))}async _fuehreAus(e,t){if(e[t]==="nichts"||!this._hass)return;let n=nt(this._hass,e),{art:i,an:r}=jt(this._hass,e.entity);if(i==="fehlt"){this._sage(`${n}: gibt es in Home Assistant nicht`);return}if(e[t]==="info"){this._info(e.entity);return}if(i==="weg"){this._sage(`${n}: nicht erreichbar`);return}await this._schalte([e.entity],!r,`${n}: ${r?"aus":"ein"}geschaltet`)}};customElements.get("haus-3d-karte")||customElements.define("haus-3d-karte",hh);window.customCards=window.customCards||[];window.customCards.some(s=>s.type==="haus-3d-karte")||window.customCards.push({type:"haus-3d-karte",name:"Haus 3D",description:"3D-Hausmodell mit Schaltern, W\xE4rmekarte, Rolll\xE4den, Ger\xE4ten und St\xF6rungen (0.14.0)"});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
