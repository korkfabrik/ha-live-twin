var Un={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},On={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zm=0,mu=1,Nm=2;var od=1,Bc=2,Kn=3,zn=0,Zt=1,lt=2,_i=0,bs=1,So=2,gu=3,_u=4,Dm=5,Ui=100,Um=101,Om=102,Fm=103,Bm=104,Hm=200,Vm=201,Gm=202,Wm=203,oc=204,ac=205,$m=206,Xm=207,jm=208,Ym=209,qm=210,Km=211,Zm=212,Jm=213,Qm=214,eg=0,tg=1,ng=2,Ao=3,ig=4,sg=5,rg=6,og=7,Hc=0,ag=1,lg=2,xi=0,cg=1,hg=2,ug=3,fg=4,dg=5,pg=6,mg=7,xu="attached",gg="detached",ad=300,Ss=301,As=302,lc=303,cc=304,ra=306,Bi=1e3,Zn=1001,yr=1002,bt=1003,Vc=1004;var xs=1005;var Kt=1006,mr=1007;var Ln=1008;var xn=1009,_g=1010,xg=1011,Eo=1012,ld=1013,yi=1014,hn=1015,oa=1016,cd=1017,hd=1018,Es=1020,yg=35902,bg=1021,vg=1022,un=1023,Mg=1024,wg=1025,vs=1026,Ts=1027,si=1028,ud=1029,Sg=1030,fd=1031,dd=1033,Sl=33776,Al=33777,El=33778,Tl=33779,yu=35840,bu=35841,vu=35842,Mu=35843,wu=36196,Su=37492,Au=37496,Eu=37808,Tu=37809,Ru=37810,Cu=37811,Pu=37812,Iu=37813,ku=37814,Lu=37815,zu=37816,Nu=37817,Du=37818,Uu=37819,Ou=37820,Fu=37821,Rl=36492,Bu=36494,Hu=36495,Ag=36283,Vu=36284,Gu=36285,Wu=36286;var Rs=2300,Cs=2301,Cl=2302,$u=2400,Xu=2401,ju=2402,Eg=2500;var pd=0,aa=1,kr=2,Tg=3200,Rg=3201,Gc=0,Cg=1,mi="",Mt="srgb",Ot="srgb-linear",Wc="display-p3",la="display-p3-linear",To="linear",at="srgb",Ro="rec709",Co="p3";var Ki=7680;var Yu=519,Pg=512,Ig=513,kg=514,md=515,Lg=516,zg=517,Ng=518,Dg=519,hc=35044;var qu="300 es",Jn=2e3,Po=2001,Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ku=1234567,gr=Math.PI/180,Ps=180/Math.PI;function Tn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[s&255]+Gt[s>>8&255]+Gt[s>>16&255]+Gt[s>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Bt(s,e,t){return Math.max(e,Math.min(t,s))}function $c(s,e){return(s%e+e)%e}function Ug(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Og(s,e,t){return s!==e?(t-s)/(e-s):0}function _r(s,e,t){return(1-t)*s+t*e}function Fg(s,e,t,n){return _r(s,e,1-Math.exp(-t*n))}function Bg(s,e=1){return e-Math.abs($c(s,e*2)-e)}function Hg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Vg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Gg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Wg(s,e){return s+Math.random()*(e-s)}function $g(s){return s*(.5-Math.random())}function Xg(s){s!==void 0&&(Ku=s);let e=Ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jg(s){return s*gr}function Yg(s){return s*Ps}function qg(s){return(s&s-1)===0&&s!==0}function Kg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function En(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ca={DEG2RAD:gr,RAD2DEG:Ps,generateUUID:Tn,clamp:Bt,euclideanModulo:$c,mapLinear:Ug,inverseLerp:Og,lerp:_r,damp:Fg,pingpong:Bg,smoothstep:Hg,smootherstep:Vg,randInt:Gg,randFloat:Wg,randFloatSpread:$g,seededRandom:Xg,degToRad:jg,radToDeg:Yg,isPowerOfTwo:qg,ceilPowerOfTwo:Kg,floorPowerOfTwo:Zg,setQuaternionFromProperEuler:Jg,normalize:nt,denormalize:En},ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],p=i[3],m=i[6],v=i[1],y=i[4],S=i[7],I=i[2],T=i[5],A=i[8];return r[0]=o*_+a*v+l*I,r[3]=o*p+a*y+l*T,r[6]=o*m+a*S+l*A,r[1]=c*_+h*v+u*I,r[4]=c*p+h*y+u*T,r[7]=c*m+h*S+u*A,r[2]=f*_+d*v+g*I,r[5]=f*p+d*y+g*T,r[8]=f*m+d*S+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new Ue;function gd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qg(){let s=br("canvas");return s.style.display="block",s}var Zu={};function Xc(s){s in Zu||(Zu[s]=!0,console.warn(s))}function e_(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ju=new Ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qu=new Ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xr={[Ot]:{transfer:To,primaries:Ro,toReference:s=>s,fromReference:s=>s},[Mt]:{transfer:at,primaries:Ro,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[la]:{transfer:To,primaries:Co,toReference:s=>s.applyMatrix3(Qu),fromReference:s=>s.applyMatrix3(Ju)},[Wc]:{transfer:at,primaries:Co,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Qu),fromReference:s=>s.applyMatrix3(Ju).convertLinearToSRGB()}},t_=new Set([Ot,la]),Ke={enabled:!0,_workingColorSpace:Ot,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!t_.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Xr[e].toReference,i=Xr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Xr[s].primaries},getTransfer:function(s){return s===mi?To:Xr[s].transfer}};function Ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Il(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zi,uc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zi===void 0&&(Zi=br("canvas")),Zi.width=e.width,Zi.height=e.height;let n=Zi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n_=0,Io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(kl(i[o].image)):r.push(kl(i[o]))}else r=kl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function kl(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?uc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i_=0,Ut=class s extends Nn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Zn,i=Zn,r=Kt,o=Ln,a=un,l=xn,c=s.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Tn(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=ad;Ut.DEFAULT_ANISOTROPY=1;var qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(d+1)/2,I=(m+1)/2,T=(h+f)/4,A=(u+_)/4,x=(g+p)/4;return y>S&&y>I?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=A/n):S>I?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=x/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=A/r,i=x/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends Nn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ut(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Io(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*_,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let I=Math.sqrt(y),T=Math.atan2(I,m*v);p=Math.sin(p*T)/I,a=Math.sin(a*T)/I}let S=a*v;if(l=l*p+f*S,c=c*p+d*S,h=h*p+g*S,u=u*p+_*S,p===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new k,ef=new Jt,Ht=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),Yr.subVectors(this.max,ir),Ji.subVectors(e.a,ir),Qi.subVectors(e.b,ir),es.subVectors(e.c,ir),ci.subVectors(Qi,Ji),hi.subVectors(es,Qi),Pi.subVectors(Ji,es);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Pi.z,Pi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Pi.z,0,-Pi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Pi.y,Pi.x,0];return!zl(t,Ji,Qi,es,Yr)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,Ji,Qi,es,Yr))?!1:(qr.crossVectors(ci,hi),t=[qr.x,qr.y,qr.z],zl(t,Ji,Qi,es,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new k,new k,new k,new k,new k,new k,new k,new k],wn=new k,jr=new Ht,Ji=new k,Qi=new k,es=new k,ci=new k,hi=new k,Pi=new k,ir=new k,Yr=new k,qr=new k,Ii=new k;function zl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ii.fromArray(s,r);let a=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var s_=new Ht,sr=new k,Nl=new k,Pt=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):s_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Nl)),this.expandByPoint(sr.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new k,Dl=new k,Kr=new k,ui=new k,Ul=new k,Zr=new k,Ol=new k,Qn=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Dl.copy(e).add(t).multiplyScalar(.5),Kr.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Dl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Kr),a=ui.dot(this.direction),l=-ui.dot(Kr),c=ui.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Dl).addScaledVector(Kr,f),d}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),i=$n.dot($n)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,i,r){Ul.subVectors(t,e),Zr.subVectors(n,e),Ol.crossVectors(Ul,Zr);let o=this.direction.dot(Ol),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);let l=a*this.direction.dot(Zr.crossVectors(ui,Zr));if(l<0)return null;let c=a*this.direction.dot(Ul.cross(ui));if(c<0||l+c>o)return null;let h=-a*ui.dot(Ol);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,p)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r_,e,o_)}lookAt(e,t,n){let i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),fi.crossVectors(n,an),fi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),fi.crossVectors(n,an)),fi.normalize(),Jr.crossVectors(an,fi),i[0]=fi.x,i[4]=Jr.x,i[8]=an.x,i[1]=fi.y,i[5]=Jr.y,i[9]=an.y,i[2]=fi.z,i[6]=Jr.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],y=n[7],S=n[11],I=n[15],T=i[0],A=i[4],x=i[8],M=i[12],b=i[1],C=i[5],P=i[9],N=i[13],B=i[2],Y=i[6],F=i[10],q=i[14],G=i[3],se=i[7],he=i[11],de=i[15];return r[0]=o*T+a*b+l*B+c*G,r[4]=o*A+a*C+l*Y+c*se,r[8]=o*x+a*P+l*F+c*he,r[12]=o*M+a*N+l*q+c*de,r[1]=h*T+u*b+f*B+d*G,r[5]=h*A+u*C+f*Y+d*se,r[9]=h*x+u*P+f*F+d*he,r[13]=h*M+u*N+f*q+d*de,r[2]=g*T+_*b+p*B+m*G,r[6]=g*A+_*C+p*Y+m*se,r[10]=g*x+_*P+p*F+m*he,r[14]=g*M+_*N+p*q+m*de,r[3]=v*T+y*b+S*B+I*G,r[7]=v*A+y*C+S*Y+I*se,r[11]=v*x+y*P+S*F+I*he,r[15]=v*M+y*N+S*q+I*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+p*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=u*p*c-_*f*c+_*l*d-a*p*d-u*l*m+a*f*m,y=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,S=h*_*c-g*u*c+g*a*d-o*_*d-h*a*m+o*u*m,I=g*u*l-h*_*l-g*a*f+o*_*f+h*a*p-o*u*p,T=t*v+n*y+i*S+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=v*A,e[1]=(_*f*r-u*p*r-_*i*d+n*p*d+u*i*m-n*f*m)*A,e[2]=(a*p*r-_*l*r+_*i*c-n*p*c-a*i*m+n*l*m)*A,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*A,e[4]=y*A,e[5]=(h*p*r-g*f*r+g*i*d-t*p*d-h*i*m+t*f*m)*A,e[6]=(g*l*r-o*p*r-g*i*c+t*p*c+o*i*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*A,e[8]=S*A,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*m-t*u*m)*A,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=I*A,e[13]=(h*_*i-g*u*i+g*n*f-t*_*f-h*n*p+t*u*p)*A,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*A,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,p=o*u,m=a*u,v=l*c,y=l*h,S=l*u,I=n.x,T=n.y,A=n.z;return i[0]=(1-(_+m))*I,i[1]=(d+S)*I,i[2]=(g-y)*I,i[3]=0,i[4]=(d-S)*T,i[5]=(1-(f+m))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(p-v)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ts.set(i[0],i[1],i[2]).length(),o=ts.set(i[4],i[5],i[6]).length(),a=ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);let c=1/r,h=1/o,u=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Jn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===Jn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Po)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Jn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h,g,_;if(a===Jn)g=(o+r)*u,_=-2*u;else if(a===Po)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new k,Sn=new Ne,r_=new k(0,0,0),o_=new k(1,1,1),fi=new k,Jr=new k,an=new k,tf=new Ne,nf=new Jt,Cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a_=0,sf=new k,ns=new Jt,Xn=new Ne,Qr=new k,rr=new k,l_=new k,c_=new Jt,rf=new k(1,0,0),of=new k(0,1,0),af=new k(0,0,1),lf={type:"added"},h_={type:"removed"},is={type:"childadded",child:null},Fl={type:"childremoved",child:null},ht=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new Cn,n=new Jt,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ue}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qr.copy(e):Qr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(rr,Qr,this.up):Xn.lookAt(Qr,rr,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Xn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h_),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,l_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,c_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ht.DEFAULT_UP=new k(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new k,jn=new k,Bl=new k,Yn=new k,ss=new k,rs=new k,cf=new k,Hl=new k,Vl=new k,Gl=new k,Fi=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),An.subVectors(e,t),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){An.subVectors(i,t),jn.subVectors(n,t),Bl.subVectors(e,t);let o=An.dot(An),a=An.dot(jn),l=An.dot(Bl),c=jn.dot(jn),h=jn.dot(Bl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static isFrontFacing(e,t,n,i){return An.subVectors(n,t),jn.subVectors(e,t),An.cross(jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),An.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ss.subVectors(i,n),rs.subVectors(r,n),Hl.subVectors(e,n);let l=ss.dot(Hl),c=rs.dot(Hl);if(l<=0&&c<=0)return t.copy(n);Vl.subVectors(e,i);let h=ss.dot(Vl),u=rs.dot(Vl);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ss,o);Gl.subVectors(e,r);let d=ss.dot(Gl),g=rs.dot(Gl);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(rs,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return cf.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(cf,a);let m=1/(p+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Wl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=$c(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wl(o,r,e+1/3),this.g=Wl(o,r,e),this.b=Wl(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=_d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Il(e.r),this.g=Il(e.g),this.b=Il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ke.fromWorkingColorSpace(Wt.copy(this),e),Math.round(Bt(Wt.r*255,0,255))*65536+Math.round(Bt(Wt.g*255,0,255))*256+Math.round(Bt(Wt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Wt.copy(this),t);let n=Wt.r,i=Wt.g,r=Wt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Mt){Ke.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,i=Wt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(eo);let n=_r(di.h,eo.h,t),i=_r(di.s,eo.s,t),r=_r(di.l,eo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new fe;fe.NAMES=_d;var u_=0,qt=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=bs,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vt=class extends qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new k,to=new ge,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Xc("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hc&&(e.usage=this.usage),e}};var Lo=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zo=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},f_=0,_n=new Ne,$l=new ht,os=new k,ln=new Ht,or=new Ht,Dt=new k,ut=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?zo:Lo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(ln.min,or.min),ln.expandByPoint(Dt),Dt.addVectors(ln.max,or.max),ln.expandByPoint(Dt)):(ln.expandByPoint(or.min),ln.expandByPoint(or.max))}ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Dt.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),Dt.add(os)),i=Math.max(i,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let x=0;x<n.count;x++)a[x]=new k,l[x]=new k;let c=new k,h=new k,u=new k,f=new ge,d=new ge,g=new ge,_=new k,p=new k;function m(x,M,b){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,x),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[x].add(_),a[M].add(_),a[b].add(_),l[x].add(p),l[M].add(p),l[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let x=0,M=v.length;x<M;++x){let b=v[x],C=b.start,P=b.count;for(let N=C,B=C+P;N<B;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new k,S=new k,I=new k,T=new k;function A(x){I.fromBufferAttribute(i,x),T.copy(I);let M=a[x];y.copy(M),y.sub(I.multiplyScalar(I.dot(M))).normalize(),S.crossVectors(T,M);let C=S.dot(l[x])<0?-1:1;o.setXYZW(x,y.x,y.y,y.z,C)}for(let x=0,M=v.length;x<M;++x){let b=v[x],C=b.start,P=b.count;for(let N=C,B=C+P;N<B;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new ct(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hf=new Ne,ki=new Qn,no=new Pt,uf=new k,as=new k,ls=new k,cs=new k,Xl=new k,io=new k,so=new ge,ro=new ge,oo=new ge,ff=new k,df=new k,pf=new k,ao=new k,lo=new k,Ze=class extends ht{constructor(e=new ut,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Xl.fromBufferAttribute(u,e),o?io.addScaledVector(Xl,h):io.addScaledVector(Xl.sub(t),h))}t.add(io)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(no.containsPoint(ki.origin)===!1&&(ki.intersectSphere(no,uf)===null||ki.origin.distanceToSquared(uf)>(e.far-e.near)**2))&&(hf.copy(r).invert(),ki.copy(e.ray).applyMatrix4(hf),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,I=y;S<I;S+=3){let T=a.getX(S),A=a.getX(S+1),x=a.getX(S+2);i=co(this,m,e,n,c,h,u,T,A,x),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=a.getX(p),y=a.getX(p+1),S=a.getX(p+2);i=co(this,o,e,n,c,h,u,v,y,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,I=y;S<I;S+=3){let T=S,A=S+1,x=S+2;i=co(this,m,e,n,c,h,u,T,A,x),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=p,y=p+1,S=p+2;i=co(this,o,e,n,c,h,u,v,y,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function d_(s,e,t,n,i,r,o,a){let l;if(e.side===Zt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===zn,a),l===null)return null;lo.copy(a),lo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(lo);return c<t.near||c>t.far?null:{distance:c,point:lo.clone(),object:s}}function co(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,as),s.getVertexPosition(l,ls),s.getVertexPosition(c,cs);let h=d_(s,e,t,n,as,ls,cs,ao);if(h){i&&(so.fromBufferAttribute(i,a),ro.fromBufferAttribute(i,l),oo.fromBufferAttribute(i,c),h.uv=Fi.getInterpolation(ao,as,ls,cs,so,ro,oo,new ge)),r&&(so.fromBufferAttribute(r,a),ro.fromBufferAttribute(r,l),oo.fromBufferAttribute(r,c),h.uv1=Fi.getInterpolation(ao,as,ls,cs,so,ro,oo,new ge)),o&&(ff.fromBufferAttribute(o,a),df.fromBufferAttribute(o,l),pf.fromBufferAttribute(o,c),h.normal=Fi.getInterpolation(ao,as,ls,cs,ff,df,pf,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};Fi.getNormal(as,ls,cs,u.normal),h.face=u}return h}var Mr=class s extends ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(_,p,m,v,y,S,I,T,A,x,M){let b=S/A,C=I/x,P=S/2,N=I/2,B=T/2,Y=A+1,F=x+1,q=0,G=0,se=new k;for(let he=0;he<F;he++){let de=he*C-N;for(let Oe=0;Oe<Y;Oe++){let Je=Oe*b-P;se[_]=Je*v,se[p]=de*y,se[m]=B,c.push(se.x,se.y,se.z),se[_]=0,se[p]=0,se[m]=T>0?1:-1,h.push(se.x,se.y,se.z),u.push(Oe/A),u.push(1-he/x),q+=1}}for(let he=0;he<x;he++)for(let de=0;de<A;de++){let Oe=f+de+Y*he,Je=f+de+Y*(he+1),K=f+(de+1)+Y*(he+1),te=f+(de+1)+Y*he;l.push(Oe,Je,te),l.push(Je,K,te),G+=6}a.addGroup(d,G,M),d+=G,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let n=Is(s[t]);for(let i in n)e[i]=n[i]}return e}function p_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var m_={clone:Is,merge:jt},g_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,__=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g_,this.fragmentShader=__,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=p_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new k,mf=new ge,gf=new ge,wt=class extends No{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,mf,gf),t.subVectors(gf,mf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,us=1,pc=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wt(hs,us,e,t);i.layers=this.layers,this.add(i);let r=new wt(hs,us,e,t);r.layers=this.layers,this.add(r);let o=new wt(hs,us,e,t);o.layers=this.layers,this.add(o);let a=new wt(hs,us,e,t);a.layers=this.layers,this.add(a);let l=new wt(hs,us,e,t);l.layers=this.layers,this.add(l);let c=new wt(hs,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Do=class extends Ut{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ss,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mc=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Do(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mr(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:_i});r.uniforms.tEquirect.value=t;let o=new Ze(i,r),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=Kt),new pc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},jl=new k,x_=new k,y_=new Ue,cn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=jl.subVectors(n,t).cross(x_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y_.getNormalMatrix(e),i=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Pt,ho=new k,wr=class{constructor(e=new cn,t=new cn,n=new cn,i=new cn,r=new cn,o=new cn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],_=i[10],p=i[11],m=i[12],v=i[13],y=i[14],S=i[15];if(n[0].setComponents(l-r,f-c,p-d,S-m).normalize(),n[1].setComponents(l+r,f+c,p+d,S+m).normalize(),n[2].setComponents(l+o,f+h,p+g,S+v).normalize(),n[3].setComponents(l-o,f-h,p-g,S-v).normalize(),n[4].setComponents(l-a,f-u,p-_,S-y).normalize(),t===Jn)n[5].setComponents(l+a,f+u,p+_,S+y).normalize();else if(t===Po)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ho.x=i.normal.x>0?e.max.x:e.min.x,ho.y=i.normal.y>0?e.max.y:e.min.y,ho.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function b_(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l._updateRange,f=l.updateRanges;if(s.bindBuffer(c,a),u.count===-1&&f.length===0&&s.bufferSubData(c,0,h),f.length!==0){for(let d=0,g=f.length;d<g;d++){let _=f[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}u.count!==-1&&(s.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Uo=class s extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let y=0;y<c;y++){let S=y*u-r;g.push(S,-v,0),_.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let y=v+c*m,S=v+c*(m+1),I=v+1+c*(m+1),T=v+1+c*m;d.push(y,S,T),d.push(S,I,T)}this.setIndex(d),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},v_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M_=`#ifdef USE_ALPHAHASH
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
#endif`,w_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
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
#endif`,R_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C_=`#ifdef USE_BATCHING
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
#endif`,P_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,I_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z_=`#ifdef USE_IRIDESCENCE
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
#endif`,N_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W_=`#define PI 3.141592653589793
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
} // validated`,$_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X_=`vec3 transformedNormal = objectNormal;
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
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",J_=`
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
}`,Q_=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,y0=`struct PhysicalMaterial {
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
}`,b0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Yx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:v_,alphahash_pars_fragment:M_,alphamap_fragment:w_,alphamap_pars_fragment:S_,alphatest_fragment:A_,alphatest_pars_fragment:E_,aomap_fragment:T_,aomap_pars_fragment:R_,batching_pars_vertex:C_,batching_vertex:P_,begin_vertex:I_,beginnormal_vertex:k_,bsdfs:L_,iridescence_fragment:z_,bumpmap_pars_fragment:N_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:U_,clipping_planes_pars_vertex:O_,clipping_planes_vertex:F_,color_fragment:B_,color_pars_fragment:H_,color_pars_vertex:V_,color_vertex:G_,common:W_,cube_uv_reflection_fragment:$_,defaultnormal_vertex:X_,displacementmap_pars_vertex:j_,displacementmap_vertex:Y_,emissivemap_fragment:q_,emissivemap_pars_fragment:K_,colorspace_fragment:Z_,colorspace_pars_fragment:J_,envmap_fragment:Q_,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:d0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:o0,fog_pars_fragment:a0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:f0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:_0,lights_physical_fragment:x0,lights_physical_pars_fragment:y0,lights_fragment_begin:b0,lights_fragment_maps:v0,lights_fragment_end:M0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:E0,map_fragment:T0,map_pars_fragment:R0,map_particle_fragment:C0,map_particle_pars_fragment:P0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:k0,morphinstance_vertex:L0,morphcolor_vertex:z0,morphnormal_vertex:N0,morphtarget_pars_vertex:D0,morphtarget_vertex:U0,normal_fragment_begin:O0,normal_fragment_maps:F0,normal_pars_fragment:B0,normal_pars_vertex:H0,normal_vertex:V0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:j0,opaque_fragment:Y0,packing:q0,premultiplied_alpha_fragment:K0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:Q0,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:fx,tonemapping_pars_fragment:dx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:_x,uv_vertex:xx,worldpos_vertex:yx,background_vert:bx,background_frag:vx,backgroundCube_vert:Mx,backgroundCube_frag:wx,cube_vert:Sx,cube_frag:Ax,depth_vert:Ex,depth_frag:Tx,distanceRGBA_vert:Rx,distanceRGBA_frag:Cx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:kx,linedashed_frag:Lx,meshbasic_vert:zx,meshbasic_frag:Nx,meshlambert_vert:Dx,meshlambert_frag:Ux,meshmatcap_vert:Ox,meshmatcap_frag:Fx,meshnormal_vert:Bx,meshnormal_frag:Hx,meshphong_vert:Vx,meshphong_frag:Gx,meshphysical_vert:Wx,meshphysical_frag:$x,meshtoon_vert:Xx,meshtoon_frag:jx,points_vert:Yx,points_frag:qx,shadow_vert:Kx,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:Qx},ae={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},kn={basic:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new fe(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:jt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:jt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new fe(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:jt([ae.points,ae.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:jt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:jt([ae.common,ae.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:jt([ae.sprite,ae.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:jt([ae.common,ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:jt([ae.lights,ae.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};kn.physical={uniforms:jt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var uo={r:0,b:0,g:0},zi=new Cn,ey=new Ne;function ty(s,e,t,n,i,r,o){let a=new fe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1,S=g(v);S===null?m(a,l):S&&S.isColor&&(m(S,1),y=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===ra)?(h===void 0&&(h=new Ze(new Mr(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Is(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zi.copy(y.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(zi)),h.material.toneMapped=Ke.getTransfer(S.colorSpace)!==at,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ze(new Uo(2,2),new yn({name:"BackgroundMaterial",uniforms:Is(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(S.colorSpace)!==at,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(uo,xd(s)),n.buffers.color.setClear(uo.r,uo.g,uo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:_,addToRenderList:p}}function ny(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,C,P,N,B){let Y=!1,F=u(N,P,C);r!==F&&(r=F,c(r.object)),Y=d(b,N,P,B),Y&&g(b,N,P,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(b,C,P,N),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,P){let N=P.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let Y=B[C.id];Y===void 0&&(Y={},B[C.id]=Y);let F=Y[N];return F===void 0&&(F=f(l()),Y[N]=F),F}function f(b){let C=[],P=[],N=[];for(let B=0;B<t;B++)C[B]=0,P[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,C,P,N){let B=r.attributes,Y=C.attributes,F=0,q=P.getAttributes();for(let G in q)if(q[G].location>=0){let he=B[G],de=Y[G];if(de===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),he===void 0||he.attribute!==de||de&&he.data!==de.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(b,C,P,N){let B={},Y=C.attributes,F=0,q=P.getAttributes();for(let G in q)if(q[G].location>=0){let he=Y[G];he===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(he=b.instanceColor));let de={};de.attribute=he,he&&he.data&&(de.data=he.data),B[G]=de,F++}r.attributes=B,r.attributesNum=F,r.index=N}function _(){let b=r.newAttributes;for(let C=0,P=b.length;C<P;C++)b[C]=0}function p(b){m(b,0)}function m(b,C){let P=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;P[b]=1,N[b]===0&&(s.enableVertexAttribArray(b),N[b]=1),B[b]!==C&&(s.vertexAttribDivisor(b,C),B[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let P=0,N=C.length;P<N;P++)C[P]!==b[P]&&(s.disableVertexAttribArray(P),C[P]=0)}function y(b,C,P,N,B,Y,F){F===!0?s.vertexAttribIPointer(b,C,P,B,Y):s.vertexAttribPointer(b,C,P,N,B,Y)}function S(b,C,P,N){_();let B=N.attributes,Y=P.getAttributes(),F=C.defaultAttributeValues;for(let q in Y){let G=Y[q];if(G.location>=0){let se=B[q];if(se===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){let he=se.normalized,de=se.itemSize,Oe=e.get(se);if(Oe===void 0)continue;let Je=Oe.buffer,K=Oe.type,te=Oe.bytesPerElement,pe=K===s.INT||K===s.UNSIGNED_INT||se.gpuType===ld;if(se.isInterleavedBufferAttribute){let le=se.data,Fe=le.stride,Pe=se.offset;if(le.isInstancedInterleavedBuffer){for(let We=0;We<G.locationSize;We++)m(G.location+We,le.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let We=0;We<G.locationSize;We++)p(G.location+We);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let We=0;We<G.locationSize;We++)y(G.location+We,de/G.locationSize,K,he,Fe*te,(Pe+de/G.locationSize*We)*te,pe)}else{if(se.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)m(G.location+le,se.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let le=0;le<G.locationSize;le++)p(G.location+le);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let le=0;le<G.locationSize;le++)y(G.location+le,de/G.locationSize,K,he,de*te,de/G.locationSize*le*te,pe)}}else if(F!==void 0){let he=F[q];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(G.location,he);break;case 3:s.vertexAttrib3fv(G.location,he);break;case 4:s.vertexAttrib4fv(G.location,he);break;default:s.vertexAttrib1fv(G.location,he)}}}}v()}function I(){x();for(let b in n){let C=n[b];for(let P in C){let N=C[P];for(let B in N)h(N[B].object),delete N[B];delete C[P]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let P in C){let N=C[P];for(let B in N)h(N[B].object),delete N[B];delete C[P]}delete n[b.id]}function A(b){for(let C in n){let P=n[C];if(P[b.id]===void 0)continue;let N=P[b.id];for(let B in N)h(N[B].object),delete N[B];delete P[b.id]}}function x(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:x,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function iy(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<u;d++)this.render(c[d],h[d]);else{f.multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<f.length;_++)t.update(g,n,f[_])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==un&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==hn&&!A)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=d>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:I}}function ry(s){let e=this,t=null,n=0,i=!1,r=!1,o=new cn,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,y=v*4,S=m.clippingState||null;l.value=S,S=h(g,f,y,d);for(let I=0;I!==y;++I)S[I]=t[I];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,S=d;y!==_;++y,S+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function oy(s){let e=new WeakMap;function t(o,a){return a===lc?o.mapping=Ss:a===cc&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===cc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mc(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ks=class extends No{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=4,_f=[.125,.215,.35,.446,.526,.582],Oi=20,Yl=new ks,xf=new fe,ql=null,Kl=0,Zl=0,Jl=!1,Di=(1+Math.sqrt(5))/2,fs=1/Di,yf=[new k(-Di,fs,0),new k(Di,fs,0),new k(-fs,0,Di),new k(fs,0,Di),new k(0,Di,-fs),new k(0,Di,fs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Oo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ql=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ql,Kl,Zl),this._renderer.xr.enabled=Jl,e.scissorTest=!1,fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ql=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:oa,format:un,colorSpace:Ot,depthBuffer:!1},i=bf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ay(r)),this._blurMaterial=ly(r,e,t)}return i}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,n,i){let a=new wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(xf),h.toneMapping=xi,h.autoClear=!1;let d=new vt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new Ze(new Mr,d),_=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,_=!0):(d.color.copy(xf),_=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;fo(i,v*y,m>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ss||e.mapping===As;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;fo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yf[(i-r-1)%yf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Oi;p>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Oi}`);let m=[],v=0;for(let A=0;A<Oi;++A){let x=A/_,M=Math.exp(-x*x/2);m.push(M),A===0?v+=M:A<p&&(v+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let S=this._sizeLods[i],I=3*S*(i>y-ys?i-y+ys:0),T=4*(this._cubeSize-S);fo(t,I,T,3*S,2*S),l.setRenderTarget(t),l.render(u,Yl)}};function ay(s){let e=[],t=[],n=[],i=s,r=s-ys+1+_f.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-ys?l=_f[o-s+ys-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*d),y=new Float32Array(p*g*d),S=new Float32Array(m*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,x=T>2?0:-1,M=[A,x,0,A+2/3,x,0,A+2/3,x+1,0,A,x,0,A+2/3,x+1,0,A,x+1,0];v.set(M,_*g*T),y.set(f,p*g*T);let b=[T,T,T,T,T,T];S.set(b,m*g*T)}let I=new ut;I.setAttribute("position",new ct(v,_)),I.setAttribute("uv",new ct(y,p)),I.setAttribute("faceIndex",new ct(S,m)),e.push(I),i>ys&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bf(s,e,t){let n=new Rn(s,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ly(s,e,t){let n=new Float32Array(Oi),i=new k(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:jc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function vf(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Mf(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function cy(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lc||l===cc,h=l===Ss||l===As;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Oo(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Oo(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Xc("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function uy(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let y=0,S=v.length;y<S;y+=3){let I=v[y+0],T=v[y+1],A=v[y+2];f.push(I,T,T,A,A,I)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,S=v.length/3-1;y<S;y+=3){let I=y+0,T=y+1,A=y+2;f.push(I,T,T,A,A,I)}}else return;let p=new(gd(f)?zo:Lo)(f,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function fy(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<g;p++)this.render(f[p]/o,d[p]);else{_.multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}}function u(f,d,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v];for(let v=0;v<_.length;v++)t.update(m,n,_[v])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function py(s,e,t){let n=new WeakMap,i=new qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let S=a.attributes.position.count*y,I=1;S>e.maxTextureSize&&(I=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*I*4*u),A=new ko(T,S,I,u);A.type=hn,A.needsUpdate=!0;let x=y*4;for(let b=0;b<u;b++){let C=p[b],P=m[b],N=v[b],B=S*I*4*b;for(let Y=0;Y<C.count;Y++){let F=Y*x;d===!0&&(i.fromBufferAttribute(C,Y),T[B+F+0]=i.x,T[B+F+1]=i.y,T[B+F+2]=i.z,T[B+F+3]=0),g===!0&&(i.fromBufferAttribute(P,Y),T[B+F+4]=i.x,T[B+F+5]=i.y,T[B+F+6]=i.z,T[B+F+7]=0),_===!0&&(i.fromBufferAttribute(N,Y),T[B+F+8]=i.x,T[B+F+9]=i.y,T[B+F+10]=i.z,T[B+F+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new ge(S,I)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function my(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ls=class extends Ut{constructor(e,t,n,i,r,o,a,l,c,h=vs){if(h!==vs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=yi),n===void 0&&h===Ts&&(n=Es),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bt,this.minFilter=l!==void 0?l:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bd=new Ut,vd=new Ls(1,1);vd.compareFunction=md;var Md=new ko,wd=new dc,Sd=new Do,wf=[],Sf=[],Af=new Float32Array(16),Ef=new Float32Array(9),Tf=new Float32Array(4);function Hs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=wf[i];if(r===void 0&&(r=new Float32Array(i),wf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ha(s,e){let t=Sf[e];t===void 0&&(t=new Int32Array(e),Sf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function gy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function by(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(It(t,n))return;Tf.set(n),s.uniformMatrix2fv(this.addr,!1,Tf),kt(t,n)}}function vy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(It(t,n))return;Ef.set(n),s.uniformMatrix3fv(this.addr,!1,Ef),kt(t,n)}}function My(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(It(t,n))return;Af.set(n),s.uniformMatrix4fv(this.addr,!1,Af),kt(t,n)}}function wy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Sy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function Ay(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function Ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function Ty(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ry(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function Cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function Py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function Iy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?vd:bd;t.setTexture2D(e||r,i)}function ky(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wd,i)}function Ly(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Sd,i)}function zy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Md,i)}function Ny(s){switch(s){case 5126:return gy;case 35664:return _y;case 35665:return xy;case 35666:return yy;case 35674:return by;case 35675:return vy;case 35676:return My;case 5124:case 35670:return wy;case 35667:case 35671:return Sy;case 35668:case 35672:return Ay;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return Ry;case 36295:return Cy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return zy}}function Dy(s,e){s.uniform1fv(this.addr,e)}function Uy(s,e){let t=Hs(e,this.size,2);s.uniform2fv(this.addr,t)}function Oy(s,e){let t=Hs(e,this.size,3);s.uniform3fv(this.addr,t)}function Fy(s,e){let t=Hs(e,this.size,4);s.uniform4fv(this.addr,t)}function By(s,e){let t=Hs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Hy(s,e){let t=Hs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Vy(s,e){let t=Hs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Gy(s,e){s.uniform1iv(this.addr,e)}function Wy(s,e){s.uniform2iv(this.addr,e)}function $y(s,e){s.uniform3iv(this.addr,e)}function Xy(s,e){s.uniform4iv(this.addr,e)}function jy(s,e){s.uniform1uiv(this.addr,e)}function Yy(s,e){s.uniform2uiv(this.addr,e)}function qy(s,e){s.uniform3uiv(this.addr,e)}function Ky(s,e){s.uniform4uiv(this.addr,e)}function Zy(s,e,t){let n=this.cache,i=e.length,r=ha(t,i);It(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||bd,r[o])}function Jy(s,e,t){let n=this.cache,i=e.length,r=ha(t,i);It(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||wd,r[o])}function Qy(s,e,t){let n=this.cache,i=e.length,r=ha(t,i);It(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Sd,r[o])}function eb(s,e,t){let n=this.cache,i=e.length,r=ha(t,i);It(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Md,r[o])}function tb(s){switch(s){case 5126:return Dy;case 35664:return Uy;case 35665:return Oy;case 35666:return Fy;case 35674:return By;case 35675:return Hy;case 35676:return Vy;case 5124:case 35670:return Gy;case 35667:case 35671:return Wy;case 35668:case 35672:return $y;case 35669:case 35673:return Xy;case 5125:return jy;case 36294:return Yy;case 36295:return qy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return eb}}var gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ny(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tb(t.type)}},xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function Rf(s,e){s.seq.push(e),s.map[e.id]=e}function nb(s,e,t){let n=s.name,i=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),o=Ql.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Rf(t,c===void 0?new gc(a,s,e):new _c(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new xc(a),Rf(t,u)),t=u}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);nb(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Cf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var ib=37297,sb=0;function rb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ob(s){let e=Ke.getPrimaries(Ke.workingColorSpace),t=Ke.getPrimaries(s),n;switch(e===t?n="":e===Co&&t===Ro?n="LinearDisplayP3ToLinearSRGB":e===Ro&&t===Co&&(n="LinearSRGBToLinearDisplayP3"),s){case Ot:case la:return[n,"LinearTransferOETF"];case Mt:case Wc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Pf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+rb(s.getShaderSource(e),o)}else return i}function ab(s,e){let t=ob(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function lb(s,e){let t;switch(e){case cg:t="Linear";break;case hg:t="Reinhard";break;case ug:t="OptimizedCineon";break;case fg:t="ACESFilmic";break;case pg:t="AgX";break;case mg:t="Neutral";break;case dg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function cb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function hb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ub(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function pr(s){return s!==""}function If(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(s){return s.replace(fb,pb)}var db=new Map;function pb(s,e){let t=De[e];if(t===void 0){let n=db.get(e);if(n!==void 0)t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yc(t)}var mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(s){return s.replace(mb,gb)}function gb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function _b(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===od?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function xb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ss:case As:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yb(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function bb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hc:e="ENVMAP_BLENDING_MULTIPLY";break;case ag:e="ENVMAP_BLENDING_MIX";break;case lg:e="ENVMAP_BLENDING_ADD";break}return e}function vb(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Mb(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=_b(t),c=xb(t),h=yb(t),u=bb(t),f=vb(t),d=cb(t),g=hb(r),_=i.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`)):(p=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?De.tonemapping_pars_fragment:"",t.toneMapping!==xi?lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,ab("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),o=yc(o),o=If(o,t),o=kf(o,t),a=yc(a),a=If(a,t),a=kf(a,t),o=Lf(o),a=Lf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+p+o,S=v+m+a,I=Cf(i,i.VERTEX_SHADER,y),T=Cf(i,i.FRAGMENT_SHADER,S);i.attachShader(_,I),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(C){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(I).trim(),B=i.getShaderInfoLog(T).trim(),Y=!0,F=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,I,T);else{let q=Pf(i,I,"vertex"),G=Pf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+q+`
`+G)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(N===""||B==="")&&(F=!1);F&&(C.diagnostics={runnable:Y,programLog:P,vertexShader:{log:N,prefix:p},fragmentShader:{log:B,prefix:m}})}i.deleteShader(I),i.deleteShader(T),x=new ws(i,_),M=ub(i,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,ib)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=T,this}var wb=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vc(e),t.set(e,n)),n}},vc=class{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}};function Sb(s,e,t,n,i,r,o){let a=new vr,l=new bc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,b,C,P,N){let B=P.fog,Y=N.geometry,F=M.isMeshStandardMaterial?P.environment:null,q=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),G=q&&q.mapping===ra?q.image.height:null,se=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let he=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,de=he!==void 0?he.length:0,Oe=0;Y.morphAttributes.position!==void 0&&(Oe=1),Y.morphAttributes.normal!==void 0&&(Oe=2),Y.morphAttributes.color!==void 0&&(Oe=3);let Je,K,te,pe;if(se){let Qe=kn[se];Je=Qe.vertexShader,K=Qe.fragmentShader}else Je=M.vertexShader,K=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),pe=l.getFragmentShaderID(M);let le=s.getRenderTarget(),Fe=N.isInstancedMesh===!0,Pe=N.isBatchedMesh===!0,We=!!M.map,z=!!M.matcap,$e=!!q,Ve=!!M.aoMap,rt=!!M.lightMap,Se=!!M.bumpMap,Ye=!!M.normalMap,Be=!!M.displacementMap,Ie=!!M.emissiveMap,pt=!!M.metalnessMap,L=!!M.roughnessMap,E=M.anisotropy>0,$=M.clearcoat>0,Z=M.dispersion>0,Q=M.iridescence>0,ee=M.sheen>0,ye=M.transmission>0,oe=E&&!!M.anisotropyMap,re=$&&!!M.clearcoatMap,ke=$&&!!M.clearcoatNormalMap,ne=$&&!!M.clearcoatRoughnessMap,_e=Q&&!!M.iridescenceMap,He=Q&&!!M.iridescenceThicknessMap,Ee=ee&&!!M.sheenColorMap,ce=ee&&!!M.sheenRoughnessMap,Le=!!M.specularMap,ze=!!M.specularColorMap,gt=!!M.specularIntensityMap,w=ye&&!!M.transmissionMap,X=ye&&!!M.thicknessMap,H=!!M.gradientMap,j=!!M.alphaMap,J=M.alphaTest>0,be=!!M.alphaHash,Ce=!!M.extensions,_t=xi;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_t=s.toneMapping);let At={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:Je,fragmentShader:K,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ot,alphaToCoverage:!!M.alphaToCoverage,map:We,matcap:z,envMap:$e,envMapMode:$e&&q.mapping,envMapCubeUVHeight:G,aoMap:Ve,lightMap:rt,bumpMap:Se,normalMap:Ye,displacementMap:f&&Be,emissiveMap:Ie,normalMapObjectSpace:Ye&&M.normalMapType===Cg,normalMapTangentSpace:Ye&&M.normalMapType===Gc,metalnessMap:pt,roughnessMap:L,anisotropy:E,anisotropyMap:oe,clearcoat:$,clearcoatMap:re,clearcoatNormalMap:ke,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:He,sheen:ee,sheenColorMap:Ee,sheenRoughnessMap:ce,specularMap:Le,specularColorMap:ze,specularIntensityMap:gt,transmission:ye,transmissionMap:w,thicknessMap:X,gradientMap:H,opaque:M.transparent===!1&&M.blending===bs&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:J,alphaHash:be,combine:M.combine,mapUv:We&&_(M.map.channel),aoMapUv:Ve&&_(M.aoMap.channel),lightMapUv:rt&&_(M.lightMap.channel),bumpMapUv:Se&&_(M.bumpMap.channel),normalMapUv:Ye&&_(M.normalMap.channel),displacementMapUv:Be&&_(M.displacementMap.channel),emissiveMapUv:Ie&&_(M.emissiveMap.channel),metalnessMapUv:pt&&_(M.metalnessMap.channel),roughnessMapUv:L&&_(M.roughnessMap.channel),anisotropyMapUv:oe&&_(M.anisotropyMap.channel),clearcoatMapUv:re&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ke&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:He&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ce&&_(M.sheenRoughnessMap.channel),specularMapUv:Le&&_(M.specularMap.channel),specularColorMapUv:ze&&_(M.specularColorMap.channel),specularIntensityMapUv:gt&&_(M.specularIntensityMap.channel),transmissionMapUv:w&&_(M.transmissionMap.channel),thicknessMapUv:X&&_(M.thicknessMap.channel),alphaMapUv:j&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ye||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(We||j),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:We&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===at,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===lt,flipSided:M.side===Zt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ce&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Ce&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.doubleSided&&a.enable(10),b.flipSided&&a.enable(11),b.useDepthPacking&&a.enable(12),b.dithering&&a.enable(13),b.transmission&&a.enable(14),b.sheen&&a.enable(15),b.opaque&&a.enable(16),b.pointsUvs&&a.enable(17),b.decodeVideoTexture&&a.enable(18),b.alphaToCoverage&&a.enable(19),M.push(a.mask)}function S(M){let b=g[M.type],C;if(b){let P=kn[b];C=m_.clone(P.uniforms)}else C=M.uniforms;return C}function I(M,b){let C;for(let P=0,N=h.length;P<N;P++){let B=h[P];if(B.cacheKey===b){C=B,++C.usedTimes;break}}return C===void 0&&(C=new Mb(s,b,M,r),h.push(C)),C}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function x(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:S,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:x}}function Ab(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Eb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Nf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Df(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,_,p){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function a(u,f,d,g,_,p){let m=o(u,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,f,d,g,_,p){let m=o(u,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||Eb),n.length>1&&n.sort(f||Nf),i.length>1&&i.sort(f||Nf)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Tb(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Df,s.set(n,[o])):i>=r.length?(o=new Df,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Rb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new fe};break;case"SpotLight":t={position:new k,direction:new k,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function Cb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Pb=0;function Ib(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function kb(s){let e=new Rb,t=Cb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,r=new Ne,o=new Ne;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,v=0,y=0,S=0,I=0,T=0,A=0;c.sort(Ib);for(let M=0,b=c.length;M<b;M++){let C=c[M],P=C.color,N=C.intensity,B=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*N,u+=P.g*N,f+=P.b*N;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],N);A++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,G=t.get(C);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=F,d++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(P).multiplyScalar(N),F.distance=B,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[_]=F;let q=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,q.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=q.matrix,C.castShadow){let G=t.get(C);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Y,S++}_++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(P).multiplyScalar(N),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=F,p++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let q=C.shadow,G=t.get(C);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=F,g++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(N),F.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[m]=F,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let x=n.hash;(x.directionalLength!==d||x.pointLength!==g||x.spotLength!==_||x.rectAreaLength!==p||x.hemiLength!==m||x.numDirectionalShadows!==v||x.numPointShadows!==y||x.numSpotShadows!==S||x.numSpotMaps!==I||x.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,x.directionalLength=d,x.pointLength=g,x.spotLength=_,x.rectAreaLength=p,x.hemiLength=m,x.numDirectionalShadows=v,x.numPointShadows=y,x.numSpotShadows=S,x.numSpotMaps=I,x.numLightProbes=A,n.version=Pb++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let y=c[m];if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),u++}else if(y.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let S=n.hemi[_];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function Uf(s){let e=new kb(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lb(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Uf(s),e.set(i,[a])):r>=o.length?(a=new Uf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mc=class extends qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nb=`uniform sampler2D shadow_pass;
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
}`;function Db(s,e,t){let n=new wr,i=new ge,r=new ge,o=new qe,a=new Mc({depthPacking:Rg}),l=new wc,c={},h=t.maxTextureSize,u={[zn]:Zt,[Zt]:zn,[lt]:lt},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:zb,fragmentShader:Nb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let m=this.type;this.render=function(T,A,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),P=s.state;P.setBlending(_i),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=m!==Kn&&this.type===Kn,B=m===Kn&&this.type!==Kn;for(let Y=0,F=T.length;Y<F;Y++){let q=T[Y],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let se=G.getFrameExtents();if(i.multiply(se),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/se.x),i.x=r.x*se.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/se.y),i.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||N===!0||B===!0){let de=this.type!==Kn?{minFilter:bt,magFilter:bt}:{};G.map!==null&&G.map.dispose(),G.map=new Rn(i.x,i.y,de),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let he=G.getViewportCount();for(let de=0;de<he;de++){let Oe=G.getViewport(de);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),P.viewport(o),G.updateMatrices(q,de),n=G.getFrustum(),S(A,x,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&v(G,x),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(M,b,C)};function v(T,A){let x=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,x,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,x,d,_,null)}function y(T,A,x,M){let b=null,C=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=x.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let P=b.uuid,N=A.uuid,B=c[P];B===void 0&&(B={},c[P]=B);let Y=B[N];Y===void 0&&(Y=b.clone(),B[N]=Y,A.addEventListener("dispose",I)),b=Y}if(b.visible=A.visible,b.wireframe=A.wireframe,M===Kn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,x.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=s.properties.get(b);P.light=x}return b}function S(T,A,x,M,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Kn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let N=e.update(T),B=T.material;if(Array.isArray(B)){let Y=N.groups;for(let F=0,q=Y.length;F<q;F++){let G=Y[F],se=B[G.materialIndex];if(se&&se.visible){let he=y(T,se,M,b);T.onBeforeShadow(s,T,A,x,N,he,G),s.renderBufferDirect(x,null,N,he,T,G),T.onAfterShadow(s,T,A,x,N,he,G)}}}else if(B.visible){let Y=y(T,B,M,b);T.onBeforeShadow(s,T,A,x,N,Y,null),s.renderBufferDirect(x,null,N,Y,T,null),T.onAfterShadow(s,T,A,x,N,Y,null)}}let P=T.children;for(let N=0,B=P.length;N<B;N++)S(P[N],A,x,M,b)}function I(T){T.target.removeEventListener("dispose",I);for(let x in c){let M=c[x],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function Ub(s){function e(){let w=!1,X=new qe,H=null,j=new qe(0,0,0,0);return{setMask:function(J){H!==J&&!w&&(s.colorMask(J,J,J,J),H=J)},setLocked:function(J){w=J},setClear:function(J,be,Ce,_t,At){At===!0&&(J*=_t,be*=_t,Ce*=_t),X.set(J,be,Ce,_t),j.equals(X)===!1&&(s.clearColor(J,be,Ce,_t),j.copy(X))},reset:function(){w=!1,H=null,j.set(-1,0,0,0)}}}function t(){let w=!1,X=null,H=null,j=null;return{setTest:function(J){J?pe(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(J){X!==J&&!w&&(s.depthMask(J),X=J)},setFunc:function(J){if(H!==J){switch(J){case eg:s.depthFunc(s.NEVER);break;case tg:s.depthFunc(s.ALWAYS);break;case ng:s.depthFunc(s.LESS);break;case Ao:s.depthFunc(s.LEQUAL);break;case ig:s.depthFunc(s.EQUAL);break;case sg:s.depthFunc(s.GEQUAL);break;case rg:s.depthFunc(s.GREATER);break;case og:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}H=J}},setLocked:function(J){w=J},setClear:function(J){j!==J&&(s.clearDepth(J),j=J)},reset:function(){w=!1,X=null,H=null,j=null}}}function n(){let w=!1,X=null,H=null,j=null,J=null,be=null,Ce=null,_t=null,At=null;return{setTest:function(Qe){w||(Qe?pe(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(Qe){X!==Qe&&!w&&(s.stencilMask(Qe),X=Qe)},setFunc:function(Qe,Et,Tt){(H!==Qe||j!==Et||J!==Tt)&&(s.stencilFunc(Qe,Et,Tt),H=Qe,j=Et,J=Tt)},setOp:function(Qe,Et,Tt){(be!==Qe||Ce!==Et||_t!==Tt)&&(s.stencilOp(Qe,Et,Tt),be=Qe,Ce=Et,_t=Tt)},setLocked:function(Qe){w=Qe},setClear:function(Qe){At!==Qe&&(s.clearStencil(Qe),At=Qe)},reset:function(){w=!1,X=null,H=null,j=null,J=null,be=null,Ce=null,_t=null,At=null}}}let i=new e,r=new t,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,p=null,m=null,v=null,y=null,S=null,I=null,T=new fe(0,0,0),A=0,x=!1,M=null,b=null,C=null,P=null,N=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,F=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=F>=1):q.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=F>=2);let G=null,se={},he=s.getParameter(s.SCISSOR_BOX),de=s.getParameter(s.VIEWPORT),Oe=new qe().fromArray(he),Je=new qe().fromArray(de);function K(w,X,H,j){let J=new Uint8Array(4),be=s.createTexture();s.bindTexture(w,be),s.texParameteri(w,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(w,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ce=0;Ce<H;Ce++)w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(X+Ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return be}let te={};te[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),r.setFunc(Ao),Se(!1),Ye(mu),pe(s.CULL_FACE),Ve(_i);function pe(w){c[w]!==!0&&(s.enable(w),c[w]=!0)}function le(w){c[w]!==!1&&(s.disable(w),c[w]=!1)}function Fe(w,X){return h[w]!==X?(s.bindFramebuffer(w,X),h[w]=X,w===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=X),w===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=X),!0):!1}function Pe(w,X){let H=f,j=!1;if(w){H=u.get(X),H===void 0&&(H=[],u.set(X,H));let J=w.textures;if(H.length!==J.length||H[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Ce=J.length;be<Ce;be++)H[be]=s.COLOR_ATTACHMENT0+be;H.length=J.length,j=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,j=!0);j&&s.drawBuffers(H)}function We(w){return d!==w?(s.useProgram(w),d=w,!0):!1}let z={[Ui]:s.FUNC_ADD,[Um]:s.FUNC_SUBTRACT,[Om]:s.FUNC_REVERSE_SUBTRACT};z[Fm]=s.MIN,z[Bm]=s.MAX;let $e={[Hm]:s.ZERO,[Vm]:s.ONE,[Gm]:s.SRC_COLOR,[oc]:s.SRC_ALPHA,[qm]:s.SRC_ALPHA_SATURATE,[jm]:s.DST_COLOR,[$m]:s.DST_ALPHA,[Wm]:s.ONE_MINUS_SRC_COLOR,[ac]:s.ONE_MINUS_SRC_ALPHA,[Ym]:s.ONE_MINUS_DST_COLOR,[Xm]:s.ONE_MINUS_DST_ALPHA,[Km]:s.CONSTANT_COLOR,[Zm]:s.ONE_MINUS_CONSTANT_COLOR,[Jm]:s.CONSTANT_ALPHA,[Qm]:s.ONE_MINUS_CONSTANT_ALPHA};function Ve(w,X,H,j,J,be,Ce,_t,At,Qe){if(w===_i){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(pe(s.BLEND),g=!0),w!==Dm){if(w!==_||Qe!==x){if((p!==Ui||y!==Ui)&&(s.blendEquation(s.FUNC_ADD),p=Ui,y=Ui),Qe)switch(w){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case So:s.blendFunc(s.ONE,s.ONE);break;case gu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _u:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case So:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _u:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}m=null,v=null,S=null,I=null,T.set(0,0,0),A=0,_=w,x=Qe}return}J=J||X,be=be||H,Ce=Ce||j,(X!==p||J!==y)&&(s.blendEquationSeparate(z[X],z[J]),p=X,y=J),(H!==m||j!==v||be!==S||Ce!==I)&&(s.blendFuncSeparate($e[H],$e[j],$e[be],$e[Ce]),m=H,v=j,S=be,I=Ce),(_t.equals(T)===!1||At!==A)&&(s.blendColor(_t.r,_t.g,_t.b,At),T.copy(_t),A=At),_=w,x=!1}function rt(w,X){w.side===lt?le(s.CULL_FACE):pe(s.CULL_FACE);let H=w.side===Zt;X&&(H=!H),Se(H),w.blending===bs&&w.transparent===!1?Ve(_i):Ve(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),r.setFunc(w.depthFunc),r.setTest(w.depthTest),r.setMask(w.depthWrite),i.setMask(w.colorWrite);let j=w.stencilWrite;o.setTest(j),j&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Ie(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(w){M!==w&&(w?s.frontFace(s.CW):s.frontFace(s.CCW),M=w)}function Ye(w){w!==zm?(pe(s.CULL_FACE),w!==b&&(w===mu?s.cullFace(s.BACK):w===Nm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),b=w}function Be(w){w!==C&&(Y&&s.lineWidth(w),C=w)}function Ie(w,X,H){w?(pe(s.POLYGON_OFFSET_FILL),(P!==X||N!==H)&&(s.polygonOffset(X,H),P=X,N=H)):le(s.POLYGON_OFFSET_FILL)}function pt(w){w?pe(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function L(w){w===void 0&&(w=s.TEXTURE0+B-1),G!==w&&(s.activeTexture(w),G=w)}function E(w,X,H){H===void 0&&(G===null?H=s.TEXTURE0+B-1:H=G);let j=se[H];j===void 0&&(j={type:void 0,texture:void 0},se[H]=j),(j.type!==w||j.texture!==X)&&(G!==H&&(s.activeTexture(H),G=H),s.bindTexture(w,X||te[w]),j.type=w,j.texture=X)}function $(){let w=se[G];w!==void 0&&w.type!==void 0&&(s.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ee(){try{s.texSubImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ye(){try{s.texSubImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function re(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ke(){try{s.texStorage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function He(){try{s.texImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ee(w){Oe.equals(w)===!1&&(s.scissor(w.x,w.y,w.z,w.w),Oe.copy(w))}function ce(w){Je.equals(w)===!1&&(s.viewport(w.x,w.y,w.z,w.w),Je.copy(w))}function Le(w,X){let H=l.get(X);H===void 0&&(H=new WeakMap,l.set(X,H));let j=H.get(w);j===void 0&&(j=s.getUniformBlockIndex(X,w.name),H.set(w,j))}function ze(w,X){let j=l.get(X).get(w);a.get(X)!==j&&(s.uniformBlockBinding(X,j,w.__bindingPointIndex),a.set(X,j))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},G=null,se={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,p=null,m=null,v=null,y=null,S=null,I=null,T=new fe(0,0,0),A=0,x=!1,M=null,b=null,C=null,P=null,N=null,Oe.set(0,0,s.canvas.width,s.canvas.height),Je.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:pe,disable:le,bindFramebuffer:Fe,drawBuffers:Pe,useProgram:We,setBlending:Ve,setMaterial:rt,setFlipSided:Se,setCullFace:Ye,setLineWidth:Be,setPolygonOffset:Ie,setScissorTest:pt,activeTexture:L,bindTexture:E,unbindTexture:$,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:_e,texImage3D:He,updateUBOMapping:Le,uniformBlockBinding:ze,texStorage2D:ke,texStorage3D:ne,texSubImage2D:ee,texSubImage3D:ye,compressedTexSubImage2D:oe,compressedTexSubImage3D:re,scissor:Ee,viewport:ce,reset:gt}}function Ob(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return d?new OffscreenCanvas(L,E):br("canvas")}function _(L,E,$){let Z=1,Q=pt(L);if((Q.width>$||Q.height>$)&&(Z=$/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let ee=Math.floor(Z*Q.width),ye=Math.floor(Z*Q.height);u===void 0&&(u=g(ee,ye));let oe=E?g(ee,ye):u;return oe.width=ee,oe.height=ye,oe.getContext("2d").drawImage(L,0,0,ee,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ee+"x"+ye+")."),oe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function p(L){return L.generateMipmaps&&L.minFilter!==bt&&L.minFilter!==Kt}function m(L){s.generateMipmap(L)}function v(L,E,$,Z,Q=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ee=E;if(E===s.RED&&($===s.FLOAT&&(ee=s.R32F),$===s.HALF_FLOAT&&(ee=s.R16F),$===s.UNSIGNED_BYTE&&(ee=s.R8)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(ee=s.R8UI),$===s.UNSIGNED_SHORT&&(ee=s.R16UI),$===s.UNSIGNED_INT&&(ee=s.R32UI),$===s.BYTE&&(ee=s.R8I),$===s.SHORT&&(ee=s.R16I),$===s.INT&&(ee=s.R32I)),E===s.RG&&($===s.FLOAT&&(ee=s.RG32F),$===s.HALF_FLOAT&&(ee=s.RG16F),$===s.UNSIGNED_BYTE&&(ee=s.RG8)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(ee=s.RG8UI),$===s.UNSIGNED_SHORT&&(ee=s.RG16UI),$===s.UNSIGNED_INT&&(ee=s.RG32UI),$===s.BYTE&&(ee=s.RG8I),$===s.SHORT&&(ee=s.RG16I),$===s.INT&&(ee=s.RG32I)),E===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),E===s.RGBA){let ye=Q?To:Ke.getTransfer(Z);$===s.FLOAT&&(ee=s.RGBA32F),$===s.HALF_FLOAT&&(ee=s.RGBA16F),$===s.UNSIGNED_BYTE&&(ee=ye===at?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(L,E){let $;return L?E===null||E===yi||E===Es?$=s.DEPTH24_STENCIL8:E===hn?$=s.DEPTH32F_STENCIL8:E===Eo&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===yi||E===Es?$=s.DEPTH_COMPONENT24:E===hn?$=s.DEPTH_COMPONENT32F:E===Eo&&($=s.DEPTH_COMPONENT16),$}function S(L,E){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==bt&&L.minFilter!==Kt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function I(L){let E=L.target;E.removeEventListener("dispose",I),A(E),E.isVideoTexture&&h.delete(E)}function T(L){let E=L.target;E.removeEventListener("dispose",T),M(E)}function A(L){let E=n.get(L);if(E.__webglInit===void 0)return;let $=L.source,Z=f.get($);if(Z){let Q=Z[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&x(L),Object.keys(Z).length===0&&f.delete($)}n.remove(L)}function x(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let $=L.source,Z=f.get($);delete Z[E.__cacheKey],o.memory.textures--}function M(L){let E=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let Q=0;Q<E.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)s.deleteFramebuffer(E.__webglFramebuffer[Z]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=L.textures;for(let Z=0,Q=$.length;Z<Q;Z++){let ee=n.get($[Z]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove($[Z])}n.remove(L)}let b=0;function C(){b=0}function P(){let L=b;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),b+=1,L}function N(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function B(L,E){let $=n.get(L);if(L.isVideoTexture&&Be(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Je($,L,E);return}}t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function Y(L,E){let $=n.get(L);if(L.version>0&&$.__version!==L.version){Je($,L,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function F(L,E){let $=n.get(L);if(L.version>0&&$.__version!==L.version){Je($,L,E);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function q(L,E){let $=n.get(L);if(L.version>0&&$.__version!==L.version){K($,L,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}let G={[Bi]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[yr]:s.MIRRORED_REPEAT},se={[bt]:s.NEAREST,[Vc]:s.NEAREST_MIPMAP_NEAREST,[xs]:s.NEAREST_MIPMAP_LINEAR,[Kt]:s.LINEAR,[mr]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},he={[Pg]:s.NEVER,[Dg]:s.ALWAYS,[Ig]:s.LESS,[md]:s.LEQUAL,[kg]:s.EQUAL,[Ng]:s.GEQUAL,[Lg]:s.GREATER,[zg]:s.NOTEQUAL};function de(L,E){if(E.type===hn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Kt||E.magFilter===mr||E.magFilter===xs||E.magFilter===Ln||E.minFilter===Kt||E.minFilter===mr||E.minFilter===xs||E.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,G[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,G[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,G[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,se[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,he[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bt||E.minFilter!==xs&&E.minFilter!==Ln||E.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Oe(L,E){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",I));let Z=E.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let ee=N(E);if(ee!==L.__cacheKey){Q[ee]===void 0&&(Q[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Q[ee].usedTimes++;let ye=Q[L.__cacheKey];ye!==void 0&&(Q[L.__cacheKey].usedTimes--,ye.usedTimes===0&&x(E)),L.__cacheKey=ee,L.__webglTexture=Q[ee].texture}return $}function Je(L,E,$){let Z=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=s.TEXTURE_3D);let Q=Oe(L,E),ee=E.source;t.bindTexture(Z,L.__webglTexture,s.TEXTURE0+$);let ye=n.get(ee);if(ee.version!==ye.__version||Q===!0){t.activeTexture(s.TEXTURE0+$);let oe=Ke.getPrimaries(Ke.workingColorSpace),re=E.colorSpace===mi?null:Ke.getPrimaries(E.colorSpace),ke=E.colorSpace===mi||oe===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ne=_(E.image,!1,i.maxTextureSize);ne=Ie(E,ne);let _e=r.convert(E.format,E.colorSpace),He=r.convert(E.type),Ee=v(E.internalFormat,_e,He,E.colorSpace,E.isVideoTexture);de(Z,E);let ce,Le=E.mipmaps,ze=E.isVideoTexture!==!0,gt=ye.__version===void 0||Q===!0,w=ee.dataReady,X=S(E,ne);if(E.isDepthTexture)Ee=y(E.format===Ts,E.type),gt&&(ze?t.texStorage2D(s.TEXTURE_2D,1,Ee,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Ee,ne.width,ne.height,0,_e,He,null));else if(E.isDataTexture)if(Le.length>0){ze&&gt&&t.texStorage2D(s.TEXTURE_2D,X,Ee,Le[0].width,Le[0].height);for(let H=0,j=Le.length;H<j;H++)ce=Le[H],ze?w&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ce.width,ce.height,_e,He,ce.data):t.texImage2D(s.TEXTURE_2D,H,Ee,ce.width,ce.height,0,_e,He,ce.data);E.generateMipmaps=!1}else ze?(gt&&t.texStorage2D(s.TEXTURE_2D,X,Ee,ne.width,ne.height),w&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,He,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Ee,ne.width,ne.height,0,_e,He,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ze&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,X,Ee,Le[0].width,Le[0].height,ne.depth);for(let H=0,j=Le.length;H<j;H++)if(ce=Le[H],E.format!==un)if(_e!==null)if(ze){if(w)if(E.layerUpdates.size>0){for(let J of E.layerUpdates){let be=ce.width*ce.height;t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,J,ce.width,ce.height,1,_e,ce.data.slice(be*J,be*(J+1)),0,0)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ce.width,ce.height,ne.depth,_e,ce.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Ee,ce.width,ce.height,ne.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?w&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ce.width,ce.height,ne.depth,_e,He,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,H,Ee,ce.width,ce.height,ne.depth,0,_e,He,ce.data)}else{ze&&gt&&t.texStorage2D(s.TEXTURE_2D,X,Ee,Le[0].width,Le[0].height);for(let H=0,j=Le.length;H<j;H++)ce=Le[H],E.format!==un?_e!==null?ze?w&&t.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,ce.width,ce.height,_e,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,H,Ee,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?w&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ce.width,ce.height,_e,He,ce.data):t.texImage2D(s.TEXTURE_2D,H,Ee,ce.width,ce.height,0,_e,He,ce.data)}else if(E.isDataArrayTexture)if(ze){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,X,Ee,ne.width,ne.height,ne.depth),w)if(E.layerUpdates.size>0){let H;switch(He){case s.UNSIGNED_BYTE:switch(_e){case s.ALPHA:H=1;break;case s.LUMINANCE:H=1;break;case s.LUMINANCE_ALPHA:H=2;break;case s.RGB:H=3;break;case s.RGBA:H=4;break;default:throw new Error(`Unknown texel size for format ${_e}.`)}break;case s.UNSIGNED_SHORT_4_4_4_4:case s.UNSIGNED_SHORT_5_5_5_1:case s.UNSIGNED_SHORT_5_6_5:H=1;break;default:throw new Error(`Unknown texel size for type ${He}.`)}let j=ne.width*ne.height*H;for(let J of E.layerUpdates)t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,_e,He,ne.data.slice(j*J,j*(J+1)));E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,He,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,ne.width,ne.height,ne.depth,0,_e,He,ne.data);else if(E.isData3DTexture)ze?(gt&&t.texStorage3D(s.TEXTURE_3D,X,Ee,ne.width,ne.height,ne.depth),w&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,He,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,ne.width,ne.height,ne.depth,0,_e,He,ne.data);else if(E.isFramebufferTexture){if(gt)if(ze)t.texStorage2D(s.TEXTURE_2D,X,Ee,ne.width,ne.height);else{let H=ne.width,j=ne.height;for(let J=0;J<X;J++)t.texImage2D(s.TEXTURE_2D,J,Ee,H,j,0,_e,He,null),H>>=1,j>>=1}}else if(Le.length>0){if(ze&&gt){let H=pt(Le[0]);t.texStorage2D(s.TEXTURE_2D,X,Ee,H.width,H.height)}for(let H=0,j=Le.length;H<j;H++)ce=Le[H],ze?w&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,_e,He,ce):t.texImage2D(s.TEXTURE_2D,H,Ee,_e,He,ce);E.generateMipmaps=!1}else if(ze){if(gt){let H=pt(ne);t.texStorage2D(s.TEXTURE_2D,X,Ee,H.width,H.height)}w&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,He,ne)}else t.texImage2D(s.TEXTURE_2D,0,Ee,_e,He,ne);p(E)&&m(Z),ye.__version=ee.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function K(L,E,$){if(E.image.length!==6)return;let Z=Oe(L,E),Q=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+$);let ee=n.get(Q);if(Q.version!==ee.__version||Z===!0){t.activeTexture(s.TEXTURE0+$);let ye=Ke.getPrimaries(Ke.workingColorSpace),oe=E.colorSpace===mi?null:Ke.getPrimaries(E.colorSpace),re=E.colorSpace===mi||ye===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ke=E.isCompressedTexture||E.image[0].isCompressedTexture,ne=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let j=0;j<6;j++)!ke&&!ne?_e[j]=_(E.image[j],!0,i.maxCubemapSize):_e[j]=ne?E.image[j].image:E.image[j],_e[j]=Ie(E,_e[j]);let He=_e[0],Ee=r.convert(E.format,E.colorSpace),ce=r.convert(E.type),Le=v(E.internalFormat,Ee,ce,E.colorSpace),ze=E.isVideoTexture!==!0,gt=ee.__version===void 0||Z===!0,w=Q.dataReady,X=S(E,He);de(s.TEXTURE_CUBE_MAP,E);let H;if(ke){ze&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,X,Le,He.width,He.height);for(let j=0;j<6;j++){H=_e[j].mipmaps;for(let J=0;J<H.length;J++){let be=H[J];E.format!==un?Ee!==null?ze?w&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J,0,0,be.width,be.height,Ee,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J,Le,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J,0,0,be.width,be.height,Ee,ce,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J,Le,be.width,be.height,0,Ee,ce,be.data)}}}else{if(H=E.mipmaps,ze&&gt){H.length>0&&X++;let j=pt(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,X,Le,j.width,j.height)}for(let j=0;j<6;j++)if(ne){ze?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,_e[j].width,_e[j].height,Ee,ce,_e[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Le,_e[j].width,_e[j].height,0,Ee,ce,_e[j].data);for(let J=0;J<H.length;J++){let Ce=H[J].image[j].image;ze?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J+1,0,0,Ce.width,Ce.height,Ee,ce,Ce.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J+1,Le,Ce.width,Ce.height,0,Ee,ce,Ce.data)}}else{ze?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ee,ce,_e[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Le,Ee,ce,_e[j]);for(let J=0;J<H.length;J++){let be=H[J];ze?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J+1,0,0,Ee,ce,be.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J+1,Le,Ee,ce,be.image[j])}}}p(E)&&m(s.TEXTURE_CUBE_MAP),ee.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function te(L,E,$,Z,Q,ee){let ye=r.convert($.format,$.colorSpace),oe=r.convert($.type),re=v($.internalFormat,ye,oe,$.colorSpace);if(!n.get(E).__hasExternalTextures){let ne=Math.max(1,E.width>>ee),_e=Math.max(1,E.height>>ee);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ee,re,ne,_e,E.depth,0,ye,oe,null):t.texImage2D(Q,ee,re,ne,_e,0,ye,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,n.get($).__webglTexture,0,Se(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,n.get($).__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(L,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let Z=E.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,ee=y(E.stencilBuffer,Q),ye=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=Se(E);Ye(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,ee,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,ee,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ee,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,L)}else{let Z=E.textures;for(let Q=0;Q<Z.length;Q++){let ee=Z[Q],ye=r.convert(ee.format,ee.colorSpace),oe=r.convert(ee.type),re=v(ee.internalFormat,ye,oe,ee.colorSpace),ke=Se(E);$&&Ye(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,re,E.width,E.height):Ye(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,re,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,re,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let Z=n.get(E.depthTexture).__webglTexture,Q=Se(E);if(E.depthTexture.format===vs)Ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(E.depthTexture.format===Ts)Ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Fe(L){let E=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");le(E.__webglFramebuffer,L)}else if($){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]=s.createRenderbuffer(),pe(E.__webglDepthbuffer[Z],L,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=s.createRenderbuffer(),pe(E.__webglDepthbuffer,L,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(L,E,$){let Z=n.get(L);E!==void 0&&te(Z.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Fe(L)}function We(L){let E=L.texture,$=n.get(L),Z=n.get(E);L.addEventListener("dispose",T);let Q=L.textures,ee=L.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=E.version,o.memory.textures++),ee){$.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[oe]=[];for(let re=0;re<E.mipmaps.length;re++)$.__webglFramebuffer[oe][re]=s.createFramebuffer()}else $.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)$.__webglFramebuffer[oe]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(ye)for(let oe=0,re=Q.length;oe<re;oe++){let ke=n.get(Q[oe]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Ye(L)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let re=Q[oe];$.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[oe]);let ke=r.convert(re.format,re.colorSpace),ne=r.convert(re.type),_e=v(re.internalFormat,ke,ne,re.colorSpace,L.isXRRenderTarget===!0),He=Se(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,_e,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,$.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),pe($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),de(s.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)te($.__webglFramebuffer[oe][re],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,re);else te($.__webglFramebuffer[oe],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(E)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let oe=0,re=Q.length;oe<re;oe++){let ke=Q[oe],ne=n.get(ke);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),de(s.TEXTURE_2D,ke),te($.__webglFramebuffer,L,ke,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,0),p(ke)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),de(oe,E),E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)te($.__webglFramebuffer[re],L,E,s.COLOR_ATTACHMENT0,oe,re);else te($.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,oe,0);p(E)&&m(oe),t.unbindTexture()}L.depthBuffer&&Fe(L)}function z(L){let E=L.textures;for(let $=0,Z=E.length;$<Z;$++){let Q=E[$];if(p(Q)){let ee=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ye=n.get(Q).__webglTexture;t.bindTexture(ee,ye),m(ee),t.unbindTexture()}}}let $e=[],Ve=[];function rt(L){if(L.samples>0){if(Ye(L)===!1){let E=L.textures,$=L.width,Z=L.height,Q=s.COLOR_BUFFER_BIT,ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(L),oe=E.length>1;if(oe)for(let re=0;re<E.length;re++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let re=0;re<E.length;re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[re]);let ke=n.get(E[re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ke,0)}s.blitFramebuffer(0,0,$,Z,0,0,$,Z,Q,s.NEAREST),l===!0&&($e.length=0,Ve.length=0,$e.push(s.COLOR_ATTACHMENT0+re),L.depthBuffer&&L.resolveDepthBuffer===!1&&($e.push(ee),Ve.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ve)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let re=0;re<E.length;re++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,ye.__webglColorRenderbuffer[re]);let ke=n.get(E[re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Se(L){return Math.min(i.maxSamples,L.samples)}function Ye(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Ie(L,E){let $=L.colorSpace,Z=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Ot&&$!==mi&&(Ke.getTransfer($)===at?(Z!==un||Q!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function pt(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=Y,this.setTexture3D=F,this.setTextureCube=q,this.rebindTextures=Pe,this.setupRenderTarget=We,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ye}function Fb(s,e){function t(n,i=mi){let r,o=Ke.getTransfer(i);if(n===xn)return s.UNSIGNED_BYTE;if(n===cd)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hd)return s.UNSIGNED_SHORT_5_5_5_1;if(n===yg)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_g)return s.BYTE;if(n===xg)return s.SHORT;if(n===Eo)return s.UNSIGNED_SHORT;if(n===ld)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===oa)return s.HALF_FLOAT;if(n===bg)return s.ALPHA;if(n===vg)return s.RGB;if(n===un)return s.RGBA;if(n===Mg)return s.LUMINANCE;if(n===wg)return s.LUMINANCE_ALPHA;if(n===vs)return s.DEPTH_COMPONENT;if(n===Ts)return s.DEPTH_STENCIL;if(n===si)return s.RED;if(n===ud)return s.RED_INTEGER;if(n===Sg)return s.RG;if(n===fd)return s.RG_INTEGER;if(n===dd)return s.RGBA_INTEGER;if(n===Sl||n===Al||n===El||n===Tl)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yu||n===bu||n===vu||n===Mu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wu||n===Su||n===Au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wu||n===Su)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Au)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eu||n===Tu||n===Ru||n===Cu||n===Pu||n===Iu||n===ku||n===Lu||n===zu||n===Nu||n===Du||n===Uu||n===Ou||n===Fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ru)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Iu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ku)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Du)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ou)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fu)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Bu||n===Hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ag||n===Vu||n===Gu||n===Wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Sc=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Yt=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bb={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bb)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vb=`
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

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Ut,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:Hb,fragmentShader:Vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Uo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}},Ec=class extends Nn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new Ac,p=t.getContextAttributes(),m=null,v=null,y=[],S=[],I=new ge,T=null,A=new wt;A.layers.enable(1),A.viewport=new qe;let x=new wt;x.layers.enable(2),x.viewport=new qe;let M=[A,x],b=new Sc;b.layers.enable(1),b.layers.enable(2);let C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=y[K];return te===void 0&&(te=new xr,y[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=y[K];return te===void 0&&(te=new xr,y[K]=te),te.getGripSpace()},this.getHand=function(K){let te=y[K];return te===void 0&&(te=new xr,y[K]=te),te.getHandSpace()};function N(K){let te=S.indexOf(K.inputSource);if(te===-1)return;let pe=y[te];pe!==void 0&&(pe.update(K.inputSource,K.frame,c||o),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<y.length;K++){let te=S[K];te!==null&&(S[K]=null,y[K].disconnect(te))}C=null,P=null,_.reset(),e.setRenderTarget(m),d=null,f=null,u=null,i=null,v=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){let te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Rn(d.framebufferWidth,d.framebufferHeight,{format:un,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let te=null,pe=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?Ts:vs,pe=p.stencil?Es:yi);let Fe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Rn(f.textureWidth,f.textureHeight,{format:un,type:xn,depthTexture:new Ls(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function Y(K){for(let te=0;te<K.removed.length;te++){let pe=K.removed[te],le=S.indexOf(pe);le>=0&&(S[le]=null,y[le].disconnect(pe))}for(let te=0;te<K.added.length;te++){let pe=K.added[te],le=S.indexOf(pe);if(le===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=S.length){S.push(pe),le=Pe;break}else if(S[Pe]===null){S[Pe]=pe,le=Pe;break}if(le===-1)break}let Fe=y[le];Fe&&Fe.connect(pe)}}let F=new k,q=new k;function G(K,te,pe){F.setFromMatrixPosition(te.matrixWorld),q.setFromMatrixPosition(pe.matrixWorld);let le=F.distanceTo(q),Fe=te.projectionMatrix.elements,Pe=pe.projectionMatrix.elements,We=Fe[14]/(Fe[10]-1),z=Fe[14]/(Fe[10]+1),$e=(Fe[9]+1)/Fe[5],Ve=(Fe[9]-1)/Fe[5],rt=(Fe[8]-1)/Fe[0],Se=(Pe[8]+1)/Pe[0],Ye=We*rt,Be=We*Se,Ie=le/(-rt+Se),pt=Ie*-rt;te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(pt),K.translateZ(Ie),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let L=We+Ie,E=z+Ie,$=Ye-pt,Z=Be+(le-pt),Q=$e*z/E*L,ee=Ve*z/E*L;K.projectionMatrix.makePerspective($,Z,Q,ee,L,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function se(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;_.texture!==null&&(K.near=_.depthNear,K.far=_.depthFar),b.near=x.near=A.near=K.near,b.far=x.far=A.far=K.far,(C!==b.near||P!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,P=b.far,A.near=C,A.far=P,x.near=C,x.far=P,A.updateProjectionMatrix(),x.updateProjectionMatrix(),K.updateProjectionMatrix());let te=K.parent,pe=b.cameras;se(b,te);for(let le=0;le<pe.length;le++)se(pe[le],te);pe.length===2?G(b,A,x):b.projectionMatrix.copy(A.projectionMatrix),he(K,b,te)};function he(K,te,pe){pe===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ps*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let de=null;function Oe(K,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let le=!1;pe.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let Pe=0;Pe<pe.length;Pe++){let We=pe[Pe],z=null;if(d!==null)z=d.getViewport(We);else{let Ve=u.getViewSubImage(f,We);z=Ve.viewport,Pe===0&&(e.setRenderTargetTextures(v,Ve.colorTexture,f.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(v))}let $e=M[Pe];$e===void 0&&($e=new wt,$e.layers.enable(Pe),$e.viewport=new qe,M[Pe]=$e),$e.matrix.fromArray(We.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(We.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(z.x,z.y,z.width,z.height),Pe===0&&(b.matrix.copy($e.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push($e)}let Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let Pe=u.getDepthInformation(pe[0]);Pe&&Pe.isValid&&Pe.texture&&_.init(e,Pe,i.renderState)}}for(let pe=0;pe<y.length;pe++){let le=S[pe],Fe=y[pe];le!==null&&Fe!==void 0&&Fe.update(le,te,c||o)}de&&de(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Je=new yd;Je.setAnimationLoop(Oe),this.setAnimationLoop=function(K){de=K},this.dispose=function(){}}},Ni=new Cn,Gb=new Ne;function Wb(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,xd(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,y,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,S=v.envMapRotation;y&&(p.envMap.value=y,Ni.copy(S),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(Ni)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $b(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let S=y.program;n.uniformBlockBinding(v,S)}function c(v,y){let S=i[v.id];S===void 0&&(g(v),S=h(v),i[v.id]=S,v.addEventListener("dispose",p));let I=y.program;n.updateUBOMapping(v,I);let T=e.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){let y=u();v.__bindingPointIndex=y;let S=s.createBuffer(),I=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,I,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,S),S}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=i[v.id],S=v.uniforms,I=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,A=S.length;T<A;T++){let x=Array.isArray(S[T])?S[T]:[S[T]];for(let M=0,b=x.length;M<b;M++){let C=x[M];if(d(C,T,M,I)===!0){let P=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],B=0;for(let Y=0;Y<N.length;Y++){let F=N[Y],q=_(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,P+B,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,y,S,I){let T=v.value,A=y+"_"+S;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let x=I[A];if(typeof T=="number"||typeof T=="boolean"){if(x!==T)return I[A]=T,!0}else if(x.equals(T)===!1)return x.copy(T),!0}return!1}function g(v){let y=v.uniforms,S=0,I=16;for(let A=0,x=y.length;A<x;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,C=M.length;b<C;b++){let P=M[b],N=Array.isArray(P.value)?P.value:[P.value];for(let B=0,Y=N.length;B<Y;B++){let F=N[B],q=_(F),G=S%I;G!==0&&I-G<q.boundary&&(S+=I-G),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=q.storage}}}let T=S%I;return T>0&&(S+=I-T),v.__size=S,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Fo=class{constructor(e={}){let{canvas:t=Qg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=xi,this.toneMappingExposure=1;let y=this,S=!1,I=0,T=0,A=null,x=-1,M=null,b=new qe,C=new qe,P=null,N=new fe(0),B=0,Y=t.width,F=t.height,q=1,G=null,se=null,he=new qe(0,0,Y,F),de=new qe(0,0,Y,F),Oe=!1,Je=new wr,K=!1,te=!1,pe=new Ne,le=new k,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function We(){return A===null?q:1}let z=n;function $e(R,U){return t.getContext(R,U)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r165"),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",j,!1),z===null){let U="webgl2";if(z=$e(U,R),z===null)throw $e(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ve,rt,Se,Ye,Be,Ie,pt,L,E,$,Z,Q,ee,ye,oe,re,ke,ne,_e,He,Ee,ce,Le,ze;function gt(){Ve=new hy(z),Ve.init(),ce=new Fb(z,Ve),rt=new sy(z,Ve,e,ce),Se=new Ub(z),Ye=new dy(z),Be=new Ab,Ie=new Ob(z,Ve,Se,Be,rt,ce,Ye),pt=new oy(y),L=new cy(y),E=new b_(z),Le=new ny(z,E),$=new uy(z,E,Ye,Le),Z=new my(z,$,E,Ye),_e=new py(z,rt,Ie),re=new ry(Be),Q=new Sb(y,pt,L,Ve,rt,Le,re),ee=new Wb(y,Be),ye=new Tb,oe=new Lb(Ve),ne=new ty(y,pt,L,Se,Z,f,l),ke=new Db(y,Z,rt),ze=new $b(z,Ye,rt,Se),He=new iy(z,Ve,Ye),Ee=new fy(z,Ve,Ye),Ye.programs=Q.programs,y.capabilities=rt,y.extensions=Ve,y.properties=Be,y.renderLists=ye,y.shadowMap=ke,y.state=Se,y.info=Ye}gt();let w=new Ec(y,z);this.xr=w,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=Ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(Y,F,!1))},this.getSize=function(R){return R.set(Y,F)},this.setSize=function(R,U,V=!0){if(w.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,F=U,t.width=Math.floor(R*q),t.height=Math.floor(U*q),V===!0&&(t.style.width=R+"px",t.style.height=U+"px"),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(Y*q,F*q).floor()},this.setDrawingBufferSize=function(R,U,V){Y=R,F=U,q=V,t.width=Math.floor(R*V),t.height=Math.floor(U*V),this.setViewport(0,0,R,U)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(he)},this.setViewport=function(R,U,V,W){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,U,V,W),Se.viewport(b.copy(he).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,U,V,W){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,U,V,W),Se.scissor(C.copy(de).multiplyScalar(q).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){Se.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){se=R},this.getClearColor=function(R){return R.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(R=!0,U=!0,V=!0){let W=0;if(R){let O=!1;if(A!==null){let ie=A.texture.format;O=ie===dd||ie===fd||ie===ud}if(O){let ie=A.texture.type,ue=ie===xn||ie===yi||ie===Eo||ie===Es||ie===cd||ie===hd,me=ne.getClearColor(),xe=ne.getClearAlpha(),Te=me.r,Re=me.g,Ae=me.b;ue?(d[0]=Te,d[1]=Re,d[2]=Ae,d[3]=xe,z.clearBufferuiv(z.COLOR,0,d)):(g[0]=Te,g[1]=Re,g[2]=Ae,g[3]=xe,z.clearBufferiv(z.COLOR,0,g))}else W|=z.COLOR_BUFFER_BIT}U&&(W|=z.DEPTH_BUFFER_BIT),V&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",j,!1),ye.dispose(),oe.dispose(),Be.dispose(),pt.dispose(),L.dispose(),Z.dispose(),Le.dispose(),ze.dispose(),Q.dispose(),w.dispose(),w.removeEventListener("sessionstart",Et),w.removeEventListener("sessionend",Tt),sn.stop()};function X(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=Ye.autoReset,U=ke.enabled,V=ke.autoUpdate,W=ke.needsUpdate,O=ke.type;gt(),Ye.autoReset=R,ke.enabled=U,ke.autoUpdate=V,ke.needsUpdate=W,ke.type=O}function j(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){let U=R.target;U.removeEventListener("dispose",J),be(U)}function be(R){Ce(R),Be.remove(R)}function Ce(R){let U=Be.get(R).programs;U!==void 0&&(U.forEach(function(V){Q.releaseProgram(V)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,V,W,O,ie){U===null&&(U=Fe);let ue=O.isMesh&&O.matrixWorld.determinant()<0,me=Pm(R,U,V,W,O);Se.setMaterial(W,ue);let xe=V.index,Te=1;if(W.wireframe===!0){if(xe=$.getWireframeAttribute(V),xe===void 0)return;Te=2}let Re=V.drawRange,Ae=V.attributes.position,et=Re.start*Te,xt=(Re.start+Re.count)*Te;ie!==null&&(et=Math.max(et,ie.start*Te),xt=Math.min(xt,(ie.start+ie.count)*Te)),xe!==null?(et=Math.max(et,0),xt=Math.min(xt,xe.count)):Ae!=null&&(et=Math.max(et,0),xt=Math.min(xt,Ae.count));let yt=xt-et;if(yt<0||yt===1/0)return;Le.setup(O,W,me,V,xe);let on,tt=He;if(xe!==null&&(on=E.get(xe),tt=Ee,tt.setIndex(on)),O.isMesh)W.wireframe===!0?(Se.setLineWidth(W.wireframeLinewidth*We()),tt.setMode(z.LINES)):tt.setMode(z.TRIANGLES);else if(O.isLine){let ve=W.linewidth;ve===void 0&&(ve=1),Se.setLineWidth(ve*We()),O.isLineSegments?tt.setMode(z.LINES):O.isLineLoop?tt.setMode(z.LINE_LOOP):tt.setMode(z.LINE_STRIP)}else O.isPoints?tt.setMode(z.POINTS):O.isSprite&&tt.setMode(z.TRIANGLES);if(O.isBatchedMesh)O._multiDrawInstances!==null?tt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances):tt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)tt.renderInstances(et,yt,O.count);else if(V.isInstancedBufferGeometry){let ve=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,$t=Math.min(V.instanceCount,ve);tt.renderInstances(et,yt,$t)}else tt.render(et,yt)};function _t(R,U,V){R.transparent===!0&&R.side===lt&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,Wr(R,U,V),R.side=zn,R.needsUpdate=!0,Wr(R,U,V),R.side=lt):Wr(R,U,V)}this.compile=function(R,U,V=null){V===null&&(V=R),p=oe.get(V),p.init(U),v.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),R!==V&&R.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return R.traverse(function(O){let ie=O.material;if(ie)if(Array.isArray(ie))for(let ue=0;ue<ie.length;ue++){let me=ie[ue];_t(me,V,O),W.add(me)}else _t(ie,V,O),W.add(ie)}),v.pop(),p=null,W},this.compileAsync=function(R,U,V=null){let W=this.compile(R,U,V);return new Promise(O=>{function ie(){if(W.forEach(function(ue){Be.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){O(R);return}setTimeout(ie,10)}Ve.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let At=null;function Qe(R){At&&At(R)}function Et(){sn.stop()}function Tt(){sn.start()}let sn=new yd;sn.setAnimationLoop(Qe),typeof self!="undefined"&&sn.setContext(self),this.setAnimationLoop=function(R){At=R,w.setAnimationLoop(R),R===null?sn.stop():sn.start()},w.addEventListener("sessionstart",Et),w.addEventListener("sessionend",Tt),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),w.enabled===!0&&w.isPresenting===!0&&(w.cameraAutoUpdate===!0&&w.updateCamera(U),U=w.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,U,A),p=oe.get(R,v.length),p.init(U),v.push(p),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Je.setFromProjectionMatrix(pe),te=this.localClippingEnabled,K=re.init(this.clippingPlanes,te),_=ye.get(R,m.length),_.init(),m.push(_),w.enabled===!0&&w.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&rn(ie,U,-1/0,y.sortObjects)}rn(R,U,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(G,se),Pe=w.enabled===!1||w.isPresenting===!1||w.hasDepthSensing()===!1,Pe&&ne.addToRenderList(_,R),this.info.render.frame++,K===!0&&re.beginShadows();let V=p.state.shadowsArray;ke.render(V,R,U),K===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=_.opaque,O=_.transmissive;if(p.setupLights(),U.isArrayCamera){let ie=U.cameras;if(O.length>0)for(let ue=0,me=ie.length;ue<me;ue++){let xe=ie[ue];Ti(W,O,R,xe)}Pe&&ne.render(R);for(let ue=0,me=ie.length;ue<me;ue++){let xe=ie[ue];ai(_,R,xe,xe.viewport)}}else O.length>0&&Ti(W,O,R,U),Pe&&ne.render(R),ai(_,R,U);A!==null&&(Ie.updateMultisampleRenderTarget(A),Ie.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(y,R,U),Le.resetDefaultState(),x=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],K===!0&&re.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function rn(R,U,V,W){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Je.intersectsSprite(R)){W&&le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);let ue=Z.update(R),me=R.material;me.visible&&_.push(R,ue,me,V,le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Je.intersectsObject(R))){let ue=Z.update(R),me=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),le.copy(R.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),le.copy(ue.boundingSphere.center)),le.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(me)){let xe=ue.groups;for(let Te=0,Re=xe.length;Te<Re;Te++){let Ae=xe[Te],et=me[Ae.materialIndex];et&&et.visible&&_.push(R,ue,et,V,le.z,Ae)}}else me.visible&&_.push(R,ue,me,V,le.z,null)}}let ie=R.children;for(let ue=0,me=ie.length;ue<me;ue++)rn(ie[ue],U,V,W)}function ai(R,U,V,W){let O=R.opaque,ie=R.transmissive,ue=R.transparent;p.setupLightsView(V),K===!0&&re.setGlobalState(y.clippingPlanes,V),W&&Se.viewport(b.copy(W)),O.length>0&&Ri(O,U,V),ie.length>0&&Ri(ie,U,V),ue.length>0&&Ri(ue,U,V),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ti(R,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Rn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?oa:xn,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ie=p.state.transmissionRenderTarget[W.id],ue=W.viewport||b;ie.setSize(ue.z,ue.w);let me=y.getRenderTarget();y.setRenderTarget(ie),y.getClearColor(N),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),Pe?ne.render(V):y.clear();let xe=y.toneMapping;y.toneMapping=xi;let Te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),K===!0&&re.setGlobalState(y.clippingPlanes,W),Ri(R,V,W),Ie.updateMultisampleRenderTarget(ie),Ie.updateRenderTargetMipmap(ie),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ae=0,et=U.length;Ae<et;Ae++){let xt=U[Ae],yt=xt.object,on=xt.geometry,tt=xt.material,ve=xt.group;if(tt.side===lt&&yt.layers.test(W.layers)){let $t=tt.side;tt.side=Zt,tt.needsUpdate=!0,uu(yt,V,W,on,tt,ve),tt.side=$t,tt.needsUpdate=!0,Re=!0}}Re===!0&&(Ie.updateMultisampleRenderTarget(ie),Ie.updateRenderTargetMipmap(ie))}y.setRenderTarget(me),y.setClearColor(N,B),Te!==void 0&&(W.viewport=Te),y.toneMapping=xe}function Ri(R,U,V){let W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ie=R.length;O<ie;O++){let ue=R[O],me=ue.object,xe=ue.geometry,Te=W===null?ue.material:W,Re=ue.group;me.layers.test(V.layers)&&uu(me,U,V,xe,Te,Re)}}function uu(R,U,V,W,O,ie){R.onBeforeRender(y,U,V,W,O,ie),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(y,U,V,W,R,ie),O.transparent===!0&&O.side===lt&&O.forceSinglePass===!1?(O.side=Zt,O.needsUpdate=!0,y.renderBufferDirect(V,U,W,O,R,ie),O.side=zn,O.needsUpdate=!0,y.renderBufferDirect(V,U,W,O,R,ie),O.side=lt):y.renderBufferDirect(V,U,W,O,R,ie),R.onAfterRender(y,U,V,W,O,ie)}function Wr(R,U,V){U.isScene!==!0&&(U=Fe);let W=Be.get(R),O=p.state.lights,ie=p.state.shadowsArray,ue=O.state.version,me=Q.getParameters(R,O.state,ie,U,V),xe=Q.getProgramCacheKey(me),Te=W.programs;W.environment=R.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(R.isMeshStandardMaterial?L:pt).get(R.envMap||W.environment),W.envMapRotation=W.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,Te===void 0&&(R.addEventListener("dispose",J),Te=new Map,W.programs=Te);let Re=Te.get(xe);if(Re!==void 0){if(W.currentProgram===Re&&W.lightsStateVersion===ue)return du(R,me),Re}else me.uniforms=Q.getUniforms(R),R.onBuild(V,me,y),R.onBeforeCompile(me,y),Re=Q.acquireProgram(me,xe),Te.set(xe,Re),W.uniforms=me.uniforms;let Ae=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ae.clippingPlanes=re.uniform),du(R,me),W.needsLights=km(R),W.lightsStateVersion=ue,W.needsLights&&(Ae.ambientLightColor.value=O.state.ambient,Ae.lightProbe.value=O.state.probe,Ae.directionalLights.value=O.state.directional,Ae.directionalLightShadows.value=O.state.directionalShadow,Ae.spotLights.value=O.state.spot,Ae.spotLightShadows.value=O.state.spotShadow,Ae.rectAreaLights.value=O.state.rectArea,Ae.ltc_1.value=O.state.rectAreaLTC1,Ae.ltc_2.value=O.state.rectAreaLTC2,Ae.pointLights.value=O.state.point,Ae.pointLightShadows.value=O.state.pointShadow,Ae.hemisphereLights.value=O.state.hemi,Ae.directionalShadowMap.value=O.state.directionalShadowMap,Ae.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ae.spotShadowMap.value=O.state.spotShadowMap,Ae.spotLightMatrix.value=O.state.spotLightMatrix,Ae.spotLightMap.value=O.state.spotLightMap,Ae.pointShadowMap.value=O.state.pointShadowMap,Ae.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Re,W.uniformsList=null,Re}function fu(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=ws.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function du(R,U){let V=Be.get(R);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Pm(R,U,V,W,O){U.isScene!==!0&&(U=Fe),Ie.resetTextureUnits();let ie=U.fog,ue=W.isMeshStandardMaterial?U.environment:null,me=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ot,xe=(W.isMeshStandardMaterial?L:pt).get(W.envMap||ue),Te=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Re=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,xt=!!V.morphAttributes.color,yt=xi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(yt=y.toneMapping);let on=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tt=on!==void 0?on.length:0,ve=Be.get(W),$t=p.state.lights;if(K===!0&&(te===!0||R!==M)){let gn=R===M&&W.id===x;re.setState(W,R,gn)}let it=!1;W.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==$t.state.version||ve.outputColorSpace!==me||O.isBatchedMesh&&ve.batching===!1||!O.isBatchedMesh&&ve.batching===!0||O.isBatchedMesh&&ve.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&ve.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&ve.instancing===!1||!O.isInstancedMesh&&ve.instancing===!0||O.isSkinnedMesh&&ve.skinning===!1||!O.isSkinnedMesh&&ve.skinning===!0||O.isInstancedMesh&&ve.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ve.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&ve.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&ve.instancingMorph===!1&&O.morphTexture!==null||ve.envMap!==xe||W.fog===!0&&ve.fog!==ie||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==re.numPlanes||ve.numIntersection!==re.numIntersection)||ve.vertexAlphas!==Te||ve.vertexTangents!==Re||ve.morphTargets!==Ae||ve.morphNormals!==et||ve.morphColors!==xt||ve.toneMapping!==yt||ve.morphTargetsCount!==tt)&&(it=!0):(it=!0,ve.__version=W.version);let Gn=ve.currentProgram;it===!0&&(Gn=Wr(W,U,O));let $r=!1,Ci=!1,vl=!1,Nt=Gn.getUniforms(),li=ve.uniforms;if(Se.useProgram(Gn.program)&&($r=!0,Ci=!0,vl=!0),W.id!==x&&(x=W.id,Ci=!0),$r||M!==R){Nt.setValue(z,"projectionMatrix",R.projectionMatrix),Nt.setValue(z,"viewMatrix",R.matrixWorldInverse);let gn=Nt.map.cameraPosition;gn!==void 0&&gn.setValue(z,le.setFromMatrixPosition(R.matrixWorld)),rt.logarithmicDepthBuffer&&Nt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Nt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ci=!0,vl=!0)}if(O.isSkinnedMesh){Nt.setOptional(z,O,"bindMatrix"),Nt.setOptional(z,O,"bindMatrixInverse");let gn=O.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Nt.setValue(z,"boneTexture",gn.boneTexture,Ie))}O.isBatchedMesh&&(Nt.setOptional(z,O,"batchingTexture"),Nt.setValue(z,"batchingTexture",O._matricesTexture,Ie),Nt.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&Nt.setValue(z,"batchingColorTexture",O._colorsTexture,Ie));let Ml=V.morphAttributes;if((Ml.position!==void 0||Ml.normal!==void 0||Ml.color!==void 0)&&_e.update(O,V,Gn),(Ci||ve.receiveShadow!==O.receiveShadow)&&(ve.receiveShadow=O.receiveShadow,Nt.setValue(z,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(li.envMap.value=xe,li.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(li.envMapIntensity.value=U.environmentIntensity),Ci&&(Nt.setValue(z,"toneMappingExposure",y.toneMappingExposure),ve.needsLights&&Im(li,vl),ie&&W.fog===!0&&ee.refreshFogUniforms(li,ie),ee.refreshMaterialUniforms(li,W,q,F,p.state.transmissionRenderTarget[R.id]),ws.upload(z,fu(ve),li,Ie)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ws.upload(z,fu(ve),li,Ie),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Nt.setValue(z,"center",O.center),Nt.setValue(z,"modelViewMatrix",O.modelViewMatrix),Nt.setValue(z,"normalMatrix",O.normalMatrix),Nt.setValue(z,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let gn=W.uniformsGroups;for(let wl=0,Lm=gn.length;wl<Lm;wl++){let pu=gn[wl];ze.update(pu,Gn),ze.bind(pu,Gn)}}return Gn}function Im(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function km(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,U,V){Be.get(R.texture).__webglTexture=U,Be.get(R.depthTexture).__webglTexture=V;let W=Be.get(R);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,U){let V=Be.get(R);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,V=0){A=R,I=U,T=V;let W=!0,O=null,ie=!1,ue=!1;if(R){let xe=Be.get(R);xe.__useDefaultFramebuffer!==void 0?(Se.bindFramebuffer(z.FRAMEBUFFER,null),W=!1):xe.__webglFramebuffer===void 0?Ie.setupRenderTarget(R):xe.__hasExternalTextures&&Ie.rebindTextures(R,Be.get(R.texture).__webglTexture,Be.get(R.depthTexture).__webglTexture);let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ue=!0);let Re=Be.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?O=Re[U][V]:O=Re[U],ie=!0):R.samples>0&&Ie.useMultisampledRTT(R)===!1?O=Be.get(R).__webglMultisampledFramebuffer:Array.isArray(Re)?O=Re[V]:O=Re,b.copy(R.viewport),C.copy(R.scissor),P=R.scissorTest}else b.copy(he).multiplyScalar(q).floor(),C.copy(de).multiplyScalar(q).floor(),P=Oe;if(Se.bindFramebuffer(z.FRAMEBUFFER,O)&&W&&Se.drawBuffers(R,O),Se.viewport(b),Se.scissor(C),Se.setScissorTest(P),ie){let xe=Be.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,V)}else if(ue){let xe=Be.get(R.texture),Te=U||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,V||0,Te)}x=-1},this.readRenderTargetPixels=function(R,U,V,W,O,ie,ue){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue]),me){Se.bindFramebuffer(z.FRAMEBUFFER,me);try{let xe=R.texture,Te=xe.format,Re=xe.type;if(!rt.textureFormatReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-W&&V>=0&&V<=R.height-O&&z.readPixels(U,V,W,O,ce.convert(Te),ce.convert(Re),ie)}finally{let xe=A!==null?Be.get(A).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(R,U,V,W,O,ie,ue){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue]),me){Se.bindFramebuffer(z.FRAMEBUFFER,me);try{let xe=R.texture,Te=xe.format,Re=xe.type;if(!rt.textureFormatReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=R.width-W&&V>=0&&V<=R.height-O){let Ae=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ae),z.bufferData(z.PIXEL_PACK_BUFFER,ie.byteLength,z.STREAM_READ),z.readPixels(U,V,W,O,ce.convert(Te),ce.convert(Re),0),z.flush();let et=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);await e_(z,et,4);try{z.bindBuffer(z.PIXEL_PACK_BUFFER,Ae),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ie)}finally{z.deleteBuffer(Ae),z.deleteSync(et)}return ie}}finally{let xe=A!==null?Be.get(A).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,xe)}}},this.copyFramebufferToTexture=function(R,U=null,V=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,R=arguments[1]);let W=Math.pow(2,-V),O=Math.floor(R.image.width*W),ie=Math.floor(R.image.height*W),ue=U!==null?U.x:0,me=U!==null?U.y:0;Ie.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,V,0,0,ue,me,O,ie),Se.unbindTexture()},this.copyTextureToTexture=function(R,U,V=null,W=null,O=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1],U=arguments[2],O=arguments[3]||0,V=null);let ie,ue,me,xe,Te,Re;V!==null?(ie=V.max.x-V.min.x,ue=V.max.y-V.min.y,me=V.min.x,xe=V.min.y):(ie=R.image.width,ue=R.image.height,me=0,xe=0),W!==null?(Te=W.x,Re=W.y):(Te=0,Re=0);let Ae=ce.convert(U.format),et=ce.convert(U.type);Ie.setTexture2D(U,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let xt=z.getParameter(z.UNPACK_ROW_LENGTH),yt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),on=z.getParameter(z.UNPACK_SKIP_PIXELS),tt=z.getParameter(z.UNPACK_SKIP_ROWS),ve=z.getParameter(z.UNPACK_SKIP_IMAGES),$t=R.isCompressedTexture?R.mipmaps[O]:R.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,$t.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,$t.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,me),z.pixelStorei(z.UNPACK_SKIP_ROWS,xe),R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,Te,Re,ie,ue,Ae,et,$t.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,Te,Re,$t.width,$t.height,Ae,$t.data):z.texSubImage2D(z.TEXTURE_2D,O,Te,Re,Ae,et,$t),z.pixelStorei(z.UNPACK_ROW_LENGTH,xt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,on),z.pixelStorei(z.UNPACK_SKIP_ROWS,tt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ve),O===0&&U.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Se.unbindTexture()},this.copyTextureToTexture3D=function(R,U,V=null,W=null,O=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,R=arguments[2],U=arguments[3],O=arguments[4]||0);let ie,ue,me,xe,Te,Re,Ae,et,xt,yt=R.isCompressedTexture?R.mipmaps[O]:R.image;V!==null?(ie=V.max.x-V.min.x,ue=V.max.y-V.min.y,me=V.max.z-V.min.z,xe=V.min.x,Te=V.min.y,Re=V.min.z):(ie=yt.width,ue=yt.height,me=yt.depth,xe=0,Te=0,Re=0),W!==null?(Ae=W.x,et=W.y,xt=W.z):(Ae=0,et=0,xt=0);let on=ce.convert(U.format),tt=ce.convert(U.type),ve;if(U.isData3DTexture)Ie.setTexture3D(U,0),ve=z.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)Ie.setTexture2DArray(U,0),ve=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let $t=z.getParameter(z.UNPACK_ROW_LENGTH),it=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Gn=z.getParameter(z.UNPACK_SKIP_PIXELS),$r=z.getParameter(z.UNPACK_SKIP_ROWS),Ci=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,yt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Te),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Re),R.isDataTexture||R.isData3DTexture?z.texSubImage3D(ve,O,Ae,et,xt,ie,ue,me,on,tt,yt.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(ve,O,Ae,et,xt,ie,ue,me,on,yt.data):z.texSubImage3D(ve,O,Ae,et,xt,ie,ue,me,on,tt,yt),z.pixelStorei(z.UNPACK_ROW_LENGTH,$t),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,it),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Gn),z.pixelStorei(z.UNPACK_SKIP_ROWS,$r),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ci),O===0&&U.generateMipmaps&&z.generateMipmap(ve),Se.unbindTexture()},this.initRenderTarget=function(R){Be.get(R).__webglFramebuffer===void 0&&Ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ie.setTextureCube(R,0):R.isData3DTexture?Ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ie.setTexture2DArray(R,0):Ie.setTexture2D(R,0),Se.unbindTexture()},this.resetState=function(){I=0,T=0,A=null,Se.reset(),Le.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Wc?"display-p3":"srgb",t.unpackColorSpace=Ke.workingColorSpace===la?"display-p3":"srgb"}};var Bo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zs=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ns=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Xc("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xt=new k,Hi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends qt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ds,ar=new k,ps=new k,ms=new k,gs=new ge,lr=new ge,Ad=new Ne,po=new k,cr=new k,mo=new k,Of=new ge,ec=new ge,Ff=new ge,Ho=class extends ht{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ns(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Hi(n,3,0,!1)),ds.setAttribute("uv",new Hi(n,2,3,!1))}this.geometry=ds,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;go(po.set(-.5,-.5,0),ms,o,ps,i,r),go(cr.set(.5,-.5,0),ms,o,ps,i,r),go(mo.set(.5,.5,0),ms,o,ps,i,r),Of.set(0,0),ec.set(1,0),Ff.set(1,1);let a=e.ray.intersectTriangle(po,cr,mo,!1,ar);if(a===null&&(go(cr.set(-.5,.5,0),ms,o,ps,i,r),ec.set(0,1),a=e.ray.intersectTriangle(po,mo,cr,!1,ar),a===null))return;let l=e.ray.origin.distanceTo(ar);l<e.near||l>e.far||t.push({distance:l,point:ar.clone(),uv:Fi.getInterpolation(ar,po,cr,mo,Of,ec,Ff,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function go(s,e,t,n,i,r){gs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(lr.x=r*gs.x-i*gs.y,lr.y=i*gs.x+r*gs.y):lr.copy(gs),s.copy(e),s.x+=lr.x,s.y+=lr.y,s.applyMatrix4(Ad)}var Bf=new k,Hf=new qe,Vf=new qe,Xb=new k,Gf=new Ne,_o=new k,tc=new Pt,Wf=new Ne,nc=new Qn,Vo=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xu,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ht),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingBox.expandByPoint(_o)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingSphere.expandByPoint(_o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(i),e.ray.intersectsSphere(tc)!==!1&&(Wf.copy(i).invert(),nc.copy(e.ray).applyMatrix4(Wf),!(this.boundingBox!==null&&nc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Hf.fromBufferAttribute(i.attributes.skinIndex,e),Vf.fromBufferAttribute(i.attributes.skinWeight,e),Bf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Vf.getComponent(r);if(o!==0){let a=Hf.getComponent(r);Gf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Xb.copy(Bf).applyMatrix4(Gf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dn=class extends Ut{constructor(e=null,t=1,n=1,i,r,o,a,l,c=bt,h=bt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new Ne,jb=new Ne,Go=class s{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:jb;$f.multiplyMatrices(a,t[r]),$f.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Dn(t,e,e,un,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Vi=class extends ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new Ne,Xf=new Ne,xo=[],jf=new Ht,Yb=new Ne,hr=new Ze,ur=new Pt,Wo=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),jf.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),ur.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,_s),Xf.multiplyMatrices(n,_s),hr.matrixWorld=Xf,hr.raycast(e,xo);for(let o=0,a=xo.length;o<a;o++){let l=xo[o];l.instanceId=r,l.object=this,t.push(l)}xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(i*this.count),i,this.count,si,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Er=class extends qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new k,Xo=new k,Yf=new Ne,fr=new Qn,yo=new Pt,ic=new k,qf=new k,Ds=class extends ht{constructor(e=new ut,t=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$o.fromBufferAttribute(t,i-1),Xo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$o.distanceTo(Xo);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),yo.radius+=r,e.ray.intersectsSphere(yo)===!1)return;Yf.copy(i).invert(),fr.copy(e.ray).applyMatrix4(Yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=c){let m=h.getX(_),v=h.getX(_+1),y=bo(this,e,fr,l,m,v);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(d),m=bo(this,e,fr,l,_,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=c){let m=bo(this,e,fr,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){let _=bo(this,e,fr,l,g-1,d);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bo(s,e,t,n,i,r){let o=s.geometry.attributes.position;if($o.fromBufferAttribute(o,i),Xo.fromBufferAttribute(o,r),t.distanceSqToSegment($o,Xo,ic,qf)>n)return;ic.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ic);if(!(l<e.near||l>e.far))return{distance:l,point:qf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,object:s}}var Kf=new k,Zf=new k,jo=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Kf.fromBufferAttribute(t,i),Zf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kf.distanceTo(Zf);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Ds{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Tr=class extends qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jf=new Ne,Tc=new Qn,vo=new Pt,Mo=new k,qo=class extends ht{constructor(e=new ut,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Jf.copy(i).invert(),Tc.copy(e.ray).applyMatrix4(Jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let p=c.getX(g);Mo.fromBufferAttribute(u,p),Qf(Mo,p,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Mo.fromBufferAttribute(u,g),Qf(Mo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qf(s,e,t,n,i,r,o){let a=Tc.distanceSqToPoint(s);if(a<t){let l=new k;Tc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Us=class extends Ut{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ko=class s extends ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],p=n/2,m=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(d,2));function v(){let S=new k,I=new k,T=0,A=(t-e)/n;for(let x=0;x<=r;x++){let M=[],b=x/r,C=b*(t-e)+e;for(let P=0;P<=i;P++){let N=P/i,B=N*l+a,Y=Math.sin(B),F=Math.cos(B);I.x=C*Y,I.y=-b*n+p,I.z=C*F,u.push(I.x,I.y,I.z),S.set(Y,A,F).normalize(),f.push(S.x,S.y,S.z),d.push(N,1-b),M.push(g++)}_.push(M)}for(let x=0;x<i;x++)for(let M=0;M<r;M++){let b=_[M][x],C=_[M+1][x],P=_[M+1][x+1],N=_[M][x+1];h.push(b,C,N),h.push(C,P,N),T+=6}c.addGroup(m,T,0),m+=T}function y(S){let I=g,T=new ge,A=new k,x=0,M=S===!0?e:t,b=S===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;let C=g;for(let P=0;P<=i;P++){let B=P/i*l+a,Y=Math.cos(B),F=Math.sin(B);A.x=M*F,A.y=p*b,A.z=M*Y,u.push(A.x,A.y,A.z),f.push(0,b,0),T.x=Y*.5+.5,T.y=F*.5*b+.5,d.push(T.x,T.y),g++}for(let P=0;P<i;P++){let N=I+P,B=C+P;S===!0?h.push(B,B+1,N):h.push(B+1,B,N),x+=3}c.addGroup(m,x,S===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Os=class extends qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Os{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zo=class extends qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function wo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qb(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kb(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ed(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Ed(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:r=e,a=2*t-n;break;case ju:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=e,l=2*n-t;break;case ju:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*_+.5*g,S=d*p-d*_;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+v*o[c+I]+y*o[l+I]+S*o[u+I];return r}},Cc=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Pc=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&qb(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Cl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Cs;var vi=class extends bn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Rs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends bn{};Jo.prototype.ValueTypeName="color";var ei=class extends bn{};ei.prototype.ValueTypeName="number";var Ic=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ti=class extends bn{InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends bn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Rs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends bn{};ni.prototype.ValueTypeName="vector";var Qo=class{constructor(e="",t=-1,n=[],i=Eg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Tn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Jb(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Kb(l);l=ed(l,1,h),c=ed(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ei(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let p=[],m=[];Ed(d,p,m,g),p.length!==0&&_.push(new u(f,p,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let p=[],m=[];for(let v=0;v!==f[g].morphTargets.length;++v){let y=f[g];p.push(y.time),m.push(y.morphTarget===_?1:0)}i.push(new ei(".morphTargetInfluence["+_+"]",p,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(ni,d+".position",f,"pos",i),n(ti,d+".quaternion",f,"rot",i),n(ni,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Zb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return Jo;case"quaternion":return ti;case"bool":case"boolean":return vi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Zb(s.type);if(s.times===void 0){let t=[],n=[];Ed(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var gi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},kc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Qb=new kc,ii=class{constructor(e){this.manager=e!==void 0?e:Qb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn={},Lc=class extends Error{constructor(e,t){super(e),this.response=t}},Rr=class extends ii{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:n,onError:i});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=qn[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:y,value:S})=>{if(y)m.close();else{_+=S.byteLength;let I=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,A=h.length;T<A;T++){let x=h[T];x.onProgress&&x.onProgress(I)}m.enqueue(S),v()}},y=>{m.error(y)})}}});return new Response(p)}else throw new Lc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{gi.add(e,c);let h=qn[e];delete qn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=qn[e];if(h===void 0)throw this.manager.itemError(e),c;delete qn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var zc=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=br("img");function l(){h(),gi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ea=class extends ii{constructor(e){super(e)}load(e,t,n,i){let r=new Ut,o=new zc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Fs=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ta=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new Ne,td=new k,nd=new k,Cr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nc=class extends Cr{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ps*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},na=class extends Fs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},id=new Ne,dr=new k,rc=new k,Dc=class extends Cr{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),dr.setFromMatrixPosition(e.matrixWorld),n.position.copy(dr),rc.copy(n.position),rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rc),n.updateMatrixWorld(),i.makeTranslation(-dr.x,-dr.y,-dr.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id)}},ia=class extends Fs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Uc=class extends Cr{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var sa=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return gi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),gi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(e,l),r.manager.itemStart(e)}};var Yc="\\[\\]\\.:\\/",ev=new RegExp("["+Yc+"]","g"),qc="[^"+Yc+"]",tv="[^"+Yc.replace("\\.","")+"]",nv=/((?:WC+[\/:])*)/.source.replace("WC",qc),iv=/(WCOD+)?/.source.replace("WCOD",tv),sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),ov=new RegExp("^"+nv+iv+sv+rv+"$"),av=["material","materials","bones","map"],Oc=class{constructor(e,t,n){let i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ev,"")}static parseTrackName(e){let t=ov.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Oc;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kw=new Float32Array(1);var sd=new Ne,Pr=class{constructor(e,t,n=0,i=1/0){this.ray=new Qn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sd),this}intersectObject(e,t=!0,n=[]){return Fc(e,this,n,t),n.sort(rd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Fc(e[i],this,n,t);return n.sort(rd),n}};function rd(s,e){return s.distance-e.distance}function Fc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Fc(r[o],e,t,!0)}}var Ir=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Bt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"165"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="165");var D=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},Me=(s,e,t)=>{let n=D("button",s,e);return n.type="button",n.addEventListener("click",t),n},dn=(s,e,t,n)=>{let i=Me(s,void 0,n);return i.append(e,D("span","",t)),i.setAttribute("aria-label",t),i.title=t,i},Fn=()=>{var s;return!!((s=window.matchMedia)!=null&&s.call(window,"(prefers-reduced-motion: reduce)").matches)};var Td=["pointerdown","pointerup","pointercancel","change"],Xe=(s,e,t)=>{let n=t?Me("zeile",void 0,t):D("div","zeile");return n.append(D("span","",s),D("span",e?"":"leerwert",e||"noch nicht eingetragen")),n},fa=(s,e,{an:t,weg:n=!1,info:i,schalten:r})=>{let o=D("div","zeile schaltzeile"),a=Me("dazu",void 0,i);a.append(D("span","",s),D("small","",e));let l=Me("wippe",void 0,r);return l.setAttribute("role","switch"),l.setAttribute("aria-checked",String(t)),l.setAttribute("aria-label",s),l.disabled=n,o.append(a,l),o},Rd=(s,e,{an:t,waehle:n})=>{let i=Me("zeile wahl",void 0,n);i.setAttribute("role","checkbox"),i.setAttribute("aria-checked",String(t));let r=D("span");return r.append(D("span","",s),D("small","",e)),i.append(D("i"),r),i},ua=class{constructor(e){this._el=e,this._seiten=new Map,this.offen=null,this._taste=t=>{t.key==="Escape"&&(t.stopPropagation(),this.schliesse())},e.addEventListener("keydown",this._taste),this._zieht=t=>{var n;this._regler=t.type==="pointerdown"&&((n=t.target)==null?void 0:n.type)==="range"};for(let t of Td)e.addEventListener(t,this._zieht)}melde(e,t,{beimSchliessen:n}={}){this._seiten.set(e,{fn:t,beimSchliessen:n})}zeigt(e,t=""){var n;return((n=this.offen)==null?void 0:n.art)===e&&this.offen.id===t}oeffne(e,t="",{links:n=!1}={}){var i,r,o;if(this.zeigt(e,t)){this.schliesse();return}this.offen&&this.offen.art!==e&&((r=(i=this._seiten.get(this.offen.art))==null?void 0:i.beimSchliessen)==null||r.call(i,this.offen.id)),this.offen={art:e,id:t},this._regler=!1,this._el.replaceChildren(),this._sig="",this._el.classList.toggle("links",n),this._el.parentNode.dataset.blatt=n?"links":"rechts",this.aktualisiere(),this._el.scrollTop=0,(o=this._el.querySelector(".zu"))==null||o.focus({preventScroll:!0})}schliesse(){var t,n;let e=this.offen;this.offen=null,this._sig="",this._el.hidden=!0,this._el.replaceChildren(),delete this._el.parentNode.dataset.blatt,e&&((n=(t=this._seiten.get(e.art))==null?void 0:t.beimSchliessen)==null||n.call(t,e.id))}aktualisiere(){var h,u;if(!this.offen||this._regler||this._el.querySelector("textarea"))return;let e=(h=this._seiten.get(this.offen.art))==null?void 0:h.fn(this.offen.id);if(!e){this.schliesse();return}let t=D("div","kopf"),n=D("div");n.append(D("h2","",e.titel),D("small","",e.unter));let i=Me("zu","\xD7",()=>this.schliesse());i.setAttribute("aria-label","Schlie\xDFen"),t.append(n,i);let r=[t,...e.inhalt],o=r.map(f=>f.outerHTML).join("");if(o===this._sig)return;this._sig=o;let a=()=>[...this._el.querySelectorAll("button, a, input")],l=a().indexOf(this._el.getRootNode().activeElement),c=this._el.scrollTop;this._el.replaceChildren(...r),this._el.setAttribute("aria-label",e.titel),this._el.hidden=!1,this._el.scrollTop=c,l>=0&&((u=a()[l])==null||u.focus({preventScroll:!0}))}loese(){this._el.removeEventListener("keydown",this._taste);for(let e of Td)this._el.removeEventListener(e,this._zieht);this.offen=null,this._el.hidden=!0,this._el.replaceChildren()}};var Gi=.05,Lr=3.73,lv=192,Cd=.35;function Pn(s){let e=s.map(i=>{let r=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();r.applyMatrix4(i.matrixWorld);let o=r.attributes.position;return r.dispose(),o}),t=new Float32Array(e.reduce((i,r)=>i+r.count*3,0)),n=0;for(let i of e)for(let r=0;r<i.count;r+=1)t[n++]=i.getX(r),t[n++]=i.getY(r),t[n++]=i.getZ(r);return t}function cv(s,e,t){let n=[];for(let i=0;i+8<s.length;i+=9){let[r,o,a,l,c,h,u,f,d]=[s[i],s[i+1],s[i+2],s[i+3],s[i+4],s[i+5],s[i+6],s[i+7],s[i+8]];if(Math.min(o,c,f)>e.y-Gi||Math.max(o,c,f)<e.y-t||Math.min(r,l,u)>e.x+t||Math.max(r,l,u)<e.x-t||Math.min(a,h,d)>e.z+t||Math.max(a,h,d)<e.z-t)continue;let g=(_,p,m)=>(_-e.x)**2+(p-e.y)**2+(m-e.z)**2<Cd*Cd;g(r,o,a)&&g(l,c,h)&&g(u,f,d)||n.push(i/3,i/3+1,i/3+2)}return n}var da=class{constructor(e,t){this.spalten=Math.max(1,Math.ceil(Math.sqrt(t))),this.feld=Math.min(lv,Math.floor(2048/this.spalten));let n=this.spalten*this.feld;this._ziel=new Rn(n,n,{format:si,minFilter:bt,magFilter:bt,depthTexture:new Ls(n,n,yi)}),this._ziel.scissorTest=!0,this.textur=this._ziel.depthTexture,this._ecken=Pn(e),this._material=new vt({colorWrite:!1,side:lt}),this._netz=new Ze(new ut,this._material),this._netz.frustumCulled=!1,this._szene=new zs,this._szene.add(this._netz),this._kamera=new wt,this._kamera.up.set(0,0,-1),this._fertig=new Set}backe(e,t){let n=t.filter(i=>i.kachel>=0&&!this._fertig.has(i.kachel));if(n.length){for(let i of n){let r=cv(this._ecken,i.p,i.reichweite),o=new ut;o.setAttribute("position",new ct(Float32Array.from(r.flatMap(h=>[this._ecken[h*3],this._ecken[h*3+1],this._ecken[h*3+2]])),3)),this._netz.geometry=o;let a=this._kamera;a.fov=Math.atan(hv(i.aussen))*360/Math.PI,a.near=Gi,a.far=i.reichweite,a.position.copy(i.p),a.lookAt(new k(i.p.x,i.p.y-1,i.p.z)),a.updateProjectionMatrix();let l=i.kachel%this.spalten*this.feld,c=Math.floor(i.kachel/this.spalten)*this.feld;this._ziel.viewport.set(l,c,this.feld,this.feld),this._ziel.scissor.set(l,c,this.feld,this.feld),e.setRenderTarget(this._ziel),e.render(this._szene,a),this._fertig.add(i.kachel),o.dispose()}e.setRenderTarget(null)}}vergiss(){this._fertig.clear()}loese(){this._ziel.depthTexture.dispose(),this._ziel.dispose(),this._material.dispose(),this._ecken=new Float32Array(0)}},hv=s=>s>.1?Math.min(Lr,1.05*Math.sqrt(1-s*s)/s):Lr;var pa=1.5,Qt=.25,Pd=[[0,0],[Qt,0],[-Qt,0],[0,Qt],[0,-Qt]],uv=3;function fv(s,e){let t=e.map(()=>Pd.map(()=>1/0));if(!e.length)return[];let n=s,[i,r,o,a,l,c]=["x","y","z"].flatMap(h=>{let u=e.map(f=>f[h]);return[Math.min(...u)-Qt,Math.max(...u)+Qt]});for(let h=0;h+8<n.length;h+=9){let u=Math.max(n[h+1],n[h+4],n[h+7]),f=Math.min(n[h+1],n[h+4],n[h+7]);if(u<o||f>a+pa)continue;let[d,g,_,p,m,v]=[n[h],n[h+2],n[h+3],n[h+5],n[h+6],n[h+8]],[y,S,I,T]=[Math.min(d,_,m),Math.max(d,_,m),Math.min(g,p,v),Math.max(g,p,v)];if(S<i||y>r||T<l||I>c)continue;let A=(p-v)*(d-m)+(m-_)*(g-v);if(!(Math.abs(A)<1e-9))for(let x=0;x<e.length;x+=1){let M=e[x];u<=M.y||f>M.y+pa||M.x<y-Qt||M.x>S+Qt||M.z<I-Qt||M.z>T+Qt||Pd.forEach(([b,C],P)=>{let[N,B]=[M.x+b-m,M.z+C-v],Y=((p-v)*N+(m-_)*B)/A,F=((v-g)*N+(d-m)*B)/A;if(Y<0||F<0||Y+F>1)return;let q=Y*n[h+1]+F*n[h+4]+(1-Y-F)*n[h+7];q>M.y+.01&&q<=M.y+pa&&q<t[x][P]&&(t[x][P]=q)})}}return t.map(h=>{let u=h.filter(Number.isFinite);return u.length>=uv?Math.max(...u):1/0})}function Zc(s,e){var i;let t=new Set,n=[...e.schalter.filter(r=>r.leuchten).flatMap(r=>r.objekte),...[...e.rolllaeden,...e.tore].map(r=>r.objekt)];for(let r of n)(i=s.objekt(r))==null||i.traverse(o=>t.add(o));return s.netze.filter(r=>!t.has(r)&&!Array.isArray(r.material)&&!r.material.transparent)}var Kc=new WeakMap;function ma(s,e){if(!Kc.has(s)){let n=e.schalter.filter(a=>a.leuchten).flatMap(a=>a.objekte.flatMap(l=>s.punkte(l))),i=new Ht,r=Zc(s,e).filter(a=>(a.geometry.boundingBox||a.geometry.computeBoundingBox(),i.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld),n.some(l=>l.x>i.min.x-Qt&&l.x<i.max.x+Qt&&l.z>i.min.z-Qt&&l.z<i.max.z+Qt&&i.max.y>l.y&&i.min.y<l.y+pa))),o=fv(Pn(r),n);Kc.set(s,new Map(n.map((a,l)=>[a,o[l]])))}let t=Kc.get(s);return n=>{var i;return(i=t.get(n))!=null?i:1/0}}var dv=new Set(["unavailable","unknown"]);function Lt(s,e){var n;let t=(n=s==null?void 0:s.states)==null?void 0:n[e];return t?dv.has(t.state)?{art:"weg",an:!1,attribute:t.attributes||{}}:{art:"ok",an:t.state==="on",attribute:t.attributes||{}}:{art:"fehlt",an:!1,attribute:{}}}var je=(s,e)=>{var t,n,i;return String(e.name||((i=(n=(t=s==null?void 0:s.states)==null?void 0:t[e.entity])==null?void 0:n.attributes)==null?void 0:i.friendly_name)||e.entity)};function en(s,e){var i,r;let t=(i=s==null?void 0:s.states)==null?void 0:i[e];if(!t)return"nicht vorhanden";try{if(s.formatEntityState)return String(s.formatEntityState(t))}catch{}if(t.state==="unavailable")return"nicht erreichbar";if(t.state==="unknown")return"unbekannt";let n=(r=t.attributes)==null?void 0:r.unit_of_measurement;return n?`${t.state} ${n}`:String(t.state)}function ft(s,e,t){var o,a;let n=(o=s==null?void 0:s.states)==null?void 0:o[e],i=t?(a=n==null?void 0:n.attributes)==null?void 0:a[t]:n==null?void 0:n.state;if(i==null||i==="")return null;let r=Number(i);return Number.isFinite(r)?r:null}var Vs=s=>s.ausBereichen?{...s,raeume:s.ausBereichen.raeume}:s,Si=s=>{var e;return[...new Set([...Object.values(((e=s.waerme)==null?void 0:e.etagen)||{}).flat().map(t=>t.boden),...s.licht.raeume])]},Gs=s=>(s||[]).some(e=>!e.auto||Bn(e).length>0),Bn=s=>[...s.punkte,...s.feuchte,...s.co2],Wi=s=>`${Math.round(s)} ppm`,zr=s=>`${Math.round(s)} %`,tn=s=>`${s.toFixed(1).replace(".",",")}\xB0`,ga=class{constructor(e){let t=typeof e=="function"?null:[...new Set(e)];this._ids=t?()=>t:e,this._alt=null}geaendert(e){let t=this._ids(e).map(i=>{var r;return(r=e==null?void 0:e.states)==null?void 0:r[i]}),n=!this._alt||t.length!==this._alt.length||t.some((i,r)=>i!==this._alt[r]);return this._alt=t,n}};var pv="#ffc979";function xa(s,e){let{an:t,attribute:n}=Lt(s,e.entity),i=n.rgb_color,r=new fe(e.farbe||pv);!e.farbe&&Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&r.setRGB(...i.map(a=>a/255),Mt);let o=Number.isFinite(n.brightness)?Math.max(0,Math.min(1,n.brightness/255)):1;return{an:t,farbe:r,hell:o}}function mv(){let s=document.createElement("canvas");s.width=64,s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(.3,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new Us(s);return n.colorSpace=Mt,n}var _a=class{constructor({viewer:e,config:t}){this._viewer=e,this._config=t,this._schalter=t.schalter.filter(n=>n.leuchten),this._textur=mv(),this._lampen=[]}ids(){return this._schalter.map(e=>e.entity)}verbinde(e){this._loeseLampen(),this._gruppe=new Yt,e.gruppe.add(this._gruppe);let t=ma(e,this._config);for(let n of this._schalter){let i=n.objekte.map(h=>e.objekt(h)).filter(Boolean);if(!i.length)continue;let r=[];for(let h of i)h.traverse(u=>{if(!u.isMesh||Array.isArray(u.material))return;let f=e.eigenesMaterial(u);r.push({m:f,aus:f.emissive.clone(),grund:f.color.clone()})});let o=new Sr({map:this._textur,depthWrite:!1,transparent:!0}),a=new Yt,l=n.objekte.flatMap(h=>e.punkte(h)),c=Math.max(...l.map(t));Number.isFinite(c)&&(o.clippingPlanes=[new cn(new k(0,-1,0),c)]);for(let h of l){let u=new Ho(o);u.position.copy(h),u.raycast=()=>{},a.add(u)}a.visible=!1,this._gruppe.add(a),this._lampen.push({s:n,materialien:r,schein:o,gruppe:a})}}aktualisiere(e){for(let{s:t,materialien:n,schein:i,gruppe:r}of this._lampen){let{an:o,farbe:a,hell:l}=xa(e,t);for(let{m:h,aus:u,grund:f}of n)h.emissive.copy(o?a:u),h.emissiveIntensity=o?.5+.5*l:1,h.color.copy(f).multiplyScalar(o?.25:1);i.color.copy(a),i.opacity=.35+.6*l;let c=(.7+.7*l)*(this._viewer.lichtfeld?.6:1);for(let h of r.children)h.scale.setScalar(c);r.visible=o}this._viewer.zeichne()}_loeseLampen(){var e;for(let{materialien:t,schein:n}of this._lampen){n.dispose();for(let{m:i}of t)i.dispose()}this._lampen=[],(e=this._gruppe)==null||e.removeFromParent()}loese(){this._loeseLampen(),this._textur.dispose()}};var zd=256,Nr=128,Id=5,vn=32,gv=4,$i=32,_v=.12;function ri(s,e=zd,t=s){let n=t.flat(2);if(!n.length)return null;let i=n.filter((d,g)=>g%2===0),r=n.filter((d,g)=>g%2===1),[o,a,l,c]=[i.reduce((d,g)=>Math.min(d,g))-.5,i.reduce((d,g)=>Math.max(d,g))+.5,r.reduce((d,g)=>Math.min(d,g))-.5,r.reduce((d,g)=>Math.max(d,g))+.5],[h,u]=[(a-o)/e,(c-l)/e],f=new Uint8Array(e*e);s.forEach((d,g)=>{for(let[_,p,m,v,y,S]of d){let I=(A,x,M)=>Math.max(0,Math.floor((A-x)/M)),T=(A,x,M)=>Math.min(e-1,Math.ceil((A-x)/M));for(let A=I(Math.min(p,v,S),l,u);A<=T(Math.max(p,v,S),l,u);A+=1)for(let x=I(Math.min(_,m,y),o,h);x<=T(Math.max(_,m,y),o,h);x+=1){let M=o+(x+.5)*h,b=l+(A+.5)*u,C=(m-_)*(b-p)-(v-p)*(M-_),P=(y-m)*(b-v)-(S-v)*(M-m),N=(_-y)*(b-S)-(p-S)*(M-y);(C>=0&&P>=0&&N>=0||C<=0&&P<=0&&N<=0)&&(f[A*e+x]=g+1)}}});for(let d=Math.round(_v/Math.max(h,u));d>0;d-=1){let g=f.slice();for(let _=1;_<e-1;_+=1)for(let p=1;p<e-1;p+=1){let m=_*e+p;f[m]||(g[m]=f[m-1]||f[m+1]||f[m-e]||f[m+e])}f=g}return{feld:f,raster:e,x0:o,z0:l,bx:a-o,bz:c-l,nummer:(d,g)=>{let _=Math.floor((d-o)/h),p=Math.floor((g-l)/u);return _<0||p<0||_>=e||p>=e?0:f[p*e+_]}}}function Nd(s){let e=[];for(let n of s.map(i=>i.hoehe).sort((i,r)=>i-r)){let i=e[e.length-1];i&&n-i.oben<1?i.oben=n:e.length<gv&&e.push({unten:n,oben:n})}let t=s.map(n=>n.dreiecke);for(let n of e)n.karte=ri(s.map(i=>i.hoehe>=n.unten&&i.hoehe<=n.oben?i.dreiecke:[]),zd,t);return e}function kd(s){let e=new Uint8Array(vn*vn*$i);if(!s.length)return{liste:e,x0:0,z0:0,bx:1,bz:1};let t=(l,c)=>s.map(h=>h.p[l]+c*h.radius).reduce((h,u)=>c<0?Math.min(h,u):Math.max(h,u)),[n,i]=[t("x",-1),t("z",-1)],[r,o]=[t("x",1)-n,t("z",1)-i],a=(l,c,h)=>Math.max(c-l,0,l-c-h);for(let l=0;l<vn;l+=1)for(let c=0;c<vn;c+=1){let h=(l*vn+c)*$i,u=s.map((f,d)=>({nr:d,r:Math.hypot(a(f.p.x,n+c*r/vn,r/vn),a(f.p.z,i+l*o/vn,o/vn))/f.radius})).filter(f=>f.r<1);u.length>=$i&&(u.sort((f,d)=>f.r-d.r).length=$i-1),e[h]=u.length,u.forEach((f,d)=>{e[h+1+d]=f.nr})}return{liste:e,x0:n,z0:i,bx:r,bz:o}}var Ld=`
varying vec3 vLichtP;
varying vec3 vLichtN;
`,xv=`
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
  float t = cosAussen > 0.1 ? min(${Lr}, 1.05 * sqrt(1.0 - cosAussen * cosAussen) / cosAussen) : ${Lr};
  float punkt = 2.0 * max(-v.y, 0.0) * t / lichtFelder.y;
  v += n * (0.02 + 1.5 * punkt);
  float d = -v.y;
  if (d <= ${Gi}) return 1.0;
  vec2 uv = vec2(v.x, -v.z) / (d * t);
  float rand = max(abs(uv.x), abs(uv.y));
  if (rand >= 0.98) return 1.0;
  float soll = 0.5 + 0.5 * ((weit + ${Gi}) - 2.0 * weit * ${Gi} / (d - 0.02)) / (weit - ${Gi});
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
  ivec2 kachel = ivec2(clamp(k, 0.0, 0.9999) * ${vn}.0);
  int anzahl = k == clamp(k, 0.0, 1.0) ? int(texelFetch(lichtListe, ivec2(kachel.x * ${$i}, kachel.y), 0).r * 255.0 + 0.5) : 0;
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
    int i = int(texelFetch(lichtListe, ivec2(kachel.x * ${$i} + n1, kachel.y), 0).r * 255.0 + 0.5);
    vec4 form = texelFetch(lichtLampen, ivec2(i, 2), 0);
    if (abs(form.y - raum) > 0.5) continue;
    vec4 ort = texelFetch(lichtLampen, ivec2(i, 0), 0);
    vec3 weg = ort.xyz - p;
    float d2 = dot(weg, weg);
    float anteil = d2 / (ort.w * ort.w);
    float rest = 1.0 - anteil * anteil;
    if (rest <= 0.0 || p.y > texelFetch(lichtLampen, ivec2(i, 4), 0).r) continue;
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
`,ya=class{constructor(){this._daten=new Float32Array(Nr*Id*4),this._lampen=new Dn(this._daten,Nr,Id,un,hn),this._raeume=this._leer(),this._liste=new Dn(kd([]).liste,vn*$i,vn,si,xn),this._liste.needsUpdate=!0,this.uniforms={lichtRaeume:{value:this._raeume},lichtLampen:{value:this._lampen},lichtListe:{value:this._liste},lichtFeld:{value:new qe},lichtKacheln:{value:new qe(0,0,1,1)},lichtAnzahl:{value:0},lichtUnten:{value:new qe},lichtOben:{value:new qe},lichtStufen:{value:1}},Object.assign(this.uniforms,{lichtSchatten:{value:this._raeume},lichtFelder:{value:new k(1,1,0)}}),Object.assign(this.uniforms,{schneeMenge:{value:0},schneeFeld:{value:new qe(0,0,1,1)},schneeHoehen:{value:this._raeume}}),this._an=[],this._lampen.needsUpdate=!0}_leer(){let e=new Dn(new Uint8Array(1),1,1,si,xn);return e.needsUpdate=!0,e}haenge(e){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uniforms),t.vertexShader=Ld+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vLichtP = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vLichtN = mat3(modelMatrix) * objectNormal;`),t.fragmentShader=Ld+t.fragmentShader.replace("void main() {",`${xv}
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 lichtN = normalize(vLichtN);
        #ifdef DOUBLE_SIDED
          lichtN *= faceDirection;
        #endif
        if (schneeMenge > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.35, 1.39, 1.45), schneeAuf(vLichtP, lichtN));
        totalEmissiveRadiance += diffuseColor.rgb * lampenlicht(vLichtP, lichtN);`)},e.customProgramCacheKey=()=>"lichtfeld",e}setzeRaeume(e){var n;this._raeume.dispose();let t=(n=e[0])==null?void 0:n.karte;if(this.uniforms.lichtStufen.value=Math.max(1,e.length),this.uniforms.lichtUnten.value.fromArray([0,1,2,3].map(i=>{var r,o;return(o=(r=e[i])==null?void 0:r.unten)!=null?o:0})),this.uniforms.lichtOben.value.fromArray([0,1,2,3].map(i=>{var r,o;return(o=(r=e[i])==null?void 0:r.oben)!=null?o:0})),t){let i=new Uint8Array(t.feld.length*e.length);e.forEach((r,o)=>i.set(r.karte.feld,o*t.feld.length)),this._raeume=new Dn(i,t.raster,t.raster*e.length,si,xn),this._raeume.minFilter=bt,this._raeume.magFilter=bt,this._raeume.unpackAlignment=1,this._raeume.needsUpdate=!0,this.uniforms.lichtFeld.value.set(t.x0,t.z0,t.bx,t.bz)}else this._raeume=this._leer(),this.uniforms.lichtFeld.value.set(0,0,0,0);this.uniforms.lichtRaeume.value=this._raeume}setzeSchatten(e,t){var i;(i=this._schatten)==null||i.loese(),this._schatten=t?new da(e,t):null;let n=this._schatten;this.uniforms.lichtSchatten.value=n?n.textur:this._raeume,this.uniforms.lichtFelder.value.set((n==null?void 0:n.spalten)||1,(n==null?void 0:n.feld)||1,n?1:0)}setzeSchnee(e,t){var n;this.uniforms.schneeMenge.value=e,e&&t&&t!==this._schneekarte&&((n=this._schnee)==null||n.dispose(),this._schneekarte=t,this._schnee=new Dn(t.feld,t.n,t.n,si,hn),this._schnee.needsUpdate=!0,this.uniforms.schneeHoehen.value=this._schnee,this.uniforms.schneeFeld.value.set(t.x0,t.z0,t.bx,t.bz))}backe(e){var t;(t=this._schatten)==null||t.backe(e,this._an)}vergissSchatten(){var e;(e=this._schatten)==null||e.vergiss()}setzeLampen(e,t=[]){let n=e.slice(0,Nr);this._an=n;let i=this._daten.fill(0),r=(a,l,...c)=>i.set(c,(l*Nr+a)*4);n.forEach((a,l)=>{r(l,0,a.p.x,a.p.y,a.p.z,a.reichweite),r(l,1,a.farbe.r*a.staerke,a.farbe.g*a.staerke,a.farbe.b*a.staerke,a.aussen),r(l,2,a.innen,a.raum,a.richtung,a.kachel),r(l,4,Number.isFinite(a.deckel)?a.deckel+.02:1e6)});for(let a of[...n,...t])a.raum&&["r","g","b"].forEach((l,c)=>{i[(3*Nr+a.raum)*4+c]+=a.farbe[l]*a.streu});this._lampen.needsUpdate=!0;let o=kd(n);this._liste.image.data.set(o.liste),this._liste.needsUpdate=!0,this.uniforms.lichtKacheln.value.set(o.x0,o.z0,o.bx,o.bz),this.uniforms.lichtAnzahl.value=n.length+t.length}loese(){var e,t;this._raeume.dispose(),this._lampen.dispose(),this._liste.dispose(),(e=this._schnee)==null||e.dispose(),(t=this._schatten)==null||t.loese(),this._schatten=null}};var Dd=100,yv=6,Jc=.75,bv=()=>new yn({transparent:!0,depthWrite:!1,side:lt,blending:So,uniforms:{farbe:{value:new fe}},vertexShader:`varying float vH; varying vec3 vN; varying vec3 vB;
    void main() { vH = uv.y; vec4 q = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vB = -q.xyz; gl_Position = projectionMatrix * q; }`,fragmentShader:`uniform vec3 farbe; varying float vH; varying vec3 vN; varying vec3 vB;
    void main() { float rand = abs(dot(normalize(vN), normalize(vB))); gl_FragColor = vec4(farbe * vH * vH * rand * rand, 1.0);
    #include <colorspace_fragment>
    }`}),Ud=s=>Math.cos(s*Math.PI/180);function Hn(s){let e=[],t=0,n=-1/0,[i,r,o,a,l,c]=Array.from({length:6},()=>new k);return s.updateWorldMatrix(!0,!0),s.traverse(h=>{if(!h.isMesh)return;let u=h.geometry.attributes.position,f=h.geometry.index;for(let d=0;d+2<(f?f.count:u.count);d+=3){[i,r,o].forEach((_,p)=>_.fromBufferAttribute(u,f?f.getX(d+p):d+p).applyMatrix4(h.matrixWorld)),c.crossVectors(a.subVectors(r,i),l.subVectors(o,i));let g=c.length()/2;c.normalize(),c.y>.9&&(t+=g,e.push([i.x,i.z,r.x,r.z,o.x,o.z]),n=Math.max(n,i.y))}}),{dreiecke:e,groesse:t,hoehe:n}}function Ws(s,e){let{dreiecke:t}=Hn(s),n=null,i=0;for(let[r,o,a,l,c,h]of t){let u=[[r,o,a,l],[a,l,c,h],[c,h,r,o]].map(([d,g,_,p])=>(_-d)*(e.z-g)-(p-g)*(e.x-d));if(u.every(d=>d>=0)||u.every(d=>d<=0))return e;let f=Math.abs((a-r)*(h-o)-(l-o)*(c-r));f>i&&(i=f,n={x:(r+a+c)/3,z:(o+l+h)/3})}return n||e}var va=s=>Math.round(Math.max(0,Math.min(1,(s+6)/14))*20)/20;function vv(s){var n,i;let e=(n=s==null?void 0:s.states)==null?void 0:n["sun.sun"];if(!e||!["above_horizon","below_horizon"].includes(e.state))return 1;let t=(i=e.attributes)==null?void 0:i.elevation;return Number.isFinite(t)?va(t):e.state==="above_horizon"?1:0}var ba=class{constructor({viewer:e,config:t}){this._viewer=e,this._config=t,this._feld=e.lichtfeld,this._schalter=t.schalter.filter(n=>n.leuchten&&n.licht),this._lampen=[],this._innen=[],this._schein=[]}ids(){return["sun.sun",...this._feld?this._schalter.map(e=>e.entity):[]]}verbinde(e,t){if(this._lampen=[],this._innen=[],this._schein=[],!this._feld)return;let n=Si(this._config).map(u=>e.objekt(u)).filter(Boolean).map(Hn).filter(u=>u.dreiecke.length),i=t===this._config.uebersicht,r=Nd(i?n:n.map(u=>({...u,hoehe:n.reduce((f,d)=>Math.max(f,d.hoehe),-100)})));this._feld.setzeRaeume(r);let o=u=>{for(let f=r.length-1;f>=0;f-=1)if(f===0||u.y>r[f].unten-.1)return!i||u.y>r[f].unten-.1&&u.y<r[f].oben+4?r[f].karte.nummer(u.x,u.z):0;return 0},{schatten:a}=this._config.licht,l=ma(e,this._config),c=0,h=[];for(let u of this._schalter){let f=u.objekte.flatMap(m=>e.punkte(m)),{form:d,reichweite:g,oeffnung:_,staerke:p}=u.licht;for(let m of f){let v=o(m),y=d==="kegel"||d==="pendel",S=d==="linie",I=(A,x)=>({s:u,p:m,raum:v,reichweite:g,richtung:x,deckel:v?1/0:l(m),radius:y?g*Math.sin(A*Math.PI/360):g,staerke:p*(y?2.5:S?1.6/Math.sqrt(f.length):1),aussen:y?Ud(A/2):-2,innen:y?Ud(A/4):-1.5,kachel:x>0&&a?c++:-1,streu:v?.5*p/(Math.max(4,n[v-1].groesse)*(S?f.length:1)):0});if(i&&v){this._innen.push({s:u,raum:v,streu:yv*.5*p/(Math.max(4,n[v-1].groesse)*(S?f.length:1))});continue}if(this._lampen.push(I(_,1)),d!=="pendel")continue;let T=I(Dd,-1);this._lampen.push({...T,streu:T.streu*3}),h.push({s:u,p:m,grad:_,richtung:1},{s:u,p:m,grad:Dd*.7,richtung:-1})}}this._feld.setzeSchatten(c?Zc(e,this._config):[],c),this._zeigeSchein(e,h)}_zeigeSchein(e,t){this._schein=t.map(({s:n,p:i,grad:r,richtung:o})=>{let a=Math.tan(r*Math.PI/360)*Jc,l=new Ze(new Ko(.06,a+.06,Jc,32,1,!0),bv());return l.position.set(i.x,i.y-o*Jc/2,i.z),o<0&&(l.rotation.x=Math.PI),l.raycast=()=>{},l.visible=!1,e.gruppe.add(l),{s:n,netz:l}})}aktualisiere(e){let{tag:t,nacht:n}=this._config.licht;this._viewer.sonneLaeuft||this._viewer.setzeUmgebung(n+(t-n)*vv(e));let i=r=>r.map(o=>({...o,...xa(e,o.s)})).filter(o=>o.an).map(o=>({...o,staerke:o.staerke*(.25+.75*o.hell),streu:o.streu*o.hell}));this._feld&&this._feld.setzeLampen(i(this._lampen),i(this._innen));for(let{s:r,netz:o}of this._schein){let{an:a,farbe:l,hell:c}=xa(e,r);o.visible=a,o.material.uniforms.farbe.value.copy(l).multiplyScalar(.5*(.3+.7*c))}this._viewer.zeichne()}loese(){this._lampen=[],this._innen=[],this._schein=[]}};var Mv=3,wv=1.8,Sv=.05,Av=s=>Math.abs(s)<.2?Math.sign(s)||1:s;function Ev(s){var t,n;if(!s||["unavailable","unknown"].includes(s.state))return null;let e=(t=s.attributes)==null?void 0:t.current_position;return Number.isFinite(e)?Math.max(0,Math.min(1,1-e/100)):(n={closed:1,open:0}[s.state])!=null?n:null}function Qc(s){var t,n;if(!s||["unavailable","unknown"].includes(s.state))return null;let e=(t=s.attributes)==null?void 0:t.current_position;return Number.isFinite(e)?Math.max(0,Math.min(1,e/100)):(n={on:1,open:1,off:0,closed:0}[s.state])!=null?n:null}var Ma=class{constructor({viewer:e,config:t}){this._viewer=e,this._bekannt=new Map,this._teile=[],this._alle=[...t.rolllaeden.map(n=>({...n,lies:Ev,dauer:Mv,stelle:(i,r,o)=>{i.scale.y=r.sy*Math.max(Sv,o)}})),...t.tore.map(n=>({...n,lies:Qc,dauer:wv,stelle:(i,r,o)=>{i.rotation.x=r.rx+o*n.winkel*Math.PI/180,i.position.z=r.z+o*n.einschub,i.position.y=r.y-o*.03}}))],this._takt=n=>this._fahre(n),e.takt.add(this._takt)}ids(){return this._alle.map(e=>e.entity)}verbinde(e){this._teile=this._alle.map(t=>({r:t,o:e.objekt(t.objekt)})).filter(t=>t.o).map(({r:t,o:n})=>({r:t,o:n,ist:null,soll:0,g:{sy:Av(n.scale.y),rx:n.rotation.x,y:n.position.y,z:n.position.z}}))}aktualisiere(e){var n,i;let t=Fn();for(let r of this._teile){let o=`${r.r.objekt}|${r.r.entity}`,a=r.r.lies((n=e==null?void 0:e.states)==null?void 0:n[r.r.entity]);a!==null&&this._bekannt.set(o,a),r.soll=(i=this._bekannt.get(o))!=null?i:0,(r.ist===null||t)&&(r.ist=r.soll,r.r.stelle(r.o,r.g,r.ist),this._viewer.erneuereSchatten())}this._viewer.zeichne()}_fahre(e){let t=!1;for(let n of this._teile){if(n.ist===null||n.ist===n.soll)continue;let i=e/n.r.dauer;n.ist=n.ist<n.soll?Math.min(n.soll,n.ist+i):Math.max(n.soll,n.ist-i),n.r.stelle(n.o,n.g,n.ist),n.ist!==n.soll&&(t=!0);let r=Math.floor(n.ist*10);(n.ist===n.soll||r!==n.zehntel)&&(n.zehntel=r,this._viewer.erneuereSchatten())}return t}loese(){this._viewer.takt.delete(this._takt),this._teile=[]}};function $s(s){var n,i;let e=new Map,t=(r,o,a)=>{e.has(r)||e.set(r,{entity:r,name:null,orte:[],licht:r.startsWith("light."),schalten:!0,rollladen:!1,tor:!1});let l=e.get(r);l.orte.push(o),l.name||(l.name=a.name||null),l.licht||(l.licht=!!a.licht),l.rollladen||(l.rollladen=!!a.rollladen),l.tor||(l.tor=!!a.tor),a.schalten===!1&&(l.schalten=!1)};for(let r of s.symbole)t(r.entity,{etage:r.etage,objekt:r.objekt,x:r.x,y:r.y,z:r.z},{name:r.name,schalten:r.tippen==="schalten"});for(let r of s.schalter)for(let o of r.objekte)t(r.entity,{etage:null,objekt:o},{name:r.name,licht:r.leuchten,schalten:r.tippen==="schalten"});for(let r of s.rolllaeden)t(r.entity,{etage:null,objekt:r.objekt},{name:r.name,rollladen:!0,schalten:!1});for(let r of s.tore)t(r.entity,{etage:null,objekt:r.objekt},{name:r.name,tor:!0,schalten:!1});for(let r of s.raeume)for(let o of r.geraete)t(o,{etage:null,objekt:r.boden},{schalten:/^(light|switch|input_boolean|fan)\./.test(o)&&!((n=r.nurInfo)!=null&&n.includes(o)),rollladen:(i=r.rollos)==null?void 0:i.includes(o)});return[...e.values()]}var Od={window:"Fenster",opening:"Fenster",door:"T\xFCr",garage_door:"Tor"};function Dr(s,e,t=!1){var r,o,a;let n=(r=s==null?void 0:s.states)==null?void 0:r[e],i=(o=n==null?void 0:n.attributes)==null?void 0:o.device_class;if(!n)return null;if(t||e.startsWith("cover.")&&["garage","gate"].includes(i)){let l=Qc(n);return{art:"Tor",offen:l===null?null:l>0}}return!e.startsWith("binary_sensor.")||!Od[i]?null:{art:Od[i],offen:(a={on:!0,off:!1}[n.state])!=null?a:null}}var Fd=s=>{var e;return(((e=s==null?void 0:s.attributes)==null?void 0:e.supported_color_modes)||[]).some(t=>!["onoff","unknown"].includes(t))},Xs=s=>{var e;return(s==null?void 0:s.state)==="on"&&Number.isFinite((e=s.attributes)==null?void 0:e.brightness)?Math.max(1,Math.round(s.attributes.brightness/255*100)):null};function wa(s,e){let t=s.split(".")[0];if((e==null?void 0:e.state)==="off")return{bereich:t,dienst:"turn_off",daten:{entity_id:s}};if((e==null?void 0:e.state)!=="on")return null;let n=e.attributes||{},i={entity_id:s};return t==="light"&&(Number.isFinite(n.brightness)&&(i.brightness=n.brightness),n.color_mode==="color_temp"&&Number.isFinite(n.color_temp_kelvin)?i.color_temp_kelvin=n.color_temp_kelvin:["hs","xy","rgb","rgbw","rgbww"].includes(n.color_mode)&&Array.isArray(n.hs_color)&&(i.hs_color=[...n.hs_color])),t==="fan"&&n.percentage>0&&(i.percentage=n.percentage),{bereich:t,dienst:"turn_on",daten:i}}var js=(s,e)=>[...e].sort((t,n)=>je(s,t).localeCompare(je(s,n),"de"));var Tv=[1.55,1.8],Rv=.2;function Cv(s,e,t){let n=[];for(let[i,r]of[[0,3],[3,6],[6,0]]){let o=s[e+i+1]-t,a=s[e+r+1]-t;if(o<0==a<0)continue;let l=o/(o-a);n.push(s[e+i]+l*(s[e+r]-s[e+i]),s[e+i+2]+l*(s[e+r+2]-s[e+i+2]))}return n.length===4?n:null}function Bd(s,e){let[t,n,i,r,o]=[1/0,-1/0,1/0,-1/0,0],a=0,l=0;for(let A of e)for(let x=0;x<A.length;x+=3)t=Math.min(t,A[x]),n=Math.max(n,A[x]),i=Math.min(i,A[x+2]),r=Math.max(r,A[x+2]),a+=A[x+1],l+=1;if(!l)return null;o=a/l;let c=Math.max(.1,Math.max(n-t,r-i)/236);t-=2*c,i-=2*c;let h=Math.ceil((n-t)/c)+2,u=Math.ceil((r-i)/c)+2,f=A=>Math.floor((A-t)/c),d=A=>Math.floor((A-i)/c),g=new Uint8Array(h*u);e.forEach((A,x)=>{for(let M=0;M+8<A.length;M+=9){let[b,C,P,N,B,Y]=[A[M],A[M+2],A[M+3],A[M+5],A[M+6],A[M+8]],F=(P-b)*(Y-C)-(B-b)*(N-C);if(F)for(let q=d(Math.min(C,N,Y));q<=d(Math.max(C,N,Y));q+=1)for(let G=f(Math.min(b,P,B));G<=f(Math.max(b,P,B));G+=1){let se=t+(G+.5)*c-b,he=i+(q+.5)*c-C,de=(se*(Y-C)-(B-b)*he)/F,Oe=((P-b)*he-se*(N-C))/F;de>=-1e-6&&Oe>=-1e-6&&de+Oe<=1+1e-6&&(g[q*h+G]=x+1)}}});let _=new Uint8Array(h*u),p=Math.round(Rv/c),m=(A,x)=>{let M=f(A),b=d(x);for(let C=-p;C<=p;C+=1)for(let P=-p;P<=p;P+=1)P*P+C*C>p*p+.5||M+P<0||M+P>=h||b+C<0||b+C>=u||(_[(b+C)*h+M+P]=1)};for(let A of Tv)for(let x=0;x+8<s.length;x+=9){let M=Cv(s,x,o+A);if(!M)continue;let b=Math.min(4e3,Math.ceil(Math.hypot(M[2]-M[0],M[3]-M[1])/(c*.5)));for(let C=0;C<=b;C+=1)m(M[0]+(M[2]-M[0])*C/(b||1),M[1]+(M[3]-M[1])*C/(b||1))}let v=new Int32Array(h*u).fill(-1),y=[];for(let A=0;A<v.length;A+=1)g[A]&&!_[A]&&(v[A]=A,y.push(A));for(;y.length;){let A=[];for(let x of y)for(let M of[x-1,x+1,x-h,x+h])g[M]===g[x]&&v[M]<0&&(v[M]=v[x],A.push(M));y=A}let S=(A,x)=>{let M=f(A),b=d(x);return M<0||M>=h||b<0||b>=u?-1:b*h+M},I=(A,x,M)=>{let b=-1,C=1/0;for(let P=0;P<v.length;P+=1){if(v[P]!==P||g[P]!==M+1)continue;let N=(t+(P%h+.5)*c-A)**2+(i+(Math.floor(P/h)+.5)*c-x)**2;N<C&&(C=N,b=P)}return b};return{nx:h,nz:u,zelle:c,raum:g,wege:(A,x,M)=>{let b=new Float32Array(h*u).fill(1/0),C=I(A,x,M);if(C<0)return b;b[C]=0;let P=[[C]];for(let N=0;N<P.length;N+=1)for(let B of P[N]||[]){if(Math.floor(b[B]*2)!==N)continue;let Y=B%h;for(let F=-1;F<=1;F+=1)for(let q=-1;q<=1;q+=1){if(!q&&!F||Y+q<0||Y+q>=h)continue;let G=B+F*h+q;if(G<0||G>=_.length||_[G]||q&&F&&(_[B+q]||_[B+F*h]))continue;let se=b[B]+(q&&F?Math.SQRT2:1);if(se>=b[G]-1e-4)continue;b[G]=se;let he=Math.floor(se*2);(P[he]||(P[he]=[])).push(G)}}for(let N=0;N<b.length;N+=1)b[N]*=c;return b},start:I,bei:(A,x,M)=>{let b=S(A,x);if(b<0)return-1;if(g[b]===M+1)return v[b];for(let C of[b-1,b+1,b-h,b+h,b-h-1,b-h+1,b+h-1,b+h+1])if(g[C]===M+1)return v[C];return-1}}}var eh="http://www.w3.org/2000/svg",Pv={sonne:"M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4",waerme:"M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0zM12 9v7",geraete:"M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM8 7.5h3",warnung:"M12 4l9 16H3zM12 10v4M12 17v.5",wasser:"M12 3.5C9 7.5 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15 7.5 12 3.5zM9.5 15a2.5 2.5 0 0 0 2 2.3",feuer:"M12 3c1 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1 2 1.5 2C10.5 8.5 10.5 6 12 3z",strom:"M13 3L5 13.5h6L10.5 21 19 10.5h-6z",wolke:"M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 11.5 3.3 3.3 0 0 0 7 18z",regen:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM8.5 17l-1 3M12.5 17l-1 3M16.5 17l-1 3",schnee:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM8 18v.01M12 18v.01M16 18v.01M10 21v.01M14 21v.01",blitz:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM12.5 14.5L10 18h3l-1.5 3.5",nebel:"M4 8h13M7 12h13M4 16h13M9 20h8",mond:"M19.5 14.5A8 8 0 0 1 9.5 4.5 8 8 0 1 0 19.5 14.5z",teils:"M8 19h9a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 8.2 13 3 3 0 0 0 8 19zM5.3 12.3a4 4 0 0 1 6-4.6M8.5 3v1.5M3 8.5h1.5M4.6 4.6l1 1M12.5 4.6l-1 1",wind:"M3 9h11a2.5 2.5 0 1 0-2.4-3.2M3 13h15.5a2.5 2.5 0 1 1-2.4 3.2M3 17h8",spiel:"M8 5l11 7-11 7z",plan:"M4 4h16v16H4zM4 13h6M13 13h7M13 4v5M13 13v7",vor:"M6 5l9 7-9 7zM18 5v14",zurueck:"M18 5l-9 7 9 7zM6 5v14",halt:"M8 5v14M16 5v14"};function Hd(s,e,t){let n=document.createElementNS(eh,"svg");n.setAttribute("viewBox",s),n.setAttribute("class",t),n.setAttribute("aria-hidden","true");let i=document.createElementNS(eh,"path");return i.setAttribute("d",e),n.append(i),n}var dt=s=>Hd("0 0 24 24",Pv[s],"zeichen");function Vd(s,e,t){let n=Hd("0 0 28 28","M14 3L24 11V25H4V11Z","hauszeichen"),i=(h,u)=>{let f=document.createElementNS(eh,"path");f.setAttribute("d",h),u&&f.setAttribute("class",u),n.append(f)};if(t===null)return i("M11.5 25V17.5H16.5V25"),n;let r=e?25-14*(e/(s+e+.4)):25,o=s>1?11+(r-11)*(.4/(s-.6)):r,a=(h,u)=>`M4 ${h.toFixed(1)}H24V${u.toFixed(1)}H4Z`,l=(r-o)/Math.max(1,s-1),c=(25-r)/Math.max(1,e);return i(t===0?`M14 3L24 11V${o.toFixed(1)}H4V11Z`:t<s?a(o+(t-1)*l,o+t*l):a(r+(t-s)*c,r+(t-s+1)*c),"voll"),e&&i(`M1 ${r.toFixed(1)}H27`),n}var Xd=[[0,[49,84,178]],[.25,[56,163,214]],[.5,[82,184,112]],[.75,[245,196,66]],[1,[217,68,54]]],Iv=[[0,[214,110,50]],[.15,[240,190,80]],[.3,[98,186,110]],[.7,[82,180,130]],[.85,[64,150,214]],[1,[52,74,170]]],Ur={temperatur:{name:"Temperatur",stufen:Xd,text:tn,ende:s=>`${s}\xB0`,hoch:"W\xE4rmster",tief:"K\xE4ltester",titel:"Temperaturf\xFChler",klima:"current_temperature",passt:s=>s.device_class==="temperature"||/^°[CF]$/.test(s.unit_of_measurement||""),feld:"punkte"},feuchte:{name:"Luftfeuchte",stufen:Iv,text:zr,ende:s=>`${s} %`,hoch:"Feuchtester",tief:"Trockenster",titel:"Feuchtef\xFChler",klima:"current_humidity",passt:s=>s.device_class==="humidity",feld:"feuchte"},co2:{name:"CO\u2082",stufen:null,text:Wi,ende:s=>`${s}`,hoch:"H\xF6chster",tief:"Niedrigster",titel:"CO\u2082-F\xFChler",klima:"",passt:s=>s.device_class==="carbon_dioxide",feld:"co2"}},[Gd,Wd,$d]=[[82,180,110],[240,180,50],[214,60,48]],Sa=400;function kv({warnung:s,alarm:e}){let t=Math.round((e+(e-Sa)/3)/100)*100,n=i=>(i-Sa)/(t-Sa);return{min:Sa,max:t,stufen:[[0,Gd],[n(s),Gd],[n(s),Wd],[n(e),Wd],[n(e),$d],[1,$d]]}}var Vt=64,Lv=[125,130,138];function zv(s,e=Xd){let t=Math.max(0,Math.min(1,s));for(let n=1;n<e.length;n+=1){let[i,r]=e[n-1],[o,a]=e[n];if(t<=o)return r.map((l,c)=>Math.round(l+(a[c]-l)*(t-i)/(o-i)))}return e[e.length-1][1]}var jd=s=>1/(s+.35);function Nv(s,e,t){let n=0,i=0;for(let r of s){let o=jd((e-r.x)**2+(t-r.z)**2);n+=o,i+=o*r.v}return i/n}function Xi(s){let e=[],[t,n,i,r,o,a]=Array.from({length:6},()=>new k);if(s.updateWorldMatrix(!0,!0),s.traverse(p=>{if(!p.isMesh)return;let m=p.geometry.attributes.position,v=p.geometry.index,y=v?v.count:m.count;for(let S=0;S+2<y;S+=3)if([t,n,i].forEach((I,T)=>I.fromBufferAttribute(m,v?v.getX(S+T):S+T).applyMatrix4(p.matrixWorld)),a.crossVectors(r.subVectors(n,t),o.subVectors(i,t)).normalize(),a.y>.9)for(let I of[t,n,i])e.push(I.x,I.y+.03,I.z)}),!e.length)return null;let[l,c,h,u]=[1/0,-1/0,1/0,-1/0];for(let p=0;p<e.length;p+=3)l=Math.min(l,e[p]),c=Math.max(c,e[p]),h=Math.min(h,e[p+2]),u=Math.max(u,e[p+2]);let[f,d]=[c-l||1,u-h||1],g=[];for(let p=0;p<e.length;p+=3)g.push((e[p]-l)/f,(e[p+2]-h)/d);let _=new ut;return _.setAttribute("position",new Ct(e,3)),_.setAttribute("uv",new Ct(g,2)),{geo:_,pos:e,x0:l,z0:h,bx:f,bz:d}}var Aa=class{constructor(e){this._b=e,this._w=e.config.waerme,this._netze=[],this._raeume=[],this._knopf=dn("waerme",dt("waerme"),"W\xE4rme",()=>e.setzeModus(e.modus==="waerme"?"normal":"waerme")),this._fuehler=Me("fuehler","",()=>e.blatt.oeffne("fuehler")),this._legende=D("div","legende");let t=D("div","skala"),n=D("div","balken");this._skala={von:D("span"),balken:n,bis:D("span")},t.append(this._skala.von,n,this._skala.bis),this._text=D("div"),this._wahl=D("div","wahl"),this._wahl.append(...Object.entries(Ur).map(([i,r])=>{let o=Me("",r.name,()=>this._waehle(i));return o.dataset.groesse=i,o})),this._gewaehlt="temperatur",this._co2=kv(this._w.co2),this._legende.append(t,this._text);for(let i of[this._knopf,this._fuehler,this._legende,this._wahl])i.hidden=!0;e.leiste.append(this._knopf),e.unten.append(this._legende,this._wahl,this._fuehler),e.blatt.melde("fuehler",()=>this._seite())}ids(){return Object.values(this._w.etagen).flat().flatMap(e=>Bn(e).map(t=>t.entity))}_waehle(e){this._gewaehlt=e,this._b.setzeModus("waerme")}_stelleEin(){let e=Object.keys(Ur).filter(n=>this._raeume.some(i=>i[Ur[n].feld].length)),t=e.includes(this._gewaehlt)?this._gewaehlt:e[0]||"temperatur";for(let n of this._wahl.children)n.hidden=!e.includes(n.dataset.groesse);if(this._wahl.classList.toggle("alle",e.length>2),this._wahl.hidden=e.length<2||!this._b.waermeAktiv(),this._b.lage.groesse=t,t!==this._art){this._art=t,this._grenzen={temperatur:this._w,feuchte:this._w.feuchte,co2:this._co2}[t],this._g=t==="co2"?{...Ur.co2,stufen:this._co2.stufen}:Ur[t],this._skala.balken.style.background=`linear-gradient(90deg, ${this._g.stufen.map(([n,i])=>`rgb(${i.join(",")}) ${n*100}%`).join(", ")})`,this._skala.von.textContent=this._g.ende(this._grenzen.min),this._skala.bis.textContent=this._g.ende(this._grenzen.max);for(let n of this._wahl.children)n.setAttribute("aria-pressed",String(n.dataset.groesse===t));this._sig=null}}_mitOrt(e,t){if(t.x!==void 0)return t;let n=this._b.config.symbole.find(r=>r.entity===t.entity&&r.etage===this._etage),i=n&&this._modell.ort(n)||e.punkte.find(r=>r.x!==void 0)||this._modell.objekt(e.boden)&&Ws(this._modell.objekt(e.boden),this._modell.mitte(e.boden));return i?{...t,x:i.x,z:i.z}:null}verbinde(e,t){this._modell=e,this._etage=t,this._raeume=(this._w.etagen[t]||[]).map(n=>({...n,...Object.fromEntries(["punkte","feuchte","co2"].map(i=>[i,n[i].map(r=>this._mitOrt(n,r)).filter(Boolean)]))})),this._stelleEin(),this._netze=null}aktualisiere(e){var n;this._hass=e;let t=this._b.waermeAktiv();if(this._knopf.hidden=!Gs(this._raeume),this._knopf.setAttribute("aria-pressed",String(t)),this._fuehler.hidden=!t,this._legende.hidden=!t,!t){if(this._wahl.hidden=!0,this._b.schilder.setze("waerme",this._zuviel()),this._b.blatt.zeigt("fuehler")&&this._b.blatt.schliesse(),(n=this._netze)!=null&&n.some(i=>i.netz.visible)){for(let i of this._netze)i.netz.visible=!1;this._b.viewer.zeichne()}return}this._stelleEin(),this._male(),this._schilder(),this._b.blatt.aktualisiere()}_baue(){this._netze=[];for(let t of this._raeume){let n=this._modell.objekt(t.boden),i=n&&Xi(n);if(!i)continue;let r=D("canvas");r.width=Vt,r.height=Vt;let o=new Us(r);o.flipY=!1,o.colorSpace=Mt;let a=new Ze(i.geo,new vt({map:o,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1,side:lt}));a.renderOrder=4,a.raycast=()=>{},this._modell.gruppe.add(a),this._netze.push({raum:t,netz:a,textur:o,cv:r,...i})}let e=this._plan=this._netze.length?Bd(Pn(this._modell.netze),this._netze.map(t=>t.pos)):null;this._wege={},this._netze.forEach((t,n)=>{t.zellen=new Int32Array(Vt*Vt);for(let i=0;i<Vt;i+=1)for(let r=0;r<Vt;r+=1)t.zellen[i*Vt+r]=e.bei(t.x0+t.bx*(r+.5)/Vt,t.z0+t.bz*(i+.5)/Vt,n)})}_male(){var c,h,u;this._netze||(this._baue(),this._sig=null);let e=this._g,t=f=>ft(this._hass,f.entity,f.attribute),n=(u=(c=this._wege)[h=this._art])!=null?u:c[h]=this._netze.flatMap((f,d)=>f.raum[e.feld].map(g=>({p:g,wege:this._plan.wege(g.x,g.z,d)}))),i=n.map(f=>({wege:f.wege,v:t(f.p)})).filter(f=>f.v!==null),r=n.map(f=>`${f.p.entity}:${t(f.p)}`).join("|"),o=[];for(let f of this._netze){let d=f.raum[e.feld].map(g=>({...g,v:t(g)})).filter(g=>g.v!==null);d.length&&o.push([f.raum.name,d.reduce((g,_)=>g+_.v,0)/d.length]),f.netz.visible=!0,r!==this._sig&&this._faerbe(f,d,i)}this._sig=r,o.sort((f,d)=>d[1]-f[1]);let a=o[0],l=o[o.length-1];this._text.textContent=a?o.length===1?`${a[0]} ${e.text(a[1])}`:`${e.hoch}: ${a[0]} ${e.text(a[1])} | ${e.tief}: ${l[0]} ${e.text(l[1])}`:"Keine Messwerte",this._b.viewer.zeichne()}_faerbe(e,t,n){let i=e.cv.getContext("2d").createImageData(Vt,Vt),r=!1;for(let o=0;o<Vt;o+=1)for(let a=0;a<Vt;a+=1){let l=e.zellen[o*Vt+a],c=0,h=0;if(l>=0)for(let f of n){let d=jd(f.wege[l]**2);c+=d,h+=d*f.v}let u=c>0?h/c:t.length?Nv(t,e.x0+e.bx*(a+.5)/Vt,e.z0+e.bz*(o+.5)/Vt):null;u!==null&&(r=!0),i.data.set([...u===null?Lv:zv((u-this._grenzen.min)/(this._grenzen.max-this._grenzen.min),this._g.stufen),255],(o*Vt+a)*4)}e.cv.getContext("2d").putImageData(i,0,0),e.netz.material.opacity=r?.9:.55,e.textur.needsUpdate=!0}_schwelle(e){return e>this._w.co2.alarm?" schlecht":e>this._w.co2.warnung?" maessig":""}_zuviel(){return this._b.modus==="strom"?[]:this._raeume.flatMap(e=>e.co2.map((t,n)=>({r:e,p:t,i:n,v:ft(this._hass,t.entity,t.attribute)}))).filter(e=>e.v!==null&&this._schwelle(e.v)).map(({r:e,p:t,i:n,v:i})=>({id:`${this._etage}|zuviel|${t.entity}|${n}`,p:new k(t.x,this._w.hoehe,t.z),text:`CO\u2082 ${Wi(i)}`,klasse:`grad${this._schwelle(i)}`,titel:`${e.name}: CO\u2082 ${Wi(i)}, \xFCber der Schwelle`,rang:1,tippen:()=>this._b.info(t.entity),halten:()=>this._b.info(t.entity)}))}_schilder(){var r;let e=((r=this._hass)==null?void 0:r.states)||{},t=0,n=this._g,i=this._raeume.flatMap(o=>o[n.feld].map(a=>({r:o,p:a})));this._b.schilder.setze("waerme",i.map(({r:o,p:a},l)=>{let c=ft(this._hass,a.entity,a.attribute),h=!!e[a.entity];return c!==null&&(t+=1),{id:`${this._etage}|${this._art}|${a.entity}|${l}`,p:new k(a.x,this._w.hoehe,a.z),text:c!==null?n.text(c):h?"\u2013":"fehlt",klasse:`grad${c!==null?this._art==="co2"?this._schwelle(c):"":h?" weg":" fehlt"}`,titel:`${o.name}, ${je(this._hass,a)}: ${c!==null?n.text(c):h?"nicht erreichbar":"gibt es in Home Assistant nicht"}`,tippen:()=>h?this._b.info(a.entity):this._b.blatt.oeffne("fuehler"),halten:()=>h&&this._b.info(a.entity)}})),this._fuehler.replaceChildren(D("span","lang",`${t} von ${i.length} F\xFChlern`),D("span","kurz",`F\xFChler ${t}/${i.length}`))}_freie(){var i,r,o,a,l;let e=this._hass||{},t=new Set(this.ids()),n=[];for(let[c,h]of Object.entries(e.states||{})){if(t.has(c))continue;let u=h.attributes||{},f=c.startsWith("climate.")&&u[this._g.klima]!==void 0&&u[this._g.klima]!==null;if(!f&&!(c.startsWith("sensor.")&&this._g.passt(u)))continue;let d=(i=e.entities)==null?void 0:i[c];if(d!=null&&d.hidden)continue;let g=((l=(a=e.areas)==null?void 0:a[(d==null?void 0:d.area_id)||((o=(r=e.devices)==null?void 0:r[d==null?void 0:d.device_id])==null?void 0:o.area_id)])==null?void 0:l.name)||"";n.push({id:c,name:je(e,{entity:c}),wert:f?u[this._g.klima]:h.state,bereich:String(g)})}return n.sort((c,h)=>c.bereich.localeCompare(h.bereich,"de")||c.name.localeCompare(h.name,"de"))}_seite(){var r;let e=((r=this._hass)==null?void 0:r.states)||{},t=[],n=this._g;for(let[o,a]of Object.entries(this._w.etagen)){let l=a.flatMap(c=>c[n.feld].map(h=>{let u=ft(this._hass,h.entity,h.attribute);return Xe(`${c.name}: ${je(this._hass,h)}`,u!==null?n.text(u):e[h.entity]?"nicht erreichbar":"gibt es in HA nicht",e[h.entity]?()=>this._b.info(h.entity):null)}));l.length&&t.push(D("h3","",this._b.etagenName(o)),...l)}let i=this._freie();t.push(D("h3","",`Noch keinem Raum zugeordnet (${i.length})`));for(let o of i){let a=o.wert===""?NaN:Number(o.wert);t.push(Xe(o.name+(o.bereich?`, ${o.bereich}`:""),Number.isFinite(a)?n.text(a):String(o.wert),()=>this._b.info(o.id)))}return t.push(this._b.kopierKnopf("Liste kopieren",()=>this._liste(i))),{titel:n.titel,unter:"Zuordnung zu den R\xE4umen",inhalt:t}}_liste(e){var i;let t=((i=this._hass)==null?void 0:i.states)||{},n=(...r)=>r.map(o=>String(o!=null?o:"").replace(/[;\n]/g," ")).join(";");return["entity;name;wert;bereich",...Object.values(this._w.etagen).flat().flatMap(r=>r[this._g.feld].filter(o=>t[o.entity]).map(o=>{var a;return n(o.entity,je(this._hass,o),(a=ft(this._hass,o.entity,o.attribute))!=null?a:t[o.entity].state,r.name)})),...e.map(r=>n(r.id,r.name,r.wert,r.bereich))].join(`
`)}loese(){for(let e of[this._knopf,this._fuehler,this._legende,this._wahl])e.remove()}};var Dv=["motion","occupancy","presence"],Uv=3e5,Ov=15e3,Fv=.4,Bv=1,Hv=(s,e,t)=>s?1:e?Math.max(0,.7*(1-(t-e)/Uv)):0;function th(s,e,t){for(let n=0;n<=Bv;n+=.1)for(let i=0;i<16;i+=1){let r=e+n*Math.cos(i*Math.PI/8),o=t+n*Math.sin(i*Math.PI/8),a=s.nummer(r,o);if(a)return{nr:a,x:r,z:o}}return null}var nh=(s,e,t)=>{var n;return((n=th(s,e,t))==null?void 0:n.nr)||0},Ea=class{constructor(e){this._b=e;let t=e.config;this._melder=t.symbole.filter(n=>n.entity.startsWith("binary_sensor.")),this._zuletzt=new Map,this._an=new Set,this._flaechen=[]}ids(){return this._melder.map(e=>e.entity)}verbinde(e,t){clearTimeout(this._uhr),this._flaechen=[],this._boeden=Si(this._b.config),this._modell=e,this._etage=t}_flaeche(e){var l;let t=this._flaechen.find(c=>c.s===e);if(t)return t;t={s:e,netz:null},this._flaechen.push(t);let n=this._modell.ort(e),i=this._boeden.map(c=>this._modell.objekt(c)).filter(Boolean),r=n&&i.length?ri(i.map(c=>Hn(c).dreiecke)):null,o=r?nh(r,n.x,n.z):0,a=o?Xi(i[o-1]):null;return a?(t.boden=i[o-1].userData.name||i[o-1].name,t.netz=(l=this._flaechen.find(c=>c!==t&&c.boden===t.boden))==null?void 0:l.netz,t.netz?(a.geo.dispose(),t):(t.netz=new Ze(a.geo,new vt({color:"#29b6f6",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,side:lt})),t.netz.renderOrder=3,t.netz.raycast=()=>{},t.netz.visible=!1,this._modell.gruppe.add(t.netz),t)):t}aktualisiere(e){this._hass=e;let t=Date.now(),n=this._melder.filter(i=>{var r,o,a;return Dv.includes((a=(o=(r=e==null?void 0:e.states)==null?void 0:r[i.entity])==null?void 0:o.attributes)==null?void 0:a.device_class)});for(let{entity:i}of n){let r=e.states[i].state==="on";(r||this._an.has(i))&&this._zuletzt.set(i,t),r?this._an.add(i):this._an.delete(i)}this._male(n.filter(i=>i.etage===this._etage),t)}_male(e,t){clearTimeout(this._uhr);let n=this._etage!==this._b.config.uebersicht&&!this._b.waermeAktiv(),i=!1,r=!1,o=new Map;for(let a of e){let l=Hv(this._an.has(a.entity),this._zuletzt.get(a.entity),t);if(l>0&&!this._an.has(a.entity)&&(r=!0),!l&&!this._flaechen.some(h=>h.s===a))continue;let{netz:c}=this._flaeche(a);c&&o.set(c,Math.max(l,o.get(c)||0))}for(let[a,l]of o){let c=n?Fv*l:0;a.material.opacity!==c&&(a.material.opacity=c,a.visible=c>0,i=!0)}r&&(this._uhr=setTimeout(()=>this._male(e,Date.now()),Ov)),i&&this._b.viewer.zeichne()}loese(){clearTimeout(this._uhr),this._flaechen=[]}};var Ta=24,Vv=96,[Yd,ih]=[240,44],Gv="http://www.w3.org/2000/svg",qd=(s,e)=>{let t=document.createElementNS(Gv,s);for(let[n,i]of Object.entries(e))t.setAttribute(n,i);return t},Wv=s=>{let e=s==null||s===""?NaN:Number(s);return Number.isFinite(e)?e:null};function $v(s,e,t,n,i=Vv){let r=(s||[]).map(c=>{var h,u;return{t:Number((h=c.lu)!=null?h:c.lc),v:Wv(e?(u=c.a)==null?void 0:u[e]:c.s)}}).filter(c=>Number.isFinite(c.t)),o=Array(i).fill(0),a=Array(i).fill(0),l=(n-t)/i;return r.forEach((c,h)=>{var d,g;if(c.v===null)return;let u=Math.max(t,c.t),f=Math.min(n,(g=(d=r[h+1])==null?void 0:d.t)!=null?g:n);for(let _=Math.max(0,Math.floor((u-t)/l));_<i&&u<f;_+=1){let p=Math.min(f,t+(_+1)*l);p>u&&(o[_]+=c.v*(p-u),a[_]+=p-u,u=p)}}),o.map((c,h)=>a[h]>0?c/a[h]:null)}var Xv=s=>(s[0]||[]).map((e,t)=>{let n=s.map(i=>i[t]).filter(i=>i!==null);return n.length?n.reduce((i,r)=>i+r,0)/n.length:null});async function Kd(s,e,t=Date.now()){let n=t/1e3,i=n-Ta*3600,r=e.flat(),o=r.some(l=>l.attribute),a=await s.callWS({type:"history/history_during_period",start_time:new Date(i*1e3).toISOString(),end_time:new Date(t).toISOString(),entity_ids:[...new Set(r.map(l=>l.entity))],minimal_response:!o,no_attributes:!o,significant_changes_only:!1});return e.map(l=>Xv(l.map(c=>$v(a==null?void 0:a[c.entity],c.attribute,i,n))))}function Zd(s,{name:e,text:t,spanne:n,farbe:i,fn:r}){let o=s.filter(v=>v!==null);if(o.length<2)return null;let[a,l]=[Math.min(...o),Math.max(...o)],c=(a+l)/2,h=Math.max(l-a,n)/2,u=v=>(v+.5)*Yd/s.length,f=v=>ih-3-(v-c+h)/(2*h)*(ih-6),d="",g=!1;s.forEach((v,y)=>{if(v===null){g=!1;return}d+=`${g?"L":"M"}${u(y).toFixed(1)} ${f(v).toFixed(1)}`,g=!0});let _=D("button","verlauf");_.type="button",_.addEventListener("click",r),_.setAttribute("aria-label",`${e}, letzte ${Ta} Stunden: ${t(a)} bis ${t(l)}`);let p=qd("svg",{viewBox:`0 0 ${Yd} ${ih}`,preserveAspectRatio:"none","aria-hidden":"true"});p.append(qd("path",{d,stroke:i,"vector-effect":"non-scaling-stroke"}));let m=D("span","verlaufskopf");return m.append(D("span","",e),D("small","",`${t(a)} bis ${t(l)}`)),_.append(m,p),_}var Ra={pause:1,zurueck:16,vor:32,start:16384},Jd=24,sh=s=>s.startsWith("media_player."),Pa=s=>{var e;return["playing","buffering"].includes(s==null?void 0:s.state)||(s==null?void 0:s.state)==="on"&&((e=s.attributes)==null?void 0:e.device_class)==="tv"};function Qd(s){let e=(s==null?void 0:s.attributes)||{},t=r=>typeof r=="string"?r.trim():"",n=t(e.media_title),i=t(e.media_artist)||t(e.media_series_title);return{titel:n||t(e.media_channel)||t(e.app_name)||t(e.source),wer:n?i:""}}function jv(s,e){return e.filter(n=>{var i;return Pa((i=s==null?void 0:s.states)==null?void 0:i[n])}).map(n=>({id:n,...Qd(s.states[n])})).sort((n,i)=>!!i.wer-!!n.wer||!!i.titel-!!n.titel)[0]||null}function ep(s,e,t){var d;let n=e.states[t],i=je(e,{entity:t}),r=Pa(n),o=Number((d=n.attributes)==null?void 0:d.supported_features)||0,{titel:a,wer:l}=Qd(n),c=D("div","zeile rollo"),h=Me("dazu",void 0,()=>s.info(t)),u=r?[a||"l\xE4uft",l].filter(Boolean).join(", "):n.state==="paused"?[a,"Pause"].filter(Boolean).join(", "):n.state==="unavailable"?"nicht erreichbar":"aus";h.append(D("span","",i),D("small","",u)),c.append(h);let f=(g,_,p)=>{let m=Me("klein taste",void 0,()=>s.rufe(`${i}: ${_}`,[{bereich:"media_player",dienst:p,daten:{entity_id:t}}]));m.append(dt(g)),m.setAttribute("aria-label",`${i} ${_}`),c.append(m)};return r&&o&Ra.zurueck&&f("zurueck","Zur\xFCck","media_previous_track"),r&&o&Ra.pause?f("halt","Pause","media_pause"):!r&&n.state!=="unavailable"&&o&Ra.start&&f("spiel","Start","media_play"),r&&o&Ra.vor&&f("vor","Weiter","media_next_track"),c}var Ca=class{constructor(e){this._b=e,this._hier=[]}ids(){return this._hier.flatMap(e=>e.player)}verbinde(e,t){let n=this._b.config;if(this._hier=[],t===n.uebersicht)return;let i=new Set(n.symbole.map(r=>r.entity));for(let r of Or(Vs(n))){let o=r.dazu.filter(c=>sh(c)&&!i.has(c)),a=o.length&&e.objekt(r.boden);if(!a)continue;let l=Ws(a,e.mitte(r.boden));this._hier.push({r,player:o,p:new k(l.x,1.2,l.z)})}}aktualisiere(e){if(!this._hier.length){this._b.schilder.setze("musik",[]);return}let t=["normal","geraete"].includes(this._b.modus);this._b.schilder.setze("musik",t?this._hier.flatMap(({r:n,player:i,p:r})=>{let o=jv(e,i);if(!o)return[];let a=o.titel||"l\xE4uft",l=()=>{var c,h;(h=(c=this._b.lage).oeffneRaum)!=null&&h.call(c,n.boden)||this._b.info(o.id)};return[{id:`${n.boden}|musik`,p:r,klasse:"musik",text:`\u266A ${a.length>Jd?`${a.slice(0,Jd-1).trimEnd()}\u2026`:a}`,titel:`${n.name}: ${[a,o.wer].filter(Boolean).join(", ")}`,ganz:!0,tippen:l,halten:()=>this._b.info(o.id)}]}):[])}loese(){this._hier=[]}};var Yv=.15,qv=5*6e4,Kv=[{feld:"punkte",name:"Temperatur",text:tn,spanne:2,farbe:"#d9682b"},{feld:"feuchte",name:"Luftfeuchte",text:zr,spanne:10,farbe:"#2f86c9"},{feld:"co2",name:"CO\u2082",text:Wi,spanne:200,farbe:"#4d9a57"}],tp=s=>{let e=s.replace(/^.*(boden|floor)[_ -]?/i,"").replace(/[_-]+/g," ").trim()||s;return e[0].toUpperCase()+e.slice(1)};function Or(s){var t,n,i,r,o;let e=new Map;for(let a of Object.values(((t=s.waerme)==null?void 0:t.etagen)||{}).flat())e.set(a.boden,{boden:a.boden,name:a.name,punkte:a.punkte,feuchte:a.feuchte,co2:a.co2,dazu:[]});for(let a of s.licht.raeume)e.has(a)||e.set(a,{boden:a,name:tp(a),punkte:[],feuchte:[],co2:[],dazu:[]});for(let a of s.raeume)e.set(a.boden,{boden:a.boden,punkte:((n=e.get(a.boden))==null?void 0:n.punkte)||[],feuchte:((i=e.get(a.boden))==null?void 0:i.feuchte)||[],co2:((r=e.get(a.boden))==null?void 0:r.co2)||[],name:a.name||((o=e.get(a.boden))==null?void 0:o.name)||tp(a.boden),dazu:a.geraete});return[...e.values()]}var Ia=class{constructor(e){this._b=e,this._stelle(),this._verlauf=new Map,e.lage.oeffneRaum=t=>{if(!this._modell)return!1;this._lies();let n=this._karte&&this._hier.find(i=>i.r.boden===t);return n&&this._oeffne(n,this._b.viewer.projiziere(this._modell.mitte(t)).x),!!n},e.blatt.melde("raum",t=>this._seite(t),{beimSchliessen:()=>{this._faerbe(null),e.schiebe(0)}})}_stelle(){let e=Vs(this._b.config);this._raeume=Or(e),this._bestand=$s(e)}ids(){return[...this._bestand.map(e=>e.entity),...this._raeume.flatMap(e=>Bn(e).map(t=>t.entity))]}verbinde(e,t){var n;this._stelle(),this._verlauf.clear(),this._modell=e,this._etage=t,this._karte=void 0,this._netz=null,((n=this._b.blatt.offen)==null?void 0:n.art)==="raum"&&this._b.blatt.schliesse()}_lies(){if(this._karte!==void 0)return;let e=this._raeume.map(t=>({r:t,o:this._modell.objekt(t.boden)})).filter(t=>t.o).map(t=>({...t,d:Hn(t.o).dreiecke})).filter(t=>t.d.length);if(this._karte=e.length?ri(e.map(t=>t.d)):null,this._hier=e.map(({r:t,o:n})=>({r:t,o:n,geraete:this._bestand.filter(i=>t.dazu.includes(i.entity))})),!!this._karte)for(let t of this._bestand)for(let n of t.orte){if(n.etage!==null&&n.etage!==this._etage)continue;let i=this._modell.ort(n),r=i&&this._hier[nh(this._karte,i.x,i.z)-1];r&&!r.geraete.includes(t)&&r.geraete.push(t)}}tippe(e,t){var o;if(!this._modell||this._etage===this._b.config.uebersicht)return!1;let n=this._b.viewer.stelle(e,t);if(!n)return!1;this._lies();let i=Math.abs(n.normal.y)<.5?Yv:0,r=this._karte&&this._hier[this._karte.nummer(n.punkt.x+n.normal.x*i,n.punkt.z+n.normal.z*i)-1];return r?(this._oeffne(r,e),!0):(((o=this._b.blatt.offen)==null?void 0:o.art)==="raum"&&this._b.blatt.schliesse(),!1)}_oeffne(e,t){this._b.oeffneNeben("raum",e.r.boden,{x:t});let n=this._b.blatt.zeigt("raum",e.r.boden);this._faerbe(n?e:null),n&&this._holeVerlauf(e.r),n&&this._b.schiebe(this._b.viewer.projiziere(this._modell.mitte(e.r.boden)).y)}_faerbe(e){var n;this._netz&&(this._netz.removeFromParent(),this._netz.geometry.dispose(),this._netz.material.dispose(),this._netz=null);let t=e&&((n=Xi(e.o))==null?void 0:n.geo);t&&(this._netz=new Ze(t,new vt({color:"#0b6fae",transparent:!0,opacity:.4,depthWrite:!1,toneMapped:!1,side:lt})),this._netz.renderOrder=4,this._netz.raycast=()=>{},this._modell.gruppe.add(this._netz)),this._b.viewer.zeichne()}aktualisiere(e){var t;this._hass=e,((t=this._b.blatt.offen)==null?void 0:t.art)==="raum"&&this._b.blatt.aktualisiere()}async _holeVerlauf(e){var r;let t=this._verlauf.get(e.boden),n=Kv.filter(o=>e[o.feld].length);if(!n.length||!((r=this._hass)!=null&&r.callWS)||t&&Date.now()-t.zeit<qv)return;let i={zeit:Date.now(),reihen:(t==null?void 0:t.reihen)||null};this._verlauf.set(e.boden,i);try{let o=await Kd(this._hass,n.map(a=>e[a.feld]));i.reihen=n.map((a,l)=>({k:a,werte:o[l]}))}catch{i.zeit=0,i.fehler=!0}this._modell&&this._b.blatt.zeigt("raum",e.boden)&&this._b.blatt.aktualisiere()}_kurven(e){let t=this._verlauf.get(e.boden),n=((t==null?void 0:t.reihen)||[]).map(({k:i,werte:r})=>Zd(r,{...i,fn:()=>this._b.info(e[i.feld][0].entity)})).filter(Boolean);return n.length?[D("h3","",`Letzte ${Ta} Stunden`),...n]:t!=null&&t.fehler?[D("small","absatz","Verlauf gerade nicht erreichbar")]:[]}_seite(e){var A;let t=(A=this._hier)==null?void 0:A.find(x=>x.r.boden===e);if(!t)return null;let n=this._hass,i=(n==null?void 0:n.states)||{},r=js(n,t.geraete.filter(x=>i[x.entity])),o=r.filter(x=>x.licht),a=r.filter(x=>!x.licht&&x.rollladen),l=r.filter(x=>!x.licht&&!x.rollladen),c=l.filter(x=>/^(sensor|binary_sensor)\./.test(x.entity)),h=l.filter(x=>sh(x.entity)),u=l.filter(x=>!c.includes(x)&&!h.includes(x)),f=o.filter(x=>i[x.entity].state==="on"),d=(x,M)=>{let b=x.map(C=>ft(n,C.entity,C.attribute)).filter(C=>C!==null);return b.length>0&&M(b.reduce((C,P)=>C+P,0)/b.length)},g=[d(t.r.punkte,tn),d(t.r.feuchte,x=>`${zr(x)} Luftfeuchte`),d(t.r.co2,x=>`${Wi(x)} CO\u2082`),o.length&&(f.length?`${f.length} von ${o.length} ${o.length===1?"Licht":"Lichtern"} an`:"kein Licht an")].filter(Boolean).join(", ").replace(/^kein/,"Kein"),_=[],m=o.filter(x=>x.schalten&&Lt(n,x.entity).art==="ok").filter(x=>!this._b.config.nachfragen.includes(x.entity)),v=m.filter(x=>Fd(i[x.entity])),y=h.length?[D("h3","","Musik und Fernseher"),...h.map(x=>ep(this._b,n,x.entity))]:[],S=h.some(x=>Pa(i[x.entity]));if(S&&_.push(...y),v.length&&_.push(this._regler(v,i)),o.length&&_.push(D("h3","","Licht"),...o.map(x=>this._zeile(x))),m.length>1){let x=m.filter(b=>i[b.entity].state==="on"),M=!x.length;_.push(Me("breit",M?"Alle Lichter an":"Alle Lichter aus",()=>this._b.schalte((M?m:x).map(b=>b.entity),M,`${t.r.name}: Licht ${M?"an":"aus"}`)))}a.length&&_.push(D("h3","","Rolll\xE4den"),...a.map(x=>this._rollo(x))),S||_.push(...y);let{arbeit:I}=this._b.lage,T=((I==null?void 0:I.imRaum(e))||[]).map(x=>I.zeile(x));return(u.length||T.length)&&_.push(D("h3","","Ger\xE4te"),...T,...u.map(x=>Fr(x.entity)&&(I==null?void 0:I.zeile(x.entity))||this._zeile(x))),c.length&&_.push(D("h3","","Melder und Messwerte"),...c.map(x=>Xe(je(n,x),en(n,x.entity),()=>this._b.info(x.entity)))),_.push(...this._kurven(t.r)),!_.length&&!Bn(t.r).length&&_.push(D("small","","Hier ist noch kein Ger\xE4t eingetragen.")),{titel:t.r.name,unter:g||this._b.etagenName(this._etage),inhalt:_}}_zeile(e){let t=this._hass.states[e.entity],{art:n,an:i}=Lt(this._hass,e.entity),r=e.licht?Xs(t):null,o=r!==null?`${r} %`:en(this._hass,e.entity);return e.schalten?fa(je(this._hass,e),o,{an:i,weg:n!=="ok",info:()=>this._b.info(e.entity),schalten:()=>this._b.fuehreAus({entity:e.entity,name:e.name,tippen:"schalten"},"tippen")}):Xe(je(this._hass,e),o,()=>this._b.info(e.entity))}_regler(e,t){let n=e.map(l=>Xs(t[l.entity])).filter(l=>l!==null),i=n.length?Math.round(n.reduce((l,c)=>l+c,0)/n.length):0,r=D("label","helligkeit"),o=D("b","",i?`${i} %`:"aus"),a=D("input");return a.type="range",a.min="0",a.max="100",a.setAttribute("value",String(i)),a.setAttribute("aria-label","Helligkeit aller Lichter"),r.style.setProperty("--voll",`${i}%`),a.addEventListener("input",()=>{o.textContent=Number(a.value)?`${a.value} %`:"aus",r.style.setProperty("--voll",`${a.value}%`)}),a.addEventListener("change",()=>this._b.schalte(e.map(l=>l.entity),Number(a.value)>0,`Helligkeit ${o.textContent}`,Number(a.value)?{brightness_pct:Number(a.value)}:{})),r.append(D("span","","Helligkeit"),o,a),r}_rollo(e){let t=D("div","zeile rollo"),n=this._hass,i=je(n,e),r=Lt(n,e.entity).art!=="ok";t.append(Me("dazu",void 0,()=>this._b.info(e.entity))),t.firstChild.append(D("span","",i),D("small","",en(n,e.entity)));for(let[o,a]of[["Auf","open_cover"],["Stopp","stop_cover"],["Zu","close_cover"]]){let l=Me("klein",o,()=>this._b.fahre(e.entity,a,`${i}: ${o}`));l.disabled=r,l.setAttribute("aria-label",`${i} ${o}`),t.append(l)}return t}loese(){this._netz=null,this._modell=null}};var nn={rauch:{klasse:"smoke",kurz:"Rauch",ruhig:"kein Rauch",alarm:"mdi:smoke-detector-alert",icon:"mdi:smoke-detector-variant",knopf:"feuer",zeile:"\u{1F525}"},kohlenmonoxid:{klasse:"carbon_monoxide",kurz:"Kohlenmonoxid",ruhig:"kein Kohlenmonoxid",alarm:"mdi:molecule-co",icon:"mdi:molecule-co",knopf:"warnung",zeile:"\u2620\uFE0F"},gas:{klasse:"gas",kurz:"Gas",ruhig:"kein Gas",alarm:"mdi:alert",icon:"mdi:smoke-detector-variant",knopf:"warnung",zeile:"\u2620\uFE0F"},hitze:{kurz:"Hitze",ruhig:"keine Hitze",alarm:"mdi:fire-alert",icon:"mdi:smoke-detector-variant",knopf:"feuer",zeile:"\u{1F525}"},wasser:{klasse:"moisture",kurz:"Wasser",ruhig:"trocken",alarm:"mdi:water",icon:"mdi:water-check",knopf:"wasser",zeile:"\u{1F4A7}"}},In=Object.keys(nn),Ys=s=>`${nn[s].kurz} erkannt`,rh=s=>In.find(e=>nn[e].klasse&&nn[e].klasse===s)||null;var np={problem:"Meldet ein Problem",moisture:"Feuchtigkeit erkannt",smoke:"Rauch erkannt",gas:"Gas erkannt",carbon_monoxide:"Kohlenmonoxid erkannt",heat:"\xDCberhitzung erkannt"},Zv=864e5,ah=(s,e)=>{var t,n,i;return String(((i=(n=(t=s.states)==null?void 0:t[e])==null?void 0:n.attributes)==null?void 0:i.friendly_name)||e)},ip=s=>{let e=s!=null&&s.last_changed?new Date(s.last_changed):null;return e&&!Number.isNaN(e.getTime())?e:null},oh=new WeakMap;function qs(s,e){var r;let t=s==null?void 0:s.entities,n=(r=t==null?void 0:t[e])==null?void 0:r.device_id;if(!n)return[e];if(!oh.has(t)){let o=new Map;for(let a of Object.values(t))a.device_id&&!a.hidden&&o.set(a.device_id,[...o.get(a.device_id)||[],a.entity_id]);oh.set(t,o)}let i=oh.get(t).get(n)||[];return i.includes(e)?i:[e,...i]}var Ks=(s,e)=>{var n,i,r;if(e.name)return String(e.name);let t=(r=s==null?void 0:s.devices)==null?void 0:r[(i=(n=s.entities)==null?void 0:n[e.entity])==null?void 0:i.device_id];return String((t==null?void 0:t.name_by_user)||(t==null?void 0:t.name)||ah(s||{},e.entity))},Zs=s=>s.entity?[s.entity]:s.werte||[],ka=(s,e)=>{var t,n,i,r,o;return((t=s.gefahr)==null?void 0:t.art)||((n=s.entity)!=null&&n.startsWith("binary_sensor.")?rh((o=(r=(i=e==null?void 0:e.states)==null?void 0:i[s.entity])==null?void 0:r.attributes)==null?void 0:o.device_class):null)},Br=(s,e)=>{var n,i;let t=(n=e==null?void 0:e.states)==null?void 0:n[s.entity];return!!t&&sp({zustand:((i=s.gefahr)==null?void 0:i.zustand)||["on"]},t)};function La({zwilling:s,symbole:e,uebersicht:t}){let n=s.geraete.map(o=>({...o,eingetragen:!0})),i=new Set(n.flatMap(o=>[o.entity,...o.werte||[]]).filter(Boolean)),r=new Map;for(let o of e)i.has(o.entity)||s.ignorieren.has(o.entity)||r.has(o.entity)&&o.etage===t||r.set(o.entity,{id:o.entity,entity:o.entity,etage:o.etage,objekt:o.objekt,x:o.x,y:o.y,z:o.z,...o.gefahr?{gefahr:o.gefahr,name:o.name}:{}});return[...n,...[...r.values()].sort((o,a)=>!!a.gefahr-!!o.gefahr)]}var Jv=s=>s===!0?["on","true"]:s===!1?["off","false"]:[String(s)];function sp(s,e){var r;let t=s.attribute?(r=e.attributes)==null?void 0:r[s.attribute]:e.state,n=Number(t),i=t!=null&&t!==""&&Number.isFinite(n);return s.zustand!==void 0&&[].concat(s.zustand).flatMap(Jv).includes(String(t))||s.ueber!==void 0&&i&&n>Number(s.ueber)||s.unter!==void 0&&i&&n<Number(s.unter)}function lh(s,e){var i,r;let t=e.entity?(r=(i=s==null?void 0:s.states)==null?void 0:i[e.entity])==null?void 0:r.state:e.letzte,n=t?new Date(t):null;return!n||Number.isNaN(n.getTime())?{letzte:null,naechste:null}:{letzte:n,naechste:e.tage?new Date(n.getTime()+e.tage*Zv):null}}var ji=s=>s.gefahr?In.indexOf(s.gefahr):s.stufe==="stoerung"?In.length:In.length+1;function Qv(s,e,{batterie:t,offline:n,ignorieren:i,eigene:r},o=Date.now()){var f,d,g,_,p;let a=e==null?void 0:e.states;if(!a)return[];let l=[],c=(m,v,y,S=null)=>{l.some(I=>I.text===v)||l.push({stufe:m,text:v,seit:ip(y),...S?{gefahr:S}:{}})};s.gefahr&&Br(s,e)&&c("stoerung",Ys(s.gefahr.art),a[s.entity],s.gefahr.art),s.gefahr&&!a[s.entity]&&Object.keys(a).length&&c("warnung",`Melder f\xFCr ${nn[s.gefahr.art].kurz} fehlt in Home Assistant`);for(let m of s.stoerung||[]){let v=a[m.entity];v&&sp(m,v)&&c(m.stufe==="warnung"?"warnung":"stoerung",m.text||`${ah(e,m.entity)}: ${en(e,m.entity)}`,v)}let h=[...new Set(Zs(s))].filter(m=>!i.has(m)),u=((f=a["sun.sun"])==null?void 0:f.state)==="below_horizon";for(let m of h){let v=a[m];(v==null?void 0:v.state)==="unavailable"&&!(s.nachts_offline&&u)&&o-((g=(d=ip(v))==null?void 0:d.getTime())!=null?g:0)>=n&&c("stoerung",s.messung?"Messger\xE4t nicht erreichbar":"Nicht erreichbar",v),(v==null?void 0:v.state)==="error"&&/^(vacuum|lawn_mower)\./.test(m)&&c("stoerung","Ger\xE4t meldet einen Fehler",v),(v==null?void 0:v.state)==="jammed"&&c("stoerung","Schloss klemmt",v)}for(let m of new Set(h.flatMap(v=>qs(e,v)))){let v=a[m];if(!v||i.has(m))continue;let y=(_=v.attributes)==null?void 0:_.device_class;m.startsWith("binary_sensor.")&&v.state==="on"&&(np[y]?r!=null&&r.has(m)||c("stoerung",`${np[y]} (${ah(e,m)})`,v,rh(y)):y==="battery"&&c("warnung","Batterie schwach",v)),m.startsWith("sensor.")&&y==="battery"&&v.state!==""&&Number(v.state)<t&&c("warnung",`Batterie ${en(e,m)}`,v)}if((p=s.wartung)!=null&&p.tage){let{naechste:m}=lh(e,s.wartung);m&&o>m.getTime()&&c("warnung",`${s.wartung.text||"Wartung"} f\xE4llig`,null)}return l.sort((m,v)=>ji(m)-ji(v))}function rp(s,e,t,n){let i=new Set,r=l=>{var c,h;return(h=(c=e==null?void 0:e.entities)==null?void 0:c[l])==null?void 0:h.device_id},o=new Set(s.filter(l=>l.eingetragen&&l.entity).map(l=>r(l.entity)).filter(Boolean)),a=new Set(s.filter(l=>l.gefahr).map(l=>l.entity));return s.map(l=>({g:l,m:Qv(l,e,{...t,eigene:a},n)})).filter(({g:l,m:c})=>{if(l.eingetragen||!c.length)return!0;let h=r(l.entity);return l.gefahr?(i.add(h||l.entity),!0):h&&(i.has(h)||o.has(h))?!1:(i.add(h||l.entity),!0)})}var ch={mW:.001,W:1,kW:1e3,MW:1e6},eM=5,tM=100,pn=10,zt=s=>{let e=Math.abs(s);return e<999.5?`${Math.round(e)} W`:`${(e/1e3).toFixed(1).replace(".",",")} kW`};function Ai(s,e){var o;let{art:t,attribute:n}=Lt(s,e);if(t==="fehlt")return{w:null,grund:"nicht vorhanden"};if(t==="weg")return{w:null,grund:"antwortet nicht"};let i=n.unit_of_measurement,r=ft(s,e);return i&&!(i in ch)?{w:null,grund:`misst ${i}, keine Leistung`}:r===null?{w:null,grund:"liefert keine Zahl"}:{w:r*((o=ch[i])!=null?o:1)}}var nM=s=>{var n,i,r;let e=(n=s==null?void 0:s.states)==null?void 0:n["sun.sun"],t=Number((r=(i=e==null?void 0:e.attributes)==null?void 0:i.elevation)!=null?r:NaN);return Number.isFinite(t)?t<eM:(e==null?void 0:e.state)==="below_horizon"};function hh(s,e){if(e.teile){let i=e.teile.map(r=>hh(s,r));return i.find(r=>r.w===null)||{w:i.reduce((r,o)=>r+o.w,0)}}if(e.entity){let i=Ai(s,e.entity);return i.w===null?i:{w:e.umgekehrt?-i.w:i.w}}let t=Ai(s,e.plus),n=e.minus?Ai(s,e.minus):{w:0};return t.w===null?t:n.w===null?n:{w:Math.abs(t.w)-Math.abs(n.w)}}var uh=s=>[...s.pv.map(e=>e.entity),...[s.netz,s.akku,s.haus].flatMap(e=>e?(e.teile||[e]).flatMap(t=>[t.entity,t.plus,t.minus,t.stand]):[])].filter(Boolean);function Js(s,e){var t;return((t=s.zwilling)==null?void 0:t.geraete.find(n=>{var i;return n.entity===e||((i=n.werte)==null?void 0:i.includes(e))}))||s.symbole.find(n=>n.entity===e)||null}function lp(s,e){let t=e.energie,n=t.pv.map(h=>{var f;let u=Ai(s,h.entity);return u.grund==="antwortet nicht"&&nM(s)&&(u={w:0}),{...h,name:h.name||((f=Js(e,h.entity))==null?void 0:f.name)||(t.pv.length>1?je(s,h):"Solar"),...u,w:u.w===null?null:Math.max(0,u.w)}}),i=t.netz&&hh(s,t.netz),r=t.akku&&{...hh(s,t.akku),stand:t.akku.stand?ft(s,t.akku.stand):null},o=t.haus&&Ai(s,t.haus.entity),l=(h=>h.every(u=>u.w!==null)?h.reduce((u,f)=>u+f.w,0):null)([...n,...r?[r]:[]]),c=[...n,...i?[{name:"Netz",...i}]:[],...r?[{name:"Akku",...r}]:[]].filter(h=>h.w===null);return!o&&i?o=l===null||i.w===null?{w:null,grund:c.map(h=>`${h.name} ${h.grund}`).join(", ")}:l+i.w<-tM?{w:null,grund:"die Werte passen nicht zusammen, vielleicht fehlt `umgekehrt: true`"}:{w:Math.max(0,l+i.w)}:o&&!i&&(n.length||r)&&(i=o.w===null||l===null?null:{w:o.w-l}),{pv:n,netz:i||null,akku:r||null,haus:o||null}}var op=s=>typeof s=="string"&&s.startsWith("sensor.");function cp(s,e){let t=e.energie,n=new Set(uh(t)),i=new Set(t.ohne||[]);if(t.verbraucher)return t.verbraucher.map(l=>{let c=Js(e,l.entity);return{name:l.name||(c==null?void 0:c.name)||null,ort:l.ort||c,fest:[l.entity],dazu:[]}});let r=l=>{var c,h;return(h=(c=s==null?void 0:s.entities)==null?void 0:c[l])==null?void 0:h.device_id},o=new Set([...n].map(r).filter(Boolean));return[...(t.geraete||[]).map(l=>{let c=Js(e,l.entity);return{name:l.name||(c==null?void 0:c.name)||null,ort:c,fest:[l.entity],dazu:[]}}),...La({...e,zwilling:e.zwilling||{geraete:[],ignorieren:new Set}}).flatMap(l=>{var f;let c=[l.entity,...l.werte||[]].filter(Boolean);if(c.some(d=>n.has(d)||o.has(r(d))))return[];let h=c.filter(d=>op(d)&&!i.has(d)),u=[...new Set(Zs(l).flatMap(d=>qs(s,d)))].filter(d=>op(d)&&!h.includes(d)&&!i.has(d));return h.length||u.length?[{name:l.name||((f=Js(e,l.entity))==null?void 0:f.name)||null,benennt:l.entity,ort:l,fest:h,dazu:u}]:[]})]}var ap=(s,e)=>{var n,i;let t=(i=(n=s==null?void 0:s.states)==null?void 0:n[e])==null?void 0:i.attributes;return!!t&&t.unit_of_measurement in ch};function hp(s,e,t){let n=new Set,i=[];for(let r of t){let o=e.energie.verbraucher?r.fest[0]:r.fest.find(l=>ap(s,l));if(!o){let l=r.dazu.filter(c=>ap(s,c));o=l.length===1?l[0]:null}if(!o||n.has(o))continue;n.add(o);let a=Ai(s,o);i.push({entity:o,name:r.name||je(s,{entity:r.benennt||o}),ort:r.ort,...a,w:a.w===null?null:Math.abs(a.w)})}return i.sort((r,o)=>{var a,l;return((a=o.w)!=null?a:-1)-((l=r.w)!=null?l:-1)||r.name.localeCompare(o.name,"de")})}function up({pv:s,netz:e,haus:t}){let n=[];return t&&t.w!==null?n.push(`Haus braucht ${zt(t.w)}`):s.length&&s.every(i=>i.w!==null)&&n.push(`Solar liefert ${zt(s.reduce((i,r)=>i+r.w,0))}`),e&&e.w!==null&&n.push(e.w>pn?`${zt(e.w)} aus dem Netz`:e.w<-pn?`${zt(e.w)} gehen ins Netz`:"nichts aus dem Netz"),n.join(", ")||"Stromwerte fehlen"}var fh=({netz:s,haus:e})=>(e==null?void 0:e.w)>pn&&s&&s.w!==null?Math.round(100*Math.max(0,Math.min(1,1-Math.max(0,s.w)/e.w))):null;function fp({pv:s,netz:e,akku:t}){let n=s.map((i,r)=>({id:`pv${r}`,w:i.w,hin:!0,farbe:"pv"}));return e&&n.push({id:"netz",w:e.w,hin:!(e.w<0),farbe:e.w<0?"pv":"netz"}),t&&n.push({id:"akku",w:t.w,hin:!(t.w<0),farbe:t.w<0&&!s.some(i=>i.w>pn)?"netz":t.w<0?"pv":"akku"}),n}var dp=s=>s===null||Math.abs(s)<pn?0:1+[200,800,2500,6e3].filter(e=>Math.abs(s)>=e).length;var dh=2e3,pp=3*36e5,ph=s=>String(s!=null?s:"").toLowerCase().replace(/[^a-z]/g,""),iM=new Set(["on","run","running","inuse","active","printing","printingsd","printingstreaming","starting","startingsd","startingstreaming","finishing","resuming","prepare","slicing","washing","rinsing","spinning","drying","wash","rinse","spin","dry","cleaning","mowing"]),sM=new Set(["finished","finish","complete","completed","done","end","ended","programended"]),rM=new Set(["pause","paused","pausing"]),oM=new Set(["error","failed","failure","attention","offlineaftererror"]),aM={cleaning:"saugt",mowing:"m\xE4ht",returning:"f\xE4hrt zur Station",paused:"Pause",error:"Fehler",docked:"an der Station",idle:"wartet"},lM={vacuum:{start:[8192,"start"],pause:[4,"pause"],heim:[16,"return_to_base"]},lawn_mower:{start:[1,"start_mowing"],pause:[2,"pause"],heim:[4,"dock"]}},Qs=s=>s.zustand||s.leistung,Fr=s=>/^(vacuum|lawn_mower)\./.test(s),mp=s=>`${s.getHours()}:${String(s.getMinutes()).padStart(2,"0")}`,cM=s=>s.toLocaleDateString("de-DE",{weekday:"short"});function hM(s,e=new Date){var i;if(!s||["unknown","unavailable",""].includes(s.state))return"";let t={s:1/60,sec:1/60,min:1,h:60,d:1440}[(i=s.attributes)==null?void 0:i.unit_of_measurement];if(t){let r=Math.round(Number(s.state)*t);return r>0?r<60?`noch ${r} min`:`noch ${Math.floor(r/60)} h ${r%60} min`:""}if(!/^\d{4}-\d\d-\d\dT/.test(s.state))return"";let n=new Date(s.state);return n>e?n.toDateString()===e.toDateString()?mp(n):`${cM(n)} ${mp(n)}`:""}function za(s,e,t=Date.now()){var h;let n=(h=s==null?void 0:s.states)==null?void 0:h[Qs(e)],i=e.leistung?Ai(s,e.leistung).w:null;if(!n||["unavailable","unknown"].includes(n.state))return{lage:"weg"};if(Fr(Qs(e)))return{lage:{cleaning:"laeuft",mowing:"laeuft",returning:"laeuft",paused:"pause",error:"fehler"}[n.state]||"ruht",wort:aM[n.state]||n.state};let r=(u,f)=>u?u.includes(n.state):f.has(ph(n.state)),o="ruht";if(!e.zustand)o=i!==null&&i>e.ueber?"laeuft":"ruht";else if(e.ueber!==null){let u=ft(s,e.zustand);o=u!==null&&u>e.ueber?"laeuft":"ruht"}else r(e.an,iM)?o="laeuft":r(e.fertig,sM)?o="fertig":rM.has(ph(n.state))?o="pause":oM.has(ph(n.state))&&(o="fehler");let a=Date.parse(n.last_changed);if(o==="fertig"&&t-a>pp)return{lage:"ruht",wort:"fertig",watt:i};let c=(o==="laeuft"||o==="pause")&&e.fortschritt?ft(s,e.fortschritt):null;return{lage:o,wort:{laeuft:"l\xE4uft",pause:"Pause",fertig:"fertig",fehler:"Fehler"}[o]||"aus",prozent:c===null?null:Math.round(Math.max(0,Math.min(100,c))),ende:o==="laeuft"&&e.ende?hM(s.states[e.ende],new Date(t)):"",watt:i,bis:o==="fertig"?a+pp:null}}var uM=s=>s?s.startsWith("noch")?s:`fertig um ${s}`:"",fM=(s,e)=>`${s} ${e.lage==="laeuft"&&e.prozent!==null&&e.prozent!==void 0?`${e.prozent} %`:e.lage==="laeuft"&&e.ende?e.ende.startsWith("noch")?e.ende:`bis ${e.ende}`:e.wort}`,mh=s=>s.lage==="weg"?"nicht erreichbar":[s.wort,s.prozent!==null&&s.prozent!==void 0&&`${s.prozent} %`,uM(s.ende),s.watt!==null&&s.watt!==void 0&&zt(s.watt)].filter(Boolean).join(", "),Na=class{constructor(e){this._b=e,this._hier=[],this._orte=new Map,this._stelle(),e.blatt.melde("arbeit",t=>this._seite(t),{beimSchliessen:()=>this._bildAus()}),e.lage.arbeit={laufend:()=>this._laufend(),zeile:t=>this._zeile(t),imRaum:t=>this._alle.filter(n=>n.boden===t&&!Fr(Qs(n))).map(n=>n.id)}}_stelle(){let e=this._b.config,t=new Map(e.laeuft.map(i=>[i.id,i])),n=(i,r)=>{Fr(i)&&![...t.values()].some(o=>o.zustand===i)&&t.set(i,{id:i,zustand:i,name:null,ueber:null,...r})};for(let i of e.symbole)n(i.entity,{etage:i.etage,objekt:i.objekt,x:i.x,y:i.y,z:i.z});for(let i of Or(Vs(e)))for(let r of i.dazu)n(r,{boden:i.boden});this._alle=[...t.values()]}ids(){return this._alle.flatMap(e=>{var t,n;return[e.zustand,e.leistung,e.fortschritt,e.ende,(t=e.kamera)==null?void 0:t.entity,(n=e.kamera)==null?void 0:n.schalter].filter(Boolean)})}verbinde(e,t){this._stelle(),this._hier=this._alle.map(n=>({g:n,p:this._ort(e,t,n)})).filter(n=>n.p)}_ort(e,t,n){if(n.boden){let i=t!==this._b.config.uebersicht&&e.objekt(n.boden);if(!i)return null;let r=Ws(i,e.mitte(n.boden));return new k(r.x,.8,r.z)}return n.etage===void 0||n.etage===t?e.ort(n):null}_name(e){return je(this._hass,{entity:Qs(e),name:e.name})}_laufend(){return this._alle.map(e=>({g:e,l:za(this._hass,e)})).filter(({l:e})=>["laeuft","pause","fertig","fehler"].includes(e.lage)).map(({g:e})=>this._zeile(e.id))}_zeile(e){let t=this._alle.find(n=>n.id===e);return t?Xe(this._name(t),mh(za(this._hass,t)),()=>this._b.blatt.oeffne("arbeit",e)):null}aktualisiere(e){var i;this._hass=e,clearTimeout(this._uhr);let t=["normal","geraete"].includes(this._b.modus),n=1/0;this._b.schilder.setze("arbeit",t?this._hier.flatMap(({g:r,p:o})=>{let a=za(e,r);if(["ruht","weg"].includes(a.lage))return[];a.bis&&(n=Math.min(n,a.bis));let l=this._name(r),{x:c}=this._b.viewer.projiziere(o);return[{id:r.id,p:o,klasse:`arbeit ${a.lage}`,text:fM(l,a),titel:`${l}: ${mh(a)}`,ganz:!0,tippen:()=>this._b.oeffneNeben("arbeit",r.id,{x:c}),halten:()=>this._b.info(Qs(r))}]}):[]),n<1/0&&(this._uhr=setTimeout(()=>this.aktualisiere(this._hass),Math.max(1e3,n-Date.now()+1e3))),((i=this._b.blatt.offen)==null?void 0:i.art)==="arbeit"&&this._b.blatt.aktualisiere()}_kamera(e,t){var h,u,f,d,g;let{entity:n,schalter:i}=e.kamera,r=this._hass,o=(h=r==null?void 0:r.states)==null?void 0:h[n],a=[],l=o&&o.state!=="unavailable"?(u=o.attributes)==null?void 0:u.entity_picture:null;typeof l=="string"&&/^\/(?!\/)/.test(l)?(((f=this._bild)==null?void 0:f.id)!==e.id&&this._bildAn(e,t),a.push(this._bild.knopf)):(this._bildAus(),a.push(D("small","absatz",o?"Kamera ist aus oder nicht erreichbar":`Kamera ${n} gibt es in Home Assistant nicht`)));let c=(g=(d=r==null?void 0:r.states)==null?void 0:d[i])==null?void 0:g.state;return["on","off"].includes(c)&&a.push(Me("breit",c==="on"?"Kamera ausschalten":"Kamera einschalten",()=>this._b.schalte([i],c==="off",`${t}: Kamera ${c==="off"?"an":"aus"}`))),a}_bildAn(e,t){this._bildAus();let{entity:n}=e.kamera,i=D("img");i.alt=`Kamerabild ${t}`;let r=Me("kamerabild",void 0,()=>this._b.info(n));r.append(i);let o=this._bild={id:e.id,knopf:r,uhr:0},a=()=>{var h,u,f,d;if(this._bild!==o)return;let c=(d=(f=(u=(h=this._hass)==null?void 0:h.states)==null?void 0:u[n])==null?void 0:f.attributes)==null?void 0:d.entity_picture;if(document.hidden||!c){o.uhr=setTimeout(a,dh);return}i.src=`${c}${c.includes("?")?"&":"?"}t=${Date.now()}`},l=c=>()=>{this._bild===o&&(clearTimeout(o.uhr),o.uhr=setTimeout(a,c))};i.addEventListener("load",l(dh)),i.addEventListener("error",l(dh*5)),a()}_bildAus(){this._bild&&(clearTimeout(this._bild.uhr),this._bild.knopf.firstChild.removeAttribute("src"),this._bild=null)}_seite(e){var l;let t=this._alle.find(c=>c.id===e),n=this._hass;if(!t)return null;let i=za(n,t),r=[],o=this._name(t);if(i.prozent!==null&&i.prozent!==void 0){let c=D("div","fortschritt"),h=D("i");h.style.width=`${i.prozent}%`,c.append(h),r.push(c)}t.kamera&&r.push(...this._kamera(t,o));let a=lM[Qs(t).split(".")[0]];if(a&&i.lage!=="weg"){let c=n.states[t.zustand],h=Number((l=c.attributes)==null?void 0:l.supported_features)||0,u=D("div","tasten"),f=(g,_,p)=>{let[m,v]=a[g];p&&h&m&&u.append(Me("breit",_,()=>this._b.rufe(`${o}: ${_}`,[{bereich:t.zustand.split(".")[0],dienst:v,daten:{entity_id:t.zustand}}])))},d=["cleaning","mowing"].includes(c.state);f("start",c.state==="paused"?"Weiter":"Start",!d),f("pause","Pause",d||c.state==="returning"),f("heim","Zur Station",!["docked","returning"].includes(c.state)),u.children.length&&r.push(u)}return r.push(...[t.zustand,t.leistung,t.fortschritt,t.ende].filter(c=>{var h;return c&&((h=n==null?void 0:n.states)==null?void 0:h[c])}).map(c=>Xe(je(n,{entity:c}),en(n,c),()=>this._b.info(c)))),{titel:o,unter:mh(i),inhalt:r}}loese(){clearTimeout(this._uhr),this._bildAus()}};var Yi=Math.PI/180,gh="http://www.w3.org/2000/svg",dM=["Neumond","zunehmende Sichel","erstes Viertel","zunehmender Mond","Vollmond","abnehmender Mond","letztes Viertel","abnehmende Sichel"],pM=["Norden","Nordosten","Osten","S\xFCdosten","S\xFCden","S\xFCdwesten","Westen","Nordwesten"],st=s=>Math.sin(s*Yi),mn=s=>Math.cos(s*Yi),gp=({hoehe:s,azimut:e})=>[st(e)*mn(s),st(s),mn(e)*mn(s)];function er(s,e,t){let n=(s-946728e6)/864e5,i=218.316+13.17639648*n,r=134.963+13.06499295*n,o=93.272+13.22935024*n,a=357.529+.98560028*n,l=297.85+12.19074912*n,c=i+6.289*st(r)+1.274*st(2*l-r)+.658*st(2*l)+.214*st(2*r)-.185*st(a)-.114*st(2*o)+.059*st(2*l-2*r)+.057*st(2*l-a-r)+.053*st(2*l+r),h=5.128*st(o)+.281*st(r+o)+.278*st(r-o)+.173*st(2*l-o),u=280.459+.98564736*n+1.915*st(a)+.02*st(2*a),f=23.439-36e-8*n,d=Math.atan2(st(c)*mn(f)-st(h)/mn(h)*st(f),mn(c)),g=Math.asin(st(h)*mn(f)+mn(h)*st(f)*st(c)),_=((18.697374558+24.06570982441908*n)*15+t)*Yi-d,p=e*Yi,m=Math.asin(Math.sin(p)*Math.sin(g)+Math.cos(p)*Math.cos(g)*Math.cos(_)),v=((c-u)%360+360)%360;return{hoehe:m/Yi-.95*Math.cos(m),azimut:(Math.atan2(-Math.sin(_),Math.tan(g)*Math.cos(p)-Math.sin(p)*Math.cos(_))/Yi+360)%360,hell:(1-mn(h)*mn(v))/2,alter:v/360}}var _h=s=>dM[Math.round(s*8)%8];function mM(s,e,t){var r,o;let n={auf:null,unter:null},i=er(s,e,t).hoehe>-.5;for(let a=s+3e5;a<=s+9e7&&!(n.auf&&n.unter);a+=3e5){let l=er(a,e,t).hoehe>-.5;l!==i&&((o=n[r=l?"auf":"unter"])!=null||(n[r]=a)),i=l}return n}function _p(s,e){let t=gp(s),n=gp(e),i=(c,h)=>c[0]*h[0]+c[1]*h[1]+c[2]*h[2],r=[mn(s.azimut),0,-st(s.azimut)],o=[-st(s.azimut)*st(s.hoehe),mn(s.hoehe),-mn(s.azimut)*st(s.hoehe)],a=i(n,t),l=n.map((c,h)=>c-a*t[h]);return Math.atan2(-i(l,o),i(l,r))/Yi}var gM=s=>`M0 -10A10 10 0 0 1 0 10A${(10*Math.abs(1-2*s)).toFixed(2)} 10 0 0 ${s>.5?1:0} 0 -10Z`,Da=class{constructor(e){this._b=e,this._knopf=Me("mond",void 0,()=>e.blatt.oeffne("mond")),this._knopf.hidden=!0;let t=document.createElementNS(gh,"svg");t.setAttribute("viewBox","-12 -12 24 24"),t.setAttribute("aria-hidden","true");let n=document.createElementNS(gh,"circle");n.setAttribute("r","10"),this._hell=document.createElementNS(gh,"path"),t.append(n,this._hell),this._knopf.append(t),e.schilder.ebene.before(this._knopf),e.blatt.melde("mond",()=>this._seite()),e.lage.mond=()=>{let i=e.lage.himmel;return i!=null&&i.ort?_h(er(i.ms,i.ort.breite,i.ort.laenge).alter):null},this._nach=()=>this._lege(),e.viewer.nachBild.add(this._nach)}ids(){return["sun.sun"]}verbinde(e,t){this._uebersicht=t===this._b.config.uebersicht,this._kugel=e.kasten.getBoundingSphere(new Pt)}aktualisiere(){var e;this._lege(),((e=this._b.blatt.offen)==null?void 0:e.art)==="mond"&&this._b.blatt.aktualisiere()}_lege(){let e=this._b.lage.himmel,{viewer:t}=this._b,n=e!=null&&e.mond&&this._uebersicht&&t.modell&&!t.oben&&this._b.modus==="normal"?this._platz(e.mond.richtung):null;if(this._knopf.hidden=!n,clearTimeout(this._uhr),!n)return;this._uhr=setTimeout(()=>this._verdecke(n),200);let{mond:i,sonne:r}=e,o=`${i.hell.toFixed(3)} ${_p(i,r).toFixed(0)}`;if(o!==this._sig){this._sig=o,this._hell.setAttribute("d",gM(i.hell)),this._hell.setAttribute("transform",`rotate(${_p(i,r).toFixed(0)})`);let a=`Mond: ${_h(i.alter)}`;this._knopf.setAttribute("aria-label",a),this._knopf.title=a}this._knopf.style.opacity=String(1-.8*(t.wolken||0)),this._knopf.style.transform=`translate(${Math.round(n.x)}px, ${Math.round(n.y)}px)`}_verdecke(e){let{viewer:t}=this._b;this._knopf.classList.toggle("verdeckt",!!(t.modell&&[[0,0],[-16,0],[16,0],[0,16]].some(([n,i])=>t.stelle(e.x+n,e.y+i))))}_platz(e){let{viewer:t,rahmen:n}=this._b,{center:i,radius:r}=this._kugel,o=new k(...e),a=i.clone().sub(t.kamera.position).setY(0).normalize();if(o.x*a.x+o.z*a.z<.1*Math.hypot(o.x,o.z))return null;let{clientWidth:l,clientHeight:c}=t.leinwand,h=n.classList.contains("schmal")?110:40;for(let u=1.6;u>=.1;u-=.02){let f=t.projiziere(i.clone().addScaledVector(o,r*u));if(f.x>40&&f.x<l-(f.y<230?130:40)&&f.y>h&&f.y<c*.6)return f}return null}_seite(){let e=this._b.lage.himmel;if(!(e!=null&&e.ort))return null;let{ms:t,ort:n}=e,i=er(t,n.breite,n.laenge),r=mM(t,n.breite,n.laenge),o=a=>a?`${new Date(a).toDateString()===new Date(t).toDateString()?"":"morgen "}${new Date(a).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}`:"keiner in den n\xE4chsten 24 Stunden";return{titel:"Mond",unter:_h(i.alter),inhalt:[Xe("Beleuchtet",`${Math.round(i.hell*100)} %`),Xe("Steht",i.hoehe>0?`im ${pM[Math.round(i.azimut/45)%8]}, ${Math.round(i.hoehe)}\xB0 hoch`:"unter dem Horizont"),...[["Aufgang",r.auf],["Untergang",r.unter]].sort((a,l)=>{var c,h;return((c=a[1])!=null?c:1/0)-((h=l[1])!=null?h:1/0)}).map(([a,l])=>Xe(a,o(l))),D("small","absatz","Gerechnet aus Uhrzeit und Standort in Home Assistant.")]}}loese(){clearTimeout(this._uhr),this._b.viewer.nachBild.delete(this._nach),this._knopf.remove()}};var Ua=5;function _M(s,e){let t=(s==null?void 0:s.states)||{};return(Array.isArray(e)?e.filter(i=>t[i]):Object.keys(t).filter(i=>i.startsWith("person."))).map(i=>{var c;let r=t[i],o=["unknown","unavailable"].includes(r.state),a=o?null:r.state==="home",l=(c=r.attributes)==null?void 0:c.entity_picture;return{id:i,name:je(s,{entity:i}),da:a,text:a?"zu Hause":o?"unbekannt":r.state==="not_home"?"unterwegs":r.state,bild:typeof l=="string"&&/^\/(?!\/)/.test(l)?l:null}}).sort((i,r)=>Number(r.da)-Number(i.da)||i.name.localeCompare(r.name,"de"))}var xM=s=>{var t;let e=s.trim().split(/\s+/);return((((t=e[0])==null?void 0:t[0])||"?")+(e.length>1?e[e.length-1][0]:"")).toUpperCase()},Oa=class{constructor(e){this._b=e,this._wahl=e.config.personen,this._knopf=Me("personen",void 0,()=>e.blatt.oeffne("personen")),this._knopf.hidden=!0,e.ecke.append(this._knopf),e.blatt.melde("personen",()=>({titel:"Personen",unter:this._satz(),inhalt:this._alle.map(t=>Xe(t.name,t.text,()=>e.info(t.id)))})),this._alle=[]}ids(e){return Array.isArray(this._wahl)?this._wahl:Object.keys((e==null?void 0:e.states)||{}).filter(t=>t.startsWith("person."))}verbinde(){}_satz(){let e=this._alle.filter(t=>t.da);return e.length?`Zu Hause: ${e.map(t=>t.name).join(", ")}`:this._alle.some(t=>t.da===null)?"Nicht bekannt, ob jemand da ist":"Niemand zu Hause"}aktualisiere(e){var i;this._alle=_M(e,this._wahl);let t=this._alle.filter(r=>r.da),n=JSON.stringify([t,this._satz()]);if(n!==this._sig){this._sig=n,this._knopf.hidden=!this._alle.length,this._knopf.setAttribute("aria-label",this._satz()),this._knopf.title=this._satz();let r=a=>{let l=D("span","person",xM(a.name));if(a.bild){let c=D("img");c.alt="",c.src=a.bild,c.addEventListener("error",()=>c.remove()),l.append(c)}return l},o=t.length>Ua?[D("span","person",`+${t.length-Ua+1}`)]:[];this._knopf.replaceChildren(...t.length?[...t.slice(0,o.length?Ua-1:Ua).map(r),...o]:[D("span","niemand",this._alle.some(a=>a.da===null)?"Personen ?":"Niemand da")])}((i=this._b.blatt.offen)==null?void 0:i.art)==="personen"&&this._b.blatt.aktualisiere()}loese(){this._knopf.remove()}};var yM=[["eg","erdgeschoss","parterre"],["og","obergeschoss","1og","1obergeschoss","ersterstock"],["2og","2obergeschoss","zweiterstock"],["ug","untergeschoss","keller","kellergeschoss","kg"],["dg","dachgeschoss"]],xp=/(?:^|[_\- .])(?:boden|floor)[_\- ]+(.+)$/i,bM=new Set(["light","cover","fan","switch","media_player","climate","vacuum","lawn_mower","humidifier"]),vM=new Set(["window","door","opening","garage_door"]),Hr=s=>String(s!=null?s:"").toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]/g,""),Fa=(...s)=>{let e=new Set(s.map(Hr).filter(Boolean));for(let t of yM)if(t.some(n=>e.has(n)))for(let n of t)e.add(n);return e},yp=s=>xp.test(s),Ba=(s,e)=>[...s].some(t=>e.has(t));function MM(s,e){let t=Object.entries(e||{}).map(([o,a])=>({id:o,ebene:a.level,namen:Fa(a.name,o,...a.aliases||[])})),n=new Map,i=o=>![...n.values()].includes(o.id),r=[["eg",0],["og",1],["2og",2],["ug",-1]];for(let o of s)if(o.stockwerk){let a=t.find(l=>l.namen.has(Hr(o.stockwerk)));a&&n.set(o.id,a.id)}for(let o of s)if(!o.stockwerk){let a=t.find(l=>i(l)&&Ba(l.namen,Fa(o.id,o.name)));a&&n.set(o.id,a.id)}for(let o of s)if(!o.stockwerk&&!n.has(o.id)){let a=r.find(([c])=>Fa(o.id,o.name).has(c)),l=a&&t.filter(c=>i(c)&&c.ebene===a[1]);(l==null?void 0:l.length)===1&&n.set(o.id,l[0].id)}return n}function wM(s,e,t){var o,a;let n=(a=(o=s.states)==null?void 0:o[e])==null?void 0:a.attributes,i=t.get(e);if(!n||n.device_class===void 0&&n.current_temperature===void 0&&i)return i||{};let r={klasse:n.device_class,grad:(i==null?void 0:i.grad)||Number.isFinite(n.current_temperature),feucht:(i==null?void 0:i.feucht)||Number.isFinite(n.current_humidity)};return t.set(e,r),r}function SM(s){var t,n;let e=new Map;for(let[i,r]of Object.entries(s.entities||{})){if(r.hidden||r.entity_category)continue;let o=r.area_id||((n=(t=s.devices)==null?void 0:t[r.device_id])==null?void 0:n.area_id);o&&e.set(o,[...e.get(o)||[],i])}return e}function AM(s,e,t,n){var h;if(s.bereich===!1)return null;if(s.bereich){let u=Hr(s.bereich);return e.find(f=>f.namen.has(u))||null}let i=t.get(s.etage),r=new Set([s.name,(h=s.boden.match(xp))==null?void 0:h[1]].map(Hr).filter(Boolean)),o=n.get(s.etage),a=u=>u.a.floor_id&&u.a.floor_id!==o&&(o||[...n.values()].includes(u.a.floor_id)),l=new Set([...r].flatMap(u=>[...i].flatMap(f=>[u+f,f+u]))),c=e.filter(u=>!a(u));return c.find(u=>Ba(u.namen,l))||c.find(u=>Ba(u.namen,r)&&o&&u.a.floor_id===o)||c.find(u=>Ba(u.namen,r))||null}function bp(s,e,t,n,i=new Map){var v,y,S,I,T,A;let r=new Map(s.etagen.map(x=>[x.id,Fa(x.id,x.name)])),o=MM(s.etagen.filter(x=>x.id!==s.uebersicht),t.floors),a=Object.entries(t.areas||{}).map(([x,M])=>({id:x,a:M,namen:new Set([M.name,x,...M.aliases||[]].map(Hr))})),l=new Map(s.raeume.map(x=>[x.boden,x])),c=[];for(let{id:x}of s.etagen){if(x===s.uebersicht)continue;let M=e[x]||[],b=new Set(M.map(C=>C.boden));for(let C of M)c.push({etage:x,boden:C.boden,name:C.name,yaml:C,bereich:(v=l.get(C.boden))==null?void 0:v.bereich});for(let C of n.get(x)||[])b.has(C)||c.push({etage:x,boden:C,name:(y=l.get(C))==null?void 0:y.name,bereich:(S=l.get(C))==null?void 0:S.bereich})}for(let x of c)x.b=AM(x,a,r,o);let h=[];for(let x of new Set(c.map(M=>M.b).filter(Boolean))){let M=c.filter(P=>P.b===x&&!P.bereich),b=c.some(P=>P.b===x&&P.bereich);if(M.length+(b?1:0)<2)continue;let C=b?[]:M.filter(P=>x.a.floor_id&&x.a.floor_id===o.get(P.etage));for(let P of M)(C.length!==1||P!==C[0])&&(P.b=null,C.length!==1&&!b&&h.push(P.boden))}let u=SM(t),f=[],d=new Set([...s.symbole,...s.schalter,...s.rolllaeden,...s.tore].map(x=>x.entity).concat(s.raeume.flatMap(x=>x.geraete))),g=x=>{let M=(u.get(x.id)||[]).map(P=>({id:P,bereich:P.split(".")[0],...wM(t,P,i)})),b=(P,N,B,Y,F)=>{if(x.a[P])return[{entity:x.a[P],attribute:null}];let q=M.filter(se=>se.bereich==="sensor"&&se.klasse===N),G=M.filter(se=>se.bereich==="climate"&&se[B]);return q.length===1?[{entity:q[0].id,attribute:null}]:!q.length&&G.length===1?[{entity:G[0].id,attribute:Y}]:(q.length+G.length&&f.push(`${x.a.name} (${F})`),[])},C=M.filter(P=>(bM.has(P.bereich)||P.bereich==="binary_sensor"&&vM.has(P.klasse))&&!d.has(P.id));return{punkte:b("temperature_entity_id","temperature","grad","current_temperature","Temperatur"),feuchte:b("humidity_entity_id","humidity","feucht","current_humidity","Luftfeuchte"),co2:M.filter(P=>P.bereich==="sensor"&&P.klasse==="carbon_dioxide").map(P=>({entity:P.id,attribute:null})),geraete:C.map(P=>P.id),rollos:C.filter(P=>P.bereich==="cover"&&!["garage","gate","door"].includes(P.klasse)).map(P=>P.id)}},_={},p=new Map(s.raeume.map(x=>[x.boden,x])),m=new Map;for(let x of c){x.b&&!m.has(x.b)&&m.set(x.b,g(x.b));let M=x.b&&m.get(x.b),b=x.yaml;if((b||x.b)&&((T=_[I=x.etage])!=null?T:_[I]=[]).push({...b||{boden:x.boden,name:x.name||x.b.a.name,auto:!0},...Object.fromEntries(["punkte","feuchte","co2"].map(P=>[P,b!=null&&b[P].length?b[P]:(M==null?void 0:M[P])||[]]))}),!(M!=null&&M.geraete.length))continue;let C=p.get(x.boden);p.set(x.boden,{boden:x.boden,name:(C==null?void 0:C.name)||null,geraete:[...(C==null?void 0:C.geraete)||[],...M.geraete],rollos:M.rollos,nurInfo:M.geraete.filter(P=>P.startsWith("switch."))})}for(let[x,M]of Object.entries(e))(A=_[x])!=null||(_[x]=M);return{etagen:_,raeume:[...p.values()],stock:[...o].map(([x,M])=>[x,String(t.floors[M].name||M)]),bericht:{alle:c.length,da:c.filter(x=>x.b).length,ohne:c.filter(x=>!x.b&&x.bereich!==!1&&!h.includes(x.boden)).map(x=>x.boden),mehrdeutig:h,unklar:f}}}var EM=.9,TM=1.5,xh=48;function RM(s,e,t,n){return Array.from({length:xh},(i,r)=>{let o=r/xh*2*Math.PI,a=EM*(.82+.11*Math.sin(3*o+1)+.07*Math.sin(5*o+2)),l=0;for(;l<a&&s.nummer(t+(l+.05)*Math.cos(o),n+(l+.05)*Math.sin(o))===e;)l+=.05;return[Math.min(l,a)*Math.cos(o),Math.min(l,a)*Math.sin(o)]})}function CM(s){let e=new ut;return e.setAttribute("position",new ct(new Float32Array([0,0,0,...s.flatMap(([t,n])=>[t,0,n])]),3)),e.setIndex(s.flatMap((t,n)=>[0,1+(n+1)%xh,1+n])),e}var Ha=class{constructor(e){this._b=e;let t=e.config;this._melder=t.symbole.filter(n=>n.gefahr||n.entity.startsWith("binary_sensor.")),this._flecken=new Map,this._takt=n=>this._wachse(n),e.viewer.takt.add(this._takt)}ids(){return this._melder.map(e=>e.entity)}verbinde(e,t){this._flecken.clear(),this._karte=void 0,this._modell=e,this._etage=t,this._boeden=Si(this._b.config)}_baue(e,t){var c;let n=this._modell.ort(e);this._karte===void 0&&(this._flaechen=this._boeden.map(h=>this._modell.objekt(h)).filter(Boolean).map(h=>({boden:h,...Hn(h)})).filter(h=>h.dreiecke.length),this._karte=this._flaechen.length?ri(this._flaechen.map(h=>h.dreiecke)):null);let i=n&&this._karte?th(this._karte,n.x,n.z):null;if(!i)return null;let r=t==="wasser",o=this._flaechen[i.nr-1],a=r?CM(RM(this._karte,i.nr,i.x,i.z)):(c=Xi(o.boden))==null?void 0:c.geo;if(!a)return null;let l=new Ze(a,new vt({color:r?"#0277bd":"#d32f2f",transparent:!0,opacity:r?.75:.6,depthWrite:!1,toneMapped:!1,side:lt}));return r&&l.position.set(i.x,o.hoehe+.02,i.z),l.renderOrder=5,l.raycast=()=>{},this._modell.gruppe.add(l),{netz:l,waechst:r}}aktualisiere(e){if(this._etage===this._b.config.uebersicht)return;let t=!1;for(let n of this._melder){if(n.etage!==this._etage)continue;let i=ka(n,e),r=!!i&&Br(n,e);r&&!this._flecken.has(n)&&this._flecken.set(n,this._baue(n,i));let o=this._flecken.get(n);!o||o.an===r||(o.an=r,o.netz.visible=r,o.groesse=r&&o.waechst&&!Fn()?.15:1,o.netz.scale.set(o.groesse,1,o.groesse),t=!0)}t&&this._b.viewer.zeichne()}_wachse(e){let t=!1;for(let n of this._flecken.values()){if(!(n!=null&&n.an)||n.groesse>=1)continue;n.groesse=Math.min(1,n.groesse+e/TM);let i=1-(1-n.groesse)**2;n.netz.scale.set(i,1,i),t=!0}return t}loese(){this._b.viewer.takt.delete(this._takt),this._flecken.clear()}};var PM={toggle:"schalten","more-info":"info",none:"nichts"},IM=/^(light|switch|input_boolean|fan)\./,Va=(s,e)=>{if(s==null||s==="auto")return;let t=PM[s]||"info";return t==="schalten"&&!IM.test(e)?"info":t},kM={spot:"kegel",lamp:"rund",linear:"linie"};function LM(s){var t;let e=((t=s.licht)==null?void 0:t.form)||kM[s.light_type];if(e)return{form:e,reichweite:["rund","linie"].includes(e)&&s.light_radius>0?s.light_radius:void 0,staerke:s.light_intensity>0?s.light_intensity/100:void 0,...s.licht}}function Ga(s){if(Array.isArray(s))return s.map(Ga);if(!s||typeof s!="object"||s instanceof Date)return s;let e="x"in s||"z"in s,t=n=>n==="true"?e?"y":"on":n==="false"&&!e?"off":n;return Object.fromEntries(Object.entries(s).map(([n,i])=>[t(n),Ga(i)]))}var vp=s=>!!(s!=null&&s.karte&&!s.etagen);function Mp(s){let{karte:e,...t}=s,n=[],i=[],r=new Map,o=new Set,a=new Map((e.floors||[]).flatMap(l=>l.markers||[]).filter(l=>(l==null?void 0:l.light_type)||(l==null?void 0:l.licht)).map(l=>[l.entity,LM(l)]));for(let l of e.floors||[]){let c=l.default_view;n.push({id:l.id,name:l.name,stockwerk:l.stockwerk,modell:l.model,ansicht:c!=null&&c.position&&(c!=null&&c.target)?{kamera:c.position,ziel:c.target}:void 0});for(let h of l.markers||[])h!=null&&h.entity&&i.push({etage:l.id,entity:h.entity,name:h.name,icon:h.icon,x:h.x,y:h.y,z:h.z,art:{value:"wert",icon:"symbol"}[h.marker_display],tippen:Va(h.tap_action,h.entity),halten:Va(h.hold_action,h.entity),zeigen:h.zeigen});for(let h of l.interactive_objects||[]){if(!(h!=null&&h.entity)||!h.object_name||o.has(h.object_name))continue;o.add(h.object_name);let u=Va(h.tap_action,h.entity),f=Va(h.hold_action,h.entity),d=Object.fromEntries(Object.entries(h.state_styles||{}).filter(([,m])=>m==null?void 0:m.color).map(([m,v])=>[m,v.color])),g=u==="schalten"&&!!d.on,_={entity:h.entity,objekt:[],tippen:u,halten:f,leuchten:g,...g&&a.get(h.entity)?{licht:a.get(h.entity)}:{},...!g&&Object.keys(d).length?{farben:d}:{}},p=JSON.stringify(_);r.has(p)||r.set(p,_),r.get(p).objekt.push(h.object_name)}}return{...t,etagen:n,symbole:i,schalter:[...r.values()]}}var zM=In.filter(s=>s!=="wasser"),wp=["schalten","info","nichts"],ja=["light","switch","input_boolean","fan"],we=s=>{throw new Error(`ha-live-twin: ${s}`)},Ft=(s,e)=>s==null?[]:(Array.isArray(s)||we(`'${e}' muss eine Liste sein`),s),Sp=(s,e)=>((!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite))&&we(`'${e}' braucht drei Zahlen [x, y, z]`),[...s]),Wa=(s,e,t)=>s==null?e:(wp.includes(s)||we(`'${t}' kennt nur ${wp.join(", ")}`),s),mt=(s,e)=>((typeof s!="string"||!/^[a-z_]+\.[a-z0-9_]+$/.test(s))&&we(`${e}: 'entity' fehlt oder ist ung\xFCltig`),s),St=(s,e,t)=>{let n=s==null?e:Number(s);return Number.isFinite(n)||we(`'${t}' muss eine Zahl sein`),n},Ap=(s,e)=>(/^#[0-9a-f]{6}$/i.test(s)||we(`${e}: Farben brauchen die Form "#ffd9a0"`),s),Ep=s=>ja.includes(s.split(".")[0])?"schalten":"info",Xa=(s,e)=>(s==="schalten"&&!ja.includes(e.split(".")[0])&&we(`${e}: 'schalten' geht nur bei ${ja.join(", ")}`),s),Ya=(s,e,t)=>s.objekt?{objekt:String(s.objekt)}:[s.x,s.y,s.z].every(n=>Number.isFinite(n))?{x:s.x,y:s.y,z:s.z}:(t&&we(`${e}: 'objekt' oder x, y, z fehlt`),{}),$a={kegel:{reichweite:5,staerke:.6},pendel:{reichweite:5,staerke:.6},rund:{reichweite:3,staerke:.6},linie:{reichweite:3,staerke:.5}};function NM(s,e){var i;if(s===!1||(s==null?void 0:s.form)==="aus")return null;let t=(i=s==null?void 0:s.form)!=null?i:"rund";$a[t]||we(`${e}: 'licht.form' kennt nur ${Object.keys($a).join(", ")}, aus`);let n=(r,o)=>{let a=St(s==null?void 0:s[r],o,`licht.${r}`);return a>0||we(`${e}: 'licht.${r}' muss gr\xF6\xDFer als 0 sein`),a};return{form:t,reichweite:n("reichweite",$a[t].reichweite),staerke:n("staerke",$a[t].staerke),oeffnung:Math.min(170,n("oeffnung",55))}}function Tp(s,e,t){var a;let n=typeof s=="string"?{entity:s}:s||{},i=`${t} ${e}`,r=mt(n.entity,i);!r.startsWith("sensor.")&&!n.attribute&&we(`${i}: ${r} ist kein sensor`);let o=n.x!==void 0||n.z!==void 0;return{entity:r,attribute:(a=n.attribute)!=null?a:null,...o?{x:St(n.x,NaN,"x"),z:St(n.z,NaN,"z")}:{}}}function DM(s){var c,h,u;if(!s)return null;let e=St(s.min,16,"waerme.min"),t=St(s.max,24,"waerme.max");t>e||we("'waerme.max' muss gr\xF6\xDFer als 'waerme.min' sein");let n=(c=s.feuchte)!=null?c:{},i=St(n.min,30,"waerme.feuchte.min"),r=St(n.max,70,"waerme.feuchte.max");r>i||we("'waerme.feuchte.max' muss gr\xF6\xDFer als 'waerme.feuchte.min' sein");let o=St((h=s.co2)==null?void 0:h.warnung,1e3,"waerme.co2.warnung"),a=St((u=s.co2)==null?void 0:u.alarm,2e3,"waerme.co2.alarm");o>400&&a>o||we("'waerme.co2' braucht 400 < warnung < alarm");let l={};for(let[f,d]of Object.entries(s.etagen||{}))l[f]=Ft(d,`waerme.etagen.${f}`).map(g=>{var _,p,m,v;return{name:String((_=g.name)!=null?_:g.boden),boden:String((p=g.boden)!=null?p:we(`W\xE4rme ${f}: 'boden' fehlt`)),punkte:Ft(g.punkte,"punkte").map(y=>{var S;return{entity:mt(y.entity,`W\xE4rme ${g.name}`),attribute:(S=y.attribute)!=null?S:null,x:St(y.x,NaN,"x"),z:St(y.z,NaN,"z")}}),feuchte:[].concat((m=g.feuchte)!=null?m:[]).map(y=>{var S;return Tp(y,(S=g.name)!=null?S:g.boden,"Feuchte")}),co2:[].concat((v=g.co2)!=null?v:[]).map(y=>{var S;return Tp(y,(S=g.name)!=null?S:g.boden,"CO\u2082")})}});return{min:e,max:t,feuchte:{min:i,max:r},co2:{warnung:o,alarm:a},etagen:l,start:s.start===!0,hoehe:St(s.hoehe,1.4,"waerme.hoehe")}}function UM(s){if(!s)return null;let e=new Set,t=Ft(s.geraete,"zwilling.geraete").map((n,i)=>{var u,f;n!=null&&n.id||we(`Ger\xE4t ${i+1}: 'id' fehlt`);let r=String(n.id);e.has(r)&&we(`Ger\xE4t '${r}' ist doppelt`),e.add(r);for(let d of[n.entity,(u=n.wartung)==null?void 0:u.entity,...n.werte||[],...(n.stoerung||[]).map(g=>g.entity)])d&&mt(d,`Ger\xE4t ${r}`);let{x:o,y:a,z:l,objekt:c,...h}=n;return{...h,id:r,etage:String((f=n.etage)!=null?f:""),...Ya(n,`Ger\xE4t ${r}`,!1)}});return{batterie:St(s.batterie_min,15,"batterie_min"),offline:St(s.offline_minuten,10,"offline_minuten")*6e4,hoehen:{...s.hoehen},ignorieren:new Set(s.ignorieren||[]),geraete:t}}var tr=(s,e)=>{let t=mt(s,e);return t.startsWith("sensor.")||we(`${e}: ${t} ist kein sensor`),t};function OM(s,e){var l,c;if(!s)return null;let t=s===!0?{}:s,n=h=>typeof h=="string"?{entity:h}:h||{},i=(h,u)=>{h.etage!==void 0&&!e.has(String(h.etage))&&we(`${u}: 'etage: ${h.etage}' gibt es nicht`);let f=Ya(h,u,!1);return Object.keys(f).length?{...f,etage:h.etage===void 0?void 0:String(h.etage)}:null},r=(h,u,f,d)=>{if(!h)return null;let g=n(h),_=i(g,u),p=g.stand?{stand:tr(g.stand,`${u}.stand`)}:{};return g.entity?{entity:tr(g.entity,u),umgekehrt:g.umgekehrt===!0,ort:_,...p}:(g[f]||we(`${u}: 'entity' oder '${f}' und '${d}' fehlt`),{plus:tr(g[f],`${u}.${f}`),minus:g[d]?tr(g[d],`${u}.${d}`):null,ort:_,...p})},o=(h,u)=>{let f=n(h);return{entity:tr(f.entity,u),name:f.name?String(f.name):null,ort:i(f,u)}};return{automatisch:![t.netz,t.akku,t.haus,...[].concat((l=t.pv)!=null?l:[])].some(Boolean),pv:[].concat((c=t.pv)!=null?c:[]).map((h,u)=>o(h,`energie.pv ${u+1}`)),netz:r(t.netz,"energie.netz","bezug","einspeisung"),akku:r(t.akku,"energie.akku","entladen","laden"),haus:t.haus?o(t.haus,"energie.haus"):null,verbraucher:t.verbraucher===void 0||t.verbraucher===null?null:Ft(t.verbraucher,"energie.verbraucher").map((h,u)=>o(h,`energie.verbraucher ${u+1}`))}}function FM(s,e){if(!s)return null;let t=typeof s=="string"?{entity:s}:s,n=mt(t.entity,`${e}.kamera`);return/^(camera|image)\./.test(n)||we(`${e}: 'kamera' braucht camera oder image`),t.schalter&&Xa("schalten",mt(t.schalter,`${e}.kamera.schalter`)),{entity:n,schalter:t.schalter||null}}function BM(s,e){let t=new Set;return Ft(s,"laeuft").map((n,i)=>{let r=n!=null&&n.name?String(n.name):null,o=`laeuft ${r||i+1}`,a=`laeuft|${r||i}`;t.has(a)&&we(`${o}: 'name' ist doppelt`),t.add(a),(n==null?void 0:n.etage)!==void 0&&!e.has(String(n.etage))&&we(`${o}: 'etage: ${n.etage}' gibt es nicht`);let l=n!=null&&n.boden?{boden:String(n.boden)}:Ya(n||{},o,!1);Object.keys(l).length||we(`${o}: 'boden', 'objekt' oder x, y, z fehlt`),l.x!==void 0&&n.etage===void 0&&we(`${o}: zu x, y, z geh\xF6rt 'etage'`);let c=h=>h==null?null:[].concat(h).map(u=>u===!0?"on":u===!1?"off":String(u));return{id:a,name:r,zustand:n.zustand||!n.leistung?mt(n.zustand,`${o}.zustand`):null,leistung:n.leistung?tr(n.leistung,`${o}.leistung`):null,fortschritt:n.fortschritt?mt(n.fortschritt,`${o}.fortschritt`):null,ende:n.ende?mt(n.ende,`${o}.ende`):null,kamera:FM(n.kamera,o),ueber:n.ueber===void 0?n.zustand?null:5:St(n.ueber,null,`${o}.ueber`),an:c(n.an),fertig:c(n.fertig),...l,...n.etage===void 0?{}:{etage:String(n.etage)}}})}var Rp=["temperatur","gefuehlt","feuchte","uv","wind","windrichtung","regen","schneehoehe","einstrahlung"];function HM(s,e){var i,r;if(!s)return null;let t=typeof s=="string"?{entity:s}:s;t.entity&&!mt(t.entity,"wetter").startsWith("weather.")&&we(`wetter: ${t.entity} ist keine weather-Entit\xE4t`);let n={entity:(i=t.entity)!=null?i:null,effekte:t.effekte!==!1,bewegung:(r=t.bewegung)!=null?r:!e};for(let o of Rp)n[o]=t[o]?mt(t[o],`wetter.${o}`):null,n[o]&&!(o==="regen"?/^(sensor|binary_sensor)\./:/^sensor\./).test(n[o])&&we(`wetter.${o}: ${n[o]} ist kein sensor`);return!n.entity&&!Rp.some(o=>n[o])&&we("wetter: 'entity' fehlt, z. B. entity: weather.beispiel_wetter"),n}var VM=[...ja,"media_player"];function GM(s,e){var o;if(!s)return null;let t=s===!0?{}:s,n=(a,l)=>Ft(t[a],`gute_nacht.${a}`).map(c=>(l&&!l.includes(mt(c,`gute_nacht.${a}`).split(".")[0])&&we(`gute_nacht.${a}: ${c} geht nicht, m\xF6glich sind ${l.join(", ")}`),mt(c,`gute_nacht.${a}`))),i=n("aus",VM),r=n("an_lassen");for(let a of i)(r.includes(a)||e.includes(a))&&we(`gute_nacht.aus: ${a} steht auch unter '${r.includes(a)?"an_lassen":"nachfragen"}'`);return t.skript&&!/^(script|scene)\./.test(mt(t.skript,"gute_nacht.skript"))&&we("'gute_nacht.skript' geht nur mit script oder scene"),{aus:i,an_lassen:r,rolllaeden:t.rolllaeden===!0,skript:(o=t.skript)!=null?o:null}}function WM(s,e,t,n){var o,a,l;if(!s)return null;let i=St(s.nach,5,"ruhe.nach");i>0||we("'ruhe.nach' muss gr\xF6\xDFer als 0 sein (Minuten)");let r=String((a=(o=s.etage)!=null?o:t)!=null?a:n);return e.has(r)||we(`'ruhe.etage: ${r}' gibt es nicht`),s.temperatur&&!/^(sensor|weather)\./.test(mt(s.temperatur,"ruhe.temperatur"))&&we("'ruhe.temperatur' geht nur mit sensor oder weather"),{nach:i*6e4,etage:r,temperatur:(l=s.temperatur)!=null?l:null,wecken:Ft(s.wecken,"ruhe.wecken").map(c=>mt(c,"ruhe.wecken")),handy:s.handy===!0}}function yh(s){var m,v,y,S,I,T,A;(!s||typeof s!="object")&&we("Konfiguration fehlt");let e=Ga(s),t=vp(e)?Mp(e):e,n=Ft(t.etagen,"etagen").map((x,M)=>{var C;x!=null&&x.id||we(`Etage ${M+1}: 'id' fehlt`),(!x.modell||typeof x.modell!="string")&&we(`Etage '${x.id}': 'modell' fehlt`);let b=x.ansicht?{kamera:Sp(x.ansicht.kamera,"ansicht.kamera"),ziel:Sp(x.ansicht.ziel,"ansicht.ziel")}:null;return{id:String(x.id),name:String((C=x.name)!=null?C:x.id),titel:x.titel?String(x.titel):null,modell:x.modell,ansicht:b,ohneName:x.name===void 0,stockwerk:x.stockwerk===void 0?null:String(x.stockwerk)}});n.length||we("'etagen' fehlt oder ist leer"),new Set(n.map(x=>x.id)).size!==n.length&&we("Etagen-IDs m\xFCssen eindeutig sein");let i=new Set,r=Ft(t.schalter,"schalter").map((x,M)=>{var B,Y,F;mt(x==null?void 0:x.entity,`Schalter ${M+1}`);let b=[].concat((B=x.objekt)!=null?B:[]).map(String);b.length||we(`${x.entity}: 'objekt' fehlt`);for(let q of b)i.has(q)&&we(`Objekt '${q}' ist doppelt vergeben`),i.add(q);x.farbe!==void 0&&Ap(x.farbe,x.entity);let C=x.farben?new Map(Object.entries(x.farben).map(([q,G])=>[q,Ap(G,x.entity)])):null;C&&x.leuchten&&we(`${x.entity}: 'leuchten' und 'farben' schlie\xDFen sich aus`);let P=x.entity.split(".")[0],N=Xa(Wa(x.tippen,Ep(x.entity),"tippen"),x.entity);return{entity:x.entity,objekte:b,name:x.name?String(x.name):null,tippen:N,halten:Wa(x.halten,"info","halten"),leuchten:(Y=x.leuchten)!=null?Y:P==="light"&&!C,farben:C,licht:NM(x.licht,x.entity),farbe:(F=x.farbe)!=null?F:null}}),o=new Set(n.map(x=>x.id)),a=(x,M,b,C=[b])=>{let P=mt(x==null?void 0:x.entity,M);/^(binary_sensor|sensor)\./.test(P)||we(`${M} ${P}: geht nur mit binary_sensor oder sensor`),C.includes(b)||we(`${M} ${P}: 'art' kennt nur ${C.join(", ")}`);let N=x.zustand===void 0?P.startsWith("sensor.")?we(`${M} ${P}: 'zustand' fehlt, z. B. zustand: wet`):["on"]:[].concat(x.zustand);return{etage:x.etage,entity:P,name:x.name,icon:x.icon,objekt:x.objekt,x:x.x,y:x.y,z:x.z,zeigen:x.zeigen,art:"symbol",gefahr:{art:b,zustand:N}}},l=[...Ft(t.leckagen,"leckagen").map((x,M)=>a(x,`Leckage ${M+1}`,"wasser")),...Ft(t.rauchmelder,"rauchmelder").map((x,M)=>{var b;return a(x,`Rauchmelder ${M+1}`,(b=x==null?void 0:x.art)!=null?b:"rauch",zM)})],c=[...Ft(t.symbole,"symbole"),...l].map((x,M)=>{var N,B,Y;let b=mt(x==null?void 0:x.entity,`Symbol ${M+1}`),C=String((N=x.etage)!=null?N:"");o.has(C)||we(`Symbol ${b}: 'etage: ${C}' gibt es nicht`),x.art!==void 0&&!["symbol","wert"].includes(x.art)&&we(`Symbol ${b}: 'art' kennt nur symbol, wert`),x.zeigen!==void 0&&!["immer","geraete"].includes(x.zeigen)&&we(`Symbol ${b}: 'zeigen' kennt nur immer, geraete`);let P=b.split(".")[0];return{zeigen:(B=x.zeigen)!=null?B:null,gefahr:l.includes(x)?x.gefahr:null,id:`${C}|${b}|${M}`,etage:C,entity:b,name:x.name?String(x.name):null,icon:x.icon?String(x.icon):null,art:(Y=x.art)!=null?Y:P==="climate"||P==="sensor"&&!x.icon?"wert":"symbol",tippen:Xa(Wa(x.tippen,Ep(b),"tippen"),b),halten:Wa(x.halten,"info","halten"),...Ya(x,`Symbol ${b}`,!0)}}),h=(x,M)=>Ft(x,M).map(b=>(b!=null&&b.objekt||we(`${M}: 'objekt' fehlt`),{...b,objekt:String(b.objekt),entity:mt(b.entity,`${M} ${b.objekt}`)})),u=Ft(t.raeume,"raeume").map((x,M)=>(x!=null&&x.boden||we(`Raum ${M+1}: 'boden' fehlt`),{boden:String(x.boden),name:x.name?String(x.name):null,...x.bereich===void 0?{}:{bereich:x.bereich===!1?!1:String(x.bereich)},geraete:Ft(x.geraete,`raeume ${x.boden}: geraete`).map(b=>mt(b,`Raum ${x.boden}`))})),f=t.start===void 0?n[0].id:String(t.start);n.some(x=>x.id===f)||we(`'start: ${f}' ist keine Etage`),t.leistung!==void 0&&!["normal","niedrig"].includes(t.leistung)&&we("'leistung' kennt nur normal, niedrig");let d=t.uebersicht?String(t.uebersicht):o.has("haus")?"haus":null,g=Ft(t.nachfragen,"nachfragen").map(x=>(Xa("schalten",mt(x,"nachfragen")),x)),_=t.licht||{},p=(m=t.sonne)!=null?m:{};return{etagen:n,sonne:{an:p!==!1&&((v=p.an)!=null?v:t.leistung!=="niedrig"),nord:St(p.nord,0,"sonne.nord"),regler:(y=p.regler)!=null?y:!0},licht:{kegel:(S=_.kegel)!=null?S:t.leistung!=="niedrig",schatten:(I=_.schatten)!=null?I:!0,tag:St(_.tag,1,"licht.tag"),nacht:St(_.nacht,.25,"licht.nacht"),raeume:Ft(_.raeume,"licht.raeume").map(String)},schalter:r,symbole:c,bewegung:t.bewegung!==!1,raeume:u,draufsicht:{an:t.draufsicht!==!1,start:t.draufsicht==="start"},raumblatt:t.raumblatt!==!1,bereiche:t.bereiche===!0,musik:t.musik!==!1,mond:t.mond!==!1,laeuft:BM(t.laeuft,o),personen:t.personen?t.personen===!0?!0:Ft(t.personen,"personen").map(x=>{let M=mt(x,"personen");return M.startsWith("person.")||we(`personen: ${M} ist keine person`),M}):null,waerme:DM(t.waerme||(t.bereiche===!0?{}:null)),zwilling:UM(t.zwilling||(l.length?{}:null)),rolllaeden:h(t.rolllaeden,"rolllaeden"),tore:h(t.tore,"tore").map(x=>({...x,winkel:St(x.winkel,84,"winkel"),einschub:St(x.einschub,1.5,"einschub")})),uebersicht:d,wetter:HM(t.wetter,t.leistung==="niedrig"),energie:OM(t.energie,o),nachfragen:g,gute_nacht:GM(t.gute_nacht,g),ruhe:WM(t.ruhe,o,d,f),start:f,hoehe:typeof t.hoehe=="number"?`${t.hoehe}px`:String((T=t.hoehe)!=null?T:"min(80vh, 700px)"),hintergrund:t.hintergrund?String(t.hintergrund):null,leistung:(A=t.leistung)!=null?A:"normal"}}var qa=class{constructor(e){var n,i,r,o,a,l,c,h;this._b=e,this._gesehen=new Set,this._gefunden=new Set,this._knopf=Me("info","v0.23.0",()=>e.blatt.oeffne("diagnose")),this._knopf.setAttribute("aria-label","Diagnose"),e.unten.append(this._knopf),e.blatt.melde("diagnose",()=>this._seite());let t=e.config;this._objekte=[...new Set([...t.schalter.flatMap(u=>u.objekte),...t.rolllaeden.map(u=>u.objekt),...t.tore.map(u=>u.objekt),...t.symbole.map(u=>u.objekt),...(((n=t.zwilling)==null?void 0:n.geraete)||[]).map(u=>u.objekt),...Object.values(((i=t.waerme)==null?void 0:i.etagen)||{}).flat().map(u=>u.boden)].filter(Boolean))],this._entitaeten=[...new Set([...t.schalter,...t.symbole,...t.rolllaeden,...t.tore,...((r=t.zwilling)==null?void 0:r.geraete)||[]].map(u=>u.entity).concat(Object.values(((o=t.waerme)==null?void 0:o.etagen)||{}).flat().flatMap(u=>Bn(u).map(f=>f.entity)),(((a=t.zwilling)==null?void 0:a.geraete)||[]).flatMap(u=>u.werte||[]),t.laeuft.flatMap(u=>[u.zustand,u.leistung,u.fortschritt,u.ende].filter(Boolean)),t.nachfragen,((l=t.gute_nacht)==null?void 0:l.aus)||[],((c=t.gute_nacht)==null?void 0:c.an_lassen)||[],((h=t.gute_nacht)==null?void 0:h.skript)||[]).filter(Boolean))]}ids(){return[]}verbinde(e,t){this._etage=t,this._modell=e,this._gesehen.add(t);for(let n of this._objekte)e.objekt(n)&&this._gefunden.add(n)}aktualisiere(e){this._hass=e,this._knopf.hidden=this._b.modus!=="geraete"}zeilen(){var l;let e=this._b.config,t=((l=this._hass)==null?void 0:l.states)||{},n=e.schalter.filter(c=>c.leuchten).map(c=>c.entity),i=new Set(n.filter(c=>{var h;return((h=t[c])==null?void 0:h.state)==="on"})),r=e.symbole.filter(c=>c.etage===this._etage),o=this._objekte.filter(c=>!this._gefunden.has(c)),a=this._gesehen.size===e.etagen.length;return[["Version","0.23.0"],["Etage",this._b.etagenName(this._etage)],["Symbole",`${r.filter(c=>t[c.entity]).length} von ${r.length} in HA`],["Lampen an",`${i.size} von ${new Set(n).size}`],["Rolll\xE4den",`${e.rolllaeden.filter(c=>t[c.entity]).length} von ${e.rolllaeden.length} in HA, ${e.rolllaeden.filter(c=>{var h;return(h=this._modell)==null?void 0:h.objekt(c.objekt)}).length} im Modell dieser Etage`],...e.rolllaeden.filter(c=>t[c.entity]).map(c=>{var h,u;return[c.entity,`${t[c.entity].state}, Position ${(u=(h=t[c.entity].attributes)==null?void 0:h.current_position)!=null?u:"fehlt"}`]}),...e.ausBereichen?[["Stockwerke",e.ausBereichen.stock.map(([c,h])=>`${c}: ${h}`).join(", ")||"keins zugeordnet"],["R\xE4ume mit Bereich",`${e.ausBereichen.bericht.da} von ${e.ausBereichen.bericht.alle}, Etagen erst nach dem ersten \xD6ffnen`],["Ohne Bereich",e.ausBereichen.bericht.ohne.join(", ")||"keine"],["Bereich nicht eindeutig",e.ausBereichen.bericht.mehrdeutig.join(", ")||"keine"],["Mehrere F\xFChler, keiner gew\xE4hlt",e.ausBereichen.bericht.unklar.join(", ")||"keine"]]:[],["Nicht in HA",this._entitaeten.filter(c=>!t[c]).join(", ")||"keine"],["Nicht im Modell",a?o.join(", ")||"keine":"erst nach dem \xD6ffnen aller Etagen bekannt"]]}_seite(){let e=this.zeilen();return{titel:"Diagnose",unter:"Hilft, wenn etwas nicht angezeigt wird",inhalt:[...e.map(([t,n])=>Xe(t,String(n))),this._b.kopierKnopf("Diagnose kopieren",()=>e.map(t=>t.join(": ")).join(`
`))]}}loese(){this._knopf.remove()}};var bh=s=>typeof s=="string"&&s.startsWith("sensor.")?s:null,$M={solar:"Solar",grid:"Netz",battery:"Akku",home:"Haus"};function Cp(s){let e={solar:[],grid:[],battery:[],home:[]},t=[];for(let a of(s==null?void 0:s.energy_sources)||[]){if(!e[a==null?void 0:a.type])continue;let l=bh(a.stat_rate);l?e[a.type].push({entity:l,umgekehrt:!1,name:a.name?String(a.name):null,ort:null,...bh(a.stat_soc)?{stand:a.stat_soc}:{}}):t.push(a.name?String(a.name):$M[a.type])}let n=a=>a.length>1?{teile:a,ort:null}:a[0]||null,i=((s==null?void 0:s.device_consumption)||[]).filter(a=>bh(a==null?void 0:a.stat_rate)),r=new Set(i.map(a=>a.stat_consumption)),o=a=>a.included_in_stat&&r.has(a.included_in_stat);return{pv:e.solar,netz:n(e.grid),akku:n(e.battery),haus:e.home[0]||null,fehlt:[...new Set(t)],geraete:i.filter(a=>!o(a)).map(a=>({entity:a.stat_rate,name:a.name?String(a.name):null})),ohne:i.filter(o).map(a=>a.stat_rate)}}var XM="http://www.w3.org/2000/svg",Ka=18,Za=(s,e)=>{let t=document.createElementNS(XM,s);return e&&t.setAttribute("class",e),t};function jM(s,e,t){let n=e+(t-e)*.55,[i,r,o,a,l,c]=[0,0,0,0,0,0];for(let u=0;u+8<s.length;u+=9){let f=(s[u+1]+s[u+4]+s[u+7])/3;if(f<n)continue;let[d,g,_,p,m,v]=[s[u+3]-s[u],s[u+4]-s[u+1],s[u+5]-s[u+2],s[u+6]-s[u],s[u+7]-s[u+1],s[u+8]-s[u+2]],y=Math.hypot(g*v-_*m,_*p-d*v,d*m-g*p),S=(s[u]+s[u+3]+s[u+6])/3,I=(s[u+2]+s[u+5]+s[u+8])/3;i+=y,a+=y*f,r+=y*S,o+=y*I,l+=y*S*S,c+=y*I*I}if(!i)return null;r/=i,o/=i;let h=(u,f)=>Math.max(2,Math.sqrt(Math.max(0,u/i-f*f)));return{x:r,y:a/i,z:o,bx:h(l,r),bz:h(c,o)}}var Ja=class{constructor(e){this._b=e,this._c=e.config,this._linien=new Map,this._ruhig=Fn()||e.config.leistung==="niedrig",this._bild=Za("svg","stromlinien"),this._bild.setAttribute("aria-hidden","true"),this._bild.style.display="none",e.schilder.ebene.prepend(this._bild),this._knopf=dn("strom",dt("strom"),"Strom",()=>this._schalte()),this._knopf.append(D("span","watt","Strom")),this._wert=Me("stromwert",void 0,()=>e.blatt.oeffne("strom")),this._wert.append(dt("strom"),D("span","","")),this._wert.hidden=!0,e.ecke.append(this._wert),this._karte=Me("strominfo",void 0,()=>e.blatt.oeffne("strom")),this._satz=D("strong","",""),this._karte.append(this._satz,D("span","","")),this._karte.hidden=!0,e.leiste.append(this._knopf),e.unten.append(this._karte),e.blatt.melde("strom",()=>this._seite()),this._nach=()=>this._lege(),e.viewer.nachBild.add(this._nach)}get _an(){return this._b.modus==="strom"}ids(e){let t=e==null?void 0:e.entities;return(!this._liste||this._reg!==t)&&(this._reg=t,this._liste=cp(e,this._c),this._ids=["sun.sun",...new Set([...uh(this._c.energie),...this._liste.flatMap(n=>[...n.fest,...n.dazu])])]),this._ids}verbinde(e,t){this._modell=e,this._etage=t,this._orte=null,this._sig=""}aktualisiere(e){var l;this.ids(e),this._hass=e,this._gefragt||this._frage(),this._stand=lp(e,this._c),this._wer=hp(e,this._c,this._liste);let{haus:t}=this._stand,n=this._an,i=up(this._stand),r=t&&t.w!==null?zt(t.w):"Strom";this._knopf.lastChild.textContent!==r&&(this._knopf.lastChild.textContent=r),this._wert.lastChild.textContent!==r&&(this._wert.lastChild.textContent=r),this._wert.hidden=r==="Strom",this._wert.setAttribute("aria-label",`Verbrauch jetzt: ${r}`),this._knopf.setAttribute("aria-label",`Strom, ${i}`),this._knopf.setAttribute("aria-pressed",String(n)),this._karte.hidden=!n;let o=fh(this._stand),a=`${o===null?"":`Gerade ${o} % autark. `}Was braucht Strom?`;this._karte.lastChild.textContent!==a&&(this._karte.lastChild.textContent=a),this._satz.textContent!==i&&(this._satz.textContent=i),this._zeichneLinien(n&&this._etage===this._b.config.uebersicht),this._b.schilder.setze("strom",n?this._etage===this._b.config.uebersicht?this._knoten():this._hier():[]),((l=this._b.blatt.offen)==null?void 0:l.art)==="strom"&&this._b.blatt.aktualisiere()}async _frage(){var n;if(!this._c.energie.automatisch||!((n=this._hass)!=null&&n.callWS))return;this._gefragt=!0;let e;try{e=Cp(await this._hass.callWS({type:"energy/get_prefs"}))}catch{return}let t=JSON.stringify(e);this._weg||t===this._ha||(this._ha=t,this._c={...this._c,energie:{...this._c.energie,...e}},this._liste=null,this._orte=null,this._sig="",this._modell&&this.aktualisiere(this._hass))}_schalte(){if(this._an){this._b.blatt.zeigt("strom")&&this._b.blatt.schliesse(),this._b.setzeModus("normal");return}this._frage(),this._b.setzeModus("strom");let{uebersicht:e}=this._b.config;e&&this._etage!==e&&!this._hier().length&&this._b.wechsle(e)}_hier(){return(this._wer||[]).filter(e=>{var t;return((t=e.ort)==null?void 0:t.etage)===this._etage&&e.w!==null}).map(e=>{var n;let t=(n=this._modell)==null?void 0:n.ort(e.ort);return t&&{id:e.entity,p:t,text:`${e.name} ${zt(e.w)}`,ganz:!0,klasse:`kwatt${e.w<1?" weg":""}`,titel:`${e.name}: ${zt(e.w)}`,tippen:()=>this._b.info(e.entity),halten:()=>this._b.info(e.entity)}}).filter(Boolean)}_stelle(e){var n;if(!e)return null;if(e.objekt)return this._modell.ort(e);if(!Number.isFinite(e.x))return null;let t=!e.etage||e.etage===this._etage?0:Number((n=this._b.config.zwilling)==null?void 0:n.hoehen[e.etage]);return Number.isFinite(t)?new k(e.x,e.y+t,e.z):null}_plaetze(){var a,l,c;if(this._orte)return this._orte;let{energie:e}=this._c,{min:t,max:n}=this._modell.kasten,i=jM(Pn(this._modell.netze),t.y,n.y)||{x:(t.x+n.x)/2,y:n.y,z:(t.z+n.z)/2,bx:(n.x-t.x)/4,bz:(n.z-t.z)/4},r=h=>t.y+(i.y-t.y)*h,o=new Map([["haus",this._stelle((a=e.haus)==null?void 0:a.ort)||new k(i.x,r(.3),i.z)]]);return e.pv.forEach((h,u)=>o.set(`pv${u}`,this._stelle(h.ort)||this._stelle(Js(this._c,h.entity))||new k(i.x+(u-(e.pv.length-1)/2)*i.bx,i.y+.3,i.z-i.bz))),o.set("netz",this._stelle((l=e.netz)==null?void 0:l.ort)||new k(i.x-i.bx*2,r(.15),i.z+i.bz*1.7)),o.set("akku",this._stelle((c=e.akku)==null?void 0:c.ort)||new k(i.x+i.bx*1.8,r(.15),i.z+i.bz*1.8)),this._orte=o}_knoten(){let{pv:e,netz:t,akku:n,haus:i}=this._stand,r=this._plaetze(),o=()=>this._b.blatt.oeffne("strom"),a=(l,c,h,u,f,d=o)=>({id:l,p:r.get(l),text:`${c} ${h===null?"\u2013":zt(h)}`,ganz:!0,rand:!0,klasse:`kwatt ${u}${h===null?" weg":""}`,titel:`${c}: ${h===null?"kein Wert":zt(h)}`,rang:f,tippen:d,halten:d});return[...e.map((l,c)=>a(`pv${c}`,l.name,l.w,"pv",1,()=>this._b.info(l.entity))),...t?[a("netz",t.w<-pn?"Ins Netz":"Netz",t.w,t.w<-pn?"pv":"netz",1)]:[],...n?[a("akku",n.w<-pn?"Akku l\xE4dt":"Akku",n.w,"akku",1)]:[],...i?[a("haus","Haus",i.w,"haus",2)]:[]]}_zeichneLinien(e){if(this._bild.style.display=e?"":"none",this._zeigen=e,!e)return;let t=new Set;for(let n of fp(this._stand)){t.add(n.id);let i=this._linien.get(n.id);i||(i={g:Za("g"),wege:["rand","ader","strom"].map(a=>Za("path",a)),pfeil:Za("path","pfeil")},i.pfeil.setAttribute("d","M-5 -7L4 0L-5 7"),i.g.append(...i.wege,i.pfeil),this._bild.append(i.g),this._linien.set(n.id,i));let r=dp(n.w),o=`fluss ${n.farbe} s${r}${this._ruhig||!r?" steht":""}`;i.g.getAttribute("class")!==o&&i.g.setAttribute("class",o),i.hin!==n.hin&&(i.hin=n.hin,this._sig="")}for(let[n,i]of this._linien)t.has(n)||(i.g.remove(),this._linien.delete(n));this._lege()}_lege(){if(!this._zeigen||!this._modell)return;let{viewer:e}=this._b,t=e.kamera;t.updateMatrixWorld();let n=`${t.matrixWorld.elements}|${t.projectionMatrix.elements}|${[...this._linien.keys()]}|${e.leinwand.clientWidth}|${e.leinwand.clientHeight}`;if(n===this._sig)return;this._sig=n;let i=this._plaetze(),r=i.get("haus");for(let[o,a]of this._linien){let[l,c]=a.hin?[i.get(o),r]:[r,i.get(o)],h=l.clone().add(c).multiplyScalar(.5);h.y=Math.max(l.y,c.y)+l.distanceTo(c)*.12;let u=[],f=!0;for(let p=0;p<=Ka;p+=1){let m=p/Ka,v=1-m,y=new k().addScaledVector(l,v*v).addScaledVector(h,2*v*m).addScaledVector(c,m*m);f&&(f=y.clone().applyMatrix4(t.matrixWorldInverse).z<-t.near),u.push(e.projiziere(y))}if(a.g.style.display=f?"":"none",!f)continue;let d=`M${u.map(p=>`${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}`;for(let p of a.wege)p.setAttribute("d",d);let g=u[Ka/2],_=u[Ka/2+1];a.pfeil.setAttribute("transform",`translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${(Math.atan2(_.y-g.y,_.x-g.x)*180/Math.PI).toFixed(1)})`)}}_seite(){var I;if(!this._stand)return null;let{pv:e,netz:t,akku:n,haus:i}=this._stand,r=this._wer,o=[],a=(T,A)=>T.w===null?T.grund:A(T.w),l=(T,A,x)=>Xe(T,A,x?()=>this._b.info(x):null),{energie:c}=this._c,h=T=>{var A,x;return((x=((A=T==null?void 0:T.teile)==null?void 0:A[0])||T)==null?void 0:x.entity)||(T==null?void 0:T.plus)},u=[...e.map(T=>l(T.name,a(T,zt),T.entity)),...n?[l(`Akku${n.stand===null?"":`, ${Math.round(n.stand)} %`}`,a(n,T=>T>pn?`gibt ${zt(T)} ab`:T<-pn?`l\xE4dt mit ${zt(T)}`:"ruht"),h(c.akku))]:[],...t?[l("Netz",a(t,T=>T>pn?`${zt(T)} Bezug`:T<-pn?`${zt(T)} Einspeisung`:"0 W"),h(c.netz))]:[]];u.length&&o.push(D("h3","","Woher"),...u);let f=r.filter(T=>T.w>=1),d=r.filter(T=>T.w!==null&&T.w<1),g=r.filter(T=>T.w===null),_=f.reduce((T,A)=>T+A.w,0),p=i&&i.w!==null&&i.w-_>=1?i.w-_:0,m=Math.max(_+p,1),v=(T,A,x)=>{let M=x?Me("verbrauch",void 0,x):D("div","verbrauch"),b=D("i","anteil");return b.style.width=`${Math.max(1,100*A/m).toFixed(1)}%`,M.append(D("span","",T),D("b","",zt(A)),b),M},y=T=>()=>{let A=T.ort;if(!(A!=null&&A.etage)||!(A.objekt||Number.isFinite(A.x))){this._b.info(T.entity);return}this._b.rahmen.classList.contains("schmal")&&this._b.blatt.schliesse(),this._b.zeigeOrt(A)};(r.length||p)&&o.push(D("h3","","Was braucht gerade Strom")),o.push(...f.map(T=>v(T.name,T.w,y(T)))),p&&o.push(v(r.length?"\xDCbriges Haus":"Haus",p)),!f.length&&!p&&r.length&&o.push(D("small","","Gerade nichts Messbares")),d.length&&o.push(D("small","absatz",`Ohne Verbrauch: ${d.map(T=>T.name).join(", ")}`)),g.length&&o.push(D("h3","","Kein Wert"),...g.map(T=>Xe(T.name,T.grund,()=>this._b.info(T.entity)))),(I=c.fehlt)!=null&&I.length&&o.push(D("small","absatz",`In den Energieeinstellungen von Home Assistant fehlt der Leistungssensor f\xFCr: ${c.fehlt.join(", ")}`));let S=fh(this._stand);return{titel:i&&i.w!==null?`Haus braucht ${zt(i.w)}`:"Strom",unter:i&&i.w===null?`Hausverbrauch unbekannt: ${i.grund}`:S!==null?`Davon ${S} % nicht aus dem Netz`:"",inhalt:o}}loese(){this._weg=!0,this._b.viewer.nachBild.delete(this._nach),this._modell=null,this._bild.remove(),this._knopf.remove(),this._wert.remove(),this._karte.remove()}};var Qa=class{constructor(e){this._viewer=e.viewer,this._schalter=e.config.schalter.filter(t=>t.farben),this._teile=[]}ids(){return this._schalter.map(e=>e.entity)}verbinde(e){var t;this._teile=[];for(let n of this._schalter)for(let i of n.objekte)(t=e.objekt(i))==null||t.traverse(r=>{if(!r.isMesh||Array.isArray(r.material)||r.material.transparent&&n.entity.startsWith("light."))return;let o=e.eigenesMaterial(r);this._teile.push({s:n,m:o,farbe:o.color.clone(),schein:o.emissive.clone(),deckung:o.opacity})})}aktualisiere(e){var t,n;for(let{s:i,m:r,farbe:o,schein:a,deckung:l}of this._teile){let c=i.farben.get(String((n=(t=e==null?void 0:e.states)==null?void 0:t[i.entity])==null?void 0:n.state));r.color.copy(c?new fe(c):o),r.emissive.copy(c?new fe(c).multiplyScalar(.45):a),r.transparent&&(r.opacity=c?Math.max(l,.5):l)}this._viewer.zeichne()}loese(){this._teile=[]}};var YM=s=>typeof s=="string"&&(/^https?:\/\//i.test(s)||/^\/(?!\/)/.test(s)),qM=s=>`seit ${s.toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}`,Pp=(s,e,t)=>`${s} ${s===1?e:t}`,el=class{constructor(e){this._b=e,this._z=e.config.zwilling,this._geraete=La(e.config),this._stand=[],this._stoer=dn("stoer",dt("warnung"),"",()=>e.blatt.oeffne("meldungen")),this._stoer.hidden=!0,e.unten.append(this._stoer),e.blatt.melde("geraet",t=>this._datenblatt(t),{beimSchliessen:t=>e.schilder.fokus("geraete",t)}),e.blatt.melde("meldungen",()=>this._uebersicht()),e.lage.meldungen=()=>{let t=this._stand.filter(n=>n.m.length);return{gefahr:t.some(n=>n.m[0].gefahr),stufe:t.some(n=>n.m[0].stufe==="stoerung")?"stoerung":t.length?"warnung":null,zeilen:this._uebersicht().inhalt}},this._uhr=setInterval(()=>{!document.hidden&&this._modell&&this.aktualisiere(this._hass)},3e4)}ids(e){var n;let t=e==null?void 0:e.entities;if(!this._ids||this._reg!==t){this._reg=t;let i=new Set(["sun.sun"]);for(let r of this._geraete){for(let o of Zs(r))for(let a of qs(e,o))i.add(a);for(let o of[...r.werte||[],...(r.stoerung||[]).map(a=>a.entity),(n=r.wartung)==null?void 0:n.entity])o&&i.add(o)}this._ids=[...i]}return this._ids}verbinde(e,t){this._modell=e,this._etage=t}_ort(e){if(e.etage===this._etage||e.objekt)return this._modell.ort(e);let t=this._z.hoehen[e.etage];return t===void 0||e.x===void 0?null:new k(e.x,e.y+Number(t),e.z)}aktualisiere(e){var c,h,u,f;this._hass=e,this._stand=rp(this._geraete,e,this._z);let t=this._stand.filter(d=>d.m.length),n=t.filter(d=>d.m[0].gefahr).sort((d,g)=>ji(d.m[0])-ji(g.m[0])),i=t.filter(d=>d.m[0].stufe==="stoerung").length-n.length,r=t.length-i-n.length;this._stoer.hidden=!t.length,this._stoer.classList.toggle("rot",i+n.length>0);let o=n.length?nn[n[0].m[0].gefahr].knopf:"warnung";o!==this._bild&&(this._bild=o,this._stoer.firstChild.replaceWith(dt(o)));let a=t.length===1?`${Ks(e,t[0].g)}: ${t[0].m[0].text}`:[...In.map(d=>{let g=n.filter(_=>_.m[0].gefahr===d);return g.length&&`${nn[d].kurz}${g.length===1?`: ${Ks(e,g[0].g)}`:` an ${g.length} Stellen`}`}),i&&Pp(i,"St\xF6rung","St\xF6rungen"),r&&Pp(r,"Warnung","Warnungen")].filter(Boolean).join(", ");this._stoer.lastChild.textContent=a,this._stoer.setAttribute("aria-label",a),this._stoer.title=a;let l=[];for(let{g:d,m:g}of this._stand){let _=(c=g[0])==null?void 0:c.gefahr;if(this._b.waermeAktiv()&&!_)continue;let v=(d.etage===this._etage?g.length||this._b.modus==="geraete"&&d.eingetragen:g.length&&this._etage===this._b.config.uebersicht)?this._ort(d):null;if(!v)continue;let y=((h=g[0])==null?void 0:h.stufe)||"info",S=()=>this._b.oeffneNeben("geraet",d.id,this._b.schilder.lage("geraete",d.id));l.push({id:d.id,p:v,text:y==="info"?"i":"!",icon:_?nn[_].alarm:null,klasse:`nadel ${y}${_?" gefahr":""}`,rang:_?5+In.length-In.indexOf(_):{stoerung:4,warnung:3,info:2}[y],titel:`${Ks(e,d)}${_?`, ${Ys(_)}`:{stoerung:", St\xF6rung",warnung:", Warnung",info:""}[y]}`,tippen:S,halten:S})}this._b.schilder.setze("geraete",l),this._fahreHin(),(f=(u=this._b.lage).neu)==null||f.call(u),this._b.blatt.aktualisiere()}_fahreHin(){let e=this._hin&&this._geraete.find(n=>n.id===this._hin);if(!e||e.etage!==this._etage)return;this._hin=null;let t=this._ort(e);t&&this._b.viewer.fahreZu(t)}_uebersicht(){let e=this._stand.filter(t=>t.m.length).sort((t,n)=>ji(t.m[0])-ji(n.m[0]));return{titel:"Meldungen",unter:e.length?"Antippen zeigt das Ger\xE4t im Modell":"Alles in Ordnung",inhalt:e.map(({g:t,m:n})=>Xe(`${n[0].gefahr?nn[n[0].gefahr].zeile:n[0].stufe==="stoerung"?"\u2757":"\u26A0\uFE0F"} ${Ks(this._hass,t)}, ${this._b.etagenName(t.etage)}`,n[0].text,()=>{this._b.modus==="waerme"&&this._b.setzeModus("normal"),this._hin=t.id,t.etage!==this._etage?this._b.wechsle(t.etage):this._fahreHin(),this._b.blatt.oeffne("geraet",t.id)}))}}_datenblatt(e){var g,_,p,m;let t=this._stand.find(v=>v.g.id===e);if(!t)return null;let{g:n,m:i}=t,r=this._hass||{},o=r.entities||{},a=Zs(n)[0],l=(_=r.devices)==null?void 0:_[(g=o[a])==null?void 0:g.device_id],c=[];for(let v of i){let y=D("div",`meldung-zeile ${v.stufe}`,v.text);v.seit&&y.append(D("small","",qM(v.seit))),c.push(y)}let h=(p=n.werte)!=null&&p.length?n.werte:n.entity?qs(r,n.entity).filter(v=>{var y,S;return((y=r.states)==null?void 0:y[v])&&!((S=o[v])!=null&&S.entity_category)}).slice(0,8):[];h.length&&c.push(D("h3","","Werte"),...h.map(v=>{var y;return Xe(je(r,{entity:v}),en(r,v),(y=r.states)!=null&&y[v]?()=>this._b.info(v):null)}));let u=l&&!n.messung?{Hersteller:l.manufacturer,Typ:l.model,Firmware:l.sw_version}:{};for(let[v,y]of Object.entries(n.info||{}))(y||!u[v])&&(u[v]=y);l&&n.messung&&(u["Gemessen \xFCber"]=[l.manufacturer,l.model].filter(Boolean).join(" "));let f=Object.entries(u).filter(([v,y])=>y||v in(n.info||{}));if(f.length&&c.push(D("h3","","Ger\xE4tedaten"),...f.map(([v,y])=>Xe(v,y?String(y):""))),n.wartung){let{letzte:v,naechste:y}=lh(r,n.wartung);c.push(D("h3","",n.wartung.text||"Wartung"),Xe("Zuletzt",v?v.toLocaleDateString("de-DE"):"")),y&&c.push(Xe("N\xE4chste",y.toLocaleDateString("de-DE")))}let d=(n.anleitungen||[]).filter(v=>YM(v.url));if(d.length||n.eingetragen){c.push(D("h3","","Anleitungen"));for(let v of d){let y=D("a","",v.name||"Anleitung");y.href=v.url,y.target="_blank",y.rel="noopener noreferrer",c.push(y)}d.length||c.push(D("small","","noch keine hinterlegt"))}return n.notiz&&c.push(D("h3","","Notiz"),D("div","",String(n.notiz))),l&&((m=r.user)!=null&&m.is_admin)&&c.push(Me("breit","In Home Assistant \xF6ffnen",()=>{history.pushState(null,"",`/config/devices/device/${l.id}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))})),{titel:Ks(r,n),unter:this._b.etagenName(n.etage),inhalt:c}}loese(){clearInterval(this._uhr),this._modell=null,this._stoer.remove()}};async function Ip(s,{signal:e,fortschritt:t,stille:n=45e3,holen:i=fetch}={}){var h;let r=new AbortController,o=()=>r.abort();e!=null&&e.aborted&&o(),e==null||e.addEventListener("abort",o);let a,l=!1,c=()=>{clearTimeout(a),a=setTimeout(()=>{l=!0,r.abort()},n)};try{c();let u=await i(s,{signal:r.signal});if(!u.ok)throw new Error(`HTTP ${u.status}`);let f=u.headers.get("content-encoding")?0:Number(u.headers.get("content-length"))||0;if(!((h=u.body)!=null&&h.getReader))return await u.arrayBuffer();let d=u.body.getReader(),g=[],_=0;for(;;){c();let{done:v,value:y}=await d.read();if(v)break;g.push(y),_+=y.length,e!=null&&e.aborted||t==null||t(_,f)}let p=new Uint8Array(_),m=0;for(let v of g)p.set(v,m),m+=v.length;return p.buffer}catch(u){throw l&&!(e!=null&&e.aborted)?new Error(`STILLE ${Math.round(n/1e3)}`):u}finally{clearTimeout(a),e==null||e.removeEventListener("abort",o)}}async function kp(s,e){let t=await Ip(s,e),[n,i]=new Uint8Array(t,0,Math.min(2,t.byteLength));return n!==31||i!==139?t:typeof DecompressionStream=="undefined"?Ip(s.replace(/\.gz(?=$|[?#])/,""),e):new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Lp(s,e){let t=n=>(n/1e6).toFixed(1).replace(".",",");return e>=s&&e?`Modell wird geladen \u2026 ${Math.floor(s/e*100)} % von ${t(e)} MB`:`Modell wird geladen \u2026 ${t(s)} MB`}var Np=256,KM=4096,ZM=4,Dp=s=>{var e;return Number((e=s==null?void 0:s.attributes)==null?void 0:e.supported_features)||0};function Up(s,e){return s.startsWith("media_player.")?Dp(e)&Np?!["off","standby","unavailable","unknown"].includes(e.state):["playing","buffering"].includes(e==null?void 0:e.state):(e==null?void 0:e.state)==="on"}var vh=(s,e)=>{var t;return(t=s==null?void 0:s.states)==null?void 0:t[e]},Op=s=>{var t;let e=(t=s==null?void 0:s.attributes)==null?void 0:t.current_position;return Number.isFinite(e)?e>0:(s==null?void 0:s.state)==="open"||(s==null?void 0:s.state)==="opening"};function Fp(s,e,t){var d,g;let n=e.gute_nacht,i=_=>je(s,_),r=_=>_.sort((p,m)=>p.name.localeCompare(m.name,"de")),o=new Map(t.map(_=>[_.entity,_])),a=_=>o.get(_)||{entity:_,name:null,orte:[]},l=[],c=[];for(let _ of t){if(_.entity.startsWith("lock.")){let m=Lt(s,_.entity),v=(g=(d=s==null?void 0:s.states)==null?void 0:d[_.entity])==null?void 0:g.state;m.art!=="ok"?c.push({name:i(_),e:_}):["locked","locking"].includes(v)||l.push({name:i(_),e:_,text:v==="jammed"?"klemmt":"nicht abgeschlossen"});continue}let p=Dr(s,_.entity,_.tor);p!=null&&p.offen?l.push({name:i(_),e:_,text:"offen",art:p.art}):p&&p.offen===null&&c.push({name:i(_),e:_})}let h=new Set([...e.nachfragen,...n.an_lassen]),u=[],f=[];for(let _ of new Set([...t.filter(p=>p.licht).map(p=>p.entity),...n.aus,...h])){let p=a(_),m=vh(s,_);n.aus.includes(_)&&Lt(s,_).art!=="ok"&&c.push({name:i(p),e:p}),Up(_,m)&&(h.has(_)||!n.aus.includes(_)&&!p.schalten?f.push({name:i(p),e:p}):u.push({id:_,name:i(p),e:p,art:"aus",an:!0}))}if(r(u),n.rolllaeden){let _=!l.some(p=>["Fenster","T\xFCr"].includes(p.art));u.push(...r(t.filter(p=>p.rollladen&&!h.has(p.entity)&&Lt(s,p.entity).art==="ok"&&Op(s.states[p.entity])).map(p=>({id:p.entity,name:i(p),e:p,art:"zu",an:_}))))}return n.skript&&Lt(s,n.skript).art!=="fehlt"&&u.push({id:n.skript,name:i({entity:n.skript}),e:a(n.skript),art:"skript",an:!0}),{offen:r(l),stumm:r(c),aus:u,bleibt:r(f)}}function Bp(s,e){let t=vh(s,e.id);return e.art==="skript"?!1:e.art==="zu"?(t==null?void 0:t.state)!=="closing"&&Op(t):Up(e.id,t)}var zp=(s,e,t)=>s?[`${s} ${s===1?e:t}`]:[];function Mh(s,e=!1){let t=i=>s.filter(r=>r.art===i).length,n=s.find(i=>i.art==="skript");return[...zp(t("aus"),...e?["ausschalten","ausschalten"]:["aus","aus"]),...zp(t("zu"),`Rollladen zu${e?"fahren":""}`,`Rolll\xE4den zu${e?"fahren":""}`),...n?[`${n.name} starten`]:[]].join(", ")}function Hp(s,e){var i;let t=new Map,n=[];for(let r of e){let o=vh(s,r.id),a=r.id.split(".")[0],l=Dp(o),c=r.art==="zu"?"close_cover":r.art==="skript"?"turn_on":a==="media_player"&&!(l&Np)?l&KM?"media_stop":"media_pause":"turn_off",h=`${a}.${c}`;t.has(h)||t.set(h,{bereich:a,dienst:c,ids:[]}),t.get(h).ids.push(r.id);let u=r.art==="aus"?wa(r.id,o):null,f=(i=o==null?void 0:o.attributes)==null?void 0:i.current_position;u?n.push(u):r.art==="zu"&&l&ZM&&Number.isFinite(f)&&n.push({bereich:a,dienst:"set_cover_position",daten:{entity_id:r.id,position:f}})}return{aufrufe:[...t.values()].map(({bereich:r,dienst:o,ids:a})=>({bereich:r,dienst:o,daten:{entity_id:a.length===1?a[0]:a}})),vorher:n}}var JM={UG:"Untergeschoss",KG:"Kellergeschoss",EG:"Erdgeschoss",OG:"Obergeschoss",DG:"Dachgeschoss"},wh=s=>s.titel||JM[s.name]||s.name,Vp=/^(ug|kg|keller|untergeschoss|kellergeschoss)/i,Gp=s=>Vp.test(s.name)||Vp.test(s.id)?-1:/^(eg|erdgeschoss)/i.test(s.name)?0:/^(dg|dach)/i.test(s.name)?9:1;function Wp({etagen:s,uebersicht:e,zwilling:t}){let n=(t==null?void 0:t.hoehen)||{},i=s.filter(c=>c.id!==e),r=i.every(c=>Number.isFinite(n[c.id])),o=c=>r?n[c.id]:Gp(c),a=[...i].sort((c,h)=>o(h)-o(c)),l=a.filter(c=>Gp(c)<0).length;return{ids:a.map(c=>c.id),unten:Math.min(l,Math.max(0,a.length-1))}}function QM(s,e,t,n=new Set){let i=(s==null?void 0:s.states)||{},r=[],o=e.filter(u=>i[u]),a=o.filter(u=>i[u].state==="on").length;a?r.push(`${a} ${a===1?"Licht":"Lichter"} an`):o.length&&r.push("Kein Licht an");let l=new Map,c=0,h=0;for(let u of t){let f=Dr(s,u,n.has(u));f&&(f.offen&&l.set(f.art,(l.get(f.art)||0)+1),f.offen===null?h+=1:c+=1)}for(let[u,f]of l)r.push(`${f} ${u==="T\xFCr"&&f>1?"T\xFCren":u==="Tor"&&f>1?"Tore":u} offen`);return!l.size&&c&&!h&&r.push("alles zu"),r.join(", ")}function Sh(s){let e=t=>t.orte.find(n=>n.etage!==null&&n.etage!==s.config.uebersicht);return{wo:t=>{let n=e(t);return n?s.etagenName(n.etage):""},hin:t=>()=>{let n=e(t);n?s.zeigeOrt(n):s.info(t.entity)}}}var tl=class{constructor(e){this._b=e,this._lichter=[],this._sensoren=[],this._alle=$s(e.config),this._weg=Sh(e),this._tore=new Set(e.config.tore.map(t=>t.entity)),e.lage.neu=()=>this._zeige(),e.blatt.melde("lage",()=>this._seite())}ids(){return this._alle.map(e=>e.entity)}verbinde(e,t){let n=t===this._b.config.uebersicht,i=this._alle.filter(r=>n||r.orte.some(o=>o.etage===null?e.objekt(o.objekt):o.etage===t));this._lichter=i.filter(r=>r.licht).map(r=>r.entity),this._sensoren=i.map(r=>r.entity).filter(r=>/^(binary_sensor|cover)\./.test(r))}aktualisiere(e){this._hass=e,this._zeige()}_kontakte(){let e=this._alle.map(n=>({e:n,o:Dr(this._hass,n.entity,n.tor)})).filter(n=>n.o),t=n=>e.filter(i=>i.o.offen===n).map(i=>i.e);return{offen:t(!0),unklar:t(null),da:e.length>0}}_zeige(){var c,h,u,f;let{meldungen:e}=this._b.lage,{offen:t,unklar:n}=this._kontakte(),i=e?e().stufe:null,r=!!(e&&((c=this._hass)!=null&&c.states)&&!i&&!t.length&&!n.length),o=QM(this._hass,this._lichter,this._sensoren,this._tore);r&&(o=["Alles gut",o.replace(/(, )?alles zu$/,"").replace(/^Kein/,"kein")].filter(Boolean).join(", "));let a=this._b.stand,l=i||(r?"gut":"");a.textContent!==o&&a.replaceChildren(...o?[D("i","punkt"),D("span","",o)]:[]),a.dataset.lage!==l&&(a.dataset.lage=l),a.hidden=!o,this._b.lage.satz={text:o,farbe:l},(u=(h=this._b.lage).ruhe)==null||u.call(h),((f=this._b.blatt.offen)==null?void 0:f.art)==="lage"&&this._b.blatt.aktualisiere()}_seite(){var g;let e=this._hass,t=(e==null?void 0:e.states)||{},{meldungen:n}=this._b.lage,{offen:i,unklar:r,da:o}=this._kontakte(),a=(n==null?void 0:n())||{zeilen:[]},l=js(e,this._alle.filter(_=>{var p;return _.licht&&((p=t[_.entity])==null?void 0:p.state)==="on"})),{wo:c,hin:h}=this._weg,u=[];a.zeilen.length&&u.push(D("h3","","Meldungen"),...a.zeilen),i.length&&u.push(D("h3","","Offen"),...js(e,i).map(_=>Xe(je(e,_),c(_)||"offen",h(_)))),r.length&&u.push(D("h3","","Antwortet nicht"),...js(e,r).map(_=>Xe(je(e,_),c(_)||"unbekannt",h(_))));let f=((g=this._b.lage.arbeit)==null?void 0:g.laufend())||[];if(f.length&&u.push(D("h3","","L\xE4uft gerade"),...f),l.length){u.push(D("h3","",l.length===1?"1 Licht an":`${l.length} Lichter an`),...l.map(p=>{let m=[c(p),Xs(t[p.entity])&&`${Xs(t[p.entity])} %`].filter(Boolean).join(", ");return p.schalten?fa(je(e,p),m,{an:!0,info:h(p),schalten:()=>this._b.fuehreAus({entity:p.entity,name:p.name,tippen:"schalten"},"tippen")}):Xe(je(e,p),m||"an",h(p))}));let _=l.filter(p=>p.schalten&&!this._b.config.nachfragen.includes(p.entity)).map(p=>p.entity);_.length>1&&u.push(Me("breit","Alle Lichter ausschalten",()=>this._b.schalte(_,!1,`${_.length} Lichter aus`)))}let d=!a.zeilen.length&&!i.length&&!r.length;return{titel:d&&n?"Alles gut":"Was ist los?",unter:d?o?"Keine Meldung, alles zu":"Keine Meldung":"Ganzes Haus. Antippen zeigt die Stelle",inhalt:u}}loese(){this._b.stand.replaceChildren()}};var ew=1e4,nl=class{constructor(e){this._b=e,this._c=e.config.gute_nacht,this._alle=$s(e.config),this._weg=Sh(e),this._wahl=new Map,this._knopf=dn("nacht",dt("mond"),"Nacht",()=>e.blatt.oeffne("nacht")),this._knopf.setAttribute("aria-label","Gute Nacht"),this._knopf.title="Gute Nacht",e.leiste.append(this._knopf),e.blatt.melde("nacht",()=>this._seite(),{beimSchliessen:()=>this._vergiss()})}ids(){return[...new Set([...this._alle.map(e=>e.entity),...this._c.aus,...this._c.an_lassen,...this._b.config.nachfragen,...this._c.skript?[this._c.skript]:[]])]}verbinde(){}aktualisiere(e){var t;this._hass=e,((t=this._b.blatt.offen)==null?void 0:t.art)==="nacht"&&this._b.blatt.aktualisiere()}_vergiss(){clearTimeout(this._uhr),this._lauf=null,this._wahl.clear()}_los(e){let{aufrufe:t,vorher:n}=Hp(this._hass,e);clearTimeout(this._uhr),this._lauf={posten:e,spaet:!1},this._uhr=setTimeout(()=>{this._lauf&&(this._lauf.spaet=!0,this._b.blatt.aktualisiere())},ew),this._b.rufe(`Gute Nacht: ${Mh(e)}`,t,n),this._b.blatt.aktualisiere()}_seite(){var c;let e=Fp(this._hass,this._b.config,this._alle),{wo:t,hin:n}=this._weg,i=[],r=this._lauf?this._lauf.posten.filter(h=>Bp(this._hass,h)):[];this._lauf&&!r.length&&(this._lauf.fertig=!0),(c=this._lauf)!=null&&c.fertig&&r.length&&(this._lauf=null,clearTimeout(this._uhr));let o=this._lauf,a=(h,u,f)=>{u.length&&i.push(D("h3","",h),...u.map(d=>Xe(d.name,[t(d.e),f(d)].filter(Boolean).join(", "),n(d.e))))};a("Noch offen",e.offen,h=>h.text),a("Antwortet nicht",e.stumm,()=>"bitte nachsehen");let l;if(o)o.spaet&&a("Reagiert nicht",r,h=>h.art==="zu"?"nicht zu":"noch an"),o.spaet&&r.length&&i.push(Me("breit","Noch einmal versuchen",()=>this._los(r))),l=r.length?o.spaet?`${r.length} von ${o.posten.length} nicht erledigt`:"Wird ausgeschaltet \u2026":"Erledigt";else{let h=u=>{var f;return(f=this._wahl.get(u.id))!=null?f:u.an};e.aus.length&&i.push(D("h3","","Das passiert"),...e.aus.map(u=>{let f=h(u),d=u.art==="zu"?f?"f\xE4hrt zu":"bleibt oben":u.art==="skript"?f?"wird gestartet":"wird nicht gestartet":f?"geht aus":"bleibt an";return Rd(u.name,[t(u.e),d].filter(Boolean).join(", "),{an:f,waehle:()=>{this._wahl.set(u.id,!f),this._b.blatt.aktualisiere()}})})),e.aus.some(u=>u.art==="zu"&&!u.an)&&i.push(D("small","absatz","Rolll\xE4den sind abgew\xE4hlt, solange ein Fenster oder eine T\xFCr offen steht.")),l=e.aus.length?"Pr\xFCfen und unten best\xE4tigen":e.offen.length||e.stumm.length?"Alles aus":"Alles aus und nichts offen"}if(a("Bleibt an",e.bleibt,()=>"an"),!o){let h=e.aus.filter(u=>{var f;return(f=this._wahl.get(u.id))!=null?f:u.an});h.length&&i.push(Me("breit haupt",Mh(h,!0).replace(/^\w/,u=>u.toUpperCase()),()=>this._los(h)))}return{titel:"Gute Nacht",unter:l,inhalt:i}}loese(){this._vergiss(),this._knopf.remove()}};var tw=/^\/api\/live_twin\/[^/\\?#]+\.yaml$/;function $p(s){if(typeof s!="string"||!tw.test(s))throw new Error("ha-live-twin: 'datei' muss so aussehen: /api/live_twin/karte.yaml");return s}var Xp=(s,e)=>{let{datei:t,type:n,...i}=e;return{...s,...i}};async function jp(s,e){let t=s.split("/").pop(),n=new AbortController,i=setTimeout(()=>n.abort(),45e3),r,o=null;try{r=await e(s,{signal:n.signal}),o=await r.json().catch(()=>null)}catch{throw new Error(`${t} nicht geladen, Verbindung weg.`)}finally{clearTimeout(i)}if(r.status===404)throw new Error(`${t} liegt nicht in /config/live_twin, oder die Integration HA Live Twin Core fehlt oder ist \xE4lter als 0.2.0.`);if(r.status===422)throw new Error(`${t} ist fehlerhaft. ${(o==null?void 0:o.message)||""}`.trim());if(!r.ok||!o||typeof o!="object"||Array.isArray(o))throw new Error(`${t} nicht geladen (HTTP ${r.status}).`);return o}var Yp=["pointerdown","keydown","wheel"],qp=[[0,0],[6,4],[12,8],[6,12],[0,8]],nw=s=>`${s.getHours()}:${String(s.getMinutes()).padStart(2,"0")}`;function iw(s,e,t){let n=i=>!i||["unavailable","unknown"].includes(i.state);return n(t)||!e||e.state===t.state?!1:s.startsWith("event.")?e.state!=="unavailable":!n(e)&&t.state==="on"}var sw=s=>/^(Klar|Sonnig|Teils|Bewölkt|Windig)/.test(s||"")?s[0].toLowerCase()+s.slice(1):s,il=class{constructor(e){this._b=e,this._c=e.config.ruhe,this._zuletzt=performance.now(),this._alt=new Map,this._el=D("button","ruhe"),this._el.type="button",this._el.hidden=!0,this._el.setAttribute("aria-label","Karte aufwecken"),this._uhr=D("span","ruheuhr"),this._tag=D("span","ruhetag"),this._satz=D("span","ruhesatz"),this._block=D("span","ruheblock"),this._block.append(this._uhr,this._tag,this._satz),this._el.append(this._block),this._los=()=>{clearTimeout(this._losUhr),this._losUhr=setTimeout(()=>this.wecke(),60)};for(let t of["pointerup","pointercancel","click"])this._el.addEventListener(t,this._los);e.rahmen.append(this._el),this._regung=t=>{this._zuletzt=performance.now(),this.an&&!t.composedPath().includes(this._el)&&this.wecke()};for(let t of Yp)window.addEventListener(t,this._regung,{capture:!0,passive:!0});e.lage.ruhe=()=>this._pruefe(),this._warte()}get an(){return!this._el.hidden}ids(){return["sun.sun",...this._c.temperatur?[this._c.temperatur]:[],...this._c.wecken]}verbinde(){this._da=!0}aktualisiere(e){var t;this._hass=e;for(let n of this._c.wecken){let i=(t=e==null?void 0:e.states)==null?void 0:t[n];iw(n,this._alt.get(n),i)&&this._regt(),i&&this._alt.set(n,i)}this._pruefe()}_regt(){this._zuletzt=performance.now(),this.wecke()}_gefahr(){var e,t;return!!((t=(e=this._b.lage).meldungen)!=null&&t.call(e).gefahr)}_pruefe(){this.an&&this._gefahr()?this._regt():this.an&&this._schreibe()}_warte(){clearTimeout(this._uhrwerk);let e=this._c.nach-(performance.now()-this._zuletzt);this._uhrwerk=setTimeout(()=>performance.now()-this._zuletzt>=this._c.nach?this._ruhe():this._warte(),Math.max(20,e))}_ruhe(){if(!this._da||this._gefahr()||!this._b.darfRuhen()){this._zuletzt=performance.now(),this._warte();return}this._el.hidden=!1,this._schreibe(),this._b.ruhe(!0,this._nacht()),this._tick()}wecke(){this.an&&(clearTimeout(this._uhrwerk),this._el.hidden=!0,this._b.ruhe(!1,!1),this._zuletzt=performance.now(),this._warte())}_nacht(){var e,t,n;return((n=(t=(e=this._hass)==null?void 0:e.states)==null?void 0:t["sun.sun"])==null?void 0:n.state)==="below_horizon"}_tick(){clearTimeout(this._uhrwerk),this._uhrwerk=setTimeout(()=>{this._schreibe(),this._tick()},60050-Date.now()%6e4)}_schreibe(){var h;let e=new Date,t=this._c.temperatur,n=this._b.lage.wetter,i=t?ft(this._hass,t,t.startsWith("weather.")?"temperature":void 0):(h=n==null?void 0:n.grad)!=null?h:null,r=(u,f)=>{u.textContent!==f&&(u.textContent=f)};r(this._uhr,nw(e)),r(this._tag,[e.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"}),i!==null&&`${tn(i)} drau\xDFen`,sw(n==null?void 0:n.text)].filter(Boolean).join(", "));let{text:o="",farbe:a=""}=this._b.lage.satz||{};(this._satz.dataset.lage!==a||this._satz.textContent!==o)&&(this._satz.dataset.lage=a,this._satz.replaceChildren(...o?[D("i","punkt"),D("span","",o)]:[]));let[l,c]=qp[e.getMinutes()%qp.length];this._block.style.transform=`translate(${l}px, ${c}px)`,this._b.nachts(this._nacht())}loese(){clearTimeout(this._uhrwerk),clearTimeout(this._losUhr);for(let e of Yp)window.removeEventListener(e,this._regung,{capture:!0});this.an&&(this._el.hidden=!0,this._b.ruhe(!1,!1)),this._el.remove()}};var Kp=5,Zp=2,rw=2.5,ow=72,sl=class{constructor(e,t){this._platz=e,this._viewer=t,this._schichten=new Map,this._sig=""}get ebene(){return this._platz}setze(e,t){let n=this._schichten.get(e)||new Map,i=new Map,r=n.size!==t.length;for(let o of t){let a=n.get(o.id);if(!a){let h=D("button");h.type="button",h.addEventListener("click",()=>a.e.tippen()),this._platz.append(h),a={b:h,id:o.id},r=!0}let l=o.icon?`i:${o.icon}`:`t:${o.text}`;if(a.inhalt!==l){if(a.inhalt=l,a.breite=0,o.icon){let h=D("ha-icon");h.setAttribute("icon",o.icon),a.b.replaceChildren(h)}else a.b.replaceChildren(D("span","",o.text));r=!0}let c=`schild ${o.klasse}`;a.b.className!==c&&(a.b.className=c,a.breite=0,r=!0),a.b.getAttribute("aria-label")!==o.titel&&a.b.setAttribute("aria-label",o.titel),(!a.e||!a.e.p.equals(o.p))&&(r=!0),a.e=o,n.delete(o.id),i.set(o.id,a)}for(let o of n.values())o.b.remove(),r=!0;this._schichten.set(e,i),r&&(this._sig="",this._spaeter())}_alle(){return[...this._schichten.values()].flatMap(e=>[...e.values()])}_spaeter(){this._wartet||(this._wartet=!0,queueMicrotask(()=>{this._wartet=!1,this._zu||this.platziere()}))}platziere(){let e=this._viewer.kamera,{clientWidth:t,clientHeight:n}=this._platz;if(!t||!n)return;e.updateMatrixWorld();let i=`${e.matrixWorld.elements}|${e.projectionMatrix.elements}|${t}|${n}`;if(i===this._sig)return;this._sig=i;let r=this._alle();for(let c of r)c.breite||(c.breite=c.b.offsetWidth,c.hoehe=c.b.offsetHeight);let o=new k,a=[];for(let c of r){o.copy(c.e.p).project(e);let h=c.e.rand?rw:1.02;c.sichtbar=o.z<1&&Math.abs(o.x)<h&&Math.abs(o.y)<h,c.sichtbar&&(c.x=(o.x+1)/2*t,c.y=(1-o.y)/2*n,a.push(c))}let l=a.filter(c=>c.e.ganz);for(let c=0;c<(l.length?3:1);c+=1){for(let h of l)h.x=Math.max(h.breite/2+4,Math.min(t-h.breite/2-4,h.x)),h.y=Math.max(h.hoehe/2+4,Math.min(n-h.hoehe/2-ow,h.y));aw(a)}for(let c of r)c.b.style.visibility=c.sichtbar?"":"hidden",c.sichtbar&&(c.b.style.transform=`translate(${(c.x-c.breite/2).toFixed(1)}px, ${(c.y-c.hoehe/2).toFixed(1)}px)`)}triff(e,t){var n;return((n=this._alle().filter(i=>i.sichtbar&&Math.abs(i.x-e)<=i.breite/2+Kp&&Math.abs(i.y-t)<=i.hoehe/2+Kp).sort((i,r)=>(r.e.rang||0)-(i.e.rang||0)||Math.hypot(i.x-e,i.y-t)-Math.hypot(r.x-e,r.y-t))[0])==null?void 0:n.e)||null}lage(e,t){var i;let n=(i=this._schichten.get(e))==null?void 0:i.get(t);return n!=null&&n.sichtbar?{x:n.x,y:n.y}:null}fokus(e,t){var n,i;(i=(n=this._schichten.get(e))==null?void 0:n.get(t))==null||i.b.focus({preventScroll:!0})}leere(){for(let e of this._schichten.keys())this.setze(e,[])}loese(){this._zu=!0;for(let e of this._alle())e.b.remove();this._schichten.clear()}};function aw(s){for(let e=0;e<25;e+=1){let t=!1;for(let n=0;n<s.length;n+=1)for(let i=n+1;i<s.length;i+=1){let r=s[n],o=s[i],a=(r.breite+o.breite)/2+Zp-Math.abs(r.x-o.x),l=(r.hoehe+o.hoehe)/2+Zp-Math.abs(r.y-o.y);if(!(a<=.5||l<=.5))if(t=!0,l<=a){let c=(r.y<=o.y?-1:1)*l/2;r.y+=c,o.y-=c}else{let c=(r.x<=o.x?-1:1)*a/2;r.x+=c,o.x-=c}}if(!t)return}}var Jp=1.9,lw=1,cw=.12,hw=220;function uw(s,e,t){let n=e+(t?lw:Jp),[i,r,o,a]=[1/0,-1/0,1/0,-1/0];for(let y=0;y<s.length;y+=3)s[y+1]>=n&&(i=Math.min(i,s[y]),r=Math.max(r,s[y]),o=Math.min(o,s[y+2]),a=Math.max(a,s[y+2]));if(!(r>i)||!(a>o))return null;let l=Math.max(cw,Math.max(r-i,a-o)/(hw-5));i-=2*l,o-=2*l;let c=Math.ceil((r-i)/l)+3,h=Math.ceil((a-o)/l)+3,u=new Float32Array(c*h).fill(-1/0),f=s;for(let y=0;y+8<f.length;y+=9){if(Math.max(f[y+1],f[y+4],f[y+7])<n)continue;let S=Math.max(Math.hypot(f[y+3]-f[y],f[y+5]-f[y+2]),Math.hypot(f[y+6]-f[y],f[y+8]-f[y+2]),Math.hypot(f[y+6]-f[y+3],f[y+8]-f[y+5])),I=Math.max(1,Math.ceil(S/(l*.7)));for(let T=0;T<=I;T+=1)for(let A=0;T+A<=I;A+=1){let x=T/I,M=A/I,b=1-x-M,C=b*f[y+1]+x*f[y+4]+M*f[y+7];if(C<n)continue;let P=Math.floor((b*f[y+2]+x*f[y+5]+M*f[y+8]-o)/l)*c+Math.floor((b*f[y]+x*f[y+3]+M*f[y+6]-i)/l);C>u[P]&&(u[P]=C)}}if(t)for(let y=0;y<u.length;y+=1)u[y]<e+Jp&&u[y]>-1/0&&t(i+(y%c+.5)*l,o+(Math.floor(y/c)+.5)*l)&&(u[y]=-1/0);for(let y of[Math.max,Math.min]){let S=u.slice();for(let I=2;I<h-2;I+=1)for(let T=2;T<c-2;T+=1){let A=I*c+T;if(S[A]!==-1/0)for(let x=-2;x<=2;x+=1)for(let M=-2;M<=2;M+=1){let b=S[A+x*c+M];b>-1/0&&(u[A]=y(u[A],b))}}}let d=new Uint8Array(c*h),g=[0];for(d[0]=1;g.length;){let y=g.pop(),S=y%c;for(let I of[S>0?y-1:-1,S<c-1?y+1:-1,y-c,y+c])I<0||I>=d.length||d[I]||u[I]>-1/0||(d[I]=1,g.push(I))}let _=[],p=0,m=0;for(let y=0;y<u.length;y+=1)u[y]>-1/0?(p+=u[y],m+=1):(!d[y]||t!=null&&t(i+(y%c+.5)*l,o+(Math.floor(y/c)+.5)*l))&&_.push(y);let v=Float32Array.from(u,y=>y>-1/0?y-.03:NaN);for(let y of _)v[y]=p/m;for(let y=0;y<150;y+=1)for(let S of _){let I=0,T=0;for(let A of[S-1,S+1,S-c,S+c])v[A]===v[A]&&(I+=v[A],T+=1);T&&(v[S]=I/T)}return{hoehe:v,innen:new Set(_),nx:c,nz:h,x0:i,z0:o,zelle:l,bei:(y,S)=>v[Math.floor((S-o)/l)*c+Math.floor((y-i)/l)]}}function Qp(s,e,t){let n=uw(s,e,t);if(!n||!n.innen.size)return null;let i=new Set(n.innen);for(let l of n.innen)for(let c of[-n.nx,0,n.nx])for(let h of[-1,0,1])i.add(l+h+c);let r=[];for(let l=0;l<n.nz-1;l+=1)for(let c=0;c<n.nx-1;c+=1){let h=l*n.nx+c,u=[h,h+n.nx,h+1,h+n.nx+1];if(!(u.some(f=>Number.isNaN(n.hoehe[f]))||!u.some(f=>i.has(f))))for(let f of[0,1,2,2,1,3])r.push(n.x0+(u[f]%n.nx+.5)*n.zelle,n.hoehe[u[f]],n.z0+(Math.floor(u[f]/n.nx)+.5)*n.zelle)}let o=new ut;o.setAttribute("position",new Ct(r,3));let a=new Ze(o,new vt({colorWrite:!1,depthWrite:!1,side:lt}));return a.castShadow=!0,a.raycast=()=>{},a}var Vn=Math.PI/180,Vr=5,fw=.12,dw=20;function Ah(s,e,t){let n=(s-946728e6)/864e5,i=(357.529+.98560028*n)*Vn,r=(280.459+.98564736*n+1.915*Math.sin(i)+.02*Math.sin(2*i))*Vn,o=(23.439-36e-8*n)*Vn,a=Math.atan2(Math.cos(o)*Math.sin(r),Math.cos(r)),l=Math.asin(Math.sin(o)*Math.sin(r)),c=((18.697374558+24.06570982441908*n)*15+t)*Vn-a,h=e*Vn;return{hoehe:Math.asin(Math.sin(h)*Math.sin(l)+Math.cos(h)*Math.cos(l)*Math.cos(c))/Vn,azimut:(Math.atan2(-Math.sin(c),Math.tan(l)*Math.cos(h)-Math.sin(h)*Math.cos(c))/Vn+360)%360}}function al({hoehe:s,azimut:e},t=0){let n=(e-t)*Vn,i=Math.cos(s*Vn);return[Math.sin(n)*i,Math.sin(s*Vn),-Math.cos(n)*i]}var em=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`,rl=s=>`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;function pw(s,e,t){let n=[];for(let i=0;i<1440;i+=Vr)Ah(new Date(s.getFullYear(),s.getMonth(),s.getDate(),0,i).getTime(),e,t).hoehe>-.8&&n.push(i);return n.length&&n.length<1440/Vr?{auf:n[0],unter:n[n.length-1]}:null}var ol=(s,e,t,n,i)=>{let r=D("input");return Object.assign(r,{type:"range",min:e,max:t,step:n}),r.setAttribute("aria-label",s),r.addEventListener("input",i),r},tm=(s,e)=>{let t=D("label","",s);return t.append(e),t},mw=["Nord","Nordost","Ost","S\xFCdost","S\xFCd","S\xFCdwest","West","Nordwest"],gw=s=>mw[Math.round((s%360+360)%360/45)%8],ll=class{constructor(e){this._b=e,this._gewaehlt=null,this._frei=null,this._nord=e.config.sonne.nord,this._art="zeit",this._knopf=dn("sonne",dt("sonne"),"Sonne",()=>this._klappe(this._feld.hidden)),this._knopf.setAttribute("aria-pressed","false"),this._feld=D("div","sonnenfeld"),this._uhr=D("div","uhrzeit"),this._text=D("span","sonnentext"),this._tag=D("input"),this._tag.type="date",this._tag.setAttribute("aria-label","Datum"),this._tag.addEventListener("change",()=>{this._tag.value&&this._waehle()});let t=D("div","datumzeile");t.append(this._text,this._tag);let n=D("div","sonnenkopf");n.append(this._uhr,t),this._spiel=dn("spiel",dt("spiel"),"Abspielen",()=>this._laeuft?this._halte():this._spiele()),this._arten=new Map([["frei","Von Hand"],["nord","Norden"]].map(([a,l])=>[a,Me("art",l,()=>this._waehleArt(this._art===a?"zeit":a))])),this._jetzt=Me("","Jetzt",()=>{this._halte(),this._gewaehlt=null,this._frei=null,this._nord=this._b.config.sonne.nord,this._waehleArt("zeit")}),this._regler=ol("Uhrzeit",0,1435,Vr,()=>this._waehle()),this._linie=D("div","tagbogen"),this._knauf=D("div","knauf");let i=D("div","kurve");i.append(this._regler,this._linie,this._knauf),this._azimut=ol("Richtung",0,359,1,()=>this._schiebe()),this._hoehe=ol("H\xF6he",-10,90,1,()=>this._schiebe()),this._norden=ol("Norden",-180,180,1,()=>{this._nord=Number(this._norden.value),this._stelle()}),this._zeilen={zeit:[i],frei:[tm("Richtung",this._azimut),tm("H\xF6he",this._hoehe)],nord:[this._norden]};let r=D("div","sonnenmitte");r.append(...Object.values(this._zeilen).flat());let o=D("div","sonnenarten");o.append(...this._arten.values(),this._jetzt),this._feld.append(n,this._spiel,r,o),this._feld.hidden=!0,this._knopf.hidden=!0,this._takt=()=>this._laufe(),e.viewer.takt.add(this._takt),e.leiste.append(this._knopf),e.fuss.append(this._feld)}ids(){return["sun.sun"]}verbinde(e,t){this._schluessel=null;let n=this._b.config;if(t===n.uebersicht)return;let i=Si(n).map(a=>e.objekt(a)).filter(Boolean).map(Hn).filter(a=>a.dreiecke.length),r=ri(i.map(a=>a.dreiecke)),o=Qp(Pn(e.netze),i.length?Math.max(...i.map(a=>a.hoehe)):0,r?(a,l)=>r.nummer(a,l)>0:void 0);o&&e.gruppe.add(o)}aktualisiere(e){let{latitude:t,longitude:n}=(e==null?void 0:e.config)||{};this._ort=Number.isFinite(t)&&Number.isFinite(n)?{breite:t,laenge:n}:null,this._knopf.hidden=!this._ort||!this._b.config.sonne.regler,this._stelle()}_klappe(e){this._halte(),this._feld.hidden=!e,this._knopf.setAttribute("aria-pressed",String(e)),e||(this._gewaehlt=null,this._frei=null,this._art="zeit"),this._stelle()}_waehleArt(e){this._halte(),this._art=e,e==="frei"?this._frei||(this._frei={azimut:Math.round(this._stand.azimut)%360,hoehe:Math.round(Math.max(-10,this._stand.hoehe))}):this._frei=null,this._stelle()}_waehle(){this._halte();let[e,t,n]=this._tag.value.split("-").map(Number);this._gewaehlt={tag:e?new Date(e,t-1,n):new Date,minute:Number(this._regler.value)},this._stelle()}_schiebe(){this._frei={azimut:Number(this._azimut.value),hoehe:Number(this._hoehe.value)},this._stelle()}_spiele(){var n;let e=((n=this._gewaehlt)==null?void 0:n.tag)||new Date,t=pw(e,this._ort.breite,this._ort.laenge)||{auf:0,unter:1435};this._laeuft={minute:Math.max(0,t.auf-30),bis:Math.min(1435,t.unter+30),tempo:(t.unter-t.auf+60)/dw},this._gewaehlt={tag:e,minute:this._laeuft.minute},this._zuletzt=performance.now(),this._stelle(),this._b.viewer.zeichne()}_laufe(){let e=this._laeuft;if(!e)return!1;let t=performance.now(),n=Math.min(1,(t-this._zuletzt)/1e3);return this._zuletzt=t,e.minute=Math.min(e.bis,e.minute+n*e.tempo),e.minute===e.bis&&(this._laeuft=null),this._gewaehlt.minute=Math.round(e.minute),this._stelle(),!!this._laeuft}_halte(){this._laeuft&&(this._laeuft=null,this._zeigeFeld())}_stelle(){var g,_,p;if(!this._ort)return;let{breite:e,laenge:t}=this._ort,n=new Date;this._heute=((g=this._gewaehlt)==null?void 0:g.tag)||n,this._minute=(p=(_=this._gewaehlt)==null?void 0:_.minute)!=null?p:Math.floor((n.getHours()*60+n.getMinutes())/Vr)*Vr;let i=this._heute,r=new Date(i.getFullYear(),i.getMonth(),i.getDate(),0,this._minute).getTime(),o=this._stand=this._frei||Ah(r,e,t),a=this._b.config.mond&&!this._frei&&o.hoehe<-4?er(r,e,t):null,l=a&&a.hoehe>0?{...a,richtung:al(a,this._nord)}:null;this._b.lage.himmel={ms:r,ort:this._ort,sonne:o,mond:l},this._zeigeFeld();let c=!this._gewaehlt&&!this._frei,h=this._frei?`${o.azimut} ${o.hoehe} ${this._nord}`:`${rl(i)} ${this._minute} ${this._nord} ${c}`;if(h===this._schluessel)return;this._schluessel=h;let{tag:u,nacht:f}=this._b.config.licht,d=Math.max(0,Math.min(1,o.hoehe/12));if(l){this._b.viewer.setzeSonne(new k(...l.richtung),{echt:c,himmel:f+(u-f)*va(o.hoehe),sonne:u*fw*l.hell*Math.min(1,l.hoehe/10),farbe:new fe("#b9cdf5")});return}this._b.viewer.setzeSonne(new k(...al(o,this._nord)),{echt:c,himmel:f+(u-f)*va(o.hoehe),sonne:u*Math.sqrt(d),farbe:new fe("#ff9d52").lerp(new fe("#fff4e2"),Math.max(0,Math.min(1,o.hoehe/25)))})}_zeigeFeld(){if(this._feld.hidden||!this._stand)return;let{azimut:e,hoehe:t}=this._stand,n=this._art==="zeit";for(let[r,o]of this._arten)o.setAttribute("aria-pressed",String(r===this._art));for(let[r,o]of Object.entries(this._zeilen))for(let a of o)a.hidden=r!==this._art;let i=!!this._laeuft;this._spiel.lastChild.textContent!==(i?"Anhalten":"Abspielen")&&(this._spiel.replaceChildren(dt(i?"halt":"spiel"),D("span","",i?"Anhalten":"Abspielen")),this._spiel.setAttribute("aria-label",i?"Anhalten":"Abspielen"),this._spiel.title=i?"Anhalten":"Abspielen"),this._spiel.hidden=!n,this._tag.hidden=!n,this._jetzt.disabled=!this._gewaehlt&&!this._frei&&this._nord===this._b.config.sonne.nord,this._regler.value=this._minute,this._regler.setAttribute("aria-valuetext",`${em(this._minute)} Uhr`),this._tag.value!==rl(this._heute)&&(this._tag.value=rl(this._heute)),this._norden.value=this._nord,this._frei&&(this._azimut.value=e,this._hoehe.value=t),n&&this._zeigeKurve(t),this._uhr.textContent=n?em(this._minute):this._art==="frei"?`${Math.round(t)}\xB0`:`${this._nord}\xB0`,this._text.textContent=n?`${this._heute.toLocaleDateString("de-DE",{day:"numeric",month:"long"})}, ${t>0?`${Math.round(t)}\xB0 hoch`:"Sonne unten"}`:this._art==="frei"?`${t>0?"hoch":"unter dem Horizont"}, aus ${gw(e)} (${Math.round(e)}\xB0)`:t<=0?"Ohne Sonne keine Schatten. Stell zuerst mit der Kurve eine Uhrzeit ein, zu der du die Schatten am Haus kennst.":`Schieben, bis die Schatten zu drau\xDFen passen. Dann in die YAML: sonne: { nord: ${this._nord} }`}_zeigeKurve(e){let{breite:t,laenge:n}=this._ort,i=this._heute,r=Math.min(90,90-Math.abs(t)+23.5),o=c=>Math.max(0,Math.min(1,c/r)),a=`${rl(i)} ${t} ${n}`;if(a!==this._kurveFuer){this._kurveFuer=a;let c=[];for(let h=0;h<=1440;h+=15)c.push(`${(h/1440*100).toFixed(2)}% ${(100-100*o(Ah(new Date(i.getFullYear(),i.getMonth(),i.getDate(),0,h).getTime(),t,n).hoehe)).toFixed(1)}%`);this._linie.style.clipPath=`polygon(0% 100%, ${c.join(", ")}, 100% 100%)`}let l=`${(this._minute/1440*100).toFixed(2)}%`;this._knauf.style.left=l,this._knauf.style.setProperty("--hoch",o(e).toFixed(3))}ruhe(e){e&&this._klappe(!1)}loese(){this._laeuft=null,this._b.viewer.takt.delete(this._takt),this._knopf.remove(),this._feld.remove()}};var Eh=`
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
  .etagen { display: flex; flex-direction: column; flex: none; box-sizing: border-box; margin: 0 12px 8px 0; padding: 4px; border-radius: 16px; background: var(--fl); box-shadow: var(--schatten); pointer-events: auto; }
  .etagen button { display: flex; align-items: center; flex: none; padding: 0 14px; border-radius: 12px; background: none; white-space: nowrap; }
  .etagen button:focus-visible { outline-offset: -3px; }
  .etagen [aria-pressed="true"] { background: var(--akzent); color: var(--aufakzent); }
  .hauszeichen { width: 26px; height: 26px; flex: none; margin-right: 8px; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; fill: none; }
  .hauszeichen .voll { fill: currentColor; }
  .titel { flex: 1 1 0; min-width: 0; margin: 0 16px 0 4px; }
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
  .leiste .watt, .schmal .leiste .strom span:not(.watt) { display: none; }
  .schmal .leiste .watt { display: block; min-width: 3.9em; text-align: left; font-variant-numeric: tabular-nums; }
  .leiste button[aria-pressed="true"] { background: var(--akzent); color: var(--aufakzent); }
  .mittel .leiste button { flex-direction: column; width: 66px; height: 56px; padding: 0; font-size: 13px; }
  .mittel .leiste .zeichen { margin: 0 0 2px; }
  .schmal .bar { order: 3; display: block; min-height: 0; padding: 10px 10px 8px; border-radius: 18px 18px 0 0; }
  .schmal .etagen { flex-direction: row; overflow-x: auto; margin: 0; border-radius: 14px; background: var(--spur); box-shadow: none; justify-content: space-between; }
  .schmal .etagen button { flex: 1 0 auto; justify-content: center; padding: 0 6px; border-radius: 10px; }
  .schmal .hauszeichen { margin-right: 6px; }
  .schmal .leiste { margin-top: 6px; }
  .schmal .leiste button { flex: 1 1 0; padding: 0 4px; }
  .schmal .leiste button:nth-last-child(n+5), .schmal .leiste button:nth-last-child(n+5) ~ button { flex-direction: column; height: 56px; font-size: 13px; }
  .schmal .leiste button:nth-last-child(n+5) .zeichen, .schmal .leiste button:nth-last-child(n+5) ~ button .zeichen { margin: 0 0 2px; }
  .schmal .leiste button:nth-last-child(n+5) span, .schmal .leiste button:nth-last-child(n+5) ~ button span { min-width: 0; text-align: center; }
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

  .mond { position: absolute; left: -26px; top: -26px; width: 52px; height: 52px; min-width: 0; min-height: 0; padding: 0; border-radius: 50%; background: none; }
  .mond.verdeckt { visibility: hidden; }
  .mond svg { display: block; width: 52px; height: 52px; } .mond circle { fill: #3b444c; stroke: rgba(255,246,214,.4); stroke-width: .5; } .mond path { fill: #fff3cf; }
  .ecke { position: absolute; right: 16px; top: 16px; display: flex; flex-direction: column; align-items: flex-end; pointer-events: none; } .ecke > * { margin: 0 0 8px; pointer-events: auto; }
  .wetterknopf { order: 1; } .stromwert { order: 2; } .personen { order: 3; }
  .wetterknopf, .stromwert { display: flex; align-items: center; padding: 0 14px 0 11px; box-shadow: var(--schatten); font-variant-numeric: tabular-nums; }
  .wetterknopf .zeichen, .stromwert .zeichen { margin-right: 7px; width: 24px; height: 24px; }
  .schmal .ecke { right: 10px; top: 12px; } .schmal .stromwert { display: none; }
  .schmal.mitwetter .titel { right: 118px; }
  .ruht .ecke, .ruht .sockel .etagen { display: none; }
  .personen { display: flex; align-items: center; min-height: 44px; min-width: 44px; padding: 0; background: none; }
  .person { position: relative; box-sizing: border-box; width: 38px; height: 38px; border-radius: 50%; border: 2px solid #fff; background: #37617f; color: #fff; display: grid; place-items: center; overflow: hidden; font-size: 14px; font-weight: 700; box-shadow: var(--schatten); } .person + .person { margin-left: -8px; }
  .person img { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }
  .niemand { padding: 9px 12px; border-radius: 10px; background: var(--fl); font-size: 14px; box-shadow: var(--schatten); }
  .arbeit { height: 28px; padding: 0 9px; border-radius: 14px; background: #0b6fae; color: #fff; z-index: 1; } .arbeit.pause { background: #5d6167; } .arbeit.fertig { background: #1f7a3d; } .arbeit.fehler { background: #b3261e; }
  .fortschritt { height: 12px; margin: 14px 0; border-radius: 6px; overflow: hidden; background: rgba(128,128,128,.3); } .fortschritt i { display: block; height: 100%; background: #0b6fae; }
  .blatt .kamerabild { display: block; width: 100%; padding: 0; margin: 12px 0; border: 0; border-radius: 12px; overflow: hidden; background: rgba(128,128,128,.25); } .kamerabild img { display: block; width: 100%; min-height: 120px; }
  .tasten { display: flex; margin: 10px 0; } .blatt .tasten .breit { flex: 1; margin: 0; } .blatt .tasten .breit + .breit { margin-left: 8px; }
  .musik { height: 28px; padding: 0 9px; border-radius: 14px; background: #5b3f9e; color: #fff; z-index: 1; } .klein.taste { display: grid; place-items: center; min-width: 44px; padding: 0; } .klein.taste .zeichen { margin: 0; }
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

  .sockel { position: absolute; left: 16px; right: 16px; bottom: 8px; display: flex; align-items: flex-end; pointer-events: none; }
  .unten { flex: 1 1 0; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; pointer-events: none; }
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
  .schmal .sockel { left: 10px; right: 10px; bottom: 2px; }
  .schmal .stoer { order: 1; width: 100%; margin-right: 0; justify-content: center; }
  .unten .info { margin-left: auto; margin-right: 0; padding: 0 12px; font-weight: 400; font-size: 13px; color: var(--leise); }
  .legende { padding: 7px 12px; border-radius: 12px; background: var(--fl); font-size: 13px; }
  .fuehler .kurz, .schmal .wahl:not([hidden]) + .fuehler .lang { display: none; } .schmal .wahl:not([hidden]) + .fuehler .kurz { display: inline; }
  .schmal .wahl:not([hidden]) + .fuehler { padding: 0 11px; font-size: 14px; margin-right: 0; }
  .wahl { display: flex; padding: 2px; border-radius: 14px; background: var(--fl); }
  .wahl button { min-height: 44px; padding: 0 12px; margin: 0; background: none; font-size: 14px; box-shadow: none; }
  .wahl button[aria-pressed="true"] { background: var(--akzent); color: var(--aufakzent); }
  .wahl button[hidden] { display: none; } .schmal .wahl.alle button { padding: 0 8px; font-size: 13px; } .schmal .wahl.alle + .fuehler { padding: 0 8px; font-size: 13px; }
  .schild.grad.maessig { background: #f0b432; color: #1b1b1b; } .schild.grad.schlecht { background: #b3261e; color: #fff; }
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
  .blatt .verlauf { display: block; width: 100%; min-height: 48px; margin: 0 0 10px; padding: 2px 0; border: 0; border-radius: 6px; background: none; font: inherit; text-align: left; }
  .verlaufskopf { display: flex; justify-content: space-between; align-items: baseline; } .verlaufskopf small { font-variant-numeric: tabular-nums; }
  .verlauf svg { display: block; width: 100%; height: 44px; margin-top: 4px; border-bottom: 1px solid var(--divider-color, rgba(128,128,128,.4)); } .verlauf path { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
  .anteil { position: absolute; left: 0; bottom: 3px; height: 6px; border-radius: 3px; background: #c98a00; }
  div.verbrauch .anteil { background: #8a939b; }
  .blatt .absatz { display: block; margin-top: 10px; }
  .leerwert { color: var(--secondary-text-color, var(--leise)); }
  .blatt a { display: flex; align-items: center; min-height: 44px; color: var(--primary-color, #4fa3ff); font-weight: 600; }
  .blatt textarea { width: 100%; height: 120px; box-sizing: border-box; margin-top: 6px; background: transparent; color: inherit; border: 1px solid var(--divider-color, rgba(128,128,128,.5)); border-radius: 8px; font: 12px monospace; }
  .blatt .breit { width: 100%; margin-top: 14px; }
  .blatt .haupt { position: sticky; bottom: 0; min-height: 52px; background: var(--akzent); color: var(--aufakzent); border-color: transparent; font-size: 16px; box-shadow: 0 8px 0 9px var(--card-background-color, var(--fl)); }
  .blatt .wahl { justify-content: flex-start; min-height: 52px; }
  .wahl > i { flex: none; position: relative; width: 24px; height: 24px; box-sizing: border-box; margin-right: 12px; border: 2px solid #8a939b; border-radius: 6px; }
  .wahl > span:last-child { max-width: none; margin: 0; text-align: left; } .wahl span span, .wahl small { display: block; max-width: none; margin: 0; text-align: left; }
  .wahl[aria-checked="true"] > i { border-color: var(--akzent); background: var(--akzent); }
  .wahl[aria-checked="true"] > i::after { content: ""; position: absolute; left: 6px; top: 1px; width: 6px; height: 12px; border: solid var(--aufakzent); border-width: 0 3px 3px 0; transform: rotate(45deg); }
  .frage { pointer-events: auto; } .frage div { display: flex; justify-content: flex-end; margin-top: 12px; }
  .hinweis .frage button { margin: 0 0 0 10px; padding: 0 16px; border: 1px solid currentColor; text-decoration: none; }
  .hinweis:empty, [hidden] { display: none !important; }
`;var _w=new Set(["on","open","opening","closing","unlocked","cleaning","returning","mowing","playing"]),nm={light:"mdi:lightbulb",switch:"mdi:power-socket-de",input_boolean:"mdi:toggle-switch",binary_sensor:"mdi:radiobox-marked",sensor:"mdi:gauge",climate:"mdi:thermostat",cover:"mdi:window-shutter",lock:"mdi:lock",camera:"mdi:cctv",vacuum:"mdi:robot-vacuum",lawn_mower:"mdi:robot-mower",fan:"mdi:fan",media_player:"mdi:speaker"},xw={motion:"mdi:motion-sensor",occupancy:"mdi:motion-sensor",door:"mdi:door",window:"mdi:window-closed-variant",garage_door:"mdi:garage"},yw=/^°[CF]$/,im=s=>(s==null?void 0:s.device_class)==="temperature"||yw.test((s==null?void 0:s.unit_of_measurement)||""),sm=(s,e,t)=>{var n;return t.has(s.entity)&&((n=e==null?void 0:e.attributes)==null?void 0:n.device_class)!=="outlet"&&!/steckdose/i.test(s.entity)},rm=(s,e)=>s.entity.startsWith("climate.")?s.art==="wert":s.entity.startsWith("sensor.")&&im(e==null?void 0:e.attributes),om={feuchte:"humidity",co2:"carbon_dioxide"},bw=(s,e,t)=>{var n;return e.entity.startsWith("sensor.")&&((n=t==null?void 0:t.attributes)==null?void 0:n.device_class)===om[s]};function vw(s,e,t){if(s.zeigen)return s.zeigen==="immer";if(s.gefahr)return!1;let[n]=s.entity.split(".");return!rm(s,e)&&!["sensor","switch","input_boolean","binary_sensor"].includes(n)||sm(s,e,t)}var cl=class{constructor(e){this._b=e,this._hier=[],this._lampen=new Set(e.config.schalter.filter(t=>t.leuchten).map(t=>t.entity)),this._knopf=dn("geraete",dt("geraete"),"Ger\xE4te",()=>e.setzeModus(e.modus==="geraete"?"normal":"geraete")),e.leiste.append(this._knopf)}ids(){return this._b.config.symbole.map(e=>e.entity)}verbinde(e,t){var i;let n=((i=this._b.config.waerme)==null?void 0:i.etagen[t])||[];this._waerme=Gs(n),this._fuehler=new Set(n.flatMap(r=>Bn(r).map(o=>o.entity))),this._hier=this._b.config.symbole.filter(r=>r.etage===t).map(r=>({s:r,p:e.ort(r)})).filter(r=>r.p)}aktualisiere(e){var r,o,a;let t=this._b.waermeAktiv(),n=this._b.modus==="geraete";this._knopf.setAttribute("aria-pressed",String(n));let i=[];if(this._b.modus!=="strom")for(let{s:l,p:c}of this._hier){let h=(r=e==null?void 0:e.states)==null?void 0:r[l.entity];if(!h)continue;let u=rm(l,h);if(t?!(om[this._b.lage.groesse]?bw(this._b.lage.groesse,l,h):u)||this._fuehler.has(l.entity):!(vw(l,h,this._lampen)||n&&!(u&&this._waerme&&!l.zeigen)))continue;let[f]=l.entity.split("."),d=ka(l,e),g=d&&Br(l,e);if(g&&this._b.config.zwilling&&!this._b.config.zwilling.ignorieren.has(l.entity))continue;let _=["unavailable","unknown"].includes(h.state),p=null;if(l.art==="wert"){let m=f==="climate"?ft(e,l.entity,"current_temperature"):im(h.attributes)?ft(e,l.entity):null;p=_?"\u2013":m!==null?tn(m):en(e,l.entity)}i.push({id:l.id,p:c,text:p,icon:p===null?l.icon||(d?nn[d][g?"alarm":"icon"]:null)||((o=h.attributes)==null?void 0:o.icon)||xw[(a=h.attributes)==null?void 0:a.device_class]||(f==="switch"&&sm(l,h,this._lampen)?nm.light:nm[f])||"mdi:circle-medium":null,klasse:`${p===null?"symbol":"wert"}${_?" weg":g?" alarm":d?"":_w.has(h.state)?" an":""}`,titel:`${je(e,l)}: ${d&&!_?g?Ys(d):nn[d].ruhig:en(e,l.entity)}`,rang:l.tippen==="schalten"?1:0,tippen:()=>this._b.fuehreAus(l,"tippen"),halten:()=>this._b.fuehreAus(l,"halten")})}this._b.schilder.setze("symbole",i)}loese(){this._knopf.remove()}};var hl=class{constructor(e,{tippen:t,halten:n}){this._leinwand=e,this._finger=new Set,this._start=null;let i=r=>{let o=e.getBoundingClientRect();return[r.clientX-o.left,r.clientY-o.top]};this._hoerer={pointerdown:r=>{if(this._finger.add(r.pointerId),this._vergiss(),this._finger.size>1||r.button!==0)return;let[o,a]=i(r);this._start={id:r.pointerId,x:o,y:a},this._uhr=setTimeout(()=>{this._vergiss(),n(o,a)},550)},pointermove:r=>{if(!this._start||r.pointerId!==this._start.id)return;let[o,a]=i(r);Math.hypot(o-this._start.x,a-this._start.y)>9&&this._vergiss()},pointerup:r=>{this._finger.delete(r.pointerId);let o=this._start;this._vergiss(),o&&o.id===r.pointerId&&t(o.x,o.y)},pointercancel:r=>{this._finger.delete(r.pointerId),this._vergiss()},contextmenu:r=>r.preventDefault()};for(let[r,o]of Object.entries(this._hoerer))e.addEventListener(r,o)}_vergiss(){clearTimeout(this._uhr),this._start=null}loese(){this._vergiss();for(let[e,t]of Object.entries(this._hoerer))this._leinwand.removeEventListener(e,t)}};function Mw(s,e){let t=(n,i)=>{let r=new Float32Array(e*e);for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){let l=n[o*e+a];for(let c=Math.max(0,o-1);c<=Math.min(e-1,o+1);c+=1)for(let h=Math.max(0,a-1);h<=Math.min(e-1,a+1);h+=1)l=i(l,n[c*e+h]);r[o*e+a]=l}return r};return t(t(s,Math.min),Math.max)}function am(s,e=256){let[t,n,i,r]=[1/0,-1/0,1/0,-1/0];for(let f=0;f<s.length;f+=3)t=Math.min(t,s[f]),n=Math.max(n,s[f]),i=Math.min(i,s[f+2]),r=Math.max(r,s[f+2]);if(!(n>t)||!(r>i))return null;let o=n-t,a=r-i,l=new Float32Array(e*e).fill(-1e4),c=f=>(f-t)/o*e,h=f=>(f-i)/a*e,u=(f,d,g)=>{let _=Math.min(e-1,Math.max(0,d))*e+Math.min(e-1,Math.max(0,f));g>l[_]&&(l[_]=g)};for(let f=0;f+8<s.length;f+=9){let[d,g,_,p,m,v,y,S,I]=[c(s[f]),s[f+1],h(s[f+2]),c(s[f+3]),s[f+4],h(s[f+5]),c(s[f+6]),s[f+7],h(s[f+8])],T=(p-d)*(I-_)-(y-d)*(v-_);if(u(Math.floor(d),Math.floor(_),g),u(Math.floor(p),Math.floor(v),m),u(Math.floor(y),Math.floor(I),S),!(Math.abs(T)<1e-9))for(let A=Math.max(0,Math.floor(Math.min(_,v,I)));A<=Math.min(e-1,Math.floor(Math.max(_,v,I)));A+=1)for(let x=Math.max(0,Math.floor(Math.min(d,p,y)));x<=Math.min(e-1,Math.floor(Math.max(d,p,y)));x+=1){let M=x+.5-d,b=A+.5-_,C=(M*(I-_)-(y-d)*b)/T,P=((p-d)*b-M*(v-_))/T;C>=0&&P>=0&&C+P<=1&&u(x,A,g+C*(m-g)+P*(S-g))}}return{feld:Mw(l,e),n:e,x0:t,z0:i,bx:o,bz:a}}var ul={"clear-night":["Klar","mond",0],sunny:["Sonnig","sonne",0],partlycloudy:["Teils bew\xF6lkt","teils",.4],cloudy:["Bew\xF6lkt","wolke",.85],fog:["Nebel","nebel",.9],rainy:["Regen","regen",.9,"regen",2],pouring:["Starkregen","regen",1,"regen",3],snowy:["Schnee","schnee",.9,"schnee",2],"snowy-rainy":["Schneeregen","schnee",.9,"schneeregen",2],hail:["Hagel","schnee",1,"hagel",3],lightning:["Gewitter","blitz",.85],"lightning-rainy":["Gewitter mit Regen","blitz",1,"regen",3],windy:["Windig","wind",.2],"windy-variant":["Windig, Wolken","wind",.6],exceptional:["Unwetter","warnung",.7]},ww={"km/h":1,"m/s":3.6,mph:1.609,kn:1.852,"ft/s":1.097},Sw={"mm/h":1,"in/h":25.4,"mm/d":1/24,"in/d":25.4/24},Aw={cm:1,mm:.1,m:100,in:2.54},Th={temperatur:"Temperatur",gefuehlt:"Gef\xFChlt",feuchte:"Luftfeuchte",uv:"UV-Index",wind:"Wind",regen:"Regen",schneehoehe:"Schneeh\xF6he",einstrahlung:"Sonnenstrahlung"},Rh=s=>{var e;return((e=ul[s])==null?void 0:e[0])||null},Ch=s=>{var e;return((e=ul[s])==null?void 0:e[1])||"wolke"},cm=s=>{let e=Math.round(s);return e<3?"niedrig":e<6?"mittel":e<8?"hoch":e<11?"sehr hoch":"extrem"};function Ew(s,e,t){let n=Lt(s,e),i=n.attribute.unit_of_measurement,r=ft(s,e);return n.art!=="ok"||r===null?{v:null,grund:n.art==="fehlt"?"nicht vorhanden":"antwortet nicht"}:t&&!(i in t)?{v:null,grund:`misst ${i||"ohne Einheit"}, gebraucht wird ${Object.keys(t)[0]}`}:{v:r*(t?t[i]:1),roh:r,e:i}}var Tw=s=>{let e=Math.sin(s*Math.PI/180);return e>0?1098*e*Math.exp(-.057/e):0};function hm(s,e){var v,y,S,I,T,A,x,M,b,C;let t=e.entity?Lt(s,e.entity):{art:"fehlt",attribute:{}},n=t.attribute,i=t.art==="ok"&&ul[s.states[e.entity].state]?s.states[e.entity].state:null,r=[],o=(P,N,B,Y)=>{var q;if(e[P]){let G=Ew(s,e[P],B);if(G.v!==null)return{...G,id:e[P]};r.push({name:P,id:e[P],grund:G.grund})}let F=N&&t.art==="ok"?ft(s,e.entity,N):null;return F===null?null:{v:F*((q=B==null?void 0:B[Y])!=null?q:1),roh:F,e:Y}},a=o("temperatur","temperature",null,n.temperature_unit),l=o("wind","wind_speed",ww,n.wind_speed_unit),c=o("windrichtung","wind_bearing",null),h={temperatur:a,gefuehlt:o("gefuehlt","apparent_temperature",null,n.temperature_unit),feuchte:o("feuchte","humidity",null,"%"),uv:o("uv","uv_index",null),wind:l,schneehoehe:o("schneehoehe",null,Aw),einstrahlung:null,regen:null};if((v=h.uv)!=null&&v.id&&/W\/|lx/i.test(h.uv.e||"")){r.push({name:"uv",id:e.uv,grund:`misst ${h.uv.e}, gebraucht wird der UV-Index`});let P=t.art==="ok"?ft(s,e.entity,"uv_index"):null;h.uv=P===null?null:{v:P,roh:P}}let u=a&&(/F/.test(a.e||"")?(a.v-32)*5/9:a.v),[,,f,d=null,g=0]=ul[i]||[null,null,0],_=t.art==="ok"?ft(s,e.entity,"cloud_coverage"):null;if(_!==null&&(f=Math.max(d?.7:0,Math.min(1,_/100))),e.regen){let P=null;if(e.regen.startsWith("binary_sensor.")){let N=Lt(s,e.regen);N.art==="ok"?P=N.an?2:0:r.push({name:"regen",id:e.regen,grund:N.art==="fehlt"?"nicht vorhanden":"antwortet nicht"})}else h.regen=o("regen",null,Sw),P=(S=(y=h.regen)==null?void 0:y.v)!=null?S:null;P>0?(d||(d=u!==null&&u<=0?"schnee":"regen",i=i!=null&&i.startsWith("lightning")?"lightning-rainy":d==="schnee"?"snowy":"rainy"),g=P<1?1:P<5?2:3,f=Math.max(f,.7),i==="pouring"&&g<3?i="rainy":i==="rainy"&&g===3&&(i="pouring")):P===0&&d==="regen"&&(d=null,g=0,i=i==="lightning-rainy"?"lightning":"cloudy")}let p=Number((x=(A=(T=(I=s==null?void 0:s.states)==null?void 0:I["sun.sun"])==null?void 0:T.attributes)==null?void 0:A.elevation)!=null?x:NaN);e.einstrahlung&&(h.einstrahlung=o("einstrahlung",null,{"W/m\xB2":1,"W/m2":1,lx:1/120,klx:1e3/120}),h.einstrahlung&&p>=10&&(f=Math.max(0,Math.min(1,(1-h.einstrahlung.v/Tw(p))/.75))));let m=h.schneehoehe?Math.min(1,h.schneehoehe.v/3):e.schneehoehe?0:d==="schnee"?.85:d==="schneeregen"?.4:0;return{art:i,text:Rh(i),zeichen:Ch(i),grad:(M=a==null?void 0:a.v)!=null?M:null,werte:h,fehler:r,richtung:(b=c==null?void 0:c.v)!=null?b:null,wind:(C=l==null?void 0:l.v)!=null?C:0,faellt:d,staerke:g,wolken:f,nebel:i==="fog",gewitter:!!(i!=null&&i.startsWith("lightning")),schnee:m}}var Rw=new Set(["rainy","pouring","snowy","snowy-rainy","hail","lightning-rainy"]),lm=s=>Rw.has(s.condition)||s.precipitation>=.1&&!(s.precipitation_probability<40),Cw=s=>{var e;return(e=s.condition)!=null&&e.startsWith("snowy")?"Schnee":s.condition==="lightning-rainy"?"Gewitter":s.condition==="hail"?"Hagel":"Regen"};function um(s,e,t=Date.now()){let n=e==="hourly"?36e5:e==="daily"?864e5:432e5;return(s||[]).filter(i=>new Date(i.datetime).getTime()+n>t).slice(0,e==="hourly"?12:7)}var fl=(s,e)=>{let t=new Date(s.datetime);return e==="hourly"?`${t.getHours()} Uhr`:`${t.toLocaleDateString("de-DE",{weekday:"short",day:"numeric"})}${e==="twice_daily"?s.is_daytime===!1?" nachts":" tags":""}`};function fm(s,e){if(!s.length)return"";let t=s.length;if(e){let i=s.findIndex((o,a)=>a>0&&!lm(o)),r={schnee:"Schnee",schneeregen:"Schneeregen",hagel:"Hagel"}[e]||"Regen";return i<0?`${r} auch in den n\xE4chsten ${t} Stunden`:`${r} bis etwa ${fl(s[i],"hourly")}`}let n=s.find((i,r)=>r>0&&lm(i));return n?`${Cw(n)} ab etwa ${fl(n,"hourly")}`:`N\xE4chste ${t} Stunden trocken`}var Ph=(s,e=1)=>s.toFixed(e).replace(".",",").replace(/,0$/,""),Pw=["Nord","Nordost","Ost","S\xFCdost","S\xFCd","S\xFCdwest","West","Nordwest"],Iw=.12,dl=class{constructor(e){this._b=e,this._c=e.config.wetter,this._bewegt=this._c.bewegung&&!Fn(),this._wolken=0,this._knopf=Me("wetterknopf",void 0,()=>this._oeffne()),this._text=D("span",""),this._knopf.append(dt("wolke"),this._text),this._knopf.hidden=!0;let{ebene:t}=e.schilder;e.ecke.append(this._knopf),this._himmel=D("div","himmel"),this._himmel.setAttribute("aria-hidden","true"),this._himmel.hidden=!0;for(let n of["fern","nah"]){let i=D("div",`fall ${n}`);i.append(D("i")),this._himmel.append(i)}this._himmel.append(D("div","blitz")),t.before(this._himmel),e.blatt.melde("wetter",()=>this._seite(),{beimSchliessen:()=>this._kuendige()}),this._nach=()=>this._neige(),e.viewer.nachBild.add(this._nach)}ids(){return["sun.sun",...["entity","temperatur","gefuehlt","feuchte","uv","wind","windrichtung","regen","schneehoehe","einstrahlung"].map(e=>this._c[e]).filter(Boolean)]}verbinde(e,t){var n;this._modell=e,this._oben=t===this._b.config.uebersicht,this._karte=void 0,(n=this._b.viewer.lichtfeld)==null||n.setzeSchnee(0),this._schnee=0}aktualisiere(e){var o,a,l;this._hass=e;let t=this._lage=hm(e,this._c),{viewer:n}=this._b,i=t.grad!==null?tn(t.grad):t.text||"";this._knopf.hidden=!i,this._b.rahmen.classList.toggle("mitwetter",!!i),this._text.textContent!==i&&(this._text.textContent=i);let r=t.text?t.zeichen:"waerme";if(r!==this._bild&&(this._bild=r,this._knopf.firstChild.replaceWith(dt(r))),this._knopf.setAttribute("aria-label",`Wetter: ${[t.text,t.grad!==null&&tn(t.grad)].filter(Boolean).join(", ")}`),this._b.lage.wetter=t,(a=(o=this._b.lage).ruhe)==null||a.call(o),this._c.effekte){(Math.abs(t.wolken-this._wolken)>=Iw||t.wolken===0&&this._wolken)&&(this._wolken=t.wolken,n.setzeWolken(t.wolken)),n.setzeNebel(this._oben&&t.nebel),this._schneie(this._oben?t.schnee:0);let h=`himmel${this._oben&&this._bewegt&&t.faellt?` ${t.faellt} st${t.staerke}`:""}${this._oben&&this._bewegt&&t.gewitter?" gewitter":""}`;this._himmel.className!==h&&(this._himmel.className=h),this._himmel.hidden=h==="himmel",this._neige()}((l=this._b.blatt.offen)==null?void 0:l.art)==="wetter"&&this._b.blatt.aktualisiere()}_schneie(e){let t=this._b.viewer.lichtfeld,n=Math.round(e*20)/20;!t||n===this._schnee||(this._schnee=n,n&&this._karte===void 0&&(this._karte=am(Pn(this._modell.netze.filter(i=>!i.material.transparent)))),t.setzeSchnee(this._karte?n:0,this._karte),this._b.viewer.zeichne())}_neige(){if(this._himmel.hidden||!this._lage)return;let{richtung:e,wind:t}=this._lage,n=0;if(e!==null){let i=new k().setFromMatrixColumn(this._b.viewer.kamera.matrixWorld,0);n=Math.round(Math.min(30,t*.55)*new k(...al({azimut:e,hoehe:0},this._b.config.sonne.nord)).dot(i))}n!==this._winkel&&(this._winkel=n,this._himmel.style.setProperty("--neigung",`${n}deg`))}_oeffne(){if(this._b.blatt.zeigt("wetter")){this._b.blatt.schliesse();return}this._vorschau=null,this._b.blatt.oeffne("wetter"),this._abonniere()}async _abonniere(){var o,a,l,c,h;let e=this._abo={},{entity:t}=this._c,n=((c=(l=(a=(o=this._hass)==null?void 0:o.states)==null?void 0:a[t])==null?void 0:l.attributes)==null?void 0:c.supported_features)||0,i=n&2?"hourly":n&1?"daily":n&4?"twice_daily":null,r=u=>{this._abo===e&&(this._vorschau=u,this._b.blatt.aktualisiere())};if(!i||!((h=this._hass.connection)!=null&&h.subscribeMessage)){r({grund:t?"Diese Wetter-Entit\xE4t liefert keine Vorhersage":""});return}try{let u=await this._hass.connection.subscribeMessage(f=>r({typ:i,liste:f.forecast||[]}),{type:"weather/subscribe_forecast",forecast_type:i,entity_id:t});this._abo===e?this._ab=u:dm(u)}catch{r({grund:"Vorhersage gerade nicht erreichbar"})}}_kuendige(){this._abo=null,this._ab&&dm(this._ab),this._ab=null}_seite(){var a,l,c,h;let e=this._lage,t=this._vorschau,n=[];if(!e)return null;let i=t!=null&&t.liste?um(t.liste,t.typ):[];i.length?n.push(D("h3","",t.typ==="hourly"?"N\xE4chste Stunden":"N\xE4chste Tage"),...i.map(u=>{var v,y;let f=D("div","stunde"),d=dt(Ch(u.condition)),g=D("span","regenmenge"),_=u.precipitation>0?`${Ph(u.precipitation)} ${((y=(v=this._hass.states[this._c.entity])==null?void 0:v.attributes)==null?void 0:y.precipitation_unit)||"mm"}`:"",p=u.precipitation_probability>0?`${Math.round(u.precipitation_probability)} %`:"";g.textContent=[_,p].filter(Boolean).join(", ");let m=Number.isFinite(u.temperature)?`${Math.round(u.temperature)}\xB0${Number.isFinite(u.templow)?` / ${Math.round(u.templow)}\xB0`:""}`:"";return f.append(D("span","wann",fl(u,t.typ)),d,D("span","lage",Rh(u.condition)||""),D("b","",m),g),f})):t!=null&&t.grund||t!=null&&t.liste?n.push(D("small","absatz",t.grund||"Keine Vorhersage vorhanden")):this._c.entity&&n.push(D("small","absatz","Vorhersage wird geladen \u2026"));let r=Object.entries(e.werte).filter(([u,f])=>f&&u!=="temperatur").map(([u,f])=>{let d=u==="wind"&&e.richtung!==null?` aus ${Pw[Math.round((e.richtung%360+360)%360/45)%8]}`:"";return Xe(Th[u],u==="gefuehlt"?tn(f.roh):u==="uv"?`${Ph(f.v)}, ${cm(f.v)}`:`${Ph(f.roh)} ${f.e||""}${d}`.trim(),f.id?()=>this._b.info(f.id):null)});r.length&&n.push(D("h3","","Jetzt"),...r),e.fehler.length&&n.push(D("h3","","Kein Wert"),...e.fehler.map(u=>Xe(Th[u.name]||"Windrichtung",u.grund,()=>this._b.info(u.id))));let o=(l=(a=this._b.lage).mond)==null?void 0:l.call(a);return o&&n.push(Xe("Mond",o,()=>this._b.blatt.oeffne("mond"))),this._c.entity&&((h=(c=this._hass)==null?void 0:c.states)!=null&&h[this._c.entity])&&n.push(Me("breit","Mehr in Home Assistant",()=>this._b.info(this._c.entity))),{titel:[e.text,e.grad!==null&&tn(e.grad)].filter(Boolean).join(", ")||"Wetter",unter:(t==null?void 0:t.typ)==="hourly"?fm(i,e.faellt):"",inhalt:n}}loese(){this._kuendige(),this._b.viewer.nachBild.delete(this._nach),this._modell=null,this._knopf.remove(),this._himmel.remove(),this._b.rahmen.classList.remove("mitwetter")}};function dm(s){try{Promise.resolve(s()).catch(()=>{})}catch{}}var pm={type:"change"},Ih={type:"start"},mm={type:"end"},pl=new Qn,gm=new cn,kw=Math.cos(70*ca.DEG2RAD),ml=class extends Nn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Un.ROTATE,MIDDLE:Un.DOLLY,RIGHT:Un.PAN},this.touches={ONE:On.ROTATE,TWO:On.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(w){w.addEventListener("keydown",re),this._domElementKeyEvents=w},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(pm),n.update(),r=i.NONE},this.update=(function(){let w=new k,X=new Jt().setFromUnitVectors(e.up,new k(0,1,0)),H=X.clone().invert(),j=new k,J=new Jt,be=new k,Ce=2*Math.PI;return function(At=null){let Qe=n.object.position;w.copy(Qe).sub(n.target),w.applyQuaternion(X),a.setFromVector3(w),n.autoRotate&&r===i.NONE&&P(b(At)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let Et=n.minAzimuthAngle,Tt=n.maxAzimuthAngle;isFinite(Et)&&isFinite(Tt)&&(Et<-Math.PI?Et+=Ce:Et>Math.PI&&(Et-=Ce),Tt<-Math.PI?Tt+=Ce:Tt>Math.PI&&(Tt-=Ce),Et<=Tt?a.theta=Math.max(Et,Math.min(Tt,a.theta)):a.theta=a.theta>(Et+Tt)/2?Math.max(Et,a.theta):Math.min(Tt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor);let sn=!1;if(n.zoomToCursor&&T||n.object.isOrthographicCamera)a.radius=he(a.radius);else{let rn=a.radius;a.radius=he(a.radius*c),sn=rn!=a.radius}if(w.setFromSpherical(a),w.applyQuaternion(H),Qe.copy(n.target).add(w),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0)),n.zoomToCursor&&T){let rn=null;if(n.object.isPerspectiveCamera){let ai=w.length();rn=he(ai*c);let Ti=ai-rn;n.object.position.addScaledVector(S,Ti),n.object.updateMatrixWorld(),sn=!!Ti}else if(n.object.isOrthographicCamera){let ai=new k(I.x,I.y,0);ai.unproject(n.object);let Ti=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),sn=Ti!==n.object.zoom;let Ri=new k(I.x,I.y,0);Ri.unproject(n.object),n.object.position.sub(Ri).add(ai),n.object.updateMatrixWorld(),rn=w.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;rn!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(rn).add(n.object.position):(pl.origin.copy(n.object.position),pl.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(pl.direction))<kw?e.lookAt(n.target):(gm.setFromNormalAndCoplanarPoint(n.object.up,n.target),pl.intersectPlane(gm,n.target))))}else if(n.object.isOrthographicCamera){let rn=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),rn!==n.object.zoom&&(n.object.updateProjectionMatrix(),sn=!0)}return c=1,T=!1,sn||j.distanceToSquared(n.object.position)>o||8*(1-J.dot(n.object.quaternion))>o||be.distanceToSquared(n.target)>o?(n.dispatchEvent(pm),j.copy(n.object.position),J.copy(n.object.quaternion),be.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",_e),n.domElement.removeEventListener("pointerdown",pt),n.domElement.removeEventListener("pointercancel",E),n.domElement.removeEventListener("wheel",Q),n.domElement.removeEventListener("pointermove",L),n.domElement.removeEventListener("pointerup",E),n.domElement.getRootNode().removeEventListener("keydown",ye,{capture:!0}),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",re),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,a=new Ir,l=new Ir,c=1,h=new k,u=new ge,f=new ge,d=new ge,g=new ge,_=new ge,p=new ge,m=new ge,v=new ge,y=new ge,S=new k,I=new ge,T=!1,A=[],x={},M=!1;function b(w){return w!==null?2*Math.PI/60*n.autoRotateSpeed*w:2*Math.PI/60/60*n.autoRotateSpeed}function C(w){let X=Math.abs(w*.01);return Math.pow(.95,n.zoomSpeed*X)}function P(w){l.theta-=w}function N(w){l.phi-=w}let B=(function(){let w=new k;return function(H,j){w.setFromMatrixColumn(j,0),w.multiplyScalar(-H),h.add(w)}})(),Y=(function(){let w=new k;return function(H,j){n.screenSpacePanning===!0?w.setFromMatrixColumn(j,1):(w.setFromMatrixColumn(j,0),w.crossVectors(n.object.up,w)),w.multiplyScalar(H),h.add(w)}})(),F=(function(){let w=new k;return function(H,j){let J=n.domElement;if(n.object.isPerspectiveCamera){let be=n.object.position;w.copy(be).sub(n.target);let Ce=w.length();Ce*=Math.tan(n.object.fov/2*Math.PI/180),B(2*H*Ce/J.clientHeight,n.object.matrix),Y(2*j*Ce/J.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(B(H*(n.object.right-n.object.left)/n.object.zoom/J.clientWidth,n.object.matrix),Y(j*(n.object.top-n.object.bottom)/n.object.zoom/J.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function q(w){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function G(w){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function se(w,X){if(!n.zoomToCursor)return;T=!0;let H=n.domElement.getBoundingClientRect(),j=w-H.left,J=X-H.top,be=H.width,Ce=H.height;I.x=j/be*2-1,I.y=-(J/Ce)*2+1,S.set(I.x,I.y,1).unproject(n.object).sub(n.object.position).normalize()}function he(w){return Math.max(n.minDistance,Math.min(n.maxDistance,w))}function de(w){u.set(w.clientX,w.clientY)}function Oe(w){se(w.clientX,w.clientX),m.set(w.clientX,w.clientY)}function Je(w){g.set(w.clientX,w.clientY)}function K(w){f.set(w.clientX,w.clientY),d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let X=n.domElement;P(2*Math.PI*d.x/X.clientHeight),N(2*Math.PI*d.y/X.clientHeight),u.copy(f),n.update()}function te(w){v.set(w.clientX,w.clientY),y.subVectors(v,m),y.y>0?q(C(y.y)):y.y<0&&G(C(y.y)),m.copy(v),n.update()}function pe(w){_.set(w.clientX,w.clientY),p.subVectors(_,g).multiplyScalar(n.panSpeed),F(p.x,p.y),g.copy(_),n.update()}function le(w){se(w.clientX,w.clientY),w.deltaY<0?G(C(w.deltaY)):w.deltaY>0&&q(C(w.deltaY)),n.update()}function Fe(w){let X=!1;switch(w.code){case n.keys.UP:w.ctrlKey||w.metaKey||w.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),X=!0;break;case n.keys.BOTTOM:w.ctrlKey||w.metaKey||w.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),X=!0;break;case n.keys.LEFT:w.ctrlKey||w.metaKey||w.shiftKey?P(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),X=!0;break;case n.keys.RIGHT:w.ctrlKey||w.metaKey||w.shiftKey?P(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),X=!0;break}X&&(w.preventDefault(),n.update())}function Pe(w){if(A.length===1)u.set(w.pageX,w.pageY);else{let X=ze(w),H=.5*(w.pageX+X.x),j=.5*(w.pageY+X.y);u.set(H,j)}}function We(w){if(A.length===1)g.set(w.pageX,w.pageY);else{let X=ze(w),H=.5*(w.pageX+X.x),j=.5*(w.pageY+X.y);g.set(H,j)}}function z(w){let X=ze(w),H=w.pageX-X.x,j=w.pageY-X.y,J=Math.sqrt(H*H+j*j);m.set(0,J)}function $e(w){n.enableZoom&&z(w),n.enablePan&&We(w)}function Ve(w){n.enableZoom&&z(w),n.enableRotate&&Pe(w)}function rt(w){if(A.length==1)f.set(w.pageX,w.pageY);else{let H=ze(w),j=.5*(w.pageX+H.x),J=.5*(w.pageY+H.y);f.set(j,J)}d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let X=n.domElement;P(2*Math.PI*d.x/X.clientHeight),N(2*Math.PI*d.y/X.clientHeight),u.copy(f)}function Se(w){if(A.length===1)_.set(w.pageX,w.pageY);else{let X=ze(w),H=.5*(w.pageX+X.x),j=.5*(w.pageY+X.y);_.set(H,j)}p.subVectors(_,g).multiplyScalar(n.panSpeed),F(p.x,p.y),g.copy(_)}function Ye(w){let X=ze(w),H=w.pageX-X.x,j=w.pageY-X.y,J=Math.sqrt(H*H+j*j);v.set(0,J),y.set(0,Math.pow(v.y/m.y,n.zoomSpeed)),q(y.y),m.copy(v);let be=(w.pageX+X.x)*.5,Ce=(w.pageY+X.y)*.5;se(be,Ce)}function Be(w){n.enableZoom&&Ye(w),n.enablePan&&Se(w)}function Ie(w){n.enableZoom&&Ye(w),n.enableRotate&&rt(w)}function pt(w){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(w.pointerId),n.domElement.addEventListener("pointermove",L),n.domElement.addEventListener("pointerup",E)),!ce(w)&&(He(w),w.pointerType==="touch"?ke(w):$(w)))}function L(w){n.enabled!==!1&&(w.pointerType==="touch"?ne(w):Z(w))}function E(w){switch(Ee(w),A.length){case 0:n.domElement.releasePointerCapture(w.pointerId),n.domElement.removeEventListener("pointermove",L),n.domElement.removeEventListener("pointerup",E),n.dispatchEvent(mm),r=i.NONE;break;case 1:let X=A[0],H=x[X];ke({pointerId:X,pageX:H.x,pageY:H.y});break}}function $(w){let X;switch(w.button){case 0:X=n.mouseButtons.LEFT;break;case 1:X=n.mouseButtons.MIDDLE;break;case 2:X=n.mouseButtons.RIGHT;break;default:X=-1}switch(X){case Un.DOLLY:if(n.enableZoom===!1)return;Oe(w),r=i.DOLLY;break;case Un.ROTATE:if(w.ctrlKey||w.metaKey||w.shiftKey){if(n.enablePan===!1)return;Je(w),r=i.PAN}else{if(n.enableRotate===!1)return;de(w),r=i.ROTATE}break;case Un.PAN:if(w.ctrlKey||w.metaKey||w.shiftKey){if(n.enableRotate===!1)return;de(w),r=i.ROTATE}else{if(n.enablePan===!1)return;Je(w),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Ih)}function Z(w){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;K(w);break;case i.DOLLY:if(n.enableZoom===!1)return;te(w);break;case i.PAN:if(n.enablePan===!1)return;pe(w);break}}function Q(w){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(w.preventDefault(),n.dispatchEvent(Ih),le(ee(w)),n.dispatchEvent(mm))}function ee(w){let X=w.deltaMode,H={clientX:w.clientX,clientY:w.clientY,deltaY:w.deltaY};switch(X){case 1:H.deltaY*=16;break;case 2:H.deltaY*=100;break}return w.ctrlKey&&!M&&(H.deltaY*=10),H}function ye(w){w.key==="Control"&&(M=!0,n.domElement.getRootNode().addEventListener("keyup",oe,{passive:!0,capture:!0}))}function oe(w){w.key==="Control"&&(M=!1,n.domElement.getRootNode().removeEventListener("keyup",oe,{passive:!0,capture:!0}))}function re(w){n.enabled===!1||n.enablePan===!1||Fe(w)}function ke(w){switch(Le(w),A.length){case 1:switch(n.touches.ONE){case On.ROTATE:if(n.enableRotate===!1)return;Pe(w),r=i.TOUCH_ROTATE;break;case On.PAN:if(n.enablePan===!1)return;We(w),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case On.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;$e(w),r=i.TOUCH_DOLLY_PAN;break;case On.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Ve(w),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Ih)}function ne(w){switch(Le(w),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;rt(w),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Se(w),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Be(w),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Ie(w),n.update();break;default:r=i.NONE}}function _e(w){n.enabled!==!1&&w.preventDefault()}function He(w){A.push(w.pointerId)}function Ee(w){delete x[w.pointerId];for(let X=0;X<A.length;X++)if(A[X]==w.pointerId){A.splice(X,1);return}}function ce(w){for(let X=0;X<A.length;X++)if(A[X]==w.pointerId)return!0;return!1}function Le(w){let X=x[w.pointerId];X===void 0&&(X=new ge,x[w.pointerId]=X),X.set(w.pageX,w.pageY)}function ze(w){let X=w.pointerId===A[0]?A[1]:A[0];return x[X]}n.domElement.addEventListener("contextmenu",_e),n.domElement.addEventListener("pointerdown",pt),n.domElement.addEventListener("pointercancel",E),n.domElement.addEventListener("wheel",Q,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",ye,{passive:!0,capture:!0}),this.update()}};function xm(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ut,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=_m(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=_m(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function _m(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ct(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function kh(s,e){if(e===pd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===kr||e===aa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===kr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var gl=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Qh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=wi.extractUrlBase(e);o=wi.resolveURL(c,this.path)}else o=wi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Rr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wm){try{o[Ge.KHR_BINARY_GLTF]=new eu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new au(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Ge.KHR_MATERIALS_UNLIT:o[u]=new Uh;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[u]=new tu(r,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[u]=new nu;break;case Ge.KHR_MESH_QUANTIZATION:o[u]=new iu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Lw(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Dh=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ot);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ia(h),c.distance=u;break;case"spot":c=new na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Uh=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return vt}extendParams(e,t,n){let i=[];e.color=new fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ot),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}},Oh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Fh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ot)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(a[0],a[1],a[2],Ot),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(a[0],a[1],a[2],Ot),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Kh=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zh=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Jh=class{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Qh=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Mn.TRIANGLES&&c.mode!==Mn.TRIANGLE_STRIP&&c.mode!==Mn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new Ne,p=new k,m=new Jt,v=new k(1,1,1),y=new Wo(g.geometry,g.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),y.setMatrixAt(S,_.compose(p,m,v));for(let S in l)if(S==="_COLOR_0"){let I=l[S];y.instanceColor=new Vi(I.array,I.itemSize,I.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&g.geometry.setAttribute(S,l[S]);ht.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},wm="glTF",Gr=12,ym={JSON:1313821514,BIN:5130562},eu=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Gr,r=new DataView(e,Gr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ym.JSON){let c=new Uint8Array(e,Gr+o,a);this.content=n.decode(c)}else if(l===ym.BIN){let c=Gr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=ru[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ru[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=nr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(d)},a,c,Ot,f)})})}},nu=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},iu=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},_l=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,p=-2*d+3*f,m=d-f,v=1-p,y=m-f+u;for(let S=0;S!==a;S++){let I=o[_+S+a],T=o[_+S+l]*h,A=o[g+S+a],x=o[g+S]*h;r[S]=v*I+y*T+p*A+m*x}return r}},zw=new Jt,su=class extends _l{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return zw.fromArray(r).normalize().toArray(r),r}},Mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bm={9728:bt,9729:Kt,9984:Vc,9985:mr,9986:xs,9987:Ln},vm={33071:Zn,33648:yr,10497:Bi},Lh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ru={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Nw={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Rs},zh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Dw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),s.DefaultMaterial}function qi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Uw(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Ow(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fw(s){let e,t=s.extensions&&s.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Nh(t.attributes):e=s.indices+":"+Nh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Nh(s.targets[n]);return e}function Nh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ou(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Hw=new Ne,au=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator!="undefined"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||n||i&&r<98?this.textureLoader=new ea(this.options.manager):this.textureLoader=new sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return qi(r,a,i),oi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(wi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Lh[i.type],a=nr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ct(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Lh[i.type],c=nr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,p;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=t.cache.get(v);y||(_=new c(a,m*d,i.count*d/h),y=new Ns(_,d/h),t.cache.add(v,y)),p=new Hi(y,l,f%d/h,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),p=new ct(_,l,g);if(i.sparse!==void 0){let m=Lh.SCALAR,v=nr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,I=new v(o[1],y,i.sparse.count*m),T=new c(o[2],S,i.sparse.count*l);a!==null&&(p=new ct(p.array.slice(),p.itemSize,p.normalized));for(let A=0,x=I.length;A<x;A++){let M=I[A];if(p.setX(M,T[A*l]),l>=2&&p.setY(M,T[A*l+1]),l>=3&&p.setZ(M,T[A*l+2]),l>=4&&p.setW(M,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=bm[f.magFilter]||Kt,h.minFilter=bm[f.minFilter]||Ln,h.wrapS=vm[f.wrapS]||Bi,h.wrapT=vm[f.wrapT]||Bi,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let p=new Ut(_);p.needsUpdate=!0,f(p)}),t.load(wi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),oi(u,o),u.userData.mimeType=o.mimeType||Bw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Tr,qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Er,qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Os}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ge.KHR_MATERIALS_UNLIT]){let u=i[Ge.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new fe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ot),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=lt);let h=r.alphaMode||zh.OPAQUE;if(h===zh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===zh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==vt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==vt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==vt){let u=r.emissiveFactor;a.emissive=new fe().setRGB(u[0],u[1],u[2],Ot)}return r.emissiveTexture!==void 0&&o!==vt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&qi(i,u,r),u})}createUniqueName(e){let t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Mm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Fw(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Mm(new ut,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Dw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],p=o[d],m,v=c[d];if(p.mode===Mn.TRIANGLES||p.mode===Mn.TRIANGLE_STRIP||p.mode===Mn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Vo(_,v):new Ze(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Mn.TRIANGLE_STRIP?m.geometry=kh(m.geometry,aa):p.mode===Mn.TRIANGLE_FAN&&(m.geometry=kh(m.geometry,kr));else if(p.mode===Mn.LINES)m=new jo(_,v);else if(p.mode===Mn.LINE_STRIP)m=new Ds(_,v);else if(p.mode===Mn.LINE_LOOP)m=new Yo(_,v);else if(p.mode===Mn.POINTS)m=new qo(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ow(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),oi(m,r),p.extensions&&qi(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&qi(i,u[0],r),u[0];let f=new Yt;r.extensions&&qi(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(ca.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ks(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ne;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Go(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],_=d.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let v=0,y=f.length;v<y;v++){let S=f[v],I=d[v],T=g[v],A=_[v],x=p[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let M=n._createAnimationTracks(S,I,T,A,x);if(M)for(let b=0;b<M.length;b++)m.push(M[b])}return new Qo(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Hw)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ar:c.length>1?h=new Yt:c.length===1?h=c[0]:h=new ht,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),oi(h,r),r.extensions&&qi(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Yt;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&qi(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof qt||f instanceof Ut)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ei[r.path]===Ei.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ei[r.path]){case Ei.weights:c=ei;break;case Ei.rotation:c=ti;break;case Ei.position:case Ei.scale:c=ni;break;default:n.itemSize===1?c=ei:c=ni;break}let h=i.interpolation!==void 0?Nw[i.interpolation]:Cs,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ei[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ou(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ti?su:_l;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vw(s,e,t){let n=e.attributes,i=new Ht;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),a.normalized){let h=ou(nr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,l=new k;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=ou(nr[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Pt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Mm(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=ru[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),oi(s,e),Vw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Uw(s,e.targets,t):s})}function Gw(s){let e=new Zo({name:s.name,map:s.map||null,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest,side:s.side,vertexColors:s.vertexColors,depthWrite:s.depthWrite});return s.color&&e.color.copy(s.color),s.emissive&&e.emissive.copy(s.emissive),e}var Ww=s=>{var e,t;return[(e=s.color)==null?void 0:e.getHex(),(t=s.emissive)==null?void 0:t.getHex(),s.opacity,s.transparent,s.alphaTest,s.side,s.vertexColors,s.depthWrite,s.map?[s.map.source.uuid,s.map.wrapS,s.map.wrapT,s.map.channel,s.map.offset.toArray(),s.map.repeat.toArray(),s.map.rotation].join():""].join("|")},$w=.4;function Xw(s,e=40){let t=[],[n,i,r]=[new k,new k,new k];return s.updateWorldMatrix(!0,!0),s.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.attributes.position,l=o.geometry.index,c=l?l.count:a.count;for(let h=0;h+2<c;h+=3){[n,i,r].forEach((f,d)=>f.fromBufferAttribute(a,l?l.getX(h+d):h+d).applyMatrix4(o.matrixWorld)),n.add(i).add(r).divideScalar(3);let u=t.find(f=>f.mitte.distanceTo(n)<$w);u?(u.n+=1,u.mitte.lerp(n,1/u.n)):t.length<e&&t.push({mitte:n.clone(),n:1})}}),t.map(o=>o.mitte)}var xl=class s{static async lade(e,t,n,i,r={}){var l;let o=await kp(e,{signal:n,fortschritt:r.fortschritt,holen:r.holen});if((l=r.aufbau)==null||l.call(r),await new Promise(c=>{setTimeout(c,30)}),n!=null&&n.aborted)throw new DOMException("\xFCberholt","AbortError");let a=await new gl().parseAsync(o,"");return new s(a.scene,t,i)}constructor(e,t,n){this._lichtfeld=n,this.gruppe=new Yt,this.gruppe.add(e),this.gruppe.updateMatrixWorld(!0),this._namen=new Map,this._punkte=new Map,this.netze=[];let i=new Map;e.traverse(r=>{let o=r.userData.name||r.name;if(o&&!this._namen.has(o)&&this._namen.set(o,r),!r.isMesh||(this.netze.push(r),r.receiveShadow=!0,Array.isArray(r.material)))return;r.castShadow=!r.material.transparent;let a=Ww(r.material);i.has(a)||i.set(a,this._mitLicht(Gw(r.material))),r.material.dispose(),r.material=i.get(a)}),this.kasten=new Ht().setFromObject(this.gruppe),this._fasseZusammen(new Set(t))}_mitLicht(e){return this._lichtfeld?this._lichtfeld.haenge(e):e}eigenesMaterial(e){return e.material=this._mitLicht(e.material.clone()),e.material}get namen(){return[...this._namen.keys()]}objekt(e){return this._namen.get(e)||null}mitte(e){let t=this.objekt(e);return t?new Ht().setFromObject(t).getCenter(new k):null}ort({objekt:e,x:t,y:n,z:i}){return e?this.mitte(e):Number.isFinite(t)?new k(t,n,i):null}punkte(e){if(!this._punkte.has(e)){let t=this.objekt(e);this._punkte.set(e,t?Xw(t):[])}return this._punkte.get(e)}_fasseZusammen(e){var i;let t=new Set;for(let r of e)(i=this.objekt(r))==null||i.traverse(o=>t.add(o));let n=new Map;for(let r of this.netze){let o=Object.entries(r.geometry.attributes);if(!(!t.has(r)&&!Array.isArray(r.material)&&!r.isSkinnedMesh&&!r.isInstancedMesh&&!r.morphTargetInfluences&&r.matrixWorld.determinant()>0&&o.every(([,h])=>!h.isInterleavedBufferAttribute)))continue;let l=o.map(([h,u])=>`${h}:${u.itemSize}:${u.array.constructor.name}:${u.normalized}`).sort().join(),c=`${r.material.uuid}|${!!r.geometry.index}|${l}`;n.has(c)||n.set(c,[]),n.get(c).push(r)}for(let r of n.values()){if(r.length<2)continue;let o=r.map(c=>c.geometry.clone().applyMatrix4(c.matrixWorld)),a=xm(o);if(!a)continue;let l=new Ze(a,r[0].material);l.castShadow=r[0].castShadow,l.receiveShadow=!0,l.raycast=()=>{},this.gruppe.add(l);for(let c of r)c.visible=!1}}loese(){var t,n,i,r,o;let e=new Set;this.gruppe.traverse(a=>{var l;(l=a.geometry)==null||l.dispose();for(let c of[].concat(a.material||[]))e.add(c)});for(let a of e)(t=a.map)==null||t.dispose(),(o=(r=(i=(n=a.map)==null?void 0:n.source)==null?void 0:i.data)==null?void 0:r.close)==null||o.call(r),a.dispose();this.gruppe.removeFromParent(),this._namen.clear(),this.netze=[]}};var jw=1.1,cu=40,Sm=6,lu=Math.tan(cu*Math.PI/360)/Math.tan(Sm*Math.PI/360),yl=1e-4,bl=class{constructor(e,{kopfhoehe:t=()=>0,hintergrund:n,leistung:i,licht:r,sonne:{an:o},beiVerlust:a,beiGroesse:l}){this.bilder=0,this.modell=null,this.takt=new Set,this.nachBild=new Set,this._platz=e,this._kopfhoehe=t,this._zu=!1,this._beiGroesse=l;let c=i==="niedrig";this._renderer=new Fo({antialias:!c}),this._renderer.localClippingEnabled=!0,this._renderer.setPixelRatio(c?1:Math.min(globalThis.devicePixelRatio||1,2)),Object.assign(this._renderer.shadowMap,{enabled:o,type:Bc,autoUpdate:!1}),this.sonneLaeuft=!1,this.leinwand=this._renderer.domElement,e.append(this.leinwand),this.szene=new zs,this.szene.background=new fe(n||"#dfe4e6"),this.lichtfeld=r.kegel?new ya:null;let h=new ta("#ffffff","#8a8378",1.7);this.szene.add(h);let u=new Bs("#fff4e2",1.5);u.position.set(.5,1,.7),this.szene.add(u,u.target),this._umgebung=[h,u].map(f=>({l:f,voll:f.intensity})),this.kamera=new wt(cu,1,.1,500),this._steuerung=new ml(this.kamera,this.leinwand),this._steuerung.maxPolarAngle=Math.PI*.49,this._steuerung.addEventListener("change",()=>this.zeichne()),this._steuerung.addEventListener("start",()=>{this._flug=null}),this.takt.add(f=>this._fliege(f)),this._verlust=f=>{f.preventDefault(),a(!0)},this._zurueck=()=>{var f;(f=this.lichtfeld)==null||f.vergissSchatten(),this.erneuereSchatten(),a(!1),this.zeichne()},this.leinwand.addEventListener("webglcontextlost",this._verlust),this.leinwand.addEventListener("webglcontextrestored",this._zurueck),this._groesse=new ResizeObserver(()=>this._passeAn()),this._groesse.observe(e),this._passeAn()}setzeOben(e){this.oben=e,this._flug=null;let t=this._steuerung;this.kamera.fov=e?Sm:cu,t.enableRotate=!e,t.minPolarAngle=e?yl:0,t.maxPolarAngle=e?yl:Math.PI*.49,t.mouseButtons.LEFT=e?Un.PAN:Un.ROTATE,t.touches.ONE=e?On.PAN:On.ROTATE}_staffle(){if(!this.oben||!this.modell)return;let{min:e,max:t}=this.modell.kasten,n=this.kamera.position.y,i=Math.max(1,t.y-e.y),r=Math.max(.05,(n-t.y)/2),o=n-e.y+i;r===this.kamera.near&&o===this.kamera.far||(Object.assign(this.kamera,{near:r,far:o}),this.kamera.updateProjectionMatrix())}zeichne(){this._zu||this._bild||(this._bild=requestAnimationFrame(()=>{var n;if(this._bild=0,!this._sichtbar||this._renderer.getContext().isContextLost())return;let e=performance.now(),t=this._laeuft?Math.min(.1,(e-this._zuletzt)/1e3):1/60;this._zuletzt=e,this._laeuft=!1;for(let i of this.takt)i(t)&&(this._laeuft=!0);(n=this.lichtfeld)==null||n.backe(this._renderer),this._nebele(),this._staffle(),this._renderer.render(this.szene,this.kamera),this.bilder+=1;for(let i of this.nachBild)i();this._laeuft&&this.zeichne()}))}setzeHintergrund(e){var t;this.szene.background.set(e),(t=this.szene.fog)==null||t.color.set(e),this.zeichne()}setzeUmgebung(e){this._licht={himmel:e/1.15,sonne:e/1.7,echt:!0},this._mische()}setzeWolken(e){this._wolken=e,this._mische(),this.zeichne()}get wolken(){var e;return(e=this._licht)!=null&&e.echt&&this._wolken||0}_mische(){if(!this._licht)return;let[e,t]=this._umgebung,n=this._licht.echt&&this._wolken||0;e.l.intensity=e.voll*this._licht.himmel*1.15*(1-.2*n),t.l.intensity=t.voll*this._licht.sonne*1.7*(1-.93*n)}setzeNebel(e){!!this.szene.fog!=!!e&&(this.szene.fog=e?new Bo(this.szene.background.getHex(),1,100):null,this.zeichne())}_nebele(){if(!this.szene.fog||!this.modell)return;let{center:e,radius:t}=this.modell.kasten.getBoundingSphere(new Pt),n=this.kamera.position.distanceTo(e);this.szene.fog.near=Math.max(.1,n-t*1.2),this.szene.fog.far=n+t*1.1}setzeSonne(e,{himmel:t,sonne:n,farbe:i,echt:r=!0}){if(!this.modell)return;let o=this._umgebung[1],{center:a,radius:l}=this.modell.kasten.getBoundingSphere(new Pt);this.sonneLaeuft||(this.sonneLaeuft=!0,o.l.castShadow=!0,o.l.shadow.mapSize.set(2048,2048),o.l.shadow.bias=-4e-4,o.l.shadow.normalBias=.03),this._licht={himmel:t,sonne:n,echt:r},this._mische(),o.l.color.copy(i),o.l.target.position.copy(a),o.l.position.copy(a).addScaledVector(e,l*2),Object.assign(o.l.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:l*.9,far:l*3.1}),o.l.shadow.camera.updateProjectionMatrix(),this.erneuereSchatten(),this.zeichne()}erneuereSchatten(){this._renderer.shadowMap.needsUpdate=!0}get zeichenaufrufe(){return this._renderer.info.render.calls}_passeAn(){var o;let{clientWidth:e,clientHeight:t}=this._platz;if(this._sichtbar=e>0&&t>0,!this._sichtbar)return;(o=this._beiGroesse)==null||o.call(this,e),this._renderer.setSize(e,t),this.kamera.aspect=e/t;let[n,i,r]=this._versatz||[0,0,1];this.kamera.zoom=r,n||i?this.kamera.setViewOffset(e,t,-n*e,-i*t,e,t):this.kamera.clearViewOffset(),this.kamera.updateProjectionMatrix(),this.zeichne()}versetze(e,t,n){this._versatz=[e,t,n],this._passeAn()}async lade(e,t,n){var o;(o=this._abbruch)==null||o.abort();let i=this._abbruch=new AbortController,r=await xl.lade(e,t,i.signal,this.lichtfeld,n);if(this._zu||i.signal.aborted)throw r.loese(),new DOMException("\xFCberholt","AbortError");return this.raeume(),this.modell=r,this.szene.add(r.gruppe),this.zeichne(),r}raeume(){var e;(e=this.modell)==null||e.loese(),this.modell=null,this.zeichne()}get ansicht(){return{kamera:this.kamera.position.toArray(),ziel:this._steuerung.target.toArray()}}zeige(e,t=!1){this._flug=null;let n=this.modell.kasten.getBoundingSphere(new Pt),i=Math.max(n.radius,.5);if(this.kamera.near=i/100,this.kamera.far=i*20,this.kamera.updateProjectionMatrix(),this._steuerung.minDistance=i/20,this._steuerung.maxDistance=i*6*(this.oben?lu:1),this.oben&&(this._steuerung.minDistance*=lu),e&&!(this.oben&&t))this.kamera.position.fromArray(e.kamera),this._steuerung.target.fromArray(e.ziel),t&&this.kamera.position.sub(this._steuerung.target).multiplyScalar(Math.max(1,1.35/this.kamera.aspect)).add(this._steuerung.target);else{let r=this.oben?this._lot(e):new k(.35,.95,.75).normalize(),o=this._platz.clientHeight||1,a=this.oben?Math.min(this._kopfhoehe(),o/3):0;this._steuerung.target.copy(n.center),this.kamera.position.copy(n.center).add(r),this.kamera.lookAt(n.center);let l=this.kamera.quaternion.clone().invert(),c=Math.tan(this.kamera.fov*Math.PI/360)*(this.oben?1-(a+24)/o:.82),h=Math.tan(this.kamera.fov*Math.PI/360)*this.kamera.aspect*.94,{min:u,max:f}=this.modell.kasten,d=0;for(let g of[u.x,f.x])for(let _ of[u.y,f.y])for(let p of[u.z,f.z]){let m=new k(g,_,p).sub(n.center).applyQuaternion(l);d=Math.max(d,m.z+Math.abs(m.x)/h,m.z+Math.abs(m.y)/c)}if(this.kamera.position.copy(n.center).addScaledVector(r,d),a){let g=new k(-r.x,0,-r.z).normalize().multiplyScalar(a/o*d*Math.tan(this.kamera.fov*Math.PI/360));this.kamera.position.add(g),this._steuerung.target.add(g)}}this._staffle(),this._steuerung.update(),this.zeichne()}_lot(e){let[t,,n]=e?e.kamera.map((r,o)=>r-e.ziel[o]):[0,0,1],i=Math.round(Math.atan2(t,n)/(Math.PI/2))*(Math.PI/2);return new k(Math.sin(i)*yl,1,Math.cos(i)*yl).normalize()}fahreHeim(e){let t=this.ansicht;this.zeige(e,!0);let n=this.ansicht;this.zeige(t),this.fahre(n)}fahre(e){if(Fn()){this._flug=null,this.kamera.position.fromArray(e.kamera),this._steuerung.target.fromArray(e.ziel),this._steuerung.update(),this.zeichne();return}this._flug={t:0,von:[this.kamera.position.clone(),this._steuerung.target.clone()],nach:[new k(...e.kamera),new k(...e.ziel)]},this.zeichne()}fahreZu(e){let t=this.kamera.position.clone().sub(this._steuerung.target).normalize();this.oben||(t.y=Math.max(t.y,2.6));let{radius:n}=this.modell.kasten.getBoundingSphere(new Pt),i=Math.min(Math.max(7,n*.65)*(this.oben?lu:1),this.kamera.position.distanceTo(e));this.fahre({kamera:e.clone().addScaledVector(t.normalize(),i).toArray(),ziel:e.toArray()})}_fliege(e){let t=this._flug;if(!t)return!1;t.t=Math.min(1,t.t+e/jw);let n=t.t*t.t*(3-2*t.t);return this.kamera.position.lerpVectors(t.von[0],t.nach[0],n),this._steuerung.target.lerpVectors(t.von[1],t.nach[1],n),this._steuerung.update(),t.t===1&&(this._flug=null),t.t<1}projiziere(e){let t=e.clone().project(this.kamera);return{x:(t.x+1)/2*this._platz.clientWidth,y:(1-t.y)/2*this._platz.clientHeight,sichtbar:t.z<1&&Math.abs(t.x)<=1&&Math.abs(t.y)<=1}}stelle(e,t){if(!this.modell)return null;let n=new Pr;n.setFromCamera(new ge(e/this._platz.clientWidth*2-1,1-t/this._platz.clientHeight*2),this.kamera);let i=n.intersectObjects(this.modell.netze,!1).find(o=>o.face&&!o.object.material.transparent);if(!i)return null;let r=i.face.normal.clone().transformDirection(i.object.matrixWorld);return r.dot(n.ray.direction)>0&&r.negate(),{punkt:i.point,normal:r}}triff(e,t,n,i=26){var h,u;if(!this.modell)return null;let r=new Map;for(let f of n.keys())(h=this.modell.objekt(f))==null||h.traverse(d=>r.set(d,f));let o=new Pr,a=(f,d)=>{let g=new ge(f/this._platz.clientWidth*2-1,1-d/this._platz.clientHeight*2);o.setFromCamera(g,this.kamera);let _=o.intersectObjects(this.modell.netze,!1).find(p=>r.has(p.object)||!p.object.material.transparent);return _&&r.get(_.object)||null},l=a(e,t);if(l)return l;let c=[];for(let f of new Set(r.values()))for(let d of this.modell.punkte(f)){let g=this.projiziere(d),_=Math.hypot(g.x-e,g.y-t);g.sichtbar&&_<=i&&c.push({name:f,p:g,weg:_})}return c.sort((f,d)=>f.weg-d.weg),((u=c.find(f=>n.get(a(f.p.x,f.p.y))===n.get(f.name)))==null?void 0:u.name)||null}loese(){var e,t,n;this._zu=!0,(e=this._abbruch)==null||e.abort(),cancelAnimationFrame(this._bild),this._groesse.disconnect(),this.leinwand.removeEventListener("webglcontextlost",this._verlust),this.leinwand.removeEventListener("webglcontextrestored",this._zurueck),this._steuerung.dispose(),(t=this.modell)==null||t.loese(),this.modell=null,(n=this.lichtfeld)==null||n.loese(),this._renderer.dispose(),this._renderer.forceContextLoss(),this.leinwand.remove()}};var Am=["touchstart","touchmove","touchend","touchcancel"],Em="haus-von-oben",Tm="haus-waerme-an",Rm=760,Yw=980,Cm=/^\/api\/live_twin\//,qw={hell:"#dfe4e6",dunkel:"#1a1e21"},hu=class extends HTMLElement{static getStubConfig(){return{etagen:[{id:"haus",name:"Haus",modell:"/local/haus/haus.glb"}]}}setConfig(e){if((e==null?void 0:e.datei)!==void 0){$p(e.datei),this._holeQuelle(e);return}this._auftrag=null,this._uebernimm(yh(e))}async _holeQuelle(e){let t=this._auftrag={};this._warte("Karte wird geladen \u2026");try{let n=await jp(e.datei,(i,r)=>this._hole(i,r));t===this._auftrag&&this._uebernimm(yh(Xp(n,e)))}catch(n){t===this._auftrag&&this._warte(n.message.replace(/^ha-live-twin: /,`Fehler in ${e.datei.split("/").pop()}: `),()=>this._holeQuelle(e))}}_warte(e,t){this._stoppe(),this._config=null,this.shadowRoot||this.attachShadow({mode:"open"});let n=D("div","rahmen"),i=D("div","meldung");n.style.height="320px",n.append(i),this.shadowRoot.replaceChildren(D("style","",Eh),n),this._el={rahmen:n,meldung:i},this._themaFuer=void 0,this._thema(),this._melde(e,t)}_uebernimm(e){var t;this._stoppe(),this._config=e,e.etagen.some(n=>n.id===this._etage)||(this._etage=e.start),this._ansichten=new Map,this._modus=this._gemerkt(e)?"waerme":"normal",this._oben=this._gemerktOben(e),Object.assign(this,{_yamlRaeume:(t=e.waerme)==null?void 0:t.etagen,_boeden:new Map,_klassen:new Map,_zuordnung:null}),this._baue(),this.isConnected&&this._starte()}set hass(e){var t;if(this._hass=e,(t=this._hassDa)==null||t.call(this),this._thema(),!!this._bereit){if(this._bereicheNeu()&&this._ordneZu()){this._merkeAnsicht(),this._lade();return}for(let n of this._bausteine)n.waechter.geaendert(e)&&this._rufe(n,"aktualisiere",e);this._blatt.offen&&performance.now()-(this._blattZeit||0)>1e3&&(this._blattZeit=performance.now(),this._diagnose.aktualisiere(e),this._blatt.aktualisiere())}}_benenne(e){for(let t of this._config.etagen){let n=t.ohneName&&e.get(t.id);if(!n||n===t.name)continue;t.name=n;let i=[...this._el.etagen.children].find(r=>r.dataset.etage===t.id);i&&(i.lastChild.textContent=n),t.id===this._etage&&(this._el.name.textContent=wh(t))}}get hass(){return this._hass}_bereicheNeu(){if(!this._config.bereiche||!this._hass)return!1;let e=["areas","floors","devices","entities"].map(n=>this._hass[n]),t=!this._listen||e.some((n,i)=>n!==this._listen[i])||performance.now()-this._geordnet>1e4;return t&&(this._listen=e),t}_ordneZu(){var n;if(!this._config.bereiche||!((n=this._hass)!=null&&n.areas))return!1;this._geordnet=performance.now();let e=bp(this._config,this._yamlRaeume,this._hass,this._boeden,this._klassen),t=JSON.stringify([e.etagen,e.raeume]);return this._benenne(new Map(e.stock)),this._config.ausBereichen=e,t===this._zuordnung?!1:(this._zuordnung=t,this._config.waerme.etagen=e.etagen,!0)}connectedCallback(){this._config&&this._starte()}disconnectedCallback(){this._stoppe()}getCardSize(){return 10}getGridOptions(){return{columns:"full",min_columns:6}}_thema(){var i,r,o,a,l,c;if(!this._el)return;let e=!!(this._nachtruhe||((a=(r=(i=this._hass)==null?void 0:i.themes)==null?void 0:r.darkMode)!=null?a:(o=window.matchMedia)!=null&&o.call(window,"(prefers-color-scheme: dark)").matches)),t=!!this._nachtruhe;if(this._dunkel===e&&this._themaNacht===t&&this._themaFuer===this._viewer)return;this._themaNacht=t,this._dunkel=e,this._themaFuer=this._viewer,this._el.rahmen.classList.toggle("dunkel",e);let n=!t&&((l=this._config)==null?void 0:l.hintergrund)||qw[e?"dunkel":"hell"];this._el.rahmen.style.background=n,this._el.rahmen.style.setProperty("--grund",n),(c=this._viewer)==null||c.setzeHintergrund(n)}_gemerktOben({draufsicht:e}){if(!e.an)return!1;try{let t=localStorage.getItem(Em);if(t!==null)return t==="1"}catch{}return e.start}_setzeOben(e){this._merkeAnsicht(),this._oben=e,this._knopfOben.setAttribute("aria-pressed",String(e));try{localStorage.setItem(Em,e?"1":"0")}catch{}this._viewer.setzeOben(e),this._bereit&&this._zeigeAnsicht()}get _blick(){return this._etage+(this._oben?"|oben":"")}_zeigeAnsicht(){this._ansichten.has(this._blick)?this._viewer.zeige(this._ansichten.get(this._blick)):this._viewer.zeige(this._config.etagen.find(e=>e.id===this._etage).ansicht,!0)}_gemerkt(e){if(!e.waerme)return!1;try{let t=localStorage.getItem(Tm);if(t!==null)return t==="1"}catch{}return e.waerme.start}_baue(){this.shadowRoot||this.attachShadow({mode:"open"});let e=D("style","",Eh),t=D("div","rahmen");t.style.height=this._config.hoehe;let n=D("div","platz"),i=D("div","schilder"),r=D("div","etagen");r.setAttribute("role","group"),r.setAttribute("aria-label","Etage"),r.hidden=this._config.etagen.length<2;let{ids:o,unten:a}=Wp(this._config);for(let I of this._config.etagen){let T=Me("",void 0,()=>this._wechsle(I.id));T.append(Vd(o.length-a,a,I.id===this._config.uebersicht?null:o.indexOf(I.id)),D("span","",I.name)),T.dataset.etage=I.id,r.append(T)}let l=D("div","meldung");l.hidden=!0;let c=D("div","titel"),h=D("div","name"),u=Me("stand",void 0,()=>{var I;return(I=this._blatt)==null?void 0:I.oeffne("lage")});u.hidden=!0,c.append(h,u);let f=D("div","unten"),d=D("div","sockel");d.append(f);let g=D("div","ecke"),_=D("div","hinweis");_.setAttribute("role","status");let p=D("div","leiste"),m=D("div","bar");m.append(c,p);let v=D("div","bild");v.append(n,i,_,g,d);let y=D("div","fuss"),S=D("div","blatt");S.setAttribute("role","dialog"),S.hidden=!0,t.append(m,v,y,l,S),this.shadowRoot.replaceChildren(e,t),this._el={rahmen:t,platz:n,schilder:i,etagen:r,meldung:l,hinweis:_,leiste:p,blatt:S,unten:f,fuss:y,name:h,stand:u,ecke:g,sockel:d,kopf:m},this._ordneAn(1/0),this._themaFuer=void 0,this._thema(),this._markiere()}_starte(){if(this._viewer)return;let e=this._config;try{this._viewer=new bl(this._el.platz,{...e,kopfhoehe:()=>this._el.rahmen.classList.contains("schmal")?e.personen?106:84:0,beiVerlust:r=>this._melde(r?"3D-Anzeige wird wiederhergestellt \u2026":null),beiGroesse:r=>this._ordneAn(r)})}catch{this._melde("3D-Anzeige nicht m\xF6glich: Dieser Browser unterst\xFCtzt kein WebGL 2.");return}this._viewer.setzeOben(this._oben),this._thema();let{leinwand:t}=this._viewer;this._wisch=r=>{r.composedPath().some(o=>o===t||o.type==="range")&&r.stopPropagation()};for(let r of Am)window.addEventListener(r,this._wisch,{capture:!0,passive:!0});this._schilder=new sl(this._el.schilder,this._viewer),this._viewer.nachBild.add(()=>this._schilder.platziere()),this._blatt=new ua(this._el.blatt);let n=this._buehne();this._diagnose=null;let i=[...e.sonne.an?[new ll(n),...e.mond?[new Da(n)]:[]]:[],new _a(n),new ba(n),new Qa(n),new Ma(n)];e.waerme&&i.push(new Aa(n)),e.zwilling&&i.push(new el(n)),e.bewegung&&i.push(new Ea(n)),i.push(new Ha(n)),this._raum=e.raumblatt?new Ia(n):null,this._raum&&i.push(this._raum),i.push(new Na(n)),e.musik&&i.push(new Ca(n)),e.wetter&&i.push(new dl(n)),e.personen&&i.push(new Oa(n)),e.ruhe&&i.push(new il(n)),i.push(new cl(n),...e.energie?[new Ja(n)]:[],...e.gute_nacht?[new nl(n)]:[],new tl(n),this._diagnose=new qa(n)),e.draufsicht.an&&(this._knopfOben=Me("oben",void 0,()=>this._setzeOben(!this._oben)),this._knopfOben.append(dt("plan"),D("span","","2D")),this._knopfOben.setAttribute("aria-label","Von oben"),this._knopfOben.title="Von oben",this._knopfOben.setAttribute("aria-pressed",String(this._oben)),this._el.leiste.append(this._knopfOben)),this._bausteine=i.map(r=>({b:r,waechter:new ga(o=>r.ids(o))})),this._einzeln=[...e.schalter.filter(r=>r.leuchten||r.farben).flatMap(r=>r.objekte),...e.rolllaeden.map(r=>r.objekt),...e.tore.map(r=>r.objekt)],this._auswahl=new Map(e.schalter.flatMap(r=>r.objekte.map(o=>[o,r.entity]))),this._tippen=new hl(t,{tippen:(r,o)=>this._bediene(r,o,"tippen"),halten:(r,o)=>this._bediene(r,o,"halten")}),this._lade()}_ordneAn(e){let{rahmen:t,etagen:n,kopf:i,sockel:r}=this._el,o=e<Rm;t.classList.toggle("schmal",o),t.classList.toggle("mittel",!o&&e<Yw);let a=o?i:r;n.parentNode!==a&&a.prepend(n)}_buehne(){let e=this;return{viewer:this._viewer,config:this._config,schilder:this._schilder,blatt:this._blatt,leiste:this._el.leiste,ecke:this._el.ecke,unten:this._el.unten,fuss:this._el.fuss,stand:this._el.stand,rahmen:this._el.rahmen,lage:{},get modus(){return e._modus},waermeAktiv:()=>{var t;return this._modus==="waerme"&&Gs((t=this._config.waerme)==null?void 0:t.etagen[this._etage])},setzeModus:t=>this._setzeModus(t),etagenName:t=>{var n;return((n=this._config.etagen.find(i=>i.id===t))==null?void 0:n.name)||t},wechsle:t=>this._wechsle(t),info:t=>this._info(t),fuehreAus:(t,n)=>this._fuehreAus(t,n),schalte:(t,n,i,r)=>this._schalte(t,n,i,r),rufe:(t,n,i)=>this._rufeDienst(t,n,i),fahre:(t,n,i)=>this._rufeDienst(i,[{bereich:"cover",dienst:n,daten:{entity_id:t}}]),darfRuhen:()=>this._bereit&&!this.preview&&(this._config.ruhe.handy||!this._el.rahmen.classList.contains("schmal")),ruhe:(t,n)=>this._ruhe(t,n),nachts:t=>{this._nachtruhe=t,this._thema()},schiebe:t=>{let{rahmen:n,blatt:i}=this._el,r=i.offsetTop,o=t&&n.classList.contains("schmal")?Math.min(0,(74+r)/2-t):0;n.style.setProperty("--hub",`${Math.round(o)}px`)},zeigeOrt:t=>this._zeigeOrt(t),kopierKnopf:(t,n)=>this._kopierKnopf(t,n),oeffneNeben:(t,n,i)=>this._blatt.oeffne(t,n,{links:!!(i&&i.x>this._el.rahmen.clientWidth-400&&this._el.rahmen.clientWidth>=Rm)})}}_ruhe(e,t){var o,a;let{rahmen:n}=this._el,{etage:i}=this._config.ruhe;if(e){this._blatt.schliesse();for(let l of this._bausteine)(a=(o=l.b).ruhe)==null||a.call(o,!0)}n.classList.toggle("ruht",e),this._nachtruhe=t,this._thema();let r=n.classList.contains("schmal");this._viewer.versetze(...e?r?[0,.12,.9]:[.15,.06,.8]:[0,0,1]),e&&(this._ansichten.delete(i),this._ansichten.delete(`${i}|oben`),this._wechsle(i))}_stoppe(){var e;if(this._viewer){this._merkeAnsicht(),clearTimeout(this._hinweisUhr),this._el.hinweis.replaceChildren(),this._bereit=!1;for(let t of Am)window.removeEventListener(t,this._wisch,{capture:!0});this._tippen.loese();for(let{b:t}of this._bausteine)t.loese();(e=this._knopfOben)==null||e.remove(),this._blatt.loese(),this._schilder.loese(),this._viewer.loese(),this._viewer=null}}_rufe(e,t,...n){try{e.b[t](...n)}catch(i){e.gemeldet||(e.gemeldet=!0,console.warn(`ha-live-twin: ${t} fehlgeschlagen`,i))}}_merkeAnsicht(){this._bereit&&this._ansichten.set(this._blick,this._viewer.ansicht)}_markiere(){let e=this._config.etagen.find(t=>t.id===this._etage);this._el.name.textContent=wh(e),this._el.stand.replaceChildren();for(let t of this._el.etagen.children)t.setAttribute("aria-pressed",String(t.dataset.etage===this._etage))}_setzeModus(e){if(this._modus=e,this._config.waerme)try{localStorage.setItem(Tm,e==="waerme"?"1":"0")}catch{}this._bereit&&this._aktualisiere()}_wechsle(e){if(e===this._etage&&this._bereit){this._viewer.fahreHeim(this._config.etagen.find(t=>t.id===e).ansicht);return}e===this._etage||!this._viewer||!this._config.etagen.some(t=>t.id===e)||(this._merkeAnsicht(),this._etage=e,this._markiere(),this._lade())}async _hole(e,t){var n;return Cm.test(e)?(this._hass||await((n=this._warteHass)!=null?n:this._warteHass=new Promise(i=>{this._hassDa=i})),this._hass.fetchWithAuth(e,t)):fetch(e,t)}async _lade(){let e=this._viewer,t=this._config.etagen.find(i=>i.id===this._etage);this._bereit=!1;let n="Modell wird geladen \u2026";this._melde(n);try{let i=await e.lade(t.modell,this._einzeln,{fortschritt:(r,o)=>{let a=Lp(r,o);a!==n&&this._melde(n=a)},holen:(r,o)=>this._hole(r,o),aufbau:()=>this._melde("Modell wird aufgebaut \u2026")});t.id!==this._config.uebersicht&&this._boeden.set(t.id,i.namen.filter(r=>yp(r)||this._config.licht.raeume.includes(r)||this._config.raeume.some(o=>o.boden===r))),this._ordneZu();for(let r of this._bausteine)this._rufe(r,"verbinde",i,t.id);this._zeigeAnsicht(),this._melde(null),this._bereit=!0,this._aktualisiere(),this._fahreHin(),this.dispatchEvent(new CustomEvent("haus-3d-bereit",{detail:{etage:t.id}}))}catch(i){if(i.name==="AbortError"||e!==this._viewer)return;e.raeume(),this._schilder.leere();let r=Cm.test(t.modell)&&i.message==="HTTP 404"?"Datei liegt nicht in /config/live_twin, oder die Integration HA Live Twin Core ist nicht eingerichtet":/^HTTP/.test(i.message)?i.message:/^STILLE/.test(i.message)?`seit ${i.message.slice(7)} Sekunden kommen keine Daten`:"Datei nicht lesbar oder Verbindung weg";this._melde(`Modell \u201E${t.name}\u201C nicht geladen (${r}).`,()=>this._lade())}}_aktualisiere(){for(let e of this._bausteine)e.waechter.geaendert(this._hass),this._rufe(e,"aktualisiere",this._hass)}_melde(e,t){let n=this._el.meldung;n.hidden=!e,n.replaceChildren(),e&&(n.append(D("span","",e)),t&&n.append(Me("","Erneut laden",t)))}_frage(e,t,n){this._sage(""),clearTimeout(this._hinweisUhr);let i=()=>{clearTimeout(this._hinweisUhr),this._el.hinweis.replaceChildren()},r=Me("","Abbrechen",i),o=D("div","frage"),a=D("div");a.append(Me("ja",t,()=>{i(),n()}),r),o.append(D("span","",e),a),this._el.hinweis.replaceChildren(o),r.focus({preventScroll:!0}),this._hinweisUhr=setTimeout(i,1e4)}_sage(e,t){clearTimeout(this._hinweisUhr);let n=this._sagt={};return this._el.hinweis.replaceChildren(D("span","",e),...t?[Me("","R\xFCckg\xE4ngig",t)]:[]),this._hinweisUhr=setTimeout(()=>{this._el.hinweis.replaceChildren()},t?6e3:2500),n}async _rufeDienst(e,t,n){let i=this._sage(e),r=await Promise.allSettled(t.map(async o=>this._hass.callService(o.bereich,o.dienst,o.daten)));if(!(!this._viewer||this._sagt!==i)){if(r.some(o=>o.status==="rejected")){this._sage(`${e.split(":")[0]}: Schalten fehlgeschlagen`);return}n!=null&&n.length&&this._sage(e,()=>this._rufeDienst("R\xFCckg\xE4ngig gemacht",n))}}_schalte(e,t,n,i={}){let r=e.map(a=>{var l,c;return wa(a,(c=(l=this._hass)==null?void 0:l.states)==null?void 0:c[a])}).filter(Boolean),o=new Map;for(let a of e){let l=a.split(".")[0];o.set(l,[...o.get(l)||[],a])}return this._rufeDienst(n,[...o].map(([a,l])=>({bereich:a,dienst:t?"turn_on":"turn_off",daten:{entity_id:l.length===1?l[0]:l,...i}})),r)}_zeigeOrt(e){this._hin=e,this._modus==="waerme"&&this._setzeModus("normal"),e.etage!==this._etage?(this._blatt.schliesse(),this._wechsle(e.etage)):this._fahreHin()}_fahreHin(){var n;let e=this._hin;this._hin=null;let t=e&&e.etage===this._etage&&((n=this._viewer.modell)==null?void 0:n.ort(e));t&&this._viewer.fahreZu(t)}_kopierKnopf(e,t){let n=Me("breit",e,async()=>{let i=t();try{await navigator.clipboard.writeText(i),this._sage("Kopiert")}catch{let o=D("textarea");o.readOnly=!0,o.value=i,o.setAttribute("aria-label","Text zum Kopieren"),n.replaceWith(D("small","","Bitte markieren und von Hand kopieren:"),o),o.focus(),o.select()}});return n}_info(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_bediene(e,t,n){var a;if(!this._bereit||!this._hass)return;let i=this._schilder.triff(e,t);if(i){i[n]();return}let r=this._viewer.triff(e,t,this._auswahl),o=r&&this._config.schalter.find(l=>l.objekte.includes(r));if(o){this._fuehreAus(o,n);return}n==="tippen"&&((a=this._raum)==null||a.tippe(e,t))}async _fuehreAus(e,t){if(e[t]==="nichts"||!this._hass)return;let n=je(this._hass,e),{art:i,an:r}=Lt(this._hass,e.entity);if(i==="fehlt"){this._sage(`${n}: gibt es in Home Assistant nicht`);return}if(e[t]==="info"){this._info(e.entity);return}if(i==="weg"){this._sage(`${n}: nicht erreichbar`);return}let o=()=>this._schalte([e.entity],!r,`${n}: ${r?"aus":"ein"}geschaltet`);r&&this._config.nachfragen.includes(e.entity)?this._frage(`${n} wirklich ausschalten?`,"Ausschalten",o):await o()}};customElements.get("ha-live-twin")||customElements.define("ha-live-twin",hu);window.customCards=window.customCards||[];window.customCards.some(s=>s.type==="ha-live-twin")||window.customCards.push({type:"ha-live-twin",name:"HA Live Twin",description:"3D-Hausmodell mit Schaltern, W\xE4rmekarte, Rolll\xE4den, Ger\xE4ten und St\xF6rungen (0.23.0)"});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
