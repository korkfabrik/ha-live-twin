var Fn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bg=0,Nu=1,yg=2;var Ed=1,eh=2,Kn=3,Dn=0,Qt=1,ht=2,xi=0,ws=1,Po=2,Du=3,Uu=4,vg=5,Oi=100,wg=101,Mg=102,Sg=103,Ag=104,Eg=200,Tg=201,Rg=202,Cg=203,yc=204,vc=205,Pg=206,kg=207,Ig=208,zg=209,Lg=210,Ng=211,Dg=212,Ug=213,Og=214,Fg=0,Bg=1,Hg=2,ko=3,Vg=4,Gg=5,Wg=6,$g=7,th=0,Xg=1,jg=2,bi=0,Yg=1,qg=2,Kg=3,Zg=4,Jg=5,Qg=6,e_=7,Ou="attached",t_="detached",Td=300,Es=301,Ts=302,wc=303,Mc=304,ua=306,Hi=1e3,Zn=1001,wr=1002,vt=1003,nh=1004;var ys=1005;var Jt=1006,xr=1007;var Nn=1008;var xn=1009,n_=1010,i_=1011,Io=1012,Rd=1013,yi=1014,hn=1015,fa=1016,Cd=1017,Pd=1018,Rs=1020,s_=35902,r_=1021,o_=1022,un=1023,a_=1024,l_=1025,Ms=1026,Cs=1027,si=1028,kd=1029,c_=1030,Id=1031,zd=1033,Ol=33776,Fl=33777,Bl=33778,Hl=33779,Fu=35840,Bu=35841,Hu=35842,Vu=35843,Gu=36196,Wu=37492,$u=37496,Xu=37808,ju=37809,Yu=37810,qu=37811,Ku=37812,Zu=37813,Ju=37814,Qu=37815,ef=37816,tf=37817,nf=37818,sf=37819,rf=37820,of=37821,Vl=36492,af=36494,lf=36495,h_=36283,cf=36284,hf=36285,uf=36286;var Ps=2300,ks=2301,Gl=2302,ff=2400,df=2401,pf=2402,u_=2500;var Ld=0,da=1,Nr=2,f_=3200,d_=3201,ih=0,p_=1,gi="",Mt="srgb",Vt="srgb-linear",sh="display-p3",pa="display-p3-linear",zo="linear",ct="srgb",Lo="rec709",No="p3";var Ji=7680;var mf=519,m_=512,g_=513,__=514,Nd=515,x_=516,b_=517,y_=518,v_=519,Sc=35044;var gf="300 es",Jn=2e3,Do=2001,Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=1234567,br=Math.PI/180,Is=180/Math.PI;function Tn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[s&255]+Wt[s>>8&255]+Wt[s>>16&255]+Wt[s>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Gt(s,e,t){return Math.max(e,Math.min(t,s))}function rh(s,e){return(s%e+e)%e}function w_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function M_(s,e,t){return s!==e?(t-s)/(e-s):0}function yr(s,e,t){return(1-t)*s+t*e}function S_(s,e,t,n){return yr(s,e,1-Math.exp(-t*n))}function A_(s,e=1){return e-Math.abs(rh(s,e*2)-e)}function E_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function T_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function R_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function C_(s,e){return s+Math.random()*(e-s)}function P_(s){return s*(.5-Math.random())}function k_(s){s!==void 0&&(_f=s);let e=_f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function I_(s){return s*br}function z_(s){return s*Is}function L_(s){return(s&s-1)===0&&s!==0}function N_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function D_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function U_(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function En(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ma={DEG2RAD:br,RAD2DEG:Is,generateUUID:Tn,clamp:Gt,euclideanModulo:rh,mapLinear:w_,inverseLerp:M_,lerp:yr,damp:S_,pingpong:A_,smoothstep:E_,smootherstep:T_,randInt:R_,randFloat:C_,randFloatSpread:P_,seededRandom:k_,degToRad:I_,radToDeg:z_,isPowerOfTwo:L_,ceilPowerOfTwo:N_,floorPowerOfTwo:D_,setQuaternionFromProperEuler:U_,normalize:nt,denormalize:En},ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],p=i[3],m=i[6],v=i[1],b=i[4],S=i[7],k=i[2],T=i[5],A=i[8];return r[0]=o*_+a*v+l*k,r[3]=o*p+a*b+l*T,r[6]=o*m+a*S+l*A,r[1]=c*_+h*v+u*k,r[4]=c*p+h*b+u*T,r[7]=c*m+h*S+u*A,r[2]=f*_+d*v+g*k,r[5]=f*p+d*b+g*T,r[8]=f*m+d*S+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Ue;function Dd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function O_(){let s=Mr("canvas");return s.style.display="block",s}var xf={};function oh(s){s in xf||(xf[s]=!0,console.warn(s))}function F_(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bf=new Ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),yf=new Ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jr={[Vt]:{transfer:zo,primaries:Lo,toReference:s=>s,fromReference:s=>s},[Mt]:{transfer:ct,primaries:Lo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[pa]:{transfer:zo,primaries:No,toReference:s=>s.applyMatrix3(yf),fromReference:s=>s.applyMatrix3(bf)},[sh]:{transfer:ct,primaries:No,toReference:s=>s.convertSRGBToLinear().applyMatrix3(yf),fromReference:s=>s.applyMatrix3(bf).convertLinearToSRGB()}},B_=new Set([Vt,pa]),Ke={enabled:!0,_workingColorSpace:Vt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!B_.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Jr[e].toReference,i=Jr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Jr[s].primaries},getTransfer:function(s){return s===gi?zo:Jr[s].transfer}};function Ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $l(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qi,Ac=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qi===void 0&&(Qi=Mr("canvas")),Qi.width=e.width,Qi.height=e.height;let n=Qi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H_=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Xl(i[o].image)):r.push(Xl(i[o]))}else r=Xl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xl(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Ac.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var V_=0,Ht=class s extends Un{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Zn,i=Zn,r=Jt,o=Nn,a=un,l=xn,c=s.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Tn(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Td;Ht.DEFAULT_ANISOTROPY=1;var qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(d+1)/2,k=(m+1)/2,T=(h+f)/4,A=(u+_)/4,M=(g+p)/4;return b>S&&b>k?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=A/n):S>k?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=M/i):k<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(k),n=A/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends Un{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oo=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vt,this.minFilter=vt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vt,this.minFilter=vt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*_,v=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let k=Math.sqrt(b),T=Math.atan2(k,m*v);p=Math.sin(p*T)/k,a=Math.sin(a*T)/k}let S=a*v;if(l=l*p+f*S,c=c*p+d*S,h=h*p+g*S,u=u*p+_*S,p===1-a){let k=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=k,c*=k,h*=k,u*=k}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new I,vf=new Xt,kt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),eo.subVectors(this.max,or),es.subVectors(e.a,or),ts.subVectors(e.b,or),ns.subVectors(e.c,or),hi.subVectors(ts,es),ui.subVectors(ns,ts),ki.subVectors(es,ns);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-ki.z,ki.y,hi.z,0,-hi.x,ui.z,0,-ui.x,ki.z,0,-ki.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-ki.y,ki.x,0];return!Yl(t,es,ts,ns,eo)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,es,ts,ns,eo))?!1:(to.crossVectors(hi,ui),t=[to.x,to.y,to.z],Yl(t,es,ts,ns,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new I,new I,new I,new I,new I,new I,new I,new I],Mn=new I,Qr=new kt,es=new I,ts=new I,ns=new I,hi=new I,ui=new I,ki=new I,or=new I,eo=new I,to=new I,Ii=new I;function Yl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ii.fromArray(s,r);let a=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var G_=new kt,ar=new I,ql=new I,It=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):G_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(ql)),this.expandByPoint(ar.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new I,Kl=new I,no=new I,fi=new I,Zl=new I,io=new I,Jl=new I,Qn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Kl.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(Kl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(no),a=fi.dot(this.direction),l=-fi.dot(no),c=fi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Kl).addScaledVector(no,f),d}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),i=$n.dot($n)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,i,r){Zl.subVectors(t,e),io.subVectors(n,e),Jl.crossVectors(Zl,io);let o=this.direction.dot(Jl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,e);let l=a*this.direction.dot(io.crossVectors(fi,io));if(l<0)return null;let c=a*this.direction.dot(Zl.cross(fi));if(c<0||l+c>o)return null;let h=-a*fi.dot(Jl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,p)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),o=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W_,e,$_)}lookAt(e,t,n){let i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),di.crossVectors(n,an),di.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),di.crossVectors(n,an)),di.normalize(),so.crossVectors(an,di),i[0]=di.x,i[4]=so.x,i[8]=an.x,i[1]=di.y,i[5]=so.y,i[9]=an.y,i[2]=di.z,i[6]=so.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],b=n[7],S=n[11],k=n[15],T=i[0],A=i[4],M=i[8],x=i[12],y=i[1],C=i[5],P=i[9],N=i[13],B=i[2],j=i[6],F=i[10],q=i[14],G=i[3],se=i[7],he=i[11],de=i[15];return r[0]=o*T+a*y+l*B+c*G,r[4]=o*A+a*C+l*j+c*se,r[8]=o*M+a*P+l*F+c*he,r[12]=o*x+a*N+l*q+c*de,r[1]=h*T+u*y+f*B+d*G,r[5]=h*A+u*C+f*j+d*se,r[9]=h*M+u*P+f*F+d*he,r[13]=h*x+u*N+f*q+d*de,r[2]=g*T+_*y+p*B+m*G,r[6]=g*A+_*C+p*j+m*se,r[10]=g*M+_*P+p*F+m*he,r[14]=g*x+_*N+p*q+m*de,r[3]=v*T+b*y+S*B+k*G,r[7]=v*A+b*C+S*j+k*se,r[11]=v*M+b*P+S*F+k*he,r[15]=v*x+b*N+S*q+k*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+p*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=u*p*c-_*f*c+_*l*d-a*p*d-u*l*m+a*f*m,b=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,S=h*_*c-g*u*c+g*a*d-o*_*d-h*a*m+o*u*m,k=g*u*l-h*_*l-g*a*f+o*_*f+h*a*p-o*u*p,T=t*v+n*b+i*S+r*k;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=v*A,e[1]=(_*f*r-u*p*r-_*i*d+n*p*d+u*i*m-n*f*m)*A,e[2]=(a*p*r-_*l*r+_*i*c-n*p*c-a*i*m+n*l*m)*A,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*A,e[4]=b*A,e[5]=(h*p*r-g*f*r+g*i*d-t*p*d-h*i*m+t*f*m)*A,e[6]=(g*l*r-o*p*r-g*i*c+t*p*c+o*i*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*A,e[8]=S*A,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*m-t*u*m)*A,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=k*A,e[13]=(h*_*i-g*u*i+g*n*f-t*_*f-h*n*p+t*u*p)*A,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*A,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,p=o*u,m=a*u,v=l*c,b=l*h,S=l*u,k=n.x,T=n.y,A=n.z;return i[0]=(1-(_+m))*k,i[1]=(d+S)*k,i[2]=(g-b)*k,i[3]=0,i[4]=(d-S)*T,i[5]=(1-(f+m))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(g+b)*A,i[9]=(p-v)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=is.set(i[0],i[1],i[2]).length(),o=is.set(i[4],i[5],i[6]).length(),a=is.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);let c=1/r,h=1/o,u=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Jn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===Jn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Do)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Jn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h,g,_;if(a===Jn)g=(o+r)*u,_=-2*u;else if(a===Do)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new I,Sn=new Pe,W_=new I(0,0,0),$_=new I(1,1,1),di=new I,so=new I,an=new I,wf=new Pe,Mf=new Xt,Cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},X_=0,Sf=new I,ss=new Xt,Xn=new Pe,ro=new I,lr=new I,j_=new I,Y_=new Xt,Af=new I(1,0,0),Ef=new I(0,1,0),Tf=new I(0,0,1),Rf={type:"added"},q_={type:"removed"},rs={type:"childadded",child:null},Ql={type:"childremoved",child:null},ft=class s extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new Cn,n=new Xt,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ue}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Af,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Af,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(lr,ro,this.up):Xn.lookAt(ro,lr,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),ss.setFromRotationMatrix(Xn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q_),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,j_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Y_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new I(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new I,jn=new I,ec=new I,Yn=new I,os=new I,as=new I,Cf=new I,tc=new I,nc=new I,ic=new I,Bi=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),An.subVectors(e,t),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){An.subVectors(i,t),jn.subVectors(n,t),ec.subVectors(e,t);let o=An.dot(An),a=An.dot(jn),l=An.dot(ec),c=jn.dot(jn),h=jn.dot(ec),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static isFrontFacing(e,t,n,i){return An.subVectors(n,t),jn.subVectors(e,t),An.cross(jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),An.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;os.subVectors(i,n),as.subVectors(r,n),tc.subVectors(e,n);let l=os.dot(tc),c=as.dot(tc);if(l<=0&&c<=0)return t.copy(n);nc.subVectors(e,i);let h=os.dot(nc),u=as.dot(nc);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(os,o);ic.subVectors(e,r);let d=os.dot(ic),g=as.dot(ic);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(as,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Cf.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Cf,a);let m=1/(p+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function sc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=rh(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=sc(o,r,e+1/3),this.g=sc(o,r,e),this.b=sc(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=Ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=$l(e.r),this.g=$l(e.g),this.b=$l(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ke.fromWorkingColorSpace($t.copy(this),e),Math.round(Gt($t.r*255,0,255))*65536+Math.round(Gt($t.g*255,0,255))*256+Math.round(Gt($t.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace($t.copy(this),t);let n=$t.r,i=$t.g,r=$t.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Mt){Ke.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,i=$t.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(oo);let n=yr(pi.h,oo.h,t),i=yr(pi.s,oo.s,t),r=yr(pi.l,oo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new ue;ue.NAMES=Ud;var K_=0,Zt=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=ws,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=vc,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ko&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wt=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new I,ao=new ge,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return oh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sc&&(e.usage=this.usage),e}};var Fo=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Z_=0,_n=new Pe,rc=new ft,ls=new I,ln=new kt,cr=new kt,Bt=new I,dt=class s extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dd(e)?Bo:Fo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return rc.lookAt(e),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Pt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(ln.min,cr.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,cr.max),ln.expandByPoint(Bt)):(ln.expandByPoint(cr.min),ln.expandByPoint(cr.max))}ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(e,c),Bt.add(ls)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<n.count;M++)a[M]=new I,l[M]=new I;let c=new I,h=new I,u=new I,f=new ge,d=new ge,g=new ge,_=new I,p=new I;function m(M,x,y){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[M].add(_),a[x].add(_),a[y].add(_),l[M].add(p),l[x].add(p),l[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let M=0,x=v.length;M<x;++M){let y=v[M],C=y.start,P=y.count;for(let N=C,B=C+P;N<B;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new I,S=new I,k=new I,T=new I;function A(M){k.fromBufferAttribute(i,M),T.copy(k);let x=a[M];b.copy(x),b.sub(k.multiplyScalar(k.dot(x))).normalize(),S.crossVectors(T,x);let C=S.dot(l[M])<0?-1:1;o.setXYZW(M,b.x,b.y,b.z,C)}for(let M=0,x=v.length;M<x;++M){let y=v[M],C=y.start,P=y.count;for(let N=C,B=C+P;N<B;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new Pe,zi=new Qn,lo=new It,kf=new I,cs=new I,hs=new I,us=new I,oc=new I,co=new I,ho=new ge,uo=new ge,fo=new ge,If=new I,zf=new I,Lf=new I,po=new I,mo=new I,Ze=class extends ft{constructor(e=new dt,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(oc.fromBufferAttribute(u,e),o?co.addScaledVector(oc,h):co.addScaledVector(oc.sub(t),h))}t.add(co)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(lo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(lo,kf)===null||zi.origin.distanceToSquared(kf)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,k=b;S<k;S+=3){let T=a.getX(S),A=a.getX(S+1),M=a.getX(S+2);i=go(this,m,e,n,c,h,u,T,A,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=a.getX(p),b=a.getX(p+1),S=a.getX(p+2);i=go(this,o,e,n,c,h,u,v,b,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,k=b;S<k;S+=3){let T=S,A=S+1,M=S+2;i=go(this,m,e,n,c,h,u,T,A,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=p,b=p+1,S=p+2;i=go(this,o,e,n,c,h,u,v,b,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function J_(s,e,t,n,i,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Dn,a),l===null)return null;mo.copy(a),mo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:s}}function go(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,cs),s.getVertexPosition(l,hs),s.getVertexPosition(c,us);let h=J_(s,e,t,n,cs,hs,us,po);if(h){i&&(ho.fromBufferAttribute(i,a),uo.fromBufferAttribute(i,l),fo.fromBufferAttribute(i,c),h.uv=Bi.getInterpolation(po,cs,hs,us,ho,uo,fo,new ge)),r&&(ho.fromBufferAttribute(r,a),uo.fromBufferAttribute(r,l),fo.fromBufferAttribute(r,c),h.uv1=Bi.getInterpolation(po,cs,hs,us,ho,uo,fo,new ge)),o&&(If.fromBufferAttribute(o,a),zf.fromBufferAttribute(o,l),Lf.fromBufferAttribute(o,c),h.normal=Bi.getInterpolation(po,cs,hs,us,If,zf,Lf,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Bi.getNormal(cs,hs,us,u.normal),h.face=u}return h}var Ar=class s extends dt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function g(_,p,m,v,b,S,k,T,A,M,x){let y=S/A,C=k/M,P=S/2,N=k/2,B=T/2,j=A+1,F=M+1,q=0,G=0,se=new I;for(let he=0;he<F;he++){let de=he*C-N;for(let Oe=0;Oe<j;Oe++){let Je=Oe*y-P;se[_]=Je*v,se[p]=de*b,se[m]=B,c.push(se.x,se.y,se.z),se[_]=0,se[p]=0,se[m]=T>0?1:-1,h.push(se.x,se.y,se.z),u.push(Oe/A),u.push(1-he/M),q+=1}}for(let he=0;he<M;he++)for(let de=0;de<A;de++){let Oe=f+de+j*he,Je=f+de+j*(he+1),K=f+(de+1)+j*(he+1),te=f+(de+1)+j*he;l.push(Oe,Je,te),l.push(Je,K,te),G+=6}a.addGroup(d,G,x),d+=G,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function qt(s){let e={};for(let t=0;t<s.length;t++){let n=zs(s[t]);for(let i in n)e[i]=n[i]}return e}function Q_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Od(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var e0={clone:zs,merge:qt},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Q_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ho=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new I,Nf=new ge,Df=new ge,St=class extends Ho{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Df),t.subVectors(Df,Nf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(br*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ds=1,Rc=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new St(fs,ds,e,t);i.layers=this.layers,this.add(i);let r=new St(fs,ds,e,t);r.layers=this.layers,this.add(r);let o=new St(fs,ds,e,t);o.layers=this.layers,this.add(o);let a=new St(fs,ds,e,t);a.layers=this.layers,this.add(a);let l=new St(fs,ds,e,t);l.layers=this.layers,this.add(l);let c=new St(fs,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vo=class extends Ht{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cc=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ar(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:xi});r.uniforms.tEquirect.value=t;let o=new Ze(i,r),a=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Jt),new Rc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ac=new I,i0=new I,s0=new Ue,cn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ac.subVectors(n,t).cross(i0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ac),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||s0.getNormalMatrix(e),i=this.coplanarPoint(ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new It,_o=new I,Er=class{constructor(e=new cn,t=new cn,n=new cn,i=new cn,r=new cn,o=new cn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],_=i[10],p=i[11],m=i[12],v=i[13],b=i[14],S=i[15];if(n[0].setComponents(l-r,f-c,p-d,S-m).normalize(),n[1].setComponents(l+r,f+c,p+d,S+m).normalize(),n[2].setComponents(l+o,f+h,p+g,S+v).normalize(),n[3].setComponents(l-o,f-h,p-g,S-v).normalize(),n[4].setComponents(l-a,f-u,p-_,S-b).normalize(),t===Jn)n[5].setComponents(l+a,f+u,p+_,S+b).normalize();else if(t===Do)n[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(_o.x=i.normal.x>0?e.max.x:e.min.x,_o.y=i.normal.y>0?e.max.y:e.min.y,_o.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function r0(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l._updateRange,f=l.updateRanges;if(s.bindBuffer(c,a),u.count===-1&&f.length===0&&s.bufferSubData(c,0,h),f.length!==0){for(let d=0,g=f.length;d<g;d++){let _=f[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}u.count!==-1&&(s.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Go=class s extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let b=0;b<c;b++){let S=b*u-r;g.push(S,-v,0),_.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let b=v+c*m,S=v+c*(m+1),k=v+1+c*(m+1),T=v+1+c*m;d.push(b,S,T),d.push(S,k,T)}this.setIndex(d),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,P0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`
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
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`struct PhysicalMaterial {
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
}`,rx=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`#include <common>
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
}`,fb=`#if DEPTH_PACKING == 3200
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
}`,db=`#define DISTANCE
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
}`,pb=`#define DISTANCE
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`uniform float scale;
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
}`,xb=`uniform vec3 diffuse;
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
}`,bb=`#include <common>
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
}`,yb=`uniform vec3 diffuse;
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
}`,vb=`#define LAMBERT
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
}`,wb=`#define LAMBERT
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
}`,Mb=`#define MATCAP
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
}`,Sb=`#define MATCAP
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
}`,Ab=`#define NORMAL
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
}`,Eb=`#define NORMAL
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
}`,Tb=`#define PHONG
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
}`,Rb=`#define PHONG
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
}`,Cb=`#define STANDARD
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
}`,Pb=`#define STANDARD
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
}`,kb=`#define TOON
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
}`,Ib=`#define TOON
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
}`,zb=`uniform float size;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Nb=`#include <common>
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
}`,Db=`uniform vec3 color;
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
}`,Ub=`uniform float rotation;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:_0,bsdfs:x0,iridescence_fragment:b0,bumpmap_pars_fragment:y0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:S0,color_fragment:A0,color_pars_fragment:E0,color_pars_vertex:T0,color_vertex:R0,common:C0,cube_uv_reflection_fragment:P0,defaultnormal_vertex:k0,displacementmap_pars_vertex:I0,displacementmap_vertex:z0,emissivemap_fragment:L0,emissivemap_pars_fragment:N0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:O0,envmap_common_pars_fragment:F0,envmap_pars_fragment:B0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:J0,envmap_vertex:V0,fog_vertex:G0,fog_pars_vertex:W0,fog_fragment:$0,fog_pars_fragment:X0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Y0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:K0,lights_pars_begin:Z0,lights_toon_fragment:Q0,lights_toon_pars_fragment:ex,lights_phong_fragment:tx,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:_x,morphinstance_vertex:xx,morphcolor_vertex:bx,morphnormal_vertex:yx,morphtarget_pars_vertex:vx,morphtarget_vertex:wx,normal_fragment_begin:Mx,normal_fragment_maps:Sx,normal_pars_fragment:Ax,normal_pars_vertex:Ex,normal_vertex:Tx,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Ix,opaque_fragment:zx,packing:Lx,premultiplied_alpha_fragment:Nx,project_vertex:Dx,dithering_fragment:Ux,dithering_pars_fragment:Ox,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Gx,shadowmask_pars_fragment:Wx,skinbase_vertex:$x,skinning_pars_vertex:Xx,skinning_vertex:jx,skinnormal_vertex:Yx,specularmap_fragment:qx,specularmap_pars_fragment:Kx,tonemapping_fragment:Zx,tonemapping_pars_fragment:Jx,transmission_fragment:Qx,transmission_pars_fragment:eb,uv_pars_fragment:tb,uv_pars_vertex:nb,uv_vertex:ib,worldpos_vertex:sb,background_vert:rb,background_frag:ob,backgroundCube_vert:ab,backgroundCube_frag:lb,cube_vert:cb,cube_frag:hb,depth_vert:ub,depth_frag:fb,distanceRGBA_vert:db,distanceRGBA_frag:pb,equirect_vert:mb,equirect_frag:gb,linedashed_vert:_b,linedashed_frag:xb,meshbasic_vert:bb,meshbasic_frag:yb,meshlambert_vert:vb,meshlambert_frag:wb,meshmatcap_vert:Mb,meshmatcap_frag:Sb,meshnormal_vert:Ab,meshnormal_frag:Eb,meshphong_vert:Tb,meshphong_frag:Rb,meshphysical_vert:Cb,meshphysical_frag:Pb,meshtoon_vert:kb,meshtoon_frag:Ib,points_vert:zb,points_frag:Lb,shadow_vert:Nb,shadow_frag:Db,sprite_vert:Ub,sprite_frag:Ob},ae={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Ln={basic:{uniforms:qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ue(0)}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:qt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:qt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ue(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:qt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:qt([ae.points,ae.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:qt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:qt([ae.common,ae.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:qt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:qt([ae.sprite,ae.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distanceRGBA:{uniforms:qt([ae.common,ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distanceRGBA_vert,fragmentShader:Ce.distanceRGBA_frag},shadow:{uniforms:qt([ae.lights,ae.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Ln.physical={uniforms:qt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var xo={r:0,b:0,g:0},Ni=new Cn,Fb=new Pe;function Bb(s,e,t,n,i,r,o){let a=new ue(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function _(v){let b=!1,S=g(v);S===null?m(a,l):S&&S.isColor&&(m(S,1),b=!0);let k=s.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,b){let S=g(b);S&&(S.isCubeTexture||S.mapping===ua)?(h===void 0&&(h=new Ze(new Ar(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:zs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ni.copy(b.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(Ni)),h.material.toneMapped=Ke.getTransfer(S.colorSpace)!==ct,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ze(new Go(2,2),new bn({name:"BackgroundMaterial",uniforms:zs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,b){v.getRGB(xo,Od(s)),n.buffers.color.setClear(xo.r,xo.g,xo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:_,addToRenderList:p}}function Hb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(y,C,P,N,B){let j=!1,F=u(N,P,C);r!==F&&(r=F,c(r.object)),j=d(y,N,P,B),j&&g(y,N,P,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,S(y,C,P,N),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,C,P){let N=P.wireframe===!0,B=n[y.id];B===void 0&&(B={},n[y.id]=B);let j=B[C.id];j===void 0&&(j={},B[C.id]=j);let F=j[N];return F===void 0&&(F=f(l()),j[N]=F),F}function f(y){let C=[],P=[],N=[];for(let B=0;B<t;B++)C[B]=0,P[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,C,P,N){let B=r.attributes,j=C.attributes,F=0,q=P.getAttributes();for(let G in q)if(q[G].location>=0){let he=B[G],de=j[G];if(de===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),he===void 0||he.attribute!==de||de&&he.data!==de.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(y,C,P,N){let B={},j=C.attributes,F=0,q=P.getAttributes();for(let G in q)if(q[G].location>=0){let he=j[G];he===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));let de={};de.attribute=he,he&&he.data&&(de.data=he.data),B[G]=de,F++}r.attributes=B,r.attributesNum=F,r.index=N}function _(){let y=r.newAttributes;for(let C=0,P=y.length;C<P;C++)y[C]=0}function p(y){m(y,0)}function m(y,C){let P=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;P[y]=1,N[y]===0&&(s.enableVertexAttribArray(y),N[y]=1),B[y]!==C&&(s.vertexAttribDivisor(y,C),B[y]=C)}function v(){let y=r.newAttributes,C=r.enabledAttributes;for(let P=0,N=C.length;P<N;P++)C[P]!==y[P]&&(s.disableVertexAttribArray(P),C[P]=0)}function b(y,C,P,N,B,j,F){F===!0?s.vertexAttribIPointer(y,C,P,B,j):s.vertexAttribPointer(y,C,P,N,B,j)}function S(y,C,P,N){_();let B=N.attributes,j=P.getAttributes(),F=C.defaultAttributeValues;for(let q in j){let G=j[q];if(G.location>=0){let se=B[q];if(se===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),se!==void 0){let he=se.normalized,de=se.itemSize,Oe=e.get(se);if(Oe===void 0)continue;let Je=Oe.buffer,K=Oe.type,te=Oe.bytesPerElement,pe=K===s.INT||K===s.UNSIGNED_INT||se.gpuType===Rd;if(se.isInterleavedBufferAttribute){let le=se.data,Fe=le.stride,Ie=se.offset;if(le.isInstancedInterleavedBuffer){for(let $e=0;$e<G.locationSize;$e++)m(G.location+$e,le.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let $e=0;$e<G.locationSize;$e++)p(G.location+$e);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let $e=0;$e<G.locationSize;$e++)b(G.location+$e,de/G.locationSize,K,he,Fe*te,(Ie+de/G.locationSize*$e)*te,pe)}else{if(se.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)m(G.location+le,se.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let le=0;le<G.locationSize;le++)p(G.location+le);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let le=0;le<G.locationSize;le++)b(G.location+le,de/G.locationSize,K,he,de*te,de/G.locationSize*le*te,pe)}}else if(F!==void 0){let he=F[q];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(G.location,he);break;case 3:s.vertexAttrib3fv(G.location,he);break;case 4:s.vertexAttrib4fv(G.location,he);break;default:s.vertexAttrib1fv(G.location,he)}}}}v()}function k(){M();for(let y in n){let C=n[y];for(let P in C){let N=C[P];for(let B in N)h(N[B].object),delete N[B];delete C[P]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let P in C){let N=C[P];for(let B in N)h(N[B].object),delete N[B];delete C[P]}delete n[y.id]}function A(y){for(let C in n){let P=n[C];if(P[y.id]===void 0)continue;let N=P[y.id];for(let B in N)h(N[B].object),delete N[B];delete P[y.id]}}function M(){x(),o=!0,r!==i&&(r=i,c(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:M,resetDefaultState:x,dispose:k,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Vb(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<u;d++)this.render(c[d],h[d]);else{f.multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<f.length;_++)t.update(g,n,f[_])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Gb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==un&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==hn&&!A)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=d>0,k=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:S,maxSamples:k}}function Wb(s){let e=this,t=null,n=0,i=!1,r=!1,o=new cn,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,b=v*4,S=m.clippingState||null;l.value=S,S=h(g,f,b,d);for(let k=0;k!==b;++k)S[k]=t[k];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,S=d;b!==_;++b,S+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function $b(s){let e=new WeakMap;function t(o,a){return a===wc?o.mapping=Es:a===Mc&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Mc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Cc(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ls=class extends Ho{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vs=4,Uf=[.125,.215,.35,.446,.526,.582],Fi=20,lc=new Ls,Of=new ue,cc=null,hc=0,uc=0,fc=!1,Ui=(1+Math.sqrt(5))/2,ps=1/Ui,Ff=[new I(-Ui,ps,0),new I(Ui,ps,0),new I(-ps,0,Ui),new I(ps,0,Ui),new I(0,Ui,-ps),new I(0,Ui,ps),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cc,hc,uc),this._renderer.xr.enabled=fc,e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:fa,format:un,colorSpace:Vt,depthBuffer:!1},i=Bf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xb(r)),this._blurMaterial=jb(r,e,t)}return i}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,lc)}_sceneToCubeUV(e,t,n,i){let a=new St(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Of),h.toneMapping=bi,h.autoClear=!1;let d=new wt({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new Ze(new Ar,d),_=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,_=!0):(d.color.copy(Of),_=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let b=this._cubeSize;bo(i,v*b,m>2?b:0,b,b),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Es||e.mapping===Ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;bo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,lc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ff[(i-r-1)%Ff.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Fi;p>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Fi}`);let m=[],v=0;for(let A=0;A<Fi;++A){let M=A/_,x=Math.exp(-M*M/2);m.push(x),A===0?v+=x:A<p&&(v+=2*x)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let S=this._sizeLods[i],k=3*S*(i>b-vs?i-b+vs:0),T=4*(this._cubeSize-S);bo(t,k,T,3*S,2*S),l.setRenderTarget(t),l.render(u,lc)}};function Xb(s){let e=[],t=[],n=[],i=s,r=s-vs+1+Uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-vs?l=Uf[o-s+vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*d),b=new Float32Array(p*g*d),S=new Float32Array(m*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,M=T>2?0:-1,x=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];v.set(x,_*g*T),b.set(f,p*g*T);let y=[T,T,T,T,T,T];S.set(y,m*g*T)}let k=new dt;k.setAttribute("position",new ut(v,_)),k.setAttribute("uv",new ut(b,p)),k.setAttribute("faceIndex",new ut(S,m)),e.push(k),i>vs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bf(s,e,t){let n=new Rn(s,e,t);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function jb(s,e,t){let n=new Float32Array(Fi),i=new I(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ah(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Hf(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Vf(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function Yb(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===wc||l===Mc,h=l===Es||l===Ts;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wo(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Wo(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&oh("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Kb(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let b=0,S=v.length;b<S;b+=3){let k=v[b+0],T=v[b+1],A=v[b+2];f.push(k,T,T,A,A,k)}}else if(g!==void 0){let v=g.array;_=g.version;for(let b=0,S=v.length/3-1;b<S;b+=3){let k=b+0,T=b+1,A=b+2;f.push(k,T,T,A,A,k)}}else return;let p=new(Dd(f)?Bo:Fo)(f,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Zb(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<g;p++)this.render(f[p]/o,d[p]);else{_.multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}}function u(f,d,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v];for(let v=0;v<_.length;v++)t.update(m,n,_[v])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Qb(s,e,t){let n=new WeakMap,i=new qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let S=a.attributes.position.count*b,k=1;S>e.maxTextureSize&&(k=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*k*4*u),A=new Oo(T,S,k,u);A.type=hn,A.needsUpdate=!0;let M=b*4;for(let y=0;y<u;y++){let C=p[y],P=m[y],N=v[y],B=S*k*4*y;for(let j=0;j<C.count;j++){let F=j*M;d===!0&&(i.fromBufferAttribute(C,j),T[B+F+0]=i.x,T[B+F+1]=i.y,T[B+F+2]=i.z,T[B+F+3]=0),g===!0&&(i.fromBufferAttribute(P,j),T[B+F+4]=i.x,T[B+F+5]=i.y,T[B+F+6]=i.z,T[B+F+7]=0),_===!0&&(i.fromBufferAttribute(N,j),T[B+F+8]=i.x,T[B+F+9]=i.y,T[B+F+10]=i.z,T[B+F+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new ge(S,k)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ey(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ns=class extends Ht{constructor(e,t,n,i,r,o,a,l,c,h=Ms){if(h!==Ms&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=yi),n===void 0&&h===Cs&&(n=Rs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vt,this.minFilter=l!==void 0?l:vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bd=new Ht,Hd=new Ns(1,1);Hd.compareFunction=Nd;var Vd=new Oo,Gd=new Tc,Wd=new Vo,Gf=[],Wf=[],$f=new Float32Array(16),Xf=new Float32Array(9),jf=new Float32Array(4);function Gs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Gf[i];if(r===void 0&&(r=new Float32Array(i),Gf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Lt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Nt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ga(s,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ty(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2fv(this.addr,e),Nt(t,e)}}function iy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;s.uniform3fv(this.addr,e),Nt(t,e)}}function sy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4fv(this.addr,e),Nt(t,e)}}function ry(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,n))return;jf.set(n),s.uniformMatrix2fv(this.addr,!1,jf),Nt(t,n)}}function oy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,n))return;Xf.set(n),s.uniformMatrix3fv(this.addr,!1,Xf),Nt(t,n)}}function ay(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,n))return;$f.set(n),s.uniformMatrix4fv(this.addr,!1,$f),Nt(t,n)}}function ly(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2iv(this.addr,e),Nt(t,e)}}function hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3iv(this.addr,e),Nt(t,e)}}function uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4iv(this.addr,e),Nt(t,e)}}function fy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2uiv(this.addr,e),Nt(t,e)}}function py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3uiv(this.addr,e),Nt(t,e)}}function my(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4uiv(this.addr,e),Nt(t,e)}}function gy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Hd:Bd;t.setTexture2D(e||r,i)}function _y(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gd,i)}function xy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Wd,i)}function by(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vd,i)}function yy(s){switch(s){case 5126:return ty;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return oy;case 35676:return ay;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return fy;case 36294:return dy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return by}}function vy(s,e){s.uniform1fv(this.addr,e)}function wy(s,e){let t=Gs(e,this.size,2);s.uniform2fv(this.addr,t)}function My(s,e){let t=Gs(e,this.size,3);s.uniform3fv(this.addr,t)}function Sy(s,e){let t=Gs(e,this.size,4);s.uniform4fv(this.addr,t)}function Ay(s,e){let t=Gs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ey(s,e){let t=Gs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ty(s,e){let t=Gs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ry(s,e){s.uniform1iv(this.addr,e)}function Cy(s,e){s.uniform2iv(this.addr,e)}function Py(s,e){s.uniform3iv(this.addr,e)}function ky(s,e){s.uniform4iv(this.addr,e)}function Iy(s,e){s.uniform1uiv(this.addr,e)}function zy(s,e){s.uniform2uiv(this.addr,e)}function Ly(s,e){s.uniform3uiv(this.addr,e)}function Ny(s,e){s.uniform4uiv(this.addr,e)}function Dy(s,e,t){let n=this.cache,i=e.length,r=ga(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Bd,r[o])}function Uy(s,e,t){let n=this.cache,i=e.length,r=ga(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Gd,r[o])}function Oy(s,e,t){let n=this.cache,i=e.length,r=ga(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Wd,r[o])}function Fy(s,e,t){let n=this.cache,i=e.length,r=ga(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Vd,r[o])}function By(s){switch(s){case 5126:return vy;case 35664:return wy;case 35665:return My;case 35666:return Sy;case 35674:return Ay;case 35675:return Ey;case 35676:return Ty;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return ky;case 5125:return Iy;case 36294:return zy;case 36295:return Ly;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return Fy}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=By(t.type)}},Ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function Yf(s,e){s.seq.push(e),s.map[e.id]=e}function Hy(s,e,t){let n=s.name,i=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),o=dc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Yf(t,c===void 0?new Pc(a,s,e):new kc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Ic(a),Yf(t,u)),t=u}}}var As=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Hy(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function qf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Vy=37297,Gy=0;function Wy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function $y(s){let e=Ke.getPrimaries(Ke.workingColorSpace),t=Ke.getPrimaries(s),n;switch(e===t?n="":e===No&&t===Lo?n="LinearDisplayP3ToLinearSRGB":e===Lo&&t===No&&(n="LinearSRGBToLinearDisplayP3"),s){case Vt:case pa:return[n,"LinearTransferOETF"];case Mt:case sh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Kf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Wy(s.getShaderSource(e),o)}else return i}function Xy(s,e){let t=$y(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function jy(s,e){let t;switch(e){case Yg:t="Linear";break;case qg:t="Reinhard";break;case Kg:t="OptimizedCineon";break;case Zg:t="ACESFilmic";break;case Qg:t="AgX";break;case e_:t="Neutral";break;case Jg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Yy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function qy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ky(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _r(s){return s!==""}function Zf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(s){return s.replace(Zy,Qy)}var Jy=new Map;function Qy(s,e){let t=Ce[e];if(t===void 0){let n=Jy.get(e);if(n!==void 0)t=Ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(s){return s.replace(ev,tv)}function tv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ed(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function nv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ed?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function iv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Es:case Ts:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ts&&(e="ENVMAP_MODE_REFRACTION"),e}function rv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case th:e="ENVMAP_BLENDING_MULTIPLY";break;case Xg:e="ENVMAP_BLENDING_MIX";break;case jg:e="ENVMAP_BLENDING_ADD";break}return e}function ov(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function av(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=nv(t),c=iv(t),h=sv(t),u=rv(t),f=ov(t),d=Yy(t),g=qy(r),_=i.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`)):(p=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),m=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ce.tonemapping_pars_fragment:"",t.toneMapping!==bi?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,Xy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=zc(o),o=Zf(o,t),o=Jf(o,t),a=zc(a),a=Zf(a,t),a=Jf(a,t),o=Qf(o),a=Qf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+p+o,S=v+m+a,k=qf(i,i.VERTEX_SHADER,b),T=qf(i,i.FRAGMENT_SHADER,S);i.attachShader(_,k),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(C){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(k).trim(),B=i.getShaderInfoLog(T).trim(),j=!0,F=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,k,T);else{let q=Kf(i,k,"vertex"),G=Kf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+q+`
`+G)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(N===""||B==="")&&(F=!1);F&&(C.diagnostics={runnable:j,programLog:P,vertexShader:{log:N,prefix:p},fragmentShader:{log:B,prefix:m}})}i.deleteShader(k),i.deleteShader(T),M=new As(i,_),x=Ky(i,_)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Vy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=T,this}var lv=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nc(e),t.set(e,n)),n}},Nc=class{constructor(e){this.id=lv++,this.code=e,this.usedTimes=0}};function cv(s,e,t,n,i,r,o){let a=new Sr,l=new Lc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,y,C,P,N){let B=P.fog,j=N.geometry,F=x.isMeshStandardMaterial?P.environment:null,q=(x.isMeshStandardMaterial?t:e).get(x.envMap||F),G=q&&q.mapping===ua?q.image.height:null,se=g[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let he=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,de=he!==void 0?he.length:0,Oe=0;j.morphAttributes.position!==void 0&&(Oe=1),j.morphAttributes.normal!==void 0&&(Oe=2),j.morphAttributes.color!==void 0&&(Oe=3);let Je,K,te,pe;if(se){let Qe=Ln[se];Je=Qe.vertexShader,K=Qe.fragmentShader}else Je=x.vertexShader,K=x.fragmentShader,l.update(x),te=l.getVertexShaderID(x),pe=l.getFragmentShaderID(x);let le=s.getRenderTarget(),Fe=N.isInstancedMesh===!0,Ie=N.isBatchedMesh===!0,$e=!!x.map,L=!!x.matcap,Xe=!!q,Ve=!!x.aoMap,ot=!!x.lightMap,Se=!!x.bumpMap,Ye=!!x.normalMap,Be=!!x.displacementMap,ze=!!x.emissiveMap,gt=!!x.metalnessMap,z=!!x.roughnessMap,E=x.anisotropy>0,$=x.clearcoat>0,Z=x.dispersion>0,Q=x.iridescence>0,ee=x.sheen>0,ve=x.transmission>0,oe=E&&!!x.anisotropyMap,re=$&&!!x.clearcoatMap,Le=$&&!!x.clearcoatNormalMap,ne=$&&!!x.clearcoatRoughnessMap,_e=Q&&!!x.iridescenceMap,He=Q&&!!x.iridescenceThicknessMap,Ee=ee&&!!x.sheenColorMap,ce=ee&&!!x.sheenRoughnessMap,Ne=!!x.specularMap,De=!!x.specularColorMap,_t=!!x.specularIntensityMap,w=ve&&!!x.transmissionMap,X=ve&&!!x.thicknessMap,H=!!x.gradientMap,Y=!!x.alphaMap,J=x.alphaTest>0,we=!!x.alphaHash,ke=!!x.extensions,xt=bi;x.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(xt=s.toneMapping);let Et={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:K,defines:x.defines,customVertexShaderID:te,customFragmentShaderID:pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Vt,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:L,envMap:Xe,envMapMode:Xe&&q.mapping,envMapCubeUVHeight:G,aoMap:Ve,lightMap:ot,bumpMap:Se,normalMap:Ye,displacementMap:f&&Be,emissiveMap:ze,normalMapObjectSpace:Ye&&x.normalMapType===p_,normalMapTangentSpace:Ye&&x.normalMapType===ih,metalnessMap:gt,roughnessMap:z,anisotropy:E,anisotropyMap:oe,clearcoat:$,clearcoatMap:re,clearcoatNormalMap:Le,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:He,sheen:ee,sheenColorMap:Ee,sheenRoughnessMap:ce,specularMap:Ne,specularColorMap:De,specularIntensityMap:_t,transmission:ve,transmissionMap:w,thicknessMap:X,gradientMap:H,opaque:x.transparent===!1&&x.blending===ws&&x.alphaToCoverage===!1,alphaMap:Y,alphaTest:J,alphaHash:we,combine:x.combine,mapUv:$e&&_(x.map.channel),aoMapUv:Ve&&_(x.aoMap.channel),lightMapUv:ot&&_(x.lightMap.channel),bumpMapUv:Se&&_(x.bumpMap.channel),normalMapUv:Ye&&_(x.normalMap.channel),displacementMapUv:Be&&_(x.displacementMap.channel),emissiveMapUv:ze&&_(x.emissiveMap.channel),metalnessMapUv:gt&&_(x.metalnessMap.channel),roughnessMapUv:z&&_(x.roughnessMap.channel),anisotropyMapUv:oe&&_(x.anisotropyMap.channel),clearcoatMapUv:re&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Le&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:He&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&_(x.sheenRoughnessMap.channel),specularMapUv:Ne&&_(x.specularMap.channel),specularColorMapUv:De&&_(x.specularColorMap.channel),specularIntensityMapUv:_t&&_(x.specularIntensityMap.channel),transmissionMapUv:w&&_(x.transmissionMap.channel),thicknessMapUv:X&&_(x.thicknessMap.channel),alphaMapUv:Y&&_(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ye||E),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!j.attributes.uv&&($e||Y),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ht,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ke&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ke&&x.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function m(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)y.push(C),y.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(v(y,x),b(y,x),y.push(s.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function v(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function b(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.doubleSided&&a.enable(10),y.flipSided&&a.enable(11),y.useDepthPacking&&a.enable(12),y.dithering&&a.enable(13),y.transmission&&a.enable(14),y.sheen&&a.enable(15),y.opaque&&a.enable(16),y.pointsUvs&&a.enable(17),y.decodeVideoTexture&&a.enable(18),y.alphaToCoverage&&a.enable(19),x.push(a.mask)}function S(x){let y=g[x.type],C;if(y){let P=Ln[y];C=e0.clone(P.uniforms)}else C=x.uniforms;return C}function k(x,y){let C;for(let P=0,N=h.length;P<N;P++){let B=h[P];if(B.cacheKey===y){C=B,++C.usedTimes;break}}return C===void 0&&(C=new av(s,y,x,r),h.push(C)),C}function T(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function A(x){l.remove(x)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:S,acquireProgram:k,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:M}}function hv(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function uv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function td(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function nd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,_,p){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function a(u,f,d,g,_,p){let m=o(u,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,f,d,g,_,p){let m=o(u,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||uv),n.length>1&&n.sort(f||td),i.length>1&&i.sort(f||td)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function fv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new nd,s.set(n,[o])):i>=r.length?(o=new nd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function dv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ue};break;case"SpotLight":t={position:new I,direction:new I,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function pv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var mv=0;function gv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function _v(s){let e=new dv,t=pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new Pe,o=new Pe;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,v=0,b=0,S=0,k=0,T=0,A=0;c.sort(gv);for(let x=0,y=c.length;x<y;x++){let C=c[x],P=C.color,N=C.intensity,B=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*N,u+=P.g*N,f+=P.b*N;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],N);A++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,G=t.get(C);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=F,d++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(P).multiplyScalar(N),F.distance=B,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[_]=F;let q=C.shadow;if(C.map&&(n.spotLightMap[k]=C.map,k++,q.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=q.matrix,C.castShadow){let G=t.get(C);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=j,S++}_++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(P).multiplyScalar(N),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=F,p++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let q=C.shadow,G=t.get(C);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=F,g++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(N),F.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[m]=F,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let M=n.hash;(M.directionalLength!==d||M.pointLength!==g||M.spotLength!==_||M.rectAreaLength!==p||M.hemiLength!==m||M.numDirectionalShadows!==v||M.numPointShadows!==b||M.numSpotShadows!==S||M.numSpotMaps!==k||M.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+k-T,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,M.directionalLength=d,M.pointLength=g,M.spotLength=_,M.rectAreaLength=p,M.hemiLength=m,M.numDirectionalShadows=v,M.numPointShadows=b,M.numSpotShadows=S,M.numSpotMaps=k,M.numLightProbes=A,n.version=mv++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let b=c[m];if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),u++}else if(b.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let S=n.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function id(s){let e=new _v(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xv(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new id(s),e.set(i,[a])):r>=o.length?(a=new id(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dc=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uc=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`;function vv(s,e,t){let n=new Er,i=new ge,r=new ge,o=new qe,a=new Dc({depthPacking:d_}),l=new Uc,c={},h=t.maxTextureSize,u={[Dn]:Qt,[Qt]:Dn,[ht]:ht},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:bv,fragmentShader:yv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let m=this.type;this.render=function(T,A,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let x=s.getRenderTarget(),y=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),P=s.state;P.setBlending(xi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=m!==Kn&&this.type===Kn,B=m===Kn&&this.type!==Kn;for(let j=0,F=T.length;j<F;j++){let q=T[j],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let se=G.getFrameExtents();if(i.multiply(se),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/se.x),i.x=r.x*se.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/se.y),i.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||N===!0||B===!0){let de=this.type!==Kn?{minFilter:vt,magFilter:vt}:{};G.map!==null&&G.map.dispose(),G.map=new Rn(i.x,i.y,de),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let he=G.getViewportCount();for(let de=0;de<he;de++){let Oe=G.getViewport(de);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),P.viewport(o),G.updateMatrices(q,de),n=G.getFrustum(),S(A,M,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&v(G,M),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(x,y,C)};function v(T,A){let M=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,M,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,M,d,_,null)}function b(T,A,M,x){let y=null,C=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=M.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let P=y.uuid,N=A.uuid,B=c[P];B===void 0&&(B={},c[P]=B);let j=B[N];j===void 0&&(j=y.clone(),B[N]=j,A.addEventListener("dispose",k)),y=j}if(y.visible=A.visible,y.wireframe=A.wireframe,x===Kn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=s.properties.get(y);P.light=M}return y}function S(T,A,M,x,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Kn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let N=e.update(T),B=T.material;if(Array.isArray(B)){let j=N.groups;for(let F=0,q=j.length;F<q;F++){let G=j[F],se=B[G.materialIndex];if(se&&se.visible){let he=b(T,se,x,y);T.onBeforeShadow(s,T,A,M,N,he,G),s.renderBufferDirect(M,null,N,he,T,G),T.onAfterShadow(s,T,A,M,N,he,G)}}}else if(B.visible){let j=b(T,B,x,y);T.onBeforeShadow(s,T,A,M,N,j,null),s.renderBufferDirect(M,null,N,j,T,null),T.onAfterShadow(s,T,A,M,N,j,null)}}let P=T.children;for(let N=0,B=P.length;N<B;N++)S(P[N],A,M,x,y)}function k(T){T.target.removeEventListener("dispose",k);for(let M in c){let x=c[M],y=T.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}function wv(s){function e(){let w=!1,X=new qe,H=null,Y=new qe(0,0,0,0);return{setMask:function(J){H!==J&&!w&&(s.colorMask(J,J,J,J),H=J)},setLocked:function(J){w=J},setClear:function(J,we,ke,xt,Et){Et===!0&&(J*=xt,we*=xt,ke*=xt),X.set(J,we,ke,xt),Y.equals(X)===!1&&(s.clearColor(J,we,ke,xt),Y.copy(X))},reset:function(){w=!1,H=null,Y.set(-1,0,0,0)}}}function t(){let w=!1,X=null,H=null,Y=null;return{setTest:function(J){J?pe(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(J){X!==J&&!w&&(s.depthMask(J),X=J)},setFunc:function(J){if(H!==J){switch(J){case Fg:s.depthFunc(s.NEVER);break;case Bg:s.depthFunc(s.ALWAYS);break;case Hg:s.depthFunc(s.LESS);break;case ko:s.depthFunc(s.LEQUAL);break;case Vg:s.depthFunc(s.EQUAL);break;case Gg:s.depthFunc(s.GEQUAL);break;case Wg:s.depthFunc(s.GREATER);break;case $g:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}H=J}},setLocked:function(J){w=J},setClear:function(J){Y!==J&&(s.clearDepth(J),Y=J)},reset:function(){w=!1,X=null,H=null,Y=null}}}function n(){let w=!1,X=null,H=null,Y=null,J=null,we=null,ke=null,xt=null,Et=null;return{setTest:function(Qe){w||(Qe?pe(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(Qe){X!==Qe&&!w&&(s.stencilMask(Qe),X=Qe)},setFunc:function(Qe,Tt,Rt){(H!==Qe||Y!==Tt||J!==Rt)&&(s.stencilFunc(Qe,Tt,Rt),H=Qe,Y=Tt,J=Rt)},setOp:function(Qe,Tt,Rt){(we!==Qe||ke!==Tt||xt!==Rt)&&(s.stencilOp(Qe,Tt,Rt),we=Qe,ke=Tt,xt=Rt)},setLocked:function(Qe){w=Qe},setClear:function(Qe){Et!==Qe&&(s.clearStencil(Qe),Et=Qe)},reset:function(){w=!1,X=null,H=null,Y=null,J=null,we=null,ke=null,xt=null,Et=null}}}let i=new e,r=new t,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,p=null,m=null,v=null,b=null,S=null,k=null,T=new ue(0,0,0),A=0,M=!1,x=null,y=null,C=null,P=null,N=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,F=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=F>=1):q.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=F>=2);let G=null,se={},he=s.getParameter(s.SCISSOR_BOX),de=s.getParameter(s.VIEWPORT),Oe=new qe().fromArray(he),Je=new qe().fromArray(de);function K(w,X,H,Y){let J=new Uint8Array(4),we=s.createTexture();s.bindTexture(w,we),s.texParameteri(w,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(w,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<H;ke++)w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(X+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return we}let te={};te[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),r.setFunc(ko),Se(!1),Ye(Nu),pe(s.CULL_FACE),Ve(xi);function pe(w){c[w]!==!0&&(s.enable(w),c[w]=!0)}function le(w){c[w]!==!1&&(s.disable(w),c[w]=!1)}function Fe(w,X){return h[w]!==X?(s.bindFramebuffer(w,X),h[w]=X,w===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=X),w===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=X),!0):!1}function Ie(w,X){let H=f,Y=!1;if(w){H=u.get(X),H===void 0&&(H=[],u.set(X,H));let J=w.textures;if(H.length!==J.length||H[0]!==s.COLOR_ATTACHMENT0){for(let we=0,ke=J.length;we<ke;we++)H[we]=s.COLOR_ATTACHMENT0+we;H.length=J.length,Y=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,Y=!0);Y&&s.drawBuffers(H)}function $e(w){return d!==w?(s.useProgram(w),d=w,!0):!1}let L={[Oi]:s.FUNC_ADD,[wg]:s.FUNC_SUBTRACT,[Mg]:s.FUNC_REVERSE_SUBTRACT};L[Sg]=s.MIN,L[Ag]=s.MAX;let Xe={[Eg]:s.ZERO,[Tg]:s.ONE,[Rg]:s.SRC_COLOR,[yc]:s.SRC_ALPHA,[Lg]:s.SRC_ALPHA_SATURATE,[Ig]:s.DST_COLOR,[Pg]:s.DST_ALPHA,[Cg]:s.ONE_MINUS_SRC_COLOR,[vc]:s.ONE_MINUS_SRC_ALPHA,[zg]:s.ONE_MINUS_DST_COLOR,[kg]:s.ONE_MINUS_DST_ALPHA,[Ng]:s.CONSTANT_COLOR,[Dg]:s.ONE_MINUS_CONSTANT_COLOR,[Ug]:s.CONSTANT_ALPHA,[Og]:s.ONE_MINUS_CONSTANT_ALPHA};function Ve(w,X,H,Y,J,we,ke,xt,Et,Qe){if(w===xi){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(pe(s.BLEND),g=!0),w!==vg){if(w!==_||Qe!==M){if((p!==Oi||b!==Oi)&&(s.blendEquation(s.FUNC_ADD),p=Oi,b=Oi),Qe)switch(w){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Po:s.blendFunc(s.ONE,s.ONE);break;case Du:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Po:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Du:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}m=null,v=null,S=null,k=null,T.set(0,0,0),A=0,_=w,M=Qe}return}J=J||X,we=we||H,ke=ke||Y,(X!==p||J!==b)&&(s.blendEquationSeparate(L[X],L[J]),p=X,b=J),(H!==m||Y!==v||we!==S||ke!==k)&&(s.blendFuncSeparate(Xe[H],Xe[Y],Xe[we],Xe[ke]),m=H,v=Y,S=we,k=ke),(xt.equals(T)===!1||Et!==A)&&(s.blendColor(xt.r,xt.g,xt.b,Et),T.copy(xt),A=Et),_=w,M=!1}function ot(w,X){w.side===ht?le(s.CULL_FACE):pe(s.CULL_FACE);let H=w.side===Qt;X&&(H=!H),Se(H),w.blending===ws&&w.transparent===!1?Ve(xi):Ve(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),r.setFunc(w.depthFunc),r.setTest(w.depthTest),r.setMask(w.depthWrite),i.setMask(w.colorWrite);let Y=w.stencilWrite;o.setTest(Y),Y&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ze(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(w){x!==w&&(w?s.frontFace(s.CW):s.frontFace(s.CCW),x=w)}function Ye(w){w!==bg?(pe(s.CULL_FACE),w!==y&&(w===Nu?s.cullFace(s.BACK):w===yg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),y=w}function Be(w){w!==C&&(j&&s.lineWidth(w),C=w)}function ze(w,X,H){w?(pe(s.POLYGON_OFFSET_FILL),(P!==X||N!==H)&&(s.polygonOffset(X,H),P=X,N=H)):le(s.POLYGON_OFFSET_FILL)}function gt(w){w?pe(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function z(w){w===void 0&&(w=s.TEXTURE0+B-1),G!==w&&(s.activeTexture(w),G=w)}function E(w,X,H){H===void 0&&(G===null?H=s.TEXTURE0+B-1:H=G);let Y=se[H];Y===void 0&&(Y={type:void 0,texture:void 0},se[H]=Y),(Y.type!==w||Y.texture!==X)&&(G!==H&&(s.activeTexture(H),G=H),s.bindTexture(w,X||te[w]),Y.type=w,Y.texture=X)}function $(){let w=se[G];w!==void 0&&w.type!==void 0&&(s.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ee(){try{s.texSubImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ve(){try{s.texSubImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function re(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Le(){try{s.texStorage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function He(){try{s.texImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ee(w){Oe.equals(w)===!1&&(s.scissor(w.x,w.y,w.z,w.w),Oe.copy(w))}function ce(w){Je.equals(w)===!1&&(s.viewport(w.x,w.y,w.z,w.w),Je.copy(w))}function Ne(w,X){let H=l.get(X);H===void 0&&(H=new WeakMap,l.set(X,H));let Y=H.get(w);Y===void 0&&(Y=s.getUniformBlockIndex(X,w.name),H.set(w,Y))}function De(w,X){let Y=l.get(X).get(w);a.get(X)!==Y&&(s.uniformBlockBinding(X,Y,w.__bindingPointIndex),a.set(X,Y))}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},G=null,se={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,p=null,m=null,v=null,b=null,S=null,k=null,T=new ue(0,0,0),A=0,M=!1,x=null,y=null,C=null,P=null,N=null,Oe.set(0,0,s.canvas.width,s.canvas.height),Je.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:pe,disable:le,bindFramebuffer:Fe,drawBuffers:Ie,useProgram:$e,setBlending:Ve,setMaterial:ot,setFlipSided:Se,setCullFace:Ye,setLineWidth:Be,setPolygonOffset:ze,setScissorTest:gt,activeTexture:z,bindTexture:E,unbindTexture:$,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:_e,texImage3D:He,updateUBOMapping:Ne,uniformBlockBinding:De,texStorage2D:Le,texStorage3D:ne,texSubImage2D:ee,texSubImage3D:ve,compressedTexSubImage2D:oe,compressedTexSubImage3D:re,scissor:Ee,viewport:ce,reset:_t}}function Mv(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,E){return d?new OffscreenCanvas(z,E):Mr("canvas")}function _(z,E,$){let Z=1,Q=gt(z);if((Q.width>$||Q.height>$)&&(Z=$/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!="undefined"&&z instanceof VideoFrame){let ee=Math.floor(Z*Q.width),ve=Math.floor(Z*Q.height);u===void 0&&(u=g(ee,ve));let oe=E?g(ee,ve):u;return oe.width=ee,oe.height=ve,oe.getContext("2d").drawImage(z,0,0,ee,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ee+"x"+ve+")."),oe}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),z;return z}function p(z){return z.generateMipmaps&&z.minFilter!==vt&&z.minFilter!==Jt}function m(z){s.generateMipmap(z)}function v(z,E,$,Z,Q=!1){if(z!==null){if(s[z]!==void 0)return s[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ee=E;if(E===s.RED&&($===s.FLOAT&&(ee=s.R32F),$===s.HALF_FLOAT&&(ee=s.R16F),$===s.UNSIGNED_BYTE&&(ee=s.R8)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(ee=s.R8UI),$===s.UNSIGNED_SHORT&&(ee=s.R16UI),$===s.UNSIGNED_INT&&(ee=s.R32UI),$===s.BYTE&&(ee=s.R8I),$===s.SHORT&&(ee=s.R16I),$===s.INT&&(ee=s.R32I)),E===s.RG&&($===s.FLOAT&&(ee=s.RG32F),$===s.HALF_FLOAT&&(ee=s.RG16F),$===s.UNSIGNED_BYTE&&(ee=s.RG8)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(ee=s.RG8UI),$===s.UNSIGNED_SHORT&&(ee=s.RG16UI),$===s.UNSIGNED_INT&&(ee=s.RG32UI),$===s.BYTE&&(ee=s.RG8I),$===s.SHORT&&(ee=s.RG16I),$===s.INT&&(ee=s.RG32I)),E===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),E===s.RGBA){let ve=Q?zo:Ke.getTransfer(Z);$===s.FLOAT&&(ee=s.RGBA32F),$===s.HALF_FLOAT&&(ee=s.RGBA16F),$===s.UNSIGNED_BYTE&&(ee=ve===ct?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(z,E){let $;return z?E===null||E===yi||E===Rs?$=s.DEPTH24_STENCIL8:E===hn?$=s.DEPTH32F_STENCIL8:E===Io&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===yi||E===Rs?$=s.DEPTH_COMPONENT24:E===hn?$=s.DEPTH_COMPONENT32F:E===Io&&($=s.DEPTH_COMPONENT16),$}function S(z,E){return p(z)===!0||z.isFramebufferTexture&&z.minFilter!==vt&&z.minFilter!==Jt?Math.log2(Math.max(E.width,E.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?E.mipmaps.length:1}function k(z){let E=z.target;E.removeEventListener("dispose",k),A(E),E.isVideoTexture&&h.delete(E)}function T(z){let E=z.target;E.removeEventListener("dispose",T),x(E)}function A(z){let E=n.get(z);if(E.__webglInit===void 0)return;let $=z.source,Z=f.get($);if(Z){let Q=Z[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(z),Object.keys(Z).length===0&&f.delete($)}n.remove(z)}function M(z){let E=n.get(z);s.deleteTexture(E.__webglTexture);let $=z.source,Z=f.get($);delete Z[E.__cacheKey],o.memory.textures--}function x(z){let E=n.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let Q=0;Q<E.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)s.deleteFramebuffer(E.__webglFramebuffer[Z]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=z.textures;for(let Z=0,Q=$.length;Z<Q;Z++){let ee=n.get($[Z]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove($[Z])}n.remove(z)}let y=0;function C(){y=0}function P(){let z=y;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),y+=1,z}function N(z){let E=[];return E.push(z.wrapS),E.push(z.wrapT),E.push(z.wrapR||0),E.push(z.magFilter),E.push(z.minFilter),E.push(z.anisotropy),E.push(z.internalFormat),E.push(z.format),E.push(z.type),E.push(z.generateMipmaps),E.push(z.premultiplyAlpha),E.push(z.flipY),E.push(z.unpackAlignment),E.push(z.colorSpace),E.join()}function B(z,E){let $=n.get(z);if(z.isVideoTexture&&Be(z),z.isRenderTargetTexture===!1&&z.version>0&&$.__version!==z.version){let Z=z.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Je($,z,E);return}}t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function j(z,E){let $=n.get(z);if(z.version>0&&$.__version!==z.version){Je($,z,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function F(z,E){let $=n.get(z);if(z.version>0&&$.__version!==z.version){Je($,z,E);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function q(z,E){let $=n.get(z);if(z.version>0&&$.__version!==z.version){K($,z,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}let G={[Hi]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[wr]:s.MIRRORED_REPEAT},se={[vt]:s.NEAREST,[nh]:s.NEAREST_MIPMAP_NEAREST,[ys]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[xr]:s.LINEAR_MIPMAP_NEAREST,[Nn]:s.LINEAR_MIPMAP_LINEAR},he={[m_]:s.NEVER,[v_]:s.ALWAYS,[g_]:s.LESS,[Nd]:s.LEQUAL,[__]:s.EQUAL,[y_]:s.GEQUAL,[x_]:s.GREATER,[b_]:s.NOTEQUAL};function de(z,E){if(E.type===hn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Jt||E.magFilter===xr||E.magFilter===ys||E.magFilter===Nn||E.minFilter===Jt||E.minFilter===xr||E.minFilter===ys||E.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,G[E.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,G[E.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,G[E.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,se[E.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,he[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vt||E.minFilter!==ys&&E.minFilter!==Nn||E.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Oe(z,E){let $=!1;z.__webglInit===void 0&&(z.__webglInit=!0,E.addEventListener("dispose",k));let Z=E.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let ee=N(E);if(ee!==z.__cacheKey){Q[ee]===void 0&&(Q[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Q[ee].usedTimes++;let ve=Q[z.__cacheKey];ve!==void 0&&(Q[z.__cacheKey].usedTimes--,ve.usedTimes===0&&M(E)),z.__cacheKey=ee,z.__webglTexture=Q[ee].texture}return $}function Je(z,E,$){let Z=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=s.TEXTURE_3D);let Q=Oe(z,E),ee=E.source;t.bindTexture(Z,z.__webglTexture,s.TEXTURE0+$);let ve=n.get(ee);if(ee.version!==ve.__version||Q===!0){t.activeTexture(s.TEXTURE0+$);let oe=Ke.getPrimaries(Ke.workingColorSpace),re=E.colorSpace===gi?null:Ke.getPrimaries(E.colorSpace),Le=E.colorSpace===gi||oe===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ne=_(E.image,!1,i.maxTextureSize);ne=ze(E,ne);let _e=r.convert(E.format,E.colorSpace),He=r.convert(E.type),Ee=v(E.internalFormat,_e,He,E.colorSpace,E.isVideoTexture);de(Z,E);let ce,Ne=E.mipmaps,De=E.isVideoTexture!==!0,_t=ve.__version===void 0||Q===!0,w=ee.dataReady,X=S(E,ne);if(E.isDepthTexture)Ee=b(E.format===Cs,E.type),_t&&(De?t.texStorage2D(s.TEXTURE_2D,1,Ee,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Ee,ne.width,ne.height,0,_e,He,null));else if(E.isDataTexture)if(Ne.length>0){De&&_t&&t.texStorage2D(s.TEXTURE_2D,X,Ee,Ne[0].width,Ne[0].height);for(let H=0,Y=Ne.length;H<Y;H++)ce=Ne[H],De?w&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ce.width,ce.height,_e,He,ce.data):t.texImage2D(s.TEXTURE_2D,H,Ee,ce.width,ce.height,0,_e,He,ce.data);E.generateMipmaps=!1}else De?(_t&&t.texStorage2D(s.TEXTURE_2D,X,Ee,ne.width,ne.height),w&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,He,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Ee,ne.width,ne.height,0,_e,He,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){De&&_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,X,Ee,Ne[0].width,Ne[0].height,ne.depth);for(let H=0,Y=Ne.length;H<Y;H++)if(ce=Ne[H],E.format!==un)if(_e!==null)if(De){if(w)if(E.layerUpdates.size>0){for(let J of E.layerUpdates){let we=ce.width*ce.height;t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,J,ce.width,ce.height,1,_e,ce.data.slice(we*J,we*(J+1)),0,0)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ce.width,ce.height,ne.depth,_e,ce.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Ee,ce.width,ce.height,ne.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?w&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ce.width,ce.height,ne.depth,_e,He,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,H,Ee,ce.width,ce.height,ne.depth,0,_e,He,ce.data)}else{De&&_t&&t.texStorage2D(s.TEXTURE_2D,X,Ee,Ne[0].width,Ne[0].height);for(let H=0,Y=Ne.length;H<Y;H++)ce=Ne[H],E.format!==un?_e!==null?De?w&&t.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,ce.width,ce.height,_e,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,H,Ee,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?w&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ce.width,ce.height,_e,He,ce.data):t.texImage2D(s.TEXTURE_2D,H,Ee,ce.width,ce.height,0,_e,He,ce.data)}else if(E.isDataArrayTexture)if(De){if(_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,X,Ee,ne.width,ne.height,ne.depth),w)if(E.layerUpdates.size>0){let H;switch(He){case s.UNSIGNED_BYTE:switch(_e){case s.ALPHA:H=1;break;case s.LUMINANCE:H=1;break;case s.LUMINANCE_ALPHA:H=2;break;case s.RGB:H=3;break;case s.RGBA:H=4;break;default:throw new Error(`Unknown texel size for format ${_e}.`)}break;case s.UNSIGNED_SHORT_4_4_4_4:case s.UNSIGNED_SHORT_5_5_5_1:case s.UNSIGNED_SHORT_5_6_5:H=1;break;default:throw new Error(`Unknown texel size for type ${He}.`)}let Y=ne.width*ne.height*H;for(let J of E.layerUpdates)t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,_e,He,ne.data.slice(Y*J,Y*(J+1)));E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,He,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,ne.width,ne.height,ne.depth,0,_e,He,ne.data);else if(E.isData3DTexture)De?(_t&&t.texStorage3D(s.TEXTURE_3D,X,Ee,ne.width,ne.height,ne.depth),w&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,He,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,ne.width,ne.height,ne.depth,0,_e,He,ne.data);else if(E.isFramebufferTexture){if(_t)if(De)t.texStorage2D(s.TEXTURE_2D,X,Ee,ne.width,ne.height);else{let H=ne.width,Y=ne.height;for(let J=0;J<X;J++)t.texImage2D(s.TEXTURE_2D,J,Ee,H,Y,0,_e,He,null),H>>=1,Y>>=1}}else if(Ne.length>0){if(De&&_t){let H=gt(Ne[0]);t.texStorage2D(s.TEXTURE_2D,X,Ee,H.width,H.height)}for(let H=0,Y=Ne.length;H<Y;H++)ce=Ne[H],De?w&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,_e,He,ce):t.texImage2D(s.TEXTURE_2D,H,Ee,_e,He,ce);E.generateMipmaps=!1}else if(De){if(_t){let H=gt(ne);t.texStorage2D(s.TEXTURE_2D,X,Ee,H.width,H.height)}w&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,He,ne)}else t.texImage2D(s.TEXTURE_2D,0,Ee,_e,He,ne);p(E)&&m(Z),ve.__version=ee.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function K(z,E,$){if(E.image.length!==6)return;let Z=Oe(z,E),Q=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+$);let ee=n.get(Q);if(Q.version!==ee.__version||Z===!0){t.activeTexture(s.TEXTURE0+$);let ve=Ke.getPrimaries(Ke.workingColorSpace),oe=E.colorSpace===gi?null:Ke.getPrimaries(E.colorSpace),re=E.colorSpace===gi||ve===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Le=E.isCompressedTexture||E.image[0].isCompressedTexture,ne=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let Y=0;Y<6;Y++)!Le&&!ne?_e[Y]=_(E.image[Y],!0,i.maxCubemapSize):_e[Y]=ne?E.image[Y].image:E.image[Y],_e[Y]=ze(E,_e[Y]);let He=_e[0],Ee=r.convert(E.format,E.colorSpace),ce=r.convert(E.type),Ne=v(E.internalFormat,Ee,ce,E.colorSpace),De=E.isVideoTexture!==!0,_t=ee.__version===void 0||Z===!0,w=Q.dataReady,X=S(E,He);de(s.TEXTURE_CUBE_MAP,E);let H;if(Le){De&&_t&&t.texStorage2D(s.TEXTURE_CUBE_MAP,X,Ne,He.width,He.height);for(let Y=0;Y<6;Y++){H=_e[Y].mipmaps;for(let J=0;J<H.length;J++){let we=H[J];E.format!==un?Ee!==null?De?w&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J,0,0,we.width,we.height,Ee,we.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J,Ne,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J,0,0,we.width,we.height,Ee,ce,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J,Ne,we.width,we.height,0,Ee,ce,we.data)}}}else{if(H=E.mipmaps,De&&_t){H.length>0&&X++;let Y=gt(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,X,Ne,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ne){De?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,_e[Y].width,_e[Y].height,Ee,ce,_e[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ne,_e[Y].width,_e[Y].height,0,Ee,ce,_e[Y].data);for(let J=0;J<H.length;J++){let ke=H[J].image[Y].image;De?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J+1,0,0,ke.width,ke.height,Ee,ce,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J+1,Ne,ke.width,ke.height,0,Ee,ce,ke.data)}}else{De?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ee,ce,_e[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ne,Ee,ce,_e[Y]);for(let J=0;J<H.length;J++){let we=H[J];De?w&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J+1,0,0,Ee,ce,we.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J+1,Ne,Ee,ce,we.image[Y])}}}p(E)&&m(s.TEXTURE_CUBE_MAP),ee.__version=Q.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function te(z,E,$,Z,Q,ee){let ve=r.convert($.format,$.colorSpace),oe=r.convert($.type),re=v($.internalFormat,ve,oe,$.colorSpace);if(!n.get(E).__hasExternalTextures){let ne=Math.max(1,E.width>>ee),_e=Math.max(1,E.height>>ee);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ee,re,ne,_e,E.depth,0,ve,oe,null):t.texImage2D(Q,ee,re,ne,_e,0,ve,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),Ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,n.get($).__webglTexture,0,Se(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,n.get($).__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(z,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,z),E.depthBuffer){let Z=E.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,ee=b(E.stencilBuffer,Q),ve=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=Se(E);Ye(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,ee,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,ee,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ee,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,z)}else{let Z=E.textures;for(let Q=0;Q<Z.length;Q++){let ee=Z[Q],ve=r.convert(ee.format,ee.colorSpace),oe=r.convert(ee.type),re=v(ee.internalFormat,ve,oe,ee.colorSpace),Le=Se(E);$&&Ye(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,re,E.width,E.height):Ye(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,re,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,re,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(z,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let Z=n.get(E.depthTexture).__webglTexture,Q=Se(E);if(E.depthTexture.format===Ms)Ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(E.depthTexture.format===Cs)Ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Fe(z){let E=n.get(z),$=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");le(E.__webglFramebuffer,z)}else if($){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]=s.createRenderbuffer(),pe(E.__webglDepthbuffer[Z],z,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=s.createRenderbuffer(),pe(E.__webglDepthbuffer,z,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(z,E,$){let Z=n.get(z);E!==void 0&&te(Z.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Fe(z)}function $e(z){let E=z.texture,$=n.get(z),Z=n.get(E);z.addEventListener("dispose",T);let Q=z.textures,ee=z.isWebGLCubeRenderTarget===!0,ve=Q.length>1;if(ve||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=E.version,o.memory.textures++),ee){$.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[oe]=[];for(let re=0;re<E.mipmaps.length;re++)$.__webglFramebuffer[oe][re]=s.createFramebuffer()}else $.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)$.__webglFramebuffer[oe]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(ve)for(let oe=0,re=Q.length;oe<re;oe++){let Le=n.get(Q[oe]);Le.__webglTexture===void 0&&(Le.__webglTexture=s.createTexture(),o.memory.textures++)}if(z.samples>0&&Ye(z)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let re=Q[oe];$.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[oe]);let Le=r.convert(re.format,re.colorSpace),ne=r.convert(re.type),_e=v(re.internalFormat,Le,ne,re.colorSpace,z.isXRRenderTarget===!0),He=Se(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,_e,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,$.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),pe($.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),de(s.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)te($.__webglFramebuffer[oe][re],z,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,re);else te($.__webglFramebuffer[oe],z,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(E)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let oe=0,re=Q.length;oe<re;oe++){let Le=Q[oe],ne=n.get(Le);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),de(s.TEXTURE_2D,Le),te($.__webglFramebuffer,z,Le,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,0),p(Le)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(oe=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),de(oe,E),E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)te($.__webglFramebuffer[re],z,E,s.COLOR_ATTACHMENT0,oe,re);else te($.__webglFramebuffer,z,E,s.COLOR_ATTACHMENT0,oe,0);p(E)&&m(oe),t.unbindTexture()}z.depthBuffer&&Fe(z)}function L(z){let E=z.textures;for(let $=0,Z=E.length;$<Z;$++){let Q=E[$];if(p(Q)){let ee=z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ve=n.get(Q).__webglTexture;t.bindTexture(ee,ve),m(ee),t.unbindTexture()}}}let Xe=[],Ve=[];function ot(z){if(z.samples>0){if(Ye(z)===!1){let E=z.textures,$=z.width,Z=z.height,Q=s.COLOR_BUFFER_BIT,ee=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(z),oe=E.length>1;if(oe)for(let re=0;re<E.length;re++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let re=0;re<E.length;re++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[re]);let Le=n.get(E[re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Le,0)}s.blitFramebuffer(0,0,$,Z,0,0,$,Z,Q,s.NEAREST),l===!0&&(Xe.length=0,Ve.length=0,Xe.push(s.COLOR_ATTACHMENT0+re),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Xe.push(ee),Ve.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ve)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let re=0;re<E.length;re++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,ve.__webglColorRenderbuffer[re]);let Le=n.get(E[re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,Le,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let E=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Se(z){return Math.min(i.maxSamples,z.samples)}function Ye(z){let E=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(z){let E=o.render.frame;h.get(z)!==E&&(h.set(z,E),z.update())}function ze(z,E){let $=z.colorSpace,Z=z.format,Q=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||$!==Vt&&$!==gi&&(Ke.getTransfer($)===ct?(Z!==un||Q!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function gt(z){return typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame!="undefined"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=j,this.setTexture3D=F,this.setTextureCube=q,this.rebindTextures=Ie,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ye}function Sv(s,e){function t(n,i=gi){let r,o=Ke.getTransfer(i);if(n===xn)return s.UNSIGNED_BYTE;if(n===Cd)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pd)return s.UNSIGNED_SHORT_5_5_5_1;if(n===s_)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===n_)return s.BYTE;if(n===i_)return s.SHORT;if(n===Io)return s.UNSIGNED_SHORT;if(n===Rd)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===fa)return s.HALF_FLOAT;if(n===r_)return s.ALPHA;if(n===o_)return s.RGB;if(n===un)return s.RGBA;if(n===a_)return s.LUMINANCE;if(n===l_)return s.LUMINANCE_ALPHA;if(n===Ms)return s.DEPTH_COMPONENT;if(n===Cs)return s.DEPTH_STENCIL;if(n===si)return s.RED;if(n===kd)return s.RED_INTEGER;if(n===c_)return s.RG;if(n===Id)return s.RG_INTEGER;if(n===zd)return s.RGBA_INTEGER;if(n===Ol||n===Fl||n===Bl||n===Hl)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fu||n===Bu||n===Hu||n===Vu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gu||n===Wu||n===$u)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gu||n===Wu)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$u)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xu||n===ju||n===Yu||n===qu||n===Ku||n===Zu||n===Ju||n===Qu||n===ef||n===tf||n===nf||n===sf||n===rf||n===of)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xu)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ju)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yu)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qu)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ku)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zu)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ju)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qu)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ef)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tf)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nf)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sf)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rf)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===of)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===af||n===lf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===af)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===h_||n===cf||n===hf||n===uf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Oc=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Av={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Ht,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:Ev,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Go(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}},Bc=class extends Un{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new Fc,p=t.getContextAttributes(),m=null,v=null,b=[],S=[],k=new ge,T=null,A=new St;A.layers.enable(1),A.viewport=new qe;let M=new St;M.layers.enable(2),M.viewport=new qe;let x=[A,M],y=new Oc;y.layers.enable(1),y.layers.enable(2);let C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=b[K];return te===void 0&&(te=new vr,b[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=b[K];return te===void 0&&(te=new vr,b[K]=te),te.getGripSpace()},this.getHand=function(K){let te=b[K];return te===void 0&&(te=new vr,b[K]=te),te.getHandSpace()};function N(K){let te=S.indexOf(K.inputSource);if(te===-1)return;let pe=b[te];pe!==void 0&&(pe.update(K.inputSource,K.frame,c||o),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",j);for(let K=0;K<b.length;K++){let te=S[K];te!==null&&(S[K]=null,b[K].disconnect(te))}C=null,P=null,_.reset(),e.setRenderTarget(m),d=null,f=null,u=null,i=null,v=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(k),i.renderState.layers===void 0){let te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Rn(d.framebufferWidth,d.framebufferHeight,{format:un,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let te=null,pe=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?Cs:Ms,pe=p.stencil?Rs:yi);let Fe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Rn(f.textureWidth,f.textureHeight,{format:un,type:xn,depthTexture:new Ns(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function j(K){for(let te=0;te<K.removed.length;te++){let pe=K.removed[te],le=S.indexOf(pe);le>=0&&(S[le]=null,b[le].disconnect(pe))}for(let te=0;te<K.added.length;te++){let pe=K.added[te],le=S.indexOf(pe);if(le===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=S.length){S.push(pe),le=Ie;break}else if(S[Ie]===null){S[Ie]=pe,le=Ie;break}if(le===-1)break}let Fe=b[le];Fe&&Fe.connect(pe)}}let F=new I,q=new I;function G(K,te,pe){F.setFromMatrixPosition(te.matrixWorld),q.setFromMatrixPosition(pe.matrixWorld);let le=F.distanceTo(q),Fe=te.projectionMatrix.elements,Ie=pe.projectionMatrix.elements,$e=Fe[14]/(Fe[10]-1),L=Fe[14]/(Fe[10]+1),Xe=(Fe[9]+1)/Fe[5],Ve=(Fe[9]-1)/Fe[5],ot=(Fe[8]-1)/Fe[0],Se=(Ie[8]+1)/Ie[0],Ye=$e*ot,Be=$e*Se,ze=le/(-ot+Se),gt=ze*-ot;te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(gt),K.translateZ(ze),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let z=$e+ze,E=L+ze,$=Ye-gt,Z=Be+(le-gt),Q=Xe*L/E*z,ee=Ve*L/E*z;K.projectionMatrix.makePerspective($,Z,Q,ee,z,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function se(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;_.texture!==null&&(K.near=_.depthNear,K.far=_.depthFar),y.near=M.near=A.near=K.near,y.far=M.far=A.far=K.far,(C!==y.near||P!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,P=y.far,A.near=C,A.far=P,M.near=C,M.far=P,A.updateProjectionMatrix(),M.updateProjectionMatrix(),K.updateProjectionMatrix());let te=K.parent,pe=y.cameras;se(y,te);for(let le=0;le<pe.length;le++)se(pe[le],te);pe.length===2?G(y,A,M):y.projectionMatrix.copy(A.projectionMatrix),he(K,y,te)};function he(K,te,pe){pe===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Is*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let de=null;function Oe(K,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let le=!1;pe.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let Ie=0;Ie<pe.length;Ie++){let $e=pe[Ie],L=null;if(d!==null)L=d.getViewport($e);else{let Ve=u.getViewSubImage(f,$e);L=Ve.viewport,Ie===0&&(e.setRenderTargetTextures(v,Ve.colorTexture,f.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(v))}let Xe=x[Ie];Xe===void 0&&(Xe=new St,Xe.layers.enable(Ie),Xe.viewport=new qe,x[Ie]=Xe),Xe.matrix.fromArray($e.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray($e.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(L.x,L.y,L.width,L.height),Ie===0&&(y.matrix.copy(Xe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),le===!0&&y.cameras.push(Xe)}let Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let Ie=u.getDepthInformation(pe[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,i.renderState)}}for(let pe=0;pe<b.length;pe++){let le=S[pe],Fe=b[pe];le!==null&&Fe!==void 0&&Fe.update(le,te,c||o)}de&&de(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Je=new Fd;Je.setAnimationLoop(Oe),this.setAnimationLoop=function(K){de=K},this.dispose=function(){}}},Di=new Cn,Rv=new Pe;function Cv(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Od(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,b,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Qt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Qt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,S=v.envMapRotation;b&&(p.envMap.value=b,Di.copy(S),Di.x*=-1,Di.y*=-1,Di.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),p.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(Di)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Pv(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let S=b.program;n.uniformBlockBinding(v,S)}function c(v,b){let S=i[v.id];S===void 0&&(g(v),S=h(v),i[v.id]=S,v.addEventListener("dispose",p));let k=b.program;n.updateUBOMapping(v,k);let T=e.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){let b=u();v.__bindingPointIndex=b;let S=s.createBuffer(),k=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,k,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,S),S}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=i[v.id],S=v.uniforms,k=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,A=S.length;T<A;T++){let M=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,y=M.length;x<y;x++){let C=M[x];if(d(C,T,x,k)===!0){let P=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],B=0;for(let j=0;j<N.length;j++){let F=N[j],q=_(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,P+B,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,b,S,k){let T=v.value,A=b+"_"+S;if(k[A]===void 0)return typeof T=="number"||typeof T=="boolean"?k[A]=T:k[A]=T.clone(),!0;{let M=k[A];if(typeof T=="number"||typeof T=="boolean"){if(M!==T)return k[A]=T,!0}else if(M.equals(T)===!1)return M.copy(T),!0}return!1}function g(v){let b=v.uniforms,S=0,k=16;for(let A=0,M=b.length;A<M;A++){let x=Array.isArray(b[A])?b[A]:[b[A]];for(let y=0,C=x.length;y<C;y++){let P=x[y],N=Array.isArray(P.value)?P.value:[P.value];for(let B=0,j=N.length;B<j;B++){let F=N[B],q=_(F),G=S%k;G!==0&&k-G<q.boundary&&(S+=k-G),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=q.storage}}}let T=S%k;return T>0&&(S+=k-T),v.__size=S,v.__cache={},this}function _(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function p(v){let b=v.target;b.removeEventListener("dispose",p);let S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var $o=class{constructor(e={}){let{canvas:t=O_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=bi,this.toneMappingExposure=1;let b=this,S=!1,k=0,T=0,A=null,M=-1,x=null,y=new qe,C=new qe,P=null,N=new ue(0),B=0,j=t.width,F=t.height,q=1,G=null,se=null,he=new qe(0,0,j,F),de=new qe(0,0,j,F),Oe=!1,Je=new Er,K=!1,te=!1,pe=new Pe,le=new I,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function $e(){return A===null?q:1}let L=n;function Xe(R,U){return t.getContext(R,U)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r165"),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Y,!1),L===null){let U="webgl2";if(L=Xe(U,R),L===null)throw Xe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ve,ot,Se,Ye,Be,ze,gt,z,E,$,Z,Q,ee,ve,oe,re,Le,ne,_e,He,Ee,ce,Ne,De;function _t(){Ve=new qb(L),Ve.init(),ce=new Sv(L,Ve),ot=new Gb(L,Ve,e,ce),Se=new wv(L),Ye=new Jb(L),Be=new hv,ze=new Mv(L,Ve,Se,Be,ot,ce,Ye),gt=new $b(b),z=new Yb(b),E=new r0(L),Ne=new Hb(L,E),$=new Kb(L,E,Ye,Ne),Z=new ey(L,$,E,Ye),_e=new Qb(L,ot,ze),re=new Wb(Be),Q=new cv(b,gt,z,Ve,ot,Ne,re),ee=new Cv(b,Be),ve=new fv,oe=new xv(Ve),ne=new Bb(b,gt,z,Se,Z,f,l),Le=new vv(b,Z,ot),De=new Pv(L,Ye,ot,Se),He=new Vb(L,Ve,Ye),Ee=new Zb(L,Ve,Ye),Ye.programs=Q.programs,b.capabilities=ot,b.extensions=Ve,b.properties=Be,b.renderLists=ve,b.shadowMap=Le,b.state=Se,b.info=Ye}_t();let w=new Bc(b,L);this.xr=w,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(j,F,!1))},this.getSize=function(R){return R.set(j,F)},this.setSize=function(R,U,V=!0){if(w.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=R,F=U,t.width=Math.floor(R*q),t.height=Math.floor(U*q),V===!0&&(t.style.width=R+"px",t.style.height=U+"px"),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(j*q,F*q).floor()},this.setDrawingBufferSize=function(R,U,V){j=R,F=U,q=V,t.width=Math.floor(R*V),t.height=Math.floor(U*V),this.setViewport(0,0,R,U)},this.getCurrentViewport=function(R){return R.copy(y)},this.getViewport=function(R){return R.copy(he)},this.setViewport=function(R,U,V,W){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,U,V,W),Se.viewport(y.copy(he).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,U,V,W){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,U,V,W),Se.scissor(C.copy(de).multiplyScalar(q).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){Se.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){se=R},this.getClearColor=function(R){return R.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(R=!0,U=!0,V=!0){let W=0;if(R){let O=!1;if(A!==null){let ie=A.texture.format;O=ie===zd||ie===Id||ie===kd}if(O){let ie=A.texture.type,fe=ie===xn||ie===yi||ie===Io||ie===Rs||ie===Cd||ie===Pd,me=ne.getClearColor(),be=ne.getClearAlpha(),Te=me.r,Re=me.g,Ae=me.b;fe?(d[0]=Te,d[1]=Re,d[2]=Ae,d[3]=be,L.clearBufferuiv(L.COLOR,0,d)):(g[0]=Te,g[1]=Re,g[2]=Ae,g[3]=be,L.clearBufferiv(L.COLOR,0,g))}else W|=L.COLOR_BUFFER_BIT}U&&(W|=L.DEPTH_BUFFER_BIT),V&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),ve.dispose(),oe.dispose(),Be.dispose(),gt.dispose(),z.dispose(),Z.dispose(),Ne.dispose(),De.dispose(),Q.dispose(),w.dispose(),w.removeEventListener("sessionstart",Tt),w.removeEventListener("sessionend",Rt),sn.stop()};function X(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=Ye.autoReset,U=Le.enabled,V=Le.autoUpdate,W=Le.needsUpdate,O=Le.type;_t(),Ye.autoReset=R,Le.enabled=U,Le.autoUpdate=V,Le.needsUpdate=W,Le.type=O}function Y(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){let U=R.target;U.removeEventListener("dispose",J),we(U)}function we(R){ke(R),Be.remove(R)}function ke(R){let U=Be.get(R).programs;U!==void 0&&(U.forEach(function(V){Q.releaseProgram(V)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,V,W,O,ie){U===null&&(U=Fe);let fe=O.isMesh&&O.matrixWorld.determinant()<0,me=mg(R,U,V,W,O);Se.setMaterial(W,fe);let be=V.index,Te=1;if(W.wireframe===!0){if(be=$.getWireframeAttribute(V),be===void 0)return;Te=2}let Re=V.drawRange,Ae=V.attributes.position,et=Re.start*Te,bt=(Re.start+Re.count)*Te;ie!==null&&(et=Math.max(et,ie.start*Te),bt=Math.min(bt,(ie.start+ie.count)*Te)),be!==null?(et=Math.max(et,0),bt=Math.min(bt,be.count)):Ae!=null&&(et=Math.max(et,0),bt=Math.min(bt,Ae.count));let yt=bt-et;if(yt<0||yt===1/0)return;Ne.setup(O,W,me,V,be);let on,tt=He;if(be!==null&&(on=E.get(be),tt=Ee,tt.setIndex(on)),O.isMesh)W.wireframe===!0?(Se.setLineWidth(W.wireframeLinewidth*$e()),tt.setMode(L.LINES)):tt.setMode(L.TRIANGLES);else if(O.isLine){let Me=W.linewidth;Me===void 0&&(Me=1),Se.setLineWidth(Me*$e()),O.isLineSegments?tt.setMode(L.LINES):O.isLineLoop?tt.setMode(L.LINE_LOOP):tt.setMode(L.LINE_STRIP)}else O.isPoints?tt.setMode(L.POINTS):O.isSprite&&tt.setMode(L.TRIANGLES);if(O.isBatchedMesh)O._multiDrawInstances!==null?tt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances):tt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)tt.renderInstances(et,yt,O.count);else if(V.isInstancedBufferGeometry){let Me=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,jt=Math.min(V.instanceCount,Me);tt.renderInstances(et,yt,jt)}else tt.render(et,yt)};function xt(R,U,V){R.transparent===!0&&R.side===ht&&R.forceSinglePass===!1?(R.side=Qt,R.needsUpdate=!0,Kr(R,U,V),R.side=Dn,R.needsUpdate=!0,Kr(R,U,V),R.side=ht):Kr(R,U,V)}this.compile=function(R,U,V=null){V===null&&(V=R),p=oe.get(V),p.init(U),v.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),R!==V&&R.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return R.traverse(function(O){let ie=O.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){let me=ie[fe];xt(me,V,O),W.add(me)}else xt(ie,V,O),W.add(ie)}),v.pop(),p=null,W},this.compileAsync=function(R,U,V=null){let W=this.compile(R,U,V);return new Promise(O=>{function ie(){if(W.forEach(function(fe){Be.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){O(R);return}setTimeout(ie,10)}Ve.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Et=null;function Qe(R){Et&&Et(R)}function Tt(){sn.stop()}function Rt(){sn.start()}let sn=new Fd;sn.setAnimationLoop(Qe),typeof self!="undefined"&&sn.setContext(self),this.setAnimationLoop=function(R){Et=R,w.setAnimationLoop(R),R===null?sn.stop():sn.start()},w.addEventListener("sessionstart",Tt),w.addEventListener("sessionend",Rt),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),w.enabled===!0&&w.isPresenting===!0&&(w.cameraAutoUpdate===!0&&w.updateCamera(U),U=w.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,U,A),p=oe.get(R,v.length),p.init(U),v.push(p),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Je.setFromProjectionMatrix(pe),te=this.localClippingEnabled,K=re.init(this.clippingPlanes,te),_=ve.get(R,m.length),_.init(),m.push(_),w.enabled===!0&&w.isPresenting===!0){let ie=b.xr.getDepthSensingMesh();ie!==null&&rn(ie,U,-1/0,b.sortObjects)}rn(R,U,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(G,se),Ie=w.enabled===!1||w.isPresenting===!1||w.hasDepthSensing()===!1,Ie&&ne.addToRenderList(_,R),this.info.render.frame++,K===!0&&re.beginShadows();let V=p.state.shadowsArray;Le.render(V,R,U),K===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=_.opaque,O=_.transmissive;if(p.setupLights(),U.isArrayCamera){let ie=U.cameras;if(O.length>0)for(let fe=0,me=ie.length;fe<me;fe++){let be=ie[fe];Ri(W,O,R,be)}Ie&&ne.render(R);for(let fe=0,me=ie.length;fe<me;fe++){let be=ie[fe];li(_,R,be,be.viewport)}}else O.length>0&&Ri(W,O,R,U),Ie&&ne.render(R),li(_,R,U);A!==null&&(ze.updateMultisampleRenderTarget(A),ze.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(b,R,U),Ne.resetDefaultState(),M=-1,x=null,v.pop(),v.length>0?(p=v[v.length-1],K===!0&&re.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function rn(R,U,V,W){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Je.intersectsSprite(R)){W&&le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);let fe=Z.update(R),me=R.material;me.visible&&_.push(R,fe,me,V,le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Je.intersectsObject(R))){let fe=Z.update(R),me=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),le.copy(R.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),le.copy(fe.boundingSphere.center)),le.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(me)){let be=fe.groups;for(let Te=0,Re=be.length;Te<Re;Te++){let Ae=be[Te],et=me[Ae.materialIndex];et&&et.visible&&_.push(R,fe,et,V,le.z,Ae)}}else me.visible&&_.push(R,fe,me,V,le.z,null)}}let ie=R.children;for(let fe=0,me=ie.length;fe<me;fe++)rn(ie[fe],U,V,W)}function li(R,U,V,W){let O=R.opaque,ie=R.transmissive,fe=R.transparent;p.setupLightsView(V),K===!0&&re.setGlobalState(b.clippingPlanes,V),W&&Se.viewport(y.copy(W)),O.length>0&&Ci(O,U,V),ie.length>0&&Ci(ie,U,V),fe.length>0&&Ci(fe,U,V),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ri(R,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Rn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?fa:xn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ie=p.state.transmissionRenderTarget[W.id],fe=W.viewport||y;ie.setSize(fe.z,fe.w);let me=b.getRenderTarget();b.setRenderTarget(ie),b.getClearColor(N),B=b.getClearAlpha(),B<1&&b.setClearColor(16777215,.5),Ie?ne.render(V):b.clear();let be=b.toneMapping;b.toneMapping=bi;let Te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),K===!0&&re.setGlobalState(b.clippingPlanes,W),Ci(R,V,W),ze.updateMultisampleRenderTarget(ie),ze.updateRenderTargetMipmap(ie),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ae=0,et=U.length;Ae<et;Ae++){let bt=U[Ae],yt=bt.object,on=bt.geometry,tt=bt.material,Me=bt.group;if(tt.side===ht&&yt.layers.test(W.layers)){let jt=tt.side;tt.side=Qt,tt.needsUpdate=!0,ku(yt,V,W,on,tt,Me),tt.side=jt,tt.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(ie),ze.updateRenderTargetMipmap(ie))}b.setRenderTarget(me),b.setClearColor(N,B),Te!==void 0&&(W.viewport=Te),b.toneMapping=be}function Ci(R,U,V){let W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ie=R.length;O<ie;O++){let fe=R[O],me=fe.object,be=fe.geometry,Te=W===null?fe.material:W,Re=fe.group;me.layers.test(V.layers)&&ku(me,U,V,be,Te,Re)}}function ku(R,U,V,W,O,ie){R.onBeforeRender(b,U,V,W,O,ie),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(b,U,V,W,R,ie),O.transparent===!0&&O.side===ht&&O.forceSinglePass===!1?(O.side=Qt,O.needsUpdate=!0,b.renderBufferDirect(V,U,W,O,R,ie),O.side=Dn,O.needsUpdate=!0,b.renderBufferDirect(V,U,W,O,R,ie),O.side=ht):b.renderBufferDirect(V,U,W,O,R,ie),R.onAfterRender(b,U,V,W,O,ie)}function Kr(R,U,V){U.isScene!==!0&&(U=Fe);let W=Be.get(R),O=p.state.lights,ie=p.state.shadowsArray,fe=O.state.version,me=Q.getParameters(R,O.state,ie,U,V),be=Q.getProgramCacheKey(me),Te=W.programs;W.environment=R.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(R.isMeshStandardMaterial?z:gt).get(R.envMap||W.environment),W.envMapRotation=W.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,Te===void 0&&(R.addEventListener("dispose",J),Te=new Map,W.programs=Te);let Re=Te.get(be);if(Re!==void 0){if(W.currentProgram===Re&&W.lightsStateVersion===fe)return zu(R,me),Re}else me.uniforms=Q.getUniforms(R),R.onBuild(V,me,b),R.onBeforeCompile(me,b),Re=Q.acquireProgram(me,be),Te.set(be,Re),W.uniforms=me.uniforms;let Ae=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ae.clippingPlanes=re.uniform),zu(R,me),W.needsLights=_g(R),W.lightsStateVersion=fe,W.needsLights&&(Ae.ambientLightColor.value=O.state.ambient,Ae.lightProbe.value=O.state.probe,Ae.directionalLights.value=O.state.directional,Ae.directionalLightShadows.value=O.state.directionalShadow,Ae.spotLights.value=O.state.spot,Ae.spotLightShadows.value=O.state.spotShadow,Ae.rectAreaLights.value=O.state.rectArea,Ae.ltc_1.value=O.state.rectAreaLTC1,Ae.ltc_2.value=O.state.rectAreaLTC2,Ae.pointLights.value=O.state.point,Ae.pointLightShadows.value=O.state.pointShadow,Ae.hemisphereLights.value=O.state.hemi,Ae.directionalShadowMap.value=O.state.directionalShadowMap,Ae.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ae.spotShadowMap.value=O.state.spotShadowMap,Ae.spotLightMatrix.value=O.state.spotLightMatrix,Ae.spotLightMap.value=O.state.spotLightMap,Ae.pointShadowMap.value=O.state.pointShadowMap,Ae.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Re,W.uniformsList=null,Re}function Iu(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=As.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function zu(R,U){let V=Be.get(R);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function mg(R,U,V,W,O){U.isScene!==!0&&(U=Fe),ze.resetTextureUnits();let ie=U.fog,fe=W.isMeshStandardMaterial?U.environment:null,me=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vt,be=(W.isMeshStandardMaterial?z:gt).get(W.envMap||fe),Te=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Re=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,bt=!!V.morphAttributes.color,yt=bi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(yt=b.toneMapping);let on=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tt=on!==void 0?on.length:0,Me=Be.get(W),jt=p.state.lights;if(K===!0&&(te===!0||R!==x)){let gn=R===x&&W.id===M;re.setState(W,R,gn)}let it=!1;W.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==jt.state.version||Me.outputColorSpace!==me||O.isBatchedMesh&&Me.batching===!1||!O.isBatchedMesh&&Me.batching===!0||O.isBatchedMesh&&Me.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Me.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Me.instancing===!1||!O.isInstancedMesh&&Me.instancing===!0||O.isSkinnedMesh&&Me.skinning===!1||!O.isSkinnedMesh&&Me.skinning===!0||O.isInstancedMesh&&Me.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Me.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Me.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Me.instancingMorph===!1&&O.morphTexture!==null||Me.envMap!==be||W.fog===!0&&Me.fog!==ie||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==re.numPlanes||Me.numIntersection!==re.numIntersection)||Me.vertexAlphas!==Te||Me.vertexTangents!==Re||Me.morphTargets!==Ae||Me.morphNormals!==et||Me.morphColors!==bt||Me.toneMapping!==yt||Me.morphTargetsCount!==tt)&&(it=!0):(it=!0,Me.__version=W.version);let Gn=Me.currentProgram;it===!0&&(Gn=Kr(W,U,O));let Zr=!1,Pi=!1,Nl=!1,Ft=Gn.getUniforms(),ci=Me.uniforms;if(Se.useProgram(Gn.program)&&(Zr=!0,Pi=!0,Nl=!0),W.id!==M&&(M=W.id,Pi=!0),Zr||x!==R){Ft.setValue(L,"projectionMatrix",R.projectionMatrix),Ft.setValue(L,"viewMatrix",R.matrixWorldInverse);let gn=Ft.map.cameraPosition;gn!==void 0&&gn.setValue(L,le.setFromMatrixPosition(R.matrixWorld)),ot.logarithmicDepthBuffer&&Ft.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ft.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),x!==R&&(x=R,Pi=!0,Nl=!0)}if(O.isSkinnedMesh){Ft.setOptional(L,O,"bindMatrix"),Ft.setOptional(L,O,"bindMatrixInverse");let gn=O.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ft.setValue(L,"boneTexture",gn.boneTexture,ze))}O.isBatchedMesh&&(Ft.setOptional(L,O,"batchingTexture"),Ft.setValue(L,"batchingTexture",O._matricesTexture,ze),Ft.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Ft.setValue(L,"batchingColorTexture",O._colorsTexture,ze));let Dl=V.morphAttributes;if((Dl.position!==void 0||Dl.normal!==void 0||Dl.color!==void 0)&&_e.update(O,V,Gn),(Pi||Me.receiveShadow!==O.receiveShadow)&&(Me.receiveShadow=O.receiveShadow,Ft.setValue(L,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ci.envMap.value=be,ci.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(ci.envMapIntensity.value=U.environmentIntensity),Pi&&(Ft.setValue(L,"toneMappingExposure",b.toneMappingExposure),Me.needsLights&&gg(ci,Nl),ie&&W.fog===!0&&ee.refreshFogUniforms(ci,ie),ee.refreshMaterialUniforms(ci,W,q,F,p.state.transmissionRenderTarget[R.id]),As.upload(L,Iu(Me),ci,ze)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(As.upload(L,Iu(Me),ci,ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ft.setValue(L,"center",O.center),Ft.setValue(L,"modelViewMatrix",O.modelViewMatrix),Ft.setValue(L,"normalMatrix",O.normalMatrix),Ft.setValue(L,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let gn=W.uniformsGroups;for(let Ul=0,xg=gn.length;Ul<xg;Ul++){let Lu=gn[Ul];De.update(Lu,Gn),De.bind(Lu,Gn)}}return Gn}function gg(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function _g(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,U,V){Be.get(R.texture).__webglTexture=U,Be.get(R.depthTexture).__webglTexture=V;let W=Be.get(R);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,U){let V=Be.get(R);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,V=0){A=R,k=U,T=V;let W=!0,O=null,ie=!1,fe=!1;if(R){let be=Be.get(R);be.__useDefaultFramebuffer!==void 0?(Se.bindFramebuffer(L.FRAMEBUFFER,null),W=!1):be.__webglFramebuffer===void 0?ze.setupRenderTarget(R):be.__hasExternalTextures&&ze.rebindTextures(R,Be.get(R.texture).__webglTexture,Be.get(R.depthTexture).__webglTexture);let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(fe=!0);let Re=Be.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?O=Re[U][V]:O=Re[U],ie=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?O=Be.get(R).__webglMultisampledFramebuffer:Array.isArray(Re)?O=Re[V]:O=Re,y.copy(R.viewport),C.copy(R.scissor),P=R.scissorTest}else y.copy(he).multiplyScalar(q).floor(),C.copy(de).multiplyScalar(q).floor(),P=Oe;if(Se.bindFramebuffer(L.FRAMEBUFFER,O)&&W&&Se.drawBuffers(R,O),Se.viewport(y),Se.scissor(C),Se.setScissorTest(P),ie){let be=Be.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,V)}else if(fe){let be=Be.get(R.texture),Te=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.__webglTexture,V||0,Te)}M=-1},this.readRenderTargetPixels=function(R,U,V,W,O,ie,fe){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me){Se.bindFramebuffer(L.FRAMEBUFFER,me);try{let be=R.texture,Te=be.format,Re=be.type;if(!ot.textureFormatReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-W&&V>=0&&V<=R.height-O&&L.readPixels(U,V,W,O,ce.convert(Te),ce.convert(Re),ie)}finally{let be=A!==null?Be.get(A).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(R,U,V,W,O,ie,fe){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me){Se.bindFramebuffer(L.FRAMEBUFFER,me);try{let be=R.texture,Te=be.format,Re=be.type;if(!ot.textureFormatReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=R.width-W&&V>=0&&V<=R.height-O){let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,ie.byteLength,L.STREAM_READ),L.readPixels(U,V,W,O,ce.convert(Te),ce.convert(Re),0),L.flush();let et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);await F_(L,et,4);try{L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ie)}finally{L.deleteBuffer(Ae),L.deleteSync(et)}return ie}}finally{let be=A!==null?Be.get(A).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,be)}}},this.copyFramebufferToTexture=function(R,U=null,V=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,R=arguments[1]);let W=Math.pow(2,-V),O=Math.floor(R.image.width*W),ie=Math.floor(R.image.height*W),fe=U!==null?U.x:0,me=U!==null?U.y:0;ze.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,fe,me,O,ie),Se.unbindTexture()},this.copyTextureToTexture=function(R,U,V=null,W=null,O=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1],U=arguments[2],O=arguments[3]||0,V=null);let ie,fe,me,be,Te,Re;V!==null?(ie=V.max.x-V.min.x,fe=V.max.y-V.min.y,me=V.min.x,be=V.min.y):(ie=R.image.width,fe=R.image.height,me=0,be=0),W!==null?(Te=W.x,Re=W.y):(Te=0,Re=0);let Ae=ce.convert(U.format),et=ce.convert(U.type);ze.setTexture2D(U,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let bt=L.getParameter(L.UNPACK_ROW_LENGTH),yt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),on=L.getParameter(L.UNPACK_SKIP_PIXELS),tt=L.getParameter(L.UNPACK_SKIP_ROWS),Me=L.getParameter(L.UNPACK_SKIP_IMAGES),jt=R.isCompressedTexture?R.mipmaps[O]:R.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,jt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,me),L.pixelStorei(L.UNPACK_SKIP_ROWS,be),R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Te,Re,ie,fe,Ae,et,jt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Te,Re,jt.width,jt.height,Ae,jt.data):L.texSubImage2D(L.TEXTURE_2D,O,Te,Re,Ae,et,jt),L.pixelStorei(L.UNPACK_ROW_LENGTH,bt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,on),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Me),O===0&&U.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Se.unbindTexture()},this.copyTextureToTexture3D=function(R,U,V=null,W=null,O=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,R=arguments[2],U=arguments[3],O=arguments[4]||0);let ie,fe,me,be,Te,Re,Ae,et,bt,yt=R.isCompressedTexture?R.mipmaps[O]:R.image;V!==null?(ie=V.max.x-V.min.x,fe=V.max.y-V.min.y,me=V.max.z-V.min.z,be=V.min.x,Te=V.min.y,Re=V.min.z):(ie=yt.width,fe=yt.height,me=yt.depth,be=0,Te=0,Re=0),W!==null?(Ae=W.x,et=W.y,bt=W.z):(Ae=0,et=0,bt=0);let on=ce.convert(U.format),tt=ce.convert(U.type),Me;if(U.isData3DTexture)ze.setTexture3D(U,0),Me=L.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)ze.setTexture2DArray(U,0),Me=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let jt=L.getParameter(L.UNPACK_ROW_LENGTH),it=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gn=L.getParameter(L.UNPACK_SKIP_PIXELS),Zr=L.getParameter(L.UNPACK_SKIP_ROWS),Pi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,be),L.pixelStorei(L.UNPACK_SKIP_ROWS,Te),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Re),R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Me,O,Ae,et,bt,ie,fe,me,on,tt,yt.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,O,Ae,et,bt,ie,fe,me,on,yt.data):L.texSubImage3D(Me,O,Ae,et,bt,ie,fe,me,on,tt,yt),L.pixelStorei(L.UNPACK_ROW_LENGTH,jt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,it),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pi),O===0&&U.generateMipmaps&&L.generateMipmap(Me),Se.unbindTexture()},this.initRenderTarget=function(R){Be.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),Se.unbindTexture()},this.resetState=function(){k=0,T=0,A=null,Se.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===sh?"display-p3":"srgb",t.unpackColorSpace=Ke.workingColorSpace===pa?"display-p3":"srgb"}};var Xo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ue(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return oh("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new I,Vi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tr=class extends Zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,hr=new I,gs=new I,_s=new I,xs=new ge,ur=new ge,$d=new Pe,yo=new I,fr=new I,vo=new I,sd=new ge,pc=new ge,rd=new ge,jo=class extends ft{constructor(e=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Us(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Vi(n,3,0,!1)),ms.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=ms,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),$d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-_s.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;wo(yo.set(-.5,-.5,0),_s,o,gs,i,r),wo(fr.set(.5,-.5,0),_s,o,gs,i,r),wo(vo.set(.5,.5,0),_s,o,gs,i,r),sd.set(0,0),pc.set(1,0),rd.set(1,1);let a=e.ray.intersectTriangle(yo,fr,vo,!1,hr);if(a===null&&(wo(fr.set(-.5,.5,0),_s,o,gs,i,r),pc.set(0,1),a=e.ray.intersectTriangle(yo,vo,fr,!1,hr),a===null))return;let l=e.ray.origin.distanceTo(hr);l<e.near||l>e.far||t.push({distance:l,point:hr.clone(),uv:Bi.getInterpolation(hr,yo,fr,vo,sd,pc,rd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wo(s,e,t,n,i,r){xs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ur.x=r*xs.x-i*xs.y,ur.y=i*xs.x+r*xs.y):ur.copy(xs),s.copy(e),s.x+=ur.x,s.y+=ur.y,s.applyMatrix4($d)}var od=new I,ad=new qe,ld=new qe,kv=new I,cd=new Pe,Mo=new I,mc=new It,hd=new Pe,gc=new Qn,Yo=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new It),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(i),e.ray.intersectsSphere(mc)!==!1&&(hd.copy(i).invert(),gc.copy(e.ray).applyMatrix4(hd),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ad.fromBufferAttribute(i.attributes.skinIndex,e),ld.fromBufferAttribute(i.attributes.skinWeight,e),od.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ld.getComponent(r);if(o!==0){let a=ad.getComponent(r);cd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(kv.copy(od).applyMatrix4(cd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},On=class extends Ht{constructor(e=null,t=1,n=1,i,r,o,a,l,c=vt,h=vt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ud=new Pe,Iv=new Pe,qo=class s{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Iv;ud.multiplyMatrices(a,t[r]),ud.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new On(t,e,e,un,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Gi=class extends ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Pe,fd=new Pe,So=[],dd=new kt,zv=new Pe,dr=new Ze,pr=new It,Ko=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),dd.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new It),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),pr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bs),fd.multiplyMatrices(n,bs),dr.matrixWorld=fd,dr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new On(new Float32Array(i*this.count),i,this.count,si,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cr=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new I,Jo=new I,pd=new Pe,mr=new Qn,Ao=new It,_c=new I,md=new I,Os=class extends ft{constructor(e=new dt,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Zo.fromBufferAttribute(t,i-1),Jo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Jo);e.setAttribute("lineDistance",new Pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;pd.copy(i).invert(),mr.copy(e.ray).applyMatrix4(pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=c){let m=h.getX(_),v=h.getX(_+1),b=Eo(this,e,mr,l,m,v);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(d),m=Eo(this,e,mr,l,_,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=c){let m=Eo(this,e,mr,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){let _=Eo(this,e,mr,l,g-1,d);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Eo(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Zo.fromBufferAttribute(o,i),Jo.fromBufferAttribute(o,r),t.distanceSqToSegment(Zo,Jo,_c,md)>n)return;_c.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(_c);if(!(l<e.near||l>e.far))return{distance:l,point:md.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,object:s}}var gd=new I,_d=new I,Qo=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gd.fromBufferAttribute(t,i),_d.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gd.distanceTo(_d);e.setAttribute("lineDistance",new Pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pr=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xd=new Pe,Hc=new Qn,To=new It,Ro=new I,ta=class extends ft{constructor(e=new dt,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;xd.copy(i).invert(),Hc.copy(e.ray).applyMatrix4(xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let p=c.getX(g);Ro.fromBufferAttribute(u,p),bd(Ro,p,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Ro.fromBufferAttribute(u,g),bd(Ro,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bd(s,e,t,n,i,r,o){let a=Hc.distanceSqToPoint(s);if(a<t){let l=new I;Hc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Fs=class extends Ht{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var na=class s extends dt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],p=n/2,m=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(d,2));function v(){let S=new I,k=new I,T=0,A=(t-e)/n;for(let M=0;M<=r;M++){let x=[],y=M/r,C=y*(t-e)+e;for(let P=0;P<=i;P++){let N=P/i,B=N*l+a,j=Math.sin(B),F=Math.cos(B);k.x=C*j,k.y=-y*n+p,k.z=C*F,u.push(k.x,k.y,k.z),S.set(j,A,F).normalize(),f.push(S.x,S.y,S.z),d.push(N,1-y),x.push(g++)}_.push(x)}for(let M=0;M<i;M++)for(let x=0;x<r;x++){let y=_[x][M],C=_[x+1][M],P=_[x+1][M+1],N=_[x][M+1];h.push(y,C,N),h.push(C,P,N),T+=6}c.addGroup(m,T,0),m+=T}function b(S){let k=g,T=new ge,A=new I,M=0,x=S===!0?e:t,y=S===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;let C=g;for(let P=0;P<=i;P++){let B=P/i*l+a,j=Math.cos(B),F=Math.sin(B);A.x=x*F,A.y=p*y,A.z=x*j,u.push(A.x,A.y,A.z),f.push(0,y,0),T.x=j*.5+.5,T.y=F*.5*y+.5,d.push(T.x,T.y),g++}for(let P=0;P<i;P++){let N=k+P,B=C+P;S===!0?h.push(B,B+1,N):h.push(B+1,B,N),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bs=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Bs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ia=class extends Zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Co(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Lv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Nv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Xd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ff,endingEnd:ff}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case df:r=e,a=2*t-n;break;case pf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case df:o=e,l=2*n-t;break;case pf:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-d)*p+(1.5+d)*_+.5*g,S=d*p-d*_;for(let k=0;k!==a;++k)r[k]=m*o[h+k]+v*o[c+k]+b*o[l+k]+S*o[u+k];return r}},Gc=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Wc=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case ks:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Lv(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ks;var wi=class extends yn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ps;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends yn{};sa.prototype.ValueTypeName="color";var ei=class extends yn{};ei.prototype.ValueTypeName="number";var $c=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ti=class extends yn{InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends yn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ps;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends yn{};ni.prototype.ValueTypeName="vector";var ra=class{constructor(e="",t=-1,n=[],i=u_){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Tn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Uv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Nv(l);l=yd(l,1,h),c=yd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ei(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let p=[],m=[];Xd(d,p,m,g),p.length!==0&&_.push(new u(f,p,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let p=[],m=[];for(let v=0;v!==f[g].morphTargets.length;++v){let b=f[g];p.push(b.time),m.push(b.morphTarget===_?1:0)}i.push(new ei(".morphTargetInfluence["+_+"]",p,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(ni,d+".position",f,"pos",i),n(ti,d+".quaternion",f,"rot",i),n(ni,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Dv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return sa;case"quaternion":return ti;case"bool":case"boolean":return wi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Uv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dv(s.type);if(s.times===void 0){let t=[],n=[];Xd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var _i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Xc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Ov=new Xc,ii=class{constructor(e){this.manager=e!==void 0?e:Ov,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn={},jc=class extends Error{constructor(e,t){super(e),this.response=t}},kr=class extends ii{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:n,onError:i});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=qn[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:b,value:S})=>{if(b)m.close();else{_+=S.byteLength;let k=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,A=h.length;T<A;T++){let M=h[T];M.onProgress&&M.onProgress(k)}m.enqueue(S),v()}},b=>{m.error(b)})}}});return new Response(p)}else throw new jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{_i.add(e,c);let h=qn[e];delete qn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=qn[e];if(h===void 0)throw this.manager.itemError(e),c;delete qn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Yc=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Mr("img");function l(){h(),_i.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var oa=class extends ii{constructor(e){super(e)}load(e,t,n,i){let r=new Ht,o=new Yc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Hs=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},aa=class extends Hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xc=new Pe,vd=new I,wd=new I,Ir=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(vd),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qc=class extends Ir{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},la=class extends Hs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Md=new Pe,gr=new I,bc=new I,Kc=class extends Ir{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(gr),bc.copy(n.position),bc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bc),n.updateMatrixWorld(),i.makeTranslation(-gr.x,-gr.y,-gr.z),Md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md)}},ca=class extends Hs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zc=class extends Ir{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Si=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ha=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),_i.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(e,l),r.manager.itemStart(e)}};var lh="\\[\\]\\.:\\/",Fv=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",Bv="[^"+lh.replace("\\.","")+"]",Hv=/((?:WC+[\/:])*)/.source.replace("WC",ch),Vv=/(WCOD+)?/.source.replace("WCOD",Bv),Gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),$v=new RegExp("^"+Hv+Vv+Gv+Wv+"$"),Xv=["material","materials","bones","map"],Jc=class{constructor(e,t,n){let i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fv,"")}static parseTrackName(e){let t=$v.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Jc;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o1=new Float32Array(1);var Sd=new Pe,zr=class{constructor(e,t,n=0,i=1/0){this.ray=new Qn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(e,t=!0,n=[]){return Qc(e,this,n,t),n.sort(Ad),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Qc(e[i],this,n,t);return n.sort(Ad),n}};function Ad(s,e){return s.distance-e.distance}function Qc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Qc(r[o],e,t,!0)}}var Lr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"165"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="165");var D=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},ye=(s,e,t)=>{let n=D("button",s,e);return n.type="button",n.addEventListener("click",t),n},dn=(s,e,t,n)=>{let i=ye(s,void 0,n);return i.append(e,D("span","",t)),i.setAttribute("aria-label",t),i.title=t,i},Pn=()=>{var s;return!!((s=window.matchMedia)!=null&&s.call(window,"(prefers-reduced-motion: reduce)").matches)};var jd=["pointerdown","pointerup","pointercancel","change"],Ge=(s,e,t)=>{let n=t?ye("zeile",void 0,t):D("div","zeile");return n.append(D("span","",s),D("span",e?"":"leerwert",e||"noch nicht eingetragen")),n},xa=(s,e,{an:t,weg:n=!1,info:i,schalten:r})=>{let o=D("div","zeile schaltzeile"),a=ye("dazu",void 0,i);a.append(D("span","",s),D("small","",e));let l=ye("wippe",void 0,r);return l.setAttribute("role","switch"),l.setAttribute("aria-checked",String(t)),l.setAttribute("aria-label",s),l.disabled=n,o.append(a,l),o},Yd=(s,e,{an:t,waehle:n})=>{let i=ye("zeile wahl",void 0,n);i.setAttribute("role","checkbox"),i.setAttribute("aria-checked",String(t));let r=D("span");return r.append(D("span","",s),D("small","",e)),i.append(D("i"),r),i},_a=class{constructor(e){this._el=e,this._seiten=new Map,this.offen=null,this._taste=t=>{t.key==="Escape"&&(t.stopPropagation(),this.schliesse())},e.addEventListener("keydown",this._taste),this._zieht=t=>{var n;this._regler=t.type==="pointerdown"&&((n=t.target)==null?void 0:n.type)==="range"};for(let t of jd)e.addEventListener(t,this._zieht)}melde(e,t,{beimSchliessen:n}={}){this._seiten.set(e,{fn:t,beimSchliessen:n})}zeigt(e,t=""){var n;return((n=this.offen)==null?void 0:n.art)===e&&this.offen.id===t}oeffne(e,t="",{links:n=!1}={}){var i,r,o;if(this.zeigt(e,t)){this.schliesse();return}this.offen&&this.offen.art!==e&&((r=(i=this._seiten.get(this.offen.art))==null?void 0:i.beimSchliessen)==null||r.call(i,this.offen.id)),this.offen={art:e,id:t},this._regler=!1,this._el.replaceChildren(),this._sig="",this._el.classList.toggle("links",n),this._el.parentNode.dataset.blatt=n?"links":"rechts",this.aktualisiere(),this._el.scrollTop=0,(o=this._el.querySelector(".zu"))==null||o.focus({preventScroll:!0})}schliesse(){var t,n;let e=this.offen;this.offen=null,this._sig="",this._el.hidden=!0,this._el.replaceChildren(),delete this._el.parentNode.dataset.blatt,e&&((n=(t=this._seiten.get(e.art))==null?void 0:t.beimSchliessen)==null||n.call(t,e.id))}aktualisiere(){var h,u;if(!this.offen||this._regler||this._el.querySelector("textarea"))return;let e=(h=this._seiten.get(this.offen.art))==null?void 0:h.fn(this.offen.id);if(!e){this.schliesse();return}let t=D("div","kopf"),n=D("div");n.append(D("h2","",e.titel),D("small","",e.unter));let i=ye("zu","\xD7",()=>this.schliesse());i.setAttribute("aria-label","Schlie\xDFen"),t.append(n,i);let r=[t,...e.inhalt],o=r.map(f=>f.outerHTML).join("");if(o===this._sig)return;this._sig=o;let a=()=>[...this._el.querySelectorAll("button, a, input")],l=a().indexOf(this._el.getRootNode().activeElement),c=this._el.scrollTop;this._el.replaceChildren(...r),this._el.setAttribute("aria-label",e.titel),this._el.hidden=!1,this._el.scrollTop=c,l>=0&&((u=a()[l])==null||u.focus({preventScroll:!0}))}loese(){this._el.removeEventListener("keydown",this._taste);for(let e of jd)this._el.removeEventListener(e,this._zieht);this.offen=null,this._el.hidden=!0,this._el.replaceChildren()}};var Wi=.05,Dr=3.73,jv=192,qd=.35;function kn(s){let e=s.map(i=>{let r=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();r.applyMatrix4(i.matrixWorld);let o=r.attributes.position;return r.dispose(),o}),t=new Float32Array(e.reduce((i,r)=>i+r.count*3,0)),n=0;for(let i of e)for(let r=0;r<i.count;r+=1)t[n++]=i.getX(r),t[n++]=i.getY(r),t[n++]=i.getZ(r);return t}function Yv(s,e,t){let n=[];for(let i=0;i+8<s.length;i+=9){let[r,o,a,l,c,h,u,f,d]=[s[i],s[i+1],s[i+2],s[i+3],s[i+4],s[i+5],s[i+6],s[i+7],s[i+8]];if(Math.min(o,c,f)>e.y-Wi||Math.max(o,c,f)<e.y-t||Math.min(r,l,u)>e.x+t||Math.max(r,l,u)<e.x-t||Math.min(a,h,d)>e.z+t||Math.max(a,h,d)<e.z-t)continue;let g=(_,p,m)=>(_-e.x)**2+(p-e.y)**2+(m-e.z)**2<qd*qd;g(r,o,a)&&g(l,c,h)&&g(u,f,d)||n.push(i/3,i/3+1,i/3+2)}return n}var ba=class{constructor(e,t){this.spalten=Math.max(1,Math.ceil(Math.sqrt(t))),this.feld=Math.min(jv,Math.floor(2048/this.spalten));let n=this.spalten*this.feld;this._ziel=new Rn(n,n,{format:si,minFilter:vt,magFilter:vt,depthTexture:new Ns(n,n,yi)}),this._ziel.scissorTest=!0,this.textur=this._ziel.depthTexture,this._ecken=kn(e),this._material=new wt({colorWrite:!1,side:ht}),this._netz=new Ze(new dt,this._material),this._netz.frustumCulled=!1,this._szene=new Ds,this._szene.add(this._netz),this._kamera=new St,this._kamera.up.set(0,0,-1),this._fertig=new Set}offen(e){return e.filter(t=>t.kachel>=0&&!this._fertig.has(t.kachel))}backe(e,t,n=1/0){let i=this.offen(t),r=performance.now(),o=0;if(!i.length)return!1;for(let a of i){let l=Yv(this._ecken,a.p,a.reichweite),c=new dt;c.setAttribute("position",new ut(Float32Array.from(l.flatMap(d=>[this._ecken[d*3],this._ecken[d*3+1],this._ecken[d*3+2]])),3)),this._netz.geometry=c;let h=this._kamera;h.fov=Math.atan(qv(a.aussen))*360/Math.PI,h.near=Wi,h.far=a.reichweite,h.position.copy(a.p),h.lookAt(new I(a.p.x,a.p.y-1,a.p.z)),h.updateProjectionMatrix();let u=a.kachel%this.spalten*this.feld,f=Math.floor(a.kachel/this.spalten)*this.feld;if(this._ziel.viewport.set(u,f,this.feld,this.feld),this._ziel.scissor.set(u,f,this.feld,this.feld),e.setRenderTarget(this._ziel),e.render(this._szene,h),this._fertig.add(a.kachel),c.dispose(),o+=1,performance.now()-r>n)break}return e.setRenderTarget(null),o<i.length}vergiss(){this._fertig.clear()}loese(){this._ziel.depthTexture.dispose(),this._ziel.dispose(),this._material.dispose(),this._ecken=new Float32Array(0)}},qv=s=>s>.1?Math.min(Dr,1.05*Math.sqrt(1-s*s)/s):Dr;var ya=1.5,en=.25,Kd=[[0,0],[en,0],[-en,0],[0,en],[0,-en]],Kv=3;function Zv(s,e){let t=e.map(()=>Kd.map(()=>1/0));if(!e.length)return[];let n=s,[i,r,o,a,l,c]=["x","y","z"].flatMap(h=>{let u=e.map(f=>f[h]);return[Math.min(...u)-en,Math.max(...u)+en]});for(let h=0;h+8<n.length;h+=9){let u=Math.max(n[h+1],n[h+4],n[h+7]),f=Math.min(n[h+1],n[h+4],n[h+7]);if(u<o||f>a+ya)continue;let[d,g,_,p,m,v]=[n[h],n[h+2],n[h+3],n[h+5],n[h+6],n[h+8]],[b,S,k,T]=[Math.min(d,_,m),Math.max(d,_,m),Math.min(g,p,v),Math.max(g,p,v)];if(S<i||b>r||T<l||k>c)continue;let A=(p-v)*(d-m)+(m-_)*(g-v);if(!(Math.abs(A)<1e-9))for(let M=0;M<e.length;M+=1){let x=e[M];u<=x.y||f>x.y+ya||x.x<b-en||x.x>S+en||x.z<k-en||x.z>T+en||Kd.forEach(([y,C],P)=>{let[N,B]=[x.x+y-m,x.z+C-v],j=((p-v)*N+(m-_)*B)/A,F=((v-g)*N+(d-m)*B)/A;if(j<0||F<0||j+F>1)return;let q=j*n[h+1]+F*n[h+4]+(1-j-F)*n[h+7];q>x.y+.01&&q<=x.y+ya&&q<t[M][P]&&(t[M][P]=q)})}}return t.map(h=>{let u=h.filter(Number.isFinite);return u.length>=Kv?Math.max(...u):1/0})}function uh(s,e){var i;let t=new Set,n=[...e.schalter.filter(r=>r.leuchten).flatMap(r=>r.objekte),...[...e.rolllaeden,...e.tore].map(r=>r.objekt)];for(let r of n)(i=s.objekt(r))==null||i.traverse(o=>t.add(o));return s.netze.filter(r=>!t.has(r)&&!Array.isArray(r.material)&&!r.material.transparent)}var hh=new WeakMap;function va(s,e){if(!hh.has(s)){let n=e.schalter.filter(a=>a.leuchten).flatMap(a=>a.objekte.flatMap(l=>s.punkte(l))),i=new kt,r=uh(s,e).filter(a=>(a.geometry.boundingBox||a.geometry.computeBoundingBox(),i.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld),n.some(l=>l.x>i.min.x-en&&l.x<i.max.x+en&&l.z>i.min.z-en&&l.z<i.max.z+en&&i.max.y>l.y&&i.min.y<l.y+ya))),o=Zv(kn(r),n);hh.set(s,new Map(n.map((a,l)=>[a,o[l]])))}let t=hh.get(s);return n=>{var i;return(i=t.get(n))!=null?i:1/0}}var Jv=new Set(["unavailable","unknown"]);function Dt(s,e){var n;let t=(n=s==null?void 0:s.states)==null?void 0:n[e];return t?Jv.has(t.state)?{art:"weg",an:!1,attribute:t.attributes||{}}:{art:"ok",an:t.state==="on",attribute:t.attributes||{}}:{art:"fehlt",an:!1,attribute:{}}}var je=(s,e)=>{var t,n,i;return String(e.name||((i=(n=(t=s==null?void 0:s.states)==null?void 0:t[e.entity])==null?void 0:n.attributes)==null?void 0:i.friendly_name)||e.entity)};function tn(s,e){var i,r;let t=(i=s==null?void 0:s.states)==null?void 0:i[e];if(!t)return"nicht vorhanden";try{if(s.formatEntityState)return String(s.formatEntityState(t))}catch{}if(t.state==="unavailable")return"nicht erreichbar";if(t.state==="unknown")return"unbekannt";let n=(r=t.attributes)==null?void 0:r.unit_of_measurement;return n?`${t.state} ${n}`:String(t.state)}function st(s,e,t){var o,a;let n=(o=s==null?void 0:s.states)==null?void 0:o[e],i=t?(a=n==null?void 0:n.attributes)==null?void 0:a[t]:n==null?void 0:n.state;if(i==null||i==="")return null;let r=Number(i);return Number.isFinite(r)?r:null}var Ws=s=>s.ausBereichen?{...s,raeume:s.ausBereichen.raeume}:s,Ai=s=>{var e;return[...new Set([...Object.values(((e=s.waerme)==null?void 0:e.etagen)||{}).flat().map(t=>t.boden),...s.licht.raeume])]},$s=s=>(s||[]).some(e=>{var t;return!e.auto||In(e).length>0||((t=e.heizung)==null?void 0:t.length)>0}),In=s=>[...s.punkte,...s.feuchte,...s.co2],ri=s=>(s.heizung||[]).flatMap(e=>[e.entity,e.heizt]).filter(Boolean),$i=s=>`${Math.round(s)} ppm`,Ur=s=>`${Math.round(s)} %`,zt=s=>`${s.toFixed(1).replace(".",",")}\xB0`,wa=class{constructor(e){let t=typeof e=="function"?null:[...new Set(e)];this._ids=t?()=>t:e,this._alt=null}geaendert(e){let t=this._ids(e).map(i=>{var r;return(r=e==null?void 0:e.states)==null?void 0:r[i]}),n=!this._alt||t.length!==this._alt.length||t.some((i,r)=>i!==this._alt[r]);return this._alt=t,n}};var Qv="#ffc979";function Sa(s,e){let{an:t,attribute:n}=Dt(s,e.entity),i=n.rgb_color,r=new ue(e.farbe||Qv);!e.farbe&&Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&r.setRGB(...i.map(a=>a/255),Mt);let o=Number.isFinite(n.brightness)?Math.max(0,Math.min(1,n.brightness/255)):1;return{an:t,farbe:r,hell:o}}function ew(){let s=document.createElement("canvas");s.width=64,s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(.3,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new Fs(s);return n.colorSpace=Mt,n}var Ma=class{constructor({viewer:e,config:t}){this._viewer=e,this._config=t,this._schalter=t.schalter.filter(n=>n.leuchten),this._textur=ew(),this._lampen=[]}ids(){return this._schalter.map(e=>e.entity)}verbinde(e){this._loeseLampen(),this._gruppe=new Kt,e.gruppe.add(this._gruppe);let t=va(e,this._config);for(let n of this._schalter){let i=n.objekte.map(h=>e.objekt(h)).filter(Boolean);if(!i.length)continue;let r=[];for(let h of i)h.traverse(u=>{if(!u.isMesh||Array.isArray(u.material))return;let f=e.eigenesMaterial(u);r.push({m:f,aus:f.emissive.clone(),grund:f.color.clone()})});let o=new Tr({map:this._textur,depthWrite:!1,transparent:!0}),a=new Kt,l=n.objekte.flatMap(h=>e.punkte(h)),c=Math.max(...l.map(t));Number.isFinite(c)&&(o.clippingPlanes=[new cn(new I(0,-1,0),c)]);for(let h of l){let u=new jo(o);u.position.copy(h),u.raycast=()=>{},a.add(u)}a.visible=!1,this._gruppe.add(a),this._lampen.push({s:n,materialien:r,schein:o,gruppe:a})}}aktualisiere(e){for(let{s:t,materialien:n,schein:i,gruppe:r}of this._lampen){let{an:o,farbe:a,hell:l}=Sa(e,t);for(let{m:h,aus:u,grund:f}of n)h.emissive.copy(o?a:u),h.emissiveIntensity=o?.5+.5*l:1,h.color.copy(f).multiplyScalar(o?.25:1);i.color.copy(a),i.opacity=.35+.6*l;let c=(.7+.7*l)*(this._viewer.lichtfeld?.6:1);for(let h of r.children)h.scale.setScalar(c);r.visible=o}this._viewer.zeichne()}_loeseLampen(){var e;for(let{materialien:t,schein:n}of this._lampen){n.dispose();for(let{m:i}of t)i.dispose()}this._lampen=[],(e=this._gruppe)==null||e.removeFromParent()}loese(){this._loeseLampen(),this._textur.dispose()}};var tw="inverseTransformDirection( transformedNormal, viewMatrix )",Zd="vDirectionalShadowCoord[ i ]",Jd=Ce.shadowmap_vertex.replace(tw,"vec3( 0.0 )"),Qd=Ce.lights_fragment_begin.replace(Zd,`( ${Zd} + directionalShadowMatrix[ i ] * vec4( flachAussen * directionalLightShadow.shadowNormalBias, 0.0 ) )`),w1=Jd!==Ce.shadowmap_vertex&&Qd!==Ce.lights_fragment_begin;function fh(s){s.vertexShader=`varying vec3 vFlachP;
${s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vFlachP = (modelMatrix * vec4(transformed, 1.0)).xyz;`).replace("#include <shadowmap_vertex>",Jd)}`,s.fragmentShader=`varying vec3 vFlachP;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
#endif
${s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  vec3 flachN = normalize(cross(dFdx(vFlachP), dFdy(vFlachP)));
  vec3 flachAussen = gl_FrontFacing ? flachN : -flachN;`).replace("#include <lights_fragment_begin>",Qd)}`}function ep(s){return s.flatShading&&(s.onBeforeCompile=fh,s.customProgramCacheKey=()=>"flach"),s}var sp=256,Or=128,tp=5,vn=32,nw=4,Xi=32,iw=.12;function oi(s,e=sp,t=s){let n=t.flat(2);if(!n.length)return null;let i=n.filter((d,g)=>g%2===0),r=n.filter((d,g)=>g%2===1),[o,a,l,c]=[i.reduce((d,g)=>Math.min(d,g))-.5,i.reduce((d,g)=>Math.max(d,g))+.5,r.reduce((d,g)=>Math.min(d,g))-.5,r.reduce((d,g)=>Math.max(d,g))+.5],[h,u]=[(a-o)/e,(c-l)/e],f=new Uint8Array(e*e);s.forEach((d,g)=>{for(let[_,p,m,v,b,S]of d){let k=(A,M,x)=>Math.max(0,Math.floor((A-M)/x)),T=(A,M,x)=>Math.min(e-1,Math.ceil((A-M)/x));for(let A=k(Math.min(p,v,S),l,u);A<=T(Math.max(p,v,S),l,u);A+=1)for(let M=k(Math.min(_,m,b),o,h);M<=T(Math.max(_,m,b),o,h);M+=1){let x=o+(M+.5)*h,y=l+(A+.5)*u,C=(m-_)*(y-p)-(v-p)*(x-_),P=(b-m)*(y-v)-(S-v)*(x-m),N=(_-b)*(y-S)-(p-S)*(x-b);(C>=0&&P>=0&&N>=0||C<=0&&P<=0&&N<=0)&&(f[A*e+M]=g+1)}}});for(let d=Math.round(iw/Math.max(h,u));d>0;d-=1){let g=f.slice();for(let _=1;_<e-1;_+=1)for(let p=1;p<e-1;p+=1){let m=_*e+p;f[m]||(g[m]=f[m-1]||f[m+1]||f[m-e]||f[m+e])}f=g}return{feld:f,raster:e,x0:o,z0:l,bx:a-o,bz:c-l,nummer:(d,g)=>{let _=Math.floor((d-o)/h),p=Math.floor((g-l)/u);return _<0||p<0||_>=e||p>=e?0:f[p*e+_]}}}function rp(s){let e=[];for(let n of s.map(i=>i.hoehe).sort((i,r)=>i-r)){let i=e[e.length-1];i&&n-i.oben<1?i.oben=n:e.length<nw&&e.push({unten:n,oben:n})}let t=s.map(n=>n.dreiecke);for(let n of e)n.karte=oi(s.map(i=>i.hoehe>=n.unten&&i.hoehe<=n.oben?i.dreiecke:[]),sp,t);return e}function np(s){let e=new Uint8Array(vn*vn*Xi);if(!s.length)return{liste:e,x0:0,z0:0,bx:1,bz:1};let t=(l,c)=>s.map(h=>h.p[l]+c*h.radius).reduce((h,u)=>c<0?Math.min(h,u):Math.max(h,u)),[n,i]=[t("x",-1),t("z",-1)],[r,o]=[t("x",1)-n,t("z",1)-i],a=(l,c,h)=>Math.max(c-l,0,l-c-h);for(let l=0;l<vn;l+=1)for(let c=0;c<vn;c+=1){let h=(l*vn+c)*Xi,u=s.map((f,d)=>({nr:d,r:Math.hypot(a(f.p.x,n+c*r/vn,r/vn),a(f.p.z,i+l*o/vn,o/vn))/f.radius})).filter(f=>f.r<1);u.length>=Xi&&(u.sort((f,d)=>f.r-d.r).length=Xi-1),e[h]=u.length,u.forEach((f,d)=>{e[h+1+d]=f.nr})}return{liste:e,x0:n,z0:i,bx:r,bz:o}}var ip=`
varying vec3 vLichtP;
varying vec3 vLichtN;
`,sw=`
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
  float t = cosAussen > 0.1 ? min(${Dr}, 1.05 * sqrt(1.0 - cosAussen * cosAussen) / cosAussen) : ${Dr};
  float punkt = 2.0 * max(-v.y, 0.0) * t / lichtFelder.y;
  v += n * (0.02 + 1.5 * punkt);
  float d = -v.y;
  if (d <= ${Wi}) return 1.0;
  vec2 uv = vec2(v.x, -v.z) / (d * t);
  float rand = max(abs(uv.x), abs(uv.y));
  if (rand >= 0.98) return 1.0;
  float soll = 0.5 + 0.5 * ((weit + ${Wi}) - 2.0 * weit * ${Wi} / (d - 0.02)) / (weit - ${Wi});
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
  int anzahl = k == clamp(k, 0.0, 1.0) ? int(texelFetch(lichtListe, ivec2(kachel.x * ${Xi}, kachel.y), 0).r * 255.0 + 0.5) : 0;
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
    int i = int(texelFetch(lichtListe, ivec2(kachel.x * ${Xi} + n1, kachel.y), 0).r * 255.0 + 0.5);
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
`,Aa=class{constructor(){this._daten=new Float32Array(Or*tp*4),this._lampen=new On(this._daten,Or,tp,un,hn),this._raeume=this._leer(),this._liste=new On(np([]).liste,vn*Xi,vn,si,xn),this._liste.needsUpdate=!0,this.uniforms={lichtRaeume:{value:this._raeume},lichtLampen:{value:this._lampen},lichtListe:{value:this._liste},lichtFeld:{value:new qe},lichtKacheln:{value:new qe(0,0,1,1)},lichtAnzahl:{value:0},lichtUnten:{value:new qe},lichtOben:{value:new qe},lichtStufen:{value:1}},Object.assign(this.uniforms,{lichtSchatten:{value:this._raeume},lichtFelder:{value:new I(1,1,0)}}),Object.assign(this.uniforms,{schneeMenge:{value:0},schneeFeld:{value:new qe(0,0,1,1)},schneeHoehen:{value:this._raeume}}),this._an=[],this._lampen.needsUpdate=!0}_leer(){let e=new On(new Uint8Array(1),1,1,si,xn);return e.needsUpdate=!0,e}haenge(e){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uniforms),e.flatShading&&fh(t),t.vertexShader=ip+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vLichtP = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vLichtN = mat3(modelMatrix) * objectNormal;`),t.fragmentShader=ip+t.fragmentShader.replace("void main() {",`${sw}
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        #ifdef FLAT_SHADED
          #ifdef FLIP_SIDED
            vec3 lichtN = -flachN; // R\xFCckseite einer Scheibe: wie bei Modellen mit Normalen z\xE4hlt, wohin die Fl\xE4che zeigt
          #else
            vec3 lichtN = flachN;
          #endif
        #else
          vec3 lichtN = normalize(vLichtN);
        #endif
        #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
          lichtN *= faceDirection;
        #endif
        if (schneeMenge > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.35, 1.39, 1.45), schneeAuf(vLichtP, lichtN));
        totalEmissiveRadiance += diffuseColor.rgb * lampenlicht(vLichtP, lichtN);`)},e.customProgramCacheKey=()=>"lichtfeld",e}setzeRaeume(e){var n;this._raeume.dispose();let t=(n=e[0])==null?void 0:n.karte;if(this.uniforms.lichtStufen.value=Math.max(1,e.length),this.uniforms.lichtUnten.value.fromArray([0,1,2,3].map(i=>{var r,o;return(o=(r=e[i])==null?void 0:r.unten)!=null?o:0})),this.uniforms.lichtOben.value.fromArray([0,1,2,3].map(i=>{var r,o;return(o=(r=e[i])==null?void 0:r.oben)!=null?o:0})),t){let i=new Uint8Array(t.feld.length*e.length);e.forEach((r,o)=>i.set(r.karte.feld,o*t.feld.length)),this._raeume=new On(i,t.raster,t.raster*e.length,si,xn),this._raeume.minFilter=vt,this._raeume.magFilter=vt,this._raeume.unpackAlignment=1,this._raeume.needsUpdate=!0,this.uniforms.lichtFeld.value.set(t.x0,t.z0,t.bx,t.bz)}else this._raeume=this._leer(),this.uniforms.lichtFeld.value.set(0,0,0,0);this.uniforms.lichtRaeume.value=this._raeume}setzeSchatten(e,t){var i;(i=this._schatten)==null||i.loese(),clearTimeout(this._uhr),this._uhr=0,this._schatten=t?new ba(e,t):null;let n=this._schatten;this.uniforms.lichtSchatten.value=n?n.textur:this._raeume,this.uniforms.lichtFelder.value.set((n==null?void 0:n.spalten)||1,(n==null?void 0:n.feld)||1,0)}setzeSchnee(e,t){var n;this.uniforms.schneeMenge.value=e,e&&t&&t!==this._schneekarte&&((n=this._schnee)==null||n.dispose(),this._schneekarte=t,this._schnee=new On(t.feld,t.n,t.n,si,hn),this._schnee.needsUpdate=!0,this.uniforms.schneeHoehen.value=this._schnee,this.uniforms.schneeFeld.value.set(t.x0,t.z0,t.bx,t.bz))}backe(e,t){let n=this._schatten,i=this.uniforms.lichtFelder.value;if(!n)return;if(i.z||!n.offen(this._an).length){i.z=1,n.backe(e,this._an);return}if(this._uhr)return;let r=()=>{if(this._uhr=0,!(n!==this._schatten||e.getContext().isContextLost())){if(n.backe(e,this._an,12)){this._uhr=setTimeout(r,0);return}i.z=1,t()}};this._uhr=setTimeout(r,30)}vergissSchatten(){var e;(e=this._schatten)==null||e.vergiss()}setzeLampen(e,t=[]){let n=e.slice(0,Or);this._an=n;let i=this._daten.fill(0),r=(a,l,...c)=>i.set(c,(l*Or+a)*4);n.forEach((a,l)=>{r(l,0,a.p.x,a.p.y,a.p.z,a.reichweite),r(l,1,a.farbe.r*a.staerke,a.farbe.g*a.staerke,a.farbe.b*a.staerke,a.aussen),r(l,2,a.innen,a.raum,a.richtung,a.kachel),r(l,4,Number.isFinite(a.deckel)?a.deckel+.02:1e6)});for(let a of[...n,...t])a.raum&&["r","g","b"].forEach((l,c)=>{i[(3*Or+a.raum)*4+c]+=a.farbe[l]*a.streu});this._lampen.needsUpdate=!0;let o=np(n);this._liste.image.data.set(o.liste),this._liste.needsUpdate=!0,this.uniforms.lichtKacheln.value.set(o.x0,o.z0,o.bx,o.bz),this.uniforms.lichtAnzahl.value=n.length+t.length}loese(){var e,t;clearTimeout(this._uhr),this._raeume.dispose(),this._lampen.dispose(),this._liste.dispose(),(e=this._schnee)==null||e.dispose(),(t=this._schatten)==null||t.loese(),this._schatten=null}};var op=100,rw=6,dh=.75,ow=()=>new bn({transparent:!0,depthWrite:!1,side:ht,blending:Po,uniforms:{farbe:{value:new ue}},vertexShader:`varying float vH; varying vec3 vN; varying vec3 vB;
    void main() { vH = uv.y; vec4 q = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vB = -q.xyz; gl_Position = projectionMatrix * q; }`,fragmentShader:`uniform vec3 farbe; varying float vH; varying vec3 vN; varying vec3 vB;
    void main() { float rand = abs(dot(normalize(vN), normalize(vB))); gl_FragColor = vec4(farbe * vH * vH * rand * rand, 1.0);
    #include <colorspace_fragment>
    }`}),ap=s=>Math.cos(s*Math.PI/180);function Hn(s){let e=[],t=0,n=-1/0,[i,r,o,a,l,c]=Array.from({length:6},()=>new I);return s.updateWorldMatrix(!0,!0),s.traverse(h=>{if(!h.isMesh)return;let u=h.geometry.attributes.position,f=h.geometry.index;for(let d=0;d+2<(f?f.count:u.count);d+=3){[i,r,o].forEach((_,p)=>_.fromBufferAttribute(u,f?f.getX(d+p):d+p).applyMatrix4(h.matrixWorld)),c.crossVectors(a.subVectors(r,i),l.subVectors(o,i));let g=c.length()/2;c.normalize(),c.y>.9&&(t+=g,e.push([i.x,i.z,r.x,r.z,o.x,o.z]),n=Math.max(n,i.y))}}),{dreiecke:e,groesse:t,hoehe:n}}function Xs(s,e){let{dreiecke:t}=Hn(s),n=null,i=0;for(let[r,o,a,l,c,h]of t){let u=[[r,o,a,l],[a,l,c,h],[c,h,r,o]].map(([d,g,_,p])=>(_-d)*(e.z-g)-(p-g)*(e.x-d));if(u.every(d=>d>=0)||u.every(d=>d<=0))return e;let f=Math.abs((a-r)*(h-o)-(l-o)*(c-r));f>i&&(i=f,n={x:(r+a+c)/3,z:(o+l+h)/3})}return n||e}var Ta=s=>Math.round(Math.max(0,Math.min(1,(s+6)/14))*20)/20;function aw(s){var n,i;let e=(n=s==null?void 0:s.states)==null?void 0:n["sun.sun"];if(!e||!["above_horizon","below_horizon"].includes(e.state))return 1;let t=(i=e.attributes)==null?void 0:i.elevation;return Number.isFinite(t)?Ta(t):e.state==="above_horizon"?1:0}var Ea=class{constructor({viewer:e,config:t}){this._viewer=e,this._config=t,this._feld=e.lichtfeld,this._schalter=t.schalter.filter(n=>n.leuchten&&n.licht),this._lampen=[],this._innen=[],this._schein=[]}ids(){return["sun.sun",...this._feld?this._schalter.map(e=>e.entity):[]]}verbinde(e,t){if(this._lampen=[],this._innen=[],this._schein=[],!this._feld)return;let n=Ai(this._config).map(u=>e.objekt(u)).filter(Boolean).map(Hn).filter(u=>u.dreiecke.length),i=t===this._config.uebersicht,r=rp(i?n:n.map(u=>({...u,hoehe:n.reduce((f,d)=>Math.max(f,d.hoehe),-100)})));this._feld.setzeRaeume(r);let o=u=>{for(let f=r.length-1;f>=0;f-=1)if(f===0||u.y>r[f].unten-.1)return!i||u.y>r[f].unten-.1&&u.y<r[f].oben+4?r[f].karte.nummer(u.x,u.z):0;return 0},{schatten:a}=this._config.licht,l=va(e,this._config),c=0,h=[];for(let u of this._schalter){let f=u.objekte.flatMap(m=>e.punkte(m)),{form:d,reichweite:g,oeffnung:_,staerke:p}=u.licht;for(let m of f){let v=o(m),b=d==="kegel"||d==="pendel",S=d==="linie",k=(A,M)=>({s:u,p:m,raum:v,reichweite:g,richtung:M,deckel:v?1/0:l(m),radius:b?g*Math.sin(A*Math.PI/360):g,staerke:p*(b?2.5:S?1.6/Math.sqrt(f.length):1),aussen:b?ap(A/2):-2,innen:b?ap(A/4):-1.5,kachel:M>0&&a?c++:-1,streu:v?.5*p/(Math.max(4,n[v-1].groesse)*(S?f.length:1)):0});if(i&&v){this._innen.push({s:u,raum:v,streu:rw*.5*p/(Math.max(4,n[v-1].groesse)*(S?f.length:1))});continue}if(this._lampen.push(k(_,1)),d!=="pendel")continue;let T=k(op,-1);this._lampen.push({...T,streu:T.streu*3}),h.push({s:u,p:m,grad:_,richtung:1},{s:u,p:m,grad:op*.7,richtung:-1})}}this._feld.setzeSchatten(c?uh(e,this._config):[],c),this._zeigeSchein(e,h)}_zeigeSchein(e,t){this._schein=t.map(({s:n,p:i,grad:r,richtung:o})=>{let a=Math.tan(r*Math.PI/360)*dh,l=new Ze(new na(.06,a+.06,dh,32,1,!0),ow());return l.position.set(i.x,i.y-o*dh/2,i.z),o<0&&(l.rotation.x=Math.PI),l.raycast=()=>{},l.visible=!1,e.gruppe.add(l),{s:n,netz:l}})}aktualisiere(e){let{tag:t,nacht:n}=this._config.licht;this._viewer.sonneLaeuft||this._viewer.setzeUmgebung(n+(t-n)*aw(e));let i=r=>r.map(o=>({...o,...Sa(e,o.s)})).filter(o=>o.an).map(o=>({...o,staerke:o.staerke*(.25+.75*o.hell),streu:o.streu*o.hell}));this._feld&&this._feld.setzeLampen(i(this._lampen),i(this._innen));for(let{s:r,netz:o}of this._schein){let{an:a,farbe:l,hell:c}=Sa(e,r);o.visible=a,o.material.uniforms.farbe.value.copy(l).multiplyScalar(.5*(.3+.7*c))}this._viewer.zeichne()}loese(){this._lampen=[],this._innen=[],this._schein=[]}};var lw=12*Math.PI/180,cw=new I(0,1,0),hw={open:1,offen:1,on:1,tilted:-1,tilt:-1,gekippt:-1,closed:0,geschlossen:0,zu:0,off:0};function Ca(s){var e,t;return s&&(t=(e=Fr(s))!=null?e:hw[String(s.state).toLowerCase()])!=null?t:null}var lp=s=>s.some(e=>/t(ue|ü)r/i.test(e))?"T\xFCr":"Fenster";function uw(s){let e=s.matrixWorld.clone().invert(),t=new kt,n=new kt;return s.traverse(i=>{i.isMesh&&(i.geometry.computeBoundingBox(),t.union(n.copy(i.geometry.boundingBox).applyMatrix4(e.clone().multiply(i.matrixWorld))))}),t}function fw(s){let e=uw(s);if(e.isEmpty())return null;let t=new I().setFromMatrixPosition(s.matrixWorld),n=e.getCenter(new I).applyMatrix4(s.matrixWorld).sub(t),i=0,r=1/0;for(let a of[e.min.x,e.max.x])for(let l of[e.min.y,e.max.y])for(let c of[e.min.z,e.max.z]){let h=new I(a,l,c).applyMatrix4(s.matrixWorld);r=Math.min(r,h.y),i=Math.max(i,Math.hypot(h.x-t.x,h.z-t.z))}let o=Math.hypot(n.x,n.z)/i;return o>.4&&o<.6?{fuss:t.setY(r),breite:n.setY(0).normalize()}:null}var Ra=class{constructor(e,{objekte:t,winkel:n}){let i=[...new Set(t.map(o=>e.objekt(o)).filter(Boolean))],r=o=>{for(let a=o.parent;a;a=a.parent)if(i.includes(a))return!0;return!1};this._winkel=n*Math.PI/180,this._s=i.length?fw(i[0]):null,this.da=i.length>0,this.geht=!!this._s,this._s&&(this._kippachse=this._s.breite.clone().multiplyScalar(-Math.sign(n)),this._teile=i.filter(o=>!r(o)).map(o=>({o,welt:o.matrixWorld.clone(),eltern:o.parent.matrixWorld.clone().invert()})),this._hin=new Pe().makeTranslation(this._s.fuss.x,this._s.fuss.y,this._s.fuss.z),this._her=this._hin.clone().invert())}stelle(e){let t=new Xt().setFromAxisAngle(e<0?this._kippachse:cw,e<0?-e*lw:e*this._winkel),n=this._hin.clone().multiply(new Pe().makeRotationFromQuaternion(t)).multiply(this._her);for(let{o:i,welt:r,eltern:o}of this._teile)o.clone().multiply(n).multiply(r).decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0)}};var dw=3,pw=1.8,mw=1.2,gw=.05,_w=s=>Math.abs(s)<.2?Math.sign(s)||1:s;function xw(s){var t,n;if(!s||["unavailable","unknown"].includes(s.state))return null;let e=(t=s.attributes)==null?void 0:t.current_position;return Number.isFinite(e)?Math.max(0,Math.min(1,1-e/100)):(n={closed:1,open:0}[s.state])!=null?n:null}function Fr(s){var t,n;if(!s||["unavailable","unknown"].includes(s.state))return null;let e=(t=s.attributes)==null?void 0:t.current_position;return Number.isFinite(e)?Math.max(0,Math.min(1,e/100)):(n={on:1,open:1,off:0,closed:0}[s.state])!=null?n:null}var Pa=class{constructor({viewer:e,config:t,lage:n}){this._viewer=e,this._lage=n,this._fluegel=t.fluegel,this._bekannt=new Map,this._teile=[],this._alle=[...t.rolllaeden.map(i=>({...i,lies:xw,dauer:dw,stelle:(r,o,a)=>{r.scale.y=o.sy*Math.max(gw,a)}})),...t.tore.map(i=>({...i,lies:Fr,dauer:pw,stelle:(r,o,a)=>{r.rotation.x=o.rx+a*i.winkel*Math.PI/180,r.position.z=o.z+a*i.einschub,r.position.y=o.y-a*.03}}))],this._takt=i=>this._fahre(i),e.takt.add(this._takt)}ids(){return[...this._alle,...this._fluegel].map(e=>e.entity)}verbinde(e){this._teile=this._alle.map(i=>({r:i,o:e.objekt(i.objekt)})).filter(i=>i.o).map(({r:i,o:r})=>({r:i,o:r,ist:null,soll:0,g:{sy:_w(r.scale.y),rx:r.rotation.x,y:r.position.y,z:r.position.z}})),e.gruppe.updateMatrixWorld(!0);let t=this._fluegel.map(i=>({r:i,f:new Ra(e,i)})).filter(i=>i.f.da);this._lage.ohneScharnier=t.filter(i=>!i.f.geht).map(i=>i.r.objekte[0]);let n=t.filter(i=>i.f.geht).map(({r:i,f:r})=>({r:{objekt:i.objekte[0],entity:i.entity,lies:Ca,dauer:mw,stelle:(o,a,l)=>r.stelle(l)},o:r,ist:null,soll:0}));this._teile.push(...n),e.geschlossen=i=>{var r;for(let o of n)o.o.stelle(0);try{return i()}finally{for(let o of n)o.o.stelle((r=o.ist)!=null?r:0)}}}aktualisiere(e){var n,i;let t=Pn();for(let r of this._teile){let o=`${r.r.objekt}|${r.r.entity}`,a=r.r.lies((n=e==null?void 0:e.states)==null?void 0:n[r.r.entity]);a!==null&&this._bekannt.set(o,a),r.soll=(i=this._bekannt.get(o))!=null?i:0,(r.ist===null||t)&&(r.ist=r.soll,r.r.stelle(r.o,r.g,r.ist),this._viewer.erneuereSchatten())}this._viewer.zeichne()}_fahre(e){let t=!1;for(let n of this._teile){if(n.ist===null||n.ist===n.soll)continue;let i=e/n.r.dauer;n.ist=n.ist<n.soll?Math.min(n.soll,n.ist+i):Math.max(n.soll,n.ist-i),n.r.stelle(n.o,n.g,n.ist),n.ist!==n.soll&&(t=!0);let r=Math.floor(n.ist*10);(n.ist===n.soll||r!==n.zehntel)&&(n.zehntel=r,this._viewer.erneuereSchatten())}return t}loese(){this._viewer.takt.delete(this._takt),this._teile=[]}};function js(s){var n,i;let e=new Map,t=(r,o,a)=>{e.has(r)||e.set(r,{entity:r,name:null,orte:[],licht:r.startsWith("light."),schalten:!0,rollladen:!1,tor:!1,fluegel:null});let l=e.get(r);l.orte.push(o),l.name||(l.name=a.name||null),l.licht||(l.licht=!!a.licht),l.rollladen||(l.rollladen=!!a.rollladen),l.tor||(l.tor=!!a.tor),l.fluegel||(l.fluegel=a.fluegel||null),a.schalten===!1&&(l.schalten=!1)};for(let r of s.symbole)t(r.entity,{etage:r.etage,objekt:r.objekt,x:r.x,y:r.y,z:r.z},{name:r.name,schalten:r.tippen==="schalten"});for(let r of s.schalter)for(let o of r.objekte)t(r.entity,{etage:null,objekt:o},{name:r.name,licht:r.leuchten,schalten:r.tippen==="schalten"});for(let r of s.rolllaeden)t(r.entity,{etage:null,objekt:r.objekt},{name:r.name,rollladen:!0,schalten:!1});for(let r of s.tore)t(r.entity,{etage:null,objekt:r.objekt},{name:r.name,tor:!0,schalten:!1});for(let r of s.fluegel)t(r.entity,{etage:null,objekt:r.objekte[0]},{name:r.name,fluegel:lp(r.objekte),schalten:!1});for(let r of s.raeume)for(let o of r.geraete)t(o,{etage:null,objekt:r.boden},{schalten:/^(light|switch|input_boolean|fan)\./.test(o)&&!((n=r.nurInfo)!=null&&n.includes(o)),rollladen:(i=r.rollos)==null?void 0:i.includes(o)});return[...e.values()]}var cp={window:"Fenster",opening:"Fenster",door:"T\xFCr",garage_door:"Tor"};function Br(s,e,t=!1,n=null){var o,a,l;let i=(o=s==null?void 0:s.states)==null?void 0:o[e],r=(a=i==null?void 0:i.attributes)==null?void 0:a.device_class;if(!i)return null;if(t||e.startsWith("cover.")&&["garage","gate"].includes(r)){let c=Fr(i);return{art:"Tor",offen:c===null?null:c>0}}if(!e.startsWith("binary_sensor.")||!cp[r]){if(!n)return null;let c=Ca(i);return{art:n,offen:c===null?null:c!==0}}return{art:cp[r],offen:(l={on:!0,off:!1}[i.state])!=null?l:null}}var hp=s=>{var e;return(((e=s==null?void 0:s.attributes)==null?void 0:e.supported_color_modes)||[]).some(t=>!["onoff","unknown"].includes(t))},Ys=s=>{var e;return(s==null?void 0:s.state)==="on"&&Number.isFinite((e=s.attributes)==null?void 0:e.brightness)?Math.max(1,Math.round(s.attributes.brightness/255*100)):null};function ka(s,e){let t=s.split(".")[0];if((e==null?void 0:e.state)==="off")return{bereich:t,dienst:"turn_off",daten:{entity_id:s}};if((e==null?void 0:e.state)!=="on")return null;let n=e.attributes||{},i={entity_id:s};return t==="light"&&(Number.isFinite(n.brightness)&&(i.brightness=n.brightness),n.color_mode==="color_temp"&&Number.isFinite(n.color_temp_kelvin)?i.color_temp_kelvin=n.color_temp_kelvin:["hs","xy","rgb","rgbw","rgbww"].includes(n.color_mode)&&Array.isArray(n.hs_color)&&(i.hs_color=[...n.hs_color])),t==="fan"&&n.percentage>0&&(i.percentage=n.percentage),{bereich:t,dienst:"turn_on",daten:i}}var qs=(s,e)=>[...e].sort((t,n)=>je(s,t).localeCompare(je(s,n),"de"));var bw=[1.55,1.8],yw=.2;function vw(s,e,t){let n=[];for(let[i,r]of[[0,3],[3,6],[6,0]]){let o=s[e+i+1]-t,a=s[e+r+1]-t;if(o<0==a<0)continue;let l=o/(o-a);n.push(s[e+i]+l*(s[e+r]-s[e+i]),s[e+i+2]+l*(s[e+r+2]-s[e+i+2]))}return n.length===4?n:null}function up(s,e){let[t,n,i,r,o]=[1/0,-1/0,1/0,-1/0,0],a=0,l=0;for(let A of e)for(let M=0;M<A.length;M+=3)t=Math.min(t,A[M]),n=Math.max(n,A[M]),i=Math.min(i,A[M+2]),r=Math.max(r,A[M+2]),a+=A[M+1],l+=1;if(!l)return null;o=a/l;let c=Math.max(.1,Math.max(n-t,r-i)/236);t-=2*c,i-=2*c;let h=Math.ceil((n-t)/c)+2,u=Math.ceil((r-i)/c)+2,f=A=>Math.floor((A-t)/c),d=A=>Math.floor((A-i)/c),g=new Uint8Array(h*u);e.forEach((A,M)=>{for(let x=0;x+8<A.length;x+=9){let[y,C,P,N,B,j]=[A[x],A[x+2],A[x+3],A[x+5],A[x+6],A[x+8]],F=(P-y)*(j-C)-(B-y)*(N-C);if(F)for(let q=d(Math.min(C,N,j));q<=d(Math.max(C,N,j));q+=1)for(let G=f(Math.min(y,P,B));G<=f(Math.max(y,P,B));G+=1){let se=t+(G+.5)*c-y,he=i+(q+.5)*c-C,de=(se*(j-C)-(B-y)*he)/F,Oe=((P-y)*he-se*(N-C))/F;de>=-1e-6&&Oe>=-1e-6&&de+Oe<=1+1e-6&&(g[q*h+G]=M+1)}}});let _=new Uint8Array(h*u),p=Math.round(yw/c),m=(A,M)=>{let x=f(A),y=d(M);for(let C=-p;C<=p;C+=1)for(let P=-p;P<=p;P+=1)P*P+C*C>p*p+.5||x+P<0||x+P>=h||y+C<0||y+C>=u||(_[(y+C)*h+x+P]=1)};for(let A of bw)for(let M=0;M+8<s.length;M+=9){let x=vw(s,M,o+A);if(!x)continue;let y=Math.min(4e3,Math.ceil(Math.hypot(x[2]-x[0],x[3]-x[1])/(c*.5)));for(let C=0;C<=y;C+=1)m(x[0]+(x[2]-x[0])*C/(y||1),x[1]+(x[3]-x[1])*C/(y||1))}let v=new Int32Array(h*u).fill(-1),b=[];for(let A=0;A<v.length;A+=1)g[A]&&!_[A]&&(v[A]=A,b.push(A));for(;b.length;){let A=[];for(let M of b)for(let x of[M-1,M+1,M-h,M+h])g[x]===g[M]&&v[x]<0&&(v[x]=v[M],A.push(x));b=A}let S=(A,M)=>{let x=f(A),y=d(M);return x<0||x>=h||y<0||y>=u?-1:y*h+x},k=(A,M,x)=>{let y=-1,C=1/0;for(let P=0;P<v.length;P+=1){if(v[P]!==P||g[P]!==x+1)continue;let N=(t+(P%h+.5)*c-A)**2+(i+(Math.floor(P/h)+.5)*c-M)**2;N<C&&(C=N,y=P)}return y};return{nx:h,nz:u,zelle:c,raum:g,wege:(A,M,x)=>{let y=new Float32Array(h*u).fill(1/0),C=k(A,M,x);if(C<0)return y;y[C]=0;let P=[[C]];for(let N=0;N<P.length;N+=1)for(let B of P[N]||[]){if(Math.floor(y[B]*2)!==N)continue;let j=B%h;for(let F=-1;F<=1;F+=1)for(let q=-1;q<=1;q+=1){if(!q&&!F||j+q<0||j+q>=h)continue;let G=B+F*h+q;if(G<0||G>=_.length||_[G]||q&&F&&(_[B+q]||_[B+F*h]))continue;let se=y[B]+(q&&F?Math.SQRT2:1);if(se>=y[G]-1e-4)continue;y[G]=se;let he=Math.floor(se*2);(P[he]||(P[he]=[])).push(G)}}for(let N=0;N<y.length;N+=1)y[N]*=c;return y},start:k,bei:(A,M,x)=>{let y=S(A,M);if(y<0)return-1;if(g[y]===x+1)return v[y];for(let C of[y-1,y+1,y-h,y+h,y-h-1,y-h+1,y+h-1,y+h+1])if(g[C]===x+1)return v[C];return-1}}}var ph="http://www.w3.org/2000/svg",ww={sonne:"M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4",waerme:"M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0zM12 9v7",geraete:"M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM8 7.5h3",warnung:"M12 4l9 16H3zM12 10v4M12 17v.5",wasser:"M12 3.5C9 7.5 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15 7.5 12 3.5zM9.5 15a2.5 2.5 0 0 0 2 2.3",feuer:"M12 3c1 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1 2 1.5 2C10.5 8.5 10.5 6 12 3z",strom:"M13 3L5 13.5h6L10.5 21 19 10.5h-6z",wolke:"M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 11.5 3.3 3.3 0 0 0 7 18z",regen:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM8.5 17l-1 3M12.5 17l-1 3M16.5 17l-1 3",schnee:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM8 18v.01M12 18v.01M16 18v.01M10 21v.01M14 21v.01",blitz:"M7 14h10a3.5 3.5 0 0 0 .4-6.98A5.3 5.3 0 0 0 7.2 8.3 2.9 2.9 0 0 0 7 14zM12.5 14.5L10 18h3l-1.5 3.5",nebel:"M4 8h13M7 12h13M4 16h13M9 20h8",mond:"M19.5 14.5A8 8 0 0 1 9.5 4.5 8 8 0 1 0 19.5 14.5z",teils:"M8 19h9a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 8.2 13 3 3 0 0 0 8 19zM5.3 12.3a4 4 0 0 1 6-4.6M8.5 3v1.5M3 8.5h1.5M4.6 4.6l1 1M12.5 4.6l-1 1",wind:"M3 9h11a2.5 2.5 0 1 0-2.4-3.2M3 13h15.5a2.5 2.5 0 1 1-2.4 3.2M3 17h8",spiel:"M8 5l11 7-11 7z",plan:"M4 4h16v16H4zM4 13h6M13 13h7M13 4v5M13 13v7",vor:"M6 5l9 7-9 7zM18 5v14",zurueck:"M18 5l-9 7 9 7zM6 5v14",halt:"M8 5v14M16 5v14"};function fp(s,e,t){let n=document.createElementNS(ph,"svg");n.setAttribute("viewBox",s),n.setAttribute("class",t),n.setAttribute("aria-hidden","true");let i=document.createElementNS(ph,"path");return i.setAttribute("d",e),n.append(i),n}var pt=s=>fp("0 0 24 24",ww[s],"zeichen");function dp(s,e,t){let n=fp("0 0 28 28","M14 3L24 11V25H4V11Z","hauszeichen"),i=(h,u)=>{let f=document.createElementNS(ph,"path");f.setAttribute("d",h),u&&f.setAttribute("class",u),n.append(f)};if(t===null)return i("M11.5 25V17.5H16.5V25"),n;let r=e?25-14*(e/(s+e+.4)):25,o=s>1?11+(r-11)*(.4/(s-.6)):r,a=(h,u)=>`M4 ${h.toFixed(1)}H24V${u.toFixed(1)}H4Z`,l=(r-o)/Math.max(1,s-1),c=(25-r)/Math.max(1,e);return i(t===0?`M14 3L24 11V${o.toFixed(1)}H4V11Z`:t<s?a(o+(t-1)*l,o+t*l):a(r+(t-s)*c,r+(t-s+1)*c),"voll"),e&&i(`M1 ${r.toFixed(1)}H27`),n}var pp=new Set(["unavailable","unknown"]),Mw=new Set(["on","open","opening","heat","heating","preheating"]),Sw=new Set(["off","closed","closing","idle"]);function Aw(s,e){var i,r;let t=(r=(i=s==null?void 0:s.states)==null?void 0:i[e])==null?void 0:r.state;if(t===void 0||pp.has(t))return null;if(Mw.has(t))return!0;if(Sw.has(t))return!1;let n=t===""?NaN:Number(t);return Number.isFinite(n)?n>0:null}function ji(s,{entity:e,heizt:t}){var c,h;let n=e?(c=s==null?void 0:s.states)==null?void 0:c[e]:null,i=(n==null?void 0:n.attributes)||{},r=e?st(s,e,"current_temperature"):null,o=e?(h=st(s,e,"temperature"))!=null?h:st(s,e,(n==null?void 0:n.state)==="cool"?"target_temp_high":"target_temp_low"):null,a=t?Aw(s,t):null;return{ist:r,soll:o,tut:(()=>{var u;return e&&!n||!e&&!((u=s==null?void 0:s.states)!=null&&u[t])?"fehlt":n&&pp.has(n.state)?"weg":a!==null?a?i.hvac_action==="cooling"||(n==null?void 0:n.state)==="cool"?"kuehlt":"heizt":(n==null?void 0:n.state)==="off"?"aus":"pause":e?["heating","preheating"].includes(i.hvac_action)?"heizt":i.hvac_action==="cooling"?"kuehlt":n.state==="off"||i.hvac_action==="off"?"aus":i.hvac_action?"pause":"offen":"weg"})()}}var mp={heizt:"heizt",kuehlt:"k\xFChlt",pause:"Pause",aus:"aus",offen:"meldet nicht, ob sie heizt",weg:"nicht erreichbar",fehlt:"gibt es in Home Assistant nicht"},Hr={heizt:[236,122,38],kuehlt:[56,140,214],pause:[96,104,114],aus:[66,71,79],offen:[125,130,138]},gp=[[0,Hr.pause],[.5,Hr.pause],[.5,Hr.heizt],[1,Hr.heizt]],Ew=["heizt","kuehlt","pause","offen","aus","weg","fehlt"],Ia=s=>Ew.find(e=>s.some(t=>t.tut===e))||"weg",_p=s=>Hr[s]||null;function xp({ist:s,soll:e,tut:t}){if(t==="weg")return"\u2013";if(t==="fehlt")return"fehlt";let n=s===null?"":zt(s);return t==="aus"?n?`${n} aus`:"aus":e!==null?n?`${n} \u2192 ${zt(e)}`:`\u2192 ${zt(e)}`:n||mp[t==="offen"?"pause":t]}var za=({ist:s,soll:e,tut:t})=>[s!==null&&zt(s),e!==null&&t!=="aus"&&`Soll ${zt(e)}`,mp[t]].filter(Boolean).join(", ");function bp(s){let e=o=>s.filter(a=>a.tut===o).map(a=>a.name),t=e("heizt"),n=e("kuehlt"),i=o=>o.length>3?`${o.length} von ${s.length} R\xE4umen`:o.join(", ");return[t.length&&`Heizt: ${i(t)}`,n.length&&`K\xFChlt: ${i(n)}`].filter(Boolean).join(" | ")||(s.some(o=>["pause","aus"].includes(o.tut))?"Gerade heizt kein Raum":"Keine Meldung, ob geheizt wird")}var Sp=[[0,[49,84,178]],[.25,[56,163,214]],[.5,[82,184,112]],[.75,[245,196,66]],[1,[217,68,54]]],Tw=[[0,[214,110,50]],[.15,[240,190,80]],[.3,[98,186,110]],[.7,[82,180,130]],[.85,[64,150,214]],[1,[52,74,170]]],Vr={temperatur:{name:"Temperatur",stufen:Sp,text:zt,ende:s=>`${s}\xB0`,hoch:"W\xE4rmster",tief:"K\xE4ltester",titel:"Temperaturf\xFChler",klima:"current_temperature",passt:s=>s.device_class==="temperature"||/^°[CF]$/.test(s.unit_of_measurement||""),feld:"punkte"},feuchte:{name:"Luftfeuchte",stufen:Tw,text:Ur,ende:s=>`${s} %`,hoch:"Feuchtester",tief:"Trockenster",titel:"Feuchtef\xFChler",klima:"current_humidity",passt:s=>s.device_class==="humidity",feld:"feuchte"},co2:{name:"CO\u2082",stufen:null,text:$i,ende:s=>`${s}`,hoch:"H\xF6chster",tief:"Niedrigster",titel:"CO\u2082-F\xFChler",klima:"",passt:s=>s.device_class==="carbon_dioxide",feld:"co2"},heizung:{name:"Heizen",stufen:gp,ende:s=>s,titel:"Heizung",klima:"hvac_modes",passt:()=>!1,feld:"heizung"}},[yp,vp,wp]=[[82,180,110],[240,180,50],[214,60,48]],La=400;function Rw({warnung:s,alarm:e}){let t=Math.round((e+(e-La)/3)/100)*100,n=i=>(i-La)/(t-La);return{min:La,max:t,stufen:[[0,yp],[n(s),yp],[n(s),vp],[n(e),vp],[n(e),wp],[1,wp]]}}var Ut=64,Mp=[125,130,138];function Cw(s,e=Sp){let t=Math.max(0,Math.min(1,s));for(let n=1;n<e.length;n+=1){let[i,r]=e[n-1],[o,a]=e[n];if(t<=o)return r.map((l,c)=>Math.round(l+(a[c]-l)*(t-i)/(o-i)))}return e[e.length-1][1]}var Ap=s=>1/(s+.35);function Pw(s,e,t){let n=0,i=0;for(let r of s){let o=Ap((e-r.x)**2+(t-r.z)**2);n+=o,i+=o*r.v}return i/n}function Yi(s){let e=[],[t,n,i,r,o,a]=Array.from({length:6},()=>new I);if(s.updateWorldMatrix(!0,!0),s.traverse(p=>{if(!p.isMesh)return;let m=p.geometry.attributes.position,v=p.geometry.index,b=v?v.count:m.count;for(let S=0;S+2<b;S+=3)if([t,n,i].forEach((k,T)=>k.fromBufferAttribute(m,v?v.getX(S+T):S+T).applyMatrix4(p.matrixWorld)),a.crossVectors(r.subVectors(n,t),o.subVectors(i,t)).normalize(),a.y>.9)for(let k of[t,n,i])e.push(k.x,k.y+.03,k.z)}),!e.length)return null;let[l,c,h,u]=[1/0,-1/0,1/0,-1/0];for(let p=0;p<e.length;p+=3)l=Math.min(l,e[p]),c=Math.max(c,e[p]),h=Math.min(h,e[p+2]),u=Math.max(u,e[p+2]);let[f,d]=[c-l||1,u-h||1],g=[];for(let p=0;p<e.length;p+=3)g.push((e[p]-l)/f,(e[p+2]-h)/d);let _=new dt;return _.setAttribute("position",new Pt(e,3)),_.setAttribute("uv",new Pt(g,2)),{geo:_,pos:e,x0:l,z0:h,bx:f,bz:d}}var Na=class{constructor(e){this._b=e,this._w=e.config.waerme,this._netze=[],this._raeume=[],this._knopf=dn("waerme",pt("waerme"),"W\xE4rme",()=>e.setzeModus(e.modus==="waerme"?"normal":"waerme")),this._fuehler=ye("fuehler","",()=>e.blatt.oeffne("fuehler")),this._legende=D("div","legende");let t=D("div","skala"),n=D("div","balken");this._skala={von:D("span"),balken:n,bis:D("span")},t.append(this._skala.von,n,this._skala.bis),this._text=D("div"),this._wahl=D("div","wahl"),this._wahl.append(...Object.entries(Vr).map(([i,r])=>{let o=ye("",r.name,()=>this._waehle(i));return o.dataset.groesse=i,o})),this._gewaehlt="temperatur",this._co2=Rw(this._w.co2),this._legende.append(t,this._text);for(let i of[this._knopf,this._fuehler,this._legende,this._wahl])i.hidden=!0;e.leiste.append(this._knopf),e.unten.append(this._legende,this._wahl,this._fuehler),e.blatt.melde("fuehler",()=>this._seite())}ids(){return Object.values(this._w.etagen).flat().flatMap(e=>[...In(e).map(t=>t.entity),...ri(e)])}_waehle(e){this._gewaehlt=e,this._b.setzeModus("waerme")}_stelleEin(){let e=Object.keys(Vr).filter(n=>this._raeume.some(i=>i[Vr[n].feld].length)),t=e.includes(this._gewaehlt)?this._gewaehlt:e[0]||"temperatur";for(let n of this._wahl.children)n.hidden=!e.includes(n.dataset.groesse);if(this._wahl.classList.toggle("alle",e.length>2),this._wahl.classList.toggle("vier",e.length>3),this._wahl.hidden=e.length<2||!this._b.waermeAktiv(),this._b.lage.groesse=t,t!==this._art){this._art=t,this._grenzen={temperatur:this._w,feuchte:this._w.feuchte,co2:this._co2,heizung:{min:"Pause",max:"heizt"}}[t],this._g=t==="co2"?{...Vr.co2,stufen:this._co2.stufen}:Vr[t],this._skala.balken.style.background=`linear-gradient(90deg, ${this._g.stufen.map(([n,i])=>`rgb(${i.join(",")}) ${n*100}%`).join(", ")})`,this._skala.von.textContent=this._g.ende(this._grenzen.min),this._skala.bis.textContent=this._g.ende(this._grenzen.max);for(let n of this._wahl.children)n.setAttribute("aria-pressed",String(n.dataset.groesse===t));this._sig=null}}_mitOrt(e,t){if(t.x!==void 0)return t;let n=this._b.config.symbole.find(r=>r.entity===(t.entity||t.heizt)&&r.etage===this._etage),i=n&&this._modell.ort(n)||e.punkte.find(r=>r.x!==void 0)||this._modell.objekt(e.boden)&&Xs(this._modell.objekt(e.boden),this._modell.mitte(e.boden));return i?{...t,x:i.x,z:i.z}:null}verbinde(e,t){this._modell=e,this._etage=t,this._raeume=(this._w.etagen[t]||[]).map(n=>({...n,...Object.fromEntries(["punkte","feuchte","co2","heizung"].map(i=>[i,(n[i]||[]).map(r=>this._mitOrt(n,r)).filter(Boolean)]))})),this._stelleEin(),this._netze=null}aktualisiere(e){var n;this._hass=e;let t=this._b.waermeAktiv();if(this._knopf.hidden=!$s(this._raeume),this._knopf.setAttribute("aria-pressed",String(t)),this._fuehler.hidden=!t,this._legende.hidden=!t,!t){if(this._wahl.hidden=!0,this._b.schilder.setze("waerme",this._zuviel()),this._b.blatt.zeigt("fuehler")&&this._b.blatt.schliesse(),(n=this._netze)!=null&&n.some(i=>i.netz.visible)){for(let i of this._netze)i.netz.visible=!1;this._b.viewer.zeichne()}return}this._stelleEin(),this._male(),this._schilder(),this._b.blatt.aktualisiere()}_baue(){this._netze=[];for(let t of this._raeume){let n=this._modell.objekt(t.boden),i=n&&Yi(n);if(!i)continue;let r=D("canvas");r.width=Ut,r.height=Ut;let o=new Fs(r);o.flipY=!1,o.colorSpace=Mt;let a=new Ze(i.geo,new wt({map:o,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1,side:ht}));a.renderOrder=4,a.raycast=()=>{},this._modell.gruppe.add(a),this._netze.push({raum:t,netz:a,textur:o,cv:r,...i})}let e=this._plan=this._netze.length?up(this._modell.geschlossen(()=>kn(this._modell.netze)),this._netze.map(t=>t.pos)):null;this._wege={},this._netze.forEach((t,n)=>{t.zellen=new Int32Array(Ut*Ut);for(let i=0;i<Ut;i+=1)for(let r=0;r<Ut;r+=1)t.zellen[i*Ut+r]=e.bei(t.x0+t.bx*(r+.5)/Ut,t.z0+t.bz*(i+.5)/Ut,n)})}_male(){var c,h,u;if(this._netze||(this._baue(),this._sig=null),this._art==="heizung"){this._maleHeizung();return}let e=this._g,t=f=>st(this._hass,f.entity,f.attribute),n=(u=(c=this._wege)[h=this._art])!=null?u:c[h]=this._netze.flatMap((f,d)=>f.raum[e.feld].map(g=>({p:g,wege:this._plan.wege(g.x,g.z,d)}))),i=n.map(f=>({wege:f.wege,v:t(f.p)})).filter(f=>f.v!==null),r=n.map(f=>`${f.p.entity}:${t(f.p)}`).join("|"),o=[];for(let f of this._netze){let d=f.raum[e.feld].map(g=>({...g,v:t(g)})).filter(g=>g.v!==null);d.length&&o.push([f.raum.name,d.reduce((g,_)=>g+_.v,0)/d.length]),f.netz.visible=!0,r!==this._sig&&this._faerbe(f,d,i)}this._sig=r,o.sort((f,d)=>d[1]-f[1]);let a=o[0],l=o[o.length-1];this._text.textContent=a?o.length===1?`${a[0]} ${e.text(a[1])}`:`${e.hoch}: ${a[0]} ${e.text(a[1])} | ${e.tief}: ${l[0]} ${e.text(l[1])}`:"Keine Messwerte",this._b.viewer.zeichne()}_maleHeizung(){let e=this._netze.map(n=>({name:n.raum.name,kreise:n.raum.heizung.length,tut:Ia(n.raum.heizung.map(i=>ji(this._hass,i)))})),t=e.map(n=>n.tut).join();this._netze.forEach((n,i)=>{if(n.netz.visible=e[i].kreise>0,t===this._sig||!n.netz.visible)return;let r=_p(e[i].tut),o=n.cv.getContext("2d");o.fillStyle=`rgb(${(r||Mp).join(",")})`,o.fillRect(0,0,Ut,Ut),n.netz.material.opacity=r?.9:.55,n.textur.needsUpdate=!0}),this._sig=t,this._text.textContent=bp(e.filter(n=>n.kreise)),this._b.viewer.zeichne()}_faerbe(e,t,n){let i=e.cv.getContext("2d").createImageData(Ut,Ut),r=!1;for(let o=0;o<Ut;o+=1)for(let a=0;a<Ut;a+=1){let l=e.zellen[o*Ut+a],c=0,h=0;if(l>=0)for(let f of n){let d=Ap(f.wege[l]**2);c+=d,h+=d*f.v}let u=c>0?h/c:t.length?Pw(t,e.x0+e.bx*(a+.5)/Ut,e.z0+e.bz*(o+.5)/Ut):null;u!==null&&(r=!0),i.data.set([...u===null?Mp:Cw((u-this._grenzen.min)/(this._grenzen.max-this._grenzen.min),this._g.stufen),255],(o*Ut+a)*4)}e.cv.getContext("2d").putImageData(i,0,0),e.netz.material.opacity=r?.9:.55,e.textur.needsUpdate=!0}_schwelle(e){return e>this._w.co2.alarm?" schlecht":e>this._w.co2.warnung?" maessig":""}_zuviel(){return this._b.modus==="strom"?[]:this._raeume.flatMap(e=>e.co2.map((t,n)=>({r:e,p:t,i:n,v:st(this._hass,t.entity,t.attribute)}))).filter(e=>e.v!==null&&this._schwelle(e.v)).map(({r:e,p:t,i:n,v:i})=>({id:`${this._etage}|zuviel|${t.entity}|${n}`,p:new I(t.x,this._w.hoehe,t.z),text:`CO\u2082 ${$i(i)}`,klasse:`grad${this._schwelle(i)}`,titel:`${e.name}: CO\u2082 ${$i(i)}, \xFCber der Schwelle`,rang:1,tippen:()=>this._b.info(t.entity),halten:()=>this._b.info(t.entity)}))}_heizschilder(){let e=this._raeume.flatMap(n=>n.heizung.map(i=>({r:n,h:i,s:ji(this._hass,i)}))),t=e.filter(({s:n})=>!["weg","fehlt"].includes(n.tut)).length;this._b.schilder.setze("waerme",e.map(({r:n,h:i,s:r},o)=>{let a=i.entity||i.heizt,l=()=>r.tut==="fehlt"?this._b.blatt.oeffne("fuehler"):this._b.info(a);return{id:`${this._etage}|heizung|${a}|${o}`,p:new I(i.x,this._w.hoehe,i.z),text:xp(r),klasse:`grad ${r.tut}`,titel:`${n.name}: ${za(r)}`,tippen:l,halten:l}})),this._fuehler.replaceChildren(D("span","lang",`${t} von ${e.length} erreichbar`),D("span","kurz",`${t}/${e.length}`))}_schilder(){var r;if(this._art==="heizung"){this._heizschilder();return}let e=((r=this._hass)==null?void 0:r.states)||{},t=0,n=this._g,i=this._raeume.flatMap(o=>o[n.feld].map(a=>({r:o,p:a})));this._b.schilder.setze("waerme",i.map(({r:o,p:a},l)=>{let c=st(this._hass,a.entity,a.attribute),h=!!e[a.entity];return c!==null&&(t+=1),{id:`${this._etage}|${this._art}|${a.entity}|${l}`,p:new I(a.x,this._w.hoehe,a.z),text:c!==null?n.text(c):h?"\u2013":"fehlt",klasse:`grad${c!==null?this._art==="co2"?this._schwelle(c):"":h?" weg":" fehlt"}`,titel:`${o.name}, ${je(this._hass,a)}: ${c!==null?n.text(c):h?"nicht erreichbar":"gibt es in Home Assistant nicht"}`,tippen:()=>h?this._b.info(a.entity):this._b.blatt.oeffne("fuehler"),halten:()=>h&&this._b.info(a.entity)}})),this._fuehler.replaceChildren(D("span","lang",`${t} von ${i.length} F\xFChlern`),D("span","kurz",`F\xFChler ${t}/${i.length}`))}_freie(){var r,o,a,l,c;let e=this._hass||{},t=this._g.feld==="heizung",n=new Set(Object.values(this._w.etagen).flat().flatMap(h=>t?ri(h):In(h).map(u=>u.entity))),i=[];for(let[h,u]of Object.entries(e.states||{})){if(n.has(h))continue;let f=u.attributes||{},d=h.startsWith("climate.")&&f[this._g.klima]!==void 0&&f[this._g.klima]!==null;if(!d&&!(h.startsWith("sensor.")&&this._g.passt(f)))continue;let g=(r=e.entities)==null?void 0:r[h];if(g!=null&&g.hidden)continue;let _=((c=(l=e.areas)==null?void 0:l[(g==null?void 0:g.area_id)||((a=(o=e.devices)==null?void 0:o[g==null?void 0:g.device_id])==null?void 0:a.area_id)])==null?void 0:c.name)||"";i.push({id:h,name:je(e,{entity:h}),wert:d&&!t?f[this._g.klima]:u.state,bereich:String(_)})}return i.sort((h,u)=>h.bereich.localeCompare(u.bereich,"de")||h.name.localeCompare(u.name,"de"))}_seite(){var r;let e=((r=this._hass)==null?void 0:r.states)||{},t=[],n=this._g;for(let[o,a]of Object.entries(this._w.etagen)){let l=a.flatMap(c=>(c[n.feld]||[]).map(h=>{if(n.feld==="heizung"){let f=h.entity||h.heizt;return Ge(c.name,za(ji(this._hass,h)),e[f]?()=>this._b.info(f):null)}let u=st(this._hass,h.entity,h.attribute);return Ge(`${c.name}: ${je(this._hass,h)}`,u!==null?n.text(u):e[h.entity]?"nicht erreichbar":"gibt es in HA nicht",e[h.entity]?()=>this._b.info(h.entity):null)}));l.length&&t.push(D("h3","",this._b.etagenName(o)),...l)}let i=this._freie();t.push(D("h3","",`Noch keinem Raum zugeordnet (${i.length})`));for(let o of i){let a=o.wert===""?NaN:Number(o.wert);t.push(Ge(o.name+(o.bereich?`, ${o.bereich}`:""),n.feld==="heizung"?za(ji(this._hass,{entity:o.id})):Number.isFinite(a)?n.text(a):String(o.wert),()=>this._b.info(o.id)))}return t.push(this._b.kopierKnopf("Liste kopieren",()=>this._liste(i))),{titel:n.titel,unter:"Zuordnung zu den R\xE4umen",inhalt:t}}_liste(e){var i;let t=((i=this._hass)==null?void 0:i.states)||{},n=(...r)=>r.map(o=>String(o!=null?o:"").replace(/[;\n]/g," ")).join(";");return["entity;name;wert;bereich",...Object.values(this._w.etagen).flat().flatMap(r=>(r[this._g.feld]||[]).map(o=>o.entity?o:{...o,entity:o.heizt}).filter(o=>t[o.entity]).map(o=>{var a;return n(o.entity,je(this._hass,o),(a=st(this._hass,o.entity,o.attribute))!=null?a:t[o.entity].state,r.name)})),...e.map(r=>n(r.id,r.name,r.wert,r.bereich))].join(`
`)}loese(){for(let e of[this._knopf,this._fuehler,this._legende,this._wahl])e.remove()}};var kw=["motion","occupancy","presence"],Iw=3e5,zw=15e3,Lw=.4,Nw=1,Dw=(s,e,t)=>s?1:e?Math.max(0,.7*(1-(t-e)/Iw)):0;function mh(s,e,t){for(let n=0;n<=Nw;n+=.1)for(let i=0;i<16;i+=1){let r=e+n*Math.cos(i*Math.PI/8),o=t+n*Math.sin(i*Math.PI/8),a=s.nummer(r,o);if(a)return{nr:a,x:r,z:o}}return null}var gh=(s,e,t)=>{var n;return((n=mh(s,e,t))==null?void 0:n.nr)||0},Da=class{constructor(e){this._b=e;let t=e.config;this._melder=t.symbole.filter(n=>n.entity.startsWith("binary_sensor.")),this._zuletzt=new Map,this._an=new Set,this._flaechen=[]}ids(){return this._melder.map(e=>e.entity)}verbinde(e,t){clearTimeout(this._uhr),this._flaechen=[],this._boeden=Ai(this._b.config),this._modell=e,this._etage=t}_flaeche(e){var l;let t=this._flaechen.find(c=>c.s===e);if(t)return t;t={s:e,netz:null},this._flaechen.push(t);let n=this._modell.ort(e),i=this._boeden.map(c=>this._modell.objekt(c)).filter(Boolean),r=n&&i.length?oi(i.map(c=>Hn(c).dreiecke)):null,o=r?gh(r,n.x,n.z):0,a=o?Yi(i[o-1]):null;return a?(t.boden=i[o-1].userData.name||i[o-1].name,t.netz=(l=this._flaechen.find(c=>c!==t&&c.boden===t.boden))==null?void 0:l.netz,t.netz?(a.geo.dispose(),t):(t.netz=new Ze(a.geo,new wt({color:"#29b6f6",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,side:ht})),t.netz.renderOrder=3,t.netz.raycast=()=>{},t.netz.visible=!1,this._modell.gruppe.add(t.netz),t)):t}aktualisiere(e){this._hass=e;let t=Date.now(),n=this._melder.filter(i=>{var r,o,a;return kw.includes((a=(o=(r=e==null?void 0:e.states)==null?void 0:r[i.entity])==null?void 0:o.attributes)==null?void 0:a.device_class)});for(let{entity:i}of n){let r=e.states[i].state==="on";(r||this._an.has(i))&&this._zuletzt.set(i,t),r?this._an.add(i):this._an.delete(i)}this._male(n.filter(i=>i.etage===this._etage),t)}_male(e,t){clearTimeout(this._uhr);let n=this._etage!==this._b.config.uebersicht&&!this._b.waermeAktiv(),i=!1,r=!1,o=new Map;for(let a of e){let l=Dw(this._an.has(a.entity),this._zuletzt.get(a.entity),t);if(l>0&&!this._an.has(a.entity)&&(r=!0),!l&&!this._flaechen.some(h=>h.s===a))continue;let{netz:c}=this._flaeche(a);c&&o.set(c,Math.max(l,o.get(c)||0))}for(let[a,l]of o){let c=n?Lw*l:0;a.material.opacity!==c&&(a.material.opacity=c,a.visible=c>0,i=!0)}r&&(this._uhr=setTimeout(()=>this._male(e,Date.now()),zw)),i&&this._b.viewer.zeichne()}loese(){clearTimeout(this._uhr),this._flaechen=[]}};var Ua=24,Uw=96,[Ep,_h]=[240,44],Ow="http://www.w3.org/2000/svg",Tp=(s,e)=>{let t=document.createElementNS(Ow,s);for(let[n,i]of Object.entries(e))t.setAttribute(n,i);return t},Fw=s=>{let e=s==null||s===""?NaN:Number(s);return Number.isFinite(e)?e:null};function Bw(s,e,t,n,i=Uw){let r=(s||[]).map(c=>{var h,u;return{t:Number((h=c.lu)!=null?h:c.lc),v:Fw(e?(u=c.a)==null?void 0:u[e]:c.s)}}).filter(c=>Number.isFinite(c.t)),o=Array(i).fill(0),a=Array(i).fill(0),l=(n-t)/i;return r.forEach((c,h)=>{var d,g;if(c.v===null)return;let u=Math.max(t,c.t),f=Math.min(n,(g=(d=r[h+1])==null?void 0:d.t)!=null?g:n);for(let _=Math.max(0,Math.floor((u-t)/l));_<i&&u<f;_+=1){let p=Math.min(f,t+(_+1)*l);p>u&&(o[_]+=c.v*(p-u),a[_]+=p-u,u=p)}}),o.map((c,h)=>a[h]>0?c/a[h]:null)}var Hw=s=>(s[0]||[]).map((e,t)=>{let n=s.map(i=>i[t]).filter(i=>i!==null);return n.length?n.reduce((i,r)=>i+r,0)/n.length:null});async function Rp(s,e,t=Date.now()){let n=t/1e3,i=n-Ua*3600,r=e.flat(),o=r.some(l=>l.attribute),a=await s.callWS({type:"history/history_during_period",start_time:new Date(i*1e3).toISOString(),end_time:new Date(t).toISOString(),entity_ids:[...new Set(r.map(l=>l.entity))],minimal_response:!o,no_attributes:!o,significant_changes_only:!1});return e.map(l=>Hw(l.map(c=>Bw(a==null?void 0:a[c.entity],c.attribute,i,n))))}function Cp(s,{name:e,text:t,spanne:n,farbe:i,fn:r}){let o=s.filter(v=>v!==null);if(o.length<2)return null;let[a,l]=[Math.min(...o),Math.max(...o)],c=(a+l)/2,h=Math.max(l-a,n)/2,u=v=>(v+.5)*Ep/s.length,f=v=>_h-3-(v-c+h)/(2*h)*(_h-6),d="",g=!1;s.forEach((v,b)=>{if(v===null){g=!1;return}d+=`${g?"L":"M"}${u(b).toFixed(1)} ${f(v).toFixed(1)}`,g=!0});let _=D("button","verlauf");_.type="button",_.addEventListener("click",r),_.setAttribute("aria-label",`${e}, letzte ${Ua} Stunden: ${t(a)} bis ${t(l)}`);let p=Tp("svg",{viewBox:`0 0 ${Ep} ${_h}`,preserveAspectRatio:"none","aria-hidden":"true"});p.append(Tp("path",{d,stroke:i,"vector-effect":"non-scaling-stroke"}));let m=D("span","verlaufskopf");return m.append(D("span","",e),D("small","",`${t(a)} bis ${t(l)}`)),_.append(m,p),_}var Oa={pause:1,zurueck:16,vor:32,start:16384},Pp=24,xh=s=>s.startsWith("media_player."),Ba=s=>{var e;return["playing","buffering"].includes(s==null?void 0:s.state)||(s==null?void 0:s.state)==="on"&&((e=s.attributes)==null?void 0:e.device_class)==="tv"};function kp(s){let e=(s==null?void 0:s.attributes)||{},t=r=>typeof r=="string"?r.trim():"",n=t(e.media_title),i=t(e.media_artist)||t(e.media_series_title);return{titel:n||t(e.media_channel)||t(e.app_name)||t(e.source),wer:n?i:""}}function Vw(s,e){return e.filter(n=>{var i;return Ba((i=s==null?void 0:s.states)==null?void 0:i[n])}).map(n=>({id:n,...kp(s.states[n])})).sort((n,i)=>!!i.wer-!!n.wer||!!i.titel-!!n.titel)[0]||null}function Ip(s,e,t){var d;let n=e.states[t],i=je(e,{entity:t}),r=Ba(n),o=Number((d=n.attributes)==null?void 0:d.supported_features)||0,{titel:a,wer:l}=kp(n),c=D("div","zeile rollo"),h=ye("dazu",void 0,()=>s.info(t)),u=r?[a||"l\xE4uft",l].filter(Boolean).join(", "):n.state==="paused"?[a,"Pause"].filter(Boolean).join(", "):n.state==="unavailable"?"nicht erreichbar":"aus";h.append(D("span","",i),D("small","",u)),c.append(h);let f=(g,_,p)=>{let m=ye("klein taste",void 0,()=>s.rufe(`${i}: ${_}`,[{bereich:"media_player",dienst:p,daten:{entity_id:t}}]));m.append(pt(g)),m.setAttribute("aria-label",`${i} ${_}`),c.append(m)};return r&&o&Oa.zurueck&&f("zurueck","Zur\xFCck","media_previous_track"),r&&o&Oa.pause?f("halt","Pause","media_pause"):!r&&n.state!=="unavailable"&&o&Oa.start&&f("spiel","Start","media_play"),r&&o&Oa.vor&&f("vor","Weiter","media_next_track"),c}var Fa=class{constructor(e){this._b=e,this._hier=[]}ids(){return this._hier.flatMap(e=>e.player)}verbinde(e,t){let n=this._b.config;if(this._hier=[],t===n.uebersicht)return;let i=new Set(n.symbole.map(r=>r.entity));for(let r of Gr(Ws(n))){let o=r.dazu.filter(c=>xh(c)&&!i.has(c)),a=o.length&&e.objekt(r.boden);if(!a)continue;let l=Xs(a,e.mitte(r.boden));this._hier.push({r,player:o,p:new I(l.x,1.2,l.z)})}}aktualisiere(e){if(!this._hier.length){this._b.schilder.setze("musik",[]);return}let t=["normal","geraete"].includes(this._b.modus);this._b.schilder.setze("musik",t?this._hier.flatMap(({r:n,player:i,p:r})=>{let o=Vw(e,i);if(!o)return[];let a=o.titel||"l\xE4uft",l=()=>{var c,h;(h=(c=this._b.lage).oeffneRaum)!=null&&h.call(c,n.boden)||this._b.info(o.id)};return[{id:`${n.boden}|musik`,p:r,klasse:"musik",text:`\u266A ${a.length>Pp?`${a.slice(0,Pp-1).trimEnd()}\u2026`:a}`,titel:`${n.name}: ${[a,o.wer].filter(Boolean).join(", ")}`,ganz:!0,tippen:l,halten:()=>this._b.info(o.id)}]}):[])}loese(){this._hier=[]}};var Gw=.15,Ww=5*6e4,$w=[{feld:"punkte",name:"Temperatur",text:zt,spanne:2,farbe:"#d9682b"},{feld:"feuchte",name:"Luftfeuchte",text:Ur,spanne:10,farbe:"#2f86c9"},{feld:"co2",name:"CO\u2082",text:$i,spanne:200,farbe:"#4d9a57"}],zp=s=>{let e=s.replace(/^.*(boden|floor)[_ -]?/i,"").replace(/[_-]+/g," ").trim()||s;return e[0].toUpperCase()+e.slice(1)};function Gr(s){var t,n,i,r,o,a;let e=new Map;for(let l of Object.values(((t=s.waerme)==null?void 0:t.etagen)||{}).flat())e.set(l.boden,{boden:l.boden,name:l.name,punkte:l.punkte,feuchte:l.feuchte,co2:l.co2,heizung:l.heizung||[],dazu:[]});for(let l of s.licht.raeume)e.has(l)||e.set(l,{boden:l,name:zp(l),punkte:[],feuchte:[],co2:[],heizung:[],dazu:[]});for(let l of s.raeume)e.set(l.boden,{boden:l.boden,punkte:((n=e.get(l.boden))==null?void 0:n.punkte)||[],feuchte:((i=e.get(l.boden))==null?void 0:i.feuchte)||[],co2:((r=e.get(l.boden))==null?void 0:r.co2)||[],heizung:((o=e.get(l.boden))==null?void 0:o.heizung)||[],name:l.name||((a=e.get(l.boden))==null?void 0:a.name)||zp(l.boden),dazu:l.geraete});return[...e.values()]}var Ha=class{constructor(e){this._b=e,this._stelle(),this._verlauf=new Map,e.lage.oeffneRaum=t=>{if(!this._modell)return!1;this._lies();let n=this._karte&&this._hier.find(i=>i.r.boden===t);return n&&this._oeffne(n,this._b.viewer.projiziere(this._modell.mitte(t)).x),!!n},e.blatt.melde("raum",t=>this._seite(t),{beimSchliessen:()=>{this._faerbe(null),e.schiebe(0)}})}_stelle(){let e=Ws(this._b.config);this._raeume=Gr(e),this._bestand=js(e)}ids(){return[...this._bestand.map(e=>e.entity),...this._raeume.flatMap(e=>[...In(e).map(t=>t.entity),...ri(e)])]}verbinde(e,t){var n;this._stelle(),this._verlauf.clear(),this._modell=e,this._etage=t,this._karte=void 0,this._netz=null,((n=this._b.blatt.offen)==null?void 0:n.art)==="raum"&&this._b.blatt.schliesse()}_lies(){if(this._karte!==void 0)return;let e=this._raeume.map(t=>({r:t,o:this._modell.objekt(t.boden)})).filter(t=>t.o).map(t=>({...t,d:Hn(t.o).dreiecke})).filter(t=>t.d.length);if(this._karte=e.length?oi(e.map(t=>t.d)):null,this._hier=e.map(({r:t,o:n})=>({r:t,o:n,geraete:this._bestand.filter(i=>t.dazu.includes(i.entity))})),!!this._karte)for(let t of this._bestand)for(let n of t.orte){if(n.etage!==null&&n.etage!==this._etage)continue;let i=this._modell.ort(n),r=i&&this._hier[gh(this._karte,i.x,i.z)-1];r&&!r.geraete.includes(t)&&r.geraete.push(t)}}tippe(e,t){var o;if(!this._modell||this._etage===this._b.config.uebersicht)return!1;let n=this._b.viewer.stelle(e,t);if(!n)return!1;this._lies();let i=Math.abs(n.normal.y)<.5?Gw:0,r=this._karte&&this._hier[this._karte.nummer(n.punkt.x+n.normal.x*i,n.punkt.z+n.normal.z*i)-1];return r?(this._oeffne(r,e),!0):(((o=this._b.blatt.offen)==null?void 0:o.art)==="raum"&&this._b.blatt.schliesse(),!1)}_oeffne(e,t){this._b.oeffneNeben("raum",e.r.boden,{x:t});let n=this._b.blatt.zeigt("raum",e.r.boden);this._faerbe(n?e:null),n&&this._holeVerlauf(e.r),n&&this._b.schiebe(this._b.viewer.projiziere(this._modell.mitte(e.r.boden)).y)}_faerbe(e){var n;this._netz&&(this._netz.removeFromParent(),this._netz.geometry.dispose(),this._netz.material.dispose(),this._netz=null);let t=e&&((n=Yi(e.o))==null?void 0:n.geo);t&&(this._netz=new Ze(t,new wt({color:"#0b6fae",transparent:!0,opacity:.4,depthWrite:!1,toneMapped:!1,side:ht})),this._netz.renderOrder=4,this._netz.raycast=()=>{},this._modell.gruppe.add(this._netz)),this._b.viewer.zeichne()}aktualisiere(e){var t;this._hass=e,((t=this._b.blatt.offen)==null?void 0:t.art)==="raum"&&this._b.blatt.aktualisiere()}async _holeVerlauf(e){var r;let t=this._verlauf.get(e.boden),n=$w.filter(o=>e[o.feld].length);if(!n.length||!((r=this._hass)!=null&&r.callWS)||t&&Date.now()-t.zeit<Ww)return;let i={zeit:Date.now(),reihen:(t==null?void 0:t.reihen)||null};this._verlauf.set(e.boden,i);try{let o=await Rp(this._hass,n.map(a=>e[a.feld]));i.reihen=n.map((a,l)=>({k:a,werte:o[l]}))}catch{i.zeit=0,i.fehler=!0}this._modell&&this._b.blatt.zeigt("raum",e.boden)&&this._b.blatt.aktualisiere()}_kurven(e){let t=this._verlauf.get(e.boden),n=((t==null?void 0:t.reihen)||[]).map(({k:i,werte:r})=>Cp(r,{...i,fn:()=>this._b.info(e[i.feld][0].entity)})).filter(Boolean);return n.length?[D("h3","",`Letzte ${Ua} Stunden`),...n]:t!=null&&t.fehler?[D("small","absatz","Verlauf gerade nicht erreichbar")]:[]}_seite(e){var A;let t=(A=this._hier)==null?void 0:A.find(M=>M.r.boden===e);if(!t)return null;let n=this._hass,i=(n==null?void 0:n.states)||{},r=qs(n,t.geraete.filter(M=>i[M.entity])),o=r.filter(M=>M.licht),a=r.filter(M=>!M.licht&&M.rollladen),l=r.filter(M=>!M.licht&&!M.rollladen),c=l.filter(M=>/^(sensor|binary_sensor)\./.test(M.entity)),h=l.filter(M=>xh(M.entity)),u=l.filter(M=>!c.includes(M)&&!h.includes(M)),f=o.filter(M=>i[M.entity].state==="on"),d=(M,x)=>{let y=M.map(C=>st(n,C.entity,C.attribute)).filter(C=>C!==null);return y.length>0&&x(y.reduce((C,P)=>C+P,0)/y.length)},g=[d(t.r.punkte,zt),d(t.r.feuchte,M=>`${Ur(M)} Luftfeuchte`),d(t.r.co2,M=>`${$i(M)} CO\u2082`),{heizt:"heizt gerade",kuehlt:"k\xFChlt gerade"}[Ia(t.r.heizung.map(M=>ji(n,M)))],o.length&&(f.length?`${f.length} von ${o.length} ${o.length===1?"Licht":"Lichtern"} an`:"kein Licht an")].filter(Boolean).join(", ").replace(/^kein/,"Kein"),_=[],m=o.filter(M=>M.schalten&&Dt(n,M.entity).art==="ok").filter(M=>!this._b.config.nachfragen.includes(M.entity)),v=m.filter(M=>hp(i[M.entity])),b=h.length?[D("h3","","Musik und Fernseher"),...h.map(M=>Ip(this._b,n,M.entity))]:[],S=h.some(M=>Ba(i[M.entity]));if(S&&_.push(...b),v.length&&_.push(this._regler(v,i)),o.length&&_.push(D("h3","","Licht"),...o.map(M=>this._zeile(M))),m.length>1){let M=m.filter(y=>i[y.entity].state==="on"),x=!M.length;_.push(ye("breit",x?"Alle Lichter an":"Alle Lichter aus",()=>this._b.schalte((x?m:M).map(y=>y.entity),x,`${t.r.name}: Licht ${x?"an":"aus"}`)))}a.length&&_.push(D("h3","","Rolll\xE4den"),...a.map(M=>this._rollo(M))),S||_.push(...b);let{arbeit:k}=this._b.lage,T=((k==null?void 0:k.imRaum(e))||[]).map(M=>k.zeile(M));return(u.length||T.length)&&_.push(D("h3","","Ger\xE4te"),...T,...u.map(M=>Wr(M.entity)&&(k==null?void 0:k.zeile(M.entity))||this._zeile(M))),c.length&&_.push(D("h3","","Melder und Messwerte"),...c.map(M=>Ge(je(n,M),tn(n,M.entity),()=>this._b.info(M.entity)))),_.push(...this._kurven(t.r)),!_.length&&!In(t.r).length&&_.push(D("small","","Hier ist noch kein Ger\xE4t eingetragen.")),{titel:t.r.name,unter:g||this._b.etagenName(this._etage),inhalt:_}}_zeile(e){let t=this._hass.states[e.entity],{art:n,an:i}=Dt(this._hass,e.entity),r=e.licht?Ys(t):null,o=r!==null?`${r} %`:tn(this._hass,e.entity);return e.schalten?xa(je(this._hass,e),o,{an:i,weg:n!=="ok",info:()=>this._b.info(e.entity),schalten:()=>this._b.fuehreAus({entity:e.entity,name:e.name,tippen:"schalten"},"tippen")}):Ge(je(this._hass,e),o,()=>this._b.info(e.entity))}_regler(e,t){let n=e.map(l=>Ys(t[l.entity])).filter(l=>l!==null),i=n.length?Math.round(n.reduce((l,c)=>l+c,0)/n.length):0,r=D("label","helligkeit"),o=D("b","",i?`${i} %`:"aus"),a=D("input");return a.type="range",a.min="0",a.max="100",a.setAttribute("value",String(i)),a.setAttribute("aria-label","Helligkeit aller Lichter"),r.style.setProperty("--voll",`${i}%`),a.addEventListener("input",()=>{o.textContent=Number(a.value)?`${a.value} %`:"aus",r.style.setProperty("--voll",`${a.value}%`)}),a.addEventListener("change",()=>this._b.schalte(e.map(l=>l.entity),Number(a.value)>0,`Helligkeit ${o.textContent}`,Number(a.value)?{brightness_pct:Number(a.value)}:{})),r.append(D("span","","Helligkeit"),o,a),r}_rollo(e){let t=D("div","zeile rollo"),n=this._hass,i=je(n,e),r=Dt(n,e.entity).art!=="ok";t.append(ye("dazu",void 0,()=>this._b.info(e.entity))),t.firstChild.append(D("span","",i),D("small","",tn(n,e.entity)));for(let[o,a]of[["Auf","open_cover"],["Stopp","stop_cover"],["Zu","close_cover"]]){let l=ye("klein",o,()=>this._b.fahre(e.entity,a,`${i}: ${o}`));l.disabled=r,l.setAttribute("aria-label",`${i} ${o}`),t.append(l)}return t}loese(){this._netz=null,this._modell=null}};var nn={rauch:{klasse:"smoke",kurz:"Rauch",ruhig:"kein Rauch",alarm:"mdi:smoke-detector-alert",icon:"mdi:smoke-detector-variant",knopf:"feuer",zeile:"\u{1F525}"},kohlenmonoxid:{klasse:"carbon_monoxide",kurz:"Kohlenmonoxid",ruhig:"kein Kohlenmonoxid",alarm:"mdi:molecule-co",icon:"mdi:molecule-co",knopf:"warnung",zeile:"\u2620\uFE0F"},gas:{klasse:"gas",kurz:"Gas",ruhig:"kein Gas",alarm:"mdi:alert",icon:"mdi:smoke-detector-variant",knopf:"warnung",zeile:"\u2620\uFE0F"},hitze:{kurz:"Hitze",ruhig:"keine Hitze",alarm:"mdi:fire-alert",icon:"mdi:smoke-detector-variant",knopf:"feuer",zeile:"\u{1F525}"},wasser:{klasse:"moisture",kurz:"Wasser",ruhig:"trocken",alarm:"mdi:water",icon:"mdi:water-check",knopf:"wasser",zeile:"\u{1F4A7}"}},zn=Object.keys(nn),Ks=s=>`${nn[s].kurz} erkannt`,bh=s=>zn.find(e=>nn[e].klasse&&nn[e].klasse===s)||null;var Lp={problem:"Meldet ein Problem",moisture:"Feuchtigkeit erkannt",smoke:"Rauch erkannt",gas:"Gas erkannt",carbon_monoxide:"Kohlenmonoxid erkannt",heat:"\xDCberhitzung erkannt"},Xw=864e5,vh=(s,e)=>{var t,n,i;return String(((i=(n=(t=s.states)==null?void 0:t[e])==null?void 0:n.attributes)==null?void 0:i.friendly_name)||e)},Np=s=>{let e=s!=null&&s.last_changed?new Date(s.last_changed):null;return e&&!Number.isNaN(e.getTime())?e:null},yh=new WeakMap;function Zs(s,e){var r;let t=s==null?void 0:s.entities,n=(r=t==null?void 0:t[e])==null?void 0:r.device_id;if(!n)return[e];if(!yh.has(t)){let o=new Map;for(let a of Object.values(t))a.device_id&&!a.hidden&&o.set(a.device_id,[...o.get(a.device_id)||[],a.entity_id]);yh.set(t,o)}let i=yh.get(t).get(n)||[];return i.includes(e)?i:[e,...i]}var Js=(s,e)=>{var n,i,r;if(e.name)return String(e.name);let t=(r=s==null?void 0:s.devices)==null?void 0:r[(i=(n=s.entities)==null?void 0:n[e.entity])==null?void 0:i.device_id];return String((t==null?void 0:t.name_by_user)||(t==null?void 0:t.name)||vh(s||{},e.entity))},Qs=s=>s.entity?[s.entity]:s.werte||[],Va=(s,e)=>{var t,n,i,r,o;return((t=s.gefahr)==null?void 0:t.art)||((n=s.entity)!=null&&n.startsWith("binary_sensor.")?bh((o=(r=(i=e==null?void 0:e.states)==null?void 0:i[s.entity])==null?void 0:r.attributes)==null?void 0:o.device_class):null)},$r=(s,e)=>{var n,i;let t=(n=e==null?void 0:e.states)==null?void 0:n[s.entity];return!!t&&Dp({zustand:((i=s.gefahr)==null?void 0:i.zustand)||["on"]},t)};function Ga({zwilling:s,symbole:e,uebersicht:t}){let n=s.geraete.map(o=>({...o,eingetragen:!0})),i=new Set(n.flatMap(o=>[o.entity,...o.werte||[]]).filter(Boolean)),r=new Map;for(let o of e)i.has(o.entity)||s.ignorieren.has(o.entity)||r.has(o.entity)&&o.etage===t||r.set(o.entity,{id:o.entity,entity:o.entity,etage:o.etage,objekt:o.objekt,x:o.x,y:o.y,z:o.z,...o.gefahr?{gefahr:o.gefahr,name:o.name}:{}});return[...n,...[...r.values()].sort((o,a)=>!!a.gefahr-!!o.gefahr)]}var jw=s=>s===!0?["on","true"]:s===!1?["off","false"]:[String(s)];function Dp(s,e){var r;let t=s.attribute?(r=e.attributes)==null?void 0:r[s.attribute]:e.state,n=Number(t),i=t!=null&&t!==""&&Number.isFinite(n);return s.zustand!==void 0&&[].concat(s.zustand).flatMap(jw).includes(String(t))||s.ueber!==void 0&&i&&n>Number(s.ueber)||s.unter!==void 0&&i&&n<Number(s.unter)}function wh(s,e){var i,r;let t=e.entity?(r=(i=s==null?void 0:s.states)==null?void 0:i[e.entity])==null?void 0:r.state:e.letzte,n=t?new Date(t):null;return!n||Number.isNaN(n.getTime())?{letzte:null,naechste:null}:{letzte:n,naechste:e.tage?new Date(n.getTime()+e.tage*Xw):null}}var qi=s=>s.gefahr?zn.indexOf(s.gefahr):s.stufe==="stoerung"?zn.length:zn.length+1;function Yw(s,e,{batterie:t,offline:n,ignorieren:i,eigene:r},o=Date.now()){var f,d,g,_,p;let a=e==null?void 0:e.states;if(!a)return[];let l=[],c=(m,v,b,S=null)=>{l.some(k=>k.text===v)||l.push({stufe:m,text:v,seit:Np(b),...S?{gefahr:S}:{}})};s.gefahr&&$r(s,e)&&c("stoerung",Ks(s.gefahr.art),a[s.entity],s.gefahr.art),s.gefahr&&!a[s.entity]&&Object.keys(a).length&&c("warnung",`Melder f\xFCr ${nn[s.gefahr.art].kurz} fehlt in Home Assistant`);for(let m of s.stoerung||[]){let v=a[m.entity];v&&Dp(m,v)&&c(m.stufe==="warnung"?"warnung":"stoerung",m.text||`${vh(e,m.entity)}: ${tn(e,m.entity)}`,v)}let h=[...new Set(Qs(s))].filter(m=>!i.has(m)),u=((f=a["sun.sun"])==null?void 0:f.state)==="below_horizon";for(let m of h){let v=a[m];(v==null?void 0:v.state)==="unavailable"&&!(s.nachts_offline&&u)&&o-((g=(d=Np(v))==null?void 0:d.getTime())!=null?g:0)>=n&&c("stoerung",s.messung?"Messger\xE4t nicht erreichbar":"Nicht erreichbar",v),(v==null?void 0:v.state)==="error"&&/^(vacuum|lawn_mower)\./.test(m)&&c("stoerung","Ger\xE4t meldet einen Fehler",v),(v==null?void 0:v.state)==="jammed"&&c("stoerung","Schloss klemmt",v)}for(let m of new Set(h.flatMap(v=>Zs(e,v)))){let v=a[m];if(!v||i.has(m))continue;let b=(_=v.attributes)==null?void 0:_.device_class;m.startsWith("binary_sensor.")&&v.state==="on"&&(Lp[b]?r!=null&&r.has(m)||c("stoerung",`${Lp[b]} (${vh(e,m)})`,v,bh(b)):b==="battery"&&c("warnung","Batterie schwach",v)),m.startsWith("sensor.")&&b==="battery"&&v.state!==""&&Number(v.state)<t&&c("warnung",`Batterie ${tn(e,m)}`,v)}if((p=s.wartung)!=null&&p.tage){let{naechste:m}=wh(e,s.wartung);m&&o>m.getTime()&&c("warnung",`${s.wartung.text||"Wartung"} f\xE4llig`,null)}return l.sort((m,v)=>qi(m)-qi(v))}function Up(s,e,t,n){let i=new Set,r=l=>{var c,h;return(h=(c=e==null?void 0:e.entities)==null?void 0:c[l])==null?void 0:h.device_id},o=new Set(s.filter(l=>l.eingetragen&&l.entity).map(l=>r(l.entity)).filter(Boolean)),a=new Set(s.filter(l=>l.gefahr).map(l=>l.entity));return s.map(l=>({g:l,m:Yw(l,e,{...t,eigene:a},n)})).filter(({g:l,m:c})=>{if(l.eingetragen||!c.length)return!0;let h=r(l.entity);return l.gefahr?(i.add(h||l.entity),!0):h&&(i.has(h)||o.has(h))?!1:(i.add(h||l.entity),!0)})}var Mh={mW:.001,W:1,kW:1e3,MW:1e6},qw=5,Kw=100,pn=10,Ot=s=>{let e=Math.abs(s);return e<999.5?`${Math.round(e)} W`:`${(e/1e3).toFixed(1).replace(".",",")} kW`};function Ei(s,e){var o;let{art:t,attribute:n}=Dt(s,e);if(t==="fehlt")return{w:null,grund:"nicht vorhanden"};if(t==="weg")return{w:null,grund:"antwortet nicht"};let i=n.unit_of_measurement,r=st(s,e);return i&&!(i in Mh)?{w:null,grund:`misst ${i}, keine Leistung`}:r===null?{w:null,grund:"liefert keine Zahl"}:{w:r*((o=Mh[i])!=null?o:1)}}var Zw=s=>{var n,i,r;let e=(n=s==null?void 0:s.states)==null?void 0:n["sun.sun"],t=Number((r=(i=e==null?void 0:e.attributes)==null?void 0:i.elevation)!=null?r:NaN);return Number.isFinite(t)?t<qw:(e==null?void 0:e.state)==="below_horizon"};function Sh(s,e){if(e.teile){let i=e.teile.map(r=>Sh(s,r));return i.find(r=>r.w===null)||{w:i.reduce((r,o)=>r+o.w,0)}}if(e.entity){let i=Ei(s,e.entity);return i.w===null?i:{w:e.umgekehrt?-i.w:i.w}}let t=Ei(s,e.plus),n=e.minus?Ei(s,e.minus):{w:0};return t.w===null?t:n.w===null?n:{w:Math.abs(t.w)-Math.abs(n.w)}}var Ah=s=>[...s.pv.map(e=>e.entity),...[s.netz,s.akku,s.haus].flatMap(e=>e?(e.teile||[e]).flatMap(t=>[t.entity,t.plus,t.minus,t.stand]):[])].filter(Boolean);function er(s,e){var t;return((t=s.zwilling)==null?void 0:t.geraete.find(n=>{var i;return n.entity===e||((i=n.werte)==null?void 0:i.includes(e))}))||s.symbole.find(n=>n.entity===e)||null}function Bp(s,e){let t=e.energie,n=t.pv.map(h=>{var f;let u=Ei(s,h.entity);return u.grund==="antwortet nicht"&&Zw(s)&&(u={w:0}),{...h,name:h.name||((f=er(e,h.entity))==null?void 0:f.name)||(t.pv.length>1?je(s,h):"Solar"),...u,w:u.w===null?null:Math.max(0,u.w)}}),i=t.netz&&Sh(s,t.netz),r=t.akku&&{...Sh(s,t.akku),stand:t.akku.stand?st(s,t.akku.stand):null},o=t.haus&&Ei(s,t.haus.entity),l=(h=>h.every(u=>u.w!==null)?h.reduce((u,f)=>u+f.w,0):null)([...n,...r?[r]:[]]),c=[...n,...i?[{name:"Netz",...i}]:[],...r?[{name:"Akku",...r}]:[]].filter(h=>h.w===null);return!o&&i?o=l===null||i.w===null?{w:null,grund:c.map(h=>`${h.name} ${h.grund}`).join(", ")}:l+i.w<-Kw?{w:null,grund:"die Werte passen nicht zusammen, vielleicht fehlt `umgekehrt: true`"}:{w:Math.max(0,l+i.w)}:o&&!i&&(n.length||r)&&(i=o.w===null||l===null?null:{w:o.w-l}),{pv:n,netz:i||null,akku:r||null,haus:o||null}}var Op=s=>typeof s=="string"&&s.startsWith("sensor.");function Hp(s,e){let t=e.energie,n=new Set(Ah(t)),i=new Set(t.ohne||[]);if(t.verbraucher)return t.verbraucher.map(l=>{let c=er(e,l.entity);return{name:l.name||(c==null?void 0:c.name)||null,ort:l.ort||c,fest:[l.entity],dazu:[]}});let r=l=>{var c,h;return(h=(c=s==null?void 0:s.entities)==null?void 0:c[l])==null?void 0:h.device_id},o=new Set([...n].map(r).filter(Boolean));return[...(t.geraete||[]).map(l=>{let c=er(e,l.entity);return{name:l.name||(c==null?void 0:c.name)||null,ort:c,fest:[l.entity],dazu:[]}}),...Ga({...e,zwilling:e.zwilling||{geraete:[],ignorieren:new Set}}).flatMap(l=>{var f;let c=[l.entity,...l.werte||[]].filter(Boolean);if(c.some(d=>n.has(d)||o.has(r(d))))return[];let h=c.filter(d=>Op(d)&&!i.has(d)),u=[...new Set(Qs(l).flatMap(d=>Zs(s,d)))].filter(d=>Op(d)&&!h.includes(d)&&!i.has(d));return h.length||u.length?[{name:l.name||((f=er(e,l.entity))==null?void 0:f.name)||null,benennt:l.entity,ort:l,fest:h,dazu:u}]:[]})]}var Fp=(s,e)=>{var n,i;let t=(i=(n=s==null?void 0:s.states)==null?void 0:n[e])==null?void 0:i.attributes;return!!t&&t.unit_of_measurement in Mh};function Vp(s,e,t){let n=new Set,i=[];for(let r of t){let o=e.energie.verbraucher?r.fest[0]:r.fest.find(l=>Fp(s,l));if(!o){let l=r.dazu.filter(c=>Fp(s,c));o=l.length===1?l[0]:null}if(!o||n.has(o))continue;n.add(o);let a=Ei(s,o);i.push({entity:o,name:r.name||je(s,{entity:r.benennt||o}),ort:r.ort,...a,w:a.w===null?null:Math.abs(a.w)})}return i.sort((r,o)=>{var a,l;return((a=o.w)!=null?a:-1)-((l=r.w)!=null?l:-1)||r.name.localeCompare(o.name,"de")})}function Gp({pv:s,netz:e,haus:t}){let n=[];return t&&t.w!==null?n.push(`Haus braucht ${Ot(t.w)}`):s.length&&s.every(i=>i.w!==null)&&n.push(`Solar liefert ${Ot(s.reduce((i,r)=>i+r.w,0))}`),e&&e.w!==null&&n.push(e.w>pn?`${Ot(e.w)} aus dem Netz`:e.w<-pn?`${Ot(e.w)} gehen ins Netz`:"nichts aus dem Netz"),n.join(", ")||"Stromwerte fehlen"}var Eh=({netz:s,haus:e})=>(e==null?void 0:e.w)>pn&&s&&s.w!==null?Math.round(100*Math.max(0,Math.min(1,1-Math.max(0,s.w)/e.w))):null;function Wp({pv:s,netz:e,akku:t}){let n=s.map((i,r)=>({id:`pv${r}`,w:i.w,hin:!0,farbe:"pv"}));return e&&n.push({id:"netz",w:e.w,hin:!(e.w<0),farbe:e.w<0?"pv":"netz"}),t&&n.push({id:"akku",w:t.w,hin:!(t.w<0),farbe:t.w<0&&!s.some(i=>i.w>pn)?"netz":t.w<0?"pv":"akku"}),n}var $p=s=>s===null||Math.abs(s)<pn?0:1+[200,800,2500,6e3].filter(e=>Math.abs(s)>=e).length;var Th=2e3,Xp=3*36e5,Rh=s=>String(s!=null?s:"").toLowerCase().replace(/[^a-z]/g,""),Jw=new Set(["on","run","running","inuse","active","printing","printingsd","printingstreaming","starting","startingsd","startingstreaming","finishing","resuming","prepare","slicing","washing","rinsing","spinning","drying","wash","rinse","spin","dry","cleaning","mowing"]),Qw=new Set(["finished","finish","complete","completed","done","end","ended","programended"]),eM=new Set(["pause","paused","pausing"]),tM=new Set(["error","failed","failure","attention","offlineaftererror"]),nM={cleaning:"saugt",mowing:"m\xE4ht",returning:"f\xE4hrt zur Station",paused:"Pause",error:"Fehler",docked:"an der Station",idle:"wartet"},iM={vacuum:{start:[8192,"start"],pause:[4,"pause"],heim:[16,"return_to_base"]},lawn_mower:{start:[1,"start_mowing"],pause:[2,"pause"],heim:[4,"dock"]}},tr=s=>s.zustand||s.leistung,Wr=s=>/^(vacuum|lawn_mower)\./.test(s),jp=s=>`${s.getHours()}:${String(s.getMinutes()).padStart(2,"0")}`,sM=s=>s.toLocaleDateString("de-DE",{weekday:"short"});function rM(s,e=new Date){var i;if(!s||["unknown","unavailable",""].includes(s.state))return"";let t={s:1/60,sec:1/60,min:1,h:60,d:1440}[(i=s.attributes)==null?void 0:i.unit_of_measurement];if(t){let r=Math.round(Number(s.state)*t);return r>0?r<60?`noch ${r} min`:`noch ${Math.floor(r/60)} h ${r%60} min`:""}if(!/^\d{4}-\d\d-\d\dT/.test(s.state))return"";let n=new Date(s.state);return n>e?n.toDateString()===e.toDateString()?jp(n):`${sM(n)} ${jp(n)}`:""}function Wa(s,e,t=Date.now()){var h;let n=(h=s==null?void 0:s.states)==null?void 0:h[tr(e)],i=e.leistung?Ei(s,e.leistung).w:null;if(!n||["unavailable","unknown"].includes(n.state))return{lage:"weg"};if(Wr(tr(e)))return{lage:{cleaning:"laeuft",mowing:"laeuft",returning:"laeuft",paused:"pause",error:"fehler"}[n.state]||"ruht",wort:nM[n.state]||n.state};let r=(u,f)=>u?u.includes(n.state):f.has(Rh(n.state)),o="ruht";if(!e.zustand)o=i!==null&&i>e.ueber?"laeuft":"ruht";else if(e.ueber!==null){let u=st(s,e.zustand);o=u!==null&&u>e.ueber?"laeuft":"ruht"}else r(e.an,Jw)?o="laeuft":r(e.fertig,Qw)?o="fertig":eM.has(Rh(n.state))?o="pause":tM.has(Rh(n.state))&&(o="fehler");let a=Date.parse(n.last_changed);if(o==="fertig"&&t-a>Xp)return{lage:"ruht",wort:"fertig",watt:i};let c=(o==="laeuft"||o==="pause")&&e.fortschritt?st(s,e.fortschritt):null;return{lage:o,wort:{laeuft:"l\xE4uft",pause:"Pause",fertig:"fertig",fehler:"Fehler"}[o]||"aus",prozent:c===null?null:Math.round(Math.max(0,Math.min(100,c))),ende:o==="laeuft"&&e.ende?rM(s.states[e.ende],new Date(t)):"",watt:i,bis:o==="fertig"?a+Xp:null}}var oM=s=>s?s.startsWith("noch")?s:`fertig um ${s}`:"",aM=(s,e)=>`${s} ${e.lage==="laeuft"&&e.prozent!==null&&e.prozent!==void 0?`${e.prozent} %`:e.lage==="laeuft"&&e.ende?e.ende.startsWith("noch")?e.ende:`bis ${e.ende}`:e.wort}`,Ch=s=>s.lage==="weg"?"nicht erreichbar":[s.wort,s.prozent!==null&&s.prozent!==void 0&&`${s.prozent} %`,oM(s.ende),s.watt!==null&&s.watt!==void 0&&Ot(s.watt)].filter(Boolean).join(", "),$a=class{constructor(e){this._b=e,this._hier=[],this._orte=new Map,this._stelle(),e.blatt.melde("arbeit",t=>this._seite(t),{beimSchliessen:()=>this._bildAus()}),e.lage.arbeit={laufend:()=>this._laufend(),zeile:t=>this._zeile(t),imRaum:t=>this._alle.filter(n=>n.boden===t&&!Wr(tr(n))).map(n=>n.id)}}_stelle(){let e=this._b.config,t=new Map(e.laeuft.map(i=>[i.id,i])),n=(i,r)=>{Wr(i)&&![...t.values()].some(o=>o.zustand===i)&&t.set(i,{id:i,zustand:i,name:null,ueber:null,...r})};for(let i of e.symbole)n(i.entity,{etage:i.etage,objekt:i.objekt,x:i.x,y:i.y,z:i.z});for(let i of Gr(Ws(e)))for(let r of i.dazu)n(r,{boden:i.boden});this._alle=[...t.values()]}ids(){return this._alle.flatMap(e=>{var t,n;return[e.zustand,e.leistung,e.fortschritt,e.ende,(t=e.kamera)==null?void 0:t.entity,(n=e.kamera)==null?void 0:n.schalter].filter(Boolean)})}verbinde(e,t){this._stelle(),this._hier=this._alle.map(n=>({g:n,p:this._ort(e,t,n)})).filter(n=>n.p)}_ort(e,t,n){if(n.boden){let i=t!==this._b.config.uebersicht&&e.objekt(n.boden);if(!i)return null;let r=Xs(i,e.mitte(n.boden));return new I(r.x,.8,r.z)}return n.etage===void 0||n.etage===t?e.ort(n):null}_name(e){return je(this._hass,{entity:tr(e),name:e.name})}_laufend(){return this._alle.map(e=>({g:e,l:Wa(this._hass,e)})).filter(({l:e})=>["laeuft","pause","fertig","fehler"].includes(e.lage)).map(({g:e})=>this._zeile(e.id))}_zeile(e){let t=this._alle.find(n=>n.id===e);return t?Ge(this._name(t),Ch(Wa(this._hass,t)),()=>this._b.blatt.oeffne("arbeit",e)):null}aktualisiere(e){var i;this._hass=e,clearTimeout(this._uhr);let t=["normal","geraete"].includes(this._b.modus),n=1/0;this._b.schilder.setze("arbeit",t?this._hier.flatMap(({g:r,p:o})=>{let a=Wa(e,r);if(["ruht","weg"].includes(a.lage))return[];a.bis&&(n=Math.min(n,a.bis));let l=this._name(r),{x:c}=this._b.viewer.projiziere(o);return[{id:r.id,p:o,klasse:`arbeit ${a.lage}`,text:aM(l,a),titel:`${l}: ${Ch(a)}`,ganz:!0,tippen:()=>this._b.oeffneNeben("arbeit",r.id,{x:c}),halten:()=>this._b.info(tr(r))}]}):[]),n<1/0&&(this._uhr=setTimeout(()=>this.aktualisiere(this._hass),Math.max(1e3,n-Date.now()+1e3))),((i=this._b.blatt.offen)==null?void 0:i.art)==="arbeit"&&this._b.blatt.aktualisiere()}_kamera(e,t){var h,u,f,d,g;let{entity:n,schalter:i}=e.kamera,r=this._hass,o=(h=r==null?void 0:r.states)==null?void 0:h[n],a=[],l=o&&o.state!=="unavailable"?(u=o.attributes)==null?void 0:u.entity_picture:null;typeof l=="string"&&/^\/(?!\/)/.test(l)?(((f=this._bild)==null?void 0:f.id)!==e.id&&this._bildAn(e,t),a.push(this._bild.knopf)):(this._bildAus(),a.push(D("small","absatz",o?"Kamera ist aus oder nicht erreichbar":`Kamera ${n} gibt es in Home Assistant nicht`)));let c=(g=(d=r==null?void 0:r.states)==null?void 0:d[i])==null?void 0:g.state;return["on","off"].includes(c)&&a.push(ye("breit",c==="on"?"Kamera ausschalten":"Kamera einschalten",()=>this._b.schalte([i],c==="off",`${t}: Kamera ${c==="off"?"an":"aus"}`))),a}_bildAn(e,t){this._bildAus();let{entity:n}=e.kamera,i=D("img");i.alt=`Kamerabild ${t}`;let r=ye("kamerabild",void 0,()=>this._b.info(n));r.append(i);let o=this._bild={id:e.id,knopf:r,uhr:0},a=()=>{var h,u,f,d;if(this._bild!==o)return;let c=(d=(f=(u=(h=this._hass)==null?void 0:h.states)==null?void 0:u[n])==null?void 0:f.attributes)==null?void 0:d.entity_picture;if(document.hidden||!c){o.uhr=setTimeout(a,Th);return}i.src=`${c}${c.includes("?")?"&":"?"}t=${Date.now()}`},l=c=>()=>{this._bild===o&&(clearTimeout(o.uhr),o.uhr=setTimeout(a,c))};i.addEventListener("load",l(Th)),i.addEventListener("error",l(Th*5)),a()}_bildAus(){this._bild&&(clearTimeout(this._bild.uhr),this._bild.knopf.firstChild.removeAttribute("src"),this._bild=null)}_seite(e){var l;let t=this._alle.find(c=>c.id===e),n=this._hass;if(!t)return null;let i=Wa(n,t),r=[],o=this._name(t);if(i.prozent!==null&&i.prozent!==void 0){let c=D("div","fortschritt"),h=D("i");h.style.width=`${i.prozent}%`,c.append(h),r.push(c)}t.kamera&&r.push(...this._kamera(t,o));let a=iM[tr(t).split(".")[0]];if(a&&i.lage!=="weg"){let c=n.states[t.zustand],h=Number((l=c.attributes)==null?void 0:l.supported_features)||0,u=D("div","tasten"),f=(g,_,p)=>{let[m,v]=a[g];p&&h&m&&u.append(ye("breit",_,()=>this._b.rufe(`${o}: ${_}`,[{bereich:t.zustand.split(".")[0],dienst:v,daten:{entity_id:t.zustand}}])))},d=["cleaning","mowing"].includes(c.state);f("start",c.state==="paused"?"Weiter":"Start",!d),f("pause","Pause",d||c.state==="returning"),f("heim","Zur Station",!["docked","returning"].includes(c.state)),u.children.length&&r.push(u)}return r.push(...[t.zustand,t.leistung,t.fortschritt,t.ende].filter(c=>{var h;return c&&((h=n==null?void 0:n.states)==null?void 0:h[c])}).map(c=>Ge(je(n,{entity:c}),tn(n,c),()=>this._b.info(c)))),{titel:o,unter:Ch(i),inhalt:r}}loese(){clearTimeout(this._uhr),this._bildAus()}};var Ph=s=>new RegExp(`(^|[_\\s.-])(${s})`,"i"),lM=/stamm|staemme|stiel|halme|aeste|zweige|kahl|topf|toepfe|erde|kern$|trunk|branch|pot\b/i,cM=[["falllaub",/laub_boden|falllaub|herbstlaub|fallen_leaves/i],["blueten",/bluete|blossom|flower|forsyth/i],["zwiebel",/narziss|tulpe|krokus|daffodil|tulip|crocus/i],["rasen",/rasen|wiese|vorgarten|gruendach|lawn|meadow/i],["lavendel",/lavend/i],["laub",/hortens\w*_laub/i],["hortensie",/hortens|hydrangea/i],["immergruen",/buchs|hecke|kamelie|rosmarin|tanne|fichte|thuja|efeu|lorbeer|conifer/i],["immergruen",Ph("eibe|kiefer|hedge|pine|spruce|ivy|yew")],["gras",/graeser|ziergras|schilf/i],["gras",Ph("gras|grass|reed")],["laub",/laub|krone(n)?($|[_\s.-])|baum|baeume|strauch|straeucher|busch|buesche|stauden|bodendecker/i],["laub",Ph("tree|bush|shrub|foliage|leaves|crown")]],hM=/laub|krone|foliage|leaves|crown/i,uM=s=>{var e;return lM.test(s)?null:((e=cM.find(([,t])=>t.test(s)))==null?void 0:e[0])||null},nr=(...s)=>s.map(([e,t])=>({f:new ue(e),s:t})),fM={rasen:nr(["#7d7a58",.6],["#7d7a58",.6],["#7f8f52",.45],["#7fae4a",.5],["#74a843",.55],["#789f48",.4],["#93a055",.35],["#a39a58",.45],["#8c9a52",.35],["#8b8a4c",.4],["#80784e",.5],["#7d7a58",.6]),laub:nr(["#6b5a48",.9],["#6b5a48",.9],["#7d7a4a",.85],["#9dbb4c",.85],["#7fae3f",.8],["#5f9138",.75],["#4f7f33",.75],["#55792f",.75],["#8a8a30",.8],["#cf862a",.95],["#a85f28",.95],["#6b5a48",.9]),immergruen:nr(["#4a4a30",.35],["#4a4a30",.35],["#4d5a30",.2],["#6f9440",.2],["#6f9a3c",.3],["#5a8436",.15],["#4f7f33",0],["#4f7f33",0],["#4f7f33",0],["#4d5a30",.1],["#4a4a30",.25],["#4a4a30",.35]),gras:nr(["#c2a877",.8],["#c2a877",.8],["#b7a56c",.7],["#a3ad5c",.5],["#86a34c",.4],["#7f9c4a",.4],["#8c9c4e",.4],["#a39f55",.45],["#b5a35a",.55],["#c9a35a",.7],["#c4a266",.75],["#c2a877",.8]),lavendel:nr(["#8b8d7c",.4],["#8b8d7c",.4],["#8b8d7c",.3],["#7f9470",.2],["#7f9470",.2],["#7d6bb0",.55],["#7d6bb0",.7],["#8676a4",.45],["#8b8d7c",.2],["#8b8d7c",.3],["#8b8d7c",.35],["#8b8d7c",.4]),hortensie:nr(["#7a5a44",.3],["#7a5a44",.3],["#7a5a44",.3],["#7f9450",.6],["#83a350",.8],["#b9b58a",.8],["#c78fb6",.9],["#c48fb5",.9],["#b68aa0",.85],["#a07a6c",.7],["#7a5a44",.5],["#7a5a44",.3])},dM=[1,1,.85,.35,0,0,0,0,0,.15,.75,1],Yp=["#cf862a","#d9a52b","#b5482a","#c9702a"].map(s=>new ue(s)),pM=[[/narziss|tulpe|krokus|daffodil|tulip|crocus|forsyth/i,2,4],[/kamelie/i,1.8,4],[/rose|sommer|stauden|summer/i,5,9],[/./,3.3,4.8]],Ih={fruehling:3.8,fr\u00FChling:3.8,sommer:6.5,herbst:9.6,winter:.5},zh=s=>s<2||s>=11?"Winter":s<5?"Fr\xFChling":s<8?"Sommer":"Herbst";function Xa(s,e=50){let t=new Date(s),n=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();return(t.getMonth()+(t.getDate()-1)/n+(e<0?6:0))%12}var Kp=(s,e)=>{let t=(e+11.5)%12,n=Math.floor(t);return[s[n],s[(n+1)%12],t-n]},mM=(s,e)=>{let[t,n,i]=Kp(s,e);return t+(n-t)*i},qp=(s,e)=>{let[,t,n]=pM.find(([i])=>i.test(s));return e>=t&&e<n},gM=/obst|baum|baeume|apfel|kirsch|strauch|straeucher|spier|forsyth|magnol|flieder|tree|shrub|bush/i,kh=s=>s.g>s.r*1.15&&s.g>s.b*1.2;function Zp(s,e,t,n){if(s==="blueten"){if(qp(e,n))return{da:!0,farbe:t.clone(),dichte:1};let c=gM.test(e)&&n>=3&&n<10.7;return{...Zp("laub",e.replace(/bluete\w*|blossom\w*|flower\w*/i,"laub"),t,c?n:6),da:c,dichte:1}}if(s==="zwiebel")return{da:n>=1.3&&n<5.5,farbe:t.clone(),dichte:1};if(s==="falllaub")return{da:n>=9.3||n<2.5,farbe:t.clone(),dichte:1};if(s==="laub"&&/krone|crown/i.test(e)&&!kh(t)&&qp(e,n))return{da:!0,farbe:t.clone(),dichte:1};let[i,r,o]=Kp(fM[s],n),a=i.f.clone().lerp(r.f,o),l=i.s+(r.s-i.s)*o;if(s==="laub"){kh(t)||(l=.96);let c=Yp[[...e].reduce((h,u)=>h+u.charCodeAt(0),0)%Yp.length];a.lerp(c,Math.max(0,1-Math.abs(n-9.6)/.9)*.8)}return{da:!0,farbe:t.clone().lerp(a,l),dichte:s==="laub"?1-.62*mM(dM,n):1}}function Jp(s,e,t=new Set){let n=new Map;for(let i of s.namen){if(e.ignorieren.includes(i)||t.has(i))continue;let r=Object.keys(e.arten).find(l=>e.arten[l].includes(i)),o=r||uM(i);if(!o)continue;let a=[];s.objekt(i).traverse(l=>{l.isMesh&&!Array.isArray(l.material)&&!l.material.transparent&&a.push(l)}),!(!a.length||!r&&o==="laub"&&!hM.test(i)&&!a.some(l=>kh(l.material.color)))&&n.set(i,{art:o,netze:a})}return n}var ja=class{constructor(e){this._b=e,this._c=e.config.jahreszeiten,this._teile=[],e.lage.garten={zeit:()=>this._stelle(),stand:()=>this._teile.length?`${zh(this._j)}, ${new Set(this._teile.map(t=>t.name)).size} Pflanzen erkannt`:"keine Pflanze erkannt"}}ids(){return["sun.sun"]}verbinde(e){this._teile=[],this._tag=null;for(let[t,{art:n,netze:i}]of e.pflanzen||[])for(let r of i){let o=e.eigenesMaterial(r);this._teile.push({name:t,art:n,o:r,m:o,grund:o.color.clone()})}}aktualisiere(e){var t;this._breite=(t=e==null?void 0:e.config)==null?void 0:t.latitude,this._stelle()}_stelle(){var i,r;let e=this._b.lage.himmel,t=e!=null&&e.saison?Xa(e.ms,this._breite):(r=this._c.fest)!=null?r:Xa((i=e==null?void 0:e.ms)!=null?i:Date.now(),this._breite),n=Math.round(t*30);if(n!==this._tag){this._tag=n,this._j=t;for(let{name:o,art:a,o:l,m:c,grund:h}of this._teile){let{da:u,farbe:f,dichte:d}=Zp(a,o,c.map?new ue("#7a9a4e"):h,t);l.visible=u,c.map?c.color.copy(h).multiply(new ue(f.r/.195,f.g/.323,f.b/.077)):c.color.copy(f);let g=d<.99;c.alphaHash!==g&&(c.alphaHash=g,c.needsUpdate=!0),c.opacity=g?d:1}this._teile.length&&(this._b.viewer.erneuereSchatten(),this._b.viewer.zeichne())}}loese(){this._teile=[]}};var Ki=Math.PI/180,Lh="http://www.w3.org/2000/svg",_M=["Neumond","zunehmende Sichel","erstes Viertel","zunehmender Mond","Vollmond","abnehmender Mond","letztes Viertel","abnehmende Sichel"],xM=["Norden","Nordosten","Osten","S\xFCdosten","S\xFCden","S\xFCdwesten","Westen","Nordwesten"],rt=s=>Math.sin(s*Ki),mn=s=>Math.cos(s*Ki),Qp=({hoehe:s,azimut:e})=>[rt(e)*mn(s),rt(s),mn(e)*mn(s)];function ir(s,e,t){let n=(s-946728e6)/864e5,i=218.316+13.17639648*n,r=134.963+13.06499295*n,o=93.272+13.22935024*n,a=357.529+.98560028*n,l=297.85+12.19074912*n,c=i+6.289*rt(r)+1.274*rt(2*l-r)+.658*rt(2*l)+.214*rt(2*r)-.185*rt(a)-.114*rt(2*o)+.059*rt(2*l-2*r)+.057*rt(2*l-a-r)+.053*rt(2*l+r),h=5.128*rt(o)+.281*rt(r+o)+.278*rt(r-o)+.173*rt(2*l-o),u=280.459+.98564736*n+1.915*rt(a)+.02*rt(2*a),f=23.439-36e-8*n,d=Math.atan2(rt(c)*mn(f)-rt(h)/mn(h)*rt(f),mn(c)),g=Math.asin(rt(h)*mn(f)+mn(h)*rt(f)*rt(c)),_=((18.697374558+24.06570982441908*n)*15+t)*Ki-d,p=e*Ki,m=Math.asin(Math.sin(p)*Math.sin(g)+Math.cos(p)*Math.cos(g)*Math.cos(_)),v=((c-u)%360+360)%360;return{hoehe:m/Ki-.95*Math.cos(m),azimut:(Math.atan2(-Math.sin(_),Math.tan(g)*Math.cos(p)-Math.sin(p)*Math.cos(_))/Ki+360)%360,hell:(1-mn(h)*mn(v))/2,alter:v/360}}var Nh=s=>_M[Math.round(s*8)%8];function bM(s,e,t){var r,o;let n={auf:null,unter:null},i=ir(s,e,t).hoehe>-.5;for(let a=s+3e5;a<=s+9e7&&!(n.auf&&n.unter);a+=3e5){let l=ir(a,e,t).hoehe>-.5;l!==i&&((o=n[r=l?"auf":"unter"])!=null||(n[r]=a)),i=l}return n}function em(s,e){let t=Qp(s),n=Qp(e),i=(c,h)=>c[0]*h[0]+c[1]*h[1]+c[2]*h[2],r=[mn(s.azimut),0,-rt(s.azimut)],o=[-rt(s.azimut)*rt(s.hoehe),mn(s.hoehe),-mn(s.azimut)*rt(s.hoehe)],a=i(n,t),l=n.map((c,h)=>c-a*t[h]);return Math.atan2(-i(l,o),i(l,r))/Ki}var yM=s=>`M0 -10A10 10 0 0 1 0 10A${(10*Math.abs(1-2*s)).toFixed(2)} 10 0 0 ${s>.5?1:0} 0 -10Z`,Ya=class{constructor(e){this._b=e,this._knopf=ye("mond",void 0,()=>e.blatt.oeffne("mond")),this._knopf.hidden=!0;let t=document.createElementNS(Lh,"svg");t.setAttribute("viewBox","-12 -12 24 24"),t.setAttribute("aria-hidden","true");let n=document.createElementNS(Lh,"circle");n.setAttribute("r","10"),this._hell=document.createElementNS(Lh,"path"),t.append(n,this._hell),this._knopf.append(t),e.schilder.ebene.before(this._knopf),e.blatt.melde("mond",()=>this._seite()),e.lage.mond=()=>{let i=e.lage.himmel;return i!=null&&i.ort?Nh(ir(i.ms,i.ort.breite,i.ort.laenge).alter):null},this._nach=()=>this._lege(),e.viewer.nachBild.add(this._nach)}ids(){return["sun.sun"]}verbinde(e,t){this._uebersicht=t===this._b.config.uebersicht,this._kugel=e.kasten.getBoundingSphere(new It)}aktualisiere(){var e;this._lege(),((e=this._b.blatt.offen)==null?void 0:e.art)==="mond"&&this._b.blatt.aktualisiere()}_lege(){let e=this._b.lage.himmel,{viewer:t}=this._b,n=e!=null&&e.mond&&this._uebersicht&&t.modell&&!t.oben&&this._b.modus==="normal"?this._platz(e.mond.richtung):null;if(this._knopf.hidden=!n,clearTimeout(this._uhr),!n)return;this._uhr=setTimeout(()=>this._verdecke(n),200);let{mond:i,sonne:r}=e,o=`${i.hell.toFixed(3)} ${em(i,r).toFixed(0)}`;if(o!==this._sig){this._sig=o,this._hell.setAttribute("d",yM(i.hell)),this._hell.setAttribute("transform",`rotate(${em(i,r).toFixed(0)})`);let a=`Mond: ${Nh(i.alter)}`;this._knopf.setAttribute("aria-label",a),this._knopf.title=a}this._knopf.style.opacity=String(1-.8*(t.wolken||0)),this._knopf.style.transform=`translate(${Math.round(n.x)}px, ${Math.round(n.y)}px)`}_verdecke(e){let{viewer:t}=this._b;this._knopf.classList.toggle("verdeckt",!!(t.modell&&[[0,0],[-16,0],[16,0],[0,16]].some(([n,i])=>t.stelle(e.x+n,e.y+i))))}_platz(e){let{viewer:t,rahmen:n}=this._b,{center:i,radius:r}=this._kugel,o=new I(...e),a=i.clone().sub(t.kamera.position).setY(0).normalize();if(o.x*a.x+o.z*a.z<.1*Math.hypot(o.x,o.z))return null;let{clientWidth:l,clientHeight:c}=t.leinwand,h=n.classList.contains("schmal")?110:40;for(let u=1.6;u>=.1;u-=.02){let f=t.projiziere(i.clone().addScaledVector(o,r*u));if(f.x>40&&f.x<l-(f.y<230?130:40)&&f.y>h&&f.y<c*.6)return f}return null}_seite(){let e=this._b.lage.himmel;if(!(e!=null&&e.ort))return null;let{ms:t,ort:n}=e,i=ir(t,n.breite,n.laenge),r=bM(t,n.breite,n.laenge),o=a=>a?`${new Date(a).toDateString()===new Date(t).toDateString()?"":"morgen "}${new Date(a).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}`:"keiner in den n\xE4chsten 24 Stunden";return{titel:"Mond",unter:Nh(i.alter),inhalt:[Ge("Beleuchtet",`${Math.round(i.hell*100)} %`),Ge("Steht",i.hoehe>0?`im ${xM[Math.round(i.azimut/45)%8]}, ${Math.round(i.hoehe)}\xB0 hoch`:"unter dem Horizont"),...[["Aufgang",r.auf],["Untergang",r.unter]].sort((a,l)=>{var c,h;return((c=a[1])!=null?c:1/0)-((h=l[1])!=null?h:1/0)}).map(([a,l])=>Ge(a,o(l))),D("small","absatz","Gerechnet aus Uhrzeit und Standort in Home Assistant.")]}}loese(){clearTimeout(this._uhr),this._b.viewer.nachBild.delete(this._nach),this._knopf.remove()}};var qa=5;function vM(s,e){let t=(s==null?void 0:s.states)||{};return(Array.isArray(e)?e.filter(i=>t[i]):Object.keys(t).filter(i=>i.startsWith("person."))).map(i=>{var c;let r=t[i],o=["unknown","unavailable"].includes(r.state),a=o?null:r.state==="home",l=(c=r.attributes)==null?void 0:c.entity_picture;return{id:i,name:je(s,{entity:i}),da:a,text:a?"zu Hause":o?"unbekannt":r.state==="not_home"?"unterwegs":r.state,bild:typeof l=="string"&&/^\/(?!\/)/.test(l)?l:null}}).sort((i,r)=>Number(r.da)-Number(i.da)||i.name.localeCompare(r.name,"de"))}var wM=s=>{var t;let e=s.trim().split(/\s+/);return((((t=e[0])==null?void 0:t[0])||"?")+(e.length>1?e[e.length-1][0]:"")).toUpperCase()},Ka=class{constructor(e){this._b=e,this._wahl=e.config.personen,this._knopf=ye("personen",void 0,()=>e.blatt.oeffne("personen")),this._knopf.hidden=!0,e.ecke.append(this._knopf),e.blatt.melde("personen",()=>({titel:"Personen",unter:this._satz(),inhalt:this._alle.map(t=>Ge(t.name,t.text,()=>e.info(t.id)))})),this._alle=[]}ids(e){return Array.isArray(this._wahl)?this._wahl:Object.keys((e==null?void 0:e.states)||{}).filter(t=>t.startsWith("person."))}verbinde(){}_satz(){let e=this._alle.filter(t=>t.da);return e.length?`Zu Hause: ${e.map(t=>t.name).join(", ")}`:this._alle.some(t=>t.da===null)?"Nicht bekannt, ob jemand da ist":"Niemand zu Hause"}aktualisiere(e){var i;this._alle=vM(e,this._wahl);let t=this._alle.filter(r=>r.da),n=JSON.stringify([t,this._satz()]);if(n!==this._sig){this._sig=n,this._knopf.hidden=!this._alle.length,this._knopf.setAttribute("aria-label",this._satz()),this._knopf.title=this._satz();let r=a=>{let l=D("span","person",wM(a.name));if(a.bild){let c=D("img");c.alt="",c.src=a.bild,c.addEventListener("error",()=>c.remove()),l.append(c)}return l},o=t.length>qa?[D("span","person",`+${t.length-qa+1}`)]:[];this._knopf.replaceChildren(...t.length?[...t.slice(0,o.length?qa-1:qa).map(r),...o]:[D("span","niemand",this._alle.some(a=>a.da===null)?"Personen ?":"Niemand da")])}((i=this._b.blatt.offen)==null?void 0:i.art)==="personen"&&this._b.blatt.aktualisiere()}loese(){this._knopf.remove()}};var MM=[["eg","erdgeschoss","parterre"],["og","obergeschoss","1og","1obergeschoss","ersterstock"],["2og","2obergeschoss","zweiterstock"],["ug","untergeschoss","keller","kellergeschoss","kg"],["dg","dachgeschoss"]],tm=/(?:^|[_\- .])(?:boden|floor)[_\- ]+(.+)$/i,SM=new Set(["light","cover","fan","switch","media_player","climate","vacuum","lawn_mower","humidifier"]),AM=new Set(["window","door","opening","garage_door"]),Xr=s=>String(s!=null?s:"").toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]/g,""),Za=(...s)=>{let e=new Set(s.map(Xr).filter(Boolean));for(let t of MM)if(t.some(n=>e.has(n)))for(let n of t)e.add(n);return e},nm=s=>tm.test(s),Ja=(s,e)=>[...s].some(t=>e.has(t));function EM(s,e){let t=Object.entries(e||{}).map(([o,a])=>({id:o,ebene:a.level,namen:Za(a.name,o,...a.aliases||[])})),n=new Map,i=o=>![...n.values()].includes(o.id),r=[["eg",0],["og",1],["2og",2],["ug",-1]];for(let o of s)if(o.stockwerk){let a=t.find(l=>l.namen.has(Xr(o.stockwerk)));a&&n.set(o.id,a.id)}for(let o of s)if(!o.stockwerk){let a=t.find(l=>i(l)&&Ja(l.namen,Za(o.id,o.name)));a&&n.set(o.id,a.id)}for(let o of s)if(!o.stockwerk&&!n.has(o.id)){let a=r.find(([c])=>Za(o.id,o.name).has(c)),l=a&&t.filter(c=>i(c)&&c.ebene===a[1]);(l==null?void 0:l.length)===1&&n.set(o.id,l[0].id)}return n}function TM(s,e,t){var o,a;let n=(a=(o=s.states)==null?void 0:o[e])==null?void 0:a.attributes,i=t.get(e);if(!n||n.device_class===void 0&&n.current_temperature===void 0&&i)return i||{};let r={klasse:n.device_class,grad:(i==null?void 0:i.grad)||Number.isFinite(n.current_temperature),feucht:(i==null?void 0:i.feucht)||Number.isFinite(n.current_humidity)};return t.set(e,r),r}function RM(s){var t,n;let e=new Map;for(let[i,r]of Object.entries(s.entities||{})){if(r.hidden||r.entity_category)continue;let o=r.area_id||((n=(t=s.devices)==null?void 0:t[r.device_id])==null?void 0:n.area_id);o&&e.set(o,[...e.get(o)||[],i])}return e}function CM(s,e,t,n){var h;if(s.bereich===!1)return null;if(s.bereich){let u=Xr(s.bereich);return e.find(f=>f.namen.has(u))||null}let i=t.get(s.etage),r=new Set([s.name,(h=s.boden.match(tm))==null?void 0:h[1]].map(Xr).filter(Boolean)),o=n.get(s.etage),a=u=>u.a.floor_id&&u.a.floor_id!==o&&(o||[...n.values()].includes(u.a.floor_id)),l=new Set([...r].flatMap(u=>[...i].flatMap(f=>[u+f,f+u]))),c=e.filter(u=>!a(u));return c.find(u=>Ja(u.namen,l))||c.find(u=>Ja(u.namen,r)&&o&&u.a.floor_id===o)||c.find(u=>Ja(u.namen,r))||null}function im(s,e,t,n,i=new Map){var v,b,S,k,T,A;let r=new Map(s.etagen.map(M=>[M.id,Za(M.id,M.name)])),o=EM(s.etagen.filter(M=>M.id!==s.uebersicht),t.floors),a=Object.entries(t.areas||{}).map(([M,x])=>({id:M,a:x,namen:new Set([x.name,M,...x.aliases||[]].map(Xr))})),l=new Map(s.raeume.map(M=>[M.boden,M])),c=[];for(let{id:M}of s.etagen){if(M===s.uebersicht)continue;let x=e[M]||[],y=new Set(x.map(C=>C.boden));for(let C of x)c.push({etage:M,boden:C.boden,name:C.name,yaml:C,bereich:(v=l.get(C.boden))==null?void 0:v.bereich});for(let C of n.get(M)||[])y.has(C)||c.push({etage:M,boden:C,name:(b=l.get(C))==null?void 0:b.name,bereich:(S=l.get(C))==null?void 0:S.bereich})}for(let M of c)M.b=CM(M,a,r,o);let h=[];for(let M of new Set(c.map(x=>x.b).filter(Boolean))){let x=c.filter(P=>P.b===M&&!P.bereich),y=c.some(P=>P.b===M&&P.bereich);if(x.length+(y?1:0)<2)continue;let C=y?[]:x.filter(P=>M.a.floor_id&&M.a.floor_id===o.get(P.etage));for(let P of x)(C.length!==1||P!==C[0])&&(P.b=null,C.length!==1&&!y&&h.push(P.boden))}let u=RM(t),f=[],d=new Set([...s.symbole,...s.schalter,...s.rolllaeden,...s.tore,...s.fluegel].map(M=>M.entity).concat(s.raeume.flatMap(M=>M.geraete))),g=M=>{let x=(u.get(M.id)||[]).map(P=>({id:P,bereich:P.split(".")[0],...TM(t,P,i)})),y=(P,N,B,j,F)=>{if(M.a[P])return[{entity:M.a[P],attribute:null}];let q=x.filter(se=>se.bereich==="sensor"&&se.klasse===N),G=x.filter(se=>se.bereich==="climate"&&se[B]);return q.length===1?[{entity:q[0].id,attribute:null}]:!q.length&&G.length===1?[{entity:G[0].id,attribute:j}]:(q.length+G.length&&f.push(`${M.a.name} (${F})`),[])},C=x.filter(P=>(SM.has(P.bereich)||P.bereich==="binary_sensor"&&AM.has(P.klasse))&&!d.has(P.id));return{punkte:y("temperature_entity_id","temperature","grad","current_temperature","Temperatur"),feuchte:y("humidity_entity_id","humidity","feucht","current_humidity","Luftfeuchte"),co2:x.filter(P=>P.bereich==="sensor"&&P.klasse==="carbon_dioxide").map(P=>({entity:P.id,attribute:null})),heizung:x.filter(P=>P.bereich==="climate").map(P=>({entity:P.id,heizt:null})),geraete:C.map(P=>P.id),rollos:C.filter(P=>P.bereich==="cover"&&!["garage","gate","door"].includes(P.klasse)).map(P=>P.id)}},_={},p=new Map(s.raeume.map(M=>[M.boden,M])),m=new Map;for(let M of c){M.b&&!m.has(M.b)&&m.set(M.b,g(M.b));let x=M.b&&m.get(M.b),y=M.yaml;if((y||M.b)&&((T=_[k=M.etage])!=null?T:_[k]=[]).push({...y||{boden:M.boden,name:M.name||M.b.a.name,auto:!0},...Object.fromEntries(["punkte","feuchte","co2","heizung"].map(P=>[P,y!=null&&y[P].length||P==="heizung"&&(y!=null&&y.ohneHeizung)?y[P]:(x==null?void 0:x[P])||[]]))}),!(x!=null&&x.geraete.length))continue;let C=p.get(M.boden);p.set(M.boden,{boden:M.boden,name:(C==null?void 0:C.name)||null,geraete:[...(C==null?void 0:C.geraete)||[],...x.geraete],rollos:x.rollos,nurInfo:x.geraete.filter(P=>P.startsWith("switch."))})}for(let[M,x]of Object.entries(e))(A=_[M])!=null||(_[M]=x);return{etagen:_,raeume:[...p.values()],stock:[...o].map(([M,x])=>[M,String(t.floors[x].name||x)]),bericht:{alle:c.length,da:c.filter(M=>M.b).length,ohne:c.filter(M=>!M.b&&M.bereich!==!1&&!h.includes(M.boden)).map(M=>M.boden),mehrdeutig:h,unklar:f}}}var PM=.9,kM=1.5,Dh=48;function IM(s,e,t,n){return Array.from({length:Dh},(i,r)=>{let o=r/Dh*2*Math.PI,a=PM*(.82+.11*Math.sin(3*o+1)+.07*Math.sin(5*o+2)),l=0;for(;l<a&&s.nummer(t+(l+.05)*Math.cos(o),n+(l+.05)*Math.sin(o))===e;)l+=.05;return[Math.min(l,a)*Math.cos(o),Math.min(l,a)*Math.sin(o)]})}function zM(s){let e=new dt;return e.setAttribute("position",new ut(new Float32Array([0,0,0,...s.flatMap(([t,n])=>[t,0,n])]),3)),e.setIndex(s.flatMap((t,n)=>[0,1+(n+1)%Dh,1+n])),e}var Qa=class{constructor(e){this._b=e;let t=e.config;this._melder=t.symbole.filter(n=>n.gefahr||n.entity.startsWith("binary_sensor.")),this._flecken=new Map,this._takt=n=>this._wachse(n),e.viewer.takt.add(this._takt)}ids(){return this._melder.map(e=>e.entity)}verbinde(e,t){this._flecken.clear(),this._karte=void 0,this._modell=e,this._etage=t,this._boeden=Ai(this._b.config)}_baue(e,t){var c;let n=this._modell.ort(e);this._karte===void 0&&(this._flaechen=this._boeden.map(h=>this._modell.objekt(h)).filter(Boolean).map(h=>({boden:h,...Hn(h)})).filter(h=>h.dreiecke.length),this._karte=this._flaechen.length?oi(this._flaechen.map(h=>h.dreiecke)):null);let i=n&&this._karte?mh(this._karte,n.x,n.z):null;if(!i)return null;let r=t==="wasser",o=this._flaechen[i.nr-1],a=r?zM(IM(this._karte,i.nr,i.x,i.z)):(c=Yi(o.boden))==null?void 0:c.geo;if(!a)return null;let l=new Ze(a,new wt({color:r?"#0277bd":"#d32f2f",transparent:!0,opacity:r?.75:.6,depthWrite:!1,toneMapped:!1,side:ht}));return r&&l.position.set(i.x,o.hoehe+.02,i.z),l.renderOrder=5,l.raycast=()=>{},this._modell.gruppe.add(l),{netz:l,waechst:r}}aktualisiere(e){if(this._etage===this._b.config.uebersicht)return;let t=!1;for(let n of this._melder){if(n.etage!==this._etage)continue;let i=Va(n,e),r=!!i&&$r(n,e);r&&!this._flecken.has(n)&&this._flecken.set(n,this._baue(n,i));let o=this._flecken.get(n);!o||o.an===r||(o.an=r,o.netz.visible=r,o.groesse=r&&o.waechst&&!Pn()?.15:1,o.netz.scale.set(o.groesse,1,o.groesse),t=!0)}t&&this._b.viewer.zeichne()}_wachse(e){let t=!1;for(let n of this._flecken.values()){if(!(n!=null&&n.an)||n.groesse>=1)continue;n.groesse=Math.min(1,n.groesse+e/kM);let i=1-(1-n.groesse)**2;n.netz.scale.set(i,1,i),t=!0}return t}loese(){this._b.viewer.takt.delete(this._takt),this._flecken.clear()}};var LM={toggle:"schalten","more-info":"info",none:"nichts"},NM=/^(light|switch|input_boolean|fan)\./,el=(s,e)=>{if(s==null||s==="auto")return;let t=LM[s]||"info";return t==="schalten"&&!NM.test(e)?"info":t},DM={spot:"kegel",lamp:"rund",linear:"linie"};function UM(s){var t;let e=((t=s.licht)==null?void 0:t.form)||DM[s.light_type];if(e)return{form:e,reichweite:["rund","linie"].includes(e)&&s.light_radius>0?s.light_radius:void 0,staerke:s.light_intensity>0?s.light_intensity/100:void 0,...s.licht}}function tl(s){if(Array.isArray(s))return s.map(tl);if(!s||typeof s!="object"||s instanceof Date)return s;let e="x"in s||"z"in s,t=n=>n==="true"?e?"y":"on":n==="false"&&!e?"off":n;return Object.fromEntries(Object.entries(s).map(([n,i])=>[t(n),tl(i)]))}var sm=s=>!!(s!=null&&s.karte&&!s.etagen);function rm(s){let{karte:e,...t}=s,n=[],i=[],r=new Map,o=new Set,a=new Map((e.floors||[]).flatMap(l=>l.markers||[]).filter(l=>(l==null?void 0:l.light_type)||(l==null?void 0:l.licht)).map(l=>[l.entity,UM(l)]));for(let l of e.floors||[]){let c=l.default_view;n.push({id:l.id,name:l.name,stockwerk:l.stockwerk,modell:l.model,ansicht:c!=null&&c.position&&(c!=null&&c.target)?{kamera:c.position,ziel:c.target}:void 0});for(let h of l.markers||[])h!=null&&h.entity&&i.push({etage:l.id,entity:h.entity,name:h.name,icon:h.icon,x:h.x,y:h.y,z:h.z,art:{value:"wert",icon:"symbol"}[h.marker_display],tippen:el(h.tap_action,h.entity),halten:el(h.hold_action,h.entity),zeigen:h.zeigen});for(let h of l.interactive_objects||[]){if(!(h!=null&&h.entity)||!h.object_name||o.has(h.object_name))continue;o.add(h.object_name);let u=el(h.tap_action,h.entity),f=el(h.hold_action,h.entity),d=Object.fromEntries(Object.entries(h.state_styles||{}).filter(([,m])=>m==null?void 0:m.color).map(([m,v])=>[m,v.color])),g=u==="schalten"&&!!d.on,_={entity:h.entity,objekt:[],tippen:u,halten:f,leuchten:g,...g&&a.get(h.entity)?{licht:a.get(h.entity)}:{},...!g&&Object.keys(d).length?{farben:d}:{}},p=JSON.stringify(_);r.has(p)||r.set(p,_),r.get(p).objekt.push(h.object_name)}}return{...t,etagen:n,symbole:i,schalter:[...r.values()]}}var OM=zn.filter(s=>s!=="wasser"),om=["schalten","info","nichts"],rl=["light","switch","input_boolean","fan"],xe=s=>{throw new Error(`ha-live-twin: ${s}`)},At=(s,e)=>s==null?[]:(Array.isArray(s)||xe(`'${e}' muss eine Liste sein`),s),am=(s,e)=>((!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite))&&xe(`'${e}' braucht drei Zahlen [x, y, z]`),[...s]),nl=(s,e,t)=>s==null?e:(om.includes(s)||xe(`'${t}' kennt nur ${om.join(", ")}`),s),lt=(s,e)=>((typeof s!="string"||!/^[a-z_]+\.[a-z0-9_]+$/.test(s))&&xe(`${e}: 'entity' fehlt oder ist ung\xFCltig`),s),mt=(s,e,t)=>{let n=s==null?e:Number(s);return Number.isFinite(n)||xe(`'${t}' muss eine Zahl sein`),n},lm=(s,e)=>(/^#[0-9a-f]{6}$/i.test(s)||xe(`${e}: Farben brauchen die Form "#ffd9a0"`),s),cm=s=>rl.includes(s.split(".")[0])?"schalten":"info",sl=(s,e)=>(s==="schalten"&&!rl.includes(e.split(".")[0])&&xe(`${e}: 'schalten' geht nur bei ${rl.join(", ")}`),s),ol=(s,e,t)=>s.objekt?{objekt:String(s.objekt)}:[s.x,s.y,s.z].every(n=>Number.isFinite(n))?{x:s.x,y:s.y,z:s.z}:(t&&xe(`${e}: 'objekt' oder x, y, z fehlt`),{}),il={kegel:{reichweite:5,staerke:.6},pendel:{reichweite:5,staerke:.6},rund:{reichweite:3,staerke:.6},linie:{reichweite:3,staerke:.5}};function FM(s,e){var i;if(s===!1||(s==null?void 0:s.form)==="aus")return null;let t=(i=s==null?void 0:s.form)!=null?i:"rund";il[t]||xe(`${e}: 'licht.form' kennt nur ${Object.keys(il).join(", ")}, aus`);let n=(r,o)=>{let a=mt(s==null?void 0:s[r],o,`licht.${r}`);return a>0||xe(`${e}: 'licht.${r}' muss gr\xF6\xDFer als 0 sein`),a};return{form:t,reichweite:n("reichweite",il[t].reichweite),staerke:n("staerke",il[t].staerke),oeffnung:Math.min(170,n("oeffnung",55))}}function hm(s,e,t){var a;let n=typeof s=="string"?{entity:s}:s||{},i=`${t} ${e}`,r=lt(n.entity,i);!r.startsWith("sensor.")&&!n.attribute&&xe(`${i}: ${r} ist kein sensor`);let o=n.x!==void 0||n.z!==void 0;return{entity:r,attribute:(a=n.attribute)!=null?a:null,...o?{x:mt(n.x,NaN,"x"),z:mt(n.z,NaN,"z")}:{}}}function BM(s){var n,i;let e=`Heizung ${(n=s.name)!=null?n:s.boden}`;return(s.heizung===!1?[]:[].concat((i=s.heizung)!=null?i:(s.punkte||[]).filter(r=>String(r.entity).startsWith("climate.")).map(({entity:r,x:o,z:a})=>({entity:r,x:o,z:a})))).map(r=>{var h;let o=typeof r=="string"?{entity:r}:r||{},a=String((h=o.entity)!=null?h:"").startsWith("climate.");o.entity&&!a&&o.heizt&&xe(`${e}: 'entity' muss ein climate sein, der Stellantrieb steht unter 'heizt'`),!o.entity&&!o.heizt&&xe(`${e}: 'entity' oder 'heizt' fehlt`);let l=a||!o.entity?o.heizt:o.entity,c=o.x!==void 0||o.z!==void 0;return{entity:a?lt(o.entity,e):null,heizt:l?lt(l,e):null,...c?{x:mt(o.x,NaN,"x"),z:mt(o.z,NaN,"z")}:{}}})}function HM(s){var c,h,u;if(!s)return null;let e=mt(s.min,16,"waerme.min"),t=mt(s.max,24,"waerme.max");t>e||xe("'waerme.max' muss gr\xF6\xDFer als 'waerme.min' sein");let n=(c=s.feuchte)!=null?c:{},i=mt(n.min,30,"waerme.feuchte.min"),r=mt(n.max,70,"waerme.feuchte.max");r>i||xe("'waerme.feuchte.max' muss gr\xF6\xDFer als 'waerme.feuchte.min' sein");let o=mt((h=s.co2)==null?void 0:h.warnung,1e3,"waerme.co2.warnung"),a=mt((u=s.co2)==null?void 0:u.alarm,2e3,"waerme.co2.alarm");o>400&&a>o||xe("'waerme.co2' braucht 400 < warnung < alarm");let l={};for(let[f,d]of Object.entries(s.etagen||{}))l[f]=At(d,`waerme.etagen.${f}`).map(g=>{var _,p,m,v;return{name:String((_=g.name)!=null?_:g.boden),boden:String((p=g.boden)!=null?p:xe(`W\xE4rme ${f}: 'boden' fehlt`)),punkte:At(g.punkte,"punkte").map(b=>{var S;return{entity:lt(b.entity,`W\xE4rme ${g.name}`),attribute:(S=b.attribute)!=null?S:null,x:mt(b.x,NaN,"x"),z:mt(b.z,NaN,"z")}}),feuchte:[].concat((m=g.feuchte)!=null?m:[]).map(b=>{var S;return hm(b,(S=g.name)!=null?S:g.boden,"Feuchte")}),co2:[].concat((v=g.co2)!=null?v:[]).map(b=>{var S;return hm(b,(S=g.name)!=null?S:g.boden,"CO\u2082")}),heizung:BM(g),ohneHeizung:g.heizung===!1}});return{min:e,max:t,feuchte:{min:i,max:r},co2:{warnung:o,alarm:a},etagen:l,start:s.start===!0,hoehe:mt(s.hoehe,1.4,"waerme.hoehe")}}function VM(s){if(!s)return null;let e=new Set,t=At(s.geraete,"zwilling.geraete").map((n,i)=>{var u,f;n!=null&&n.id||xe(`Ger\xE4t ${i+1}: 'id' fehlt`);let r=String(n.id);e.has(r)&&xe(`Ger\xE4t '${r}' ist doppelt`),e.add(r);for(let d of[n.entity,(u=n.wartung)==null?void 0:u.entity,...n.werte||[],...(n.stoerung||[]).map(g=>g.entity)])d&&lt(d,`Ger\xE4t ${r}`);let{x:o,y:a,z:l,objekt:c,...h}=n;return{...h,id:r,etage:String((f=n.etage)!=null?f:""),...ol(n,`Ger\xE4t ${r}`,!1)}});return{batterie:mt(s.batterie_min,15,"batterie_min"),offline:mt(s.offline_minuten,10,"offline_minuten")*6e4,hoehen:{...s.hoehen},ignorieren:new Set(s.ignorieren||[]),geraete:t}}var sr=(s,e)=>{let t=lt(s,e);return t.startsWith("sensor.")||xe(`${e}: ${t} ist kein sensor`),t};function GM(s,e){var l,c;if(!s)return null;let t=s===!0?{}:s,n=h=>typeof h=="string"?{entity:h}:h||{},i=(h,u)=>{h.etage!==void 0&&!e.has(String(h.etage))&&xe(`${u}: 'etage: ${h.etage}' gibt es nicht`);let f=ol(h,u,!1);return Object.keys(f).length?{...f,etage:h.etage===void 0?void 0:String(h.etage)}:null},r=(h,u,f,d)=>{if(!h)return null;let g=n(h),_=i(g,u),p=g.stand?{stand:sr(g.stand,`${u}.stand`)}:{};return g.entity?{entity:sr(g.entity,u),umgekehrt:g.umgekehrt===!0,ort:_,...p}:(g[f]||xe(`${u}: 'entity' oder '${f}' und '${d}' fehlt`),{plus:sr(g[f],`${u}.${f}`),minus:g[d]?sr(g[d],`${u}.${d}`):null,ort:_,...p})},o=(h,u)=>{let f=n(h);return{entity:sr(f.entity,u),name:f.name?String(f.name):null,ort:i(f,u)}};return{automatisch:![t.netz,t.akku,t.haus,...[].concat((l=t.pv)!=null?l:[])].some(Boolean),pv:[].concat((c=t.pv)!=null?c:[]).map((h,u)=>o(h,`energie.pv ${u+1}`)),netz:r(t.netz,"energie.netz","bezug","einspeisung"),akku:r(t.akku,"energie.akku","entladen","laden"),haus:t.haus?o(t.haus,"energie.haus"):null,verbraucher:t.verbraucher===void 0||t.verbraucher===null?null:At(t.verbraucher,"energie.verbraucher").map((h,u)=>o(h,`energie.verbraucher ${u+1}`))}}function WM(s,e){if(!s)return null;let t=typeof s=="string"?{entity:s}:s,n=lt(t.entity,`${e}.kamera`);return/^(camera|image)\./.test(n)||xe(`${e}: 'kamera' braucht camera oder image`),t.schalter&&sl("schalten",lt(t.schalter,`${e}.kamera.schalter`)),{entity:n,schalter:t.schalter||null}}var $M=["laub","immergruen","rasen","gras","blueten"];function XM(s){if(!s)return null;let e=s===!0?{}:typeof s=="string"?{zeigen:s}:s,t=e.zeigen===void 0?null:String(e.zeigen).toLowerCase();t!==null&&!(t in Ih)&&xe(`jahreszeiten: '${e.zeigen}' kenne ich nicht, m\xF6glich sind fr\xFChling, sommer, herbst, winter`);let n=i=>{var r;return[].concat((r=e[i])!=null?r:[]).map(String)};return{fest:t===null?null:Ih[t],arten:Object.fromEntries($M.map(i=>[i,n(i)])),ignorieren:n("ignorieren")}}function jM(s,e){let t=new Set;return At(s,"laeuft").map((n,i)=>{let r=n!=null&&n.name?String(n.name):null,o=`laeuft ${r||i+1}`,a=`laeuft|${r||i}`;t.has(a)&&xe(`${o}: 'name' ist doppelt`),t.add(a),(n==null?void 0:n.etage)!==void 0&&!e.has(String(n.etage))&&xe(`${o}: 'etage: ${n.etage}' gibt es nicht`);let l=n!=null&&n.boden?{boden:String(n.boden)}:ol(n||{},o,!1);Object.keys(l).length||xe(`${o}: 'boden', 'objekt' oder x, y, z fehlt`),l.x!==void 0&&n.etage===void 0&&xe(`${o}: zu x, y, z geh\xF6rt 'etage'`);let c=h=>h==null?null:[].concat(h).map(u=>u===!0?"on":u===!1?"off":String(u));return{id:a,name:r,zustand:n.zustand||!n.leistung?lt(n.zustand,`${o}.zustand`):null,leistung:n.leistung?sr(n.leistung,`${o}.leistung`):null,fortschritt:n.fortschritt?lt(n.fortschritt,`${o}.fortschritt`):null,ende:n.ende?lt(n.ende,`${o}.ende`):null,kamera:WM(n.kamera,o),ueber:n.ueber===void 0?n.zustand?null:5:mt(n.ueber,null,`${o}.ueber`),an:c(n.an),fertig:c(n.fertig),...l,...n.etage===void 0?{}:{etage:String(n.etage)}}})}var um=["temperatur","gefuehlt","feuchte","uv","wind","windrichtung","regen","schneehoehe","einstrahlung"];function YM(s,e){var i,r;if(!s)return null;let t=typeof s=="string"?{entity:s}:s;t.entity&&!lt(t.entity,"wetter").startsWith("weather.")&&xe(`wetter: ${t.entity} ist keine weather-Entit\xE4t`);let n={entity:(i=t.entity)!=null?i:null,effekte:t.effekte!==!1,bewegung:(r=t.bewegung)!=null?r:!e};for(let o of um)n[o]=t[o]?lt(t[o],`wetter.${o}`):null,n[o]&&!(o==="regen"?/^(sensor|binary_sensor)\./:/^sensor\./).test(n[o])&&xe(`wetter.${o}: ${n[o]} ist kein sensor`);return!n.entity&&!um.some(o=>n[o])&&xe("wetter: 'entity' fehlt, z. B. entity: weather.beispiel_wetter"),n}var qM=[...rl,"media_player"];function KM(s,e){var o;if(!s)return null;let t=s===!0?{}:s,n=(a,l)=>At(t[a],`gute_nacht.${a}`).map(c=>(l&&!l.includes(lt(c,`gute_nacht.${a}`).split(".")[0])&&xe(`gute_nacht.${a}: ${c} geht nicht, m\xF6glich sind ${l.join(", ")}`),lt(c,`gute_nacht.${a}`))),i=n("aus",qM),r=n("an_lassen");for(let a of i)(r.includes(a)||e.includes(a))&&xe(`gute_nacht.aus: ${a} steht auch unter '${r.includes(a)?"an_lassen":"nachfragen"}'`);return t.skript&&!/^(script|scene)\./.test(lt(t.skript,"gute_nacht.skript"))&&xe("'gute_nacht.skript' geht nur mit script oder scene"),{aus:i,an_lassen:r,rolllaeden:t.rolllaeden===!0,skript:(o=t.skript)!=null?o:null}}function ZM(s,e,t,n){var o,a,l;if(!s)return null;let i=mt(s.nach,5,"ruhe.nach");i>0||xe("'ruhe.nach' muss gr\xF6\xDFer als 0 sein (Minuten)");let r=String((a=(o=s.etage)!=null?o:t)!=null?a:n);return e.has(r)||xe(`'ruhe.etage: ${r}' gibt es nicht`),s.temperatur&&!/^(sensor|weather)\./.test(lt(s.temperatur,"ruhe.temperatur"))&&xe("'ruhe.temperatur' geht nur mit sensor oder weather"),{nach:i*6e4,etage:r,temperatur:(l=s.temperatur)!=null?l:null,wecken:At(s.wecken,"ruhe.wecken").map(c=>lt(c,"ruhe.wecken")),handy:s.handy===!0}}function al(s){var v,b,S,k,T,A,M;(!s||typeof s!="object")&&xe("Konfiguration fehlt");let e=tl(s),t=sm(e)?rm(e):e,n=At(t.etagen,"etagen").map((x,y)=>{var P;x!=null&&x.id||xe(`Etage ${y+1}: 'id' fehlt`),(!x.modell||typeof x.modell!="string")&&xe(`Etage '${x.id}': 'modell' fehlt`);let C=x.ansicht?{kamera:am(x.ansicht.kamera,"ansicht.kamera"),ziel:am(x.ansicht.ziel,"ansicht.ziel")}:null;return{id:String(x.id),name:String((P=x.name)!=null?P:x.id),titel:x.titel?String(x.titel):null,modell:x.modell,ansicht:C,ohneName:x.name===void 0,stockwerk:x.stockwerk===void 0?null:String(x.stockwerk)}});n.length||xe("'etagen' fehlt oder ist leer"),new Set(n.map(x=>x.id)).size!==n.length&&xe("Etagen-IDs m\xFCssen eindeutig sein");let i=new Set,r=At(t.schalter,"schalter").map((x,y)=>{var j,F,q;lt(x==null?void 0:x.entity,`Schalter ${y+1}`);let C=[].concat((j=x.objekt)!=null?j:[]).map(String);C.length||xe(`${x.entity}: 'objekt' fehlt`);for(let G of C)i.has(G)&&xe(`Objekt '${G}' ist doppelt vergeben`),i.add(G);x.farbe!==void 0&&lm(x.farbe,x.entity);let P=x.farben?new Map(Object.entries(x.farben).map(([G,se])=>[G,lm(se,x.entity)])):null;P&&x.leuchten&&xe(`${x.entity}: 'leuchten' und 'farben' schlie\xDFen sich aus`);let N=x.entity.split(".")[0],B=sl(nl(x.tippen,cm(x.entity),"tippen"),x.entity);return{entity:x.entity,objekte:C,name:x.name?String(x.name):null,tippen:B,halten:nl(x.halten,"info","halten"),leuchten:(F=x.leuchten)!=null?F:N==="light"&&!P,farben:P,licht:FM(x.licht,x.entity),farbe:(q=x.farbe)!=null?q:null}}),o=new Set(n.map(x=>x.id)),a=(x,y,C,P=[C])=>{let N=lt(x==null?void 0:x.entity,y);/^(binary_sensor|sensor)\./.test(N)||xe(`${y} ${N}: geht nur mit binary_sensor oder sensor`),P.includes(C)||xe(`${y} ${N}: 'art' kennt nur ${P.join(", ")}`);let B=x.zustand===void 0?N.startsWith("sensor.")?xe(`${y} ${N}: 'zustand' fehlt, z. B. zustand: wet`):["on"]:[].concat(x.zustand);return{etage:x.etage,entity:N,name:x.name,icon:x.icon,objekt:x.objekt,x:x.x,y:x.y,z:x.z,zeigen:x.zeigen,art:"symbol",gefahr:{art:C,zustand:B}}},l=[...At(t.leckagen,"leckagen").map((x,y)=>a(x,`Leckage ${y+1}`,"wasser")),...At(t.rauchmelder,"rauchmelder").map((x,y)=>{var C;return a(x,`Rauchmelder ${y+1}`,(C=x==null?void 0:x.art)!=null?C:"rauch",OM)})],c=[...At(t.symbole,"symbole"),...l].map((x,y)=>{var B,j,F;let C=lt(x==null?void 0:x.entity,`Symbol ${y+1}`),P=String((B=x.etage)!=null?B:"");o.has(P)||xe(`Symbol ${C}: 'etage: ${P}' gibt es nicht`),x.art!==void 0&&!["symbol","wert"].includes(x.art)&&xe(`Symbol ${C}: 'art' kennt nur symbol, wert`),x.zeigen!==void 0&&!["immer","geraete"].includes(x.zeigen)&&xe(`Symbol ${C}: 'zeigen' kennt nur immer, geraete`);let N=C.split(".")[0];return{zeigen:(j=x.zeigen)!=null?j:null,gefahr:l.includes(x)?x.gefahr:null,id:`${P}|${C}|${y}`,etage:P,entity:C,name:x.name?String(x.name):null,icon:x.icon?String(x.icon):null,art:(F=x.art)!=null?F:N==="climate"||N==="sensor"&&!x.icon?"wert":"symbol",tippen:sl(nl(x.tippen,cm(C),"tippen"),C),halten:nl(x.halten,"info","halten"),...ol(x,`Symbol ${C}`,!0)}}),h=(x,y)=>At(x,y).map(C=>(C!=null&&C.objekt||xe(`${y}: 'objekt' fehlt`),{...C,objekt:String(C.objekt),entity:lt(C.entity,`${y} ${C.objekt}`)})),u=new Set([...At(t.rolllaeden,"rolllaeden"),...At(t.tore,"tore")].map(x=>String(x==null?void 0:x.objekt))),f=At(t.raeume,"raeume").map((x,y)=>(x!=null&&x.boden||xe(`Raum ${y+1}: 'boden' fehlt`),{boden:String(x.boden),name:x.name?String(x.name):null,...x.bereich===void 0?{}:{bereich:x.bereich===!1?!1:String(x.bereich)},geraete:At(x.geraete,`raeume ${x.boden}: geraete`).map(C=>lt(C,`Raum ${x.boden}`))})),d=t.start===void 0?n[0].id:String(t.start);n.some(x=>x.id===d)||xe(`'start: ${d}' ist keine Etage`),t.leistung!==void 0&&!["normal","niedrig"].includes(t.leistung)&&xe("'leistung' kennt nur normal, niedrig");let g=t.uebersicht?String(t.uebersicht):o.has("haus")?"haus":null,_=At(t.nachfragen,"nachfragen").map(x=>(sl("schalten",lt(x,"nachfragen")),x)),p=t.licht||{},m=(v=t.sonne)!=null?v:{};return{etagen:n,sonne:{an:m!==!1&&((b=m.an)!=null?b:t.leistung!=="niedrig"),nord:mt(m.nord,0,"sonne.nord"),regler:(S=m.regler)!=null?S:!0},licht:{kegel:(k=p.kegel)!=null?k:t.leistung!=="niedrig",schatten:(T=p.schatten)!=null?T:!0,tag:mt(p.tag,1,"licht.tag"),nacht:mt(p.nacht,.25,"licht.nacht"),raeume:At(p.raeume,"licht.raeume").map(String)},schalter:r,symbole:c,bewegung:t.bewegung!==!1,raeume:f,draufsicht:{an:t.draufsicht!==!1,start:t.draufsicht==="start"},raumblatt:t.raumblatt!==!1,bereiche:t.bereiche===!0,musik:t.musik!==!1,mond:t.mond!==!1,jahreszeiten:XM(t.jahreszeiten),laeuft:jM(t.laeuft,o),personen:t.personen?t.personen===!0?!0:At(t.personen,"personen").map(x=>{let y=lt(x,"personen");return y.startsWith("person.")||xe(`personen: ${y} ist keine person`),y}):null,waerme:HM(t.waerme||(t.bereiche===!0?{}:null)),zwilling:VM(t.zwilling||(l.length?{}:null)),rolllaeden:h(t.rolllaeden,"rolllaeden"),tore:h(t.tore,"tore").map(x=>({...x,winkel:mt(x.winkel,84,"winkel"),einschub:mt(x.einschub,1.5,"einschub")})),fluegel:At(t.fluegel,"fluegel").map((x,y)=>{var B,j;let C=[].concat((B=x==null?void 0:x.objekt)!=null?B:[]).map(String),P=`fluegel ${(j=C[0])!=null?j:y+1}`;C.length||xe(`${P}: 'objekt' fehlt`);let N=mt(x.winkel,75,`${P}: winkel`);(!N||Math.abs(N)>180)&&xe(`${P}: 'winkel' geht von -180 bis 180, nicht 0`);for(let F of C)u.has(F)&&xe(`Objekt '${F}' ist doppelt vergeben`),u.add(F);return{objekte:C,entity:lt(x.entity,P),name:x.name?String(x.name):null,winkel:N}}),uebersicht:g,wetter:YM(t.wetter,t.leistung==="niedrig"),energie:GM(t.energie,o),nachfragen:_,gute_nacht:KM(t.gute_nacht,_),ruhe:ZM(t.ruhe,o,g,d),start:d,hoehe:typeof t.hoehe=="number"?`${t.hoehe}px`:String((A=t.hoehe)!=null?A:"min(80vh, 700px)"),hintergrund:t.hintergrund?String(t.hintergrund):null,leistung:(M=t.leistung)!=null?M:"normal"}}var ll=class{constructor(e){var n,i,r,o,a,l,c,h;this._b=e,this._gesehen=new Set,this._gefunden=new Set,this._knopf=ye("info","v0.28.0",()=>e.blatt.oeffne("diagnose")),this._knopf.setAttribute("aria-label","Diagnose"),e.unten.append(this._knopf),e.blatt.melde("diagnose",()=>this._seite());let t=e.config;this._objekte=[...new Set([...t.schalter.flatMap(u=>u.objekte),...t.rolllaeden.map(u=>u.objekt),...t.tore.map(u=>u.objekt),...t.fluegel.flatMap(u=>u.objekte),...t.symbole.map(u=>u.objekt),...(((n=t.zwilling)==null?void 0:n.geraete)||[]).map(u=>u.objekt),...Object.values(((i=t.waerme)==null?void 0:i.etagen)||{}).flat().map(u=>u.boden)].filter(Boolean))],this._entitaeten=[...new Set([...t.schalter,...t.symbole,...t.rolllaeden,...t.tore,...t.fluegel,...((r=t.zwilling)==null?void 0:r.geraete)||[]].map(u=>u.entity).concat(Object.values(((o=t.waerme)==null?void 0:o.etagen)||{}).flat().flatMap(u=>[...In(u).map(f=>f.entity),...ri(u)]),(((a=t.zwilling)==null?void 0:a.geraete)||[]).flatMap(u=>u.werte||[]),t.laeuft.flatMap(u=>[u.zustand,u.leistung,u.fortschritt,u.ende].filter(Boolean)),t.nachfragen,((l=t.gute_nacht)==null?void 0:l.aus)||[],((c=t.gute_nacht)==null?void 0:c.an_lassen)||[],((h=t.gute_nacht)==null?void 0:h.skript)||[]).filter(Boolean))]}ids(){return[]}verbinde(e,t){this._etage=t,this._modell=e,this._gesehen.add(t);for(let n of this._objekte)e.objekt(n)&&this._gefunden.add(n)}aktualisiere(e){this._hass=e,this._knopf.hidden=this._b.modus!=="geraete"}zeilen(){var l,c;let e=this._b.config,t=((l=this._hass)==null?void 0:l.states)||{},n=e.schalter.filter(h=>h.leuchten).map(h=>h.entity),i=new Set(n.filter(h=>{var u;return((u=t[h])==null?void 0:u.state)==="on"})),r=e.symbole.filter(h=>h.etage===this._etage),o=this._objekte.filter(h=>!this._gefunden.has(h)),a=this._gesehen.size===e.etagen.length;return[["Version","0.28.0"],["Etage",this._b.etagenName(this._etage)],["Symbole",`${r.filter(h=>t[h.entity]).length} von ${r.length} in HA`],["Lampen an",`${i.size} von ${new Set(n).size}`],["Rolll\xE4den",`${e.rolllaeden.filter(h=>t[h.entity]).length} von ${e.rolllaeden.length} in HA, ${e.rolllaeden.filter(h=>{var u;return(u=this._modell)==null?void 0:u.objekt(h.objekt)}).length} im Modell dieser Etage`],...e.rolllaeden.filter(h=>t[h.entity]).map(h=>{var u,f;return[h.entity,`${t[h.entity].state}, Position ${(f=(u=t[h.entity].attributes)==null?void 0:u.current_position)!=null?f:"fehlt"}`]}),...this._b.lage.garten?[["Jahreszeit",this._b.lage.garten.stand()]]:[],...e.ausBereichen?[["Stockwerke",e.ausBereichen.stock.map(([h,u])=>`${h}: ${u}`).join(", ")||"keins zugeordnet"],["R\xE4ume mit Bereich",`${e.ausBereichen.bericht.da} von ${e.ausBereichen.bericht.alle}, Etagen erst nach dem ersten \xD6ffnen`],["Ohne Bereich",e.ausBereichen.bericht.ohne.join(", ")||"keine"],["Bereich nicht eindeutig",e.ausBereichen.bericht.mehrdeutig.join(", ")||"keine"],["Mehrere F\xFChler, keiner gew\xE4hlt",e.ausBereichen.bericht.unklar.join(", ")||"keine"]]:[],...e.fluegel.length?[["Fl\xFCgel ohne Scharnier",((c=this._b.lage.ohneScharnier)==null?void 0:c.join(", "))||"keine auf dieser Etage"]]:[],["Nicht in HA",this._entitaeten.filter(h=>!t[h]).join(", ")||"keine"],["Nicht im Modell",a?o.join(", ")||"keine":"erst nach dem \xD6ffnen aller Etagen bekannt"]]}_seite(){let e=this.zeilen();return{titel:"Diagnose",unter:"Hilft, wenn etwas nicht angezeigt wird",inhalt:[...e.map(([t,n])=>Ge(t,String(n))),this._b.kopierKnopf("Diagnose kopieren",()=>e.map(t=>t.join(": ")).join(`
`))]}}loese(){this._knopf.remove()}};var Uh=s=>typeof s=="string"&&s.startsWith("sensor.")?s:null,JM={solar:"Solar",grid:"Netz",battery:"Akku",home:"Haus"};function fm(s){let e={solar:[],grid:[],battery:[],home:[]},t=[];for(let a of(s==null?void 0:s.energy_sources)||[]){if(!e[a==null?void 0:a.type])continue;let l=Uh(a.stat_rate);l?e[a.type].push({entity:l,umgekehrt:!1,name:a.name?String(a.name):null,ort:null,...Uh(a.stat_soc)?{stand:a.stat_soc}:{}}):t.push(a.name?String(a.name):JM[a.type])}let n=a=>a.length>1?{teile:a,ort:null}:a[0]||null,i=((s==null?void 0:s.device_consumption)||[]).filter(a=>Uh(a==null?void 0:a.stat_rate)),r=new Set(i.map(a=>a.stat_consumption)),o=a=>a.included_in_stat&&r.has(a.included_in_stat);return{pv:e.solar,netz:n(e.grid),akku:n(e.battery),haus:e.home[0]||null,fehlt:[...new Set(t)],geraete:i.filter(a=>!o(a)).map(a=>({entity:a.stat_rate,name:a.name?String(a.name):null})),ohne:i.filter(o).map(a=>a.stat_rate)}}var QM="http://www.w3.org/2000/svg",cl=18,hl=(s,e)=>{let t=document.createElementNS(QM,s);return e&&t.setAttribute("class",e),t};function eS(s,e,t){let n=e+(t-e)*.55,[i,r,o,a,l,c]=[0,0,0,0,0,0];for(let u=0;u+8<s.length;u+=9){let f=(s[u+1]+s[u+4]+s[u+7])/3;if(f<n)continue;let[d,g,_,p,m,v]=[s[u+3]-s[u],s[u+4]-s[u+1],s[u+5]-s[u+2],s[u+6]-s[u],s[u+7]-s[u+1],s[u+8]-s[u+2]],b=Math.hypot(g*v-_*m,_*p-d*v,d*m-g*p),S=(s[u]+s[u+3]+s[u+6])/3,k=(s[u+2]+s[u+5]+s[u+8])/3;i+=b,a+=b*f,r+=b*S,o+=b*k,l+=b*S*S,c+=b*k*k}if(!i)return null;r/=i,o/=i;let h=(u,f)=>Math.max(2,Math.sqrt(Math.max(0,u/i-f*f)));return{x:r,y:a/i,z:o,bx:h(l,r),bz:h(c,o)}}var ul=class{constructor(e){this._b=e,this._c=e.config,this._linien=new Map,this._ruhig=Pn()||e.config.leistung==="niedrig",this._bild=hl("svg","stromlinien"),this._bild.setAttribute("aria-hidden","true"),this._bild.style.display="none",e.schilder.ebene.prepend(this._bild),this._knopf=dn("strom",pt("strom"),"Strom",()=>this._schalte()),this._knopf.append(D("span","watt","Strom")),this._wert=ye("stromwert",void 0,()=>e.blatt.oeffne("strom")),this._wert.append(pt("strom"),D("span","","")),this._wert.hidden=!0,e.ecke.append(this._wert),this._karte=ye("strominfo",void 0,()=>e.blatt.oeffne("strom")),this._satz=D("strong","",""),this._karte.append(this._satz,D("span","","")),this._karte.hidden=!0,e.leiste.append(this._knopf),e.unten.append(this._karte),e.blatt.melde("strom",()=>this._seite()),this._nach=()=>this._lege(),e.viewer.nachBild.add(this._nach)}get _an(){return this._b.modus==="strom"}ids(e){let t=e==null?void 0:e.entities;return(!this._liste||this._reg!==t)&&(this._reg=t,this._liste=Hp(e,this._c),this._ids=["sun.sun",...new Set([...Ah(this._c.energie),...this._liste.flatMap(n=>[...n.fest,...n.dazu])])]),this._ids}verbinde(e,t){this._modell=e,this._etage=t,this._orte=null,this._sig=""}aktualisiere(e){var l;this.ids(e),this._hass=e,this._gefragt||this._frage(),this._stand=Bp(e,this._c),this._wer=Vp(e,this._c,this._liste);let{haus:t}=this._stand,n=this._an,i=Gp(this._stand),r=t&&t.w!==null?Ot(t.w):"Strom";this._knopf.lastChild.textContent!==r&&(this._knopf.lastChild.textContent=r),this._wert.lastChild.textContent!==r&&(this._wert.lastChild.textContent=r),this._wert.hidden=r==="Strom",this._wert.setAttribute("aria-label",`Verbrauch jetzt: ${r}`),this._knopf.setAttribute("aria-label",`Strom, ${i}`),this._knopf.setAttribute("aria-pressed",String(n)),this._karte.hidden=!n;let o=Eh(this._stand),a=`${o===null?"":`Gerade ${o} % autark. `}Was braucht Strom?`;this._karte.lastChild.textContent!==a&&(this._karte.lastChild.textContent=a),this._satz.textContent!==i&&(this._satz.textContent=i),this._zeichneLinien(n&&this._etage===this._b.config.uebersicht),this._b.schilder.setze("strom",n?this._etage===this._b.config.uebersicht?this._knoten():this._hier():[]),((l=this._b.blatt.offen)==null?void 0:l.art)==="strom"&&this._b.blatt.aktualisiere()}async _frage(){var n;if(!this._c.energie.automatisch||!((n=this._hass)!=null&&n.callWS))return;this._gefragt=!0;let e;try{e=fm(await this._hass.callWS({type:"energy/get_prefs"}))}catch{return}let t=JSON.stringify(e);this._weg||t===this._ha||(this._ha=t,this._c={...this._c,energie:{...this._c.energie,...e}},this._liste=null,this._orte=null,this._sig="",this._modell&&this.aktualisiere(this._hass))}_schalte(){if(this._an){this._b.blatt.zeigt("strom")&&this._b.blatt.schliesse(),this._b.setzeModus("normal");return}this._frage(),this._b.setzeModus("strom");let{uebersicht:e}=this._b.config;e&&this._etage!==e&&!this._hier().length&&this._b.wechsle(e)}_hier(){return(this._wer||[]).filter(e=>{var t;return((t=e.ort)==null?void 0:t.etage)===this._etage&&e.w!==null}).map(e=>{var n;let t=(n=this._modell)==null?void 0:n.ort(e.ort);return t&&{id:e.entity,p:t,text:`${e.name} ${Ot(e.w)}`,ganz:!0,klasse:`kwatt${e.w<1?" weg":""}`,titel:`${e.name}: ${Ot(e.w)}`,tippen:()=>this._b.info(e.entity),halten:()=>this._b.info(e.entity)}}).filter(Boolean)}_stelle(e){var n;if(!e)return null;if(e.objekt)return this._modell.ort(e);if(!Number.isFinite(e.x))return null;let t=!e.etage||e.etage===this._etage?0:Number((n=this._b.config.zwilling)==null?void 0:n.hoehen[e.etage]);return Number.isFinite(t)?new I(e.x,e.y+t,e.z):null}_plaetze(){var a,l,c;if(this._orte)return this._orte;let{energie:e}=this._c,{min:t,max:n}=this._modell.kasten,i=eS(kn(this._modell.netze),t.y,n.y)||{x:(t.x+n.x)/2,y:n.y,z:(t.z+n.z)/2,bx:(n.x-t.x)/4,bz:(n.z-t.z)/4},r=h=>t.y+(i.y-t.y)*h,o=new Map([["haus",this._stelle((a=e.haus)==null?void 0:a.ort)||new I(i.x,r(.3),i.z)]]);return e.pv.forEach((h,u)=>o.set(`pv${u}`,this._stelle(h.ort)||this._stelle(er(this._c,h.entity))||new I(i.x+(u-(e.pv.length-1)/2)*i.bx,i.y+.3,i.z-i.bz))),o.set("netz",this._stelle((l=e.netz)==null?void 0:l.ort)||new I(i.x-i.bx*2,r(.15),i.z+i.bz*1.7)),o.set("akku",this._stelle((c=e.akku)==null?void 0:c.ort)||new I(i.x+i.bx*1.8,r(.15),i.z+i.bz*1.8)),this._orte=o}_knoten(){let{pv:e,netz:t,akku:n,haus:i}=this._stand,r=this._plaetze(),o=()=>this._b.blatt.oeffne("strom"),a=(l,c,h,u,f,d=o)=>({id:l,p:r.get(l),text:`${c} ${h===null?"\u2013":Ot(h)}`,ganz:!0,rand:!0,klasse:`kwatt ${u}${h===null?" weg":""}`,titel:`${c}: ${h===null?"kein Wert":Ot(h)}`,rang:f,tippen:d,halten:d});return[...e.map((l,c)=>a(`pv${c}`,l.name,l.w,"pv",1,()=>this._b.info(l.entity))),...t?[a("netz",t.w<-pn?"Ins Netz":"Netz",t.w,t.w<-pn?"pv":"netz",1)]:[],...n?[a("akku",n.w<-pn?"Akku l\xE4dt":"Akku",n.w,"akku",1)]:[],...i?[a("haus","Haus",i.w,"haus",2)]:[]]}_zeichneLinien(e){if(this._bild.style.display=e?"":"none",this._zeigen=e,!e)return;let t=new Set;for(let n of Wp(this._stand)){t.add(n.id);let i=this._linien.get(n.id);i||(i={g:hl("g"),wege:["rand","ader","strom"].map(a=>hl("path",a)),pfeil:hl("path","pfeil")},i.pfeil.setAttribute("d","M-5 -7L4 0L-5 7"),i.g.append(...i.wege,i.pfeil),this._bild.append(i.g),this._linien.set(n.id,i));let r=$p(n.w),o=`fluss ${n.farbe} s${r}${this._ruhig||!r?" steht":""}`;i.g.getAttribute("class")!==o&&i.g.setAttribute("class",o),i.hin!==n.hin&&(i.hin=n.hin,this._sig="")}for(let[n,i]of this._linien)t.has(n)||(i.g.remove(),this._linien.delete(n));this._lege()}_lege(){if(!this._zeigen||!this._modell)return;let{viewer:e}=this._b,t=e.kamera;t.updateMatrixWorld();let n=`${t.matrixWorld.elements}|${t.projectionMatrix.elements}|${[...this._linien.keys()]}|${e.leinwand.clientWidth}|${e.leinwand.clientHeight}`;if(n===this._sig)return;this._sig=n;let i=this._plaetze(),r=i.get("haus");for(let[o,a]of this._linien){let[l,c]=a.hin?[i.get(o),r]:[r,i.get(o)],h=l.clone().add(c).multiplyScalar(.5);h.y=Math.max(l.y,c.y)+l.distanceTo(c)*.12;let u=[],f=!0;for(let p=0;p<=cl;p+=1){let m=p/cl,v=1-m,b=new I().addScaledVector(l,v*v).addScaledVector(h,2*v*m).addScaledVector(c,m*m);f&&(f=b.clone().applyMatrix4(t.matrixWorldInverse).z<-t.near),u.push(e.projiziere(b))}if(a.g.style.display=f?"":"none",!f)continue;let d=`M${u.map(p=>`${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}`;for(let p of a.wege)p.setAttribute("d",d);let g=u[cl/2],_=u[cl/2+1];a.pfeil.setAttribute("transform",`translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${(Math.atan2(_.y-g.y,_.x-g.x)*180/Math.PI).toFixed(1)})`)}}_seite(){var k;if(!this._stand)return null;let{pv:e,netz:t,akku:n,haus:i}=this._stand,r=this._wer,o=[],a=(T,A)=>T.w===null?T.grund:A(T.w),l=(T,A,M)=>Ge(T,A,M?()=>this._b.info(M):null),{energie:c}=this._c,h=T=>{var A,M;return((M=((A=T==null?void 0:T.teile)==null?void 0:A[0])||T)==null?void 0:M.entity)||(T==null?void 0:T.plus)},u=[...e.map(T=>l(T.name,a(T,Ot),T.entity)),...n?[l(`Akku${n.stand===null?"":`, ${Math.round(n.stand)} %`}`,a(n,T=>T>pn?`gibt ${Ot(T)} ab`:T<-pn?`l\xE4dt mit ${Ot(T)}`:"ruht"),h(c.akku))]:[],...t?[l("Netz",a(t,T=>T>pn?`${Ot(T)} Bezug`:T<-pn?`${Ot(T)} Einspeisung`:"0 W"),h(c.netz))]:[]];u.length&&o.push(D("h3","","Woher"),...u);let f=r.filter(T=>T.w>=1),d=r.filter(T=>T.w!==null&&T.w<1),g=r.filter(T=>T.w===null),_=f.reduce((T,A)=>T+A.w,0),p=i&&i.w!==null&&i.w-_>=1?i.w-_:0,m=Math.max(_+p,1),v=(T,A,M)=>{let x=M?ye("verbrauch",void 0,M):D("div","verbrauch"),y=D("i","anteil");return y.style.width=`${Math.max(1,100*A/m).toFixed(1)}%`,x.append(D("span","",T),D("b","",Ot(A)),y),x},b=T=>()=>{let A=T.ort;if(!(A!=null&&A.etage)||!(A.objekt||Number.isFinite(A.x))){this._b.info(T.entity);return}this._b.rahmen.classList.contains("schmal")&&this._b.blatt.schliesse(),this._b.zeigeOrt(A)};(r.length||p)&&o.push(D("h3","","Was braucht gerade Strom")),o.push(...f.map(T=>v(T.name,T.w,b(T)))),p&&o.push(v(r.length?"\xDCbriges Haus":"Haus",p)),!f.length&&!p&&r.length&&o.push(D("small","","Gerade nichts Messbares")),d.length&&o.push(D("small","absatz",`Ohne Verbrauch: ${d.map(T=>T.name).join(", ")}`)),g.length&&o.push(D("h3","","Kein Wert"),...g.map(T=>Ge(T.name,T.grund,()=>this._b.info(T.entity)))),(k=c.fehlt)!=null&&k.length&&o.push(D("small","absatz",`In den Energieeinstellungen von Home Assistant fehlt der Leistungssensor f\xFCr: ${c.fehlt.join(", ")}`));let S=Eh(this._stand);return{titel:i&&i.w!==null?`Haus braucht ${Ot(i.w)}`:"Strom",unter:i&&i.w===null?`Hausverbrauch unbekannt: ${i.grund}`:S!==null?`Davon ${S} % nicht aus dem Netz`:"",inhalt:o}}loese(){this._weg=!0,this._b.viewer.nachBild.delete(this._nach),this._modell=null,this._bild.remove(),this._knopf.remove(),this._wert.remove(),this._karte.remove()}};var fl=class{constructor(e){this._viewer=e.viewer,this._schalter=e.config.schalter.filter(t=>t.farben),this._teile=[]}ids(){return this._schalter.map(e=>e.entity)}verbinde(e){var t;this._teile=[];for(let n of this._schalter)for(let i of n.objekte)(t=e.objekt(i))==null||t.traverse(r=>{if(!r.isMesh||Array.isArray(r.material)||r.material.transparent&&n.entity.startsWith("light."))return;let o=e.eigenesMaterial(r);this._teile.push({s:n,m:o,farbe:o.color.clone(),schein:o.emissive.clone(),deckung:o.opacity})})}aktualisiere(e){var t,n;for(let{s:i,m:r,farbe:o,schein:a,deckung:l}of this._teile){let c=i.farben.get(String((n=(t=e==null?void 0:e.states)==null?void 0:t[i.entity])==null?void 0:n.state));r.color.copy(c?new ue(c):o),r.emissive.copy(c?new ue(c).multiplyScalar(.45):a),r.transparent&&(r.opacity=c?Math.max(l,.5):l)}this._viewer.zeichne()}loese(){this._teile=[]}};var tS=s=>typeof s=="string"&&(/^https?:\/\//i.test(s)||/^\/(?!\/)/.test(s)),nS=s=>`seit ${s.toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}`,dm=(s,e,t)=>`${s} ${s===1?e:t}`,dl=class{constructor(e){this._b=e,this._z=e.config.zwilling,this._geraete=Ga(e.config),this._stand=[],this._stoer=dn("stoer",pt("warnung"),"",()=>e.blatt.oeffne("meldungen")),this._stoer.hidden=!0,e.unten.append(this._stoer),e.blatt.melde("geraet",t=>this._datenblatt(t),{beimSchliessen:t=>e.schilder.fokus("geraete",t)}),e.blatt.melde("meldungen",()=>this._uebersicht()),e.lage.meldungen=()=>{let t=this._stand.filter(n=>n.m.length);return{gefahr:t.some(n=>n.m[0].gefahr),stufe:t.some(n=>n.m[0].stufe==="stoerung")?"stoerung":t.length?"warnung":null,zeilen:this._uebersicht().inhalt}},this._uhr=setInterval(()=>{!document.hidden&&this._modell&&this.aktualisiere(this._hass)},3e4)}ids(e){var n;let t=e==null?void 0:e.entities;if(!this._ids||this._reg!==t){this._reg=t;let i=new Set(["sun.sun"]);for(let r of this._geraete){for(let o of Qs(r))for(let a of Zs(e,o))i.add(a);for(let o of[...r.werte||[],...(r.stoerung||[]).map(a=>a.entity),(n=r.wartung)==null?void 0:n.entity])o&&i.add(o)}this._ids=[...i]}return this._ids}verbinde(e,t){this._modell=e,this._etage=t}_ort(e){if(e.etage===this._etage||e.objekt)return this._modell.ort(e);let t=this._z.hoehen[e.etage];return t===void 0||e.x===void 0?null:new I(e.x,e.y+Number(t),e.z)}aktualisiere(e){var c,h,u,f;this._hass=e,this._stand=Up(this._geraete,e,this._z);let t=this._stand.filter(d=>d.m.length),n=t.filter(d=>d.m[0].gefahr).sort((d,g)=>qi(d.m[0])-qi(g.m[0])),i=t.filter(d=>d.m[0].stufe==="stoerung").length-n.length,r=t.length-i-n.length;this._stoer.hidden=!t.length,this._stoer.classList.toggle("rot",i+n.length>0);let o=n.length?nn[n[0].m[0].gefahr].knopf:"warnung";o!==this._bild&&(this._bild=o,this._stoer.firstChild.replaceWith(pt(o)));let a=t.length===1?`${Js(e,t[0].g)}: ${t[0].m[0].text}`:[...zn.map(d=>{let g=n.filter(_=>_.m[0].gefahr===d);return g.length&&`${nn[d].kurz}${g.length===1?`: ${Js(e,g[0].g)}`:` an ${g.length} Stellen`}`}),i&&dm(i,"St\xF6rung","St\xF6rungen"),r&&dm(r,"Warnung","Warnungen")].filter(Boolean).join(", ");this._stoer.lastChild.textContent=a,this._stoer.setAttribute("aria-label",a),this._stoer.title=a;let l=[];for(let{g:d,m:g}of this._stand){let _=(c=g[0])==null?void 0:c.gefahr;if(this._b.waermeAktiv()&&!_)continue;let v=(d.etage===this._etage?g.length||this._b.modus==="geraete"&&d.eingetragen:g.length&&this._etage===this._b.config.uebersicht)?this._ort(d):null;if(!v)continue;let b=((h=g[0])==null?void 0:h.stufe)||"info",S=()=>this._b.oeffneNeben("geraet",d.id,this._b.schilder.lage("geraete",d.id));l.push({id:d.id,p:v,text:b==="info"?"i":"!",icon:_?nn[_].alarm:null,klasse:`nadel ${b}${_?" gefahr":""}`,rang:_?5+zn.length-zn.indexOf(_):{stoerung:4,warnung:3,info:2}[b],titel:`${Js(e,d)}${_?`, ${Ks(_)}`:{stoerung:", St\xF6rung",warnung:", Warnung",info:""}[b]}`,tippen:S,halten:S})}this._b.schilder.setze("geraete",l),this._fahreHin(),(f=(u=this._b.lage).neu)==null||f.call(u),this._b.blatt.aktualisiere()}_fahreHin(){let e=this._hin&&this._geraete.find(n=>n.id===this._hin);if(!e||e.etage!==this._etage)return;this._hin=null;let t=this._ort(e);t&&this._b.viewer.fahreZu(t)}_uebersicht(){let e=this._stand.filter(t=>t.m.length).sort((t,n)=>qi(t.m[0])-qi(n.m[0]));return{titel:"Meldungen",unter:e.length?"Antippen zeigt das Ger\xE4t im Modell":"Alles in Ordnung",inhalt:e.map(({g:t,m:n})=>Ge(`${n[0].gefahr?nn[n[0].gefahr].zeile:n[0].stufe==="stoerung"?"\u2757":"\u26A0\uFE0F"} ${Js(this._hass,t)}, ${this._b.etagenName(t.etage)}`,n[0].text,()=>{this._b.modus==="waerme"&&this._b.setzeModus("normal"),this._hin=t.id,t.etage!==this._etage?this._b.wechsle(t.etage):this._fahreHin(),this._b.blatt.oeffne("geraet",t.id)}))}}_datenblatt(e){var g,_,p,m;let t=this._stand.find(v=>v.g.id===e);if(!t)return null;let{g:n,m:i}=t,r=this._hass||{},o=r.entities||{},a=Qs(n)[0],l=(_=r.devices)==null?void 0:_[(g=o[a])==null?void 0:g.device_id],c=[];for(let v of i){let b=D("div",`meldung-zeile ${v.stufe}`,v.text);v.seit&&b.append(D("small","",nS(v.seit))),c.push(b)}let h=(p=n.werte)!=null&&p.length?n.werte:n.entity?Zs(r,n.entity).filter(v=>{var b,S;return((b=r.states)==null?void 0:b[v])&&!((S=o[v])!=null&&S.entity_category)}).slice(0,8):[];h.length&&c.push(D("h3","","Werte"),...h.map(v=>{var b;return Ge(je(r,{entity:v}),tn(r,v),(b=r.states)!=null&&b[v]?()=>this._b.info(v):null)}));let u=l&&!n.messung?{Hersteller:l.manufacturer,Typ:l.model,Firmware:l.sw_version}:{};for(let[v,b]of Object.entries(n.info||{}))(b||!u[v])&&(u[v]=b);l&&n.messung&&(u["Gemessen \xFCber"]=[l.manufacturer,l.model].filter(Boolean).join(" "));let f=Object.entries(u).filter(([v,b])=>b||v in(n.info||{}));if(f.length&&c.push(D("h3","","Ger\xE4tedaten"),...f.map(([v,b])=>Ge(v,b?String(b):""))),n.wartung){let{letzte:v,naechste:b}=wh(r,n.wartung);c.push(D("h3","",n.wartung.text||"Wartung"),Ge("Zuletzt",v?v.toLocaleDateString("de-DE"):"")),b&&c.push(Ge("N\xE4chste",b.toLocaleDateString("de-DE")))}let d=(n.anleitungen||[]).filter(v=>tS(v.url));if(d.length||n.eingetragen){c.push(D("h3","","Anleitungen"));for(let v of d){let b=D("a","",v.name||"Anleitung");b.href=v.url,b.target="_blank",b.rel="noopener noreferrer",c.push(b)}d.length||c.push(D("small","","noch keine hinterlegt"))}return n.notiz&&c.push(D("h3","","Notiz"),D("div","",String(n.notiz))),l&&((m=r.user)!=null&&m.is_admin)&&c.push(ye("breit","In Home Assistant \xF6ffnen",()=>{history.pushState(null,"",`/config/devices/device/${l.id}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))})),{titel:Js(r,n),unter:this._b.etagenName(n.etage),inhalt:c}}loese(){clearInterval(this._uhr),this._modell=null,this._stoer.remove()}};var mm=s=>{var e;return((e=s.headers.get("etag"))==null?void 0:e.replace(/^W\//,""))||s.headers.get("last-modified")||null};async function gm(s,e,t=fetch){if(!e)return!1;let n=new AbortController;try{let i=await t(s,{signal:n.signal,cache:"no-cache"}),r=i.ok?mm(i):null;return!!r&&r!==e}catch{return!1}finally{n.abort()}}async function pm(s,{signal:e,fortschritt:t,stille:n=45e3,holen:i=fetch,frisch:r=!1,kennung:o}={}){var f;let a=new AbortController,l=()=>a.abort();e!=null&&e.aborted&&l(),e==null||e.addEventListener("abort",l);let c,h=!1,u=()=>{clearTimeout(c),c=setTimeout(()=>{h=!0,a.abort()},n)};try{u();let d=await i(s,{signal:a.signal,...r?{cache:"no-cache"}:{}});if(!d.ok)throw new Error(`HTTP ${d.status}`);o==null||o(mm(d));let g=d.headers.get("content-encoding")?0:Number(d.headers.get("content-length"))||0;if(!((f=d.body)!=null&&f.getReader))return await d.arrayBuffer();let _=d.body.getReader(),p=[],m=0;for(;;){u();let{done:S,value:k}=await _.read();if(S)break;p.push(k),m+=k.length,e!=null&&e.aborted||t==null||t(m,g)}let v=new Uint8Array(m),b=0;for(let S of p)v.set(S,b),b+=S.length;return v.buffer}catch(d){throw h&&!(e!=null&&e.aborted)?new Error(`STILLE ${Math.round(n/1e3)}`):d}finally{clearTimeout(c),e==null||e.removeEventListener("abort",l)}}async function _m(s,e){let t=await pm(s,e),[n,i]=new Uint8Array(t,0,Math.min(2,t.byteLength));return n!==31||i!==139?t:typeof DecompressionStream=="undefined"?pm(s.replace(/\.gz(?=$|[?#])/,""),e):new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function xm(s,e){let t=n=>(n/1e6).toFixed(1).replace(".",",");return e>=s&&e?`Modell wird geladen \u2026 ${Math.floor(s/e*100)} % von ${t(e)} MB`:`Modell wird geladen \u2026 ${t(s)} MB`}var ym=256,iS=4096,sS=4,vm=s=>{var e;return Number((e=s==null?void 0:s.attributes)==null?void 0:e.supported_features)||0};function wm(s,e){return s.startsWith("media_player.")?vm(e)&ym?!["off","standby","unavailable","unknown"].includes(e.state):["playing","buffering"].includes(e==null?void 0:e.state):(e==null?void 0:e.state)==="on"}var Oh=(s,e)=>{var t;return(t=s==null?void 0:s.states)==null?void 0:t[e]},Mm=s=>{var t;let e=(t=s==null?void 0:s.attributes)==null?void 0:t.current_position;return Number.isFinite(e)?e>0:(s==null?void 0:s.state)==="open"||(s==null?void 0:s.state)==="opening"};function Sm(s,e,t){var d,g;let n=e.gute_nacht,i=_=>je(s,_),r=_=>_.sort((p,m)=>p.name.localeCompare(m.name,"de")),o=new Map(t.map(_=>[_.entity,_])),a=_=>o.get(_)||{entity:_,name:null,orte:[]},l=[],c=[];for(let _ of t){if(_.entity.startsWith("lock.")){let m=Dt(s,_.entity),v=(g=(d=s==null?void 0:s.states)==null?void 0:d[_.entity])==null?void 0:g.state;m.art!=="ok"?c.push({name:i(_),e:_}):["locked","locking"].includes(v)||l.push({name:i(_),e:_,text:v==="jammed"?"klemmt":"nicht abgeschlossen"});continue}let p=Br(s,_.entity,_.tor,_.fluegel);p!=null&&p.offen?l.push({name:i(_),e:_,text:"offen",art:p.art}):p&&p.offen===null&&c.push({name:i(_),e:_})}let h=new Set([...e.nachfragen,...n.an_lassen]),u=[],f=[];for(let _ of new Set([...t.filter(p=>p.licht).map(p=>p.entity),...n.aus,...h])){let p=a(_),m=Oh(s,_);n.aus.includes(_)&&Dt(s,_).art!=="ok"&&c.push({name:i(p),e:p}),wm(_,m)&&(h.has(_)||!n.aus.includes(_)&&!p.schalten?f.push({name:i(p),e:p}):u.push({id:_,name:i(p),e:p,art:"aus",an:!0}))}if(r(u),n.rolllaeden){let _=!l.some(p=>["Fenster","T\xFCr"].includes(p.art));u.push(...r(t.filter(p=>p.rollladen&&!h.has(p.entity)&&Dt(s,p.entity).art==="ok"&&Mm(s.states[p.entity])).map(p=>({id:p.entity,name:i(p),e:p,art:"zu",an:_}))))}return n.skript&&Dt(s,n.skript).art!=="fehlt"&&u.push({id:n.skript,name:i({entity:n.skript}),e:a(n.skript),art:"skript",an:!0}),{offen:r(l),stumm:r(c),aus:u,bleibt:r(f)}}function Am(s,e){let t=Oh(s,e.id);return e.art==="skript"?!1:e.art==="zu"?(t==null?void 0:t.state)!=="closing"&&Mm(t):wm(e.id,t)}var bm=(s,e,t)=>s?[`${s} ${s===1?e:t}`]:[];function Fh(s,e=!1){let t=i=>s.filter(r=>r.art===i).length,n=s.find(i=>i.art==="skript");return[...bm(t("aus"),...e?["ausschalten","ausschalten"]:["aus","aus"]),...bm(t("zu"),`Rollladen zu${e?"fahren":""}`,`Rolll\xE4den zu${e?"fahren":""}`),...n?[`${n.name} starten`]:[]].join(", ")}function Em(s,e){var i;let t=new Map,n=[];for(let r of e){let o=Oh(s,r.id),a=r.id.split(".")[0],l=vm(o),c=r.art==="zu"?"close_cover":r.art==="skript"?"turn_on":a==="media_player"&&!(l&ym)?l&iS?"media_stop":"media_pause":"turn_off",h=`${a}.${c}`;t.has(h)||t.set(h,{bereich:a,dienst:c,ids:[]}),t.get(h).ids.push(r.id);let u=r.art==="aus"?ka(r.id,o):null,f=(i=o==null?void 0:o.attributes)==null?void 0:i.current_position;u?n.push(u):r.art==="zu"&&l&sS&&Number.isFinite(f)&&n.push({bereich:a,dienst:"set_cover_position",daten:{entity_id:r.id,position:f}})}return{aufrufe:[...t.values()].map(({bereich:r,dienst:o,ids:a})=>({bereich:r,dienst:o,daten:{entity_id:a.length===1?a[0]:a}})),vorher:n}}var rS={UG:"Untergeschoss",KG:"Kellergeschoss",EG:"Erdgeschoss",OG:"Obergeschoss",DG:"Dachgeschoss"},Bh=s=>s.titel||rS[s.name]||s.name,Tm=/^(ug|kg|keller|untergeschoss|kellergeschoss)/i,Rm=s=>Tm.test(s.name)||Tm.test(s.id)?-1:/^(eg|erdgeschoss)/i.test(s.name)?0:/^(dg|dach)/i.test(s.name)?9:1;function Cm({etagen:s,uebersicht:e,zwilling:t}){let n=(t==null?void 0:t.hoehen)||{},i=s.filter(c=>c.id!==e),r=i.every(c=>Number.isFinite(n[c.id])),o=c=>r?n[c.id]:Rm(c),a=[...i].sort((c,h)=>o(h)-o(c)),l=a.filter(c=>Rm(c)<0).length;return{ids:a.map(c=>c.id),unten:Math.min(l,Math.max(0,a.length-1))}}function oS(s,e,t,n=new Set,i=new Map){let r=(s==null?void 0:s.states)||{},o=[],a=e.filter(f=>r[f]),l=a.filter(f=>r[f].state==="on").length;l?o.push(`${l} ${l===1?"Licht":"Lichter"} an`):a.length&&o.push("Kein Licht an");let c=new Map,h=0,u=0;for(let f of t){let d=Br(s,f,n.has(f),i.get(f));d&&(d.offen&&c.set(d.art,(c.get(d.art)||0)+1),d.offen===null?u+=1:h+=1)}for(let[f,d]of c)o.push(`${d} ${f==="T\xFCr"&&d>1?"T\xFCren":f==="Tor"&&d>1?"Tore":f} offen`);return!c.size&&h&&!u&&o.push("alles zu"),o.join(", ")}function Hh(s){let e=t=>t.orte.find(n=>n.etage!==null&&n.etage!==s.config.uebersicht);return{wo:t=>{let n=e(t);return n?s.etagenName(n.etage):""},hin:t=>()=>{let n=e(t);n?s.zeigeOrt(n):s.info(t.entity)}}}var pl=class{constructor(e){this._b=e,this._lichter=[],this._sensoren=[],this._alle=js(e.config),this._weg=Hh(e),this._tore=new Set(e.config.tore.map(t=>t.entity)),this._fluegel=new Map(this._alle.filter(t=>t.fluegel).map(t=>[t.entity,t.fluegel])),e.lage.neu=()=>this._zeige(),e.blatt.melde("lage",()=>this._seite())}ids(){return this._alle.map(e=>e.entity)}verbinde(e,t){let n=t===this._b.config.uebersicht,i=this._alle.filter(r=>n||r.orte.some(o=>o.etage===null?e.objekt(o.objekt):o.etage===t));this._lichter=i.filter(r=>r.licht).map(r=>r.entity),this._sensoren=i.filter(r=>r.fluegel||/^(binary_sensor|cover)\./.test(r.entity)).map(r=>r.entity)}aktualisiere(e){this._hass=e,this._zeige()}_kontakte(){let e=this._alle.map(n=>({e:n,o:Br(this._hass,n.entity,n.tor,n.fluegel)})).filter(n=>n.o),t=n=>e.filter(i=>i.o.offen===n).map(i=>i.e);return{offen:t(!0),unklar:t(null),da:e.length>0}}_zeige(){var c,h,u,f;let{meldungen:e}=this._b.lage,{offen:t,unklar:n}=this._kontakte(),i=e?e().stufe:null,r=!!(e&&((c=this._hass)!=null&&c.states)&&!i&&!t.length&&!n.length),o=oS(this._hass,this._lichter,this._sensoren,this._tore,this._fluegel);r&&(o=["Alles gut",o.replace(/(, )?alles zu$/,"").replace(/^Kein/,"kein")].filter(Boolean).join(", "));let a=this._b.stand,l=i||(r?"gut":"");a.textContent!==o&&a.replaceChildren(...o?[D("i","punkt"),D("span","",o)]:[]),a.dataset.lage!==l&&(a.dataset.lage=l),a.hidden=!o,this._b.lage.satz={text:o,farbe:l},(u=(h=this._b.lage).ruhe)==null||u.call(h),((f=this._b.blatt.offen)==null?void 0:f.art)==="lage"&&this._b.blatt.aktualisiere()}_seite(){var g;let e=this._hass,t=(e==null?void 0:e.states)||{},{meldungen:n}=this._b.lage,{offen:i,unklar:r,da:o}=this._kontakte(),a=(n==null?void 0:n())||{zeilen:[]},l=qs(e,this._alle.filter(_=>{var p;return _.licht&&((p=t[_.entity])==null?void 0:p.state)==="on"})),{wo:c,hin:h}=this._weg,u=[];a.zeilen.length&&u.push(D("h3","","Meldungen"),...a.zeilen),i.length&&u.push(D("h3","","Offen"),...qs(e,i).map(_=>Ge(je(e,_),c(_)||"offen",h(_)))),r.length&&u.push(D("h3","","Antwortet nicht"),...qs(e,r).map(_=>Ge(je(e,_),c(_)||"unbekannt",h(_))));let f=((g=this._b.lage.arbeit)==null?void 0:g.laufend())||[];if(f.length&&u.push(D("h3","","L\xE4uft gerade"),...f),l.length){u.push(D("h3","",l.length===1?"1 Licht an":`${l.length} Lichter an`),...l.map(p=>{let m=[c(p),Ys(t[p.entity])&&`${Ys(t[p.entity])} %`].filter(Boolean).join(", ");return p.schalten?xa(je(e,p),m,{an:!0,info:h(p),schalten:()=>this._b.fuehreAus({entity:p.entity,name:p.name,tippen:"schalten"},"tippen")}):Ge(je(e,p),m||"an",h(p))}));let _=l.filter(p=>p.schalten&&!this._b.config.nachfragen.includes(p.entity)).map(p=>p.entity);_.length>1&&u.push(ye("breit","Alle Lichter ausschalten",()=>this._b.schalte(_,!1,`${_.length} Lichter aus`)))}let d=!a.zeilen.length&&!i.length&&!r.length;return{titel:d&&n?"Alles gut":"Was ist los?",unter:d?o?"Keine Meldung, alles zu":"Keine Meldung":"Ganzes Haus. Antippen zeigt die Stelle",inhalt:u}}loese(){this._b.stand.replaceChildren()}};var aS=1e4,ml=class{constructor(e){this._b=e,this._c=e.config.gute_nacht,this._alle=js(e.config),this._weg=Hh(e),this._wahl=new Map,this._knopf=dn("nacht",pt("mond"),"Nacht",()=>e.blatt.oeffne("nacht")),this._knopf.setAttribute("aria-label","Gute Nacht"),this._knopf.title="Gute Nacht",e.leiste.append(this._knopf),e.blatt.melde("nacht",()=>this._seite(),{beimSchliessen:()=>this._vergiss()})}ids(){return[...new Set([...this._alle.map(e=>e.entity),...this._c.aus,...this._c.an_lassen,...this._b.config.nachfragen,...this._c.skript?[this._c.skript]:[]])]}verbinde(){}aktualisiere(e){var t;this._hass=e,((t=this._b.blatt.offen)==null?void 0:t.art)==="nacht"&&this._b.blatt.aktualisiere()}_vergiss(){clearTimeout(this._uhr),this._lauf=null,this._wahl.clear()}_los(e){let{aufrufe:t,vorher:n}=Em(this._hass,e);clearTimeout(this._uhr),this._lauf={posten:e,spaet:!1},this._uhr=setTimeout(()=>{this._lauf&&(this._lauf.spaet=!0,this._b.blatt.aktualisiere())},aS),this._b.rufe(`Gute Nacht: ${Fh(e)}`,t,n),this._b.blatt.aktualisiere()}_seite(){var c;let e=Sm(this._hass,this._b.config,this._alle),{wo:t,hin:n}=this._weg,i=[],r=this._lauf?this._lauf.posten.filter(h=>Am(this._hass,h)):[];this._lauf&&!r.length&&(this._lauf.fertig=!0),(c=this._lauf)!=null&&c.fertig&&r.length&&(this._lauf=null,clearTimeout(this._uhr));let o=this._lauf,a=(h,u,f)=>{u.length&&i.push(D("h3","",h),...u.map(d=>Ge(d.name,[t(d.e),f(d)].filter(Boolean).join(", "),n(d.e))))};a("Noch offen",e.offen,h=>h.text),a("Antwortet nicht",e.stumm,()=>"bitte nachsehen");let l;if(o)o.spaet&&a("Reagiert nicht",r,h=>h.art==="zu"?"nicht zu":"noch an"),o.spaet&&r.length&&i.push(ye("breit","Noch einmal versuchen",()=>this._los(r))),l=r.length?o.spaet?`${r.length} von ${o.posten.length} nicht erledigt`:"Wird ausgeschaltet \u2026":"Erledigt";else{let h=u=>{var f;return(f=this._wahl.get(u.id))!=null?f:u.an};e.aus.length&&i.push(D("h3","","Das passiert"),...e.aus.map(u=>{let f=h(u),d=u.art==="zu"?f?"f\xE4hrt zu":"bleibt oben":u.art==="skript"?f?"wird gestartet":"wird nicht gestartet":f?"geht aus":"bleibt an";return Yd(u.name,[t(u.e),d].filter(Boolean).join(", "),{an:f,waehle:()=>{this._wahl.set(u.id,!f),this._b.blatt.aktualisiere()}})})),e.aus.some(u=>u.art==="zu"&&!u.an)&&i.push(D("small","absatz","Rolll\xE4den sind abgew\xE4hlt, solange ein Fenster oder eine T\xFCr offen steht.")),l=e.aus.length?"Pr\xFCfen und unten best\xE4tigen":e.offen.length||e.stumm.length?"Alles aus":"Alles aus und nichts offen"}if(a("Bleibt an",e.bleibt,()=>"an"),!o){let h=e.aus.filter(u=>{var f;return(f=this._wahl.get(u.id))!=null?f:u.an});h.length&&i.push(ye("breit haupt",Fh(h,!0).replace(/^\w/,u=>u.toUpperCase()),()=>this._los(h)))}return{titel:"Gute Nacht",unter:l,inhalt:i}}loese(){this._vergiss(),this._knopf.remove()}};var gl=class{constructor(e,t=()=>!1){this._pruefe=e,this._haengt=t,this.takt=1e4}starte(e){var t;e!==this._v&&(this.loese(),e!=null&&e.subscribeMessage&&(this._v=e,this._bereit=()=>{this._ab=null,this._melde(0)},(t=e.addEventListener)==null||t.call(e,"ready",this._bereit),this._melde(0)))}async _melde(e){clearTimeout(this._uhr);let t=this._lauf={};try{let n=await this._v.subscribeMessage(i=>{t===this._lauf&&this._nimm(i.stand,e>0)},{type:"live_twin/abonniere"},{resubscribe:!1});t===this._lauf?this._ab=n:Pm(n)}catch{t===this._lauf&&e<5&&(this._uhr=setTimeout(()=>this._melde(e+1),this.takt*2**e))}}_nimm(e,t){let n=e===this._stand||this._stand===void 0&&!t;this._stand=e;let i=()=>{this._seit=performance.now(),this._versuche(0)};if(!n||this._haengt()){i();return}clearTimeout(this._nachher),this._nachher=setTimeout(()=>{this._haengt()&&i()},this.takt)}async _versuche(e){clearTimeout(this._spaeter);let t=this._dran={},n=!1;try{n=await this._pruefe(performance.now()-this._seit)}catch(i){console.warn("ha-live-twin: Nachladen fehlgeschlagen",i)}!n&&t===this._dran&&e<5&&(this._spaeter=setTimeout(()=>this._versuche(e+1),this.takt*2**e))}loese(){var e,t;clearTimeout(this._uhr),clearTimeout(this._spaeter),clearTimeout(this._nachher),(t=(e=this._v)==null?void 0:e.removeEventListener)==null||t.call(e,"ready",this._bereit),this._ab&&Pm(this._ab),this._v=this._ab=this._lauf=this._dran=null}},Pm=async s=>{try{await s()}catch{}};var lS=/^\/api\/live_twin\/[^/\\?#]+\.yaml$/;function km(s){if(typeof s!="string"||!lS.test(s))throw new Error("ha-live-twin: 'datei' muss so aussehen: /api/live_twin/karte.yaml");return s}var Vh=(s,e)=>{let{datei:t,type:n,...i}=e;return{...s,...i}};async function Gh(s,e){let t=s.split("/").pop(),n=new AbortController,i=setTimeout(()=>n.abort(),45e3),r,o=null;try{r=await e(s,{signal:n.signal}),o=await r.json().catch(()=>null)}catch{throw new Error(`${t} nicht geladen, Verbindung weg.`)}finally{clearTimeout(i)}if(r.status===404)throw new Error(`${t} liegt nicht in /config/live_twin, oder die Integration HA Live Twin Core fehlt oder ist \xE4lter als 0.2.0.`);if(r.status===422)throw new Error(`${t} ist fehlerhaft. ${(o==null?void 0:o.message)||""}`.trim());if(!r.ok||!o||typeof o!="object"||Array.isArray(o))throw new Error(`${t} nicht geladen (HTTP ${r.status}).`);return o}var Im=["pointerdown","keydown","wheel"],zm=[[0,0],[6,4],[12,8],[6,12],[0,8]],cS=s=>`${s.getHours()}:${String(s.getMinutes()).padStart(2,"0")}`;function hS(s,e,t){let n=i=>!i||["unavailable","unknown"].includes(i.state);return n(t)||!e||e.state===t.state?!1:s.startsWith("event.")?e.state!=="unavailable":!n(e)&&t.state==="on"}var uS=s=>/^(Klar|Sonnig|Teils|Bewölkt|Windig)/.test(s||"")?s[0].toLowerCase()+s.slice(1):s,jr=class{constructor(e){this._b=e,this._c=e.config.ruhe,this._zuletzt=performance.now(),this._alt=new Map,this._el=D("button","ruhe"),this._el.type="button",this._el.hidden=!0,this._el.setAttribute("aria-label","Karte aufwecken"),this._uhr=D("span","ruheuhr"),this._tag=D("span","ruhetag"),this._satz=D("span","ruhesatz"),this._block=D("span","ruheblock"),this._block.append(this._uhr,this._tag,this._satz),this._el.append(this._block),this._los=()=>{clearTimeout(this._losUhr),this._losUhr=setTimeout(()=>this.wecke(),60)};for(let t of["pointerup","pointercancel","click"])this._el.addEventListener(t,this._los);e.rahmen.append(this._el),this._regung=t=>{this._zuletzt=performance.now(),this.an&&!t.composedPath().includes(this._el)&&this.wecke()};for(let t of Im)window.addEventListener(t,this._regung,{capture:!0,passive:!0});e.lage.ruhe=()=>this._pruefe(),this._warte()}get an(){return!this._el.hidden}ids(){return["sun.sun",...this._c.temperatur?[this._c.temperatur]:[],...this._c.wecken]}verbinde(){this._da=!0}aktualisiere(e){var t;this._hass=e;for(let n of this._c.wecken){let i=(t=e==null?void 0:e.states)==null?void 0:t[n];hS(n,this._alt.get(n),i)&&this._regt(),i&&this._alt.set(n,i)}this._pruefe()}_regt(){this._zuletzt=performance.now(),this.wecke()}_gefahr(){var e,t;return!!((t=(e=this._b.lage).meldungen)!=null&&t.call(e).gefahr)}_pruefe(){this.an&&this._gefahr()?this._regt():this.an&&this._schreibe()}_warte(){clearTimeout(this._uhrwerk);let e=this._c.nach-(performance.now()-this._zuletzt);this._uhrwerk=setTimeout(()=>performance.now()-this._zuletzt>=this._c.nach?this._ruhe():this._warte(),Math.max(20,e))}_ruhe(){if(!this._da||this._gefahr()||!this._b.darfRuhen()){this._zuletzt=performance.now(),this._warte();return}this._el.hidden=!1,this._schreibe(),this._b.ruhe(!0,this._nacht()),this._tick()}beginne(){clearTimeout(this._uhrwerk),this._ruhe()}wecke(){this.an&&(clearTimeout(this._uhrwerk),this._el.hidden=!0,this._b.ruhe(!1,!1),this._zuletzt=performance.now(),this._warte())}_nacht(){var e,t,n;return((n=(t=(e=this._hass)==null?void 0:e.states)==null?void 0:t["sun.sun"])==null?void 0:n.state)==="below_horizon"}_tick(){clearTimeout(this._uhrwerk),this._uhrwerk=setTimeout(()=>{this._schreibe(),this._tick()},60050-Date.now()%6e4)}_schreibe(){var h;let e=new Date,t=this._c.temperatur,n=this._b.lage.wetter,i=t?st(this._hass,t,t.startsWith("weather.")?"temperature":void 0):(h=n==null?void 0:n.grad)!=null?h:null,r=(u,f)=>{u.textContent!==f&&(u.textContent=f)};r(this._uhr,cS(e)),r(this._tag,[e.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"}),i!==null&&`${zt(i)} drau\xDFen`,uS(n==null?void 0:n.text)].filter(Boolean).join(", "));let{text:o="",farbe:a=""}=this._b.lage.satz||{};(this._satz.dataset.lage!==a||this._satz.textContent!==o)&&(this._satz.dataset.lage=a,this._satz.replaceChildren(...o?[D("i","punkt"),D("span","",o)]:[]));let[l,c]=zm[e.getMinutes()%zm.length];this._block.style.transform=`translate(${l}px, ${c}px)`,this._b.nachts(this._nacht())}loese(){clearTimeout(this._uhrwerk),clearTimeout(this._losUhr);for(let e of Im)window.removeEventListener(e,this._regung,{capture:!0});this.an&&(this._el.hidden=!0,this._b.ruhe(!1,!1)),this._el.remove()}};var Lm=5,Nm=2,fS=2.5,dS=72,_l=class{constructor(e,t){this._platz=e,this._viewer=t,this._schichten=new Map,this._sig=""}get ebene(){return this._platz}setze(e,t){let n=this._schichten.get(e)||new Map,i=new Map,r=n.size!==t.length;for(let o of t){let a=n.get(o.id);if(!a){let h=D("button");h.type="button",h.addEventListener("click",()=>a.e.tippen()),this._platz.append(h),a={b:h,id:o.id},r=!0}let l=o.icon?`i:${o.icon}`:`t:${o.text}`;if(a.inhalt!==l){if(a.inhalt=l,a.breite=0,o.icon){let h=D("ha-icon");h.setAttribute("icon",o.icon),a.b.replaceChildren(h)}else a.b.replaceChildren(D("span","",o.text));r=!0}let c=`schild ${o.klasse}`;a.b.className!==c&&(a.b.className=c,a.breite=0,r=!0),a.b.getAttribute("aria-label")!==o.titel&&a.b.setAttribute("aria-label",o.titel),(!a.e||!a.e.p.equals(o.p))&&(r=!0),a.e=o,n.delete(o.id),i.set(o.id,a)}for(let o of n.values())o.b.remove(),r=!0;this._schichten.set(e,i),r&&(this._sig="",this._spaeter())}_alle(){return[...this._schichten.values()].flatMap(e=>[...e.values()])}_spaeter(){this._wartet||(this._wartet=!0,queueMicrotask(()=>{this._wartet=!1,this._zu||this.platziere()}))}platziere(){let e=this._viewer.kamera,{clientWidth:t,clientHeight:n}=this._platz;if(!t||!n)return;e.updateMatrixWorld();let i=`${e.matrixWorld.elements}|${e.projectionMatrix.elements}|${t}|${n}`;if(i===this._sig)return;this._sig=i;let r=this._alle();for(let c of r)c.breite||(c.breite=c.b.offsetWidth,c.hoehe=c.b.offsetHeight);let o=new I,a=[];for(let c of r){o.copy(c.e.p).project(e);let h=c.e.rand?fS:1.02;c.sichtbar=o.z<1&&Math.abs(o.x)<h&&Math.abs(o.y)<h,c.sichtbar&&(c.x=(o.x+1)/2*t,c.y=(1-o.y)/2*n,a.push(c))}let l=a.filter(c=>c.e.ganz);for(let c=0;c<(l.length?3:1);c+=1){for(let h of l)h.x=Math.max(h.breite/2+4,Math.min(t-h.breite/2-4,h.x)),h.y=Math.max(h.hoehe/2+4,Math.min(n-h.hoehe/2-dS,h.y));pS(a)}for(let c of r)c.b.style.visibility=c.sichtbar?"":"hidden",c.sichtbar&&(c.b.style.transform=`translate(${(c.x-c.breite/2).toFixed(1)}px, ${(c.y-c.hoehe/2).toFixed(1)}px)`)}triff(e,t){var n;return((n=this._alle().filter(i=>i.sichtbar&&Math.abs(i.x-e)<=i.breite/2+Lm&&Math.abs(i.y-t)<=i.hoehe/2+Lm).sort((i,r)=>(r.e.rang||0)-(i.e.rang||0)||Math.hypot(i.x-e,i.y-t)-Math.hypot(r.x-e,r.y-t))[0])==null?void 0:n.e)||null}lage(e,t){var i;let n=(i=this._schichten.get(e))==null?void 0:i.get(t);return n!=null&&n.sichtbar?{x:n.x,y:n.y}:null}fokus(e,t){var n,i;(i=(n=this._schichten.get(e))==null?void 0:n.get(t))==null||i.b.focus({preventScroll:!0})}leere(){for(let e of this._schichten.keys())this.setze(e,[])}loese(){this._zu=!0;for(let e of this._alle())e.b.remove();this._schichten.clear()}};function pS(s){for(let e=0;e<25;e+=1){let t=!1;for(let n=0;n<s.length;n+=1)for(let i=n+1;i<s.length;i+=1){let r=s[n],o=s[i],a=(r.breite+o.breite)/2+Nm-Math.abs(r.x-o.x),l=(r.hoehe+o.hoehe)/2+Nm-Math.abs(r.y-o.y);if(!(a<=.5||l<=.5))if(t=!0,l<=a){let c=(r.y<=o.y?-1:1)*l/2;r.y+=c,o.y-=c}else{let c=(r.x<=o.x?-1:1)*a/2;r.x+=c,o.x-=c}}if(!t)return}}var Dm=1.9,mS=1,gS=.12,_S=220;function xS(s,e,t){let n=e+(t?mS:Dm),[i,r,o,a]=[1/0,-1/0,1/0,-1/0];for(let b=0;b<s.length;b+=3)s[b+1]>=n&&(i=Math.min(i,s[b]),r=Math.max(r,s[b]),o=Math.min(o,s[b+2]),a=Math.max(a,s[b+2]));if(!(r>i)||!(a>o))return null;let l=Math.max(gS,Math.max(r-i,a-o)/(_S-5));i-=2*l,o-=2*l;let c=Math.ceil((r-i)/l)+3,h=Math.ceil((a-o)/l)+3,u=new Float32Array(c*h).fill(-1/0),f=s;for(let b=0;b+8<f.length;b+=9){if(Math.max(f[b+1],f[b+4],f[b+7])<n)continue;let S=Math.max(Math.hypot(f[b+3]-f[b],f[b+5]-f[b+2]),Math.hypot(f[b+6]-f[b],f[b+8]-f[b+2]),Math.hypot(f[b+6]-f[b+3],f[b+8]-f[b+5])),k=Math.max(1,Math.ceil(S/(l*.7)));for(let T=0;T<=k;T+=1)for(let A=0;T+A<=k;A+=1){let M=T/k,x=A/k,y=1-M-x,C=y*f[b+1]+M*f[b+4]+x*f[b+7];if(C<n)continue;let P=Math.floor((y*f[b+2]+M*f[b+5]+x*f[b+8]-o)/l)*c+Math.floor((y*f[b]+M*f[b+3]+x*f[b+6]-i)/l);C>u[P]&&(u[P]=C)}}if(t)for(let b=0;b<u.length;b+=1)u[b]<e+Dm&&u[b]>-1/0&&t(i+(b%c+.5)*l,o+(Math.floor(b/c)+.5)*l)&&(u[b]=-1/0);for(let b of[Math.max,Math.min]){let S=u.slice();for(let k=2;k<h-2;k+=1)for(let T=2;T<c-2;T+=1){let A=k*c+T;if(S[A]!==-1/0)for(let M=-2;M<=2;M+=1)for(let x=-2;x<=2;x+=1){let y=S[A+M*c+x];y>-1/0&&(u[A]=b(u[A],y))}}}let d=new Uint8Array(c*h),g=[0];for(d[0]=1;g.length;){let b=g.pop(),S=b%c;for(let k of[S>0?b-1:-1,S<c-1?b+1:-1,b-c,b+c])k<0||k>=d.length||d[k]||u[k]>-1/0||(d[k]=1,g.push(k))}let _=[],p=0,m=0;for(let b=0;b<u.length;b+=1)u[b]>-1/0?(p+=u[b],m+=1):(!d[b]||t!=null&&t(i+(b%c+.5)*l,o+(Math.floor(b/c)+.5)*l))&&_.push(b);let v=Float32Array.from(u,b=>b>-1/0?b-.03:NaN);for(let b of _)v[b]=p/m;for(let b=0;b<150;b+=1)for(let S of _){let k=0,T=0;for(let A of[S-1,S+1,S-c,S+c])v[A]===v[A]&&(k+=v[A],T+=1);T&&(v[S]=k/T)}return{hoehe:v,innen:new Set(_),nx:c,nz:h,x0:i,z0:o,zelle:l,bei:(b,S)=>v[Math.floor((S-o)/l)*c+Math.floor((b-i)/l)]}}function Um(s,e,t){let n=xS(s,e,t);if(!n||!n.innen.size)return null;let i=new Set(n.innen);for(let l of n.innen)for(let c of[-n.nx,0,n.nx])for(let h of[-1,0,1])i.add(l+h+c);let r=[];for(let l=0;l<n.nz-1;l+=1)for(let c=0;c<n.nx-1;c+=1){let h=l*n.nx+c,u=[h,h+n.nx,h+1,h+n.nx+1];if(!(u.some(f=>Number.isNaN(n.hoehe[f]))||!u.some(f=>i.has(f))))for(let f of[0,1,2,2,1,3])r.push(n.x0+(u[f]%n.nx+.5)*n.zelle,n.hoehe[u[f]],n.z0+(Math.floor(u[f]/n.nx)+.5)*n.zelle)}let o=new dt;o.setAttribute("position",new Pt(r,3));let a=new Ze(o,new wt({colorWrite:!1,depthWrite:!1,side:ht}));return a.castShadow=!0,a.raycast=()=>{},a}var Vn=Math.PI/180,Yr=5,bS=.12,yS=20;function Wh(s,e,t){let n=(s-946728e6)/864e5,i=(357.529+.98560028*n)*Vn,r=(280.459+.98564736*n+1.915*Math.sin(i)+.02*Math.sin(2*i))*Vn,o=(23.439-36e-8*n)*Vn,a=Math.atan2(Math.cos(o)*Math.sin(r),Math.cos(r)),l=Math.asin(Math.sin(o)*Math.sin(r)),c=((18.697374558+24.06570982441908*n)*15+t)*Vn-a,h=e*Vn;return{hoehe:Math.asin(Math.sin(h)*Math.sin(l)+Math.cos(h)*Math.cos(l)*Math.cos(c))/Vn,azimut:(Math.atan2(-Math.sin(c),Math.tan(l)*Math.cos(h)-Math.sin(h)*Math.cos(c))/Vn+360)%360}}function yl({hoehe:s,azimut:e},t=0){let n=(e-t)*Vn,i=Math.cos(s*Vn);return[Math.sin(n)*i,Math.sin(s*Vn),-Math.cos(n)*i]}var Om=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`,xl=s=>`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;function vS(s,e,t){let n=[];for(let i=0;i<1440;i+=Yr)Wh(new Date(s.getFullYear(),s.getMonth(),s.getDate(),0,i).getTime(),e,t).hoehe>-.8&&n.push(i);return n.length&&n.length<1440/Yr?{auf:n[0],unter:n[n.length-1]}:null}var wS=[["","Echt"],["sunny","Klar"],["cloudy","Wolken"],["fog","Nebel"],["rainy","Regen"],["pouring","Guss"],["lightning-rainy","Gewitter"],["snowy","Schnee"]],Fm=[["Fr\xFChling",3,24],["Sommer",6,15],["Herbst",9,18],["Winter",0,15]],bl=(s,e,t,n,i)=>{let r=D("input");return Object.assign(r,{type:"range",min:e,max:t,step:n}),r.setAttribute("aria-label",s),r.addEventListener("input",i),r},Bm=(s,e)=>{let t=D("label","",s);return t.append(e),t},MS=["Nord","Nordost","Ost","S\xFCdost","S\xFCd","S\xFCdwest","West","Nordwest"],SS=s=>MS[Math.round((s%360+360)%360/45)%8],vl=class{constructor(e){this._b=e,this._gewaehlt=null,this._frei=null,this._nord=e.config.sonne.nord,this._art="zeit",this._knopf=dn("sonne",pt("sonne"),"Sonne",()=>this._klappe(this._feld.hidden)),this._knopf.setAttribute("aria-pressed","false"),this._feld=D("div","sonnenfeld"),this._uhr=D("div","uhrzeit"),this._text=D("span","sonnentext"),this._tag=D("input"),this._tag.type="date",this._tag.setAttribute("aria-label","Datum"),this._tag.addEventListener("change",()=>{this._tag.value&&this._waehle()});let t=D("div","datumzeile");t.append(this._text,this._tag);let n=D("div","sonnenkopf");n.append(this._uhr,t),this._spiel=dn("spiel",pt("spiel"),"Abspielen",()=>this._laeuft?this._halte():this._spiele()),this._arten=new Map([["wetter",e.config.wetter?"Wetter":"Jahreszeit"],["frei","Von Hand"],["nord","Norden"]].map(([f,d])=>[f,ye("art",d,()=>this._waehleArt(this._art===f?"zeit":f))])),this._jetzt=ye("","Jetzt",()=>{this._halte(),this._gewaehlt=null,this._frei=null,this._nord=this._b.config.sonne.nord,this._probiere(""),this._waehleArt("zeit")}),this._regler=bl("Uhrzeit",0,1435,Yr,()=>this._waehle()),this._linie=D("div","tagbogen"),this._knauf=D("div","knauf");let i=D("div","kurve");i.append(this._regler,this._linie,this._knauf),this._azimut=bl("Richtung",0,359,1,()=>this._schiebe()),this._hoehe=bl("H\xF6he",-10,90,1,()=>this._schiebe()),this._norden=bl("Norden",-180,180,1,()=>{this._nord=Number(this._norden.value),this._stelle()}),this._probe="";let r=(f,d,g)=>{let _=D("div","proben");_.setAttribute("role","group"),_.setAttribute("aria-label",f);let p=new Map(d.map(([m,v])=>[m,ye("",v,()=>g(m))]));return _.append(...p.values()),[_,p]},[o,a]=r("Wetter ausprobieren",wS,f=>{this._probiere(f),this._stelle()}),[l,c]=r("Jahreszeit ausprobieren",Fm.map(([f])=>[f,f]),f=>this._waehleZeit(f));a.get("pouring").setAttribute("aria-label","Starkregen"),this._proben=a,this._saison=c,e.lage.ausprobieren=()=>this._knopf.hidden?null:()=>{this._klappe(!0),this._waehleArt("wetter")},this._zeilen={zeit:[i],frei:[Bm("Richtung",this._azimut),Bm("H\xF6he",this._hoehe)],nord:[this._norden],wetter:[...e.config.wetter?[o]:[],l]};let h=D("div","sonnenmitte");h.append(...Object.values(this._zeilen).flat());let u=D("div","sonnenarten");u.append(...this._arten.values(),this._jetzt),this._feld.append(n,this._spiel,h,u),this._feld.hidden=!0,this._knopf.hidden=!0,this._takt=()=>this._laufe(),e.viewer.takt.add(this._takt),e.leiste.append(this._knopf),e.fuss.append(this._feld)}ids(){return["sun.sun"]}verbinde(e,t){this._schluessel=null;let n=this._b.config;if(this._oben=t===n.uebersicht,this._oben)return;let i=Ai(n).map(a=>e.objekt(a)).filter(Boolean).map(Hn).filter(a=>a.dreiecke.length),r=oi(i.map(a=>a.dreiecke)),o=Um(kn(e.netze),i.length?Math.max(...i.map(a=>a.hoehe)):0,r?(a,l)=>r.nummer(a,l)>0:void 0);o&&e.gruppe.add(o)}aktualisiere(e){let{latitude:t,longitude:n}=(e==null?void 0:e.config)||{};this._ort=Number.isFinite(t)&&Number.isFinite(n)?{breite:t,laenge:n}:null,this._knopf.hidden=!this._ort||!this._b.config.sonne.regler,this._stelle()}_klappe(e){this._halte(),this._feld.hidden=!e,this._knopf.setAttribute("aria-pressed",String(e)),e||(this._gewaehlt=null,this._frei=null,this._art="zeit",this._probiere("")),this._stelle()}_waehleArt(e){this._halte(),this._art=e,e==="frei"?this._frei||(this._frei={azimut:Math.round(this._stand.azimut)%360,hoehe:Math.round(Math.max(-10,this._stand.hoehe))}):this._frei=null,this._stelle()}_waehle(){this._halte();let[e,t,n]=this._tag.value.split("-").map(Number);this._gewaehlt={...this._gewaehlt,tag:e?new Date(e,t-1,n):new Date,minute:Number(this._regler.value)},this._stelle()}_probiere(e){var t,n;e!==this._probe&&(this._probe=e,(n=(t=this._b.lage).probiereWetter)==null||n.call(t,e||null))}_waehleZeit(e){let[,t,n]=Fm.find(([r])=>r===e),i=new Date().getFullYear();this._gewaehlt={tag:new Date(i,(t+(this._ort.breite<0?6:0))%12,n),minute:this._minute,saison:!0},this._stelle()}_schiebe(){this._frei={azimut:Number(this._azimut.value),hoehe:Number(this._hoehe.value)},this._stelle()}_spiele(){var n;let e=((n=this._gewaehlt)==null?void 0:n.tag)||new Date,t=vS(e,this._ort.breite,this._ort.laenge)||{auf:0,unter:1435};this._laeuft={minute:Math.max(0,t.auf-30),bis:Math.min(1435,t.unter+30),tempo:(t.unter-t.auf+60)/yS},this._gewaehlt={...this._gewaehlt,tag:e,minute:this._laeuft.minute},this._zuletzt=performance.now(),this._stelle(),this._b.viewer.zeichne()}_laufe(){let e=this._laeuft;if(!e)return!1;let t=performance.now(),n=Math.min(1,(t-this._zuletzt)/1e3);return this._zuletzt=t,e.minute=Math.min(e.bis,e.minute+n*e.tempo),e.minute===e.bis&&(this._laeuft=null),this._gewaehlt.minute=Math.round(e.minute),this._stelle(),!!this._laeuft}_halte(){this._laeuft&&(this._laeuft=null,this._zeigeFeld())}_stelle(){var g,_,p,m,v;if(!this._ort)return;let{breite:e,laenge:t}=this._ort,n=new Date;this._heute=((g=this._gewaehlt)==null?void 0:g.tag)||n,this._minute=(p=(_=this._gewaehlt)==null?void 0:_.minute)!=null?p:Math.floor((n.getHours()*60+n.getMinutes())/Yr)*Yr;let i=this._heute,r=new Date(i.getFullYear(),i.getMonth(),i.getDate(),0,this._minute).getTime(),o=this._stand=this._frei||Wh(r,e,t),a=this._b.config.mond&&!this._frei&&o.hoehe<-4?ir(r,e,t):null,l=a&&a.hoehe>0?{...a,richtung:yl(a,this._nord)}:null;this._b.lage.himmel={ms:r,ort:this._ort,sonne:o,mond:l,saison:!!((m=this._gewaehlt)!=null&&m.saison)},(v=this._b.lage.garten)==null||v.zeit(),this._zeigeFeld();let c=!!this._probe||!this._gewaehlt&&!this._frei,h=this._frei?`${o.azimut} ${o.hoehe} ${this._nord}`:`${xl(i)} ${this._minute} ${this._nord} ${c}`;if(h===this._schluessel)return;this._schluessel=h;let{tag:u,nacht:f}=this._b.config.licht,d=Math.max(0,Math.min(1,o.hoehe/12));if(l){this._b.viewer.setzeSonne(new I(...l.richtung),{echt:c,himmel:f+(u-f)*Ta(o.hoehe),sonne:u*bS*l.hell*Math.min(1,l.hoehe/10),farbe:new ue("#b9cdf5")});return}this._b.viewer.setzeSonne(new I(...yl(o,this._nord)),{echt:c,himmel:f+(u-f)*Ta(o.hoehe),sonne:u*Math.sqrt(d),farbe:new ue("#ff9d52").lerp(new ue("#fff4e2"),Math.max(0,Math.min(1,o.hoehe/25)))})}_zeigeFeld(){if(this._feld.hidden||!this._stand)return;let{azimut:e,hoehe:t}=this._stand,n=this._art==="zeit",i=this._art==="wetter";this._feld.classList.toggle("probe",i);let r=zh(Xa(this._b.lage.himmel.ms,this._ort.breite));for(let[a,l]of this._proben)l.setAttribute("aria-pressed",String(a===this._probe));for(let[a,l]of this._saison)l.setAttribute("aria-pressed",String(a===r));for(let[a,l]of this._arten)l.setAttribute("aria-pressed",String(a===this._art));for(let[a,l]of Object.entries(this._zeilen))for(let c of l)c.hidden=a!==this._art;let o=!!this._laeuft;this._spiel.lastChild.textContent!==(o?"Anhalten":"Abspielen")&&(this._spiel.replaceChildren(pt(o?"halt":"spiel"),D("span","",o?"Anhalten":"Abspielen")),this._spiel.setAttribute("aria-label",o?"Anhalten":"Abspielen"),this._spiel.title=o?"Anhalten":"Abspielen"),this._spiel.hidden=!n,this._tag.hidden=!n,this._jetzt.disabled=!this._probe&&!this._gewaehlt&&!this._frei&&this._nord===this._b.config.sonne.nord,this._regler.value=this._minute,this._regler.setAttribute("aria-valuetext",`${Om(this._minute)} Uhr`),this._tag.value!==xl(this._heute)&&(this._tag.value=xl(this._heute)),this._norden.value=this._nord,this._frei&&(this._azimut.value=e,this._hoehe.value=t),n&&this._zeigeKurve(t),this._uhr.textContent=n||i?Om(this._minute):this._art==="frei"?`${Math.round(t)}\xB0`:`${this._nord}\xB0`,this._text.textContent=n?`${this._heute.toLocaleDateString("de-DE",{day:"numeric",month:"long"})}, ${t>0?`${Math.round(t)}\xB0 hoch`:"Sonne unten"}`:i?this._probentext():this._art==="frei"?`${t>0?"hoch":"unter dem Horizont"}, aus ${SS(e)} (${Math.round(e)}\xB0)`:t<=0?"Ohne Sonne keine Schatten. Stell zuerst mit der Kurve eine Uhrzeit ein, zu der du die Schatten am Haus kennst.":`Schieben, bis die Schatten zu drau\xDFen passen. Dann in die YAML: sonne: { nord: ${this._nord} }`}_probentext(){let e=this._b.config;return["","sunny","cloudy"].includes(this._probe)||this._oben?`${this._heute.toLocaleDateString("de-DE",{day:"numeric",month:"long"})}${this._probe?", ausprobiert":""}`:e.uebersicht?`Zu sehen in der Ansicht \u201E${this._b.etagenName(e.uebersicht)}\u201C`:"Zu sehen, sobald in der YAML uebersicht steht"}_zeigeKurve(e){let{breite:t,laenge:n}=this._ort,i=this._heute,r=Math.min(90,90-Math.abs(t)+23.5),o=c=>Math.max(0,Math.min(1,c/r)),a=`${xl(i)} ${t} ${n}`;if(a!==this._kurveFuer){this._kurveFuer=a;let c=[];for(let h=0;h<=1440;h+=15)c.push(`${(h/1440*100).toFixed(2)}% ${(100-100*o(Wh(new Date(i.getFullYear(),i.getMonth(),i.getDate(),0,h).getTime(),t,n).hoehe)).toFixed(1)}%`);this._linie.style.clipPath=`polygon(0% 100%, ${c.join(", ")}, 100% 100%)`}let l=`${(this._minute/1440*100).toFixed(2)}%`;this._knauf.style.left=l,this._knauf.style.setProperty("--hoch",o(e).toFixed(3))}ruhe(e){e&&this._klappe(!1)}loese(){this._laeuft=null,this._b.viewer.takt.delete(this._takt),this._knopf.remove(),this._feld.remove()}};var $h=`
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
  .wahl button[hidden] { display: none; } .schmal .wahl.alle button { padding: 0 8px; font-size: 13px; } .schmal .wahl.alle + .fuehler { padding: 0 8px; font-size: 13px; } .schmal .wahl.vier button { padding: 0 5px; font-size: 12.5px; }
  .schild.grad.maessig { background: #f0b432; color: #1b1b1b; } .schild.grad.schlecht { background: #b3261e; color: #fff; }
  .schild.grad.heizt { background: #ec7a26; color: #1b1b1b; } .schild.grad.kuehlt { background: #2f7fc4; color: #fff; } .schild.grad.pause, .schild.grad.aus, .schild.grad.offen { background: #3c434b; color: #fff; }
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
  .sonnenarten { grid-area: arten; display: grid; grid-template-columns: repeat(4, auto); grid-gap: 6px; }
  .proben { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-gap: 6px; } .proben + .proben { margin-top: 10px; } .proben[hidden] { display: none; }
  .proben button { padding: 0 2px; margin: 0; font-size: 14px; }
  .sonnenarten button { padding: 0 11px; font-size: 14px; }
  .schmal .sonnenfeld { grid-template: "kopf spiel" auto "mitte mitte" auto "arten arten" auto / minmax(0, 1fr) auto; grid-gap: 8px; margin: 0 10px 10px; padding: 12px 14px; }
  .schmal .sonnenarten button { padding: 0 4px; }
  .schmal .probe .sonnenkopf { grid-column: 1 / -1; display: flex; align-items: baseline; } .schmal .probe .uhrzeit { font-size: 24px; margin-right: 10px; } .schmal .probe .datumzeile { margin: 0; }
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
`;var AS=new Set(["on","open","opening","closing","unlocked","cleaning","returning","mowing","playing"]),Hm={light:"mdi:lightbulb",switch:"mdi:power-socket-de",input_boolean:"mdi:toggle-switch",binary_sensor:"mdi:radiobox-marked",sensor:"mdi:gauge",climate:"mdi:thermostat",cover:"mdi:window-shutter",lock:"mdi:lock",camera:"mdi:cctv",vacuum:"mdi:robot-vacuum",lawn_mower:"mdi:robot-mower",fan:"mdi:fan",media_player:"mdi:speaker"},ES={motion:"mdi:motion-sensor",occupancy:"mdi:motion-sensor",door:"mdi:door",window:"mdi:window-closed-variant",garage_door:"mdi:garage"},TS=/^°[CF]$/,Vm=s=>(s==null?void 0:s.device_class)==="temperature"||TS.test((s==null?void 0:s.unit_of_measurement)||""),Gm=(s,e,t)=>{var n;return t.has(s.entity)&&((n=e==null?void 0:e.attributes)==null?void 0:n.device_class)!=="outlet"&&!/steckdose/i.test(s.entity)},Wm=(s,e)=>s.entity.startsWith("climate.")?s.art==="wert":s.entity.startsWith("sensor.")&&Vm(e==null?void 0:e.attributes),RS={feuchte:"humidity",co2:"carbon_dioxide"},CS=(s,e,t)=>{var n;return s==="heizung"?e.entity.startsWith("climate."):e.entity.startsWith("sensor.")&&((n=t==null?void 0:t.attributes)==null?void 0:n.device_class)===RS[s]};function PS(s,e,t){if(s.zeigen)return s.zeigen==="immer";if(s.gefahr)return!1;let[n]=s.entity.split(".");return!Wm(s,e)&&!["sensor","switch","input_boolean","binary_sensor"].includes(n)||Gm(s,e,t)}var wl=class{constructor(e){this._b=e,this._hier=[],this._lampen=new Set(e.config.schalter.filter(t=>t.leuchten).map(t=>t.entity)),this._knopf=dn("geraete",pt("geraete"),"Ger\xE4te",()=>e.setzeModus(e.modus==="geraete"?"normal":"geraete")),e.leiste.append(this._knopf)}ids(){return this._b.config.symbole.map(e=>e.entity)}verbinde(e,t){var i;let n=((i=this._b.config.waerme)==null?void 0:i.etagen[t])||[];this._waerme=$s(n),this._fuehler=new Set(n.flatMap(r=>In(r).map(o=>o.entity))),this._heizung=new Set(n.flatMap(ri)),this._hier=this._b.config.symbole.filter(r=>r.etage===t).map(r=>({s:r,p:e.ort(r)})).filter(r=>r.p)}aktualisiere(e){var r,o,a;let t=this._b.waermeAktiv(),n=this._b.modus==="geraete";this._knopf.setAttribute("aria-pressed",String(n));let i=[];if(this._b.modus!=="strom")for(let{s:l,p:c}of this._hier){let h=(r=e==null?void 0:e.states)==null?void 0:r[l.entity];if(!h)continue;let u=Wm(l,h);if(t?!(this._b.lage.groesse==="temperatur"?u:CS(this._b.lage.groesse,l,h))||(this._b.lage.groesse==="heizung"?this._heizung:this._fuehler).has(l.entity):!(PS(l,h,this._lampen)||n&&!(u&&this._waerme&&!l.zeigen)))continue;let[f]=l.entity.split("."),d=Va(l,e),g=d&&$r(l,e);if(g&&this._b.config.zwilling&&!this._b.config.zwilling.ignorieren.has(l.entity))continue;let _=["unavailable","unknown"].includes(h.state),p=null;if(l.art==="wert"){let m=f==="climate"?st(e,l.entity,"current_temperature"):Vm(h.attributes)?st(e,l.entity):null;p=_?"\u2013":m!==null?zt(m):tn(e,l.entity)}i.push({id:l.id,p:c,text:p,icon:p===null?l.icon||(d?nn[d][g?"alarm":"icon"]:null)||((o=h.attributes)==null?void 0:o.icon)||ES[(a=h.attributes)==null?void 0:a.device_class]||(f==="switch"&&Gm(l,h,this._lampen)?Hm.light:Hm[f])||"mdi:circle-medium":null,klasse:`${p===null?"symbol":"wert"}${_?" weg":g?" alarm":d?"":AS.has(h.state)?" an":""}`,titel:`${je(e,l)}: ${d&&!_?g?Ks(d):nn[d].ruhig:tn(e,l.entity)}`,rang:l.tippen==="schalten"?1:0,tippen:()=>this._b.fuehreAus(l,"tippen"),halten:()=>this._b.fuehreAus(l,"halten")})}this._b.schilder.setze("symbole",i)}loese(){this._knopf.remove()}};var Ml=class{constructor(e,{tippen:t,halten:n}){this._leinwand=e,this._finger=new Set,this._start=null;let i=r=>{let o=e.getBoundingClientRect();return[r.clientX-o.left,r.clientY-o.top]};this._hoerer={pointerdown:r=>{if(this._finger.add(r.pointerId),this._vergiss(),this._finger.size>1||r.button!==0)return;let[o,a]=i(r);this._start={id:r.pointerId,x:o,y:a},this._uhr=setTimeout(()=>{this._vergiss(),n(o,a)},550)},pointermove:r=>{if(!this._start||r.pointerId!==this._start.id)return;let[o,a]=i(r);Math.hypot(o-this._start.x,a-this._start.y)>9&&this._vergiss()},pointerup:r=>{this._finger.delete(r.pointerId);let o=this._start;this._vergiss(),o&&o.id===r.pointerId&&t(o.x,o.y)},pointercancel:r=>{this._finger.delete(r.pointerId),this._vergiss()},contextmenu:r=>r.preventDefault()};for(let[r,o]of Object.entries(this._hoerer))e.addEventListener(r,o)}_vergiss(){clearTimeout(this._uhr),this._start=null}loese(){this._vergiss();for(let[e,t]of Object.entries(this._hoerer))this._leinwand.removeEventListener(e,t)}};function kS(s,e){let t=(n,i)=>{let r=new Float32Array(e*e);for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){let l=n[o*e+a];for(let c=Math.max(0,o-1);c<=Math.min(e-1,o+1);c+=1)for(let h=Math.max(0,a-1);h<=Math.min(e-1,a+1);h+=1)l=i(l,n[c*e+h]);r[o*e+a]=l}return r};return t(t(s,Math.min),Math.max)}function $m(s,e=256){let[t,n,i,r]=[1/0,-1/0,1/0,-1/0];for(let f=0;f<s.length;f+=3)t=Math.min(t,s[f]),n=Math.max(n,s[f]),i=Math.min(i,s[f+2]),r=Math.max(r,s[f+2]);if(!(n>t)||!(r>i))return null;let o=n-t,a=r-i,l=new Float32Array(e*e).fill(-1e4),c=f=>(f-t)/o*e,h=f=>(f-i)/a*e,u=(f,d,g)=>{let _=Math.min(e-1,Math.max(0,d))*e+Math.min(e-1,Math.max(0,f));g>l[_]&&(l[_]=g)};for(let f=0;f+8<s.length;f+=9){let[d,g,_,p,m,v,b,S,k]=[c(s[f]),s[f+1],h(s[f+2]),c(s[f+3]),s[f+4],h(s[f+5]),c(s[f+6]),s[f+7],h(s[f+8])],T=(p-d)*(k-_)-(b-d)*(v-_);if(u(Math.floor(d),Math.floor(_),g),u(Math.floor(p),Math.floor(v),m),u(Math.floor(b),Math.floor(k),S),!(Math.abs(T)<1e-9))for(let A=Math.max(0,Math.floor(Math.min(_,v,k)));A<=Math.min(e-1,Math.floor(Math.max(_,v,k)));A+=1)for(let M=Math.max(0,Math.floor(Math.min(d,p,b)));M<=Math.min(e-1,Math.floor(Math.max(d,p,b)));M+=1){let x=M+.5-d,y=A+.5-_,C=(x*(k-_)-(b-d)*y)/T,P=((p-d)*y-x*(v-_))/T;C>=0&&P>=0&&C+P<=1&&u(M,A,g+C*(m-g)+P*(S-g))}}return{feld:kS(l,e),n:e,x0:t,z0:i,bx:o,bz:a}}var Sl={"clear-night":["Klar","mond",0],sunny:["Sonnig","sonne",0],partlycloudy:["Teils bew\xF6lkt","teils",.4],cloudy:["Bew\xF6lkt","wolke",.85],fog:["Nebel","nebel",.9],rainy:["Regen","regen",.9,"regen",2],pouring:["Starkregen","regen",1,"regen",3],snowy:["Schnee","schnee",.9,"schnee",2],"snowy-rainy":["Schneeregen","schnee",.9,"schneeregen",2],hail:["Hagel","schnee",1,"hagel",3],lightning:["Gewitter","blitz",.85],"lightning-rainy":["Gewitter mit Regen","blitz",1,"regen",3],windy:["Windig","wind",.2],"windy-variant":["Windig, Wolken","wind",.6],exceptional:["Unwetter","warnung",.7]},IS={"km/h":1,"m/s":3.6,mph:1.609,kn:1.852,"ft/s":1.097},zS={"mm/h":1,"in/h":25.4,"mm/d":1/24,"in/d":25.4/24},LS={cm:1,mm:.1,m:100,in:2.54},Xh={temperatur:"Temperatur",gefuehlt:"Gef\xFChlt",feuchte:"Luftfeuchte",uv:"UV-Index",wind:"Wind",regen:"Regen",schneehoehe:"Schneeh\xF6he",einstrahlung:"Sonnenstrahlung"},jh=s=>{var e;return((e=Sl[s])==null?void 0:e[0])||null},Yh=s=>{var e;return((e=Sl[s])==null?void 0:e[1])||"wolke"},jm=s=>{let e=Math.round(s);return e<3?"niedrig":e<6?"mittel":e<8?"hoch":e<11?"sehr hoch":"extrem"};function NS(s,e,t){let n=Dt(s,e),i=n.attribute.unit_of_measurement,r=st(s,e);return n.art!=="ok"||r===null?{v:null,grund:n.art==="fehlt"?"nicht vorhanden":"antwortet nicht"}:t&&!(i in t)?{v:null,grund:`misst ${i||"ohne Einheit"}, gebraucht wird ${Object.keys(t)[0]}`}:{v:r*(t?t[i]:1),roh:r,e:i}}var DS=s=>{let e=Math.sin(s*Math.PI/180);return e>0?1098*e*Math.exp(-.057/e):0};function qh(s,e){var v,b,S,k,T,A,M,x,y,C;let t=e.entity?Dt(s,e.entity):{art:"fehlt",attribute:{}},n=t.attribute,i=t.art==="ok"&&Sl[s.states[e.entity].state]?s.states[e.entity].state:null,r=[],o=(P,N,B,j)=>{var q;if(e[P]){let G=NS(s,e[P],B);if(G.v!==null)return{...G,id:e[P]};r.push({name:P,id:e[P],grund:G.grund})}let F=N&&t.art==="ok"?st(s,e.entity,N):null;return F===null?null:{v:F*((q=B==null?void 0:B[j])!=null?q:1),roh:F,e:j}},a=o("temperatur","temperature",null,n.temperature_unit),l=o("wind","wind_speed",IS,n.wind_speed_unit),c=o("windrichtung","wind_bearing",null),h={temperatur:a,gefuehlt:o("gefuehlt","apparent_temperature",null,n.temperature_unit),feuchte:o("feuchte","humidity",null,"%"),uv:o("uv","uv_index",null),wind:l,schneehoehe:o("schneehoehe",null,LS),einstrahlung:null,regen:null};if((v=h.uv)!=null&&v.id&&/W\/|lx/i.test(h.uv.e||"")){r.push({name:"uv",id:e.uv,grund:`misst ${h.uv.e}, gebraucht wird der UV-Index`});let P=t.art==="ok"?st(s,e.entity,"uv_index"):null;h.uv=P===null?null:{v:P,roh:P}}let u=a&&(/F/.test(a.e||"")?(a.v-32)*5/9:a.v),[,,f,d=null,g=0]=Sl[i]||[null,null,0],_=t.art==="ok"?st(s,e.entity,"cloud_coverage"):null;if(_!==null&&(f=Math.max(d?.7:0,Math.min(1,_/100))),e.regen){let P=null;if(e.regen.startsWith("binary_sensor.")){let N=Dt(s,e.regen);N.art==="ok"?P=N.an?2:0:r.push({name:"regen",id:e.regen,grund:N.art==="fehlt"?"nicht vorhanden":"antwortet nicht"})}else h.regen=o("regen",null,zS),P=(S=(b=h.regen)==null?void 0:b.v)!=null?S:null;P>0?(d||(d=u!==null&&u<=0?"schnee":"regen",i=i!=null&&i.startsWith("lightning")?"lightning-rainy":d==="schnee"?"snowy":"rainy"),g=P<1?1:P<5?2:3,f=Math.max(f,.7),i==="pouring"&&g<3?i="rainy":i==="rainy"&&g===3&&(i="pouring")):P===0&&d==="regen"&&(d=null,g=0,i=i==="lightning-rainy"?"lightning":"cloudy")}let p=Number((M=(A=(T=(k=s==null?void 0:s.states)==null?void 0:k["sun.sun"])==null?void 0:T.attributes)==null?void 0:A.elevation)!=null?M:NaN);e.einstrahlung&&(h.einstrahlung=o("einstrahlung",null,{"W/m\xB2":1,"W/m2":1,lx:1/120,klx:1e3/120}),h.einstrahlung&&p>=10&&(f=Math.max(0,Math.min(1,(1-h.einstrahlung.v/DS(p))/.75))));let m=h.schneehoehe?Math.min(1,h.schneehoehe.v/3):e.schneehoehe?0:d==="schnee"?.85:d==="schneeregen"?.4:0;return{art:i,text:jh(i),zeichen:Yh(i),grad:(x=a==null?void 0:a.v)!=null?x:null,werte:h,fehler:r,richtung:(y=c==null?void 0:c.v)!=null?y:null,wind:(C=l==null?void 0:l.v)!=null?C:0,faellt:d,staerke:g,wolken:f,nebel:i==="fog",gewitter:!!(i!=null&&i.startsWith("lightning")),schnee:m}}function Ym(s,e){let{wolken:t,faellt:n,staerke:i,nebel:r,gewitter:o,schnee:a}=qh({states:{"weather.beispiel_probe":{state:e,attributes:{}}}},{entity:"weather.beispiel_probe"});return{...s,wolken:t,faellt:n,staerke:i,nebel:r,gewitter:o,schnee:a}}var US=new Set(["rainy","pouring","snowy","snowy-rainy","hail","lightning-rainy"]),Xm=s=>US.has(s.condition)||s.precipitation>=.1&&!(s.precipitation_probability<40),OS=s=>{var e;return(e=s.condition)!=null&&e.startsWith("snowy")?"Schnee":s.condition==="lightning-rainy"?"Gewitter":s.condition==="hail"?"Hagel":"Regen"};function qm(s,e,t=Date.now()){let n=e==="hourly"?36e5:e==="daily"?864e5:432e5;return(s||[]).filter(i=>new Date(i.datetime).getTime()+n>t).slice(0,e==="hourly"?12:7)}var Al=(s,e)=>{let t=new Date(s.datetime);return e==="hourly"?`${t.getHours()} Uhr`:`${t.toLocaleDateString("de-DE",{weekday:"short",day:"numeric"})}${e==="twice_daily"?s.is_daytime===!1?" nachts":" tags":""}`};function Km(s,e){if(!s.length)return"";let t=s.length;if(e){let i=s.findIndex((o,a)=>a>0&&!Xm(o)),r={schnee:"Schnee",schneeregen:"Schneeregen",hagel:"Hagel"}[e]||"Regen";return i<0?`${r} auch in den n\xE4chsten ${t} Stunden`:`${r} bis etwa ${Al(s[i],"hourly")}`}let n=s.find((i,r)=>r>0&&Xm(i));return n?`${OS(n)} ab etwa ${Al(n,"hourly")}`:`N\xE4chste ${t} Stunden trocken`}var Kh=(s,e=1)=>s.toFixed(e).replace(".",",").replace(/,0$/,""),FS=["Nord","Nordost","Ost","S\xFCdost","S\xFCd","S\xFCdwest","West","Nordwest"],BS=.12,El=class{constructor(e){this._b=e,this._c=e.config.wetter,this._bewegt=this._c.bewegung&&!Pn(),this._wolken=0,this._knopf=ye("wetterknopf",void 0,()=>this._oeffne()),this._text=D("span",""),this._knopf.append(pt("wolke"),this._text),this._knopf.hidden=!0;let{ebene:t}=e.schilder;e.ecke.append(this._knopf),this._himmel=D("div","himmel"),this._himmel.setAttribute("aria-hidden","true"),this._himmel.hidden=!0;for(let n of["fern","nah"]){let i=D("div",`fall ${n}`);i.append(D("i")),this._himmel.append(i)}this._himmel.append(D("div","blitz")),t.before(this._himmel),e.blatt.melde("wetter",()=>this._seite(),{beimSchliessen:()=>this._kuendige()}),this._probe=null,this._gemalt=null,e.lage.probiereWetter=n=>{this._probe=n,this._lage&&this._male()},this._nach=()=>this._neige(),e.viewer.nachBild.add(this._nach)}ids(){return["sun.sun",...["entity","temperatur","gefuehlt","feuchte","uv","wind","windrichtung","regen","schneehoehe","einstrahlung"].map(e=>this._c[e]).filter(Boolean)]}verbinde(e,t){var n;this._modell=e,this._oben=t===this._b.config.uebersicht,this._karte=void 0,(n=this._b.viewer.lichtfeld)==null||n.setzeSchnee(0),this._schnee=0}aktualisiere(e){var o,a,l;this._hass=e;let t=this._lage=qh(e,this._c),{viewer:n}=this._b,i=t.grad!==null?zt(t.grad):t.text||"";this._knopf.hidden=!i,this._b.rahmen.classList.toggle("mitwetter",!!i),this._text.textContent!==i&&(this._text.textContent=i);let r=t.text?t.zeichen:"waerme";r!==this._bild&&(this._bild=r,this._knopf.firstChild.replaceWith(pt(r))),this._knopf.setAttribute("aria-label",`Wetter: ${[t.text,t.grad!==null&&zt(t.grad)].filter(Boolean).join(", ")}`),this._b.lage.wetter=t,(a=(o=this._b.lage).ruhe)==null||a.call(o),(this._c.effekte||this._probe)&&this._male(),((l=this._b.blatt.offen)==null?void 0:l.art)==="wetter"&&this._b.blatt.aktualisiere()}_male(){let{viewer:e}=this._b,t={wolken:0,nebel:!1,schnee:0,faellt:null,gewitter:!1},n=this._probe?Ym(this._lage,this._probe):this._c.effekte?this._lage:{...this._lage,...t},i=this._probe?!Pn():this._bewegt,r=this._probe!==this._gemalt;this._gemalt=this._probe,(r||Math.abs(n.wolken-this._wolken)>=BS||n.wolken===0&&this._wolken)&&(this._wolken=n.wolken,e.setzeWolken(n.wolken)),e.setzeNebel(this._oben&&n.nebel),this._schneie(this._oben?n.schnee:0);let a=`himmel${this._oben&&i&&n.faellt?` ${n.faellt} st${n.staerke}`:""}${this._oben&&i&&n.gewitter?" gewitter":""}`;this._himmel.className!==a&&(this._himmel.className=a),this._himmel.hidden=a==="himmel",this._neige()}_schneie(e){let t=this._b.viewer.lichtfeld,n=Math.round(e*20)/20;!t||n===this._schnee||(this._schnee=n,n&&this._karte===void 0&&(this._karte=$m(kn(this._modell.netze.filter(i=>!i.material.transparent)))),t.setzeSchnee(this._karte?n:0,this._karte),this._b.viewer.zeichne())}_neige(){if(this._himmel.hidden||!this._lage)return;let{richtung:e,wind:t}=this._lage,n=0;if(e!==null){let i=new I().setFromMatrixColumn(this._b.viewer.kamera.matrixWorld,0);n=Math.round(Math.min(30,t*.55)*new I(...yl({azimut:e,hoehe:0},this._b.config.sonne.nord)).dot(i))}n!==this._winkel&&(this._winkel=n,this._himmel.style.setProperty("--neigung",`${n}deg`))}_oeffne(){if(this._b.blatt.zeigt("wetter")){this._b.blatt.schliesse();return}this._vorschau=null,this._b.blatt.oeffne("wetter"),this._abonniere()}async _abonniere(){var o,a,l,c,h;let e=this._abo={},{entity:t}=this._c,n=((c=(l=(a=(o=this._hass)==null?void 0:o.states)==null?void 0:a[t])==null?void 0:l.attributes)==null?void 0:c.supported_features)||0,i=n&2?"hourly":n&1?"daily":n&4?"twice_daily":null,r=u=>{this._abo===e&&(this._vorschau=u,this._b.blatt.aktualisiere())};if(!i||!((h=this._hass.connection)!=null&&h.subscribeMessage)){r({grund:t?"Diese Wetter-Entit\xE4t liefert keine Vorhersage":""});return}try{let u=await this._hass.connection.subscribeMessage(f=>r({typ:i,liste:f.forecast||[]}),{type:"weather/subscribe_forecast",forecast_type:i,entity_id:t});this._abo===e?this._ab=u:Zm(u)}catch{r({grund:"Vorhersage gerade nicht erreichbar"})}}_kuendige(){this._abo=null,this._ab&&Zm(this._ab),this._ab=null}_seite(){var l,c,h,u,f,d;let e=this._lage,t=this._vorschau,n=[];if(!e)return null;let i=t!=null&&t.liste?qm(t.liste,t.typ):[];i.length?n.push(D("h3","",t.typ==="hourly"?"N\xE4chste Stunden":"N\xE4chste Tage"),...i.map(g=>{var k,T;let _=D("div","stunde"),p=pt(Yh(g.condition)),m=D("span","regenmenge"),v=g.precipitation>0?`${Kh(g.precipitation)} ${((T=(k=this._hass.states[this._c.entity])==null?void 0:k.attributes)==null?void 0:T.precipitation_unit)||"mm"}`:"",b=g.precipitation_probability>0?`${Math.round(g.precipitation_probability)} %`:"";m.textContent=[v,b].filter(Boolean).join(", ");let S=Number.isFinite(g.temperature)?`${Math.round(g.temperature)}\xB0${Number.isFinite(g.templow)?` / ${Math.round(g.templow)}\xB0`:""}`:"";return _.append(D("span","wann",Al(g,t.typ)),p,D("span","lage",jh(g.condition)||""),D("b","",S),m),_})):t!=null&&t.grund||t!=null&&t.liste?n.push(D("small","absatz",t.grund||"Keine Vorhersage vorhanden")):this._c.entity&&n.push(D("small","absatz","Vorhersage wird geladen \u2026"));let r=Object.entries(e.werte).filter(([g,_])=>_&&g!=="temperatur").map(([g,_])=>{let p=g==="wind"&&e.richtung!==null?` aus ${FS[Math.round((e.richtung%360+360)%360/45)%8]}`:"";return Ge(Xh[g],g==="gefuehlt"?zt(_.roh):g==="uv"?`${Kh(_.v)}, ${jm(_.v)}`:`${Kh(_.roh)} ${_.e||""}${p}`.trim(),_.id?()=>this._b.info(_.id):null)});r.length&&n.push(D("h3","","Jetzt"),...r),e.fehler.length&&n.push(D("h3","","Kein Wert"),...e.fehler.map(g=>Ge(Xh[g.name]||"Windrichtung",g.grund,()=>this._b.info(g.id))));let o=(c=(l=this._b.lage).mond)==null?void 0:c.call(l);o&&n.push(Ge("Mond",o,()=>this._b.blatt.oeffne("mond")));let a=(u=(h=this._b.lage).ausprobieren)==null?void 0:u.call(h);return a&&n.push(ye("breit","Anderes Wetter ausprobieren",()=>{this._b.blatt.schliesse(),a()})),this._c.entity&&((d=(f=this._hass)==null?void 0:f.states)!=null&&d[this._c.entity])&&n.push(ye("breit","Mehr in Home Assistant",()=>this._b.info(this._c.entity))),{titel:[e.text,e.grad!==null&&zt(e.grad)].filter(Boolean).join(", ")||"Wetter",unter:(t==null?void 0:t.typ)==="hourly"?Km(i,e.faellt):"",inhalt:n}}loese(){this._kuendige(),this._b.viewer.nachBild.delete(this._nach),this._modell=null,this._knopf.remove(),this._himmel.remove(),this._b.rahmen.classList.remove("mitwetter")}};function Zm(s){try{Promise.resolve(s()).catch(()=>{})}catch{}}var Jm={type:"change"},Zh={type:"start"},Qm={type:"end"},Tl=new Qn,eg=new cn,HS=Math.cos(70*ma.DEG2RAD),Rl=class extends Un{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fn.ROTATE,MIDDLE:Fn.DOLLY,RIGHT:Fn.PAN},this.touches={ONE:Bn.ROTATE,TWO:Bn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(w){w.addEventListener("keydown",re),this._domElementKeyEvents=w},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Jm),n.update(),r=i.NONE},this.update=(function(){let w=new I,X=new Xt().setFromUnitVectors(e.up,new I(0,1,0)),H=X.clone().invert(),Y=new I,J=new Xt,we=new I,ke=2*Math.PI;return function(Et=null){let Qe=n.object.position;w.copy(Qe).sub(n.target),w.applyQuaternion(X),a.setFromVector3(w),n.autoRotate&&r===i.NONE&&P(y(Et)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let Tt=n.minAzimuthAngle,Rt=n.maxAzimuthAngle;isFinite(Tt)&&isFinite(Rt)&&(Tt<-Math.PI?Tt+=ke:Tt>Math.PI&&(Tt-=ke),Rt<-Math.PI?Rt+=ke:Rt>Math.PI&&(Rt-=ke),Tt<=Rt?a.theta=Math.max(Tt,Math.min(Rt,a.theta)):a.theta=a.theta>(Tt+Rt)/2?Math.max(Tt,a.theta):Math.min(Rt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor);let sn=!1;if(n.zoomToCursor&&T||n.object.isOrthographicCamera)a.radius=he(a.radius);else{let rn=a.radius;a.radius=he(a.radius*c),sn=rn!=a.radius}if(w.setFromSpherical(a),w.applyQuaternion(H),Qe.copy(n.target).add(w),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0)),n.zoomToCursor&&T){let rn=null;if(n.object.isPerspectiveCamera){let li=w.length();rn=he(li*c);let Ri=li-rn;n.object.position.addScaledVector(S,Ri),n.object.updateMatrixWorld(),sn=!!Ri}else if(n.object.isOrthographicCamera){let li=new I(k.x,k.y,0);li.unproject(n.object);let Ri=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),sn=Ri!==n.object.zoom;let Ci=new I(k.x,k.y,0);Ci.unproject(n.object),n.object.position.sub(Ci).add(li),n.object.updateMatrixWorld(),rn=w.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;rn!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(rn).add(n.object.position):(Tl.origin.copy(n.object.position),Tl.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Tl.direction))<HS?e.lookAt(n.target):(eg.setFromNormalAndCoplanarPoint(n.object.up,n.target),Tl.intersectPlane(eg,n.target))))}else if(n.object.isOrthographicCamera){let rn=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),rn!==n.object.zoom&&(n.object.updateProjectionMatrix(),sn=!0)}return c=1,T=!1,sn||Y.distanceToSquared(n.object.position)>o||8*(1-J.dot(n.object.quaternion))>o||we.distanceToSquared(n.target)>o?(n.dispatchEvent(Jm),Y.copy(n.object.position),J.copy(n.object.quaternion),we.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",_e),n.domElement.removeEventListener("pointerdown",gt),n.domElement.removeEventListener("pointercancel",E),n.domElement.removeEventListener("wheel",Q),n.domElement.removeEventListener("pointermove",z),n.domElement.removeEventListener("pointerup",E),n.domElement.getRootNode().removeEventListener("keydown",ve,{capture:!0}),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",re),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,a=new Lr,l=new Lr,c=1,h=new I,u=new ge,f=new ge,d=new ge,g=new ge,_=new ge,p=new ge,m=new ge,v=new ge,b=new ge,S=new I,k=new ge,T=!1,A=[],M={},x=!1;function y(w){return w!==null?2*Math.PI/60*n.autoRotateSpeed*w:2*Math.PI/60/60*n.autoRotateSpeed}function C(w){let X=Math.abs(w*.01);return Math.pow(.95,n.zoomSpeed*X)}function P(w){l.theta-=w}function N(w){l.phi-=w}let B=(function(){let w=new I;return function(H,Y){w.setFromMatrixColumn(Y,0),w.multiplyScalar(-H),h.add(w)}})(),j=(function(){let w=new I;return function(H,Y){n.screenSpacePanning===!0?w.setFromMatrixColumn(Y,1):(w.setFromMatrixColumn(Y,0),w.crossVectors(n.object.up,w)),w.multiplyScalar(H),h.add(w)}})(),F=(function(){let w=new I;return function(H,Y){let J=n.domElement;if(n.object.isPerspectiveCamera){let we=n.object.position;w.copy(we).sub(n.target);let ke=w.length();ke*=Math.tan(n.object.fov/2*Math.PI/180),B(2*H*ke/J.clientHeight,n.object.matrix),j(2*Y*ke/J.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(B(H*(n.object.right-n.object.left)/n.object.zoom/J.clientWidth,n.object.matrix),j(Y*(n.object.top-n.object.bottom)/n.object.zoom/J.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function q(w){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function G(w){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function se(w,X){if(!n.zoomToCursor)return;T=!0;let H=n.domElement.getBoundingClientRect(),Y=w-H.left,J=X-H.top,we=H.width,ke=H.height;k.x=Y/we*2-1,k.y=-(J/ke)*2+1,S.set(k.x,k.y,1).unproject(n.object).sub(n.object.position).normalize()}function he(w){return Math.max(n.minDistance,Math.min(n.maxDistance,w))}function de(w){u.set(w.clientX,w.clientY)}function Oe(w){se(w.clientX,w.clientX),m.set(w.clientX,w.clientY)}function Je(w){g.set(w.clientX,w.clientY)}function K(w){f.set(w.clientX,w.clientY),d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let X=n.domElement;P(2*Math.PI*d.x/X.clientHeight),N(2*Math.PI*d.y/X.clientHeight),u.copy(f),n.update()}function te(w){v.set(w.clientX,w.clientY),b.subVectors(v,m),b.y>0?q(C(b.y)):b.y<0&&G(C(b.y)),m.copy(v),n.update()}function pe(w){_.set(w.clientX,w.clientY),p.subVectors(_,g).multiplyScalar(n.panSpeed),F(p.x,p.y),g.copy(_),n.update()}function le(w){se(w.clientX,w.clientY),w.deltaY<0?G(C(w.deltaY)):w.deltaY>0&&q(C(w.deltaY)),n.update()}function Fe(w){let X=!1;switch(w.code){case n.keys.UP:w.ctrlKey||w.metaKey||w.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),X=!0;break;case n.keys.BOTTOM:w.ctrlKey||w.metaKey||w.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),X=!0;break;case n.keys.LEFT:w.ctrlKey||w.metaKey||w.shiftKey?P(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),X=!0;break;case n.keys.RIGHT:w.ctrlKey||w.metaKey||w.shiftKey?P(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),X=!0;break}X&&(w.preventDefault(),n.update())}function Ie(w){if(A.length===1)u.set(w.pageX,w.pageY);else{let X=De(w),H=.5*(w.pageX+X.x),Y=.5*(w.pageY+X.y);u.set(H,Y)}}function $e(w){if(A.length===1)g.set(w.pageX,w.pageY);else{let X=De(w),H=.5*(w.pageX+X.x),Y=.5*(w.pageY+X.y);g.set(H,Y)}}function L(w){let X=De(w),H=w.pageX-X.x,Y=w.pageY-X.y,J=Math.sqrt(H*H+Y*Y);m.set(0,J)}function Xe(w){n.enableZoom&&L(w),n.enablePan&&$e(w)}function Ve(w){n.enableZoom&&L(w),n.enableRotate&&Ie(w)}function ot(w){if(A.length==1)f.set(w.pageX,w.pageY);else{let H=De(w),Y=.5*(w.pageX+H.x),J=.5*(w.pageY+H.y);f.set(Y,J)}d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let X=n.domElement;P(2*Math.PI*d.x/X.clientHeight),N(2*Math.PI*d.y/X.clientHeight),u.copy(f)}function Se(w){if(A.length===1)_.set(w.pageX,w.pageY);else{let X=De(w),H=.5*(w.pageX+X.x),Y=.5*(w.pageY+X.y);_.set(H,Y)}p.subVectors(_,g).multiplyScalar(n.panSpeed),F(p.x,p.y),g.copy(_)}function Ye(w){let X=De(w),H=w.pageX-X.x,Y=w.pageY-X.y,J=Math.sqrt(H*H+Y*Y);v.set(0,J),b.set(0,Math.pow(v.y/m.y,n.zoomSpeed)),q(b.y),m.copy(v);let we=(w.pageX+X.x)*.5,ke=(w.pageY+X.y)*.5;se(we,ke)}function Be(w){n.enableZoom&&Ye(w),n.enablePan&&Se(w)}function ze(w){n.enableZoom&&Ye(w),n.enableRotate&&ot(w)}function gt(w){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(w.pointerId),n.domElement.addEventListener("pointermove",z),n.domElement.addEventListener("pointerup",E)),!ce(w)&&(He(w),w.pointerType==="touch"?Le(w):$(w)))}function z(w){n.enabled!==!1&&(w.pointerType==="touch"?ne(w):Z(w))}function E(w){switch(Ee(w),A.length){case 0:n.domElement.releasePointerCapture(w.pointerId),n.domElement.removeEventListener("pointermove",z),n.domElement.removeEventListener("pointerup",E),n.dispatchEvent(Qm),r=i.NONE;break;case 1:let X=A[0],H=M[X];Le({pointerId:X,pageX:H.x,pageY:H.y});break}}function $(w){let X;switch(w.button){case 0:X=n.mouseButtons.LEFT;break;case 1:X=n.mouseButtons.MIDDLE;break;case 2:X=n.mouseButtons.RIGHT;break;default:X=-1}switch(X){case Fn.DOLLY:if(n.enableZoom===!1)return;Oe(w),r=i.DOLLY;break;case Fn.ROTATE:if(w.ctrlKey||w.metaKey||w.shiftKey){if(n.enablePan===!1)return;Je(w),r=i.PAN}else{if(n.enableRotate===!1)return;de(w),r=i.ROTATE}break;case Fn.PAN:if(w.ctrlKey||w.metaKey||w.shiftKey){if(n.enableRotate===!1)return;de(w),r=i.ROTATE}else{if(n.enablePan===!1)return;Je(w),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Zh)}function Z(w){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;K(w);break;case i.DOLLY:if(n.enableZoom===!1)return;te(w);break;case i.PAN:if(n.enablePan===!1)return;pe(w);break}}function Q(w){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(w.preventDefault(),n.dispatchEvent(Zh),le(ee(w)),n.dispatchEvent(Qm))}function ee(w){let X=w.deltaMode,H={clientX:w.clientX,clientY:w.clientY,deltaY:w.deltaY};switch(X){case 1:H.deltaY*=16;break;case 2:H.deltaY*=100;break}return w.ctrlKey&&!x&&(H.deltaY*=10),H}function ve(w){w.key==="Control"&&(x=!0,n.domElement.getRootNode().addEventListener("keyup",oe,{passive:!0,capture:!0}))}function oe(w){w.key==="Control"&&(x=!1,n.domElement.getRootNode().removeEventListener("keyup",oe,{passive:!0,capture:!0}))}function re(w){n.enabled===!1||n.enablePan===!1||Fe(w)}function Le(w){switch(Ne(w),A.length){case 1:switch(n.touches.ONE){case Bn.ROTATE:if(n.enableRotate===!1)return;Ie(w),r=i.TOUCH_ROTATE;break;case Bn.PAN:if(n.enablePan===!1)return;$e(w),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case Bn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Xe(w),r=i.TOUCH_DOLLY_PAN;break;case Bn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Ve(w),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Zh)}function ne(w){switch(Ne(w),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;ot(w),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Se(w),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Be(w),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ze(w),n.update();break;default:r=i.NONE}}function _e(w){n.enabled!==!1&&w.preventDefault()}function He(w){A.push(w.pointerId)}function Ee(w){delete M[w.pointerId];for(let X=0;X<A.length;X++)if(A[X]==w.pointerId){A.splice(X,1);return}}function ce(w){for(let X=0;X<A.length;X++)if(A[X]==w.pointerId)return!0;return!1}function Ne(w){let X=M[w.pointerId];X===void 0&&(X=new ge,M[w.pointerId]=X),X.set(w.pageX,w.pageY)}function De(w){let X=w.pointerId===A[0]?A[1]:A[0];return M[X]}n.domElement.addEventListener("contextmenu",_e),n.domElement.addEventListener("pointerdown",gt),n.domElement.addEventListener("pointercancel",E),n.domElement.addEventListener("wheel",Q,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",ve,{passive:!0,capture:!0}),this.update()}};function ng(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new dt,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=tg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=tg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function tg(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ut(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Jh(s,e){if(e===Ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Nr||e===da){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Nr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Cl=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new bu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Si.extractUrlBase(e);o=Si.resolveURL(c,this.path)}else o=Si.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new kr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ag){try{o[We.KHR_BINARY_GLTF]=new yu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[We.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Tu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case We.KHR_MATERIALS_UNLIT:o[u]=new iu;break;case We.KHR_DRACO_MESH_COMPRESSION:o[u]=new vu(r,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:o[u]=new wu;break;case We.KHR_MESH_QUANTIZATION:o[u]=new Mu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function VS(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nu=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Vt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ca(h),c.distance=u;break;case"spot":c=new la(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},iu=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){let i=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}},su=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ru=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Vt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(a[0],a[1],a[2],Vt),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},fu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(a[0],a[1],a[2],Vt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gu=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},_u=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xu=class{constructor(e){this.name=We.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},bu=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new Pe,p=new I,m=new Xt,v=new I(1,1,1),b=new Ko(g.geometry,g.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),b.setMatrixAt(S,_.compose(p,m,v));for(let S in l)if(S==="_COLOR_0"){let k=l[S];b.instanceColor=new Gi(k.array,k.itemSize,k.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&g.geometry.setAttribute(S,l[S]);ft.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ag="glTF",qr=12,ig={JSON:1313821514,BIN:5130562},yu=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ag)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-qr,r=new DataView(e,qr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ig.JSON){let c=new Uint8Array(e,qr+o,a);this.content=n.decode(c)}else if(l===ig.BIN){let c=qr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Au[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Au[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=rr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(d)},a,c,Vt,f)})})}},wu=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Mu=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},Pl=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,p=-2*d+3*f,m=d-f,v=1-p,b=m-f+u;for(let S=0;S!==a;S++){let k=o[_+S+a],T=o[_+S+l]*h,A=o[g+S+a],M=o[g+S]*h;r[S]=v*k+b*T+p*A+m*M}return r}},GS=new Xt,Su=class extends Pl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return GS.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sg={9728:vt,9729:Jt,9984:nh,9985:xr,9986:ys,9987:Nn},rg={33071:Zn,33648:wr,10497:Hi},Qh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Au={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},WS={CUBICSPLINE:void 0,LINEAR:ks,STEP:Ps},eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $S(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Bs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),s.DefaultMaterial}function Zi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function XS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function jS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function YS(s){let e,t=s.extensions&&s.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tu(t.attributes):e=s.indices+":"+tu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tu(s.targets[n]);return e}function tu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Eu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var KS=new Pe,Tu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new VS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator!="undefined"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||n||i&&r<98?this.textureLoader=new oa(this.options.manager):this.textureLoader=new ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Zi(r,a,i),ai(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Si.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Qh[i.type],a=rr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ut(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Qh[i.type],c=rr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,p;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,b=t.cache.get(v);b||(_=new c(a,m*d,i.count*d/h),b=new Us(_,d/h),t.cache.add(v,b)),p=new Vi(b,l,f%d/h,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),p=new ut(_,l,g);if(i.sparse!==void 0){let m=Qh.SCALAR,v=rr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,k=new v(o[1],b,i.sparse.count*m),T=new c(o[2],S,i.sparse.count*l);a!==null&&(p=new ut(p.array.slice(),p.itemSize,p.normalized));for(let A=0,M=k.length;A<M;A++){let x=k[A];if(p.setX(x,T[A*l]),l>=2&&p.setY(x,T[A*l+1]),l>=3&&p.setZ(x,T[A*l+2]),l>=4&&p.setW(x,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=sg[f.magFilter]||Jt,h.minFilter=sg[f.minFilter]||Nn,h.wrapS=rg[f.wrapS]||Hi,h.wrapT=rg[f.wrapT]||Hi,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let p=new Ht(_);p.needsUpdate=!0,f(p)}),t.load(Si.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ai(u,o),u.userData.mimeType=o.mimeType||qS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[We.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Pr,Zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Cr,Zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Bs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[We.KHR_MATERIALS_UNLIT]){let u=i[We.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Vt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ht);let h=r.alphaMode||eu.OPAQUE;if(h===eu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===eu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==wt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==wt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==wt){let u=r.emissiveFactor;a.emissive=new ue().setRGB(u[0],u[1],u[2],Vt)}return r.emissiveTexture!==void 0&&o!==wt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&Zi(i,u,r),u})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return og(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=YS(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[We.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=og(new dt,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?$S(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],p=o[d],m,v=c[d];if(p.mode===wn.TRIANGLES||p.mode===wn.TRIANGLE_STRIP||p.mode===wn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Yo(_,v):new Ze(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===wn.TRIANGLE_STRIP?m.geometry=Jh(m.geometry,da):p.mode===wn.TRIANGLE_FAN&&(m.geometry=Jh(m.geometry,Nr));else if(p.mode===wn.LINES)m=new Qo(_,v);else if(p.mode===wn.LINE_STRIP)m=new Os(_,v);else if(p.mode===wn.LINE_LOOP)m=new ea(_,v);else if(p.mode===wn.POINTS)m=new ta(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&jS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ai(m,r),p.extensions&&Zi(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Zi(i,u[0],r),u[0];let f=new Kt;r.extensions&&Zi(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(ma.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ls(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Pe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new qo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],_=d.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let v=0,b=f.length;v<b;v++){let S=f[v],k=d[v],T=g[v],A=_[v],M=p[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let x=n._createAnimationTracks(S,k,T,A,M);if(x)for(let y=0;y<x.length;y++)m.push(x[y])}return new ra(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,KS)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Rr:c.length>1?h=new Kt:c.length===1?h=c[0]:h=new ft,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ai(h,r),r.extensions&&Zi(n,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Kt;n.name&&(r.name=i.createUniqueName(n.name)),ai(r,n),n.extensions&&Zi(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Zt||f instanceof Ht)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ti[r.path]===Ti.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ti[r.path]){case Ti.weights:c=ei;break;case Ti.rotation:c=ti;break;case Ti.position:case Ti.scale:c=ni;break;default:n.itemSize===1?c=ei:c=ni;break}let h=i.interpolation!==void 0?WS[i.interpolation]:ks,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ti[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ti?Su:Pl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ZS(s,e,t){let n=e.attributes,i=new kt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=Eu(rr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=Eu(rr[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new It;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function og(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Au[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==Vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),ai(s,e),ZS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?XS(s,e.targets,t):s})}function JS(s){let e=new ia({name:s.name,map:s.map||null,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest,side:s.side,vertexColors:s.vertexColors,depthWrite:s.depthWrite,flatShading:s.flatShading===!0});return s.color&&e.color.copy(s.color),s.emissive&&e.emissive.copy(s.emissive),e}var QS=s=>{var e,t;return[(e=s.color)==null?void 0:e.getHex(),(t=s.emissive)==null?void 0:t.getHex(),s.opacity,s.transparent,s.alphaTest,s.side,s.vertexColors,s.depthWrite,s.flatShading===!0,s.map?[s.map.source.uuid,s.map.wrapS,s.map.wrapT,s.map.channel,s.map.offset.toArray(),s.map.repeat.toArray(),s.map.rotation].join():""].join("|")},e1=.4;function t1(s,e=40){let t=[],[n,i,r]=[new I,new I,new I];return s.updateWorldMatrix(!0,!0),s.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.attributes.position,l=o.geometry.index,c=l?l.count:a.count;for(let h=0;h+2<c;h+=3){[n,i,r].forEach((f,d)=>f.fromBufferAttribute(a,l?l.getX(h+d):h+d).applyMatrix4(o.matrixWorld)),n.add(i).add(r).divideScalar(3);let u=t.find(f=>f.mitte.distanceTo(n)<e1);u?(u.n+=1,u.mitte.lerp(n,1/u.n)):t.length<e&&t.push({mitte:n.clone(),n:1})}}),t.map(o=>o.mitte)}var kl=class s{static async lade(e,t,n,i,r={}){var h;let o=null,a=await _m(e,{signal:n,fortschritt:r.fortschritt,holen:r.holen,frisch:r.frisch,kennung:u=>{o=u}});if((h=r.aufbau)==null||h.call(r),await new Promise(u=>{setTimeout(u,30)}),n!=null&&n.aborted)throw new DOMException("\xFCberholt","AbortError");let l=await new Cl().parseAsync(a,""),c=new s(l.scene,t,i,r.pflanzen);return Object.assign(c,{url:e,kennung:o})}constructor(e,t,n,i){var o;this._lichtfeld=n,this.gruppe=new Kt,this.gruppe.add(e),this.gruppe.updateMatrixWorld(!0),this._namen=new Map,this._punkte=new Map,this.netze=[];let r=new Map;e.traverse(a=>{let l=a.userData.name||a.name;if(l&&!this._namen.has(l)&&this._namen.set(l,a),!a.isMesh||(this.netze.push(a),a.receiveShadow=!0,Array.isArray(a.material)))return;a.castShadow=!a.material.transparent;let c=QS(a.material);r.has(c)||r.set(c,this._mitLicht(JS(a.material))),a.material.dispose(),a.material=r.get(c)}),this.kasten=new kt().setFromObject(this.gruppe),this.pflanzen=(i==null?void 0:i(this))||null,this._fasseZusammen(new Set([...t,...((o=this.pflanzen)==null?void 0:o.keys())||[]])),this._merke()}_mitLicht(e){return this._lichtfeld?this._lichtfeld.haenge(e):ep(e)}eigenesMaterial(e){return e.material=this._mitLicht(e.material.clone()),this._eigene.push(e.material),e.material}get namen(){return[...this._namen.keys()]}objekt(e){return this._namen.get(e)||null}mitte(e){let t=this.objekt(e);return t?new kt().setFromObject(t).getCenter(new I):null}ort({objekt:e,x:t,y:n,z:i}){return e?this.mitte(e):Number.isFinite(t)?new I(t,n,i):null}punkte(e){if(!this._punkte.has(e)){let t=this.objekt(e);this._punkte.set(e,t?t1(t):[])}return this._punkte.get(e)}_fasseZusammen(e){var i;let t=new Set;for(let r of e)(i=this.objekt(r))==null||i.traverse(o=>t.add(o));let n=new Map;for(let r of this.netze){let o=Object.entries(r.geometry.attributes);if(!(!t.has(r)&&!Array.isArray(r.material)&&!r.isSkinnedMesh&&!r.isInstancedMesh&&!r.morphTargetInfluences&&r.matrixWorld.determinant()>0&&o.every(([,h])=>!h.isInterleavedBufferAttribute)))continue;let l=o.map(([h,u])=>`${h}:${u.itemSize}:${u.array.constructor.name}:${u.normalized}`).sort().join(),c=`${r.material.uuid}|${!!r.geometry.index}|${l}`;n.has(c)||n.set(c,[]),n.get(c).push(r)}for(let r of n.values()){if(r.length<2)continue;let o=r.map(c=>c.geometry.clone().applyMatrix4(c.matrixWorld)),a=ng(o);if(!a)continue;let l=new Ze(a,r[0].material);l.castShadow=r[0].castShadow,l.receiveShadow=!0,l.raycast=()=>{},this.gruppe.add(l);for(let c of r)c.visible=!1}}_merke(){this._eigene=[],this._anfang=new Map,this.gruppe.traverse(e=>this._anfang.set(e,{sichtbar:e.visible,material:e.material,ort:e.position.clone(),drehung:e.quaternion.clone(),groesse:e.scale.clone()}))}setzeZurueck(){let e=[];this.gruppe.traverse(t=>{!this._anfang.has(t)&&this._anfang.has(t.parent)&&e.push(t)});for(let t of e)lg(t),t.removeFromParent();for(let[t,n]of this._anfang)t.visible=n.sichtbar,n.material&&(t.material=n.material),t.position.copy(n.ort),t.quaternion.copy(n.drehung),t.scale.copy(n.groesse);for(let t of this._eigene)t.dispose();this._eigene=[],this.gruppe.removeFromParent(),this.gruppe.updateMatrixWorld(!0)}loese(){lg(this.gruppe),this.gruppe.removeFromParent(),this._namen.clear(),this._anfang.clear(),this.netze=[]}};function lg(s){var t,n,i,r,o;let e=new Set;s.traverse(a=>{var l;(l=a.geometry)==null||l.dispose();for(let c of[].concat(a.material||[]))e.add(c)});for(let a of e)(t=a.map)==null||t.dispose(),(o=(r=(i=(n=a.map)==null?void 0:n.source)==null?void 0:i.data)==null?void 0:r.close)==null||o.call(r),a.dispose()}var n1=1.1,Cu=40,cg=6,Ru=Math.tan(Cu*Math.PI/360)/Math.tan(cg*Math.PI/360),Il=1e-4,zl=class{constructor(e,{kopfhoehe:t=()=>0,hintergrund:n,leistung:i,licht:r,sonne:{an:o},beiVerlust:a,beiGroesse:l}){var f;this.bilder=0,this.modell=null,this.takt=new Set,this.nachBild=new Set,this._platz=e,this._kopfhoehe=t,this._zu=!1,this._beiGroesse=l;let c=i==="niedrig";this._lager=new Map,this._geaendert=new Set,this._lagerplatz=c||((f=globalThis.navigator)==null?void 0:f.deviceMemory)<=2?1:2,this._renderer=new $o({antialias:!c}),this._renderer.localClippingEnabled=!0,this._renderer.setPixelRatio(c?1:Math.min(globalThis.devicePixelRatio||1,2)),Object.assign(this._renderer.shadowMap,{enabled:o,type:eh,autoUpdate:!1}),this.sonneLaeuft=!1,this.leinwand=this._renderer.domElement,e.append(this.leinwand),this.szene=new Ds,this.szene.background=new ue(n||"#dfe4e6"),this.lichtfeld=r.kegel?new Aa:null;let h=new aa("#ffffff","#8a8378",1.7);this.szene.add(h);let u=new Vs("#fff4e2",1.5);u.position.set(.5,1,.7),this.szene.add(u,u.target),this._umgebung=[h,u].map(d=>({l:d,voll:d.intensity})),this.kamera=new St(Cu,1,.1,500),this._steuerung=new Rl(this.kamera,this.leinwand),this._steuerung.maxPolarAngle=Math.PI*.49,this._steuerung.addEventListener("change",()=>this.zeichne()),this._steuerung.addEventListener("start",()=>{this._flug=null}),this.takt.add(d=>this._fliege(d)),this._verlust=d=>{d.preventDefault(),a(!0)},this._zurueck=()=>{var d;(d=this.lichtfeld)==null||d.vergissSchatten(),this.erneuereSchatten(),a(!1),this.zeichne()},this.leinwand.addEventListener("webglcontextlost",this._verlust),this.leinwand.addEventListener("webglcontextrestored",this._zurueck),this._groesse=new ResizeObserver(()=>this._passeAn()),this._groesse.observe(e),this._passeAn()}setzeOben(e){this.oben=e,this._flug=null;let t=this._steuerung;this.kamera.fov=e?cg:Cu,t.enableRotate=!e,t.minPolarAngle=e?Il:0,t.maxPolarAngle=e?Il:Math.PI*.49,t.mouseButtons.LEFT=e?Fn.PAN:Fn.ROTATE,t.touches.ONE=e?Bn.PAN:Bn.ROTATE}_staffle(){if(!this.oben||!this.modell)return;let{min:e,max:t}=this.modell.kasten,n=this.kamera.position.y,i=Math.max(1,t.y-e.y),r=Math.max(.05,(n-t.y)/2),o=n-e.y+i;r===this.kamera.near&&o===this.kamera.far||(Object.assign(this.kamera,{near:r,far:o}),this.kamera.updateProjectionMatrix())}zeichne(){this._zu||this._bild||(this._bild=requestAnimationFrame(()=>{var n;if(this._bild=0,!this._sichtbar||this._renderer.getContext().isContextLost())return;let e=performance.now(),t=this._laeuft?Math.min(.1,(e-this._zuletzt)/1e3):1/60;this._zuletzt=e,this._laeuft=!1;for(let i of this.takt)i(t)&&(this._laeuft=!0);(n=this.lichtfeld)==null||n.backe(this._renderer,()=>this.zeichne()),this._nebele(),this._staffle(),this._renderer.render(this.szene,this.kamera),this.bilder+=1;for(let i of this.nachBild)i();this._laeuft&&this.zeichne()}))}setzeHintergrund(e){var t;this.szene.background.set(e),(t=this.szene.fog)==null||t.color.set(e),this.zeichne()}setzeUmgebung(e){this._licht={himmel:e/1.15,sonne:e/1.7,echt:!0},this._mische()}setzeWolken(e){this._wolken=e,this._mische(),this.zeichne()}get wolken(){var e;return(e=this._licht)!=null&&e.echt&&this._wolken||0}_mische(){if(!this._licht)return;let[e,t]=this._umgebung,n=this._licht.echt&&this._wolken||0;e.l.intensity=e.voll*this._licht.himmel*1.15*(1-.2*n),t.l.intensity=t.voll*this._licht.sonne*1.7*(1-.93*n)}setzeNebel(e){!!this.szene.fog!=!!e&&(this.szene.fog=e?new Xo(this.szene.background.getHex(),1,100):null,this.zeichne())}_nebele(){if(!this.szene.fog||!this.modell)return;let{center:e,radius:t}=this.modell.kasten.getBoundingSphere(new It),n=this.kamera.position.distanceTo(e);this.szene.fog.near=Math.max(.1,n-t*1.2),this.szene.fog.far=n+t*1.1}setzeSonne(e,{himmel:t,sonne:n,farbe:i,echt:r=!0}){if(!this.modell)return;let o=this._umgebung[1],{center:a,radius:l}=this.modell.kasten.getBoundingSphere(new It);this.sonneLaeuft||(this.sonneLaeuft=!0,o.l.castShadow=!0,o.l.shadow.mapSize.set(2048,2048),o.l.shadow.bias=-4e-4,o.l.shadow.normalBias=.03),this._licht={himmel:t,sonne:n,echt:r},this._mische(),o.l.color.copy(i),o.l.target.position.copy(a),o.l.position.copy(a).addScaledVector(e,l*2),Object.assign(o.l.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:l*.9,far:l*3.1}),o.l.shadow.camera.updateProjectionMatrix(),this.erneuereSchatten(),this.zeichne()}erneuereSchatten(){this._renderer.shadowMap.needsUpdate=!0}get zeichenaufrufe(){return this._renderer.info.render.calls}_passeAn(){var o;let{clientWidth:e,clientHeight:t}=this._platz;if(this._sichtbar=e>0&&t>0,!this._sichtbar)return;(o=this._beiGroesse)==null||o.call(this,e),this._renderer.setSize(e,t),this.kamera.aspect=e/t;let[n,i,r]=this._versatz||[0,0,1];this.kamera.zoom=r,n||i?this.kamera.setViewOffset(e,t,-n*e,-i*t,e,t):this.kamera.clearViewOffset(),this.kamera.updateProjectionMatrix(),this.zeichne()}versetze(e,t,n){this._versatz=[e,t,n],this._passeAn()}async lade(e,t,n){var a;(a=this._abbruch)==null||a.abort();let i=this._abbruch=new AbortController,r=this._nimm(e);if(r)return this._stelle(r);let o=await kl.lade(e,t,i.signal,this.lichtfeld,{...n,frisch:this._geaendert.has(e)});if(this._zu||i.signal.aborted)throw o.loese(),new DOMException("\xFCberholt","AbortError");return this._stelle(o)}hat(e){var t;return this._lager.has(e)||((t=this.modell)==null?void 0:t.url)===e&&!this.modell.alt}_nimm(e){var n;if(((n=this.modell)==null?void 0:n.url)===e&&!this.modell.alt)return this.modell;let t=this._lager.get(e);return this._lager.delete(e),t}_stelle(e){let t=this.modell;if(t!=null&&t.alt)t.loese();else if(t){t.setzeZurueck(),t!==e&&this._lager.set(t.url,t);for(let[n,i]of this._lager){if(this._lager.size<=this._lagerplatz)break;this._lager.delete(n),i.loese()}}return this.modell=e,this.szene.add(e.gruppe),this.zeichne(),e}async veraltet(e){let{modell:t}=this;return!await gm(t.url,t.kennung,e)||this.modell!==t?!1:(t.alt=!0,this._geaendert.add(t.url),!0)}raeume(){var e;(e=this.modell)==null||e.loese(),this.modell=null,this.zeichne()}get ansicht(){return{kamera:this.kamera.position.toArray(),ziel:this._steuerung.target.toArray()}}zeige(e,t=!1){this._flug=null;let n=this.modell.kasten.getBoundingSphere(new It),i=Math.max(n.radius,.5);if(this.kamera.near=i/100,this.kamera.far=i*20,this.kamera.updateProjectionMatrix(),this._steuerung.minDistance=i/20,this._steuerung.maxDistance=i*6*(this.oben?Ru:1),this.oben&&(this._steuerung.minDistance*=Ru),e&&!(this.oben&&t))this.kamera.position.fromArray(e.kamera),this._steuerung.target.fromArray(e.ziel),t&&this.kamera.position.sub(this._steuerung.target).multiplyScalar(Math.max(1,1.35/this.kamera.aspect)).add(this._steuerung.target);else{let r=this.oben?this._lot(e):new I(.35,.95,.75).normalize(),o=this._platz.clientHeight||1,a=this.oben?Math.min(this._kopfhoehe(),o/3):0;this._steuerung.target.copy(n.center),this.kamera.position.copy(n.center).add(r),this.kamera.lookAt(n.center);let l=this.kamera.quaternion.clone().invert(),c=Math.tan(this.kamera.fov*Math.PI/360)*(this.oben?1-(a+24)/o:.82),h=Math.tan(this.kamera.fov*Math.PI/360)*this.kamera.aspect*.94,{min:u,max:f}=this.modell.kasten,d=0;for(let g of[u.x,f.x])for(let _ of[u.y,f.y])for(let p of[u.z,f.z]){let m=new I(g,_,p).sub(n.center).applyQuaternion(l);d=Math.max(d,m.z+Math.abs(m.x)/h,m.z+Math.abs(m.y)/c)}if(this.kamera.position.copy(n.center).addScaledVector(r,d),a){let g=new I(-r.x,0,-r.z).normalize().multiplyScalar(a/o*d*Math.tan(this.kamera.fov*Math.PI/360));this.kamera.position.add(g),this._steuerung.target.add(g)}}this._staffle(),this._steuerung.update(),this.zeichne()}_lot(e){let[t,,n]=e?e.kamera.map((r,o)=>r-e.ziel[o]):[0,0,1],i=Math.round(Math.atan2(t,n)/(Math.PI/2))*(Math.PI/2);return new I(Math.sin(i)*Il,1,Math.cos(i)*Il).normalize()}fahreHeim(e){let t=this.ansicht;this.zeige(e,!0);let n=this.ansicht;this.zeige(t),this.fahre(n)}fahre(e){if(Pn()){this._flug=null,this.kamera.position.fromArray(e.kamera),this._steuerung.target.fromArray(e.ziel),this._steuerung.update(),this.zeichne();return}this._flug={t:0,von:[this.kamera.position.clone(),this._steuerung.target.clone()],nach:[new I(...e.kamera),new I(...e.ziel)]},this.zeichne()}fahreZu(e){let t=this.kamera.position.clone().sub(this._steuerung.target).normalize();this.oben||(t.y=Math.max(t.y,2.6));let{radius:n}=this.modell.kasten.getBoundingSphere(new It),i=Math.min(Math.max(7,n*.65)*(this.oben?Ru:1),this.kamera.position.distanceTo(e));this.fahre({kamera:e.clone().addScaledVector(t.normalize(),i).toArray(),ziel:e.toArray()})}_fliege(e){let t=this._flug;if(!t)return!1;t.t=Math.min(1,t.t+e/n1);let n=t.t*t.t*(3-2*t.t);return this.kamera.position.lerpVectors(t.von[0],t.nach[0],n),this._steuerung.target.lerpVectors(t.von[1],t.nach[1],n),this._steuerung.update(),t.t===1&&(this._flug=null),t.t<1}projiziere(e){let t=e.clone().project(this.kamera);return{x:(t.x+1)/2*this._platz.clientWidth,y:(1-t.y)/2*this._platz.clientHeight,sichtbar:t.z<1&&Math.abs(t.x)<=1&&Math.abs(t.y)<=1}}stelle(e,t){if(!this.modell)return null;let n=new zr;n.setFromCamera(new ge(e/this._platz.clientWidth*2-1,1-t/this._platz.clientHeight*2),this.kamera);let i=n.intersectObjects(this.modell.netze,!1).find(o=>o.face&&!o.object.material.transparent);if(!i)return null;let r=i.face.normal.clone().transformDirection(i.object.matrixWorld);return r.dot(n.ray.direction)>0&&r.negate(),{punkt:i.point,normal:r}}triff(e,t,n,i=26){var h,u;if(!this.modell)return null;let r=new Map;for(let f of n.keys())(h=this.modell.objekt(f))==null||h.traverse(d=>r.set(d,f));let o=new zr,a=(f,d)=>{let g=new ge(f/this._platz.clientWidth*2-1,1-d/this._platz.clientHeight*2);o.setFromCamera(g,this.kamera);let _=o.intersectObjects(this.modell.netze,!1).find(p=>r.has(p.object)||!p.object.material.transparent);return _&&r.get(_.object)||null},l=a(e,t);if(l)return l;let c=[];for(let f of new Set(r.values()))for(let d of this.modell.punkte(f)){let g=this.projiziere(d),_=Math.hypot(g.x-e,g.y-t);g.sichtbar&&_<=i&&c.push({name:f,p:g,weg:_})}return c.sort((f,d)=>f.weg-d.weg),((u=c.find(f=>n.get(a(f.p.x,f.p.y))===n.get(f.name)))==null?void 0:u.name)||null}loese(){var e,t,n;this._zu=!0,(e=this._abbruch)==null||e.abort(),cancelAnimationFrame(this._bild),this._groesse.disconnect(),this.leinwand.removeEventListener("webglcontextlost",this._verlust),this.leinwand.removeEventListener("webglcontextrestored",this._zurueck),this._steuerung.dispose(),(t=this.modell)==null||t.loese(),this.modell=null;for(let i of this._lager.values())i.loese();this._lager.clear(),(n=this.lichtfeld)==null||n.loese(),this._renderer.dispose(),this._renderer.forceContextLoss(),this.leinwand.remove()}};var hg=["touchstart","touchmove","touchend","touchcancel"],ug="haus-von-oben",fg="haus-waerme-an",dg=760,i1=980,Ll=/^\/api\/live_twin\//,pg=1e4,s1=12e4,r1={hell:"#dfe4e6",dunkel:"#1a1e21"},Pu=class extends HTMLElement{static getStubConfig(){return{etagen:[{id:"haus",name:"Haus",modell:"/local/haus/haus.glb"}]}}setConfig(e){if((e==null?void 0:e.datei)!==void 0){km(e.datei),this._holeQuelle(e);return}this._auftrag=this._roh=null,this._uebernimm(al(e))}async _holeQuelle(e){let t=this._auftrag={};this._roh=e,this._inhalt=null,this._warte("Karte wird geladen \u2026");try{let n=await Gh(e.datei,(i,r)=>this._hole(i,r));if(t!==this._auftrag)return;this._inhalt=JSON.stringify(n),this._uebernimm(al(Vh(n,e)))}catch(n){t===this._auftrag&&this._warte(n.message.replace(/^ha-live-twin: /,`Fehler in ${e.datei.split("/").pop()}: `),()=>this._holeQuelle(e))}finally{t.fertig=!0}}_hoere(){var t,n,i,r;this.isConnected&&(this._roh||((t=this._config)==null?void 0:t.etagen.some(o=>Ll.test(o.modell))))?((n=this._nachschub)!=null?n:this._nachschub=new gl(o=>this._pruefeNeu(o),()=>{var o;return!!(this._gescheitert||this._roh&&!this._config&&((o=this._auftrag)!=null&&o.fertig))})).starte((i=this._hass)==null?void 0:i.connection):(r=this._nachschub)==null||r.loese()}async _pruefeNeu(e){var r,o;let t=((r=this._blatt)==null?void 0:r.offen)||performance.now()-((o=this._beruehrt)!=null?o:-pg)<pg;if(this._viewer&&t&&e<s1)return!1;if(this._roh){let a=await this._pruefeQuelle();if(a!=="gleich")return a}if(!this._viewer)return!0;if(this._gescheitert)return this._lade();if(!this._bereit)return!1;let n=this._viewer,i=this._etage;return!Ll.test(n.modell.url)||!await n.veraltet((a,l)=>this._hole(a,l))?!0:n===this._viewer&&i===this._etage&&this._bereit?this._lade(!0):!1}async _pruefeQuelle(){let e=this._roh,t=this._auftrag;if(!t.fertig)return!1;let n;try{n=await Gh(e.datei,(r,o)=>this._hole(r,o))}catch{return!1}if(t!==this._auftrag||!this.isConnected)return!0;let i=JSON.stringify(n);if(i===this._inhalt&&this._config)return"gleich";this._inhalt=i;try{return this._uebernimm(al(Vh(n,e)),!0),!0}catch(r){let o=e.datei.split("/").pop();return this._config?(console.warn(`ha-live-twin: neue ${o} nicht \xFCbernommen`,r.message),this._sage(`Neue ${o} hat einen Fehler, die bisherige l\xE4uft weiter`),"gleich"):(this._warte(r.message.replace(/^ha-live-twin: /,`Fehler in ${o}: `),()=>this._holeQuelle(e)),!0)}}_warte(e,t){this._stoppe(),this._config=null,this.shadowRoot||this.attachShadow({mode:"open"});let n=D("div","rahmen"),i=D("div","meldung");n.style.height="320px",n.append(i),this.shadowRoot.replaceChildren(D("style","",$h),n),this._el={rahmen:n,meldung:i},this._themaFuer=void 0,this._thema(),this._melde(e,t)}_uebernimm(e,t=!1){var r;let n=o=>{var a;return JSON.stringify((a=o==null?void 0:o.etagen.find(l=>l.id===this._etage))==null?void 0:a.ansicht)},i=t&&this._viewer&&{modus:this._modus,blick:this._blick,ansicht:this._bereit&&n(e)===n(this._config)&&this._viewer.ansicht,ruhte:this._el.rahmen.classList.contains("ruht")};this._stoppe(),this._config=e,e.etagen.some(o=>o.id===this._etage)||(this._etage=e.start),this._ansichten=new Map,this._modus=this._gemerkt(e)?"waerme":"normal",this._oben=this._gemerktOben(e),i!=null&&i.ansicht&&this._ansichten.set(i.blick,i.ansicht),((i==null?void 0:i.modus)==="geraete"||(i==null?void 0:i.modus)==="strom"&&e.energie)&&(this._modus=i.modus),i!=null&&i.ruhte&&this.addEventListener("haus-3d-bereit",()=>{var o;return(o=this._bausteine.find(a=>a.b instanceof jr))==null?void 0:o.b.beginne()},{once:!0}),Object.assign(this,{_yamlRaeume:(r=e.waerme)==null?void 0:r.etagen,_boeden:new Map,_klassen:new Map,_zuordnung:null}),this._baue(),this.isConnected&&this._starte(),this._hoere()}set hass(e){var t;if(this._hass=e,(t=this._hassDa)==null||t.call(this),this._hoere(),this._thema(),!!this._bereit){if(this._bereicheNeu()&&this._ordneZu()){this._merkeAnsicht(),this._lade();return}for(let n of this._bausteine)n.waechter.geaendert(e)&&this._rufe(n,"aktualisiere",e);this._blatt.offen&&performance.now()-(this._blattZeit||0)>1e3&&(this._blattZeit=performance.now(),this._diagnose.aktualisiere(e),this._blatt.aktualisiere())}}_benenne(e){for(let t of this._config.etagen){let n=t.ohneName&&e.get(t.id);if(!n||n===t.name)continue;t.name=n;let i=[...this._el.etagen.children].find(r=>r.dataset.etage===t.id);i&&(i.lastChild.textContent=n),t.id===this._etage&&(this._el.name.textContent=Bh(t))}}get hass(){return this._hass}_bereicheNeu(){if(!this._config.bereiche||!this._hass)return!1;let e=["areas","floors","devices","entities"].map(n=>this._hass[n]),t=!this._listen||e.some((n,i)=>n!==this._listen[i])||performance.now()-this._geordnet>1e4;return t&&(this._listen=e),t}_ordneZu(){var n;if(!this._config.bereiche||!((n=this._hass)!=null&&n.areas))return!1;this._geordnet=performance.now();let e=im(this._config,this._yamlRaeume,this._hass,this._boeden,this._klassen),t=JSON.stringify([e.etagen,e.raeume]);return this._benenne(new Map(e.stock)),this._config.ausBereichen=e,t===this._zuordnung?!1:(this._zuordnung=t,this._config.waerme.etagen=e.etagen,!0)}connectedCallback(){this._config&&this._starte(),this._hoere()}disconnectedCallback(){var e;this._stoppe(),(e=this._nachschub)==null||e.loese()}getCardSize(){return 10}getGridOptions(){return{columns:"full",min_columns:6}}_thema(){var i,r,o,a,l,c;if(!this._el)return;let e=!!(this._nachtruhe||((a=(r=(i=this._hass)==null?void 0:i.themes)==null?void 0:r.darkMode)!=null?a:(o=window.matchMedia)!=null&&o.call(window,"(prefers-color-scheme: dark)").matches)),t=!!this._nachtruhe;if(this._dunkel===e&&this._themaNacht===t&&this._themaFuer===this._viewer)return;this._themaNacht=t,this._dunkel=e,this._themaFuer=this._viewer,this._el.rahmen.classList.toggle("dunkel",e);let n=!t&&((l=this._config)==null?void 0:l.hintergrund)||r1[e?"dunkel":"hell"];this._el.rahmen.style.background=n,this._el.rahmen.style.setProperty("--grund",n),(c=this._viewer)==null||c.setzeHintergrund(n)}_gemerktOben({draufsicht:e}){if(!e.an)return!1;try{let t=localStorage.getItem(ug);if(t!==null)return t==="1"}catch{}return e.start}_setzeOben(e){this._merkeAnsicht(),this._oben=e,this._knopfOben.setAttribute("aria-pressed",String(e));try{localStorage.setItem(ug,e?"1":"0")}catch{}this._viewer.setzeOben(e),this._bereit&&this._zeigeAnsicht()}get _blick(){return this._etage+(this._oben?"|oben":"")}_zeigeAnsicht(){this._ansichten.has(this._blick)?this._viewer.zeige(this._ansichten.get(this._blick)):this._viewer.zeige(this._config.etagen.find(e=>e.id===this._etage).ansicht,!0)}_gemerkt(e){if(!e.waerme)return!1;try{let t=localStorage.getItem(fg);if(t!==null)return t==="1"}catch{}return e.waerme.start}_baue(){this.shadowRoot||this.attachShadow({mode:"open"});let e=D("style","",$h),t=D("div","rahmen");t.style.height=this._config.hoehe;for(let k of["pointerdown","pointermove","wheel","keydown"])t.addEventListener(k,()=>{this._beruehrt=performance.now()},{passive:!0});let n=D("div","platz"),i=D("div","schilder"),r=D("div","etagen");r.setAttribute("role","group"),r.setAttribute("aria-label","Etage"),r.hidden=this._config.etagen.length<2;let{ids:o,unten:a}=Cm(this._config);for(let k of this._config.etagen){let T=ye("",void 0,()=>this._wechsle(k.id));T.append(dp(o.length-a,a,k.id===this._config.uebersicht?null:o.indexOf(k.id)),D("span","",k.name)),T.dataset.etage=k.id,r.append(T)}let l=D("div","meldung");l.hidden=!0;let c=D("div","titel"),h=D("div","name"),u=ye("stand",void 0,()=>{var k;return(k=this._blatt)==null?void 0:k.oeffne("lage")});u.hidden=!0,c.append(h,u);let f=D("div","unten"),d=D("div","sockel");d.append(f);let g=D("div","ecke"),_=D("div","hinweis");_.setAttribute("role","status");let p=D("div","leiste"),m=D("div","bar");m.append(c,p);let v=D("div","bild");v.append(n,i,_,g,d);let b=D("div","fuss"),S=D("div","blatt");S.setAttribute("role","dialog"),S.hidden=!0,t.append(m,v,b,l,S),this.shadowRoot.replaceChildren(e,t),this._el={rahmen:t,platz:n,schilder:i,etagen:r,meldung:l,hinweis:_,leiste:p,blatt:S,unten:f,fuss:b,name:h,stand:u,ecke:g,sockel:d,kopf:m},this._ordneAn(1/0),this._themaFuer=void 0,this._thema(),this._markiere()}_starte(){if(this._viewer)return;let e=this._config;try{this._viewer=new zl(this._el.platz,{...e,kopfhoehe:()=>this._el.rahmen.classList.contains("schmal")?e.personen?106:84:0,beiVerlust:r=>this._melde(r?"3D-Anzeige wird wiederhergestellt \u2026":null),beiGroesse:r=>this._ordneAn(r)})}catch{this._melde("3D-Anzeige nicht m\xF6glich: Dieser Browser unterst\xFCtzt kein WebGL 2.");return}this._viewer.setzeOben(this._oben),this._thema();let{leinwand:t}=this._viewer;this._wisch=r=>{r.composedPath().some(o=>o===t||o.type==="range")&&r.stopPropagation()};for(let r of hg)window.addEventListener(r,this._wisch,{capture:!0,passive:!0});this._schilder=new _l(this._el.schilder,this._viewer),this._viewer.nachBild.add(()=>this._schilder.platziere()),this._blatt=new _a(this._el.blatt);let n=this._buehne();this._diagnose=null;let i=[...e.sonne.an?[new vl(n),...e.mond?[new Ya(n)]:[]]:[],new Ma(n),new Ea(n),new fl(n),new Pa(n)];e.jahreszeiten&&i.push(new ja(n)),e.waerme&&i.push(new Na(n)),e.zwilling&&i.push(new dl(n)),e.bewegung&&i.push(new Da(n)),i.push(new Qa(n)),this._raum=e.raumblatt?new Ha(n):null,this._raum&&i.push(this._raum),i.push(new $a(n)),e.musik&&i.push(new Fa(n)),e.wetter&&i.push(new El(n)),e.personen&&i.push(new Ka(n)),e.ruhe&&i.push(new jr(n)),i.push(new wl(n),...e.energie?[new ul(n)]:[],...e.gute_nacht?[new ml(n)]:[],new pl(n),this._diagnose=new ll(n)),e.draufsicht.an&&(this._knopfOben=ye("oben",void 0,()=>this._setzeOben(!this._oben)),this._knopfOben.append(pt("plan"),D("span","","2D")),this._knopfOben.setAttribute("aria-label","Von oben"),this._knopfOben.title="Von oben",this._knopfOben.setAttribute("aria-pressed",String(this._oben)),this._el.leiste.append(this._knopfOben)),this._bausteine=i.map(r=>({b:r,waechter:new wa(o=>r.ids(o))})),this._einzeln=[...e.schalter.filter(r=>r.leuchten||r.farben).flatMap(r=>r.objekte),...e.rolllaeden.map(r=>r.objekt),...e.tore.map(r=>r.objekt),...e.fluegel.flatMap(r=>r.objekte)],this._auswahl=new Map(e.schalter.flatMap(r=>r.objekte.map(o=>[o,r.entity]))),this._tippen=new Ml(t,{tippen:(r,o)=>this._bediene(r,o,"tippen"),halten:(r,o)=>this._bediene(r,o,"halten")}),this._lade()}_ordneAn(e){let{rahmen:t,etagen:n,kopf:i,sockel:r}=this._el,o=e<dg;t.classList.toggle("schmal",o),t.classList.toggle("mittel",!o&&e<i1);let a=o?i:r;n.parentNode!==a&&a.prepend(n)}_buehne(){let e=this;return{viewer:this._viewer,config:this._config,schilder:this._schilder,blatt:this._blatt,leiste:this._el.leiste,ecke:this._el.ecke,unten:this._el.unten,fuss:this._el.fuss,stand:this._el.stand,rahmen:this._el.rahmen,lage:{},get modus(){return e._modus},waermeAktiv:()=>{var t;return this._modus==="waerme"&&$s((t=this._config.waerme)==null?void 0:t.etagen[this._etage])},setzeModus:t=>this._setzeModus(t),etagenName:t=>{var n;return((n=this._config.etagen.find(i=>i.id===t))==null?void 0:n.name)||t},wechsle:t=>this._wechsle(t),info:t=>this._info(t),fuehreAus:(t,n)=>this._fuehreAus(t,n),schalte:(t,n,i,r)=>this._schalte(t,n,i,r),rufe:(t,n,i)=>this._rufeDienst(t,n,i),fahre:(t,n,i)=>this._rufeDienst(i,[{bereich:"cover",dienst:n,daten:{entity_id:t}}]),darfRuhen:()=>this._bereit&&!this.preview&&(this._config.ruhe.handy||!this._el.rahmen.classList.contains("schmal")),ruhe:(t,n)=>this._ruhe(t,n),nachts:t=>{this._nachtruhe=t,this._thema()},schiebe:t=>{let{rahmen:n,blatt:i}=this._el,r=i.offsetTop,o=t&&n.classList.contains("schmal")?Math.min(0,(74+r)/2-t):0;n.style.setProperty("--hub",`${Math.round(o)}px`)},zeigeOrt:t=>this._zeigeOrt(t),kopierKnopf:(t,n)=>this._kopierKnopf(t,n),oeffneNeben:(t,n,i)=>this._blatt.oeffne(t,n,{links:!!(i&&i.x>this._el.rahmen.clientWidth-400&&this._el.rahmen.clientWidth>=dg)})}}_ruhe(e,t){var o,a;let{rahmen:n}=this._el,{etage:i}=this._config.ruhe;if(e){this._blatt.schliesse();for(let l of this._bausteine)(a=(o=l.b).ruhe)==null||a.call(o,!0)}n.classList.toggle("ruht",e),this._nachtruhe=t,this._thema();let r=n.classList.contains("schmal");this._viewer.versetze(...e?r?[0,.12,.9]:[.15,.06,.8]:[0,0,1]),e&&(this._ansichten.delete(i),this._ansichten.delete(`${i}|oben`),this._wechsle(i))}_stoppe(){var e;if(this._viewer){this._merkeAnsicht(),clearTimeout(this._hinweisUhr),this._el.hinweis.replaceChildren(),this._bereit=this._gescheitert=!1;for(let t of hg)window.removeEventListener(t,this._wisch,{capture:!0});this._tippen.loese();for(let{b:t}of this._bausteine)t.loese();(e=this._knopfOben)==null||e.remove(),this._blatt.loese(),this._schilder.loese(),this._viewer.loese(),this._viewer=null}}_rufe(e,t,...n){try{e.b[t](...n)}catch(i){e.gemeldet||(e.gemeldet=!0,console.warn(`ha-live-twin: ${t} fehlgeschlagen`,i))}}_merkeAnsicht(){this._bereit&&this._ansichten.set(this._blick,this._viewer.ansicht)}_markiere(){let e=this._config.etagen.find(t=>t.id===this._etage);this._el.name.textContent=Bh(e),this._el.stand.replaceChildren();for(let t of this._el.etagen.children)t.setAttribute("aria-pressed",String(t.dataset.etage===this._etage))}_setzeModus(e){if(this._modus=e,this._config.waerme)try{localStorage.setItem(fg,e==="waerme"?"1":"0")}catch{}this._bereit&&this._aktualisiere()}_wechsle(e){if(e===this._etage&&this._bereit){this._viewer.fahreHeim(this._config.etagen.find(t=>t.id===e).ansicht);return}e===this._etage||!this._viewer||!this._config.etagen.some(t=>t.id===e)||(this._merkeAnsicht(),this._etage=e,this._markiere(),this._lade())}async _hole(e,t){var n;return Ll.test(e)?(this._hass||await((n=this._warteHass)!=null?n:this._warteHass=new Promise(i=>{this._hassDa=i})),this._hass.fetchWithAuth(e,t)):fetch(e,t)}async _lade(e=!1){let t=this._viewer,n=this._config.etagen.find(o=>o.id===this._etage);this._gescheitert=!1,e||(this._bereit=!1);let i="Modell wird geladen \u2026",r=t.hat(n.modell);!r&&!e&&this._melde(i);try{let o=await t.lade(n.modell,this._einzeln,{fortschritt:(a,l)=>{let c=xm(a,l);c!==i&&!e&&this._melde(i=c)},holen:(a,l)=>this._hole(a,l),pflanzen:this._config.jahreszeiten&&(a=>Jp(a,this._config.jahreszeiten,new Set([...this._einzeln,...this._auswahl.keys()]))),aufbau:()=>{e||this._melde("Modell wird aufgebaut \u2026")}});e&&(this._merkeAnsicht(),this._bereit=!1),n.id!==this._config.uebersicht&&this._boeden.set(n.id,o.namen.filter(a=>nm(a)||this._config.licht.raeume.includes(a)||this._config.raeume.some(l=>l.boden===a))),this._ordneZu();for(let a of this._bausteine)this._rufe(a,"verbinde",o,n.id);return this._zeigeAnsicht(),this._melde(null),this._bereit=!0,this._aktualisiere(),this._fahreHin(),this.dispatchEvent(new CustomEvent("haus-3d-bereit",{detail:{etage:n.id}})),r&&t.veraltet((a,l)=>this._hole(a,l)).then(a=>{!a||t!==this._viewer||n.id!==this._etage||!this._bereit||this._lade(!0)}),!0}catch(o){if(o.name==="AbortError"||t!==this._viewer)return!1;if(e&&this._bereit)return t.modell.alt=!1,!1;this._gescheitert=!0,t.raeume(),this._schilder.leere();let a=Ll.test(n.modell)&&o.message==="HTTP 404"?"Datei liegt nicht in /config/live_twin, oder die Integration HA Live Twin Core ist nicht eingerichtet":/^HTTP/.test(o.message)?o.message:/^STILLE/.test(o.message)?`seit ${o.message.slice(7)} Sekunden kommen keine Daten`:"Datei nicht lesbar oder Verbindung weg";return this._melde(`Modell \u201E${n.name}\u201C nicht geladen (${a}).`,()=>this._lade()),!1}}_aktualisiere(){for(let e of this._bausteine)e.waechter.geaendert(this._hass),this._rufe(e,"aktualisiere",this._hass)}_melde(e,t){let n=this._el.meldung;n.hidden=!e,n.replaceChildren(),e&&(n.append(D("span","",e)),t&&n.append(ye("","Erneut laden",t)))}_frage(e,t,n){this._sage(""),clearTimeout(this._hinweisUhr);let i=()=>{clearTimeout(this._hinweisUhr),this._el.hinweis.replaceChildren()},r=ye("","Abbrechen",i),o=D("div","frage"),a=D("div");a.append(ye("ja",t,()=>{i(),n()}),r),o.append(D("span","",e),a),this._el.hinweis.replaceChildren(o),r.focus({preventScroll:!0}),this._hinweisUhr=setTimeout(i,1e4)}_sage(e,t){clearTimeout(this._hinweisUhr);let n=this._sagt={};return this._el.hinweis.replaceChildren(D("span","",e),...t?[ye("","R\xFCckg\xE4ngig",t)]:[]),this._hinweisUhr=setTimeout(()=>{this._el.hinweis.replaceChildren()},t?6e3:2500),n}async _rufeDienst(e,t,n){let i=this._sage(e),r=await Promise.allSettled(t.map(async o=>this._hass.callService(o.bereich,o.dienst,o.daten)));if(!(!this._viewer||this._sagt!==i)){if(r.some(o=>o.status==="rejected")){this._sage(`${e.split(":")[0]}: Schalten fehlgeschlagen`);return}n!=null&&n.length&&this._sage(e,()=>this._rufeDienst("R\xFCckg\xE4ngig gemacht",n))}}_schalte(e,t,n,i={}){let r=e.map(a=>{var l,c;return ka(a,(c=(l=this._hass)==null?void 0:l.states)==null?void 0:c[a])}).filter(Boolean),o=new Map;for(let a of e){let l=a.split(".")[0];o.set(l,[...o.get(l)||[],a])}return this._rufeDienst(n,[...o].map(([a,l])=>({bereich:a,dienst:t?"turn_on":"turn_off",daten:{entity_id:l.length===1?l[0]:l,...i}})),r)}_zeigeOrt(e){this._hin=e,this._modus==="waerme"&&this._setzeModus("normal"),e.etage!==this._etage?(this._blatt.schliesse(),this._wechsle(e.etage)):this._fahreHin()}_fahreHin(){var n;let e=this._hin;this._hin=null;let t=e&&e.etage===this._etage&&((n=this._viewer.modell)==null?void 0:n.ort(e));t&&this._viewer.fahreZu(t)}_kopierKnopf(e,t){let n=ye("breit",e,async()=>{let i=t();try{await navigator.clipboard.writeText(i),this._sage("Kopiert")}catch{let o=D("textarea");o.readOnly=!0,o.value=i,o.setAttribute("aria-label","Text zum Kopieren"),n.replaceWith(D("small","","Bitte markieren und von Hand kopieren:"),o),o.focus(),o.select()}});return n}_info(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_bediene(e,t,n){var a;if(!this._bereit||!this._hass)return;let i=this._schilder.triff(e,t);if(i){i[n]();return}let r=this._viewer.triff(e,t,this._auswahl),o=r&&this._config.schalter.find(l=>l.objekte.includes(r));if(o){this._fuehreAus(o,n);return}n==="tippen"&&((a=this._raum)==null||a.tippe(e,t))}async _fuehreAus(e,t){if(e[t]==="nichts"||!this._hass)return;let n=je(this._hass,e),{art:i,an:r}=Dt(this._hass,e.entity);if(i==="fehlt"){this._sage(`${n}: gibt es in Home Assistant nicht`);return}if(e[t]==="info"){this._info(e.entity);return}if(i==="weg"){this._sage(`${n}: nicht erreichbar`);return}let o=()=>this._schalte([e.entity],!r,`${n}: ${r?"aus":"ein"}geschaltet`);r&&this._config.nachfragen.includes(e.entity)?this._frage(`${n} wirklich ausschalten?`,"Ausschalten",o):await o()}};customElements.get("ha-live-twin")||customElements.define("ha-live-twin",Pu);window.customCards=window.customCards||[];window.customCards.some(s=>s.type==="ha-live-twin")||window.customCards.push({type:"ha-live-twin",name:"HA Live Twin",description:"3D-Hausmodell mit Schaltern, W\xE4rmekarte, Rolll\xE4den, Ger\xE4ten und St\xF6rungen (0.28.0)"});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
