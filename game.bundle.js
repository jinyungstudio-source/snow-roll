(()=>{var nM=0,My=1,iM=2;var O0=1,lm=2,es=3,Rs=0,rn=1,Dn=2,Li=0,Cs=1,rs=2,Ty=3,Ay=4,sM=5,_r=100,rM=101,oM=102,aM=103,cM=104,lM=200,hM=201,uM=202,dM=203,kf=204,Ff=205,fM=206,pM=207,mM=208,gM=209,_M=210,vM=211,yM=212,xM=213,EM=214,Bf=0,zf=1,Vf=2,Io=3,Hf=4,Gf=5,Wf=6,qf=7,U0=0,SM=1,wM=2,Is=0,hm=1,um=2,dm=3,cc=4,bM=5,fm=6,pm=7;var k0=300,Ro=301,Po=302,Xf=303,Yf=304,Oh=306,Za=1e3,xr=1001,$f=1002,Ln=1003,MM=1004;var bl=1005;var Wn=1006,nf=1007;var Er=1008;var os=1009,F0=1010,B0=1011,Qa=1012,mm=1013,Sr=1014,Di=1015,Un=1016,gm=1017,_m=1018,No=1020,z0=35902,V0=1021,H0=1022,fi=1023,G0=1024,W0=1025,To=1026,Do=1027,vm=1028,ym=1029,q0=1030,xm=1031;var Em=1033,Zl=33776,Ql=33777,eh=33778,th=33779,Kf=35840,Jf=35841,jf=35842,Zf=35843,Qf=36196,ep=37492,tp=37496,np=37808,ip=37809,sp=37810,rp=37811,op=37812,ap=37813,cp=37814,lp=37815,hp=37816,up=37817,dp=37818,fp=37819,pp=37820,mp=37821,nh=36492,gp=36494,_p=36495,X0=36283,vp=36284,yp=36285,xp=36286;var ih=2300,Ep=2301,sf=2302,Cy=2400,Iy=2401,Ry=2402;var TM=3200,AM=3201;var Y0=0,CM=1,As="",Gn="srgb",ko="srgb-linear",Uh="linear",mt="srgb";var co=7680;var Py=519,IM=512,RM=513,PM=514,$0=515,NM=516,DM=517,LM=518,OM=519,Ny=35044;var Dy="300 es",ns=2e3,sh=2001,Ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rf=Math.PI/180,Sp=180/Math.PI;function Fo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function sn(n,e,t){return Math.max(e,Math.min(t,n))}function UM(n,e){return(n%e+e)%e}function of(n,e,t){return(1-t)*n+t*e}function Ba(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],_=s[0],g=s[3],f=s[6],E=s[1],x=s[4],v=s[7],I=s[2],M=s[5],P=s[8];return r[0]=o*_+a*E+c*I,r[3]=o*g+a*x+c*M,r[6]=o*f+a*v+c*P,r[1]=l*_+h*E+u*I,r[4]=l*g+h*x+u*M,r[7]=l*f+h*v+u*P,r[2]=d*_+p*E+m*I,r[5]=d*g+p*x+m*M,r[8]=d*f+p*v+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(af.makeScale(e,t)),this}rotate(e){return this.premultiply(af.makeRotation(-e)),this}translate(e,t){return this.premultiply(af.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},af=new Ye;function K0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function rh(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kM(){let n=rh("canvas");return n.style.display="block",n}var Ly={};function Xa(n){n in Ly||(Ly[n]=!0,console.warn(n))}function FM(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function BM(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zM(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nt={enabled:!0,workingColorSpace:ko,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(n.r=ss(n.r),n.g=ss(n.g),n.b=ss(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(n.r=Ao(n.r),n.g=Ao(n.g),n.b=Ao(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===As?Uh:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oy=[.64,.33,.3,.6,.15,.06],Uy=[.2126,.7152,.0722],ky=[.3127,.329],Fy=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),By=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[ko]:{primaries:Oy,whitePoint:ky,transfer:Uh,toXYZ:Fy,fromXYZ:By,luminanceCoefficients:Uy,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:Oy,whitePoint:ky,transfer:mt,toXYZ:Fy,fromXYZ:By,luminanceCoefficients:Uy,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}});var lo,wp=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lo===void 0&&(lo=rh("canvas")),lo.width=e.width,lo.height=e.height;let i=lo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=lo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rh("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ss(t[i]/255)*255):t[i]=ss(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},VM=0,oh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:VM++}),this.uuid=Fo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cf(s[o].image)):r.push(cf(s[o]))}else r=cf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function cf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var HM=0,wn=class n extends Ps{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=xr,s=xr,r=Wn,o=Er,a=fi,c=os,l=n.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=Fo(),this.name="",this.source=new oh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==k0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case $f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case $f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=k0;wn.DEFAULT_ANISOTROPY=1;var It=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],_=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,v=(p+1)/2,I=(f+1)/2,M=(h+d)/4,P=(u+_)/4,A=(m+g)/4;return x>v&&x>I?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=M/i,r=P/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=A/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=P/r,s=A/r),this.set(i,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bp=class extends Ps{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends bp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ah=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mp=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==d||l!==p||h!==m){let g=1-a,f=c*d+l*p+h*m+u*_,E=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let I=Math.sqrt(x),M=Math.atan2(I,f*E);g=Math.sin(g*M)/I,a=Math.sin(a*M)/I}let v=a*E;if(c=c*g+d*v,l=l*g+p*v,h=h*g+m*v,u=u*g+_*v,g===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-a*p,e[t+2]=l*m+h*p+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zy.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zy.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lf.copy(this).projectOnVector(e),this.sub(lf)}reflect(e){return this.sub(lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lf=new D,zy=new dn,as=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),Tl.subVectors(this.max,za),ho.subVectors(e.a,za),uo.subVectors(e.b,za),fo.subVectors(e.c,za),Es.subVectors(uo,ho),Ss.subVectors(fo,uo),hr.subVectors(ho,fo);let t=[0,-Es.z,Es.y,0,-Ss.z,Ss.y,0,-hr.z,hr.y,Es.z,0,-Es.x,Ss.z,0,-Ss.x,hr.z,0,-hr.x,-Es.y,Es.x,0,-Ss.y,Ss.x,0,-hr.y,hr.x,0];return!hf(t,ho,uo,fo,Tl)||(t=[1,0,0,0,1,0,0,0,1],!hf(t,ho,uo,fo,Tl))?!1:(Al.crossVectors(Es,Ss),t=[Al.x,Al.y,Al.z],hf(t,ho,uo,fo,Tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ki=[new D,new D,new D,new D,new D,new D,new D,new D],hi=new D,Ml=new as,ho=new D,uo=new D,fo=new D,Es=new D,Ss=new D,hr=new D,za=new D,Tl=new D,Al=new D,ur=new D;function hf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ur.fromArray(n,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var GM=new as,Va=new D,uf=new D,Ns=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):GM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Va,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(uf)),this.expandByPoint(Va.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new D,df=new D,Cl=new D,ws=new D,ff=new D,Il=new D,pf=new D,ch=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){df.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(df);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Cl),a=ws.dot(this.direction),c=-ws.dot(Cl),l=ws.lengthSq(),h=Math.abs(1-o*o),u,d,p,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(df).addScaledVector(Cl,d),p}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,s,r){ff.subVectors(t,e),Il.subVectors(i,e),pf.crossVectors(ff,Il);let o=this.direction.dot(pf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,e);let c=a*this.direction.dot(Il.crossVectors(ws,Il));if(c<0)return null;let l=a*this.direction.dot(ff.cross(ws));if(l<0||c+l>o)return null;let h=-a*ws.dot(pf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,p,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,p,m,_,g)}set(e,t,i,s,r,o,a,c,l,h,u,d,p,m,_,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/po.setFromMatrixColumn(e,0).length(),r=1/po.setFromMatrixColumn(e,1).length(),o=1/po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d+_*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,p=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WM,e,qM)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),bs.crossVectors(i,Pn),bs.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),bs.crossVectors(i,Pn)),bs.normalize(),Rl.crossVectors(Pn,bs),s[0]=bs.x,s[4]=Rl.x,s[8]=Pn.x,s[1]=bs.y,s[5]=Rl.y,s[9]=Pn.y,s[2]=bs.z,s[6]=Rl.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],_=i[6],g=i[10],f=i[14],E=i[3],x=i[7],v=i[11],I=i[15],M=s[0],P=s[4],A=s[8],S=s[12],y=s[1],C=s[5],O=s[9],F=s[13],B=s[2],q=s[6],V=s[10],j=s[14],W=s[3],ce=s[7],fe=s[11],ve=s[15];return r[0]=o*M+a*y+c*B+l*W,r[4]=o*P+a*C+c*q+l*ce,r[8]=o*A+a*O+c*V+l*fe,r[12]=o*S+a*F+c*j+l*ve,r[1]=h*M+u*y+d*B+p*W,r[5]=h*P+u*C+d*q+p*ce,r[9]=h*A+u*O+d*V+p*fe,r[13]=h*S+u*F+d*j+p*ve,r[2]=m*M+_*y+g*B+f*W,r[6]=m*P+_*C+g*q+f*ce,r[10]=m*A+_*O+g*V+f*fe,r[14]=m*S+_*F+g*j+f*ve,r[3]=E*M+x*y+v*B+I*W,r[7]=E*P+x*C+v*q+I*ce,r[11]=E*A+x*O+v*V+I*fe,r[15]=E*S+x*F+v*j+I*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],_=e[7],g=e[11],f=e[15];return m*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*p-i*c*p)+_*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+g*(+t*l*u-t*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],g=e[14],f=e[15],E=u*g*l-_*d*l+_*c*p-a*g*p-u*c*f+a*d*f,x=m*d*l-h*g*l-m*c*p+o*g*p+h*c*f-o*d*f,v=h*_*l-m*u*l+m*a*p-o*_*p-h*a*f+o*u*f,I=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,M=t*E+i*x+s*v+r*I;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/M;return e[0]=E*P,e[1]=(_*d*r-u*g*r-_*s*p+i*g*p+u*s*f-i*d*f)*P,e[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*f+i*c*f)*P,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*p-i*c*p)*P,e[4]=x*P,e[5]=(h*g*r-m*d*r+m*s*p-t*g*p-h*s*f+t*d*f)*P,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*f-t*c*f)*P,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*p+t*c*p)*P,e[8]=v*P,e[9]=(m*u*r-h*_*r-m*i*p+t*_*p+h*i*f-t*u*f)*P,e[10]=(o*_*r-m*a*r+m*i*l-t*_*l-o*i*f+t*a*f)*P,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*p-t*a*p)*P,e[12]=I*P,e[13]=(h*_*s-m*u*s+m*i*d-t*_*d-h*i*g+t*u*g)*P,e[14]=(m*a*s-o*_*s-m*i*c+t*_*c+o*i*g-t*a*g)*P,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,m=r*u,_=o*h,g=o*u,f=a*u,E=c*l,x=c*h,v=c*u,I=i.x,M=i.y,P=i.z;return s[0]=(1-(_+f))*I,s[1]=(p+v)*I,s[2]=(m-x)*I,s[3]=0,s[4]=(p-v)*M,s[5]=(1-(d+f))*M,s[6]=(g+E)*M,s[7]=0,s[8]=(m+x)*P,s[9]=(g-E)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=po.set(s[0],s[1],s[2]).length(),o=po.set(s[4],s[5],s[6]).length(),a=po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let l=1/r,h=1/o,u=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ns){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,m;if(a===ns)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===sh)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ns){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*l,p=(i+s)*h,m,_;if(a===ns)m=(o+r)*u,_=-2*u;else if(a===sh)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},po=new D,ui=new yt,WM=new D(0,0,0),qM=new D(1,1,1),bs=new D,Rl=new D,Pn=new D,Vy=new yt,Hy=new dn,qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vy,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hy.setFromEuler(this),this.setFromQuaternion(Hy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var lh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},XM=0,Gy=new D,mo=new dn,ji=new yt,Pl=new D,Ha=new D,YM=new D,$M=new dn,Wy=new D(1,0,0),qy=new D(0,1,0),Xy=new D(0,0,1),Yy={type:"added"},KM={type:"removed"},go={type:"childadded",child:null},mf={type:"childremoved",child:null},qt=class n extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=Fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new qn,i=new dn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ye}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.multiply(mo),this}rotateOnWorldAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.premultiply(mo),this}rotateX(e){return this.rotateOnAxis(Wy,e)}rotateY(e){return this.rotateOnAxis(qy,e)}rotateZ(e){return this.rotateOnAxis(Xy,e)}translateOnAxis(e,t){return Gy.copy(e).applyQuaternion(this.quaternion),this.position.add(Gy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wy,e)}translateY(e){return this.translateOnAxis(qy,e)}translateZ(e){return this.translateOnAxis(Xy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pl.copy(e):Pl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Ha,Pl,this.up):ji.lookAt(Pl,Ha,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(ji),this.quaternion.premultiply(mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yy),go.child=e,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(KM),mf.child=e,this.dispatchEvent(mf),mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yy),go.child=e,this.dispatchEvent(go),go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,YM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,$M,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};qt.DEFAULT_UP=new D(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new D,Zi=new D,gf=new D,Qi=new D,_o=new D,vo=new D,$y=new D,_f=new D,vf=new D,yf=new D,xf=new It,Ef=new It,Sf=new It,vr=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),Zi.subVectors(i,t),gf.subVectors(e,t);let o=di.dot(di),a=di.dot(Zi),c=di.dot(gf),l=Zi.dot(Zi),h=Zi.dot(gf),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return xf.setScalar(0),Ef.setScalar(0),Sf.setScalar(0),xf.fromBufferAttribute(e,t),Ef.fromBufferAttribute(e,i),Sf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xf,r.x),o.addScaledVector(Ef,r.y),o.addScaledVector(Sf,r.z),o}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Zi.subVectors(e,t),di.cross(Zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),di.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;_o.subVectors(s,i),vo.subVectors(r,i),_f.subVectors(e,i);let c=_o.dot(_f),l=vo.dot(_f);if(c<=0&&l<=0)return t.copy(i);vf.subVectors(e,s);let h=_o.dot(vf),u=vo.dot(vf);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(_o,o);yf.subVectors(e,r);let p=_o.dot(yf),m=vo.dot(yf);if(m>=0&&p<=m)return t.copy(r);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(vo,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return $y.subVectors(r,s),a=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector($y,a);let f=1/(g+_+d);return o=_*f,a=d*f,t.copy(i).addScaledVector(_o,o).addScaledVector(vo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function wf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=UM(e,1),t=sn(t,0,1),i=sn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=wf(o,r,e+1/3),this.g=wf(o,r,e),this.b=wf(o,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let i=J0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return nt.fromWorkingColorSpace(nn.copy(this),e),Math.round(sn(nn.r*255,0,255))*65536+Math.round(sn(nn.g*255,0,255))*256+Math.round(sn(nn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(nn.copy(this),t);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Gn){nt.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,i=nn.g,s=nn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Nl);let i=of(Ms.h,Nl.h,t),s=of(Ms.s,Nl.s,t),r=of(Ms.l,Nl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Me;Me.NAMES=J0;var JM=0,Ds=class extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JM++}),this.uuid=Fo(),this.name="",this.blending=Cs,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kf,this.blendDst=Ff,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Py,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kf&&(i.blendSrc=this.blendSrc),this.blendDst!==Ff&&(i.blendDst=this.blendDst),this.blendEquation!==_r&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Py&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==co&&(i.stencilFail=this.stencilFail),this.stencilZFail!==co&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==co&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xn=class extends Ds{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=U0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new D,Dl=new ee,ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ny,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ba(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ba(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ba(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ba(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ba(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ny&&(e.usage=this.usage),e}};var hh=class extends ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var uh=class extends ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},jM=0,Hn=new yt,bf=new qt,yo=new D,Nn=new as,Ga=new as,Wt=new D,bt=class n extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K0(e)?uh:hh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return bf.lookAt(e),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ga.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Nn.min,Ga.min),Nn.expandByPoint(Wt),Wt.addVectors(Nn.max,Ga.max),Nn.expandByPoint(Wt)):(Nn.expandByPoint(Ga.min),Nn.expandByPoint(Ga.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(yo.fromBufferAttribute(e,l),Wt.add(yo)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new D,c[A]=new D;let l=new D,h=new D,u=new D,d=new ee,p=new ee,m=new ee,_=new D,g=new D;function f(A,S,y){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(C),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(C),a[A].add(_),a[S].add(_),a[y].add(_),c[A].add(g),c[S].add(g),c[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let A=0,S=E.length;A<S;++A){let y=E[A],C=y.start,O=y.count;for(let F=C,B=C+O;F<B;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new D,v=new D,I=new D,M=new D;function P(A){I.fromBufferAttribute(s,A),M.copy(I);let S=a[A];x.copy(S),x.sub(I.multiplyScalar(I.dot(S))).normalize(),v.crossVectors(M,S);let C=v.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,C)}for(let A=0,S=E.length;A<S;++A){let y=E[A],C=y.start,O=y.count;for(let F=C,B=C+O;F<B;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)d[m++]=l[p++]}return new ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ky=new yt,dr=new ch,Ll=new Ns,Jy=new D,Ol=new D,Ul=new D,kl=new D,Mf=new D,Fl=new D,jy=new D,Bl=new D,wt=class extends qt{constructor(e=new bt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Mf.fromBufferAttribute(u,e),o?Fl.addScaledVector(Mf,h):Fl.addScaledVector(Mf.sub(t),h))}t.add(Fl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(Ll.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Ll,Jy)===null||dr.origin.distanceToSquared(Jy)>(e.far-e.near)**2))&&(Ky.copy(r).invert(),dr.copy(e.ray).applyMatrix4(Ky),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],f=o[g.materialIndex],E=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=E,I=x;v<I;v+=3){let M=a.getX(v),P=a.getX(v+1),A=a.getX(v+2);s=zl(this,f,e,i,l,h,u,M,P,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){let E=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=zl(this,o,e,i,l,h,u,E,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],f=o[g.materialIndex],E=Math.max(g.start,p.start),x=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=E,I=x;v<I;v+=3){let M=v,P=v+1,A=v+2;s=zl(this,f,e,i,l,h,u,M,P,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){let E=g,x=g+1,v=g+2;s=zl(this,o,e,i,l,h,u,E,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ZM(n,e,t,i,s,r,o,a){let c;if(e.side===rn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Rs,a),c===null)return null;Bl.copy(a),Bl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Bl);return l<t.near||l>t.far?null:{distance:l,point:Bl.clone(),object:n}}function zl(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ol),n.getVertexPosition(c,Ul),n.getVertexPosition(l,kl);let h=ZM(n,e,t,i,Ol,Ul,kl,jy);if(h){let u=new D;vr.getBarycoord(jy,Ol,Ul,kl,u),s&&(h.uv=vr.getInterpolatedAttribute(s,a,c,l,u,new ee)),r&&(h.uv1=vr.getInterpolatedAttribute(r,a,c,l,u,new ee)),o&&(h.normal=vr.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};vr.getNormal(Ol,Ul,kl,d.normal),h.face=d,h.barycoord=u}return h}var pi=class n extends bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function m(_,g,f,E,x,v,I,M,P,A,S){let y=v/P,C=I/A,O=v/2,F=I/2,B=M/2,q=P+1,V=A+1,j=0,W=0,ce=new D;for(let fe=0;fe<V;fe++){let ve=fe*C-F;for(let Ue=0;Ue<q;Ue++){let rt=Ue*y-O;ce[_]=rt*E,ce[g]=ve*x,ce[f]=B,l.push(ce.x,ce.y,ce.z),ce[_]=0,ce[g]=0,ce[f]=M>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ue/P),u.push(1-fe/A),j+=1}}for(let fe=0;fe<A;fe++)for(let ve=0;ve<P;ve++){let Ue=d+ve+q*fe,rt=d+ve+q*(fe+1),Y=d+(ve+1)+q*(fe+1),ne=d+(ve+1)+q*fe;c.push(Ue,rt,ne),c.push(rt,Y,ne),W+=6}a.addGroup(p,W,S),p+=W,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Lo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Lo(n[t]);for(let s in i)e[s]=i[s]}return e}function QM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function j0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Os={clone:Lo,merge:hn},eT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Ds{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eT,this.fragmentShader=tT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=QM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},dh=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ns}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new D,Zy=new ee,Qy=new ee,un=class extends dh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sp*2*Math.atan(Math.tan(rf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Zy,Qy),t.subVectors(Qy,Zy)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rf*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xo=-90,Eo=1,Tp=class extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(xo,Eo,e,t);s.layers=this.layers,this.add(s);let r=new un(xo,Eo,e,t);r.layers=this.layers,this.add(r);let o=new un(xo,Eo,e,t);o.layers=this.layers,this.add(o);let a=new un(xo,Eo,e,t);a.layers=this.layers,this.add(a);let c=new un(xo,Eo,e,t);c.layers=this.layers,this.add(c);let l=new un(xo,Eo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sh)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fh=class extends wn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ro,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ap=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Li});r.uniforms.tEquirect.value=t;let o=new wt(s,r),a=t.minFilter;return t.minFilter===Er&&(t.minFilter=Wn),new Tp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Tf=new D,nT=new D,iT=new Ye,ts=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Tf.subVectors(i,t).cross(nT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Tf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||iT.getNormalMatrix(e),s=this.coplanarPoint(Tf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new Ns,Vl=new D,ec=class{constructor(e=new ts,t=new ts,i=new ts,s=new ts,r=new ts,o=new ts){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ns){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],_=s[10],g=s[11],f=s[12],E=s[13],x=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,g-p,v-f).normalize(),i[1].setComponents(c+r,d+l,g+p,v+f).normalize(),i[2].setComponents(c+o,d+h,g+m,v+E).normalize(),i[3].setComponents(c-o,d-h,g-m,v-E).normalize(),i[4].setComponents(c-a,d-u,g-_,v-x).normalize(),t===ns)i[5].setComponents(c+a,d+u,g+_,v+x).normalize();else if(t===sh)i[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Vl.x=s.normal.x>0?e.max.x:e.min.x,Vl.y=s.normal.y>0?e.max.y:e.min.y,Vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Z0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sT(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let _=u[p];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ls=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,p=[],m=[],_=[],g=[];for(let f=0;f<h;f++){let E=f*d-o;for(let x=0;x<l;x++){let v=x*u-r;m.push(v,-E,0),_.push(0,0,1),g.push(x/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){let x=E+l*f,v=E+l*(f+1),I=E+1+l*(f+1),M=E+1+l*f;p.push(x,v,M),p.push(v,I,M)}this.setIndex(p),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},rT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oT=`#ifdef USE_ALPHAHASH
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
#endif`,aT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uT=`#ifdef USE_AOMAP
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
#endif`,dT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fT=`#ifdef USE_BATCHING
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
#endif`,pT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_T=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vT=`#ifdef USE_IRIDESCENCE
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
#endif`,yT=`#ifdef USE_BUMPMAP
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
#endif`,xT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,MT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,TT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,AT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,CT=`#define PI 3.141592653589793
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
} // validated`,IT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,RT=`vec3 transformedNormal = objectNormal;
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
#endif`,PT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,DT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OT="gl_FragColor = linearToOutputTexel( gl_FragColor );",UT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kT=`#ifdef USE_ENVMAP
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
#endif`,FT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,BT=`#ifdef USE_ENVMAP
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
#endif`,zT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,VT=`#ifdef USE_ENVMAP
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
#endif`,HT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,GT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,WT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XT=`#ifdef USE_GRADIENTMAP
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
}`,YT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$T=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,KT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JT=`uniform bool receiveShadow;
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
#endif`,jT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nA=`PhysicalMaterial material;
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
#endif`,iA=`struct PhysicalMaterial {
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
}`,sA=`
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
#endif`,rA=`#if defined( RE_IndirectDiffuse )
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
#endif`,oA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aA=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cA=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lA=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hA=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pA=`#if defined( USE_POINTS_UV )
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
#endif`,mA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_A=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xA=`#ifdef USE_MORPHTARGETS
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
#endif`,EA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,AA=`#ifdef USE_NORMALMAP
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
#endif`,CA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,UA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,GA=`float getShadowMask() {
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
}`,WA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qA=`#ifdef USE_SKINNING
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
#endif`,XA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YA=`#ifdef USE_SKINNING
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
#endif`,$A=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,JA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZA=`#ifdef USE_TRANSMISSION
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
#endif`,QA=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,b1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,T1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,R1=`#define TOON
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
}`,P1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,U1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:rT,alphahash_pars_fragment:oT,alphamap_fragment:aT,alphamap_pars_fragment:cT,alphatest_fragment:lT,alphatest_pars_fragment:hT,aomap_fragment:uT,aomap_pars_fragment:dT,batching_pars_vertex:fT,batching_vertex:pT,begin_vertex:mT,beginnormal_vertex:gT,bsdfs:_T,iridescence_fragment:vT,bumpmap_pars_fragment:yT,clipping_planes_fragment:xT,clipping_planes_pars_fragment:ET,clipping_planes_pars_vertex:ST,clipping_planes_vertex:wT,color_fragment:bT,color_pars_fragment:MT,color_pars_vertex:TT,color_vertex:AT,common:CT,cube_uv_reflection_fragment:IT,defaultnormal_vertex:RT,displacementmap_pars_vertex:PT,displacementmap_vertex:NT,emissivemap_fragment:DT,emissivemap_pars_fragment:LT,colorspace_fragment:OT,colorspace_pars_fragment:UT,envmap_fragment:kT,envmap_common_pars_fragment:FT,envmap_pars_fragment:BT,envmap_pars_vertex:zT,envmap_physical_pars_fragment:jT,envmap_vertex:VT,fog_vertex:HT,fog_pars_vertex:GT,fog_fragment:WT,fog_pars_fragment:qT,gradientmap_pars_fragment:XT,lightmap_pars_fragment:YT,lights_lambert_fragment:$T,lights_lambert_pars_fragment:KT,lights_pars_begin:JT,lights_toon_fragment:ZT,lights_toon_pars_fragment:QT,lights_phong_fragment:eA,lights_phong_pars_fragment:tA,lights_physical_fragment:nA,lights_physical_pars_fragment:iA,lights_fragment_begin:sA,lights_fragment_maps:rA,lights_fragment_end:oA,logdepthbuf_fragment:aA,logdepthbuf_pars_fragment:cA,logdepthbuf_pars_vertex:lA,logdepthbuf_vertex:hA,map_fragment:uA,map_pars_fragment:dA,map_particle_fragment:fA,map_particle_pars_fragment:pA,metalnessmap_fragment:mA,metalnessmap_pars_fragment:gA,morphinstance_vertex:_A,morphcolor_vertex:vA,morphnormal_vertex:yA,morphtarget_pars_vertex:xA,morphtarget_vertex:EA,normal_fragment_begin:SA,normal_fragment_maps:wA,normal_pars_fragment:bA,normal_pars_vertex:MA,normal_vertex:TA,normalmap_pars_fragment:AA,clearcoat_normal_fragment_begin:CA,clearcoat_normal_fragment_maps:IA,clearcoat_pars_fragment:RA,iridescence_pars_fragment:PA,opaque_fragment:NA,packing:DA,premultiplied_alpha_fragment:LA,project_vertex:OA,dithering_fragment:UA,dithering_pars_fragment:kA,roughnessmap_fragment:FA,roughnessmap_pars_fragment:BA,shadowmap_pars_fragment:zA,shadowmap_pars_vertex:VA,shadowmap_vertex:HA,shadowmask_pars_fragment:GA,skinbase_vertex:WA,skinning_pars_vertex:qA,skinning_vertex:XA,skinnormal_vertex:YA,specularmap_fragment:$A,specularmap_pars_fragment:KA,tonemapping_fragment:JA,tonemapping_pars_fragment:jA,transmission_fragment:ZA,transmission_pars_fragment:QA,uv_pars_fragment:e1,uv_pars_vertex:t1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:r1,backgroundCube_vert:o1,backgroundCube_frag:a1,cube_vert:c1,cube_frag:l1,depth_vert:h1,depth_frag:u1,distanceRGBA_vert:d1,distanceRGBA_frag:f1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:_1,meshbasic_vert:v1,meshbasic_frag:y1,meshlambert_vert:x1,meshlambert_frag:E1,meshmatcap_vert:S1,meshmatcap_frag:w1,meshnormal_vert:b1,meshnormal_frag:M1,meshphong_vert:T1,meshphong_frag:A1,meshphysical_vert:C1,meshphysical_frag:I1,meshtoon_vert:R1,meshtoon_frag:P1,points_vert:N1,points_frag:D1,shadow_vert:L1,shadow_frag:O1,sprite_vert:U1,sprite_frag:k1},he={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ni={basic:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:hn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:hn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:hn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:hn([he.points,he.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:hn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:hn([he.common,he.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:hn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:hn([he.sprite,he.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:hn([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:hn([he.lights,he.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ni.physical={uniforms:hn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Hl={r:0,b:0,g:0},pr=new qn,F1=new yt;function B1(n,e,t,i,s,r,o){let a=new Me(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function m(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function _(E){let x=!1,v=m(E);v===null?f(a,c):v&&v.isColor&&(f(v,1),x=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(E,x){let v=m(x);v&&(v.isCubeTexture||v.mapping===Oh)?(h===void 0&&(h=new wt(new pi(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Lo(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,M,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pr.copy(x.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(pr)),h.material.toneMapped=nt.getTransfer(v.colorSpace)!==mt,(u!==v||d!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new wt(new Ls(2,2),new Pt({name:"BackgroundMaterial",uniforms:Lo(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=nt.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,x){E.getRGB(Hl,j0(n)),i.buffers.color.setClear(Hl.r,Hl.g,Hl.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(a,c)},render:_,addToRenderList:g}}function z1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,C,O,F,B){let q=!1,V=u(F,O,C);r!==V&&(r=V,l(r.object)),q=p(y,F,O,B),q&&m(y,F,O,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(y,C,O,F),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,C,O){let F=O.wireframe===!0,B=i[y.id];B===void 0&&(B={},i[y.id]=B);let q=B[C.id];q===void 0&&(q={},B[C.id]=q);let V=q[F];return V===void 0&&(V=d(c()),q[F]=V),V}function d(y){let C=[],O=[],F=[];for(let B=0;B<t;B++)C[B]=0,O[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,C,O,F){let B=r.attributes,q=C.attributes,V=0,j=O.getAttributes();for(let W in j)if(j[W].location>=0){let fe=B[W],ve=q[W];if(ve===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ve=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ve=y.instanceColor)),fe===void 0||fe.attribute!==ve||ve&&fe.data!==ve.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(y,C,O,F){let B={},q=C.attributes,V=0,j=O.getAttributes();for(let W in j)if(j[W].location>=0){let fe=q[W];fe===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor));let ve={};ve.attribute=fe,fe&&fe.data&&(ve.data=fe.data),B[W]=ve,V++}r.attributes=B,r.attributesNum=V,r.index=F}function _(){let y=r.newAttributes;for(let C=0,O=y.length;C<O;C++)y[C]=0}function g(y){f(y,0)}function f(y,C){let O=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;O[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),B[y]!==C&&(n.vertexAttribDivisor(y,C),B[y]=C)}function E(){let y=r.newAttributes,C=r.enabledAttributes;for(let O=0,F=C.length;O<F;O++)C[O]!==y[O]&&(n.disableVertexAttribArray(O),C[O]=0)}function x(y,C,O,F,B,q,V){V===!0?n.vertexAttribIPointer(y,C,O,B,q):n.vertexAttribPointer(y,C,O,F,B,q)}function v(y,C,O,F){_();let B=F.attributes,q=O.getAttributes(),V=C.defaultAttributeValues;for(let j in q){let W=q[j];if(W.location>=0){let ce=B[j];if(ce===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor)),ce!==void 0){let fe=ce.normalized,ve=ce.itemSize,Ue=e.get(ce);if(Ue===void 0)continue;let rt=Ue.buffer,Y=Ue.type,ne=Ue.bytesPerElement,Se=Y===n.INT||Y===n.UNSIGNED_INT||ce.gpuType===mm;if(ce.isInterleavedBufferAttribute){let ae=ce.data,Pe=ae.stride,Oe=ce.offset;if(ae.isInstancedInterleavedBuffer){for(let Le=0;Le<W.locationSize;Le++)f(W.location+Le,ae.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Le=0;Le<W.locationSize;Le++)g(W.location+Le);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Le=0;Le<W.locationSize;Le++)x(W.location+Le,ve/W.locationSize,Y,fe,Pe*ne,(Oe+ve/W.locationSize*Le)*ne,Se)}else{if(ce.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)f(W.location+ae,ce.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ae=0;ae<W.locationSize;ae++)g(W.location+ae);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let ae=0;ae<W.locationSize;ae++)x(W.location+ae,ve/W.locationSize,Y,fe,ve*ne,ve/W.locationSize*ae*ne,Se)}}else if(V!==void 0){let fe=V[j];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(W.location,fe);break;case 3:n.vertexAttrib3fv(W.location,fe);break;case 4:n.vertexAttrib4fv(W.location,fe);break;default:n.vertexAttrib1fv(W.location,fe)}}}}E()}function I(){A();for(let y in i){let C=i[y];for(let O in C){let F=C[O];for(let B in F)h(F[B].object),delete F[B];delete C[O]}delete i[y]}}function M(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let O in C){let F=C[O];for(let B in F)h(F[B].object),delete F[B];delete C[O]}delete i[y.id]}function P(y){for(let C in i){let O=i[C];if(O[y.id]===void 0)continue;let F=O[y.id];for(let B in F)h(F[B].object),delete F[B];delete O[y.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function V1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];t.update(p,i,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function H1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==fi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let A=P===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==os&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Di&&!A)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:I,maxSamples:M}}function G1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ts,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let E=r?0:i,x=E*4,v=f.clippingState||null;c.value=v,v=h(m,d,x,p);for(let I=0;I!==x;++I)v[I]=t[I];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let f=p+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,v=p;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function W1(n){let e=new WeakMap;function t(o,a){return a===Xf?o.mapping=Ro:a===Yf&&(o.mapping=Po),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xf||a===Yf)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ap(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Oo=class extends dh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bo=4,e0=[.125,.215,.35,.446,.526,.582],yr=20,Af=new Oo,t0=new Me,Cf=null,If=0,Rf=0,Pf=!1,gr=(1+Math.sqrt(5))/2,So=1/gr,n0=[new D(-gr,So,0),new D(gr,So,0),new D(-So,0,gr),new D(So,0,gr),new D(0,gr,-So),new D(0,gr,So),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ph=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Cf=this._renderer.getRenderTarget(),If=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cf,If,Rf),this._renderer.xr.enabled=Pf,e.scissorTest=!1,Gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ro||e.mapping===Po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cf=this._renderer.getRenderTarget(),If=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Un,format:fi,colorSpace:ko,depthBuffer:!1},s=i0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(r)),this._blurMaterial=X1(r,e,t)}return s}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,Af)}_sceneToCubeUV(e,t,i,s){let a=new un(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(t0),h.toneMapping=Is,h.autoClear=!1;let p=new Xn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new wt(new pi,p),_=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,_=!0):(p.color.copy(t0),_=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):E===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let x=this._cubeSize;Gl(s,E*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ro||e.mapping===Po;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=s0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Gl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Af)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=n0[(s-r-1)%n0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new wt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*yr-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):yr;g>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yr}`);let f=[],E=0;for(let P=0;P<yr;++P){let A=P/_,S=Math.exp(-A*A/2);f.push(S),P===0?E+=S:P<g&&(E+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/E;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;let v=this._sizeLods[s],I=3*v*(s>x-bo?s-x+bo:0),M=4*(this._cubeSize-v);Gl(t,I,M,3*v,2*v),c.setRenderTarget(t),c.render(u,Af)}};function q1(n){let e=[],t=[],i=[],s=n,r=n-bo+1+e0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-bo?c=e0[o-n+bo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,f=1,E=new Float32Array(_*m*p),x=new Float32Array(g*m*p),v=new Float32Array(f*m*p);for(let M=0;M<p;M++){let P=M%3*2/3-1,A=M>2?0:-1,S=[P,A,0,P+2/3,A,0,P+2/3,A+1,0,P,A,0,P+2/3,A+1,0,P,A+1,0];E.set(S,_*m*M),x.set(d,g*m*M);let y=[M,M,M,M,M,M];v.set(y,f*m*M)}let I=new bt;I.setAttribute("position",new ct(E,_)),I.setAttribute("uv",new ct(x,g)),I.setAttribute("faceIndex",new ct(v,f)),e.push(I),s>bo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function i0(n,e,t){let i=new $t(n,e,t);return i.texture.mapping=Oh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function X1(n,e,t){let i=new Float32Array(yr),s=new D(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sm(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function s0(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sm(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function r0(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Sm(){return`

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
	`}function Y1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xf||c===Yf,h=c===Ro||c===Po;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ph(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ph(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function $1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function K1(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,f=_.length;g<f;g++)e.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let _=p[m];for(let g=0,f=_.length;g<f;g++)e.update(_[g],n.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,m=u.attributes.position,_=0;if(p!==null){let E=p.array;_=p.version;for(let x=0,v=E.length;x<v;x+=3){let I=E[x+0],M=E[x+1],P=E[x+2];d.push(I,M,M,P,P,I)}}else if(m!==void 0){let E=m.array;_=m.version;for(let x=0,v=E.length/3-1;x<v;x+=3){let I=x+0,M=x+1,P=x+2;d.push(I,M,M,P,P,I)}}else return;let g=new(K0(d)?uh:hh)(d,1);g.version=_;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function J1(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function l(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*o,m),t.update(p,i,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,i,1)}function u(d,p,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,m);let f=0;for(let E=0;E<m;E++)f+=p[E]*_[E];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function j1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Z1(n,e,t){let i=new WeakMap,s=new It;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],x=0;p===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*I*4*u),P=new ah(M,v,I,u);P.type=Di,P.needsUpdate=!0;let A=x*4;for(let y=0;y<u;y++){let C=g[y],O=f[y],F=E[y],B=v*I*4*y;for(let q=0;q<C.count;q++){let V=q*A;p===!0&&(s.fromBufferAttribute(C,q),M[B+V+0]=s.x,M[B+V+1]=s.y,M[B+V+2]=s.z,M[B+V+3]=0),m===!0&&(s.fromBufferAttribute(O,q),M[B+V+4]=s.x,M[B+V+5]=s.y,M[B+V+6]=s.z,M[B+V+7]=0),_===!0&&(s.fromBufferAttribute(F,q),M[B+V+8]=s.x,M[B+V+9]=s.y,M[B+V+10]=s.z,M[B+V+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new ee(v,I)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Q1(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var mh=class extends wn{constructor(e,t,i,s,r,o,a,c,l,h=To){if(h!==To&&h!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===To&&(i=Sr),i===void 0&&h===Do&&(i=No),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ln,this.minFilter=c!==void 0?c:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Q0=new wn,o0=new mh(1,1),ex=new ah,tx=new Mp,nx=new fh,a0=[],c0=[],l0=new Float32Array(16),h0=new Float32Array(9),u0=new Float32Array(4);function Bo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=a0[s];if(r===void 0&&(r=new Float32Array(s),a0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kh(n,e){let t=c0[e];t===void 0&&(t=new Int32Array(e),c0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function eC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function nC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function iC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function sC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;u0.set(i),n.uniformMatrix2fv(this.addr,!1,u0),Ht(t,i)}}function rC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;h0.set(i),n.uniformMatrix3fv(this.addr,!1,h0),Ht(t,i)}}function oC(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;l0.set(i),n.uniformMatrix4fv(this.addr,!1,l0),Ht(t,i)}}function aC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function lC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function hC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function uC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function fC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function pC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function mC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(o0.compareFunction=$0,r=o0):r=Q0,t.setTexture2D(e||r,s)}function gC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tx,s)}function _C(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nx,s)}function vC(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ex,s)}function yC(n){switch(n){case 5126:return eC;case 35664:return tC;case 35665:return nC;case 35666:return iC;case 35674:return sC;case 35675:return rC;case 35676:return oC;case 5124:case 35670:return aC;case 35667:case 35671:return cC;case 35668:case 35672:return lC;case 35669:case 35673:return hC;case 5125:return uC;case 36294:return dC;case 36295:return fC;case 36296:return pC;case 35678:case 36198:case 36298:case 36306:case 35682:return mC;case 35679:case 36299:case 36307:return gC;case 35680:case 36300:case 36308:case 36293:return _C;case 36289:case 36303:case 36311:case 36292:return vC}}function xC(n,e){n.uniform1fv(this.addr,e)}function EC(n,e){let t=Bo(e,this.size,2);n.uniform2fv(this.addr,t)}function SC(n,e){let t=Bo(e,this.size,3);n.uniform3fv(this.addr,t)}function wC(n,e){let t=Bo(e,this.size,4);n.uniform4fv(this.addr,t)}function bC(n,e){let t=Bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function MC(n,e){let t=Bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function TC(n,e){let t=Bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function AC(n,e){n.uniform1iv(this.addr,e)}function CC(n,e){n.uniform2iv(this.addr,e)}function IC(n,e){n.uniform3iv(this.addr,e)}function RC(n,e){n.uniform4iv(this.addr,e)}function PC(n,e){n.uniform1uiv(this.addr,e)}function NC(n,e){n.uniform2uiv(this.addr,e)}function DC(n,e){n.uniform3uiv(this.addr,e)}function LC(n,e){n.uniform4uiv(this.addr,e)}function OC(n,e,t){let i=this.cache,s=e.length,r=kh(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Q0,r[o])}function UC(n,e,t){let i=this.cache,s=e.length,r=kh(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tx,r[o])}function kC(n,e,t){let i=this.cache,s=e.length,r=kh(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||nx,r[o])}function FC(n,e,t){let i=this.cache,s=e.length,r=kh(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ex,r[o])}function BC(n){switch(n){case 5126:return xC;case 35664:return EC;case 35665:return SC;case 35666:return wC;case 35674:return bC;case 35675:return MC;case 35676:return TC;case 5124:case 35670:return AC;case 35667:case 35671:return CC;case 35668:case 35672:return IC;case 35669:case 35673:return RC;case 5125:return PC;case 36294:return NC;case 36295:return DC;case 36296:return LC;case 35678:case 36198:case 36298:case 36306:case 35682:return OC;case 35679:case 36299:case 36307:return UC;case 35680:case 36300:case 36308:case 36293:return kC;case 36289:case 36303:case 36311:case 36292:return FC}}var Cp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yC(t.type)}},Ip=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BC(t.type)}},Rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Nf=/(\w+)(\])?(\[|\.)?/g;function d0(n,e){n.seq.push(e),n.map[e.id]=e}function zC(n,e,t){let i=n.name,s=i.length;for(Nf.lastIndex=0;;){let r=Nf.exec(i),o=Nf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){d0(t,l===void 0?new Cp(a,n,e):new Ip(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Rp(a),d0(t,u)),t=u}}}var Co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);zC(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function f0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var VC=37297,HC=0;function GC(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var p0=new Ye;function WC(n){nt._getMatrix(p0,nt.workingColorSpace,n);let e=`mat3( ${p0.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Uh:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function m0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+GC(n.getShaderSource(e),o)}else return s}function qC(n,e){let t=WC(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function XC(n,e){let t;switch(e){case hm:t="Linear";break;case um:t="Reinhard";break;case dm:t="Cineon";break;case cc:t="ACESFilmic";break;case fm:t="AgX";break;case pm:t="Neutral";break;case bM:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new D;function YC(){nt.getLuminanceCoefficients(Wl);let n=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $C(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function KC(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function JC(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ya(n){return n!==""}function g0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(n){return n.replace(jC,QC)}var ZC=new Map;function QC(n,e){let t=Ke[e];if(t===void 0){let i=ZC.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Pp(t)}var eI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(n){return n.replace(eI,tI)}function tI(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function y0(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function nI(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===O0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===lm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===es&&(e="SHADOWMAP_TYPE_VSM"),e}function iI(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ro:case Po:e="ENVMAP_TYPE_CUBE";break;case Oh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sI(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Po&&(e="ENVMAP_MODE_REFRACTION"),e}function rI(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case U0:e="ENVMAP_BLENDING_MULTIPLY";break;case SM:e="ENVMAP_BLENDING_MIX";break;case wM:e="ENVMAP_BLENDING_ADD";break}return e}function oI(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function aI(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=nI(t),l=iI(t),h=sI(t),u=rI(t),d=oI(t),p=$C(t),m=KC(r),_=s.createProgram(),g,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ya).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ya).join(`
`),f.length>0&&(f+=`
`)):(g=[y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),f=[y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Is?"#define TONE_MAPPING":"",t.toneMapping!==Is?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Is?XC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,qC("linearToOutputTexel",t.outputColorSpace),YC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=Pp(o),o=g0(o,t),o=_0(o,t),a=Pp(a),a=g0(a,t),a=_0(a,t),o=v0(o),a=v0(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Dy?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=E+g+o,v=E+f+a,I=f0(s,s.VERTEX_SHADER,x),M=f0(s,s.FRAGMENT_SHADER,v);s.attachShader(_,I),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(C){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(I).trim(),B=s.getShaderInfoLog(M).trim(),q=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,M);else{let j=m0(s,I,"vertex"),W=m0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+j+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||B==="")&&(V=!1);V&&(C.diagnostics={runnable:q,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:B,prefix:f}})}s.deleteShader(I),s.deleteShader(M),A=new Co(s,_),S=JC(s,_)}let A;this.getUniforms=function(){return A===void 0&&P(this),A};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,VC)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HC++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=M,this}var cI=0,Np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dp(e),t.set(e,i)),i}},Dp=class{constructor(e){this.id=cI++,this.code=e,this.usedTimes=0}};function lI(n,e,t,i,s,r,o){let a=new lh,c=new Np,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,y,C,O,F){let B=O.fog,q=F.geometry,V=S.isMeshStandardMaterial?O.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),W=j&&j.mapping===Oh?j.image.height:null,ce=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=fe!==void 0?fe.length:0,Ue=0;q.morphAttributes.position!==void 0&&(Ue=1),q.morphAttributes.normal!==void 0&&(Ue=2),q.morphAttributes.color!==void 0&&(Ue=3);let rt,Y,ne,Se;if(ce){let _t=Ni[ce];rt=_t.vertexShader,Y=_t.fragmentShader}else rt=S.vertexShader,Y=S.fragmentShader,c.update(S),ne=c.getVertexShaderID(S),Se=c.getFragmentShaderID(S);let ae=n.getRenderTarget(),Pe=n.state.buffers.depth.getReversed(),Oe=F.isInstancedMesh===!0,Le=F.isBatchedMesh===!0,ot=!!S.map,Z=!!S.matcap,re=!!j,N=!!S.aoMap,Re=!!S.lightMap,te=!!S.bumpMap,Ee=!!S.normalMap,le=!!S.displacementMap,ke=!!S.emissiveMap,ye=!!S.metalnessMap,T=!!S.roughnessMap,w=S.anisotropy>0,z=S.clearcoat>0,$=S.dispersion>0,Q=S.iridescence>0,K=S.sheen>0,Te=S.transmission>0,ue=w&&!!S.anisotropyMap,xe=z&&!!S.clearcoatMap,Qe=z&&!!S.clearcoatNormalMap,ie=z&&!!S.clearcoatRoughnessMap,we=Q&&!!S.iridescenceMap,Fe=Q&&!!S.iridescenceThicknessMap,Ve=K&&!!S.sheenColorMap,be=K&&!!S.sheenRoughnessMap,it=!!S.specularMap,$e=!!S.specularColorMap,Et=!!S.specularIntensityMap,L=Te&&!!S.transmissionMap,de=Te&&!!S.thicknessMap,X=!!S.gradientMap,J=!!S.alphaMap,_e=S.alphaTest>0,pe=!!S.alphaHash,qe=!!S.extensions,Ot=Is;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let en={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:rt,fragmentShader:Y,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:Se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Le,batchingColor:Le&&F._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&F.instanceColor!==null,instancingMorph:Oe&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ko,alphaToCoverage:!!S.alphaToCoverage,map:ot,matcap:Z,envMap:re,envMapMode:re&&j.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:Re,bumpMap:te,normalMap:Ee,displacementMap:d&&le,emissiveMap:ke,normalMapObjectSpace:Ee&&S.normalMapType===CM,normalMapTangentSpace:Ee&&S.normalMapType===Y0,metalnessMap:ye,roughnessMap:T,anisotropy:w,anisotropyMap:ue,clearcoat:z,clearcoatMap:xe,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ie,dispersion:$,iridescence:Q,iridescenceMap:we,iridescenceThicknessMap:Fe,sheen:K,sheenColorMap:Ve,sheenRoughnessMap:be,specularMap:it,specularColorMap:$e,specularIntensityMap:Et,transmission:Te,transmissionMap:L,thicknessMap:de,gradientMap:X,opaque:S.transparent===!1&&S.blending===Cs&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:_e,alphaHash:pe,combine:S.combine,mapUv:ot&&_(S.map.channel),aoMapUv:N&&_(S.aoMap.channel),lightMapUv:Re&&_(S.lightMap.channel),bumpMapUv:te&&_(S.bumpMap.channel),normalMapUv:Ee&&_(S.normalMap.channel),displacementMapUv:le&&_(S.displacementMap.channel),emissiveMapUv:ke&&_(S.emissiveMap.channel),metalnessMapUv:ye&&_(S.metalnessMap.channel),roughnessMapUv:T&&_(S.roughnessMap.channel),anisotropyMapUv:ue&&_(S.anisotropyMap.channel),clearcoatMapUv:xe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(S.sheenRoughnessMap.channel),specularMapUv:it&&_(S.specularMap.channel),specularColorMapUv:$e&&_(S.specularColorMap.channel),specularIntensityMapUv:Et&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:de&&_(S.thicknessMap.channel),alphaMapUv:J&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ee||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(ot||J),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ue,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:ot&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:ke&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dn,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en}function f(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(E(y,S),x(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function E(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let y=m[S.type],C;if(y){let O=Ni[y];C=Os.clone(O.uniforms)}else C=S.uniforms;return C}function I(S,y){let C;for(let O=0,F=h.length;O<F;O++){let B=h[O];if(B.cacheKey===y){C=B,++C.usedTimes;break}}return C===void 0&&(C=new aI(n,y,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:I,releaseProgram:M,releaseShaderCache:P,programs:h,dispose:A}}function hI(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uI(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function x0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function E0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,m,_,g){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=_,f.group=g),e++,f}function a(u,d,p,m,_,g){let f=o(u,d,p,m,_,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,m,_,g){let f=o(u,d,p,m,_,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||uI),i.length>1&&i.sort(d||x0),s.length>1&&s.sort(d||x0)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function dI(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new E0,n.set(i,[o])):s>=r.length?(o=new E0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function fI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Me};break;case"SpotLight":t={position:new D,direction:new D,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function pI(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var mI=0;function gI(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _I(n){let e=new fI,t=pI(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new yt,o=new yt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,E=0,x=0,v=0,I=0,M=0,P=0;l.sort(gI);for(let S=0,y=l.length;S<y;S++){let C=l[S],O=C.color,F=C.intensity,B=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*F,u+=O.g*F,d+=O.b*F;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],F);P++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=C.shadow.matrix,E++}i.directional[p]=V,p++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(O).multiplyScalar(F),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[_]=V;let j=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,j.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[_]=j.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=q,v++}_++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(O).multiplyScalar(F),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let j=C.shadow,W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=V,m++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(F),V.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[f]=V,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==p||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==f||A.numDirectionalShadows!==E||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==I||A.numLightProbes!==P)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+I-M,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=P,A.directionalLength=p,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=f,A.numDirectionalShadows=E,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=I,A.numLightProbes=P,i.version=mI++)}function c(l,h){let u=0,d=0,p=0,m=0,_=0,g=h.matrixWorldInverse;for(let f=0,E=l.length;f<E;f++){let x=l[f];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function S0(n){let e=new _I(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vI(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new S0(n),e.set(s,[a])):r>=o.length?(a=new S0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Lp=class extends Ds{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=TM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Op=class extends Ds{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},yI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xI=`uniform sampler2D shadow_pass;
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
}`;function EI(n,e,t){let i=new ec,s=new ee,r=new ee,o=new It,a=new Lp({depthPacking:AM}),c=new Op,l={},h=t.maxTextureSize,u={[Rs]:rn,[rn]:Rs,[Dn]:Dn},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:yI,fragmentShader:xI}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new wt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=O0;let f=this.type;this.render=function(M,P,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Li),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=f!==es&&this.type===es,B=f===es&&this.type!==es;for(let q=0,V=M.length;q<V;q++){let j=M[q],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ce=W.getFrameExtents();if(s.multiply(ce),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,W.mapSize.y=r.y)),W.map===null||F===!0||B===!0){let ve=this.type!==es?{minFilter:Ln,magFilter:Ln}:{};W.map!==null&&W.map.dispose(),W.map=new $t(s.x,s.y,ve),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let fe=W.getViewportCount();for(let ve=0;ve<fe;ve++){let Ue=W.getViewport(ve);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),O.viewport(o),W.updateMatrices(j,ve),i=W.getFrustum(),v(P,A,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===es&&E(W,A),W.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(S,y,C)};function E(M,P){let A=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new $t(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(P,null,A,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(P,null,A,p,_,null)}function x(M,P,A,S){let y=null,C=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)y=C;else if(y=A.isPointLight===!0?c:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let O=y.uuid,F=P.uuid,B=l[O];B===void 0&&(B={},l[O]=B);let q=B[F];q===void 0&&(q=y.clone(),B[F]=q,P.addEventListener("dispose",I)),y=q}if(y.visible=P.visible,y.wireframe=P.wireframe,S===es?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=n.properties.get(y);O.light=A}return y}function v(M,P,A,S,y){if(M.visible===!1)return;if(M.layers.test(P.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===es)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let F=e.update(M),B=M.material;if(Array.isArray(B)){let q=F.groups;for(let V=0,j=q.length;V<j;V++){let W=q[V],ce=B[W.materialIndex];if(ce&&ce.visible){let fe=x(M,ce,S,y);M.onBeforeShadow(n,M,P,A,F,fe,W),n.renderBufferDirect(A,null,F,fe,M,W),M.onAfterShadow(n,M,P,A,F,fe,W)}}}else if(B.visible){let q=x(M,B,S,y);M.onBeforeShadow(n,M,P,A,F,q,null),n.renderBufferDirect(A,null,F,q,M,null),M.onAfterShadow(n,M,P,A,F,q,null)}}let O=M.children;for(let F=0,B=O.length;F<B;F++)v(O[F],P,A,S,y)}function I(M){M.target.removeEventListener("dispose",I);for(let A in l){let S=l[A],y=M.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var SI={[Bf]:zf,[Vf]:Wf,[Hf]:qf,[Io]:Gf,[zf]:Bf,[Wf]:Vf,[qf]:Hf,[Gf]:Io};function wI(n,e){function t(){let L=!1,de=new It,X=null,J=new It(0,0,0,0);return{setMask:function(_e){X!==_e&&!L&&(n.colorMask(_e,_e,_e,_e),X=_e)},setLocked:function(_e){L=_e},setClear:function(_e,pe,qe,Ot,en){en===!0&&(_e*=Ot,pe*=Ot,qe*=Ot),de.set(_e,pe,qe,Ot),J.equals(de)===!1&&(n.clearColor(_e,pe,qe,Ot),J.copy(de))},reset:function(){L=!1,X=null,J.set(-1,0,0,0)}}}function i(){let L=!1,de=!1,X=null,J=null,_e=null;return{setReversed:function(pe){if(de!==pe){let qe=e.get("EXT_clip_control");de?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let Ot=_e;_e=null,this.setClear(Ot)}de=pe},getReversed:function(){return de},setTest:function(pe){pe?ae(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(pe){X!==pe&&!L&&(n.depthMask(pe),X=pe)},setFunc:function(pe){if(de&&(pe=SI[pe]),J!==pe){switch(pe){case Bf:n.depthFunc(n.NEVER);break;case zf:n.depthFunc(n.ALWAYS);break;case Vf:n.depthFunc(n.LESS);break;case Io:n.depthFunc(n.LEQUAL);break;case Hf:n.depthFunc(n.EQUAL);break;case Gf:n.depthFunc(n.GEQUAL);break;case Wf:n.depthFunc(n.GREATER);break;case qf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=pe}},setLocked:function(pe){L=pe},setClear:function(pe){_e!==pe&&(de&&(pe=1-pe),n.clearDepth(pe),_e=pe)},reset:function(){L=!1,X=null,J=null,_e=null,de=!1}}}function s(){let L=!1,de=null,X=null,J=null,_e=null,pe=null,qe=null,Ot=null,en=null;return{setTest:function(_t){L||(_t?ae(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(_t){de!==_t&&!L&&(n.stencilMask(_t),de=_t)},setFunc:function(_t,ci,Yi){(X!==_t||J!==ci||_e!==Yi)&&(n.stencilFunc(_t,ci,Yi),X=_t,J=ci,_e=Yi)},setOp:function(_t,ci,Yi){(pe!==_t||qe!==ci||Ot!==Yi)&&(n.stencilOp(_t,ci,Yi),pe=_t,qe=ci,Ot=Yi)},setLocked:function(_t){L=_t},setClear:function(_t){en!==_t&&(n.clearStencil(_t),en=_t)},reset:function(){L=!1,de=null,X=null,J=null,_e=null,pe=null,qe=null,Ot=null,en=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,E=null,x=null,v=null,I=null,M=null,P=new Me(0,0,0),A=0,S=!1,y=null,C=null,O=null,F=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=j>=2);let ce=null,fe={},ve=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),rt=new It().fromArray(ve),Y=new It().fromArray(Ue);function ne(L,de,X,J){let _e=new Uint8Array(4),pe=n.createTexture();n.bindTexture(L,pe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<X;qe++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(de+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return pe}let Se={};Se[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Io),te(!1),Ee(My),ae(n.CULL_FACE),N(Li);function ae(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Pe(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Oe(L,de){return u[L]!==de?(n.bindFramebuffer(L,de),u[L]=de,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=de),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Le(L,de){let X=p,J=!1;if(L){X=d.get(de),X===void 0&&(X=[],d.set(de,X));let _e=L.textures;if(X.length!==_e.length||X[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,qe=_e.length;pe<qe;pe++)X[pe]=n.COLOR_ATTACHMENT0+pe;X.length=_e.length,J=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,J=!0);J&&n.drawBuffers(X)}function ot(L){return m!==L?(n.useProgram(L),m=L,!0):!1}let Z={[_r]:n.FUNC_ADD,[rM]:n.FUNC_SUBTRACT,[oM]:n.FUNC_REVERSE_SUBTRACT};Z[aM]=n.MIN,Z[cM]=n.MAX;let re={[lM]:n.ZERO,[hM]:n.ONE,[uM]:n.SRC_COLOR,[kf]:n.SRC_ALPHA,[_M]:n.SRC_ALPHA_SATURATE,[mM]:n.DST_COLOR,[fM]:n.DST_ALPHA,[dM]:n.ONE_MINUS_SRC_COLOR,[Ff]:n.ONE_MINUS_SRC_ALPHA,[gM]:n.ONE_MINUS_DST_COLOR,[pM]:n.ONE_MINUS_DST_ALPHA,[vM]:n.CONSTANT_COLOR,[yM]:n.ONE_MINUS_CONSTANT_COLOR,[xM]:n.CONSTANT_ALPHA,[EM]:n.ONE_MINUS_CONSTANT_ALPHA};function N(L,de,X,J,_e,pe,qe,Ot,en,_t){if(L===Li){_===!0&&(Pe(n.BLEND),_=!1);return}if(_===!1&&(ae(n.BLEND),_=!0),L!==sM){if(L!==g||_t!==S){if((f!==_r||v!==_r)&&(n.blendEquation(n.FUNC_ADD),f=_r,v=_r),_t)switch(L){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rs:n.blendFunc(n.ONE,n.ONE);break;case Ty:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ay:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ty:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ay:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,x=null,I=null,M=null,P.set(0,0,0),A=0,g=L,S=_t}return}_e=_e||de,pe=pe||X,qe=qe||J,(de!==f||_e!==v)&&(n.blendEquationSeparate(Z[de],Z[_e]),f=de,v=_e),(X!==E||J!==x||pe!==I||qe!==M)&&(n.blendFuncSeparate(re[X],re[J],re[pe],re[qe]),E=X,x=J,I=pe,M=qe),(Ot.equals(P)===!1||en!==A)&&(n.blendColor(Ot.r,Ot.g,Ot.b,en),P.copy(Ot),A=en),g=L,S=!1}function Re(L,de){L.side===Dn?Pe(n.CULL_FACE):ae(n.CULL_FACE);let X=L.side===rn;de&&(X=!X),te(X),L.blending===Cs&&L.transparent===!1?N(Li):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;a.setTest(J),J&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ke(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(L){y!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),y=L)}function Ee(L){L!==nM?(ae(n.CULL_FACE),L!==C&&(L===My?n.cullFace(n.BACK):L===iM?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),C=L}function le(L){L!==O&&(V&&n.lineWidth(L),O=L)}function ke(L,de,X){L?(ae(n.POLYGON_OFFSET_FILL),(F!==de||B!==X)&&(n.polygonOffset(de,X),F=de,B=X)):Pe(n.POLYGON_OFFSET_FILL)}function ye(L){L?ae(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function T(L){L===void 0&&(L=n.TEXTURE0+q-1),ce!==L&&(n.activeTexture(L),ce=L)}function w(L,de,X){X===void 0&&(ce===null?X=n.TEXTURE0+q-1:X=ce);let J=fe[X];J===void 0&&(J={type:void 0,texture:void 0},fe[X]=J),(J.type!==L||J.texture!==de)&&(ce!==X&&(n.activeTexture(X),ce=X),n.bindTexture(L,de||Se[L]),J.type=L,J.texture=de)}function z(){let L=fe[ce];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ve(L){rt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),rt.copy(L))}function be(L){Y.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function it(L,de){let X=l.get(de);X===void 0&&(X=new WeakMap,l.set(de,X));let J=X.get(L);J===void 0&&(J=n.getUniformBlockIndex(de,L.name),X.set(L,J))}function $e(L,de){let J=l.get(de).get(L);c.get(de)!==J&&(n.uniformBlockBinding(de,J,L.__bindingPointIndex),c.set(de,J))}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ce=null,fe={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,E=null,x=null,v=null,I=null,M=null,P=new Me(0,0,0),A=0,S=!1,y=null,C=null,O=null,F=null,B=null,rt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Pe,bindFramebuffer:Oe,drawBuffers:Le,useProgram:ot,setBlending:N,setMaterial:Re,setFlipSided:te,setCullFace:Ee,setLineWidth:le,setPolygonOffset:ke,setScissorTest:ye,activeTexture:T,bindTexture:w,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:we,texImage3D:Fe,updateUBOMapping:it,uniformBlockBinding:$e,texStorage2D:Qe,texStorage3D:ie,texSubImage2D:K,texSubImage3D:Te,compressedTexSubImage2D:ue,compressedTexSubImage3D:xe,scissor:Ve,viewport:be,reset:Et}}function w0(n,e,t,i){let s=bI(i);switch(t){case V0:return n*e;case G0:return n*e;case W0:return n*e*2;case vm:return n*e/s.components*s.byteLength;case ym:return n*e/s.components*s.byteLength;case q0:return n*e*2/s.components*s.byteLength;case xm:return n*e*2/s.components*s.byteLength;case H0:return n*e*3/s.components*s.byteLength;case fi:return n*e*4/s.components*s.byteLength;case Em:return n*e*4/s.components*s.byteLength;case Zl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eh:case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jf:case Zf:return Math.max(n,16)*Math.max(e,8)/4;case Kf:case jf:return Math.max(n,8)*Math.max(e,8)/2;case Qf:case ep:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case np:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ip:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case op:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ap:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case up:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nh:case gp:case _p:return Math.ceil(n/4)*Math.ceil(e/4)*16;case X0:case vp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yp:case xp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bI(n){switch(n){case os:case F0:return{byteLength:1,components:1};case Qa:case B0:case Un:return{byteLength:2,components:1};case gm:case _m:return{byteLength:2,components:4};case Sr:case mm:case Di:return{byteLength:4,components:1};case z0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function MI(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function m(T,w){return p?new OffscreenCanvas(T,w):rh("canvas")}function _(T,w,z){let $=1,Q=ye(T);if((Q.width>z||Q.height>z)&&($=z/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor($*Q.width),Te=Math.floor($*Q.height);u===void 0&&(u=m(K,Te));let ue=w?m(K,Te):u;return ue.width=K,ue.height=Te,ue.getContext("2d").drawImage(T,0,0,K,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Te+")."),ue}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function g(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,w,z,$,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=w;if(w===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),w===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),w===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),w===n.RGBA){let Te=Q?Uh:nt.getTransfer($);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=Te===mt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(T,w){let z;return T?w===null||w===Sr||w===No?z=n.DEPTH24_STENCIL8:w===Di?z=n.DEPTH32F_STENCIL8:w===Qa&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Sr||w===No?z=n.DEPTH_COMPONENT24:w===Di?z=n.DEPTH_COMPONENT32F:w===Qa&&(z=n.DEPTH_COMPONENT16),z}function I(T,w){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ln&&T.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function M(T){let w=T.target;w.removeEventListener("dispose",M),A(w),w.isVideoTexture&&h.delete(w)}function P(T){let w=T.target;w.removeEventListener("dispose",P),y(w)}function A(T){let w=i.get(T);if(w.__webglInit===void 0)return;let z=T.source,$=d.get(z);if($){let Q=$[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(T),Object.keys($).length===0&&d.delete(z)}i.remove(T)}function S(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let z=T.source,$=d.get(z);delete $[w.__cacheKey],o.memory.textures--}function y(T){let w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let Q=0;Q<w.__webglFramebuffer[$].length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[$][Q]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=T.textures;for(let $=0,Q=z.length;$<Q;$++){let K=i.get(z[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(z[$])}i.remove(T)}let C=0;function O(){C=0}function F(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function B(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function q(T,w){let z=i.get(T);if(T.isVideoTexture&&le(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,T,w);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function V(T,w){let z=i.get(T);if(T.version>0&&z.__version!==T.version){Y(z,T,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function j(T,w){let z=i.get(T);if(T.version>0&&z.__version!==T.version){Y(z,T,w);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function W(T,w){let z=i.get(T);if(T.version>0&&z.__version!==T.version){ne(z,T,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}let ce={[Za]:n.REPEAT,[xr]:n.CLAMP_TO_EDGE,[$f]:n.MIRRORED_REPEAT},fe={[Ln]:n.NEAREST,[MM]:n.NEAREST_MIPMAP_NEAREST,[bl]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[nf]:n.LINEAR_MIPMAP_NEAREST,[Er]:n.LINEAR_MIPMAP_LINEAR},ve={[IM]:n.NEVER,[OM]:n.ALWAYS,[RM]:n.LESS,[$0]:n.LEQUAL,[PM]:n.EQUAL,[LM]:n.GEQUAL,[NM]:n.GREATER,[DM]:n.NOTEQUAL};function Ue(T,w){if(w.type===Di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Wn||w.magFilter===nf||w.magFilter===bl||w.magFilter===Er||w.minFilter===Wn||w.minFilter===nf||w.minFilter===bl||w.minFilter===Er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ce[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ce[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ce[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,fe[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ln||w.minFilter!==bl&&w.minFilter!==Er||w.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function rt(T,w){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",M));let $=w.source,Q=d.get($);Q===void 0&&(Q={},d.set($,Q));let K=B(w);if(K!==T.__cacheKey){Q[K]===void 0&&(Q[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[K].usedTimes++;let Te=Q[T.__cacheKey];Te!==void 0&&(Q[T.__cacheKey].usedTimes--,Te.usedTimes===0&&S(w)),T.__cacheKey=K,T.__webglTexture=Q[K].texture}return z}function Y(T,w,z){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);let Q=rt(T,w),K=w.source;t.bindTexture($,T.__webglTexture,n.TEXTURE0+z);let Te=i.get(K);if(K.version!==Te.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);let ue=nt.getPrimaries(nt.workingColorSpace),xe=w.colorSpace===As?null:nt.getPrimaries(w.colorSpace),Qe=w.colorSpace===As||ue===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ie=_(w.image,!1,s.maxTextureSize);ie=ke(w,ie);let we=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),Ve=x(w.internalFormat,we,Fe,w.colorSpace,w.isVideoTexture);Ue($,w);let be,it=w.mipmaps,$e=w.isVideoTexture!==!0,Et=Te.__version===void 0||Q===!0,L=K.dataReady,de=I(w,ie);if(w.isDepthTexture)Ve=v(w.format===Do,w.type),Et&&($e?t.texStorage2D(n.TEXTURE_2D,1,Ve,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ve,ie.width,ie.height,0,we,Fe,null));else if(w.isDataTexture)if(it.length>0){$e&&Et&&t.texStorage2D(n.TEXTURE_2D,de,Ve,it[0].width,it[0].height);for(let X=0,J=it.length;X<J;X++)be=it[X],$e?L&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,be.width,be.height,we,Fe,be.data):t.texImage2D(n.TEXTURE_2D,X,Ve,be.width,be.height,0,we,Fe,be.data);w.generateMipmaps=!1}else $e?(Et&&t.texStorage2D(n.TEXTURE_2D,de,Ve,ie.width,ie.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,we,Fe,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ve,ie.width,ie.height,0,we,Fe,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$e&&Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Ve,it[0].width,it[0].height,ie.depth);for(let X=0,J=it.length;X<J;X++)if(be=it[X],w.format!==fi)if(we!==null)if($e){if(L)if(w.layerUpdates.size>0){let _e=w0(be.width,be.height,w.format,w.type);for(let pe of w.layerUpdates){let qe=be.data.subarray(pe*_e/be.data.BYTES_PER_ELEMENT,(pe+1)*_e/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,pe,be.width,be.height,1,we,qe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,ie.depth,we,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ve,be.width,be.height,ie.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,ie.depth,we,Fe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Ve,be.width,be.height,ie.depth,0,we,Fe,be.data)}else{$e&&Et&&t.texStorage2D(n.TEXTURE_2D,de,Ve,it[0].width,it[0].height);for(let X=0,J=it.length;X<J;X++)be=it[X],w.format!==fi?we!==null?$e?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,be.width,be.height,we,be.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Ve,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?L&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,be.width,be.height,we,Fe,be.data):t.texImage2D(n.TEXTURE_2D,X,Ve,be.width,be.height,0,we,Fe,be.data)}else if(w.isDataArrayTexture)if($e){if(Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Ve,ie.width,ie.height,ie.depth),L)if(w.layerUpdates.size>0){let X=w0(ie.width,ie.height,w.format,w.type);for(let J of w.layerUpdates){let _e=ie.data.subarray(J*X/ie.data.BYTES_PER_ELEMENT,(J+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,we,Fe,_e)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,we,Fe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,ie.width,ie.height,ie.depth,0,we,Fe,ie.data);else if(w.isData3DTexture)$e?(Et&&t.texStorage3D(n.TEXTURE_3D,de,Ve,ie.width,ie.height,ie.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,we,Fe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,ie.width,ie.height,ie.depth,0,we,Fe,ie.data);else if(w.isFramebufferTexture){if(Et)if($e)t.texStorage2D(n.TEXTURE_2D,de,Ve,ie.width,ie.height);else{let X=ie.width,J=ie.height;for(let _e=0;_e<de;_e++)t.texImage2D(n.TEXTURE_2D,_e,Ve,X,J,0,we,Fe,null),X>>=1,J>>=1}}else if(it.length>0){if($e&&Et){let X=ye(it[0]);t.texStorage2D(n.TEXTURE_2D,de,Ve,X.width,X.height)}for(let X=0,J=it.length;X<J;X++)be=it[X],$e?L&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,we,Fe,be):t.texImage2D(n.TEXTURE_2D,X,Ve,we,Fe,be);w.generateMipmaps=!1}else if($e){if(Et){let X=ye(ie);t.texStorage2D(n.TEXTURE_2D,de,Ve,X.width,X.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Fe,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ve,we,Fe,ie);g(w)&&f($),Te.__version=K.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function ne(T,w,z){if(w.image.length!==6)return;let $=rt(T,w),Q=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);let K=i.get(Q);if(Q.version!==K.__version||$===!0){t.activeTexture(n.TEXTURE0+z);let Te=nt.getPrimaries(nt.workingColorSpace),ue=w.colorSpace===As?null:nt.getPrimaries(w.colorSpace),xe=w.colorSpace===As||Te===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Qe=w.isCompressedTexture||w.image[0].isCompressedTexture,ie=w.image[0]&&w.image[0].isDataTexture,we=[];for(let J=0;J<6;J++)!Qe&&!ie?we[J]=_(w.image[J],!0,s.maxCubemapSize):we[J]=ie?w.image[J].image:w.image[J],we[J]=ke(w,we[J]);let Fe=we[0],Ve=r.convert(w.format,w.colorSpace),be=r.convert(w.type),it=x(w.internalFormat,Ve,be,w.colorSpace),$e=w.isVideoTexture!==!0,Et=K.__version===void 0||$===!0,L=Q.dataReady,de=I(w,Fe);Ue(n.TEXTURE_CUBE_MAP,w);let X;if(Qe){$e&&Et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,it,Fe.width,Fe.height);for(let J=0;J<6;J++){X=we[J].mipmaps;for(let _e=0;_e<X.length;_e++){let pe=X[_e];w.format!==fi?Ve!==null?$e?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,0,0,pe.width,pe.height,Ve,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,it,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,0,0,pe.width,pe.height,Ve,be,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,it,pe.width,pe.height,0,Ve,be,pe.data)}}}else{if(X=w.mipmaps,$e&&Et){X.length>0&&de++;let J=ye(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,it,J.width,J.height)}for(let J=0;J<6;J++)if(ie){$e?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,we[J].width,we[J].height,Ve,be,we[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,it,we[J].width,we[J].height,0,Ve,be,we[J].data);for(let _e=0;_e<X.length;_e++){let qe=X[_e].image[J].image;$e?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,0,0,qe.width,qe.height,Ve,be,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,it,qe.width,qe.height,0,Ve,be,qe.data)}}else{$e?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ve,be,we[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,it,Ve,be,we[J]);for(let _e=0;_e<X.length;_e++){let pe=X[_e];$e?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,0,0,Ve,be,pe.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,it,Ve,be,pe.image[J])}}}g(w)&&f(n.TEXTURE_CUBE_MAP),K.__version=Q.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Se(T,w,z,$,Q,K){let Te=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),xe=x(z.internalFormat,Te,ue,z.colorSpace),Qe=i.get(w),ie=i.get(z);if(ie.__renderTarget=w,!Qe.__hasExternalTextures){let we=Math.max(1,w.width>>K),Fe=Math.max(1,w.height>>K);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,xe,we,Fe,w.depth,0,Te,ue,null):t.texImage2D(Q,K,xe,we,Fe,0,Te,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Q,ie.__webglTexture,0,te(w)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Q,ie.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(T,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let $=w.depthTexture,Q=$&&$.isDepthTexture?$.type:null,K=v(w.stencilBuffer,Q),Te=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=te(w);Ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,K,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,T)}else{let $=w.textures;for(let Q=0;Q<$.length;Q++){let K=$[Q],Te=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),xe=x(K.internalFormat,Te,ue,K.colorSpace),Qe=te(w);z&&Ee(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,xe,w.width,w.height):Ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let Q=$.__webglTexture,K=te(w);if(w.depthTexture.format===To)Ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Do)Ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Oe(T){let w=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=$}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Pe(w.__webglFramebuffer,T)}else if(z){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),ae(w.__webglDepthbuffer[$],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,K)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ae(w.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(T,w,z){let $=i.get(T);w!==void 0&&Se($.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Oe(T)}function ot(T){let w=T.texture,z=i.get(T),$=i.get(w);T.addEventListener("dispose",P);let Q=T.textures,K=T.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let xe=0;xe<w.mipmaps.length;xe++)z.__webglFramebuffer[ue][xe]=n.createFramebuffer()}else z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<w.mipmaps.length;ue++)z.__webglFramebuffer[ue]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ue=0,xe=Q.length;ue<xe;ue++){let Qe=i.get(Q[ue]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Ee(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){let xe=Q[ue];z.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);let Qe=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),we=x(xe.internalFormat,Qe,ie,xe.colorSpace,T.isXRRenderTarget===!0),Fe=te(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,we,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,w);for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)Se(z.__webglFramebuffer[ue][xe],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe);else Se(z.__webglFramebuffer[ue],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(w)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,xe=Q.length;ue<xe;ue++){let Qe=Q[ue],ie=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),Ue(n.TEXTURE_2D,Qe),Se(z.__webglFramebuffer,T,Qe,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),g(Qe)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ue=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,$.__webglTexture),Ue(ue,w),w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)Se(z.__webglFramebuffer[xe],T,w,n.COLOR_ATTACHMENT0,ue,xe);else Se(z.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,ue,0);g(w)&&f(ue),t.unbindTexture()}T.depthBuffer&&Oe(T)}function Z(T){let w=T.textures;for(let z=0,$=w.length;z<$;z++){let Q=w[z];if(g(Q)){let K=E(T),Te=i.get(Q).__webglTexture;t.bindTexture(K,Te),f(K),t.unbindTexture()}}}let re=[],N=[];function Re(T){if(T.samples>0){if(Ee(T)===!1){let w=T.textures,z=T.width,$=T.height,Q=n.COLOR_BUFFER_BIT,K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(T),ue=w.length>1;if(ue)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);let Qe=i.get(w[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,Q,n.NEAREST),c===!0&&(re.length=0,N.length=0,re.push(n.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(re.push(K),N.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);let Qe=i.get(w[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function te(T){return Math.min(s.maxSamples,T.samples)}function Ee(T){let w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function le(T){let w=o.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function ke(T,w){let z=T.colorSpace,$=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==ko&&z!==As&&(nt.getTransfer(z)===mt?($!==fi||Q!==os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Le,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ee}function TI(n,e){function t(i,s=As){let r,o=nt.getTransfer(s);if(i===os)return n.UNSIGNED_BYTE;if(i===gm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_m)return n.UNSIGNED_SHORT_5_5_5_1;if(i===z0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===F0)return n.BYTE;if(i===B0)return n.SHORT;if(i===Qa)return n.UNSIGNED_SHORT;if(i===mm)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===V0)return n.ALPHA;if(i===H0)return n.RGB;if(i===fi)return n.RGBA;if(i===G0)return n.LUMINANCE;if(i===W0)return n.LUMINANCE_ALPHA;if(i===To)return n.DEPTH_COMPONENT;if(i===Do)return n.DEPTH_STENCIL;if(i===vm)return n.RED;if(i===ym)return n.RED_INTEGER;if(i===q0)return n.RG;if(i===xm)return n.RG_INTEGER;if(i===Em)return n.RGBA_INTEGER;if(i===Zl||i===Ql||i===eh||i===th)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===th)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===th)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kf||i===Jf||i===jf||i===Zf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qf||i===ep||i===tp)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qf||i===ep)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===np||i===ip||i===sp||i===rp||i===op||i===ap||i===cp||i===lp||i===hp||i===up||i===dp||i===fp||i===pp||i===mp)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===np)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ip)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===op)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ap)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===up)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mp)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===gp||i===_p)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nh)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_p)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===X0||i===vp||i===yp||i===xp)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===No?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Up=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},is=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},AI={type:"move"},$a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),f=this._getHandJoint(l,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(AI)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new is;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},CI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,II=`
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

}`,kp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new wn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pt({vertexShader:CI,fragmentShader:II,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fp=class extends Ps{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,_=new kp,g=t.getContextAttributes(),f=null,E=null,x=[],v=[],I=new ee,M=null,P=new un;P.viewport=new It;let A=new un;A.viewport=new It;let S=[P,A],y=new Up,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=x[Y];return ne===void 0&&(ne=new $a,x[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=x[Y];return ne===void 0&&(ne=new $a,x[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=x[Y];return ne===void 0&&(ne=new $a,x[Y]=ne),ne.getHandSpace()};function F(Y){let ne=v.indexOf(Y.inputSource);if(ne===-1)return;let Se=x[ne];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,l||o),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<x.length;Y++){let ne=v[Y];ne!==null&&(v[Y]=null,x[Y].disconnect(ne))}C=null,O=null,_.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,E=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new $t(p.framebufferWidth,p.framebufferHeight,{format:fi,type:os,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,Se=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?Do:To,Se=g.stencil?No:Sr);let Pe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new $t(d.textureWidth,d.textureHeight,{format:fi,type:os,depthTexture:new mh(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(Y){for(let ne=0;ne<Y.removed.length;ne++){let Se=Y.removed[ne],ae=v.indexOf(Se);ae>=0&&(v[ae]=null,x[ae].disconnect(Se))}for(let ne=0;ne<Y.added.length;ne++){let Se=Y.added[ne],ae=v.indexOf(Se);if(ae===-1){for(let Oe=0;Oe<x.length;Oe++)if(Oe>=v.length){v.push(Se),ae=Oe;break}else if(v[Oe]===null){v[Oe]=Se,ae=Oe;break}if(ae===-1)break}let Pe=x[ae];Pe&&Pe.connect(Se)}}let V=new D,j=new D;function W(Y,ne,Se){V.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(Se.matrixWorld);let ae=V.distanceTo(j),Pe=ne.projectionMatrix.elements,Oe=Se.projectionMatrix.elements,Le=Pe[14]/(Pe[10]-1),ot=Pe[14]/(Pe[10]+1),Z=(Pe[9]+1)/Pe[5],re=(Pe[9]-1)/Pe[5],N=(Pe[8]-1)/Pe[0],Re=(Oe[8]+1)/Oe[0],te=Le*N,Ee=Le*Re,le=ae/(-N+Re),ke=le*-N;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ke),Y.translateZ(le),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pe[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let ye=Le+le,T=ot+le,w=te-ke,z=Ee+(ae-ke),$=Z*ot/T*ye,Q=re*ot/T*ye;Y.projectionMatrix.makePerspective(w,z,$,Q,ye,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ce(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ne=Y.near,Se=Y.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(Se=_.depthFar)),y.near=A.near=P.near=ne,y.far=A.far=P.far=Se,(C!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,O=y.far),P.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,y.layers.mask=P.layers.mask|A.layers.mask;let ae=Y.parent,Pe=y.cameras;ce(y,ae);for(let Oe=0;Oe<Pe.length;Oe++)ce(Pe[Oe],ae);Pe.length===2?W(y,P,A):y.projectionMatrix.copy(P.projectionMatrix),fe(Y,y,ae)};function fe(Y,ne,Se){Se===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Sp*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ve=null;function Ue(Y,ne){if(h=ne.getViewerPose(l||o),m=ne,h!==null){let Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ae=!1;Se.length!==y.cameras.length&&(y.cameras.length=0,ae=!0);for(let Oe=0;Oe<Se.length;Oe++){let Le=Se[Oe],ot=null;if(p!==null)ot=p.getViewport(Le);else{let re=u.getViewSubImage(d,Le);ot=re.viewport,Oe===0&&(e.setRenderTargetTextures(E,re.colorTexture,d.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(E))}let Z=S[Oe];Z===void 0&&(Z=new un,Z.layers.enable(Oe),Z.viewport=new It,S[Oe]=Z),Z.matrix.fromArray(Le.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Le.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(ot.x,ot.y,ot.width,ot.height),Oe===0&&(y.matrix.copy(Z.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ae===!0&&y.cameras.push(Z)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){let Oe=u.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&_.init(e,Oe,s.renderState)}}for(let Se=0;Se<x.length;Se++){let ae=v[Se],Pe=x[Se];ae!==null&&Pe!==void 0&&Pe.update(ae,ne,l||o)}ve&&ve(Y,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}let rt=new Z0;rt.setAnimationLoop(Ue),this.setAnimationLoop=function(Y){ve=Y},this.dispose=function(){}}},mr=new qn,RI=new yt;function PI(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,j0(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,E,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,E,x):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===rn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===rn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let E=e.get(f),x=E.envMap,v=E.envMapRotation;x&&(g.envMap.value=x,mr.copy(v),mr.x*=-1,mr.y*=-1,mr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),g.envMapRotation.value.setFromMatrix4(RI.makeRotationFromEuler(mr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,E,x){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=x*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let E=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function NI(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,x){let v=x.program;i.uniformBlockBinding(E,v)}function l(E,x){let v=s[E.id];v===void 0&&(m(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",g));let I=x.program;i.updateUBOMapping(E,I);let M=e.render.frame;r[E.id]!==M&&(d(E),r[E.id]=M)}function h(E){let x=u();E.__bindingPointIndex=x;let v=n.createBuffer(),I=E.__size,M=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let x=s[E.id],v=E.uniforms,I=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,P=v.length;M<P;M++){let A=Array.isArray(v[M])?v[M]:[v[M]];for(let S=0,y=A.length;S<y;S++){let C=A[S];if(p(C,M,S,I)===!0){let O=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],B=0;for(let q=0;q<F.length;q++){let V=F[q],j=_(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+B,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,x,v,I){let M=E.value,P=x+"_"+v;if(I[P]===void 0)return typeof M=="number"||typeof M=="boolean"?I[P]=M:I[P]=M.clone(),!0;{let A=I[P];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return I[P]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(E){let x=E.uniforms,v=0,I=16;for(let P=0,A=x.length;P<A;P++){let S=Array.isArray(x[P])?x[P]:[x[P]];for(let y=0,C=S.length;y<C;y++){let O=S[y],F=Array.isArray(O.value)?O.value:[O.value];for(let B=0,q=F.length;B<q;B++){let V=F[B],j=_(V),W=v%I,ce=W%j.boundary,fe=W+ce;v+=ce,fe!==0&&I-fe<j.storage&&(v+=I-fe),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=j.storage}}}let M=v%I;return M>0&&(v+=I-M),E.__size=v,E.__cache={},this}function _(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function g(E){let x=E.target;x.removeEventListener("dispose",g);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var gh=class{constructor(e={}){let{canvas:t=kM(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,f=null,E=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=Is,this.toneMappingExposure=1;let v=this,I=!1,M=0,P=0,A=null,S=-1,y=null,C=new It,O=new It,F=null,B=new Me(0),q=0,V=t.width,j=t.height,W=1,ce=null,fe=null,ve=new It(0,0,V,j),Ue=new It(0,0,V,j),rt=!1,Y=new ec,ne=!1,Se=!1,ae=new yt,Pe=new yt,Oe=new D,Le=new It,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function re(){return A===null?W:1}let N=i;function Re(b,U){return t.getContext(b,U)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",pe,!1),N===null){let U="webgl2";if(N=Re(U,b),N===null)throw Re(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let te,Ee,le,ke,ye,T,w,z,$,Q,K,Te,ue,xe,Qe,ie,we,Fe,Ve,be,it,$e,Et,L;function de(){te=new $1(N),te.init(),$e=new TI(N,te),Ee=new H1(N,te,e,$e),le=new wI(N,te),Ee.reverseDepthBuffer&&d&&le.buffers.depth.setReversed(!0),ke=new j1(N),ye=new hI,T=new MI(N,te,le,ye,Ee,$e,ke),w=new W1(v),z=new Y1(v),$=new sT(N),Et=new z1(N,$),Q=new K1(N,$,ke,Et),K=new Q1(N,Q,$,ke),Ve=new Z1(N,Ee,T),ie=new G1(ye),Te=new lI(v,w,z,te,Ee,Et,ie),ue=new PI(v,ye),xe=new dI,Qe=new vI(te),Fe=new B1(v,w,z,le,K,p,c),we=new EI(v,K,Ee),L=new NI(N,ke,Ee,le),be=new V1(N,te,ke),it=new J1(N,te,ke),ke.programs=Te.programs,v.capabilities=Ee,v.extensions=te,v.properties=ye,v.renderLists=xe,v.shadowMap=we,v.state=le,v.info=ke}de();let X=new Fp(v,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(V,j,!1))},this.getSize=function(b){return b.set(V,j)},this.setSize=function(b,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,j=U,t.width=Math.floor(b*W),t.height=Math.floor(U*W),H===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(V*W,j*W).floor()},this.setDrawingBufferSize=function(b,U,H){V=b,j=U,W=H,t.width=Math.floor(b*H),t.height=Math.floor(U*H),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,U,H,G){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,U,H,G),le.viewport(C.copy(ve).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Ue)},this.setScissor=function(b,U,H,G){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,U,H,G),le.scissor(O.copy(Ue).multiplyScalar(W).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(b){le.setScissorTest(rt=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){fe=b},this.getClearColor=function(b){return b.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(b=!0,U=!0,H=!0){let G=0;if(b){let k=!1;if(A!==null){let oe=A.texture.format;k=oe===Em||oe===xm||oe===ym}if(k){let oe=A.texture.type,me=oe===os||oe===Sr||oe===Qa||oe===No||oe===gm||oe===_m,Ae=Fe.getClearColor(),Ce=Fe.getClearAlpha(),Ge=Ae.r,Xe=Ae.g,Ie=Ae.b;me?(m[0]=Ge,m[1]=Xe,m[2]=Ie,m[3]=Ce,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=Ge,_[1]=Xe,_[2]=Ie,_[3]=Ce,N.clearBufferiv(N.COLOR,0,_))}else G|=N.COLOR_BUFFER_BIT}U&&(G|=N.DEPTH_BUFFER_BIT),H&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),xe.dispose(),Qe.dispose(),ye.dispose(),w.dispose(),z.dispose(),K.dispose(),Et.dispose(),L.dispose(),Te.dispose(),X.dispose(),X.removeEventListener("sessionstart",_y),X.removeEventListener("sessionend",vy),lr.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=ke.autoReset,U=we.enabled,H=we.autoUpdate,G=we.needsUpdate,k=we.type;de(),ke.autoReset=b,we.enabled=U,we.autoUpdate=H,we.needsUpdate=G,we.type=k}function pe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function qe(b){let U=b.target;U.removeEventListener("dispose",qe),Ot(U)}function Ot(b){en(b),ye.remove(b)}function en(b){let U=ye.get(b).programs;U!==void 0&&(U.forEach(function(H){Te.releaseProgram(H)}),b.isShaderMaterial&&Te.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,H,G,k,oe){U===null&&(U=ot);let me=k.isMesh&&k.matrixWorld.determinant()<0,Ae=Qb(b,U,H,G,k);le.setMaterial(G,me);let Ce=H.index,Ge=1;if(G.wireframe===!0){if(Ce=Q.getWireframeAttribute(H),Ce===void 0)return;Ge=2}let Xe=H.drawRange,Ie=H.attributes.position,at=Xe.start*Ge,St=(Xe.start+Xe.count)*Ge;oe!==null&&(at=Math.max(at,oe.start*Ge),St=Math.min(St,(oe.start+oe.count)*Ge)),Ce!==null?(at=Math.max(at,0),St=Math.min(St,Ce.count)):Ie!=null&&(at=Math.max(at,0),St=Math.min(St,Ie.count));let At=St-at;if(At<0||At===1/0)return;Et.setup(k,G,Ae,H,Ce);let En,ft=be;if(Ce!==null&&(En=$.get(Ce),ft=it,ft.setIndex(En)),k.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*re()),ft.setMode(N.LINES)):ft.setMode(N.TRIANGLES);else if(k.isLine){let Ne=G.linewidth;Ne===void 0&&(Ne=1),le.setLineWidth(Ne*re()),k.isLineSegments?ft.setMode(N.LINES):k.isLineLoop?ft.setMode(N.LINE_LOOP):ft.setMode(N.LINE_STRIP)}else k.isPoints?ft.setMode(N.POINTS):k.isSprite&&ft.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ft.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ft.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ne=k._multiDrawStarts,$i=k._multiDrawCounts,pt=k._multiDrawCount,li=Ce?$.get(Ce).bytesPerElement:1,ao=ye.get(G).currentProgram.getUniforms();for(let Rn=0;Rn<pt;Rn++)ao.setValue(N,"_gl_DrawID",Rn),ft.render(Ne[Rn]/li,$i[Rn])}else if(k.isInstancedMesh)ft.renderInstances(at,At,k.count);else if(H.isInstancedBufferGeometry){let Ne=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,$i=Math.min(H.instanceCount,Ne);ft.renderInstances(at,At,$i)}else ft.render(at,At)};function _t(b,U,H){b.transparent===!0&&b.side===Dn&&b.forceSinglePass===!1?(b.side=rn,b.needsUpdate=!0,wl(b,U,H),b.side=Rs,b.needsUpdate=!0,wl(b,U,H),b.side=Dn):wl(b,U,H)}this.compile=function(b,U,H=null){H===null&&(H=b),f=Qe.get(H),f.init(U),x.push(f),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),b!==H&&b.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let G=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let oe=k.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){let Ae=oe[me];_t(Ae,H,k),G.add(Ae)}else _t(oe,H,k),G.add(oe)}),x.pop(),f=null,G},this.compileAsync=function(b,U,H=null){let G=this.compile(b,U,H);return new Promise(k=>{function oe(){if(G.forEach(function(me){ye.get(me).currentProgram.isReady()&&G.delete(me)}),G.size===0){k(b);return}setTimeout(oe,10)}te.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ci=null;function Yi(b){ci&&ci(b)}function _y(){lr.stop()}function vy(){lr.start()}let lr=new Z0;lr.setAnimationLoop(Yi),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(b){ci=b,X.setAnimationLoop(b),b===null?lr.stop():lr.start()},X.addEventListener("sessionstart",_y),X.addEventListener("sessionend",vy),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,U,A),f=Qe.get(b,x.length),f.init(U),x.push(f),Pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Pe),Se=this.localClippingEnabled,ne=ie.init(this.clippingPlanes,Se),g=xe.get(b,E.length),g.init(),E.push(g),X.enabled===!0&&X.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&tf(oe,U,-1/0,v.sortObjects)}tf(b,U,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ce,fe),Z=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Z&&Fe.addToRenderList(g,b),this.info.render.frame++,ne===!0&&ie.beginShadows();let H=f.state.shadowsArray;we.render(H,b,U),ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,k=g.transmissive;if(f.setupLights(),U.isArrayCamera){let oe=U.cameras;if(k.length>0)for(let me=0,Ae=oe.length;me<Ae;me++){let Ce=oe[me];xy(G,k,b,Ce)}Z&&Fe.render(b);for(let me=0,Ae=oe.length;me<Ae;me++){let Ce=oe[me];yy(g,b,Ce,Ce.viewport)}}else k.length>0&&xy(G,k,b,U),Z&&Fe.render(b),yy(g,b,U);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(v,b,U),Et.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(f=x[x.length-1],ne===!0&&ie.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function tf(b,U,H,G){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){G&&Le.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pe);let me=K.update(b),Ae=b.material;Ae.visible&&g.push(b,me,Ae,H,Le.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){let me=K.update(b),Ae=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Le.copy(b.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Le.copy(me.boundingSphere.center)),Le.applyMatrix4(b.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ae)){let Ce=me.groups;for(let Ge=0,Xe=Ce.length;Ge<Xe;Ge++){let Ie=Ce[Ge],at=Ae[Ie.materialIndex];at&&at.visible&&g.push(b,me,at,H,Le.z,Ie)}}else Ae.visible&&g.push(b,me,Ae,H,Le.z,null)}}let oe=b.children;for(let me=0,Ae=oe.length;me<Ae;me++)tf(oe[me],U,H,G)}function yy(b,U,H,G){let k=b.opaque,oe=b.transmissive,me=b.transparent;f.setupLightsView(H),ne===!0&&ie.setGlobalState(v.clippingPlanes,H),G&&le.viewport(C.copy(G)),k.length>0&&Sl(k,U,H),oe.length>0&&Sl(oe,U,H),me.length>0&&Sl(me,U,H),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function xy(b,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new $t(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Un:os,minFilter:Er,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let oe=f.state.transmissionRenderTarget[G.id],me=G.viewport||C;oe.setSize(me.z,me.w);let Ae=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Z&&Fe.render(H);let Ce=v.toneMapping;v.toneMapping=Is;let Ge=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),ne===!0&&ie.setGlobalState(v.clippingPlanes,G),Sl(b,H,G),T.updateMultisampleRenderTarget(oe),T.updateRenderTargetMipmap(oe),te.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ie=0,at=U.length;Ie<at;Ie++){let St=U[Ie],At=St.object,En=St.geometry,ft=St.material,Ne=St.group;if(ft.side===Dn&&At.layers.test(G.layers)){let $i=ft.side;ft.side=rn,ft.needsUpdate=!0,Ey(At,H,G,En,ft,Ne),ft.side=$i,ft.needsUpdate=!0,Xe=!0}}Xe===!0&&(T.updateMultisampleRenderTarget(oe),T.updateRenderTargetMipmap(oe))}v.setRenderTarget(Ae),v.setClearColor(B,q),Ge!==void 0&&(G.viewport=Ge),v.toneMapping=Ce}function Sl(b,U,H){let G=U.isScene===!0?U.overrideMaterial:null;for(let k=0,oe=b.length;k<oe;k++){let me=b[k],Ae=me.object,Ce=me.geometry,Ge=G===null?me.material:G,Xe=me.group;Ae.layers.test(H.layers)&&Ey(Ae,U,H,Ce,Ge,Xe)}}function Ey(b,U,H,G,k,oe){b.onBeforeRender(v,U,H,G,k,oe),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(v,U,H,G,b,oe),k.transparent===!0&&k.side===Dn&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,v.renderBufferDirect(H,U,G,k,b,oe),k.side=Rs,k.needsUpdate=!0,v.renderBufferDirect(H,U,G,k,b,oe),k.side=Dn):v.renderBufferDirect(H,U,G,k,b,oe),b.onAfterRender(v,U,H,G,k,oe)}function wl(b,U,H){U.isScene!==!0&&(U=ot);let G=ye.get(b),k=f.state.lights,oe=f.state.shadowsArray,me=k.state.version,Ae=Te.getParameters(b,k.state,oe,U,H),Ce=Te.getProgramCacheKey(Ae),Ge=G.programs;G.environment=b.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(b.isMeshStandardMaterial?z:w).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",qe),Ge=new Map,G.programs=Ge);let Xe=Ge.get(Ce);if(Xe!==void 0){if(G.currentProgram===Xe&&G.lightsStateVersion===me)return wy(b,Ae),Xe}else Ae.uniforms=Te.getUniforms(b),b.onBeforeCompile(Ae,v),Xe=Te.acquireProgram(Ae,Ce),Ge.set(Ce,Xe),G.uniforms=Ae.uniforms;let Ie=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),wy(b,Ae),G.needsLights=tM(b),G.lightsStateVersion=me,G.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Xe,G.uniformsList=null,Xe}function Sy(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Co.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function wy(b,U){let H=ye.get(b);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Qb(b,U,H,G,k){U.isScene!==!0&&(U=ot),T.resetTextureUnits();let oe=U.fog,me=G.isMeshStandardMaterial?U.environment:null,Ae=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ko,Ce=(G.isMeshStandardMaterial?z:w).get(G.envMap||me),Ge=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Xe=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!H.morphAttributes.position,at=!!H.morphAttributes.normal,St=!!H.morphAttributes.color,At=Is;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(At=v.toneMapping);let En=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ft=En!==void 0?En.length:0,Ne=ye.get(G),$i=f.state.lights;if(ne===!0&&(Se===!0||b!==y)){let Vn=b===y&&G.id===S;ie.setState(G,b,Vn)}let pt=!1;G.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==$i.state.version||Ne.outputColorSpace!==Ae||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==Ce||G.fog===!0&&Ne.fog!==oe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ie.numPlanes||Ne.numIntersection!==ie.numIntersection)||Ne.vertexAlphas!==Ge||Ne.vertexTangents!==Xe||Ne.morphTargets!==Ie||Ne.morphNormals!==at||Ne.morphColors!==St||Ne.toneMapping!==At||Ne.morphTargetsCount!==ft)&&(pt=!0):(pt=!0,Ne.__version=G.version);let li=Ne.currentProgram;pt===!0&&(li=wl(G,U,k));let ao=!1,Rn=!1,ka=!1,Ct=li.getUniforms(),Pi=Ne.uniforms;if(le.useProgram(li.program)&&(ao=!0,Rn=!0,ka=!0),G.id!==S&&(S=G.id,Rn=!0),ao||y!==b){le.buffers.depth.getReversed()?(ae.copy(b.projectionMatrix),BM(ae),zM(ae),Ct.setValue(N,"projectionMatrix",ae)):Ct.setValue(N,"projectionMatrix",b.projectionMatrix),Ct.setValue(N,"viewMatrix",b.matrixWorldInverse);let ys=Ct.map.cameraPosition;ys!==void 0&&ys.setValue(N,Oe.setFromMatrixPosition(b.matrixWorld)),Ee.logarithmicDepthBuffer&&Ct.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ct.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Rn=!0,ka=!0)}if(k.isSkinnedMesh){Ct.setOptional(N,k,"bindMatrix"),Ct.setOptional(N,k,"bindMatrixInverse");let Vn=k.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Ct.setValue(N,"boneTexture",Vn.boneTexture,T))}k.isBatchedMesh&&(Ct.setOptional(N,k,"batchingTexture"),Ct.setValue(N,"batchingTexture",k._matricesTexture,T),Ct.setOptional(N,k,"batchingIdTexture"),Ct.setValue(N,"batchingIdTexture",k._indirectTexture,T),Ct.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&Ct.setValue(N,"batchingColorTexture",k._colorsTexture,T));let Fa=H.morphAttributes;if((Fa.position!==void 0||Fa.normal!==void 0||Fa.color!==void 0)&&Ve.update(k,H,li),(Rn||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,Ct.setValue(N,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Pi.envMap.value=Ce,Pi.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Pi.envMapIntensity.value=U.environmentIntensity),Rn&&(Ct.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&eM(Pi,ka),oe&&G.fog===!0&&ue.refreshFogUniforms(Pi,oe),ue.refreshMaterialUniforms(Pi,G,W,j,f.state.transmissionRenderTarget[b.id]),Co.upload(N,Sy(Ne),Pi,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Co.upload(N,Sy(Ne),Pi,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ct.setValue(N,"center",k.center),Ct.setValue(N,"modelViewMatrix",k.modelViewMatrix),Ct.setValue(N,"normalMatrix",k.normalMatrix),Ct.setValue(N,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Vn=G.uniformsGroups;for(let ys=0,xs=Vn.length;ys<xs;ys++){let by=Vn[ys];L.update(by,li),L.bind(by,li)}}return li}function eM(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function tM(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,U,H){ye.get(b.texture).__webglTexture=U,ye.get(b.depthTexture).__webglTexture=H;let G=ye.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){let H=ye.get(b);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,H=0){A=b,M=U,P=H;let G=!0,k=null,oe=!1,me=!1;if(b){let Ce=ye.get(b);if(Ce.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(N.FRAMEBUFFER,null),G=!1;else if(Ce.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Ce.__hasExternalTextures)T.rebindTextures(b,ye.get(b.texture).__webglTexture,ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ie=b.depthTexture;if(Ce.__boundDepthTexture!==Ie){if(Ie!==null&&ye.has(Ie)&&(b.width!==Ie.image.width||b.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(me=!0);let Xe=ye.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[U])?k=Xe[U][H]:k=Xe[U],oe=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?k=ye.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[H]:k=Xe,C.copy(b.viewport),O.copy(b.scissor),F=b.scissorTest}else C.copy(ve).multiplyScalar(W).floor(),O.copy(Ue).multiplyScalar(W).floor(),F=rt;if(le.bindFramebuffer(N.FRAMEBUFFER,k)&&G&&le.drawBuffers(b,k),le.viewport(C),le.scissor(O),le.setScissorTest(F),oe){let Ce=ye.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ce.__webglTexture,H)}else if(me){let Ce=ye.get(b.texture),Ge=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,H||0,Ge)}S=-1},this.readRenderTargetPixels=function(b,U,H,G,k,oe,me){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(Ae=Ae[me]),Ae){le.bindFramebuffer(N.FRAMEBUFFER,Ae);try{let Ce=b.texture,Ge=Ce.format,Xe=Ce.type;if(!Ee.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-G&&H>=0&&H<=b.height-k&&N.readPixels(U,H,G,k,$e.convert(Ge),$e.convert(Xe),oe)}finally{let Ce=A!==null?ye.get(A).__webglFramebuffer:null;le.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(b,U,H,G,k,oe,me){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(Ae=Ae[me]),Ae){let Ce=b.texture,Ge=Ce.format,Xe=Ce.type;if(!Ee.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-G&&H>=0&&H<=b.height-k){le.bindFramebuffer(N.FRAMEBUFFER,Ae);let Ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.bufferData(N.PIXEL_PACK_BUFFER,oe.byteLength,N.STREAM_READ),N.readPixels(U,H,G,k,$e.convert(Ge),$e.convert(Xe),0);let at=A!==null?ye.get(A).__webglFramebuffer:null;le.bindFramebuffer(N.FRAMEBUFFER,at);let St=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await FM(N,St,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,oe),N.deleteBuffer(Ie),N.deleteSync(St),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,H=0){b.isTexture!==!0&&(Xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);let G=Math.pow(2,-H),k=Math.floor(b.image.width*G),oe=Math.floor(b.image.height*G),me=U!==null?U.x:0,Ae=U!==null?U.y:0;T.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,me,Ae,k,oe),le.unbindTexture()},this.copyTextureToTexture=function(b,U,H=null,G=null,k=0){b.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],U=arguments[2],k=arguments[3]||0,H=null);let oe,me,Ae,Ce,Ge,Xe,Ie,at,St,At=b.isCompressedTexture?b.mipmaps[k]:b.image;H!==null?(oe=H.max.x-H.min.x,me=H.max.y-H.min.y,Ae=H.isBox3?H.max.z-H.min.z:1,Ce=H.min.x,Ge=H.min.y,Xe=H.isBox3?H.min.z:0):(oe=At.width,me=At.height,Ae=At.depth||1,Ce=0,Ge=0,Xe=0),G!==null?(Ie=G.x,at=G.y,St=G.z):(Ie=0,at=0,St=0);let En=$e.convert(U.format),ft=$e.convert(U.type),Ne;U.isData3DTexture?(T.setTexture3D(U,0),Ne=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),Ne=N.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),Ne=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let $i=N.getParameter(N.UNPACK_ROW_LENGTH),pt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),li=N.getParameter(N.UNPACK_SKIP_PIXELS),ao=N.getParameter(N.UNPACK_SKIP_ROWS),Rn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,At.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ce),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe);let ka=b.isDataArrayTexture||b.isData3DTexture,Ct=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Pi=ye.get(b),Fa=ye.get(U),Vn=ye.get(Pi.__renderTarget),ys=ye.get(Fa.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,Vn.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let xs=0;xs<Ae;xs++)ka&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ye.get(b).__webglTexture,k,Xe+xs),b.isDepthTexture?(Ct&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ye.get(U).__webglTexture,k,St+xs),N.blitFramebuffer(Ce,Ge,oe,me,Ie,at,oe,me,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ct?N.copyTexSubImage3D(Ne,k,Ie,at,St+xs,Ce,Ge,oe,me):N.copyTexSubImage2D(Ne,k,Ie,at,St+xs,Ce,Ge,oe,me);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ct?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Ne,k,Ie,at,St,oe,me,Ae,En,ft,At.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,k,Ie,at,St,oe,me,Ae,En,At.data):N.texSubImage3D(Ne,k,Ie,at,St,oe,me,Ae,En,ft,At):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,Ie,at,oe,me,En,ft,At.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,Ie,at,At.width,At.height,En,At.data):N.texSubImage2D(N.TEXTURE_2D,k,Ie,at,oe,me,En,ft,At);N.pixelStorei(N.UNPACK_ROW_LENGTH,$i),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,li),N.pixelStorei(N.UNPACK_SKIP_ROWS,ao),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Rn),k===0&&U.generateMipmaps&&N.generateMipmap(Ne),le.unbindTexture()},this.copyTextureToTexture3D=function(b,U,H=null,G=null,k=0){return b.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,b=arguments[2],U=arguments[3],k=arguments[4]||0),Xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,H,G,k)},this.initRenderTarget=function(b){ye.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),le.unbindTexture()},this.resetState=function(){M=0,P=0,A=null,le.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}},_h=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vh=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Bp=class extends wn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Ln,h=Ln,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yh=class extends ct{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wo=new yt,b0=new yt,ql=[],M0=new as,DI=new yt,Wa=new wt,qa=new Ns,Yn=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,DI)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new as),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wo),M0.copy(e.boundingBox).applyMatrix4(wo),this.boundingBox.union(M0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wo),qa.copy(e.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wo),b0.multiplyMatrices(i,wo),Wa.matrixWorld=b0,Wa.raycast(e,ql);for(let o=0,a=ql.length;o<a;o++){let c=ql[o];c.instanceId=r,c.object=this,t.push(c)}ql.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bp(new Float32Array(s*this.count),s,this.count,vm,Di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zp=class extends Ds{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T0=new yt,Vp=new ch,Xl=new Ns,Yl=new D,wr=class extends qt{constructor(e=new bt,t=new zp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;T0.copy(s).invert(),Vp.copy(e.ray).applyMatrix4(T0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=d,_=p;m<_;m++){let g=l.getX(m);Yl.fromBufferAttribute(u,g),A0(Yl,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,_=p;m<_;m++)Yl.fromBufferAttribute(u,m),A0(Yl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function A0(n,e,t,i,s,r,o){let a=Vp.distanceSqToPoint(n);if(a<t){let c=new D;Vp.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var br=class extends wn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ee:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,s=[],r=[],o=[],a=new D,c=new yt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(sn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(sn(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},tc=class extends $n{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hp=class extends tc{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wm(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var $l=new D,Df=new wm,Lf=new wm,Of=new wm,Gp=class extends $n{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($l.subVectors(s[0],s[1]).add(s[0]),l=$l);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($l.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$l),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Df.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),Lf.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),Of.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Df.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Lf.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Of.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Df.calc(c),Lf.calc(c),Of.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function C0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function LI(n,e){let t=1-n;return t*t*e}function OI(n,e){return 2*(1-n)*n*e}function UI(n,e){return n*n*e}function Ka(n,e,t,i){return LI(n,e)+OI(n,t)+UI(n,i)}function kI(n,e){let t=1-n;return t*t*t*e}function FI(n,e){let t=1-n;return 3*t*t*n*e}function BI(n,e){return 3*(1-n)*n*n*e}function zI(n,e){return n*n*n*e}function Ja(n,e,t,i,s){return kI(n,e)+FI(n,t)+BI(n,i)+zI(n,s)}var xh=class extends $n{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ja(e,s.x,r.x,o.x,a.x),Ja(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wp=class extends $n{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ja(e,s.x,r.x,o.x,a.x),Ja(e,s.y,r.y,o.y,a.y),Ja(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eh=class extends $n{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qp=class extends $n{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends $n{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ka(e,s.x,r.x,o.x),Ka(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xp=class extends $n{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ka(e,s.x,r.x,o.x),Ka(e,s.y,r.y,o.y),Ka(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wh=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(C0(a,c.x,l.x,h.x,u.x),C0(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},Yp=Object.freeze({__proto__:null,ArcCurve:Hp,CatmullRomCurve3:Gp,CubicBezierCurve:xh,CubicBezierCurve3:Wp,EllipseCurve:tc,LineCurve:Eh,LineCurve3:qp,QuadraticBezierCurve:Sh,QuadraticBezierCurve3:Xp,SplineCurve:wh}),$p=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Yp[s.type]().fromJSON(s))}return this}},bh=class extends $p{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Eh(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Sh(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new xh(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new tc(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var fn=class n extends bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,_=[],g=i/2,f=0;E(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function E(){let v=new D,I=new D,M=0,P=(t-e)/i;for(let A=0;A<=r;A++){let S=[],y=A/r,C=y*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,B=F*c+a,q=Math.sin(B),V=Math.cos(B);I.x=C*q,I.y=-y*i+g,I.z=C*V,u.push(I.x,I.y,I.z),v.set(q,P,V).normalize(),d.push(v.x,v.y,v.z),p.push(F,1-y),S.push(m++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let y=_[S][A],C=_[S+1][A],O=_[S+1][A+1],F=_[S][A+1];(e>0||S!==0)&&(h.push(y,C,F),M+=3),(t>0||S!==r-1)&&(h.push(C,O,F),M+=3)}l.addGroup(f,M,0),f+=M}function x(v){let I=m,M=new ee,P=new D,A=0,S=v===!0?e:t,y=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*y,0),d.push(0,y,0),p.push(.5,.5),m++;let C=m;for(let O=0;O<=s;O++){let B=O/s*c+a,q=Math.cos(B),V=Math.sin(B);P.x=S*V,P.y=g*y,P.z=S*q,u.push(P.x,P.y,P.z),d.push(0,y,0),M.x=q*.5+.5,M.y=V*.5*y+.5,p.push(M.x,M.y),m++}for(let O=0;O<s;O++){let F=I+O,B=C+O;v===!0?h.push(B,B+1,F):h.push(B+1,B,F),A+=3}l.addGroup(f,A,v===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nc=class n extends fn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mh=class n extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let x=new D,v=new D,I=new D;for(let M=0;M<t.length;M+=3)p(t[M+0],x),p(t[M+1],v),p(t[M+2],I),c(x,v,I,E)}function c(E,x,v,I){let M=I+1,P=[];for(let A=0;A<=M;A++){P[A]=[];let S=E.clone().lerp(v,A/M),y=x.clone().lerp(v,A/M),C=M-A;for(let O=0;O<=C;O++)O===0&&A===M?P[A][O]=S:P[A][O]=S.clone().lerp(y,O/C)}for(let A=0;A<M;A++)for(let S=0;S<2*(M-A)-1;S++){let y=Math.floor(S/2);S%2===0?(d(P[A][y+1]),d(P[A+1][y]),d(P[A][y])):(d(P[A][y+1]),d(P[A+1][y+1]),d(P[A+1][y]))}}function l(E){let x=new D;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(E),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let E=new D;for(let x=0;x<r.length;x+=3){E.x=r[x+0],E.y=r[x+1],E.z=r[x+2];let v=g(E)/2/Math.PI+.5,I=f(E)/Math.PI+.5;o.push(v,1-I)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){let x=o[E+0],v=o[E+2],I=o[E+4],M=Math.max(x,v,I),P=Math.min(x,v,I);M>.9&&P<.1&&(x<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),I<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,x){let v=E*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function m(){let E=new D,x=new D,v=new D,I=new D,M=new ee,P=new ee,A=new ee;for(let S=0,y=0;S<r.length;S+=9,y+=6){E.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),M.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),I.copy(E).add(x).add(v).divideScalar(3);let C=g(I);_(M,y+0,E,C),_(P,y+2,x,C),_(A,y+4,v,C)}}function _(E,x,v,I){I<0&&E.x===1&&(o[x]=E.x-1),v.x===0&&v.z===0&&(o[x]=I/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ic=class extends bh{constructor(e){super(e),this.uuid=Fo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new bh().fromJSON(s))}return this}},VI={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ix(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(i&&(r=XI(n,e,r,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let m=t;m<s;m+=t)u=n[m],d=n[m+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return sc(r,o,t,a,c,p,0),o}};function ix(n,e,t,i,s){let r,o;if(s===iR(n,e,t,i)>0)for(r=e;r<t;r+=i)o=I0(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=I0(r,n[r],n[r+1],o);return o&&Fh(o,o.next)&&(oc(o),o=o.next),o}function Mr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fh(t,t.next)||Nt(t.prev,t,t.next)===0)){if(oc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sc(n,e,t,i,s,r,o){if(!n)return;!o&&r&&jI(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?GI(n,i,s,r):HI(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),oc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=WI(Mr(n),e,t),sc(n,e,t,i,s,r,2)):o===2&&qI(n,e,t,i,s,r):sc(Mr(n),e,t,i,s,r,1);break}}}function HI(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Mo(s,a,r,c,o,l,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function GI(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,f=Kp(p,m,e,t,i),E=Kp(_,g,e,t,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=f&&v&&v.z<=E;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Mo(a,h,c,u,l,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=p&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Mo(a,h,c,u,l,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Mo(a,h,c,u,l,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=E;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Mo(a,h,c,u,l,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function WI(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Fh(s,r)&&sx(s,i,i.next,r)&&rc(s,r)&&rc(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),oc(i),oc(i.next),i=n=r),i=i.next}while(i!==n);return Mr(i)}function qI(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eR(o,a)){let c=rx(o,a);o=Mr(o,o.next),c=Mr(c,c.next),sc(o,e,t,i,s,r,0),sc(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function XI(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=ix(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(QI(l));for(s.sort(YI),r=0;r<s.length;r++)t=$I(s[r],t);return t}function YI(n,e){return n.x-e.x}function $I(n,e){let t=KI(n,e);if(!t)return e;let i=rx(t,n);return Mr(i,i.next),Mr(t,t.next)}function KI(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Mo(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),rc(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&JI(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function JI(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function jI(n,e,t,i){let s=n;do s.z===0&&(s.z=Kp(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ZI(s)}function ZI(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function Kp(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function QI(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Mo(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function eR(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tR(n,e)&&(rc(n,e)&&rc(e,n)&&nR(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||Fh(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fh(n,e){return n.x===e.x&&n.y===e.y}function sx(n,e,t,i){let s=Jl(Nt(n,e,t)),r=Jl(Nt(n,e,i)),o=Jl(Nt(t,i,n)),a=Jl(Nt(t,i,e));return!!(s!==r&&o!==a||s===0&&Kl(n,t,e)||r===0&&Kl(n,i,e)||o===0&&Kl(t,n,i)||a===0&&Kl(t,e,i))}function Kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jl(n){return n>0?1:n<0?-1:0}function tR(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function rc(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function nR(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rx(n,e){let t=new Jp(n.i,n.x,n.y),i=new Jp(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function I0(n,e,t,i){let s=new Jp(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jp(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iR(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ja=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];R0(e),P0(i,e);let o=e.length;t.forEach(R0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,P0(i,t[c]);let a=VI.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function R0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function P0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Th=class n extends bt{constructor(e=new ic([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:sR,x,v=!1,I,M,P,A;f&&(x=f.getSpacedPoints(h),v=!0,d=!1,I=f.computeFrenetFrames(h,!1),M=new D,P=new D,A=new D),d||(g=0,p=0,m=0,_=0);let S=a.extractPoints(l),y=S.shape,C=S.holes;if(!ja.isClockWise(y)){y=y.reverse();for(let Z=0,re=C.length;Z<re;Z++){let N=C[Z];ja.isClockWise(N)&&(C[Z]=N.reverse())}}let F=ja.triangulateShape(y,C),B=y;for(let Z=0,re=C.length;Z<re;Z++){let N=C[Z];y=y.concat(N)}function q(Z,re,N){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(re,N)}let V=y.length,j=F.length;function W(Z,re,N){let Re,te,Ee,le=Z.x-re.x,ke=Z.y-re.y,ye=N.x-Z.x,T=N.y-Z.y,w=le*le+ke*ke,z=le*T-ke*ye;if(Math.abs(z)>Number.EPSILON){let $=Math.sqrt(w),Q=Math.sqrt(ye*ye+T*T),K=re.x-ke/$,Te=re.y+le/$,ue=N.x-T/Q,xe=N.y+ye/Q,Qe=((ue-K)*T-(xe-Te)*ye)/(le*T-ke*ye);Re=K+le*Qe-Z.x,te=Te+ke*Qe-Z.y;let ie=Re*Re+te*te;if(ie<=2)return new ee(Re,te);Ee=Math.sqrt(ie/2)}else{let $=!1;le>Number.EPSILON?ye>Number.EPSILON&&($=!0):le<-Number.EPSILON?ye<-Number.EPSILON&&($=!0):Math.sign(ke)===Math.sign(T)&&($=!0),$?(Re=-ke,te=le,Ee=Math.sqrt(w)):(Re=le,te=ke,Ee=Math.sqrt(w/2))}return new ee(Re/Ee,te/Ee)}let ce=[];for(let Z=0,re=B.length,N=re-1,Re=Z+1;Z<re;Z++,N++,Re++)N===re&&(N=0),Re===re&&(Re=0),ce[Z]=W(B[Z],B[N],B[Re]);let fe=[],ve,Ue=ce.concat();for(let Z=0,re=C.length;Z<re;Z++){let N=C[Z];ve=[];for(let Re=0,te=N.length,Ee=te-1,le=Re+1;Re<te;Re++,Ee++,le++)Ee===te&&(Ee=0),le===te&&(le=0),ve[Re]=W(N[Re],N[Ee],N[le]);fe.push(ve),Ue=Ue.concat(ve)}for(let Z=0;Z<g;Z++){let re=Z/g,N=p*Math.cos(re*Math.PI/2),Re=m*Math.sin(re*Math.PI/2)+_;for(let te=0,Ee=B.length;te<Ee;te++){let le=q(B[te],ce[te],Re);ae(le.x,le.y,-N)}for(let te=0,Ee=C.length;te<Ee;te++){let le=C[te];ve=fe[te];for(let ke=0,ye=le.length;ke<ye;ke++){let T=q(le[ke],ve[ke],Re);ae(T.x,T.y,-N)}}}let rt=m+_;for(let Z=0;Z<V;Z++){let re=d?q(y[Z],Ue[Z],rt):y[Z];v?(P.copy(I.normals[0]).multiplyScalar(re.x),M.copy(I.binormals[0]).multiplyScalar(re.y),A.copy(x[0]).add(P).add(M),ae(A.x,A.y,A.z)):ae(re.x,re.y,0)}for(let Z=1;Z<=h;Z++)for(let re=0;re<V;re++){let N=d?q(y[re],Ue[re],rt):y[re];v?(P.copy(I.normals[Z]).multiplyScalar(N.x),M.copy(I.binormals[Z]).multiplyScalar(N.y),A.copy(x[Z]).add(P).add(M),ae(A.x,A.y,A.z)):ae(N.x,N.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){let re=Z/g,N=p*Math.cos(re*Math.PI/2),Re=m*Math.sin(re*Math.PI/2)+_;for(let te=0,Ee=B.length;te<Ee;te++){let le=q(B[te],ce[te],Re);ae(le.x,le.y,u+N)}for(let te=0,Ee=C.length;te<Ee;te++){let le=C[te];ve=fe[te];for(let ke=0,ye=le.length;ke<ye;ke++){let T=q(le[ke],ve[ke],Re);v?ae(T.x,T.y+x[h-1].y,x[h-1].x+N):ae(T.x,T.y,u+N)}}}Y(),ne();function Y(){let Z=s.length/3;if(d){let re=0,N=V*re;for(let Re=0;Re<j;Re++){let te=F[Re];Pe(te[2]+N,te[1]+N,te[0]+N)}re=h+g*2,N=V*re;for(let Re=0;Re<j;Re++){let te=F[Re];Pe(te[0]+N,te[1]+N,te[2]+N)}}else{for(let re=0;re<j;re++){let N=F[re];Pe(N[2],N[1],N[0])}for(let re=0;re<j;re++){let N=F[re];Pe(N[0]+V*h,N[1]+V*h,N[2]+V*h)}}i.addGroup(Z,s.length/3-Z,0)}function ne(){let Z=s.length/3,re=0;Se(B,re),re+=B.length;for(let N=0,Re=C.length;N<Re;N++){let te=C[N];Se(te,re),re+=te.length}i.addGroup(Z,s.length/3-Z,1)}function Se(Z,re){let N=Z.length;for(;--N>=0;){let Re=N,te=N-1;te<0&&(te=Z.length-1);for(let Ee=0,le=h+g*2;Ee<le;Ee++){let ke=V*Ee,ye=V*(Ee+1),T=re+Re+ke,w=re+te+ke,z=re+te+ye,$=re+Re+ye;Oe(T,w,z,$)}}}function ae(Z,re,N){c.push(Z),c.push(re),c.push(N)}function Pe(Z,re,N){Le(Z),Le(re),Le(N);let Re=s.length/3,te=E.generateTopUV(i,s,Re-3,Re-2,Re-1);ot(te[0]),ot(te[1]),ot(te[2])}function Oe(Z,re,N,Re){Le(Z),Le(re),Le(Re),Le(re),Le(N),Le(Re);let te=s.length/3,Ee=E.generateSideWallUV(i,s,te-6,te-3,te-2,te-1);ot(Ee[0]),ot(Ee[1]),ot(Ee[3]),ot(Ee[1]),ot(Ee[2]),ot(Ee[3])}function Le(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function ot(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return rR(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yp[s.type]().fromJSON(s)),new n(i,e.options)}},sR={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ee(r,o),new ee(a,c),new ee(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ee(o,1-c),new ee(l,1-u),new ee(d,1-m),new ee(_,1-f)]:[new ee(a,1-c),new ee(h,1-u),new ee(p,1-m),new ee(g,1-f)]}};function rR(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ah=class n extends Mh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ch=class n extends Mh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var On=class n extends bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,d=new D,p=[],m=[],_=[],g=[];for(let f=0;f<=i;f++){let E=[],x=f/i,v=0;f===0&&o===0?v=.5/t:f===i&&c===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){let M=I/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(M+v,1-x),E.push(l++)}h.push(E)}for(let f=0;f<i;f++)for(let E=0;E<t;E++){let x=h[f][E+1],v=h[f][E],I=h[f+1][E],M=h[f+1][E+1];(f!==0||o>0)&&p.push(x,v,M),(f!==i-1||c<Math.PI)&&p.push(v,I,M)}this.setIndex(p),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ac=class n extends bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,d=new D;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let _=m/s*r,g=p/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let _=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,E=(s+1)*p+m;o.push(_,g,E),o.push(g,f,E)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ih=class extends Pt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Kn=class extends Ds{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Y0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function jl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function oR(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Uo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jp=class extends Uo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cy,endingEnd:Cy}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Iy:r=e,a=2*t-i;break;case Ry:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Iy:o=e,c=2*i-t;break;case Ry:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,f=-d*g+2*d*_-d*m,E=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,x=(-1-p)*g+(1.5+p)*_+.5*m,v=p*g-p*_;for(let I=0;I!==a;++I)r[I]=f*o[h+I]+E*o[l+I]+x*o[c+I]+v*o[u+I];return r}},Zp=class extends Uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Qp=class extends Uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jl(t,this.TimeBufferType),this.values=jl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jl(e.times,Array),values:jl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ih:t=this.InterpolantFactoryMethodDiscrete;break;case Ep:t=this.InterpolantFactoryMethodLinear;break;case sf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ih;case this.InterpolantFactoryMethodLinear:return Ep;case this.InterpolantFactoryMethodSmooth:return sf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&oR(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sf,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Ep;var Tr=class extends mi{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=ih;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends mi{};em.prototype.ValueTypeName="color";var tm=class extends mi{};tm.prototype.ValueTypeName="number";var nm=class extends Uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Rh=class extends mi{InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}};Rh.prototype.ValueTypeName="quaternion";Rh.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends mi{constructor(e,t,i){super(e,t,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=ih;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var im=class extends mi{};im.prototype.ValueTypeName="vector";var sm=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},aR=new sm,rm=class{constructor(e){this.manager=e!==void 0?e:aR,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};rm.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ph=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Nh=class extends Ph{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Uf=new yt,N0=new D,D0=new D,om=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ec,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;N0.setFromMatrixPosition(e.matrixWorld),t.position.copy(N0),D0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(D0),t.updateMatrixWorld(),Uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var am=class extends om{constructor(){super(new Oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dh=class extends Ph{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new am}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Lh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=L0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=L0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function L0(){return performance.now()}var bm="\\[\\]\\.:\\/",cR=new RegExp("["+bm+"]","g"),Mm="[^"+bm+"]",lR="[^"+bm.replace("\\.","")+"]",hR=/((?:WC+[\/:])*)/.source.replace("WC",Mm),uR=/(WCOD+)?/.source.replace("WCOD",lR),dR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mm),fR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mm),pR=new RegExp("^"+hR+uR+dR+fR+"$"),mR=["material","materials","bones","map"],cm=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cR,"")}static parseTrackName(e){let t=pR.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mR.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=cm;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eU=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Bh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_R=new Oo(-1,1,1,-1,0,1),Tm=class extends bt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},vR=new Tm,Us=class{constructor(e){this._mesh=new wt(vR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_R)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var zo=class extends kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Os.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Us(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var lc=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zh=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Vh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ee);this._width=i.width,this._height=i.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zo(Bh),this.copyPass.material.blending=Li,this.clock=new Lh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}lc!==void 0&&(o instanceof lc?i=!0:o instanceof zh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hh=class extends kn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var ox={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Vo=class n extends kn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new Me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,o,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new $t(r,o,{type:Un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new $t(r,o,{type:Un});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=ox;this.highPassUniforms=Os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Bh;this.copyUniforms=Os.clone(h.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:rs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Me,this.oldClearAlpha=1,this.basic=new Xn,this.fsQuad=new Us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Pt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Vo.BlurDirectionX=new ee(1,0);Vo.BlurDirectionY=new ee(0,1);var ax={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Gh=class extends kn{constructor(){super();let e=ax;this.uniforms=Os.clone(e.uniforms),this.material=new Ih({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===um?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pm&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var cx=()=>{};var Im={NODE_CLIENT:!1,NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};var se=function(n,e){if(!n)throw Cr(e)},Cr=function(n){return new Error("Firebase Database ("+Im.SDK_VERSION+") INTERNAL ASSERT FAILED: "+n)};var ux=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},yR=function(n){let e=[],t=0,i=0;for(;t<n.length;){let s=n[t++];if(s<128)e[i++]=String.fromCharCode(s);else if(s>191&&s<224){let r=n[t++];e[i++]=String.fromCharCode((s&31)<<6|r&63)}else if(s>239&&s<365){let r=n[t++],o=n[t++],a=n[t++],c=((s&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(c>>10)),e[i++]=String.fromCharCode(56320+(c&1023))}else{let r=n[t++],o=n[t++];e[i++]=String.fromCharCode((s&15)<<12|(r&63)<<6|o&63)}}return e.join("")},qh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let s=0;s<n.length;s+=3){let r=n[s],o=s+1<n.length,a=o?n[s+1]:0,c=s+2<n.length,l=c?n[s+2]:0,h=r>>2,u=(r&3)<<4|a>>4,d=(a&15)<<2|l>>6,p=l&63;c||(p=64,o||(d=64)),i.push(t[h],t[u],t[d],t[p])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(ux(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):yR(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let s=0;s<n.length;){let r=t[n.charAt(s++)],a=s<n.length?t[n.charAt(s)]:0;++s;let l=s<n.length?t[n.charAt(s)]:64;++s;let u=s<n.length?t[n.charAt(s)]:64;if(++s,r==null||a==null||l==null||u==null)throw new Rm;let d=r<<2|a>>4;if(i.push(d),l!==64){let p=a<<4&240|l>>2;if(i.push(p),u!==64){let m=l<<6&192|u;i.push(m)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Rm=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Nm=function(n){let e=ux(n);return qh.encodeByteArray(e,!0)},hc=function(n){return Nm(n).replace(/\./g,"")},Ho=function(n){try{return qh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function dx(n){return fx(void 0,n)}function fx(n,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:let t=e;return new Date(t.getTime());case Object:n===void 0&&(n={});break;case Array:n=[];break;default:return e}for(let t in e)!e.hasOwnProperty(t)||!xR(t)||(n[t]=fx(n[t],e[t]));return n}function xR(n){return n!=="__proto__"}function ER(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var SR=()=>ER().__FIREBASE_DEFAULTS__,wR=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},bR=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,MR=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,lx=new Set;function Am(n){lx.has(n)||(lx.add(n),console.warn(`[@firebase/util] ${n}`))}function TR(n){if(typeof n!="string")return!1;let e=MR.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function AR(n){var t;if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(Am("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let i=typeof location<"u"&&location?location.hostname:(t=document.location)==null?void 0:t.hostname;if(!i||!bR.test(i))Am(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${i||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let s of Object.keys(e.emulatorHosts)){let r=e.emulatorHosts[s];TR(r)||(Am(`Ignoring \`emulatorHosts.${s}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${s}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[s])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var CR=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch(t){return}let e=n&&Ho(n[1]);return e?AR(JSON.parse(e)):void 0},Dm=()=>{try{return cx()||SR()||wR()||CR()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},px=n=>{var e,t;return(t=(e=Dm())==null?void 0:e.emulatorHosts)==null?void 0:t[n]},mx=n=>{let e=px(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},Lm=()=>{var n;return(n=Dm())==null?void 0:n.config},gx=n=>{var e;return(e=Dm())==null?void 0:e[`_${n}`]};var pn=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}};function _x(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},i=e||"demo-project",s=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${i}`,aud:i,iat:s,exp:s+3600,auth_time:s,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...n};return[hc(JSON.stringify(t)),hc(JSON.stringify(o)),""].join(".")}function bn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function uc(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(bn())}function vx(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function yx(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Xh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function xx(){let n=bn();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Oi(){return Im.NODE_CLIENT===!0||Im.NODE_ADMIN===!0}function Ex(){try{return typeof indexedDB=="object"}catch(n){return!1}}function Sx(){return new Promise((n,e)=>{try{let t=!0,i="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(i);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var r;e(((r=s.error)==null?void 0:r.message)||"")}}catch(t){e(t)}})}var IR="FirebaseError",Jn=class n extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=IR,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,cs.prototype.create)}},cs=class{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){let i=t[0]||{},s=`${this.service}/${e}`,r=this.errors[e],o=r?RR(r,i):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new Jn(s,a,i)}};function RR(n,e){try{let t=0,i="";for(;t<n.length;){let s=n.indexOf("{$",t);if(s===-1){i+=n.substring(t);break}let r=n.indexOf("}",s+2);if(r===-1){i+=n.substring(t);break}let o=n.substring(s+2,r),a=e[o];i+=n.substring(t,s)+(a!=null?String(a):`<${o}?>`),t=r+1}return i}catch(t){return n}}function Go(n){return JSON.parse(n)}function zt(n){return JSON.stringify(n)}var wx=function(n){let e={},t={},i={},s="";try{let r=n.split(".");e=Go(Ho(r[0])||""),t=Go(Ho(r[1])||""),s=r[2],i=t.d||{},delete t.d}catch(r){}return{header:e,claims:t,data:i,signature:s}};var bx=function(n){let e=wx(n),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},Mx=function(n){let e=wx(n).claims;return typeof e=="object"&&e.admin===!0};function gi(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function Ir(n,e){if(Object.prototype.hasOwnProperty.call(n,e))return n[e]}function dc(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function fc(n,e,t){let i={};for(let s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[s]=e.call(t,n[s],s,n));return i}function Ui(n,e){if(n===e)return!0;let t=Object.keys(n),i=Object.keys(e);for(let s of t){if(!i.includes(s))return!1;let r=n[s],o=e[s];if(hx(r)&&hx(o)){if(!Ui(r,o))return!1}else if(r!==o)return!1}for(let s of i)if(!t.includes(s))return!1;return!0}function hx(n){return n!==null&&typeof n=="object"}function Wo(n){let e=[];for(let[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function qo(n){let e={};return n.replace(/^\?/,"").split("&").forEach(i=>{if(i){let[s,r]=i.split("=");e[decodeURIComponent(s)]=decodeURIComponent(r)}}),e}function Xo(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}var Wh=class{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);let i=this.W_;if(typeof e=="string")for(let u=0;u<16;u++)i[u]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let u=0;u<16;u++)i[u]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let u=16;u<80;u++){let d=i[u-3]^i[u-8]^i[u-14]^i[u-16];i[u]=(d<<1|d>>>31)&4294967295}let s=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],c=this.chain_[4],l,h;for(let u=0;u<80;u++){u<40?u<20?(l=a^r&(o^a),h=1518500249):(l=r^o^a,h=1859775393):u<60?(l=r&o|a&(r|o),h=2400959708):(l=r^o^a,h=3395469782);let d=(s<<5|s>>>27)+l+c+h+i[u]&4294967295;c=a,a=o,o=(r<<30|r>>>2)&4294967295,r=s,s=d}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+c&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);let i=t-this.blockSize,s=0,r=this.buf_,o=this.inbuf_;for(;s<t;){if(o===0)for(;s<=i;)this.compress_(e,s),s+=this.blockSize;if(typeof e=="string"){for(;s<t;)if(r[o]=e.charCodeAt(s),++o,++s,o===this.blockSize){this.compress_(r),o=0;break}}else for(;s<t;)if(r[o]=e[s],++o,++s,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=t}digest(){let e=[],t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let s=this.blockSize-1;s>=56;s--)this.buf_[s]=t&255,t/=256;this.compress_(this.buf_);let i=0;for(let s=0;s<5;s++)for(let r=24;r>=0;r-=8)e[i]=this.chain_[s]>>r&255,++i;return e}};function Tx(n,e){let t=new Pm(n,e);return t.subscribe.bind(t)}var Pm=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,i){let s;if(e===void 0&&t===void 0&&i===void 0)throw new Error("Missing Observer.");PR(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:i},s.next===void 0&&(s.next=Cm),s.error===void 0&&(s.error=Cm),s.complete===void 0&&(s.complete=Cm);let r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch(o){}}),this.observers.push(s),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function PR(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Cm(){}function Rr(n,e){return`${n} failed: ${e} argument `}var Ax=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);if(s>=55296&&s<=56319){let r=s-55296;i++,se(i<n.length,"Surrogate pair missing trail surrogate.");let o=n.charCodeAt(i)-56320;s=65536+(r<<10)+o}s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):s<65536?(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},pc=function(n){let e=0;for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);i<128?e++:i<2048?e+=2:i>=55296&&i<=56319?(e+=4,t++):e+=3}return e};var NU=14400*1e3;function Kt(n){return n&&n._delegate?n._delegate:n}function Pr(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch(e){return!1}}async function Yh(n){return(await fetch(n,{credentials:"include"})).ok}var jn=class{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Nr="[DEFAULT]";var $h=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let i=new pn;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&i.resolve(s)}catch(s){}}return this.instancesDeferred.get(t).promise}getImmediate(e){var s;let t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(s=e==null?void 0:e.optional)!=null?s:!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(DR(e))try{this.getOrInitializeService({instanceIdentifier:Nr})}catch(t){}for(let[t,i]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let r=this.getOrInitializeService({instanceIdentifier:s});i.resolve(r)}catch(r){}}}}clearInstance(e=Nr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Nr){return this.instances.has(e)}getOptions(e=Nr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:i,options:t});for(let[r,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(r);i===a&&o.resolve(s)}return s}onInit(e,t){var o;let i=this.normalizeInstanceIdentifier(t),s=(o=this.onInitCallbacks.get(i))!=null?o:new Set;s.add(e),this.onInitCallbacks.set(i,s);let r=this.instances.get(i);return r&&e(r,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let i=this.onInitCallbacks.get(t);if(i)for(let s of i)try{s(e,t)}catch(r){}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:NR(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch(s){}return i||null}normalizeInstanceIdentifier(e=Nr){return this.component?this.component.multipleInstances?e:Nr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function NR(n){return n===Nr?void 0:n}function DR(n){return n.instantiationMode==="EAGER"}var mc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new $h(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var Cx;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(Cx||(Cx={}));var Ix;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(Ix||(Ix={}));var LR=[],gt;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(gt||(gt={}));var OR={debug:gt.DEBUG,verbose:gt.VERBOSE,info:gt.INFO,warn:gt.WARN,error:gt.ERROR,silent:gt.SILENT},UR=gt.INFO,kR={[gt.DEBUG]:"log",[gt.VERBOSE]:"log",[gt.INFO]:"info",[gt.WARN]:"warn",[gt.ERROR]:"error"},FR=(n,e,...t)=>{if(e<n.logLevel)return;let i=new Date().toISOString(),s=kR[e];if(s)console[s](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},ks=class{constructor(e){this.name=e,this._logLevel=UR,this._logHandler=FR,this._userLogHandler=null,LR.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in gt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?OR[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,gt.DEBUG,...e),this._logHandler(this,gt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,gt.VERBOSE,...e),this._logHandler(this,gt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,gt.INFO,...e),this._logHandler(this,gt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,gt.WARN,...e),this._logHandler(this,gt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,gt.ERROR,...e),this._logHandler(this,gt.ERROR,...e)}};var BR=(n,e)=>e.some(t=>n instanceof t),Rx,Px;function zR(){return Rx||(Rx=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function VR(){return Px||(Px=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Nx=new WeakMap,Um=new WeakMap,Dx=new WeakMap,Om=new WeakMap,Fm=new WeakMap;function HR(n){let e=new Promise((t,i)=>{let s=()=>{n.removeEventListener("success",r),n.removeEventListener("error",o)},r=()=>{t(ki(n.result)),s()},o=()=>{i(n.error),s()};n.addEventListener("success",r),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Nx.set(t,n)}).catch(()=>{}),Fm.set(e,n),e}function GR(n){if(Um.has(n))return;let e=new Promise((t,i)=>{let s=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",o),n.removeEventListener("abort",o)},r=()=>{t(),s()},o=()=>{i(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",r),n.addEventListener("error",o),n.addEventListener("abort",o)});Um.set(n,e)}var km={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Um.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Dx.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ki(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Lx(n){km=n(km)}function WR(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let i=n.call(Kh(this),e,...t);return Dx.set(i,e.sort?e.sort():[e]),ki(i)}:VR().includes(n)?function(...e){return n.apply(Kh(this),e),ki(Nx.get(this))}:function(...e){return ki(n.apply(Kh(this),e))}}function qR(n){return typeof n=="function"?WR(n):(n instanceof IDBTransaction&&GR(n),BR(n,zR())?new Proxy(n,km):n)}function ki(n){if(n instanceof IDBRequest)return HR(n);if(Om.has(n))return Om.get(n);let e=qR(n);return e!==n&&(Om.set(n,e),Fm.set(e,n)),e}var Kh=n=>Fm.get(n);function Ux(n,e,{blocked:t,upgrade:i,blocking:s,terminated:r}={}){let o=indexedDB.open(n,e),a=ki(o);return i&&o.addEventListener("upgradeneeded",c=>{i(ki(o.result),c.oldVersion,c.newVersion,ki(o.transaction),c)}),t&&o.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),a.then(c=>{r&&c.addEventListener("close",()=>r()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}var XR=["get","getKey","getAll","getAllKeys","count"],YR=["put","add","delete","clear"],Bm=new Map;function Ox(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Bm.get(e))return Bm.get(e);let t=e.replace(/FromIndex$/,""),i=e!==t,s=YR.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(s||XR.includes(t)))return;let r=async function(o,...a){let c=this.transaction(o,s?"readwrite":"readonly"),l=c.store;return i&&(l=l.index(a.shift())),(await Promise.all([l[t](...a),s&&c.done]))[0]};return Bm.set(e,r),r}Lx(n=>({...n,get:(e,t,i)=>Ox(e,t)||n.get(e,t,i),has:(e,t)=>!!Ox(e,t)||n.has(e,t)}));var Vm=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if($R(t)){let i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}};function $R(n){let e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}var Hm="@firebase/app",kx="0.16.8";var Fi=new ks("@firebase/app"),KR="@firebase/app-compat",JR="@firebase/analytics-compat",jR="@firebase/analytics",ZR="@firebase/app-check-compat",QR="@firebase/app-check",eP="@firebase/auth",tP="@firebase/auth-compat",nP="@firebase/crashlytics",iP="@firebase/database",sP="@firebase/data-connect",rP="@firebase/database-compat",oP="@firebase/functions",aP="@firebase/functions-compat",cP="@firebase/installations",lP="@firebase/installations-compat",hP="@firebase/messaging",uP="@firebase/messaging-compat",dP="@firebase/performance",fP="@firebase/performance-compat",pP="@firebase/remote-config",mP="@firebase/remote-config-compat",gP="@firebase/storage",_P="@firebase/storage-compat",vP="@firebase/firestore",yP="@firebase/ai",xP="@firebase/firestore-compat",EP="firebase",SP="13.5.0";var Gm="[DEFAULT]",wP={[Hm]:"fire-core",[KR]:"fire-core-compat",[jR]:"fire-analytics",[JR]:"fire-analytics-compat",[QR]:"fire-app-check",[ZR]:"fire-app-check-compat",[eP]:"fire-auth",[tP]:"fire-auth-compat",[nP]:"fire-cls",[iP]:"fire-rtdb",[sP]:"fire-data-connect",[rP]:"fire-rtdb-compat",[oP]:"fire-fn",[aP]:"fire-fn-compat",[cP]:"fire-iid",[lP]:"fire-iid-compat",[hP]:"fire-fcm",[uP]:"fire-fcm-compat",[dP]:"fire-perf",[fP]:"fire-perf-compat",[pP]:"fire-rc",[mP]:"fire-rc-compat",[gP]:"fire-gcs",[_P]:"fire-gcs-compat",[vP]:"fire-fst",[xP]:"fire-fst-compat",[yP]:"fire-vertex","fire-js":"fire-js",[EP]:"fire-js-all"};var jh=new Map,bP=new Map,Wm=new Map;function Fx(n,e){try{n.container.addComponent(e)}catch(t){Fi.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Fs(n){let e=n.name;if(Wm.has(e))return Fi.debug(`There were multiple attempts to register component ${e}.`),!1;Wm.set(e,n);for(let t of jh.values())Fx(t,n);for(let t of bP.values())Fx(t,n);return!0}function Zh(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Zn(n){return n==null?!1:n.settings!==void 0}var MP={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ls=new cs("app","Firebase",MP);var qm=class{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new jn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ls.create("app-deleted",{appName:this._name})}};var Yo=SP;function Km(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let i={name:Gm,automaticDataCollectionEnabled:!0,...e},s=i.name;if(typeof s!="string"||!s)throw ls.create("bad-app-name",{appName:String(s)});if(t||(t=Lm()),!t)throw ls.create("no-options");let r=jh.get(s);if(r)if(Ui(t,r.options)){if(Ui(i,r.config))return r;throw ls.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(i)})}else throw ls.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(t)});let o=new mc(s);for(let c of Wm.values())o.addComponent(c);let a=new qm(t,i,o);return jh.set(s,a),a}function Jm(n=Gm){let e=jh.get(n);if(!e&&n===Gm&&Lm())return Km();if(!e)throw ls.create("no-app",{appName:n});return e}function _i(n,e,t){var o;let i=(o=wP[n])!=null?o:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),r=e.match(/\s|\//);if(s||r){let a=[`Unable to register library "${i}" with version "${e}":`];s&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&r&&a.push("and"),r&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Fi.warn(a.join(" "));return}Fs(new jn(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var TP="firebase-heartbeat-database",AP=1,gc="firebase-heartbeat-store",zm=null;function Hx(){return zm||(zm=Ux(TP,AP,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(gc)}catch(t){console.warn(t)}}}}).catch(n=>{throw ls.create("idb-open",{originalErrorMessage:n.message})})),zm}async function CP(n){try{let t=(await Hx()).transaction(gc),i=await t.objectStore(gc).get(Gx(n));return await t.done,i}catch(e){if(e instanceof Jn)Fi.warn(e.message);else{let t=ls.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Fi.warn(t.message)}}}async function Bx(n,e){try{let i=(await Hx()).transaction(gc,"readwrite");await i.objectStore(gc).put(e,Gx(n)),await i.done}catch(t){if(t instanceof Jn)Fi.warn(t.message);else{let i=ls.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Fi.warn(i.message)}}}function Gx(n){return`${n.name}!${n.options.appId}`}var IP=1024,RP=30,Xm=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ym(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){var e,t;try{let s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=zx();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:s}),this._heartbeatsCache.heartbeats.length>RP){let o=NP(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(i){Fi.warn(i)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=zx(),{heartbeatsToSend:i,unsentEntries:s}=PP(this._heartbeatsCache.heartbeats),r=hc(JSON.stringify({version:2,heartbeats:i}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(t){return Fi.warn(t),""}}};function zx(){return new Date().toISOString().substring(0,10)}function PP(n,e=IP){let t=[],i=n.slice();for(let s of n){let r=t.find(o=>o.agent===s.agent);if(r){if(r.dates.push(s.date),Vx(t)>e){r.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Vx(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}var Ym=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ex()?Sx().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await CP(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var i;if(await this._canUseIndexedDBPromise){let s=await this.read();return Bx(this.app,{lastSentHeartbeatDate:(i=e.lastSentHeartbeatDate)!=null?i:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var i;if(await this._canUseIndexedDBPromise){let s=await this.read();return Bx(this.app,{lastSentHeartbeatDate:(i=e.lastSentHeartbeatDate)!=null?i:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}};function Vx(n){return hc(JSON.stringify({version:2,heartbeats:n})).length}function NP(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}function DP(n){Fs(new jn("platform-logger",e=>new Vm(e),"PRIVATE")),Fs(new jn("heartbeat",e=>new Xm(e),"PRIVATE")),_i(Hm,kx,n),_i(Hm,kx,"esm2020"),_i("fire-js","")}var $m="firebase-js-sdk-policy",LP=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Jh,Wx=!1;function qx(n){if(!LP.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function OP(){if(Jh===void 0){Jh=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n!=null&&n.createPolicy)try{Jh=n.createPolicy($m,{createScriptURL:qx})}catch(e){Wx=!0}}return Jh}function Xx(n,e){qx(e);let t=OP();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(i){throw Wx&&Fi.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${$m}" Trusted Types policy. To fix this, add "${$m}" to the trusted-types directive of the page's Content-Security-Policy.`),i}}DP("");var UP="firebase",kP="13.5.1";_i(UP,kP,"app");function hE(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var uE=hE,dE=new cs("auth","Firebase",hE());var nu=new ks("@firebase/auth");function yc(n,...e){nu.logLevel<=gt.WARN&&nu.warn(`Auth (${Yo}): ${n}`,...e)}function eu(n,...e){nu.logLevel<=gt.ERROR&&nu.error(`Auth (${Yo}): ${n}`,...e)}function zs(n,...e){throw yg(n,...e)}function Lr(n,...e){return yg(n,...e)}function iu(n,e,t){let i={...uE(),[e]:t};return new cs("auth","Firebase",i).create(e,{appName:n.name})}function Or(n){return iu(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function yg(n,...e){if(typeof n!="string"){let t=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=n.name),n._errorFactory.create(t,...i)}return dE.create(n,...e)}function De(n,e,...t){if(!n)throw yg(e,...t)}function Bi(n){let e="INTERNAL ASSERTION FAILED: "+n;throw eu(e),new Error(e)}function Mc(n,e){n||Bi(e)}function FP(){return Yx()==="http:"||Yx()==="https:"}function Yx(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.protocol)||null}function BP(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(FP()||yx()||"connection"in navigator)?navigator.onLine:!0}function zP(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Ur=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Mc(t>e,"Short delay should be less than long delay!"),this.isMobile=uc()||Xh()}get(){return BP()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function VP(n,e){Mc(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var su=class{static initialize(e,t,i){this.fetchImpl=e,t&&(this.headersImpl=t),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Bi("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Bi("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Bi("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var HP={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var GP=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],WP=new Ur(3e4,6e4),fE=new WeakMap;function qP(n){return n instanceof Jn?fE.get(n):void 0}function Gt(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function mn(n,e,t,i,s={}){return pE(n,s,async()=>{let r={},o={};i&&(e==="GET"?o=i:r={body:JSON.stringify(i)});let a=Wo({...o,key:n.config.apiKey}).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:c,...r};return vx()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&Pr(n.emulatorConfig.host)&&(l.credentials="include"),su.fetch()(await mE(n,n.config.apiHost,t,a),l)})}async function pE(n,e,t){n._canInitEmulator=!1;let i={...HP,...e};try{let s=new ig(n),r=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let o=await r.json();if("needConfirmation"in o)throw vc(n,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{let a=r.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=vc(n,"credential-already-in-use",o);else if(c==="EMAIL_EXISTS")h=vc(n,"email-already-in-use",o);else if(c==="USER_DISABLED")h=vc(n,"user-disabled",o);else{let u=i[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?iu(n,u,l):Lr(n,u)}throw r.ok||fE.set(h,r.status),h}}catch(s){if(s instanceof Jn)throw s;zs(n,"network-request-failed",{message:String(s)})}}async function Vs(n,e,t,i,s={}){let r=await mn(n,e,t,i,s);return"mfaPendingCredential"in r&&zs(n,"multi-factor-auth-required",{_serverResponse:r}),r}async function mE(n,e,t,i){let s=`${e}${t}?${i}`,r=n,o=r.config.emulator?VP(n.config,s):`${n.config.apiScheme}://${s}`;return GP.includes(t)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}function XP(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var ig=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,i)=>{this.timer=setTimeout(()=>i(Lr(this.auth,"network-request-failed")),WP.get())})}};function vc(n,e,t){let i={appName:n.name};t.email&&(i.email=t.email),t.phoneNumber&&(i.phoneNumber=t.phoneNumber);let s=Lr(n,e,i);return s.customData._tokenResponse=t,s}function $x(n){return n!==void 0&&n.enterprise!==void 0}var ru=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return XP(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function gE(n,e){return mn(n,"GET","/v2/recaptchaConfig",Gt(n,e))}async function YP(n,e){return mn(n,"POST","/v1/accounts:delete",e)}async function ou(n,e){return mn(n,"POST","/v1/accounts:lookup",e)}function xc(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch(e){}}async function _E(n,e=!1){let t=Kt(n),i=await t.getIdToken(e),s=xg(i);De(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let r=typeof s.firebase=="object"?s.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:s,token:i,authTime:xc(jm(s.auth_time)),issuedAtTime:xc(jm(s.iat)),expirationTime:xc(jm(s.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function jm(n){return Number(n)*1e3}function xg(n){let[e,t,i]=n.split(".");if(e===void 0||t===void 0||i===void 0)return eu("JWT malformed, contained fewer than 3 sections"),null;try{let s=Ho(t);return s?JSON.parse(s):(eu("Failed to decode base64 JWT payload"),null)}catch(s){return eu("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Kx(n){let e=xg(n);return De(e,"internal-error"),De(typeof e.exp<"u","internal-error"),De(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Tc(n,e,t=!1){if(t)return e;try{return await e}catch(i){throw Eg(i)&&n.auth.currentUser===n&&await n.auth.signOut(),i}}function Eg(n){return n instanceof Jn?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}var sg=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){var t;if(e){let i=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),i}else{this.errorBackoff=3e4;let s=((t=this.user.stsTokenManager.expirationTime)!=null?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let i=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},i)}isRetryableError(e){if(Eg(e))return!1;let t=e==null?void 0:e.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let i=qP(e);return i!==void 0&&(i===429||i>=500&&i<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};var Ac=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=xc(this.lastLoginAt),this.creationTime=xc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function au(n){var u;let e=n.auth,t=await n.getIdToken(),i=await Tc(n,ou(e,{idToken:t}));De(i==null?void 0:i.users.length,e,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let r=(u=s.providerUserInfo)!=null&&u.length?yE(s.providerUserInfo):[],o=$P(n.providerData,r),a=n.isAnonymous,c=!(n.email&&s.passwordHash)&&!(o!=null&&o.length),l=a?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Ac(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(n,h)}async function vE(n){let e=Kt(n);await au(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function $P(n,e){return[...n.filter(i=>!e.some(s=>s.providerId===i.providerId)),...e]}function yE(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function KP(n,e){let t=await pE(n,{},async()=>{let i=Wo({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:r}=n.config,o=await mE(n,s,"/v1/token",`key=${r}`),a=await n._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:a,body:i};return n.emulatorConfig&&Pr(n.emulatorConfig.host)&&(c.credentials="include"),su.fetch()(o,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function JP(n,e){return mn(n,"POST","/v2/accounts:revokeToken",Gt(n,e))}var Ec=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){De(e.idToken,"internal-error"),De(typeof e.idToken<"u","internal-error"),De(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Kx(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){De(e.length!==0,"internal-error");let t=Kx(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(De(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:i,refreshToken:s,expiresIn:r}=await KP(e,t);this.updateTokensAndExpiration(i,s,Number(r))}updateTokensAndExpiration(e,t,i){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,t){let{refreshToken:i,accessToken:s,expirationTime:r}=t,o=new n;return i&&(De(typeof i=="string","internal-error",{appName:e}),o.refreshToken=i),s&&(De(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),r&&(De(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Bi("not implemented")}};function Bs(n,e){De(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var hs=class n{constructor({uid:e,auth:t,stsTokenManager:i,...s}){this.providerId="firebase",this.proactiveRefresh=new sg(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Ac(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Tc(this,this.stsTokenManager.getToken(this.auth,e));if(De(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(i){yc(`Failed to persist refreshed token: ${i}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return _E(this,e)}reload(){return vE(this)}_assign(e){this!==e&&(De(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){De(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),t&&await au(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Zn(this.auth.app))return Promise.reject(Or(this.auth));let e=await this.getIdToken();return await Tc(this,YP(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var E,x,v,I,M,P,A,S;let i=(E=t.displayName)!=null?E:void 0,s=(x=t.email)!=null?x:void 0,r=(v=t.phoneNumber)!=null?v:void 0,o=(I=t.photoURL)!=null?I:void 0,a=(M=t.tenantId)!=null?M:void 0,c=(P=t._redirectEventId)!=null?P:void 0,l=(A=t.createdAt)!=null?A:void 0,h=(S=t.lastLoginAt)!=null?S:void 0,{uid:u,emailVerified:d,isAnonymous:p,providerData:m,stsTokenManager:_}=t;De(u&&_,e,"internal-error");let g=Ec.fromJSON(this.name,_);De(typeof u=="string",e,"internal-error"),Bs(i,e.name),Bs(s,e.name),De(typeof d=="boolean",e,"internal-error"),De(typeof p=="boolean",e,"internal-error"),Bs(r,e.name),Bs(o,e.name),Bs(a,e.name),Bs(c,e.name),Bs(l,e.name),Bs(h,e.name);let f=new n({uid:u,auth:e,email:s,emailVerified:d,displayName:i,isAnonymous:p,photoURL:o,phoneNumber:r,tenantId:a,stsTokenManager:g,createdAt:l,lastLoginAt:h});return m&&Array.isArray(m)&&(f.providerData=m.map(y=>({...y}))),c&&(f._redirectEventId=c),f}static async _fromIdTokenResponse(e,t,i=!1){let s=new Ec;s.updateFromServerResponse(t);let r=new n({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:i});return await au(r),r}static async _fromGetAccountInfoResponse(e,t,i){let s=t.users[0];De(s.localId!==void 0,"internal-error");let r=s.providerUserInfo!==void 0?yE(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(r!=null&&r.length),a=new Ec;a.updateFromIdToken(i);let c=new n({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:r,metadata:new Ac(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(r!=null&&r.length)};return Object.assign(c,l),c}};var Jx=new Map;function Dr(n){Mc(n instanceof Function,"Expected a class definition");let e=Jx.get(n);return e?(Mc(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Jx.set(n,e),e)}var cu=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};cu.type="NONE";var Cc=cu;function Zm(n,e,t){return`firebase:${n}:${e}:${t}`}var Sc=class n{constructor(e,t,i,s=null){this.persistence=e,this.auth=t,this.userKey=i;let{config:r,name:o}=this.auth;this.fullUserKey=Zm(this.userKey,r.apiKey,o),this.fullPersistenceKey=Zm("persistence",r.apiKey,o),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch(a){}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){var s;if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),r=>typeof r=="object"&&r!==null&&r.uid===e.uid);if(t.persisted)return{persisted:!0};let i=(s=t.existingValue)!=null?s:null;if(!i||typeof i!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:hs._fromJSON(this.auth,i)}}catch(r){return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await ou(this.auth,{idToken:e}).catch(()=>{});return t?hs._fromGetAccountInfoResponse(this.auth,t,e):null}return hs._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch(e){}}static async create(e,t,i="authUser"){if(!t.length)return new n(Dr(Cc),e,i);let s=Zm(i,e.config.apiKey,e.name),r=null,o=null,a=new Set;for(let m of t){let _=null;try{_=await m._get(s)}catch(g){a.add(m);continue}if(_)try{let g;if(typeof _=="string"){let f=await ou(e,{idToken:_}).catch(()=>{});if(!f)break;g=await hs._fromGetAccountInfoResponse(e,f,_)}else g=hs._fromJSON(e,_);r=g,o=m;break}catch(g){}}let c=new Set,l=(await Promise.all(t.map(async m=>{try{if(m._probeAvailability){let{available:_,timedOut:g}=await m._probeAvailability();if(_)return m;g&&(a.add(m),c.add(m));return}if(await m._isAvailable())return m}catch(_){return}}))).filter(m=>m),h=l[0]||Dr(Cc),u=null;o&&r&&(o!==h&&(u=r),h=o);let d=c.has(h)?r:null,p=l.filter(m=>m._shouldAllowMigration);return!h._shouldAllowMigration||!p.length&&!c.has(h)?new n(h,e,i,d):(c.has(h)||(h=p[0],u&&await h._set(s,u.toJSON())),await Promise.all(t.map(async m=>{if(m!==h&&!a.has(m))try{await m._remove(s)}catch(_){}})),new n(h,e,i,d))}};function jx(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(xE(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(jP(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(SE(e))return"Blackberry";if(wE(e))return"Webos";if(ZP(e))return"Safari";if((e.includes("chrome/")||QP(e))&&!e.includes("edge/"))return"Chrome";if(EE(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=n.match(t);if((i==null?void 0:i.length)===2)return i[1]}return"Other"}function jP(n=bn()){return/firefox\//i.test(n)}function ZP(n=bn()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function QP(n=bn()){return/crios\//i.test(n)}function xE(n=bn()){return/iemobile/i.test(n)}function EE(n=bn()){return/android/i.test(n)}function SE(n=bn()){return/blackberry/i.test(n)}function wE(n=bn()){return/webos/i.test(n)}function eN(n=bn()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function tN(){return xx()&&document.documentMode===10}function nN(n=bn()){return eN(n)||EE(n)||wE(n)||SE(n)||/windows phone/i.test(n)||xE(n)}function bE(n,e=[]){let t;switch(n){case"Browser":t=jx(bn());break;case"Worker":t=`${jx(bn())}-${n}`;break;default:t=n}let i=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Yo}/${i}`}var rg=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let i=r=>new Promise((o,a)=>{try{let c=e(r);o(c)}catch(c){a(c)}});i.onAbort=t,this.queue.push(i);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let i of this.queue)await i(e),i.onAbort&&t.push(i.onAbort)}catch(i){t.reverse();for(let s of t)try{s()}catch(r){}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i==null?void 0:i.message})}}};async function iN(n,e={}){return mn(n,"GET","/v2/passwordPolicy",Gt(n,e))}var sN=6,og=class{constructor(e){var i,s,r,o;let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(i=t.minPasswordLength)!=null?i:sN,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))!=null?r:"",this.forceUpgradeOnSignin=(o=e.forceUpgradeOnSignin)!=null?o:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var i,s,r,o,a,c;let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=(i=t.meetsMinPasswordLength)!=null?i:!0),t.isValid&&(t.isValid=(s=t.meetsMaxPasswordLength)!=null?s:!0),t.isValid&&(t.isValid=(r=t.containsLowercaseLetter)!=null?r:!0),t.isValid&&(t.isValid=(o=t.containsUppercaseLetter)!=null?o:!0),t.isValid&&(t.isValid=(a=t.containsNumericCharacter)!=null?a:!0),t.isValid&&(t.isValid=(c=t.containsNonAlphanumericCharacter)!=null?c:!0),t}validatePasswordLengthOptions(e,t){let i=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;i&&(t.meetsMinPasswordLength=e.length>=i),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let i;for(let s=0;s<e.length;s++)i=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,t,i,s,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}};var ag=class{constructor(e,t,i,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=i,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new lu(this),this.idTokenSubscription=new lu(this),this.beforeStateQueue=new rg(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=dE,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Dr(t)),this._initializationPromise=this.queue(async()=>{var i,s,r;if(!this._deleted){try{this.persistenceManager=await Sc.create(this,e)}catch(o){yc(`Failed to initialize persistence: ${o}`),this.persistenceManager=await Sc.create(this,[])}finally{(i=this._resolvePersistenceManagerAvailable)==null||i.call(this)}if(!this._deleted){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch(o){}try{await this.initializeCurrentUser(t)}catch(o){yc(`Failed to initialize current user: ${o}`)}this.lastNotifiedUid=((r=this.currentUser)==null?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let i=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){i!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&De(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await ou(this,{idToken:e}),i=await hs._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(i)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var o,a;if(Zn(this.app)){let c=this.app.settings.authIdToken;return c?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(c).then(l,l))}):this.directlySetCurrentUser(null)}let t=(o=this.assertedPersistence._consumeInitialUser())!=null?o:await this.assertedPersistence.getCurrentUser(),i=t?JSON.stringify(t.toJSON()):null,s=t,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let c=(a=this.redirectUser)==null?void 0:a._redirectEventId,l=s==null?void 0:s._redirectEventId,h=await this.tryRedirectSignIn(e);(!c||c===l)&&(h!=null&&h.user)&&(s=h.user,r=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(s)}catch(c){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(c))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?i:null):this.directlySetCurrentUser(null)}return De(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?i:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch(i){await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await au(e)}catch(r){if(Eg(r))return this.directlySetCurrentUser(null)}let i=t!==null,s=i&&JSON.stringify(e.toJSON())===t;return!i||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=zP()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Zn(this.app))return Promise.reject(Or(this));let t=e?Kt(e):null;return t&&De(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&De(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Zn(this.app)?Promise.reject(Or(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Zn(this.app)?Promise.reject(Or(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Dr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await iN(this),t=new og(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new cs("auth","Firebase",e())}onAuthStateChanged(e,t,i){return this.registerStateListener(this.authStateSubscription,e,t,i)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,i){return this.registerStateListener(this.idTokenSubscription,e,t,i)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let i=this.onAuthStateChanged(()=>{i(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(i.tenantId=this.tenantId),await JP(this,i)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){let i=await this.getOrInitRedirectPersistenceManager(t);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Dr(e)||this._popupRedirectResolver;De(t,this,"argument-error"),this.redirectPersistenceManager=await Sc.create(this,[Dr(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,i;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((i=this.redirectUser)==null?void 0:i._redirectEventId)===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){var i;if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(s){let r=(s==null?void 0:s.message)||String(s),o=iu(this,"internal-error",`An internal AuthError has occurred: ${r}`);throw o.customData={originalError:s},o}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let s=(i=t.storedUser)!=null?i:null;s&&De(this.tenantId===s.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(s,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t,i;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=(i=(t=this.currentUser)==null?void 0:t.uid)!=null?i:null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,i,s){if(this._deleted)return()=>{};let r=typeof t=="function"?t:t.next.bind(t),o=!1,a=this._isInitialized?Promise.resolve():this._initializationPromise;if(De(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}).catch(c=>{if(!o)if(typeof t!="function"&&t.error)t.error(c);else if(i)i(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,i,s);return()=>{o=!0,c()}}else{let c=e.addObserver(t);return()=>{o=!0,c()}}}async directlySetCurrentUser(e,t=!1,i=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||i)&&s(),this.persistenceManager&&!i)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(r){let o=(r==null?void 0:r.message)||String(r),a=iu(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:r},a}if(t&&!i){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return De(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=bE(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);let i=await this._getAppCheckToken();return i&&(e["X-Firebase-AppCheck"]=i),e}async _getAppCheckToken(){var t;if(Zn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&yc(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}};function Qo(n){return Kt(n)}var lu=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Tx(t=>this.observer=t)}get next(){return De(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Sg={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function rN(n){Sg=n}function oN(n){return Sg.loadJS(n)}function aN(){return Sg.recaptchaEnterpriseScript}function cN(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var cg=class{constructor(){this.enterprise=new lg}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},lg=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var lN="recaptcha-enterprise",wc="NO_RECAPTCHA",Zx="onFirebaseAuthREInstanceReady",Ic=class n{constructor(e){this.type=lN,this.auth=Qo(e)}async verify(e="verify",t=!1){async function i(r){if(!t){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(o,a)=>{gE(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{let l=new ru(c);return r.tenantId==null?r._agentRecaptchaConfig=l:r._tenantRecaptchaConfigs[r.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function s(r,o,a){let c=window.grecaptcha;$x(c)?c.enterprise.ready(()=>{c.enterprise.execute(r,{action:e}).then(l=>{o(l)}).catch(()=>{o(wc)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new cg().execute("siteKey",{action:"verify"}):new Promise((r,o)=>{i(this.auth).then(async a=>{if(!t&&$x(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,s(a,r,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=aN();c.length!==0&&(c+=a+`&onload=${Zx}`),n.scriptInjectionDeferred=new pn,window[Zx]=()=>{var l;(l=n.scriptInjectionDeferred)==null||l.resolve()},oN(c).then(()=>{var l;return(l=n.scriptInjectionDeferred)==null?void 0:l.promise}).then(()=>{s(a,r,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}};Ic.scriptInjectionDeferred=null;async function _c(n,e,t,i=!1,s=!1){let r=new Ic(n),o;if(s)o=wc;else try{o=await r.verify(t)}catch(c){o=await r.verify(t,!0)}let a={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){let c=a.phoneEnrollmentInfo.phoneNumber,l=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){let c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return i?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function bc(n,e,t,i,s){var r,o;if(s==="EMAIL_PASSWORD_PROVIDER")if((r=n._getRecaptchaConfig())!=null&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let a=await _c(n,e,t,t==="getOobCode");return i(n,a)}else return i(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let c=await _c(n,e,t,t==="getOobCode");return i(n,c)}else return Promise.reject(a)});else if(s==="PHONE_PROVIDER")if((o=n._getRecaptchaConfig())!=null&&o.isProviderEnabled("PHONE_PROVIDER")){let a=await _c(n,e,t);return i(n,a).catch(async c=>{var l;if(((l=n._getRecaptchaConfig())==null?void 0:l.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(c.code==="auth/missing-recaptcha-token"||c.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let h=await _c(n,e,t,!1,!0);return i(n,h)}return Promise.reject(c)})}else{let a=await _c(n,e,t,!1,!0);return i(n,a)}else return Promise.reject(s+" provider is not supported.")}async function hN(n){let e=Qo(n),t=await gE(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),i=new ru(t);e.tenantId==null?e._agentRecaptchaConfig=i:e._tenantRecaptchaConfigs[e.tenantId]=i,i.isAnyProviderEnabled()&&new Ic(e).verify().catch(()=>{})}function wg(n,e){let t=Zh(n,"auth");if(t.isInitialized()){let s=t.getImmediate(),r=t.getOptions();if(Ui(r,e!=null?e:{}))return s;zs(s,"already-initialized")}return t.initialize({options:e})}function uN(n,e){let t=(e==null?void 0:e.persistence)||[],i=(Array.isArray(t)?t:[t]).map(Dr);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(i,e==null?void 0:e.popupRedirectResolver)}function bg(n,e,t){let i=Qo(n);De(/^https?:\/\//.test(e),i,"invalid-emulator-scheme");let s=!!(t!=null&&t.disableWarnings),r=ME(e),{host:o,port:a}=dN(e),c=a===null?"":`:${a}`,l={url:`${r}//${o}${c}/`},h=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!i._canInitEmulator){De(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),De(Ui(l,i.config.emulator)&&Ui(h,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=l,i.emulatorConfig=h,i.settings.appVerificationDisabledForTesting=!0,Pr(o)?Yh(`${r}//${o}${c}`):s||fN()}function ME(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function dN(n){let e=ME(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let i=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(i);if(s){let r=s[1];return{host:r,port:Qx(i.substr(r.length+1))}}else{let[r,o]=i.split(":");return{host:r,port:Qx(o)}}}function Qx(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function fN(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var kr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Bi("not implemented")}_getIdTokenResponse(e){return Bi("not implemented")}_linkToIdToken(e,t){return Bi("not implemented")}_getReauthenticationResolver(e){return Bi("not implemented")}};async function pN(n,e){return mn(n,"POST","/v1/accounts:signUp",e)}async function mN(n,e){return Vs(n,"POST","/v1/accounts:signInWithPassword",Gt(n,e))}async function gN(n,e){return Vs(n,"POST","/v1/accounts:signInWithEmailLink",Gt(n,e))}async function _N(n,e){return Vs(n,"POST","/v1/accounts:signInWithEmailLink",Gt(n,e))}var Rc=class n extends kr{constructor(e,t,i,s=null){super("password",i),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,i=null){return new n(e,t,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return bc(e,t,"signInWithPassword",mN,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return gN(e,{email:this._email,oobCode:this._password});default:zs(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let i={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return bc(e,i,"signUpPassword",pN,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return _N(e,{idToken:t,email:this._email,oobCode:this._password});default:zs(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function $o(n,e){return Vs(n,"POST","/v1/accounts:signInWithIdp",Gt(n,e))}var vN="http://localhost",Fr=class n extends kr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):zs("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:s,...r}=t;if(!i||!s)return null;let o=new n(i,s);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return $o(e,t)}_linkToIdToken(e,t){let i=this.buildRequest();return i.idToken=t,$o(e,i)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,$o(e,t)}buildRequest(){let e={requestUri:vN,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Wo(t)}return e}};async function eE(n,e){return mn(n,"POST","/v1/accounts:sendVerificationCode",Gt(n,e))}async function yN(n,e){return Vs(n,"POST","/v1/accounts:signInWithPhoneNumber",Gt(n,e))}async function xN(n,e){let t=await Vs(n,"POST","/v1/accounts:signInWithPhoneNumber",Gt(n,e));if(t.temporaryProof)throw vc(n,"account-exists-with-different-credential",t);return t}var EN={USER_NOT_FOUND:"user-not-found"};async function SN(n,e){let t={...e,operation:"REAUTH"};return Vs(n,"POST","/v1/accounts:signInWithPhoneNumber",Gt(n,t),EN)}var Pc=class n extends kr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return yN(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return xN(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return SN(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:i,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:i,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:i,phoneNumber:s,temporaryProof:r}=e;return!i&&!t&&!s&&!r?null:new n({verificationId:t,verificationCode:i,phoneNumber:s,temporaryProof:r})}};function wN(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function bN(n){let e=qo(Xo(n)).link,t=e?qo(Xo(e)).deep_link_id:null,i=qo(Xo(n)).deep_link_id;return(i?qo(Xo(i)).link:null)||i||t||e||n}var hu=class n{constructor(e){var o,a,c,l,h,u;let t=qo(Xo(e)),i=(o=t.apiKey)!=null?o:null,s=(a=t.oobCode)!=null?a:null,r=wN((c=t.mode)!=null?c:null);De(i&&s&&r,"argument-error"),this.apiKey=i,this.operation=r,this.code=s,this.continueUrl=(l=t.continueUrl)!=null?l:null,this.languageCode=(h=t.lang)!=null?h:null,this.tenantId=(u=t.tenantId)!=null?u:null}static parseLink(e){let t=bN(e);try{return new n(t)}catch(i){return null}}};var Jo=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Rc._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let i=hu.parseLink(t);return De(i,"argument-error"),Rc._fromEmailAndCode(e,i.code,i.tenantId)}};Jo.PROVIDER_ID="password";Jo.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Jo.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var hg=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var jo=class extends hg{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Nc=class n extends jo{constructor(){super("facebook.com")}static credential(e){return Fr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch(t){return null}}};Nc.FACEBOOK_SIGN_IN_METHOD="facebook.com";Nc.PROVIDER_ID="facebook.com";var Dc=class n extends jo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Fr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:i}=e;if(!t&&!i)return null;try{return n.credential(t,i)}catch(s){return null}}};Dc.GOOGLE_SIGN_IN_METHOD="google.com";Dc.PROVIDER_ID="google.com";var Lc=class n extends jo{constructor(){super("github.com")}static credential(e){return Fr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch(t){return null}}};Lc.GITHUB_SIGN_IN_METHOD="github.com";Lc.PROVIDER_ID="github.com";var Oc=class n extends jo{constructor(){super("twitter.com")}static credential(e,t){return Fr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:i}=e;if(!t||!i)return null;try{return n.credential(t,i)}catch(s){return null}}};Oc.TWITTER_SIGN_IN_METHOD="twitter.com";Oc.PROVIDER_ID="twitter.com";async function MN(n,e){return Vs(n,"POST","/v1/accounts:signUp",Gt(n,e))}var Br=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,i,s=!1){let r=await hs._fromIdTokenResponse(e,i,s),o=tE(i);return new n({user:r,providerId:o,_tokenResponse:i,operationType:t})}static async _forOperation(e,t,i){await e._updateTokensIfNecessary(i,!0);let s=tE(i);return new n({user:e,providerId:s,_tokenResponse:i,operationType:t})}};function tE(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}async function Mg(n){var s;if(Zn(n.app))return Promise.reject(Or(n));let e=Qo(n);if(await e._initializationPromise,(s=e.currentUser)!=null&&s.isAnonymous)return new Br({user:e.currentUser,providerId:null,operationType:"signIn"});let t=await MN(e,{returnSecureToken:!0}),i=await Br._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(i.user),i}var ug=class n extends Jn{constructor(e,t,i,s){var r;super(t.code,t.message),this.operationType=i,this.user=s,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!=null?r:void 0,_serverResponse:t.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,t,i,s){return new n(e,t,i,s)}};function TE(n,e,t,i){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?ug._fromErrorAndOperation(n,r,e,i):r})}async function TN(n,e,t=!1){let i=await Tc(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Br._forOperation(n,"link",i)}async function AN(n,e,t=!1){let{auth:i}=n;if(Zn(i.app))return Promise.reject(Or(i));let s="reauthenticate";try{let r=await Tc(n,TE(i,s,e,n),t);De(r.idToken,i,"internal-error");let o=xg(r.idToken);De(o,i,"internal-error");let{sub:a}=o;return De(n.uid===a,i,"user-mismatch"),Br._forOperation(n,s,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&zs(i,"user-mismatch"),r}}async function CN(n,e,t=!1){if(Zn(n.app))return Promise.reject(Or(n));let i="signIn",s=await TE(n,i,e),r=await Br._fromIdTokenResponse(n,i,s);return t||await n._updateCurrentUser(r.user),r}function nE(n,e){return mn(n,"POST","/v2/accounts/mfaEnrollment:start",Gt(n,e))}function IN(n,e){return mn(n,"POST","/v2/accounts/mfaEnrollment:finalize",Gt(n,e))}function RN(n,e){return mn(n,"POST","/v2/accounts/mfaEnrollment:start",Gt(n,e))}function PN(n,e){return mn(n,"POST","/v2/accounts/mfaEnrollment:finalize",Gt(n,e))}var uu="__sak";var du=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(uu,"1"),this.storage.removeItem(uu),Promise.resolve(!0)):Promise.resolve(!1)}catch(e){return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var NN=1e3,DN=10,fu=class extends du{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=nN(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let i=this.storage.getItem(t),s=this.localCache[t];i!==s&&e(t,s,i)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}let i=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let o=this.storage.getItem(i);!t&&this.localCache[i]===o||this.notifyListeners(i,o)},r=this.storage.getItem(i);tN()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,DN):s()}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let s of Array.from(i))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:i}),!0)})},NN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};fu.type="LOCAL";var Tg=fu;var LN=1e3;function Qm(n){var i,s;let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return(s=(i=document.cookie.match(t))==null?void 0:i[1])!=null?s:null}function eg(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var dg=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!=null?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=eg(e);if(window.cookieStore){let i=await window.cookieStore.get(t);return i==null?void 0:i.value}return Qm(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let i=eg(e);document.cookie=`${i}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let i=eg(e);if(window.cookieStore){let a=(l=>{let h=l.changed.find(d=>d.name===i);h&&t(h.value),l.deleted.find(d=>d.name===i)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",a);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",a)}let s=Qm(i),r=setInterval(()=>{let a=Qm(i);a!==s&&(t(a),s=a)},LN),o=()=>clearInterval(r);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let i=this.listenerUnsubscribes.get(t);i&&(i(),this.listenerUnsubscribes.delete(t))}};dg.type="COOKIE";var fg=class extends du{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};fg.type="SESSION";function ON(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var pu=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let i=new n(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:i,eventType:s,data:r}=t.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:i,eventType:s});let a=Array.from(o).map(async l=>l(t.origin,r)),c=await ON(a);t.ports[0].postMessage({status:"done",eventId:i,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};pu.receivers=[];function AE(n="",e=10){let t="";for(let i=0;i<e;i++)t+=Math.floor(Math.random()*10);return n+t}var pg=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,i=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let r,o;return new Promise((a,c)=>{let l=AE("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},i);o={messageChannel:s,onMessage(u){let d=u;if(d.data.eventId===l)switch(d.data.status){case"ack":clearTimeout(h),r=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(d.data.response);break;default:clearTimeout(h),clearTimeout(r),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function iE(){return window}function CE(){return typeof iE().WorkerGlobalScope<"u"&&typeof iE().importScripts=="function"}async function UN(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch(n){return null}}function kN(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)==null?void 0:n.controller)||null}function FN(){return CE()?self:null}var IE="firebaseLocalStorageDb",BN=1,Zo="firebaseLocalStorage",mu="fbase_key",sE="firebase:auth:idb",zN=800,VN=3,rE=800,Fc=2500,Ko="DB_TIMEOUT",zr=class{constructor(e){this.request=e}toPromise(e=Fc){return new Promise((t,i)=>{let s=!1,r=setTimeout(()=>{var o;if(!s){s=!0;try{(o=this.request.transaction)==null||o.abort()}catch(a){}i(new Error(Ko))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(r),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(r),i(this.request.error))})})}};function Su(n,e){return n.transaction([Zo],e?"readwrite":"readonly").objectStore(Zo)}function HN(){let n=indexedDB.deleteDatabase(IE);return new zr(n).toPromise()}function RE(){let n=indexedDB.open(IE,BN);return new Promise((e,t)=>{let i=!1,s=setTimeout(()=>{i||(i=!0,t(new Error(Ko)))},Fc);n.addEventListener("error",()=>{i||(i=!0,clearTimeout(s),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Zo,{keyPath:mu})}catch(o){i||(i=!0,clearTimeout(s),t(o))}}),n.addEventListener("success",async()=>{let r=n.result;if(i){r.close();return}if(clearTimeout(s),r.objectStoreNames.contains(Zo))i=!0,e(r);else{r.close();try{await HN();let o=await RE();i=!0,e(o)}catch(o){i||(i=!0,t(o))}}})})}async function GN(n,e,t,i=Fc){let s=Su(n,!0).put({[mu]:e,value:t});return new zr(s).toPromise(i)}async function WN(n,e){let t=Su(n,!1).get(e),i=await new zr(t).toPromise();return i===void 0?null:i.value}function qN(n,e,t=Fc){let i=Su(n,!0).delete(e);return new zr(i).toPromise(t)}function XN(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function oE(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch(t){return!0}}function tg(n,e,t,i=Fc){let s=n.transaction([Zo],"readwrite"),r=s.objectStore(Zo);return new Promise((o,a)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},u=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch(m){}a(new Error(Ko))}},i),d=m=>{c||(c=!0,clearTimeout(u),o(m))},p=m=>{c||(c=!0,clearTimeout(u),a(m))};try{s.addEventListener("complete",()=>{l&&d(h)}),s.addEventListener("error",()=>{var _;return p((_=s.error)!=null?_:new Error("IndexedDB transaction error"))}),s.addEventListener("abort",()=>p(XN(s)));let m=r.get(e);m.addEventListener("error",()=>p(m.error)),m.addEventListener("success",()=>{var _;if(!c)try{let g=m.result,f=(_=g==null?void 0:g.value)!=null?_:null,{request:E,changed:x}=t(r,g);if(!E){h={changed:!1,skipped:!0,existingValue:f},l=!0;return}h={changed:x,skipped:!1,existingValue:f},E.addEventListener("error",()=>p(E.error)),E.addEventListener("success",()=>{l=!0})}catch(g){try{s.abort()}catch(f){}p(g)}})}catch(m){p(m)}})}var gu=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=RE();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let i=0;for(;;){if(!t())return;let s,r=null;try{let o=this._openDb();return r=this.dbPromise,s=await o,t()?await e(s):void 0}catch(o){if(s)s.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch(l){}}if(o instanceof Error&&o.message===Ko||!t()||i++>VN)throw o}}}async initializeServiceWorkerMessaging(){return CE()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=pu._getInstance(FN()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,i;if(this.activeServiceWorker=await UN(),!this.activeServiceWorker)return;this.sender=new pg(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(i=e[0])!=null&&i.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||kN()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch(t){}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await GN(e,uu,"1",rE),await qN(e,uu,rE)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ko}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(r=>tg(r,e,(o,a)=>({changed:oE(a,t),request:o.put({[mu]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,i){let s=await this._withPendingWrite(async()=>{let r=await this._withRetries(o=>tg(o,e,(a,c)=>{var h;let l=(h=c==null?void 0:c.value)!=null?h:null;return i(l)?{changed:oE(c,t),request:a.put({[mu]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=r.skipped?r.existingValue:t,r});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(i=>WN(i,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Ko&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let i=await this._withRetries(s=>tg(s,e,(r,o)=>({changed:o!==void 0,request:r.delete(e)})));return delete this.localCache[e],i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(r=>{let o=Su(r,!1).getAll();return new zr(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let i=[],s=new Set;if(t.length!==0)for(let{fbase_key:r,value:o}of t)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(o)&&(this.notifyListeners(r,o),i.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),i.push(r));return i}catch(t){return!this.isClosing&&e===this.pollGeneration&&yc(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let s of Array.from(i))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(sE);return e.onmessage=t=>{var s;let i=(s=t.data)==null?void 0:s.key;typeof i=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,i)||this.schedulePoll()},this.broadcastChannel=e,!0}catch(e){return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(sE);try{t.postMessage({key:e})}finally{t.close()}}}catch(t){}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},zN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};gu.type="LOCAL";var Ag=gu;function aE(n,e){return mn(n,"POST","/v2/accounts/mfaSignIn:start",Gt(n,e))}function YN(n,e){return mn(n,"POST","/v2/accounts/mfaSignIn:finalize",Gt(n,e))}function $N(n,e){return mn(n,"POST","/v2/accounts/mfaSignIn:finalize",Gt(n,e))}var s3=cN("rcb"),r3=new Ur(3e4,6e4);var tu="recaptcha";async function KN(n,e,t){var i;if(!n._getRecaptchaConfig())try{await hN(n)}catch(s){console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let s;if(typeof e=="string"?s={phoneNumber:e}:s=e,"session"in s){let r=s.session;if("phoneNumber"in s){De(r.type==="enroll",n,"internal-error");let o={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await bc(n,o,"mfaSmsEnrollment",async(h,u)=>{if(u.phoneEnrollmentInfo.captchaResponse===wc){De((t==null?void 0:t.type)===tu,h,"argument-error");let d=await ng(h,u,t);return nE(h,d)}return nE(h,u)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{De(r.type==="signin",n,"internal-error");let o=((i=s.multiFactorHint)==null?void 0:i.uid)||s.multiFactorUid;De(o,n,"missing-multi-factor-info");let a={mfaPendingCredential:r.credential,mfaEnrollmentId:o,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await bc(n,a,"mfaSmsSignIn",async(u,d)=>{if(d.phoneSignInInfo.captchaResponse===wc){De((t==null?void 0:t.type)===tu,u,"argument-error");let p=await ng(u,d,t);return aE(u,p)}return aE(u,d)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await bc(n,r,"sendVerificationCode",async(l,h)=>{if(h.captchaResponse===wc){De((t==null?void 0:t.type)===tu,l,"argument-error");let u=await ng(l,h,t);return eE(l,u)}return eE(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).sessionInfo}}finally{t==null||t._reset()}}async function ng(n,e,t){De(t.type===tu,n,"argument-error");let i=await t.verify();De(typeof i=="string",n,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let r=s.phoneEnrollmentInfo.phoneNumber,o=s.phoneEnrollmentInfo.captchaResponse,a=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:r,recaptchaToken:i,captchaResponse:o,clientType:a,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let r=s.phoneSignInInfo.captchaResponse,o=s.phoneSignInInfo.clientType,a=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:r,clientType:o,recaptchaVersion:a}}),s}else return Object.assign(s,{recaptchaToken:i}),s}var Uc=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Qo(e)}verifyPhoneNumber(e,t){return KN(this.auth,e,Kt(t))}static credential(e,t){return Pc._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:i}=e;return t&&i?Pc._fromTokenResponse(t,i):null}};Uc.PROVIDER_ID="phone";Uc.PHONE_SIGN_IN_METHOD="phone";var kc=class extends kr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return $o(e,this._buildIdpRequest())}_linkToIdToken(e,t){return $o(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return $o(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function JN(n){return CN(n.auth,new kc(n),n.bypassAuthState)}function jN(n){let{auth:e,user:t}=n;return De(t,e,"internal-error"),AN(t,new kc(n),n.bypassAuthState)}async function ZN(n){let{auth:e,user:t}=n;return De(t,e,"internal-error"),TN(t,new kc(n),n.bypassAuthState)}var mg=class{constructor(e,t,i,s,r=!1){this.auth=e,this.resolver=i,this.user=s,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:i,postBody:s,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}let c={auth:this.auth,requestUri:t,sessionId:i,tenantId:r||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(a)(c)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return JN;case"linkViaPopup":case"linkViaRedirect":return ZN;case"reauthViaPopup":case"reauthViaRedirect":return jN;default:zs(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};var QN=new Ur(2e3,1e4);var gg=class n extends mg{constructor(e,t,i,s,r){super(e,t,s,r),this.provider=i,this.authWindow=null,this.pollId=null,this.pollStopped=!1,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return De(e,this.auth,"internal-error"),e}async onExecution(){Mc(this.filter.length===1,"Popup operations only handle one event");let e=AE();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Lr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Lr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,n.currentPopupAction===this&&(n.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{var t,i;if(!this.pollStopped){if((i=(t=this.authWindow)==null?void 0:t.window)!=null&&i.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Lr(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,QN.get())}};e()}};gg.currentPopupAction=null;var o3=600*1e3;var a3=new Ur(3e4,6e4);var c3=new Ur(5e3,15e3);var l3=encodeURIComponent("fac");var _u=class{constructor(e){this.factorId=e}_process(e,t,i){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,i);case"signin":return this._finalizeSignIn(e,t.credential);default:return Bi("unexpected MultiFactorSessionType")}}},_g=class n extends _u{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,i){return IN(e,{idToken:t,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return YN(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},vu=class{constructor(){}static assertion(e){return _g._fromCredential(e)}};vu.FACTOR_ID="phone";var yu=class{static assertionForEnrollment(e,t){return xu._fromSecret(e,t)}static assertionForSignIn(e,t){return xu._fromEnrollmentId(e,t)}static async generateSecret(e){var s;let t=e;De(typeof((s=t.user)==null?void 0:s.auth)<"u","internal-error");let i=await RN(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Eu._fromStartTotpMfaEnrollmentResponse(i,t.user.auth)}};yu.FACTOR_ID="totp";var xu=class n extends _u{constructor(e,t,i){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=i}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,i){return De(typeof this.secret<"u",e,"argument-error"),PN(e,{idToken:t,displayName:i,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){De(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let i={verificationCode:this.otp};return $N(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:i})}},Eu=class n{constructor(e,t,i,s,r,o,a){this.sessionInfo=o,this.auth=a,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=i,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=r}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var s;let i=!1;return(Qh(e)||Qh(t))&&(i=!0),i&&(Qh(e)&&(e=((s=this.auth.currentUser)==null?void 0:s.email)||"unknownuser"),Qh(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Qh(n){return typeof n>"u"||(n==null?void 0:n.length)===0}var cE="@firebase/auth",lE="1.13.13";var vg=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(i=>{e((i==null?void 0:i.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){De(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function e2(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function t2(n){Fs(new jn("auth",(e,{options:t})=>{let i=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=i.options;De(o&&!o.includes(":"),"invalid-api-key",{appName:i.name});let c={apiKey:o,authDomain:a,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:bE(n)},l=new ag(i,s,r,c);return uN(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,i)=>{e.getProvider("auth-internal").initialize()})),Fs(new jn("auth-internal",e=>{let t=Qo(e.getProvider("auth").getImmediate());return(i=>new vg(i))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),_i(cE,lE,e2(n)),_i(cE,lE,"esm2020")}function n2(){var n,e;return(e=(n=document.getElementsByTagName("head"))==null?void 0:n[0])!=null?e:document}function i2(n){return new Promise((e,t)=>{let i=document.createElement("script");try{Xx(i,n)}catch(s){t(s);return}i.onload=e,i.onerror=s=>{let r=Lr("internal-error");r.customData=s,t(r)},i.type="text/javascript",i.charset="UTF-8",n2().appendChild(i)})}var s2=300,h3=gx("authIdTokenMaxAge")||s2;rN({loadJS:i2,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});t2("Browser");var PE="@firebase/database",NE="1.1.8";var R_="";function r2(n){R_=n}var Og=class{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),zt(t))}get(e){let t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:Go(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}};var Ug=class{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return gi(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}};var dS=function(n){try{if(typeof window<"u"&&typeof window[n]<"u"){let e=window[n];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new Og(e)}}catch(e){}return new Ug},Hr=dS("localStorage"),kg=dS("sessionStorage");var na=new ks("@firebase/database"),o2=(function(){let n=1;return function(){return n++}})(),fS=function(n){let e=Ax(n),t=new Wh;t.update(e);let i=t.digest();return qh.encodeByteArray(i)},tl=function(...n){let e="";for(let t=0;t<n.length;t++){let i=n[t];Array.isArray(i)||i&&typeof i=="object"&&typeof i.length=="number"?e+=tl.apply(null,i):typeof i=="object"?e+=zt(i):e+=i,e+=" "}return e},qr=null,DE=!0,a2=function(n,e){se(!e||n===!0||n===!1,"Can't turn on custom loggers persistently."),n===!0?(na.logLevel=gt.VERBOSE,qr=na.log.bind(na),e&&kg.set("logging_enabled",!0)):typeof n=="function"?qr=n:(qr=null,kg.remove("logging_enabled"))},Jt=function(...n){if(DE===!0&&(DE=!1,qr===null&&kg.get("logging_enabled")===!0&&a2(!0)),qr){let e=tl.apply(null,n);qr(e)}},nl=function(n){return function(...e){Jt(n,...e)}},Fg=function(...n){let e="FIREBASE INTERNAL ERROR: "+tl(...n);na.error(e)},ds=function(...n){let e=`FIREBASE FATAL ERROR: ${tl(...n)}`;throw na.error(e),new Error(e)},Mn=function(...n){let e="FIREBASE WARNING: "+tl(...n);na.warn(e)},c2=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&Mn("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},ju=function(n){return typeof n=="number"&&(n!==n||n===Number.POSITIVE_INFINITY||n===Number.NEGATIVE_INFINITY)},l2=function(n){if(Oi()||document.readyState==="complete")n();else{let e=!1,t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,n())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},sa="[MIN_NAME]",Xr="[MAX_NAME]",Kr=function(n,e){if(n===e)return 0;if(n===sa||e===Xr)return-1;if(e===sa||n===Xr)return 1;{let t=LE(n),i=LE(e);return t!==null?i!==null?t-i===0?n.length-e.length:t-i:-1:i!==null?1:n<e?-1:1}},h2=function(n,e){return n===e?0:n<e?-1:1},Bc=function(n,e){if(e&&n in e)return e[n];throw new Error("Missing required key ("+n+") in object: "+zt(e))},P_=function(n){if(typeof n!="object"||n===null)return zt(n);let e=[];for(let i in n)e.push(i);e.sort();let t="{";for(let i=0;i<e.length;i++)i!==0&&(t+=","),t+=zt(e[i]),t+=":",t+=P_(n[e[i]]);return t+="}",t},pS=function(n,e){let t=n.length;if(t<=e)return[n];let i=[];for(let s=0;s<t;s+=e)s+e>t?i.push(n.substring(s,t)):i.push(n.substring(s,s+e));return i};function on(n,e){for(let t in n)n.hasOwnProperty(t)&&e(t,n[t])}var mS=function(n){se(!ju(n),"Invalid JSON number");let e=11,t=52,i=(1<<e-1)-1,s,r,o,a,c;n===0?(r=0,o=0,s=1/n===-1/0?1:0):(s=n<0,n=Math.abs(n),n>=Math.pow(2,1-i)?(a=Math.min(Math.floor(Math.log(n)/Math.LN2),i),r=a+i,o=Math.round(n*Math.pow(2,t-a)-Math.pow(2,t))):(r=0,o=Math.round(n/Math.pow(2,1-i-t))));let l=[];for(c=t;c;c-=1)l.push(o%2?1:0),o=Math.floor(o/2);for(c=e;c;c-=1)l.push(r%2?1:0),r=Math.floor(r/2);l.push(s?1:0),l.reverse();let h=l.join(""),u="";for(c=0;c<64;c+=8){let d=parseInt(h.substr(c,8),2).toString(16);d.length===1&&(d="0"+d),u=u+d}return u.toLowerCase()},u2=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},d2=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},f2=new RegExp("^-?(0*)\\d{1,10}$"),p2=-2147483648,m2=2147483647,LE=function(n){if(f2.test(n)){let e=Number(n);if(e>=p2&&e<=m2)return e}return null},ua=function(n){try{n()}catch(e){setTimeout(()=>{let t=e.stack||"";throw Mn("Exception was thrown by user callback.",t),e},Math.floor(0))}},g2=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Gc=function(n,e){let t=setTimeout(n,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};var Bg=class{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,Zn(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t==null?void 0:t.getImmediate({optional:!0}),this.appCheck||t==null||t.get().then(i=>this.appCheck=i)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,i)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){var t;(t=this.appCheckProvider)==null||t.get().then(i=>i.addTokenListener(e))}notifyForInvalidToken(){Mn(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}};var zg=class{constructor(e,t,i){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=i,this.auth_=null,this.auth_=i.getImmediate({optional:!0}),this.auth_||i.onInit(s=>this.auth_=s)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(Jt("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,i)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',Mn(e)}},Hs=class{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}};Hs.OWNER="owner";var bu="5",gS="v",_S="s",vS="r",yS="f",xS=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,ES="ls",SS="p",Vg="ac",wS="websocket",bS="long_polling";var Mu=class{constructor(e,t,i,s,r=!1,o="",a=!1,c=!1,l=null){this.secure=t,this.namespace=i,this.webSocketOnly=s,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=c,this.emulatorOptions=l,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=Hr.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&Hr.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){let e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}};function _2(n){return n.host!==n.internalHost||n.isCustomHost()||n.includeNamespaceInQueryParams}function MS(n,e,t){se(typeof e=="string","typeof type must == string"),se(typeof t=="object","typeof params must == object");let i;if(e===wS)i=(n.secure?"wss://":"ws://")+n.internalHost+"/.ws?";else if(e===bS)i=(n.secure?"https://":"http://")+n.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);_2(n)&&(t.ns=n.namespace);let s=[];return on(t,(r,o)=>{s.push(r+"="+o)}),i+s.join("&")}var Hg=class{constructor(){this.counters_={}}incrementCounter(e,t=1){gi(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return dx(this.counters_)}};var Cg={},Ig={};function N_(n){let e=n.toString();return Cg[e]||(Cg[e]=new Hg),Cg[e]}function v2(n,e){let t=n.toString();return Ig[t]||(Ig[t]=e()),Ig[t]}var Gg=class{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){let i=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let s=0;s<i.length;++s)i[s]&&ua(()=>{this.onMessage_(i[s])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}};var OE="start",y2="close",x2="pLPCommand",E2="pRTLPCB",TS="id",AS="pw",CS="ser",S2="cb",w2="seg",b2="ts",M2="d",T2="dframe",IS=1870,RS=30,A2=IS-RS,C2=25e3,I2=3e4,Wg=class n{constructor(e,t,i,s,r,o,a){this.connId=e,this.repoInfo=t,this.applicationId=i,this.appCheckToken=s,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=nl(e),this.stats_=N_(t),this.urlFn=c=>(this.appCheckToken&&(c[Vg]=this.appCheckToken),MS(t,bS,c))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new Gg(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(I2)),l2(()=>{if(this.isClosed_)return;this.scriptTagHolder=new qg((...r)=>{let[o,a,c,l,h]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===OE)this.id=a,this.password=c;else if(o===y2)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{let[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);let i={};i[OE]="t",i[CS]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(i[S2]=this.scriptTagHolder.uniqueCallbackIdentifier),i[gS]=bu,this.transportSessionId&&(i[_S]=this.transportSessionId),this.lastSessionId&&(i[ES]=this.lastSessionId),this.applicationId&&(i[SS]=this.applicationId),this.appCheckToken&&(i[Vg]=this.appCheckToken),typeof location<"u"&&location.hostname&&xS.test(location.hostname)&&(i[vS]=yS);let s=this.urlFn(i);this.log_("Connecting via long-poll to "+s),this.scriptTagHolder.addTag(s,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){n.forceAllow_=!0}static forceDisallow(){n.forceDisallow_=!0}static isAvailable(){return Oi()?!1:n.forceAllow_?!0:!n.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!u2()&&!d2()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){let t=zt(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);let i=Nm(t),s=pS(i,A2);for(let r=0;r<s.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,s.length,s[r]),this.curSegmentNum++}addDisconnectPingFrame(e,t){if(Oi())return;this.myDisconnFrame=document.createElement("iframe");let i={};i[T2]="t",i[TS]=e,i[AS]=t,this.myDisconnFrame.src=this.urlFn(i),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){let t=zt(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}},qg=class n{constructor(e,t,i,s){if(this.onDisconnect=i,this.urlFn=s,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0,Oi())this.commandCB=e,this.onMessageCB=t;else{this.uniqueCallbackIdentifier=o2(),window[x2+this.uniqueCallbackIdentifier]=e,window[E2+this.uniqueCallbackIdentifier]=t,this.myIFrame=n.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');let o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){Jt("frame writing exception"),a.stack&&Jt(a.stack),Jt(a)}}}static createIFrame_(){let e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||Jt("No IE domain setting required")}catch(t){let i=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+i+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));let e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;let e={};e[TS]=this.myID,e[AS]=this.myPW,e[CS]=this.currentSerial;let t=this.urlFn(e),i="",s=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+RS+i.length<=IS;){let o=this.pendingSegs.shift();i=i+"&"+w2+s+"="+o.seg+"&"+b2+s+"="+o.ts+"&"+M2+s+"="+o.d,s++}return t=t+i,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,i){this.pendingSegs.push({seg:e,ts:t,d:i}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);let i=()=>{this.outstandingRequests.delete(t),this.newRequest_()},s=setTimeout(i,Math.floor(C2)),r=()=>{clearTimeout(s),i()};this.addTag(e,r)}addTag(e,t){Oi()?this.doNodeLongPoll(e,t):setTimeout(()=>{try{if(!this.sendNewPolls)return;let i=this.myIFrame.doc.createElement("script");i.type="text/javascript",i.async=!0,i.src=e,i.onload=i.onreadystatechange=function(){let s=i.readyState;(!s||s==="loaded"||s==="complete")&&(i.onload=i.onreadystatechange=null,i.parentNode&&i.parentNode.removeChild(i),t())},i.onerror=()=>{Jt("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(i)}catch(i){}},Math.floor(1))}};var R2=16384,P2=45e3,Tu=null;typeof MozWebSocket<"u"?Tu=MozWebSocket:typeof WebSocket<"u"&&(Tu=WebSocket);var us=class n{constructor(e,t,i,s,r,o,a){this.connId=e,this.applicationId=i,this.appCheckToken=s,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=nl(this.connId),this.stats_=N_(t),this.connURL=n.connectionURL_(t,o,a,s,i),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,i,s,r){let o={};return o[gS]=bu,!Oi()&&typeof location<"u"&&location.hostname&&xS.test(location.hostname)&&(o[vS]=yS),t&&(o[_S]=t),i&&(o[ES]=i),s&&(o[Vg]=s),r&&(o[SS]=r),MS(e,wS,o)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,Hr.set("previous_websocket_failure",!0);try{let i;if(Oi()){let s=this.nodeAdmin?"AdminNode":"Node";i={headers:{"User-Agent":`Firebase/${bu}/${R_}/${process.platform}/${s}`,"X-Firebase-GMPID":this.applicationId||""}},this.authToken&&(i.headers.Authorization=`Bearer ${this.authToken}`),this.appCheckToken&&(i.headers["X-Firebase-AppCheck"]=this.appCheckToken);let r=process.env,o=this.connURL.indexOf("wss://")===0?r.HTTPS_PROXY||r.https_proxy:r.HTTP_PROXY||r.http_proxy;o&&(i.proxy={origin:o})}this.mySock=new Tu(this.connURL,[],i)}catch(i){this.log_("Error instantiating WebSocket.");let s=i.message||i.data;s&&this.log_(s),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=i=>{this.handleIncomingFrame(i)},this.mySock.onerror=i=>{this.log_("WebSocket error.  Closing connection.");let s=i.message||i.data;s&&this.log_(s),this.onClosed_()}}start(){}static forceDisallow(){n.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){let t=/Android ([0-9]{0,}\.[0-9]{0,})/,i=navigator.userAgent.match(t);i&&i.length>1&&parseFloat(i[1])<4.4&&(e=!0)}return!e&&Tu!==null&&!n.forceDisallow_}static previouslyFailed(){return Hr.isInMemoryStorage||Hr.get("previous_websocket_failure")===!0}markConnectionHealthy(){Hr.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){let t=this.frames.join("");this.frames=null;let i=Go(t);this.onMessage(i)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(se(this.frames===null,"We already have a frame buffer"),e.length<=6){let t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;let t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{let i=this.extractFrameCount_(t);i!==null&&this.appendFrame_(i)}}send(e){this.resetKeepAlive();let t=zt(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);let i=pS(t,R2);i.length>1&&this.sendString_(String(i.length));for(let s=0;s<i.length;s++)this.sendString_(i[s])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(P2))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}};us.responsesRequiredToBeHealthy=2;us.healthyTimeout=3e4;var Au=class n{static get ALL_TRANSPORTS(){return[Wg,us]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){let t=us&&us.isAvailable(),i=t&&!us.previouslyFailed();if(e.webSocketOnly&&(t||Mn("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),i=!0),i)this.transports_=[us];else{let s=this.transports_=[];for(let r of n.ALL_TRANSPORTS)r&&r.isAvailable()&&s.push(r);n.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}};Au.globalTransportInitialized_=!1;var N2=6e4,D2=5e3,L2=10*1024,O2=100*1024,Rg="t",UE="d",U2="s",kE="r",k2="e",FE="o",BE="a",zE="n",VE="p",F2="h",Xg=class{constructor(e,t,i,s,r,o,a,c,l,h){this.id=e,this.repoInfo_=t,this.applicationId_=i,this.appCheckToken_=s,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=c,this.onKill_=l,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=nl("c:"+this.id+":"),this.transportManager_=new Au(t),this.log_("Connection created"),this.start_()}start_(){let e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.conn_),i=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,i)},Math.floor(0));let s=e.healthyTimeout||0;s>0&&(this.healthyTimeout_=Gc(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>O2?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>L2?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(s)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){let t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Rg in e){let t=e[Rg];t===BE?this.upgradeIfSecondaryHealthy_():t===kE?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===FE&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){let t=Bc("t",e),i=Bc("d",e);if(t==="c")this.onSecondaryControl_(i);else if(t==="d")this.pendingDataMessages.push(i);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:VE,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:BE,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:zE,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){let t=Bc("t",e),i=Bc("d",e);t==="c"?this.onControl_(i):t==="d"&&this.onDataMessage_(i)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){let t=Bc(Rg,e);if(UE in e){let i=e[UE];if(t===F2){let s={...i};this.repoInfo_.isUsingEmulator&&(s.h=this.repoInfo_.host),this.onHandshake_(s)}else if(t===zE){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let s=0;s<this.pendingDataMessages.length;++s)this.onDataMessage_(this.pendingDataMessages[s]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===U2?this.onConnectionShutdown_(i):t===kE?this.onReset_(i):t===k2?Fg("Server Error: "+i):t===FE?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Fg("Unknown control packet command: "+t)}}onHandshake_(e){let t=e.ts,i=e.v,s=e.h;this.sessionId=e.s,this.repoInfo_.host=s,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),bu!==i&&Mn("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){let e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.secondaryConn_),i=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,i),Gc(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(N2))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Gc(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(D2))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:VE,d:{}}}))}onSecondaryConnectionLost_(){let e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(Hr.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}};var Cu=class{put(e,t,i,s){}merge(e,t,i,s){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,i){}onDisconnectMerge(e,t,i){}onDisconnectCancel(e,t){}reportStats(e){}};var Iu=class{constructor(e){this.allowedEvents_=e,this.listeners_={},se(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){let i=[...this.listeners_[e]];for(let s=0;s<i.length;s++)i[s].callback.apply(i[s].context,t)}}on(e,t,i){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:i});let s=this.getInitialEvent(e);s&&t.apply(i,s)}off(e,t,i){this.validateEventType_(e);let s=this.listeners_[e]||[];for(let r=0;r<s.length;r++)if(s[r].callback===t&&(!i||i===s[r].context)){s.splice(r,1);return}}validateEventType_(e){se(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}};var Ru=class n extends Iu{static getInstance(){return new n}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!uc()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return se(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}};var HE=32,GE=768,ut=class{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let i=0;for(let s=0;s<this.pieces_.length;s++)this.pieces_[s].length>0&&(this.pieces_[i]=this.pieces_[s],i++);this.pieces_.length=i,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}};function ht(){return new ut("")}function Je(n){return n.pieceNum_>=n.pieces_.length?null:n.pieces_[n.pieceNum_]}function qs(n){return n.pieces_.length-n.pieceNum_}function xt(n){let e=n.pieceNum_;return e<n.pieces_.length&&e++,new ut(n.pieces_,e)}function D_(n){return n.pieceNum_<n.pieces_.length?n.pieces_[n.pieces_.length-1]:null}function B2(n){let e="";for(let t=n.pieceNum_;t<n.pieces_.length;t++)n.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(n.pieces_[t])));return e||"/"}function Yc(n,e=0){return n.pieces_.slice(n.pieceNum_+e)}function PS(n){if(n.pieceNum_>=n.pieces_.length)return null;let e=[];for(let t=n.pieceNum_;t<n.pieces_.length-1;t++)e.push(n.pieces_[t]);return new ut(e,0)}function Ft(n,e){let t=[];for(let i=n.pieceNum_;i<n.pieces_.length;i++)t.push(n.pieces_[i]);if(e instanceof ut)for(let i=e.pieceNum_;i<e.pieces_.length;i++)t.push(e.pieces_[i]);else{let i=e.split("/");for(let s=0;s<i.length;s++)i[s].length>0&&t.push(i[s])}return new ut(t,0)}function je(n){return n.pieceNum_>=n.pieces_.length}function _n(n,e){let t=Je(n),i=Je(e);if(t===null)return e;if(t===i)return _n(xt(n),xt(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+n+")")}function z2(n,e){let t=Yc(n,0),i=Yc(e,0);for(let s=0;s<t.length&&s<i.length;s++){let r=Kr(t[s],i[s]);if(r!==0)return r}return t.length===i.length?0:t.length<i.length?-1:1}function L_(n,e){if(qs(n)!==qs(e))return!1;for(let t=n.pieceNum_,i=e.pieceNum_;t<=n.pieces_.length;t++,i++)if(n.pieces_[t]!==e.pieces_[i])return!1;return!0}function Qn(n,e){let t=n.pieceNum_,i=e.pieceNum_;if(qs(n)>qs(e))return!1;for(;t<n.pieces_.length;){if(n.pieces_[t]!==e.pieces_[i])return!1;++t,++i}return!0}var Yg=class{constructor(e,t){this.errorPrefix_=t,this.parts_=Yc(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let i=0;i<this.parts_.length;i++)this.byteLength_+=pc(this.parts_[i]);NS(this)}};function V2(n,e){n.parts_.length>0&&(n.byteLength_+=1),n.parts_.push(e),n.byteLength_+=pc(e),NS(n)}function H2(n){let e=n.parts_.pop();n.byteLength_-=pc(e),n.parts_.length>0&&(n.byteLength_-=1)}function NS(n){if(n.byteLength_>GE)throw new Error(n.errorPrefix_+"has a key path longer than "+GE+" bytes ("+n.byteLength_+").");if(n.parts_.length>HE)throw new Error(n.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+HE+") or object contains a cycle "+Vr(n))}function Vr(n){return n.parts_.length===0?"":"in property '"+n.parts_.join(".")+"'"}var $g=class n extends Iu{static getInstance(){return new n}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{let i=!document[e];i!==this.visible_&&(this.visible_=i,this.trigger("visible",i))},!1)}getInitialEvent(e){return se(e==="visible","Unknown event type: "+e),[this.visible_]}};var zc=1e3,G2=300*1e3,WE=30*1e3,W2=1.3,q2=3e4,X2="server_kill",qE=3,Yr=class n extends Cu{constructor(e,t,i,s,r,o,a,c){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=i,this.onConnectStatus_=s,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=c,this.id=n.nextPersistentConnectionId_++,this.log_=nl("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=zc,this.maxReconnectDelay_=G2,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,c&&!Oi())throw new Error("Auth override specified in options, but not supported on non Node.js platforms");$g.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Ru.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,i){let s=++this.requestNumber_,r={r:s,a:e,b:t};this.log_(zt(r)),se(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),i&&(this.requestCBHash_[s]=i)}get(e){this.initConnection_();let t=new pn,s={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{let a=o.d;o.s==="ok"?t.resolve(a):t.reject(a)}};this.outstandingGets_.push(s),this.outstandingGetCount_++;let r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,i,s){this.initConnection_();let r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),se(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),se(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");let a={onComplete:s,hashFn:t,query:e,tag:i};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){let t=this.outstandingGets_[e];this.sendRequest("g",t.request,i=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(i)})}sendListen_(e){let t=e.query,i=t._path.toString(),s=t._queryIdentifier;this.log_("Listen on "+i+" for "+s);let r={p:i},o="q";e.tag&&(r.q=t._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{let c=a.d,l=a.s;n.warnOnListenWarnings_(c,t),(this.listens.get(i)&&this.listens.get(i).get(s))===e&&(this.log_("listen response",a),l!=="ok"&&this.removeListen_(i,s),e.onComplete&&e.onComplete(l,c))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&gi(e,"w")){let i=Ir(e,"w");if(Array.isArray(i)&&~i.indexOf("no_index")){let s='".indexOn": "'+t._queryParams.getIndex().toString()+'"',r=t._path.toString();Mn(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${s} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||Mx(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=WE)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){let e=this.authToken_,t=bx(e)?"auth":"gauth",i={cred:e};this.authOverride_===null?i.noauth=!0:typeof this.authOverride_=="object"&&(i.authvar=this.authOverride_),this.sendRequest(t,i,s=>{let r=s.s,o=s.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{let t=e.s,i=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,i)})}unlisten(e,t){let i=e._path.toString(),s=e._queryIdentifier;this.log_("Unlisten called for "+i+" "+s),se(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(i,s)&&this.connected_&&this.sendUnlisten_(i,s,e._queryObject,t)}sendUnlisten_(e,t,i,s){this.log_("Unlisten on "+e+" for "+t);let r={p:e},o="n";s&&(r.q=i,r.t=s),this.sendRequest(o,r)}onDisconnectPut(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:i})}onDisconnectMerge(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:i})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,i,s){let r={p:t,d:i};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{s&&setTimeout(()=>{s(o.s,o.d)},Math.floor(0))})}put(e,t,i,s){this.putInternal("p",e,t,i,s)}merge(e,t,i,s){this.putInternal("m",e,t,i,s)}putInternal(e,t,i,s,r){this.initConnection_();let o={p:t,d:i};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:s}),this.outstandingPutCount_++;let a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+t)}sendPut_(e){let t=this.outstandingPuts_[e].action,i=this.outstandingPuts_[e].request,s=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,i,r=>{this.log_(t+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),s&&s(r.s,r.d)})}reportStats(e){if(this.connected_){let t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,i=>{if(i.s!=="ok"){let r=i.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+zt(e));let t=e.r,i=this.requestCBHash_[t];i&&(delete this.requestCBHash_[t],i(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):Fg("Unrecognized action received from server: "+zt(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){se(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=zc,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=zc,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>q2&&(this.reconnectDelay_=zc),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());let e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_),t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*W2)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;let e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),i=this.onRealtimeDisconnect_.bind(this),s=this.id+":"+n.nextConnectionId_++,r=this.lastSessionId,o=!1,a=null,c=function(){a?a.close():(o=!0,i())},l=function(u){se(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(u)};this.realtime_={close:c,sendRequest:l};let h=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{let[u,d]=await Promise.all([this.authTokenProvider_.getToken(h),this.appCheckTokenProvider_.getToken(h)]);o?Jt("getToken() completed but was canceled"):(Jt("getToken() completed. Creating connection."),this.authToken_=u&&u.accessToken,this.appCheckToken_=d&&d.token,a=new Xg(s,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,i,p=>{Mn(p+" ("+this.repoInfo_.toString()+")"),this.interrupt(X2)},r))}catch(u){this.log_("Failed to get token: "+u),o||(this.repoInfo_.nodeAdmin&&Mn(u),c())}}}interrupt(e){Jt("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){Jt("Resuming connection for reason: "+e),delete this.interruptReasons_[e],dc(this.interruptReasons_)&&(this.reconnectDelay_=zc,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){let t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){let t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let i;t?i=t.map(r=>P_(r)).join("$"):i="default";let s=this.removeListen_(e,i);s&&s.onComplete&&s.onComplete("permission_denied")}removeListen_(e,t){let i=new ut(e).toString(),s;if(this.listens.has(i)){let r=this.listens.get(i);s=r.get(t),r.delete(t),r.size===0&&this.listens.delete(i)}else s=void 0;return s}onAuthRevoked_(e,t){Jt("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=qE&&(this.reconnectDelay_=WE,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){Jt("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=qE&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(let e of this.listens.values())for(let t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){let e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){let e={},t="js";Oi()&&(this.repoInfo_.nodeAdmin?t="admin_node":t="node"),e["sdk."+t+"."+R_.replace(/\./g,"-")]=1,uc()?e["framework.cordova"]=1:Xh()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){let e=Ru.getInstance().currentlyOnline();return dc(this.interruptReasons_)&&e}};Yr.nextPersistentConnectionId_=0;Yr.nextConnectionId_=0;var Ze=class n{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new n(e,t)}};var ra=class{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){let i=new Ze(sa,e),s=new Ze(sa,t);return this.compare(i,s)!==0}minPost(){return Ze.MIN}};var wu,Pu=class extends ra{static get __EMPTY_NODE(){return wu}static set __EMPTY_NODE(e){wu=e}compare(e,t){return Kr(e.name,t.name)}isDefinedOn(e){throw Cr("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return Ze.MIN}maxPost(){return new Ze(Xr,wu)}makePost(e,t){return se(typeof e=="string","KeyIndex indexValue must always be a string."),new Ze(e,wu)}toString(){return".key"}},ia=new Pu;var ta=class{constructor(e,t,i,s,r=null){this.isReverse_=s,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=t?i(e.key,t):1,s&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}},gn=class n{constructor(e,t,i,s,r){this.key=e,this.value=t,this.color=i!=null?i:n.RED,this.left=s!=null?s:ei.EMPTY_NODE,this.right=r!=null?r:ei.EMPTY_NODE}copy(e,t,i,s,r){return new n(e!=null?e:this.key,t!=null?t:this.value,i!=null?i:this.color,s!=null?s:this.left,r!=null?r:this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let s=this,r=i(e,s.key);return r<0?s=s.copy(null,null,null,s.left.insert(e,t,i),null):r===0?s=s.copy(null,t,null,null,null):s=s.copy(null,null,null,null,s.right.insert(e,t,i)),s.fixUp_()}removeMin_(){if(this.left.isEmpty())return ei.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let i,s;if(i=this,t(e,i.key)<0)!i.left.isEmpty()&&!i.left.isRed_()&&!i.left.left.isRed_()&&(i=i.moveRedLeft_()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed_()&&(i=i.rotateRight_()),!i.right.isEmpty()&&!i.right.isRed_()&&!i.right.left.isRed_()&&(i=i.moveRedRight_()),t(e,i.key)===0){if(i.right.isEmpty())return ei.EMPTY_NODE;s=i.right.min_(),i=i.copy(s.key,s.value,null,null,i.right.removeMin_())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){let e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");let e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}};gn.RED=!0;gn.BLACK=!1;var Kg=class{copy(e,t,i,s,r){return this}insert(e,t,i){return new gn(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}},ei=class n{constructor(e,t=n.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new n(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,gn.BLACK,null,null))}remove(e){return new n(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,gn.BLACK,null,null))}get(e){let t,i=this.root_;for(;!i.isEmpty();){if(t=this.comparator_(e,i.key),t===0)return i.value;t<0?i=i.left:t>0&&(i=i.right)}return null}getPredecessorKey(e){let t,i=this.root_,s=null;for(;!i.isEmpty();)if(t=this.comparator_(e,i.key),t===0){if(i.left.isEmpty())return s?s.key:null;for(i=i.left;!i.right.isEmpty();)i=i.right;return i.key}else t<0?i=i.left:t>0&&(s=i,i=i.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new ta(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new ta(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new ta(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new ta(this.root_,null,this.comparator_,!0,e)}};ei.EMPTY_NODE=new Kg;function Y2(n,e){return Kr(n.name,e.name)}function O_(n,e){return Kr(n,e)}var Jg;function $2(n){Jg=n}var DS=function(n){return typeof n=="number"?"number:"+mS(n):"string:"+n},LS=function(n){if(n.isLeafNode()){let e=n.val();se(typeof e=="string"||typeof e=="number"||typeof e=="object"&&gi(e,".sv"),"Priority must be a string or number.")}else se(n===Jg||n.isEmpty(),"priority of unexpected type.");se(n===Jg||n.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};var XE,fs=class n{static set __childrenNodeConstructor(e){XE=e}static get __childrenNodeConstructor(){return XE}constructor(e,t=n.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,se(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),LS(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new n(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:n.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return je(e)?this:Je(e)===".priority"?this.priorityNode_:n.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:n.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){let i=Je(e);return i===null?t:t.isEmpty()&&i!==".priority"?this:(se(i!==".priority"||qs(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(i,n.__childrenNodeConstructor.EMPTY_NODE.updateChild(xt(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+DS(this.priorityNode_.val())+":");let t=typeof this.value_;e+=t+":",t==="number"?e+=mS(this.value_):e+=this.value_,this.lazyHash_=fS(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===n.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof n.__childrenNodeConstructor?-1:(se(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){let t=typeof e.value_,i=typeof this.value_,s=n.VALUE_TYPE_ORDER.indexOf(t),r=n.VALUE_TYPE_ORDER.indexOf(i);return se(s>=0,"Unknown leaf type: "+t),se(r>=0,"Unknown leaf type: "+i),s===r?i==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-s}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){let t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}};fs.VALUE_TYPE_ORDER=["object","boolean","number","string"];var OS,US;function K2(n){OS=n}function J2(n){US=n}var jg=class extends ra{compare(e,t){let i=e.node.getPriority(),s=t.node.getPriority(),r=i.compareTo(s);return r===0?Kr(e.name,t.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return Ze.MIN}maxPost(){return new Ze(Xr,new fs("[PRIORITY-POST]",US))}makePost(e,t){let i=OS(e);return new Ze(t,new fs("[PRIORITY-POST]",i))}toString(){return".priority"}},Dt=new jg;var j2=Math.log(2),Zg=class{constructor(e){let t=r=>parseInt(Math.log(r)/j2,10),i=r=>parseInt(Array(r+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;let s=i(this.count);this.bits_=e+1&s}nextBitIsOne(){let e=!(this.bits_&1<<this.current_);return this.current_--,e}},Nu=function(n,e,t,i){n.sort(e);let s=function(c,l){let h=l-c,u,d;if(h===0)return null;if(h===1)return u=n[c],d=t?t(u):u,new gn(d,u.node,gn.BLACK,null,null);{let p=parseInt(h/2,10)+c,m=s(c,p),_=s(p+1,l);return u=n[p],d=t?t(u):u,new gn(d,u.node,gn.BLACK,m,_)}},r=function(c){let l=null,h=null,u=n.length,d=function(m,_){let g=u-m,f=u;u-=m;let E=s(g+1,f),x=n[g],v=t?t(x):x;p(new gn(v,x.node,_,null,E))},p=function(m){l?(l.left=m,l=m):(h=m,l=m)};for(let m=0;m<c.count;++m){let _=c.nextBitIsOne(),g=Math.pow(2,c.count-(m+1));_?d(g,gn.BLACK):(d(g,gn.BLACK),d(g,gn.RED))}return h},o=new Zg(n.length),a=r(o);return new ei(i||e,a)};var Pg,ea={},oa=class n{static get Default(){return se(ea&&Dt,"ChildrenNode.ts has not been loaded"),Pg=Pg||new n({".priority":ea},{".priority":Dt}),Pg}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){let t=Ir(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof ei?t:null}hasIndex(e){return gi(this.indexSet_,e.toString())}addIndex(e,t){se(e!==ia,"KeyIndex always exists and isn't meant to be added to the IndexMap.");let i=[],s=!1,r=t.getIterator(Ze.Wrap),o=r.getNext();for(;o;)s=s||e.isDefinedOn(o.node),i.push(o),o=r.getNext();let a;s?a=Nu(i,e.getCompare()):a=ea;let c=e.toString(),l={...this.indexSet_};l[c]=e;let h={...this.indexes_};return h[c]=a,new n(h,l)}addToIndexes(e,t){let i=fc(this.indexes_,(s,r)=>{let o=Ir(this.indexSet_,r);if(se(o,"Missing index implementation for "+r),s===ea)if(o.isDefinedOn(e.node)){let a=[],c=t.getIterator(Ze.Wrap),l=c.getNext();for(;l;)l.name!==e.name&&a.push(l),l=c.getNext();return a.push(e),Nu(a,o.getCompare())}else return ea;else{let a=t.get(e.name),c=s;return a&&(c=c.remove(new Ze(e.name,a))),c.insert(e,e.node)}});return new n(i,this.indexSet_)}removeFromIndexes(e,t){let i=fc(this.indexes_,s=>{if(s===ea)return s;{let r=t.get(e.name);return r?s.remove(new Ze(e.name,r)):s}});return new n(i,this.indexSet_)}};var Vc,He=class n{static get EMPTY_NODE(){return Vc||(Vc=new n(new ei(O_),null,oa.Default))}constructor(e,t,i){this.children_=e,this.priorityNode_=t,this.indexMap_=i,this.lazyHash_=null,this.priorityNode_&&LS(this.priorityNode_),this.children_.isEmpty()&&se(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Vc}updatePriority(e){return this.children_.isEmpty()?this:new n(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{let t=this.children_.get(e);return t===null?Vc:t}}getChild(e){let t=Je(e);return t===null?this:this.getImmediateChild(t).getChild(xt(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(se(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{let i=new Ze(e,t),s,r;t.isEmpty()?(s=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(i,this.children_)):(s=this.children_.insert(e,t),r=this.indexMap_.addToIndexes(i,this.children_));let o=s.isEmpty()?Vc:this.priorityNode_;return new n(s,o,r)}}updateChild(e,t){let i=Je(e);if(i===null)return t;{se(Je(e)!==".priority"||qs(e)===1,".priority must be the last token in a path");let s=this.getImmediateChild(i).updateChild(xt(e),t);return this.updateImmediateChild(i,s)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;let t={},i=0,s=0,r=!0;if(this.forEachChild(Dt,(o,a)=>{t[o]=a.val(e),i++,r&&n.INTEGER_REGEXP_.test(o)?s=Math.max(s,Number(o)):r=!1}),!e&&r&&s<2*i){let o=[];for(let a in t)o[a]=t[a];return o}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+DS(this.getPriority().val())+":"),this.forEachChild(Dt,(t,i)=>{let s=i.hash();s!==""&&(e+=":"+t+":"+s)}),this.lazyHash_=e===""?"":fS(e)}return this.lazyHash_}getPredecessorChildName(e,t,i){let s=this.resolveIndex_(i);if(s){let r=s.getPredecessorKey(new Ze(e,t));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){let t=this.resolveIndex_(e);if(t){let i=t.minKey();return i&&i.name}else return this.children_.minKey()}getFirstChild(e){let t=this.getFirstChildName(e);return t?new Ze(t,this.children_.get(t)):null}getLastChildName(e){let t=this.resolveIndex_(e);if(t){let i=t.maxKey();return i&&i.name}else return this.children_.maxKey()}getLastChild(e){let t=this.getLastChildName(e);return t?new Ze(t,this.children_.get(t)):null}forEachChild(e,t){let i=this.resolveIndex_(e);return i?i.inorderTraversal(s=>t(s.name,s.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){let i=this.resolveIndex_(t);if(i)return i.getIteratorFrom(e,s=>s);{let s=this.children_.getIteratorFrom(e.name,Ze.Wrap),r=s.peek();for(;r!=null&&t.compare(r,e)<0;)s.getNext(),r=s.peek();return s}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){let i=this.resolveIndex_(t);if(i)return i.getReverseIteratorFrom(e,s=>s);{let s=this.children_.getReverseIteratorFrom(e.name,Ze.Wrap),r=s.peek();for(;r!=null&&t.compare(r,e)>0;)s.getNext(),r=s.peek();return s}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===il?-1:0}withIndex(e){if(e===ia||this.indexMap_.hasIndex(e))return this;{let t=this.indexMap_.addIndex(e,this.children_);return new n(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===ia||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{let t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){let i=this.getIterator(Dt),s=t.getIterator(Dt),r=i.getNext(),o=s.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=i.getNext(),o=s.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===ia?null:this.indexMap_.get(e.toString())}};He.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;var Qg=class extends He{constructor(){super(new ei(O_),He.EMPTY_NODE,oa.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return He.EMPTY_NODE}isEmpty(){return!1}},il=new Qg;Object.defineProperties(Ze,{MIN:{value:new Ze(sa,He.EMPTY_NODE)},MAX:{value:new Ze(Xr,il)}});Pu.__EMPTY_NODE=He.EMPTY_NODE;fs.__childrenNodeConstructor=He;$2(il);J2(il);var Z2=!0;function kt(n,e=null){if(n===null)return He.EMPTY_NODE;if(typeof n=="object"&&".priority"in n&&(e=n[".priority"]),se(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof n=="object"&&".value"in n&&n[".value"]!==null&&(n=n[".value"]),typeof n!="object"||".sv"in n){let t=n;return new fs(t,kt(e))}if(!(n instanceof Array)&&Z2){let t=[],i=!1;if(on(n,(o,a)=>{if(o.substring(0,1)!=="."){let c=kt(a);c.isEmpty()||(i=i||!c.getPriority().isEmpty(),t.push(new Ze(o,c)))}}),t.length===0)return He.EMPTY_NODE;let r=Nu(t,Y2,o=>o.name,O_);if(i){let o=Nu(t,Dt.getCompare());return new He(r,kt(e),new oa({".priority":o},{".priority":Dt}))}else return new He(r,kt(e),oa.Default)}else{let t=He.EMPTY_NODE;return on(n,(i,s)=>{if(gi(n,i)&&i.substring(0,1)!=="."){let r=kt(s);(r.isLeafNode()||!r.isEmpty())&&(t=t.updateImmediateChild(i,r))}}),t.updatePriority(kt(e))}}K2(kt);var e_=class extends ra{constructor(e){super(),this.indexPath_=e,se(!je(e)&&Je(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){let i=this.extractChild(e.node),s=this.extractChild(t.node),r=i.compareTo(s);return r===0?Kr(e.name,t.name):r}makePost(e,t){let i=kt(e),s=He.EMPTY_NODE.updateChild(this.indexPath_,i);return new Ze(t,s)}maxPost(){let e=He.EMPTY_NODE.updateChild(this.indexPath_,il);return new Ze(Xr,e)}toString(){return Yc(this.indexPath_,0).join("/")}};var t_=class extends ra{compare(e,t){let i=e.node.compareTo(t.node);return i===0?Kr(e.name,t.name):i}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return Ze.MIN}maxPost(){return Ze.MAX}makePost(e,t){let i=kt(e);return new Ze(t,i)}toString(){return".value"}},Q2=new t_;function kS(n){return{type:"value",snapshotNode:n}}function aa(n,e){return{type:"child_added",snapshotNode:e,childName:n}}function $c(n,e){return{type:"child_removed",snapshotNode:e,childName:n}}function Kc(n,e,t){return{type:"child_changed",snapshotNode:e,childName:n,oldSnap:t}}function eD(n,e){return{type:"child_moved",snapshotNode:e,childName:n}}var Jc=class{constructor(e){this.index_=e}updateChild(e,t,i,s,r,o){se(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");let a=e.getImmediateChild(t);return a.getChild(s).equals(i.getChild(s))&&a.isEmpty()===i.isEmpty()||(o!=null&&(i.isEmpty()?e.hasChild(t)?o.trackChildChange($c(t,a)):se(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(aa(t,i)):o.trackChildChange(Kc(t,i,a))),e.isLeafNode()&&i.isEmpty())?e:e.updateImmediateChild(t,i).withIndex(this.index_)}updateFullNode(e,t,i){return i!=null&&(e.isLeafNode()||e.forEachChild(Dt,(s,r)=>{t.hasChild(s)||i.trackChildChange($c(s,r))}),t.isLeafNode()||t.forEachChild(Dt,(s,r)=>{if(e.hasChild(s)){let o=e.getImmediateChild(s);o.equals(r)||i.trackChildChange(Kc(s,r,o))}else i.trackChildChange(aa(s,r))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?He.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}};var Du=class n{constructor(e){this.indexedFilter_=new Jc(e.getIndex()),this.index_=e.getIndex(),this.startPost_=n.getStartPost_(e),this.endPost_=n.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){let t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,i=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&i}updateChild(e,t,i,s,r,o){return this.matches(new Ze(t,i))||(i=He.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,i,s,r,o)}updateFullNode(e,t,i){t.isLeafNode()&&(t=He.EMPTY_NODE);let s=t.withIndex(this.index_);s=s.updatePriority(He.EMPTY_NODE);let r=this;return t.forEachChild(Dt,(o,a)=>{r.matches(new Ze(o,a))||(s=s.updateImmediateChild(o,He.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){let t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){let t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}};var n_=class{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{let i=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?i<=0:i<0},this.withinEndPost=t=>{let i=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?i<=0:i<0},this.rangedFilter_=new Du(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,i,s,r,o){return this.rangedFilter_.matches(new Ze(t,i))||(i=He.EMPTY_NODE),e.getImmediateChild(t).equals(i)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,i,s,r,o):this.fullLimitUpdateChild_(e,t,i,r,o)}updateFullNode(e,t,i){let s;if(t.isLeafNode()||t.isEmpty())s=He.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){s=He.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){let a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))s=s.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{s=t.withIndex(this.index_),s=s.updatePriority(He.EMPTY_NODE);let r;this.reverse_?r=s.getReverseIterator(this.index_):r=s.getIterator(this.index_);let o=0;for(;r.hasNext();){let a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:s=s.updateImmediateChild(a.name,He.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,i,s,r){let o;if(this.reverse_){let u=this.index_.getCompare();o=(d,p)=>u(p,d)}else o=this.index_.getCompare();let a=e;se(a.numChildren()===this.limit_,"");let c=new Ze(t,i),l=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),h=this.rangedFilter_.matches(c);if(a.hasChild(t)){let u=a.getImmediateChild(t),d=s.getChildAfterChild(this.index_,l,this.reverse_);for(;d!=null&&(d.name===t||a.hasChild(d.name));)d=s.getChildAfterChild(this.index_,d,this.reverse_);let p=d==null?1:o(d,c);if(h&&!i.isEmpty()&&p>=0)return r!=null&&r.trackChildChange(Kc(t,i,u)),a.updateImmediateChild(t,i);{r!=null&&r.trackChildChange($c(t,u));let _=a.updateImmediateChild(t,He.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r!=null&&r.trackChildChange(aa(d.name,d.node)),_.updateImmediateChild(d.name,d.node)):_}}else return i.isEmpty()?e:h&&o(l,c)>=0?(r!=null&&(r.trackChildChange($c(l.name,l.node)),r.trackChildChange(aa(t,i))),a.updateImmediateChild(t,i).updateImmediateChild(l.name,He.EMPTY_NODE)):e}};var i_=class n{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Dt}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return se(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return se(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:sa}hasEnd(){return this.endSet_}getIndexEndValue(){return se(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return se(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:Xr}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return se(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Dt}copy(){let e=new n;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}};function tD(n){return n.loadsAllData()?new Jc(n.getIndex()):n.hasLimit()?new n_(n):new Du(n)}function YE(n){let e={};if(n.isDefault())return e;let t;if(n.index_===Dt?t="$priority":n.index_===Q2?t="$value":n.index_===ia?t="$key":(se(n.index_ instanceof e_,"Unrecognized index type!"),t=n.index_.toString()),e.orderBy=zt(t),n.startSet_){let i=n.startAfterSet_?"startAfter":"startAt";e[i]=zt(n.indexStartValue_),n.startNameSet_&&(e[i]+=","+zt(n.indexStartName_))}if(n.endSet_){let i=n.endBeforeSet_?"endBefore":"endAt";e[i]=zt(n.indexEndValue_),n.endNameSet_&&(e[i]+=","+zt(n.indexEndName_))}return n.limitSet_&&(n.isViewFromLeft()?e.limitToFirst=n.limit_:e.limitToLast=n.limit_),e}function $E(n){let e={};if(n.startSet_&&(e.sp=n.indexStartValue_,n.startNameSet_&&(e.sn=n.indexStartName_),e.sin=!n.startAfterSet_),n.endSet_&&(e.ep=n.indexEndValue_,n.endNameSet_&&(e.en=n.indexEndName_),e.ein=!n.endBeforeSet_),n.limitSet_){e.l=n.limit_;let t=n.viewFrom_;t===""&&(n.isViewFromLeft()?t="l":t="r"),e.vf=t}return n.index_!==Dt&&(e.i=n.index_.toString()),e}var s_=class n extends Cu{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(se(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,i,s){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=i,this.appCheckTokenProvider_=s,this.log_=nl("p:rest:"),this.listens_={}}listen(e,t,i,s){let r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);let o=n.getListenId_(e,i),a={};this.listens_[o]=a;let c=YE(e._queryParams);this.restRequest_(r+".json",c,(l,h)=>{let u=h;if(l===404&&(u=null,l=null),l===null&&this.onDataUpdate_(r,u,!1,i),Ir(this.listens_,o)===a){let d;l?l===401?d="permission_denied":d="rest_error:"+l:d="ok",s(d,null)}})}unlisten(e,t){let i=n.getListenId_(e,t);delete this.listens_[i]}get(e){let t=YE(e._queryParams),i=e._path.toString(),s=new pn;return this.restRequest_(i+".json",t,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(i,a,!1,null),s.resolve(a)):s.reject(new Error(a))}),s.promise}refreshAuthToken(e){}restRequest_(e,t={},i){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([s,r])=>{s&&s.accessToken&&(t.auth=s.accessToken),r&&r.token&&(t.ac=r.token);let o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+Wo(t);this.log_("Sending REST request for "+o);let a=new XMLHttpRequest;a.onreadystatechange=()=>{if(i&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let c=null;if(a.status>=200&&a.status<300){try{c=Go(a.responseText)}catch(l){Mn("Failed to parse JSON response for "+o+": "+a.responseText)}i(null,c)}else a.status!==401&&a.status!==404&&Mn("Got unsuccessful REST response for "+o+" Status: "+a.status),i(a.status);i=null}},a.open("GET",o,!0),a.send()})}};var r_=class{constructor(){this.rootNode_=He.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}};function Lu(){return{value:null,children:new Map}}function da(n,e,t){if(je(e))n.value=t,n.children.clear();else if(n.value!==null)n.value=n.value.updateChild(e,t);else{let i=Je(e);n.children.has(i)||n.children.set(i,Lu());let s=n.children.get(i);e=xt(e),da(s,e,t)}}function o_(n,e){if(je(e))return n.value=null,n.children.clear(),!0;if(n.value!==null){if(n.value.isLeafNode())return!1;{let t=n.value;return n.value=null,t.forEachChild(Dt,(i,s)=>{da(n,new ut(i),s)}),o_(n,e)}}else if(n.children.size>0){let t=Je(e);return e=xt(e),n.children.has(t)&&o_(n.children.get(t),e)&&n.children.delete(t),n.children.size===0}else return!0}function a_(n,e,t){n.value!==null?t(e,n.value):nD(n,(i,s)=>{let r=new ut(e.toString()+"/"+i);a_(s,r,t)})}function nD(n,e){n.children.forEach((t,i)=>{e(i,t)})}var c_=class{constructor(e){this.collection_=e,this.last_=null}get(){let e=this.collection_.get(),t={...e};return this.last_&&on(this.last_,(i,s)=>{t[i]=t[i]-s}),this.last_=e,t}};var KE=10*1e3,iD=30*1e3,sD=300*1e3,l_=class{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new c_(e);let i=KE+(iD-KE)*Math.random();Gc(this.reportStats_.bind(this),Math.floor(i))}reportStats_(){let e=this.statsListener_.get(),t={},i=!1;on(e,(s,r)=>{r>0&&gi(this.statsToReport_,s)&&(t[s]=r,i=!0)}),i&&this.server_.reportStats(t),Gc(this.reportStats_.bind(this),Math.floor(Math.random()*2*sD))}};var vi;(function(n){n[n.OVERWRITE=0]="OVERWRITE",n[n.MERGE=1]="MERGE",n[n.ACK_USER_WRITE=2]="ACK_USER_WRITE",n[n.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(vi||(vi={}));function FS(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function U_(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function k_(n){return{fromUser:!1,fromServer:!0,queryId:n,tagged:!0}}var h_=class n{constructor(e,t,i){this.path=e,this.affectedTree=t,this.revert=i,this.type=vi.ACK_USER_WRITE,this.source=FS()}operationForChild(e){if(je(this.path)){if(this.affectedTree.value!=null)return se(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{let t=this.affectedTree.subtree(new ut(e));return new n(ht(),t,this.revert)}}else return se(Je(this.path)===e,"operationForChild called for unrelated child."),new n(xt(this.path),this.affectedTree,this.revert)}};var Ou=class n{constructor(e,t){this.source=e,this.path=t,this.type=vi.LISTEN_COMPLETE}operationForChild(e){return je(this.path)?new n(this.source,ht()):new n(this.source,xt(this.path))}};var ca=class n{constructor(e,t,i){this.source=e,this.path=t,this.snap=i,this.type=vi.OVERWRITE}operationForChild(e){return je(this.path)?new n(this.source,ht(),this.snap.getImmediateChild(e)):new n(this.source,xt(this.path),this.snap)}};var Uu=class n{constructor(e,t,i){this.source=e,this.path=t,this.children=i,this.type=vi.MERGE}operationForChild(e){if(je(this.path)){let t=this.children.subtree(new ut(e));return t.isEmpty()?null:t.value?new ca(this.source,ht(),t.value):new n(this.source,ht(),t)}else return se(Je(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new n(this.source,xt(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}};var zi=class{constructor(e,t,i){this.node_=e,this.fullyInitialized_=t,this.filtered_=i}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(je(e))return this.isFullyInitialized()&&!this.filtered_;let t=Je(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}};var u_=class{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}};function rD(n,e,t,i){let s=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&n.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(eD(o.childName,o.snapshotNode))}),Hc(n,s,"child_removed",e,i,t),Hc(n,s,"child_added",e,i,t),Hc(n,s,"child_moved",r,i,t),Hc(n,s,"child_changed",e,i,t),Hc(n,s,"value",e,i,t),s}function Hc(n,e,t,i,s,r){let o=i.filter(a=>a.type===t);o.sort((a,c)=>aD(n,a,c)),o.forEach(a=>{let c=oD(n,a,r);s.forEach(l=>{l.respondsTo(a.type)&&e.push(l.createEvent(c,n.query_))})})}function oD(n,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,n.index_)),e}function aD(n,e,t){if(e.childName==null||t.childName==null)throw Cr("Should only compare child_ events.");let i=new Ze(e.childName,e.snapshotNode),s=new Ze(t.childName,t.snapshotNode);return n.index_.compare(i,s)}function Zu(n,e){return{eventCache:n,serverCache:e}}function Wc(n,e,t,i){return Zu(new zi(e,t,i),n.serverCache)}function BS(n,e,t,i){return Zu(n.eventCache,new zi(e,t,i))}function ku(n){return n.eventCache.isFullyInitialized()?n.eventCache.getNode():null}function $r(n){return n.serverCache.isFullyInitialized()?n.serverCache.getNode():null}var Ng,cD=()=>(Ng||(Ng=new ei(h2)),Ng),Tn=class n{static fromObject(e){let t=new n(null);return on(e,(i,s)=>{t=t.set(new ut(i),s)}),t}constructor(e,t=cD()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:ht(),value:this.value};if(je(e))return null;{let i=Je(e),s=this.children.get(i);if(s!==null){let r=s.findRootMostMatchingPathAndValue(xt(e),t);return r!=null?{path:Ft(new ut(i),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(je(e))return this;{let t=Je(e),i=this.children.get(t);return i!==null?i.subtree(xt(e)):new n(null)}}set(e,t){if(je(e))return new n(t,this.children);{let i=Je(e),r=(this.children.get(i)||new n(null)).set(xt(e),t),o=this.children.insert(i,r);return new n(this.value,o)}}remove(e){if(je(e))return this.children.isEmpty()?new n(null):new n(null,this.children);{let t=Je(e),i=this.children.get(t);if(i){let s=i.remove(xt(e)),r;return s.isEmpty()?r=this.children.remove(t):r=this.children.insert(t,s),this.value===null&&r.isEmpty()?new n(null):new n(this.value,r)}else return this}}get(e){if(je(e))return this.value;{let t=Je(e),i=this.children.get(t);return i?i.get(xt(e)):null}}setTree(e,t){if(je(e))return t;{let i=Je(e),r=(this.children.get(i)||new n(null)).setTree(xt(e),t),o;return r.isEmpty()?o=this.children.remove(i):o=this.children.insert(i,r),new n(this.value,o)}}fold(e){return this.fold_(ht(),e)}fold_(e,t){let i={};return this.children.inorderTraversal((s,r)=>{i[s]=r.fold_(Ft(e,s),t)}),t(e,this.value,i)}findOnPath(e,t){return this.findOnPath_(e,ht(),t)}findOnPath_(e,t,i){let s=this.value?i(t,this.value):!1;if(s)return s;if(je(e))return null;{let r=Je(e),o=this.children.get(r);return o?o.findOnPath_(xt(e),Ft(t,r),i):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,ht(),t)}foreachOnPath_(e,t,i){if(je(e))return this;{this.value&&i(t,this.value);let s=Je(e),r=this.children.get(s);return r?r.foreachOnPath_(xt(e),Ft(t,s),i):new n(null)}}foreach(e){this.foreach_(ht(),e)}foreach_(e,t){this.children.inorderTraversal((i,s)=>{s.foreach_(Ft(e,i),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,i)=>{i.value&&e(t,i.value)})}};var yi=class n{constructor(e){this.writeTree_=e}static empty(){return new n(new Tn(null))}};function qc(n,e,t){if(je(e))return new yi(new Tn(t));{let i=n.writeTree_.findRootMostValueAndPath(e);if(i!=null){let s=i.path,r=i.value,o=_n(s,e);return r=r.updateChild(o,t),new yi(n.writeTree_.set(s,r))}else{let s=new Tn(t),r=n.writeTree_.setTree(e,s);return new yi(r)}}}function JE(n,e,t){let i=n;return on(t,(s,r)=>{i=qc(i,Ft(e,s),r)}),i}function jE(n,e){if(je(e))return yi.empty();{let t=n.writeTree_.setTree(e,new Tn(null));return new yi(t)}}function d_(n,e){return Jr(n,e)!=null}function Jr(n,e){let t=n.writeTree_.findRootMostValueAndPath(e);return t!=null?n.writeTree_.get(t.path).getChild(_n(t.path,e)):null}function ZE(n){let e=[],t=n.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild(Dt,(i,s)=>{e.push(new Ze(i,s))}):n.writeTree_.children.inorderTraversal((i,s)=>{s.value!=null&&e.push(new Ze(i,s.value))}),e}function Gs(n,e){if(je(e))return n;{let t=Jr(n,e);return t!=null?new yi(new Tn(t)):new yi(n.writeTree_.subtree(e))}}function f_(n){return n.writeTree_.isEmpty()}function la(n,e){return zS(ht(),n.writeTree_,e)}function zS(n,e,t){if(e.value!=null)return t.updateChild(n,e.value);{let i=null;return e.children.inorderTraversal((s,r)=>{s===".priority"?(se(r.value!==null,"Priority writes must always be leaf nodes"),i=r.value):t=zS(Ft(n,s),r,t)}),!t.getChild(n).isEmpty()&&i!==null&&(t=t.updateChild(Ft(n,".priority"),i)),t}}function Qu(n,e){return WS(e,n)}function lD(n,e,t,i,s){se(i>n.lastWriteId,"Stacking an older write on top of newer ones"),s===void 0&&(s=!0),n.allWrites.push({path:e,snap:t,writeId:i,visible:s}),s&&(n.visibleWrites=qc(n.visibleWrites,e,t)),n.lastWriteId=i}function hD(n,e){for(let t=0;t<n.allWrites.length;t++){let i=n.allWrites[t];if(i.writeId===e)return i}return null}function uD(n,e){let t=n.allWrites.findIndex(a=>a.writeId===e);se(t>=0,"removeWrite called with nonexistent writeId.");let i=n.allWrites[t];n.allWrites.splice(t,1);let s=i.visible,r=!1,o=n.allWrites.length-1;for(;s&&o>=0;){let a=n.allWrites[o];a.visible&&(o>=t&&dD(a,i.path)?s=!1:Qn(i.path,a.path)&&(r=!0)),o--}if(s){if(r)return fD(n),!0;if(i.snap)n.visibleWrites=jE(n.visibleWrites,i.path);else{let a=i.children;on(a,c=>{n.visibleWrites=jE(n.visibleWrites,Ft(i.path,c))})}return!0}else return!1}function dD(n,e){if(n.snap)return Qn(n.path,e);for(let t in n.children)if(n.children.hasOwnProperty(t)&&Qn(Ft(n.path,t),e))return!0;return!1}function fD(n){n.visibleWrites=VS(n.allWrites,pD,ht()),n.allWrites.length>0?n.lastWriteId=n.allWrites[n.allWrites.length-1].writeId:n.lastWriteId=-1}function pD(n){return n.visible}function VS(n,e,t){let i=yi.empty();for(let s=0;s<n.length;++s){let r=n[s];if(e(r)){let o=r.path,a;if(r.snap)Qn(t,o)?(a=_n(t,o),i=qc(i,a,r.snap)):Qn(o,t)&&(a=_n(o,t),i=qc(i,ht(),r.snap.getChild(a)));else if(r.children){if(Qn(t,o))a=_n(t,o),i=JE(i,a,r.children);else if(Qn(o,t))if(a=_n(o,t),je(a))i=JE(i,ht(),r.children);else{let c=Ir(r.children,Je(a));if(c){let l=c.getChild(xt(a));i=qc(i,ht(),l)}}}else throw Cr("WriteRecord should have .snap or .children")}}return i}function HS(n,e,t,i,s){if(!i&&!s){let r=Jr(n.visibleWrites,e);if(r!=null)return r;{let o=Gs(n.visibleWrites,e);if(f_(o))return t;if(t==null&&!d_(o,ht()))return null;{let a=t||He.EMPTY_NODE;return la(o,a)}}}else{let r=Gs(n.visibleWrites,e);if(!s&&f_(r))return t;if(!s&&t==null&&!d_(r,ht()))return null;{let o=function(l){return(l.visible||s)&&(!i||!~i.indexOf(l.writeId))&&(Qn(l.path,e)||Qn(e,l.path))},a=VS(n.allWrites,o,e),c=t||He.EMPTY_NODE;return la(a,c)}}}function mD(n,e,t){let i=He.EMPTY_NODE,s=Jr(n.visibleWrites,e);if(s)return s.isLeafNode()||s.forEachChild(Dt,(r,o)=>{i=i.updateImmediateChild(r,o)}),i;if(t){let r=Gs(n.visibleWrites,e);return t.forEachChild(Dt,(o,a)=>{let c=la(Gs(r,new ut(o)),a);i=i.updateImmediateChild(o,c)}),ZE(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}else{let r=Gs(n.visibleWrites,e);return ZE(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}}function gD(n,e,t,i,s){se(i||s,"Either existingEventSnap or existingServerSnap must exist");let r=Ft(e,t);if(d_(n.visibleWrites,r))return null;{let o=Gs(n.visibleWrites,r);return f_(o)?s.getChild(t):la(o,s.getChild(t))}}function _D(n,e,t,i){let s=Ft(e,t),r=Jr(n.visibleWrites,s);if(r!=null)return r;if(i.isCompleteForChild(t)){let o=Gs(n.visibleWrites,s);return la(o,i.getNode().getImmediateChild(t))}else return null}function vD(n,e){return Jr(n.visibleWrites,e)}function yD(n,e,t,i,s,r,o){let a,c=Gs(n.visibleWrites,e),l=Jr(c,ht());if(l!=null)a=l;else if(t!=null)a=la(c,t);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){let h=[],u=o.getCompare(),d=r?a.getReverseIteratorFrom(i,o):a.getIteratorFrom(i,o),p=d.getNext();for(;p&&h.length<s;)u(p,i)!==0&&h.push(p),p=d.getNext();return h}else return[]}function xD(){return{visibleWrites:yi.empty(),allWrites:[],lastWriteId:-1}}function Fu(n,e,t,i){return HS(n.writeTree,n.treePath,e,t,i)}function F_(n,e){return mD(n.writeTree,n.treePath,e)}function QE(n,e,t,i){return gD(n.writeTree,n.treePath,e,t,i)}function Bu(n,e){return vD(n.writeTree,Ft(n.treePath,e))}function ED(n,e,t,i,s,r){return yD(n.writeTree,n.treePath,e,t,i,s,r)}function B_(n,e,t){return _D(n.writeTree,n.treePath,e,t)}function GS(n,e){return WS(Ft(n.treePath,e),n.writeTree)}function WS(n,e){return{treePath:n,writeTree:e}}var p_=class{constructor(){this.changeMap=new Map}trackChildChange(e){let t=e.type,i=e.childName;se(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),se(i!==".priority","Only non-priority child changes can be tracked.");let s=this.changeMap.get(i);if(s){let r=s.type;if(t==="child_added"&&r==="child_removed")this.changeMap.set(i,Kc(i,e.snapshotNode,s.snapshotNode));else if(t==="child_removed"&&r==="child_added")this.changeMap.delete(i);else if(t==="child_removed"&&r==="child_changed")this.changeMap.set(i,$c(i,s.oldSnap));else if(t==="child_changed"&&r==="child_added")this.changeMap.set(i,aa(i,e.snapshotNode));else if(t==="child_changed"&&r==="child_changed")this.changeMap.set(i,Kc(i,e.snapshotNode,s.oldSnap));else throw Cr("Illegal combination of changes: "+e+" occurred after "+s)}else this.changeMap.set(i,e)}getChanges(){return Array.from(this.changeMap.values())}};var m_=class{getCompleteChild(e){return null}getChildAfterChild(e,t,i){return null}},qS=new m_,jc=class{constructor(e,t,i=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=i}getCompleteChild(e){let t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{let i=this.optCompleteServerCache_!=null?new zi(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return B_(this.writes_,e,i)}}getChildAfterChild(e,t,i){let s=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:$r(this.viewCache_),r=ED(this.writes_,s,t,1,i,e);return r.length===0?null:r[0]}};function SD(n){return{filter:n}}function wD(n,e){se(e.eventCache.getNode().isIndexed(n.filter.getIndex()),"Event snap not indexed"),se(e.serverCache.getNode().isIndexed(n.filter.getIndex()),"Server snap not indexed")}function bD(n,e,t,i,s){let r=new p_,o,a;if(t.type===vi.OVERWRITE){let l=t;l.source.fromUser?o=g_(n,e,l.path,l.snap,i,s,r):(se(l.source.fromServer,"Unknown source."),a=l.source.tagged||e.serverCache.isFiltered()&&!je(l.path),o=zu(n,e,l.path,l.snap,i,s,a,r))}else if(t.type===vi.MERGE){let l=t;l.source.fromUser?o=TD(n,e,l.path,l.children,i,s,r):(se(l.source.fromServer,"Unknown source."),a=l.source.tagged||e.serverCache.isFiltered(),o=__(n,e,l.path,l.children,i,s,a,r))}else if(t.type===vi.ACK_USER_WRITE){let l=t;l.revert?o=ID(n,e,l.path,i,s,r):o=AD(n,e,l.path,l.affectedTree,i,s,r)}else if(t.type===vi.LISTEN_COMPLETE)o=CD(n,e,t.path,i,r);else throw Cr("Unknown operation type: "+t.type);let c=r.getChanges();return MD(e,o,c),{viewCache:o,changes:c}}function MD(n,e,t){let i=e.eventCache;if(i.isFullyInitialized()){let s=i.getNode().isLeafNode()||i.getNode().isEmpty(),r=ku(n);(t.length>0||!n.eventCache.isFullyInitialized()||s&&!i.getNode().equals(r)||!i.getNode().getPriority().equals(r.getPriority()))&&t.push(kS(ku(e)))}}function XS(n,e,t,i,s,r){let o=e.eventCache;if(Bu(i,t)!=null)return e;{let a,c;if(je(t))if(se(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){let l=$r(e),h=l instanceof He?l:He.EMPTY_NODE,u=F_(i,h);a=n.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{let l=Fu(i,$r(e));a=n.filter.updateFullNode(e.eventCache.getNode(),l,r)}else{let l=Je(t);if(l===".priority"){se(qs(t)===1,"Can't have a priority with additional path components");let h=o.getNode();c=e.serverCache.getNode();let u=QE(i,t,h,c);u!=null?a=n.filter.updatePriority(h,u):a=o.getNode()}else{let h=xt(t),u;if(o.isCompleteForChild(l)){c=e.serverCache.getNode();let d=QE(i,t,o.getNode(),c);d!=null?u=o.getNode().getImmediateChild(l).updateChild(h,d):u=o.getNode().getImmediateChild(l)}else u=B_(i,l,e.serverCache);u!=null?a=n.filter.updateChild(o.getNode(),l,u,h,s,r):a=o.getNode()}}return Wc(e,a,o.isFullyInitialized()||je(t),n.filter.filtersNodes())}}function zu(n,e,t,i,s,r,o,a){let c=e.serverCache,l,h=o?n.filter:n.filter.getIndexedFilter();if(je(t))l=h.updateFullNode(c.getNode(),i,null);else if(h.filtersNodes()&&!c.isFiltered()){let p=c.getNode().updateChild(t,i);l=h.updateFullNode(c.getNode(),p,null)}else{let p=Je(t);if(!c.isCompleteForPath(t)&&qs(t)>1)return e;let m=xt(t),g=c.getNode().getImmediateChild(p).updateChild(m,i);p===".priority"?l=h.updatePriority(c.getNode(),g):l=h.updateChild(c.getNode(),p,g,m,qS,null)}let u=BS(e,l,c.isFullyInitialized()||je(t),h.filtersNodes()),d=new jc(s,u,r);return XS(n,u,t,s,d,a)}function g_(n,e,t,i,s,r,o){let a=e.eventCache,c,l,h=new jc(s,e,r);if(je(t))l=n.filter.updateFullNode(e.eventCache.getNode(),i,o),c=Wc(e,l,!0,n.filter.filtersNodes());else{let u=Je(t);if(u===".priority")l=n.filter.updatePriority(e.eventCache.getNode(),i),c=Wc(e,l,a.isFullyInitialized(),a.isFiltered());else{let d=xt(t),p=a.getNode().getImmediateChild(u),m;if(je(d))m=i;else{let _=h.getCompleteChild(u);_!=null?D_(d)===".priority"&&_.getChild(PS(d)).isEmpty()?m=_:m=_.updateChild(d,i):m=He.EMPTY_NODE}if(p.equals(m))c=e;else{let _=n.filter.updateChild(a.getNode(),u,m,d,h,o);c=Wc(e,_,a.isFullyInitialized(),n.filter.filtersNodes())}}}return c}function eS(n,e){return n.eventCache.isCompleteForChild(e)}function TD(n,e,t,i,s,r,o){let a=e;return i.foreach((c,l)=>{let h=Ft(t,c);eS(e,Je(h))&&(a=g_(n,a,h,l,s,r,o))}),i.foreach((c,l)=>{let h=Ft(t,c);eS(e,Je(h))||(a=g_(n,a,h,l,s,r,o))}),a}function tS(n,e,t){return t.foreach((i,s)=>{e=e.updateChild(i,s)}),e}function __(n,e,t,i,s,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let c=e,l;je(t)?l=i:l=new Tn(null).setTree(t,i);let h=e.serverCache.getNode();return l.children.inorderTraversal((u,d)=>{if(h.hasChild(u)){let p=e.serverCache.getNode().getImmediateChild(u),m=tS(n,p,d);c=zu(n,c,new ut(u),m,s,r,o,a)}}),l.children.inorderTraversal((u,d)=>{let p=!e.serverCache.isCompleteForChild(u)&&d.value===null;if(!h.hasChild(u)&&!p){let m=e.serverCache.getNode().getImmediateChild(u),_=tS(n,m,d);c=zu(n,c,new ut(u),_,s,r,o,a)}}),c}function AD(n,e,t,i,s,r,o){if(Bu(s,t)!=null)return e;let a=e.serverCache.isFiltered(),c=e.serverCache;if(i.value!=null){if(je(t)&&c.isFullyInitialized()||c.isCompleteForPath(t))return zu(n,e,t,c.getNode().getChild(t),s,r,a,o);if(je(t)){let l=new Tn(null);return c.getNode().forEachChild(ia,(h,u)=>{l=l.set(new ut(h),u)}),__(n,e,t,l,s,r,a,o)}else return e}else{let l=new Tn(null);return i.foreach((h,u)=>{let d=Ft(t,h);c.isCompleteForPath(d)&&(l=l.set(h,c.getNode().getChild(d)))}),__(n,e,t,l,s,r,a,o)}}function CD(n,e,t,i,s){let r=e.serverCache,o=BS(e,r.getNode(),r.isFullyInitialized()||je(t),r.isFiltered());return XS(n,o,t,i,qS,s)}function ID(n,e,t,i,s,r){let o;if(Bu(i,t)!=null)return e;{let a=new jc(i,e,s),c=e.eventCache.getNode(),l;if(je(t)||Je(t)===".priority"){let h;if(e.serverCache.isFullyInitialized())h=Fu(i,$r(e));else{let u=e.serverCache.getNode();se(u instanceof He,"serverChildren would be complete if leaf node"),h=F_(i,u)}h=h,l=n.filter.updateFullNode(c,h,r)}else{let h=Je(t),u=B_(i,h,e.serverCache);u==null&&e.serverCache.isCompleteForChild(h)&&(u=c.getImmediateChild(h)),u!=null?l=n.filter.updateChild(c,h,u,xt(t),a,r):e.eventCache.getNode().hasChild(h)?l=n.filter.updateChild(c,h,He.EMPTY_NODE,xt(t),a,r):l=c,l.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Fu(i,$r(e)),o.isLeafNode()&&(l=n.filter.updateFullNode(l,o,r)))}return o=e.serverCache.isFullyInitialized()||Bu(i,ht())!=null,Wc(e,l,o,n.filter.filtersNodes())}}var v_=class{constructor(e,t){this.query_=e,this.eventRegistrations_=[];let i=this.query_._queryParams,s=new Jc(i.getIndex()),r=tD(i);this.processor_=SD(r);let o=t.serverCache,a=t.eventCache,c=s.updateFullNode(He.EMPTY_NODE,o.getNode(),null),l=r.updateFullNode(He.EMPTY_NODE,a.getNode(),null),h=new zi(c,o.isFullyInitialized(),s.filtersNodes()),u=new zi(l,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Zu(u,h),this.eventGenerator_=new u_(this.query_)}get query(){return this.query_}};function RD(n){return n.viewCache_.serverCache.getNode()}function PD(n){return ku(n.viewCache_)}function ND(n,e){let t=$r(n.viewCache_);return t&&(n.query._queryParams.loadsAllData()||!je(e)&&!t.getImmediateChild(Je(e)).isEmpty())?t.getChild(e):null}function nS(n){return n.eventRegistrations_.length===0}function DD(n,e){n.eventRegistrations_.push(e)}function iS(n,e,t){let i=[];if(t){se(e==null,"A cancel should cancel all event registrations.");let s=n.query._path;n.eventRegistrations_.forEach(r=>{let o=r.createCancelEvent(t,s);o&&i.push(o)})}if(e){let s=[];for(let r=0;r<n.eventRegistrations_.length;++r){let o=n.eventRegistrations_[r];if(!o.matches(e))s.push(o);else if(e.hasAnyCallback()){s=s.concat(n.eventRegistrations_.slice(r+1));break}}n.eventRegistrations_=s}else n.eventRegistrations_=[];return i}function sS(n,e,t,i){e.type===vi.MERGE&&e.source.queryId!==null&&(se($r(n.viewCache_),"We should always have a full cache before handling merges"),se(ku(n.viewCache_),"Missing event cache, even though we have a server cache"));let s=n.viewCache_,r=bD(n.processor_,s,e,t,i);return wD(n.processor_,r.viewCache),se(r.viewCache.serverCache.isFullyInitialized()||!s.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),n.viewCache_=r.viewCache,YS(n,r.changes,r.viewCache.eventCache.getNode(),null)}function LD(n,e){let t=n.viewCache_.eventCache,i=[];return t.getNode().isLeafNode()||t.getNode().forEachChild(Dt,(r,o)=>{i.push(aa(r,o))}),t.isFullyInitialized()&&i.push(kS(t.getNode())),YS(n,i,t.getNode(),e)}function YS(n,e,t,i){let s=i?[i]:n.eventRegistrations_;return rD(n.eventGenerator_,e,t,s)}var Vu,Hu=class{constructor(){this.views=new Map}};function OD(n){se(!Vu,"__referenceConstructor has already been defined"),Vu=n}function UD(){return se(Vu,"Reference.ts has not been loaded"),Vu}function kD(n){return n.views.size===0}function z_(n,e,t,i){let s=e.source.queryId;if(s!==null){let r=n.views.get(s);return se(r!=null,"SyncTree gave us an op for an invalid query."),sS(r,e,t,i)}else{let r=[];for(let o of n.views.values())r=r.concat(sS(o,e,t,i));return r}}function $S(n,e,t,i,s){let r=e._queryIdentifier,o=n.views.get(r);if(!o){let a=Fu(t,s?i:null),c=!1;a?c=!0:i instanceof He?(a=F_(t,i),c=!1):(a=He.EMPTY_NODE,c=!1);let l=Zu(new zi(a,c,!1),new zi(i,s,!1));return new v_(e,l)}return o}function FD(n,e,t,i,s,r){let o=$S(n,e,i,s,r);return n.views.has(e._queryIdentifier)||n.views.set(e._queryIdentifier,o),DD(o,t),LD(o,t)}function BD(n,e,t,i){let s=e._queryIdentifier,r=[],o=[],a=Xs(n);if(s==="default")for(let[c,l]of n.views.entries())o=o.concat(iS(l,t,i)),nS(l)&&(n.views.delete(c),l.query._queryParams.loadsAllData()||r.push(l.query));else{let c=n.views.get(s);c&&(o=o.concat(iS(c,t,i)),nS(c)&&(n.views.delete(s),c.query._queryParams.loadsAllData()||r.push(c.query)))}return a&&!Xs(n)&&r.push(new(UD())(e._repo,e._path)),{removed:r,events:o}}function KS(n){let e=[];for(let t of n.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function Ws(n,e){let t=null;for(let i of n.views.values())t=t||ND(i,e);return t}function JS(n,e){if(e._queryParams.loadsAllData())return ed(n);{let i=e._queryIdentifier;return n.views.get(i)}}function jS(n,e){return JS(n,e)!=null}function Xs(n){return ed(n)!=null}function ed(n){for(let e of n.views.values())if(e.query._queryParams.loadsAllData())return e;return null}var Gu;function zD(n){se(!Gu,"__referenceConstructor has already been defined"),Gu=n}function VD(){return se(Gu,"Reference.ts has not been loaded"),Gu}var HD=1,Wu=class{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Tn(null),this.pendingWriteTree_=xD(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}};function ZS(n,e,t,i,s){return lD(n.pendingWriteTree_,e,t,i,s),s?rl(n,new ca(FS(),e,t)):[]}function Gr(n,e,t=!1){let i=hD(n.pendingWriteTree_,e);if(uD(n.pendingWriteTree_,e)){let r=new Tn(null);return i.snap!=null?r=r.set(ht(),!0):on(i.children,o=>{r=r.set(new ut(o),!0)}),rl(n,new h_(i.path,r,t))}else return[]}function sl(n,e,t){return rl(n,new ca(U_(),e,t))}function GD(n,e,t){let i=Tn.fromObject(t);return rl(n,new Uu(U_(),e,i))}function WD(n,e){return rl(n,new Ou(U_(),e))}function qD(n,e,t){let i=H_(n,t);if(i){let s=G_(i),r=s.path,o=s.queryId,a=_n(r,e),c=new Ou(k_(o),a);return W_(n,r,c)}else return[]}function qu(n,e,t,i,s=!1){let r=e._path,o=n.syncPointTree_.get(r),a=[];if(o&&(e._queryIdentifier==="default"||jS(o,e))){let c=BD(o,e,t,i);kD(o)&&(n.syncPointTree_=n.syncPointTree_.remove(r));let l=c.removed;if(a=c.events,!s){let h=l.findIndex(d=>d._queryParams.loadsAllData())!==-1,u=n.syncPointTree_.findOnPath(r,(d,p)=>Xs(p));if(h&&!u){let d=n.syncPointTree_.subtree(r);if(!d.isEmpty()){let p=$D(d);for(let m=0;m<p.length;++m){let _=p[m],g=_.query,f=nw(n,_);n.listenProvider_.startListening(Xc(g),Zc(n,g),f.hashFn,f.onComplete)}}}!u&&l.length>0&&!i&&(h?n.listenProvider_.stopListening(Xc(e),null):l.forEach(d=>{let p=n.queryToTagMap.get(td(d));n.listenProvider_.stopListening(Xc(d),p)}))}KD(n,l)}return a}function QS(n,e,t,i){let s=H_(n,i);if(s!=null){let r=G_(s),o=r.path,a=r.queryId,c=_n(o,e),l=new ca(k_(a),c,t);return W_(n,o,l)}else return[]}function XD(n,e,t,i){let s=H_(n,i);if(s){let r=G_(s),o=r.path,a=r.queryId,c=_n(o,e),l=Tn.fromObject(t),h=new Uu(k_(a),c,l);return W_(n,o,h)}else return[]}function y_(n,e,t,i=!1){let s=e._path,r=null,o=!1;n.syncPointTree_.foreachOnPath(s,(d,p)=>{let m=_n(d,s);r=r||Ws(p,m),o=o||Xs(p)});let a=n.syncPointTree_.get(s);a?(o=o||Xs(a),r=r||Ws(a,ht())):(a=new Hu,n.syncPointTree_=n.syncPointTree_.set(s,a));let c;r!=null?c=!0:(c=!1,r=He.EMPTY_NODE,n.syncPointTree_.subtree(s).foreachChild((p,m)=>{let _=Ws(m,ht());_&&(r=r.updateImmediateChild(p,_))}));let l=jS(a,e);if(!l&&!e._queryParams.loadsAllData()){let d=td(e);se(!n.queryToTagMap.has(d),"View does not exist, but we have a tag");let p=JD();n.queryToTagMap.set(d,p),n.tagToQueryMap.set(p,d)}let h=Qu(n.pendingWriteTree_,s),u=FD(a,e,t,h,r,c);if(!l&&!o&&!i){let d=JS(a,e);u=u.concat(jD(n,e,d))}return u}function V_(n,e,t){let s=n.pendingWriteTree_,r=n.syncPointTree_.findOnPath(e,(o,a)=>{let c=_n(o,e),l=Ws(a,c);if(l)return l});return HS(s,e,r,t,!0)}function YD(n,e){let t=e._path,i=null;n.syncPointTree_.foreachOnPath(t,(l,h)=>{let u=_n(l,t);i=i||Ws(h,u)});let s=n.syncPointTree_.get(t);s?i=i||Ws(s,ht()):(s=new Hu,n.syncPointTree_=n.syncPointTree_.set(t,s));let r=i!=null,o=r?new zi(i,!0,!1):null,a=Qu(n.pendingWriteTree_,e._path),c=$S(s,e,a,r?o.getNode():He.EMPTY_NODE,r);return PD(c)}function rl(n,e){return ew(e,n.syncPointTree_,null,Qu(n.pendingWriteTree_,ht()))}function ew(n,e,t,i){if(je(n.path))return tw(n,e,t,i);{let s=e.get(ht());t==null&&s!=null&&(t=Ws(s,ht()));let r=[],o=Je(n.path),a=n.operationForChild(o),c=e.children.get(o);if(c&&a){let l=t?t.getImmediateChild(o):null,h=GS(i,o);r=r.concat(ew(a,c,l,h))}return s&&(r=r.concat(z_(s,n,i,t))),r}}function tw(n,e,t,i){let s=e.get(ht());t==null&&s!=null&&(t=Ws(s,ht()));let r=[];return e.children.inorderTraversal((o,a)=>{let c=t?t.getImmediateChild(o):null,l=GS(i,o),h=n.operationForChild(o);h&&(r=r.concat(tw(h,a,c,l)))}),s&&(r=r.concat(z_(s,n,i,t))),r}function nw(n,e){let t=e.query,i=Zc(n,t);return{hashFn:()=>(RD(e)||He.EMPTY_NODE).hash(),onComplete:s=>{if(s==="ok")return i?qD(n,t._path,i):WD(n,t._path);{let r=ZD(s,t);return qu(n,t,null,r)}}}}function Zc(n,e){let t=td(e);return n.queryToTagMap.get(t)}function td(n){return n._path.toString()+"$"+n._queryIdentifier}function H_(n,e){return n.tagToQueryMap.get(e)}function G_(n){let e=n.indexOf("$");return se(e!==-1&&e<n.length-1,"Bad queryKey."),{queryId:n.substr(e+1),path:new ut(n.substr(0,e))}}function W_(n,e,t){let i=n.syncPointTree_.get(e);se(i,"Missing sync point for query tag that we're tracking");let s=Qu(n.pendingWriteTree_,e);return z_(i,t,s,null)}function $D(n){return n.fold((e,t,i)=>{if(t&&Xs(t))return[ed(t)];{let s=[];return t&&(s=KS(t)),on(i,(r,o)=>{s=s.concat(o)}),s}})}function Xc(n){return n._queryParams.loadsAllData()&&!n._queryParams.isDefault()?new(VD())(n._repo,n._path):n}function KD(n,e){for(let t=0;t<e.length;++t){let i=e[t];if(!i._queryParams.loadsAllData()){let s=td(i),r=n.queryToTagMap.get(s);n.queryToTagMap.delete(s),n.tagToQueryMap.delete(r)}}}function JD(){return HD++}function jD(n,e,t){let i=e._path,s=Zc(n,e),r=nw(n,t),o=n.listenProvider_.startListening(Xc(e),s,r.hashFn,r.onComplete),a=n.syncPointTree_.subtree(i);if(s)se(!Xs(a.value),"If we're adding a query, it shouldn't be shadowed");else{let c=a.fold((l,h,u)=>{if(!je(l)&&h&&Xs(h))return[ed(h).query];{let d=[];return h&&(d=d.concat(KS(h).map(p=>p.query))),on(u,(p,m)=>{d=d.concat(m)}),d}});for(let l=0;l<c.length;++l){let h=c[l];n.listenProvider_.stopListening(Xc(h),Zc(n,h))}}return o}function ZD(n,e){let t="Unknown Error";n==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":n==="permission_denied"?t="Client doesn't have permission to access the desired data.":n==="unavailable"&&(t="The service is unavailable");let i=new Error(n+" at "+e._path.toString()+": "+t);return i.code=n.toUpperCase(),i}var x_=class n{constructor(e){this.node_=e}getImmediateChild(e){let t=this.node_.getImmediateChild(e);return new n(t)}node(){return this.node_}},E_=class n{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){let t=Ft(this.path_,e);return new n(this.syncTree_,t)}node(){return V_(this.syncTree_,this.path_)}},QD=function(n){return n=n||{},n.timestamp=n.timestamp||new Date().getTime(),n},rS=function(n,e,t){if(!n||typeof n!="object")return n;if(se(".sv"in n,"Unexpected leaf node or priority contents"),typeof n[".sv"]=="string")return eL(n[".sv"],e,t);if(typeof n[".sv"]=="object")return tL(n[".sv"],e);se(!1,"Unexpected server value: "+JSON.stringify(n,null,2))},eL=function(n,e,t){if(n==="timestamp")return t.timestamp;se(!1,"Unexpected server value: "+n)},tL=function(n,e,t){n.hasOwnProperty("increment")||se(!1,"Unexpected server value: "+JSON.stringify(n,null,2));let i=n.increment;typeof i!="number"&&se(!1,"Unexpected increment value: "+i);let s=e.node();if(se(s!==null&&typeof s<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!s.isLeafNode())return i;let o=s.getValue();return typeof o!="number"?i:o+i},nL=function(n,e,t,i){return q_(e,new E_(t,n),i)},iw=function(n,e,t){return q_(n,new x_(e),t)};function q_(n,e,t){let i=n.getPriority().val(),s=rS(i,e.getImmediateChild(".priority"),t),r;if(n.isLeafNode()){let o=n,a=rS(o.getValue(),e,t);return a!==o.getValue()||s!==o.getPriority().val()?new fs(a,kt(s)):n}else{let o=n;return r=o,s!==o.getPriority().val()&&(r=r.updatePriority(new fs(s))),o.forEachChild(Dt,(a,c)=>{let l=q_(c,e.getImmediateChild(a),t);l!==c&&(r=r.updateImmediateChild(a,l))}),r}}var Qc=class{constructor(e="",t=null,i={children:{},childCount:0}){this.name=e,this.parent=t,this.node=i}};function X_(n,e){let t=e instanceof ut?e:new ut(e),i=n,s=Je(t);for(;s!==null;){let r=Ir(i.node.children,s)||{children:{},childCount:0};i=new Qc(s,i,r),t=xt(t),s=Je(t)}return i}function fa(n){return n.node.value}function sw(n,e){n.node.value=e,S_(n)}function rw(n){return n.node.childCount>0}function iL(n){return fa(n)===void 0&&!rw(n)}function nd(n,e){on(n.node.children,(t,i)=>{e(new Qc(t,n,i))})}function ow(n,e,t,i){t&&e(n),nd(n,s=>{ow(s,e,!0)})}function sL(n,e,t){let i=n.parent;for(;i!==null;){if(e(i))return!0;i=i.parent}return!1}function ol(n){return new ut(n.parent===null?n.name:ol(n.parent)+"/"+n.name)}function S_(n){n.parent!==null&&rL(n.parent,n.name,n)}function rL(n,e,t){let i=iL(t),s=gi(n.node.children,e);i&&s?(delete n.node.children[e],n.node.childCount--,S_(n)):!i&&!s&&(n.node.children[e]=t.node,n.node.childCount++,S_(n))}var oL=/[\[\].#$\/\u0000-\u001F\u007F]/,aL=/[\[\].#$\u0000-\u001F\u007F]/,Dg=10*1024*1024,Y_=function(n){return typeof n=="string"&&n.length!==0&&!oL.test(n)},aw=function(n){return typeof n=="string"&&n.length!==0&&!aL.test(n)},cL=function(n){return n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),aw(n)},cw=function(n){return n===null||typeof n=="string"||typeof n=="number"&&!ju(n)||n&&typeof n=="object"&&gi(n,".sv")},Xu=function(n,e,t,i){i&&e===void 0||id(Rr(n,"value"),e,t)},id=function(n,e,t){let i=t instanceof ut?new Yg(t,n):t;if(e===void 0)throw new Error(n+"contains undefined "+Vr(i));if(typeof e=="function")throw new Error(n+"contains a function "+Vr(i)+" with contents = "+e.toString());if(ju(e))throw new Error(n+"contains "+e.toString()+" "+Vr(i));if(typeof e=="string"&&e.length>Dg/3&&pc(e)>Dg)throw new Error(n+"contains a string greater than "+Dg+" utf8 bytes "+Vr(i)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let s=!1,r=!1;if(on(e,(o,a)=>{if(o===".value")s=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Y_(o)))throw new Error(n+" contains an invalid key ("+o+") "+Vr(i)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);V2(i,o),id(n,a,i),H2(i)}),s&&r)throw new Error(n+' contains ".value" child '+Vr(i)+" in addition to actual children.")}},lL=function(n,e){let t,i;for(t=0;t<e.length;t++){i=e[t];let r=Yc(i);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Y_(r[o]))throw new Error(n+"contains an invalid key ("+r[o]+") in path "+i.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(z2);let s=null;for(t=0;t<e.length;t++){if(i=e[t],s!==null&&Qn(s,i))throw new Error(n+"contains a path "+s.toString()+" that is ancestor of another path "+i.toString());s=i}},hL=function(n,e,t,i){let s=Rr(n,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(s+" must be an object containing the children to replace.");let r=[];on(e,(o,a)=>{let c=new ut(o);if(id(s,a,Ft(t,c)),D_(c)===".priority"&&!cw(a))throw new Error(s+"contains an invalid value for '"+c.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(c)}),lL(s,r)},uL=function(n,e,t){if(ju(e))throw new Error(Rr(n,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!cw(e))throw new Error(Rr(n,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")};var lw=function(n,e,t,i){if(!(i&&t===void 0)&&!aw(t))throw new Error(Rr(n,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},dL=function(n,e,t,i){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),lw(n,e,t,i)},Wr=function(n,e){if(Je(e)===".info")throw new Error(n+" failed = Can't modify data under /.info/")},fL=function(n,e){let t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Y_(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!cL(t))throw new Error(Rr(n,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};var w_=class{constructor(){this.eventLists_=[],this.recursionDepth_=0}};function $_(n,e){let t=null;for(let i=0;i<e.length;i++){let s=e[i],r=s.getPath();t!==null&&!L_(r,t.path)&&(n.eventLists_.push(t),t=null),t===null&&(t={events:[],path:r}),t.events.push(s)}t&&n.eventLists_.push(t)}function hw(n,e,t){$_(n,t),uw(n,i=>L_(i,e))}function Vi(n,e,t){$_(n,t),uw(n,i=>Qn(i,e)||Qn(e,i))}function uw(n,e){n.recursionDepth_++;let t=!0;for(let i=0;i<n.eventLists_.length;i++){let s=n.eventLists_[i];if(s){let r=s.path;e(r)?(pL(n.eventLists_[i]),n.eventLists_[i]=null):t=!1}}t&&(n.eventLists_=[]),n.recursionDepth_--}function pL(n){for(let e=0;e<n.events.length;e++){let t=n.events[e];if(t!==null){n.events[e]=null;let i=t.getEventRunner();qr&&Jt("event: "+t.toString()),ua(i)}}}var dw="repo_interrupt",mL=25,b_=class{constructor(e,t,i,s){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=i,this.appCheckProvider_=s,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new w_,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Lu(),this.transactionQueueTree_=new Qc,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}};function gL(n,e,t){if(n.stats_=N_(n.repoInfo_),n.forceRestClient_||g2())n.server_=new s_(n.repoInfo_,(i,s,r,o)=>{oS(n,i,s,r,o)},n.authTokenProvider_,n.appCheckProvider_),setTimeout(()=>aS(n,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{zt(t)}catch(i){throw new Error("Invalid authOverride provided: "+i)}}n.persistentConnection_=new Yr(n.repoInfo_,e,(i,s,r,o)=>{oS(n,i,s,r,o)},i=>{aS(n,i)},i=>{_L(n,i)},n.authTokenProvider_,n.appCheckProvider_,t),n.server_=n.persistentConnection_}n.authTokenProvider_.addTokenChangeListener(i=>{n.server_.refreshAuthToken(i)}),n.appCheckProvider_.addTokenChangeListener(i=>{n.server_.refreshAppCheckToken(i.token)}),n.statsReporter_=v2(n.repoInfo_,()=>new l_(n.stats_,n.server_)),n.infoData_=new r_,n.infoSyncTree_=new Wu({startListening:(i,s,r,o)=>{let a=[],c=n.infoData_.getNode(i._path);return c.isEmpty()||(a=sl(n.infoSyncTree_,i._path,c),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),J_(n,"connected",!1),n.serverSyncTree_=new Wu({startListening:(i,s,r,o)=>(n.server_.listen(i,r,s,(a,c)=>{let l=o(a,c);Vi(n.eventQueue_,i._path,l)}),[]),stopListening:(i,s)=>{n.server_.unlisten(i,s)}})}function fw(n){let t=n.infoData_.getNode(new ut(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function K_(n){return QD({timestamp:fw(n)})}function oS(n,e,t,i,s){n.dataUpdateCount++;let r=new ut(e);t=n.interceptServerDataCallback_?n.interceptServerDataCallback_(e,t):t;let o=[];if(s)if(i){let c=fc(t,l=>kt(l));o=XD(n.serverSyncTree_,r,c,s)}else{let c=kt(t);o=QS(n.serverSyncTree_,r,c,s)}else if(i){let c=fc(t,l=>kt(l));o=GD(n.serverSyncTree_,r,c)}else{let c=kt(t);o=sl(n.serverSyncTree_,r,c)}let a=r;o.length>0&&(a=rd(n,r)),Vi(n.eventQueue_,a,o)}function aS(n,e){J_(n,"connected",e),e===!1&&xL(n)}function _L(n,e){on(e,(t,i)=>{J_(n,t,i)})}function J_(n,e,t){let i=new ut("/.info/"+e),s=kt(t);n.infoData_.updateSnapshot(i,s);let r=sl(n.infoSyncTree_,i,s);Vi(n.eventQueue_,i,r)}function pw(n){return n.nextWriteId_++}function vL(n,e,t){let i=YD(n.serverSyncTree_,e);return i!=null?Promise.resolve(i):n.server_.get(e).then(s=>{let r=kt(s).withIndex(e._queryParams.getIndex());y_(n.serverSyncTree_,e,t,!0);let o;if(e._queryParams.loadsAllData())o=sl(n.serverSyncTree_,e._path,r);else{let a=Zc(n.serverSyncTree_,e);o=QS(n.serverSyncTree_,e._path,r,a)}return Vi(n.eventQueue_,e._path,o),qu(n.serverSyncTree_,e,t,null,!0),r},s=>(sd(n,"get for query "+zt(e)+" failed: "+s),Promise.reject(new Error(s))))}function yL(n,e,t,i,s){sd(n,"set",{path:e.toString(),value:t,priority:i});let r=K_(n),o=kt(t,i),a=V_(n.serverSyncTree_,e),c=iw(o,a,r),l=pw(n),h=ZS(n.serverSyncTree_,e,c,l,!0);$_(n.eventQueue_,h),n.server_.put(e.toString(),o.val(!0),(d,p)=>{let m=d==="ok";m||Mn("set at "+e+" failed: "+d);let _=Gr(n.serverSyncTree_,l,!m);Vi(n.eventQueue_,e,_),ha(n,s,d,p)});let u=xw(n,e);rd(n,u),Vi(n.eventQueue_,u,[])}function xL(n){sd(n,"onDisconnectEvents");let e=K_(n),t=Lu();a_(n.onDisconnect_,ht(),(s,r)=>{let o=nL(s,r,n.serverSyncTree_,e);da(t,s,o)});let i=[];a_(t,ht(),(s,r)=>{i=i.concat(sl(n.serverSyncTree_,s,r));let o=xw(n,s);rd(n,o)}),n.onDisconnect_=Lu(),Vi(n.eventQueue_,ht(),i)}function EL(n,e,t){n.server_.onDisconnectCancel(e.toString(),(i,s)=>{i==="ok"&&o_(n.onDisconnect_,e),ha(n,t,i,s)})}function cS(n,e,t,i){let s=kt(t);n.server_.onDisconnectPut(e.toString(),s.val(!0),(r,o)=>{r==="ok"&&da(n.onDisconnect_,e,s),ha(n,i,r,o)})}function SL(n,e,t,i,s){let r=kt(t,i);n.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&da(n.onDisconnect_,e,r),ha(n,s,o,a)})}function wL(n,e,t,i){if(dc(t)){Jt("onDisconnect().update() called with empty data.  Don't do anything."),ha(n,i,"ok",void 0);return}n.server_.onDisconnectMerge(e.toString(),t,(s,r)=>{s==="ok"&&on(t,(o,a)=>{let c=kt(a);da(n.onDisconnect_,Ft(e,o),c)}),ha(n,i,s,r)})}function bL(n,e,t){let i;Je(e._path)===".info"?i=y_(n.infoSyncTree_,e,t):i=y_(n.serverSyncTree_,e,t),hw(n.eventQueue_,e._path,i)}function lS(n,e,t){let i;Je(e._path)===".info"?i=qu(n.infoSyncTree_,e,t):i=qu(n.serverSyncTree_,e,t),hw(n.eventQueue_,e._path,i)}function mw(n){n.persistentConnection_&&n.persistentConnection_.interrupt(dw)}function ML(n){n.persistentConnection_&&n.persistentConnection_.resume(dw)}function sd(n,...e){let t="";n.persistentConnection_&&(t=n.persistentConnection_.id+":"),Jt(t,...e)}function ha(n,e,t,i){e&&ua(()=>{if(t==="ok")e(null);else{let s=(t||"error").toUpperCase(),r=s;i&&(r+=": "+i);let o=new Error(r);o.code=s,e(o)}})}function gw(n,e,t){return V_(n.serverSyncTree_,e,t)||He.EMPTY_NODE}function j_(n,e=n.transactionQueueTree_){if(e||od(n,e),fa(e)){let t=vw(n,e);se(t.length>0,"Sending zero length transaction queue"),t.every(s=>s.status===0)&&TL(n,ol(e),t)}else rw(e)&&nd(e,t=>{j_(n,t)})}function TL(n,e,t){let i=t.map(l=>l.currentWriteId),s=gw(n,e,i),r=s,o=s.hash();for(let l=0;l<t.length;l++){let h=t[l];se(h.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),h.status=1,h.retryCount++;let u=_n(e,h.path);r=r.updateChild(u,h.currentOutputSnapshotRaw)}let a=r.val(!0),c=e;n.server_.put(c.toString(),a,l=>{sd(n,"transaction put response",{path:c.toString(),status:l});let h=[];if(l==="ok"){let u=[];for(let d=0;d<t.length;d++)t[d].status=2,h=h.concat(Gr(n.serverSyncTree_,t[d].currentWriteId)),t[d].onComplete&&u.push(()=>t[d].onComplete(null,!0,t[d].currentOutputSnapshotResolved)),t[d].unwatcher();od(n,X_(n.transactionQueueTree_,e)),j_(n,n.transactionQueueTree_),Vi(n.eventQueue_,e,h);for(let d=0;d<u.length;d++)ua(u[d])}else{if(l==="datastale")for(let u=0;u<t.length;u++)t[u].status===3?t[u].status=4:t[u].status=0;else{Mn("transaction at "+c.toString()+" failed: "+l);for(let u=0;u<t.length;u++)t[u].status=4,t[u].abortReason=l}rd(n,e)}},o)}function rd(n,e){let t=_w(n,e),i=ol(t),s=vw(n,t);return AL(n,s,i),i}function AL(n,e,t){if(e.length===0)return;let i=[],s=[],o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){let c=e[a],l=_n(t,c.path),h=!1,u;if(se(l!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),c.status===4)h=!0,u=c.abortReason,s=s.concat(Gr(n.serverSyncTree_,c.currentWriteId,!0));else if(c.status===0)if(c.retryCount>=mL)h=!0,u="maxretry",s=s.concat(Gr(n.serverSyncTree_,c.currentWriteId,!0));else{let d=gw(n,c.path,o);c.currentInputSnapshot=d;let p=e[a].update(d.val());if(p!==void 0){id("transaction failed: Data returned ",p,c.path);let m=kt(p);typeof p=="object"&&p!=null&&gi(p,".priority")||(m=m.updatePriority(d.getPriority()));let g=c.currentWriteId,f=K_(n),E=iw(m,d,f);c.currentOutputSnapshotRaw=m,c.currentOutputSnapshotResolved=E,c.currentWriteId=pw(n),o.splice(o.indexOf(g),1),s=s.concat(ZS(n.serverSyncTree_,c.path,E,c.currentWriteId,c.applyLocally)),s=s.concat(Gr(n.serverSyncTree_,g,!0))}else h=!0,u="nodata",s=s.concat(Gr(n.serverSyncTree_,c.currentWriteId,!0))}Vi(n.eventQueue_,t,s),s=[],h&&(e[a].status=2,(function(d){setTimeout(d,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(u==="nodata"?i.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):i.push(()=>e[a].onComplete(new Error(u),!1,null))))}od(n,n.transactionQueueTree_);for(let a=0;a<i.length;a++)ua(i[a]);j_(n,n.transactionQueueTree_)}function _w(n,e){let t,i=n.transactionQueueTree_;for(t=Je(e);t!==null&&fa(i)===void 0;)i=X_(i,t),e=xt(e),t=Je(e);return i}function vw(n,e){let t=[];return yw(n,e,t),t.sort((i,s)=>i.order-s.order),t}function yw(n,e,t){let i=fa(e);if(i)for(let s=0;s<i.length;s++)t.push(i[s]);nd(e,s=>{yw(n,s,t)})}function od(n,e){let t=fa(e);if(t){let i=0;for(let s=0;s<t.length;s++)t[s].status!==2&&(t[i]=t[s],i++);t.length=i,sw(e,t.length>0?t:void 0)}nd(e,i=>{od(n,i)})}function xw(n,e){let t=ol(_w(n,e)),i=X_(n.transactionQueueTree_,e);return sL(i,s=>{Lg(n,s)}),Lg(n,i),ow(i,s=>{Lg(n,s)}),t}function Lg(n,e){let t=fa(e);if(t){let i=[],s=[],r=-1;for(let o=0;o<t.length;o++)t[o].status===3?(se(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):t[o].status===1?(se(r===o-1,"All SENT items should be at beginning of queue."),r=o,t[o].status=3,t[o].abortReason="set"):(se(t[o].status===0,"Unexpected transaction status in abort"),t[o].unwatcher(),s=s.concat(Gr(n.serverSyncTree_,t[o].currentWriteId,!0)),t[o].onComplete&&i.push(t[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?sw(e,void 0):t.length=r+1,Vi(n.eventQueue_,ol(e),s);for(let o=0;o<i.length;o++)ua(i[o])}}function CL(n){let e="",t=n.split("/");for(let i=0;i<t.length;i++)if(t[i].length>0){let s=t[i];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch(r){}e+="/"+s}return e}function IL(n){let e={};n.charAt(0)==="?"&&(n=n.substring(1));for(let t of n.split("&")){if(t.length===0)continue;let i=t.split("=");i.length===2?e[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):Mn(`Invalid query segment '${t}' in query '${n}'`)}return e}var hS=function(n,e){let t=RL(n),i=t.namespace;t.domain==="firebase.com"&&ds(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!i||i==="undefined")&&t.domain!=="localhost"&&ds("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||c2();let s=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new Mu(t.host,t.secure,i,s,e,"",i!==t.subdomain),path:new ut(t.pathString)}},RL=function(n){let e="",t="",i="",s="",r="",o=!0,a="https",c=443;if(typeof n=="string"){let l=n.indexOf("//");l>=0&&(a=n.substring(0,l-1),n=n.substring(l+2));let h=n.indexOf("/");h===-1&&(h=n.length);let u=n.indexOf("?");u===-1&&(u=n.length),e=n.substring(0,Math.min(h,u)),h<u&&(s=CL(n.substring(h,u)));let d=IL(n.substring(Math.min(n.length,u)));l=e.indexOf(":"),l>=0?(o=a==="https"||a==="wss",c=parseInt(e.substring(l+1),10)):l=e.length;let p=e.slice(0,l);if(p.toLowerCase()==="localhost")t="localhost";else if(p.split(".").length<=2)t=p;else{let m=e.indexOf(".");i=e.substring(0,m).toLowerCase(),t=e.substring(m+1),r=i}"ns"in d&&(r=d.ns)}return{host:e,port:c,domain:t,subdomain:i,secure:o,scheme:a,pathString:s,namespace:r}};var uS="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",PL=(function(){let n=0,e=[];return function(t){let i=t===n;n=t;let s,r=new Array(8);for(s=7;s>=0;s--)r[s]=uS.charAt(t%64),t=Math.floor(t/64);se(t===0,"Cannot push at time == 0");let o=r.join("");if(i){for(s=11;s>=0&&e[s]===63;s--)e[s]=0;e[s]++}else for(s=0;s<12;s++)e[s]=Math.floor(Math.random()*64);for(s=0;s<12;s++)o+=uS.charAt(e[s]);return se(o.length===20,"nextPushId: Length should be 20."),o}})();var Yu=class{constructor(e,t,i,s){this.eventType=e,this.eventRegistration=t,this.snapshot=i,this.prevName=s}getPath(){let e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+zt(this.snapshot.exportVal())}},$u=class{constructor(e,t,i){this.eventRegistration=e,this.error=t,this.path=i}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}};var Ku=class{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return se(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}};var M_=class{constructor(e,t){this._repo=e,this._path=t}cancel(){let e=new pn;return EL(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){Wr("OnDisconnect.remove",this._path);let e=new pn;return cS(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){Wr("OnDisconnect.set",this._path),Xu("OnDisconnect.set",e,this._path,!1);let t=new pn;return cS(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){Wr("OnDisconnect.setWithPriority",this._path),Xu("OnDisconnect.setWithPriority",e,this._path,!1),uL("OnDisconnect.setWithPriority",t);let i=new pn;return SL(this._repo,this._path,e,t,i.wrapCallback(()=>{})),i.promise}update(e){Wr("OnDisconnect.update",this._path),hL("OnDisconnect.update",e,this._path);let t=new pn;return wL(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}};var T_=class n{constructor(e,t,i,s){this._repo=e,this._path=t,this._queryParams=i,this._orderByCalled=s}get key(){return je(this._path)?null:D_(this._path)}get ref(){return new Hi(this._repo,this._path)}get _queryIdentifier(){let e=$E(this._queryParams),t=P_(e);return t==="{}"?"default":t}get _queryObject(){return $E(this._queryParams)}isEqual(e){if(e=Kt(e),!(e instanceof n))return!1;let t=this._repo===e._repo,i=L_(this._path,e._path),s=this._queryIdentifier===e._queryIdentifier;return t&&i&&s}toJSON(){return this.toString()}toString(){return this._repo.toString()+B2(this._path)}};var Hi=class n extends T_{constructor(e,t){super(e,t,new i_,!1)}get parent(){let e=PS(this._path);return e===null?null:new n(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}},el=class n{constructor(e,t,i){this._node=e,this.ref=t,this._index=i}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){let t=new ut(e),i=Ys(this.ref,e);return new n(this._node.getChild(t),i,Dt)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(i,s)=>e(new n(s,Ys(this.ref,i),Dt)))}hasChild(e){let t=new ut(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}};function ad(n,e){return n=Kt(n),n._checkNotDeleted("ref"),e!==void 0?Ys(n._root,e):n._root}function Ys(n,e){return n=Kt(n),Je(n._path)===null?dL("child","path",e,!1):lw("child","path",e,!1),new Hi(n._repo,Ft(n._path,e))}function Z_(n){return n=Kt(n),new M_(n._repo,n._path)}function Ew(n,e){n=Kt(n),Wr("push",n._path),Xu("push",e,n._path,!0);let t=fw(n._repo),i=PL(t),s=Ys(n,i),r=Ys(n,i),o;return e!=null?o=pa(r,e).then(()=>r):o=Promise.resolve(r),s.then=o.then.bind(o),s.catch=o.then.bind(o,void 0),s}function $s(n){return Wr("remove",n._path),pa(n,null)}function pa(n,e){n=Kt(n),Wr("set",n._path),Xu("set",e,n._path,!1);let t=new pn;return yL(n._repo,n._path,e,null,t.wrapCallback(()=>{})),t.promise}function Sw(n){n=Kt(n);let e=new Ku(()=>{}),t=new Ju(e);return vL(n._repo,n,t).then(i=>new el(i,new Hi(n._repo,n._path),n._queryParams.getIndex()))}var Ju=class n{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){let i=t._queryParams.getIndex();return new Yu("value",this,new el(e.snapshotNode,new Hi(t._repo,t._path),i))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new $u(this,e,t):null}matches(e){return e instanceof n?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}},A_=class n{constructor(e,t){this.eventType=e,this.callbackContext=t}respondsTo(e){let t=e==="children_added"?"child_added":e;return t=t==="children_removed"?"child_removed":t,this.eventType===t}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new $u(this,e,t):null}createEvent(e,t){se(e.childName!=null,"Child events should have a childName.");let i=Ys(new Hi(t._repo,t._path),e.childName),s=t._queryParams.getIndex();return new Yu(e.type,this,new el(e.snapshotNode,i,s),e.prevName)}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof n?this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)):!1}hasAnyCallback(){return!!this.callbackContext}};function cd(n,e,t,i,s){let r;if(typeof i=="object"&&(r=void 0,s=i),typeof i=="function"&&(r=i),s&&s.onlyOnce){let c=t,l=(h,u)=>{lS(n._repo,n,a),c(h,u)};l.userCallback=t.userCallback,l.context=t.context,t=l}let o=new Ku(t,r||void 0),a=e==="value"?new Ju(o):new A_(e,o);return bL(n._repo,n,a),()=>lS(n._repo,n,a)}function ld(n,e,t,i){return cd(n,"value",e,t,i)}function hd(n,e,t,i){return cd(n,"child_added",e,t,i)}function ww(n,e,t,i){return cd(n,"child_changed",e,t,i)}function bw(n,e,t,i){return cd(n,"child_removed",e,t,i)}OD(Hi);zD(Hi);var NL="FIREBASE_DATABASE_EMULATOR_HOST",C_={},DL=!1;function LL(n,e,t,i){let s=e.lastIndexOf(":"),r=e.substring(0,s),o=Pr(r);n.repoInfo_=new Mu(e,o,n.repoInfo_.namespace,n.repoInfo_.webSocketOnly,n.repoInfo_.nodeAdmin,n.repoInfo_.persistenceKey,n.repoInfo_.includeNamespaceInQueryParams,!0,t),i&&(n.authTokenProvider_=i)}function OL(n,e,t,i,s){let r=i||n.options.databaseURL;r===void 0&&(n.options.projectId||ds("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),Jt("Using default host for project ",n.options.projectId),r=`${n.options.projectId}-default-rtdb.firebaseio.com`);let o=hS(r,s),a=o.repoInfo,c,l;typeof process<"u"&&process.env&&(l=process.env[NL]),l?(c=!0,r=`http://${l}?ns=${a.namespace}`,o=hS(r,s),a=o.repoInfo):c=!o.repoInfo.secure;let h=s&&c?new Hs(Hs.OWNER):new zg(n.name,n.options,e);fL("Invalid Firebase Database URL",o),je(o.path)||ds("Database URL must point to the root of a Firebase Database (not including a child path).");let u=kL(a,n,h,new Bg(n,t));return new I_(u,n)}function UL(n,e){let t=C_[e];(!t||t[n.key]!==n)&&ds(`Database ${e}(${n.repoInfo_}) has already been deleted.`),mw(n),delete t[n.key]}function kL(n,e,t,i){let s=C_[e.name];s||(s={},C_[e.name]=s);let r=s[n.toURLString()];return r&&ds("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new b_(n,DL,t,i),s[n.toURLString()]=r,r}var I_=class{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(gL(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Hi(this._repo,ht())),this._rootInternal}_delete(){return this._rootInternal!==null&&(UL(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&ds("Cannot call "+e+" on a deleted database.")}};function Mw(n=Jm(),e){let t=Zh(n,"database").getImmediate({identifier:e});if(!t._instanceStarted){let i=mx("database");i&&Q_(t,...i)}return t}function Q_(n,e,t,i={}){n=Kt(n),n._checkNotDeleted("useEmulator");let s=`${e}:${t}`,r=n._repoInternal;if(n._instanceStarted){if(s===n._repoInternal.repoInfo_.host&&Ui(i,r.repoInfo_.emulatorOptions))return;ds("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)i.mockUserToken&&ds('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Hs(Hs.OWNER);else if(i.mockUserToken){let a=typeof i.mockUserToken=="string"?i.mockUserToken:_x(i.mockUserToken,n.app.options.projectId);o=new Hs(a)}Pr(e)&&Yh(e),LL(r,s,i,o)}function Tw(n){n=Kt(n),n._checkNotDeleted("goOffline"),mw(n._repo)}function Aw(n){n=Kt(n),n._checkNotDeleted("goOnline"),ML(n._repo)}function FL(n){r2(Yo),Fs(new jn("database",(e,{instanceIdentifier:t})=>{let i=e.getProvider("app").getImmediate(),s=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return OL(i,s,r,t)},"PUBLIC").setMultipleInstances(!0)),_i(PE,NE,n),_i(PE,NE,"esm2020")}Yr.prototype.simpleListen=function(n,e){this.sendRequest("q",{p:n},e)};Yr.prototype.echo=function(n,e){this.sendRequest("echo",{d:n},e)};FL();var Cw={apiKey:"AIzaSyALJIv7_nslvWM4utOfZjNnC6MDZ7pLhxo",authDomain:"snow-roll.firebaseapp.com",databaseURL:"https://snow-roll-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"snow-roll",appId:"1:769795568421:web:521f9e787f5e379adde0cc"};var ev=location.hostname==="localhost"&&/[?&]emu\b/.test(location.search),Rw=ev?{apiKey:"demo",projectId:"demo-snow",databaseURL:"http://localhost:9000/?ns=demo-snow-default-rtdb"}:Cw,fd=!!Rw;var BL=100,zL=10,VL=12,tv=/^[A-HJKMNP-Z2-9]{5}$/;function Pw(){let n="ABCDEFGHJKMNPQRSTUVWXYZ23456789",e=new Uint32Array(5);crypto.getRandomValues(e);let t="";for(let i=0;i<5;i++)t+=n[e[i]%n.length];return t}var dd=n=>String(n==null?"":n).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g,"").trim().slice(0,10)||"\uB208\uB369\uC774",nv=1,Iw=n=>{let e=typeof n=="string"&&n.length<120?n.split(",").map(Number):[];return e.length===zL&&e.every(t=>isFinite(t)&&Math.abs(t)<1e8)?e:null},ud,al,Ks;function HL(){ud||(ud=Km(Rw),al=wg(ud,{persistence:ev?Cc:[Ag,Tg]}),Ks=Mw(ud),ev&&(bg(al,"http://localhost:9099",{disableWarnings:!0}),Q_(Ks,"localhost",9e3)))}function Nw(n){let e={on:!1,slot:-1,code:"",name:"",plaza:!1},t=new Map,i=[],s=null,r=0,o=0,a=0,c=0,l="",h=!1,u="",d=null,p=0,m=null,_=0,g=(...A)=>Ys(d,A.join("/"));e.now=()=>Date.now()+c;let f=()=>{n.roster(Array.from(t,([S,y])=>[S,y.n]).sort((S,y)=>S[0]-y[0]));let A=t.size===1;if(!(A===m||!h)){m=A;for(let S of["w","e"]){let y=Z_(g(S));(A?y.remove():y.cancel()).catch(()=>{})}}};function E(A,S){if(!S||typeof S!="object")return;let y=t.get(A),C=dd(S.n),O=S.s;if(t.set(A,{n:C,s:O,u:S.u}),(!y||y.n!==C)&&f(),A!==e.slot&&O&&(!y||y.s!==O)){let F=Iw(O);F&&n.state(A,F)}}function x(){i.forEach(A=>A()),i=[]}async function v(A){let S=(await Sw(g("p"))).val()||{},y=!Object.keys(S).some(O=>S[O]&&S[O].u!==l),C=[A,0,1,2,3,4,5,6,7].filter((O,F,B)=>O>=0&&B.indexOf(O)===F);for(let O of C)if(!(S[O]&&!(S[O].u===l&&O===A))){try{await pa(g("p",O),{u:l,n:e.name,s:n.mine().join(",")})}catch(F){continue}return await Z_(g("p",O)).remove(),{k:O,empty:y,now:S}}return null}async function I(A){clearTimeout(_),h=!1,n.status("connecting");try{HL(),al.currentUser||await Mg(al),l=al.currentUser.uid;let S=e.slot<0,y=null;for(let O=1;O<=(e.plaza&&S?VL:1)&&!y;O++)if(e.plaza&&S&&(e.code="plaza"+O),d=ad(Ks,"rooms/"+e.code),y=await v(e.slot),A!==p)return;if(!y){e.on=!1,p++,n.status("full");return}if(y.empty&&S&&await Promise.all([$s(g("w")),$s(g("e"))]).catch(()=>{}),await $s(g("e",y.k)).catch(()=>{}),A!==p)return;e.slot=y.k,t.clear(),m=null,u="",s=null;let C=Object.keys(y.now).filter(O=>+O!==y.k).map(O=>Iw(y.now[O]&&y.now[O].s)).filter(Boolean)[0];S&&n.joined(C?[C[0],C[2]]:null),x(),M(A),h=!0,f(),n.status("on")}catch(S){A===p&&e.on&&(n.status("offline"),_=setTimeout(()=>I(A),4e3))}}function M(A){let S=!1,y=C=>+C.key;i.push(hd(g("p"),C=>E(y(C),C.val())),ww(g("p"),C=>E(y(C),C.val())),bw(g("p"),C=>{t.delete(y(C)),y(C)!==e.slot&&f()}),hd(g("w"),C=>n.take(C.key,+C.val()||0,S)),ld(g("w"),()=>{S=!0},{onlyOnce:!0}),hd(g("e",e.slot),C=>{let O=C.val();$s(C.ref).catch(()=>{}),O&&n.bump(O.f|0,+O.x||0,+O.z||0)}),ld(ad(Ks,".info/serverTimeOffset"),C=>{c=C.val()||0}),ld(ad(Ks,".info/connected"),C=>{A!==p||!e.on||(C.val()===!1&&h?(h=!1,n.status("connecting")):C.val()===!0&&e.slot>=0&&!h&&S&&I(A))}))}function P(){if(!e.on||!h)return;let A=n.mine(),S=performance.now(),y=(S-r)/1e3,C=n.near(),O=A.join(",");if(O!==u){if(s){let F=Math.min(nv,y),B=Math.hypot(s[0]+s[3]*F-A[0],s[2]+s[4]*F-A[2]),q=C<14?.12:C<70?.35:C<160?1.5:8,V=C<160&&(s[6]!==A[6]||s[7]!==A[7]||Math.abs(s[5]-A[5])>.04);if(B<q&&!V&&y<(C<160?1:3))return}u=O,s=A,r=S,pa(g("p",e.slot,"s"),O).catch(()=>{})}}return document.addEventListener("visibilitychange",()=>{clearTimeout(o),!(!e.on||!Ks)&&(document.hidden?o=setTimeout(()=>Tw(Ks),e.napMs):Aw(Ks))}),e.napMs=18e4,e.enter=(A,S)=>{e.plaza=!A,e.code=A||"",e.name=dd(S),e.slot=-1,e.on=!0,clearInterval(a),a=setInterval(P,BL),I(++p)},e.leave=async()=>{let A=h;e.on=h=!1,p++,clearInterval(a),clearTimeout(_),x(),A&&(t.size===1&&await Promise.all([$s(g("w")),$s(g("e"))]).catch(()=>{}),await $s(g("p",e.slot)).catch(()=>{}))},e.take=(A,S)=>{h&&pa(g("w",A),Math.round(S*100)/100).catch(()=>{})},e.bump=(A,S,y)=>{h&&Ew(g("e",A),{f:e.slot,x:Math.round(S*100)/100,z:Math.round(y*100)/100}).catch(()=>{})},e}var ge=n=>document.getElementById(n),Sd=matchMedia("(prefers-reduced-motion: reduce)").matches,Jd=matchMedia("(pointer: coarse)").matches,_s=n=>Math.floor(n).toLocaleString("ko-KR"),Ut=(n,e)=>{n._t!==e&&(n._t=e,n.textContent=e)},Oa="snowroll.v1",hb=()=>({total:0,totalDist:0,best:0,crystals:0,snowmen:0,x:0,z:0,dayT:.08,r:1,trees:0,days:0,found:{}}),st=hb();try{Object.assign(st,JSON.parse(localStorage.getItem(Oa)||"{}"))}catch(n){}var ub=()=>{try{localStorage.setItem(Oa,JSON.stringify(st))}catch(n){}};function Be(n,e){let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function Tt(n,e,t){let i=Math.floor(n),s=Math.floor(e),r=n-i,o=e-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=i,h=i+1,u=s,d=s+1;t&&(l=(l%t+t)%t,h=(h%t+t)%t,u=(u%t+t)%t,d=(d%t+t)%t);let p=Be(l,u),m=Be(h,u),_=Be(l,d),g=Be(h,d);return p+(m-p)*a+(_-p)*c+(p-m-_+g)*a*c}var Ii=(n,e,t)=>(t=(t-n)/(e-n),t=t<0?0:t>1?1:t,t*t*(3-2*t)),GL=-4,zv=.965,cr=(n,e)=>{let t=Ii(.57,.77,Tt(n*.008+YL,e*.008+$L)),i=1-Ii(.012,.075,Math.abs(Tt(n*.0034+WL,e*.0034+qL)-.5)),s=t>i?t:i;return s>0?s*(1-Ii(.01,.16,Ua(n,e))):0},WL=11.3,qL=-7.7,pd=760,Dw=new Map;function jd(n,e){let t=Math.floor(n/pd),i=Math.floor(e/pd),s=t*100003+i,r=Dw.get(s);return r!==void 0||(r=Be(t*5+71,i*9-23)<.75?{x:(t+.5+(Be(t+31,i-4)-.5)*.36)*pd,z:(i+.5+(Be(t-14,i+9)-.5)*.36)*pd,R:125+Be(t+2,i+44)*45,H:36+Be(t-9,i-9)*20,key:"p"+t+","+i}:null,Dw.set(s,r)),r}function Ua(n,e){let t=jd(n,e);if(!t)return 0;let i=1-Math.hypot(n-t.x,e-t.z)/t.R;return i<=0?0:i*i*(3-2*i)}var md=420,Lw=new Map;function Vv(n,e){let t=Math.floor(n/md),i=Math.floor(e/md),s=t*100003+i,r=Lw.get(s);if(r!==void 0)return r;if(r=null,Be(t*3-19,i*7+37)<.62||t===0&&i===-1)for(let o=0;o<18&&!r;o++){let a=(t+.5+(Be(t+o*13,i-6)-.5)*.66)*md,c=(i+.5+(Be(t-3,i+o*17)-.5)*.66)*md,l=a*a+c*c>8100;for(let h=0;h<9&&l;h++){let u=h?32:0,d=a+Math.sin(h*.785)*u,p=c+Math.cos(h*.785)*u;(cr(d,p)>.12||Ua(d,p)>.02||Math.abs(bd(d,p)-bd(a,c))>4)&&(l=!1)}l&&(r={x:a,z:c,y:bd(a,c),a:Be(t,i+5)*6.28,key:"v"+t+","+i})}return Lw.set(s,r),r}var Hv=(n,e)=>{let t=Vv(n,e);return t?Math.hypot(n-t.x,e-t.z):1e9},db=(n,e)=>Ii(.58,.75,Tt(n*.0062+42.47,e*.0062+65.41)),XL=(n,e)=>Tt(n*.0085+83.43,e*.0085+17.29),YL=26.01,$L=-75.03,ar=56,Ow=new Map;function Gv(n,e){let t=n*100003+e,i=Ow.get(t);if(i!==void 0)return i;i=null;let s=Be(n*7+13,e*11-5),r=(n+.5+(Be(n+3,e-8)-.5)*.5)*ar,o=(e+.5+(Be(n-6,e+2)-.5)*.5)*ar,a=cr(r,o);if(r*r+o*o>900&&s<.5&&(a<.15||a>.995)&&Ua(r,o)<.02&&Hv(r,o)>74){let c=Be(n+21,e+17)*Math.PI*2;i={x:r,z:o,a:c,s:Math.sin(c),c:Math.cos(c),key:"f"+n+","+e}}return Ow.set(t,i),i}var KL=2.8,wd=9;function Wv(n,e){let t=Gv(Math.floor(n/ar),Math.floor(e/ar));if(!t)return 0;let i=n-t.x,s=e-t.z,r=Math.abs(i*t.c-s*t.s);if(r>4.6)return 0;let o=i*t.s+s*t.c;if(o<-wd||o>3.2)return 0;let a=(o+wd)/wd;return(o<0?a*a:1-Ii(0,3.2,o))*(1-Ii(3,4.6,r))}function fb(n,e,t){let i=Math.floor(n/ar),s=Math.floor(e/ar);for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=Gv(i+r,s+o);if(!a)continue;let c=n-a.x,l=e-a.z,h=c*a.s+l*a.c;if(Math.abs(c*a.c-l*a.s)<6.5+t&&h>-18-t&&h<26+t)return!0}return!1}function bd(n,e){let t=cr(n,e),i=Ua(n,e),s=(Tt(n*.011,e*.011)-.5)*18+(Tt(n*.043+31,e*.043-17)-.5)*4+(Tt(n*.16,e*.16)-.5)*.45,r=db(n,e);r>0&&(s+=r*((Tt(n*.03+4.4,e*.03+8.8)-.35)*19));let o=Ii(.6,.74,Tt(n*.0056-31.7,e*.0056+12.4));o>0&&(s+=o*1.7*Math.sin((n*.8+e*.6)*.27+Tt(n*.02,e*.02)*6));let a=Ii(.6,.7,Tt(n*.0058+57.2,e*.0058-44.9));if(a>0){let c=s/4.5,l=Math.floor(c);s+=a*((l+Ii(.5,1,c-l))*4.5-s)}return i>0&&(s+=jd(n,e).H*i*(.45+.55*i)+(Tt(n*.045+3,e*.045)-.5)*20*i*(1-i)),s+(GL-s)*t}function Mt(n,e){let t=bd(n,e),i=Vv(n,e);if(i){let s=Math.hypot(n-i.x,e-i.z);s<46&&(t+=(i.y-t)*(1-Ii(24,46,s)))}return t+Wv(n,e)*KL}var An=7;function JL(n,e,t){let i=new Float32Array(n*n);for(let s=0;s<n;s++)for(let r=0;r<n;r++){let o=0,a=.5,c=e;for(let l=0;l<t;l++)o+=Tt(r/n*c,s/n*c,c)*a,a*=.5,c*=2;i[s*n+r]=o+Math.random()*.06}return i}function pb(n,e,t,i,s){let r=JL(n,e,5),o=document.createElement("canvas");o.width=o.height=n;let a=o.getContext("2d"),c=a.createImageData(n,n),l=c.data,h=n-1;for(let d=0;d<n;d++)for(let p=0;p<n;p++){let m=(r[d*n+(p+1&h)]-r[d*n+(p-1&h)])*t,_=(r[(d+1&h)*n+p]-r[(d-1&h)*n+p])*t,g=Math.hypot(m,_,1),f=(d*n+p)*4;l[f]=(-m/g*.5+.5)*255,l[f+1]=(-_/g*.5+.5)*255,l[f+2]=(1/g*.5+.5)*255,l[f+3]=255}a.putImageData(c,0,0);let u=new br(o);return u.wrapS=u.wrapT=Za,u.repeat.set(i||1,s||1),u.anisotropy=4,u}function jL(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.75)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new br(n)}var qv=jL(),In=new gh({antialias:!1,powerPreference:"high-performance"});In.toneMapping=cc;In.shadowMap.enabled=!0;In.shadowMap.type=lm;document.body.prepend(In.domElement);var vt=new vh;vt.fog=new _h(14541806,.0068);var dt=new un(54,innerWidth/innerHeight,.1,2600),ZL=new $t(1,1,{type:Un,samples:4}),ro=new Vh(In,ZL);ro.addPass(new Hh(vt,dt));var mb=new Vo(new ee(256,256),.5,.6,3.2);ro.addPass(mb);ro.addPass(new Gh);var Sv=new zo({uniforms:{tDiffuse:{value:null},uTime:{value:0},uSat:{value:1.16}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime,uSat;varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 d=(vUv-.5)*vec2(1.15,1.);
  c.rgb*=mix(.84,1.,smoothstep(.85,.3,length(d)));
  float lu=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(vec3(lu),c.rgb,uSat);c.rgb=mix(c.rgb,c.rgb*c.rgb*(3.-2.*c.rgb),.28);
  c.rgb+=(h(vUv*977.+fract(uTime)*31.)-.5)*.022;gl_FragColor=c;}`});ro.addPass(Sv);var tt=n=>new Me(n),Uw=new D(-.85,0,-.38).normalize(),Qs=n=>new D(Uw.x*Math.cos(n),Math.sin(n),Uw.z*Math.cos(n)).normalize(),Xv=new D(.42,.5,-.76).normalize(),kw={top:tt(4159692),hor:tt(13886196),sun:tt(16771535),si:3,hs:tt(11126517),hg:tt(14674168),hi:1,sd:Qs(.42),ld:Qs(.42),sv:1,night:0,aur:0,exp:1,gl:7,mtn:tt(15331064),win:0,fl:1,smoke:tt(14212068)},Fw={top:tt(395800),hor:tt(1779785),sun:tt(10335487),si:.8,hs:tt(2899310),hg:tt(2831444),hi:.6,sd:Qs(-.35),ld:Xv,sv:0,night:1,aur:1,exp:1.4,gl:1.8,mtn:tt(2832738),win:1,fl:.5,smoke:tt(3818598)},ba=[{t:0,...kw},{t:.2,top:tt(5731501),hor:tt(15844779),sun:tt(16757372),si:2,hs:tt(12174310),hg:tt(15851994),hi:.95,sd:Qs(.1),ld:Qs(.14),sv:1,night:0,aur:0,exp:1,gl:8,mtn:tt(15980235),win:.25,fl:.95,smoke:tt(15323078)},{t:.32,top:tt(2833261),hor:tt(10331600),sun:tt(10135264),si:.5,hs:tt(7438520),hg:tt(9410493),hi:.75,sd:Qs(-.06),ld:Xv,sv:.3,night:.35,aur:.1,exp:1.15,gl:2,mtn:tt(9345222),win:1,fl:.7,smoke:tt(8949936)},{t:.44,...Fw},{t:.74,...Fw,top:tt(659492),aur:.7},{t:.88,top:tt(5136277),hor:tt(15712454),sun:tt(16761510),si:1.6,hs:tt(11187164),hg:tt(15325149),hi:.95,sd:Qs(.07),ld:Qs(.12),sv:1,night:.1,aur:0,exp:1,gl:7,mtn:tt(14862033),win:.3,fl:.9,smoke:tt(14732240)},{t:1,...kw}],et={};for(let n in ba[0]){let e=ba[0][n];et[n]=e&&e.clone?e.clone():e}function QL(n){let e=0;for(;e<ba.length-2&&n>=ba[e+1].t;)e++;let t=ba[e],i=ba[e+1],s=(n-t.t)/(i.t-t.t);s=s*s*(3-2*s);for(let r in t){if(r==="t")continue;let o=t[r],a=i[r];o.isColor?et[r].copy(o).lerp(a,s):o.isVector3?et[r].copy(o).lerp(a,s).normalize():et[r]=o+(a-o)*s}}var ni={top:{value:new Me},hor:{value:new Me},sunDir:{value:new D},sunCol:{value:new Me},moonDir:{value:Xv},sv:{value:1},night:{value:0},aur:{value:0},time:{value:0}},Yv=new wt(new On(2e3,48,24),new Pt({side:rn,depthWrite:!1,uniforms:ni,vertexShader:"varying vec3 vp;void main(){vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,hor,sunDir,sunCol,moonDir;uniform float sv,night,aur,time;varying vec3 vp;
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
  }`}));Yv.frustumCulled=!1;vt.add(Yv);var gb=[];function Bw(n,e,t,i,s){let o=[],a=[],c=[];for(let d=0;d<=260;d++){let p=d/260*Math.PI*2,m=d%260/260*14,_=e+t*(Tt(m,i,14)*.65+Tt(m*3.2,i+5,44.8)*.25+Tt(m*9,i+9,126)*.1),g=Math.cos(p)*n,f=Math.sin(p)*n;if(o.push(g,-40,f,g,_,f),a.push(0,1),d<260){let E=d*2;c.push(E,E+1,E+2,E+1,E+3,E+2)}}let l=new bt;l.setAttribute("position",new lt(o,3)),l.setAttribute("k",new lt(a,1)),l.setIndex(c);let h=new Pt({uniforms:{hor:ni.hor,lit:{value:new Me},haze:{value:s}},side:Dn,vertexShader:"attribute float k;varying float vk;varying vec3 vp;void main(){vk=k;vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 hor,lit;uniform float haze;varying float vk;varying vec3 vp;
    void main(){float r=fract(sin(dot(floor(vp.xz*.05),vec2(12.9,78.2)))*43758.5);
    vec3 c=mix(hor,lit*(.92+.08*r),(1.-haze)*(.35+.65*smoothstep(.15,1.,vk)));gl_FragColor=vec4(c,1.);}`});gb.push(h);let u=new wt(l,h);return u.frustumCulled=!1,u}var $v=new is;$v.add(Bw(1500,60,260,3,.55),Bw(1100,25,160,9,.3));vt.add($v);var Md=new Nh(16777215,16777215,1);vt.add(Md);var ln=new Dh(16777215,2);ln.castShadow=!0;ln.shadow.mapSize.set(2048,2048);Object.assign(ln.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:260});ln.shadow.bias=-4e-4;ln.shadow.normalBias=.05;vt.add(ln,ln.target);var eO=pb(256,8,4,1,1),_b=pb(256,6,5,3,2),Kv=_b.clone();Kv.repeat.set(2,2);Kv.needsUpdate=!0;var bi=512,js=140,wi=js/bi,_l=document.createElement("canvas");_l.width=_l.height=bi;var ri=_l.getContext("2d"),Ud=document.createElement("canvas");Ud.width=Ud.height=bi;var yl=new br(_l);yl.flipY=!1;yl.generateMipmaps=!1;yl.minFilter=Wn;var er=new ee,Pa=!1;function Jv(n,e,t){let i=er.x+js/2,s=er.y+js/2;if(!t&&Math.abs(n-i)<js*.22&&Math.abs(e-s)<js*.22)return;if(t){ri.clearRect(0,0,bi,bi),er.set(Math.round(n/wi)*wi-js/2,Math.round(e/wi)*wi-js/2),Pa=!0;return}let r=Math.round((n-i)/wi),o=Math.round((e-s)/wi),a=Ud.getContext("2d");a.clearRect(0,0,bi,bi),a.drawImage(_l,0,0),ri.clearRect(0,0,bi,bi),ri.drawImage(Ud,-r,-o),er.x+=r*wi,er.y+=o*wi,Pa=!0}function wv(n,e,t,i){let s=(n-er.x)/wi,r=(e-er.y)/wi,o=t/wi,a=ri.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,`rgba(255,255,255,${i})`),a.addColorStop(.55,`rgba(255,255,255,${i*.75})`),a.addColorStop(1,"rgba(255,255,255,0)"),ri.fillStyle=a,ri.beginPath(),ri.arc(s,r,o,0,6.3),ri.fill(),Pa=!0}function tO(){ri.globalCompositeOperation="destination-out",ri.fillStyle="rgba(0,0,0,.02)",ri.fillRect(0,0,bi,bi),ri.globalCompositeOperation="source-over",Pa=!0}var vb={uTrail:{value:yl},uTrailO:{value:er},uTrailS:{value:js},uGlint:{value:new Me},uSkyT:ni.top,uSkyH:ni.hor},jv=new Kn({color:15988476,roughness:.86,normalMap:eO,normalScale:new ee(.35,.35)});jv.onBeforeCompile=n=>{Object.assign(n.uniforms,vb),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
if(ice>.001){float fr=pow(1.-clamp(vd.y,0.,1.),3.);totalEmissiveRadiance+=ice*mix(uSkyT,uSkyH,clamp(1.1-vd.y*1.3,0.,1.))*(.1+.6*fr);}}`)};jv.customProgramCacheKey=()=>"ground-v3";var yb=new Kn({color:16054269,roughness:.88,normalMap:_b,normalScale:new ee(.9,.9),emissive:725538}),Ei=64,Ta=48,ma=3,an=Ta+1,xb=[];for(let n=0;n<Ta;n++)for(let e=0;e<Ta;e++){let t=n*an+e,i=t+1,s=t+an,r=s+1;xb.push(t,s,i,i,s,r)}var ga=new Float32Array((an+2)*(an+2)),gd=new Map,zw=[],cl=[];function nO(n,e,t){let i=n.geometry,s=i.attributes.position.array,r=i.attributes.normal.array,o=i.attributes.uv.array,a=i.attributes.aB.array,c=Ei/Ta,l=an+2;for(let h=0;h<l;h++)for(let u=0;u<l;u++)ga[h*l+u]=Mt(e*Ei+(u-1)*c,t*Ei+(h-1)*c);for(let h=0;h<an;h++)for(let u=0;u<an;u++){let d=h*an+u,p=u/Ta*Ei,m=h/Ta*Ei,_=e*Ei+p,g=t*Ei+m,f=(h+1)*l+u+1,E=ga[f],x=(ga[f+1]-ga[f-1])/(2*c),v=(ga[f+l]-ga[f-l])/(2*c);a[d*3]=cr(_,g),a[d*3+1]=Wv(_,g),a[d*3+2]=0;let I=Math.hypot(x,1,v);s[d*3]=p,s[d*3+1]=E,s[d*3+2]=m,r[d*3]=-x/I,r[d*3+1]=1/I,r[d*3+2]=-v/I,o[d*2]=_/5,o[d*2+1]=g/5}i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=i.attributes.uv.needsUpdate=i.attributes.aB.needsUpdate=!0,i.computeBoundingSphere(),i.boundingSphere.radius+=2,n.position.set(e*Ei,0,t*Ei),n.visible=!0}function iO(){let n=new bt;n.setAttribute("position",new ct(new Float32Array(an*an*3),3)),n.setAttribute("normal",new ct(new Float32Array(an*an*3),3)),n.setAttribute("uv",new ct(new Float32Array(an*an*2),2)),n.setAttribute("aB",new ct(new Float32Array(an*an*3),3)),n.setIndex(xb);let e=new wt(n,jv);return e.receiveShadow=!0,vt.add(e),e}function Zv(n,e,t){let i=Math.floor(n/Ei),s=Math.floor(e/Ei);for(let[o,a]of gd){let[c,l]=o.split(",").map(Number);(Math.abs(c-i)>ma+1||Math.abs(l-s)>ma+1)&&(a.visible=!1,zw.push(a),gd.delete(o))}cl.length=0;for(let o=-ma;o<=ma;o++)for(let a=-ma;a<=ma;a++){let c=i+a+","+(s+o);gd.has(c)||cl.push([i+a,s+o,a*a+o*o])}cl.sort((o,a)=>o[2]-a[2]);let r=t?999:1;for(;r-- >0&&cl.length;){let[o,a]=cl.shift(),c=zw.pop()||iO();nO(c,o,a),gd.set(o+","+a,c)}}function Lt(n,e){let t=n.attributes.position,i=n.attributes.normal,s=new Float32Array(t.count*3);for(let r=0;r<t.count;r++){let o=e(t.getX(r),t.getY(r),t.getZ(r),i?i.getY(r):1);s[r*3]=o[0],s[r*3+1]=o[1],s[r*3+2]=o[2]}return n.setAttribute("color",new ct(s,3)),n}function Ri(n){let e=0;for(let l of n)e+=l.attributes.position.count;let t=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*2),o=[],a=0;for(let l of n){l.index||(l=(()=>{let u=[];for(let d=0;d<l.attributes.position.count;d++)u.push(d);return l.setIndex(u),l})());let h=l.attributes.position.count;t.set(l.attributes.position.array,a*3),i.set(l.attributes.normal.array,a*3),s.set(l.attributes.color.array,a*3),l.attributes.uv&&r.set(l.attributes.uv.array,a*2);for(let u of l.index.array)o.push(u+a);a+=h}let c=new bt;return c.setAttribute("position",new ct(t,3)),c.setAttribute("normal",new ct(i,3)),c.setAttribute("color",new ct(s,3)),c.setAttribute("uv",new ct(r,2)),c.setIndex(o),c.computeBoundingSphere(),c}var sr=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],kd=n=>n<0?0:n>1?1:n;function pl(n,e,t,i){let s=new On(n,e,t),r=s.attributes.position,o=new D;for(let a=0;a<r.count;a++){o.fromBufferAttribute(r,a).normalize();let c=Tt(o.x*3+7,o.y*3+o.z*1.3)+Tt(o.z*4-2,o.x*4+o.y*2)+Tt(o.y*9,o.z*9+o.x*3)*.5;o.multiplyScalar(n*(1+i*(c/2.5-.5))),r.setXYZ(a,o.x,o.y,o.z)}return s.computeVertexNormals(),s}var yn=[.86,.89,.96];function Td(n,e,t,i){let s=n*97,r=()=>Be(s++,811),o=[],a=i.map((m,_)=>m*[2.6,2.3,2.1][_]),c=new fn(.03,.24,e*.97,7,4);c.translate(0,e*.47-.5,0),o.push(Lt(c,()=>[.05,.028,.016]));let l=new nc(t*.5,e*.86,9,1,!0);l.translate(0,e*.53,0),o.push(Lt(l,()=>i.map(m=>m*.55)));let h=4,u=6,d=Math.round(e*1.75);for(let m=0;m<d;m++){let _=m/(d-1),g=.75+(e-1.25)*Math.pow(_,.93),f=(t*Math.pow(1-_,.82)+.2)*(.9+r()*.2),E=Math.max(4,Math.round(11-_*6.5)),x=m*2.4+r();for(let v=0;v<E;v++){let I=x+v/E*Math.PI*2+(r()-.5)*.35,M=f*(.8+r()*.32),P=Math.cos(I),A=Math.sin(I),S=M*(.3+r()*.16),y=.55+r()*.45,C=Math.min(.62,M*.36)+.05,O=[],F=[],B=[];for(let V=0;V<=h;V++){let j=V/h,W=j*M,ce=g+.12*Math.sin(j*2.2)-S*Math.pow(j,1.7),fe=C*(V===h?.1:Math.pow(Math.sin(Math.PI*Math.min(.97,.2+j*.72)),.8))*(V%2?1.14:.9),ve=fe*.5;for(let Ue=0;Ue<u;Ue++){let rt=Ue/u*Math.PI*2,Y=Math.cos(rt)*fe,ne=Math.sin(rt),Se=ne>.3,ae=Se?ve*(.55+y*.75):ne<-.3?-ve*.55:-ve*.3;O.push(P*W-A*Y,ce+ae,A*W+P*Y);let Pe=Se?sr(a,yn,kd(y*1.7-j*j*1.25+(r()-.5)*.3)):ne<-.3?i.map(Oe=>Oe*.7):sr(a,yn,r()*.07);if(F.push(Pe[0],Pe[1],Pe[2]),V<h){let Oe=V*u+Ue,Le=V*u+(Ue+1)%u;B.push(Oe,Oe+u,Le,Le,Oe+u,Le+u)}}}let q=new bt;q.setAttribute("position",new lt(O,3)),q.setAttribute("color",new lt(F,3)),q.setIndex(B),q.computeVertexNormals(),o.push(q)}}let p=new On(.13,8,6);return p.scale(1,1.9,1),p.translate(0,e-.25,0),o.push(Lt(p,()=>yn)),Ri(o)}var xl=new Kn({vertexColors:!0,roughness:.92}),Eb={uTime:{value:0}},Sb={value:new It(0,0,11,1)};function sO(n){n.uniforms.uFoc=Sb,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying float vNear;`).replace("#include <project_vertex>",`#include <project_vertex>
vNear=-mvPosition.z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vNear;uniform vec4 uFoc;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float keep=min(smoothstep(3.5,9.5,vNear),max(smoothstep(uFoc.z-1.5,uFoc.z,vNear),.12+.88*smoothstep(.13,.24,length(gl_FragCoord.xy-uFoc.xy)/uFoc.w)));
if(keep<.999&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>=keep)discard;`)}xl.onBeforeCompile=n=>{n.uniforms.uTime=Eb.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;
float sw=sin(uTime*1.1+ph)*.6+sin(uTime*2.3+ph*1.7)*.3;
transformed.x+=sw*.0025*transformed.y*transformed.y;transformed.z+=sw*.0015*transformed.y*transformed.y;
#endif`),sO(n)};xl.customProgramCacheKey=()=>"tree-v4";var wb=700;function Vw(n,e){let t=n,i=()=>Be(t++,4711),s=[],r=new D(0,1,0),o=new dn,a=new fn(.07,.2,7,12,60,!0);a.translate(0,3.2,0);{let l=a.attributes.position;for(let h=0;h<l.count;h++){let u=l.getY(h);l.setX(h,l.getX(h)+Math.sin(u*.55)*.16)}a.computeVertexNormals()}s.push(Lt(a,(l,h,u)=>{let d=Math.atan2(u,l);return Tt(d*1.4+9,h*7)>.72||Tt(d*.9,h*2.3+40)>.84?[.035,.03,.03]:sr([.62,.6,.58],yn,Tt(l*4,h*2))}));let c=(l,h,u,d,p)=>{let m=new fn(d*.45,d,u,p>1?3:5,1,!0);if(m.translate(0,u/2,0),m.applyQuaternion(o.setFromUnitVectors(r,h)),m.translate(l.x,l.y,l.z),s.push(Lt(m,(g,f,E,x)=>p===0?sr([.16,.13,.12],yn,kd(x*1.6+.35)):sr([.5,.56,.68],yn,kd(x+.6)))),e&&p===1&&i()<.55)for(let g=0;g<4;g++){let f=new On(.085,6,5);f.translate(l.x+h.x*u+(i()-.5)*.2,l.y+h.y*u-i()*.2,l.z+h.z*u+(i()-.5)*.2),s.push(Lt(f,(E,x,v,I)=>I>.75?yn:[.62,.02,.02]))}if(p>=2)return;let _=p?4:5;for(let g=0;g<_;g++){let f=.35+.65*(g+1)/_,E=l.clone().addScaledVector(h,u*f),x=h.clone().add(new D(i()-.5,(i()-.5)*.7+.1,i()-.5).multiplyScalar(1.7)).normalize();c(E,x,u*(.42+i()*.2),d*.55,p+1)}};for(let l=0;l<11;l++){let h=2.5+l*.4,u=l*2.4+i(),d=1-l/15;c(new D(Math.sin(h*.55)*.16,h,0),new D(Math.cos(u),.75+i()*.5,Math.sin(u)).normalize(),1.9*d+.3,.05*d+.012,0)}return Ri(s)}var bb=[Td(1,7.4,2.25,[.014,.062,.04]),Td(2,5.6,2.1,[.02,.07,.04]),Td(3,8.8,2.35,[.01,.052,.042]),Vw(7),Vw(91,!0)],Hw=bb.map(n=>{let e=new Yn(n,xl,wb);return e.castShadow=e.receiveShadow=!0,vt.add(e),e}),rO=(()=>{let n=new Ah(1,3),e=n.attributes.position,t=new D;for(let i=0;i<e.count;i++){t.fromBufferAttribute(e,i);let s=Tt(t.x*1.7+3,t.z*1.7+t.y)+Tt(t.y*3.1,t.x*3.1-t.z)*.5;t.multiplyScalar(.75+s*.35),t.y=t.y*.62,e.setXYZ(i,t.x,t.y,t.z)}return n.computeVertexNormals(),Lt(n,(i,s,r,o)=>sr([.035,.035,.04],yn,kd((o-.45)*4+(Tt(i*3,r*3)-.5)))),n})(),Mb=200,Qr=new Yn(rO,new Kn({vertexColors:!0,roughness:.95,flatShading:!0}),Mb);Qr.castShadow=Qr.receiveShadow=!0;vt.add(Qr);var oO=(()=>{let n=[],e=new yt,t=(r,o,a,c,l,h,u)=>{(h||u)&&(e.makeRotationFromEuler(new qn(h||0,0,u||0)),r.applyMatrix4(e)),r.translate(a,c,l),n.push(Lt(r,()=>o))};t(pl(.95,40,28,.07),yn,0,.78,0),t(pl(.68,36,24,.07),yn,0,2.02,0),t(pl(.48,32,22,.07),yn,0,2.94,0);let i=[.008,.008,.01];t(new On(.065,8,6),i,-.16,3.04,.43),t(new On(.065,8,6),i,.16,3.04,.43);for(let r=0;r<5;r++){let o=(r-2)*.17;t(new On(.04,6,4),i,Math.sin(o)*.4,2.76-Math.abs(o)*.25+.05,Math.cos(o)*.4+.02)}for(let r=0;r<3;r++)t(new On(.06,8,6),i,0,2.3-r*.3,.66-r*.01);t(new nc(.075,.55,10),[.75,.16,.02],0,2.93,.68,Math.PI/2),t(new ac(.5,.13,10,24),[.42,.015,.02],0,2.52,0,Math.PI/2),t(new pi(.22,.7,.09),[.42,.015,.02],.3,2.2,.44,0,.18);let s=new fn(.32,.34,.42,16);t(s,[.01,.01,.012],0,3.52,0),t(new fn(.5,.5,.05,20),[.01,.01,.012],0,3.32,0),t(new fn(.33,.35,.08,16),[.42,.015,.02],0,3.38,0);for(let r of[-1,1])t(new fn(.03,.05,1.4,5),[.05,.03,.016],r*1.08,2.35,0,0,r*-1);return Ri(n)})(),Tb=16,aO=new Me().setRGB(1.6,.98,.3),cO=new Me(1,1,1),Wi=new Yn(oO,new Kn({vertexColors:!0,roughness:.86,normalMap:Kv,normalScale:new ee(.6,.6)}),Tb);Wi.castShadow=Wi.receiveShadow=!0;vt.add(Wi);var Ab=(()=>{let n=[],e=[],t=[.09,.045,.022],i=[.03,.016,.01],s=[.06,.06,.065],r=(h,u,d,p,m,_,g,f)=>{let E=new pi(h,u,d,1,f||1,1);return E.translate(p,m,_),n.push(Lt(E,g)),E};r(5.2,2.6,4.2,0,1.3,0,(h,u)=>{let d=u*3.1%1;return sr(t,i,d<.18?.7:0)},16),r(5.6,2.4,4.6,0,-1.15,0,()=>s);let o=.62,a=1.75,c=2.6+a*Math.sin(o)+.15;for(let h of[1,-1]){let u=new pi(6.2,.42,3.6);u.rotateX(h*o),u.translate(0,c-a*Math.sin(o),h*a*Math.cos(o)),u.computeVertexNormals(),n.push(Lt(u,(d,p,m,_)=>_>.3?yn:i))}for(let h of[-2.6,2.6]){let u=new bt;u.setAttribute("position",new lt([h,2.6,-2.1,h,2.6,2.1,h,c-.05,0],3)),u.setIndex(h>0?[0,2,1]:[0,1,2]),u.computeVertexNormals(),n.push(Lt(u,()=>t))}r(.7,2,.7,1.6,3.7,-.9,(h,u,d,p)=>p>.5?yn:s),r(1,1.8,.1,0,.9,2.12,()=>i);let l=(h,u,d,p,m,_)=>{let g=new Ls(h,u);_&&g.rotateY(_),g.translate(d,p,m),e.push(Lt(g,()=>[1,1,1]))};return l(.85,.75,-1.6,1.45,2.13),l(.85,.75,1.6,1.45,2.13),l(.9,.75,2.63,1.45,0,Math.PI/2),l(.9,.75,-2.63,1.45,0,-Math.PI/2),{body:Ri(n),win:Ri(e)}})(),vs=14,Aa=new Yn(Ab.body,new Kn({vertexColors:!0,roughness:.9}),vs);Aa.castShadow=Aa.receiveShadow=!0;vt.add(Aa);var Cb=new Xn({color:0}),Ad=new Yn(Ab.win,Cb,vs);vt.add(Ad);var Qv=new Ls(11,9);Qv.rotateX(-Math.PI/2);var Ib=new Xn({map:qv,color:16752720,transparent:!0,opacity:0,blending:rs,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Cd=new Yn(Qv,Ib,vs);vt.add(Cd);var lO=new Me().setRGB(7,3.4,1.1),hO=new Me().setRGB(.02,.025,.035),uO=(()=>{let n=new fn(.045,.055,3.6,8);n.translate(0,1.2,0);let e=new On(.085,10,8);e.translate(0,3.03,0);let t=new pi(1.25,.72,.035,14,1,1),i=t.attributes.position;for(let s=0;s<i.count;s++){let r=(i.getX(s)+.625)/1.25;i.setXYZ(s,r*1.25+.04,2.6+i.getY(s)*(1-r*.92),i.getZ(s)+Math.sin(r*6)*.11*r)}return t.computeVertexNormals(),Ri([Lt(n,()=>[.55,.56,.6]),Lt(e,()=>[.9,.55,.1]),Lt(t,()=>[.78,.05,.035])])})(),dO=24,Rb=dO*4,Zr=new Yn(uO,xl,Rb);Zr.castShadow=!0;vt.add(Zr);var bv=[1,.62,.24],Pb=[1,.1,.06],ey=[1,.74,.2];var ty=new Xn({vertexColors:!0}),Mv=new Kn({vertexColors:!0,roughness:.8}),Fd=(n,e,t,i,s,r)=>{let o=new On(n,r||7,r?r-2:5);return o.translate(e,t,i),Lt(o,()=>s)};function Nb(n,e,t,i,s){let r=[];for(let o=0;o<t;o++){let a=o/(t-1)*.93,c=.95+(n-1.25)*Math.pow(a,.93),l=(e*Math.pow(1-a,.82)+.2)*.97,h=Math.sqrt(a)*i*Math.PI*2,u=Be(o,77);r.push(Fd(s,Math.cos(h)*l,c-l*.2,Math.sin(h)*l,u<.66?bv:u<.84?Pb:ey))}return r}function ny(n,e){let t=new ic;for(let s=0;s<10;s++){let r=s/10*Math.PI*2+Math.PI/2,o=s%2?n*.44:n;t[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o)}let i=new Th(t,{depth:e,bevelEnabled:!0,bevelSize:n*.08,bevelThickness:e*.8,bevelSegments:2});return i.translate(0,0,-e/2),i}function Tv(n,e,t,i){let s=[],r=(o,a,c,l,h,u,d)=>{let p=new pi(o,a,c);p.translate(l,h,u),s.push(Lt(p,(m,_,g,f)=>d===n&&f>.9?sr(n,yn,.25):d))};r(t,i,t,0,i/2,0,n),r(t*1.08,i*.2,t*1.08,0,i*.96,0,n),r(t*.17,i*1.09,t*1.1,0,i*.55,0,e),r(t*1.1,i*1.09,t*.17,0,i*.55,0,e);for(let o of[-1,1]){let a=new ac(t*.17,t*.055,7,14);a.scale(1.25,.85,1.5),a.rotateZ(o*.5),a.translate(o*t*.2,i*1.18,0),s.push(Lt(a,()=>e))}return s.push(Fd(t*.08,0,i*1.12,0,e,8)),s}var Zs=[.5,.018,.022],Id=[.02,.12,.06],fl=[.8,.74,.62],iv=[.72,.42,.08],fO=(n,e,t,i)=>{for(let s of n)s.rotateY(i),s.translate(e,0,t);return n},Bd=6,zd=11.5,sv=(()=>{let e=[Td(5,13,4.1,[.012,.058,.038])],t=Nb(13,4.1,150,8,.1);for(let a=0;a<34;a++){let c=Be(a,5)*.82,l=.8+(13-1.25)*Math.pow(c,.93),h=(4.1*Math.pow(1-c,.82)+.2)*.9,u=a*2.4;e.push(Fd(.19,Math.cos(u)*h,l-h*.27,Math.sin(u)*h,a%2?Zs:iv,10))}{let a=ny(.75,.16);a.translate(0,13+.45,0),t.push(Lt(a,()=>ey))}let i=[.018,.02,.026];for(let a=0;a<Bd;a++){let c=a/Bd*Math.PI*2,l=Math.sin(c)*zd,h=Math.cos(c)*zd,u=(g,f,E,x,v,I)=>{let M=new fn(g,f,E,I||8);M.translate(l,x,h),e.push(Lt(M,v||(()=>i)))};u(.05,.08,4.2,1.9),u(.14,.2,.5,.15),u(.24,.16,.08,4.02),u(.05,.3,.24,4.72,(g,f,E,x)=>x>.2?yn:i),u(.025,.025,.6,4.32,null,5);{let g=new fn(.19,.14,.5,6);g.translate(l,4.32,h),t.push(Lt(g,()=>bv))}let d=17,p=0,m=0,_=0;for(let g=0;g<=d;g++){let f=g/d,E=1-f*.86,x=l*E,v=h*E,I=4.7+f*4.6-Math.sin(f*Math.PI)*1.35;if(g){let M=new D(x-p,I-m,v-_),P=M.length(),A=new fn(.012,.012,P,3,1,!0);A.applyQuaternion(new dn().setFromUnitVectors(new D(0,1,0),M.normalize())),A.translate((x+p)/2,(I+m)/2,(v+_)/2),e.push(Lt(A,()=>i))}g&&g<d&&t.push(Fd(.075,x,I-.09,v,g%4===2?Pb:bv)),p=x,m=I,_=v}}[[Zs,fl,1.1,.8,3.4,.4],[Id,iv,.8,.9,3.7,1.1],[fl,Zs,.7,.5,3.2,1.75],[Id,Zs,1.2,.7,3.6,2.9],[Zs,iv,.75,.95,3.3,3.6],[fl,Id,1,.6,3.6,4.7],[Zs,fl,.7,.55,3.4,5.5]].forEach(a=>e.push(...fO(Tv(a[0],a[1],a[2],a[3]),Math.sin(a[5])*a[4],Math.cos(a[5])*a[4],a[5]*2.3)));let s=new is,r=new wt(Ri(e),Mv),o=new wt(Ri(t),ty);return r.castShadow=r.receiveShadow=!0,s.add(r,o),s.visible=!1,vt.add(s),s})(),vl=(n,e,t,i)=>{let s=new Yn(n,e,t);return s.count=0,s.castShadow=s.receiveShadow=!!i,vt.add(s),s},Av=6,Gw=[vl(Ri(Tv(Zs,fl,1.25,1)),Mv,Av,!0),vl(Ri(Tv(Id,Zs,1.25,1)),Mv,Av,!0)],_d=vl(Ri(Nb(7.4,2.25,70,6,.075).concat([(()=>{let n=ny(.42,.1);return n.translate(0,7.55,0),Lt(n,()=>ey)})()])),ty,8),pO=ny(.75,.2),Rd=vl(pO,new Kn({color:16767370,emissive:16758336,emissiveIntensity:3.4,roughness:.3}),4),Pd=vl(Qv,new Xn({map:qv,color:16760928,transparent:!0,opacity:.32,blending:rs,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),4);Rd.frustumCulled=Pd.frustumCulled=!1;var no=null,Ca=[],si=new wt(new bt,new Pt({transparent:!0,depthWrite:!1,blending:rs,side:Dn,uniforms:{k:{value:0}},vertexShader:"attribute vec2 q;varying vec2 v;void main(){v=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 v;void main(){float w=1.-abs(v.y);gl_FragColor=vec4(vec3(1.6,1.75,2.2)*k*pow(v.x,2.2)*w*w,1.);}"}));si.geometry.setAttribute("position",new ct(new Float32Array(12),3));si.geometry.setAttribute("q",new ct(new Float32Array([0,-1,0,1,1,-1,1,1]),2));si.geometry.setIndex([0,1,2,2,1,3]);si.frustumCulled=si.visible=!1;vt.add(si);var ll=new D,hl=new D,gs=new D,rv=new D,vd=new D,ps=-1,ov=9,Ww=new Set,qw=(n,e,t,i)=>{let s=oi+e;return n.set(dt.position.x-Math.sin(s)*Math.cos(t)*i,dt.position.y+Math.sin(t)*i,dt.position.z-Math.cos(s)*Math.cos(t)*i)};function mO(n){if(ps<0){if(et.night<.5||!xn){si.visible=!1;return}ov-=n;let s=Ca.find(r=>!Ww.has(r.key));if(!s&&ov>0)return;if(ov=14+Math.random()*26,ps=0,s)Ww.add(s.key),hl.set(s.x,s.y,s.z),ll.set(s.x+150,s.y+170,s.z-90);else{let r=Math.random()<.5?-1:1,o=(Math.random()-.5)*.5;qw(ll,o-r*.3,.27,700),qw(hl,o+r*.25,.11,700)}}if(ps+=n*1.1,ps>1.25){ps=-1,si.visible=!1;return}let e=Math.min(1,ps),t=Math.max(0,ps-.25);gs.lerpVectors(ll,hl,e),rv.lerpVectors(ll,hl,t),vd.subVectors(gs,dt.position).cross(hl.clone().sub(ll)).normalize().multiplyScalar(gs.distanceTo(dt.position)*.0022);let i=si.geometry.attributes.position.array;[[rv,-1],[rv,1],[gs,-1],[gs,1]].forEach((s,r)=>{i[r*3]=s[0].x+vd.x*s[1],i[r*3+1]=s[0].y+vd.y*s[1],i[r*3+2]=s[0].z+vd.z*s[1]}),si.geometry.attributes.position.needsUpdate=!0,si.material.uniforms.k.value=Math.min(1,ps*5)*Math.min(1,(1.25-ps)*4),si.visible=!0}var jr=(()=>{let n=document.createElement("canvas");n.width=1024,n.height=176;let e=n.getContext("2d");e.fillStyle=e.strokeStyle="#fff",e.lineCap=e.lineJoin="round";let t=(o,a)=>{e.lineWidth=o,e.beginPath(),a.forEach((c,l)=>e[l?"lineTo":"moveTo"](c[0],c[1])),e.stroke()},i=(o,a,c)=>{e.save(),e.translate(o,a),e.rotate(-.06),e.beginPath(),e.moveTo(-34,-8),e.bezierCurveTo(-30,-22,14,-20,26,-24),e.bezierCurveTo(34,-30,38,-42,44,-50),e.bezierCurveTo(50,-56,58,-50,68,-44),e.bezierCurveTo(70,-38,58,-38,53,-36),e.bezierCurveTo(48,-24,42,-8,28,0),e.bezierCurveTo(8,6,-16,0,-30,4),e.closePath(),e.fill(),t(3,[[-34,-9],[-41,-14]]),t(2.6,[[46,-51],[40,-66],[44,-80]]),t(2.2,[[41,-65],[32,-73]]),t(2.2,[[49,-52],[51,-68],[59,-79]]),t(2,[[51,-67],[60,-68]]),t(3,[[44,-49],[38,-53]]);let l=c?1:-1;t(4.6,[[24,-3],[42+l*4,8],[58+l*3,4]]),t(4,[[20,0],[34-l*3,16],[46,24]]),t(4.6,[[-28,0],[-42-l*4,12],[-58,16]]),t(4,[[-24,2],[-30+l*4,18],[-44,28]]),e.restore()};[[470,112,0],[610,98,1],[750,84,0],[890,70,1]].forEach(o=>i(o[0],o[1],o[2])),t(1.8,[[236,104],[420,106],[500,92],[640,78],[780,64],[916,50]]),e.beginPath(),e.moveTo(74,66),e.bezierCurveTo(60,60,58,78,72,84),e.bezierCurveTo(74,116,96,132,130,132),e.lineTo(196,132),e.bezierCurveTo(226,130,240,112,236,84),e.bezierCurveTo(222,84,214,104,190,104),e.lineTo(150,102),e.bezierCurveTo(120,100,104,90,98,62),e.closePath(),e.fill(),t(5,[[70,150],[214,150],[246,144],[258,128],[250,118]]),t(4,[[110,130],[104,150]]),t(4,[[188,130],[192,150]]),e.beginPath(),e.ellipse(122,66,28,32,-.2,0,7),e.fill(),e.beginPath(),e.ellipse(172,82,21,26,0,0,7),e.fill(),e.beginPath(),e.arc(176,48,11,0,7),e.fill(),e.beginPath(),e.moveTo(165,43),e.bezierCurveTo(166,24,176,20,156,22),e.bezierCurveTo(176,12,186,26,188,42),e.closePath(),e.fill(),t(6,[[180,74],[204,80],[232,78]]);let s=new br(n);s.anisotropy=4;let r=new wt(new Ls(1,176/1024),new Xn({map:s,transparent:!0,depthWrite:!1,fog:!1,side:Dn}));return r.visible=!1,r.frustumCulled=!1,vt.add(r),r})(),Cv=!1,xi=-1,Iv=1,Xw=-1,Db=0,Nd=0,av=new D;function gO(){xi=0,Cv=!1,Db=oi,Iv=Math.random()<.5?-1:1,Nd=0}function _O(n){if(xi<0){xn&&et.night>.8&&ai>.5&&ai<.6&&Xw!==to&&(Xw=to,Be(to,77)<.5&&gO());return}if(xi+=n/17,xi>=1){xi=-1,jr.visible=!1;return}let e=(xi-.5)*1.7*Iv,t=420,i=.135+Math.sin(xi*Math.PI)*.045+Math.sin(xi*21)*.003,s=Db-e;av.set(dt.position.x-Math.sin(s)*t,dt.position.y+Math.tan(i)*t,dt.position.z-Math.cos(s)*t),jr.position.copy(av),jr.rotation.set(0,s,0),jr.scale.set(96*Iv,96,1);let r=Math.min(1,xi*7,(1-xi)*7);if(jr.material.color.setRGB(3.4*r,2.5*r,1.35*r),jr.material.opacity=r,jr.visible=!0,Nd-=n,Nd<=0){Nd=.31;let o=.022*r;ti(3136,0,.22,o),ti(4186,.015,.16,o*.7)}Cv||(gs.copy(av).project(dt),gs.z<1&&Math.abs(gs.x)<.8&&Math.abs(gs.y)<.9&&xi>.12&&(Cv=!0,Js("santa",500,"\uC0B0\uD0C0 \uC370\uB9E4\uAC00 \uC9C0\uB098\uAC00\uC694")))}var Dd=[];function vO(n,e,t){let i=new wt(bb[n.v],xl);i.castShadow=!0,i.scale.setScalar(n.s),i.position.set(n.x,Mt(n.x,n.z)-.3,n.z),vt.add(i),Dd.push({m:i,t:0,q0:new dn().setFromAxisAngle(new D(0,1,0),n.ry),ax:new D(t,0,-e).normalize(),y:i.position.y,dx:e,dz:t,h:5*n.s,hit:!1})}var yO=new dn;function xO(n){for(let e=Dd.length-1;e>=0;e--){let t=Dd[e];t.t+=n;let i=Math.min(1.5,.35*t.t+2.6*t.t*t.t);if(t.m.quaternion.copy(yO.setFromAxisAngle(t.ax,i)).multiply(t.q0),i>=1.5&&!t.hit){t.hit=!0;for(let s=1;s<4;s++)Cn(t.m.position.x+t.dx*t.h*s/3,t.y+.6,t.m.position.z+t.dz*t.h*s/3,22,2.6,.6)}t.t>1.6&&(t.m.position.y=t.y-(t.t-1.6)*1.6),t.t>3.4&&(vt.remove(t.m),Dd.splice(e,1))}}var Lb=new Ch(.42,0);Lb.scale(1,1.75,1);var Ia=80,io=new Yn(Lb,new Kn({color:14217983,emissive:10476799,emissiveIntensity:5,roughness:.1,metalness:.3,flatShading:!0}),Ia);io.castShadow=!0;io.frustumCulled=!1;vt.add(io);var Ob={value:1};function Zd(n){return new Pt({uniforms:Object.assign({map:{value:qv},px:Ob,col:{value:new Me(1,1,1)}},n.uniforms||{}),transparent:!0,depthWrite:!1,blending:n.add?rs:Cs,vertexShader:n.vs,fragmentShader:n.fs||"uniform sampler2D map;uniform vec3 col;varying float va;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(col,t.a*va);}"})}var EO=Jd?2600:6500,Rv={uTime:{value:0},uC:{value:new D},uBox:{value:new D(80,40,80)}},Ub=new bt;Ub.setAttribute("position",new ct(Float32Array.from({length:EO*3},Math.random),3));var iy=new wr(Ub,Zd({uniforms:Rv,vs:`uniform float uTime,px;uniform vec3 uC,uBox;varying float va;
void main(){vec3 s=position;vec3 p=s*uBox;float sp=.9+fract(s.x*13.7)*1.3;
p.y-=uTime*sp;p.x+=uTime*.6+sin(uTime*.7+s.z*40.)*.9;p.z+=cos(uTime*.5+s.x*30.)*.7;
p=mod(p-uC+uBox*.5,uBox)+uC-uBox*.5;
vec4 mv=modelViewMatrix*vec4(p,1.);float d=-mv.z;
gl_PointSize=min((.05+fract(s.z*9.1)*.08)*px/d,48.);
va=smoothstep(.3,2.5,d)*(1.-smoothstep(32.,44.,d))*(.6+.4*fract(s.y*7.7));
gl_Position=projectionMatrix*mv;}`}));iy.frustumCulled=!1;vt.add(iy);var eo=new bt;eo.setAttribute("position",new ct(new Float32Array(Ia*3),3));eo.setAttribute("a",new ct(new Float32Array(Ia),1));var Qd=new wr(eo,Zd({add:!0,vs:"attribute float a;uniform float px;varying float va;void main(){va=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=2.6*px/-mv.z;gl_Position=projectionMatrix*mv;}"}));Qd.material.uniforms.col.value.setRGB(.5,.9,1.6);Qd.frustumCulled=!1;vt.add(Qd);var cv=36,ml={uTime:{value:0},uO:{value:Array.from({length:vs},()=>new It)}},kb=new bt;{let n=new Float32Array(vs*cv*3);for(let e=0;e<vs*cv;e++)n[e*3]=Math.floor(e/cv),n[e*3+1]=Math.random(),n[e*3+2]=Math.random();kb.setAttribute("position",new ct(n,3))}var sy=new wr(kb,Zd({uniforms:ml,vs:`uniform float uTime,px;uniform vec4 uO[${vs}];varying float va;
void main(){vec4 o=uO[int(position.x+.5)];float ph=fract(uTime*.09+position.y);
vec3 p=o.xyz+vec3(ph*ph*4.+sin(uTime*.6+position.z*20.)*.35*ph,ph*9.,sin(position.z*50.)*.4*ph);
vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(.7+ph*3.2)*px/-mv.z;
va=o.w*(1.-ph)*smoothstep(0.,.08,ph)*.32;gl_Position=projectionMatrix*mv;}`}));sy.frustumCulled=!1;vt.add(sy);var oo=600,Ci=new bt;Ci.setAttribute("position",new ct(new Float32Array(oo*3),3));Ci.setAttribute("a",new ct(new Float32Array(oo),1));Ci.setAttribute("s",new ct(new Float32Array(oo),1));var ry=new wr(Ci,Zd({vs:"attribute float a;attribute float s;uniform float px;varying float va;void main(){va=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(s*px/-mv.z,90.);gl_Position=projectionMatrix*mv;}"}));ry.frustumCulled=!1;vt.add(ry);var ms=new Float32Array(oo*3),Ld=new Float32Array(oo),Yw=0,Pv=0;function Cn(n,e,t,i,s,r){let o=Ci.attributes.position.array,a=Ci.attributes.s.array;for(let c=0;c<i;c++){let l=Yw=(Yw+1)%oo;o[l*3]=n+(Math.random()-.5),o[l*3+1]=e+Math.random()*.6,o[l*3+2]=t+(Math.random()-.5);let h=Math.random()*6.283,u=Math.random();ms[l*3]=Math.cos(h)*s*u,ms[l*3+1]=s*(.35+Math.random()*.9),ms[l*3+2]=Math.sin(h)*s*u,Ld[l]=.7+Math.random()*.5,a[l]=r*(.5+Math.random())}Pv=2.5,Ci.attributes.s.needsUpdate=!0}var SO=1,Xi=new wt(pl(SO,128,96,.085),yb);Xi.castShadow=Xi.receiveShadow=!0;vt.add(Xi);var _a=15,Si=[],tr=[],cn=new Set,$w="",so=!0,ul=new qt,Fb=(n,e)=>Be(n*3+101,e*5-7)<.006&&n*n+e*e>16&&cr((n+.5)*An,(e+.5)*An)<.3&&Ua((n+.5)*An,(e+.5)*An)<.15&&Hv((n+.5)*An,(e+.5)*An)>60&&!fb((n+.5)*An,(e+.5)*An,3);function wO(n,e){for(let t=-2;t<=2;t++)for(let i=-2;i<=2;i++)if(Fb(n+t,e+i))return!0;return!1}function jt(n,e,t,i,s,r,o,a,c){ul.position.set(t,i,s),ul.rotation.set(a||0,r,c||0),ul.scale.setScalar(o),ul.updateMatrix(),n.setMatrixAt(e,ul.matrix)}function oy(n,e){let t=Math.floor(n/An),i=Math.floor(e/An),s=t+","+i;if(s===$w&&!so)return;$w=s,so=!1;let r=[0,0,0,0,0],o=0,a=0,c=0,l=0,h=0;Si.length=0,tr.length=0,Ca.length=0;let u=[0,0],d=0;no=null;for(let[_,g]of[[0,0],[-1,0],[1,0],[0,-1],[0,1]]){let f=Vv(n+_*130,e+g*130);if(!(!f||Math.hypot(f.x-n,f.z-e)>170)){no=f,sv.position.set(f.x,f.y-.1,f.z),sv.rotation.y=f.a,Si.push({x:f.x,z:f.z,r:2.6,h:99,kind:"xmas"});for(let E=0;E<Bd;E++){let x=f.a+E/Bd*Math.PI*2;Si.push({x:f.x+Math.sin(x)*zd,z:f.z+Math.cos(x)*zd,r:.2,h:99,kind:"post"})}for(let E=0;E<5;E++){let x=f.a+(E+.5)/6*Math.PI*2,v=f.x+Math.sin(x)*20,I=f.z+Math.cos(x)*20,M=f.y-.1,P=x+Math.PI,A=Math.cos(P),S=Math.sin(P);jt(Aa,h,v,M,I,P,1),jt(Ad,h,v,M,I,P,1),jt(Cd,h,v+S*1.5,M+.12,I+A*1.5,P,1),ml.uO.value[h].set(v+1.6*A-.9*S,M+4.7,I-1.6*S-.9*A,1),Si.push({x:v,z:I,r:3.3,h:99,kind:"cabin"}),h++}break}}sv.visible=!!no;{let _=jd(n,e);if(_&&Math.hypot(_.x-n,_.z-e)<150){jt(Zr,o++,_.x,Mt(_.x,_.z),_.z,0,1.7);for(let g=0;g<6;g++){let f=_.key+"c"+g,E=_.x+Math.sin(g*1.047)*6,x=_.z+Math.cos(g*1.047)*6;cn.has(f)||tr.push({key:f,x:E,z:x,y:Mt(E,x)+1.5,i:l++})}}}let p=Math.floor(n/ar),m=Math.floor(e/ar);for(let _=-2;_<=2;_++)for(let g=-2;g<=2;g++){let f=Gv(p+_,m+g);if(!f||o>Rb-4)continue;let E=(x,v)=>[f.x+f.s*x+f.c*v,f.z+f.c*x-f.s*v];{for(let x of[-wd+1,-.4])for(let v of[-1,1]){let I=E(x,v*4.7);jt(Zr,o++,I[0],Mt(I[0],I[1]),I[1],f.a+(v>0?0:Math.PI),1)}[[5,1.9],[9.5,2.1],[14,.9]].forEach(([x,v],I)=>{let M=f.key+"c"+I,P=E(x,0);!cn.has(M)&&l<Ia&&tr.push({key:M,x:P[0],z:P[1],y:Math.max(Mt(f.x,f.z)+v+.9,Mt(P[0],P[1])+1.6),i:l++})})}}for(let _=-_a;_<=_a;_++)for(let g=-_a;g<=_a;g++){if(g*g+_*_>_a*_a)continue;let f=t+g,E=i+_,x=Be(f,E),v=f+","+E,I=(f+.15+.7*Be(f+11,E-7))*An,M=(E+.15+.7*Be(f-5,E+19))*An;if(I*I+M*M<170)continue;if(Fb(f,E)){if(h>=vs)continue;let B=(f+.5)*An,q=(E+.5)*An,V=Mt(B,q)-.1,j=(Be(f,E+3)-.5)*.8;jt(Aa,h,B,V,q,j,1),jt(Ad,h,B,V,q,j,1),jt(Cd,h,B,V+.12,q+1.5,j,1);let W=Math.cos(j),ce=Math.sin(j);ml.uO.value[h].set(B+1.6*W-.9*ce,V+4.7,q-1.6*ce-.9*W,1),Si.push({x:B,z:q,r:3.3,h:99,kind:"cabin"}),h++;continue}if(Hv(I,M)<31||wO(f,E)||fb(I,M,0))continue;let P=cr(I,M),A=Be(f*13+5,E*7-3);if(A<.0013&&P<.5){let B=A<65e-5?0:1;if(u[B]>=Av||cn.has(v))continue;jt(Gw[B],u[B]++,I,Mt(I,M)-.08,M,Be(f,E-9)*6.3,1),Si.push({x:I,z:M,r:.7,h:1.3,kind:"gift",key:v});continue}if(A>.9993&&P<.5){Ca.length<4&&!cn.has(v)&&Ca.push({key:v,x:I,z:M,y:Mt(I,M)+1.5});continue}if(P>.9){if(P<zv||cn.has(v))continue;x>.955&&l<Ia&&tr.push({key:v,x:I,z:M,y:Mt(I,M)+1.45,i:l++});continue}let S=XL(I,M),y=S>.62,C=S<.33,O=Ua(I,M),F=.05+.45*Tt(f*.12+50,E*.12-20);if(db(I,M)>.4?F*=.3:y&&(F=Math.max(.2,F*.85)),F*=1-Ii(.25,.7,O)*.96,x<F){let B=y&&Be(f-8,E-1)<.88?3:C&&Be(f-8,E-1)<.5?4:Math.floor(Be(f-3,E+5)*3),q=.7+Be(f+9,E+2)*.9;if(r[B]>=wb||cn.has(v))continue;jt(Hw[B],r[B]++,I,Mt(I,M)-.3,M,Be(f+1,E)*6.3,q,(Be(f,E+1)-.5)*.06,(Be(f+2,E)-.5)*.06);let V=B===0&&d<8&&Be(f+77,E-31)<.012;V&&jt(_d,d++,I,Mt(I,M)-.3,M,Be(f+1,E)*6.3,q,(Be(f,E+1)-.5)*.06,(Be(f+2,E)-.5)*.06),Si.push({lit:V,x:I,z:M,r:(B>=3?.4:.9)*q,h:99,kind:"tree",key:v,v:B,s:q,ry:Be(f+1,E)*6.3})}else if(x<F+.035){if(a>=Mb)continue;let B=.6+Be(f+7,E+7)*1.1;jt(Qr,a++,I,Mt(I,M)-.15*B,M,Be(f,E-9)*6.3,B),Si.push({x:I,z:M,r:.8*B,h:.55*B,kind:"rock"})}else if(x>.955&&l<Ia&&!cn.has(v))tr.push({key:v,x:I,z:M,y:Mt(I,M)+1.45,i:l++});else if(x>.942&&x<=.955&&c<Tb&&!cn.has(v)){let B=Mt(I,M)-.1,q=Be(f+61,E+23),V=q<.035,j=q>.965;Wi.setColorAt(c,V?aO:cO),jt(Wi,c++,I,B,M,(Be(f+4,E)-.5)*1.2,j?2.6:.9+Be(f,E+8)*.3),Si.push({x:I,z:M,r:j?2.4:.95,h:99,kind:"snowman",key:v,gold:V,giant:j})}}Hw.forEach((_,g)=>{_.count=r[g],_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere()}),Zr.count=o,Zr.instanceMatrix.needsUpdate=!0,Zr.computeBoundingSphere(),Qr.count=a,Qr.instanceMatrix.needsUpdate=!0,Qr.computeBoundingSphere(),Wi.instanceColor&&(Wi.instanceColor.needsUpdate=!0),Gw.forEach((_,g)=>{_.count=u[g],_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere()}),_d.count=d,_d.instanceMatrix.needsUpdate=!0,_d.computeBoundingSphere(),Wi.count=c,Wi.instanceMatrix.needsUpdate=!0,Wi.computeBoundingSphere();for(let _ of[Aa,Ad,Cd])_.count=h,_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere();for(let _=h;_<vs;_++)ml.uO.value[_].w=0;io.count=l,Qd.geometry.setDrawRange(0,l)}var We=null,Ti=null,rr=null,Sa=null,or=!1;try{or=localStorage.getItem(Oa+".mute")==="1"}catch(n){}function Nv(n,e){let t=We.createBuffer(1,We.sampleRate*n,We.sampleRate),i=t.getChannelData(0),s=0;for(let r=0;r<i.length;r++)s=s*.55+(Math.random()*2-1)*.45,i[r]=s*(e&&Math.random()<.012?4:1);return t}function ay(){var n;if(We){(n=We.resume)==null||n.call(We);return}try{We=new(window.AudioContext||window.webkitAudioContext),Ti=We.createGain(),Ti.gain.value=or?0:.85,Ti.connect(We.destination);let e=We.createBufferSource();e.buffer=Nv(3,!0),e.loop=!0,Sa=We.createBiquadFilter(),Sa.type="bandpass",Sa.frequency.value=600,Sa.Q.value=.8,rr=We.createGain(),rr.gain.value=0,e.connect(Sa).connect(rr).connect(Ti),e.start();let t=We.createBufferSource();t.buffer=Nv(5),t.loop=!0;let i=We.createBiquadFilter();i.type="lowpass",i.frequency.value=360;let s=We.createGain();s.gain.value=.045;let r=We.createOscillator(),o=We.createGain();r.frequency.value=.06,o.gain.value=.03,r.connect(o).connect(s.gain),r.start(),t.connect(i).connect(s).connect(Ti),t.start()}catch(e){We=null}}var Kw=[[7,3],[9,1],[7,2],[4,6],[7,3],[9,1],[7,2],[4,6],[14,4],[14,2],[11,6],[12,4],[12,2],[7,6],[9,4],[9,2],[12,3],[11,1],[9,2],[7,3],[9,1],[7,2],[4,6],[9,4],[9,2],[12,3],[11,1],[9,2],[7,3],[9,1],[7,2],[4,6],[14,4],[14,2],[17,3],[14,1],[11,2],[12,6],[16,6],[12,2],[7,2],[4,2],[7,3],[5,1],[2,2],[0,12]],Jw=0,Fn=0,lv=0,va=null,bO=[[0,4,7,11,14],[-3,0,4,7,12],[5,9,12,16,19],[-5,2,7,11,14]],MO=[[-3,0,4,7,11],[-7,0,5,9,12],[0,4,7,11,16],[-8,-1,4,7,11]];function TO(){if(!We||!Qt||We.state!=="running")return;if(!va){va=We.createGain(),va.gain.value=.5,va.connect(Ti);let t=We.createDelay(1),i=We.createGain(),s=We.createBiquadFilter();t.delayTime.value=.46,i.gain.value=.42,s.type="lowpass",s.frequency.value=2200,va.connect(t),t.connect(s),s.connect(i),i.connect(t),s.connect(Ti)}Fn<We.currentTime&&(Fn=We.currentTime+.1);let n=(t,i,s,r,o)=>{let a=We.createOscillator(),c=We.createGain();a.type=o,a.frequency.value=261.63*Math.pow(2,t/12),c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(r,i+(o==="sine"&&s>3?1.4:.008)),c.gain.exponentialRampToValueAtTime(1e-4,i+s),a.connect(c),c.connect(va),a.start(i),a.stop(i+s+.05)},e=no&&Math.hypot(R.x-no.x,R.z-no.z)<65;for(e||(Jw=0);Fn<We.currentTime+.6;){if(e){let[r,o]=Kw[Jw++%Kw.length],a=o*.3;n(r+12,Fn,Math.max(1.6,a*1.3),.075,"sine"),n(r+24,Fn,.6,.016,"triangle"),o>=2&&n((r+48)%12-12,Fn,a*1.5,.035,"sine"),Fn+=a;continue}let t=ai>.3&&ai<.84?MO:bO,i=t[(lv>>4)%4],s=lv%16;if(s===0&&(n(i[0]-12,Fn,7,.1,"sine"),n(i[2]-12,Fn,7,.06,"sine"),n(i[1],Fn,7,.04,"sine")),s%2===0?Math.random()<.62:Math.random()<.16){let r=i[Math.floor(Math.random()*5)]+12;n(r,Fn,1.9,.06,"sine"),n(r+12,Fn,.7,.014,"triangle")}Fn+=.4,lv++}}setInterval(TO,200);function ti(n,e,t,i,s,r){if(!We)return;let o=We.createOscillator(),a=We.createGain(),c=We.currentTime+e;o.type=s||"sine",o.frequency.setValueAtTime(n,c),r&&o.frequency.exponentialRampToValueAtTime(r,c+t),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(i,c+.01),a.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(a).connect(Ti),o.start(c),o.stop(c+t+.05)}function ya(n,e,t){if(!We)return;let i=We.createBufferSource();i.buffer=Nv(e);let s=We.createBiquadFilter();s.type="lowpass",s.frequency.value=t||1400;let r=We.createGain(),o=We.currentTime;r.gain.setValueAtTime(n,o),r.gain.exponentialRampToValueAtTime(1e-4,o+e),i.connect(s).connect(r).connect(Ti),i.start()}var Gi={crystal(){[1568,2093,2637,3136].forEach((n,e)=>ti(n,e*.06,1.1,.09))},thud(n){ti(120,0,.35,.35*n,"sine",45),ya(.22*n,.45)},smash(){ti(90,0,.5,.35,"sine",40),ya(.5,1,1800),ti(660,.12,.6,.05),ti(990,.2,.6,.04)},bump(n){ti(150,0,.3,.4*n,"sine",55),ti(420,0,.12,.1*n,"triangle",200),ya(.4*n,.5,1600)},tree(){ti(70,0,.6,.4,"sine",35),ya(.35,.9,900)},goal(){[784,988,1175,1568].forEach((n,e)=>ti(n,e*.09,.7,.09,"triangle"))},jump(){ya(.12,.25,2400)},land(n){ti(80,0,.25,.25*n,"sine",40),ya(.18*n,.35,900)}},Vd=ge("mute");function Bb(){Vd.classList.toggle("off",or),Vd.setAttribute("aria-label",or?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30"),Ti&&(Ti.gain.value=or?0:.85)}function zb(){or=!or;try{localStorage.setItem(Oa+".mute",or?"1":"0")}catch(n){}ay(),Bb()}Vd.onclick=()=>{zb(),Vd.blur()};Bb();var qi={},Hd={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"},Ma=0;addEventListener("keydown",n=>{if(n.target.tagName!=="INPUT"){if(!Qt&&!NO()){n.code==="Escape"&&xn&&Yd();return}Hd[n.code]?(qi[Hd[n.code]]=1,n.preventDefault(),!Qt&&Lv&&!n.repeat&&Da()):n.code==="Space"?(n.preventDefault(),!Qt&&Lv?Da():Ma=.15):n.code==="Escape"||n.code==="KeyP"?Yd():n.code==="KeyM"&&zb()}});addEventListener("keyup",n=>{Hd[n.code]&&(qi[Hd[n.code]]=0)});addEventListener("blur",()=>{for(let n in qi)qi[n]=0});var Ra=ge("joy"),Vb=Ra.firstElementChild,AO=ge("jump");Jd&&(document.body.classList.add("touch"),ge("keys").textContent="\uC67C\uCABD\uC744 \uB04C\uBA74 \uAD74\uB9AC\uAE30 \xB7 \uC624\uB978\uCABD\uC744 \uB04C\uBA74 \uD654\uBA74 \uB3CC\uB9AC\uAE30");AO.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),Ma=.15});var vn=null,Bn=null,oi=0,Gd=4.6;In.domElement.addEventListener("pointerdown",n=>{if(!(!Qt||n.pointerType==="mouse"&&n.button!==0&&n.button!==2)){try{In.domElement.setPointerCapture(n.pointerId)}catch(e){}n.pointerType!=="mouse"&&!vn&&n.clientX<innerWidth*.5?(vn={id:n.pointerId,x:n.clientX,y:n.clientY,dx:0,dy:0},Ra.style.display="block",Ra.style.left=n.clientX+"px",Ra.style.top=n.clientY+"px",Vb.style.transform=""):Bn||(Bn={id:n.pointerId,x:n.clientX,y:n.clientY})}});In.domElement.addEventListener("contextmenu",n=>n.preventDefault());function cy(){vn=Bn=null,Ra.style.display="none"}addEventListener("blur",cy);addEventListener("pointermove",n=>{if(Bn&&n.pointerId===Bn.id){oi-=(n.clientX-Bn.x)*.006,Gd=Math.max(2,Math.min(13,Gd+(n.clientY-Bn.y)*.035)),Bn.x=n.clientX,Bn.y=n.clientY;return}if(!vn||n.pointerId!==vn.id)return;let e=n.clientX-vn.x,t=n.clientY-vn.y,i=Math.hypot(e,t),s=52;i>s&&(e*=s/i,t*=s/i),vn.dx=e/s,vn.dy=t/s,Vb.style.transform=`translate(${e}px,${t}px)`});var Hb=n=>{Bn&&n.pointerId===Bn.id&&(Bn=null),vn&&n.pointerId===vn.id&&(vn=null,Ra.style.display="none")};addEventListener("pointerup",Hb);addEventListener("pointercancel",Hb);var Zt=0,Wd=new D,qd=new D,hv=new D,uv=new D,Xd=3.4,Dv=1.6,CO=.0035,R={x:st.x||0,z:st.z||0,y:0,vx:0,vz:0,vy:0,ground:!0,air:0,r:Math.min(st.r||1,Xd),rt:Math.min(st.r||1,Xd),ice:0},ef=()=>({score:0,dist:0,since:0,bonus:0}),Yt=ef(),to=st.days||0,nr=()=>Math.min(5,1+Math.min(2,Yt.since/250)+Yt.bonus),dl=n=>{Yt.bonus=Math.min(2,Yt.bonus+n)};function IO(){nr()>=1.3&&Na("\uCFF5! \uBC30\uC728\uC774 \uCC98\uC74C\uC73C\uB85C \uB3CC\uC544\uAC14\uC5B4\uC694"),Yt.since=Yt.bonus=0}var dv={gift:"\uC120\uBB3C \uC0C1\uC790",gold:"\uD669\uAE08 \uB208\uC0AC\uB78C",giant:"\uAC70\uB300 \uB208\uC0AC\uB78C",lit:"\uAF2C\uB9C8\uC804\uAD6C \uB098\uBB34",star:"\uB5A8\uC5B4\uC9C4 \uBCC4",santa:"\uC0B0\uD0C0 \uC370\uB9E4",village:"\uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uB9C8\uC744",peak:"\uC0B0\uAF2D\uB300\uAE30"};function Js(n,e,t){let i=Math.round(e*nr());(!st.found||typeof st.found!="object")&&(st.found={}),st.found[n]=(st.found[n]||0)+1,wa(i),Na(`${t} +${_s(i)}`),Gi.goal()}var yd=new Set,Qt=!1,ir=!1,xn=!1,Lv=!1,Ai=0,Od=0,ob,ai=(ob=st.dayT)!=null?ob:.08,jw=540,ab,ii=(ab=window.claude)==null?void 0:ab.hot,cb;(cb=ii==null?void 0:ii.snapshot)==null||cb.call(ii,()=>ze.on?{}:{run:Yt,x:R.x,z:R.z,dayT:ai});function Na(n){let e=ge("toast");e.textContent=n,e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),Od=1.7}function wa(n){st.total+=n,Yt.score+=n,Yt.score>st.best&&(st.best=Yt.score)}function xa(n){let e=R.rt;R.rt=Math.max(1,Math.min(Xd,R.rt+n)),e<Dv&&R.rt>=Dv&&Na("\uC774\uC81C \uB098\uBB34\uB3C4 \uB118\uAE38 \uC218 \uC788\uC5B4\uC694")}var RO="https://jinyungstudio-source.github.io/snow-roll/",ly=!!window.claude||/claudeusercontent|claude\.ai/.test(location.hostname),PO=["home","together","room"];function hy(n){PO.forEach(e=>{ge(e).hidden=e!==n})}var NO=()=>!ge("home").hidden;function uy(){Ut(ge("rec"),st.total>0?`\uC9C0\uAE08\uAE4C\uC9C0 ${_s(st.totalDist)} m \xB7 \uB204\uC801 ${_s(st.total)}\uC810 \xB7 \uCD5C\uACE0 ${_s(st.best)}\uC810`:"");let n=Object.keys(dv).filter(e=>st.found&&st.found[e]);Ut(ge("found"),n.length?`\uD76C\uADC0\uD55C \uAC83 ${n.length}/${Object.keys(dv).length} \xB7 `+n.map(e=>dv[e]).join(", "):""),ge("reset").hidden=!(st.total>0),Ut(ge("go"),ir?"\uACC4\uC18D \uAD74\uB9AC\uAE30":st.total>0?"\uC774\uC5B4\uC11C \uAD74\uB9AC\uAE30":"\uD63C\uC790 \uAD74\uB9AC\uAE30")}var Zw=0;function DO(n){Ut(ge("hint"),n),ge("hint").classList.add("show"),clearTimeout(Zw),Zw=setTimeout(()=>ge("hint").classList.remove("show"),9e3)}function Da(){ay(),xn||DO(ze.on?"\uB9C8\uC74C\uAECF \uAD74\uB7EC\uB2E4\uB140\uC694. \uBD80\uB52A\uD788\uBA74 \uC11C\uB85C \uD295\uACA8 \uB098\uAC00\uC694.":"\uAD74\uB9B4\uC218\uB85D \uCEE4\uC838\uC694. \uCEE4\uC9C0\uBA74 \uB098\uBB34\uB3C4 \uB118\uAE38 \uC218 \uC788\uC5B4\uC694."),Qt=!0,ir=!1,xn=!0,document.body.classList.add("playing"),ge("veil").classList.add("off"),ge("hud").classList.add("on")}function Yd(){if(xn){ir=!ir,Qt=!ir,cy();for(let n in qi)qi[n]=0;ir?(ze.on||rr==null||rr.gain.setTargetAtTime(0,We.currentTime,.03),El(),uy(),hy(ze.on?"room":"home"),Ut(ge("lead"),"\uC7A0\uC2DC \uBA48\uCDC4\uC5B4\uC694. \uB208\uC740 \uACC4\uC18D \uB0B4\uB9AC\uACE0 \uC788\uC5B4\uC694."),document.body.classList.remove("playing"),ge("veil").classList.remove("off"),ge(ze.on?"back":"go").focus()):Da()}}ge("go").onclick=ge("back").onclick=n=>{n.currentTarget.blur(),Da()};ge("pause").onclick=()=>{ge("pause").blur(),Yd()};var xd=!1;ge("reset").onclick=()=>{if(!xd){xd=!0,Ut(ge("reset"),"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uAE30\uB85D\uC774 \uBAA8\uB450 \uC9C0\uC6CC\uC838\uC694"),setTimeout(()=>{xd=!1,Ut(ge("reset"),"\uAE30\uB85D \uC9C0\uC6B0\uAE30")},4e3);return}st=hb(),ub(),Yt=ef(),Gb(0,0,0),xd=!1,Ut(ge("reset"),"\uAE30\uB85D \uC9C0\uC6B0\uAE30"),uy(),gy()};function Gb(n,e,t){R.r=R.rt=1,cn.clear(),Wb(n,e,t)}function Wb(n,e,t){Object.assign(R,{x:n,z:e,vx:0,vz:0,vy:0,ground:!0,air:0}),R.y=Kd(n,e),oi=t,Gd=4.6,cy(),so=!0,Jv(n,e,!0),Zv(n,e,!0),oy(n,e),Wd.set(n+Math.sin(t)*12,R.y+5,e+Math.cos(t)*12),qd.set(n,R.y+1,e)}var dy=!1;function El(){dy||(st.x=R.x,st.z=R.z,st.dayT=ai,st.r=R.rt),ub()}setInterval(()=>{Qt&&El()},3e3);addEventListener("visibilitychange",()=>{document.hidden&&(El(),Qt&&!ze.on&&Yd())});addEventListener("pagehide",El);var LO=130,La=["#ff8f8f","#7fc4ff","#ffd27a","#9be39b","#c9a4ff","#ffa86b","#7fe3da","#ff9fd2"],zn=new Map,Mi=new Map,Ov="",ze=Nw({status(n){if(Ov=n,n==="full"){if(xn){my();return}fy("\uC774 \uBC29\uC740 \uC5EC\uB35F \uBA85\uC774 \uB2E4 \uCC3C\uC5B4\uC694. \uB2E4\uB978 \uBC29\uC744 \uB9CC\uB4E4\uC5B4 \uC8FC\uC138\uC694.");return}n==="offline"&&!xn&&Ut(ge("msg"),"\uC5F0\uACB0 \uC11C\uBC84\uC5D0 \uB2FF\uC9C0 \uC54A\uC544\uC694. \uC778\uD130\uB137\uC744 \uD655\uC778\uD558\uB294 \uB3D9\uC548 \uACC4\uC18D \uC2DC\uB3C4\uD560\uAC8C\uC694."),$d()},roster(n){let e=new Map(n);xn&&e.forEach((i,s)=>{s!==ze.slot&&!Mi.has(s)&&Mi.size&&Na(`${i} \uB2D8\uC774 \uB4E4\uC5B4\uC654\uC5B4\uC694`)}),Mi=e,zn.forEach((i,s)=>{Mi.has(s)||BO(s)}),Xi.material.color.set(16054269).lerp(new Me(La[ze.slot]),.22);let t=ge("members");t.textContent="",Mi.forEach((i,s)=>{let r=document.createElement("li"),o=document.createElement("i");if(o.style.background=La[s],r.append(o,i+(s===ze.slot?" (\uB098)":"")),s!==ze.slot){let a=document.createElement("button");a.type="button",a.className="t",a.textContent="\uC606\uC73C\uB85C \uAC00\uAE30",a.setAttribute("aria-label",i+" \uC606\uC73C\uB85C \uAC00\uAE30"),a.onclick=()=>OO(s),r.appendChild(a)}t.appendChild(r)}),$d()},state(n,e){Mi.has(n)&&FO(n).push(e)},joined(n){qO(n)},bump(n,e,t){let i=zn.get(n),s=r=>Math.max(-24,Math.min(24,r));i&&Zt>=i.cool&&(i.cool=Zt+.45,Xb(s(e),s(t),i))},take(n,e,t){if(cn.has(n))return;cn.add(n),so=!0;let i=t&&Si.find(s=>s.key===n);i&&Yb(i,Math.sin(e),Math.cos(e))},mine:()=>[R.x,R.y,R.z,R.vx,R.vz,R.r,R.ground?1:0,document.hidden?1:0,R.vy,Math.floor(Yt.score)].map((n,e)=>e===5?Math.round(n*100)/100:Math.round(n*10)/10),near(){let n=1e9;return zn.forEach(e=>{e.s&&!e.away&&(n=Math.min(n,Math.hypot(e.x-R.x,e.z-R.z)))}),n}});function qb(n,e){let t=Math.max(0,ze.slot)/8*Math.PI*2;return[n+Math.sin(t)*12,e+Math.cos(t)*12,t]}function OO(n){let e=zn.get(n);!e||!e.s||(Wb(...qb(e.x,e.z)),Da())}var fv=[];function UO(){let n=[{k:ze.slot,v:Math.floor(Yt.score)}];zn.forEach((t,i)=>n.push({k:i,v:t.score})),n.sort((t,i)=>i.v-t.v||t.k-i.k),n.forEach((t,i)=>{t.n=i+1});let e=Mi.size<2?[]:n.filter(t=>t.n<=3||t.k===ze.slot);for(;fv.length<e.length;){let t=document.createElement("li"),i={li:t,n:document.createElement("b"),i:document.createElement("i"),t:document.createElement("span"),v:document.createElement("em")};t.append(i.n,i.i,i.t,i.v),ge("board").appendChild(t),fv.push(i)}fv.forEach((t,i)=>{let s=e[i];t.li.hidden=!s,s&&(Ut(t.n,s.n),Ut(t.t,Mi.get(s.k)||""),Ut(t.v,_s(s.v)),t.i.style.background=La[s.k],t.li.className=s.k===ze.slot?"me":"")})}var kO=pl(1,64,48,.085),Qw=new dn,eb=new D,Ea=new D;function FO(n){let e=zn.get(n);if(e)return e;let t=new wt(kO,yb.clone());t.material.color.set(16054269).lerp(new Me(La[n]),.22),t.castShadow=t.receiveShadow=!0,t.visible=!1,vt.add(t);let i=document.createElement("div"),s=document.createElement("i"),r=document.createElement("span");return s.style.background=La[n],i.append(s,r),ge("tags").appendChild(i),e={k:n,m:t,tag:i,n:r,x:0,y:0,z:0,vx:0,vz:0,vy:0,r:1,rr:1,ground:1,away:0,score:0,s:null,at:0,cool:0,st:0,push(o){let a=!e.s||Math.hypot(o[0]-e.x,o[2]-e.z)>25;e.s=o,e.at=performance.now(),e.vx=o[3],e.vz=o[4],e.r=Math.max(.8,Math.min(Xd,o[5])),e.score=Math.max(0,Math.floor(o[9])),e.ground=o[6],e.away=o[7],e.vy=o[8],a&&(e.x=o[0],e.y=o[1],e.z=o[2],e.rr=e.r,t.visible=!0)}},zn.set(n,e),e}function BO(n){let e=zn.get(n);e&&(vt.remove(e.m),e.m.material.dispose(),e.tag.remove(),zn.delete(n))}function zO(n){zn.forEach(e=>{if(!e.s)return;let t=Math.min(nv,(performance.now()-e.at)/1e3+.04),i=1-Math.exp(-n*13),s=e.x,r=e.z,o=e.s[0]+e.vx*t,a=e.s[2]+e.vz*t;e.x+=(o-e.x)*i,e.z+=(a-e.z)*i,e.rr+=(e.r-e.rr)*Math.min(1,n*5),e.y+=((e.ground?Mt(e.x,e.z)+e.rr*.95-.3:Math.max(Mt(e.x,e.z)+e.rr*.6,e.s[1]+e.vy*t-Uv/2*t*t))-e.y)*Math.min(1,n*18);let c=e.x-s,l=e.z-r,h=Math.hypot(c,l);h>1e-4&&(eb.set(l/h,0,-c/h),Qw.setFromAxisAngle(eb,h/e.rr),e.m.quaternion.premultiply(Qw)),e.m.position.set(e.x,e.y,e.z),e.m.scale.setScalar(e.rr),e.st+=h,e.st>.3&&e.ground&&(e.st=0,Math.abs(e.x-R.x)<60&&Math.abs(e.z-R.z)<60&&cr(e.x,e.z)<zv&&wv(e.x,e.z,1.1*e.rr,.5))})}function VO(){zn.forEach((n,e)=>{Ea.set(n.x,n.y+n.rr+.9,n.z).project(dt);let t=n.s&&xn&&Ea.z<1&&Math.abs(Ea.x)<1.1&&Math.abs(Ea.y)<1.1;n.tag.style.opacity=t?1:0,t&&(n.tag.style.transform=`translate(${((Ea.x*.5+.5)*innerWidth).toFixed(1)}px,${((.5-Ea.y*.5)*innerHeight).toFixed(1)}px) translate(-50%,-100%)`);let i=Math.hypot(n.x-R.x,n.z-R.z);Ut(n.n,`${Mi.get(e)||""}${n.away?" \xB7 \uC790\uB9AC \uBE44\uC6C0":i>60?` \xB7 ${_s(Math.round(i/10)*10)} m`:""}`)})}var HO=ge("radar"),Xt=HO.getContext("2d");function GO(){let t=104/LO,i=Math.cos(oi),s=Math.sin(oi);Xt.clearRect(0,0,240,240),Xt.fillStyle="rgba(24,38,74,.42)",Xt.beginPath(),Xt.arc(120,120,116,0,7),Xt.fill(),Xt.strokeStyle="rgba(255,255,255,.5)",Xt.lineWidth=3,Xt.beginPath(),Xt.arc(120,120,104,0,7),Xt.stroke();let r=(o,a,c,l,h)=>{o-=R.x,a-=R.z;let u=(o*i-a*s)*t,d=(o*s+a*i)*t,p=Math.hypot(u,d),m=108;p>m&&(u*=m/p,d*=m/p),Xt.fillStyle=l,Xt.beginPath(),h?(Xt.moveTo(120+u,120+d-13),Xt.lineTo(120+u+10,120+d+10),Xt.lineTo(120+u,120+d+5),Xt.lineTo(120+u-10,120+d+10)):Xt.arc(120+u,120+d,4+c*3.2,0,7),Xt.fill()};zn.forEach((o,a)=>{o.s&&r(o.x,o.z,o.r,La[a])}),r(R.x,R.z,R.r,"#fff",!0)}function Xb(n,e,t){R.vx+=n,R.vz+=e;let i=Math.min(1,Math.hypot(n,e)/14),s=(R.x+t.x)/2,r=(R.z+t.z)/2;Cn(s,R.y,r,30+i*60,3+i*4,.55),Gi.bump(.35+i*.65),Sd||(Ai=Math.max(Ai,i*.7)),i>.55&&R.ground&&(R.vy=2+i*4,R.ground=!1,R.air=0)}function WO(){zn.forEach((n,e)=>{if(!n.s||!n.m.visible||n.away)return;let t=R.x-n.x,i=R.z-n.z,s=R.y-n.y,r=R.r+n.rr,o=Math.hypot(t,i)||.01;if(t*t+s*s+i*i>=r*r)return;let a=t/o,c=i/o,l=Math.sqrt(Math.max(0,r*r-s*s))-o;R.x+=a*l*.5,R.z+=c*l*.5;let h=-((R.vx-n.vx)*a+(R.vz-n.vz)*c);if(h<1.5||Zt<n.cool)return;n.cool=Zt+.45;let u=R.r*R.r,d=n.r*n.r,p=(1.8*h+3)/(1/u+1/d),m=Math.min(24,p/u),_=Math.min(24,p/d);ze.bump(e,-a*_,-c*_),Xb(a*m,c*m,n)})}function Yb(n,e,t){let i=Mt(n.x,n.z);if(n.kind==="gift")Cn(n.x,i+.8,n.z,70,5,.4);else if(n.kind==="snowman"){let s=n.giant?2.4:1;Cn(n.x,i+.9*s,n.z,110,5.5*s,.75*s),Cn(n.x,i+2.6*s,n.z,60,4.5*s,.55*s)}else n.kind==="tree"&&(vO(n,e,t),Cn(n.x,i+2.5,n.z,60,3,.6))}function qO(n){if(dy=!0,Yt=ef(),ge("hud").classList.add("multi"),Gb(...n?qb(n[0],n[1]):[0,0,0]),!ze.plaza)try{history.replaceState(null,"","#"+ze.code)}catch(e){}Ut(ge("codeL"),ze.plaza?"\uAC19\uC774 \uAD74\uB9AC\uB294 \uC911":"\uBC29 \uCF54\uB4DC"),Ut(ge("code"),ze.plaza?"\uBAA8\uB450\uC758 \uB208\uBC2D":ze.code),ge("code").classList.toggle("word",ze.plaza),ge("copy").hidden=ze.plaza,Da(),$d()}function $d(){let n=ze.on&&(Ov==="connecting"||Ov==="offline");Ut(ge("wait"),ze.on?n?"\uB2E4\uC2DC \uC5F0\uACB0\uD558\uB294 \uC911":Mi.size<2?ze.plaza?"\uBAA8\uB450\uC758 \uB208\uBC2D \xB7 \uC9C0\uAE08\uC740 \uD63C\uC790\uC608\uC694":`\uBC29 ${ze.code} \xB7 \uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911`:"":""),ge("invite").hidden=!(ze.on&&!ze.plaza&&!n&&Mi.size<2)}function fy(n){hy("together"),Ut(ge("msg"),n||""),$b(!1)}function $b(n){ge("plaza").disabled=ge("make").disabled=ge("join").disabled=n}var gl="";try{gl=localStorage.getItem(Oa+".name")||""}catch(n){}ge("name").value=gl;var XO=["\uD3EC\uADFC\uD55C","\uBC18\uC9DD\uC774\uB294","\uC878\uB9B0","\uB290\uAE0B\uD55C","\uB3D9\uADF8\uB780","\uC218\uC90D\uC740","\uC529\uC529\uD55C","\uACE0\uC694\uD55C","\uD3ED\uC2E0\uD55C","\uC6A9\uAC10\uD55C"],YO=["\uB208\uC1A1\uC774","\uACE0\uB4DC\uB984","\uB208\uD1A0\uB07C","\uC194\uBC29\uC6B8","\uCC10\uBE75","\uADE4","\uBC99\uC5B4\uB9AC\uC7A5\uAC11","\uB208\uC0AC\uB78C","\uD638\uBE75","\uC370\uB9E4"],tb=n=>n[Math.floor(Math.random()*n.length)],$O=()=>{for(;;){let n=tb(XO)+" "+tb(YO);if(n.length<=10)return n}};function py(n){if(n){gl=dd(ge("name").value);try{localStorage.setItem(Oa+".name",gl)}catch(e){}}El(),ay(),$b(!0),Ut(ge("msg"),"\uC5F0\uACB0\uD558\uB294 \uC911"),xn=Qt=ir=!1,ze.enter(n,n?gl:$O())}ge("with").onclick=()=>{ly||fy()};ge("with").hidden=!fd;ge("plaza").onclick=()=>py("");ly&&(ge("with").hidden=!0,ge("withLink").hidden=!fd,ge("withLink").href=RO);ge("make").onclick=()=>py(Pw());ge("joinF").onsubmit=n=>{n.preventDefault();let e=ge("codeIn").value.trim().toUpperCase();if(!tv.test(e)){Ut(ge("msg"),"\uBC29 \uCF54\uB4DC\uB294 \uB2E4\uC12F \uAE00\uC790\uC608\uC694. \uCE5C\uAD6C\uAC00 \uBCF4\uB0B8 \uCF54\uB4DC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694."),ge("codeIn").focus();return}py(e)};ge("cancel").onclick=()=>{if(ze.on){my();return}hy("home")};async function my(){await Promise.race([ze.leave(),new Promise(n=>setTimeout(n,900))]);try{history.replaceState(null,"",location.pathname+location.search)}catch(n){}location.reload()}ge("leave").onclick=my;async function KO(n){let e=location.origin+location.pathname+"#"+ze.code,t=n.textContent,i=!1;if(Jd&&navigator.share)try{await navigator.share({title:"\uB208 \uAD74\uB9AC\uAE30",text:`\uAC19\uC774 \uB208 \uAD74\uB824\uC694! \uBC29 \uCF54\uB4DC ${ze.code}`,url:e});return}catch(s){if(s.name==="AbortError")return}try{await navigator.clipboard.writeText(e),i=!0}catch(s){let r=document.createElement("textarea");r.value=e,document.body.appendChild(r),r.select();try{i=document.execCommand("copy")}catch(o){}r.remove()}n.textContent=i?"\uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694":e,setTimeout(()=>{n.textContent=t},i?1800:8e3)}ge("invite").onclick=ge("copy").onclick=n=>{n.currentTarget.blur(),KO(n.currentTarget)};var Ed={sc:ge("sc"),sub:ge("sub"),mult:ge("mult")};function gy(){Ut(Ed.sc,_s(Yt.score)),Ut(Ed.sub,`\uC9C0\uB984 ${(R.r*2).toFixed(2)} m`);let n=nr();Ut(Ed.mult,`\xD7${n.toFixed(1)}`),Ed.mult.classList.toggle("hot",n>=2),ze.on&&($d(),UO(),GO())}var Kd=(n,e)=>Mt(n,e)+R.r*.95-.3*(1-R.ice),nb=new dn,ib=new D,Uv=24,pv=21,kv=18,mv=0;function JO(n){let e=(qi.r||0)-(qi.l||0),t=(qi.d||0)-(qi.u||0);vn&&(e+=vn.dx,t+=vn.dy);let i=Math.hypot(e,t);i>1&&(e/=i,t/=i),Qt||(e=t=0,Ma=0);let s=Math.cos(oi),r=Math.sin(oi),o=e*s+t*r;t=t*s-e*r,e=o;let a=cr(R.x,R.z)>zv&&Wv(R.x,R.z)<.05;R.ice+=((a?1:0)-R.ice)*Math.min(1,n*6),R.r+=(R.rt-R.r)*Math.min(1,n*5),Xi.scale.setScalar(R.r);let c=kv+(R.r-1)*2.4+R.ice*4,l=a?13:pv;if(R.ground){let m=Mt(R.x+.5,R.z)-Mt(R.x-.5,R.z),_=Mt(R.x,R.z+.5)-Mt(R.x,R.z-.5),g=Math.hypot(R.vx,R.vz);g>4&&(c+=Math.max(0,Math.min(8,-(R.vx*m+R.vz*_)/g*14))),R.vx+=(e*l-m*11)*n,R.vz+=(t*l-_*11)*n;let f=Math.exp(-n*(a?.22:i>.1?.85:1.7));R.vx*=f,R.vz*=f}else R.vx+=e*pv*.35*n,R.vz+=t*pv*.35*n;let h=Math.hypot(R.vx,R.vz);if(h>c){let m=Math.max(c/h,1-n*2.5);R.vx*=m,R.vz*=m,h*=m}!Qt&&h<.02&&(R.vx=R.vz=0,h=0),R.x+=R.vx*n,R.z+=R.vz*n,ze.on&&(WO(),h=Math.hypot(R.vx,R.vz));let u=R.y-Kd(R.x,R.z);for(let m of Si){let _=R.x-m.x,g=R.z-m.z,f=R.r+m.r;if(_>f||_<-f||g>f||g<-f)continue;let E=Math.hypot(_,g);if(E>=f||E===0||u>m.h)continue;let x=_/E,v=g/E,I=R.vx*x+R.vz*v,M=m.kind==="snowman"&&(!m.giant||R.r>=2.2),P=m.kind==="gift";if(M&&h>4||P||m.kind==="tree"&&R.r>=Dv&&h>6){let A=R.vx/(h||1),S=R.vz/(h||1);if(cn.add(m.key),so=!0,Yb(m,A,S),m.r=-99,Ai=Sd?0:.45,P)Gi.crystal(),xa(.12),dl(.5),Js("gift",300,"\uC120\uBB3C \uC0C1\uC790\uB97C \uC5F4\uC5C8\uC5B4\uC694");else if(M)if(Gi.smash(),st.snowmen++,xa(m.giant?.2:.06),m.gold)dl(1),Js("gold",1e3,"\uD669\uAE08 \uB208\uC0AC\uB78C!");else if(m.giant)Js("giant",500,"\uAC70\uB300 \uB208\uC0AC\uB78C\uC744 \uBB34\uB108\uB728\uB838\uC5B4\uC694");else{let y=Math.round(100*nr());wa(y),Na(`\uB208\uC0AC\uB78C \uC640\uC7A5\uCC3D +${_s(y)}`)}else Gi.tree(),st.trees++,m.lit?(dl(.5),Js("lit",300,"\uAF2C\uB9C8\uC804\uAD6C \uB098\uBB34")):wa(30*nr());ze.on&&ze.take(m.key,Math.atan2(A,S)),R.vx*=.85,R.vz*=.85;continue}if(R.x=m.x+x*f,R.z=m.z+v*f,I<0&&(R.vx-=1.55*I*x,R.vz-=1.55*I*v,-I>4.5)){let A=Mt(m.x,m.z);Cn(R.x-x*R.r,R.y+.3,R.z-v*R.r,30,3,.45),m.kind==="tree"&&Cn(m.x,A+3+Math.random()*2,m.z,50,2.2,.6),Ai=Sd?0:Math.min(1,-I/12),Gi.thud(Math.min(1,-I/10)),m.kind!=="rock"&&IO(),m.kind!=="rock"&&-I>8&&R.rt>1.05&&(xa(-R.rt*.08),Cn(R.x,R.y,R.z,50,4,.6))}}for(let m of tr){if(m.taken)continue;let _=R.x-m.x,g=R.z-m.z,f=R.y-m.y;Qt&&_*_+g*g<(R.r+1)**2&&Math.abs(f)<1.6+R.r&&(m.taken=!0,cn.add(m.key),so=!0,xa(.04),dl(.1),wa(20*nr()),st.crystals++,Cn(m.x,m.y-.4,m.z,34,3.2,.22),Gi.crystal(),ze.on&&ze.take(m.key,0))}if(et.night>.4)for(let m of Ca){if(cn.has(m.key)||!Qt)continue;let _=R.x-m.x,g=R.z-m.z;_*_+g*g<(R.r+1.1)**2&&Math.abs(R.y-m.y)<2+R.r&&(cn.add(m.key),so=!0,xa(.15),dl(1),Cn(m.x,m.y,m.z,60,4,.3),Gi.crystal(),Js("star",700,"\uB5A8\uC5B4\uC9C4 \uBCC4\uC744 \uC8FC\uC6E0\uC5B4\uC694"),ze.on&&ze.take(m.key,0))}if(Qt){let m=jd(R.x,R.z),_=no;m&&!yd.has(m.key)&&Math.hypot(R.x-m.x,R.z-m.z)<9&&(yd.add(m.key),Js("peak",300,"\uC0B0\uAF2D\uB300\uAE30\uC5D0 \uC62C\uB790\uC5B4\uC694")),_&&!yd.has(_.key)&&Math.hypot(R.x-_.x,R.z-_.z)<26&&(yd.add(_.key),Js("village",200,"\uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uB9C8\uC744\uC744 \uCC3E\uC558\uC5B4\uC694"))}let d=Kd(R.x,R.z);if(Ma>0&&(Ma-=n,R.ground&&(R.vy=9,R.ground=!1,R.air=0,Ma=0,Gi.jump(),Cn(R.x,d-.4,R.z,14,2,.4))),R.ground){let m=(d-R.y)/n;R.vy-m>Uv*n*2.4&&R.vy>2.5?(R.ground=!1,R.air=0):(R.vy=Math.min(m,14),R.y=d)}if(!R.ground&&(R.vy-=Uv*n,R.y+=R.vy*n,R.air+=n,R.y<=d)){let m=-R.vy;if(R.y=d,R.vy=0,R.ground=!0,R.air>.3&&(Cn(R.x,d-.3,R.z,28+m*2,2.5+m*.15,.5),Gi.land(Math.min(1,m/14)),Sd||(Ai=Math.max(Ai,Math.min(.35,m/40))),a||wv(R.x,R.z,1.6*R.r,.7),R.air>.95&&Qt)){let _=Math.round(R.air*40*nr());wa(_),Na(`${R.air.toFixed(1)}\uCD08 \uB0A0\uC558\uC5B4\uC694 +${_s(_)}`)}R.air=0}let p=h*n;return p>0&&(ib.set(R.vz,0,-R.vx).normalize(),nb.setFromAxisAngle(ib,p/R.r),Xi.quaternion.premultiply(nb),Qt&&(Yt.dist+=p,Yt.since+=p,st.totalDist+=p,wa(p*nr()),R.ground&&!a&&xa(p*CO*Math.pow(R.rt,-2.2))),R.ground&&(mv+=p,mv>.22&&(mv=0,a||wv(R.x,R.z,1.1*R.r,.5)),h>7&&Math.random()<h*n*.9&&Cn(R.x-R.vx/h*.9,d-R.r*.6,R.z-R.vz/h*.9,2,1.4,.32*R.r))),Xi.position.set(R.x,R.y,R.z),rr&&(rr.gain.setTargetAtTime(R.ground?Math.min(.55,h/kv*.55):0,We.currentTime,.06),Sa.frequency.setTargetAtTime(450+h*30,We.currentTime,.1)),Jv(R.x,R.z),Zv(R.x,R.z),oy(R.x,R.z),h}var gv=Math.min(devicePixelRatio||1,2),Kb=[{pr:gv,sh:2048,bloom:!0},{pr:Math.min(gv,1.5),sh:2048,bloom:!0},{pr:Math.min(gv,1.1),sh:1024,bloom:!0},{pr:.85,sh:1024,bloom:!1}],Fv=Jd?1:0,_v=16,vv=0;function Jb(){var e;let n=Kb[Fv];In.setPixelRatio(n.pr),ro.setPixelRatio(n.pr),ln.shadow.mapSize.x!==n.sh&&(ln.shadow.mapSize.set(n.sh,n.sh),(e=ln.shadow.map)==null||e.dispose(),ln.shadow.map=null),mb.enabled=n.bloom,jb()}function jb(){let n=innerWidth,e=innerHeight;dt.aspect=n/e,dt.updateProjectionMatrix(),In.setSize(n,e),ro.setSize(n,e),Ob.value=e*In.getPixelRatio()/(2*Math.tan(dt.fov*Math.PI/360))}addEventListener("resize",jb);var jO=new Me(1,.95,.85),ZO=new Me(.7,.8,1.2),QO=new Me(1,1,1),yv=new D,Bv=performance.now(),xv=0,Ev=0,sb=0;function Zb(n){requestAnimationFrame(Zb);let e=n-Bv;Bv=n;let t=Math.max(0,Math.min(.05,e/1e3));Zt+=t,sb++;let i=ir&&!ze.on?0:JO(t);ze.on&&zO(t),xO(t);{let c=ai+t/jw;c>=1&&(to++,dy||(st.days=to)),ai=c%1}if(ze.on&&xn){let c=ze.now()/1e3/jw;to=Math.floor(c),ai=c-to}QL(ai),ni.top.value.copy(et.top),ni.hor.value.copy(et.hor),ni.sunDir.value.copy(et.sd),ni.sunCol.value.copy(et.sun),ni.sv.value=et.sv,ni.night.value=et.night,ni.aur.value=et.aur,ni.time.value=Zt,vt.fog.color.copy(et.hor),Md.color.copy(et.hs),Md.groundColor.copy(et.hg),Md.intensity=et.hi,ln.color.copy(et.sun),ln.intensity=et.si,In.toneMappingExposure=et.exp,vb.uGlint.value.copy(jO).lerp(ZO,et.night).multiplyScalar(et.gl),Sv.uniforms.uSat.value=1.16-et.night*.42,Cb.color.copy(hO).lerp(lO,et.win),Ib.opacity=et.win*.55,iy.material.uniforms.col.value.setScalar(et.fl),sy.material.uniforms.col.value.copy(et.smoke),ry.material.uniforms.col.value.copy(et.hs).lerp(QO,.7);for(let c of gb)c.uniforms.lit.value.copy(et.mtn);ty.color.setScalar(1.1+et.win*2.7+Math.sin(Zt*1.7)*.25*et.win);{let c=et.night>.4,l=0;if(c)for(let h of Ca)cn.has(h.key)||(jt(Rd,l,h.x,h.y+Math.sin(Zt*1.6)*.15,h.z,Zt*.9,1),jt(Pd,l,h.x,h.y-1.35,h.z,0,.8),l++);Rd.count=Pd.count=l,Rd.instanceMatrix.needsUpdate=Pd.instanceMatrix.needsUpdate=!0}if(xn){let c=Math.sin(oi),l=Math.cos(oi),h=1+(R.r-1)*.5,u=R.x+c*11*h,d=R.z+l*11*h;hv.set(u,Math.max(R.y+Gd*h,Mt(u,d)+2.2),d),uv.set(R.x-c*8+R.vx*.12,R.y+1.3,R.z-l*8+R.vz*.12)}else{let c=Zt*.07;hv.set(R.x+Math.sin(c)*13,R.y+4.2,R.z+Math.cos(c)*13),uv.set(R.x,R.y+1.4,R.z)}Wd.lerp(hv,1-Math.exp(-t*(xn?Bn?14:3.6:1.5))),qd.lerp(uv,1-Math.exp(-t*6)),dt.position.copy(Wd),Ai>0&&(dt.position.x+=(Math.random()-.5)*Ai*.6,dt.position.y+=(Math.random()-.5)*Ai*.6,Ai=Math.max(0,Ai-t*2.5)),dt.lookAt(qd);let s=54+Math.min(1.8,i/kv)*7;Math.abs(dt.fov-s)>.05&&(dt.fov+=(s-dt.fov)*Math.min(1,t*3),dt.updateProjectionMatrix()),dt.updateMatrixWorld();{let c=innerWidth*In.getPixelRatio(),l=innerHeight*In.getPixelRatio(),h=dt.position.distanceTo(Xi.position);yv.copy(Xi.position).project(dt),Sb.value.set((yv.x*.5+.5)*c,(yv.y*.5+.5)*l,xn?h:0,l)}mO(t),_O(t),ze.on&&VO(),Yv.position.copy(dt.position),$v.position.set(dt.position.x,0,dt.position.z);let r=84/ln.shadow.mapSize.x,o=Math.round(R.x/r)*r,a=Math.round(R.z/r)*r;if(ln.target.position.set(o,R.y,a),ln.position.set(o+et.ld.x*120,R.y+et.ld.y*120,a+et.ld.z*120),Eb.uTime.value=Zt,Rv.uTime.value=Zt,ml.uTime.value=Zt,Sv.uniforms.uTime.value=Zt,Rv.uC.value.set(dt.position.x-Math.sin(oi)*14,dt.position.y-4,dt.position.z-Math.cos(oi)*14),tr.length){let c=eo.attributes.position.array,l=eo.attributes.a.array;for(let h of tr){let u=h.y+Math.sin(Zt*2+h.z)*.18;if(h.taken){jt(io,h.i,0,-999,0,0,0),l[h.i]=0;continue}jt(io,h.i,h.x,u,h.z,Zt*1.3+h.x,1),c[h.i*3]=h.x,c[h.i*3+1]=u,c[h.i*3+2]=h.z,l[h.i]=.55+.2*Math.sin(Zt*3+h.x)}io.instanceMatrix.needsUpdate=!0,eo.attributes.position.needsUpdate=eo.attributes.a.needsUpdate=!0}if(Pv>0){Pv-=t;let c=Ci.attributes.position.array,l=Ci.attributes.a.array,h=Math.exp(-t*1.6);for(let u=0;u<oo;u++){if(Ld[u]<=0){l[u]=0;continue}Ld[u]-=t*.85,ms[u*3+1]-=6.5*t,ms[u*3]*=h,ms[u*3+2]*=h,c[u*3]+=ms[u*3]*t,c[u*3+1]+=ms[u*3+1]*t,c[u*3+2]+=ms[u*3+2]*t,l[u]=Math.max(0,Ld[u])*.85}Ci.attributes.position.needsUpdate=Ci.attributes.a.needsUpdate=!0}Ev+=t,Ev>1.5&&(Ev=0,tO()),Pa&&sb&1&&(yl.needsUpdate=!0,Pa=!1),Od>0&&(Od-=t,Od<=0&&ge("toast").classList.remove("show")),xv-=t,xv<=0&&(xv=.1,gy()),ro.render(t),e<200&&(_v+=(e-_v)*.05,vv+=t),vv>2.5&&(vv=0,_v>24&&Fv<Kb.length-1&&(Fv++,Jb()))}function rb(n){var t,i,s;n&&n.run&&(Yt=Object.assign(ef(),n.run),R.x=(t=n.x)!=null?t:R.x,R.z=(i=n.z)!=null?i:R.z,ai=(s=n.dayT)!=null?s:ai),R.y=Kd(R.x,R.z),Jv(R.x,R.z,!0),Zv(R.x,R.z,!0),oy(R.x,R.z),Xi.position.set(R.x,R.y,R.z),Wd.set(R.x+6,R.y+5,R.z+12),qd.set(R.x,R.y+1,R.z),Jb(),Lv=!0,window.__snowReady=!0,ge("load").remove(),ge("go").disabled=ge("with").disabled=!1,uy(),gy();let e=location.hash.slice(1).toUpperCase();fd&&!ly&&tv.test(e)&&(fy(`\uCE5C\uAD6C \uBC29 ${e}\uC5D0 \uCD08\uB300\uBC1B\uC558\uC5B4\uC694. \uC774\uB984\uC744 \uC801\uACE0 \uB4E4\uC5B4\uAC00\uC138\uC694.`),ge("codeIn").value=e,ge("together").classList.add("invited")),requestAnimationFrame(r=>{Bv=r,Zb(r)})}var lb;ii!=null&&ii.ready?ii.ready(rb):rb((lb=ii==null?void 0:ii.data)!=null?lb:{});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@firebase/util/dist/postinstall.mjs:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
@firebase/database/dist/index.esm.js:
@firebase/database/dist/index.esm.js:
@firebase/database/dist/index.esm.js:
@firebase/database/dist/index.esm.js:
@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/database/dist/index.esm.js:
@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
