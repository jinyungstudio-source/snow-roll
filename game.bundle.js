(()=>{var _0=0,Od=1,y0=2;var Yp=1,Ou=2,Ti=3,Ki=0,Xe=1,pn=2,ui=0,$i=1,Pi=2,Bd=3,zd=4,M0=5,Ls=100,S0=101,b0=102,w0=103,E0=104,T0=200,A0=201,C0=202,R0=203,uh=204,fh=205,I0=206,P0=207,L0=208,D0=209,U0=210,N0=211,F0=212,O0=213,B0=214,dh=0,ph=1,mh=2,Sr=3,gh=4,xh=5,vh=6,_h=7,Zp=0,z0=1,k0=2,Ji=0,Bu=1,zu=2,ku=3,Da=4,H0=5,Hu=6,Vu=7;var $p=300,br=301,wr=302,yh=303,Mh=304,_l=306,ba=1e3,Ns=1001,Sh=1002,mn=1003,V0=1004;var oo=1005;var An=1006,Pc=1007;var Fs=1008;var Li=1009,Jp=1010,Kp=1011,wa=1012,Gu=1013,Os=1014,hi=1015,vn=1016,Wu=1017,Xu=1018,Er=1020,Qp=35902,jp=1021,tm=1022,qn=1023,em=1024,nm=1025,_r=1026,Tr=1027,qu=1028,Yu=1029,im=1030,Zu=1031;var $u=1033,Fo=33776,Oo=33777,Bo=33778,zo=33779,bh=35840,wh=35841,Eh=35842,Th=35843,Ah=36196,Ch=37492,Rh=37496,Ih=37808,Ph=37809,Lh=37810,Dh=37811,Uh=37812,Nh=37813,Fh=37814,Oh=37815,Bh=37816,zh=37817,kh=37818,Hh=37819,Vh=37820,Gh=37821,ko=36492,Wh=36494,Xh=36495,sm=36283,qh=36284,Yh=36285,Zh=36286;var Ho=2300,$h=2301,Lc=2302,kd=2400,Hd=2401,Vd=2402;var G0=3200,W0=3201;var rm=0,X0=1,Zi="",Tn="srgb",Ir="srgb-linear",yl="linear",ce="srgb";var nr=7680;var Gd=519,q0=512,Y0=513,Z0=514,am=515,$0=516,J0=517,K0=518,Q0=519,Wd=35044;var Xd="300 es",Ci=2e3,Vo=2001,Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,Jh=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function We(n,t,e){return Math.max(t,Math.min(e,n))}function j0(n,t){return(n%t+t)%t}function Uc(n,t,e){return(1-e)*n+e*t}function ha(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(We(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],M=s[1],_=s[4],v=s[7],I=s[2],A=s[5],C=s[8];return r[0]=a*x+o*M+l*I,r[3]=a*m+o*_+l*A,r[6]=a*d+o*v+l*C,r[1]=c*x+h*M+u*I,r[4]=c*m+h*_+u*A,r[7]=c*d+h*v+u*C,r[2]=f*x+p*M+g*I,r[5]=f*m+p*_+g*A,r[8]=f*d+p*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new $t;function om(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tx(){let n=Go("canvas");return n.style.display="block",n}var qd={};function xa(n){n in qd||(qd[n]=!0,console.warn(n))}function ex(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function nx(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ix(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(n.r=Ii(n.r),n.g=Ii(n.g),n.b=Ii(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(n.r=yr(n.r),n.g=yr(n.g),n.b=yr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zi?yl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yd=[.64,.33,.3,.6,.15,.06],Zd=[.2126,.7152,.0722],$d=[.3127,.329],Jd=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Ir]:{primaries:Yd,whitePoint:$d,transfer:yl,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:Zd,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:Yd,whitePoint:$d,transfer:ce,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:Zd,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}});var ir,Kh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ir===void 0&&(ir=Go("canvas")),ir.width=t.width,ir.height=t.height;let i=ir.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ir}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sx=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fc(s[a].image)):r.push(Fc(s[a]))}else r=Fc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rx=0,sn=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ns,s=Ns,r=An,a=Fs,o=qn,l=Li,c=n.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Pr(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case Sh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case Sh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=$p;sn.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(p+1)/2,I=(d+1)/2,A=(h+f)/4,C=(u+x)/4,P=(g+m)/4;return _>v&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=C/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=P/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qh=class extends Qi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Qh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xo=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jh=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*x,M=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let I=Math.sqrt(_),A=Math.atan2(I,d*M);m=Math.sin(m*A)/I,o=Math.sin(o*A)/I}let v=o*M;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(We(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new L,Qd=new Je,Di=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ua),co.subVectors(this.max,ua),sr.subVectors(t.a,ua),rr.subVectors(t.b,ua),ar.subVectors(t.c,ua),Vi.subVectors(rr,sr),Gi.subVectors(ar,rr),Es.subVectors(sr,ar);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-Es.z,Es.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,Es.z,0,-Es.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-Es.y,Es.x,0];return!Bc(e,sr,rr,ar,co)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,sr,rr,ar,co))?!1:(ho.crossVectors(Vi,Gi),e=[ho.x,ho.y,ho.z],Bc(e,sr,rr,ar,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new L,new L,new L,new L,new L,new L,new L,new L],Gn=new L,lo=new Di,sr=new L,rr=new L,ar=new L,Vi=new L,Gi=new L,Es=new L,ua=new L,co=new L,ho=new L,Ts=new L;function Bc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ax=new Di,fa=new L,zc=new L,ji=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ax.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(zc)),this.expandByPoint(fa.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new L,kc=new L,uo=new L,Wi=new L,Hc=new L,fo=new L,Vc=new L,qo=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){kc.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(uo),o=Wi.dot(this.direction),l=-Wi.dot(uo),c=Wi.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(uo,f),p}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){Hc.subVectors(e,t),fo.subVectors(i,t),Vc.crossVectors(Hc,fo);let a=this.direction.dot(Vc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,t);let l=o*this.direction.dot(fo.crossVectors(Wi,fo));if(l<0)return null;let c=o*this.direction.dot(Hc.cross(Wi));if(c<0||l+c>a)return null;let h=-o*Wi.dot(Vc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ox,t,lx)}lookAt(t,e,i){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Xi.crossVectors(i,fn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Xi.crossVectors(i,fn)),Xi.normalize(),po.crossVectors(fn,Xi),s[0]=Xi.x,s[4]=po.x,s[8]=fn.x,s[1]=Xi.y,s[5]=po.y,s[9]=fn.y,s[2]=Xi.z,s[6]=po.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],M=i[3],_=i[7],v=i[11],I=i[15],A=s[0],C=s[4],P=s[8],b=s[12],y=s[1],D=s[5],W=s[9],z=s[13],X=s[2],j=s[6],q=s[10],it=s[14],U=s[3],H=s[7],$=s[11],et=s[15];return r[0]=a*A+o*y+l*X+c*U,r[4]=a*C+o*D+l*j+c*H,r[8]=a*P+o*W+l*q+c*$,r[12]=a*b+o*z+l*it+c*et,r[1]=h*A+u*y+f*X+p*U,r[5]=h*C+u*D+f*j+p*H,r[9]=h*P+u*W+f*q+p*$,r[13]=h*b+u*z+f*it+p*et,r[2]=g*A+x*y+m*X+d*U,r[6]=g*C+x*D+m*j+d*H,r[10]=g*P+x*W+m*q+d*$,r[14]=g*b+x*z+m*it+d*et,r[3]=M*A+_*y+v*X+I*U,r[7]=M*C+_*D+v*j+I*H,r[11]=M*P+_*W+v*q+I*$,r[15]=M*b+_*z+v*it+I*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+x*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],M=u*m*c-x*f*c+x*l*p-o*m*p-u*l*d+o*f*d,_=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,v=h*x*c-g*u*c+g*o*p-a*x*p-h*o*d+a*u*d,I=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,A=e*M+i*_+s*v+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=M*C,t[1]=(x*f*r-u*m*r-x*s*p+i*m*p+u*s*d-i*f*d)*C,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*C,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*C,t[4]=_*C,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*C,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*C,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*C,t[8]=v*C,t[9]=(g*u*r-h*x*r-g*i*p+e*x*p+h*i*d-e*u*d)*C,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*d+e*o*d)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*C,t[12]=I*C,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*C,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*C,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,x=a*h,m=a*u,d=o*u,M=l*c,_=l*h,v=l*u,I=i.x,A=i.y,C=i.z;return s[0]=(1-(x+d))*I,s[1]=(p+v)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(f+d))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+_)*C,s[9]=(m-M)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),a=or.set(s[4],s[5],s[6]).length(),o=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let c=1/r,h=1/a,u=1/o;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ci){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(o===Ci)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Vo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ci){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,p=(i+s)*h,g,x;if(o===Ci)g=(a+r)*u,x=-2*u;else if(o===Vo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},or=new L,Wn=new fe,ox=new L(0,0,0),lx=new L(1,1,1),Xi=new L,po=new L,fn=new L,jd=new fe,tp=new Je,Cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tp.setFromEuler(this),this.setFromQuaternion(tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cx=0,ep=new L,lr=new Je,bi=new fe,mo=new L,da=new L,hx=new L,ux=new Je,np=new L(1,0,0),ip=new L(0,1,0),sp=new L(0,0,1),rp={type:"added"},fx={type:"removed"},cr={type:"childadded",child:null},Gc={type:"childremoved",child:null},Ne=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Cn,i=new Je,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new $t}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(np,t)}rotateY(t){return this.rotateOnAxis(ip,t)}rotateZ(t){return this.rotateOnAxis(sp,t)}translateOnAxis(t,e){return ep.copy(t).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(np,t)}translateY(t){return this.translateOnAxis(ip,t)}translateZ(t){return this.translateOnAxis(sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mo.copy(t):mo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(da,mo,this.up):bi.lookAt(mo,da,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(bi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rp),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fx),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rp),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,hx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,ux,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new L(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new L,wi=new L,Wc=new L,Ei=new L,hr=new L,ur=new L,ap=new L,Xc=new L,qc=new L,Yc=new L,Zc=new Se,$c=new Se,Jc=new Se,Ds=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),wi.subVectors(i,e),Wc.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(wi),l=Xn.dot(Wc),c=wi.dot(wi),h=wi.dot(Wc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Zc.setScalar(0),$c.setScalar(0),Jc.setScalar(0),Zc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Jc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Jc,r.z),a}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),wi.subVectors(t,e),Xn.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Xn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,i),ur.subVectors(r,i),Xc.subVectors(t,i);let l=hr.dot(Xc),c=ur.dot(Xc);if(l<=0&&c<=0)return e.copy(i);qc.subVectors(t,s);let h=hr.dot(qc),u=ur.dot(qc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(hr,a);Yc.subVectors(t,r);let p=hr.dot(Yc),g=ur.dot(Yc);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ur,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ap.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(ap,o);let d=1/(m+x+f);return a=x*d,o=f*d,e.copy(i).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},go={h:0,s:0,l:0};function Kc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=j0(t,1),e=We(e,0,1),i=We(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kc(a,r,t+1/3),this.g=Kc(a,r,t),this.b=Kc(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let i=lm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ee.fromWorkingColorSpace(Ge.copy(this),t),Math.round(We(Ge.r*255,0,255))*65536+Math.round(We(Ge.g*255,0,255))*256+Math.round(We(Ge.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ge.copy(this),e);let i=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Tn){ee.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,s=Ge.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(go);let i=Uc(qi.h,go.h,e),s=Uc(qi.s,go.s,e),r=Uc(qi.l,go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Dt;Dt.NAMES=lm;var dx=0,ts=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Pr(),this.name="",this.blending=$i,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=fh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uh&&(i.blendSrc=this.blendSrc),this.blendDst!==fh&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rn=class extends ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Zp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new L,xo=new ot,se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ha(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ha(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ha(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ha(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ha(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wd&&(t.usage=this.usage),t}};var Zo=class extends se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $o=class extends se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends se{constructor(t,e,i){super(new Float32Array(t),e,i)}},px=0,En=new fe,Qc=new Ne,fr=new L,dn=new Di,pa=new Di,Ue=new L,ve=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(om(t)?$o:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,i){return En.makeTranslation(t,e,i),this.applyMatrix4(En),this}scale(t,e,i){return En.makeScale(t,e,i),this.applyMatrix4(En),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(dn.min,pa.min),dn.expandByPoint(Ue),Ue.addVectors(dn.max,pa.max),dn.expandByPoint(Ue)):(dn.expandByPoint(pa.min),dn.expandByPoint(pa.max))}dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(t,c),Ue.add(fr)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,f=new ot,p=new ot,g=new ot,x=new L,m=new L;function d(P,b,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[P].add(x),o[b].add(x),o[y].add(x),l[P].add(m),l[b].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,b=M.length;P<b;++P){let y=M[P],D=y.start,W=y.count;for(let z=D,X=D+W;z<X;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new L,v=new L,I=new L,A=new L;function C(P){I.fromBufferAttribute(s,P),A.copy(I);let b=o[P];_.copy(b),_.sub(I.multiplyScalar(I.dot(b))).normalize(),v.crossVectors(A,b);let D=v.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,D)}for(let P=0,b=M.length;P<b;++P){let y=M[P],D=y.start,W=y.count;for(let z=D,X=D+W;z<X;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},op=new fe,As=new qo,vo=new ji,lp=new L,_o=new L,yo=new L,Mo=new L,jc=new L,So=new L,cp=new L,bo=new L,xe=class extends Ne{constructor(t=new ve,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(jc.fromBufferAttribute(u,t),a?So.addScaledVector(jc,h):So.addScaledVector(jc.sub(e),h))}e.add(So)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(vo.containsPoint(As.origin)===!1&&(As.intersectSphere(vo,lp)===null||As.origin.distanceToSquared(lp)>(t.far-t.near)**2))&&(op.copy(r).invert(),As.copy(t.ray).applyMatrix4(op),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,I=_;v<I;v+=3){let A=o.getX(v),C=o.getX(v+1),P=o.getX(v+2);s=wo(this,d,t,i,c,h,u,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let M=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=wo(this,a,t,i,c,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,I=_;v<I;v+=3){let A=v,C=v+1,P=v+2;s=wo(this,d,t,i,c,h,u,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let M=m,_=m+1,v=m+2;s=wo(this,a,t,i,c,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function mx(n,t,e,i,s,r,a,o){let l;if(t.side===Xe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ki,o),l===null)return null;bo.copy(o),bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:n}}function wo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,_o),n.getVertexPosition(l,yo),n.getVertexPosition(c,Mo);let h=mx(n,t,e,i,_o,yo,Mo,cp);if(h){let u=new L;Ds.getBarycoord(cp,_o,yo,Mo,u),s&&(h.uv=Ds.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=Ds.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Ds.getNormal(_o,yo,Mo,f.normal),h.face=f,h.barycoord=u}return h}var Yn=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(x,m,d,M,_,v,I,A,C,P,b){let y=v/C,D=I/P,W=v/2,z=I/2,X=A/2,j=C+1,q=P+1,it=0,U=0,H=new L;for(let $=0;$<q;$++){let et=$*D-z;for(let ut=0;ut<j;ut++){let Ut=ut*y-W;H[x]=Ut*M,H[m]=et*_,H[d]=X,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[d]=A>0?1:-1,h.push(H.x,H.y,H.z),u.push(ut/C),u.push(1-$/P),it+=1}}for(let $=0;$<P;$++)for(let et=0;et<C;et++){let ut=f+et+j*$,Ut=f+et+j*($+1),N=f+(et+1)+j*($+1),K=f+(et+1)+j*$;l.push(ut,Ut,K),l.push(Ut,N,K),U+=6}o.addGroup(p,U,b),p+=U,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=Ar(n[e]);for(let s in i)t[s]=i[s]}return t}function gx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cm(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var ns={clone:Ar,merge:Ze},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=gx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Jo=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new L,hp=new ot,up=new ot,$e=class extends Jo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jh*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,hp,up),e.subVectors(up,hp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dr=-90,pr=1,tu=class extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(dr,pr,t,e);s.layers=this.layers,this.add(s);let r=new $e(dr,pr,t,e);r.layers=this.layers,this.add(r);let a=new $e(dr,pr,t,e);a.layers=this.layers,this.add(a);let o=new $e(dr,pr,t,e);o.layers=this.layers,this.add(o);let l=new $e(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new $e(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ko=class extends sn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:br,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eu=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:ui});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===Fs&&(e.minFilter=An),new tu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},th=new L,_x=new L,yx=new $t,Ai=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=th.subVectors(i,e).cross(_x.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(th),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yx.getNormalMatrix(t),s=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new ji,Eo=new L,Ea=class{constructor(t=new Ai,e=new Ai,i=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],M=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,m-p,v-d).normalize(),i[1].setComponents(l+r,f+c,m+p,v+d).normalize(),i[2].setComponents(l+a,f+h,m+g,v+M).normalize(),i[3].setComponents(l-a,f-h,m-g,v-M).normalize(),i[4].setComponents(l-o,f-u,m-x,v-_).normalize(),e===Ci)i[5].setComponents(l+o,f+u,m+x,v+_).normalize();else if(e===Vo)i[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hm(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Mx(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var es=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let M=d*f-a;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-M,0),x.push(0,0,1),m.push(_/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let _=M+c*d,v=M+c*(d+1),I=M+1+c*(d+1),A=M+1+c*d;p.push(_,v,A),p.push(v,I,A)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cx=`#ifdef USE_AOMAP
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
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ix=`#ifdef USE_BATCHING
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
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xx=`#define PI 3.141592653589793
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
} // validated`,qx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yx=`vec3 transformedNormal = objectNormal;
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
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dv=`uniform bool receiveShadow;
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
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_v=`PhysicalMaterial material;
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
#endif`,yv=`struct PhysicalMaterial {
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
}`,Mv=`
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Av=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pv=`#if defined( USE_POINTS_UV )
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
#endif`,Lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`#ifdef USE_MORPHTARGETS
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
#endif`,Bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wv=`#ifdef USE_NORMALMAP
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
#endif`,Xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yv=`#ifdef USE_CLEARCOATMAP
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
#endif`,$v=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a_=`float getShadowMask() {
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
}`,o_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`#include <common>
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
}`,C_=`#if DEPTH_PACKING == 3200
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
}`,R_=`#define DISTANCE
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
}`,I_=`#define DISTANCE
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,z_=`#define MATCAP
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
}`,k_=`#define MATCAP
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
}`,H_=`#define NORMAL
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
}`,V_=`#define NORMAL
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
}`,G_=`#define PHONG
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
}`,W_=`#define PHONG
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
}`,X_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,J_=`uniform vec3 diffuse;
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
}`,K_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,j_=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Sx,alphahash_pars_fragment:bx,alphamap_fragment:wx,alphamap_pars_fragment:Ex,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Cx,aomap_pars_fragment:Rx,batching_pars_vertex:Ix,batching_vertex:Px,begin_vertex:Lx,beginnormal_vertex:Dx,bsdfs:Ux,iridescence_fragment:Nx,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:zx,clipping_planes_vertex:kx,color_fragment:Hx,color_pars_fragment:Vx,color_pars_vertex:Gx,color_vertex:Wx,common:Xx,cube_uv_reflection_fragment:qx,defaultnormal_vertex:Yx,displacementmap_pars_vertex:Zx,displacementmap_vertex:$x,emissivemap_fragment:Jx,emissivemap_pars_fragment:Kx,colorspace_fragment:Qx,colorspace_pars_fragment:jx,envmap_fragment:tv,envmap_common_pars_fragment:ev,envmap_pars_fragment:nv,envmap_pars_vertex:iv,envmap_physical_pars_fragment:pv,envmap_vertex:sv,fog_vertex:rv,fog_pars_vertex:av,fog_fragment:ov,fog_pars_fragment:lv,gradientmap_pars_fragment:cv,lightmap_pars_fragment:hv,lights_lambert_fragment:uv,lights_lambert_pars_fragment:fv,lights_pars_begin:dv,lights_toon_fragment:mv,lights_toon_pars_fragment:gv,lights_phong_fragment:xv,lights_phong_pars_fragment:vv,lights_physical_fragment:_v,lights_physical_pars_fragment:yv,lights_fragment_begin:Mv,lights_fragment_maps:Sv,lights_fragment_end:bv,logdepthbuf_fragment:wv,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:Tv,logdepthbuf_vertex:Av,map_fragment:Cv,map_pars_fragment:Rv,map_particle_fragment:Iv,map_particle_pars_fragment:Pv,metalnessmap_fragment:Lv,metalnessmap_pars_fragment:Dv,morphinstance_vertex:Uv,morphcolor_vertex:Nv,morphnormal_vertex:Fv,morphtarget_pars_vertex:Ov,morphtarget_vertex:Bv,normal_fragment_begin:zv,normal_fragment_maps:kv,normal_pars_fragment:Hv,normal_pars_vertex:Vv,normal_vertex:Gv,normalmap_pars_fragment:Wv,clearcoat_normal_fragment_begin:Xv,clearcoat_normal_fragment_maps:qv,clearcoat_pars_fragment:Yv,iridescence_pars_fragment:Zv,opaque_fragment:$v,packing:Jv,premultiplied_alpha_fragment:Kv,project_vertex:Qv,dithering_fragment:jv,dithering_pars_fragment:t_,roughnessmap_fragment:e_,roughnessmap_pars_fragment:n_,shadowmap_pars_fragment:i_,shadowmap_pars_vertex:s_,shadowmap_vertex:r_,shadowmask_pars_fragment:a_,skinbase_vertex:o_,skinning_pars_vertex:l_,skinning_vertex:c_,skinnormal_vertex:h_,specularmap_fragment:u_,specularmap_pars_fragment:f_,tonemapping_fragment:d_,tonemapping_pars_fragment:p_,transmission_fragment:m_,transmission_pars_fragment:g_,uv_pars_fragment:x_,uv_pars_vertex:v_,uv_vertex:__,worldpos_vertex:y_,background_vert:M_,background_frag:S_,backgroundCube_vert:b_,backgroundCube_frag:w_,cube_vert:E_,cube_frag:T_,depth_vert:A_,depth_frag:C_,distanceRGBA_vert:R_,distanceRGBA_frag:I_,equirect_vert:P_,equirect_frag:L_,linedashed_vert:D_,linedashed_frag:U_,meshbasic_vert:N_,meshbasic_frag:F_,meshlambert_vert:O_,meshlambert_frag:B_,meshmatcap_vert:z_,meshmatcap_frag:k_,meshnormal_vert:H_,meshnormal_frag:V_,meshphong_vert:G_,meshphong_frag:W_,meshphysical_vert:X_,meshphysical_frag:q_,meshtoon_vert:Y_,meshtoon_frag:Z_,points_vert:$_,points_frag:J_,shadow_vert:K_,shadow_frag:Q_,sprite_vert:j_,sprite_frag:ty},gt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ci={basic:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Ze([gt.points,gt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Ze([gt.common,gt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Ze([gt.sprite,gt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Ze([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Ze([gt.lights,gt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ci.physical={uniforms:Ze([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var To={r:0,b:0,g:0},Rs=new Cn,ey=new fe;function ny(n,t,e,i,s,r,a){let o=new Dt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,v=g(M);v===null?d(o,l):v&&v.isColor&&(d(v,1),_=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===_l)?(h===void 0&&(h=new xe(new Yn(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Ar(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(_.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(Rs)),h.material.toneMapped=ee.getTransfer(v.colorSpace)!==ce,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new xe(new es(2,2),new Ee({name:"BackgroundMaterial",uniforms:Ar(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,_){M.getRGB(To,cm(n)),i.buffers.color.setClear(To.r,To.g,To.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:x,addToRenderList:m}}function iy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(y,D,W,z,X){let j=!1,q=u(z,W,D);r!==q&&(r=q,c(r.object)),j=p(y,z,W,X),j&&g(y,z,W,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(y,D,W,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,D,W){let z=W.wireframe===!0,X=i[y.id];X===void 0&&(X={},i[y.id]=X);let j=X[D.id];j===void 0&&(j={},X[D.id]=j);let q=j[z];return q===void 0&&(q=f(l()),j[z]=q),q}function f(y){let D=[],W=[],z=[];for(let X=0;X<e;X++)D[X]=0,W[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,D,W,z){let X=r.attributes,j=D.attributes,q=0,it=W.getAttributes();for(let U in it)if(it[U].location>=0){let $=X[U],et=j[U];if(et===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),$===void 0||$.attribute!==et||et&&$.data!==et.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function g(y,D,W,z){let X={},j=D.attributes,q=0,it=W.getAttributes();for(let U in it)if(it[U].location>=0){let $=j[U];$===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&($=y.instanceColor));let et={};et.attribute=$,$&&$.data&&(et.data=$.data),X[U]=et,q++}r.attributes=X,r.attributesNum=q,r.index=z}function x(){let y=r.newAttributes;for(let D=0,W=y.length;D<W;D++)y[D]=0}function m(y){d(y,0)}function d(y,D){let W=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;W[y]=1,z[y]===0&&(n.enableVertexAttribArray(y),z[y]=1),X[y]!==D&&(n.vertexAttribDivisor(y,D),X[y]=D)}function M(){let y=r.newAttributes,D=r.enabledAttributes;for(let W=0,z=D.length;W<z;W++)D[W]!==y[W]&&(n.disableVertexAttribArray(W),D[W]=0)}function _(y,D,W,z,X,j,q){q===!0?n.vertexAttribIPointer(y,D,W,X,j):n.vertexAttribPointer(y,D,W,z,X,j)}function v(y,D,W,z){x();let X=z.attributes,j=W.getAttributes(),q=D.defaultAttributeValues;for(let it in j){let U=j[it];if(U.location>=0){let H=X[it];if(H===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){let $=H.normalized,et=H.itemSize,ut=t.get(H);if(ut===void 0)continue;let Ut=ut.buffer,N=ut.type,K=ut.bytesPerElement,pt=N===n.INT||N===n.UNSIGNED_INT||H.gpuType===Gu;if(H.isInterleavedBufferAttribute){let st=H.data,Ct=st.stride,yt=H.offset;if(st.isInstancedInterleavedBuffer){for(let ct=0;ct<U.locationSize;ct++)d(U.location+ct,st.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ct=0;ct<U.locationSize;ct++)m(U.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let ct=0;ct<U.locationSize;ct++)_(U.location+ct,et/U.locationSize,N,$,Ct*K,(yt+et/U.locationSize*ct)*K,pt)}else{if(H.isInstancedBufferAttribute){for(let st=0;st<U.locationSize;st++)d(U.location+st,H.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let st=0;st<U.locationSize;st++)m(U.location+st);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let st=0;st<U.locationSize;st++)_(U.location+st,et/U.locationSize,N,$,et*K,et/U.locationSize*st*K,pt)}}else if(q!==void 0){let $=q[it];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(U.location,$);break;case 3:n.vertexAttrib3fv(U.location,$);break;case 4:n.vertexAttrib4fv(U.location,$);break;default:n.vertexAttrib1fv(U.location,$)}}}}M()}function I(){P();for(let y in i){let D=i[y];for(let W in D){let z=D[W];for(let X in z)h(z[X].object),delete z[X];delete D[W]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let D=i[y.id];for(let W in D){let z=D[W];for(let X in z)h(z[X].object),delete z[X];delete D[W]}delete i[y.id]}function C(y){for(let D in i){let W=i[D];if(W[y.id]===void 0)continue;let z=W[y.id];for(let X in z)h(z[X].object),delete z[X];delete W[y.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function sy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ry(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==qn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Li&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==hi&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:I,maxSamples:A}}function ay(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ai,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,_=M*4,v=d.clippingState||null;l.value=v,v=h(g,f,_,p);for(let I=0;I!==_;++I)v[I]=e[I];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function oy(n){let t=new WeakMap;function e(a,o){return o===yh?a.mapping=br:o===Mh&&(a.mapping=wr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===yh||o===Mh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new eu(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Cr=class extends Jo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xr=4,fp=[.125,.215,.35,.446,.526,.582],Us=20,eh=new Cr,dp=new Dt,nh=null,ih=0,sh=0,rh=!1,Ps=(1+Math.sqrt(5))/2,mr=1/Ps,pp=[new L(-Ps,mr,0),new L(Ps,mr,0),new L(-mr,0,Ps),new L(mr,0,Ps),new L(0,Ps,-mr),new L(0,Ps,mr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Qo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nh,ih,sh),this._renderer.xr.enabled=rh,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:vn,format:qn,colorSpace:Ir,depthBuffer:!1},s=mp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ly(r)),this._blurMaterial=cy(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,eh)}_sceneToCubeUV(t,e,i,s){let o=new $e(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(dp),h.toneMapping=Ji,h.autoClear=!1;let p=new Rn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new xe(new Yn,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(dp),x=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):M===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let _=this._cubeSize;Ao(s,M*_,d>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===br||t.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ao(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,eh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pp[(s-r-1)%pp.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Us;m>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);let d=[],M=0;for(let C=0;C<Us;++C){let P=C/x,b=Math.exp(-P*P/2);d.push(b),C===0?M+=b:C<m&&(M+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let v=this._sizeLods[s],I=3*v*(s>_-xr?s-_+xr:0),A=4*(this._cubeSize-v);Ao(e,I,A,3*v,2*v),l.setRenderTarget(e),l.render(u,eh)}};function ly(n){let t=[],e=[],i=[],s=n,r=n-xr+1+fp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-xr?l=fp[a-n+xr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,M=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,P=A>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];M.set(b,x*g*A),_.set(f,m*g*A);let y=[A,A,A,A,A,A];v.set(y,d*g*A)}let I=new ve;I.setAttribute("position",new se(M,x)),I.setAttribute("uv",new se(_,m)),I.setAttribute("faceIndex",new se(v,d)),t.push(I),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mp(n,t,e){let i=new ze(n,t,e);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function cy(n,t,e){let i=new Float32Array(Us),s=new L(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function gp(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function xp(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Ju(){return`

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
	`}function hy(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===yh||l===Mh,h=l===br||l===wr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Qo(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Qo(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function uy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function fy(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let _=0,v=M.length;_<v;_+=3){let I=M[_+0],A=M[_+1],C=M[_+2];f.push(I,A,A,C,C,I)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,v=M.length/3-1;_<v;_+=3){let I=_+0,A=_+1,C=_+2;f.push(I,A,A,C,C,I)}}else return;let m=new(om(f)?$o:Zo)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function dy(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*a,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,x,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*x[M];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function py(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function my(n,t,e){let i=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*I*4*u),C=new Xo(A,v,I,u);C.type=hi,C.needsUpdate=!0;let P=_*4;for(let y=0;y<u;y++){let D=m[y],W=d[y],z=M[y],X=v*I*4*y;for(let j=0;j<D.count;j++){let q=j*P;p===!0&&(s.fromBufferAttribute(D,j),A[X+q+0]=s.x,A[X+q+1]=s.y,A[X+q+2]=s.z,A[X+q+3]=0),g===!0&&(s.fromBufferAttribute(W,j),A[X+q+4]=s.x,A[X+q+5]=s.y,A[X+q+6]=s.z,A[X+q+7]=0),x===!0&&(s.fromBufferAttribute(z,j),A[X+q+8]=s.x,A[X+q+9]=s.y,A[X+q+10]=s.z,A[X+q+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new ot(v,I)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function gy(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var jo=class extends sn{constructor(t,e,i,s,r,a,o,l,c,h=_r){if(h!==_r&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===_r&&(i=Os),i===void 0&&h===Tr&&(i=Er),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},um=new sn,vp=new jo(1,1),fm=new Xo,dm=new jh,pm=new Ko,_p=[],yp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),bp=new Float32Array(4);function Lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ml(n,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function My(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),Le(e,i)}}function Sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Sp.set(i),n.uniformMatrix3fv(this.addr,!1,Sp),Le(e,i)}}function by(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Mp.set(i),n.uniformMatrix4fv(this.addr,!1,Mp),Le(e,i)}}function wy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function Cy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function Ly(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(vp.compareFunction=am,r=vp):r=um,e.setTexture2D(t||r,s)}function Dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dm,s)}function Uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||pm,s)}function Ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fm,s)}function Fy(n){switch(n){case 5126:return xy;case 35664:return vy;case 35665:return _y;case 35666:return yy;case 35674:return My;case 35675:return Sy;case 35676:return by;case 5124:case 35670:return wy;case 35667:case 35671:return Ey;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Cy;case 36294:return Ry;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Oy(n,t){n.uniform1fv(this.addr,t)}function By(n,t){let e=Lr(t,this.size,2);n.uniform2fv(this.addr,e)}function zy(n,t){let e=Lr(t,this.size,3);n.uniform3fv(this.addr,e)}function ky(n,t){let e=Lr(t,this.size,4);n.uniform4fv(this.addr,e)}function Hy(n,t){let e=Lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vy(n,t){let e=Lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gy(n,t){let e=Lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wy(n,t){n.uniform1iv(this.addr,t)}function Xy(n,t){n.uniform2iv(this.addr,t)}function qy(n,t){n.uniform3iv(this.addr,t)}function Yy(n,t){n.uniform4iv(this.addr,t)}function Zy(n,t){n.uniform1uiv(this.addr,t)}function $y(n,t){n.uniform2uiv(this.addr,t)}function Jy(n,t){n.uniform3uiv(this.addr,t)}function Ky(n,t){n.uniform4uiv(this.addr,t)}function Qy(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||um,r[a])}function jy(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dm,r[a])}function tM(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||pm,r[a])}function eM(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fm,r[a])}function nM(n){switch(n){case 5126:return Oy;case 35664:return By;case 35665:return zy;case 35666:return ky;case 35674:return Hy;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return $y;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}var nu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fy(e.type)}},iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nM(e.type)}},su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ah=/(\w+)(\])?(\[|\.)?/g;function wp(n,t){n.seq.push(t),n.map[t.id]=t}function iM(n,t,e){let i=n.name,s=i.length;for(ah.lastIndex=0;;){let r=ah.exec(i),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wp(e,c===void 0?new nu(o,n,t):new iu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new su(o),wp(e,u)),e=u}}}var Mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);iM(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ep(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sM=37297,rM=0;function aM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tp=new $t;function oM(n){ee._getMatrix(Tp,ee.workingColorSpace,n);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case yl:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ap(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+aM(n.getShaderSource(t),a)}else return s}function lM(n,t){let e=oM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cM(n,t){let e;switch(t){case Bu:e="Linear";break;case zu:e="Reinhard";break;case ku:e="Cineon";break;case Da:e="ACESFilmic";break;case Hu:e="AgX";break;case Vu:e="Neutral";break;case H0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Co=new L;function hM(){ee.getLuminanceCoefficients(Co);let n=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function fM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function va(n){return n!==""}function Cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(pM,gM)}var mM=new Map;function gM(n,t){let e=Kt[t];if(e===void 0){let i=mM.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ru(e)}var xM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(n){return n.replace(xM,vM)}function vM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function _M(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function yM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case br:case wr:t="ENVMAP_TYPE_CUBE";break;case _l:t="ENVMAP_TYPE_CUBE_UV";break}return t}function MM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===wr&&(t="ENVMAP_MODE_REFRACTION"),t}function SM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zp:t="ENVMAP_BLENDING_MULTIPLY";break;case z0:t="ENVMAP_BLENDING_MIX";break;case k0:t="ENVMAP_BLENDING_ADD";break}return t}function bM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function wM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_M(e),c=yM(e),h=MM(e),u=SM(e),f=bM(e),p=uM(e),g=fM(r),x=s.createProgram(),m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(va).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(va).join(`
`),d.length>0&&(d+=`
`)):(m=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),d=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ji?cM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,lM("linearToOutputTexel",e.outputColorSpace),hM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=ru(a),a=Cp(a,e),a=Rp(a,e),o=ru(o),o=Cp(o,e),o=Rp(o,e),a=Ip(a),o=Ip(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=M+m+a,v=M+d+o,I=Ep(s,s.VERTEX_SHADER,_),A=Ep(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(D){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(I).trim(),X=s.getShaderInfoLog(A).trim(),j=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,A);else{let it=Ap(s,I,"vertex"),U=Ap(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+it+`
`+U)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||X==="")&&(q=!1);q&&(D.diagnostics={runnable:j,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(I),s.deleteShader(A),P=new Mr(s,x),b=dM(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,sM)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}var EM=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ou(t),e.set(t,i)),i}},ou=class{constructor(t){this.id=EM++,this.code=t,this.usedTimes=0}};function TM(n,t,e,i,s,r,a){let o=new Yo,l=new au,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,D,W,z){let X=W.fog,j=z.geometry,q=b.isMeshStandardMaterial?W.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),U=it&&it.mapping===_l?it.image.height:null,H=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let $=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,et=$!==void 0?$.length:0,ut=0;j.morphAttributes.position!==void 0&&(ut=1),j.morphAttributes.normal!==void 0&&(ut=2),j.morphAttributes.color!==void 0&&(ut=3);let Ut,N,K,pt;if(H){let ue=ci[H];Ut=ue.vertexShader,N=ue.fragmentShader}else Ut=b.vertexShader,N=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),pt=l.getFragmentShaderID(b);let st=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),yt=z.isInstancedMesh===!0,ct=z.isBatchedMesh===!0,Rt=!!b.map,Y=!!b.matcap,at=!!it,R=!!b.aoMap,zt=!!b.lightMap,lt=!!b.bumpMap,At=!!b.normalMap,dt=!!b.displacementMap,Ht=!!b.emissiveMap,wt=!!b.metalnessMap,E=!!b.roughnessMap,S=b.anisotropy>0,k=b.clearcoat>0,J=b.dispersion>0,rt=b.iridescence>0,Q=b.sheen>0,Nt=b.transmission>0,xt=S&&!!b.anisotropyMap,Et=k&&!!b.clearcoatMap,Qt=k&&!!b.clearcoatNormalMap,ht=k&&!!b.clearcoatRoughnessMap,It=rt&&!!b.iridescenceMap,Vt=rt&&!!b.iridescenceThicknessMap,Gt=Q&&!!b.sheenColorMap,Pt=Q&&!!b.sheenRoughnessMap,ne=!!b.specularMap,Jt=!!b.specularColorMap,me=!!b.specularIntensityMap,F=Nt&&!!b.transmissionMap,_t=Nt&&!!b.thicknessMap,Z=!!b.gradientMap,tt=!!b.alphaMap,bt=b.alphaTest>0,Mt=!!b.alphaHash,Yt=!!b.extensions,Re=Ji;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Re=n.toneMapping);let He={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:Ut,fragmentShader:N,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ct,batchingColor:ct&&z._colorsTexture!==null,instancing:yt,instancingColor:yt&&z.instanceColor!==null,instancingMorph:yt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ir,alphaToCoverage:!!b.alphaToCoverage,map:Rt,matcap:Y,envMap:at,envMapMode:at&&it.mapping,envMapCubeUVHeight:U,aoMap:R,lightMap:zt,bumpMap:lt,normalMap:At,displacementMap:f&&dt,emissiveMap:Ht,normalMapObjectSpace:At&&b.normalMapType===X0,normalMapTangentSpace:At&&b.normalMapType===rm,metalnessMap:wt,roughnessMap:E,anisotropy:S,anisotropyMap:xt,clearcoat:k,clearcoatMap:Et,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ht,dispersion:J,iridescence:rt,iridescenceMap:It,iridescenceThicknessMap:Vt,sheen:Q,sheenColorMap:Gt,sheenRoughnessMap:Pt,specularMap:ne,specularColorMap:Jt,specularIntensityMap:me,transmission:Nt,transmissionMap:F,thicknessMap:_t,gradientMap:Z,opaque:b.transparent===!1&&b.blending===$i&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:bt,alphaHash:Mt,combine:b.combine,mapUv:Rt&&x(b.map.channel),aoMapUv:R&&x(b.aoMap.channel),lightMapUv:zt&&x(b.lightMap.channel),bumpMapUv:lt&&x(b.bumpMap.channel),normalMapUv:At&&x(b.normalMap.channel),displacementMapUv:dt&&x(b.displacementMap.channel),emissiveMapUv:Ht&&x(b.emissiveMap.channel),metalnessMapUv:wt&&x(b.metalnessMap.channel),roughnessMapUv:E&&x(b.roughnessMap.channel),anisotropyMapUv:xt&&x(b.anisotropyMap.channel),clearcoatMapUv:Et&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(b.sheenRoughnessMap.channel),specularMapUv:ne&&x(b.specularMap.channel),specularColorMapUv:Jt&&x(b.specularColorMap.channel),specularIntensityMapUv:me&&x(b.specularIntensityMap.channel),transmissionMapUv:F&&x(b.transmissionMap.channel),thicknessMapUv:_t&&x(b.thicknessMap.channel),alphaMapUv:tt&&x(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(At||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(Rt||tt),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:Rt&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:Ht&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pn,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)y.push(D),y.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(y,b),_(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function _(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let y=g[b.type],D;if(y){let W=ci[y];D=ns.clone(W.uniforms)}else D=b.uniforms;return D}function I(b,y){let D;for(let W=0,z=h.length;W<z;W++){let X=h[W];if(X.cacheKey===y){D=X,++D.usedTimes;break}}return D===void 0&&(D=new wM(n,y,b,r),h.push(D)),D}function A(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:I,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function AM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function CM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Lp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,g,x,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function o(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||CM),i.length>1&&i.sort(f||Lp),s.length>1&&s.sort(f||Lp)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function RM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Dp,n.set(i,[a])):s>=r.length?(a=new Dp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function IM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Dt};break;case"SpotLight":e={position:new L,direction:new L,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function PM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var LM=0;function DM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function UM(n){let t=new IM,e=PM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new fe,a=new fe;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,M=0,_=0,v=0,I=0,A=0,C=0;c.sort(DM);for(let b=0,y=c.length;b<y;b++){let D=c[b],W=D.color,z=D.intensity,X=D.distance,j=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=W.r*z,u+=W.g*z,f+=W.b*z;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],z);C++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,U=e.get(D);U.shadowIntensity=it.intensity,U.shadowBias=it.bias,U.shadowNormalBias=it.normalBias,U.shadowRadius=it.radius,U.shadowMapSize=it.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=D.shadow.matrix,M++}i.directional[p]=q,p++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(W).multiplyScalar(z),q.distance=X,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[x]=q;let it=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,it.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[x]=it.matrix,D.castShadow){let U=e.get(D);U.shadowIntensity=it.intensity,U.shadowBias=it.bias,U.shadowNormalBias=it.normalBias,U.shadowRadius=it.radius,U.shadowMapSize=it.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=j,v++}x++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(W).multiplyScalar(z),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=q,m++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let it=D.shadow,U=e.get(D);U.shadowIntensity=it.intensity,U.shadowBias=it.bias,U.shadowNormalBias=it.normalBias,U.shadowRadius=it.radius,U.shadowMapSize=it.mapSize,U.shadowCameraNear=it.camera.near,U.shadowCameraFar=it.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=D.shadow.matrix,_++}i.point[g]=q,g++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(z),q.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[d]=q,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==I||P.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=I,P.numLightProbes=C,i.version=LM++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let _=c[d];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Up(n){let t=new UM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function NM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Up(n),t.set(s,[o])):r>=a.length?(o=new Up(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var lu=class extends ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cu=class extends ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OM=`uniform sampler2D shadow_pass;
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
}`;function BM(n,t,e){let i=new Ea,s=new ot,r=new ot,a=new Se,o=new lu({depthPacking:W0}),l=new cu,c={},h=e.maxTextureSize,u={[Ki]:Xe,[Xe]:Ki,[pn]:pn},f=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:FM,fragmentShader:OM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new ve;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yp;let d=this.type;this.render=function(A,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),y=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ui),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=d!==Ti&&this.type===Ti,X=d===Ti&&this.type!==Ti;for(let j=0,q=A.length;j<q;j++){let it=A[j],U=it.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();if(s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y)),U.map===null||z===!0||X===!0){let et=this.type!==Ti?{minFilter:mn,magFilter:mn}:{};U.map!==null&&U.map.dispose(),U.map=new ze(s.x,s.y,et),U.map.texture.name=it.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let $=U.getViewportCount();for(let et=0;et<$;et++){let ut=U.getViewport(et);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),W.viewport(a),U.updateMatrices(it,et),i=U.getFrustum(),v(C,P,U.camera,it,this.type)}U.isPointLightShadow!==!0&&this.type===Ti&&M(U,P),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,D)};function M(A,C){let P=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ze(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,P,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,P,p,x,null)}function _(A,C,P,b){let y=null,D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)y=D;else if(y=P.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=y.uuid,z=C.uuid,X=c[W];X===void 0&&(X={},c[W]=X);let j=X[z];j===void 0&&(j=y.clone(),X[z]=j,C.addEventListener("dispose",I)),y=j}if(y.visible=C.visible,y.wireframe=C.wireframe,b===Ti?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let W=n.properties.get(y);W.light=P}return y}function v(A,C,P,b,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Ti)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let z=t.update(A),X=A.material;if(Array.isArray(X)){let j=z.groups;for(let q=0,it=j.length;q<it;q++){let U=j[q],H=X[U.materialIndex];if(H&&H.visible){let $=_(A,H,b,y);A.onBeforeShadow(n,A,C,P,z,$,U),n.renderBufferDirect(P,null,z,$,A,U),A.onAfterShadow(n,A,C,P,z,$,U)}}}else if(X.visible){let j=_(A,X,b,y);A.onBeforeShadow(n,A,C,P,z,j,null),n.renderBufferDirect(P,null,z,j,A,null),A.onAfterShadow(n,A,C,P,z,j,null)}}let W=A.children;for(let z=0,X=W.length;z<X;z++)v(W[z],C,P,b,y)}function I(A){A.target.removeEventListener("dispose",I);for(let P in c){let b=c[P],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var zM={[dh]:ph,[mh]:vh,[gh]:_h,[Sr]:xh,[ph]:dh,[vh]:mh,[_h]:gh,[xh]:Sr};function kM(n,t){function e(){let F=!1,_t=new Se,Z=null,tt=new Se(0,0,0,0);return{setMask:function(bt){Z!==bt&&!F&&(n.colorMask(bt,bt,bt,bt),Z=bt)},setLocked:function(bt){F=bt},setClear:function(bt,Mt,Yt,Re,He){He===!0&&(bt*=Re,Mt*=Re,Yt*=Re),_t.set(bt,Mt,Yt,Re),tt.equals(_t)===!1&&(n.clearColor(bt,Mt,Yt,Re),tt.copy(_t))},reset:function(){F=!1,Z=null,tt.set(-1,0,0,0)}}}function i(){let F=!1,_t=!1,Z=null,tt=null,bt=null;return{setReversed:function(Mt){if(_t!==Mt){let Yt=t.get("EXT_clip_control");_t?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let Re=bt;bt=null,this.setClear(Re)}_t=Mt},getReversed:function(){return _t},setTest:function(Mt){Mt?st(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(Mt){Z!==Mt&&!F&&(n.depthMask(Mt),Z=Mt)},setFunc:function(Mt){if(_t&&(Mt=zM[Mt]),tt!==Mt){switch(Mt){case dh:n.depthFunc(n.NEVER);break;case ph:n.depthFunc(n.ALWAYS);break;case mh:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case gh:n.depthFunc(n.EQUAL);break;case xh:n.depthFunc(n.GEQUAL);break;case vh:n.depthFunc(n.GREATER);break;case _h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){bt!==Mt&&(_t&&(Mt=1-Mt),n.clearDepth(Mt),bt=Mt)},reset:function(){F=!1,Z=null,tt=null,bt=null,_t=!1}}}function s(){let F=!1,_t=null,Z=null,tt=null,bt=null,Mt=null,Yt=null,Re=null,He=null;return{setTest:function(ue){F||(ue?st(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(ue){_t!==ue&&!F&&(n.stencilMask(ue),_t=ue)},setFunc:function(ue,Hn,_i){(Z!==ue||tt!==Hn||bt!==_i)&&(n.stencilFunc(ue,Hn,_i),Z=ue,tt=Hn,bt=_i)},setOp:function(ue,Hn,_i){(Mt!==ue||Yt!==Hn||Re!==_i)&&(n.stencilOp(ue,Hn,_i),Mt=ue,Yt=Hn,Re=_i)},setLocked:function(ue){F=ue},setClear:function(ue){He!==ue&&(n.clearStencil(ue),He=ue)},reset:function(){F=!1,_t=null,Z=null,tt=null,bt=null,Mt=null,Yt=null,Re=null,He=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,M=null,_=null,v=null,I=null,A=null,C=new Dt(0,0,0),P=0,b=!1,y=null,D=null,W=null,z=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,it=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(U)[1]),q=it>=1):U.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),q=it>=2);let H=null,$={},et=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),Ut=new Se().fromArray(et),N=new Se().fromArray(ut);function K(F,_t,Z,tt){let bt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(F,Mt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<Z;Yt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(_t+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Mt}let pt={};pt[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),pt[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pt[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(n.DEPTH_TEST),a.setFunc(Sr),lt(!1),At(Od),st(n.CULL_FACE),R(ui);function st(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Ct(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function yt(F,_t){return u[F]!==_t?(n.bindFramebuffer(F,_t),u[F]=_t,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function ct(F,_t){let Z=p,tt=!1;if(F){Z=f.get(_t),Z===void 0&&(Z=[],f.set(_t,Z));let bt=F.textures;if(Z.length!==bt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Yt=bt.length;Mt<Yt;Mt++)Z[Mt]=n.COLOR_ATTACHMENT0+Mt;Z.length=bt.length,tt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Z)}function Rt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let Y={[Ls]:n.FUNC_ADD,[S0]:n.FUNC_SUBTRACT,[b0]:n.FUNC_REVERSE_SUBTRACT};Y[w0]=n.MIN,Y[E0]=n.MAX;let at={[T0]:n.ZERO,[A0]:n.ONE,[C0]:n.SRC_COLOR,[uh]:n.SRC_ALPHA,[U0]:n.SRC_ALPHA_SATURATE,[L0]:n.DST_COLOR,[I0]:n.DST_ALPHA,[R0]:n.ONE_MINUS_SRC_COLOR,[fh]:n.ONE_MINUS_SRC_ALPHA,[D0]:n.ONE_MINUS_DST_COLOR,[P0]:n.ONE_MINUS_DST_ALPHA,[N0]:n.CONSTANT_COLOR,[F0]:n.ONE_MINUS_CONSTANT_COLOR,[O0]:n.CONSTANT_ALPHA,[B0]:n.ONE_MINUS_CONSTANT_ALPHA};function R(F,_t,Z,tt,bt,Mt,Yt,Re,He,ue){if(F===ui){x===!0&&(Ct(n.BLEND),x=!1);return}if(x===!1&&(st(n.BLEND),x=!0),F!==M0){if(F!==m||ue!==b){if((d!==Ls||v!==Ls)&&(n.blendEquation(n.FUNC_ADD),d=Ls,v=Ls),ue)switch(F){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pi:n.blendFunc(n.ONE,n.ONE);break;case Bd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,_=null,I=null,A=null,C.set(0,0,0),P=0,m=F,b=ue}return}bt=bt||_t,Mt=Mt||Z,Yt=Yt||tt,(_t!==d||bt!==v)&&(n.blendEquationSeparate(Y[_t],Y[bt]),d=_t,v=bt),(Z!==M||tt!==_||Mt!==I||Yt!==A)&&(n.blendFuncSeparate(at[Z],at[tt],at[Mt],at[Yt]),M=Z,_=tt,I=Mt,A=Yt),(Re.equals(C)===!1||He!==P)&&(n.blendColor(Re.r,Re.g,Re.b,He),C.copy(Re),P=He),m=F,b=!1}function zt(F,_t){F.side===pn?Ct(n.CULL_FACE):st(n.CULL_FACE);let Z=F.side===Xe;_t&&(Z=!Z),lt(Z),F.blending===$i&&F.transparent===!1?R(ui):R(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let tt=F.stencilWrite;o.setTest(tt),tt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(F){y!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),y=F)}function At(F){F!==_0?(st(n.CULL_FACE),F!==D&&(F===Od?n.cullFace(n.BACK):F===y0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),D=F}function dt(F){F!==W&&(q&&n.lineWidth(F),W=F)}function Ht(F,_t,Z){F?(st(n.POLYGON_OFFSET_FILL),(z!==_t||X!==Z)&&(n.polygonOffset(_t,Z),z=_t,X=Z)):Ct(n.POLYGON_OFFSET_FILL)}function wt(F){F?st(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function E(F){F===void 0&&(F=n.TEXTURE0+j-1),H!==F&&(n.activeTexture(F),H=F)}function S(F,_t,Z){Z===void 0&&(H===null?Z=n.TEXTURE0+j-1:Z=H);let tt=$[Z];tt===void 0&&(tt={type:void 0,texture:void 0},$[Z]=tt),(tt.type!==F||tt.texture!==_t)&&(H!==Z&&(n.activeTexture(Z),H=Z),n.bindTexture(F,_t||pt[F]),tt.type=F,tt.texture=_t)}function k(){let F=$[H];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(F){Ut.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ut.copy(F))}function Pt(F){N.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),N.copy(F))}function ne(F,_t){let Z=c.get(_t);Z===void 0&&(Z=new WeakMap,c.set(_t,Z));let tt=Z.get(F);tt===void 0&&(tt=n.getUniformBlockIndex(_t,F.name),Z.set(F,tt))}function Jt(F,_t){let tt=c.get(_t).get(F);l.get(_t)!==tt&&(n.uniformBlockBinding(_t,tt,F.__bindingPointIndex),l.set(_t,tt))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,$={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,M=null,_=null,v=null,I=null,A=null,C=new Dt(0,0,0),P=0,b=!1,y=null,D=null,W=null,z=null,X=null,Ut.set(0,0,n.canvas.width,n.canvas.height),N.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Ct,bindFramebuffer:yt,drawBuffers:ct,useProgram:Rt,setBlending:R,setMaterial:zt,setFlipSided:lt,setCullFace:At,setLineWidth:dt,setPolygonOffset:Ht,setScissorTest:wt,activeTexture:E,bindTexture:S,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:rt,texImage2D:It,texImage3D:Vt,updateUBOMapping:ne,uniformBlockBinding:Jt,texStorage2D:Qt,texStorage3D:ht,texSubImage2D:Q,texSubImage3D:Nt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Gt,viewport:Pt,reset:me}}function Np(n,t,e,i){let s=HM(i);switch(e){case jp:return n*t;case em:return n*t;case nm:return n*t*2;case qu:return n*t/s.components*s.byteLength;case Yu:return n*t/s.components*s.byteLength;case im:return n*t*2/s.components*s.byteLength;case Zu:return n*t*2/s.components*s.byteLength;case tm:return n*t*3/s.components*s.byteLength;case qn:return n*t*4/s.components*s.byteLength;case $u:return n*t*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:case Th:return Math.max(n,16)*Math.max(t,8)/4;case bh:case Eh:return Math.max(n,8)*Math.max(t,8)/2;case Ah:case Ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ko:case Wh:case Xh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sm:case qh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yh:case Zh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function HM(n){switch(n){case Li:case Jp:return{byteLength:1,components:1};case wa:case Kp:case vn:return{byteLength:2,components:1};case Wu:case Xu:return{byteLength:2,components:4};case Os:case Gu:case hi:return{byteLength:4,components:1};case Qp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function VM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function g(E,S){return p?new OffscreenCanvas(E,S):Go("canvas")}function x(E,S,k){let J=1,rt=wt(E);if((rt.width>k||rt.height>k)&&(J=k/Math.max(rt.width,rt.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(J*rt.width),Nt=Math.floor(J*rt.height);u===void 0&&(u=g(Q,Nt));let xt=S?g(Q,Nt):u;return xt.width=Q,xt.height=Nt,xt.getContext("2d").drawImage(E,0,0,Q,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Nt+")."),xt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){n.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(E,S,k,J,rt=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=S;if(S===n.RED&&(k===n.FLOAT&&(Q=n.R32F),k===n.HALF_FLOAT&&(Q=n.R16F),k===n.UNSIGNED_BYTE&&(Q=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.R8UI),k===n.UNSIGNED_SHORT&&(Q=n.R16UI),k===n.UNSIGNED_INT&&(Q=n.R32UI),k===n.BYTE&&(Q=n.R8I),k===n.SHORT&&(Q=n.R16I),k===n.INT&&(Q=n.R32I)),S===n.RG&&(k===n.FLOAT&&(Q=n.RG32F),k===n.HALF_FLOAT&&(Q=n.RG16F),k===n.UNSIGNED_BYTE&&(Q=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RG8UI),k===n.UNSIGNED_SHORT&&(Q=n.RG16UI),k===n.UNSIGNED_INT&&(Q=n.RG32UI),k===n.BYTE&&(Q=n.RG8I),k===n.SHORT&&(Q=n.RG16I),k===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),k===n.UNSIGNED_INT&&(Q=n.RGB32UI),k===n.BYTE&&(Q=n.RGB8I),k===n.SHORT&&(Q=n.RGB16I),k===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),k===n.UNSIGNED_INT&&(Q=n.RGBA32UI),k===n.BYTE&&(Q=n.RGBA8I),k===n.SHORT&&(Q=n.RGBA16I),k===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),S===n.RGBA){let Nt=rt?yl:ee.getTransfer(J);k===n.FLOAT&&(Q=n.RGBA32F),k===n.HALF_FLOAT&&(Q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Q=Nt===ce?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(E,S){let k;return E?S===null||S===Os||S===Er?k=n.DEPTH24_STENCIL8:S===hi?k=n.DEPTH32F_STENCIL8:S===wa&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Os||S===Er?k=n.DEPTH_COMPONENT24:S===hi?k=n.DEPTH_COMPONENT32F:S===wa&&(k=n.DEPTH_COMPONENT16),k}function I(E,S){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==mn&&E.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function A(E){let S=E.target;S.removeEventListener("dispose",A),P(S),S.isVideoTexture&&h.delete(S)}function C(E){let S=E.target;S.removeEventListener("dispose",C),y(S)}function P(E){let S=i.get(E);if(S.__webglInit===void 0)return;let k=E.source,J=f.get(k);if(J){let rt=J[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(E),Object.keys(J).length===0&&f.delete(k)}i.remove(E)}function b(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let k=E.source,J=f.get(k);delete J[S.__cacheKey],a.memory.textures--}function y(E){let S=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let rt=0;rt<S.__webglFramebuffer[J].length;rt++)n.deleteFramebuffer(S.__webglFramebuffer[J][rt]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=E.textures;for(let J=0,rt=k.length;J<rt;J++){let Q=i.get(k[J]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(k[J])}i.remove(E)}let D=0;function W(){D=0}function z(){let E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function X(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function j(E,S){let k=i.get(E);if(E.isVideoTexture&&dt(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(k,E,S);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function q(E,S){let k=i.get(E);if(E.version>0&&k.__version!==E.version){N(k,E,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function it(E,S){let k=i.get(E);if(E.version>0&&k.__version!==E.version){N(k,E,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function U(E,S){let k=i.get(E);if(E.version>0&&k.__version!==E.version){K(k,E,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let H={[ba]:n.REPEAT,[Ns]:n.CLAMP_TO_EDGE,[Sh]:n.MIRRORED_REPEAT},$={[mn]:n.NEAREST,[V0]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Pc]:n.LINEAR_MIPMAP_NEAREST,[Fs]:n.LINEAR_MIPMAP_LINEAR},et={[q0]:n.NEVER,[Q0]:n.ALWAYS,[Y0]:n.LESS,[am]:n.LEQUAL,[Z0]:n.EQUAL,[K0]:n.GEQUAL,[$0]:n.GREATER,[J0]:n.NOTEQUAL};function ut(E,S){if(S.type===hi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===An||S.magFilter===Pc||S.magFilter===oo||S.magFilter===Fs||S.minFilter===An||S.minFilter===Pc||S.minFilter===oo||S.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,H[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,H[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,H[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,$[S.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==oo&&S.minFilter!==Fs||S.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ut(E,S){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",A));let J=S.source,rt=f.get(J);rt===void 0&&(rt={},f.set(J,rt));let Q=X(S);if(Q!==E.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),rt[Q].usedTimes++;let Nt=rt[E.__cacheKey];Nt!==void 0&&(rt[E.__cacheKey].usedTimes--,Nt.usedTimes===0&&b(S)),E.__cacheKey=Q,E.__webglTexture=rt[Q].texture}return k}function N(E,S,k){let J=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=n.TEXTURE_3D);let rt=Ut(E,S),Q=S.source;e.bindTexture(J,E.__webglTexture,n.TEXTURE0+k);let Nt=i.get(Q);if(Q.version!==Nt.__version||rt===!0){e.activeTexture(n.TEXTURE0+k);let xt=ee.getPrimaries(ee.workingColorSpace),Et=S.colorSpace===Zi?null:ee.getPrimaries(S.colorSpace),Qt=S.colorSpace===Zi||xt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ht=x(S.image,!1,s.maxTextureSize);ht=Ht(S,ht);let It=r.convert(S.format,S.colorSpace),Vt=r.convert(S.type),Gt=_(S.internalFormat,It,Vt,S.colorSpace,S.isVideoTexture);ut(J,S);let Pt,ne=S.mipmaps,Jt=S.isVideoTexture!==!0,me=Nt.__version===void 0||rt===!0,F=Q.dataReady,_t=I(S,ht);if(S.isDepthTexture)Gt=v(S.format===Tr,S.type),me&&(Jt?e.texStorage2D(n.TEXTURE_2D,1,Gt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Gt,ht.width,ht.height,0,It,Vt,null));else if(S.isDataTexture)if(ne.length>0){Jt&&me&&e.texStorage2D(n.TEXTURE_2D,_t,Gt,ne[0].width,ne[0].height);for(let Z=0,tt=ne.length;Z<tt;Z++)Pt=ne[Z],Jt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,It,Vt,Pt.data):e.texImage2D(n.TEXTURE_2D,Z,Gt,Pt.width,Pt.height,0,It,Vt,Pt.data);S.generateMipmaps=!1}else Jt?(me&&e.texStorage2D(n.TEXTURE_2D,_t,Gt,ht.width,ht.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,It,Vt,ht.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,ht.width,ht.height,0,It,Vt,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Jt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Gt,ne[0].width,ne[0].height,ht.depth);for(let Z=0,tt=ne.length;Z<tt;Z++)if(Pt=ne[Z],S.format!==qn)if(It!==null)if(Jt){if(F)if(S.layerUpdates.size>0){let bt=Np(Pt.width,Pt.height,S.format,S.type);for(let Mt of S.layerUpdates){let Yt=Pt.data.subarray(Mt*bt/Pt.data.BYTES_PER_ELEMENT,(Mt+1)*bt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,Mt,Pt.width,Pt.height,1,It,Yt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Pt.width,Pt.height,ht.depth,It,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Gt,Pt.width,Pt.height,ht.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Pt.width,Pt.height,ht.depth,It,Vt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Gt,Pt.width,Pt.height,ht.depth,0,It,Vt,Pt.data)}else{Jt&&me&&e.texStorage2D(n.TEXTURE_2D,_t,Gt,ne[0].width,ne[0].height);for(let Z=0,tt=ne.length;Z<tt;Z++)Pt=ne[Z],S.format!==qn?It!==null?Jt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,It,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Gt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,It,Vt,Pt.data):e.texImage2D(n.TEXTURE_2D,Z,Gt,Pt.width,Pt.height,0,It,Vt,Pt.data)}else if(S.isDataArrayTexture)if(Jt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Gt,ht.width,ht.height,ht.depth),F)if(S.layerUpdates.size>0){let Z=Np(ht.width,ht.height,S.format,S.type);for(let tt of S.layerUpdates){let bt=ht.data.subarray(tt*Z/ht.data.BYTES_PER_ELEMENT,(tt+1)*Z/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ht.width,ht.height,1,It,Vt,bt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,It,Vt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,ht.width,ht.height,ht.depth,0,It,Vt,ht.data);else if(S.isData3DTexture)Jt?(me&&e.texStorage3D(n.TEXTURE_3D,_t,Gt,ht.width,ht.height,ht.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,It,Vt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,ht.width,ht.height,ht.depth,0,It,Vt,ht.data);else if(S.isFramebufferTexture){if(me)if(Jt)e.texStorage2D(n.TEXTURE_2D,_t,Gt,ht.width,ht.height);else{let Z=ht.width,tt=ht.height;for(let bt=0;bt<_t;bt++)e.texImage2D(n.TEXTURE_2D,bt,Gt,Z,tt,0,It,Vt,null),Z>>=1,tt>>=1}}else if(ne.length>0){if(Jt&&me){let Z=wt(ne[0]);e.texStorage2D(n.TEXTURE_2D,_t,Gt,Z.width,Z.height)}for(let Z=0,tt=ne.length;Z<tt;Z++)Pt=ne[Z],Jt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,It,Vt,Pt):e.texImage2D(n.TEXTURE_2D,Z,Gt,It,Vt,Pt);S.generateMipmaps=!1}else if(Jt){if(me){let Z=wt(ht);e.texStorage2D(n.TEXTURE_2D,_t,Gt,Z.width,Z.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Vt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Gt,It,Vt,ht);m(S)&&d(J),Nt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function K(E,S,k){if(S.image.length!==6)return;let J=Ut(E,S),rt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let Q=i.get(rt);if(rt.version!==Q.__version||J===!0){e.activeTexture(n.TEXTURE0+k);let Nt=ee.getPrimaries(ee.workingColorSpace),xt=S.colorSpace===Zi?null:ee.getPrimaries(S.colorSpace),Et=S.colorSpace===Zi||Nt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Qt=S.isCompressedTexture||S.image[0].isCompressedTexture,ht=S.image[0]&&S.image[0].isDataTexture,It=[];for(let tt=0;tt<6;tt++)!Qt&&!ht?It[tt]=x(S.image[tt],!0,s.maxCubemapSize):It[tt]=ht?S.image[tt].image:S.image[tt],It[tt]=Ht(S,It[tt]);let Vt=It[0],Gt=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),ne=_(S.internalFormat,Gt,Pt,S.colorSpace),Jt=S.isVideoTexture!==!0,me=Q.__version===void 0||J===!0,F=rt.dataReady,_t=I(S,Vt);ut(n.TEXTURE_CUBE_MAP,S);let Z;if(Qt){Jt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,ne,Vt.width,Vt.height);for(let tt=0;tt<6;tt++){Z=It[tt].mipmaps;for(let bt=0;bt<Z.length;bt++){let Mt=Z[bt];S.format!==qn?Gt!==null?Jt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,Mt.width,Mt.height,Gt,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,ne,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,Mt.width,Mt.height,Gt,Pt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,ne,Mt.width,Mt.height,0,Gt,Pt,Mt.data)}}}else{if(Z=S.mipmaps,Jt&&me){Z.length>0&&_t++;let tt=wt(It[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ht){Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,It[tt].width,It[tt].height,Gt,Pt,It[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,It[tt].width,It[tt].height,0,Gt,Pt,It[tt].data);for(let bt=0;bt<Z.length;bt++){let Yt=Z[bt].image[tt].image;Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,Yt.width,Yt.height,Gt,Pt,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,ne,Yt.width,Yt.height,0,Gt,Pt,Yt.data)}}else{Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Gt,Pt,It[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Gt,Pt,It[tt]);for(let bt=0;bt<Z.length;bt++){let Mt=Z[bt];Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,Gt,Pt,Mt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,ne,Gt,Pt,Mt.image[tt])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),Q.__version=rt.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function pt(E,S,k,J,rt,Q){let Nt=r.convert(k.format,k.colorSpace),xt=r.convert(k.type),Et=_(k.internalFormat,Nt,xt,k.colorSpace),Qt=i.get(S),ht=i.get(k);if(ht.__renderTarget=S,!Qt.__hasExternalTextures){let It=Math.max(1,S.width>>Q),Vt=Math.max(1,S.height>>Q);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,Et,It,Vt,S.depth,0,Nt,xt,null):e.texImage2D(rt,Q,Et,It,Vt,0,Nt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),At(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,rt,ht.__webglTexture,0,lt(S)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,rt,ht.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(E,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer){let J=S.depthTexture,rt=J&&J.isDepthTexture?J.type:null,Q=v(S.stencilBuffer,rt),Nt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=lt(S);At(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,Q,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,E)}else{let J=S.textures;for(let rt=0;rt<J.length;rt++){let Q=J[rt],Nt=r.convert(Q.format,Q.colorSpace),xt=r.convert(Q.type),Et=_(Q.internalFormat,Nt,xt,Q.colorSpace),Qt=lt(S);k&&At(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,Et,S.width,S.height):At(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,Et,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Et,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let rt=J.__webglTexture,Q=lt(S);if(S.depthTexture.format===_r)At(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Tr)At(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function yt(E){let S=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",rt)};J.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=J}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ct(S.__webglFramebuffer,E)}else if(k){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=n.createRenderbuffer(),st(S.__webglDepthbuffer[J],E,!1);else{let rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),st(S.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(E,S,k){let J=i.get(E);S!==void 0&&pt(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&yt(E)}function Rt(E){let S=E.texture,k=i.get(E),J=i.get(S);E.addEventListener("dispose",C);let rt=E.textures,Q=E.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=S.version,a.memory.textures++),Q){k.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[xt]=[];for(let Et=0;Et<S.mipmaps.length;Et++)k.__webglFramebuffer[xt][Et]=n.createFramebuffer()}else k.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let xt=0;xt<S.mipmaps.length;xt++)k.__webglFramebuffer[xt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let xt=0,Et=rt.length;xt<Et;xt++){let Qt=i.get(rt[xt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&At(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let Et=rt[xt];k.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[xt]);let Qt=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),It=_(Et.internalFormat,Qt,ht,Et.colorSpace,E.isXRRenderTarget===!0),Vt=lt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,It,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,k.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),st(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ut(n.TEXTURE_CUBE_MAP,S);for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)pt(k.__webglFramebuffer[xt][Et],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else pt(k.__webglFramebuffer[xt],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(S)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let xt=0,Et=rt.length;xt<Et;xt++){let Qt=rt[xt],ht=i.get(Qt);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),ut(n.TEXTURE_2D,Qt),pt(k.__webglFramebuffer,E,Qt,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,0),m(Qt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,J.__webglTexture),ut(xt,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)pt(k.__webglFramebuffer[Et],E,S,n.COLOR_ATTACHMENT0,xt,Et);else pt(k.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,xt,0);m(S)&&d(xt),e.unbindTexture()}E.depthBuffer&&yt(E)}function Y(E){let S=E.textures;for(let k=0,J=S.length;k<J;k++){let rt=S[k];if(m(rt)){let Q=M(E),Nt=i.get(rt).__webglTexture;e.bindTexture(Q,Nt),d(Q),e.unbindTexture()}}}let at=[],R=[];function zt(E){if(E.samples>0){if(At(E)===!1){let S=E.textures,k=E.width,J=E.height,rt=n.COLOR_BUFFER_BIT,Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(E),xt=S.length>1;if(xt)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Et]);let Qt=i.get(S[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,rt,n.NEAREST),l===!0&&(at.length=0,R.length=0,at.push(n.COLOR_ATTACHMENT0+Et),E.depthBuffer&&E.resolveDepthBuffer===!1&&(at.push(Q),R.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Et]);let Qt=i.get(S[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function lt(E){return Math.min(s.maxSamples,E.samples)}function At(E){let S=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function Ht(E,S){let k=E.colorSpace,J=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Ir&&k!==Zi&&(ee.getTransfer(k)===ce?(J!==qn||rt!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=U,this.rebindTextures=ct,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=At}function GM(n,t){function e(i,s=Zi){let r,a=ee.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===Wu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jp)return n.BYTE;if(i===Kp)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===Gu)return n.INT;if(i===Os)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===vn)return n.HALF_FLOAT;if(i===jp)return n.ALPHA;if(i===tm)return n.RGB;if(i===qn)return n.RGBA;if(i===em)return n.LUMINANCE;if(i===nm)return n.LUMINANCE_ALPHA;if(i===_r)return n.DEPTH_COMPONENT;if(i===Tr)return n.DEPTH_STENCIL;if(i===qu)return n.RED;if(i===Yu)return n.RED_INTEGER;if(i===im)return n.RG;if(i===Zu)return n.RG_INTEGER;if(i===$u)return n.RGBA_INTEGER;if(i===Fo||i===Oo||i===Bo||i===zo)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bh||i===wh||i===Eh||i===Th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ah||i===Ch||i===Rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ah||i===Ch)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ih||i===Ph||i===Lh||i===Dh||i===Uh||i===Nh||i===Fh||i===Oh||i===Bh||i===zh||i===kh||i===Hh||i===Vh||i===Gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ih)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ph)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gh)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===Wh||i===Xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ko)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sm||i===qh||i===Yh||i===Zh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var hu=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ri=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},WM={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(WM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qM=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ee({vertexShader:XM,fragmentShader:qM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=new uu,m=e.getContextAttributes(),d=null,M=null,_=[],v=[],I=new ot,A=null,C=new $e;C.viewport=new Se;let P=new $e;P.viewport=new Se;let b=[C,P],y=new hu,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=_[N];return K===void 0&&(K=new _a,_[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=_[N];return K===void 0&&(K=new _a,_[N]=K),K.getGripSpace()},this.getHand=function(N){let K=_[N];return K===void 0&&(K=new _a,_[N]=K),K.getHandSpace()};function z(N){let K=v.indexOf(N.inputSource);if(K===-1)return;let pt=_[K];pt!==void 0&&(pt.update(N.inputSource,N.frame,c||a),pt.dispatchEvent({type:N.type,data:N.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let N=0;N<_.length;N++){let K=v[N];K!==null&&(v[N]=null,_[N].disconnect(K))}D=null,W=null,x.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,M=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ze(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,pt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?Tr:_r,pt=m.stencil?Er:Os);let Ct={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ze(f.textureWidth,f.textureHeight,{format:qn,type:Li,depthTexture:new jo(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(N){for(let K=0;K<N.removed.length;K++){let pt=N.removed[K],st=v.indexOf(pt);st>=0&&(v[st]=null,_[st].disconnect(pt))}for(let K=0;K<N.added.length;K++){let pt=N.added[K],st=v.indexOf(pt);if(st===-1){for(let yt=0;yt<_.length;yt++)if(yt>=v.length){v.push(pt),st=yt;break}else if(v[yt]===null){v[yt]=pt,st=yt;break}if(st===-1)break}let Ct=_[st];Ct&&Ct.connect(pt)}}let q=new L,it=new L;function U(N,K,pt){q.setFromMatrixPosition(K.matrixWorld),it.setFromMatrixPosition(pt.matrixWorld);let st=q.distanceTo(it),Ct=K.projectionMatrix.elements,yt=pt.projectionMatrix.elements,ct=Ct[14]/(Ct[10]-1),Rt=Ct[14]/(Ct[10]+1),Y=(Ct[9]+1)/Ct[5],at=(Ct[9]-1)/Ct[5],R=(Ct[8]-1)/Ct[0],zt=(yt[8]+1)/yt[0],lt=ct*R,At=ct*zt,dt=st/(-R+zt),Ht=dt*-R;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Ht),N.translateZ(dt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Ct[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let wt=ct+dt,E=Rt+dt,S=lt-Ht,k=At+(st-Ht),J=Y*Rt/E*wt,rt=at*Rt/E*wt;N.projectionMatrix.makePerspective(S,k,J,rt,wt,E),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function H(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let K=N.near,pt=N.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),y.near=P.near=C.near=K,y.far=P.far=C.far=pt,(D!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,W=y.far),C.layers.mask=N.layers.mask|2,P.layers.mask=N.layers.mask|4,y.layers.mask=C.layers.mask|P.layers.mask;let st=N.parent,Ct=y.cameras;H(y,st);for(let yt=0;yt<Ct.length;yt++)H(Ct[yt],st);Ct.length===2?U(y,C,P):y.projectionMatrix.copy(C.projectionMatrix),$(N,y,st)};function $(N,K,pt){pt===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(pt.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Jh*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let et=null;function ut(N,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let st=!1;pt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let yt=0;yt<pt.length;yt++){let ct=pt[yt],Rt=null;if(p!==null)Rt=p.getViewport(ct);else{let at=u.getViewSubImage(f,ct);Rt=at.viewport,yt===0&&(t.setRenderTargetTextures(M,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(M))}let Y=b[yt];Y===void 0&&(Y=new $e,Y.layers.enable(yt),Y.viewport=new Se,b[yt]=Y),Y.matrix.fromArray(ct.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ct.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),yt===0&&(y.matrix.copy(Y.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Y)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let yt=u.getDepthInformation(pt[0]);yt&&yt.isValid&&yt.texture&&x.init(t,yt,s.renderState)}}for(let pt=0;pt<_.length;pt++){let st=v[pt],Ct=_[pt];st!==null&&Ct!==void 0&&Ct.update(st,K,c||a)}et&&et(N,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ut=new hm;Ut.setAnimationLoop(ut),this.setAnimationLoop=function(N){et=N},this.dispose=function(){}}},Is=new Cn,YM=new fe;function ZM(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,cm(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,Is.copy(v),Is.x*=-1,Is.y*=-1,Is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),m.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(Is)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $M(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let v=_.program;i.uniformBlockBinding(M,v)}function c(M,_){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));let I=_.program;i.updateUBOMapping(M,I);let A=t.render.frame;r[M.id]!==A&&(f(M),r[M.id]=A)}function h(M){let _=u();M.__bindingPointIndex=_;let v=n.createBuffer(),I=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=s[M.id],v=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,C=v.length;A<C;A++){let P=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,y=P.length;b<y;b++){let D=P[b];if(p(D,A,b,I)===!0){let W=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],X=0;for(let j=0;j<z.length;j++){let q=z[j],it=x(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,W+X,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,X),X+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,_,v,I){let A=M.value,C=_+"_"+v;if(I[C]===void 0)return typeof A=="number"||typeof A=="boolean"?I[C]=A:I[C]=A.clone(),!0;{let P=I[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return I[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(M){let _=M.uniforms,v=0,I=16;for(let C=0,P=_.length;C<P;C++){let b=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,D=b.length;y<D;y++){let W=b[y],z=Array.isArray(W.value)?W.value:[W.value];for(let X=0,j=z.length;X<j;X++){let q=z[X],it=x(q),U=v%I,H=U%it.boundary,$=U+H;v+=H,$!==0&&I-$<it.storage&&(v+=I-$),W.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=it.storage}}}let A=v%I;return A>0&&(v+=I-A),M.__size=v,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var tl=class{constructor(t={}){let{canvas:e=tx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=Ji,this.toneMappingExposure=1;let v=this,I=!1,A=0,C=0,P=null,b=-1,y=null,D=new Se,W=new Se,z=null,X=new Dt(0),j=0,q=e.width,it=e.height,U=1,H=null,$=null,et=new Se(0,0,q,it),ut=new Se(0,0,q,it),Ut=!1,N=new Ea,K=!1,pt=!1,st=new fe,Ct=new fe,yt=new L,ct=new Se,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function at(){return P===null?U:1}let R=i;function zt(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),R===null){let O="webgl2";if(R=zt(O,w),R===null)throw zt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let lt,At,dt,Ht,wt,E,S,k,J,rt,Q,Nt,xt,Et,Qt,ht,It,Vt,Gt,Pt,ne,Jt,me,F;function _t(){lt=new uy(R),lt.init(),Jt=new GM(R,lt),At=new ry(R,lt,t,Jt),dt=new kM(R,lt),At.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),Ht=new py(R),wt=new AM,E=new VM(R,lt,dt,wt,At,Jt,Ht),S=new oy(v),k=new hy(v),J=new Mx(R),me=new iy(R,J),rt=new fy(R,J,Ht,me),Q=new gy(R,rt,J,Ht),Gt=new my(R,At,E),ht=new ay(wt),Nt=new TM(v,S,k,lt,At,me,ht),xt=new ZM(v,wt),Et=new RM,Qt=new NM(lt),Vt=new ny(v,S,k,dt,Q,p,l),It=new BM(v,Q,At),F=new $M(R,Ht,At,dt),Pt=new sy(R,lt,Ht),ne=new dy(R,lt,Ht),Ht.programs=Nt.programs,v.capabilities=At,v.extensions=lt,v.properties=wt,v.renderLists=Et,v.shadowMap=It,v.state=dt,v.info=Ht}_t();let Z=new fu(v,R);this.xr=Z,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(w){w!==void 0&&(U=w,this.setSize(q,it,!1))},this.getSize=function(w){return w.set(q,it)},this.setSize=function(w,O,V=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,it=O,e.width=Math.floor(w*U),e.height=Math.floor(O*U),V===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(q*U,it*U).floor()},this.setDrawingBufferSize=function(w,O,V){q=w,it=O,U=V,e.width=Math.floor(w*V),e.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,O,V,G){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,O,V,G),dt.viewport(D.copy(et).multiplyScalar(U).round())},this.getScissor=function(w){return w.copy(ut)},this.setScissor=function(w,O,V,G){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,O,V,G),dt.scissor(W.copy(ut).multiplyScalar(U).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(w){dt.setScissorTest(Ut=w)},this.setOpaqueSort=function(w){H=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(w=!0,O=!0,V=!0){let G=0;if(w){let B=!1;if(P!==null){let ft=P.texture.format;B=ft===$u||ft===Zu||ft===Yu}if(B){let ft=P.texture.type,St=ft===Li||ft===Os||ft===wa||ft===Er||ft===Wu||ft===Xu,Ft=Vt.getClearColor(),Ot=Vt.getClearAlpha(),Wt=Ft.r,Zt=Ft.g,Bt=Ft.b;St?(g[0]=Wt,g[1]=Zt,g[2]=Bt,g[3]=Ot,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Wt,x[1]=Zt,x[2]=Bt,x[3]=Ot,R.clearBufferiv(R.COLOR,0,x))}else G|=R.COLOR_BUFFER_BIT}O&&(G|=R.DEPTH_BUFFER_BIT),V&&(G|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Et.dispose(),Qt.dispose(),wt.dispose(),S.dispose(),k.dispose(),Q.dispose(),me.dispose(),F.dispose(),Nt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Rd),Z.removeEventListener("sessionend",Id),ws.stop()};function tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Ht.autoReset,O=It.enabled,V=It.autoUpdate,G=It.needsUpdate,B=It.type;_t(),Ht.autoReset=w,It.enabled=O,It.autoUpdate=V,It.needsUpdate=G,It.type=B}function Mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let O=w.target;O.removeEventListener("dispose",Yt),Re(O)}function Re(w){He(w),wt.remove(w)}function He(w){let O=wt.get(w).programs;O!==void 0&&(O.forEach(function(V){Nt.releaseProgram(V)}),w.isShaderMaterial&&Nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,V,G,B,ft){O===null&&(O=Rt);let St=B.isMesh&&B.matrixWorld.determinant()<0,Ft=g0(w,O,V,G,B);dt.setMaterial(G,St);let Ot=V.index,Wt=1;if(G.wireframe===!0){if(Ot=rt.getWireframeAttribute(V),Ot===void 0)return;Wt=2}let Zt=V.drawRange,Bt=V.attributes.position,ie=Zt.start*Wt,ge=(Zt.start+Zt.count)*Wt;ft!==null&&(ie=Math.max(ie,ft.start*Wt),ge=Math.min(ge,(ft.start+ft.count)*Wt)),Ot!==null?(ie=Math.max(ie,0),ge=Math.min(ge,Ot.count)):Bt!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,Bt.count));let ye=ge-ie;if(ye<0||ye===1/0)return;me.setup(B,G,Ft,V,Ot);let en,oe=Pt;if(Ot!==null&&(en=J.get(Ot),oe=ne,oe.setIndex(en)),B.isMesh)G.wireframe===!0?(dt.setLineWidth(G.wireframeLinewidth*at()),oe.setMode(R.LINES)):oe.setMode(R.TRIANGLES);else if(B.isLine){let kt=G.linewidth;kt===void 0&&(kt=1),dt.setLineWidth(kt*at()),B.isLineSegments?oe.setMode(R.LINES):B.isLineLoop?oe.setMode(R.LINE_LOOP):oe.setMode(R.LINE_STRIP)}else B.isPoints?oe.setMode(R.POINTS):B.isSprite&&oe.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)oe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))oe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let kt=B._multiDrawStarts,yi=B._multiDrawCounts,le=B._multiDrawCount,Vn=Ot?J.get(Ot).bytesPerElement:1,er=wt.get(G).currentProgram.getUniforms();for(let un=0;un<le;un++)er.setValue(R,"_gl_DrawID",un),oe.render(kt[un]/Vn,yi[un])}else if(B.isInstancedMesh)oe.renderInstances(ie,ye,B.count);else if(V.isInstancedBufferGeometry){let kt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yi=Math.min(V.instanceCount,kt);oe.renderInstances(ie,ye,yi)}else oe.render(ie,ye)};function ue(w,O,V){w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,ao(w,O,V),w.side=Ki,w.needsUpdate=!0,ao(w,O,V),w.side=pn):ao(w,O,V)}this.compile=function(w,O,V=null){V===null&&(V=w),d=Qt.get(V),d.init(O),_.push(d),V.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),w!==V&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let G=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ft=B.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){let Ft=ft[St];ue(Ft,V,B),G.add(Ft)}else ue(ft,V,B),G.add(ft)}),_.pop(),d=null,G},this.compileAsync=function(w,O,V=null){let G=this.compile(w,O,V);return new Promise(B=>{function ft(){if(G.forEach(function(St){wt.get(St).currentProgram.isReady()&&G.delete(St)}),G.size===0){B(w);return}setTimeout(ft,10)}lt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Hn=null;function _i(w){Hn&&Hn(w)}function Rd(){ws.stop()}function Id(){ws.start()}let ws=new hm;ws.setAnimationLoop(_i),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(w){Hn=w,Z.setAnimationLoop(w),w===null?ws.stop():ws.start()},Z.addEventListener("sessionstart",Rd),Z.addEventListener("sessionend",Id),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,P),d=Qt.get(w,_.length),d.init(O),_.push(d),Ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),N.setFromProjectionMatrix(Ct),pt=this.localClippingEnabled,K=ht.init(this.clippingPlanes,pt),m=Et.get(w,M.length),m.init(),M.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&Ic(ft,O,-1/0,v.sortObjects)}Ic(w,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(H,$),Y=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Y&&Vt.addToRenderList(m,w),this.info.render.frame++,K===!0&&ht.beginShadows();let V=d.state.shadowsArray;It.render(V,w,O),K===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,B=m.transmissive;if(d.setupLights(),O.isArrayCamera){let ft=O.cameras;if(B.length>0)for(let St=0,Ft=ft.length;St<Ft;St++){let Ot=ft[St];Ld(G,B,w,Ot)}Y&&Vt.render(w);for(let St=0,Ft=ft.length;St<Ft;St++){let Ot=ft[St];Pd(m,w,Ot,Ot.viewport)}}else B.length>0&&Ld(G,B,w,O),Y&&Vt.render(w),Pd(m,w,O);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(v,w,O),me.resetDefaultState(),b=-1,y=null,_.pop(),_.length>0?(d=_[_.length-1],K===!0&&ht.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ic(w,O,V,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||N.intersectsSprite(w)){G&&ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);let St=Q.update(w),Ft=w.material;Ft.visible&&m.push(w,St,Ft,V,ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||N.intersectsObject(w))){let St=Q.update(w),Ft=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ct.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ct.copy(St.boundingSphere.center)),ct.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ft)){let Ot=St.groups;for(let Wt=0,Zt=Ot.length;Wt<Zt;Wt++){let Bt=Ot[Wt],ie=Ft[Bt.materialIndex];ie&&ie.visible&&m.push(w,St,ie,V,ct.z,Bt)}}else Ft.visible&&m.push(w,St,Ft,V,ct.z,null)}}let ft=w.children;for(let St=0,Ft=ft.length;St<Ft;St++)Ic(ft[St],O,V,G)}function Pd(w,O,V,G){let B=w.opaque,ft=w.transmissive,St=w.transparent;d.setupLightsView(V),K===!0&&ht.setGlobalState(v.clippingPlanes,V),G&&dt.viewport(D.copy(G)),B.length>0&&ro(B,O,V),ft.length>0&&ro(ft,O,V),St.length>0&&ro(St,O,V),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Ld(w,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new ze(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?vn:Li,minFilter:Fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ft=d.state.transmissionRenderTarget[G.id],St=G.viewport||D;ft.setSize(St.z,St.w);let Ft=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(X),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),Y&&Vt.render(V);let Ot=v.toneMapping;v.toneMapping=Ji;let Wt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),K===!0&&ht.setGlobalState(v.clippingPlanes,G),ro(w,V,G),E.updateMultisampleRenderTarget(ft),E.updateRenderTargetMipmap(ft),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Bt=0,ie=O.length;Bt<ie;Bt++){let ge=O[Bt],ye=ge.object,en=ge.geometry,oe=ge.material,kt=ge.group;if(oe.side===pn&&ye.layers.test(G.layers)){let yi=oe.side;oe.side=Xe,oe.needsUpdate=!0,Dd(ye,V,G,en,oe,kt),oe.side=yi,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(E.updateMultisampleRenderTarget(ft),E.updateRenderTargetMipmap(ft))}v.setRenderTarget(Ft),v.setClearColor(X,j),Wt!==void 0&&(G.viewport=Wt),v.toneMapping=Ot}function ro(w,O,V){let G=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ft=w.length;B<ft;B++){let St=w[B],Ft=St.object,Ot=St.geometry,Wt=G===null?St.material:G,Zt=St.group;Ft.layers.test(V.layers)&&Dd(Ft,O,V,Ot,Wt,Zt)}}function Dd(w,O,V,G,B,ft){w.onBeforeRender(v,O,V,G,B,ft),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,O,V,G,w,ft),B.transparent===!0&&B.side===pn&&B.forceSinglePass===!1?(B.side=Xe,B.needsUpdate=!0,v.renderBufferDirect(V,O,G,B,w,ft),B.side=Ki,B.needsUpdate=!0,v.renderBufferDirect(V,O,G,B,w,ft),B.side=pn):v.renderBufferDirect(V,O,G,B,w,ft),w.onAfterRender(v,O,V,G,B,ft)}function ao(w,O,V){O.isScene!==!0&&(O=Rt);let G=wt.get(w),B=d.state.lights,ft=d.state.shadowsArray,St=B.state.version,Ft=Nt.getParameters(w,B.state,ft,O,V),Ot=Nt.getProgramCacheKey(Ft),Wt=G.programs;G.environment=w.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(w.isMeshStandardMaterial?k:S).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",Yt),Wt=new Map,G.programs=Wt);let Zt=Wt.get(Ot);if(Zt!==void 0){if(G.currentProgram===Zt&&G.lightsStateVersion===St)return Nd(w,Ft),Zt}else Ft.uniforms=Nt.getUniforms(w),w.onBeforeCompile(Ft,v),Zt=Nt.acquireProgram(Ft,Ot),Wt.set(Ot,Zt),G.uniforms=Ft.uniforms;let Bt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=ht.uniform),Nd(w,Ft),G.needsLights=v0(w),G.lightsStateVersion=St,G.needsLights&&(Bt.ambientLightColor.value=B.state.ambient,Bt.lightProbe.value=B.state.probe,Bt.directionalLights.value=B.state.directional,Bt.directionalLightShadows.value=B.state.directionalShadow,Bt.spotLights.value=B.state.spot,Bt.spotLightShadows.value=B.state.spotShadow,Bt.rectAreaLights.value=B.state.rectArea,Bt.ltc_1.value=B.state.rectAreaLTC1,Bt.ltc_2.value=B.state.rectAreaLTC2,Bt.pointLights.value=B.state.point,Bt.pointLightShadows.value=B.state.pointShadow,Bt.hemisphereLights.value=B.state.hemi,Bt.directionalShadowMap.value=B.state.directionalShadowMap,Bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Bt.spotShadowMap.value=B.state.spotShadowMap,Bt.spotLightMatrix.value=B.state.spotLightMatrix,Bt.spotLightMap.value=B.state.spotLightMap,Bt.pointShadowMap.value=B.state.pointShadowMap,Bt.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Zt,G.uniformsList=null,Zt}function Ud(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Mr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Nd(w,O){let V=wt.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function g0(w,O,V,G,B){O.isScene!==!0&&(O=Rt),E.resetTextureUnits();let ft=O.fog,St=G.isMeshStandardMaterial?O.environment:null,Ft=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ir,Ot=(G.isMeshStandardMaterial?k:S).get(G.envMap||St),Wt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Zt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Bt=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,ge=!!V.morphAttributes.color,ye=Ji;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ye=v.toneMapping);let en=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=en!==void 0?en.length:0,kt=wt.get(G),yi=d.state.lights;if(K===!0&&(pt===!0||w!==y)){let wn=w===y&&G.id===b;ht.setState(G,w,wn)}let le=!1;G.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==yi.state.version||kt.outputColorSpace!==Ft||B.isBatchedMesh&&kt.batching===!1||!B.isBatchedMesh&&kt.batching===!0||B.isBatchedMesh&&kt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&kt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&kt.instancing===!1||!B.isInstancedMesh&&kt.instancing===!0||B.isSkinnedMesh&&kt.skinning===!1||!B.isSkinnedMesh&&kt.skinning===!0||B.isInstancedMesh&&kt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&kt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&kt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&kt.instancingMorph===!1&&B.morphTexture!==null||kt.envMap!==Ot||G.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==Zt||kt.morphTargets!==Bt||kt.morphNormals!==ie||kt.morphColors!==ge||kt.toneMapping!==ye||kt.morphTargetsCount!==oe)&&(le=!0):(le=!0,kt.__version=G.version);let Vn=kt.currentProgram;le===!0&&(Vn=ao(G,O,B));let er=!1,un=!1,la=!1,Me=Vn.getUniforms(),li=kt.uniforms;if(dt.useProgram(Vn.program)&&(er=!0,un=!0,la=!0),G.id!==b&&(b=G.id,un=!0),er||y!==w){dt.buffers.depth.getReversed()?(st.copy(w.projectionMatrix),nx(st),ix(st),Me.setValue(R,"projectionMatrix",st)):Me.setValue(R,"projectionMatrix",w.projectionMatrix),Me.setValue(R,"viewMatrix",w.matrixWorldInverse);let ki=Me.map.cameraPosition;ki!==void 0&&ki.setValue(R,yt.setFromMatrixPosition(w.matrixWorld)),At.logarithmicDepthBuffer&&Me.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Me.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,un=!0,la=!0)}if(B.isSkinnedMesh){Me.setOptional(R,B,"bindMatrix"),Me.setOptional(R,B,"bindMatrixInverse");let wn=B.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Me.setValue(R,"boneTexture",wn.boneTexture,E))}B.isBatchedMesh&&(Me.setOptional(R,B,"batchingTexture"),Me.setValue(R,"batchingTexture",B._matricesTexture,E),Me.setOptional(R,B,"batchingIdTexture"),Me.setValue(R,"batchingIdTexture",B._indirectTexture,E),Me.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&Me.setValue(R,"batchingColorTexture",B._colorsTexture,E));let ca=V.morphAttributes;if((ca.position!==void 0||ca.normal!==void 0||ca.color!==void 0)&&Gt.update(B,V,Vn),(un||kt.receiveShadow!==B.receiveShadow)&&(kt.receiveShadow=B.receiveShadow,Me.setValue(R,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(li.envMap.value=Ot,li.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(li.envMapIntensity.value=O.environmentIntensity),un&&(Me.setValue(R,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&x0(li,la),ft&&G.fog===!0&&xt.refreshFogUniforms(li,ft),xt.refreshMaterialUniforms(li,G,U,it,d.state.transmissionRenderTarget[w.id]),Mr.upload(R,Ud(kt),li,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Mr.upload(R,Ud(kt),li,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Me.setValue(R,"center",B.center),Me.setValue(R,"modelViewMatrix",B.modelViewMatrix),Me.setValue(R,"normalMatrix",B.normalMatrix),Me.setValue(R,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let wn=G.uniformsGroups;for(let ki=0,Hi=wn.length;ki<Hi;ki++){let Fd=wn[ki];F.update(Fd,Vn),F.bind(Fd,Vn)}}return Vn}function x0(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function v0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,O,V){wt.get(w.texture).__webglTexture=O,wt.get(w.depthTexture).__webglTexture=V;let G=wt.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){let V=wt.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,V=0){P=w,A=O,C=V;let G=!0,B=null,ft=!1,St=!1;if(w){let Ot=wt.get(w);if(Ot.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(R.FRAMEBUFFER,null),G=!1;else if(Ot.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Ot.__hasExternalTextures)E.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&wt.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Wt=w.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(St=!0);let Zt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?B=Zt[O][V]:B=Zt[O],ft=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?B=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Zt)?B=Zt[V]:B=Zt,D.copy(w.viewport),W.copy(w.scissor),z=w.scissorTest}else D.copy(et).multiplyScalar(U).floor(),W.copy(ut).multiplyScalar(U).floor(),z=Ut;if(dt.bindFramebuffer(R.FRAMEBUFFER,B)&&G&&dt.drawBuffers(w,B),dt.viewport(D),dt.scissor(W),dt.setScissorTest(z),ft){let Ot=wt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ot.__webglTexture,V)}else if(St){let Ot=wt.get(w.texture),Wt=O||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ot.__webglTexture,V||0,Wt)}b=-1},this.readRenderTargetPixels=function(w,O,V,G,B,ft,St){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Ft=Ft[St]),Ft){dt.bindFramebuffer(R.FRAMEBUFFER,Ft);try{let Ot=w.texture,Wt=Ot.format,Zt=Ot.type;if(!At.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&V>=0&&V<=w.height-B&&R.readPixels(O,V,G,B,Jt.convert(Wt),Jt.convert(Zt),ft)}finally{let Ot=P!==null?wt.get(P).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,O,V,G,B,ft,St){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Ft=Ft[St]),Ft){let Ot=w.texture,Wt=Ot.format,Zt=Ot.type;if(!At.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-G&&V>=0&&V<=w.height-B){dt.bindFramebuffer(R.FRAMEBUFFER,Ft);let Bt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Bt),R.bufferData(R.PIXEL_PACK_BUFFER,ft.byteLength,R.STREAM_READ),R.readPixels(O,V,G,B,Jt.convert(Wt),Jt.convert(Zt),0);let ie=P!==null?wt.get(P).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,ie);let ge=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ex(R,ge,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Bt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ft),R.deleteBuffer(Bt),R.deleteSync(ge),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,V=0){w.isTexture!==!0&&(xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);let G=Math.pow(2,-V),B=Math.floor(w.image.width*G),ft=Math.floor(w.image.height*G),St=O!==null?O.x:0,Ft=O!==null?O.y:0;E.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,St,Ft,B,ft),dt.unbindTexture()},this.copyTextureToTexture=function(w,O,V=null,G=null,B=0){w.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],O=arguments[2],B=arguments[3]||0,V=null);let ft,St,Ft,Ot,Wt,Zt,Bt,ie,ge,ye=w.isCompressedTexture?w.mipmaps[B]:w.image;V!==null?(ft=V.max.x-V.min.x,St=V.max.y-V.min.y,Ft=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,Wt=V.min.y,Zt=V.isBox3?V.min.z:0):(ft=ye.width,St=ye.height,Ft=ye.depth||1,Ot=0,Wt=0,Zt=0),G!==null?(Bt=G.x,ie=G.y,ge=G.z):(Bt=0,ie=0,ge=0);let en=Jt.convert(O.format),oe=Jt.convert(O.type),kt;O.isData3DTexture?(E.setTexture3D(O,0),kt=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),kt=R.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),kt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let yi=R.getParameter(R.UNPACK_ROW_LENGTH),le=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Vn=R.getParameter(R.UNPACK_SKIP_PIXELS),er=R.getParameter(R.UNPACK_SKIP_ROWS),un=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ye.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ye.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ot),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Zt);let la=w.isDataArrayTexture||w.isData3DTexture,Me=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let li=wt.get(w),ca=wt.get(O),wn=wt.get(li.__renderTarget),ki=wt.get(ca.__renderTarget);dt.bindFramebuffer(R.READ_FRAMEBUFFER,wn.__webglFramebuffer),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Hi=0;Hi<Ft;Hi++)la&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,B,Zt+Hi),w.isDepthTexture?(Me&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.get(O).__webglTexture,B,ge+Hi),R.blitFramebuffer(Ot,Wt,ft,St,Bt,ie,ft,St,R.DEPTH_BUFFER_BIT,R.NEAREST)):Me?R.copyTexSubImage3D(kt,B,Bt,ie,ge+Hi,Ot,Wt,ft,St):R.copyTexSubImage2D(kt,B,Bt,ie,ge+Hi,Ot,Wt,ft,St);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Me?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(kt,B,Bt,ie,ge,ft,St,Ft,en,oe,ye.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(kt,B,Bt,ie,ge,ft,St,Ft,en,ye.data):R.texSubImage3D(kt,B,Bt,ie,ge,ft,St,Ft,en,oe,ye):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,B,Bt,ie,ft,St,en,oe,ye.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,B,Bt,ie,ye.width,ye.height,en,ye.data):R.texSubImage2D(R.TEXTURE_2D,B,Bt,ie,ft,St,en,oe,ye);R.pixelStorei(R.UNPACK_ROW_LENGTH,yi),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,le),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Vn),R.pixelStorei(R.UNPACK_SKIP_ROWS,er),R.pixelStorei(R.UNPACK_SKIP_IMAGES,un),B===0&&O.generateMipmaps&&R.generateMipmap(kt),dt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,V=null,G=null,B=0){return w.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,w=arguments[2],O=arguments[3],B=arguments[4]||0),xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,V,G,B)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,dt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}},el=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nl=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var du=class extends sn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=mn,h=mn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var il=class extends se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new fe,Fp=new fe,Ro=[],Op=new Di,JM=new fe,ma=new xe,ga=new ji,gn=class extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,JM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),Op.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Op)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),ga.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),t.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Fp.multiplyMatrices(i,gr),ma.matrixWorld=Fp,ma.raycast(t,Ro);for(let a=0,o=Ro.length;a<o;a++){let l=Ro[a];l.instanceId=r,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new du(new Float32Array(s*this.count),s,this.count,qu,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pu=class extends ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bp=new fe,mu=new qo,Io=new ji,Po=new L,Bs=class extends Ne{constructor(t=new ve,e=new pu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;Bp.copy(s).invert(),mu.copy(t.ray).applyMatrix4(Bp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Po.fromBufferAttribute(u,m),zp(Po,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Po.fromBufferAttribute(u,g),zp(Po,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zp(n,t,e,i,s,r,a){let o=mu.distanceSqToPoint(n);if(o<e){let l=new L;mu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var zs=class extends sn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],a=[],o=new L,l=new fe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(We(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(We(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ta=class extends In{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gu=class extends Ta{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ku(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Lo=new L,oh=new Ku,lh=new Ku,ch=new Ku,xu=class extends In{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lo.subVectors(s[0],s[1]).add(s[0]),c=Lo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),oh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),lh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),ch.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),lh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ch.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(oh.calc(l),lh.calc(l),ch.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function KM(n,t){let e=1-n;return e*e*t}function QM(n,t){return 2*(1-n)*n*t}function jM(n,t){return n*n*t}function ya(n,t,e,i){return KM(n,t)+QM(n,e)+jM(n,i)}function t1(n,t){let e=1-n;return e*e*e*t}function e1(n,t){let e=1-n;return 3*e*e*n*t}function n1(n,t){return 3*(1-n)*n*n*t}function i1(n,t){return n*n*n*t}function Ma(n,t,e,i,s){return t1(n,t)+e1(n,e)+n1(n,i)+i1(n,s)}var sl=class extends In{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ma(t,s.x,r.x,a.x,o.x),Ma(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vu=class extends In{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ma(t,s.x,r.x,a.x,o.x),Ma(t,s.y,r.y,a.y,o.y),Ma(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends In{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_u=class extends In{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends In{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ya(t,s.x,r.x,a.x),ya(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yu=class extends In{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ya(t,s.x,r.x,a.x),ya(t,s.y,r.y,a.y),ya(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(kp(o,l.x,c.x,h.x,u.x),kp(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Mu=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:xu,CubicBezierCurve:sl,CubicBezierCurve3:vu,EllipseCurve:Ta,LineCurve:rl,LineCurve3:_u,QuadraticBezierCurve:al,QuadraticBezierCurve3:yu,SplineCurve:ol}),Su=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Mu[s.type]().fromJSON(s))}return this}},ll=class extends Su{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new rl(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new al(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new sl(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ol(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ta(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ke=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=i/2,d=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function M(){let v=new L,I=new L,A=0,C=(e-t)/i;for(let P=0;P<=r;P++){let b=[],y=P/r,D=y*(e-t)+t;for(let W=0;W<=s;W++){let z=W/s,X=z*l+o,j=Math.sin(X),q=Math.cos(X);I.x=D*j,I.y=-y*i+m,I.z=D*q,u.push(I.x,I.y,I.z),v.set(j,C,q).normalize(),f.push(v.x,v.y,v.z),p.push(z,1-y),b.push(g++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let y=x[b][P],D=x[b+1][P],W=x[b+1][P+1],z=x[b][P+1];(t>0||b!==0)&&(h.push(y,D,z),A+=3),(e>0||b!==r-1)&&(h.push(D,W,z),A+=3)}c.addGroup(d,A,0),d+=A}function _(v){let I=g,A=new ot,C=new L,P=0,b=v===!0?t:e,y=v===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let D=g;for(let W=0;W<=s;W++){let X=W/s*l+o,j=Math.cos(X),q=Math.sin(X);C.x=b*q,C.y=m*y,C.z=b*j,u.push(C.x,C.y,C.z),f.push(0,y,0),A.x=j*.5+.5,A.y=q*.5*y+.5,p.push(A.x,A.y),g++}for(let W=0;W<s;W++){let z=I+W,X=D+W;v===!0?h.push(X,X+1,z):h.push(X+1,X,z),P+=3}c.addGroup(d,P,v===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class n extends Ke{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cl=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new L,v=new L,I=new L;for(let A=0;A<e.length;A+=3)p(e[A+0],_),p(e[A+1],v),p(e[A+2],I),l(_,v,I,M)}function l(M,_,v,I){let A=I+1,C=[];for(let P=0;P<=A;P++){C[P]=[];let b=M.clone().lerp(v,P/A),y=_.clone().lerp(v,P/A),D=A-P;for(let W=0;W<=D;W++)W===0&&P===A?C[P][W]=b:C[P][W]=b.clone().lerp(y,W/D)}for(let P=0;P<A;P++)for(let b=0;b<2*(A-P)-1;b++){let y=Math.floor(b/2);b%2===0?(f(C[P][y+1]),f(C[P+1][y]),f(C[P][y])):(f(C[P][y+1]),f(C[P+1][y+1]),f(C[P+1][y]))}}function c(M){let _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let M=new L;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let v=m(M)/2/Math.PI+.5,I=d(M)/Math.PI+.5;a.push(v,1-I)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){let _=a[M+0],v=a[M+2],I=a[M+4],A=Math.max(_,v,I),C=Math.min(_,v,I);A>.9&&C<.1&&(_<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),I<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,_){let v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let M=new L,_=new L,v=new L,I=new L,A=new ot,C=new ot,P=new ot;for(let b=0,y=0;b<r.length;b+=9,y+=6){M.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),A.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),I.copy(M).add(_).add(v).divideScalar(3);let D=m(I);x(A,y+0,M,D),x(C,y+2,_,D),x(P,y+4,v,D)}}function x(M,_,v,I){I<0&&M.x===1&&(a[_]=M.x-1),v.x===0&&v.z===0&&(a[_]=I/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ca=class extends ll{constructor(t){super(t),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ll().fromJSON(s))}return this}},s1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=mm(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,p;if(i&&(r=c1(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ra(r,a,e,o,l,p,0),a}};function mm(n,t,e,i,s){let r,a;if(s===y1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Hp(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Hp(r,n[r],n[r+1],a);return a&&Sl(a,a.next)&&(Pa(a),a=a.next),a}function ks(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Sl(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ra(n,t,e,i,s,r,a){if(!n)return;!a&&r&&p1(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?a1(n,i,s,r):r1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Pa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=o1(ks(n),t,e),Ra(n,t,e,i,s,r,2)):a===2&&l1(n,t,e,i,s,r):Ra(ks(n),t,e,i,s,r,1);break}}}function r1(n){let t=n.prev,e=n,i=n.next;if(Ae(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&vr(s,o,r,l,a,c,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function a1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ae(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=bu(p,g,t,e,i),M=bu(x,m,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=d&&v&&v.z<=M;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&vr(o,h,l,u,c,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&vr(o,h,l,u,c,f,v.x,v.y)&&Ae(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&vr(o,h,l,u,c,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&vr(o,h,l,u,c,f,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function o1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Sl(s,r)&&gm(s,i,i.next,r)&&Ia(s,r)&&Ia(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Pa(i),Pa(i.next),i=n=r),i=i.next}while(i!==n);return ks(i)}function l1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&x1(a,o)){let l=xm(a,o);a=ks(a,a.next),l=ks(l,l.next),Ra(a,t,e,i,s,r,0),Ra(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function c1(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=mm(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(g1(c));for(s.sort(h1),r=0;r<s.length;r++)e=u1(s[r],e);return e}function h1(n,t){return n.x-t.x}function u1(n,t){let e=f1(n,t);if(!e)return t;let i=xm(e,n);return ks(i,i.next),ks(e,e.next)}function f1(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&vr(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Ia(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&d1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function d1(n,t){return Ae(n.prev,n,t.prev)<0&&Ae(t.next,n,n.next)<0}function p1(n,t,e,i){let s=n;do s.z===0&&(s.z=bu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,m1(s)}function m1(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function bu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function g1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vr(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function x1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!v1(n,t)&&(Ia(n,t)&&Ia(t,n)&&_1(n,t)&&(Ae(n.prev,n,t.prev)||Ae(n,t.prev,t))||Sl(n,t)&&Ae(n.prev,n,n.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Sl(n,t){return n.x===t.x&&n.y===t.y}function gm(n,t,e,i){let s=Uo(Ae(n,t,e)),r=Uo(Ae(n,t,i)),a=Uo(Ae(e,i,n)),o=Uo(Ae(e,i,t));return!!(s!==r&&a!==o||s===0&&Do(n,e,t)||r===0&&Do(n,i,t)||a===0&&Do(e,n,i)||o===0&&Do(e,t,i))}function Do(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Uo(n){return n>0?1:n<0?-1:0}function v1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ia(n,t){return Ae(n.prev,n,n.next)<0?Ae(n,t,n.next)>=0&&Ae(n,n.prev,t)>=0:Ae(n,t,n.prev)<0||Ae(n,n.next,t)<0}function _1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xm(n,t){let e=new wu(n.i,n.x,n.y),i=new wu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hp(n,t,e,i){let s=new wu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function y1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Sa=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Vp(t),Gp(i,t);let a=t.length;e.forEach(Vp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Gp(i,e[l]);let o=s1.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Gp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var hl=class n extends ve{constructor(t=new Ca([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:M1,_,v=!1,I,A,C,P;d&&(_=d.getSpacedPoints(h),v=!0,f=!1,I=d.computeFrenetFrames(h,!1),A=new L,C=new L,P=new L),f||(m=0,p=0,g=0,x=0);let b=o.extractPoints(c),y=b.shape,D=b.holes;if(!Sa.isClockWise(y)){y=y.reverse();for(let Y=0,at=D.length;Y<at;Y++){let R=D[Y];Sa.isClockWise(R)&&(D[Y]=R.reverse())}}let z=Sa.triangulateShape(y,D),X=y;for(let Y=0,at=D.length;Y<at;Y++){let R=D[Y];y=y.concat(R)}function j(Y,at,R){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(at,R)}let q=y.length,it=z.length;function U(Y,at,R){let zt,lt,At,dt=Y.x-at.x,Ht=Y.y-at.y,wt=R.x-Y.x,E=R.y-Y.y,S=dt*dt+Ht*Ht,k=dt*E-Ht*wt;if(Math.abs(k)>Number.EPSILON){let J=Math.sqrt(S),rt=Math.sqrt(wt*wt+E*E),Q=at.x-Ht/J,Nt=at.y+dt/J,xt=R.x-E/rt,Et=R.y+wt/rt,Qt=((xt-Q)*E-(Et-Nt)*wt)/(dt*E-Ht*wt);zt=Q+dt*Qt-Y.x,lt=Nt+Ht*Qt-Y.y;let ht=zt*zt+lt*lt;if(ht<=2)return new ot(zt,lt);At=Math.sqrt(ht/2)}else{let J=!1;dt>Number.EPSILON?wt>Number.EPSILON&&(J=!0):dt<-Number.EPSILON?wt<-Number.EPSILON&&(J=!0):Math.sign(Ht)===Math.sign(E)&&(J=!0),J?(zt=-Ht,lt=dt,At=Math.sqrt(S)):(zt=dt,lt=Ht,At=Math.sqrt(S/2))}return new ot(zt/At,lt/At)}let H=[];for(let Y=0,at=X.length,R=at-1,zt=Y+1;Y<at;Y++,R++,zt++)R===at&&(R=0),zt===at&&(zt=0),H[Y]=U(X[Y],X[R],X[zt]);let $=[],et,ut=H.concat();for(let Y=0,at=D.length;Y<at;Y++){let R=D[Y];et=[];for(let zt=0,lt=R.length,At=lt-1,dt=zt+1;zt<lt;zt++,At++,dt++)At===lt&&(At=0),dt===lt&&(dt=0),et[zt]=U(R[zt],R[At],R[dt]);$.push(et),ut=ut.concat(et)}for(let Y=0;Y<m;Y++){let at=Y/m,R=p*Math.cos(at*Math.PI/2),zt=g*Math.sin(at*Math.PI/2)+x;for(let lt=0,At=X.length;lt<At;lt++){let dt=j(X[lt],H[lt],zt);st(dt.x,dt.y,-R)}for(let lt=0,At=D.length;lt<At;lt++){let dt=D[lt];et=$[lt];for(let Ht=0,wt=dt.length;Ht<wt;Ht++){let E=j(dt[Ht],et[Ht],zt);st(E.x,E.y,-R)}}}let Ut=g+x;for(let Y=0;Y<q;Y++){let at=f?j(y[Y],ut[Y],Ut):y[Y];v?(C.copy(I.normals[0]).multiplyScalar(at.x),A.copy(I.binormals[0]).multiplyScalar(at.y),P.copy(_[0]).add(C).add(A),st(P.x,P.y,P.z)):st(at.x,at.y,0)}for(let Y=1;Y<=h;Y++)for(let at=0;at<q;at++){let R=f?j(y[at],ut[at],Ut):y[at];v?(C.copy(I.normals[Y]).multiplyScalar(R.x),A.copy(I.binormals[Y]).multiplyScalar(R.y),P.copy(_[Y]).add(C).add(A),st(P.x,P.y,P.z)):st(R.x,R.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let at=Y/m,R=p*Math.cos(at*Math.PI/2),zt=g*Math.sin(at*Math.PI/2)+x;for(let lt=0,At=X.length;lt<At;lt++){let dt=j(X[lt],H[lt],zt);st(dt.x,dt.y,u+R)}for(let lt=0,At=D.length;lt<At;lt++){let dt=D[lt];et=$[lt];for(let Ht=0,wt=dt.length;Ht<wt;Ht++){let E=j(dt[Ht],et[Ht],zt);v?st(E.x,E.y+_[h-1].y,_[h-1].x+R):st(E.x,E.y,u+R)}}}N(),K();function N(){let Y=s.length/3;if(f){let at=0,R=q*at;for(let zt=0;zt<it;zt++){let lt=z[zt];Ct(lt[2]+R,lt[1]+R,lt[0]+R)}at=h+m*2,R=q*at;for(let zt=0;zt<it;zt++){let lt=z[zt];Ct(lt[0]+R,lt[1]+R,lt[2]+R)}}else{for(let at=0;at<it;at++){let R=z[at];Ct(R[2],R[1],R[0])}for(let at=0;at<it;at++){let R=z[at];Ct(R[0]+q*h,R[1]+q*h,R[2]+q*h)}}i.addGroup(Y,s.length/3-Y,0)}function K(){let Y=s.length/3,at=0;pt(X,at),at+=X.length;for(let R=0,zt=D.length;R<zt;R++){let lt=D[R];pt(lt,at),at+=lt.length}i.addGroup(Y,s.length/3-Y,1)}function pt(Y,at){let R=Y.length;for(;--R>=0;){let zt=R,lt=R-1;lt<0&&(lt=Y.length-1);for(let At=0,dt=h+m*2;At<dt;At++){let Ht=q*At,wt=q*(At+1),E=at+zt+Ht,S=at+lt+Ht,k=at+lt+wt,J=at+zt+wt;yt(E,S,k,J)}}}function st(Y,at,R){l.push(Y),l.push(at),l.push(R)}function Ct(Y,at,R){ct(Y),ct(at),ct(R);let zt=s.length/3,lt=M.generateTopUV(i,s,zt-3,zt-2,zt-1);Rt(lt[0]),Rt(lt[1]),Rt(lt[2])}function yt(Y,at,R,zt){ct(Y),ct(at),ct(zt),ct(at),ct(R),ct(zt);let lt=s.length/3,At=M.generateSideWallUV(i,s,lt-6,lt-3,lt-2,lt-1);Rt(At[0]),Rt(At[1]),Rt(At[3]),Rt(At[1]),Rt(At[2]),Rt(At[3])}function ct(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function Rt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return S1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mu[s.type]().fromJSON(s)),new n(i,t.options)}},M1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(f,1-g),new ot(x,1-d)]:[new ot(o,1-l),new ot(h,1-u),new ot(p,1-g),new ot(m,1-d)]}};function S1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ul=class n extends cl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},fl=class n extends cl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var xn=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let M=[],_=d/i,v=0;d===0&&a===0?v=.5/e:d===i&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let A=I/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+v,1-_),M.push(c++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<e;M++){let _=h[d][M+1],v=h[d][M],I=h[d+1][M],A=h[d+1][M+1];(d!==0||a>0)&&p.push(_,v,A),(d!==i-1||l<Math.PI)&&p.push(v,I,A)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var La=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,M=(s+1)*p+g;a.push(x,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var dl=class extends Ee{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Pn=class extends ts{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rm,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function No(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function b1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eu=class extends Rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kd,endingEnd:kd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hd:r=t,o=2*e-i;break;case Vd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hd:a=t,l=2*i-e;break;case Vd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let I=0;I!==o;++I)r[I]=d*a[h+I]+M*a[c+I]+_*a[l+I]+v*a[u+I];return r}},Tu=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Au=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ho:e=this.InterpolantFactoryMethodDiscrete;break;case $h:e=this.InterpolantFactoryMethodLinear;break;case Lc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return $h;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&b1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=$h;var Hs=class extends Zn{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ho;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends Zn{};Cu.prototype.ValueTypeName="color";var Ru=class extends Zn{};Ru.prototype.ValueTypeName="number";var Iu=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},pl=class extends Zn{InterpolantFactoryMethodLinear(t){return new Iu(this.times,this.values,this.getValueSize(),t)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends Zn{constructor(t,e,i){super(t,e,i)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ho;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pu=class extends Zn{};Pu.prototype.ValueTypeName="vector";var Lu=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},w1=new Lu,Du=class{constructor(t){this.manager=t!==void 0?t:w1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Du.DEFAULT_MATERIAL_NAME="__DEFAULT";var ml=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},gl=class extends ml{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hh=new fe,Wp=new L,Xp=new L,Uu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Wp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wp),Xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xp),e.updateMatrixWorld(),hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Nu=class extends Uu{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Nu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=qp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function qp(){return performance.now()}var Qu="\\[\\]\\.:\\/",E1=new RegExp("["+Qu+"]","g"),ju="[^"+Qu+"]",T1="[^"+Qu.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",ju),C1=/(WCOD+)?/.source.replace("WCOD",T1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),P1=new RegExp("^"+A1+C1+R1+I1+"$"),L1=["material","materials","bones","map"],Fu=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(t){let e=P1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Fu;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var bl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var _n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},U1=new Cr(-1,1,1,-1,0,1),tf=class extends ve{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},N1=new tf,is=class{constructor(t){this._mesh=new xe(N1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,U1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Dr=class extends _n{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ns.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new is(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ua=class extends _n{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wl=class extends _n{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var El=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ot);this._width=i.width,this._height=i.height,e=new ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dr(bl),this.copyPass.material.blending=ui,this.clock=new vl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ua!==void 0&&(a instanceof Ua?i=!0:a instanceof wl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Tl=class extends _n{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var vm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ur=class n extends _n{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ze(r,a,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new ze(r,a,{type:vn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new ze(r,a,{type:vn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=vm;this.highPassUniforms=ns.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=bl;this.copyUniforms=ns.clone(h.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Pi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new Rn,this.fsQuad=new is(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ee({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ur.BlurDirectionX=new ot(1,0);Ur.BlurDirectionY=new ot(0,1);var _m={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Al=class extends _n{constructor(){super();let t=_m;this.uniforms=ns.clone(t.uniforms),this.material=new dl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ku?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ym={apiKey:"AIzaSyALJIv7_nslvWM4utOfZjNnC6MDZ7pLhxo",authDomain:"snow-roll.firebaseapp.com",databaseURL:"https://snow-roll-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"snow-roll",appId:"1:769795568421:web:521f9e787f5e379adde0cc"};var F1=location.hostname==="localhost"&&/[?&]emu\b/.test(location.search),Mm=F1?{apiKey:"demo",authDomain:"demo-snow.firebaseapp.com",projectId:"demo-snow",databaseURL:"http://localhost:9000/?ns=demo-snow-default-rtdb"}:ym,Nr=!!Mm,Cl=/^[A-HJKMNP-Z2-9]{5}$/;function Sm(){let n="ABCDEFGHJKMNPQRSTUVWXYZ23456789",t=new Uint32Array(5);crypto.getRandomValues(t);let e="";for(let i=0;i<5;i++)e+=n[t[i]%n.length];return e}var bm=n=>String(n==null?"":n).normalize("NFC").replace(/[^가-힣A-Za-z0-9 ]/g,"").replace(/ +/g," ").trim().slice(0,10).trim(),ef=n=>bm(n)||"\uB208\uB369\uC774",Rl=n=>String(n).toLowerCase().replace(/ /g,""),wm=/시발|씨발|씨팔|ㅅㅂ|병신|븅신|개새|새끼|지랄|좆|존나|니미|엠창|느금|보지|자지|섹스|창녀|걸레년|강간|야동|fuck|shit|bitch|cunt|nigger|nigga|faggot|porn|sex/i,O1=/^(눈덩이|운영자|관리자|눈굴리기|admin|누군가|이름없음)$/;function Na(n){let t=String(n).normalize("NFC").trim(),e=Rl(t);return e.length<2?"\uB450 \uAE00\uC790 \uC774\uC0C1 \uC801\uC5B4 \uC8FC\uC138\uC694.":t.length>10?"\uC774\uB984\uC740 \uC5F4 \uAE00\uC790\uAE4C\uC9C0 \uC4F8 \uC218 \uC788\uC5B4\uC694.":bm(t)!==t?"\uD55C\uAE00, \uC601\uBB38, \uC22B\uC790\uB9CC \uC4F8 \uC218 \uC788\uC5B4\uC694.":O1.test(e)||wm.test(e)?"\uC4F8 \uC218 \uC5C6\uB294 \uC774\uB984\uC774\uC5D0\uC694. \uB2E4\uB978 \uC774\uB984\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694.":""}function Em(n){return/^[a-z0-9]+$/.test(n)?n.length<4||n.length>16?"\uC544\uC774\uB514\uB294 4~16\uAE00\uC790\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694.":"":"\uC544\uC774\uB514\uB294 \uC601\uBB38 \uC18C\uBB38\uC790\uC640 \uC22B\uC790\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."}function Tm(n,t){return n.length<8?"\uBE44\uBC00\uBC88\uD638\uB294 \uC5EC\uB35F \uAE00\uC790 \uC774\uC0C1\uC73C\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694.":n===t||/^(.)\1+$/.test(n)||/^(12345678|123456789|1234567890|password|qwertyui|qwertyuiop)$/i.test(n)?"\uB108\uBB34 \uC26C\uC6B4 \uBE44\uBC00\uBC88\uD638\uC608\uC694. \uB2E4\uB974\uAC8C \uC801\uC5B4 \uC8FC\uC138\uC694.":""}var Il=n=>wm.test(Rl(n));async function nf(n,t){let[e,i]=Mm.databaseURL.split("?"),s=[i,t].filter(Boolean).join("&"),r=await fetch(e.replace(/\/$/,"")+"/"+n.split("/").map(encodeURIComponent).join("/")+".json"+(s?"?"+s:""));if(!r.ok)throw new Error("rest "+r.status);return r.json()}async function sf(n,t){let e=await nf("weekly/w"+n,`orderBy="s"&limitToLast=${t}`)||{};return Object.keys(e).map(i=>({uid:i,n:e[i].n?ef(e[i].n):"",s:+e[i].s||0})).filter(i=>i.s>0).sort((i,s)=>s.s-i.s||(i.uid<s.uid?1:-1))}function Am(n){let t=n.length;if(t<3)return[0,0];let e=n[t-1],i=t-2;for(;i>0&&e.t-n[i].t<90;)i--;let s=n[i],r=(e.t-s.t)/1e3;if(r<.03||r>.4)return[0,0];let a=(e.vx-s.vx)/r,o=(e.vz-s.vz)/r;return a*a+o*o<1300?[a,o]:[0,0]}function Pl(n,t){let e=Math.max(0,Math.min(1,(t-n.t)/1e3)),i=Math.min(e,.25),s=i*e-i*i/2,r=n.ax||0,a=n.az||0;return{t,x:n.x+n.vx*e+r*s,z:n.z+n.vz*e+a*s,y:n.y+n.vy*e-(n.air?24/2*e*e:0),vx:n.vx+r*i,vz:n.vz+a*i,vy:n.vy-(n.air?24*e:0),r:n.r,air:n.air}}var Ll=(n,t)=>{let e=(t-n.t)/1e3;return Object.assign({},n,{t,x:n.x+n.vx*e,y:n.y+n.vy*e,z:n.z+n.vz*e})};function Cm(n,t){let e=n.length;if(!e||t<n[0].t-40)return null;if(t>=n[e-1].t)return Ll(n[e-1],Math.min(t,n[e-1].t+250));let i=e-1;for(;i>0&&n[i].t>t;)i--;let s=n[i],r=n[i+1],a=Math.max(0,(t-s.t)/(r.t-s.t||1));return Object.assign({},s,{t,x:s.x+(r.x-s.x)*a,y:s.y+(r.y-s.y)*a,z:s.z+(r.z-s.z)*a,r:s.r+(r.r-s.r)*a})}function Rm(n,t,e){let i=t.x-n.x,s=t.y-n.y,r=t.z-n.z,a=i*i+s*s+r*r,o=n.x*i+n.y*s+n.z*r,l=n.x*n.x+n.y*n.y+n.z*n.z-e*e;if(l<=0)return 0;if(a<1e-9||o>=0)return-1;let c=o*o-a*l;if(c<0)return-1;let h=(-o-Math.sqrt(c))/a;return h<=1?h:-1}var Im=700,B1=.35,Lm=1e4,rf=1,af=2,of=4,lf=8,cf=16,Pm=["draw","head","side","rear","slam"],z1={head:1.25,side:1.1,rear:1,slam:1.6},Dl=(n,t,e)=>Math.max(t,Math.min(e,n)),Fr=n=>Math.hypot(n.vx,n.vz,n.air?n.vy:0);function k1(n,t){let e=1e9,i=null;for(let s=-60;s<=60;s+=10){let r=Ll(n,n.t+s),a=t(n.t+s);if(!a)continue;let o=Math.hypot(r.x-a.x,r.y-a.y,r.z-a.z)-r.r-a.r;o<e&&(e=o),!i&&o<=B1&&(i={A:r,B:a})}return i?{A:i.A,B:i.B,gap:e}:null}function H1(n,t){let e=n.x-t.x,i=n.y-t.y,s=n.z-t.z,r=Math.hypot(e,i,s)||.01,a=n.air||t.air?i/r*((n.air?n.vy:0)-(t.air?t.vy:0)):0,o=-((n.vx-t.vx)*e/r+(n.vz-t.vz)*s/r+a),l=Fr(n),c=Fr(t),h=Math.abs(l-c),u={win:0,n:0,kind:"draw",bits:0,va:l,vb:c,close:o,power:Dl(o/30,0,1)};if(o<2)return u.power=0,u;if(h<1)return u;let f=l>c?n:t,p=f===n?t:n,g=Math.hypot(p.x-f.x,p.z-f.z)||.01,x=Math.hypot(p.vx,p.vz),m=x>4?((p.x-f.x)*p.vx+(p.z-f.z)*p.vz)/g/x:0;if(u.win=f===n?1:-1,u.kind=f.air&&f.vy<-3&&f.y-p.y>.35*(f.r+p.r)?"slam":m<-.6?"head":m>.6?"rear":"side",u.power=Dl(.6*h/18+.4*o/30,0,1),p.guard)return u.bits=cf,u;let d=z1[u.kind];p.top&&(d*=1.5,u.bits|=rf),f.grudge&&(d*=1.5,u.bits|=af),f.streak>0&&(d*=1+.15*Math.min(3,f.streak),u.bits|=of),p.r>f.r*1.35&&(d*=1.4,u.bits|=lf);let M=Math.max(0,Math.floor(p.score));return u.n=Math.min(M,Lm,Math.max(10,Math.round(M*Math.min(.6,(.04+.26*Math.pow(u.power,1.3))*d)))),u}var V1=14,Ui=n=>Math.round(n*100)/100,G1=n=>["c",Math.round(n.t),Ui(n.x),Ui(n.y),Ui(n.z),Ui(n.vx),Ui(n.vy),Ui(n.vz),Ui(n.r),n.air?1:0,n.guard?1:0,n.grudge?1:0,n.streak|0,n.top?1:0,Math.floor(n.score)].join(",");function W1(n){if(n.length!==V1||!n.every(e=>isFinite(e)))return null;let t={t:n[0],x:n[1],y:n[2],z:n[3],vx:n[4],vy:n[5],vz:n[6],r:Dl(n[7],.8,6),air:n[8],guard:n[9],grudge:n[10],streak:Dl(n[11],0,3),top:n[12],score:Math.max(0,n[13])};return Fr(t)<60?t:null}function Dm(n){let t=new Map,e=new Map,i=new Map,s=(o,l,c)=>o.has(l)&&Math.abs(o.get(l)-c)<Im,r=(o,l)=>Promise.resolve().then(()=>n.send(o,l));return{touch(o,l,c){if(s(t,o,l.t))return!1;let h=Object.assign({},l,n.info(o));return h.away?!1:(t.set(o,h.t),e.set(o,h),i.set(o,Math.round(h.t)),r(o,G1(h)).catch(()=>i.delete(o)),n.bounce(o,h,c),!0)},receive(o,l){let c=String(l).split(","),h=c.slice(1).map(Number);if(c[0]==="c")return a(o,W1(h));if(c[0]==="v"&&h.length===8&&h.every(u=>isFinite(u))&&i.get(o)===h[0]){if(i.delete(o),h[1]===2){t.delete(o),e.delete(o);return}n.result(o,{win:h[1],n:Math.max(0,Math.min(Lm,h[2])),kind:Pm[h[3]]||"side",bits:h[4],power:h[5]/100,me:h[6],them:h[7]})}},forget(o){t.delete(o),e.delete(o),i.delete(o)}};function a(o,l){if(!l||Math.abs(n.now()-l.t)>4e3||i.has(o)&&s(i,o,l.t)&&n.slot()<o||s(t,o,l.t)&&!i.has(o))return;let c=e.get(o),h=c&&Math.abs(c.t-l.t)<Im,u=n.info(o),f=u.away?null:k1(l,m=>h&&m>=c.t?Ll(c,m):n.at(m)),p=Math.round(l.t);if(i.delete(o),!f){h&&(t.delete(o),e.delete(o)),r(o,["v",p,2,0,0,0,0,0,0].join(",")).catch(()=>{});return}t.set(o,Math.max(l.t,h?c.t:0));let g=Object.assign(f.B,{score:u.score,grudge:u.grudge,streak:u.streak,top:u.top,guard:u.guard||f.B.guard}),x=H1(Object.assign(f.A,{guard:l.guard}),g);h||(e.set(o,g),n.bounce(o,g,f.A)),r(o,["v",p,x.win,x.n,Pm.indexOf(x.kind),x.bits,Math.round(x.power*100),Ui(x.va),Ui(x.vb)].join(",")).then(()=>n.result(o,{win:x.win?-x.win:0,n:x.n,kind:x.kind,bits:x.bits,power:x.power,me:x.vb,them:x.va}),()=>{})}}var Gs=n=>Math.floor((n+2916e5)/6048e5),X1=n=>(Gs(n)+1)*7*864e5-2916e5,Ul=(n,t)=>n&&n.w===Gs(t)?Math.max(0,n.s):0;function hf(n,t,e){return{w:Gs(e),s:Math.max(0,Ul(n,e)+t)}}function Um(n){let t=Math.ceil((X1(n)-n)/36e5);return t>24?`${Math.floor(t/24)}\uC77C ${t%24?t%24+"\uC2DC\uAC04 ":""}\uB0A8\uC558\uC5B4\uC694`:t>1?`${t}\uC2DC\uAC04 \uB0A8\uC558\uC5B4\uC694`:"\uACE7 \uB05D\uB098\uC694"}function Nl(n,t){let e=Math.floor((t-n)/6e4);return e<2?"\uBC29\uAE08 \uC804":e<60?`${e}\uBD84 \uC804`:e<1440?`${Math.floor(e/60)}\uC2DC\uAC04 \uC804`:e<43200?`${Math.floor(e/1440)}\uC77C \uC804`:"\uC624\uB798\uC804"}var mt=n=>document.getElementById(n),Nm=["","\uC695\uC124\uC774\uB098 \uD610\uC624","\uC131\uC801\uC778 \uB9D0","\uB2E4\uB978 \uC0AC\uB78C \uC0AC\uCE6D","\uADF8 \uBC16\uC758 \uBB38\uC81C"],Fm=[["#f4c84f","#8a5a00"],["#d5dbe8","#4a556f"],["#dd9a68","#6d3511"]],q1=["\uAE08\uBA54\uB2EC","\uC740\uBA54\uB2EC","\uB3D9\uBA54\uB2EC"];function Om(n){let t=document.createElement("span");return t.className="medal",t.setAttribute("role","img"),t.setAttribute("aria-label",q1[n]),t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 1h4l3 8h-4zM17 1h-4l-3 8h4z" fill="#8fb4e8"/><circle cx="12" cy="15" r="8" fill="${Fm[n][0]}"/><text x="12" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="${Fm[n][1]}">${n+1}</text></svg>`,t}var vt=(n,t,...e)=>{let i=document.createElement(n);return t&&(i.className=t),i.append(...e.filter(s=>s!=null&&s!=="")),i},be=(n,t,e,i)=>{let s=vt("button",n,t);return s.type="button",i&&s.setAttribute("aria-label",i),s.onclick=e,s},Ln=n=>!n||Il(n)?"\uC774\uB984 \uC5C6\uB294 \uB208\uB369\uC774":n;function Bm(n){let t=n.fmt,e=U=>t(U)+"\uC810",i=0,s=null,r=0,a="\uC5F0\uACB0\uC774 \uC798 \uC548 \uB3FC\uC694. \uC778\uD130\uB137\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uD574 \uC8FC\uC138\uC694.",o=U=>async H=>{let $=H&&H.currentTarget;$&&($.disabled=!0);try{await U()}catch(et){n.note(a)}$&&($.disabled=!1)},l=(U,...H)=>{U.textContent="",U.append(...H.filter(Boolean))},c=U=>{U.childNodes.length||l(U,vt("p","dim","\uBD88\uB7EC\uC624\uB294 \uC911"))},h=U=>vt("div","gate",vt("p","",U),be("b","\uB85C\uADF8\uC778",P));function u(U,H,$){let et=H?be("row","",H):vt("div","row");return et.append(...U.filter(Boolean)),vt("li",$||"",et)}async function f(){n.open("rank");let U=mt("rankL"),H=++i,$=n.now(),et=Gs($),ut=n.me();mt("rankT").textContent=`\uC6D4\uC694\uC77C 0\uC2DC\uC5D0 \uC0C8\uB85C \uC2DC\uC791\uD574\uC694 \xB7 ${Um($)}`,c(U);try{let[Ut,N]=await Promise.all([sf(et,50),sf(et-1,3)]);if(H!==i)return;if(ut&&ut.name){let yt=Ut.findIndex(Rt=>Rt.uid===ut.uid),ct=Math.floor(n.score());yt>=0&&Ut.splice(yt,1),ct>0&&Ut.push({uid:ut.uid,n:ut.name,s:ct}),Ut.sort((Rt,Y)=>Y.s-Rt.s)}let K=(yt,ct)=>{let Rt=ut&&yt.uid===ut.uid;return u([ct<3?Om(ct):vt("b","",ct>=50?"50\uC704 \uBC16":String(ct+1)),vt("span","nm",Ln(yt.n)+(Rt?" (\uB098)":"")),vt("em","",e(yt.s))],ut&&(()=>d(yt.uid,yt.n)),Rt?"mine":"")},pt=vt("ol","list"),st=ut?Ut.findIndex(yt=>yt.uid===ut.uid):-1;Ut.slice(0,10).forEach((yt,ct)=>pt.append(K(yt,ct))),st>=10&&pt.append(K(Ut[st],st));let Ct=N.length?vt("div","last",vt("h3","","\uC9C0\uB09C\uC8FC"),vt("ol","list",...N.map(K))):null;l(U,Ut.length?pt:vt("p","dim","\uC774\uBC88 \uC8FC\uC5D0\uB294 \uC544\uC9C1 \uC544\uBB34\uB3C4 \uC5C6\uC5B4\uC694. \uCCAB \uAE08\uBA54\uB2EC\uC744 \uB178\uB824 \uBCF4\uC138\uC694."),ut?null:h("\uB85C\uADF8\uC778\uD558\uBA74 \uC21C\uC704\uC5D0 \uC624\uB974\uACE0 \uBA54\uB2EC\uB3C4 \uBC1B\uC744 \uC218 \uC788\uC5B4\uC694."),Ct)}catch(Ut){H===i&&l(U,vt("p","dim","\uC21C\uC704\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694."),be("s","\uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",f))}}let p=U=>U.on?U.room?"\uAC19\uC774 \uAD74\uB9AC\uB294 \uC911":"\uC9C0\uAE08 \uC811\uC18D \uC911":U.at?Nl(U.at,n.now())+" \uC811\uC18D":"";function g(U){return vt("small",U.on?"on":"",p(U))}async function x(){n.open("friends"),mt("findR").textContent="",mt("findI").value="",await m()}async function m(){let U=mt("friendL"),H=n.me(),$=++i;if(mt("findF").hidden=!(H&&H.name),!H){l(U,h("\uB85C\uADF8\uC778\uD558\uBA74 \uC774\uB984\uC73C\uB85C \uCE5C\uAD6C\uB97C \uCC3E\uACE0, \uC810\uC218\uC640 \uBA54\uB2EC, \uB9C8\uC9C0\uB9C9 \uC811\uC18D \uC2DC\uAC04\uC744 \uBCFC \uC218 \uC788\uC5B4\uC694."));return}if(!H.ready){c(U);return}if(!H.name){l(U,vt("p","","\uCE5C\uAD6C\uAC00 \uB098\uB97C \uCC3E\uC744 \uC218 \uC788\uAC8C \uC774\uB984\uC744 \uBA3C\uC800 \uC815\uD574 \uC8FC\uC138\uC694."),be("b","\uC774\uB984 \uC815\uD558\uAE30",()=>v()));return}c(U);let et=n.acc(),ut=Object.keys(H.asks).filter(N=>!H.friends[N]).slice(0,20),Ut=Object.keys(H.friends).slice(0,60);try{let[N,K]=await Promise.all([Promise.all(ut.map(et.person)),Promise.all(Ut.map(et.person))]);if($!==i)return;let pt=K.filter(ct=>ct.exists),st=pt.filter(ct=>ct.rel==="friend").sort((ct,Rt)=>Rt.on-ct.on||Rt.at-ct.at),Ct=pt.filter(ct=>ct.rel!=="friend"),yt=[];N.length&&yt.push(vt("h3","","\uBC1B\uC740 \uC694\uCCAD"),vt("ul","list",...N.filter(ct=>ct.exists).map(ct=>vt("li","ask",be("nm link",Ln(ct.n),()=>d(ct.uid,ct.n)),be("s sm","\uBC1B\uAE30",o(()=>et.befriend(ct.uid)),Ln(ct.n)+" \uCE5C\uAD6C \uC694\uCCAD \uBC1B\uAE30"),be("t sm","\uAC70\uC808",o(()=>et.decline(ct.uid)),Ln(ct.n)+" \uCE5C\uAD6C \uC694\uCCAD \uAC70\uC808"))))),st.length&&yt.push(vt("h3","",`\uCE5C\uAD6C ${st.length}\uBA85`),vt("ul","list",...st.map(ct=>u([vt("span","nm",Ln(ct.n),g(ct)),vt("em","",e(ct.week),vt("small","","\uC774\uBC88 \uC8FC"))],()=>d(ct.uid,ct.n))))),Ct.length&&yt.push(vt("h3","","\uC218\uB77D \uAE30\uB2E4\uB9AC\uB294 \uC911"),vt("ul","list",...Ct.map(ct=>u([vt("span","nm",Ln(ct.n))],()=>d(ct.uid,ct.n))))),yt.length||yt.push(vt("p","dim","\uC544\uC9C1 \uCE5C\uAD6C\uAC00 \uC5C6\uC5B4\uC694. \uC704\uC5D0\uC11C \uC774\uB984\uC744 \uCC3E\uC544 \uC694\uCCAD\uC744 \uBCF4\uB0B4 \uBCF4\uC138\uC694.")),l(U,...yt)}catch(N){$===i&&l(U,vt("p","dim","\uCE5C\uAD6C \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694."),be("s","\uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",m))}}mt("findF").onsubmit=async U=>{U.preventDefault();let H=mt("findI").value.trim(),$=mt("findR"),et=mt("findB"),ut=n.me();if(!H){l($,vt("p","dim","\uCC3E\uC744 \uC774\uB984\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694.")),mt("findI").focus();return}et.disabled=!0;try{let Ut=await n.acc().search(H);l($,Ut.length?vt("ul","list",...Ut.map(N=>{let K=ut.friends[N.uid]?"\uCD94\uAC00\uD568":"";return vt("li","ask",be("nm link",Ln(N.n),()=>d(N.uid,N.n)),K?vt("small","",K):be("s sm","\uCE5C\uAD6C \uCD94\uAC00",async pt=>{let st=pt.currentTarget;st.disabled=!0;try{await n.acc().befriend(N.uid),st.textContent="\uBCF4\uB0C8\uC5B4\uC694"}catch(Ct){st.disabled=!1,n.note(a)}},Ln(N.n)+" \uCE5C\uAD6C \uCD94\uAC00"))})):vt("p","dim",`\u2018${H}\u2019(\uC73C)\uB85C \uC2DC\uC791\uD558\uB294 \uC774\uB984\uC774 \uC5C6\uC5B4\uC694.`))}catch(Ut){l($,vt("p","dim",a))}et.disabled=!1};function d(U,H){return s={uid:U,n:H},n.open("person"),mt("personN").textContent=Ln(H),mt("personB").textContent="",M()}async function M(){let U=mt("personB"),H=n.acc(),$=n.me(),et=++i,ut=s.uid,Ut=()=>{n.open("report"),mt("reportN").textContent=s.n};c(U);try{let N=$?await H.person(ut):{exists:!1};if(et!==i)return;if(!N.exists){l(U,vt("p","dim",$?"\uB85C\uADF8\uC778\uD558\uC9C0 \uC54A\uACE0 \uB180\uB7EC \uC628 \uC0AC\uB78C\uC774\uC5D0\uC694.":"\uB85C\uADF8\uC778\uD558\uBA74 \uD504\uB85C\uD544\uC744 \uBCF4\uACE0 \uCE5C\uAD6C\uB85C \uCD94\uAC00\uD560 \uC218 \uC788\uC5B4\uC694."),s.n?be("t","\uC774\uB984 \uC2E0\uACE0\uD558\uAE30",Ut):null);return}let K=N.rel==="me";N.n&&(s.n=N.n),mt("personN").textContent=N.n?Ln(N.n):K?"\uC774\uB984\uC744 \uC815\uD574 \uC8FC\uC138\uC694":Ln("");let pt=K?Math.max(0,n.score()):N.week,st=K?n.total():N.total,Ct=K?n.best():N.best,yt=(Y,at)=>vt("div","",vt("dt","",Y),vt("dd","",at)),ct=vt("div","medals",...[0,1,2].map(Y=>vt("span",N.medals[Y]?"":"none",Om(Y),String(N.medals[Y])))),Rt=[];if(!K&&N.rel==="friend"&&Rt.push(vt("p","seen",g(N))),Rt.push(ct,vt("dl","stats",yt("\uC774\uBC88 \uC8FC",e(pt)),yt("\uB204\uC801",e(st)),yt("\uCD5C\uACE0 \uAE30\uB85D",e(Ct)))),K)$.id&&Rt.push(vt("p","dim",`\uB85C\uADF8\uC778 \uC544\uC774\uB514 ${$.id}`)),n.extra().forEach(Y=>Rt.push(vt("p","dim",Y))),Rt.push(be("b two",N.n?"\uC774\uB984 \uBC14\uAFB8\uAE30":"\uC774\uB984 \uC815\uD558\uAE30",()=>v())),$.admin&&Rt.push(be("b two","\uBC1B\uC740 \uC2E0\uACE0\uC640 \uBB38\uC758",I)),Rt.push(vt("div","",be("t","\uB85C\uADF8\uC544\uC6C3",o(async()=>{await H.signOut(),n.home()})),_(H)));else{let Y=at=>o(async()=>{await at(),await M()});N.room&&n.joinable()&&Rt.push(be("b","\uAC19\uC774 \uAD74\uB9AC\uAE30",()=>n.join(N.room))),N.rel==="none"&&$.name&&Rt.push(be("b","\uCE5C\uAD6C \uCD94\uAC00",Y(()=>H.befriend(ut)))),N.rel==="asked"&&Rt.push(be("b","\uCE5C\uAD6C \uC694\uCCAD \uBC1B\uAE30",Y(()=>H.befriend(ut)))),N.rel==="sent"&&Rt.push(vt("p","dim","\uCE5C\uAD6C \uC694\uCCAD\uC744 \uBCF4\uB0C8\uC5B4\uC694. \uC0C1\uB300\uAC00 \uBC1B\uC73C\uBA74 \uC811\uC18D \uC2DC\uAC04\uB3C4 \uBCF4\uC5EC\uC694.")),Rt.push(vt("div","",N.rel==="friend"||N.rel==="sent"?be("t",N.rel==="sent"?"\uC694\uCCAD \uCDE8\uC18C":"\uCE5C\uAD6C \uB04A\uAE30",Y(()=>H.unfriend(ut))):null,N.n?be("t","\uC774\uB984 \uC2E0\uACE0\uD558\uAE30",Ut):null))}l(U,...Rt)}catch(N){et===i&&l(U,vt("p","dim","\uD504\uB85C\uD544\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694."),be("s","\uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",M))}}function _(U){let H=be("t","\uACC4\uC815 \uC9C0\uC6B0\uAE30",async()=>{if(Date.now()-r>5e3){r=Date.now(),H.textContent="\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uAE30\uB85D, \uBA54\uB2EC, \uCE5C\uAD6C\uAC00 \uBAA8\uB450 \uC9C0\uC6CC\uC838\uC694",setTimeout(()=>{H.textContent="\uACC4\uC815 \uC9C0\uC6B0\uAE30"},5e3);return}H.disabled=!0;try{await U.erase(),n.wipe(),n.home()}catch($){H.disabled=!1,n.note(a)}});return H}function v(U){let H=n.me();n.open("nameV"),mt("nameH").textContent=H&&H.name?"\uC774\uB984 \uBC14\uAFB8\uAE30":"\uC774\uB984 \uC815\uD558\uAE30",mt("nameP").textContent=U||"\uC21C\uC704\uC640 \uCE5C\uAD6C\uC5D0\uAC8C \uBCF4\uC774\uB294 \uC774\uB984\uC774\uC5D0\uC694. \uB098\uC911\uC5D0 \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694.",mt("nameE").textContent="",mt("nameI").value=H&&H.name||n.suggest(),mt("nameI").focus(),mt("nameI").select()}mt("nameI").oninput=()=>{mt("nameE").textContent=""},mt("nameF").onsubmit=async U=>{U.preventDefault();let H=mt("nameI").value.normalize("NFC").trim(),$=Na(H),et=mt("nameE");if($){et.textContent=$,mt("nameI").focus();return}mt("nameB").disabled=!0;try{let ut=await n.acc().rename(H);ut==="ok"?(n.named(),n.back(),n.note(`\uC774\uC81C \u2018${H}\u2019(\uC73C)\uB85C \uBCF4\uC5EC\uC694.`)):(et.textContent=ut==="taken"?"\uC774\uBBF8 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC4F0\uB294 \uC774\uB984\uC774\uC5D0\uC694. \uC870\uAE08 \uBC14\uAFD4 \uBCFC\uAE4C\uC694?":"\uC4F8 \uC218 \uC5C6\uB294 \uC774\uB984\uC774\uC5D0\uC694. \uB2E4\uB978 \uC774\uB984\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694.",mt("nameI").focus())}catch(ut){et.textContent=a}mt("nameB").disabled=!1},mt("reportL").append(...[1,2,3,4].map(U=>be("b two",Nm[U],o(async()=>{await n.acc().report(s.uid,s.n,U),n.back(),n.note("\uC2E0\uACE0\uB97C \uBCF4\uB0C8\uC5B4\uC694. \uD655\uC778\uD558\uACE0 \uC870\uCE58\uD560\uAC8C\uC694.")}))));async function I(){n.open("inbox"),await A()}async function A(){let U=mt("inboxL"),H=n.acc(),$=++i;c(U);try{let[et,ut]=await Promise.all([H.reports(),H.letters()]);if($!==i)return;let Ut=vt("ul","list",...ut.map(N=>vt("li","case",vt("b","",z[N.k]||z[1]),vt("small","",`${Ln(N.n)} \xB7 ${Nl(N.t,n.now())} \xB7 \uBC84\uC804 ${N.v}`),vt("p","say",N.m),N.c?vt("p","say","\uB2F5\uC7A5: "+N.c):null,N.a?vt("small","",N.a):null,vt("div","",be("t sm","\uC9C0\uC6B0\uAE30",o(async()=>{await H.discard(N.uid,N.slot),await A()}),"\uC774 \uBB38\uC758 \uC9C0\uC6B0\uAE30")))));l(U,vt("h3","",`\uBB38\uC758 ${ut.length}\uAC74`),ut.length?Ut:vt("p","dim","\uBC1B\uC740 \uBB38\uC758\uAC00 \uC5C6\uC5B4\uC694."),vt("h3","",`\uC774\uB984 \uC2E0\uACE0 ${et.length}\uAC74`),et.length?vt("ul","list",...et.map(N=>vt("li","case",vt("b","",N.n),vt("small","",`${N.count}\uBA85 \uC2E0\uACE0 \xB7 ${N.reasons.map(K=>Nm[K]).join(", ")} \xB7 ${Nl(N.t,n.now())}`),vt("div","",be("s sm","\uC774\uB984 \uC9C0\uC6B0\uAE30",o(async()=>{await H.removeName(N.uid,N.n),await A()}),N.n+" \uC774\uB984 \uC9C0\uC6B0\uAE30"),be("t sm","\uBB38\uC81C\uC5C6\uC74C",o(async()=>{await H.dismiss(N.uid),await A()}),N.n+" \uBB38\uC81C\uC5C6\uC74C"))))):vt("p","dim","\uCC98\uB9AC\uD560 \uC2E0\uACE0\uAC00 \uC5C6\uC5B4\uC694."))}catch(et){$===i&&l(U,vt("p","dim",a))}}let C=!1;function P(){n.open("loginV"),b(!1),mt("pwI").value="",mt("idI").focus()}function b(U){C=U;let H=mt("pwI");mt("loginH").textContent=U?"\uACC4\uC815 \uB9CC\uB4E4\uAE30":"\uB85C\uADF8\uC778",mt("loginB").textContent=U?"\uACC4\uC815 \uB9CC\uB4E4\uAE30":"\uB85C\uADF8\uC778",mt("loginB").disabled=!1,mt("loginP").textContent=U?"\uC544\uC774\uB514\uC640 \uBE44\uBC00\uBC88\uD638\uB9CC \uC788\uC73C\uBA74 \uB3FC\uC694. \uBE44\uBC00\uBC88\uD638\uB97C \uC78A\uC73C\uBA74 \uB418\uCC3E\uC744 \uC218 \uC5C6\uC73C\uB2C8 \uAF2D \uAE30\uC5B5\uD574 \uC8FC\uC138\uC694.":"\uAE30\uB85D\uC744 \uC9C0\uD0A4\uACE0, \uC21C\uC704\uC5D0 \uC624\uB974\uACE0, \uCE5C\uAD6C\uB97C \uB9CC\uB0A0 \uC218 \uC788\uC5B4\uC694.",mt("modeB").textContent=U?"\uC774\uBBF8 \uACC4\uC815\uC774 \uC788\uC5B4\uC694":"\uCC98\uC74C\uC774\uC5D0\uC694. \uACC4\uC815 \uB9CC\uB4E4\uAE30",mt("loginE").textContent="",H.setAttribute("autocomplete",U?"new-password":"current-password"),y(!1)}function y(U){mt("pwI").type=U?"text":"password",mt("pwB").textContent=U?"\uC228\uAE30\uAE30":"\uBCF4\uAE30",mt("pwB").setAttribute("aria-pressed",String(U)),mt("pwB").setAttribute("aria-label",U?"\uBE44\uBC00\uBC88\uD638 \uC228\uAE30\uAE30":"\uBE44\uBC00\uBC88\uD638 \uBCF4\uAE30")}mt("modeB").onclick=()=>{b(!C),mt("idI").focus()},mt("pwB").onclick=()=>y(mt("pwI").type==="password"),mt("googleB").onclick=n.google,mt("idI").oninput=mt("pwI").oninput=()=>{mt("loginE").textContent=""};let D={"auth/email-already-in-use":"\uC774\uBBF8 \uC788\uB294 \uC544\uC774\uB514\uC608\uC694. \uB2E4\uB978 \uC544\uC774\uB514\uB97C \uC801\uC5B4 \uC8FC\uC138\uC694.","auth/weak-password":"\uB108\uBB34 \uC26C\uC6B4 \uBE44\uBC00\uBC88\uD638\uC608\uC694. \uB2E4\uB974\uAC8C \uC801\uC5B4 \uC8FC\uC138\uC694.","auth/too-many-requests":"\uC5EC\uB7EC \uBC88 \uD2C0\uB824\uC11C \uC7A0\uAE50 \uB9C9\uD614\uC5B4\uC694. \uBA87 \uBD84 \uB4A4\uC5D0 \uB2E4\uC2DC \uD574 \uC8FC\uC138\uC694.","auth/operation-not-allowed":"\uC544\uC774\uB514 \uB85C\uADF8\uC778\uC744 \uC544\uC9C1 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694."};mt("loginF").onsubmit=async U=>{U.preventDefault();let H=mt("idI").value.trim().toLowerCase(),$=mt("pwI").value,et=mt("loginE"),ut=mt("loginB"),Ut=ut.textContent,N=Em(H),K=$?C?Tm($,H):"":"\uBE44\uBC00\uBC88\uD638\uB97C \uC801\uC5B4 \uC8FC\uC138\uC694.";if(N||K){et.textContent=N||K,mt(N?"idI":"pwI").focus();return}ut.disabled=!0,ut.textContent=C?"\uB9CC\uB4DC\uB294 \uC911":"\uB85C\uADF8\uC778\uD558\uB294 \uC911";try{await n.online(),await(C?n.acc().join(H,$):n.acc().enter(H,$)),mt("pwI").value="";return}catch(pt){let st=String(pt&&pt.code);et.textContent=D[st]||(/credential|wrong-password|user-not-found/.test(st)?"\uC544\uC774\uB514\uB098 \uBE44\uBC00\uBC88\uD638\uAC00 \uB9DE\uC9C0 \uC54A\uC544\uC694.":a)}ut.disabled=!1,ut.textContent=Ut};function W(U){l(mt("newsL"),...U.map(H=>{let $=H.d.split("-").map(Number),et=vt("time","",`${$[1]}\uC6D4 ${$[2]}\uC77C`);return et.setAttribute("datetime",H.d),vt("article","new",et,vt("h3","",H.t),vt("ul","",...H.b.map(ut=>vt("li","",ut))))}))}let z=["","\uC758\uACAC","\uC624\uB958","\uC9C8\uBB38"],X=()=>+document.querySelector("[name=kind]:checked").value,j=()=>{mt("askN").textContent="\uC774\uBA54\uC77C\uC740 \uB2F5\uC7A5\uD560 \uB54C\uB9CC \uC368\uC694."+(X()===2?" \uC624\uB958\uB97C \uCC3E\uC744 \uC218 \uC788\uAC8C \uBE0C\uB77C\uC6B0\uC800 \uC885\uB958\uB3C4 \uD568\uAED8 \uBCF4\uB0B4\uC694.":"")};function q(){n.open("askV"),mt("askE").textContent="",j()}document.querySelectorAll("[name=kind]").forEach(U=>{U.onchange=j}),mt("askI").oninput=mt("askC").oninput=()=>{mt("askE").textContent=""},mt("askF").noValidate=!0,mt("askF").onsubmit=async U=>{U.preventDefault();let H=mt("askI").value.trim(),$=mt("askC").value.trim(),et=mt("askE"),ut=mt("askS"),Ut=X();if(H.length<2){et.textContent="\uB0B4\uC6A9\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694.",mt("askI").focus();return}if($&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($)){et.textContent="\uC774\uBA54\uC77C \uC8FC\uC18C\uB97C \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.",mt("askC").focus();return}ut.disabled=!0,ut.textContent="\uBCF4\uB0B4\uB294 \uC911";try{await n.online(),await n.acc().feedback({kind:Ut,text:H,contact:$,version:n.version(),agent:Ut===2?navigator.userAgent:""})==="full"?et.textContent="\uD558\uB8E8\uC5D0 \uB2E4\uC12F \uBC88\uAE4C\uC9C0 \uBCF4\uB0BC \uC218 \uC788\uC5B4\uC694. \uB0B4\uC77C \uB2E4\uC2DC \uBCF4\uB0B4 \uC8FC\uC138\uC694.":(mt("askI").value="",n.at()==="askV"&&n.back(),n.note("\uC798 \uBC1B\uC558\uC5B4\uC694. \uBCF4\uB0B4 \uC8FC\uC154\uC11C \uACE0\uB9C8\uC6CC\uC694."))}catch(N){et.textContent=a}ut.disabled=!1,ut.textContent="\uBCF4\uB0B4\uAE30"};function it(){let U=n.at();U==="friends"?m():U==="person"&&s?M():U==="rank"&&(i++,f())}return{rank:f,friends:x,person:d,nameForm:v,refresh:it,login:P,news:W,ask:q}}var Fa={v:13,items:[{d:"2026-12-30",t:"\uBD80\uB52A\uD788\uAE30\uB97C \uC0C8\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694",b:["\uC815\uB9D0 \uB2FF\uC558\uC744 \uB54C\uB9CC \uBD80\uB52A\uD600\uC694. \uADF8 \uC21C\uAC04 \uB354 \uBE60\uB978 \uCABD\uC774 \uC774\uACA8\uC694.","\uC138\uAC8C \uBD80\uB52A\uD790\uC218\uB85D \uC810\uC218\uB97C \uB9CE\uC774 \uBE8F\uC5B4\uC694.","\uC815\uBA74\uCDA9\uB3CC, \uB0B4\uB824\uCC0D\uAE30, 1\uB4F1 \uC7A1\uAE30, \uBCF5\uC218, \uC5F0\uC18D \uC131\uACF5\uC774\uBA74 \uB354 \uB9CE\uC774 \uBE8F\uC5B4\uC694.","\uB9C9 \uB4E4\uC5B4\uC654\uAC70\uB098 \uBC29\uAE08 \uBE8F\uAE34 \uC0AC\uB78C\uC740 \uC7A0\uAE50 \uBCF4\uD638\uBC1B\uC544\uC694."]},{d:"2026-12-30",t:"\uAD6C\uAE00 \uACC4\uC815\uC774 \uC5C6\uC5B4\uB3C4 \uB85C\uADF8\uC778\uB3FC\uC694",b:["\uC544\uC774\uB514\uC640 \uBE44\uBC00\uBC88\uD638\uB9CC \uC815\uD558\uBA74 \uB3FC\uC694. \uC774\uBA54\uC77C\uC740 \uD544\uC694 \uC5C6\uC5B4\uC694.","\uACF5\uC9C0\uC640 \uBB38\uC758\uAC00 \uC0DD\uACBC\uC5B4\uC694. \uBD88\uD3B8\uD55C \uC810\uC774\uB098 \uBC14\uB77C\uB294 \uC810\uC744 \uBCF4\uB0B4 \uC8FC\uC138\uC694.","\uC0C8 \uBC84\uC804\uC774 \uB098\uC624\uBA74 \uAC8C\uC784 \uC548\uC5D0\uC11C \uC54C\uB824 \uB4DC\uB824\uC694."]},{d:"2026-12-29",t:"\uC8FC\uAC04 \uC21C\uC704\uC640 \uCE5C\uAD6C\uAC00 \uC0DD\uACBC\uC5B4\uC694",b:["\uB9E4\uC8FC \uC6D4\uC694\uC77C 0\uC2DC\uC5D0 \uC21C\uC704\uAC00 \uC0C8\uB85C \uC2DC\uC791\uD558\uACE0, 1~3\uB4F1\uC740 \uBA54\uB2EC\uC744 \uBC1B\uC544\uC694.","\uC774\uB984\uC73C\uB85C \uCE5C\uAD6C\uB97C \uCC3E\uC544 \uAC19\uC740 \uB208\uBC2D\uC5D0\uC11C \uAD74\uB9B4 \uC218 \uC788\uC5B4\uC694."]}]};var Z1=3e5,zm="snowroll.news",$1=n=>!!n&&typeof n.v=="number"&&Array.isArray(n.items)&&n.items.every(t=>t&&typeof t.t=="string"&&typeof t.d=="string"&&Array.isArray(t.b)),km=n=>n.items.length?n.items[0].d+" "+n.items[0].t:"";function Hm(n){let t=Fa,e=null,i=0;try{e=localStorage.getItem(zm)}catch(o){}let s=()=>{e=km(t);try{localStorage.setItem(zm,e)}catch(o){}},r={get items(){return t.items},get unread(){return e!==km(t)},get update(){return t.v>Fa.v},version:Fa.v,read(){s(),n.changed()}};async function a(){if(!(document.hidden||Date.now()-i<6e4)){i=Date.now();try{let o=await fetch("news.json?t="+i,{cache:"no-store"}),l=o.ok?await o.json():null;$1(l)&&l.v>=Fa.v&&(t=l,n.changed())}catch(o){}}}return n.fresh&&e===null&&s(),n.live&&(a(),setInterval(a,Z1),document.addEventListener("visibilitychange",a)),r}var nt=n=>document.getElementById(n),ql=matchMedia("(prefers-reduced-motion: reduce)").matches,_c=matchMedia("(pointer: coarse)").matches,ai=n=>Math.floor(n).toLocaleString("ko-KR"),de=(n,t)=>{n._t!==t&&(n._t=t,n.textContent=t)},ra="snowroll.v1",jf=()=>({total:0,totalDist:0,best:0,crystals:0,snowmen:0,x:0,z:0,dayT:.08,r:1,trees:0,days:0,found:{}}),Lt=jf(),yg=0,Js=()=>Date.now()+yg;function Mg(n){let t=n.run&&n.run.score;return t>0&&(n.week={w:Gs(Js()),s:Math.max(t,Ul(n.week,Js()))}),n.run&&delete n.run.score,n}try{Object.assign(Lt,Mg(JSON.parse(localStorage.getItem(ra)||"{}")))}catch(n){}var Ss=()=>Ul(Lt.week,Js()),Ja=()=>{try{localStorage.setItem(ra,JSON.stringify(Lt))}catch(n){}};function Xt(n,t){let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967296}function _e(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=n-i,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=i,h=i+1,u=s,f=s+1;e&&(c=(c%e+e)%e,h=(h%e+e)%e,u=(u%e+e)%e,f=(f%e+e)%e);let p=Xt(c,u),g=Xt(h,u),x=Xt(c,f),m=Xt(h,f);return p+(g-p)*o+(x-p)*l+(p-g-x+m)*o*l}var si=(n,t,e)=>(e=(e-n)/(t-n),e=e<0?0:e>1?1:e,e*e*(3-2*e)),J1=-4,td=.965,js=(n,t)=>{let e=si(.57,.77,_e(n*.008+tS,t*.008+eS)),i=1-si(.012,.075,Math.abs(_e(n*.0034+K1,t*.0034+Q1)-.5)),s=e>i?e:i;return s>0?s*(1-si(.01,.16,aa(n,t))):0},K1=11.3,Q1=-7.7,Fl=760,Vm=new Map;function yc(n,t){let e=Math.floor(n/Fl),i=Math.floor(t/Fl),s=e*100003+i,r=Vm.get(s);return r!==void 0||(r=Xt(e*5+71,i*9-23)<.75?{x:(e+.5+(Xt(e+31,i-4)-.5)*.36)*Fl,z:(i+.5+(Xt(e-14,i+9)-.5)*.36)*Fl,R:125+Xt(e+2,i+44)*45,H:36+Xt(e-9,i-9)*20,key:"p"+e+","+i}:null,Vm.set(s,r)),r}function aa(n,t){let e=yc(n,t);if(!e)return 0;let i=1-Math.hypot(n-e.x,t-e.z)/e.R;return i<=0?0:i*i*(3-2*i)}var Ol=420,Gm=new Map;function ed(n,t){let e=Math.floor(n/Ol),i=Math.floor(t/Ol),s=e*100003+i,r=Gm.get(s);if(r!==void 0)return r;if(r=null,Xt(e*3-19,i*7+37)<.62||e===0&&i===-1)for(let a=0;a<18&&!r;a++){let o=(e+.5+(Xt(e+a*13,i-6)-.5)*.66)*Ol,l=(i+.5+(Xt(e-3,i+a*17)-.5)*.66)*Ol,c=o*o+l*l>8100;for(let h=0;h<9&&c;h++){let u=h?32:0,f=o+Math.sin(h*.785)*u,p=l+Math.cos(h*.785)*u;(js(f,p)>.12||aa(f,p)>.02||Math.abs(Zl(f,p)-Zl(o,l))>4)&&(c=!1)}c&&(r={x:o,z:l,y:Zl(o,l),a:Xt(e,i+5)*6.28,key:"v"+e+","+i})}return Gm.set(s,r),r}var nd=(n,t)=>{let e=ed(n,t);return e?Math.hypot(n-e.x,t-e.z):1e9},Sg=(n,t)=>si(.58,.75,_e(n*.0062+42.47,t*.0062+65.41)),j1=(n,t)=>_e(n*.0085+83.43,t*.0085+17.29),tS=26.01,eS=-75.03,Ms=56,Wm=new Map;function id(n,t){let e=n*100003+t,i=Wm.get(e);if(i!==void 0)return i;i=null;let s=Xt(n*7+13,t*11-5),r=(n+.5+(Xt(n+3,t-8)-.5)*.5)*Ms,a=(t+.5+(Xt(n-6,t+2)-.5)*.5)*Ms,o=js(r,a);if(r*r+a*a>900&&s<.5&&(o<.15||o>.995)&&aa(r,a)<.02&&nd(r,a)>74){let l=Xt(n+21,t+17)*Math.PI*2;i={x:r,z:a,a:l,s:Math.sin(l),c:Math.cos(l),key:"f"+n+","+t}}return Wm.set(e,i),i}var nS=2.8,Yl=9;function sd(n,t){let e=id(Math.floor(n/Ms),Math.floor(t/Ms));if(!e)return 0;let i=n-e.x,s=t-e.z,r=Math.abs(i*e.c-s*e.s);if(r>4.6)return 0;let a=i*e.s+s*e.c;if(a<-Yl||a>3.2)return 0;let o=(a+Yl)/Yl;return(a<0?o*o:1-si(0,3.2,a))*(1-si(3,4.6,r))}function bg(n,t,e){let i=Math.floor(n/Ms),s=Math.floor(t/Ms);for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){let o=id(i+r,s+a);if(!o)continue;let l=n-o.x,c=t-o.z,h=l*o.s+c*o.c;if(Math.abs(l*o.c-c*o.s)<6.5+e&&h>-18-e&&h<26+e)return!0}return!1}var wg=0;function Zl(n,t){let e=wg=js(n,t),i=aa(n,t),s=(_e(n*.011,t*.011)-.5)*18+(_e(n*.043+31,t*.043-17)-.5)*4+(_e(n*.16,t*.16)-.5)*.45,r=Sg(n,t);r>0&&(s+=r*((_e(n*.03+4.4,t*.03+8.8)-.35)*19));let a=si(.6,.74,_e(n*.0056-31.7,t*.0056+12.4));a>0&&(s+=a*1.7*Math.sin((n*.8+t*.6)*.27+_e(n*.02,t*.02)*6));let o=si(.6,.7,_e(n*.0058+57.2,t*.0058-44.9));if(o>0){let l=s/4.5,c=Math.floor(l);s+=o*((c+si(.5,1,l-c))*4.5-s)}return i>0&&(s+=yc(n,t).H*i*(.45+.55*i)+(_e(n*.045+3,t*.045)-.5)*20*i*(1-i)),s+(J1-s)*e}function pe(n,t){let e=Zl(n,t),i=ed(n,t);if(i){let s=Math.hypot(n-i.x,t-i.z);s<46&&(e+=(i.y-e)*(1-si(24,46,s)))}return e+sd(n,t)*nS}var rn=7;function iS(n,t,e){let i=new Float32Array(n*n);for(let s=0;s<n;s++)for(let r=0;r<n;r++){let a=0,o=.5,l=t;for(let c=0;c<e;c++)a+=_e(r/n*l,s/n*l,l)*o,o*=.5,l*=2;i[s*n+r]=a+Math.random()*.06}return i}function Eg(n,t,e,i,s){let r=iS(n,t,5),a=document.createElement("canvas");a.width=a.height=n;let o=a.getContext("2d"),l=o.createImageData(n,n),c=l.data,h=n-1;for(let f=0;f<n;f++)for(let p=0;p<n;p++){let g=(r[f*n+(p+1&h)]-r[f*n+(p-1&h)])*e,x=(r[(f+1&h)*n+p]-r[(f-1&h)*n+p])*e,m=Math.hypot(g,x,1),d=(f*n+p)*4;c[d]=(-g/m*.5+.5)*255,c[d+1]=(-x/m*.5+.5)*255,c[d+2]=(1/m*.5+.5)*255,c[d+3]=255}o.putImageData(l,0,0);let u=new zs(a);return u.wrapS=u.wrapT=ba,u.repeat.set(i||1,s||1),u.anisotropy=4,u}function sS(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new zs(n)}var rd=sS(),ke=new tl({antialias:!1,powerPreference:"high-performance"});ke.debug.checkShaderErrors=!1;ke.toneMapping=Da;ke.shadowMap.enabled=!0;ke.shadowMap.type=Ou;document.body.prepend(ke.domElement);var he=new nl;he.fog=new el(14541806,.0068);var ae=new $e(54,innerWidth/innerHeight,.1,2600),rS=new ze(1,1,{type:vn,samples:4}),Oi=new El(ke,rS);Oi.addPass(new Tl(he,ae));var Tg=new Ur(new ot(256,256),.5,.6,3.2);Oi.addPass(Tg);Oi.addPass(new Al);var Df=new Dr({uniforms:{tDiffuse:{value:null},uTime:{value:0},uSat:{value:1.16}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime,uSat;varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 d=(vUv-.5)*vec2(1.15,1.);
  c.rgb*=mix(.84,1.,smoothstep(.85,.3,length(d)));
  float lu=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(vec3(lu),c.rgb,uSat);c.rgb=mix(c.rgb,c.rgb*c.rgb*(3.-2.*c.rgb),.28);
  c.rgb+=(h(vUv*977.+fract(uTime)*31.)-.5)*.022;gl_FragColor=c;}`});Oi.addPass(Df);var te=n=>new Dt(n),Xm=new L(-.85,0,-.38).normalize(),hs=n=>new L(Xm.x*Math.cos(n),Math.sin(n),Xm.z*Math.cos(n)).normalize(),ad=new L(.42,.5,-.76).normalize(),qm={top:te(4159692),hor:te(13886196),sun:te(16771535),si:3,hs:te(11126517),hg:te(14674168),hi:1,sd:hs(.42),ld:hs(.42),sv:1,night:0,aur:0,exp:1,gl:7,mtn:te(15331064),win:0,fl:1,smoke:te(14212068)},Ym={top:te(395800),hor:te(1779785),sun:te(10335487),si:.8,hs:te(2899310),hg:te(2831444),hi:.6,sd:hs(-.35),ld:ad,sv:0,night:1,aur:1,exp:1.4,gl:1.8,mtn:te(2832738),win:1,fl:.5,smoke:te(3818598)},qr=[{t:0,...qm},{t:.2,top:te(5731501),hor:te(15844779),sun:te(16757372),si:2,hs:te(12174310),hg:te(15851994),hi:.95,sd:hs(.1),ld:hs(.14),sv:1,night:0,aur:0,exp:1,gl:8,mtn:te(15980235),win:.25,fl:.95,smoke:te(15323078)},{t:.32,top:te(2833261),hor:te(10331600),sun:te(10135264),si:.5,hs:te(7438520),hg:te(9410493),hi:.75,sd:hs(-.06),ld:ad,sv:.3,night:.35,aur:.1,exp:1.15,gl:2,mtn:te(9345222),win:1,fl:.7,smoke:te(8949936)},{t:.44,...Ym},{t:.74,...Ym,top:te(659492),aur:.7},{t:.88,top:te(5136277),hor:te(15712454),sun:te(16761510),si:1.6,hs:te(11187164),hg:te(15325149),hi:.95,sd:hs(.07),ld:hs(.12),sv:1,night:.1,aur:0,exp:1,gl:7,mtn:te(14862033),win:.3,fl:.9,smoke:te(14732240)},{t:1,...qm}],jt={};for(let n in qr[0]){let t=qr[0][n];jt[n]=t&&t.clone?t.clone():t}function aS(n){let t=0;for(;t<qr.length-2&&n>=qr[t+1].t;)t++;let e=qr[t],i=qr[t+1],s=(n-e.t)/(i.t-e.t);s=s*s*(3-2*s);for(let r in e){if(r==="t")continue;let a=e[r],o=i[r];a.isColor?jt[r].copy(a).lerp(o,s):a.isVector3?jt[r].copy(a).lerp(o,s).normalize():jt[r]=a+(o-a)*s}}var Dn={top:{value:new Dt},hor:{value:new Dt},sunDir:{value:new L},sunCol:{value:new Dt},moonDir:{value:ad},sv:{value:1},night:{value:0},aur:{value:0},time:{value:0}},Mc=new xe(new xn(2e3,48,24),new Ee({side:Xe,depthWrite:!1,uniforms:Dn,vertexShader:"varying vec3 vp;void main(){vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,hor,sunDir,sunCol,moonDir;uniform float sv,night,aur,time;varying vec3 vp;
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=n2(p)*a;p=p*2.03+17.1;a*=.5;}return v;}
  void main(){
    vec3 d=normalize(vp);float y=d.y;
    vec3 c=mix(hor,top,pow(smoothstep(-.02,.75,y),.55));
    float s=max(dot(d,sunDir),0.);
    c+=sunCol*(pow(s,5.)*.35+pow(s,48.)*.6)*sv;
    c+=sunCol*smoothstep(.99955,.9998,s)*24.*sv*smoothstep(-.03,.01,sunDir.y);
    if(y>0.){
      vec2 uv=d.xz/(y+.12)*1.3+vec2(time*.004,time*.0015);
      float cl=smoothstep(.48,.86,fbm(uv));
      vec3 cc=mix(hor*1.04,sunCol*.9+hor*.3,pow(s,3.)*sv)*mix(1.,.35,night);
      c=mix(c,cc,cl*.6*smoothstep(.0,.18,y));
      vec3 sd=d*260.;vec3 id=floor(sd);float r=h31(id);
      float st=step(.9965,r)*smoothstep(.45,.0,length(fract(sd)-.5))*(.55+.45*sin(time*2.5+r*400.));
      c+=vec3(.9,.93,1.)*st*night*smoothstep(.02,.25,y)*(1.-cl)*2.2;
      if(aur>0.){
        vec2 q=d.xz/(y+.3);float band=0.;
        for(int i=0;i<3;i++){float fi=float(i);
          float w=sin(q.x*1.1+fi*2.1+time*.04+n2(q*.7+fi*3.+time*.02)*3.2);
          band+=exp(-pow((q.y+1.3+fi*.45-w*.55)*2.6,2.))*(.6+.4*n2(vec2(q.x*6.+time*.3,fi)));}
        vec3 ac=mix(vec3(.15,1.,.55),vec3(.55,.3,1.),smoothstep(.25,.7,y));
        c+=ac*band*aur*.55*smoothstep(.02,.3,y)*(1.-cl*.7);
      }
    }
    float m=max(dot(d,moonDir),0.);
    c+=vec3(.85,.9,1.)*(smoothstep(.99965,.9998,m)*6.+pow(m,60.)*.25)*night;
    c=mix(c,hor,smoothstep(.0,-.1,y));
    gl_FragColor=vec4(c,1.);
  }`}));Mc.frustumCulled=!1;Mc.renderOrder=9;he.add(Mc);var Ag=[];function Zm(n,t,e,i,s){let a=[],o=[],l=[];for(let f=0;f<=260;f++){let p=f/260*Math.PI*2,g=f%260/260*14,x=t+e*(_e(g,i,14)*.65+_e(g*3.2,i+5,44.8)*.25+_e(g*9,i+9,126)*.1),m=Math.cos(p)*n,d=Math.sin(p)*n;if(a.push(m,-40,d,m,x,d),o.push(0,1),f<260){let M=f*2;l.push(M,M+1,M+2,M+1,M+3,M+2)}}let c=new ve;c.setAttribute("position",new re(a,3)),c.setAttribute("k",new re(o,1)),c.setIndex(l);let h=new Ee({uniforms:{hor:Dn.hor,lit:{value:new Dt},haze:{value:s}},side:pn,vertexShader:"attribute float k;varying float vk;varying vec3 vp;void main(){vk=k;vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 hor,lit;uniform float haze;varying float vk;varying vec3 vp;
    void main(){float r=fract(sin(dot(floor(vp.xz*.05),vec2(12.9,78.2)))*43758.5);
    vec3 c=mix(hor,lit*(.92+.08*r),(1.-haze)*(.35+.65*smoothstep(.15,1.,vk)));gl_FragColor=vec4(c,1.);}`});Ag.push(h);let u=new xe(c,h);return u.frustumCulled=!1,u.renderOrder=8,u}var od=new Ri;od.add(Zm(1500,60,260,3,.55),Zm(1100,25,160,9,.3));he.add(od);var $l=new gl(16777215,16777215,1);he.add($l);var Ye=new xl(16777215,2);Ye.castShadow=!0;Ye.shadow.mapSize.set(2048,2048);Object.assign(Ye.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:260});Ye.shadow.bias=-4e-4;Ye.shadow.normalBias=.05;he.add(Ye,Ye.target);var oS=Eg(256,8,4,1,1),Cg=Eg(256,6,5,3,2),ld=Cg.clone();ld.repeat.set(2,2);ld.needsUpdate=!0;var jn=512,as=140,Kn=as/jn,Ka=document.createElement("canvas");Ka.width=Ka.height=jn;var zn=Ka.getContext("2d"),nc=document.createElement("canvas");nc.width=nc.height=jn;var no=new zs(Ka);no.flipY=!1;no.generateMipmaps=!1;no.minFilter=An;var us=new ot,ta=!1;function cd(n,t,e){let i=us.x+as/2,s=us.y+as/2;if(!e&&Math.abs(n-i)<as*.22&&Math.abs(t-s)<as*.22)return;if(e){zn.clearRect(0,0,jn,jn),us.set(Math.round(n/Kn)*Kn-as/2,Math.round(t/Kn)*Kn-as/2),ta=!0;return}let r=Math.round((n-i)/Kn),a=Math.round((t-s)/Kn),o=nc.getContext("2d");o.clearRect(0,0,jn,jn),o.drawImage(Ka,0,0),zn.clearRect(0,0,jn,jn),zn.drawImage(nc,-r,-a),us.x+=r*Kn,us.y+=a*Kn,ta=!0}function Uf(n,t,e,i){let s=(n-us.x)/Kn,r=(t-us.y)/Kn,a=e/Kn,o=zn.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,`rgba(255,255,255,${i})`),o.addColorStop(.55,`rgba(255,255,255,${i*.75})`),o.addColorStop(1,"rgba(255,255,255,0)"),zn.fillStyle=o,zn.beginPath(),zn.arc(s,r,a,0,6.3),zn.fill(),ta=!0}function lS(){zn.globalCompositeOperation="destination-out",zn.fillStyle="rgba(0,0,0,.02)",zn.fillRect(0,0,jn,jn),zn.globalCompositeOperation="source-over",ta=!0}var Rg={uTrail:{value:no},uTrailO:{value:us},uTrailS:{value:as},uGlint:{value:new Dt},uSkyT:Dn.top,uSkyH:Dn.hor},hd=new Pn({color:15988476,roughness:.86,normalMap:oS,normalScale:new ot(.35,.35)});hd.onBeforeCompile=n=>{Object.assign(n.uniforms,Rg),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D uTrail;uniform vec2 uTrailO;uniform float uTrailS;varying vec3 vW;attribute vec3 aB;varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=modelMatrix*vec4(transformed,1.);vec2 tuv=(wq.xz-uTrailO)/uTrailS;
float trv=textureLod(uTrail,tuv,0.).a*step(0.,tuv.x)*step(tuv.x,1.)*step(0.,tuv.y)*step(tuv.y,1.);
transformed.y-=trv*.42;vW=wq.xyz;vW.y-=trv*.42;vB=aB;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uTrail;uniform vec2 uTrailO;uniform float uTrailS;uniform vec3 uGlint,uSkyT,uSkyH;varying vec3 vW;varying vec3 vB;
float trl(vec2 w){vec2 t=(w-uTrailO)/uTrailS;if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)return 0.;return texture2D(uTrail,t).a;}
float hsh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}
float crk(vec2 p,float w){vec2 i=floor(p),f=fract(p);float a=8.,b=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(hsh(i+g),hsh(i+g+31.7));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return 1.-smoothstep(0.,w,b-a);}`).replace("#include <color_fragment>",`#include <color_fragment>
float tr0=trl(vW.xz);diffuseColor.rgb*=mix(vec3(1.),vec3(.78,.84,.98),tr0);
diffuseColor.rgb*=mix(vec3(1.),vec3(.74,.9,1.04),vB.z)*mix(vec3(1.),vec3(.6,.79,1.),vB.y);
float iN=vn(vW.xz*.35)*.6+vn(vW.xz*1.3)*.4;
float ice=smoothstep(.93,.975,vB.x+(iN-.5)*.05)*(1.-smoothstep(.02,.12,vB.y));
float drift=smoothstep(.6,.8,vn(vW.xz*vec2(.09,.16)+7.)*.75+iN*.25);
ice*=1.-drift*.85;
if(ice>.001){vec2 cw=vW.xz+(iN-.5)*2.2;float ck=crk(cw*.13,.035)*.8+crk(cw*.42+9.,.03)*.3;
vec3 ic=mix(vec3(.05,.17,.27),vec3(.16,.36,.47),iN);ic=mix(ic,vec3(.62,.8,.9),clamp(ck,0.,1.)*.75);
diffuseColor.rgb=mix(diffuseColor.rgb,ic,ice);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.4,ice);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec2 tg=vec2(trl(vW.xz+vec2(.3,0.))-trl(vW.xz-vec2(.3,0.)),trl(vW.xz+vec2(0.,.3))-trl(vW.xz-vec2(0.,.3)));
normal=normalize(mix(normal,nonPerturbedNormal,ice*.9));
normal=normalize(normal+(viewMatrix*vec4(tg.x*1.5,0.,tg.y*1.5,0.)).xyz);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{vec2 gc=vW.xz*24.;vec2 gi=floor(gc);vec2 gf=fract(gc)-.5;vec3 vd=normalize(cameraPosition-vW);
float k=hsh(gi+floor(vd.x*7.+vd.z*5.+vd.y*9.)*.173);
float sp=step(.988,k)*smoothstep(.2,.02,length(gf))*smoothstep(32.,3.,distance(cameraPosition,vW));
totalEmissiveRadiance+=uGlint*sp*(1.-tr0*.8)*(1.-ice);
if(ice>.001){float fr=pow(1.-clamp(vd.y,0.,1.),3.);totalEmissiveRadiance+=ice*mix(uSkyT,uSkyH,clamp(1.1-vd.y*1.3,0.,1.))*(.1+.6*fr);}}`)};hd.customProgramCacheKey=()=>"ground-v3";var ud=new Pn({color:16054269,roughness:.88,normalMap:Cg,normalScale:new ot(.9,.9),emissive:725538}),Un=64,Zs=48,Or=3,De=Zs+1,Ig=[];for(let n=0;n<Zs;n++)for(let t=0;t<Zs;t++){let e=n*De+t,i=e+1,s=e+De,r=s+1;Ig.push(e,s,i,i,s,r)}var Vr=new Float32Array((De+2)*(De+2)),Pg=new Float32Array((De+2)*(De+2)),Bl=new Map,$m=[],Br=[],Lg=()=>performance.now(),di=null;function cS(n){let t=Un/Zs,e=De+2;for(;di.j<e;){let i=di.tz*Un+(di.j-1)*t,s=di.j++*e;for(let r=0;r<e;r++)Vr[s+r]=pe(di.tx*Un+(r-1)*t,i),Pg[s+r]=wg;if(Lg()>n)break}return di.j>=e}function hS(n,t,e){let i=n.geometry,s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.uv.array,o=i.attributes.aB.array,l=Un/Zs,c=De+2;for(let h=0;h<De;h++)for(let u=0;u<De;u++){let f=h*De+u,p=u/Zs*Un,g=h/Zs*Un,x=t*Un+p,m=e*Un+g,d=(h+1)*c+u+1,M=Vr[d],_=(Vr[d+1]-Vr[d-1])/(2*l),v=(Vr[d+c]-Vr[d-c])/(2*l);o[f*3]=Pg[d],o[f*3+1]=sd(x,m),o[f*3+2]=0;let I=Math.hypot(_,1,v);s[f*3]=p,s[f*3+1]=M,s[f*3+2]=g,r[f*3]=-_/I,r[f*3+1]=1/I,r[f*3+2]=-v/I,a[f*2]=x/5,a[f*2+1]=m/5}i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=i.attributes.uv.needsUpdate=i.attributes.aB.needsUpdate=!0,i.computeBoundingSphere(),i.boundingSphere.radius+=2,n.position.set(t*Un,0,e*Un),n.visible=!0}function uS(){let n=new ve;n.setAttribute("position",new se(new Float32Array(De*De*3),3)),n.setAttribute("normal",new se(new Float32Array(De*De*3),3)),n.setAttribute("uv",new se(new Float32Array(De*De*2),2)),n.setAttribute("aB",new se(new Float32Array(De*De*3),3)),n.setIndex(Ig);let t=new xe(n,hd);return t.receiveShadow=!0,he.add(t),t}var Jm="";function fd(n,t,e){let i=Math.floor(n/Un),s=Math.floor(t/Un),r=i+","+s;if(r!==Jm||e){Jm=r;for(let[o,l]of Bl){let[c,h]=o.split(",").map(Number);(Math.abs(c-i)>Or+1||Math.abs(h-s)>Or+1)&&(l.visible=!1,$m.push(l),Bl.delete(o))}Br.length=0,di=null;for(let o=-Or;o<=Or;o++)for(let l=-Or;l<=Or;l++)Bl.has(i+l+","+(s+o))||Br.push([i+l,s+o,l*l+o*o]);Br.sort((o,l)=>o[2]-l[2])}let a=e?1/0:Lg()+2;for(;Br.length;){let[o,l]=Br[0];if(di||(di={tx:o,tz:l,j:0}),!cS(a))return;let c=$m.pop()||uS();if(hS(c,o,l),Bl.set(o+","+l,c),Br.shift(),di=null,!e)return}}function Ce(n,t){let e=n.attributes.position,i=n.attributes.normal,s=new Float32Array(e.count*3);for(let r=0;r<e.count;r++){let a=t(e.getX(r),e.getY(r),e.getZ(r),i?i.getY(r):1);s[r*3]=a[0],s[r*3+1]=a[1],s[r*3+2]=a[2]}return n.setAttribute("color",new se(s,3)),n}function oi(n){let t=0;for(let c of n)t+=c.attributes.position.count;let e=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=[],o=0;for(let c of n){c.index||(c=(()=>{let u=[];for(let f=0;f<c.attributes.position.count;f++)u.push(f);return c.setIndex(u),c})());let h=c.attributes.position.count;e.set(c.attributes.position.array,o*3),i.set(c.attributes.normal.array,o*3),s.set(c.attributes.color.array,o*3),c.attributes.uv&&r.set(c.attributes.uv.array,o*2);for(let u of c.index.array)a.push(u+o);o+=h}let l=new ve;return l.setAttribute("position",new se(e,3)),l.setAttribute("normal",new se(i,3)),l.setAttribute("color",new se(s,3)),l.setAttribute("uv",new se(r,2)),l.setIndex(a),l.computeBoundingSphere(),l}var gs=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],ic=n=>n<0?0:n>1?1:n;function $r(n,t,e,i){let s=new xn(n,t,e),r=s.attributes.position,a=new L;for(let o=0;o<r.count;o++){a.fromBufferAttribute(r,o).normalize();let l=_e(a.x*3+7,a.y*3+a.z*1.3)+_e(a.z*4-2,a.x*4+a.y*2)+_e(a.y*9,a.z*9+a.x*3)*.5;a.multiplyScalar(n*(1+i*(l/2.5-.5))),r.setXYZ(o,a.x,a.y,a.z)}return s.computeVertexNormals(),s}var tn=[.86,.89,.96];function Jl(n,t,e,i,s){let r=n*97,a=()=>Xt(r++,811),o=[],l=i.map((x,m)=>x*[2.6,2.3,2.1][m]),c=new Ke(.03,.24,t*.97,7,4);c.translate(0,t*.47-.5,0),o.push(Ce(c,()=>[.05,.028,.016]));let h=new Aa(e*.5,t*.86,9,1,!0);h.translate(0,t*.53,0),o.push(Ce(h,()=>i.map(x=>x*.55)));let u=4,f=6,p=Math.round(t*1.75);for(let x=0;x<p;x++){let m=x/(p-1),d=.75+(t-1.25)*Math.pow(m,.93),M=(e*Math.pow(1-m,.82)+.2)*(.9+a()*.2),_=Math.max(4,Math.round(11-m*6.5)),v=x*2.4+a();for(let I=0;I<_;I++){let A=v+I/_*Math.PI*2+(a()-.5)*.35,C=M*(.8+a()*.32),P=Math.cos(A),b=Math.sin(A),y=C*(.3+a()*.16),D=.55+a()*.45,W=Math.min(.62,C*.36)+.05,z=[],X=[],j=[];for(let it=0;it<=u;it++){let U=!s||it%2===0,H=it/2*3,$=it/u,et=$*C,ut=d+.12*Math.sin($*2.2)-y*Math.pow($,1.7),Ut=W*(it===u?.1:Math.pow(Math.sin(Math.PI*Math.min(.97,.2+$*.72)),.8))*(it%2?1.14:.9),N=Ut*.5;for(let K=0;K<f;K++){let pt=K/f*Math.PI*2,st=Math.cos(pt)*Ut,Ct=Math.sin(pt),yt=Ct>.3,ct=yt?N*(.55+D*.75):Ct<-.3?-N*.55:-N*.3,Rt=yt?gs(l,tn,ic(D*1.7-$*$*1.25+(a()-.5)*.3)):Ct<-.3?i.map(Y=>Y*.7):gs(l,tn,a()*.07);if(s){if(!U||K%2)continue;let Y=st*1.25;if(z.push(P*et-b*Y,ut+ct,b*et+P*Y),X.push(Rt[0],Rt[1],Rt[2]),it<u){let at=H+K/2,R=H+(K/2+1)%3;j.push(at,at+3,R,R,at+3,R+3)}continue}if(z.push(P*et-b*st,ut+ct,b*et+P*st),X.push(Rt[0],Rt[1],Rt[2]),it<u){let Y=it*f+K,at=it*f+(K+1)%f;j.push(Y,Y+f,at,at,Y+f,at+f)}}}let q=new ve;q.setAttribute("position",new re(z,3)),q.setAttribute("color",new re(X,3)),q.setIndex(j),q.computeVertexNormals(),o.push(q)}}let g=new xn(.13,8,6);return g.scale(1,1.9,1),g.translate(0,t-.25,0),o.push(Ce(g,()=>tn)),oi(o)}var io=new Pn({vertexColors:!0,roughness:.92}),Dg={uTime:{value:0}},Ug={value:new Se(0,0,11,1)};function fS(n){n.uniforms.uFoc=Ug,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying float vNear;`).replace("#include <project_vertex>",`#include <project_vertex>
vNear=-mvPosition.z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vNear;uniform vec4 uFoc;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float keep=min(smoothstep(3.5,9.5,vNear),max(smoothstep(uFoc.z-1.5,uFoc.z,vNear),.12+.88*smoothstep(.13,.24,length(gl_FragCoord.xy-uFoc.xy)/uFoc.w)));
if(keep<.999&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>=keep)discard;`)}io.onBeforeCompile=n=>{n.uniforms.uTime=Dg.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;
float sw=sin(uTime*1.1+ph)*.6+sin(uTime*2.3+ph*1.7)*.3;
transformed.x+=sw*.0025*transformed.y*transformed.y;transformed.z+=sw*.0015*transformed.y*transformed.y;
#endif`),fS(n)};io.customProgramCacheKey=()=>"tree-v4";var Ng=700;function Km(n,t,e){let i=n,s=()=>Xt(i++,4711),r=[],a=new L(0,1,0),o=new Je,l=new Ke(.07,.2,7,e?6:12,e?24:60,!0);l.translate(0,3.2,0);{let u=l.attributes.position;for(let f=0;f<u.count;f++){let p=u.getY(f);u.setX(f,u.getX(f)+Math.sin(p*.55)*.16)}l.computeVertexNormals()}r.push(Ce(l,(u,f,p)=>{let g=Math.atan2(p,u);return _e(g*1.4+9,f*7)>.72||_e(g*.9,f*2.3+40)>.84?[.035,.03,.03]:gs([.62,.6,.58],tn,_e(u*4,f*2))}));let c=0,h=(u,f,p,g,x)=>{if(e&&x>1&&c++%2)return;let m=new Ke(g*.45,g,p,e||x>1?3:5,1,!0);if(m.translate(0,p/2,0),m.applyQuaternion(o.setFromUnitVectors(a,f)),m.translate(u.x,u.y,u.z),r.push(Ce(m,(M,_,v,I)=>x===0?gs([.16,.13,.12],tn,ic(I*1.6+.35)):gs([.5,.56,.68],tn,ic(I+.6)))),t&&x===1&&s()<.55)for(let M=0;M<4;M++){let _=new xn(.085,e?4:6,e?3:5);_.translate(u.x+f.x*p+(s()-.5)*.2,u.y+f.y*p-s()*.2,u.z+f.z*p+(s()-.5)*.2),r.push(Ce(_,(v,I,A,C)=>C>.75?tn:[.62,.02,.02]))}if(x>=2)return;let d=x?4:5;for(let M=0;M<d;M++){let _=.35+.65*(M+1)/d,v=u.clone().addScaledVector(f,p*_),I=f.clone().add(new L(s()-.5,(s()-.5)*.7+.1,s()-.5).multiplyScalar(1.7)).normalize();h(v,I,p*(.42+s()*.2),g*.55,x+1)}};for(let u=0;u<11;u++){let f=2.5+u*.4,p=u*2.4+s(),g=1-u/15;h(new L(Math.sin(f*.55)*.16,f,0),new L(Math.cos(p),.75+s()*.5,Math.sin(p)).normalize(),1.9*g+.3,.05*g+.012,0)}return oi(r)}var Qm=n=>[Jl(1,7.4,2.25,[.014,.062,.04],n),Jl(2,5.6,2.1,[.02,.07,.04],n),Jl(3,8.8,2.35,[.01,.052,.042],n),Km(7,!1,n),Km(91,!0,n)],dS=5,Fg=Qm(!1).concat(Qm(!0)),Nf=45,zl=Fg.map(n=>{let t=new gn(n,io,Ng);return t.castShadow=t.receiveShadow=!0,he.add(t),t}),pS=(()=>{let n=new ul(1,3),t=n.attributes.position,e=new L;for(let i=0;i<t.count;i++){e.fromBufferAttribute(t,i);let s=_e(e.x*1.7+3,e.z*1.7+e.y)+_e(e.y*3.1,e.x*3.1-e.z)*.5;e.multiplyScalar(.75+s*.35),e.y=e.y*.62,t.setXYZ(i,e.x,e.y,e.z)}return n.computeVertexNormals(),Ce(n,(i,s,r,a)=>gs([.035,.035,.04],tn,ic((a-.45)*4+(_e(i*3,r*3)-.5)))),n})(),Og=200,fs=new gn(pS,new Pn({vertexColors:!0,roughness:.95,flatShading:!0}),Og);fs.castShadow=fs.receiveShadow=!0;he.add(fs);var mS=(()=>{let n=[],t=new fe,e=(r,a,o,l,c,h,u)=>{(h||u)&&(t.makeRotationFromEuler(new Cn(h||0,0,u||0)),r.applyMatrix4(t)),r.translate(o,l,c),n.push(Ce(r,()=>a))};e($r(.95,40,28,.07),tn,0,.78,0),e($r(.68,36,24,.07),tn,0,2.02,0),e($r(.48,32,22,.07),tn,0,2.94,0);let i=[.008,.008,.01];e(new xn(.065,8,6),i,-.16,3.04,.43),e(new xn(.065,8,6),i,.16,3.04,.43);for(let r=0;r<5;r++){let a=(r-2)*.17;e(new xn(.04,6,4),i,Math.sin(a)*.4,2.76-Math.abs(a)*.25+.05,Math.cos(a)*.4+.02)}for(let r=0;r<3;r++)e(new xn(.06,8,6),i,0,2.3-r*.3,.66-r*.01);e(new Aa(.075,.55,10),[.75,.16,.02],0,2.93,.68,Math.PI/2),e(new La(.5,.13,10,24),[.42,.015,.02],0,2.52,0,Math.PI/2),e(new Yn(.22,.7,.09),[.42,.015,.02],.3,2.2,.44,0,.18);let s=new Ke(.32,.34,.42,16);e(s,[.01,.01,.012],0,3.52,0),e(new Ke(.5,.5,.05,20),[.01,.01,.012],0,3.32,0),e(new Ke(.33,.35,.08,16),[.42,.015,.02],0,3.38,0);for(let r of[-1,1])e(new Ke(.03,.05,1.4,5),[.05,.03,.016],r*1.08,2.35,0,0,r*-1);return oi(n)})(),Bg=16,gS=new Dt().setRGB(1.6,.98,.3),xS=new Dt(1,1,1),Qn=new gn(mS,new Pn({vertexColors:!0,roughness:.86,normalMap:ld,normalScale:new ot(.6,.6)}),Bg);Qn.castShadow=Qn.receiveShadow=!0;he.add(Qn);var zg=(()=>{let n=[],t=[],e=[.09,.045,.022],i=[.03,.016,.01],s=[.06,.06,.065],r=(h,u,f,p,g,x,m,d)=>{let M=new Yn(h,u,f,1,d||1,1);return M.translate(p,g,x),n.push(Ce(M,m)),M};r(5.2,2.6,4.2,0,1.3,0,(h,u)=>{let f=u*3.1%1;return gs(e,i,f<.18?.7:0)},16),r(5.6,2.4,4.6,0,-1.15,0,()=>s);let a=.62,o=1.75,l=2.6+o*Math.sin(a)+.15;for(let h of[1,-1]){let u=new Yn(6.2,.42,3.6);u.rotateX(h*a),u.translate(0,l-o*Math.sin(a),h*o*Math.cos(a)),u.computeVertexNormals(),n.push(Ce(u,(f,p,g,x)=>x>.3?tn:i))}for(let h of[-2.6,2.6]){let u=new ve;u.setAttribute("position",new re([h,2.6,-2.1,h,2.6,2.1,h,l-.05,0],3)),u.setIndex(h>0?[0,2,1]:[0,1,2]),u.computeVertexNormals(),n.push(Ce(u,()=>e))}r(.7,2,.7,1.6,3.7,-.9,(h,u,f,p)=>p>.5?tn:s),r(1,1.8,.1,0,.9,2.12,()=>i);let c=(h,u,f,p,g,x)=>{let m=new es(h,u);x&&m.rotateY(x),m.translate(f,p,g),t.push(Ce(m,()=>[1,1,1]))};return c(.85,.75,-1.6,1.45,2.13),c(.85,.75,1.6,1.45,2.13),c(.9,.75,2.63,1.45,0,Math.PI/2),c(.9,.75,-2.63,1.45,0,-Math.PI/2),{body:oi(n),win:oi(t)}})(),zi=14,Xs=new gn(zg.body,new Pn({vertexColors:!0,roughness:.9}),zi);Xs.castShadow=Xs.receiveShadow=!0;he.add(Xs);var kg=new Rn({color:0}),Ha=new gn(zg.win,kg,zi);he.add(Ha);var dd=new es(11,9);dd.rotateX(-Math.PI/2);var Hg=new Rn({map:rd,color:16752720,transparent:!0,opacity:0,blending:Pi,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Va=new gn(dd,Hg,zi);he.add(Va);var vS=new Dt().setRGB(7,3.4,1.1),_S=new Dt().setRGB(.02,.025,.035),yS=(()=>{let n=new Ke(.045,.055,3.6,8);n.translate(0,1.2,0);let t=new xn(.085,10,8);t.translate(0,3.03,0);let e=new Yn(1.25,.72,.035,14,1,1),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=(i.getX(s)+.625)/1.25;i.setXYZ(s,r*1.25+.04,2.6+i.getY(s)*(1-r*.92),i.getZ(s)+Math.sin(r*6)*.11*r)}return e.computeVertexNormals(),oi([Ce(n,()=>[.55,.56,.6]),Ce(t,()=>[.9,.55,.1]),Ce(e,()=>[.78,.05,.035])])})(),MS=24,Vg=MS*4,os=new gn(yS,io,Vg);os.castShadow=!0;he.add(os);var Ff=[1,.62,.24],Gg=[1,.1,.06],pd=[1,.74,.2];var md=new Rn({vertexColors:!0}),Of=new Pn({vertexColors:!0,roughness:.8}),sc=(n,t,e,i,s,r)=>{let a=new xn(n,r||7,r?r-2:5);return a.translate(t,e,i),Ce(a,()=>s)};function Wg(n,t,e,i,s){let r=[];for(let a=0;a<e;a++){let o=a/(e-1)*.93,l=.95+(n-1.25)*Math.pow(o,.93),c=(t*Math.pow(1-o,.82)+.2)*.97,h=Math.sqrt(o)*i*Math.PI*2,u=Xt(a,77);r.push(sc(s,Math.cos(h)*c,l-c*.2,Math.sin(h)*c,u<.66?Ff:u<.84?Gg:pd))}return r}function gd(n,t){let e=new Ca;for(let s=0;s<10;s++){let r=s/10*Math.PI*2+Math.PI/2,a=s%2?n*.44:n;e[s?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}let i=new hl(e,{depth:t,bevelEnabled:!0,bevelSize:n*.08,bevelThickness:t*.8,bevelSegments:2});return i.translate(0,0,-t/2),i}function Bf(n,t,e,i){let s=[],r=(a,o,l,c,h,u,f)=>{let p=new Yn(a,o,l);p.translate(c,h,u),s.push(Ce(p,(g,x,m,d)=>f===n&&d>.9?gs(n,tn,.25):f))};r(e,i,e,0,i/2,0,n),r(e*1.08,i*.2,e*1.08,0,i*.96,0,n),r(e*.17,i*1.09,e*1.1,0,i*.55,0,t),r(e*1.1,i*1.09,e*.17,0,i*.55,0,t);for(let a of[-1,1]){let o=new La(e*.17,e*.055,7,14);o.scale(1.25,.85,1.5),o.rotateZ(a*.5),o.translate(a*e*.2,i*1.18,0),s.push(Ce(o,()=>t))}return s.push(sc(e*.08,0,i*1.12,0,t,8)),s}var ls=[.5,.018,.022],Kl=[.02,.12,.06],Ga=[.8,.74,.62],uf=[.72,.42,.08],SS=(n,t,e,i)=>{for(let s of n)s.rotateY(i),s.translate(t,0,e);return n},rc=6,ac=11.5,ff=(()=>{let t=[Jl(5,13,4.1,[.012,.058,.038])],e=Wg(13,4.1,150,8,.1);for(let o=0;o<34;o++){let l=Xt(o,5)*.82,c=.8+(13-1.25)*Math.pow(l,.93),h=(4.1*Math.pow(1-l,.82)+.2)*.9,u=o*2.4;t.push(sc(.19,Math.cos(u)*h,c-h*.27,Math.sin(u)*h,o%2?ls:uf,10))}{let o=gd(.75,.16);o.translate(0,13+.45,0),e.push(Ce(o,()=>pd))}let i=[.018,.02,.026];for(let o=0;o<rc;o++){let l=o/rc*Math.PI*2,c=Math.sin(l)*ac,h=Math.cos(l)*ac,u=(m,d,M,_,v,I)=>{let A=new Ke(m,d,M,I||8);A.translate(c,_,h),t.push(Ce(A,v||(()=>i)))};u(.05,.08,4.2,1.9),u(.14,.2,.5,.15),u(.24,.16,.08,4.02),u(.05,.3,.24,4.72,(m,d,M,_)=>_>.2?tn:i),u(.025,.025,.6,4.32,null,5);{let m=new Ke(.19,.14,.5,6);m.translate(c,4.32,h),e.push(Ce(m,()=>Ff))}let f=17,p=0,g=0,x=0;for(let m=0;m<=f;m++){let d=m/f,M=1-d*.86,_=c*M,v=h*M,I=4.7+d*4.6-Math.sin(d*Math.PI)*1.35;if(m){let A=new L(_-p,I-g,v-x),C=A.length(),P=new Ke(.012,.012,C,3,1,!0);P.applyQuaternion(new Je().setFromUnitVectors(new L(0,1,0),A.normalize())),P.translate((_+p)/2,(I+g)/2,(v+x)/2),t.push(Ce(P,()=>i))}m&&m<f&&e.push(sc(.075,_,I-.09,v,m%4===2?Gg:Ff)),p=_,g=I,x=v}}[[ls,Ga,1.1,.8,3.4,.4],[Kl,uf,.8,.9,3.7,1.1],[Ga,ls,.7,.5,3.2,1.75],[Kl,ls,1.2,.7,3.6,2.9],[ls,uf,.75,.95,3.3,3.6],[Ga,Kl,1,.6,3.6,4.7],[ls,Ga,.7,.55,3.4,5.5]].forEach(o=>t.push(...SS(Bf(o[0],o[1],o[2],o[3]),Math.sin(o[5])*o[4],Math.cos(o[5])*o[4],o[5]*2.3)));let s=new Ri,r=new xe(oi(t),Of),a=new xe(oi(e),md);return r.castShadow=r.receiveShadow=!0,s.add(r,a),s.visible=!1,he.add(s),s})(),Qa=(n,t,e,i)=>{let s=new gn(n,t,e);return s.count=0,s.castShadow=s.receiveShadow=!!i,he.add(s),s},zf=6,df=[Qa(oi(Bf(ls,Ga,1.25,1)),Of,zf,!0),Qa(oi(Bf(Kl,ls,1.25,1)),Of,zf,!0)],Oa=Qa(oi(Wg(7.4,2.25,70,6,.075).concat([(()=>{let n=gd(.42,.1);return n.translate(0,7.55,0),Ce(n,()=>pd)})()])),md,8),bS=gd(.75,.2),Wa=Qa(bS,new Pn({color:16767370,emissive:16758336,emissiveIntensity:3.4,roughness:.3}),4),Xa=Qa(dd,new Rn({map:rd,color:16760928,transparent:!0,opacity:.32,blending:Pi,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),4);Wa.frustumCulled=Xa.frustumCulled=!1;var $s=null,Jr=[],Fn=new xe(new ve,new Ee({transparent:!0,depthWrite:!1,blending:Pi,side:pn,uniforms:{k:{value:0}},vertexShader:"attribute vec2 q;varying vec2 v;void main(){v=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 v;void main(){float w=1.-abs(v.y);gl_FragColor=vec4(vec3(1.6,1.75,2.2)*k*pow(v.x,2.2)*w*w,1.);}"}));Fn.geometry.setAttribute("position",new se(new Float32Array(12),3));Fn.geometry.setAttribute("q",new se(new Float32Array([0,-1,0,1,1,-1,1,1]),2));Fn.geometry.setIndex([0,1,2,2,1,3]);Fn.frustumCulled=Fn.visible=!1;he.add(Fn);var Ba=new L,za=new L,Fi=new L,pf=new L,kl=new L,Ni=-1,mf=9,jm=new Set,tg=(n,t,e,i)=>{let s=kn+t;return n.set(ae.position.x-Math.sin(s)*Math.cos(e)*i,ae.position.y+Math.sin(e)*i,ae.position.z-Math.cos(s)*Math.cos(e)*i)};function wS(n){if(Ni<0){if(jt.night<.5||!cn){Fn.visible=!1;return}mf-=n;let s=Jr.find(r=>!jm.has(r.key));if(!s&&mf>0)return;if(mf=14+Math.random()*26,Ni=0,s)jm.add(s.key),za.set(s.x,s.y,s.z),Ba.set(s.x+150,s.y+170,s.z-90);else{let r=Math.random()<.5?-1:1,a=(Math.random()-.5)*.5;tg(Ba,a-r*.3,.27,700),tg(za,a+r*.25,.11,700)}}if(Ni+=n*1.1,Ni>1.25){Ni=-1,Fn.visible=!1;return}let t=Math.min(1,Ni),e=Math.max(0,Ni-.25);Fi.lerpVectors(Ba,za,t),pf.lerpVectors(Ba,za,e),kl.subVectors(Fi,ae.position).cross(za.clone().sub(Ba)).normalize().multiplyScalar(Fi.distanceTo(ae.position)*.0022);let i=Fn.geometry.attributes.position.array;[[pf,-1],[pf,1],[Fi,-1],[Fi,1]].forEach((s,r)=>{i[r*3]=s[0].x+kl.x*s[1],i[r*3+1]=s[0].y+kl.y*s[1],i[r*3+2]=s[0].z+kl.z*s[1]}),Fn.geometry.attributes.position.needsUpdate=!0,Fn.material.uniforms.k.value=Math.min(1,Ni*5)*Math.min(1,(1.25-Ni)*4),Fn.visible=!0}var Ws=(()=>{let n=document.createElement("canvas");n.width=1024,n.height=176;let t=n.getContext("2d");t.fillStyle=t.strokeStyle="#fff",t.lineCap=t.lineJoin="round";let e=(a,o)=>{t.lineWidth=a,t.beginPath(),o.forEach((l,c)=>t[c?"lineTo":"moveTo"](l[0],l[1])),t.stroke()},i=(a,o,l)=>{t.save(),t.translate(a,o),t.rotate(-.06),t.beginPath(),t.moveTo(-34,-8),t.bezierCurveTo(-30,-22,14,-20,26,-24),t.bezierCurveTo(34,-30,38,-42,44,-50),t.bezierCurveTo(50,-56,58,-50,68,-44),t.bezierCurveTo(70,-38,58,-38,53,-36),t.bezierCurveTo(48,-24,42,-8,28,0),t.bezierCurveTo(8,6,-16,0,-30,4),t.closePath(),t.fill(),e(3,[[-34,-9],[-41,-14]]),e(2.6,[[46,-51],[40,-66],[44,-80]]),e(2.2,[[41,-65],[32,-73]]),e(2.2,[[49,-52],[51,-68],[59,-79]]),e(2,[[51,-67],[60,-68]]),e(3,[[44,-49],[38,-53]]);let c=l?1:-1;e(4.6,[[24,-3],[42+c*4,8],[58+c*3,4]]),e(4,[[20,0],[34-c*3,16],[46,24]]),e(4.6,[[-28,0],[-42-c*4,12],[-58,16]]),e(4,[[-24,2],[-30+c*4,18],[-44,28]]),t.restore()};[[470,112,0],[610,98,1],[750,84,0],[890,70,1]].forEach(a=>i(a[0],a[1],a[2])),e(1.8,[[236,104],[420,106],[500,92],[640,78],[780,64],[916,50]]),t.beginPath(),t.moveTo(74,66),t.bezierCurveTo(60,60,58,78,72,84),t.bezierCurveTo(74,116,96,132,130,132),t.lineTo(196,132),t.bezierCurveTo(226,130,240,112,236,84),t.bezierCurveTo(222,84,214,104,190,104),t.lineTo(150,102),t.bezierCurveTo(120,100,104,90,98,62),t.closePath(),t.fill(),e(5,[[70,150],[214,150],[246,144],[258,128],[250,118]]),e(4,[[110,130],[104,150]]),e(4,[[188,130],[192,150]]),t.beginPath(),t.ellipse(122,66,28,32,-.2,0,7),t.fill(),t.beginPath(),t.ellipse(172,82,21,26,0,0,7),t.fill(),t.beginPath(),t.arc(176,48,11,0,7),t.fill(),t.beginPath(),t.moveTo(165,43),t.bezierCurveTo(166,24,176,20,156,22),t.bezierCurveTo(176,12,186,26,188,42),t.closePath(),t.fill(),e(6,[[180,74],[204,80],[232,78]]);let s=new zs(n);s.anisotropy=4;let r=new xe(new es(1,176/1024),new Rn({map:s,transparent:!0,depthWrite:!1,fog:!1,side:pn}));return r.visible=!1,r.frustumCulled=!1,he.add(r),r})(),kf=!1,$n=-1,Hf=1,eg=-1,Xg=0,Ql=0,gf=new L;function ES(){$n=0,kf=!1,Xg=kn,Hf=Math.random()<.5?-1:1,Ql=0}function TS(n){if($n<0){cn&&jt.night>.8&&bn>.5&&bn<.6&&eg!==ps&&(eg=ps,Xt(ps,77)<.5&&ES());return}if($n+=n/17,$n>=1){$n=-1,Ws.visible=!1;return}let t=($n-.5)*1.7*Hf,e=420,i=.135+Math.sin($n*Math.PI)*.045+Math.sin($n*21)*.003,s=Xg-t;gf.set(ae.position.x-Math.sin(s)*e,ae.position.y+Math.tan(i)*e,ae.position.z-Math.cos(s)*e),Ws.position.copy(gf),Ws.rotation.set(0,s,0),Ws.scale.set(96*Hf,96,1);let r=Math.min(1,$n*7,(1-$n)*7);if(Ws.material.color.setRGB(3.4*r,2.5*r,1.35*r),Ws.material.opacity=r,Ws.visible=!0,Ql-=n,Ql<=0){Ql=.31;let a=.022*r;Qe(3136,0,.22,a),Qe(4186,.015,.16,a*.7)}kf||(Fi.copy(gf).project(ae),Fi.z<1&&Math.abs(Fi.x)<.8&&Math.abs(Fi.y)<.9&&$n>.12&&(kf=!0,rs("santa",500,"\uC0B0\uD0C0 \uC370\uB9E4\uAC00 \uC9C0\uB098\uAC00\uC694")))}var jl=[];function AS(n,t,e){let i=new xe(Fg[n.v],io);i.castShadow=!0,i.scale.setScalar(n.s),i.position.set(n.x,pe(n.x,n.z)-.3,n.z),he.add(i),jl.push({m:i,t:0,q0:new Je().setFromAxisAngle(new L(0,1,0),n.ry),ax:new L(e,0,-t).normalize(),y:i.position.y,dx:t,dz:e,h:5*n.s,hit:!1})}var CS=new Je;function RS(n){for(let t=jl.length-1;t>=0;t--){let e=jl[t];e.t+=n;let i=Math.min(1.5,.35*e.t+2.6*e.t*e.t);if(e.m.quaternion.copy(CS.setFromAxisAngle(e.ax,i)).multiply(e.q0),i>=1.5&&!e.hit){e.hit=!0;for(let s=1;s<4;s++)an(e.m.position.x+e.dx*e.h*s/3,e.y+.6,e.m.position.z+e.dz*e.h*s/3,22,2.6,.6)}e.t>1.6&&(e.m.position.y=e.y-(e.t-1.6)*1.6),e.t>3.4&&(he.remove(e.m),jl.splice(t,1))}}var qg=new fl(.42,0);qg.scale(1,1.75,1);var ja=80,xs=new gn(qg,new Pn({color:14217983,emissive:10476799,emissiveIntensity:5,roughness:.1,metalness:.3,flatShading:!0}),ja);xs.castShadow=!0;xs.frustumCulled=!1;he.add(xs);var Yg={value:1};function Sc(n){return new Ee({uniforms:Object.assign({map:{value:rd},px:Yg,col:{value:new Dt(1,1,1)}},n.uniforms||{}),transparent:!0,depthWrite:!1,blending:n.add?Pi:$i,vertexShader:n.vs,fragmentShader:n.fs||"uniform sampler2D map;uniform vec3 col;varying float va;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(col,t.a*va);}"})}var IS=_c?2600:6500,Vf={uTime:{value:0},uC:{value:new L},uBox:{value:new L(80,40,80)}},Zg=new ve;Zg.setAttribute("position",new se(Float32Array.from({length:IS*3},Math.random),3));var xd=new Bs(Zg,Sc({uniforms:Vf,vs:`uniform float uTime,px;uniform vec3 uC,uBox;varying float va;
void main(){vec3 s=position;vec3 p=s*uBox;float sp=.9+fract(s.x*13.7)*1.3;
p.y-=uTime*sp;p.x+=uTime*.6+sin(uTime*.7+s.z*40.)*.9;p.z+=cos(uTime*.5+s.x*30.)*.7;
p=mod(p-uC+uBox*.5,uBox)+uC-uBox*.5;
vec4 mv=modelViewMatrix*vec4(p,1.);float d=-mv.z;
gl_PointSize=min((.05+fract(s.z*9.1)*.08)*px/d,48.);
va=smoothstep(.3,2.5,d)*(1.-smoothstep(32.,44.,d))*(.6+.4*fract(s.y*7.7));
gl_Position=projectionMatrix*mv;}`}));xd.frustumCulled=!1;he.add(xd);var qs=new ve;qs.setAttribute("position",new se(new Float32Array(ja*3),3));qs.setAttribute("a",new se(new Float32Array(ja),1));var bc=new Bs(qs,Sc({add:!0,vs:"attribute float a;uniform float px;varying float va;void main(){va=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=2.6*px/-mv.z;gl_Position=projectionMatrix*mv;}"}));bc.material.uniforms.col.value.setRGB(.5,.9,1.6);bc.frustumCulled=!1;he.add(bc);var xf=36,Za={uTime:{value:0},uO:{value:Array.from({length:zi},()=>new Se)}},$g=new ve;{let n=new Float32Array(zi*xf*3);for(let t=0;t<zi*xf;t++)n[t*3]=Math.floor(t/xf),n[t*3+1]=Math.random(),n[t*3+2]=Math.random();$g.setAttribute("position",new se(n,3))}var vd=new Bs($g,Sc({uniforms:Za,vs:`uniform float uTime,px;uniform vec4 uO[${zi}];varying float va;
void main(){vec4 o=uO[int(position.x+.5)];float ph=fract(uTime*.09+position.y);
vec3 p=o.xyz+vec3(ph*ph*4.+sin(uTime*.6+position.z*20.)*.35*ph,ph*9.,sin(position.z*50.)*.4*ph);
vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(.7+ph*3.2)*px/-mv.z;
va=o.w*(1.-ph)*smoothstep(0.,.08,ph)*.32;gl_Position=projectionMatrix*mv;}`}));vd.frustumCulled=!1;he.add(vd);var bs=600,ln=new ve;ln.setAttribute("position",new se(new Float32Array(bs*3),3));ln.setAttribute("a",new se(new Float32Array(bs),1));ln.setAttribute("s",new se(new Float32Array(bs),1));var _d=new Bs(ln,Sc({vs:"attribute float a;attribute float s;uniform float px;varying float va;void main(){va=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(s*px/-mv.z,90.);gl_Position=projectionMatrix*mv;}"}));_d.frustumCulled=!1;he.add(_d);var On=new Float32Array(bs*3),$a=new Float32Array(bs),oc=0,lc=0;function an(n,t,e,i,s,r){let a=ln.attributes.position.array,o=ln.attributes.s.array;for(let l=0;l<i;l++){let c=oc=(oc+1)%bs;a[c*3]=n+(Math.random()-.5),a[c*3+1]=t+Math.random()*.6,a[c*3+2]=e+(Math.random()-.5);let h=Math.random()*6.283,u=Math.random();On[c*3]=Math.cos(h)*s*u,On[c*3+1]=s*(.35+Math.random()*.9),On[c*3+2]=Math.sin(h)*s*u,$a[c]=.7+Math.random()*.5,o[c]=r*(.5+Math.random())}lc=2.5,ln.attributes.s.needsUpdate=!0}function PS(n,t,e,i,s,r){let a=ln.attributes.position.array,o=ln.attributes.s.array;for(let l=0;l<i;l++){let c=oc=(oc+1)%bs,h=l/i*6.283+Math.random()*.1,u=.85+Math.random()*.3;a[c*3]=n+Math.cos(h)*.6,a[c*3+1]=t,a[c*3+2]=e+Math.sin(h)*.6,On[c*3]=Math.cos(h)*s*u,On[c*3+1]=1.4+Math.random()*1.2,On[c*3+2]=Math.sin(h)*s*u,$a[c]=.6+Math.random()*.3,o[c]=r*(.6+Math.random()*.8)}lc=2.5,ln.attributes.s.needsUpdate=!0}var LS=1,vi=new xe($r(LS,128,96,.085),ud);vi.castShadow=vi.receiveShadow=!0;he.add(vi);var zr=15,Jn=[],Ys=[],ni=new Set,ng="",vs=!0,ka=new Ne,Jg=(n,t)=>Xt(n*3+101,t*5-7)<.006&&n*n+t*t>16&&js((n+.5)*rn,(t+.5)*rn)<.3&&aa((n+.5)*rn,(t+.5)*rn)<.15&&nd((n+.5)*rn,(t+.5)*rn)>60&&!bg((n+.5)*rn,(t+.5)*rn,3);function DS(n,t){for(let e=-2;e<=2;e++)for(let i=-2;i<=2;i++)if(Jg(n+e,t+i))return!0;return!1}function Oe(n,t,e,i,s,r,a,o,l){ka.position.set(e,i,s),ka.rotation.set(o||0,r,l||0),ka.scale.setScalar(a),ka.updateMatrix(),n.setMatrixAt(t,ka.matrix)}var Hl=new Map;function US(n,t){let e=n*100003+t,i=Hl.get(e);return i===void 0&&(Hl.size>9e3&&Hl.clear(),i=NS(n,t),Hl.set(e,i)),i}function NS(n,t){let e=Xt(n,t),i=n+","+t,s=(n+.15+.7*Xt(n+11,t-7))*rn,r=(t+.15+.7*Xt(n-5,t+19))*rn;if(s*s+r*r<170)return null;if(Jg(n,t)){let p=(n+.5)*rn,g=(t+.5)*rn;return{t:"cabin",x:p,z:g,y:pe(p,g)-.1,ry:(Xt(n,t+3)-.5)*.8}}if(nd(s,r)<31||DS(n,t)||bg(s,r,0))return null;let a=js(s,r),o=Xt(n*13+5,t*7-3);if(o<.0013&&a<.5)return{t:"gift",v:o<65e-5?0:1,key:i,x:s,z:r,y:pe(s,r)-.08,ry:Xt(n,t-9)*6.3};if(o>.9993&&a<.5)return{t:"star",key:i,x:s,z:r,y:pe(s,r)+1.5};if(a>.9)return a>=td&&e>.955?{t:"crystal",key:i,x:s,z:r,y:pe(s,r)+1.45}:null;let l=j1(s,r),c=l>.62,h=l<.33,u=aa(s,r),f=.05+.45*_e(n*.12+50,t*.12-20);if(Sg(s,r)>.4?f*=.3:c&&(f=Math.max(.2,f*.85)),f*=1-si(.25,.7,u)*.96,e<f){let p=c&&Xt(n-8,t-1)<.88?3:h&&Xt(n-8,t-1)<.5?4:Math.floor(Xt(n-3,t+5)*3);return{t:"tree",key:i,v:p,x:s,z:r,y:pe(s,r)-.3,ry:Xt(n+1,t)*6.3,s:.7+Xt(n+9,t+2)*.9,rx:(Xt(n,t+1)-.5)*.06,rz:(Xt(n+2,t)-.5)*.06,lit:p===0&&Xt(n+77,t-31)<.012}}if(e<f+.035){let p=.6+Xt(n+7,t+7)*1.1;return{t:"rock",x:s,z:r,y:pe(s,r)-.15*p,ry:Xt(n,t-9)*6.3,s:p}}if(e>.955)return{t:"crystal",key:i,x:s,z:r,y:pe(s,r)+1.45};if(e>.942){let p=Xt(n+61,t+23),g=p>.965;return{t:"snowman",key:i,x:s,z:r,y:pe(s,r)-.1,ry:(Xt(n+4,t)-.5)*1.2,s:g?2.6:.9+Xt(n,t+8)*.3,gold:p<.035,giant:g}}return null}function yd(n,t){let e=Math.floor(n/rn),i=Math.floor(t/rn),s=e+","+i;if(s===ng&&!vs)return;ng=s,vs=!1;let r=zl.map(()=>0),a=0,o=0,l=0,c=0,h=0;Jn.length=0,Ys.length=0,Jr.length=0;let u=[0,0],f=0;$s=null;for(let[x,m]of[[0,0],[-1,0],[1,0],[0,-1],[0,1]]){let d=ed(n+x*130,t+m*130);if(!(!d||Math.hypot(d.x-n,d.z-t)>170)){$s=d,ff.position.set(d.x,d.y-.1,d.z),ff.rotation.y=d.a,Jn.push({x:d.x,z:d.z,r:2.6,h:99,kind:"xmas"});for(let M=0;M<rc;M++){let _=d.a+M/rc*Math.PI*2;Jn.push({x:d.x+Math.sin(_)*ac,z:d.z+Math.cos(_)*ac,r:.2,h:99,kind:"post"})}for(let M=0;M<5;M++){let _=d.a+(M+.5)/6*Math.PI*2,v=d.x+Math.sin(_)*20,I=d.z+Math.cos(_)*20,A=d.y-.1,C=_+Math.PI,P=Math.cos(C),b=Math.sin(C);Oe(Xs,h,v,A,I,C,1),Oe(Ha,h,v,A,I,C,1),Oe(Va,h,v+b*1.5,A+.12,I+P*1.5,C,1),Za.uO.value[h].set(v+1.6*P-.9*b,A+4.7,I-1.6*b-.9*P,1),Jn.push({x:v,z:I,r:3.3,h:99,kind:"cabin"}),h++}break}}ff.visible=!!$s;{let x=yc(n,t);if(x&&Math.hypot(x.x-n,x.z-t)<150){Oe(os,a++,x.x,pe(x.x,x.z),x.z,0,1.7);for(let m=0;m<6;m++){let d=x.key+"c"+m,M=x.x+Math.sin(m*1.047)*6,_=x.z+Math.cos(m*1.047)*6;ni.has(d)||Ys.push({key:d,x:M,z:_,y:pe(M,_)+1.5,i:c++})}}}let p=Math.floor(n/Ms),g=Math.floor(t/Ms);for(let x=-2;x<=2;x++)for(let m=-2;m<=2;m++){let d=id(p+x,g+m);if(!d||a>Vg-4)continue;let M=(_,v)=>[d.x+d.s*_+d.c*v,d.z+d.c*_-d.s*v];{for(let _ of[-Yl+1,-.4])for(let v of[-1,1]){let I=M(_,v*4.7);Oe(os,a++,I[0],pe(I[0],I[1]),I[1],d.a+(v>0?0:Math.PI),1)}[[5,1.9],[9.5,2.1],[14,.9]].forEach(([_,v],I)=>{let A=d.key+"c"+I,C=M(_,0);!ni.has(A)&&c<ja&&Ys.push({key:A,x:C[0],z:C[1],y:Math.max(pe(d.x,d.z)+v+.9,pe(C[0],C[1])+1.6),i:c++})})}}for(let x=-zr;x<=zr;x++)for(let m=-zr;m<=zr;m++){if(m*m+x*x>zr*zr)continue;let d=US(e+m,i+x);if(!d||d.key&&ni.has(d.key))continue;let{x:M,z:_,y:v,ry:I,s:A,v:C,key:P}=d;if(d.t==="tree"){let b=Math.hypot(M-n,_-t)>Nf?C+dS:C;if(r[b]>=Ng)continue;Oe(zl[b],r[b]++,M,v,_,I,A,d.rx,d.rz);let y=d.lit&&f<8;y&&Oe(Oa,f++,M,v,_,I,A,d.rx,d.rz),Jn.push({lit:y,x:M,z:_,r:(C>=3?.4:.9)*A,h:99,kind:"tree",key:P,v:C,s:A,ry:I})}else if(d.t==="rock"){if(o>=Og)continue;Oe(fs,o++,M,v,_,I,A),Jn.push({x:M,z:_,r:.8*A,h:.55*A,kind:"rock"})}else if(d.t==="crystal")c<ja&&Ys.push({key:P,x:M,z:_,y:v,i:c++});else if(d.t==="snowman"){if(l>=Bg)continue;Qn.setColorAt(l,d.gold?gS:xS),Oe(Qn,l++,M,v,_,I,A),Jn.push({x:M,z:_,r:d.giant?2.4:.95,h:99,kind:"snowman",key:P,gold:d.gold,giant:d.giant})}else if(d.t==="cabin"){if(h>=zi)continue;Oe(Xs,h,M,v,_,I,1),Oe(Ha,h,M,v,_,I,1),Oe(Va,h,M,v+.12,_+1.5,I,1);let b=Math.cos(I),y=Math.sin(I);Za.uO.value[h].set(M+1.6*b-.9*y,v+4.7,_-1.6*y-.9*b,1),Jn.push({x:M,z:_,r:3.3,h:99,kind:"cabin"}),h++}else if(d.t==="gift"){if(u[C]>=zf)continue;Oe(df[C],u[C]++,M,v,_,I,1),Jn.push({x:M,z:_,r:.7,h:1.3,kind:"gift",key:P})}else Jr.length<4&&Jr.push({key:P,x:M,z:_,y:v})}zl.forEach((x,m)=>{x.count=r[m],x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}),os.count=a,os.instanceMatrix.needsUpdate=!0,os.computeBoundingSphere(),fs.count=o,fs.instanceMatrix.needsUpdate=!0,fs.computeBoundingSphere(),Qn.instanceColor&&(Qn.instanceColor.needsUpdate=!0),df.forEach((x,m)=>{x.count=u[m],x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}),Oa.count=f,Oa.instanceMatrix.needsUpdate=!0,Oa.computeBoundingSphere(),Qn.count=l,Qn.instanceMatrix.needsUpdate=!0,Qn.computeBoundingSphere();for(let x of[Xs,Ha,Va])x.count=h,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere();for(let x=h;x<zi;x++)Za.uO.value[x].w=0;xs.count=c,bc.geometry.setDrawRange(0,c);for(let x of[...zl,...df,os,fs,Oa,Qn,Xs,Ha,Va,xs])x.visible=x.count>0}var qt=null,ti=null,_s=null,Gr=null,ys=!1;try{ys=localStorage.getItem(ra+".mute")==="1"}catch(n){}function Gf(n,t){let e=qt.createBuffer(1,qt.sampleRate*n,qt.sampleRate),i=e.getChannelData(0),s=0;for(let r=0;r<i.length;r++)s=s*.55+(Math.random()*2-1)*.45,i[r]=s*(t&&Math.random()<.012?4:1);return e}function Md(){var n;if(qt){(n=qt.resume)==null||n.call(qt);return}try{qt=new(window.AudioContext||window.webkitAudioContext),ti=qt.createGain(),ti.gain.value=ys?0:.85,ti.connect(qt.destination);let t=qt.createBufferSource();t.buffer=Gf(3,!0),t.loop=!0,Gr=qt.createBiquadFilter(),Gr.type="bandpass",Gr.frequency.value=600,Gr.Q.value=.8,_s=qt.createGain(),_s.gain.value=0,t.connect(Gr).connect(_s).connect(ti),t.start();let e=qt.createBufferSource();e.buffer=Gf(5),e.loop=!0;let i=qt.createBiquadFilter();i.type="lowpass",i.frequency.value=360;let s=qt.createGain();s.gain.value=.045;let r=qt.createOscillator(),a=qt.createGain();r.frequency.value=.06,a.gain.value=.03,r.connect(a).connect(s.gain),r.start(),e.connect(i).connect(s).connect(ti),e.start()}catch(t){qt=null}}var ig=[[7,3],[9,1],[7,2],[4,6],[7,3],[9,1],[7,2],[4,6],[14,4],[14,2],[11,6],[12,4],[12,2],[7,6],[9,4],[9,2],[12,3],[11,1],[9,2],[7,3],[9,1],[7,2],[4,6],[9,4],[9,2],[12,3],[11,1],[9,2],[7,3],[9,1],[7,2],[4,6],[14,4],[14,2],[17,3],[14,1],[11,2],[12,6],[16,6],[12,2],[7,2],[4,2],[7,3],[5,1],[2,2],[0,12]],sg=0,yn=0,vf=0,kr=null,FS=[[0,4,7,11,14],[-3,0,4,7,12],[5,9,12,16,19],[-5,2,7,11,14]],OS=[[-3,0,4,7,11],[-7,0,5,9,12],[0,4,7,11,16],[-8,-1,4,7,11]];function BS(){if(!qt||!Te||qt.state!=="running")return;if(!kr){kr=qt.createGain(),kr.gain.value=.5,kr.connect(ti);let e=qt.createDelay(1),i=qt.createGain(),s=qt.createBiquadFilter();e.delayTime.value=.46,i.gain.value=.42,s.type="lowpass",s.frequency.value=2200,kr.connect(e),e.connect(s),s.connect(i),i.connect(e),s.connect(ti)}yn<qt.currentTime&&(yn=qt.currentTime+.1);let n=(e,i,s,r,a)=>{let o=qt.createOscillator(),l=qt.createGain();o.type=a,o.frequency.value=261.63*Math.pow(2,e/12),l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(r,i+(a==="sine"&&s>3?1.4:.008)),l.gain.exponentialRampToValueAtTime(1e-4,i+s),o.connect(l),l.connect(kr),o.start(i),o.stop(i+s+.05)},t=$s&&Math.hypot(T.x-$s.x,T.z-$s.z)<65;for(t||(sg=0);yn<qt.currentTime+.6;){if(t){let[r,a]=ig[sg++%ig.length],o=a*.3;n(r+12,yn,Math.max(1.6,o*1.3),.075,"sine"),n(r+24,yn,.6,.016,"triangle"),a>=2&&n((r+48)%12-12,yn,o*1.5,.035,"sine"),yn+=o;continue}let e=bn>.3&&bn<.84?OS:FS,i=e[(vf>>4)%4],s=vf%16;if(s===0&&(n(i[0]-12,yn,7,.1,"sine"),n(i[2]-12,yn,7,.06,"sine"),n(i[1],yn,7,.04,"sine")),s%2===0?Math.random()<.62:Math.random()<.16){let r=i[Math.floor(Math.random()*5)]+12;n(r,yn,1.9,.06,"sine"),n(r+12,yn,.7,.014,"triangle")}yn+=.4,vf++}}setInterval(BS,200);function Qe(n,t,e,i,s,r){if(!qt)return;let a=qt.createOscillator(),o=qt.createGain(),l=qt.currentTime+t;a.type=s||"sine",a.frequency.setValueAtTime(n,l),r&&a.frequency.exponentialRampToValueAtTime(r,l+e),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(i,l+.01),o.gain.exponentialRampToValueAtTime(1e-4,l+e),a.connect(o).connect(ti),a.start(l),a.stop(l+e+.05)}function ss(n,t,e){if(!qt)return;let i=qt.createBufferSource();i.buffer=Gf(t);let s=qt.createBiquadFilter();s.type="lowpass",s.frequency.value=e||1400;let r=qt.createGain(),a=qt.currentTime;r.gain.setValueAtTime(n,a),r.gain.exponentialRampToValueAtTime(1e-4,a+t),i.connect(s).connect(r).connect(ti),i.start()}var Mn={crystal(){[1568,2093,2637,3136].forEach((n,t)=>Qe(n,t*.06,1.1,.09))},thud(n){Qe(120,0,.35,.35*n,"sine",45),ss(.22*n,.45)},smash(){Qe(90,0,.5,.35,"sine",40),ss(.5,1,1800),Qe(660,.12,.6,.05),Qe(990,.2,.6,.04)},bump(n){Qe(150,0,.3,.4*n,"sine",55),Qe(420,0,.12,.1*n,"triangle",200),ss(.4*n,.5,1600)},slam(n){Qe(62,0,.7,.5*n,"sine",28),Qe(190,0,.18,.22*n,"triangle",60),ss(.55*n,.9,2200),ss(.3*n,.35,5200)},lose(){[523,440,349].forEach((n,t)=>Qe(n,t*.11,.5,.08,"triangle"))},tree(){Qe(70,0,.6,.4,"sine",35),ss(.35,.9,900)},goal(){[784,988,1175,1568].forEach((n,t)=>Qe(n,t*.09,.7,.09,"triangle"))},jump(){ss(.12,.25,2400)},land(n){Qe(80,0,.25,.25*n,"sine",40),ss(.18*n,.35,900)}},cc=nt("mute");function Kg(){cc.classList.toggle("off",ys),cc.setAttribute("aria-label",ys?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30"),ti&&(ti.gain.value=ys?0:.85)}function Qg(){ys=!ys;try{localStorage.setItem(ra+".mute",ys?"1":"0")}catch(n){}Md(),Kg()}cc.onclick=()=>{Qg(),cc.blur()};Kg();var gi={},hc={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"},Yr=0;addEventListener("keydown",n=>{if(n.code==="Escape"&&xi.length&&!Te){Ec();return}if(!(n.target.tagName==="INPUT"||n.target.tagName==="TEXTAREA"||n.target.tagName==="BUTTON"&&!Te&&(n.code==="Space"||n.code==="Enter"))){if(!Te&&!GS()){n.code==="Escape"&&cn&&pc();return}hc[n.code]?(gi[hc[n.code]]=1,n.preventDefault(),!Te&&Xf&&!n.repeat&&na()):n.code==="Space"?(n.preventDefault(),!Te&&Xf?na():Yr=.15):n.code==="Escape"||n.code==="KeyP"?pc():n.code==="KeyM"&&Qg()}});addEventListener("keyup",n=>{hc[n.code]&&(gi[hc[n.code]]=0)});addEventListener("blur",()=>{for(let n in gi)gi[n]=0});var Kr=nt("joy"),jg=Kr.firstElementChild,zS=nt("jump");_c&&(document.body.classList.add("touch"),nt("keys").textContent="\uC67C\uCABD\uC744 \uB04C\uBA74 \uAD74\uB9AC\uAE30 \xB7 \uC624\uB978\uCABD\uC744 \uB04C\uBA74 \uD654\uBA74 \uB3CC\uB9AC\uAE30");zS.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),Yr=.15});var je=null,Sn=null,kn=0,uc=4.6;ke.domElement.addEventListener("pointerdown",n=>{if(!(!Te||n.pointerType==="mouse"&&n.button!==0&&n.button!==2)){try{ke.domElement.setPointerCapture(n.pointerId)}catch(t){}n.pointerType!=="mouse"&&!je&&n.clientX<innerWidth*.5?(je={id:n.pointerId,x:n.clientX,y:n.clientY,dx:0,dy:0},Kr.style.display="block",Kr.style.left=n.clientX+"px",Kr.style.top=n.clientY+"px",jg.style.transform=""):Sn||(Sn={id:n.pointerId,x:n.clientX,y:n.clientY})}});ke.domElement.addEventListener("contextmenu",n=>n.preventDefault());function Sd(){je=Sn=null,Kr.style.display="none"}addEventListener("blur",Sd);addEventListener("pointermove",n=>{if(Sn&&n.pointerId===Sn.id){kn-=(n.clientX-Sn.x)*.006,uc=Math.max(2,Math.min(13,uc+(n.clientY-Sn.y)*.035)),Sn.x=n.clientX,Sn.y=n.clientY;return}if(!je||n.pointerId!==je.id)return;let t=n.clientX-je.x,e=n.clientY-je.y,i=Math.hypot(t,e),s=52;i>s&&(t*=s/i,e*=s/i),je.dx=t/s,je.dy=e/s,jg.style.transform=`translate(${t}px,${e}px)`});var t0=n=>{Sn&&n.pointerId===Sn.id&&(Sn=null),je&&n.pointerId===je.id&&(je=null,Kr.style.display="none")};addEventListener("pointerup",t0);addEventListener("pointercancel",t0);var qe=0,fc=new L,dc=new L,_f=new L,yf=new L,to=3.4,Wf=1.6,kS=.0035,T={x:Lt.x||0,z:Lt.z||0,y:0,vx:0,vz:0,vy:0,ground:!0,air:0,r:Math.min(Lt.r||1,to),rt:Math.min(Lt.r||1,to),ice:0},wc=()=>({dist:0,since:0,bonus:0}),hn=Object.assign(wc(),Lt.run),ps=Lt.days||0,ds=()=>Math.min(5,1+Math.min(2,hn.since/250)+hn.bonus),Wr=n=>{hn.bonus=Math.min(2,hn.bonus+n)};function HS(){ds()>=1.3&&ii("\uCFF5! \uBC30\uC728\uC774 \uCC98\uC74C\uC73C\uB85C \uB3CC\uC544\uAC14\uC5B4\uC694"),hn.since=hn.bonus=0}var Mf={gift:"\uC120\uBB3C \uC0C1\uC790",gold:"\uD669\uAE08 \uB208\uC0AC\uB78C",giant:"\uAC70\uB300 \uB208\uC0AC\uB78C",lit:"\uAF2C\uB9C8\uC804\uAD6C \uB098\uBB34",star:"\uB5A8\uC5B4\uC9C4 \uBCC4",santa:"\uC0B0\uD0C0 \uC370\uB9E4",village:"\uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uB9C8\uC744",peak:"\uC0B0\uAF2D\uB300\uAE30"};function rs(n,t,e){let i=Math.round(t*ds());(!Lt.found||typeof Lt.found!="object")&&(Lt.found={}),Lt.found[n]=(Lt.found[n]||0)+1,Xr(i),ii(`${e} +${ai(i)}`),Mn.goal()}var Vl=new Set,Te=!1,ms=!1,cn=!1,Xf=!1,ei=0,tc=0,gg,bn=(gg=Lt.dayT)!=null?gg:.08,rg=540,xg,Nn=(xg=window.claude)==null?void 0:xg.hot,vg;(vg=Nn==null?void 0:Nn.snapshot)==null||vg.call(Nn,()=>Tt.on?{}:{run:hn,x:T.x,z:T.z,dayT:bn});function ii(n,t,e){let i=nt("toast");if(i.textContent=n,i.classList.toggle("big",!!e),e){let s=document.createElement("b");s.className=e.n>0?"":"bad",s.textContent=(e.n>0?"+":"\u2212")+ai(Math.abs(e.n)),s.style.fontSize=Math.round(34+e.p*30)+"px",i.insertBefore(s,i.firstChild)}if(t){let s=document.createElement("small");s.textContent=t,i.appendChild(s)}i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),tc=t?2.4:1.7}function Xr(n){let t=Lt.week&&Lt.week.w;Lt.total+=n,Lt.week=hf(Lt.week,n,Js()),Lt.best=Math.max(Lt.best,Lt.week.s),t&&t!==Lt.week.w&&Te&&ii("\uC0C8\uB85C\uC6B4 \uD55C \uC8FC\uAC00 \uC2DC\uC791\uB410\uC5B4\uC694")}function cs(n){let t=T.rt;T.rt=Math.max(1,Math.min(to,T.rt+n)),t<Wf&&T.rt>=Wf&&ii("\uC774\uC81C \uB098\uBB34\uB3C4 \uB118\uAE38 \uC218 \uC788\uC5B4\uC694")}var VS="https://jinyungstudio-source.github.io/snow-roll/",Ks=!!window.claude||/claudeusercontent|claude\.ai/.test(location.hostname),e0=["home","together","room","rank","friends","person","nameV","report","inbox","loginV","newsV","askV"],eo=e0.slice(3),pi="home",ag=0,xi=[];function Qs(n){pi=n,e0.forEach(t=>{nt(t).hidden=t!==n}),eo.indexOf(n)<0&&(xi.length=0),nt("veil").classList.toggle("deep",eo.indexOf(n)>=0),nt("veil").scrollTop=0,ea(""),nt("top").hidden=n!=="home"}function n0(n){if(n===pi)return;xi.push(pi);let t=xi.slice();Qs(n),xi.splice(0,xi.length,...t);let e=nt(n).querySelector("h2");e&&e.focus()}function Ec(){let n=xi.pop()||"home",t=xi.slice();Qs(n),xi.splice(0,xi.length,...t),eo.indexOf(n)>=0?ri.refresh():oa()}function ea(n){de(nt("note"),n),clearTimeout(ag),n&&(ag=setTimeout(()=>de(nt("note"),""),6e3))}document.querySelectorAll(".back").forEach(n=>{n.onclick=Ec});var GS=()=>!nt("home").hidden,i0=()=>{let n=Object.keys(Mf).filter(t=>Lt.found&&Lt.found[t]);return n.length?`\uD76C\uADC0\uD55C \uAC83 ${n.length}/${Object.keys(Mf).length} \xB7 `+n.map(t=>Mf[t]).join(", "):""};function oa(){let n=!!sa();de(nt("rec"),Lt.total>0?`\uC774\uBC88 \uC8FC ${ai(Ss())}\uC810 \xB7 \uB204\uC801 ${ai(Lt.total)}\uC810`:""),de(nt("found"),n?"":i0()),nt("reset").hidden=n||!(Lt.total>0),nt("keys").hidden=Lt.total>500,de(nt("go"),ms?"\uACC4\uC18D \uAD74\uB9AC\uAE30":Lt.total>0?"\uC774\uC5B4\uC11C \uAD74\uB9AC\uAE30":"\uD63C\uC790 \uAD74\uB9AC\uAE30")}var og=0;function WS(n){de(nt("hint"),n),nt("hint").classList.add("show"),clearTimeout(og),og=setTimeout(()=>nt("hint").classList.remove("show"),9e3)}function na(){Md(),cn||WS(Tt.on?"\uB354 \uBE60\uB978 \uCABD\uC774 \uC810\uC218\uB97C \uBE8F\uC5B4\uC694. \uC138\uAC8C \uBD80\uB52A\uD790\uC218\uB85D \uB9CE\uC774!":"\uAD74\uB9B4\uC218\uB85D \uCEE4\uC838\uC694. \uCEE4\uC9C0\uBA74 \uB098\uBB34\uB3C4 \uB118\uAE38 \uC218 \uC788\uC5B4\uC694."),Te=!0,ms=!1,cn=!0,document.body.classList.add("playing"),nt("top").hidden=!0,nt("veil").classList.add("off"),nt("hud").classList.add("on"),Rc()}function pc(){if(cn){ms=!ms,Te=!ms,Sd();for(let n in gi)gi[n]=0;ms?(Tt.on||_s==null||_s.gain.setTargetAtTime(0,qt.currentTime,.03),tr(!0),oa(),Qs(Tt.on?"room":"home"),de(nt("lead"),"\uC7A0\uC2DC \uBA48\uCDC4\uC5B4\uC694. \uB208\uC740 \uACC4\uC18D \uB0B4\uB9AC\uACE0 \uC788\uC5B4\uC694."),document.body.classList.remove("playing"),nt("veil").classList.remove("off"),Rc(),nt(Tt.on?"back":"go").focus()):na()}}nt("go").onclick=nt("back").onclick=n=>{n.currentTarget.blur(),na()};nt("pause").onclick=()=>{nt("pause").blur(),pc()};var Gl=!1;nt("reset").onclick=()=>{if(!Gl){Gl=!0,de(nt("reset"),"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uAE30\uB85D\uC774 \uBAA8\uB450 \uC9C0\uC6CC\uC838\uC694"),setTimeout(()=>{Gl=!1,de(nt("reset"),"\uAE30\uB85D \uC9C0\uC6B0\uAE30")},4e3);return}s0(),Gl=!1,de(nt("reset"),"\uAE30\uB85D \uC9C0\uC6B0\uAE30"),oa()};function s0(){Lt=jf(),hn=wc(),r0(0,0,0),Ja(),so()}function r0(n,t,e,i){i||(T.r=T.rt=1),ni.clear(),bd(n,t,e)}function bd(n,t,e){Object.assign(T,{x:n,z:t,vx:0,vz:0,vy:0,ground:!0,air:0}),T.y=vc(n,t),on.length=0,gc=Tt.on?Tt.now()+2e3:0,kn=e,uc=4.6,Sd(),vs=!0,cd(n,t,!0),fd(n,t,!0),yd(n,t),fc.set(n+Math.sin(e)*12,T.y+5,t+Math.cos(e)*12),dc.set(n,T.y+1,t)}var Tc=!1;function tr(n){return Tc||(Lt.x=T.x,Lt.z=T.z,Lt.dayT=bn),Lt.r=T.rt,Lt.run=Object.assign({},hn),Ja(),Bi?Bi.save(n===!0):Promise.resolve()}setInterval(()=>{Te&&tr()},3e3);addEventListener("visibilitychange",()=>{document.hidden&&(tr(!0),Te&&!Tt.on&&pc())});addEventListener("pagehide",()=>tr(!0));var XS=130,ia=["#ff8f8f","#7fc4ff","#ffd27a","#9be39b","#c9a4ff","#ffa86b","#7fe3da","#ff9fd2"],Be=new Map,Bn=new Map,mc=new Map,qf="",Tt={on:!1,slot:-1,code:"",plaza:!1},Bi=null,Wl=null,lg=(document.currentScript&&document.currentScript.src||"").split("?")[1]||"";function Ac(){return Wl||(Wl=new Promise((n,t)=>{let e=document.createElement("script");e.src="online.bundle.js"+(lg?"?"+lg:""),e.onload=n,e.onerror=()=>{Wl=null,e.remove(),t(new Error("load"))},document.head.appendChild(e)}).then(()=>{Tt=window.SnowOnline.createNet(qS),Bi=window.SnowOnline.createAccount(vb)})),Wl}var qS={status(n){if(qf=n,n==="full"){if(cn){Cd();return}Ad("\uC774 \uBC29\uC740 \uC5EC\uB35F \uBA85\uC774 \uB2E4 \uCC3C\uC5B4\uC694. \uB2E4\uB978 \uBC29\uC744 \uB9CC\uB4E4\uC5B4 \uC8FC\uC138\uC694.");return}n==="offline"&&!cn&&de(nt("msg"),"\uC5F0\uACB0 \uC11C\uBC84\uC5D0 \uB2FF\uC9C0 \uC54A\uC544\uC694. \uC778\uD130\uB137\uC744 \uD655\uC778\uD558\uB294 \uB3D9\uC548 \uACC4\uC18D \uC2DC\uB3C4\uD560\uAC8C\uC694."),xc()},roster(n){let t=new Map(n.map(i=>[i[0],Il(i[1])?"\uB208\uB369\uC774":i[1]]));mc=new Map(n.map(i=>[i[0],i[2]])),cn&&t.forEach((i,s)=>{s!==Tt.slot&&!Bn.has(s)&&Bn.size&&ii(`${i} \uB2D8\uC774 \uB4E4\uC5B4\uC654\uC5B4\uC694`)}),Bn=t,Be.forEach((i,s)=>{Bn.has(s)||KS(s)}),vi.material.color.set(16054269).lerp(new Dt(ia[Tt.slot]),.22);let e=nt("members");e.textContent="",Bn.forEach((i,s)=>{let r=document.createElement("li"),a=document.createElement("i");if(a.style.background=ia[s],r.append(a,i+(s===Tt.slot?" (\uB098)":"")),s!==Tt.slot){let o=document.createElement("button");o.type="button",o.className="t",o.textContent="\uC606\uC73C\uB85C \uAC00\uAE30",o.setAttribute("aria-label",i+" \uC606\uC73C\uB85C \uAC00\uAE30"),o.onclick=()=>YS(s);let l=o.cloneNode();l.textContent="\uD504\uB85C\uD544",l.setAttribute("aria-label",i+" \uD504\uB85C\uD544"),l.onclick=()=>ri.person(mc.get(s),i),r.append(o,l)}e.appendChild(r)}),xc()},state(n,t){Bn.has(n)&&JS(n).push(t)},joined(n){hb(n)},hit(n,t){Be.has(n)&&Td.receive(n,t)},take(n,t,e){if(ni.has(n))return;ni.add(n),vs=!0;let i=e&&Jn.find(s=>s.key===n);i&&c0(i,Math.sin(t),Math.cos(t))},mine(){let n=on.length?on[on.length-1].t:Tt.now(),t=[T.x,T.y,T.z,T.vx,T.vz,T.r,T.ground?1:0,Ed()?1:wd()?2:0,T.vy,Math.floor(Ss())].map(e=>Math.round(e*100)/100);return t.push(Math.round(n)%1e7,...Am(on).map(e=>Math.round(e*10)/10)),t.t=n,t},near(){let n=1e9;return Be.forEach(t=>{t.s&&t.away!==1&&(n=Math.min(n,Math.hypot(t.x-T.x,t.z-T.z)))}),n}};function a0(n,t){let e=Math.max(0,Tt.slot)/8*Math.PI*2;return[n+Math.sin(e)*12,t+Math.cos(e)*12,e]}function YS(n){let t=Be.get(n);!t||!t.s||(bd(...a0(t.x,t.z)),na())}var Sf=[];function ZS(){let n=[{k:Tt.slot,v:Math.floor(Ss())}];Be.forEach((e,i)=>n.push({k:i,v:e.score})),n.sort((e,i)=>i.v-e.v||e.k-i.k),n.forEach((e,i)=>{e.n=i+1});let t=Bn.size<2?[]:n.filter(e=>e.n<=3||e.k===Tt.slot);for(;Sf.length<t.length;){let e=document.createElement("li"),i={li:e,n:document.createElement("b"),i:document.createElement("i"),t:document.createElement("span"),v:document.createElement("em")};e.append(i.n,i.i,i.t,i.v),nt("board").appendChild(e),Sf.push(i)}nt("board").className=t.length?"":"none",Sf.forEach((e,i)=>{let s=t[i];e.li.hidden=!s,s&&(de(e.n,s.n),de(e.t,Bn.get(s.k)||""),de(e.v,ai(s.v)),e.i.style.background=ia[s.k],e.li.className=s.k===Tt.slot?"me":"")})}var Yf=n=>n.air?Math.max(pe(n.x,n.z)+n.r*.6,n.y):pe(n.x,n.z)+n.r*.95-.3,$S=$r(1,64,48,.085),cg=new Je,hg=new L,Hr=new L;function JS(n){let t=Be.get(n);if(t)return t;let e=new xe($S,ud.clone());e.material.color.set(16054269).lerp(new Dt(ia[n]),.22),e.castShadow=e.receiveShadow=!0,e.visible=!1,he.add(e);let i=document.createElement("div"),s=document.createElement("i"),r=document.createElement("span");return s.style.background=ia[n],i.append(s,r),nt("tags").appendChild(i),t={k:n,m:e,tag:i,n:r,x:0,y:0,z:0,vx:0,vz:0,r:1,rr:1,air:0,away:0,score:0,s:null,ex:0,ey:0,ez:0,was:null,hold:0,kmh:0,st:0,push(a){let o={t:a[10],x:a[0],y:a[1],z:a[2],vx:a[3],vy:a[8],vz:a[4],r:Math.max(.8,Math.min(to,a[5])),air:a[6]?0:1,ax:a[11],az:a[12]};if(t.score=Math.max(0,Math.floor(a[9])),t.away=a[7],o.t<t.hold)return;let l=Pl(o,Tt.now());!t.s||Math.hypot(l.x-t.x,l.z-t.z)>25?(t.ex=t.ey=t.ez=0,t.x=l.x,t.z=l.z,t.y=Yf(l),t.rr=o.r,t.was=null,e.visible=!0):(t.ex=t.x-l.x,t.ez=t.z-l.z,t.ey=t.y-Yf(l)),t.s=o}},Be.set(n,t),t}function KS(n){let t=Be.get(n);t&&(Td.forget(n),he.remove(t.m),t.m.material.dispose(),t.tag.remove(),Be.delete(n))}function QS(n){Be.forEach(t=>{if(!t.s)return;let e=Pl(t.s,Tt.now()),i=Math.exp(-n*12),s=t.x,r=t.z;t.was={x:t.x,y:t.y,z:t.z},t.ex*=i,t.ey*=i,t.ez*=i,t.vx=e.vx,t.vz=e.vz,t.vy=e.vy,t.air=e.air,t.r=e.r,t.x=e.x+t.ex,t.z=e.z+t.ez,t.y=Yf(e)+t.ey,t.rr+=(t.r-t.rr)*Math.min(1,n*5);let a=t.x-s,o=t.z-r,l=Math.hypot(a,o);l>1e-4&&(hg.set(o/l,0,-a/l),cg.setFromAxisAngle(hg,l/t.rr),t.m.quaternion.premultiply(cg)),t.m.position.set(t.x,t.y,t.z),t.m.scale.setScalar(t.rr),t.st+=l,t.st>.3&&!t.air&&(t.st=0,Math.abs(t.x-T.x)<60&&Math.abs(t.z-T.z)<60&&js(t.x,t.z)<td&&Uf(t.x,t.z,1.1*t.rr,.5))})}function jS(){Be.forEach((n,t)=>{Hr.set(n.x,n.y+n.rr+.9,n.z).project(ae);let e=n.s&&Te&&Hr.z<1&&Math.abs(Hr.x)<1.1&&Math.abs(Hr.y)<1.1;n.tag.style.opacity=e?1:0,e&&(n.tag.style.transform=`translate(${((Hr.x*.5+.5)*innerWidth).toFixed(1)}px,${((.5-Hr.y*.5)*innerHeight).toFixed(1)}px) translate(-50%,-100%)`);let i=Math.hypot(n.x-T.x,n.z-T.z);de(n.n,`${Bn.get(t)||""}${n.away===1?" \xB7 \uC26C\uB294 \uC911":n.away===2?" \xB7 \uBCF4\uD638 \uC911":i<=60?` \xB7 ${n.kmh} km/h`:i>60?` \xB7 ${ai(Math.round(i/10)*10)} m`:""}`)})}var tb=nt("radar"),Fe=tb.getContext("2d");function eb(){let e=104/XS,i=Math.cos(kn),s=Math.sin(kn);Fe.clearRect(0,0,240,240),Fe.fillStyle="rgba(24,38,74,.42)",Fe.beginPath(),Fe.arc(120,120,116,0,7),Fe.fill(),Fe.strokeStyle="rgba(255,255,255,.5)",Fe.lineWidth=3,Fe.beginPath(),Fe.arc(120,120,104,0,7),Fe.stroke();let r=(a,o,l,c,h)=>{a-=T.x,o-=T.z;let u=(a*i-o*s)*e,f=(a*s+o*i)*e,p=Math.hypot(u,f),g=108;p>g&&(u*=g/p,f*=g/p),Fe.fillStyle=c,Fe.beginPath(),h?(Fe.moveTo(120+u,120+f-13),Fe.lineTo(120+u+10,120+f+10),Fe.lineTo(120+u,120+f+5),Fe.lineTo(120+u-10,120+f+10)):Fe.arc(120+u,120+f,4+l*3.2,0,7),Fe.fill()};Be.forEach((a,o)=>{a.s&&r(a.x,a.z,a.r,ia[o])}),r(T.x,T.z,T.r,"#fff",!0)}var on=[],Zf=new Set,gc=0,$f=0,qa=0,Jf=0,Zr=0,wd=()=>Tt.now()<gc,Ed=()=>document.hidden||$f>1.2,o0=()=>({t:Tt.now(),x:T.x,y:T.y,z:T.z,vx:T.vx,vy:T.vy,vz:T.vz,r:T.r,air:T.ground?0:1,guard:wd()?1:0});function nb(n){for($f=Te?0:$f+n,on.push(o0());on.length>2&&on[0].t<on[on.length-1].t-1500;)on.shift()}function ib(){let n=Math.floor(Ss());return Be.forEach(t=>{n=Math.max(n,t.score)}),n}var Td=Dm({slot:()=>Tt.slot,now:()=>Tt.now(),send:(n,t)=>Tt.hit(n,t),at:n=>Cm(on,n),info:n=>{let t=Math.floor(Ss());return{score:t,guard:wd()?1:0,grudge:Zf.has(mc.get(n))?1:0,streak:qe<Jf?qa:0,top:t>0&&t>=ib()?1:0,away:Ed()}},bounce:rb,result:ob});function sb(){let n=on[on.length-1],t=o0();!n||Ed()||Be.forEach((e,i)=>{if(!e.s||!e.m.visible||e.away===1)return;let s=T.r+e.r,r=e.was||e,a=Rm({x:n.x-r.x,y:n.y-r.y,z:n.z-r.z},{x:T.x-e.x,y:T.y-e.y,z:T.z-e.z},s);if(a<0)return;let o=(x,m)=>x+(m-x)*a,l=Object.assign({},t,{t:o(n.t,t.t),x:o(n.x,T.x),y:o(n.y,T.y),z:o(n.z,T.z)}),c={x:o(r.x,e.x),y:o(r.y,e.y),z:o(r.z,e.z),vx:e.vx,vy:e.vy,vz:e.vz,r:e.r,air:e.air};(-((l.vx-c.vx)*(l.x-c.x)+(l.vz-c.vz)*(l.z-c.z))>0||l.air&&l.vy<-3)&&Td.touch(i,l,c);let h=T.x-e.x,u=T.z-e.z,f=T.y-e.y,p=Math.hypot(h,u)||.01,g=Math.sqrt(Math.max(0,s*s-f*f))-p;g>0&&(T.x+=h/p*g*.5,T.z+=u/p*g*.5)})}function rb(n,t,e){let i=Be.get(n),s=Math.hypot(t.x-e.x,t.z-e.z)||.01,r=(t.x-e.x)/s,a=(t.z-e.z)/s,o=Math.max(0,-((t.vx-e.vx)*r+(t.vz-e.vz)*a)),l=Math.max(0,e.air?-e.vy:0,t.air?-t.vy:0),c=Math.min(1,Math.max(o,l*1.4)/28),h=t.r*t.r,u=e.r*e.r,f=(1.8*o+3+l*.6)/(1/h+1/u),p=Math.max(-1,Math.min(1,(Fr(t)-Fr(e))/9)),g=Math.min(30,f/h*(1-.72*p)),x=Math.min(30,f/u*(1+.6*p));if(T.vx+=r*g,T.vz+=a*g,t.y-e.y>.5*(t.r+e.r)?(T.vy=7+c*4,T.ground=!1,T.air=0):p<0&&c>.3&&T.ground&&(T.vy=3+c*6*-p,T.ground=!1,T.air=0),i&&i.s){i.hold=t.t,i.s={t:t.t,x:e.x,y:e.y,z:e.z,vx:e.vx-r*x,vy:e.vy,vz:e.vz-a*x,r:e.r,air:0,ax:0,az:0};let _=Pl(i.s,Tt.now());i.ex=i.x-_.x,i.ez=i.z-_.z,i.ey=0}Tt.sync();let m=(t.x*e.r+e.x*t.r)/(t.r+e.r),d=(t.z*e.r+e.z*t.r)/(t.r+e.r),M=(t.y+e.y)/2;an(m,M,d,24+c*90,3+c*5,.4+c*.3),c>.35&&PS(m,pe(m,d)+.4,d,30+Math.round(c*40),7+c*11,.5+c*.35),c>.5?Mn.slam(c):Mn.bump(.35+c),ql||(ei=Math.max(ei,.15+c*.95),Zr=Math.max(Zr,c))}var ab={head:"\uC815\uBA74\uC73C\uB85C \uCF85!",side:"\uC606\uAD6C\uB9AC \uCF85!",rear:"\uB4A4\uC5D0\uC11C \uCF85!",slam:"\uC704\uC5D0\uC11C \uB0B4\uB824\uCC0D\uAE30!"};function ob(n,t){if(!Tt.on)return;let e=Be.get(n),i=mc.get(n),s=Bn.get(n)||"\uB204\uAD70\uAC00",r=l=>Math.round(l*3.6),a=`${r(t.me)} \uB300 ${r(t.them)} km/h`;if(!t.win){t.power>.3&&ii("\uB9C9\uC0C1\uB9C9\uD558! \uC810\uC218\uB294 \uADF8\uB300\uB85C\uC608\uC694",a);return}if(t.bits&cf){t.win>0&&ii(`${s} \uB2D8\uC740 \uC7A0\uAE50 \uBCF4\uD638\uBC1B\uACE0 \uC788\uC5B4\uC694`);return}let o=t.win>0?t.n:-Math.min(t.n,Math.floor(Ss()));if(o){if(Lt.week=hf(Lt.week,o,Js()),Lt.best=Math.max(Lt.best,Lt.week.s),so(),o>0){qa=qe<Jf?qa+1:1,Jf=qe+15,Zf.delete(i),gc=0,cs(.03+t.power*.12),Wr(.1+t.power*.3);let l=t.bits&af?"\uBCF5\uC218 \uC131\uACF5!":t.bits&rf&&Be.size>1?"1\uB4F1\uC744 \uC7A1\uC558\uC5B4\uC694!":t.bits&lf?"\uC791\uC740 \uACE0\uCD94\uAC00 \uB9F5\uB2E4!":t.bits&of?`${qa}\uBC88 \uC5F0\uC18D!`:ab[t.kind];ii(`${l} ${s}\uC5D0\uAC8C\uC11C \uBE8F\uC5C8\uC5B4\uC694`,a,{n:o,p:t.power}),Mn.goal()}else qa=0,Zf.add(i),gc=Tt.now()+3e3,cs(-T.rt*(.03+t.power*.15)),ii(`${s}\uC5D0\uAC8C \uBE8F\uACBC\uC5B4\uC694`,`${a} \xB7 \uB418\uAC1A\uC73C\uBA74 1.5\uBC30`,{n:o,p:t.power}),Mn.lose();e&&lb(o>0?e:T,o>0?T:e,t.power)}}var l0=36,mi=new gn($r(1,14,10,.2),ud,l0),fi=[];mi.count=0;mi.visible=!1;mi.frustumCulled=!1;mi.castShadow=!0;he.add(mi);function lb(n,t,e){let i=Math.round(6+e*20);for(let s=0;s<i;s++){fi.length>=l0&&fi.shift();let r=Math.random()*6.283,a=3+Math.random()*5;fi.push({x:n.x,y:n.y+.4,z:n.z,vx:Math.cos(r)*a,vy:4+Math.random()*6,vz:Math.sin(r)*a,s:.12+Math.random()*(.12+e*.2),a:0,w:.35+Math.random()*.35,to:t,sp:Math.random()*6})}}function cb(n){if(!fi.length){mi.visible=!1;return}for(let t=fi.length-1;t>=0;t--){let e=fi[t];if(e.a+=n,e.a<e.w)e.vy-=16*n,e.x+=e.vx*n,e.y=Math.max(pe(e.x,e.z)+e.s,e.y+e.vy*n),e.z+=e.vz*n;else{let i=Math.min(1,n*(4+(e.a-e.w)*26));e.x+=(e.to.x-e.x)*i,e.y+=(e.to.y-e.y)*i,e.z+=(e.to.z-e.z)*i,(Math.hypot(e.to.x-e.x,e.to.y-e.y,e.to.z-e.z)<.7||e.a>2)&&fi.splice(t,1)}}fi.forEach((t,e)=>Oe(mi,e,t.x,t.y,t.z,t.sp+t.a*5,t.s,t.a*7)),mi.count=fi.length,mi.visible=fi.length>0,mi.instanceMatrix.needsUpdate=!0}function c0(n,t,e){let i=pe(n.x,n.z);if(n.kind==="gift")an(n.x,i+.8,n.z,70,5,.4);else if(n.kind==="snowman"){let s=n.giant?2.4:1;an(n.x,i+.9*s,n.z,110,5.5*s,.75*s),an(n.x,i+2.6*s,n.z,60,4.5*s,.55*s)}else n.kind==="tree"&&(AS(n,t,e),an(n.x,i+2.5,n.z,60,3,.6))}function hb(n){if(Tc=!0,nt("hud").classList.add("multi"),Bi.setRoom(Tt.code),r0(...n?a0(n[0],n[1]):[0,0,0],!0),!Tt.plaza)try{history.replaceState(null,"","#"+Tt.code)}catch(t){}de(nt("codeL"),Tt.plaza?"\uAC19\uC774 \uAD74\uB9AC\uB294 \uC911":"\uBC29 \uCF54\uB4DC"),de(nt("code"),Tt.plaza?"\uBAA8\uB450\uC758 \uB208\uBC2D":Tt.code),nt("code").classList.toggle("word",Tt.plaza),nt("copy").hidden=Tt.plaza,na(),xc()}function xc(){let n=Tt.on&&(qf==="connecting"||qf==="offline");de(nt("wait"),Tt.on?n?"\uB2E4\uC2DC \uC5F0\uACB0\uD558\uB294 \uC911":Bn.size<2?Tt.plaza?"\uBAA8\uB450\uC758 \uB208\uBC2D \xB7 \uC9C0\uAE08\uC740 \uD63C\uC790\uC608\uC694":`\uBC29 ${Tt.code} \xB7 \uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911`:"":""),nt("invite").hidden=!(Tt.on&&!Tt.plaza&&!n&&Bn.size<2)}function Ad(n){Qs("together"),nt("nameBox").hidden=!!(sa()&&sa().name),de(nt("msg"),n||""),ec(!1)}function ec(n){nt("plaza").disabled=nt("make").disabled=nt("join").disabled=n}var Qr="";try{Qr=localStorage.getItem(ra+".name")||""}catch(n){}nt("name").value=Qr;var ub=["\uD3EC\uADFC\uD55C","\uBC18\uC9DD\uC774\uB294","\uC878\uB9B0","\uB290\uAE0B\uD55C","\uB3D9\uADF8\uB780","\uC218\uC90D\uC740","\uC529\uC529\uD55C","\uACE0\uC694\uD55C","\uD3ED\uC2E0\uD55C","\uC6A9\uAC10\uD55C"],fb=["\uB208\uC1A1\uC774","\uACE0\uB4DC\uB984","\uB208\uD1A0\uB07C","\uC194\uBC29\uC6B8","\uCC10\uBE75","\uADE4","\uBC99\uC5B4\uB9AC\uC7A5\uAC11","\uB208\uC0AC\uB78C","\uD638\uBE75","\uC370\uB9E4"],ug=n=>n[Math.floor(Math.random()*n.length)],h0=()=>{for(;;){let n=ug(ub)+" "+ug(fb);if(n.length<=10)return n}};async function Cc(n){let t=sa(),e=nt("name").value.trim(),i=Cl.test(n),s=t&&t.name;if(!s&&i&&e){let r=Na(e);if(r){de(nt("msg"),r),nt("name").focus();return}}Md(),ec(!0),de(nt("msg"),"\uC5F0\uACB0\uD558\uB294 \uC911");try{if(await Ac(),!s){let r=async a=>!await nf("names/"+Rl(a));if(i){if(s=ef(e),!await r(s)){ec(!1),de(nt("msg"),"\uC774\uBBF8 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC4F0\uB294 \uC774\uB984\uC774\uC5D0\uC694. \uB2E4\uB978 \uC774\uB984\uC744 \uC801\uAC70\uB098 \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),nt("name").focus();return}Qr=s;try{localStorage.setItem(ra+".name",s)}catch(a){}}else for(let a=0;a<5&&(s=h0(),!await r(s));a++);}}catch(r){ec(!1),de(nt("msg"),"\uC5F0\uACB0 \uC11C\uBC84\uC5D0 \uB2FF\uC9C0 \uC54A\uC544\uC694. \uC778\uD130\uB137\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");return}tr(),cn=Te=ms=!1,Tt.enter(n,s)}nt("with").onclick=()=>{Ks||Ad()};nt("with").hidden=!Nr;nt("plaza").onclick=()=>Cc("");Ks&&(nt("with").hidden=!0,nt("withLink").hidden=!Nr,nt("withLink").href=VS);nt("make").onclick=()=>Cc(Sm());nt("joinF").onsubmit=n=>{n.preventDefault();let t=nt("codeIn").value.trim().toUpperCase();if(!Cl.test(t)){de(nt("msg"),"\uBC29 \uCF54\uB4DC\uB294 \uB2E4\uC12F \uAE00\uC790\uC608\uC694. \uCE5C\uAD6C\uAC00 \uBCF4\uB0B8 \uCF54\uB4DC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694."),nt("codeIn").focus();return}Cc(t)};nt("cancel").onclick=()=>{if(Tt.on){Cd();return}Qs("home")};async function Cd(){tr(!0),await Promise.race([Tt.leave(),new Promise(n=>setTimeout(n,900))]);try{history.replaceState(null,"",location.pathname+location.search)}catch(n){}location.reload()}nt("leave").onclick=Cd;async function db(n){let t=location.origin+location.pathname+"#"+Tt.code,e=n.textContent,i=!1;if(_c&&navigator.share)try{await navigator.share({title:"\uB208 \uAD74\uB9AC\uAE30",text:`\uAC19\uC774 \uB208 \uAD74\uB824\uC694! \uBC29 \uCF54\uB4DC ${Tt.code}`,url:t});return}catch(s){if(s.name==="AbortError")return}try{await navigator.clipboard.writeText(t),i=!0}catch(s){let r=document.createElement("textarea");r.value=t,document.body.appendChild(r),r.select();try{i=document.execCommand("copy")}catch(a){}r.remove()}n.textContent=i?"\uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694":t,setTimeout(()=>{n.textContent=e},i?1800:8e3)}nt("invite").onclick=nt("copy").onclick=n=>{n.currentTarget.blur(),db(n.currentTarget)};var Xl={sc:nt("sc"),sub:nt("sub"),mult:nt("mult")};function so(){de(Xl.sc,ai(Ss())),de(Xl.sub,`\uC9C0\uB984 ${(T.r*2).toFixed(2)} m${Tt.on?` \xB7 ${Math.round(Math.hypot(T.vx,T.vz)*3.6)} km/h`:""}`);let n=ds();de(Xl.mult,`\xD7${n.toFixed(1)}`),Xl.mult.classList.toggle("hot",n>=2),Tt.on&&(xc(),ZS(),eb(),Be.forEach(t=>{t.kmh=Math.round(Math.hypot(t.vx,t.vz)*3.6)}))}var vc=(n,t)=>pe(n,t)+T.r*.95-.3*(1-T.ice),fg=new Je,dg=new L,pg=24,bf=21,Kf=18,wf=0;function pb(n){let t=(gi.r||0)-(gi.l||0),e=(gi.d||0)-(gi.u||0);je&&(t+=je.dx,e+=je.dy);let i=Math.hypot(t,e);i>1&&(t/=i,e/=i),Te||(t=e=0,Yr=0);let s=Math.cos(kn),r=Math.sin(kn),a=t*s+e*r;e=e*s-t*r,t=a;let o=js(T.x,T.z)>td&&sd(T.x,T.z)<.05;T.ice+=((o?1:0)-T.ice)*Math.min(1,n*6),T.r+=(T.rt-T.r)*Math.min(1,n*5),vi.scale.setScalar(T.r);let l=Kf+(T.r-1)*2.4+T.ice*4,c=o?13:bf;if(T.ground){let g=pe(T.x+.5,T.z)-pe(T.x-.5,T.z),x=pe(T.x,T.z+.5)-pe(T.x,T.z-.5),m=Math.hypot(T.vx,T.vz);m>4&&(l+=Math.max(0,Math.min(8,-(T.vx*g+T.vz*x)/m*14))),T.vx+=(t*c-g*11)*n,T.vz+=(e*c-x*11)*n;let d=Math.exp(-n*(o?.22:i>.1?.85:1.7));T.vx*=d,T.vz*=d}else T.vx+=t*bf*.35*n,T.vz+=e*bf*.35*n;let h=Math.hypot(T.vx,T.vz);if(h>l){let g=Math.max(l/h,1-n*2.5);T.vx*=g,T.vz*=g,h*=g}!Te&&h<.02&&(T.vx=T.vz=0,h=0),T.x+=T.vx*n,T.z+=T.vz*n,Tt.on&&(sb(),h=Math.hypot(T.vx,T.vz));let u=T.y-vc(T.x,T.z);for(let g of Jn){let x=T.x-g.x,m=T.z-g.z,d=T.r+g.r;if(x>d||x<-d||m>d||m<-d)continue;let M=Math.hypot(x,m);if(M>=d||M===0||u>g.h)continue;let _=x/M,v=m/M,I=T.vx*_+T.vz*v,A=g.kind==="snowman"&&(!g.giant||T.r>=2.2),C=g.kind==="gift";if(A&&h>4||C||g.kind==="tree"&&T.r>=Wf&&h>6){let P=T.vx/(h||1),b=T.vz/(h||1);if(ni.add(g.key),vs=!0,c0(g,P,b),g.r=-99,ei=ql?0:.45,C)Mn.crystal(),cs(.12),Wr(.5),rs("gift",300,"\uC120\uBB3C \uC0C1\uC790\uB97C \uC5F4\uC5C8\uC5B4\uC694");else if(A)if(Mn.smash(),Lt.snowmen++,cs(g.giant?.2:.06),g.gold)Wr(1),rs("gold",1e3,"\uD669\uAE08 \uB208\uC0AC\uB78C!");else if(g.giant)rs("giant",500,"\uAC70\uB300 \uB208\uC0AC\uB78C\uC744 \uBB34\uB108\uB728\uB838\uC5B4\uC694");else{let y=Math.round(100*ds());Xr(y),ii(`\uB208\uC0AC\uB78C \uC640\uC7A5\uCC3D +${ai(y)}`)}else Mn.tree(),Lt.trees++,g.lit?(Wr(.5),rs("lit",300,"\uAF2C\uB9C8\uC804\uAD6C \uB098\uBB34")):Xr(30*ds());Tt.on&&Tt.take(g.key,Math.atan2(P,b)),T.vx*=.85,T.vz*=.85;continue}if(T.x=g.x+_*d,T.z=g.z+v*d,I<0&&(T.vx-=1.55*I*_,T.vz-=1.55*I*v,-I>4.5)){let P=pe(g.x,g.z);an(T.x-_*T.r,T.y+.3,T.z-v*T.r,30,3,.45),g.kind==="tree"&&an(g.x,P+3+Math.random()*2,g.z,50,2.2,.6),ei=ql?0:Math.min(1,-I/12),Mn.thud(Math.min(1,-I/10)),g.kind!=="rock"&&HS(),g.kind!=="rock"&&-I>8&&T.rt>1.05&&(cs(-T.rt*.08),an(T.x,T.y,T.z,50,4,.6))}}for(let g of Ys){if(g.taken)continue;let x=T.x-g.x,m=T.z-g.z,d=T.y-g.y;Te&&x*x+m*m<(T.r+1)**2&&Math.abs(d)<1.6+T.r&&(g.taken=!0,ni.add(g.key),vs=!0,cs(.04),Wr(.1),Xr(20*ds()),Lt.crystals++,an(g.x,g.y-.4,g.z,34,3.2,.22),Mn.crystal(),Tt.on&&Tt.take(g.key,0))}if(jt.night>.4)for(let g of Jr){if(ni.has(g.key)||!Te)continue;let x=T.x-g.x,m=T.z-g.z;x*x+m*m<(T.r+1.1)**2&&Math.abs(T.y-g.y)<2+T.r&&(ni.add(g.key),vs=!0,cs(.15),Wr(1),an(g.x,g.y,g.z,60,4,.3),Mn.crystal(),rs("star",700,"\uB5A8\uC5B4\uC9C4 \uBCC4\uC744 \uC8FC\uC6E0\uC5B4\uC694"),Tt.on&&Tt.take(g.key,0))}if(Te){let g=yc(T.x,T.z),x=$s;g&&!Vl.has(g.key)&&Math.hypot(T.x-g.x,T.z-g.z)<9&&(Vl.add(g.key),rs("peak",300,"\uC0B0\uAF2D\uB300\uAE30\uC5D0 \uC62C\uB790\uC5B4\uC694")),x&&!Vl.has(x.key)&&Math.hypot(T.x-x.x,T.z-x.z)<26&&(Vl.add(x.key),rs("village",200,"\uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uB9C8\uC744\uC744 \uCC3E\uC558\uC5B4\uC694"))}let f=vc(T.x,T.z);if(Yr>0&&(Yr-=n,T.ground&&(T.vy=9,T.ground=!1,T.air=0,Yr=0,Mn.jump(),an(T.x,f-.4,T.z,14,2,.4))),T.ground){let g=(f-T.y)/n;T.vy-g>pg*n*2.4&&T.vy>2.5?(T.ground=!1,T.air=0):(T.vy=Math.min(g,14),T.y=f)}if(!T.ground&&(T.vy-=pg*n,T.y+=T.vy*n,T.air+=n,T.y<=f)){let g=-T.vy;if(T.y=f,T.vy=0,T.ground=!0,T.air>.3&&(an(T.x,f-.3,T.z,28+g*2,2.5+g*.15,.5),Mn.land(Math.min(1,g/14)),ql||(ei=Math.max(ei,Math.min(.35,g/40))),o||Uf(T.x,T.z,1.6*T.r,.7),T.air>.95&&Te)){let x=Math.round(T.air*40*ds());Xr(x),ii(`${T.air.toFixed(1)}\uCD08 \uB0A0\uC558\uC5B4\uC694 +${ai(x)}`)}T.air=0}let p=h*n;return p>0&&(dg.set(T.vz,0,-T.vx).normalize(),fg.setFromAxisAngle(dg,p/T.r),vi.quaternion.premultiply(fg),Te&&(hn.dist+=p,hn.since+=p,Lt.totalDist+=p,Xr(p*ds()),T.ground&&!o&&cs(p*kS*Math.pow(T.rt,-2.2))),T.ground&&(wf+=p,wf>.22&&(wf=0,o||Uf(T.x,T.z,1.1*T.r,.5)),h>7&&Math.random()<h*n*.9&&an(T.x-T.vx/h*.9,f-T.r*.6,T.z-T.vz/h*.9,2,1.4,.32*T.r))),vi.position.set(T.x,T.y,T.z),_s&&(_s.gain.setTargetAtTime(T.ground?Math.min(.55,h/Kf*.55):0,qt.currentTime,.06),Gr.frequency.setTargetAtTime(450+h*30,qt.currentTime,.1)),cd(T.x,T.z),fd(T.x,T.z),yd(T.x,T.z),h}var Ef=Math.min(devicePixelRatio||1,2),u0=[{pr:Ef,sh:2048,bloom:!0,aa:4,far:45},{pr:Math.min(Ef,1.5),sh:2048,bloom:!0,aa:4,far:32},{pr:Math.min(Ef,1.1),sh:1024,bloom:!0,aa:2,far:24},{pr:.85,sh:1024,bloom:!1,aa:2,far:18}],Ya=_c?1:0,Tf=16,Af=0;function f0(){var t;let n=u0[Ya];ke.setPixelRatio(n.pr),Oi.setPixelRatio(n.pr),Ye.shadow.mapSize.x!==n.sh&&(Ye.shadow.mapSize.set(n.sh,n.sh),(t=Ye.shadow.map)==null||t.dispose(),Ye.shadow.map=null);for(let e of[Oi.renderTarget1,Oi.renderTarget2])e.samples!==n.aa&&(e.samples=n.aa,e.dispose());Nf!==n.far&&(Nf=n.far,vs=!0),Tg.enabled=n.bloom,d0()}function d0(){let n=innerWidth,t=innerHeight;ae.aspect=n/t,ae.updateProjectionMatrix(),ke.setSize(n,t),Oi.setSize(n,t),Yg.value=t*ke.getPixelRatio()/(2*Math.tan(ae.fov*Math.PI/360))}addEventListener("resize",d0);var mb=new Dt(1,.95,.85),gb=new Dt(.7,.8,1.2),xb=new Dt(1,1,1),Cf=new L,Qf=performance.now(),Rf=0,If=0,Pf=0;function p0(n){requestAnimationFrame(p0);let t=n-Qf;Qf=n;let e=Math.max(0,Math.min(.05,t/1e3));qe+=e,Pf++,Tt.on&&QS(e);let i=ms&&!Tt.on?0:pb(e);Tt.on&&nb(e),cb(e),RS(e);{let l=bn+e/rg;l>=1&&(ps++,Tc||(Lt.days=ps)),bn=l%1}if(Tt.on&&cn){let l=Tt.now()/1e3/rg;ps=Math.floor(l),bn=l-ps}aS(bn),Dn.top.value.copy(jt.top),Dn.hor.value.copy(jt.hor),Dn.sunDir.value.copy(jt.sd),Dn.sunCol.value.copy(jt.sun),Dn.sv.value=jt.sv,Dn.night.value=jt.night,Dn.aur.value=jt.aur,Dn.time.value=qe,he.fog.color.copy(jt.hor),$l.color.copy(jt.hs),$l.groundColor.copy(jt.hg),$l.intensity=jt.hi,Ye.color.copy(jt.sun),Ye.intensity=jt.si,ke.toneMappingExposure=jt.exp,Rg.uGlint.value.copy(mb).lerp(gb,jt.night).multiplyScalar(jt.gl),Df.uniforms.uSat.value=1.16-jt.night*.42,kg.color.copy(_S).lerp(vS,jt.win),Hg.opacity=jt.win*.55,xd.material.uniforms.col.value.setScalar(jt.fl),vd.material.uniforms.col.value.copy(jt.smoke),_d.material.uniforms.col.value.copy(jt.hs).lerp(xb,.7);for(let l of Ag)l.uniforms.lit.value.copy(jt.mtn);md.color.setScalar(1.1+jt.win*2.7+Math.sin(qe*1.7)*.25*jt.win);{let l=jt.night>.4,c=0;if(l)for(let h of Jr)ni.has(h.key)||(Oe(Wa,c,h.x,h.y+Math.sin(qe*1.6)*.15,h.z,qe*.9,1),Oe(Xa,c,h.x,h.y-1.35,h.z,0,.8),c++);Wa.count=Xa.count=c,Wa.visible=Xa.visible=c>0,Wa.instanceMatrix.needsUpdate=Xa.instanceMatrix.needsUpdate=!0}if(cn){let l=Math.sin(kn),c=Math.cos(kn),h=1+(T.r-1)*.5,u=T.x+l*11*h,f=T.z+c*11*h;_f.set(u,Math.max(T.y+uc*h,pe(u,f)+2.2),f),yf.set(T.x-l*8+T.vx*.12,T.y+1.3,T.z-c*8+T.vz*.12)}else{let l=qe*.07;_f.set(T.x+Math.sin(l)*13,T.y+4.2,T.z+Math.cos(l)*13),yf.set(T.x,T.y+1.4,T.z)}fc.lerp(_f,1-Math.exp(-e*(cn?Sn?14:3.6:1.5))),dc.lerp(yf,1-Math.exp(-e*6)),ae.position.copy(fc),ei>0&&(ae.position.x+=(Math.random()-.5)*ei*.6,ae.position.y+=(Math.random()-.5)*ei*.6,ei=Math.max(0,ei-e*2.5)),ae.lookAt(dc);let s=54+Math.min(1.8,i/Kf)*7;Zr>0&&(ae.fov+=Zr*e*70,Zr=Math.max(0,Zr-e*7)),Math.abs(ae.fov-s)>.05&&(ae.fov+=(s-ae.fov)*Math.min(1,e*3),ae.updateProjectionMatrix()),ae.updateMatrixWorld();{let l=innerWidth*ke.getPixelRatio(),c=innerHeight*ke.getPixelRatio(),h=ae.position.distanceTo(vi.position);Cf.copy(vi.position).project(ae),Ug.value.set((Cf.x*.5+.5)*l,(Cf.y*.5+.5)*c,cn?h:0,c)}wS(e),TS(e),Tt.on&&jS(),Mc.position.copy(ae.position),od.position.set(ae.position.x,0,ae.position.z);let r=84/Ye.shadow.mapSize.x,a=Math.round(T.x/r)*r,o=Math.round(T.z/r)*r;if(Ye.target.position.set(a,T.y,o),Ye.position.set(a+jt.ld.x*120,T.y+jt.ld.y*120,o+jt.ld.z*120),Dg.uTime.value=qe,Vf.uTime.value=qe,Za.uTime.value=qe,Df.uniforms.uTime.value=qe,Vf.uC.value.set(ae.position.x-Math.sin(kn)*14,ae.position.y-4,ae.position.z-Math.cos(kn)*14),Ys.length){let l=qs.attributes.position.array,c=qs.attributes.a.array;for(let h of Ys){let u=h.y+Math.sin(qe*2+h.z)*.18;if(h.taken){Oe(xs,h.i,0,-999,0,0,0),c[h.i]=0;continue}Oe(xs,h.i,h.x,u,h.z,qe*1.3+h.x,1),l[h.i*3]=h.x,l[h.i*3+1]=u,l[h.i*3+2]=h.z,c[h.i]=.55+.2*Math.sin(qe*3+h.x)}xs.instanceMatrix.needsUpdate=!0,qs.attributes.position.needsUpdate=qs.attributes.a.needsUpdate=!0}if(lc>0){lc-=e;let l=ln.attributes.position.array,c=ln.attributes.a.array,h=Math.exp(-e*1.6);for(let u=0;u<bs;u++){if($a[u]<=0){c[u]=0;continue}$a[u]-=e*.85,On[u*3+1]-=6.5*e,On[u*3]*=h,On[u*3+2]*=h,l[u*3]+=On[u*3]*e,l[u*3+1]+=On[u*3+1]*e,l[u*3+2]+=On[u*3+2]*e,c[u]=Math.max(0,$a[u])*.85}ln.attributes.position.needsUpdate=ln.attributes.a.needsUpdate=!0}If+=e,If>1.5&&(If=0,lS()),ta&&Pf&1&&(no.needsUpdate=!0,ta=!1),tc>0&&(tc-=e,tc<=0&&nt("toast").classList.remove("show")),Rf-=e,Rf<=0&&(Rf=.1,so()),ke.shadowMap.autoUpdate=Ya<2,Ya>=2&&Pf&1&&(ke.shadowMap.needsUpdate=!0),Oi.render(e),t<200&&(Tf+=(t-Tf)*.05,Af+=e),Af>2.5&&(Af=0,Tf>24&&Ya<u0.length-1&&(Ya++,f0()))}var sa=()=>Bi&&Bi.me.uid?Bi.me:null,Lf=!1,vb={read:()=>Lt,now:Js,offset(n){yg=n},adopt(n,t){if(t=Mg(Object.assign({},t)),n==="local"){Object.assign(Lt,t),Ja();return}Lt=Object.assign(jf(),t),ps=Lt.days||0,hn=Object.assign(wc(),Lt.run),T.rt=Math.max(1,Math.min(Lt.r||1,to)),Tc||(T.r=T.rt,bn=Lt.dayT,bd(Lt.x||0,Lt.z||0,0)),Ja(),so()},changed(n){if(de(nt("meT"),n.uid?n.ready?"\uB0B4 \uC815\uBCF4":"\uBD88\uB7EC\uC624\uB294 \uC911":"\uB85C\uADF8\uC778"),nt("dot").hidden=!Object.keys(n.asks).some(t=>!n.friends[t]),n.uid&&ea(""),oa(),n.ready&&!Lf){Lf=!0,pi==="loginV"&&Ec(),!n.name&&!Te&&(pi==="home"||eo.indexOf(pi)>=0)?ri.nameForm(Lt.named?"\uC4F0\uB358 \uC774\uB984\uC740 \uB354 \uC774\uC0C1 \uC4F8 \uC218 \uC5C6\uC5B4\uC694. \uC0C8 \uC774\uB984\uC744 \uC815\uD574 \uC8FC\uC138\uC694.":""):eo.indexOf(pi)>=0&&ri.refresh();return}n.uid||(Lf=!1),pi==="friends"&&ri.refresh()},failed(){ea("\uACC4\uC815\uC5D0 \uC544\uC9C1 \uB2FF\uC9C0 \uC54A\uC544\uC694. \uAE30\uB85D\uC740 \uC774 \uAE30\uAE30\uC5D0 \uB0A8\uC544 \uC788\uACE0, \uB2E4\uC2DC \uC2DC\uB3C4\uD560\uAC8C\uC694.")}},_b=/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|\bLine\/|; wv\)/i.test(navigator.userAgent);async function yb(){if(_b){ea("\uC774 \uC571 \uC548\uC5D0\uC11C\uB294 \uAD6C\uAE00 \uB85C\uADF8\uC778\uC774 \uB9C9\uD600\uC694. \uC544\uC774\uB514\uB85C \uB85C\uADF8\uC778\uD558\uAC70\uB098 Chrome, Safari\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return}nt("googleB").disabled=!0;try{await Ac(),await Bi.signIn()}catch(n){let t=n&&n.code;t!=="auth/popup-closed-by-user"&&t!=="auth/cancelled-popup-request"&&ea(t==="auth/popup-blocked"?"\uD31D\uC5C5\uC774 \uB9C9\uD614\uC5B4\uC694. \uD31D\uC5C5\uC744 \uD5C8\uC6A9\uD558\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.":t==="auth/operation-not-allowed"||t==="auth/unauthorized-domain"||t==="auth/configuration-not-found"?"\uB85C\uADF8\uC778 \uC124\uC815\uC774 \uC544\uC9C1 \uB05D\uB098\uC9C0 \uC54A\uC558\uC5B4\uC694.":"\uB85C\uADF8\uC778\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.")}nt("googleB").disabled=!1}var ri=Bm({acc:()=>Bi,me:sa,score:Ss,total:()=>Lt.total,best:()=>Lt.best,now:Js,fmt:ai,open:n0,back:Ec,at:()=>pi,note:ea,online:Ac,google:yb,version:()=>jr.version,wipe:s0,home(){Qs("home"),oa()},join:n=>{Qs("together"),Cc(n)},joinable:()=>!Tt.on&&!Ks,extra:()=>[i0(),`\uAD74\uB9B0 \uAC70\uB9AC ${ai(Lt.totalDist)} m`].filter(Boolean),suggest:()=>Qr&&!Na(Qr)?Qr:h0(),named(){Lt.named=1,Ja()}});nt("rankB").onclick=ri.rank;nt("friendB").onclick=ri.friends;nt("meB").onclick=()=>{let n=sa();n?n.ready&&ri.person(n.uid,n.name):ri.login()};var m0=!1,jr=Hm({fresh:!(Lt.total>0),live:!Ks,changed(){Rc()}});function Rc(){nt("newsD").hidden=!jr.unread,nt("newsB").setAttribute("aria-label",jr.unread?"\uACF5\uC9C0, \uC0C8 \uAE00 \uC788\uC74C":"\uACF5\uC9C0");let n=jr.update&&!(m0&&Te);nt("up").hidden=!n,document.body.classList.toggle("upd",n)}nt("newsB").onclick=()=>{n0("newsV"),ri.news(jr.items),jr.read()};nt("askB").onclick=()=>ri.ask();nt("askB").hidden=!Nr||Ks;nt("upX").onclick=()=>{m0=!0,nt("up").hidden=!0,document.body.classList.remove("upd"),nt("upX").blur()};nt("upB").onclick=async()=>{nt("upB").disabled=!0;let n=t=>new Promise(e=>setTimeout(e,t));await Promise.race([tr(!0),n(1500)]),Tt.on&&await Promise.race([Tt.leave(),n(900)]),location.reload()};Rc();function mg(n){var e,i,s;n&&n.run&&(hn=Object.assign(wc(),n.run),delete hn.score,T.x=(e=n.x)!=null?e:T.x,T.z=(i=n.z)!=null?i:T.z,bn=(s=n.dayT)!=null?s:bn),T.y=vc(T.x,T.z),cd(T.x,T.z,!0),fd(T.x,T.z,!0),yd(T.x,T.z),vi.position.set(T.x,T.y,T.z),fc.set(T.x+6,T.y+5,T.z+12),dc.set(T.x,T.y+1,T.z),f0(),Xf=!0,window.__snowReady=!0,nt("load").remove(),nt("top").hidden=pi!=="home",nt("go").disabled=nt("with").disabled=!1,oa(),so();let t=location.hash.slice(1).toUpperCase();Nr&&!Ks&&Cl.test(t)&&(Ad(`\uCE5C\uAD6C \uBC29 ${t}\uC5D0 \uCD08\uB300\uBC1B\uC558\uC5B4\uC694. \uC774\uB984\uC744 \uC801\uACE0 \uB4E4\uC5B4\uAC00\uC138\uC694.`),nt("codeIn").value=t,nt("together").classList.add("invited")),requestAnimationFrame(r=>{Qf=r,p0(r)}),Nr&&!Ks&&(nt("nav").hidden=!1,setTimeout(()=>Ac().catch(()=>{}),600))}var _g;Nn!=null&&Nn.ready?Nn.ready(mg):mg((_g=Nn==null?void 0:Nn.data)!=null?_g:{});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
