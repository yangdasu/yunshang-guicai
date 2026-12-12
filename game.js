/*!The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var Ee=-Math.atan2(4,3),Qn=12.6,on=3,Zn=-2.4,an=(n,t)=>[.6*n+.8*t,-.8*n+.6*t],jn=(n,t)=>[.6*n-.8*t,.8*n+.6*t],oa=[[18,42,Qn,on,10],[56,83,on,Zn,8]],aa=14;function vs(n){for(let[t,e,i,s,r]of oa){if(n<t)return i;if(n<e){let o=6*(n-t)/(e-t),a=Math.floor(o);return i-(i-s)*(a+Math.min(1,(o-a)/.78))/6}}return Zn}function r0(n,t){return t>=-4&&t<=18&&n*n/729+t*t/324<=1}function o0(n,t){let e=n[0],i=(o,a)=>an(o,a).map((c,l)=>c+(l?e.z:e.x));for(let[o,a,c,l,h,u,d]of[[1,0,0,52,16,6,Qn],[2,-17,30,16,12,2,on],[3,17,30,16,12,2,on],[7,15,71,12,17,5,Zn],[8,-17,71,14,17,5,Zn],[9,-28,31,5,5,2,on],[6,36,66,7,7,3,0]]){let f=n[o-1],[x,v]=o===1?[e.x,e.z]:i(a,c);Object.assign(f,{x,z:v,w:l,d:h,floors:u,a:Ee,terrace:d})}n[3].terrace=on,Object.assign(n[4],{terrace:0,w:16,d:15,a:Ee}),[n[4].x,n[4].z]=i(45,55);let s=(o,a,c)=>Math.hypot(...i(a,c).map((l,h)=>o[h]-l))<1,r=t.find(o=>o.w===3.5&&s(o.pts[0],-1,50));if(r){let o=r.pts.at(-1);r.pts=[r.pts[0],i(0,56),i(0,83),o],r.name="\u6587\u534E\u5927\u53F0\u9636";let a=t.find(u=>u.w===3.4&&s(u.pts[0],-9,71));a&&(a.pts[0]=i(0,83));let c=t.find(u=>u.w===3.4&&s(u.pts[0],41,32));c&&c.pts.splice(2,3,i(48,76),i(33,83),i(29,76),i(28,61),i(25,52));let l=t.find(u=>u.name==="\u81F3\u5584\u8DEF"&&s(u.pts.at(-1),1,-46));if(l){let u=l.pts.findIndex(d=>s(d,-37,5));u>0&&l.pts.splice(u-2,3,i(-50,12),i(-44,6),i(-40,0))}let h=t.find(u=>u.w===3.4&&s(u.pts[0],-28,-13));h&&(h.pts[2]=i(-43,22))}}var od=0,a0=1,ad=2;var gh=1,hl=2,fn=3,Pn=0,Qt=1,Wt=2,Hn=0,ji=1,c0=2,l0=3,h0=4,cd=5,si=100,ld=101,hd=102,ud=103,dd=104,fd=200,pd=201,md=202,gd=203,Da=204,Xa=205,xd=206,yd=207,Md=208,vd=209,_d=210,Id=211,Td=212,Ed=213,Sd=214,La=0,qa=1,Wa=2,ts=3,za=4,Ya=5,Za=6,Qa=7,ul=0,bd=1,Rd=2,wn=0,Ad=1,Ud=2,$d=3,Fd=4,kd=5,Hd=6,wd=7;var xh=300,es=301,ns=302,ja=303,Ba=304,Ho=306,gn=1e3,ai=1001,Ja=1002,oe=1003,Pd=1004;var yr=1005;var me=1006,ca=1007;var pn=1008;var xn=1009,yh=1010,Mh=1011,Ps=1012,dl=1013,ci=1014,Ye=1015,di=1016,fl=1017,pl=1018,is=1020,vh=35902,_h=1021,Ih=1022,Ve=1023,Th=1024,Eh=1025,Bi=1026,ss=1027,ml=1028,gl=1029,Sh=1030,xl=1031;var yl=1033,zr=33776,Yr=33777,Zr=33778,Qr=33779,Ka=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37808,ac=37809,cc=37810,lc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,xc=37819,yc=37820,Mc=37821,jr=36492,vc=36494,_c=36495,bh=36283,Ic=36284,Tc=36285,Ec=36286;var Jr=2300,Sc=2301,la=2302,u0=2400,d0=2401,f0=2402;var Gd=3200,Vd=3201;var Rh=0,Cd=1,kn="",Rt="srgb",On="srgb-linear",Ml="display-p3",wo="display-p3-linear",Kr="linear",dt="srgb",to="rec709",eo="p3";var ki=7680;var p0=519,Nd=512,Od=513,Dd=514,Ah=515,Xd=516,Ld=517,qd=518,Wd=519,m0=35044;var g0="300 es",mn=2e3,no=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],x0=1234567,Us=Math.PI/180,Gs=180/Math.PI;function fi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[t&255]+Yt[t>>8&255]+"-"+Yt[t>>16&15|64]+Yt[t>>24&255]+"-"+Yt[e&63|128]+Yt[e>>8&255]+"-"+Yt[e>>16&255]+Yt[e>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Lt(n,t,e){return Math.max(t,Math.min(e,n))}function vl(n,t){return(n%t+t)%t}function zd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Yd(n,t,e){return n!==t?(e-n)/(t-n):0}function $s(n,t,e){return(1-e)*n+e*t}function Zd(n,t,e,i){return $s(n,t,1-Math.exp(-e*i))}function Qd(n,t=1){return t-Math.abs(vl(n,t*2)-t)}function jd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Bd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Kd(n,t){return n+Math.random()*(t-n)}function tf(n){return n*(.5-Math.random())}function ef(n){n!==void 0&&(x0=n);let t=x0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nf(n){return n*Us}function sf(n){return n*Gs}function rf(n){return(n&n-1)===0&&n!==0}function of(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function af(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cf(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var as={DEG2RAD:Us,RAD2DEG:Gs,generateUUID:fi,clamp:Lt,euclideanModulo:vl,mapLinear:zd,inverseLerp:Yd,lerp:$s,damp:Zd,pingpong:Qd,smoothstep:jd,smootherstep:Bd,randInt:Jd,randFloat:Kd,randFloatSpread:tf,seededRandom:ef,degToRad:nf,radToDeg:sf,isPowerOfTwo:rf,ceilPowerOfTwo:of,floorPowerOfTwo:af,setQuaternionFromProperEuler:cf,normalize:Kt,denormalize:Yi},x1=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Lt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},L1=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],v=s[0],m=s[3],p=s[6],M=s[1],_=s[4],T=s[7],R=s[2],S=s[5],I=s[8];return r[0]=o*v+a*M+c*R,r[3]=o*m+a*_+c*S,r[6]=o*p+a*T+c*I,r[1]=l*v+h*M+u*R,r[4]=l*m+h*_+u*S,r[7]=l*p+h*T+u*I,r[2]=d*v+f*M+x*R,r[5]=d*m+f*_+x*S,r[8]=d*p+f*T+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=e*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ha.makeScale(t,e)),this}rotate(t){return this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ha=new L1;function Uh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lf(){let n=Vs("canvas");return n.style.display="block",n}var y0={};function Br(n){n in y0||(y0[n]=!0,console.warn(n))}function hf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function uf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function df(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var M0=new L1().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),v0=new L1().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_s={[On]:{transfer:Kr,primaries:to,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Rt]:{transfer:dt,primaries:to,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[wo]:{transfer:Kr,primaries:eo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(v0),fromReference:n=>n.applyMatrix3(M0)},[Ml]:{transfer:dt,primaries:eo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(v0),fromReference:n=>n.applyMatrix3(M0).convertLinearToSRGB()}},ff=new Set([On,wo]),et={enabled:!0,_workingColorSpace:On,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ff.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=_s[t].toReference,s=_s[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return _s[n].primaries},getTransfer:function(n){return n===kn?Kr:_s[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(_s[t].luminanceCoefficients)}};function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hi,bc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=Vs("canvas")),Hi.width=t.width,Hi.height=t.height;let i=Hi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ji(e[i]/255)*255):e[i]=Ji(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pf=0,io=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function da(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mf=0,ee=class n extends Gn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ai,s=ai,r=me,o=pn,a=Ve,c=xn,l=n.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=fi(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new x1(0,0),this.repeat=new x1(1,1),this.center=new x1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new L1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gn:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gn:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ee.DEFAULT_IMAGE=null;ee.DEFAULT_MAPPING=xh;ee.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,T=(f+1)/2,R=(p+1)/2,S=(h+d)/4,I=(u+v)/4,A=(x+m)/4;return _>T&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=I/i):T>R?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=S/s,r=A/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=I/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends Gn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ft(0,0,t,e),this.scissorTest=!1,this.viewport=new ft(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:me,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ee(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new io(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends Rc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},so=class extends ee{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends ee{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ge=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==x){let m=1-a,p=c*d+l*f+h*x+u*v,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),S=Math.atan2(R,p*M);m=Math.sin(m*S)/R,a=Math.sin(a*S)/R}let T=a*M;if(c=c*m+d*T,l=l*m+f*T,h=h*m+x*T,u=u*m+v*T,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*f-l*d,t[e+1]=c*x+h*d+l*u-a*f,t[e+2]=l*x+h*f+a*d-c*u,t[e+3]=h*x-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Lt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Lt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fa=new G,_0=new ge,yn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(He.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(He.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=He.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,He):He.fromBufferAttribute(r,o),He.applyMatrix4(t.matrixWorld),this.expandByPoint(He);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mr.copy(i.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,He),He.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),vr.subVectors(this.max,Is),wi.subVectors(t.a,Is),Pi.subVectors(t.b,Is),Gi.subVectors(t.c,Is),bn.subVectors(Pi,wi),Rn.subVectors(Gi,Pi),Bn.subVectors(wi,Gi);let e=[0,-bn.z,bn.y,0,-Rn.z,Rn.y,0,-Bn.z,Bn.y,bn.z,0,-bn.x,Rn.z,0,-Rn.x,Bn.z,0,-Bn.x,-bn.y,bn.x,0,-Rn.y,Rn.x,0,-Bn.y,Bn.x,0];return!pa(e,wi,Pi,Gi,vr)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,wi,Pi,Gi,vr))?!1:(_r.crossVectors(bn,Rn),e=[_r.x,_r.y,_r.z],pa(e,wi,Pi,Gi,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,He).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(He).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},cn=[new G,new G,new G,new G,new G,new G,new G,new G],He=new G,Mr=new yn,wi=new G,Pi=new G,Gi=new G,bn=new G,Rn=new G,Bn=new G,Is=new G,vr=new G,_r=new G,Jn=new G;function pa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Jn.fromArray(n,r);let a=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),c=t.dot(Jn),l=e.dot(Jn),h=i.dot(Jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var gf=new yn,Ts=new G,ma=new G,Vn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ts,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(ma)),this.expandByPoint(Ts.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ln=new G,ga=new G,Ir=new G,An=new G,xa=new G,Tr=new G,ya=new G,ro=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ga.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),An.copy(this.origin).sub(ga);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=An.dot(this.direction),c=-An.dot(Ir),l=An.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ga).addScaledVector(Ir,d),f}intersectSphere(t,e){ln.subVectors(t.center,this.origin);let i=ln.dot(this.direction),s=ln.dot(ln)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,s,r){xa.subVectors(e,t),Tr.subVectors(i,t),ya.crossVectors(xa,Tr);let o=this.direction.dot(ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;An.subVectors(this.origin,t);let c=a*this.direction.dot(Tr.crossVectors(An,Tr));if(c<0)return null;let l=a*this.direction.dot(xa.cross(An));if(l<0||c+l>o)return null;let h=-a*An.dot(ya);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,x,v,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,x,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,x=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+x*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,x=l*h,v=l*u;e[0]=d+v*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,x=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,x=a*h,v=a*u;e[0]=c*h,e[4]=x*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,x=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+x,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,f=o*l,x=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xf,t,yf)}lookAt(t,e,i){let s=this.elements;return fe.subVectors(t,e),fe.lengthSq()===0&&(fe.z=1),fe.normalize(),Un.crossVectors(i,fe),Un.lengthSq()===0&&(Math.abs(i.z)===1?fe.x+=1e-4:fe.z+=1e-4,fe.normalize(),Un.crossVectors(i,fe)),Un.normalize(),Er.crossVectors(fe,Un),s[0]=Un.x,s[4]=Er.x,s[8]=fe.x,s[1]=Un.y,s[5]=Er.y,s[9]=fe.y,s[2]=Un.z,s[6]=Er.z,s[10]=fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],v=i[6],m=i[10],p=i[14],M=i[3],_=i[7],T=i[11],R=i[15],S=s[0],I=s[4],A=s[8],$=s[12],g=s[1],y=s[5],F=s[9],H=s[13],w=s[2],N=s[6],P=s[10],z=s[14],U=s[3],V=s[7],Z=s[11],q=s[15];return r[0]=o*S+a*g+c*w+l*U,r[4]=o*I+a*y+c*N+l*V,r[8]=o*A+a*F+c*P+l*Z,r[12]=o*$+a*H+c*z+l*q,r[1]=h*S+u*g+d*w+f*U,r[5]=h*I+u*y+d*N+f*V,r[9]=h*A+u*F+d*P+f*Z,r[13]=h*$+u*H+d*z+f*q,r[2]=x*S+v*g+m*w+p*U,r[6]=x*I+v*y+m*N+p*V,r[10]=x*A+v*F+m*P+p*Z,r[14]=x*$+v*H+m*z+p*q,r[3]=M*S+_*g+T*w+R*U,r[7]=M*I+_*y+T*N+R*V,r[11]=M*A+_*F+T*P+R*Z,r[15]=M*$+_*H+T*z+R*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],v=t[7],m=t[11],p=t[15];return x*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],v=t[13],m=t[14],p=t[15],M=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,_=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,T=h*v*l-x*u*l+x*a*f-o*v*f-h*a*p+o*u*p,R=x*u*c-h*v*c-x*a*d+o*v*d+h*a*m-o*u*m,S=e*M+i*_+s*T+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return t[0]=M*I,t[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*I,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*I,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*I,t[4]=_*I,t[5]=(h*m*r-x*d*r+x*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*I,t[8]=T*I,t[9]=(x*u*r-h*v*r-x*i*f+e*v*f+h*i*p-e*u*p)*I,t[10]=(o*v*r-x*a*r+x*i*l-e*v*l-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*I,t[12]=R*I,t[13]=(h*v*s-x*u*s+x*i*d-e*v*d-h*i*m+e*u*m)*I,t[14]=(x*a*s-o*v*s-x*i*c+e*v*c+o*i*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,v=o*h,m=o*u,p=a*u,M=c*l,_=c*h,T=c*u,R=i.x,S=i.y,I=i.z;return s[0]=(1-(v+p))*R,s[1]=(f+T)*R,s[2]=(x-_)*R,s[3]=0,s[4]=(f-T)*S,s[5]=(1-(d+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(x+_)*I,s[9]=(m-M)*I,s[10]=(1-(d+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),a=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],we.copy(this);let l=1/r,h=1/o,u=1/a;return we.elements[0]*=l,we.elements[1]*=l,we.elements[2]*=l,we.elements[4]*=h,we.elements[5]*=h,we.elements[6]*=h,we.elements[8]*=u,we.elements[9]*=u,we.elements[10]*=u,e.setFromRotationMatrix(we),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=mn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,x;if(a===mn)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===no)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=mn){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*l,f=(i+s)*h,x,v;if(a===mn)x=(o+r)*u,v=-2*u;else if(a===no)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Vi=new G,we=new rt,xf=new G(0,0,0),yf=new G(1,1,1),Un=new G,Er=new G,fe=new G,I0=new rt,T0=new ge,Qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return I0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(I0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return T0.setFromEuler(this),this.setFromQuaternion(T0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mf=0,E0=new G,Ci=new ge,hn=new rt,Sr=new G,Es=new G,vf=new G,_f=new ge,S0=new G(1,0,0),b0=new G(0,1,0),R0=new G(0,0,1),A0={type:"added"},If={type:"removed"},Ni={type:"childadded",child:null},Ma={type:"childremoved",child:null},Nt=class n extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new Qe,i=new ge,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new L1}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(S0,t)}rotateY(t){return this.rotateOnAxis(b0,t)}rotateZ(t){return this.rotateOnAxis(R0,t)}translateOnAxis(t,e){return E0.copy(t).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(S0,t)}translateY(t){return this.translateOnAxis(b0,t)}translateZ(t){return this.translateOnAxis(R0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sr.copy(t):Sr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Es,Sr,this.up):hn.lookAt(Sr,Es,this.up),this.quaternion.setFromRotationMatrix(hn),s&&(hn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(hn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(A0),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(If),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(A0),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,_f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new G(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pe=new G,un=new G,va=new G,dn=new G,Oi=new G,Di=new G,U0=new G,_a=new G,Ia=new G,Ta=new G,Ea=new ft,Sa=new ft,ba=new ft,ri=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pe.subVectors(t,e),s.cross(Pe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pe.subVectors(s,e),un.subVectors(i,e),va.subVectors(t,e);let o=Pe.dot(Pe),a=Pe.dot(un),c=Pe.dot(va),l=un.dot(un),h=un.dot(va),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,dn.x),c.addScaledVector(o,dn.y),c.addScaledVector(a,dn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ea.setScalar(0),Sa.setScalar(0),ba.setScalar(0),Ea.fromBufferAttribute(t,e),Sa.fromBufferAttribute(t,i),ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ea,r.x),o.addScaledVector(Sa,r.y),o.addScaledVector(ba,r.z),o}static isFrontFacing(t,e,i,s){return Pe.subVectors(i,e),un.subVectors(t,e),Pe.cross(un).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pe.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Pe.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Oi.subVectors(s,i),Di.subVectors(r,i),_a.subVectors(t,i);let c=Oi.dot(_a),l=Di.dot(_a);if(c<=0&&l<=0)return e.copy(i);Ia.subVectors(t,s);let h=Oi.dot(Ia),u=Di.dot(Ia);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Oi,o);Ta.subVectors(t,r);let f=Oi.dot(Ta),x=Di.dot(Ta);if(x>=0&&f<=x)return e.copy(r);let v=f*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Di,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return U0.subVectors(r,s),a=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(U0,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(i).addScaledVector(Oi,o).addScaledVector(Di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},br={h:0,s:0,l:0};function Ra(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var A1=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,et.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=et.workingColorSpace){return this.r=t,this.g=e,this.b=i,et.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=et.workingColorSpace){if(t=vl(t,1),e=Lt(e,0,1),i=Lt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ra(o,r,t+1/3),this.g=Ra(o,r,t),this.b=Ra(o,r,t-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(t,e=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rt){let i=$h[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rt){return et.fromWorkingColorSpace(Zt.copy(this),t),Math.round(Lt(Zt.r*255,0,255))*65536+Math.round(Lt(Zt.g*255,0,255))*256+Math.round(Lt(Zt.b*255,0,255))}getHexString(t=Rt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=et.workingColorSpace){et.fromWorkingColorSpace(Zt.copy(this),e);let i=Zt.r,s=Zt.g,r=Zt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=et.workingColorSpace){return et.fromWorkingColorSpace(Zt.copy(this),e),t.r=Zt.r,t.g=Zt.g,t.b=Zt.b,t}getStyle(t=Rt){et.fromWorkingColorSpace(Zt.copy(this),t);let e=Zt.r,i=Zt.g,s=Zt.b;return t!==Rt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(br);let i=$s($n.h,br.h,e),s=$s($n.s,br.s,e),r=$s($n.l,br.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new A1;A1.NAMES=$h;var Tf=0,Cn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=ji,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Xa,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new A1(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(i.blending=this.blending),this.side!==Pn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Da&&(i.blendSrc=this.blendSrc),this.blendDst!==Xa&&(i.blendDst=this.blendDst),this.blendEquation!==si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==p0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},je=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new A1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ft=new G,Rr=new x1,kt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=m0,this.updateRanges=[],this.gpuType=Ye,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ft.fromBufferAttribute(this,e),Ft.applyMatrix3(t),this.setXYZ(e,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ft.fromBufferAttribute(this,e),Ft.applyMatrix4(t),this.setXYZ(e,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ft.fromBufferAttribute(this,e),Ft.applyNormalMatrix(t),this.setXYZ(e,Ft.x,Ft.y,Ft.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ft.fromBufferAttribute(this,e),Ft.transformDirection(t),this.setXYZ(e,Ft.x,Ft.y,Ft.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Kt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),i=Kt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==m0&&(t.usage=this.usage),t}};var ao=class extends kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var co=class extends kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Q1=class extends kt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ef=0,Se=new rt,Aa=new Nt,Xi=new G,pe=new yn,Ss=new yn,Ct=new G,Tt=class n extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uh(t)?co:ao)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new L1().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Se.makeRotationFromQuaternion(t),this.applyMatrix4(Se),this}rotateX(t){return Se.makeRotationX(t),this.applyMatrix4(Se),this}rotateY(t){return Se.makeRotationY(t),this.applyMatrix4(Se),this}rotateZ(t){return Se.makeRotationZ(t),this.applyMatrix4(Se),this}translate(t,e,i){return Se.makeTranslation(t,e,i),this.applyMatrix4(Se),this}scale(t,e,i){return Se.makeScale(t,e,i),this.applyMatrix4(Se),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Q1(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,pe.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,pe.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(pe.min),this.boundingBox.expandByPoint(pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(pe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(pe.min,Ss.min),pe.expandByPoint(Ct),Ct.addVectors(pe.max,Ss.max),pe.expandByPoint(Ct)):(pe.expandByPoint(Ss.min),pe.expandByPoint(Ss.max))}pe.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ct.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ct));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ct.fromBufferAttribute(a,l),c&&(Xi.fromBufferAttribute(t,l),Ct.add(Xi)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new G,c[A]=new G;let l=new G,h=new G,u=new G,d=new x1,f=new x1,x=new x1,v=new G,m=new G;function p(A,$,g){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,$),u.fromBufferAttribute(i,g),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,$),x.fromBufferAttribute(r,g),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let y=1/(f.x*x.y-x.x*f.y);isFinite(y)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(y),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(y),a[A].add(v),a[$].add(v),a[g].add(v),c[A].add(m),c[$].add(m),c[g].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,$=M.length;A<$;++A){let g=M[A],y=g.start,F=g.count;for(let H=y,w=y+F;H<w;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new G,T=new G,R=new G,S=new G;function I(A){R.fromBufferAttribute(s,A),S.copy(R);let $=a[A];_.copy($),_.sub(R.multiplyScalar(R.dot($))).normalize(),T.crossVectors(S,$);let y=T.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,y)}for(let A=0,$=M.length;A<$;++A){let g=M[A],y=g.start,F=g.count;for(let H=y,w=y+F;H<w;H+=3)I(t.getX(H+0)),I(t.getX(H+1)),I(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ct.fromBufferAttribute(t,e),Ct.normalize(),t.setXYZ(e,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$0=new rt,Kn=new ro,Ar=new Vn,F0=new G,Ur=new G,$r=new G,Fr=new G,Ua=new G,kr=new G,k0=new G,Hr=new G,nt=class extends Nt{constructor(t=new Tt,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ua.fromBufferAttribute(u,t),o?kr.addScaledVector(Ua,h):kr.addScaledVector(Ua.sub(e),h))}e.add(kr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ar.copy(i.boundingSphere),Ar.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(Ar.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Ar,F0)===null||Kn.origin.distanceToSquared(F0)>(t.far-t.near)**2))&&($0.copy(r).invert(),Kn.copy(t.ray).applyMatrix4($0),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,R=_;T<R;T+=3){let S=a.getX(T),I=a.getX(T+1),A=a.getX(T+2);s=wr(this,p,t,i,l,h,u,S,I,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let M=a.getX(m),_=a.getX(m+1),T=a.getX(m+2);s=wr(this,o,t,i,l,h,u,M,_,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,R=_;T<R;T+=3){let S=T,I=T+1,A=T+2;s=wr(this,p,t,i,l,h,u,S,I,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let M=m,_=m+1,T=m+2;s=wr(this,o,t,i,l,h,u,M,_,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sf(n,t,e,i,s,r,o,a){let c;if(t.side===Qt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Pn,a),c===null)return null;Hr.copy(a),Hr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Hr);return l<e.near||l>e.far?null:{distance:l,point:Hr.clone(),object:n}}function wr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ur),n.getVertexPosition(c,$r),n.getVertexPosition(l,Fr);let h=Sf(n,t,e,i,Ur,$r,Fr,k0);if(h){let u=new G;ri.getBarycoord(k0,Ur,$r,Fr,u),s&&(h.uv=ri.getInterpolatedAttribute(s,a,c,l,u,new x1)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,c,l,u,new x1)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new G,materialIndex:0};ri.getNormal(Ur,$r,Fr,d.normal),h.face=d,h.barycoord=u}return h}var Be=class n extends Tt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Q1(l,3)),this.setAttribute("normal",new Q1(h,3)),this.setAttribute("uv",new Q1(u,2));function x(v,m,p,M,_,T,R,S,I,A,$){let g=T/I,y=R/A,F=T/2,H=R/2,w=S/2,N=I+1,P=A+1,z=0,U=0,V=new G;for(let Z=0;Z<P;Z++){let q=Z*y-H;for(let B=0;B<N;B++){let i1=B*g-F;V[v]=i1*M,V[m]=q*_,V[p]=w,l.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(B/I),u.push(1-Z/A),z+=1}}for(let Z=0;Z<A;Z++)for(let q=0;q<I;q++){let B=d+q+N*Z,i1=d+q+N*(Z+1),X=d+(q+1)+N*(Z+1),W=d+(q+1)+N*Z;c.push(B,i1,W),c.push(i1,X,W),U+=6}a.addGroup(f,U,$),f+=U,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function te(n){let t={};for(let e=0;e<n.length;e++){let i=rs(n[e]);for(let s in i)t[s]=i[s]}return t}function bf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:et.workingColorSpace}var _l={clone:rs,merge:te},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},lo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fn=new G,H0=new x1,w0=new x1,qt=class extends lo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,H0,w0),e.subVectors(w0,H0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Us*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Li=-90,qi=1,Cs=class extends Nt{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Li,qi,t,e);s.layers=this.layers,this.add(s);let r=new qt(Li,qi,t,e);r.layers=this.layers,this.add(r);let o=new qt(Li,qi,t,e);o.layers=this.layers,this.add(o);let a=new qt(Li,qi,t,e);a.layers=this.layers,this.add(a);let c=new qt(Li,qi,t,e);c.layers=this.layers,this.add(c);let l=new qt(Li,qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ho=class extends ee{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ns=class extends Ce{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ho(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:me}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:Hn});r.uniforms.tEquirect.value=e;let o=new nt(s,r),a=e.minFilter;return e.minFilter===pn&&(e.minFilter=me),new Cs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},$a=new G,Uf=new G,$f=new L1,Ge=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$a.subVectors(i,e).cross(Uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($a),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$f.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ti=new Vn,Pr=new G,Os=class{constructor(t=new Ge,e=new Ge,i=new Ge,s=new Ge,r=new Ge,o=new Ge){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],v=s[10],m=s[11],p=s[12],M=s[13],_=s[14],T=s[15];if(i[0].setComponents(c-r,d-l,m-f,T-p).normalize(),i[1].setComponents(c+r,d+l,m+f,T+p).normalize(),i[2].setComponents(c+o,d+h,m+x,T+M).normalize(),i[3].setComponents(c-o,d-h,m-x,T-M).normalize(),i[4].setComponents(c-a,d-u,m-v,T-_).normalize(),e===mn)i[5].setComponents(c+a,d+u,m+v,T+_).normalize();else if(e===no)i[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ff(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],v=u[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var be=class n extends Tt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],x=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let _=0;_<l;_++){let T=_*u-r;x.push(T,-M,0),v.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let _=M+l*p,T=M+l*(p+1),R=M+1+l*(p+1),S=M+1+l*p;f.push(_,T,S),f.push(T,R,S)}this.setIndex(f),this.setAttribute("position",new Q1(x,3)),this.setAttribute("normal",new Q1(v,3)),this.setAttribute("uv",new Q1(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e2=`#define PI 3.141592653589793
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
} // validated`,n2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i2=`vec3 transformedNormal = objectNormal;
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
#endif`,s2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c2="gl_FragColor = linearToOutputTexel( gl_FragColor );",l2=`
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
}`,h2=`#ifdef USE_ENVMAP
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
#endif`,u2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p2=`#ifdef USE_ENVMAP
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
#endif`,m2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M2=`#ifdef USE_GRADIENTMAP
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
}`,v2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T2=`uniform bool receiveShadow;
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
#endif`,E2=`#ifdef USE_ENVMAP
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
#endif`,S2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U2=`PhysicalMaterial material;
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
#endif`,$2=`struct PhysicalMaterial {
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
}`,F2=`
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
#endif`,k2=`#if defined( RE_IndirectDiffuse )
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
#endif`,H2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D2=`#if defined( USE_POINTS_UV )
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
#endif`,X2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`#ifdef USE_MORPHTARGETS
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
#endif`,Z2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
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
}`,Cp=`#if DEPTH_PACKING == 3200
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
}`,Np=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Bp=`#define NORMAL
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
}`,Jp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,X1={alphahash_fragment:kf,alphahash_pars_fragment:Hf,alphamap_fragment:wf,alphamap_pars_fragment:Pf,alphatest_fragment:Gf,alphatest_pars_fragment:Vf,aomap_fragment:Cf,aomap_pars_fragment:Nf,batching_pars_vertex:Of,batching_vertex:Df,begin_vertex:Xf,beginnormal_vertex:Lf,bsdfs:qf,iridescence_fragment:Wf,bumpmap_pars_fragment:zf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:jf,color_fragment:Bf,color_pars_fragment:Jf,color_pars_vertex:Kf,color_vertex:t2,common:e2,cube_uv_reflection_fragment:n2,defaultnormal_vertex:i2,displacementmap_pars_vertex:s2,displacementmap_vertex:r2,emissivemap_fragment:o2,emissivemap_pars_fragment:a2,colorspace_fragment:c2,colorspace_pars_fragment:l2,envmap_fragment:h2,envmap_common_pars_fragment:u2,envmap_pars_fragment:d2,envmap_pars_vertex:f2,envmap_physical_pars_fragment:E2,envmap_vertex:p2,fog_vertex:m2,fog_pars_vertex:g2,fog_fragment:x2,fog_pars_fragment:y2,gradientmap_pars_fragment:M2,lightmap_pars_fragment:v2,lights_lambert_fragment:_2,lights_lambert_pars_fragment:I2,lights_pars_begin:T2,lights_toon_fragment:S2,lights_toon_pars_fragment:b2,lights_phong_fragment:R2,lights_phong_pars_fragment:A2,lights_physical_fragment:U2,lights_physical_pars_fragment:$2,lights_fragment_begin:F2,lights_fragment_maps:k2,lights_fragment_end:H2,logdepthbuf_fragment:w2,logdepthbuf_pars_fragment:P2,logdepthbuf_pars_vertex:G2,logdepthbuf_vertex:V2,map_fragment:C2,map_pars_fragment:N2,map_particle_fragment:O2,map_particle_pars_fragment:D2,metalnessmap_fragment:X2,metalnessmap_pars_fragment:L2,morphinstance_vertex:q2,morphcolor_vertex:W2,morphnormal_vertex:z2,morphtarget_pars_vertex:Y2,morphtarget_vertex:Z2,normal_fragment_begin:Q2,normal_fragment_maps:j2,normal_pars_fragment:B2,normal_pars_vertex:J2,normal_vertex:K2,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:op,premultiplied_alpha_fragment:ap,project_vertex:cp,dithering_fragment:lp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:xp,skinning_pars_vertex:yp,skinning_vertex:Mp,skinnormal_vertex:vp,specularmap_fragment:_p,specularmap_pars_fragment:Ip,tonemapping_fragment:Tp,tonemapping_pars_fragment:Ep,transmission_fragment:Sp,transmission_pars_fragment:bp,uv_pars_fragment:Rp,uv_pars_vertex:Ap,uv_vertex:Up,worldpos_vertex:$p,background_vert:Fp,background_frag:kp,backgroundCube_vert:Hp,backgroundCube_frag:wp,cube_vert:Pp,cube_frag:Gp,depth_vert:Vp,depth_frag:Cp,distanceRGBA_vert:Np,distanceRGBA_frag:Op,equirect_vert:Dp,equirect_frag:Xp,linedashed_vert:Lp,linedashed_frag:qp,meshbasic_vert:Wp,meshbasic_frag:zp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:Qp,meshmatcap_frag:jp,meshnormal_vert:Bp,meshnormal_frag:Jp,meshphong_vert:Kp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:om,shadow_vert:am,shadow_frag:cm,sprite_vert:lm,sprite_frag:hm},l1={common:{diffuse:{value:new A1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new L1},alphaMap:{value:null},alphaMapTransform:{value:new L1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new L1}},envmap:{envMap:{value:null},envMapRotation:{value:new L1},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new L1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new L1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new L1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new L1},normalScale:{value:new x1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new L1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new L1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new L1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new L1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new A1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new A1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new L1},alphaTest:{value:0},uvTransform:{value:new L1}},sprite:{diffuse:{value:new A1(16777215)},opacity:{value:1},center:{value:new x1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new L1},alphaMap:{value:null},alphaMapTransform:{value:new L1},alphaTest:{value:0}}},ze={basic:{uniforms:te([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.fog]),vertexShader:X1.meshbasic_vert,fragmentShader:X1.meshbasic_frag},lambert:{uniforms:te([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,l1.lights,{emissive:{value:new A1(0)}}]),vertexShader:X1.meshlambert_vert,fragmentShader:X1.meshlambert_frag},phong:{uniforms:te([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,l1.lights,{emissive:{value:new A1(0)},specular:{value:new A1(1118481)},shininess:{value:30}}]),vertexShader:X1.meshphong_vert,fragmentShader:X1.meshphong_frag},standard:{uniforms:te([l1.common,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.roughnessmap,l1.metalnessmap,l1.fog,l1.lights,{emissive:{value:new A1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X1.meshphysical_vert,fragmentShader:X1.meshphysical_frag},toon:{uniforms:te([l1.common,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.gradientmap,l1.fog,l1.lights,{emissive:{value:new A1(0)}}]),vertexShader:X1.meshtoon_vert,fragmentShader:X1.meshtoon_frag},matcap:{uniforms:te([l1.common,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,{matcap:{value:null}}]),vertexShader:X1.meshmatcap_vert,fragmentShader:X1.meshmatcap_frag},points:{uniforms:te([l1.points,l1.fog]),vertexShader:X1.points_vert,fragmentShader:X1.points_frag},dashed:{uniforms:te([l1.common,l1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X1.linedashed_vert,fragmentShader:X1.linedashed_frag},depth:{uniforms:te([l1.common,l1.displacementmap]),vertexShader:X1.depth_vert,fragmentShader:X1.depth_frag},normal:{uniforms:te([l1.common,l1.bumpmap,l1.normalmap,l1.displacementmap,{opacity:{value:1}}]),vertexShader:X1.meshnormal_vert,fragmentShader:X1.meshnormal_frag},sprite:{uniforms:te([l1.sprite,l1.fog]),vertexShader:X1.sprite_vert,fragmentShader:X1.sprite_frag},background:{uniforms:{uvTransform:{value:new L1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X1.background_vert,fragmentShader:X1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new L1}},vertexShader:X1.backgroundCube_vert,fragmentShader:X1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X1.cube_vert,fragmentShader:X1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X1.equirect_vert,fragmentShader:X1.equirect_frag},distanceRGBA:{uniforms:te([l1.common,l1.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X1.distanceRGBA_vert,fragmentShader:X1.distanceRGBA_frag},shadow:{uniforms:te([l1.lights,l1.fog,{color:{value:new A1(0)},opacity:{value:1}}]),vertexShader:X1.shadow_vert,fragmentShader:X1.shadow_frag}};ze.physical={uniforms:te([ze.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new L1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new L1},clearcoatNormalScale:{value:new x1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new L1},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new L1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new L1},sheen:{value:0},sheenColor:{value:new A1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new L1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new L1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new L1},transmissionSamplerSize:{value:new x1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new L1},attenuationDistance:{value:0},attenuationColor:{value:new A1(0)},specularColor:{value:new A1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new L1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new L1},anisotropyVector:{value:new x1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new L1}}]),vertexShader:X1.meshphysical_vert,fragmentShader:X1.meshphysical_frag};var Gr={r:0,b:0,g:0},ei=new Qe,um=new rt;function dm(n,t,e,i,s,r,o){let a=new A1(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1,T=x(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){let T=x(_);T&&(T.isCubeTexture||T.mapping===Ho)?(h===void 0&&(h=new nt(new Be(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:rs(ze.backgroundCube.uniforms),vertexShader:ze.backgroundCube.vertexShader,fragmentShader:ze.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ei.copy(_.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(ei)),h.material.toneMapped=et.getTransfer(T.colorSpace)!==dt,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new nt(new be(2,2),new jt({name:"BackgroundMaterial",uniforms:rs(ze.background.uniforms),vertexShader:ze.background.vertexShader,fragmentShader:ze.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=et.getTransfer(T.colorSpace)!==dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Gr,Fh(n)),i.buffers.color.setClear(Gr.r,Gr.g,Gr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m}}function fm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(g,y,F,H,w){let N=!1,P=u(H,F,y);r!==P&&(r=P,l(r.object)),N=f(g,H,F,w),N&&x(g,H,F,w),w!==null&&t.update(w,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,T(g,y,F,H),w!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function c(){return n.createVertexArray()}function l(g){return n.bindVertexArray(g)}function h(g){return n.deleteVertexArray(g)}function u(g,y,F){let H=F.wireframe===!0,w=i[g.id];w===void 0&&(w={},i[g.id]=w);let N=w[y.id];N===void 0&&(N={},w[y.id]=N);let P=N[H];return P===void 0&&(P=d(c()),N[H]=P),P}function d(g){let y=[],F=[],H=[];for(let w=0;w<e;w++)y[w]=0,F[w]=0,H[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:F,attributeDivisors:H,object:g,attributes:{},index:null}}function f(g,y,F,H){let w=r.attributes,N=y.attributes,P=0,z=F.getAttributes();for(let U in z)if(z[U].location>=0){let Z=w[U],q=N[U];if(q===void 0&&(U==="instanceMatrix"&&g.instanceMatrix&&(q=g.instanceMatrix),U==="instanceColor"&&g.instanceColor&&(q=g.instanceColor)),Z===void 0||Z.attribute!==q||q&&Z.data!==q.data)return!0;P++}return r.attributesNum!==P||r.index!==H}function x(g,y,F,H){let w={},N=y.attributes,P=0,z=F.getAttributes();for(let U in z)if(z[U].location>=0){let Z=N[U];Z===void 0&&(U==="instanceMatrix"&&g.instanceMatrix&&(Z=g.instanceMatrix),U==="instanceColor"&&g.instanceColor&&(Z=g.instanceColor));let q={};q.attribute=Z,Z&&Z.data&&(q.data=Z.data),w[U]=q,P++}r.attributes=w,r.attributesNum=P,r.index=H}function v(){let g=r.newAttributes;for(let y=0,F=g.length;y<F;y++)g[y]=0}function m(g){p(g,0)}function p(g,y){let F=r.newAttributes,H=r.enabledAttributes,w=r.attributeDivisors;F[g]=1,H[g]===0&&(n.enableVertexAttribArray(g),H[g]=1),w[g]!==y&&(n.vertexAttribDivisor(g,y),w[g]=y)}function M(){let g=r.newAttributes,y=r.enabledAttributes;for(let F=0,H=y.length;F<H;F++)y[F]!==g[F]&&(n.disableVertexAttribArray(F),y[F]=0)}function _(g,y,F,H,w,N,P){P===!0?n.vertexAttribIPointer(g,y,F,w,N):n.vertexAttribPointer(g,y,F,H,w,N)}function T(g,y,F,H){v();let w=H.attributes,N=F.getAttributes(),P=y.defaultAttributeValues;for(let z in N){let U=N[z];if(U.location>=0){let V=w[z];if(V===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(V=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(V=g.instanceColor)),V!==void 0){let Z=V.normalized,q=V.itemSize,B=t.get(V);if(B===void 0)continue;let i1=B.buffer,X=B.type,W=B.bytesPerElement,t1=X===n.INT||X===n.UNSIGNED_INT||V.gpuType===dl;if(V.isInterleavedBufferAttribute){let s1=V.data,d1=s1.stride,h1=V.offset;if(s1.isInstancedInterleavedBuffer){for(let $1=0;$1<U.locationSize;$1++)p(U.location+$1,s1.meshPerAttribute);g.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=s1.meshPerAttribute*s1.count)}else for(let $1=0;$1<U.locationSize;$1++)m(U.location+$1);n.bindBuffer(n.ARRAY_BUFFER,i1);for(let $1=0;$1<U.locationSize;$1++)_(U.location+$1,q/U.locationSize,X,Z,d1*W,(h1+q/U.locationSize*$1)*W,t1)}else{if(V.isInstancedBufferAttribute){for(let s1=0;s1<U.locationSize;s1++)p(U.location+s1,V.meshPerAttribute);g.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let s1=0;s1<U.locationSize;s1++)m(U.location+s1);n.bindBuffer(n.ARRAY_BUFFER,i1);for(let s1=0;s1<U.locationSize;s1++)_(U.location+s1,q/U.locationSize,X,Z,q*W,q/U.locationSize*s1*W,t1)}}else if(P!==void 0){let Z=P[z];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(U.location,Z);break;case 3:n.vertexAttrib3fv(U.location,Z);break;case 4:n.vertexAttrib4fv(U.location,Z);break;default:n.vertexAttrib1fv(U.location,Z)}}}}M()}function R(){A();for(let g in i){let y=i[g];for(let F in y){let H=y[F];for(let w in H)h(H[w].object),delete H[w];delete y[F]}delete i[g]}}function S(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let F in y){let H=y[F];for(let w in H)h(H[w].object),delete H[w];delete y[F]}delete i[g.id]}function I(g){for(let y in i){let F=i[y];if(F[g.id]===void 0)continue;let H=F[g.id];for(let w in H)h(H[w].object),delete H[w];delete F[g.id]}}function A(){$(),o=!0,r!==s&&(r=s,l(r.object))}function $(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:$,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function pm(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v];for(let v=0;v<d.length;v++)e.update(x,i,d[v])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Ve&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let A=I===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==xn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ye&&!A)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let I=t.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:T,vertexTextures:R,maxSamples:S}}function gm(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ge,a=new L1,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,_=M*4,T=p.clippingState||null;c.value=T,T=h(x,d,_,f);for(let R=0;R!==_;++R)T[R]=e[R];p.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,T=f;_!==v;++_,T+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(m,T),m[T+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function xm(n){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=es:a===Ba&&(o.mapping=ns),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===Ba)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ns(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var uo=class extends lo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zi=4,P0=[.125,.215,.35,.446,.526,.582],oi=20,Fa=new uo,G0=new A1,ka=null,Ha=0,wa=0,Pa=!1,ii=(1+Math.sqrt(5))/2,Wi=1/ii,V0=[new G(-ii,Wi,0),new G(ii,Wi,0),new G(-Wi,0,ii),new G(Wi,0,ii),new G(0,ii,-Wi),new G(0,ii,Wi),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],fo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ka=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ka,Ha,wa),this._renderer.xr.enabled=Pa,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ka=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:me,minFilter:me,generateMipmaps:!1,type:di,format:Ve,colorSpace:On,depthBuffer:!1},s=C0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=C0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ym(r)),this._blurMaterial=Mm(r,t,e)}return s}_compileMaterial(t){let e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,i,s){let a=new qt(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(G0),h.toneMapping=wn,h.autoClear=!1;let f=new je({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),x=new nt(new Be,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(G0),v=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Vr(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=N0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Vr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Fa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=V0[(s-r-1)%V0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*oi-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):oi;m>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);let p=[],M=0;for(let I=0;I<oi;++I){let A=I/v,$=Math.exp(-A*A/2);p.push($),I===0?M+=$:I<m&&(M+=2*$)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-i;let T=this._sizeLods[s],R=3*T*(s>_-Zi?s-_+Zi:0),S=4*(this._cubeSize-T);Vr(e,R,S,3*T,2*T),c.setRenderTarget(e),c.render(u,Fa)}};function ym(n){let t=[],e=[],i=[],s=n,r=n-Zi+1+P0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Zi?c=P0[o-n+Zi-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,v=3,m=2,p=1,M=new Float32Array(v*x*f),_=new Float32Array(m*x*f),T=new Float32Array(p*x*f);for(let S=0;S<f;S++){let I=S%3*2/3-1,A=S>2?0:-1,$=[I,A,0,I+2/3,A,0,I+2/3,A+1,0,I,A,0,I+2/3,A+1,0,I,A+1,0];M.set($,v*x*S),_.set(d,m*x*S);let g=[S,S,S,S,S,S];T.set(g,p*x*S)}let R=new Tt;R.setAttribute("position",new kt(M,v)),R.setAttribute("uv",new kt(_,m)),R.setAttribute("faceIndex",new kt(T,p)),t.push(R),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function C0(n,t,e){let i=new Ce(n,t,e);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mm(n,t,e){let i=new Float32Array(oi),s=new G(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function N0(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function O0(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function vm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ja||c===Ba,h=c===es||c===ns;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new fo(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new fo(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _m(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Im(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let v=f[x];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,x=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let _=0,T=M.length;_<T;_+=3){let R=M[_+0],S=M[_+1],I=M[_+2];d.push(R,S,S,I,I,R)}}else if(x!==void 0){let M=x.array;v=x.version;for(let _=0,T=M.length/3-1;_<T;_+=3){let R=_+0,S=_+1,I=_+2;d.push(R,S,S,I,I,R)}}else return;let m=new(Uh(d)?co:ao)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Tm(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,d*o,x),e.update(f,i,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,i,1)}function u(d,f,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,x);let p=0;for(let M=0;M<x;M++)p+=f[M];for(let M=0;M<v.length;M++)e.update(p,i,v[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Em(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sm(n,t,e){let i=new WeakMap,s=new ft;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let $=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",$)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;f===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let T=a.attributes.position.count*_,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*R*4*u),I=new so(S,T,R,u);I.type=Ye,I.needsUpdate=!0;let A=_*4;for(let g=0;g<u;g++){let y=m[g],F=p[g],H=M[g],w=T*R*4*g;for(let N=0;N<y.count;N++){let P=N*A;f===!0&&(s.fromBufferAttribute(y,N),S[w+P+0]=s.x,S[w+P+1]=s.y,S[w+P+2]=s.z,S[w+P+3]=0),x===!0&&(s.fromBufferAttribute(F,N),S[w+P+4]=s.x,S[w+P+5]=s.y,S[w+P+6]=s.z,S[w+P+7]=0),v===!0&&(s.fromBufferAttribute(H,N),S[w+P+8]=s.x,S[w+P+9]=s.y,S[w+P+10]=s.z,S[w+P+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new x1(T,R)},i.set(a,d),a.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function bm(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var po=class extends ee{constructor(t,e,i,s,r,o,a,c,l,h=Bi){if(h!==Bi&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Bi&&(i=ci),i===void 0&&h===ss&&(i=is),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:oe,this.minFilter=c!==void 0?c:oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hh=new ee,D0=new po(1,1),wh=new so,Ph=new Ac,Gh=new ho,X0=[],L0=[],q0=new Float32Array(16),W0=new Float32Array(9),z0=new Float32Array(4);function cs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=X0[s];if(r===void 0&&(r=new Float32Array(s),X0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Pt(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Gt(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Po(n,t){let e=L0[t];e===void 0&&(e=new Int32Array(t),L0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Am(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pt(e,t))return;n.uniform2fv(this.addr,t),Gt(e,t)}}function Um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pt(e,t))return;n.uniform3fv(this.addr,t),Gt(e,t)}}function $m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pt(e,t))return;n.uniform4fv(this.addr,t),Gt(e,t)}}function Fm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pt(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Gt(e,t)}else{if(Pt(e,i))return;z0.set(i),n.uniformMatrix2fv(this.addr,!1,z0),Gt(e,i)}}function km(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pt(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Gt(e,t)}else{if(Pt(e,i))return;W0.set(i),n.uniformMatrix3fv(this.addr,!1,W0),Gt(e,i)}}function Hm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pt(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Gt(e,t)}else{if(Pt(e,i))return;q0.set(i),n.uniformMatrix4fv(this.addr,!1,q0),Gt(e,i)}}function wm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pt(e,t))return;n.uniform2iv(this.addr,t),Gt(e,t)}}function Gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pt(e,t))return;n.uniform3iv(this.addr,t),Gt(e,t)}}function Vm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pt(e,t))return;n.uniform4iv(this.addr,t),Gt(e,t)}}function Cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pt(e,t))return;n.uniform2uiv(this.addr,t),Gt(e,t)}}function Om(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pt(e,t))return;n.uniform3uiv(this.addr,t),Gt(e,t)}}function Dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pt(e,t))return;n.uniform4uiv(this.addr,t),Gt(e,t)}}function Xm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(D0.compareFunction=Ah,r=D0):r=Hh,e.setTexture2D(t||r,s)}function Lm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ph,s)}function qm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gh,s)}function Wm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wh,s)}function zm(n){switch(n){case 5126:return Rm;case 35664:return Am;case 35665:return Um;case 35666:return $m;case 35674:return Fm;case 35675:return km;case 35676:return Hm;case 5124:case 35670:return wm;case 35667:case 35671:return Pm;case 35668:case 35672:return Gm;case 35669:case 35673:return Vm;case 5125:return Cm;case 36294:return Nm;case 36295:return Om;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Wm}}function Ym(n,t){n.uniform1fv(this.addr,t)}function Zm(n,t){let e=cs(t,this.size,2);n.uniform2fv(this.addr,e)}function Qm(n,t){let e=cs(t,this.size,3);n.uniform3fv(this.addr,e)}function jm(n,t){let e=cs(t,this.size,4);n.uniform4fv(this.addr,e)}function Bm(n,t){let e=cs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jm(n,t){let e=cs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Km(n,t){let e=cs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function t4(n,t){n.uniform1iv(this.addr,t)}function e4(n,t){n.uniform2iv(this.addr,t)}function n4(n,t){n.uniform3iv(this.addr,t)}function i4(n,t){n.uniform4iv(this.addr,t)}function s4(n,t){n.uniform1uiv(this.addr,t)}function r4(n,t){n.uniform2uiv(this.addr,t)}function o4(n,t){n.uniform3uiv(this.addr,t)}function a4(n,t){n.uniform4uiv(this.addr,t)}function c4(n,t,e){let i=this.cache,s=t.length,r=Po(e,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hh,r[o])}function l4(n,t,e){let i=this.cache,s=t.length,r=Po(e,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ph,r[o])}function h4(n,t,e){let i=this.cache,s=t.length,r=Po(e,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gh,r[o])}function u4(n,t,e){let i=this.cache,s=t.length,r=Po(e,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wh,r[o])}function d4(n){switch(n){case 5126:return Ym;case 35664:return Zm;case 35665:return Qm;case 35666:return jm;case 35674:return Bm;case 35675:return Jm;case 35676:return Km;case 5124:case 35670:return t4;case 35667:case 35671:return e4;case 35668:case 35672:return n4;case 35669:case 35673:return i4;case 5125:return s4;case 36294:return r4;case 36295:return o4;case 36296:return a4;case 35678:case 36198:case 36298:case 36306:case 35682:return c4;case 35679:case 36299:case 36307:return l4;case 35680:case 36300:case 36308:case 36293:return h4;case 36289:case 36303:case 36311:case 36292:return u4}}var Uc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}},$c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d4(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ga=/(\w+)(\])?(\[|\.)?/g;function Y0(n,t){n.seq.push(t),n.map[t.id]=t}function f4(n,t,e){let i=n.name,s=i.length;for(Ga.lastIndex=0;;){let r=Ga.exec(i),o=Ga.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Y0(e,l===void 0?new Uc(a,n,t):new $c(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Fc(a),Y0(e,u)),e=u}}}var Ki=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);f4(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Z0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var p4=37297,m4=0;function g4(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function x4(n){let t=et.getPrimaries(et.workingColorSpace),e=et.getPrimaries(n),i;switch(t===e?i="":t===eo&&e===to?i="LinearDisplayP3ToLinearSRGB":t===to&&e===eo&&(i="LinearSRGBToLinearDisplayP3"),n){case On:case wo:return[i,"LinearTransferOETF"];case Rt:case Ml:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Q0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+g4(n.getShaderSource(t),o)}else return s}function y4(n,t){let e=x4(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function M4(n,t){let e;switch(t){case Ad:e="Linear";break;case Ud:e="Reinhard";break;case $d:e="Cineon";break;case Fd:e="ACESFilmic";break;case Hd:e="AgX";break;case wd:e="Neutral";break;case kd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cr=new G;function v4(){et.getLuminanceCoefficients(Cr);let n=Cr.x.toFixed(4),t=Cr.y.toFixed(4),e=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function I4(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function T4(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function As(n){return n!==""}function j0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function B0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E4=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(n){return n.replace(E4,b4)}var S4=new Map;function b4(n,t){let e=X1[t];if(e===void 0){let i=S4.get(t);if(i!==void 0)e=X1[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}var R4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(n){return n.replace(R4,A4)}function A4(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function U4(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function $4(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case Ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F4(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ns&&(t="ENVMAP_MODE_REFRACTION"),t}function k4(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ul:t="ENVMAP_BLENDING_MULTIPLY";break;case bd:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function H4(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function w4(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=U4(e),l=$4(e),h=F4(e),u=k4(e),d=H4(e),f=_4(e),x=I4(r),v=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(As).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(As).join(`
`),p.length>0&&(p+=`
`)):(m=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?X1.tonemapping_pars_fragment:"",e.toneMapping!==wn?M4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",X1.colorspace_pars_fragment,y4("linearToOutputTexel",e.outputColorSpace),v4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),o=kc(o),o=j0(o,e),o=B0(o,e),a=kc(a),a=j0(a,e),a=B0(a,e),o=J0(o),a=J0(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===g0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===g0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+o,T=M+p+a,R=Z0(s,s.VERTEX_SHADER,_),S=Z0(s,s.FRAGMENT_SHADER,T);s.attachShader(v,R),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(y){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(v).trim(),H=s.getShaderInfoLog(R).trim(),w=s.getShaderInfoLog(S).trim(),N=!0,P=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,S);else{let z=Q0(s,R,"vertex"),U=Q0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+F+`
`+z+`
`+U)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||w==="")&&(P=!1);P&&(y.diagnostics={runnable:N,programLog:F,vertexShader:{log:H,prefix:m},fragmentShader:{log:w,prefix:p}})}s.deleteShader(R),s.deleteShader(S),A=new Ki(s,v),$=T4(s,v)}let A;this.getUniforms=function(){return A===void 0&&I(this),A};let $;this.getAttributes=function(){return $===void 0&&I(this),$};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(v,p4)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m4++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=S,this}var P4=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wc(t),e.set(t,i)),i}},wc=class{constructor(t){this.id=P4++,this.code=t,this.usedTimes=0}};function G4(n,t,e,i,s,r,o){let a=new oo,c=new Hc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,x=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,y,F,H,w){let N=H.fog,P=w.geometry,z=g.isMeshStandardMaterial?H.environment:null,U=(g.isMeshStandardMaterial?e:t).get(g.envMap||z),V=U&&U.mapping===Ho?U.image.height:null,Z=v[g.type];g.precision!==null&&(x=s.getMaxPrecision(g.precision),x!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",x,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,B=q!==void 0?q.length:0,i1=0;P.morphAttributes.position!==void 0&&(i1=1),P.morphAttributes.normal!==void 0&&(i1=2),P.morphAttributes.color!==void 0&&(i1=3);let X,W,t1,s1;if(Z){let re=ze[Z];X=re.vertexShader,W=re.fragmentShader}else X=g.vertexShader,W=g.fragmentShader,c.update(g),t1=c.getVertexShaderID(g),s1=c.getFragmentShaderID(g);let d1=n.getRenderTarget(),h1=w.isInstancedMesh===!0,$1=w.isBatchedMesh===!0,O1=!!g.map,H1=!!g.matcap,C=!!U,Ut=!!g.aoMap,q1=!!g.lightMap,z1=!!g.bumpMap,P1=!!g.normalMap,ht=!!g.displacementMap,C1=!!g.emissiveMap,k=!!g.metalnessMap,E=!!g.roughnessMap,Y=g.anisotropy>0,e1=g.clearcoat>0,r1=g.dispersion>0,K=g.iridescence>0,S1=g.sheen>0,u1=g.transmission>0,y1=Y&&!!g.anisotropyMap,j1=e1&&!!g.clearcoatMap,o1=e1&&!!g.clearcoatNormalMap,M1=e1&&!!g.clearcoatRoughnessMap,G1=K&&!!g.iridescenceMap,V1=K&&!!g.iridescenceThicknessMap,v1=S1&&!!g.sheenColorMap,Y1=S1&&!!g.sheenRoughnessMap,N1=!!g.specularMap,at=!!g.specularColorMap,O=!!g.specularIntensityMap,m1=u1&&!!g.transmissionMap,J=u1&&!!g.thicknessMap,n1=!!g.gradientMap,f1=!!g.alphaMap,g1=g.alphaTest>0,Z1=!!g.alphaHash,$t=!!g.extensions,se=wn;g.toneMapped&&(d1===null||d1.isXRRenderTarget===!0)&&(se=n.toneMapping);let B1={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:X,fragmentShader:W,defines:g.defines,customVertexShaderID:t1,customFragmentShaderID:s1,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:x,batching:$1,batchingColor:$1&&w._colorsTexture!==null,instancing:h1,instancingColor:h1&&w.instanceColor!==null,instancingMorph:h1&&w.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:d1===null?n.outputColorSpace:d1.isXRRenderTarget===!0?d1.texture.colorSpace:On,alphaToCoverage:!!g.alphaToCoverage,map:O1,matcap:H1,envMap:C,envMapMode:C&&U.mapping,envMapCubeUVHeight:V,aoMap:Ut,lightMap:q1,bumpMap:z1,normalMap:P1,displacementMap:f&&ht,emissiveMap:C1,normalMapObjectSpace:P1&&g.normalMapType===Cd,normalMapTangentSpace:P1&&g.normalMapType===Rh,metalnessMap:k,roughnessMap:E,anisotropy:Y,anisotropyMap:y1,clearcoat:e1,clearcoatMap:j1,clearcoatNormalMap:o1,clearcoatRoughnessMap:M1,dispersion:r1,iridescence:K,iridescenceMap:G1,iridescenceThicknessMap:V1,sheen:S1,sheenColorMap:v1,sheenRoughnessMap:Y1,specularMap:N1,specularColorMap:at,specularIntensityMap:O,transmission:u1,transmissionMap:m1,thicknessMap:J,gradientMap:n1,opaque:g.transparent===!1&&g.blending===ji&&g.alphaToCoverage===!1,alphaMap:f1,alphaTest:g1,alphaHash:Z1,combine:g.combine,mapUv:O1&&m(g.map.channel),aoMapUv:Ut&&m(g.aoMap.channel),lightMapUv:q1&&m(g.lightMap.channel),bumpMapUv:z1&&m(g.bumpMap.channel),normalMapUv:P1&&m(g.normalMap.channel),displacementMapUv:ht&&m(g.displacementMap.channel),emissiveMapUv:C1&&m(g.emissiveMap.channel),metalnessMapUv:k&&m(g.metalnessMap.channel),roughnessMapUv:E&&m(g.roughnessMap.channel),anisotropyMapUv:y1&&m(g.anisotropyMap.channel),clearcoatMapUv:j1&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:o1&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:M1&&m(g.clearcoatRoughnessMap.channel),iridescenceMapUv:G1&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:V1&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:v1&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Y1&&m(g.sheenRoughnessMap.channel),specularMapUv:N1&&m(g.specularMap.channel),specularColorMapUv:at&&m(g.specularColorMap.channel),specularIntensityMapUv:O&&m(g.specularIntensityMap.channel),transmissionMapUv:m1&&m(g.transmissionMap.channel),thicknessMapUv:J&&m(g.thicknessMap.channel),alphaMapUv:f1&&m(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(P1||Y),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(O1||f1),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:w.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:i1,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:O1&&g.map.isVideoTexture===!0&&et.getTransfer(g.map.colorSpace)===dt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Wt,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$t&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&g.extensions.multiDraw===!0||$1)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return B1.vertexUv1s=l.has(1),B1.vertexUv2s=l.has(2),B1.vertexUv3s=l.has(3),l.clear(),B1}function M(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)y.push(F),y.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(_(y,g),T(y,g),y.push(n.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function _(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function T(g,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.alphaToCoverage&&a.enable(20),g.push(a.mask)}function R(g){let y=v[g.type],F;if(y){let H=ze[y];F=_l.clone(H.uniforms)}else F=g.uniforms;return F}function S(g,y){let F;for(let H=0,w=h.length;H<w;H++){let N=h[H];if(N.cacheKey===y){F=N,++F.usedTimes;break}}return F===void 0&&(F=new w4(n,y,g,r),h.push(F)),F}function I(g){if(--g.usedTimes===0){let y=h.indexOf(g);h[y]=h[h.length-1],h.pop(),g.destroy()}}function A(g){c.remove(g)}function $(){c.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:R,acquireProgram:S,releaseProgram:I,releaseShaderCache:A,programs:h,dispose:$}}function V4(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function C4(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function th(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function eh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,x,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,x,v,m){let p=o(u,d,f,x,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,x,v,m){let p=o(u,d,f,x,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||C4),i.length>1&&i.sort(d||th),s.length>1&&s.sort(d||th)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function N4(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new eh,n.set(i,[o])):s>=r.length?(o=new eh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function O4(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new A1};break;case"SpotLight":e={position:new G,direction:new G,color:new A1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new A1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new A1,groundColor:new A1};break;case"RectAreaLight":e={color:new A1,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function D4(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var X4=0;function L4(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function q4(n){let t=new O4,e=D4(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let s=new G,r=new rt,o=new rt;function a(l){let h=0,u=0,d=0;for(let $=0;$<9;$++)i.probe[$].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,M=0,_=0,T=0,R=0,S=0,I=0;l.sort(L4);for(let $=0,g=l.length;$<g;$++){let y=l[$],F=y.color,H=y.intensity,w=y.distance,N=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=F.r*H,u+=F.g*H,d+=F.b*H;else if(y.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(y.sh.coefficients[P],H);I++}else if(y.isDirectionalLight){let P=t.get(y);if(P.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let z=y.shadow,U=e.get(y);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=y.shadow.matrix,M++}i.directional[f]=P,f++}else if(y.isSpotLight){let P=t.get(y);P.position.setFromMatrixPosition(y.matrixWorld),P.color.copy(F).multiplyScalar(H),P.distance=w,P.coneCos=Math.cos(y.angle),P.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),P.decay=y.decay,i.spot[v]=P;let z=y.shadow;if(y.map&&(i.spotLightMap[R]=y.map,R++,z.updateMatrices(y),y.castShadow&&S++),i.spotLightMatrix[v]=z.matrix,y.castShadow){let U=e.get(y);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=N,T++}v++}else if(y.isRectAreaLight){let P=t.get(y);P.color.copy(F).multiplyScalar(H),P.halfWidth.set(y.width*.5,0,0),P.halfHeight.set(0,y.height*.5,0),i.rectArea[m]=P,m++}else if(y.isPointLight){let P=t.get(y);if(P.color.copy(y.color).multiplyScalar(y.intensity),P.distance=y.distance,P.decay=y.decay,y.castShadow){let z=y.shadow,U=e.get(y);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=N,i.pointShadowMatrix[x]=y.shadow.matrix,_++}i.point[x]=P,x++}else if(y.isHemisphereLight){let P=t.get(y);P.skyColor.copy(y.color).multiplyScalar(H),P.groundColor.copy(y.groundColor).multiplyScalar(H),i.hemi[p]=P,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=l1.LTC_FLOAT_1,i.rectAreaLTC2=l1.LTC_FLOAT_2):(i.rectAreaLTC1=l1.LTC_HALF_1,i.rectAreaLTC2=l1.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==_||A.numSpotShadows!==T||A.numSpotMaps!==R||A.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=T+R-S,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=I,A.directionalLength=f,A.pointLength=x,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=_,A.numSpotShadows=T,A.numSpotMaps=R,A.numLightProbes=I,i.version=X4++)}function c(l,h){let u=0,d=0,f=0,x=0,v=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let _=l[p];if(_.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(_.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let T=i.hemi[v];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function nh(n){let t=new q4(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function W4(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nh(n),t.set(s,[a])):r>=o.length?(a=new nh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Pc=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},z4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y4=`uniform sampler2D shadow_pass;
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
}`;function Z4(n,t,e){let i=new Os,s=new x1,r=new x1,o=new ft,a=new Pc({depthPacking:Vd}),c=new Gc,l={},h=e.maxTextureSize,u={[Pn]:Qt,[Qt]:Pn,[Wt]:Wt},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new x1},radius:{value:4}},vertexShader:z4,fragmentShader:Y4}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Tt;x.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let p=this.type;this.render=function(S,I,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let $=n.getRenderTarget(),g=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Hn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==fn&&this.type===fn,w=p===fn&&this.type!==fn;for(let N=0,P=S.length;N<P;N++){let z=S[N],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();if(s.multiply(V),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,U.mapSize.y=r.y)),U.map===null||H===!0||w===!0){let q=this.type!==fn?{minFilter:oe,magFilter:oe}:{};U.map!==null&&U.map.dispose(),U.map=new Ce(s.x,s.y,q),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let Z=U.getViewportCount();for(let q=0;q<Z;q++){let B=U.getViewport(q);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(o),U.updateMatrices(z,q),i=U.getFrustum(),T(I,A,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===fn&&M(U,A),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget($,g,y)};function M(S,I){let A=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ce(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(I,null,A,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(I,null,A,f,v,null)}function _(S,I,A,$){let g=null,y=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(y!==void 0)g=y;else if(g=A.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let F=g.uuid,H=I.uuid,w=l[F];w===void 0&&(w={},l[F]=w);let N=w[H];N===void 0&&(N=g.clone(),w[H]=N,I.addEventListener("dispose",R)),g=N}if(g.visible=I.visible,g.wireframe=I.wireframe,$===fn?g.side=I.shadowSide!==null?I.shadowSide:I.side:g.side=I.shadowSide!==null?I.shadowSide:u[I.side],g.alphaMap=I.alphaMap,g.alphaTest=I.alphaTest,g.map=I.map,g.clipShadows=I.clipShadows,g.clippingPlanes=I.clippingPlanes,g.clipIntersection=I.clipIntersection,g.displacementMap=I.displacementMap,g.displacementScale=I.displacementScale,g.displacementBias=I.displacementBias,g.wireframeLinewidth=I.wireframeLinewidth,g.linewidth=I.linewidth,A.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let F=n.properties.get(g);F.light=A}return g}function T(S,I,A,$,g){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&g===fn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let H=t.update(S),w=S.material;if(Array.isArray(w)){let N=H.groups;for(let P=0,z=N.length;P<z;P++){let U=N[P],V=w[U.materialIndex];if(V&&V.visible){let Z=_(S,V,$,g);S.onBeforeShadow(n,S,I,A,H,Z,U),n.renderBufferDirect(A,null,H,Z,S,U),S.onAfterShadow(n,S,I,A,H,Z,U)}}}else if(w.visible){let N=_(S,w,$,g);S.onBeforeShadow(n,S,I,A,H,N,null),n.renderBufferDirect(A,null,H,N,S,null),S.onAfterShadow(n,S,I,A,H,N,null)}}let F=S.children;for(let H=0,w=F.length;H<w;H++)T(F[H],I,A,$,g)}function R(S){S.target.removeEventListener("dispose",R);for(let A in l){let $=l[A],g=S.target.uuid;g in $&&($[g].dispose(),delete $[g])}}}var Q4={[La]:qa,[Wa]:Za,[za]:Qa,[ts]:Ya,[qa]:La,[Za]:Wa,[Qa]:za,[Ya]:ts};function j4(n){function t(){let O=!1,m1=new ft,J=null,n1=new ft(0,0,0,0);return{setMask:function(f1){J!==f1&&!O&&(n.colorMask(f1,f1,f1,f1),J=f1)},setLocked:function(f1){O=f1},setClear:function(f1,g1,Z1,$t,se){se===!0&&(f1*=$t,g1*=$t,Z1*=$t),m1.set(f1,g1,Z1,$t),n1.equals(m1)===!1&&(n.clearColor(f1,g1,Z1,$t),n1.copy(m1))},reset:function(){O=!1,J=null,n1.set(-1,0,0,0)}}}function e(){let O=!1,m1=!1,J=null,n1=null,f1=null;return{setReversed:function(g1){m1=g1},setTest:function(g1){g1?t1(n.DEPTH_TEST):s1(n.DEPTH_TEST)},setMask:function(g1){J!==g1&&!O&&(n.depthMask(g1),J=g1)},setFunc:function(g1){if(m1&&(g1=Q4[g1]),n1!==g1){switch(g1){case La:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Wa:n.depthFunc(n.LESS);break;case ts:n.depthFunc(n.LEQUAL);break;case za:n.depthFunc(n.EQUAL);break;case Ya:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}n1=g1}},setLocked:function(g1){O=g1},setClear:function(g1){f1!==g1&&(n.clearDepth(g1),f1=g1)},reset:function(){O=!1,J=null,n1=null,f1=null}}}function i(){let O=!1,m1=null,J=null,n1=null,f1=null,g1=null,Z1=null,$t=null,se=null;return{setTest:function(B1){O||(B1?t1(n.STENCIL_TEST):s1(n.STENCIL_TEST))},setMask:function(B1){m1!==B1&&!O&&(n.stencilMask(B1),m1=B1)},setFunc:function(B1,re,rn){(J!==B1||n1!==re||f1!==rn)&&(n.stencilFunc(B1,re,rn),J=B1,n1=re,f1=rn)},setOp:function(B1,re,rn){(g1!==B1||Z1!==re||$t!==rn)&&(n.stencilOp(B1,re,rn),g1=B1,Z1=re,$t=rn)},setLocked:function(B1){O=B1},setClear:function(B1){se!==B1&&(n.clearStencil(B1),se=B1)},reset:function(){O=!1,m1=null,J=null,n1=null,f1=null,g1=null,Z1=null,$t=null,se=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,d=[],f=null,x=!1,v=null,m=null,p=null,M=null,_=null,T=null,R=null,S=new A1(0,0,0),I=0,A=!1,$=null,g=null,y=null,F=null,H=null,w=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=P>=1):z.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=P>=2);let U=null,V={},Z=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),B=new ft().fromArray(Z),i1=new ft().fromArray(q);function X(O,m1,J,n1){let f1=new Uint8Array(4),g1=n.createTexture();n.bindTexture(O,g1),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z1=0;Z1<J;Z1++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(m1,0,n.RGBA,1,1,n1,0,n.RGBA,n.UNSIGNED_BYTE,f1):n.texImage2D(m1+Z1,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,f1);return g1}let W={};W[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),t1(n.DEPTH_TEST),r.setFunc(ts),q1(!1),z1(a0),t1(n.CULL_FACE),C(Hn);function t1(O){l[O]!==!0&&(n.enable(O),l[O]=!0)}function s1(O){l[O]!==!1&&(n.disable(O),l[O]=!1)}function d1(O,m1){return h[O]!==m1?(n.bindFramebuffer(O,m1),h[O]=m1,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=m1),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=m1),!0):!1}function h1(O,m1){let J=d,n1=!1;if(O){J=u.get(m1),J===void 0&&(J=[],u.set(m1,J));let f1=O.textures;if(J.length!==f1.length||J[0]!==n.COLOR_ATTACHMENT0){for(let g1=0,Z1=f1.length;g1<Z1;g1++)J[g1]=n.COLOR_ATTACHMENT0+g1;J.length=f1.length,n1=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,n1=!0);n1&&n.drawBuffers(J)}function $1(O){return f!==O?(n.useProgram(O),f=O,!0):!1}let O1={[si]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[hd]:n.FUNC_REVERSE_SUBTRACT};O1[ud]=n.MIN,O1[dd]=n.MAX;let H1={[fd]:n.ZERO,[pd]:n.ONE,[md]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[_d]:n.SRC_ALPHA_SATURATE,[Md]:n.DST_COLOR,[xd]:n.DST_ALPHA,[gd]:n.ONE_MINUS_SRC_COLOR,[Xa]:n.ONE_MINUS_SRC_ALPHA,[vd]:n.ONE_MINUS_DST_COLOR,[yd]:n.ONE_MINUS_DST_ALPHA,[Id]:n.CONSTANT_COLOR,[Td]:n.ONE_MINUS_CONSTANT_COLOR,[Ed]:n.CONSTANT_ALPHA,[Sd]:n.ONE_MINUS_CONSTANT_ALPHA};function C(O,m1,J,n1,f1,g1,Z1,$t,se,B1){if(O===Hn){x===!0&&(s1(n.BLEND),x=!1);return}if(x===!1&&(t1(n.BLEND),x=!0),O!==cd){if(O!==v||B1!==A){if((m!==si||_!==si)&&(n.blendEquation(n.FUNC_ADD),m=si,_=si),B1)switch(O){case ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case c0:n.blendFunc(n.ONE,n.ONE);break;case l0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case h0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case c0:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case l0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case h0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}p=null,M=null,T=null,R=null,S.set(0,0,0),I=0,v=O,A=B1}return}f1=f1||m1,g1=g1||J,Z1=Z1||n1,(m1!==m||f1!==_)&&(n.blendEquationSeparate(O1[m1],O1[f1]),m=m1,_=f1),(J!==p||n1!==M||g1!==T||Z1!==R)&&(n.blendFuncSeparate(H1[J],H1[n1],H1[g1],H1[Z1]),p=J,M=n1,T=g1,R=Z1),($t.equals(S)===!1||se!==I)&&(n.blendColor($t.r,$t.g,$t.b,se),S.copy($t),I=se),v=O,A=!1}function Ut(O,m1){O.side===Wt?s1(n.CULL_FACE):t1(n.CULL_FACE);let J=O.side===Qt;m1&&(J=!J),q1(J),O.blending===ji&&O.transparent===!1?C(Hn):C(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);let n1=O.stencilWrite;o.setTest(n1),n1&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?t1(n.SAMPLE_ALPHA_TO_COVERAGE):s1(n.SAMPLE_ALPHA_TO_COVERAGE)}function q1(O){$!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),$=O)}function z1(O){O!==od?(t1(n.CULL_FACE),O!==g&&(O===a0?n.cullFace(n.BACK):O===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):s1(n.CULL_FACE),g=O}function P1(O){O!==y&&(N&&n.lineWidth(O),y=O)}function ht(O,m1,J){O?(t1(n.POLYGON_OFFSET_FILL),(F!==m1||H!==J)&&(n.polygonOffset(m1,J),F=m1,H=J)):s1(n.POLYGON_OFFSET_FILL)}function C1(O){O?t1(n.SCISSOR_TEST):s1(n.SCISSOR_TEST)}function k(O){O===void 0&&(O=n.TEXTURE0+w-1),U!==O&&(n.activeTexture(O),U=O)}function E(O,m1,J){J===void 0&&(U===null?J=n.TEXTURE0+w-1:J=U);let n1=V[J];n1===void 0&&(n1={type:void 0,texture:void 0},V[J]=n1),(n1.type!==O||n1.texture!==m1)&&(U!==J&&(n.activeTexture(J),U=J),n.bindTexture(O,m1||W[O]),n1.type=O,n1.texture=m1)}function Y(){let O=V[U];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function e1(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function r1(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function S1(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function u1(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function y1(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j1(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function o1(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function M1(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G1(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V1(O){B.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),B.copy(O))}function v1(O){i1.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),i1.copy(O))}function Y1(O,m1){let J=c.get(m1);J===void 0&&(J=new WeakMap,c.set(m1,J));let n1=J.get(O);n1===void 0&&(n1=n.getUniformBlockIndex(m1,O.name),J.set(O,n1))}function N1(O,m1){let n1=c.get(m1).get(O);a.get(m1)!==n1&&(n.uniformBlockBinding(m1,n1,O.__bindingPointIndex),a.set(m1,n1))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},U=null,V={},h={},u=new WeakMap,d=[],f=null,x=!1,v=null,m=null,p=null,M=null,_=null,T=null,R=null,S=new A1(0,0,0),I=0,A=!1,$=null,g=null,y=null,F=null,H=null,B.set(0,0,n.canvas.width,n.canvas.height),i1.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:t1,disable:s1,bindFramebuffer:d1,drawBuffers:h1,useProgram:$1,setBlending:C,setMaterial:Ut,setFlipSided:q1,setCullFace:z1,setLineWidth:P1,setPolygonOffset:ht,setScissorTest:C1,activeTexture:k,bindTexture:E,unbindTexture:Y,compressedTexImage2D:e1,compressedTexImage3D:r1,texImage2D:M1,texImage3D:G1,updateUBOMapping:Y1,uniformBlockBinding:N1,texStorage2D:j1,texStorage3D:o1,texSubImage2D:K,texSubImage3D:S1,compressedTexSubImage2D:u1,compressedTexSubImage3D:y1,scissor:V1,viewport:v1,reset:at}}function ih(n,t,e,i){let s=B4(i);switch(e){case _h:return n*t;case Th:return n*t;case Eh:return n*t*2;case ml:return n*t/s.components*s.byteLength;case gl:return n*t/s.components*s.byteLength;case Sh:return n*t*2/s.components*s.byteLength;case xl:return n*t*2/s.components*s.byteLength;case Ih:return n*t*3/s.components*s.byteLength;case Ve:return n*t*4/s.components*s.byteLength;case yl:return n*t*4/s.components*s.byteLength;case zr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(n,16)*Math.max(t,8)/4;case Ka:case ec:return Math.max(n,8)*Math.max(t,8)/2;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jr:case vc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bh:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tc:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function B4(n){switch(n){case xn:case yh:return{byteLength:1,components:1};case Ps:case Mh:case di:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case ci:case dl:case Ye:return{byteLength:4,components:1};case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function J4(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new x1,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(k,E){return f?new OffscreenCanvas(k,E):Vs("canvas")}function v(k,E,Y){let e1=1,r1=C1(k);if((r1.width>Y||r1.height>Y)&&(e1=Y/Math.max(r1.width,r1.height)),e1<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let K=Math.floor(e1*r1.width),S1=Math.floor(e1*r1.height);u===void 0&&(u=x(K,S1));let u1=E?x(K,S1):u;return u1.width=K,u1.height=S1,u1.getContext("2d").drawImage(k,0,0,K,S1),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+r1.width+"x"+r1.height+") to ("+K+"x"+S1+")."),u1}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+r1.width+"x"+r1.height+")."),k;return k}function m(k){return k.generateMipmaps&&k.minFilter!==oe&&k.minFilter!==me}function p(k){n.generateMipmap(k)}function M(k,E,Y,e1,r1=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let K=E;if(E===n.RED&&(Y===n.FLOAT&&(K=n.R32F),Y===n.HALF_FLOAT&&(K=n.R16F),Y===n.UNSIGNED_BYTE&&(K=n.R8)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.R8UI),Y===n.UNSIGNED_SHORT&&(K=n.R16UI),Y===n.UNSIGNED_INT&&(K=n.R32UI),Y===n.BYTE&&(K=n.R8I),Y===n.SHORT&&(K=n.R16I),Y===n.INT&&(K=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(K=n.RG32F),Y===n.HALF_FLOAT&&(K=n.RG16F),Y===n.UNSIGNED_BYTE&&(K=n.RG8)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RG8UI),Y===n.UNSIGNED_SHORT&&(K=n.RG16UI),Y===n.UNSIGNED_INT&&(K=n.RG32UI),Y===n.BYTE&&(K=n.RG8I),Y===n.SHORT&&(K=n.RG16I),Y===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(K=n.RGB16UI),Y===n.UNSIGNED_INT&&(K=n.RGB32UI),Y===n.BYTE&&(K=n.RGB8I),Y===n.SHORT&&(K=n.RGB16I),Y===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),Y===n.UNSIGNED_INT&&(K=n.RGBA32UI),Y===n.BYTE&&(K=n.RGBA8I),Y===n.SHORT&&(K=n.RGBA16I),Y===n.INT&&(K=n.RGBA32I)),E===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),E===n.RGBA){let S1=r1?Kr:et.getTransfer(e1);Y===n.FLOAT&&(K=n.RGBA32F),Y===n.HALF_FLOAT&&(K=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(K=S1===dt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(k,E){let Y;return k?E===null||E===ci||E===is?Y=n.DEPTH24_STENCIL8:E===Ye?Y=n.DEPTH32F_STENCIL8:E===Ps&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ci||E===is?Y=n.DEPTH_COMPONENT24:E===Ye?Y=n.DEPTH_COMPONENT32F:E===Ps&&(Y=n.DEPTH_COMPONENT16),Y}function T(k,E){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==oe&&k.minFilter!==me?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function R(k){let E=k.target;E.removeEventListener("dispose",R),I(E),E.isVideoTexture&&h.delete(E)}function S(k){let E=k.target;E.removeEventListener("dispose",S),$(E)}function I(k){let E=i.get(k);if(E.__webglInit===void 0)return;let Y=k.source,e1=d.get(Y);if(e1){let r1=e1[E.__cacheKey];r1.usedTimes--,r1.usedTimes===0&&A(k),Object.keys(e1).length===0&&d.delete(Y)}i.remove(k)}function A(k){let E=i.get(k);n.deleteTexture(E.__webglTexture);let Y=k.source,e1=d.get(Y);delete e1[E.__cacheKey],o.memory.textures--}function $(k){let E=i.get(k);if(k.depthTexture&&k.depthTexture.dispose(),k.isWebGLCubeRenderTarget)for(let e1=0;e1<6;e1++){if(Array.isArray(E.__webglFramebuffer[e1]))for(let r1=0;r1<E.__webglFramebuffer[e1].length;r1++)n.deleteFramebuffer(E.__webglFramebuffer[e1][r1]);else n.deleteFramebuffer(E.__webglFramebuffer[e1]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[e1])}else{if(Array.isArray(E.__webglFramebuffer))for(let e1=0;e1<E.__webglFramebuffer.length;e1++)n.deleteFramebuffer(E.__webglFramebuffer[e1]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let e1=0;e1<E.__webglColorRenderbuffer.length;e1++)E.__webglColorRenderbuffer[e1]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[e1]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=k.textures;for(let e1=0,r1=Y.length;e1<r1;e1++){let K=i.get(Y[e1]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(Y[e1])}i.remove(k)}let g=0;function y(){g=0}function F(){let k=g;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),g+=1,k}function H(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function w(k,E){let Y=i.get(k);if(k.isVideoTexture&&P1(k),k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){let e1=k.image;if(e1===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(e1.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{i1(Y,k,E);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function N(k,E){let Y=i.get(k);if(k.version>0&&Y.__version!==k.version){i1(Y,k,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function P(k,E){let Y=i.get(k);if(k.version>0&&Y.__version!==k.version){i1(Y,k,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function z(k,E){let Y=i.get(k);if(k.version>0&&Y.__version!==k.version){X(Y,k,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}let U={[gn]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},V={[oe]:n.NEAREST,[Pd]:n.NEAREST_MIPMAP_NEAREST,[yr]:n.NEAREST_MIPMAP_LINEAR,[me]:n.LINEAR,[ca]:n.LINEAR_MIPMAP_NEAREST,[pn]:n.LINEAR_MIPMAP_LINEAR},Z={[Nd]:n.NEVER,[Wd]:n.ALWAYS,[Od]:n.LESS,[Ah]:n.LEQUAL,[Dd]:n.EQUAL,[qd]:n.GEQUAL,[Xd]:n.GREATER,[Ld]:n.NOTEQUAL};function q(k,E){if(E.type===Ye&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===me||E.magFilter===ca||E.magFilter===yr||E.magFilter===pn||E.minFilter===me||E.minFilter===ca||E.minFilter===yr||E.minFilter===pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,U[E.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,U[E.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,U[E.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,V[E.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,V[E.minFilter]),E.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Z[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===oe||E.minFilter!==yr&&E.minFilter!==pn||E.type===Ye&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function B(k,E){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",R));let e1=E.source,r1=d.get(e1);r1===void 0&&(r1={},d.set(e1,r1));let K=H(E);if(K!==k.__cacheKey){r1[K]===void 0&&(r1[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),r1[K].usedTimes++;let S1=r1[k.__cacheKey];S1!==void 0&&(r1[k.__cacheKey].usedTimes--,S1.usedTimes===0&&A(E)),k.__cacheKey=K,k.__webglTexture=r1[K].texture}return Y}function i1(k,E,Y){let e1=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(e1=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(e1=n.TEXTURE_3D);let r1=B(k,E),K=E.source;e.bindTexture(e1,k.__webglTexture,n.TEXTURE0+Y);let S1=i.get(K);if(K.version!==S1.__version||r1===!0){e.activeTexture(n.TEXTURE0+Y);let u1=et.getPrimaries(et.workingColorSpace),y1=E.colorSpace===kn?null:et.getPrimaries(E.colorSpace),j1=E.colorSpace===kn||u1===y1?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j1);let o1=v(E.image,!1,s.maxTextureSize);o1=ht(E,o1);let M1=r.convert(E.format,E.colorSpace),G1=r.convert(E.type),V1=M(E.internalFormat,M1,G1,E.colorSpace,E.isVideoTexture);q(e1,E);let v1,Y1=E.mipmaps,N1=E.isVideoTexture!==!0,at=S1.__version===void 0||r1===!0,O=K.dataReady,m1=T(E,o1);if(E.isDepthTexture)V1=_(E.format===ss,E.type),at&&(N1?e.texStorage2D(n.TEXTURE_2D,1,V1,o1.width,o1.height):e.texImage2D(n.TEXTURE_2D,0,V1,o1.width,o1.height,0,M1,G1,null));else if(E.isDataTexture)if(Y1.length>0){N1&&at&&e.texStorage2D(n.TEXTURE_2D,m1,V1,Y1[0].width,Y1[0].height);for(let J=0,n1=Y1.length;J<n1;J++)v1=Y1[J],N1?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,v1.width,v1.height,M1,G1,v1.data):e.texImage2D(n.TEXTURE_2D,J,V1,v1.width,v1.height,0,M1,G1,v1.data);E.generateMipmaps=!1}else N1?(at&&e.texStorage2D(n.TEXTURE_2D,m1,V1,o1.width,o1.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,o1.width,o1.height,M1,G1,o1.data)):e.texImage2D(n.TEXTURE_2D,0,V1,o1.width,o1.height,0,M1,G1,o1.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N1&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,m1,V1,Y1[0].width,Y1[0].height,o1.depth);for(let J=0,n1=Y1.length;J<n1;J++)if(v1=Y1[J],E.format!==Ve)if(M1!==null)if(N1){if(O)if(E.layerUpdates.size>0){let f1=ih(v1.width,v1.height,E.format,E.type);for(let g1 of E.layerUpdates){let Z1=v1.data.subarray(g1*f1/v1.data.BYTES_PER_ELEMENT,(g1+1)*f1/v1.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,g1,v1.width,v1.height,1,M1,Z1,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,v1.width,v1.height,o1.depth,M1,v1.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,V1,v1.width,v1.height,o1.depth,0,v1.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N1?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,v1.width,v1.height,o1.depth,M1,G1,v1.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,V1,v1.width,v1.height,o1.depth,0,M1,G1,v1.data)}else{N1&&at&&e.texStorage2D(n.TEXTURE_2D,m1,V1,Y1[0].width,Y1[0].height);for(let J=0,n1=Y1.length;J<n1;J++)v1=Y1[J],E.format!==Ve?M1!==null?N1?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,v1.width,v1.height,M1,v1.data):e.compressedTexImage2D(n.TEXTURE_2D,J,V1,v1.width,v1.height,0,v1.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N1?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,v1.width,v1.height,M1,G1,v1.data):e.texImage2D(n.TEXTURE_2D,J,V1,v1.width,v1.height,0,M1,G1,v1.data)}else if(E.isDataArrayTexture)if(N1){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,m1,V1,o1.width,o1.height,o1.depth),O)if(E.layerUpdates.size>0){let J=ih(o1.width,o1.height,E.format,E.type);for(let n1 of E.layerUpdates){let f1=o1.data.subarray(n1*J/o1.data.BYTES_PER_ELEMENT,(n1+1)*J/o1.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,n1,o1.width,o1.height,1,M1,G1,f1)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,o1.width,o1.height,o1.depth,M1,G1,o1.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,V1,o1.width,o1.height,o1.depth,0,M1,G1,o1.data);else if(E.isData3DTexture)N1?(at&&e.texStorage3D(n.TEXTURE_3D,m1,V1,o1.width,o1.height,o1.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,o1.width,o1.height,o1.depth,M1,G1,o1.data)):e.texImage3D(n.TEXTURE_3D,0,V1,o1.width,o1.height,o1.depth,0,M1,G1,o1.data);else if(E.isFramebufferTexture){if(at)if(N1)e.texStorage2D(n.TEXTURE_2D,m1,V1,o1.width,o1.height);else{let J=o1.width,n1=o1.height;for(let f1=0;f1<m1;f1++)e.texImage2D(n.TEXTURE_2D,f1,V1,J,n1,0,M1,G1,null),J>>=1,n1>>=1}}else if(Y1.length>0){if(N1&&at){let J=C1(Y1[0]);e.texStorage2D(n.TEXTURE_2D,m1,V1,J.width,J.height)}for(let J=0,n1=Y1.length;J<n1;J++)v1=Y1[J],N1?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,M1,G1,v1):e.texImage2D(n.TEXTURE_2D,J,V1,M1,G1,v1);E.generateMipmaps=!1}else if(N1){if(at){let J=C1(o1);e.texStorage2D(n.TEXTURE_2D,m1,V1,J.width,J.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,M1,G1,o1)}else e.texImage2D(n.TEXTURE_2D,0,V1,M1,G1,o1);m(E)&&p(e1),S1.__version=K.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function X(k,E,Y){if(E.image.length!==6)return;let e1=B(k,E),r1=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+Y);let K=i.get(r1);if(r1.version!==K.__version||e1===!0){e.activeTexture(n.TEXTURE0+Y);let S1=et.getPrimaries(et.workingColorSpace),u1=E.colorSpace===kn?null:et.getPrimaries(E.colorSpace),y1=E.colorSpace===kn||S1===u1?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,y1);let j1=E.isCompressedTexture||E.image[0].isCompressedTexture,o1=E.image[0]&&E.image[0].isDataTexture,M1=[];for(let n1=0;n1<6;n1++)!j1&&!o1?M1[n1]=v(E.image[n1],!0,s.maxCubemapSize):M1[n1]=o1?E.image[n1].image:E.image[n1],M1[n1]=ht(E,M1[n1]);let G1=M1[0],V1=r.convert(E.format,E.colorSpace),v1=r.convert(E.type),Y1=M(E.internalFormat,V1,v1,E.colorSpace),N1=E.isVideoTexture!==!0,at=K.__version===void 0||e1===!0,O=r1.dataReady,m1=T(E,G1);q(n.TEXTURE_CUBE_MAP,E);let J;if(j1){N1&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,m1,Y1,G1.width,G1.height);for(let n1=0;n1<6;n1++){J=M1[n1].mipmaps;for(let f1=0;f1<J.length;f1++){let g1=J[f1];E.format!==Ve?V1!==null?N1?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,f1,0,0,g1.width,g1.height,V1,g1.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,f1,Y1,g1.width,g1.height,0,g1.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N1?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,f1,0,0,g1.width,g1.height,V1,v1,g1.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,f1,Y1,g1.width,g1.height,0,V1,v1,g1.data)}}}else{if(J=E.mipmaps,N1&&at){J.length>0&&m1++;let n1=C1(M1[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,m1,Y1,n1.width,n1.height)}for(let n1=0;n1<6;n1++)if(o1){N1?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,0,0,0,M1[n1].width,M1[n1].height,V1,v1,M1[n1].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,0,Y1,M1[n1].width,M1[n1].height,0,V1,v1,M1[n1].data);for(let f1=0;f1<J.length;f1++){let Z1=J[f1].image[n1].image;N1?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,f1+1,0,0,Z1.width,Z1.height,V1,v1,Z1.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,f1+1,Y1,Z1.width,Z1.height,0,V1,v1,Z1.data)}}else{N1?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,0,0,0,V1,v1,M1[n1]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,0,Y1,V1,v1,M1[n1]);for(let f1=0;f1<J.length;f1++){let g1=J[f1];N1?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,f1+1,0,0,V1,v1,g1.image[n1]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+n1,f1+1,Y1,V1,v1,g1.image[n1])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),K.__version=r1.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function W(k,E,Y,e1,r1,K){let S1=r.convert(Y.format,Y.colorSpace),u1=r.convert(Y.type),y1=M(Y.internalFormat,S1,u1,Y.colorSpace);if(!i.get(E).__hasExternalTextures){let o1=Math.max(1,E.width>>K),M1=Math.max(1,E.height>>K);r1===n.TEXTURE_3D||r1===n.TEXTURE_2D_ARRAY?e.texImage3D(r1,K,y1,o1,M1,E.depth,0,S1,u1,null):e.texImage2D(r1,K,y1,o1,M1,0,S1,u1,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),z1(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,e1,r1,i.get(Y).__webglTexture,0,q1(E)):(r1===n.TEXTURE_2D||r1>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&r1<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,e1,r1,i.get(Y).__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function t1(k,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,k),E.depthBuffer){let e1=E.depthTexture,r1=e1&&e1.isDepthTexture?e1.type:null,K=_(E.stencilBuffer,r1),S1=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,u1=q1(E);z1(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,u1,K,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,u1,K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,S1,n.RENDERBUFFER,k)}else{let e1=E.textures;for(let r1=0;r1<e1.length;r1++){let K=e1[r1],S1=r.convert(K.format,K.colorSpace),u1=r.convert(K.type),y1=M(K.internalFormat,S1,u1,K.colorSpace),j1=q1(E);Y&&z1(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,j1,y1,E.width,E.height):z1(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j1,y1,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,y1,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function s1(k,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),w(E.depthTexture,0);let e1=i.get(E.depthTexture).__webglTexture,r1=q1(E);if(E.depthTexture.format===Bi)z1(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,e1,0,r1):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,e1,0);else if(E.depthTexture.format===ss)z1(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,e1,0,r1):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,e1,0);else throw new Error("Unknown depthTexture format")}function d1(k){let E=i.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let e1=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),e1){let r1=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,e1.removeEventListener("dispose",r1)};e1.addEventListener("dispose",r1),E.__depthDisposeCallback=r1}E.__boundDepthTexture=e1}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");s1(E.__webglFramebuffer,k)}else if(Y){E.__webglDepthbuffer=[];for(let e1=0;e1<6;e1++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[e1]),E.__webglDepthbuffer[e1]===void 0)E.__webglDepthbuffer[e1]=n.createRenderbuffer(),t1(E.__webglDepthbuffer[e1],k,!1);else{let r1=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[e1];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,r1,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),t1(E.__webglDepthbuffer,k,!1);else{let e1=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,r1=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,r1),n.framebufferRenderbuffer(n.FRAMEBUFFER,e1,n.RENDERBUFFER,r1)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function h1(k,E,Y){let e1=i.get(k);E!==void 0&&W(e1.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&d1(k)}function $1(k){let E=k.texture,Y=i.get(k),e1=i.get(E);k.addEventListener("dispose",S);let r1=k.textures,K=k.isWebGLCubeRenderTarget===!0,S1=r1.length>1;if(S1||(e1.__webglTexture===void 0&&(e1.__webglTexture=n.createTexture()),e1.__version=E.version,o.memory.textures++),K){Y.__webglFramebuffer=[];for(let u1=0;u1<6;u1++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[u1]=[];for(let y1=0;y1<E.mipmaps.length;y1++)Y.__webglFramebuffer[u1][y1]=n.createFramebuffer()}else Y.__webglFramebuffer[u1]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let u1=0;u1<E.mipmaps.length;u1++)Y.__webglFramebuffer[u1]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(S1)for(let u1=0,y1=r1.length;u1<y1;u1++){let j1=i.get(r1[u1]);j1.__webglTexture===void 0&&(j1.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&z1(k)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let u1=0;u1<r1.length;u1++){let y1=r1[u1];Y.__webglColorRenderbuffer[u1]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[u1]);let j1=r.convert(y1.format,y1.colorSpace),o1=r.convert(y1.type),M1=M(y1.internalFormat,j1,o1,y1.colorSpace,k.isXRRenderTarget===!0),G1=q1(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,G1,M1,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+u1,n.RENDERBUFFER,Y.__webglColorRenderbuffer[u1])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),t1(Y.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,e1.__webglTexture),q(n.TEXTURE_CUBE_MAP,E);for(let u1=0;u1<6;u1++)if(E.mipmaps&&E.mipmaps.length>0)for(let y1=0;y1<E.mipmaps.length;y1++)W(Y.__webglFramebuffer[u1][y1],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+u1,y1);else W(Y.__webglFramebuffer[u1],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+u1,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(S1){for(let u1=0,y1=r1.length;u1<y1;u1++){let j1=r1[u1],o1=i.get(j1);e.bindTexture(n.TEXTURE_2D,o1.__webglTexture),q(n.TEXTURE_2D,j1),W(Y.__webglFramebuffer,k,j1,n.COLOR_ATTACHMENT0+u1,n.TEXTURE_2D,0),m(j1)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let u1=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(u1=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(u1,e1.__webglTexture),q(u1,E),E.mipmaps&&E.mipmaps.length>0)for(let y1=0;y1<E.mipmaps.length;y1++)W(Y.__webglFramebuffer[y1],k,E,n.COLOR_ATTACHMENT0,u1,y1);else W(Y.__webglFramebuffer,k,E,n.COLOR_ATTACHMENT0,u1,0);m(E)&&p(u1),e.unbindTexture()}k.depthBuffer&&d1(k)}function O1(k){let E=k.textures;for(let Y=0,e1=E.length;Y<e1;Y++){let r1=E[Y];if(m(r1)){let K=k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,S1=i.get(r1).__webglTexture;e.bindTexture(K,S1),p(K),e.unbindTexture()}}}let H1=[],C=[];function Ut(k){if(k.samples>0){if(z1(k)===!1){let E=k.textures,Y=k.width,e1=k.height,r1=n.COLOR_BUFFER_BIT,K=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S1=i.get(k),u1=E.length>1;if(u1)for(let y1=0;y1<E.length;y1++)e.bindFramebuffer(n.FRAMEBUFFER,S1.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+y1,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,S1.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+y1,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,S1.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,S1.__webglFramebuffer);for(let y1=0;y1<E.length;y1++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(r1|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(r1|=n.STENCIL_BUFFER_BIT)),u1){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,S1.__webglColorRenderbuffer[y1]);let j1=i.get(E[y1]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j1,0)}n.blitFramebuffer(0,0,Y,e1,0,0,Y,e1,r1,n.NEAREST),c===!0&&(H1.length=0,C.length=0,H1.push(n.COLOR_ATTACHMENT0+y1),k.depthBuffer&&k.resolveDepthBuffer===!1&&(H1.push(K),C.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,H1))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),u1)for(let y1=0;y1<E.length;y1++){e.bindFramebuffer(n.FRAMEBUFFER,S1.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+y1,n.RENDERBUFFER,S1.__webglColorRenderbuffer[y1]);let j1=i.get(E[y1]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,S1.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+y1,n.TEXTURE_2D,j1,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,S1.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let E=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function q1(k){return Math.min(s.maxSamples,k.samples)}function z1(k){let E=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function P1(k){let E=o.render.frame;h.get(k)!==E&&(h.set(k,E),k.update())}function ht(k,E){let Y=k.colorSpace,e1=k.format,r1=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==On&&Y!==kn&&(et.getTransfer(Y)===dt?(e1!==Ve||r1!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function C1(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=y,this.setTexture2D=w,this.setTexture2DArray=N,this.setTexture3D=P,this.setTextureCube=z,this.rebindTextures=h1,this.setupRenderTarget=$1,this.updateRenderTargetMipmap=O1,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=d1,this.setupFrameBufferTexture=W,this.useMultisampledRTT=z1}function K4(n,t){function e(i,s=kn){let r,o=et.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.BYTE;if(i===Mh)return n.SHORT;if(i===Ps)return n.UNSIGNED_SHORT;if(i===dl)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===Ye)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===_h)return n.ALPHA;if(i===Ih)return n.RGB;if(i===Ve)return n.RGBA;if(i===Th)return n.LUMINANCE;if(i===Eh)return n.LUMINANCE_ALPHA;if(i===Bi)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===ml)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===Sh)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===yl)return n.RGBA_INTEGER;if(i===zr||i===Yr||i===Zr||i===Qr)if(o===dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ka||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oc||i===ac||i===cc||i===lc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===yc||i===Mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jr||i===vc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jr)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bh||i===Ic||i===Tc||i===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Vc=class extends qt{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ze=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},t5={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t5)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},e5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n5=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new ee,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new jt({vertexShader:e5,fragmentShader:n5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Gn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,v=new Cc,m=e.getContextAttributes(),p=null,M=null,_=[],T=[],R=new x1,S=null,I=new qt;I.layers.enable(1),I.viewport=new ft;let A=new qt;A.layers.enable(2),A.viewport=new ft;let $=[I,A],g=new Vc;g.layers.enable(1),g.layers.enable(2);let y=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let W=_[X];return W===void 0&&(W=new Fs,_[X]=W),W.getTargetRaySpace()},this.getControllerGrip=function(X){let W=_[X];return W===void 0&&(W=new Fs,_[X]=W),W.getGripSpace()},this.getHand=function(X){let W=_[X];return W===void 0&&(W=new Fs,_[X]=W),W.getHandSpace()};function H(X){let W=T.indexOf(X.inputSource);if(W===-1)return;let t1=_[W];t1!==void 0&&(t1.update(X.inputSource,X.frame,l||o),t1.dispatchEvent({type:X.type,data:X.inputSource}))}function w(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",N);for(let X=0;X<_.length;X++){let W=T[X];W!==null&&(T[X]=null,_[X].disconnect(W))}y=null,F=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,i1.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",w),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ce(f.framebufferWidth,f.framebufferHeight,{format:Ve,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,t1=null,s1=null;m.depth&&(s1=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=m.stencil?ss:Bi,t1=m.stencil?is:ci);let d1={colorFormat:e.RGBA8,depthFormat:s1,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(d1),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ce(d.textureWidth,d.textureHeight,{format:Ve,type:xn,depthTexture:new po(d.textureWidth,d.textureHeight,t1,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),i1.setContext(s),i1.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(X){for(let W=0;W<X.removed.length;W++){let t1=X.removed[W],s1=T.indexOf(t1);s1>=0&&(T[s1]=null,_[s1].disconnect(t1))}for(let W=0;W<X.added.length;W++){let t1=X.added[W],s1=T.indexOf(t1);if(s1===-1){for(let h1=0;h1<_.length;h1++)if(h1>=T.length){T.push(t1),s1=h1;break}else if(T[h1]===null){T[h1]=t1,s1=h1;break}if(s1===-1)break}let d1=_[s1];d1&&d1.connect(t1)}}let P=new G,z=new G;function U(X,W,t1){P.setFromMatrixPosition(W.matrixWorld),z.setFromMatrixPosition(t1.matrixWorld);let s1=P.distanceTo(z),d1=W.projectionMatrix.elements,h1=t1.projectionMatrix.elements,$1=d1[14]/(d1[10]-1),O1=d1[14]/(d1[10]+1),H1=(d1[9]+1)/d1[5],C=(d1[9]-1)/d1[5],Ut=(d1[8]-1)/d1[0],q1=(h1[8]+1)/h1[0],z1=$1*Ut,P1=$1*q1,ht=s1/(-Ut+q1),C1=ht*-Ut;if(W.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(C1),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),d1[10]===-1)X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let k=$1+ht,E=O1+ht,Y=z1-C1,e1=P1+(s1-C1),r1=H1*O1/E*k,K=C*O1/E*k;X.projectionMatrix.makePerspective(Y,e1,r1,K,k,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function V(X,W){W===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(W.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let W=X.near,t1=X.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(t1=v.depthFar)),g.near=A.near=I.near=W,g.far=A.far=I.far=t1,(y!==g.near||F!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),y=g.near,F=g.far);let s1=X.parent,d1=g.cameras;V(g,s1);for(let h1=0;h1<d1.length;h1++)V(d1[h1],s1);d1.length===2?U(g,I,A):g.projectionMatrix.copy(I.projectionMatrix),Z(X,g,s1)};function Z(X,W,t1){t1===null?X.matrix.copy(W.matrixWorld):(X.matrix.copy(t1.matrixWorld),X.matrix.invert(),X.matrix.multiply(W.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Gs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(g)};let q=null;function B(X,W){if(h=W.getViewerPose(l||o),x=W,h!==null){let t1=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let s1=!1;t1.length!==g.cameras.length&&(g.cameras.length=0,s1=!0);for(let h1=0;h1<t1.length;h1++){let $1=t1[h1],O1=null;if(f!==null)O1=f.getViewport($1);else{let C=u.getViewSubImage(d,$1);O1=C.viewport,h1===0&&(t.setRenderTargetTextures(M,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(M))}let H1=$[h1];H1===void 0&&(H1=new qt,H1.layers.enable(h1),H1.viewport=new ft,$[h1]=H1),H1.matrix.fromArray($1.transform.matrix),H1.matrix.decompose(H1.position,H1.quaternion,H1.scale),H1.projectionMatrix.fromArray($1.projectionMatrix),H1.projectionMatrixInverse.copy(H1.projectionMatrix).invert(),H1.viewport.set(O1.x,O1.y,O1.width,O1.height),h1===0&&(g.matrix.copy(H1.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),s1===!0&&g.cameras.push(H1)}let d1=s.enabledFeatures;if(d1&&d1.includes("depth-sensing")){let h1=u.getDepthInformation(t1[0]);h1&&h1.isValid&&h1.texture&&v.init(t,h1,s.renderState)}}for(let t1=0;t1<_.length;t1++){let s1=T[t1],d1=_[t1];s1!==null&&d1!==void 0&&d1.update(s1,W,l||o)}q&&q(X,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),x=null}let i1=new kh;i1.setAnimationLoop(B),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}},ni=new Qe,i5=new rt;function s5(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Fh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),_=M.envMap,T=M.envMapRotation;_&&(m.envMap.value=_,ni.copy(T),ni.x*=-1,ni.y*=-1,ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(i5.makeRotationFromEuler(ni)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r5(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let T=_.program;i.uniformBlockBinding(M,T)}function l(M,_){let T=s[M.id];T===void 0&&(x(M),T=h(M),s[M.id]=T,M.addEventListener("dispose",m));let R=_.program;i.updateUBOMapping(M,R);let S=t.render.frame;r[M.id]!==S&&(d(M),r[M.id]=S)}function h(M){let _=u();M.__bindingPointIndex=_;let T=n.createBuffer(),R=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,R,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,T),T}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=s[M.id],T=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,I=T.length;S<I;S++){let A=Array.isArray(T[S])?T[S]:[T[S]];for(let $=0,g=A.length;$<g;$++){let y=A[$];if(f(y,S,$,R)===!0){let F=y.__offset,H=Array.isArray(y.value)?y.value:[y.value],w=0;for(let N=0;N<H.length;N++){let P=H[N],z=v(P);typeof P=="number"||typeof P=="boolean"?(y.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,F+w,y.__data)):P.isMatrix3?(y.__data[0]=P.elements[0],y.__data[1]=P.elements[1],y.__data[2]=P.elements[2],y.__data[3]=0,y.__data[4]=P.elements[3],y.__data[5]=P.elements[4],y.__data[6]=P.elements[5],y.__data[7]=0,y.__data[8]=P.elements[6],y.__data[9]=P.elements[7],y.__data[10]=P.elements[8],y.__data[11]=0):(P.toArray(y.__data,w),w+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,_,T,R){let S=M.value,I=_+"_"+T;if(R[I]===void 0)return typeof S=="number"||typeof S=="boolean"?R[I]=S:R[I]=S.clone(),!0;{let A=R[I];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return R[I]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function x(M){let _=M.uniforms,T=0,R=16;for(let I=0,A=_.length;I<A;I++){let $=Array.isArray(_[I])?_[I]:[_[I]];for(let g=0,y=$.length;g<y;g++){let F=$[g],H=Array.isArray(F.value)?F.value:[F.value];for(let w=0,N=H.length;w<N;w++){let P=H[w],z=v(P),U=T%R,V=U%z.boundary,Z=U+V;T+=V,Z!==0&&R-Z<z.storage&&(T+=R-Z),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=T,T+=z.storage}}}let S=T%R;return S>0&&(T+=R-S),M.__size=T,M.__cache={},this}function v(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let T=o.indexOf(_.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var mo=class{constructor(t={}){let{canvas:e=lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),x=new Int32Array(4),v=null,m=null,p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this.toneMapping=wn,this.toneMappingExposure=1;let _=this,T=!1,R=0,S=0,I=null,A=-1,$=null,g=new ft,y=new ft,F=null,H=new A1(0),w=0,N=e.width,P=e.height,z=1,U=null,V=null,Z=new ft(0,0,N,P),q=new ft(0,0,N,P),B=!1,i1=new Os,X=!1,W=!1,t1=new rt,s1=new rt,d1=new G,h1=new ft,$1={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O1=!1;function H1(){return I===null?z:1}let C=i;function Ut(b,D){return e.getContext(b,D)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",n1,!1),e.addEventListener("webglcontextrestored",f1,!1),e.addEventListener("webglcontextcreationerror",g1,!1),C===null){let D="webgl2";if(C=Ut(D,b),C===null)throw Ut(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let q1,z1,P1,ht,C1,k,E,Y,e1,r1,K,S1,u1,y1,j1,o1,M1,G1,V1,v1,Y1,N1,at,O;function m1(){q1=new _m(C),q1.init(),N1=new K4(C,q1),z1=new mm(C,q1,t,N1),P1=new j4(C),z1.reverseDepthBuffer&&P1.buffers.depth.setReversed(!0),ht=new Em(C),C1=new V4,k=new J4(C,q1,P1,C1,z1,N1,ht),E=new xm(_),Y=new vm(_),e1=new Ff(C),at=new fm(C,e1),r1=new Im(C,e1,ht,at),K=new bm(C,r1,e1,ht),V1=new Sm(C,z1,k),o1=new gm(C1),S1=new G4(_,E,Y,q1,z1,at,o1),u1=new s5(_,C1),y1=new N4,j1=new W4(q1),G1=new dm(_,E,Y,P1,K,d,c),M1=new Z4(_,K,z1),O=new r5(C,ht,z1,P1),v1=new pm(C,q1,ht),Y1=new Tm(C,q1,ht),ht.programs=S1.programs,_.capabilities=z1,_.extensions=q1,_.properties=C1,_.renderLists=y1,_.shadowMap=M1,_.state=P1,_.info=ht}m1();let J=new Nc(_,C);this.xr=J,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=q1.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=q1.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(N,P,!1))},this.getSize=function(b){return b.set(N,P)},this.setSize=function(b,D,Q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=b,P=D,e.width=Math.floor(b*z),e.height=Math.floor(D*z),Q===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(N*z,P*z).floor()},this.setDrawingBufferSize=function(b,D,Q){N=b,P=D,z=Q,e.width=Math.floor(b*Q),e.height=Math.floor(D*Q),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(g)},this.getViewport=function(b){return b.copy(Z)},this.setViewport=function(b,D,Q,j){b.isVector4?Z.set(b.x,b.y,b.z,b.w):Z.set(b,D,Q,j),P1.viewport(g.copy(Z).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(q)},this.setScissor=function(b,D,Q,j){b.isVector4?q.set(b.x,b.y,b.z,b.w):q.set(b,D,Q,j),P1.scissor(y.copy(q).multiplyScalar(z).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(b){P1.setScissorTest(B=b)},this.setOpaqueSort=function(b){U=b},this.setTransparentSort=function(b){V=b},this.getClearColor=function(b){return b.copy(G1.getClearColor())},this.setClearColor=function(){G1.setClearColor.apply(G1,arguments)},this.getClearAlpha=function(){return G1.getClearAlpha()},this.setClearAlpha=function(){G1.setClearAlpha.apply(G1,arguments)},this.clear=function(b=!0,D=!0,Q=!0){let j=0;if(b){let L=!1;if(I!==null){let a1=I.texture.format;L=a1===yl||a1===xl||a1===gl}if(L){let a1=I.texture.type,p1=a1===xn||a1===ci||a1===Ps||a1===is||a1===fl||a1===pl,_1=G1.getClearColor(),I1=G1.getClearAlpha(),F1=_1.r,w1=_1.g,b1=_1.b;p1?(f[0]=F1,f[1]=w1,f[2]=b1,f[3]=I1,C.clearBufferuiv(C.COLOR,0,f)):(x[0]=F1,x[1]=w1,x[2]=b1,x[3]=I1,C.clearBufferiv(C.COLOR,0,x))}else j|=C.COLOR_BUFFER_BIT}D&&(j|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Q&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",n1,!1),e.removeEventListener("webglcontextrestored",f1,!1),e.removeEventListener("webglcontextcreationerror",g1,!1),y1.dispose(),j1.dispose(),C1.dispose(),E.dispose(),Y.dispose(),K.dispose(),at.dispose(),O.dispose(),S1.dispose(),J.dispose(),J.removeEventListener("sessionstart",Bl),J.removeEventListener("sessionend",Jl),Yn.stop()};function n1(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function f1(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=ht.autoReset,D=M1.enabled,Q=M1.autoUpdate,j=M1.needsUpdate,L=M1.type;m1(),ht.autoReset=b,M1.enabled=D,M1.autoUpdate=Q,M1.needsUpdate=j,M1.type=L}function g1(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Z1(b){let D=b.target;D.removeEventListener("dispose",Z1),$t(D)}function $t(b){se(b),C1.remove(b)}function se(b){let D=C1.get(b).programs;D!==void 0&&(D.forEach(function(Q){S1.releaseProgram(Q)}),b.isShaderMaterial&&S1.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,Q,j,L,a1){D===null&&(D=$1);let p1=L.isMesh&&L.matrixWorld.determinant()<0,_1=nd(b,D,Q,j,L);P1.setMaterial(j,p1);let I1=Q.index,F1=1;if(j.wireframe===!0){if(I1=r1.getWireframeAttribute(Q),I1===void 0)return;F1=2}let w1=Q.drawRange,b1=Q.attributes.position,st=w1.start*F1,ut=(w1.start+w1.count)*F1;a1!==null&&(st=Math.max(st,a1.start*F1),ut=Math.min(ut,(a1.start+a1.count)*F1)),I1!==null?(st=Math.max(st,0),ut=Math.min(ut,I1.count)):b1!=null&&(st=Math.max(st,0),ut=Math.min(ut,b1.count));let It=ut-st;if(It<0||It===1/0)return;at.setup(L,j,_1,Q,I1);let ue,K1=v1;if(I1!==null&&(ue=e1.get(I1),K1=Y1,K1.setIndex(ue)),L.isMesh)j.wireframe===!0?(P1.setLineWidth(j.wireframeLinewidth*H1()),K1.setMode(C.LINES)):K1.setMode(C.TRIANGLES);else if(L.isLine){let R1=j.linewidth;R1===void 0&&(R1=1),P1.setLineWidth(R1*H1()),L.isLineSegments?K1.setMode(C.LINES):L.isLineLoop?K1.setMode(C.LINE_LOOP):K1.setMode(C.LINE_STRIP)}else L.isPoints?K1.setMode(C.POINTS):L.isSprite&&K1.setMode(C.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)K1.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(q1.get("WEBGL_multi_draw"))K1.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let R1=L._multiDrawStarts,Xt=L._multiDrawCounts,tt=L._multiDrawCount,ke=I1?e1.get(I1).bytesPerElement:1,Fi=C1.get(j).currentProgram.getUniforms();for(let de=0;de<tt;de++)Fi.setValue(C,"_gl_DrawID",de),K1.render(R1[de]/ke,Xt[de])}else if(L.isInstancedMesh)K1.renderInstances(st,It,L.count);else if(Q.isInstancedBufferGeometry){let R1=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Xt=Math.min(Q.instanceCount,R1);K1.renderInstances(st,It,Xt)}else K1.render(st,It)};function B1(b,D,Q){b.transparent===!0&&b.side===Wt&&b.forceSinglePass===!1?(b.side=Qt,b.needsUpdate=!0,xr(b,D,Q),b.side=Pn,b.needsUpdate=!0,xr(b,D,Q),b.side=Wt):xr(b,D,Q)}this.compile=function(b,D,Q=null){Q===null&&(Q=b),m=j1.get(Q),m.init(D),M.push(m),Q.traverseVisible(function(L){L.isLight&&L.layers.test(D.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),b!==Q&&b.traverseVisible(function(L){L.isLight&&L.layers.test(D.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),m.setupLights();let j=new Set;return b.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let a1=L.material;if(a1)if(Array.isArray(a1))for(let p1=0;p1<a1.length;p1++){let _1=a1[p1];B1(_1,Q,L),j.add(_1)}else B1(a1,Q,L),j.add(a1)}),M.pop(),m=null,j},this.compileAsync=function(b,D,Q=null){let j=this.compile(b,D,Q);return new Promise(L=>{function a1(){if(j.forEach(function(p1){C1.get(p1).currentProgram.isReady()&&j.delete(p1)}),j.size===0){L(b);return}setTimeout(a1,10)}q1.get("KHR_parallel_shader_compile")!==null?a1():setTimeout(a1,10)})};let re=null;function rn(b){re&&re(b)}function Bl(){Yn.stop()}function Jl(){Yn.start()}let Yn=new kh;Yn.setAnimationLoop(rn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(b){re=b,J.setAnimationLoop(b),b===null?Yn.stop():Yn.start()},J.addEventListener("sessionstart",Bl),J.addEventListener("sessionend",Jl),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(D),D=J.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,D,I),m=j1.get(b,M.length),m.init(D),M.push(m),s1.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),i1.setFromProjectionMatrix(s1),W=this.localClippingEnabled,X=o1.init(this.clippingPlanes,W),v=y1.get(b,p.length),v.init(),p.push(v),J.enabled===!0&&J.isPresenting===!0){let a1=_.xr.getDepthSensingMesh();a1!==null&&na(a1,D,-1/0,_.sortObjects)}na(b,D,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(U,V),O1=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,O1&&G1.addToRenderList(v,b),this.info.render.frame++,X===!0&&o1.beginShadows();let Q=m.state.shadowsArray;M1.render(Q,b,D),X===!0&&o1.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=v.opaque,L=v.transmissive;if(m.setupLights(),D.isArrayCamera){let a1=D.cameras;if(L.length>0)for(let p1=0,_1=a1.length;p1<_1;p1++){let I1=a1[p1];t0(j,L,b,I1)}O1&&G1.render(b);for(let p1=0,_1=a1.length;p1<_1;p1++){let I1=a1[p1];Kl(v,b,I1,I1.viewport)}}else L.length>0&&t0(j,L,b,D),O1&&G1.render(b),Kl(v,b,D);I!==null&&(k.updateMultisampleRenderTarget(I),k.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(_,b,D),at.resetDefaultState(),A=-1,$=null,M.pop(),M.length>0?(m=M[M.length-1],X===!0&&o1.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function na(b,D,Q,j){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||i1.intersectsSprite(b)){j&&h1.setFromMatrixPosition(b.matrixWorld).applyMatrix4(s1);let p1=K.update(b),_1=b.material;_1.visible&&v.push(b,p1,_1,Q,h1.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||i1.intersectsObject(b))){let p1=K.update(b),_1=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),h1.copy(b.boundingSphere.center)):(p1.boundingSphere===null&&p1.computeBoundingSphere(),h1.copy(p1.boundingSphere.center)),h1.applyMatrix4(b.matrixWorld).applyMatrix4(s1)),Array.isArray(_1)){let I1=p1.groups;for(let F1=0,w1=I1.length;F1<w1;F1++){let b1=I1[F1],st=_1[b1.materialIndex];st&&st.visible&&v.push(b,p1,st,Q,h1.z,b1)}}else _1.visible&&v.push(b,p1,_1,Q,h1.z,null)}}let a1=b.children;for(let p1=0,_1=a1.length;p1<_1;p1++)na(a1[p1],D,Q,j)}function Kl(b,D,Q,j){let L=b.opaque,a1=b.transmissive,p1=b.transparent;m.setupLightsView(Q),X===!0&&o1.setGlobalState(_.clippingPlanes,Q),j&&P1.viewport(g.copy(j)),L.length>0&&gr(L,D,Q),a1.length>0&&gr(a1,D,Q),p1.length>0&&gr(p1,D,Q),P1.buffers.depth.setTest(!0),P1.buffers.depth.setMask(!0),P1.buffers.color.setMask(!0),P1.setPolygonOffset(!1)}function t0(b,D,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Ce(1,1,{generateMipmaps:!0,type:q1.has("EXT_color_buffer_half_float")||q1.has("EXT_color_buffer_float")?di:xn,minFilter:pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let a1=m.state.transmissionRenderTarget[j.id],p1=j.viewport||g;a1.setSize(p1.z,p1.w);let _1=_.getRenderTarget();_.setRenderTarget(a1),_.getClearColor(H),w=_.getClearAlpha(),w<1&&_.setClearColor(16777215,.5),_.clear(),O1&&G1.render(Q);let I1=_.toneMapping;_.toneMapping=wn;let F1=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),X===!0&&o1.setGlobalState(_.clippingPlanes,j),gr(b,Q,j),k.updateMultisampleRenderTarget(a1),k.updateRenderTargetMipmap(a1),q1.has("WEBGL_multisampled_render_to_texture")===!1){let w1=!1;for(let b1=0,st=D.length;b1<st;b1++){let ut=D[b1],It=ut.object,ue=ut.geometry,K1=ut.material,R1=ut.group;if(K1.side===Wt&&It.layers.test(j.layers)){let Xt=K1.side;K1.side=Qt,K1.needsUpdate=!0,e0(It,Q,j,ue,K1,R1),K1.side=Xt,K1.needsUpdate=!0,w1=!0}}w1===!0&&(k.updateMultisampleRenderTarget(a1),k.updateRenderTargetMipmap(a1))}_.setRenderTarget(_1),_.setClearColor(H,w),F1!==void 0&&(j.viewport=F1),_.toneMapping=I1}function gr(b,D,Q){let j=D.isScene===!0?D.overrideMaterial:null;for(let L=0,a1=b.length;L<a1;L++){let p1=b[L],_1=p1.object,I1=p1.geometry,F1=j===null?p1.material:j,w1=p1.group;_1.layers.test(Q.layers)&&e0(_1,D,Q,I1,F1,w1)}}function e0(b,D,Q,j,L,a1){b.onBeforeRender(_,D,Q,j,L,a1),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),L.onBeforeRender(_,D,Q,j,b,a1),L.transparent===!0&&L.side===Wt&&L.forceSinglePass===!1?(L.side=Qt,L.needsUpdate=!0,_.renderBufferDirect(Q,D,j,L,b,a1),L.side=Pn,L.needsUpdate=!0,_.renderBufferDirect(Q,D,j,L,b,a1),L.side=Wt):_.renderBufferDirect(Q,D,j,L,b,a1),b.onAfterRender(_,D,Q,j,L,a1)}function xr(b,D,Q){D.isScene!==!0&&(D=$1);let j=C1.get(b),L=m.state.lights,a1=m.state.shadowsArray,p1=L.state.version,_1=S1.getParameters(b,L.state,a1,D,Q),I1=S1.getProgramCacheKey(_1),F1=j.programs;j.environment=b.isMeshStandardMaterial?D.environment:null,j.fog=D.fog,j.envMap=(b.isMeshStandardMaterial?Y:E).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,F1===void 0&&(b.addEventListener("dispose",Z1),F1=new Map,j.programs=F1);let w1=F1.get(I1);if(w1!==void 0){if(j.currentProgram===w1&&j.lightsStateVersion===p1)return i0(b,_1),w1}else _1.uniforms=S1.getUniforms(b),b.onBeforeCompile(_1,_),w1=S1.acquireProgram(_1,I1),F1.set(I1,w1),j.uniforms=_1.uniforms;let b1=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(b1.clippingPlanes=o1.uniform),i0(b,_1),j.needsLights=sd(b),j.lightsStateVersion=p1,j.needsLights&&(b1.ambientLightColor.value=L.state.ambient,b1.lightProbe.value=L.state.probe,b1.directionalLights.value=L.state.directional,b1.directionalLightShadows.value=L.state.directionalShadow,b1.spotLights.value=L.state.spot,b1.spotLightShadows.value=L.state.spotShadow,b1.rectAreaLights.value=L.state.rectArea,b1.ltc_1.value=L.state.rectAreaLTC1,b1.ltc_2.value=L.state.rectAreaLTC2,b1.pointLights.value=L.state.point,b1.pointLightShadows.value=L.state.pointShadow,b1.hemisphereLights.value=L.state.hemi,b1.directionalShadowMap.value=L.state.directionalShadowMap,b1.directionalShadowMatrix.value=L.state.directionalShadowMatrix,b1.spotShadowMap.value=L.state.spotShadowMap,b1.spotLightMatrix.value=L.state.spotLightMatrix,b1.spotLightMap.value=L.state.spotLightMap,b1.pointShadowMap.value=L.state.pointShadowMap,b1.pointShadowMatrix.value=L.state.pointShadowMatrix),j.currentProgram=w1,j.uniformsList=null,w1}function n0(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Ki.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function i0(b,D){let Q=C1.get(b);Q.outputColorSpace=D.outputColorSpace,Q.batching=D.batching,Q.batchingColor=D.batchingColor,Q.instancing=D.instancing,Q.instancingColor=D.instancingColor,Q.instancingMorph=D.instancingMorph,Q.skinning=D.skinning,Q.morphTargets=D.morphTargets,Q.morphNormals=D.morphNormals,Q.morphColors=D.morphColors,Q.morphTargetsCount=D.morphTargetsCount,Q.numClippingPlanes=D.numClippingPlanes,Q.numIntersection=D.numClipIntersection,Q.vertexAlphas=D.vertexAlphas,Q.vertexTangents=D.vertexTangents,Q.toneMapping=D.toneMapping}function nd(b,D,Q,j,L){D.isScene!==!0&&(D=$1),k.resetTextureUnits();let a1=D.fog,p1=j.isMeshStandardMaterial?D.environment:null,_1=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:On,I1=(j.isMeshStandardMaterial?Y:E).get(j.envMap||p1),F1=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,w1=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),b1=!!Q.morphAttributes.position,st=!!Q.morphAttributes.normal,ut=!!Q.morphAttributes.color,It=wn;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(It=_.toneMapping);let ue=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,K1=ue!==void 0?ue.length:0,R1=C1.get(j),Xt=m.state.lights;if(X===!0&&(W===!0||b!==$)){let Te=b===$&&j.id===A;o1.setState(j,b,Te)}let tt=!1;j.version===R1.__version?(R1.needsLights&&R1.lightsStateVersion!==Xt.state.version||R1.outputColorSpace!==_1||L.isBatchedMesh&&R1.batching===!1||!L.isBatchedMesh&&R1.batching===!0||L.isBatchedMesh&&R1.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&R1.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&R1.instancing===!1||!L.isInstancedMesh&&R1.instancing===!0||L.isSkinnedMesh&&R1.skinning===!1||!L.isSkinnedMesh&&R1.skinning===!0||L.isInstancedMesh&&R1.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&R1.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&R1.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&R1.instancingMorph===!1&&L.morphTexture!==null||R1.envMap!==I1||j.fog===!0&&R1.fog!==a1||R1.numClippingPlanes!==void 0&&(R1.numClippingPlanes!==o1.numPlanes||R1.numIntersection!==o1.numIntersection)||R1.vertexAlphas!==F1||R1.vertexTangents!==w1||R1.morphTargets!==b1||R1.morphNormals!==st||R1.morphColors!==ut||R1.toneMapping!==It||R1.morphTargetsCount!==K1)&&(tt=!0):(tt=!0,R1.__version=j.version);let ke=R1.currentProgram;tt===!0&&(ke=xr(j,D,L));let Fi=!1,de=!1,ia=!1,bt=ke.getUniforms(),Sn=R1.uniforms;if(P1.useProgram(ke.program)&&(Fi=!0,de=!0,ia=!0),j.id!==A&&(A=j.id,de=!0),Fi||$!==b){z1.reverseDepthBuffer?(t1.copy(b.projectionMatrix),uf(t1),df(t1),bt.setValue(C,"projectionMatrix",t1)):bt.setValue(C,"projectionMatrix",b.projectionMatrix),bt.setValue(C,"viewMatrix",b.matrixWorldInverse);let Te=bt.map.cameraPosition;Te!==void 0&&Te.setValue(C,d1.setFromMatrixPosition(b.matrixWorld)),z1.logarithmicDepthBuffer&&bt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&bt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,de=!0,ia=!0)}if(L.isSkinnedMesh){bt.setOptional(C,L,"bindMatrix"),bt.setOptional(C,L,"bindMatrixInverse");let Te=L.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),bt.setValue(C,"boneTexture",Te.boneTexture,k))}L.isBatchedMesh&&(bt.setOptional(C,L,"batchingTexture"),bt.setValue(C,"batchingTexture",L._matricesTexture,k),bt.setOptional(C,L,"batchingIdTexture"),bt.setValue(C,"batchingIdTexture",L._indirectTexture,k),bt.setOptional(C,L,"batchingColorTexture"),L._colorsTexture!==null&&bt.setValue(C,"batchingColorTexture",L._colorsTexture,k));let sa=Q.morphAttributes;if((sa.position!==void 0||sa.normal!==void 0||sa.color!==void 0)&&V1.update(L,Q,ke),(de||R1.receiveShadow!==L.receiveShadow)&&(R1.receiveShadow=L.receiveShadow,bt.setValue(C,"receiveShadow",L.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Sn.envMap.value=I1,Sn.flipEnvMap.value=I1.isCubeTexture&&I1.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&D.environment!==null&&(Sn.envMapIntensity.value=D.environmentIntensity),de&&(bt.setValue(C,"toneMappingExposure",_.toneMappingExposure),R1.needsLights&&id(Sn,ia),a1&&j.fog===!0&&u1.refreshFogUniforms(Sn,a1),u1.refreshMaterialUniforms(Sn,j,z,P,m.state.transmissionRenderTarget[b.id]),Ki.upload(C,n0(R1),Sn,k)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ki.upload(C,n0(R1),Sn,k),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&bt.setValue(C,"center",L.center),bt.setValue(C,"modelViewMatrix",L.modelViewMatrix),bt.setValue(C,"normalMatrix",L.normalMatrix),bt.setValue(C,"modelMatrix",L.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Te=j.uniformsGroups;for(let ra=0,rd=Te.length;ra<rd;ra++){let s0=Te[ra];O.update(s0,ke),O.bind(s0,ke)}}return ke}function id(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function sd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,D,Q){C1.get(b.texture).__webglTexture=D,C1.get(b.depthTexture).__webglTexture=Q;let j=C1.get(b);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Q===void 0,j.__autoAllocateDepthBuffer||q1.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){let Q=C1.get(b);Q.__webglFramebuffer=D,Q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,Q=0){I=b,R=D,S=Q;let j=!0,L=null,a1=!1,p1=!1;if(b){let I1=C1.get(b);if(I1.__useDefaultFramebuffer!==void 0)P1.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(I1.__webglFramebuffer===void 0)k.setupRenderTarget(b);else if(I1.__hasExternalTextures)k.rebindTextures(b,C1.get(b.texture).__webglTexture,C1.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let b1=b.depthTexture;if(I1.__boundDepthTexture!==b1){if(b1!==null&&C1.has(b1)&&(b.width!==b1.image.width||b.height!==b1.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(b)}}let F1=b.texture;(F1.isData3DTexture||F1.isDataArrayTexture||F1.isCompressedArrayTexture)&&(p1=!0);let w1=C1.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(w1[D])?L=w1[D][Q]:L=w1[D],a1=!0):b.samples>0&&k.useMultisampledRTT(b)===!1?L=C1.get(b).__webglMultisampledFramebuffer:Array.isArray(w1)?L=w1[Q]:L=w1,g.copy(b.viewport),y.copy(b.scissor),F=b.scissorTest}else g.copy(Z).multiplyScalar(z).floor(),y.copy(q).multiplyScalar(z).floor(),F=B;if(P1.bindFramebuffer(C.FRAMEBUFFER,L)&&j&&P1.drawBuffers(b,L),P1.viewport(g),P1.scissor(y),P1.setScissorTest(F),a1){let I1=C1.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,I1.__webglTexture,Q)}else if(p1){let I1=C1.get(b.texture),F1=D||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,I1.__webglTexture,Q||0,F1)}A=-1},this.readRenderTargetPixels=function(b,D,Q,j,L,a1,p1){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _1=C1.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&p1!==void 0&&(_1=_1[p1]),_1){P1.bindFramebuffer(C.FRAMEBUFFER,_1);try{let I1=b.texture,F1=I1.format,w1=I1.type;if(!z1.textureFormatReadable(F1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z1.textureTypeReadable(w1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-j&&Q>=0&&Q<=b.height-L&&C.readPixels(D,Q,j,L,N1.convert(F1),N1.convert(w1),a1)}finally{let I1=I!==null?C1.get(I).__webglFramebuffer:null;P1.bindFramebuffer(C.FRAMEBUFFER,I1)}}},this.readRenderTargetPixelsAsync=async function(b,D,Q,j,L,a1,p1){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _1=C1.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&p1!==void 0&&(_1=_1[p1]),_1){let I1=b.texture,F1=I1.format,w1=I1.type;if(!z1.textureFormatReadable(F1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z1.textureTypeReadable(w1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-j&&Q>=0&&Q<=b.height-L){P1.bindFramebuffer(C.FRAMEBUFFER,_1);let b1=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,b1),C.bufferData(C.PIXEL_PACK_BUFFER,a1.byteLength,C.STREAM_READ),C.readPixels(D,Q,j,L,N1.convert(F1),N1.convert(w1),0);let st=I!==null?C1.get(I).__webglFramebuffer:null;P1.bindFramebuffer(C.FRAMEBUFFER,st);let ut=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await hf(C,ut,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,b1),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,a1),C.deleteBuffer(b1),C.deleteSync(ut),a1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,Q=0){b.isTexture!==!0&&(Br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);let j=Math.pow(2,-Q),L=Math.floor(b.image.width*j),a1=Math.floor(b.image.height*j),p1=D!==null?D.x:0,_1=D!==null?D.y:0;k.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,p1,_1,L,a1),P1.unbindTexture()},this.copyTextureToTexture=function(b,D,Q=null,j=null,L=0){b.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,b=arguments[1],D=arguments[2],L=arguments[3]||0,Q=null);let a1,p1,_1,I1,F1,w1;Q!==null?(a1=Q.max.x-Q.min.x,p1=Q.max.y-Q.min.y,_1=Q.min.x,I1=Q.min.y):(a1=b.image.width,p1=b.image.height,_1=0,I1=0),j!==null?(F1=j.x,w1=j.y):(F1=0,w1=0);let b1=N1.convert(D.format),st=N1.convert(D.type);k.setTexture2D(D,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let ut=C.getParameter(C.UNPACK_ROW_LENGTH),It=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ue=C.getParameter(C.UNPACK_SKIP_PIXELS),K1=C.getParameter(C.UNPACK_SKIP_ROWS),R1=C.getParameter(C.UNPACK_SKIP_IMAGES),Xt=b.isCompressedTexture?b.mipmaps[L]:b.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Xt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Xt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,_1),C.pixelStorei(C.UNPACK_SKIP_ROWS,I1),b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,L,F1,w1,a1,p1,b1,st,Xt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,L,F1,w1,Xt.width,Xt.height,b1,Xt.data):C.texSubImage2D(C.TEXTURE_2D,L,F1,w1,a1,p1,b1,st,Xt),C.pixelStorei(C.UNPACK_ROW_LENGTH,ut),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,It),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ue),C.pixelStorei(C.UNPACK_SKIP_ROWS,K1),C.pixelStorei(C.UNPACK_SKIP_IMAGES,R1),L===0&&D.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),P1.unbindTexture()},this.copyTextureToTexture3D=function(b,D,Q=null,j=null,L=0){b.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,j=arguments[1]||null,b=arguments[2],D=arguments[3],L=arguments[4]||0);let a1,p1,_1,I1,F1,w1,b1,st,ut,It=b.isCompressedTexture?b.mipmaps[L]:b.image;Q!==null?(a1=Q.max.x-Q.min.x,p1=Q.max.y-Q.min.y,_1=Q.max.z-Q.min.z,I1=Q.min.x,F1=Q.min.y,w1=Q.min.z):(a1=It.width,p1=It.height,_1=It.depth,I1=0,F1=0,w1=0),j!==null?(b1=j.x,st=j.y,ut=j.z):(b1=0,st=0,ut=0);let ue=N1.convert(D.format),K1=N1.convert(D.type),R1;if(D.isData3DTexture)k.setTexture3D(D,0),R1=C.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)k.setTexture2DArray(D,0),R1=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let Xt=C.getParameter(C.UNPACK_ROW_LENGTH),tt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ke=C.getParameter(C.UNPACK_SKIP_PIXELS),Fi=C.getParameter(C.UNPACK_SKIP_ROWS),de=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,It.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,It.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,I1),C.pixelStorei(C.UNPACK_SKIP_ROWS,F1),C.pixelStorei(C.UNPACK_SKIP_IMAGES,w1),b.isDataTexture||b.isData3DTexture?C.texSubImage3D(R1,L,b1,st,ut,a1,p1,_1,ue,K1,It.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(R1,L,b1,st,ut,a1,p1,_1,ue,It.data):C.texSubImage3D(R1,L,b1,st,ut,a1,p1,_1,ue,K1,It),C.pixelStorei(C.UNPACK_ROW_LENGTH,Xt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ke),C.pixelStorei(C.UNPACK_SKIP_ROWS,Fi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,de),L===0&&D.generateMipmaps&&C.generateMipmap(R1),P1.unbindTexture()},this.initRenderTarget=function(b){C1.get(b).__webglFramebuffer===void 0&&k.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?k.setTextureCube(b,0):b.isData3DTexture?k.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?k.setTexture2DArray(b,0):k.setTexture2D(b,0),P1.unbindTexture()},this.resetState=function(){R=0,S=0,I=null,P1.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ml?"display-p3":"srgb",e.unpackColorSpace=et.workingColorSpace===wo?"display-p3":"srgb"}},go=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new A1(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xo=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Oc=class extends ee{constructor(t=null,e=1,i=1,s,r,o,a,c,l=oe,h=oe,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends kt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zi=new rt,sh=new rt,Nr=[],rh=new yn,o5=new rt,bs=new nt,Rs=new Vn,Xs=class extends nt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,o5)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zi),rh.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(rh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zi),Rs.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(i),t.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),sh.multiplyMatrices(i,zi),bs.matrixWorld=sh,bs.raycast(t,Nr);for(let o=0,a=Nr.length;o<a;o++){let c=Nr[o];c.instanceId=r,c.object=this,e.push(c)}Nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oc(new Float32Array(s*this.count),s,this.count,ml,Ye));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Dc=class extends Cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new A1(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},oh=new rt,Xc=new ro,Or=new Vn,Dr=new G,yo=class extends Nt{constructor(t=new Tt,e=new Dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;oh.copy(s).invert(),Xc.copy(t.ray).applyMatrix4(oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=d,v=f;x<v;x++){let m=l.getX(x);Dr.fromBufferAttribute(u,m),ah(Dr,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,v=f;x<v;x++)Dr.fromBufferAttribute(u,x),ah(Dr,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ah(n,t,e,i,s,r,o){let a=Xc.distanceSqToPoint(n);if(a<e){let c=new G;Xc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ne=class extends ee{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Re=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new x1:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new G,s=[],r=[],o=[],a=new G,c=new rt;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Lt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ls=class extends Re{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new x1){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lc=class extends Ls{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tl(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Xr=new G,Va=new Tl,Ca=new Tl,Na=new Tl,qc=class extends Re{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xr.subVectors(s[0],s[1]).add(s[0]),l=Xr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Va.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,v,m),Ca.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,v,m),Na.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ca.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Na.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Va.calc(c),Ca.calc(c),Na.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ch(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function a5(n,t){let e=1-n;return e*e*t}function c5(n,t){return 2*(1-n)*n*t}function l5(n,t){return n*n*t}function ks(n,t,e,i){return a5(n,t)+c5(n,e)+l5(n,i)}function h5(n,t){let e=1-n;return e*e*e*t}function u5(n,t){let e=1-n;return 3*e*e*n*t}function d5(n,t){return 3*(1-n)*n*n*t}function f5(n,t){return n*n*n*t}function Hs(n,t,e,i,s){return h5(n,t)+u5(n,e)+d5(n,i)+f5(n,s)}var Mo=class extends Re{constructor(t=new x1,e=new x1,i=new x1,s=new x1){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new x1){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wc=class extends Re{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y),Hs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends Re{constructor(t=new x1,e=new x1){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new x1){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new x1){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends Re{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Re{constructor(t=new x1,e=new x1,i=new x1){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new x1){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ks(t,s.x,r.x,o.x),ks(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends Re{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ks(t,s.x,r.x,o.x),ks(t,s.y,r.y,o.y),ks(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Re{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new x1){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(ch(a,c.x,l.x,h.x,u.x),ch(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new x1().fromArray(s))}return this}},lh=Object.freeze({__proto__:null,ArcCurve:Lc,CatmullRomCurve3:qc,CubicBezierCurve:Mo,CubicBezierCurve3:Wc,EllipseCurve:Ls,LineCurve:vo,LineCurve3:zc,QuadraticBezierCurve:_o,QuadraticBezierCurve3:Yc,SplineCurve:Io}),Zc=class extends Re{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new lh[s.type]().fromJSON(s))}return this}},To=class extends Zc{constructor(t){super(),this.type="Path",this.currentPoint=new x1,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vo(this.currentPoint.clone(),new x1(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new _o(this.currentPoint.clone(),new x1(t,e),new x1(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Mo(this.currentPoint.clone(),new x1(t,e),new x1(i,s),new x1(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Io(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Ls(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Eo=class n extends Tt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new G,h=new x1;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Q1(o,3)),this.setAttribute("normal",new Q1(a,3)),this.setAttribute("uv",new Q1(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class n extends Tt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,v=[],m=i/2,p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Q1(u,3)),this.setAttribute("normal",new Q1(d,3)),this.setAttribute("uv",new Q1(f,2));function M(){let T=new G,R=new G,S=0,I=(e-t)/i;for(let A=0;A<=r;A++){let $=[],g=A/r,y=g*(e-t)+t;for(let F=0;F<=s;F++){let H=F/s,w=H*c+a,N=Math.sin(w),P=Math.cos(w);R.x=y*N,R.y=-g*i+m,R.z=y*P,u.push(R.x,R.y,R.z),T.set(N,I,P).normalize(),d.push(T.x,T.y,T.z),f.push(H,1-g),$.push(x++)}v.push($)}for(let A=0;A<s;A++)for(let $=0;$<r;$++){let g=v[$][A],y=v[$+1][A],F=v[$+1][A+1],H=v[$][A+1];t>0&&(h.push(g,y,H),S+=3),e>0&&(h.push(y,F,H),S+=3)}l.addGroup(p,S,0),p+=S}function _(T){let R=x,S=new x1,I=new G,A=0,$=T===!0?t:e,g=T===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*g,0),d.push(0,g,0),f.push(.5,.5),x++;let y=x;for(let F=0;F<=s;F++){let w=F/s*c+a,N=Math.cos(w),P=Math.sin(w);I.x=$*P,I.y=m*g,I.z=$*N,u.push(I.x,I.y,I.z),d.push(0,g,0),S.x=N*.5+.5,S.y=P*.5*g+.5,f.push(S.x,S.y),x++}for(let F=0;F<s;F++){let H=R+F,w=y+F;T===!0?h.push(w,w+1,H):h.push(w+1,w,H),A+=3}l.addGroup(p,A,T===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qc=class n extends Tt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Q1(r,3)),this.setAttribute("normal",new Q1(r.slice(),3)),this.setAttribute("uv",new Q1(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new G,T=new G,R=new G;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],T),f(e[S+2],R),c(_,T,R,M)}function c(M,_,T,R){let S=R+1,I=[];for(let A=0;A<=S;A++){I[A]=[];let $=M.clone().lerp(T,A/S),g=_.clone().lerp(T,A/S),y=S-A;for(let F=0;F<=y;F++)F===0&&A===S?I[A][F]=$:I[A][F]=$.clone().lerp(g,F/y)}for(let A=0;A<S;A++)for(let $=0;$<2*(S-A)-1;$++){let g=Math.floor($/2);$%2===0?(d(I[A][g+1]),d(I[A+1][g]),d(I[A][g])):(d(I[A][g+1]),d(I[A+1][g+1]),d(I[A+1][g]))}}function l(M){let _=new G;for(let T=0;T<r.length;T+=3)_.x=r[T+0],_.y=r[T+1],_.z=r[T+2],_.normalize().multiplyScalar(M),r[T+0]=_.x,r[T+1]=_.y,r[T+2]=_.z}function h(){let M=new G;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let T=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(T,1-R)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let _=o[M+0],T=o[M+2],R=o[M+4],S=Math.max(_,T,R),I=Math.min(_,T,R);S>.9&&I<.1&&(_<.2&&(o[M+0]+=1),T<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,_){let T=M*3;_.x=t[T+0],_.y=t[T+1],_.z=t[T+2]}function x(){let M=new G,_=new G,T=new G,R=new G,S=new x1,I=new x1,A=new x1;for(let $=0,g=0;$<r.length;$+=9,g+=6){M.set(r[$+0],r[$+1],r[$+2]),_.set(r[$+3],r[$+4],r[$+5]),T.set(r[$+6],r[$+7],r[$+8]),S.set(o[g+0],o[g+1]),I.set(o[g+2],o[g+3]),A.set(o[g+4],o[g+5]),R.copy(M).add(_).add(T).divideScalar(3);let y=m(R);v(S,g+0,M,y),v(I,g+2,_,y),v(A,g+4,T,y)}}function v(M,_,T,R){R<0&&M.x===1&&(o[_]=M.x-1),T.x===0&&T.z===0&&(o[_]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},So=class n extends Qc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qs=class extends To{constructor(t){super(t),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new To().fromJSON(s))}return this}},p5={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Vh(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(i&&(r=M5(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let x=e;x<s;x+=e)u=n[x],d=n[x+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Ws(r,o,e,a,c,f,0),o}};function Vh(n,t,e,i,s){let r,o;if(s===$5(n,t,e,i)>0)for(r=t;r<e;r+=i)o=hh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=hh(r,n[r],n[r+1],o);return o&&Go(o,o.next)&&(Ys(o),o=o.next),o}function li(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Go(e,e.next)||Mt(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ws(n,t,e,i,s,r,o){if(!n)return;!o&&r&&E5(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?g5(n,i,s,r):m5(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Ys(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=x5(li(n),t,e),Ws(n,t,e,i,s,r,2)):o===2&&y5(n,t,e,i,s,r):Ws(li(n),t,e,i,s,r,1);break}}}function m5(n){let t=n.prev,e=n,i=n.next;if(Mt(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Qi(s,a,r,c,o,l,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function g5(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Mt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,x=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=jc(f,x,t,e,i),M=jc(v,m,t,e,i),_=n.prevZ,T=n.nextZ;for(;_&&_.z>=p&&T&&T.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Qi(a,h,c,u,l,d,_.x,_.y)&&Mt(_.prev,_,_.next)>=0||(_=_.prevZ,T.x>=f&&T.x<=v&&T.y>=x&&T.y<=m&&T!==s&&T!==o&&Qi(a,h,c,u,l,d,T.x,T.y)&&Mt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Qi(a,h,c,u,l,d,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;T&&T.z<=M;){if(T.x>=f&&T.x<=v&&T.y>=x&&T.y<=m&&T!==s&&T!==o&&Qi(a,h,c,u,l,d,T.x,T.y)&&Mt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function x5(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Go(s,r)&&Ch(s,i,i.next,r)&&zs(s,r)&&zs(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Ys(i),Ys(i.next),i=n=r),i=i.next}while(i!==n);return li(i)}function y5(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&R5(o,a)){let c=Nh(o,a);o=li(o,o.next),c=li(c,c.next),Ws(o,t,e,i,s,r,0),Ws(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function M5(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Vh(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(b5(l));for(s.sort(v5),r=0;r<s.length;r++)e=_5(s[r],e);return e}function v5(n,t){return n.x-t.x}function _5(n,t){let e=I5(n,t);if(!e)return t;let i=Nh(e,n);return li(i,i.next),li(e,e.next)}function I5(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Qi(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),zs(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&T5(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function T5(n,t){return Mt(n.prev,n,t.prev)<0&&Mt(t.next,n,n.next)<0}function E5(n,t,e,i){let s=n;do s.z===0&&(s.z=jc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,S5(s)}function S5(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function jc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function b5(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Qi(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function R5(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!A5(n,t)&&(zs(n,t)&&zs(t,n)&&U5(n,t)&&(Mt(n.prev,n,t.prev)||Mt(n,t.prev,t))||Go(n,t)&&Mt(n.prev,n,n.next)>0&&Mt(t.prev,t,t.next)>0)}function Mt(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Go(n,t){return n.x===t.x&&n.y===t.y}function Ch(n,t,e,i){let s=qr(Mt(n,t,e)),r=qr(Mt(n,t,i)),o=qr(Mt(e,i,n)),a=qr(Mt(e,i,t));return!!(s!==r&&o!==a||s===0&&Lr(n,e,t)||r===0&&Lr(n,i,t)||o===0&&Lr(e,n,i)||a===0&&Lr(e,t,i))}function Lr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qr(n){return n>0?1:n<0?-1:0}function A5(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ch(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function zs(n,t){return Mt(n.prev,n,n.next)<0?Mt(n,t,n.next)>=0&&Mt(n,n.prev,t)>=0:Mt(n,t,n.prev)<0||Mt(n,n.next,t)<0}function U5(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nh(n,t){let e=new Bc(n.i,n.x,n.y),i=new Bc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hh(n,t,e,i){let s=new Bc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ys(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $5(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ws=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];uh(t),dh(i,t);let o=t.length;e.forEach(uh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,dh(i,e[c]);let a=p5.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function uh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var bo=class n extends Tt{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new G,x=new x1;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let M=p+m,_=M,T=M+i+1,R=M+i+2,S=M+1;a.push(_,T,S),a.push(T,R,S)}}this.setIndex(a),this.setAttribute("position",new Q1(c,3)),this.setAttribute("normal",new Q1(l,3)),this.setAttribute("uv",new Q1(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ro=class n extends Tt{constructor(t=new qs([new x1(0,.5),new x1(-.5,-.5),new x1(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Q1(s,3)),this.setAttribute("normal",new Q1(r,3)),this.setAttribute("uv",new Q1(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,x=d.holes;ws.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=x.length;m<p;m++){let M=x[m];ws.isClockWise(M)===!0&&(x[m]=M.reverse())}let v=ws.triangulateShape(f,x);for(let m=0,p=x.length;m<p;m++){let M=x[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){let M=v[m],_=M[0]+u,T=M[1]+u,R=M[2]+u;i.push(_,T,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return F5(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function F5(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Nn=class n extends Tt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new G,d=new G,f=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let M=[],_=p/i,T=0;p===0&&o===0?T=.5/e:p===i&&c===Math.PI&&(T=-.5/e);for(let R=0;R<=e;R++){let S=R/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(S+T,1-_),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let _=h[p][M+1],T=h[p][M],R=h[p+1][M],S=h[p+1][M+1];(p!==0||o>0)&&f.push(_,T,S),(p!==i-1||c<Math.PI)&&f.push(T,R,S)}this.setIndex(f),this.setAttribute("position",new Q1(x,3)),this.setAttribute("normal",new Q1(v,3)),this.setAttribute("uv",new Q1(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ae=class extends Cn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new A1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new A1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new x1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function k5(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var os=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends os{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:u0,endingEnd:u0}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case d0:r=t,a=2*e-i;break;case f0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case d0:o=t,c=2*i-e;break;case f0:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),v=x*x,m=v*x,p=-d*m+2*d*v-d*x,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,_=(-1-f)*m+(1.5+f)*v+.5*x,T=f*m-f*v;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+M*o[l+R]+_*o[c+R]+T*o[u+R];return r}},Kc=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},tl=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ne=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&k5(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let v=e[u+x];if(v!==e[d+x]||v!==e[f+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ne.prototype.TimeBufferType=Float32Array;Ne.prototype.ValueBufferType=Float32Array;Ne.prototype.DefaultInterpolation=Sc;var hi=class extends Ne{constructor(t,e,i){super(t,e,i)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Jr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Ne{};el.prototype.ValueTypeName="color";var nl=class extends Ne{};nl.prototype.ValueTypeName="number";var il=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ge.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ao=class extends Ne{InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends Ne{constructor(t,e,i){super(t,e,i)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Jr;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Ne{};sl.prototype.ValueTypeName="vector";var fh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},rl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},H5=new rl,Zs=class{constructor(t){this.manager=t!==void 0?t:H5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ol=class extends Zs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=fh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Vs("img");function c(){h(),fh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Uo=class extends Zs{constructor(t){super(t)}load(t,e,i,s){let r=new ee,o=new ol(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},$o=class extends Nt{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new A1(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fo=class extends $o{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new A1(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oa=new rt,ph=new G,mh=new G,al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new x1(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new x1(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(ph),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var cl=class extends al{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new cl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var El="\\[\\]\\.:\\/",w5=new RegExp("["+El+"]","g"),Sl="[^"+El+"]",P5="[^"+El.replace("\\.","")+"]",G5=/((?:WC+[\/:])*)/.source.replace("WC",Sl),V5=/(WCOD+)?/.source.replace("WCOD",P5),C5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),N5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),O5=new RegExp("^"+G5+V5+C5+N5+"$"),D5=["material","materials","bones","map"],ll=class{constructor(t,e,i){let s=i||mt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},mt=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w5,"")}static parseTrackName(t){let e=O5.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);D5.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=ll;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X3=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Oh=["\u6625","\u590F","\u79CB","\u51AC"],Dh=["\u81EA\u52A8","\u6674\u5929","\u591A\u4E91","\u5C0F\u96E8","\u96FE\u5929","\u4E0B\u96EA"],X5=[[4,1,2,3,1,2],[1,1,2,3,2,1],[4,1,1,2,1,1],[4,2,5,5,2,1]],Xh=[405,740,1110,1290],Lh=[0,1,60,360],Bt=n=>document.getElementById(n),qh=as.smoothstep,L5=n=>[Math.floor(n/60),Math.floor(n%60)].map(t=>String(t).padStart(2,"0")).join(":"),Je=n=>new A1(n);function Wh({scene:n,sky:t,ambient:e,sun:i,lake:s,camera:r,icon:o,reset:a}){let c=0,l=0,h=920,u=60,d=!1,f="",x=performance.now(),v=t.material.uniforms,m=q5(n);r.layers.enable(1);let p=Bt("climate");function M(I){p.hidden=!I,Bt("clock").setAttribute("aria-expanded",String(I)),I?a():p.contains(document.activeElement)&&document.activeElement.blur()}Bt("clock").onclick=()=>M(p.hidden),Bt("clClose").innerHTML=o("close"),Bt("clClose").onclick=()=>M(!1),document.addEventListener("pointerdown",I=>{!p.hidden&&!p.contains(I.target)&&!Bt("clock").contains(I.target)&&M(!1)},!0),Bt("cycle").onchange=I=>d=I.target.checked;function _(I,A,$){let g=Bt(I);A.forEach((y,F)=>{let H=document.createElement("button");H.textContent=y,H.onclick=()=>{$(F),R()},g.appendChild(H)})}function T(I,A){Array.from(Bt(I).children).forEach(($,g)=>$.setAttribute("aria-pressed",String(g===A)))}_("seasons",Oh.map(I=>I+"\u5B63"),I=>c=I),_("weather",Dh,I=>l=I),_("presets",["\u6E05\u6668","\u6B63\u5348","\u9EC4\u660F","\u591C\u665A"],I=>{h=Xh[I],u=0}),_("rates",["\u6682\u505C","1\xD7","60\xD7","360\xD7"],I=>u=Lh[I]),Bt("clTime").oninput=I=>{h=+I.target.value,u=0,R()};function R(){let I=L5(h),A=l||X5[c][Math.floor((h+120)%1440/240)],$=[I,A,l,c,u].join("/");if($===f)return;f=$;let g=Math.floor(h)/60,y=[0,.6,0,-.65][c],F=6.25-y,H=18.6+y,w=Math.min(g-F,H-g),N=1-qh(w,-1.25,.24),P=1-qh(w,0,2.1),z=[0,0,.58,.88,.8,.79][A],U=P*(1-N*.49),V=(g-F)/(H-F),Z=Math.max(0,Math.sin(Math.PI*V)),q=v;q.dusk.value=P,q.night.value=N,q.cloud.value=z,q.season.value=c,q.snow.value=+(A===5),q.rain.value=+(A===3),e.color.set(14741759).lerp(Je(16767683),P*(1-z)).lerp(Je(9547227),N),e.intensity=(1.51-.48*P)*(1-.38*N)+z*.19,i.color.set(16773080).lerp(Je(16750677),P*(1-z)).lerp(Je(11455231),N),i.intensity=(2.95-.96*P)*(1-.81*N)*(1-z),n.fog.color.set(11849690).lerp(Je(14791839),U).lerp(Je(13226458),z).lerp(Je(2241102),N),s.material.uniforms.tint.value.set(2382424).lerp(Je(5588552),P).lerp(Je(6321281),z).lerp(Je(1056054),N),S.sun.set(Math.cos(Math.PI*V)*65,21+57*Z,33+y*13),S.fog=[1,1,1.42,2.25,4.65,1.94][A],S.probe=[c,A,Math.floor(h/30)].join("/"),S.weather=A,Bt("clock").innerHTML=o(P>.4?"dusk":"sun")+'<span class="brief">'+Oh[c]+" \xB7 "+Dh[A]+"</span><span>"+I+"</span>",Bt("clRead").textContent=I,Bt("clTime").value=Math.floor(h),Bt("clTime").setAttribute("aria-valuetext",I),Bt("forecast").textContent=l?"\u5DF2\u56FA\u5B9A":"\u968F\u5B63\u8282\u548C\u65F6\u6BB5\u53D8\u5316",Bt("duration").textContent=u===0?"\u65F6\u95F4\u5DF2\u6682\u505C":u===1?"\u4E0E\u73B0\u5B9E\u7B49\u901F":u===60?"24 \u5206\u949F\u4E00\u5929":"4 \u5206\u949F\u4E00\u5929",T("seasons",c),T("weather",l),T("rates",Lh.indexOf(u)),T("presets",Xh.indexOf(Math.floor(h)))}let S={sun:new G,show:M,get open(){return!p.hidden},update(I,A){let $=Math.max(0,Math.min((I-x)/1e3,1));x=I,!A&&(h+=u*$/60,h>=1440&&(h%=1440,d&&(c=(c+1)%4)),R())},draw(I){m(r,I,S.weather,c,v.night.value)}};return R(),S}function q5(n){let t=new Tt,e=new Float32Array(5600*3);for(let o=0;o<e.length;o++)e[o]=Math.random();t.setAttribute("position",new kt(e,3));let i={tm:{value:0},mode:{value:0},shade:{value:1},scale:{value:1}},s=new jt({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
   uniform float tm,mode,scale;
   varying float strength,phase;
   void main(){
    bool rain=mode==3.;
    phase=position.x*319.+tm*2.;
    float fall=rain?14.:mode==5.?1.6:.86;
    vec3 v=position*32.+vec3(tm*(rain?1.9:.69),-tm*fall*(.82+.36*position.z),tm*.23);
    if(!rain)v.xz+=vec2(sin(phase),cos(phase*.7))*.38;
    v=mod(v-cameraPosition+16.,32.)-16.;
    float dist=length(v);
    strength=smoothstep(.55,2.,dist)*(1.-smoothstep(9.,16.,dist));
    gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+v,1.);
    gl_PointSize=clamp(scale*(rain?110.:mode==5.?30.:43.)/max(1.,dist),2.,rain?43.:17.);
   }`,fragmentShader:`
   uniform float mode,shade;
   varying float strength,phase;
   void main(){
    vec2 p=gl_PointCoord-.5;
    float a;
    vec3 c=vec3(1.);
    if(mode==3.){
     a=.62*(1.-smoothstep(.01,.065,abs(p.x-p.y*.13)))*(1.-abs(p.y)*2.);
     c=vec3(.70,.84,1.);
    }else if(mode==5.)a=.92*(1.-smoothstep(.19,.49,length(p)));
    else{
     vec2 q=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*p;
     a=(1.-smoothstep(.24,.49,length(q*vec2(1.7,1.))));
     c=mode==1.?vec3(1.,.64,.76):vec3(.96,.36,.033);
    }
    gl_FragColor=vec4(c*shade,a*strength);
    #include <colorspace_fragment>
   }`}),r=new yo(t,s);return r.frustumCulled=!1,r.visible=!1,r.layers.set(1),r.renderOrder=12,n.add(r),(o,a,c,l,h)=>{let u=c===3||c===5?c:l===0?1:l===2?2:0;r.visible=!!u&&o.position.y<(u<3?24:250),t.setDrawRange(0,u===3?5600:u===5?3350:290),i.mode.value=u,i.tm.value=a,i.scale.value=Math.min(1.6,innerHeight*devicePixelRatio/850),i.shade.value=1-h*.62}}var Qs=[[1155,1155,1158,1160,1164,1166,1169,1172,1172,1172,1173,1171,1170,1173,1170,1166,1163,1162,1162,1162,1161,1160,1160,1160,1162,1166,1170,1173,1172,1171,1170,1168,1176,1187,1189,1190,1189,1187,1188,1192,1196,1200,1202,1204,1199,1193,1193,1186,1169,1166,1167,1178,1178,1174,1170,1167,1164,1161,1157,1156,1158,1162,1161,1163,1167,1172,1174,1169,1165,1163,1164,1163,1164,1168,1168,1166,1164,1159,1156,1151,1149,1150,1158,1172,1174,1176,1177,1177,1175,1174,1177,1179,1182,1182,1183,1181,1177,1174,1171,1169,1164,1158,1153,1151,1148,1145,1142,1141,1138,1135,1129,1126,1124,1123,1120,1121,1118,1116,1117,1116,1113,1112,1113,1113,1114,1114,1116,1117,1116,1116,1113,1108,1106,1106,1107,1107,1105,1104,1104,1106,1110,1108,1106,1102,1100,1103,1104,1103,1106,1109,1113,1116,1119,1123,1125,1127,1125,1121,1123,1127,1127,1127,1128,1129,1128,1128,1126,1126,1125,1123,1122,1120,1117,1114,1112,1112,1114,1114,1112,1112],[1157,1158,1162,1164,1163,1163,1164,1165,1165,1168,1172,1172,1168,1165,1163,1163,1163,1161,1160,1160,1159,1159,1159,1160,1163,1168,1169,1173,1177,1180,1183,1187,1190,1192,1192,1190,1190,1191,1190,1189,1192,1197,1200,1201,1200,1198,1197,1190,1171,1168,1174,1186,1190,1187,1181,1175,1170,1166,1162,1160,1161,1163,1163,1166,1171,1176,1177,1174,1170,1171,1177,1179,1181,1186,1191,1192,1188,1180,1172,1163,1154,1152,1160,1167,1170,1173,1176,1174,1173,1172,1176,1182,1187,1190,1190,1185,1177,1168,1161,1155,1151,1146,1142,1140,1139,1139,1137,1136,1134,1131,1128,1124,1123,1120,1119,1119,1116,1116,1116,1115,1113,1112,1113,1113,1112,1114,1118,1117,1117,1117,1115,1109,1106,1107,1108,1108,1107,1104,1103,1103,1110,1107,1105,1099,1100,1102,1103,1103,1103,1108,1111,1113,1117,1122,1127,1128,1126,1125,1125,1126,1128,1130,1132,1135,1131,1131,1127,1129,1127,1126,1124,1121,1118,1116,1114,1115,1117,1115,1114,1113],[1161,1163,1168,1169,1170,1170,1169,1170,1169,1168,1170,1171,1166,1162,1158,1159,1160,1159,1159,1160,1160,1160,1161,1163,1165,1168,1171,1174,1178,1183,1188,1192,1194,1195,1195,1193,1193,1194,1195,1195,1193,1192,1195,1199,1201,1201,1201,1200,1196,1196,1201,1203,1202,1198,1193,1186,1180,1174,1168,1165,1164,1164,1165,1167,1170,1174,1175,1174,1175,1181,1191,1198,1199,1201,1207,1211,1207,1200,1191,1177,1166,1156,1157,1163,1169,1172,1172,1169,1168,1170,1175,1183,1190,1193,1191,1185,1176,1164,1152,1147,1144,1140,1136,1134,1133,1133,1131,1132,1131,1132,1126,1122,1124,1120,1120,1119,1116,1116,1116,1115,1113,1113,1114,1111,1111,1111,1111,1111,1111,1111,1111,1107,1107,1107,1108,1111,1109,1105,1102,1102,1107,1105,1103,1097,1099,1100,1102,1107,1108,1112,1110,1113,1120,1127,1130,1129,1127,1124,1122,1126,1130,1133,1134,1136,1133,1130,1130,1131,1128,1128,1127,1121,1118,1117,1115,1115,1117,1116,1115,1113],[1169,1168,1170,1173,1177,1178,1178,1178,1175,1176,1177,1175,1170,1166,1161,1160,1160,1160,1162,1165,1169,1174,1174,1172,1173,1174,1175,1178,1183,1188,1191,1193,1194,1194,1195,1195,1195,1197,1198,1198,1194,1194,1196,1199,1202,1203,1203,1205,1207,1209,1208,1209,1209,1206,1202,1197,1190,1183,1176,1170,1166,1165,1169,1172,1173,1173,1173,1177,1185,1192,1206,1219,1218,1209,1209,1214,1215,1209,1201,1190,1177,1166,1158,1157,1158,1162,1163,1162,1162,1168,1176,1183,1190,1193,1190,1183,1174,1162,1151,1149,1150,1146,1143,1145,1143,1136,1130,1128,1128,1126,1123,1121,1121,1118,1117,1117,1116,1117,1118,1117,1114,1114,1114,1112,1113,1113,1112,1112,1112,1113,1113,1109,1107,1108,1107,1108,1106,1104,1102,1103,1104,1103,1100,1098,1099,1099,1102,1106,1108,1111,1114,1119,1127,1131,1129,1129,1128,1124,1118,1120,1128,1134,1142,1142,1139,1135,1132,1133,1130,1128,1125,1123,1122,1118,1116,1117,1119,1117,1116,1114],[1174,1171,1172,1174,1178,1181,1182,1181,1180,1182,1184,1183,1180,1176,1172,1167,1165,1164,1166,1170,1175,1180,1181,1178,1179,1179,1179,1180,1183,1185,1186,1188,1189,1191,1194,1194,1195,1198,1199,1200,1200,1199,1200,1203,1203,1201,1202,1204,1206,1207,1208,1211,1211,1207,1203,1198,1193,1187,1179,1173,1167,1165,1170,1177,1176,1175,1174,1178,1186,1192,1205,1216,1218,1209,1203,1210,1213,1210,1204,1195,1182,1170,1165,1164,1164,1168,1169,1169,1165,1166,1175,1182,1185,1187,1186,1181,1175,1164,1158,1154,1152,1151,1151,1150,1145,1139,1136,1132,1127,1125,1121,1119,1118,1117,1116,1116,1116,1118,1118,1116,1115,1114,1114,1115,1117,1118,1116,1113,1114,1115,1114,1114,1113,1112,1108,1105,1104,1102,1101,1104,1105,1105,1102,1098,1098,1101,1105,1108,1111,1113,1117,1123,1129,1132,1131,1128,1128,1123,1118,1119,1125,1131,1134,1141,1143,1137,1133,1134,1132,1129,1128,1127,1124,1120,1117,1120,1121,1118,1117,1114],[1176,1176,1177,1177,1176,1176,1178,1178,1178,1180,1183,1186,1186,1184,1181,1174,1168,1167,1171,1174,1177,1181,1181,1178,1177,1177,1177,1176,1177,1178,1179,1180,1183,1186,1190,1191,1194,1196,1198,1201,1205,1205,1204,1203,1204,1202,1200,1201,1203,1204,1206,1207,1206,1204,1200,1196,1191,1186,1181,1174,1168,1164,1167,1173,1175,1176,1177,1179,1182,1187,1193,1199,1201,1201,1201,1205,1206,1206,1202,1194,1184,1175,1170,1167,1167,1169,1168,1167,1167,1169,1172,1176,1179,1179,1179,1175,1174,1172,1169,1166,1163,1162,1159,1155,1150,1144,1141,1136,1132,1128,1124,1119,1118,1117,1116,1117,1116,1119,1119,1116,1115,1114,1115,1115,1119,1119,1117,1115,1113,1113,1113,1114,1114,1116,1109,1104,1104,1102,1100,1103,1104,1103,1102,1098,1099,1103,1107,1109,1114,1117,1120,1126,1130,1132,1132,1128,1125,1120,1117,1120,1127,1134,1135,1141,1143,1137,1134,1135,1134,1132,1129,1128,1125,1121,1118,1120,1121,1119,1117,1115],[1175,1179,1181,1180,1177,1175,1174,1175,1174,1172,1174,1181,1185,1185,1181,1174,1169,1170,1172,1175,1179,1181,1181,1178,1175,1174,1174,1174,1172,1171,1171,1173,1176,1179,1183,1187,1191,1194,1195,1195,1198,1206,1212,1206,1200,1202,1204,1201,1199,1199,1199,1201,1202,1199,1195,1191,1187,1184,1179,1174,1169,1165,1166,1174,1177,1179,1183,1189,1192,1193,1194,1196,1198,1202,1206,1211,1210,1207,1202,1194,1186,1178,1171,1169,1170,1170,1169,1167,1171,1172,1173,1173,1176,1178,1180,1182,1185,1185,1182,1182,1180,1173,1167,1159,1153,1146,1141,1137,1133,1129,1123,1121,1121,1118,1118,1118,1117,1118,1119,1116,1115,1115,1115,1115,1118,1120,1119,1114,1112,1113,1114,1115,1113,1111,1112,1106,1104,1101,1104,1104,1109,1107,1100,1099,1100,1104,1108,1112,1115,1118,1121,1127,1130,1128,1128,1122,1118,1116,1117,1118,1126,1135,1137,1140,1144,1140,1136,1136,1135,1133,1129,1126,1124,1122,1119,1120,1122,1120,1119,1116],[1177,1180,1184,1184,1181,1177,1174,1172,1171,1171,1169,1172,1175,1176,1174,1169,1167,1169,1172,1174,1177,1180,1180,1178,1174,1173,1176,1176,1174,1171,1170,1170,1171,1173,1177,1182,1187,1191,1191,1190,1189,1194,1199,1199,1198,1203,1208,1203,1199,1197,1196,1195,1194,1193,1191,1187,1183,1179,1175,1172,1168,1165,1168,1179,1181,1184,1191,1199,1202,1201,1201,1201,1204,1209,1215,1220,1217,1212,1204,1197,1188,1180,1175,1173,1174,1174,1173,1171,1175,1177,1179,1179,1182,1186,1190,1193,1197,1202,1204,1200,1191,1181,1172,1162,1154,1148,1143,1139,1135,1130,1127,1126,1123,1121,1121,1121,1118,1118,1118,1115,1114,1115,1115,1116,1119,1120,1118,1113,1111,1111,1114,1114,1113,1112,1109,1107,1104,1101,1104,1105,1106,1106,1101,1098,1100,1103,1107,1110,1113,1115,1118,1122,1124,1125,1124,1117,1112,1116,1117,1119,1129,1135,1138,1140,1143,1141,1138,1137,1136,1134,1130,1129,1126,1123,1120,1119,1122,1121,1119,1117],[1174,1181,1187,1189,1187,1184,1179,1174,1169,1167,1165,1166,1168,1169,1169,1170,1170,1170,1171,1172,1174,1177,1178,1177,1175,1175,1179,1180,1177,1175,1172,1170,1169,1170,1174,1178,1184,1188,1187,1184,1183,1186,1191,1196,1198,1201,1203,1199,1199,1198,1200,1198,1194,1190,1186,1182,1178,1174,1170,1167,1165,1164,1170,1180,1184,1188,1196,1204,1208,1208,1208,1210,1214,1221,1228,1226,1222,1216,1207,1199,1190,1182,1178,1177,1178,1177,1174,1174,1179,1184,1186,1189,1193,1197,1202,1209,1218,1223,1224,1220,1207,1193,1179,1166,1155,1149,1145,1139,1136,1131,1129,1129,1125,1122,1120,1120,1119,1118,1117,1114,1113,1116,1117,1116,1118,1121,1118,1115,1114,1111,1110,1109,1108,1106,1104,1102,1100,1097,1095,1099,1101,1098,1095,1095,1097,1101,1104,1106,1109,1111,1114,1118,1120,1122,1117,1108,1108,1114,1116,1120,1128,1134,1138,1140,1143,1142,1141,1141,1139,1135,1131,1129,1126,1123,1121,1120,1122,1121,1120,1118],[1174,1181,1188,1191,1189,1186,1182,1178,1174,1168,1164,1165,1168,1170,1174,1177,1178,1177,1176,1174,1174,1174,1175,1175,1174,1175,1178,1180,1179,1177,1174,1171,1168,1168,1172,1175,1179,1183,1183,1182,1183,1186,1192,1196,1196,1197,1196,1191,1192,1194,1198,1196,1193,1189,1183,1177,1174,1169,1165,1162,1162,1163,1171,1179,1186,1193,1203,1212,1215,1217,1217,1220,1227,1236,1239,1234,1229,1223,1213,1204,1193,1186,1181,1179,1179,1176,1173,1176,1182,1186,1191,1197,1202,1207,1214,1225,1236,1241,1239,1230,1213,1199,1182,1169,1157,1150,1145,1140,1137,1132,1129,1128,1126,1124,1121,1120,1118,1122,1120,1115,1114,1117,1115,1115,1116,1119,1119,1117,1112,1110,1108,1107,1107,1105,1102,1100,1098,1096,1093,1096,1099,1096,1094,1095,1096,1099,1101,1103,1106,1107,1111,1114,1118,1117,1107,1106,1107,1112,1117,1118,1125,1129,1133,1134,1138,1140,1142,1141,1138,1135,1131,1128,1125,1124,1121,1121,1122,1122,1120,1119],[1168,1176,1183,1186,1184,1182,1180,1177,1175,1172,1168,1168,1170,1173,1178,1181,1185,1186,1186,1183,1180,1177,1177,1176,1175,1177,1178,1178,1177,1175,1173,1170,1168,1169,1171,1171,1172,1176,1178,1180,1183,1186,1188,1190,1191,1190,1186,1184,1184,1187,1189,1192,1197,1196,1187,1179,1174,1167,1162,1158,1159,1161,1169,1179,1190,1201,1213,1222,1225,1227,1231,1236,1243,1253,1254,1247,1237,1228,1219,1209,1198,1189,1183,1180,1178,1177,1177,1180,1186,1190,1196,1203,1208,1216,1225,1236,1245,1248,1243,1232,1216,1196,1179,1167,1157,1145,1139,1136,1133,1132,1130,1127,1126,1123,1121,1120,1118,1118,1115,1115,1114,1115,1115,1115,1116,1119,1118,1115,1111,1110,1109,1106,1106,1105,1102,1099,1097,1096,1092,1095,1099,1098,1093,1095,1097,1101,1102,1103,1105,1105,1108,1111,1114,1111,1104,1102,1104,1110,1113,1116,1120,1125,1129,1129,1132,1136,1139,1139,1137,1135,1130,1127,1125,1124,1122,1120,1123,1122,1122,1124],[1163,1168,1173,1175,1175,1176,1177,1177,1177,1177,1176,1176,1175,1177,1181,1184,1186,1188,1191,1189,1185,1182,1182,1182,1182,1185,1187,1187,1184,1180,1178,1175,1174,1176,1180,1178,1172,1170,1171,1174,1175,1178,1181,1184,1186,1183,1181,1180,1181,1183,1185,1193,1204,1208,1197,1184,1176,1171,1164,1158,1157,1160,1166,1181,1196,1213,1227,1238,1244,1246,1249,1252,1258,1269,1268,1257,1245,1234,1225,1215,1204,1193,1185,1183,1181,1182,1183,1185,1190,1196,1202,1210,1220,1228,1235,1243,1249,1246,1237,1225,1209,1196,1183,1172,1164,1157,1150,1144,1137,1134,1132,1129,1128,1125,1122,1120,1119,1120,1117,1115,1113,1115,1114,1113,1113,1118,1118,1114,1109,1108,1107,1103,1105,1104,1101,1099,1096,1097,1092,1093,1098,1096,1093,1094,1097,1099,1103,1105,1106,1109,1111,1113,1112,1108,1104,1100,1102,1106,1109,1111,1117,1123,1126,1125,1128,1134,1136,1137,1136,1135,1131,1127,1124,1123,1123,1123,1123,1126,1127,1127],[1161,1164,1167,1168,1170,1173,1175,1178,1180,1182,1183,1182,1181,1182,1185,1186,1187,1190,1192,1191,1188,1185,1184,1184,1185,1187,1188,1189,1188,1186,1183,1180,1178,1180,1182,1180,1173,1168,1169,1173,1175,1176,1178,1180,1182,1178,1175,1180,1186,1185,1182,1186,1193,1196,1191,1183,1179,1173,1166,1159,1158,1160,1165,1179,1197,1218,1235,1253,1264,1268,1270,1272,1276,1283,1281,1271,1256,1241,1230,1219,1209,1198,1189,1186,1185,1185,1189,1193,1196,1203,1210,1219,1230,1238,1243,1246,1246,1240,1229,1215,1204,1194,1186,1178,1171,1163,1157,1152,1147,1140,1135,1132,1130,1126,1123,1120,1121,1120,1117,1113,1112,1112,1111,1110,1110,1114,1117,1111,1106,1106,1106,1102,1101,1103,1100,1097,1095,1096,1092,1090,1095,1095,1092,1092,1092,1095,1099,1103,1106,1110,1113,1114,1114,1109,1103,1099,1101,1104,1106,1107,1115,1120,1121,1121,1125,1132,1135,1138,1135,1137,1132,1128,1126,1127,1127,1128,1129,1129,1128,1128],[1165,1168,1168,1169,1170,1171,1175,1179,1182,1184,1186,1186,1187,1188,1190,1191,1190,1190,1190,1190,1188,1186,1185,1184,1186,1188,1190,1191,1191,1190,1187,1185,1183,1183,1182,1179,1173,1168,1170,1174,1179,1184,1183,1176,1174,1171,1170,1177,1186,1187,1182,1177,1175,1177,1179,1179,1179,1175,1169,1164,1160,1160,1165,1177,1191,1207,1223,1239,1258,1266,1269,1272,1276,1282,1282,1277,1263,1247,1234,1224,1213,1201,1192,1189,1190,1193,1197,1201,1207,1215,1223,1231,1240,1245,1244,1241,1239,1231,1219,1208,1198,1191,1184,1177,1170,1164,1158,1153,1149,1142,1135,1132,1128,1125,1122,1118,1118,1120,1116,1112,1112,1111,1110,1109,1108,1109,1110,1107,1103,1104,1104,1101,1100,1100,1098,1096,1094,1095,1092,1089,1091,1091,1090,1091,1091,1093,1097,1102,1107,1109,1109,1111,1112,1108,1102,1098,1099,1102,1104,1104,1109,1114,1114,1115,1120,1127,1133,1135,1133,1137,1135,1130,1130,1131,1130,1130,1130,1130,1130,1130],[1172,1175,1176,1175,1170,1168,1170,1173,1177,1181,1185,1188,1190,1192,1195,1196,1193,1190,1188,1188,1187,1186,1184,1184,1186,1190,1192,1194,1194,1194,1193,1191,1190,1188,1185,1180,1174,1170,1173,1177,1180,1186,1189,1181,1172,1167,1164,1171,1180,1184,1182,1174,1170,1170,1173,1174,1174,1173,1171,1166,1161,1160,1162,1169,1180,1194,1208,1221,1231,1235,1238,1244,1253,1267,1276,1273,1263,1249,1238,1228,1215,1202,1194,1195,1200,1205,1208,1214,1220,1227,1235,1243,1249,1247,1241,1237,1230,1221,1212,1203,1195,1189,1180,1173,1167,1161,1157,1155,1149,1141,1135,1129,1127,1125,1121,1121,1118,1116,1115,1112,1111,1110,1109,1108,1108,1107,1108,1106,1103,1102,1101,1100,1098,1099,1097,1094,1093,1092,1090,1088,1089,1090,1090,1092,1094,1095,1097,1101,1106,1106,1106,1109,1109,1107,1101,1096,1097,1099,1102,1101,1103,1106,1109,1111,1115,1119,1126,1131,1133,1135,1137,1134,1134,1134,1132,1130,1130,1130,1130,1131],[1186,1190,1192,1188,1178,1168,1163,1165,1167,1171,1178,1184,1188,1191,1196,1197,1196,1192,1189,1190,1190,1188,1186,1185,1188,1193,1196,1197,1198,1198,1198,1197,1196,1193,1189,1184,1179,1178,1181,1186,1187,1184,1182,1178,1171,1166,1163,1165,1168,1173,1174,1171,1169,1172,1174,1172,1173,1174,1173,1166,1161,1160,1161,1163,1168,1179,1190,1200,1209,1213,1216,1221,1231,1250,1265,1263,1255,1245,1236,1227,1214,1202,1198,1206,1214,1222,1226,1231,1235,1240,1246,1249,1247,1243,1235,1228,1222,1214,1207,1200,1194,1186,1176,1169,1164,1159,1154,1151,1146,1140,1133,1128,1126,1126,1121,1126,1119,1117,1115,1112,1111,1110,1109,1109,1108,1109,1111,1107,1104,1102,1100,1099,1098,1097,1095,1094,1092,1091,1091,1089,1088,1089,1090,1093,1093,1095,1097,1100,1102,1101,1103,1105,1105,1104,1100,1096,1095,1097,1100,1100,1099,1103,1106,1106,1111,1122,1132,1134,1134,1134,1136,1137,1137,1137,1135,1131,1130,1130,1131,1132],[1192,1195,1196,1190,1179,1167,1160,1159,1160,1163,1170,1177,1183,1188,1194,1199,1199,1197,1196,1196,1194,1192,1189,1188,1192,1196,1198,1199,1201,1201,1201,1201,1201,1199,1195,1191,1188,1187,1190,1194,1194,1188,1183,1177,1172,1167,1164,1163,1164,1165,1166,1164,1165,1168,1170,1170,1170,1172,1171,1165,1160,1158,1157,1157,1159,1164,1171,1180,1188,1194,1198,1206,1218,1236,1250,1249,1244,1238,1232,1223,1212,1203,1205,1215,1227,1236,1239,1241,1246,1249,1252,1249,1242,1234,1226,1220,1213,1206,1202,1198,1193,1185,1178,1172,1166,1159,1152,1147,1142,1140,1135,1129,1126,1124,1121,1120,1116,1116,1115,1115,1112,1110,1109,1109,1109,1112,1113,1108,1105,1103,1103,1099,1097,1096,1094,1092,1091,1091,1092,1090,1090,1089,1089,1089,1090,1094,1097,1097,1098,1098,1100,1100,1100,1099,1097,1094,1093,1094,1096,1098,1101,1103,1104,1103,1111,1124,1134,1136,1136,1135,1137,1139,1139,1138,1136,1132,1131,1131,1132,1133],[1182,1184,1182,1177,1169,1162,1160,1159,1160,1162,1166,1173,1178,1184,1190,1196,1201,1203,1203,1204,1202,1196,1192,1192,1195,1198,1199,1201,1203,1204,1205,1206,1207,1203,1200,1197,1195,1196,1199,1199,1195,1190,1185,1181,1177,1173,1168,1165,1163,1162,1160,1160,1162,1162,1163,1164,1164,1163,1163,1161,1158,1155,1151,1150,1151,1154,1159,1164,1170,1175,1181,1190,1201,1217,1231,1233,1231,1228,1227,1221,1212,1205,1207,1217,1229,1238,1243,1245,1248,1249,1246,1239,1230,1222,1215,1210,1206,1202,1201,1197,1191,1186,1181,1174,1166,1158,1150,1146,1140,1138,1134,1129,1126,1127,1121,1119,1116,1115,1114,1119,1114,1111,1111,1110,1111,1114,1113,1108,1105,1103,1103,1100,1099,1099,1097,1093,1092,1093,1094,1093,1089,1089,1087,1086,1088,1091,1094,1096,1096,1095,1096,1096,1096,1096,1094,1093,1093,1093,1095,1100,1105,1107,1108,1111,1112,1119,1126,1132,1133,1136,1138,1140,1140,1138,1136,1134,1133,1133,1134,1133],[1172,1170,1168,1165,1161,1160,1160,1159,1160,1162,1165,1170,1174,1177,1183,1190,1196,1200,1203,1204,1203,1198,1197,1198,1200,1201,1201,1201,1204,1206,1207,1207,1207,1203,1203,1203,1201,1201,1201,1198,1194,1190,1188,1186,1186,1180,1174,1170,1165,1162,1159,1158,1159,1159,1158,1158,1157,1154,1152,1155,1156,1151,1145,1143,1144,1147,1151,1156,1159,1165,1170,1176,1186,1199,1212,1216,1218,1222,1224,1218,1211,1206,1208,1215,1224,1231,1237,1242,1245,1241,1235,1227,1218,1211,1207,1204,1202,1200,1198,1195,1191,1186,1180,1172,1164,1156,1149,1144,1140,1135,1133,1130,1127,1124,1119,1117,1116,1115,1116,1118,1114,1114,1111,1110,1112,1115,1113,1108,1105,1103,1104,1102,1101,1101,1099,1096,1094,1094,1094,1091,1089,1087,1086,1085,1086,1088,1089,1090,1094,1096,1096,1095,1094,1096,1093,1093,1094,1096,1100,1106,1113,1118,1126,1128,1128,1133,1133,1133,1138,1138,1139,1140,1141,1139,1137,1135,1136,1137,1136,1137],[1165,1163,1163,1164,1159,1159,1159,1159,1160,1161,1163,1167,1172,1175,1178,1182,1187,1192,1196,1199,1199,1200,1203,1203,1202,1201,1202,1203,1205,1207,1209,1209,1207,1204,1207,1209,1208,1206,1205,1203,1198,1196,1195,1192,1188,1184,1179,1175,1170,1168,1166,1162,1158,1157,1155,1154,1155,1153,1152,1155,1155,1152,1147,1144,1145,1146,1148,1151,1155,1161,1164,1169,1176,1185,1195,1201,1206,1214,1220,1214,1208,1207,1209,1214,1221,1230,1236,1237,1238,1232,1224,1216,1208,1203,1200,1199,1200,1204,1206,1202,1193,1185,1177,1169,1161,1154,1147,1144,1136,1132,1130,1128,1126,1124,1120,1116,1116,1118,1117,1117,1115,1114,1111,1111,1112,1115,1113,1109,1107,1105,1106,1103,1101,1101,1100,1099,1095,1094,1094,1091,1089,1087,1086,1086,1085,1086,1087,1089,1091,1095,1092,1096,1093,1095,1096,1099,1100,1103,1108,1114,1124,1135,1140,1141,1139,1139,1139,1141,1143,1142,1141,1140,1139,1141,1145,1144,1145,1145,1144,1145],[1161,1161,1161,1160,1159,1159,1157,1156,1156,1159,1158,1161,1168,1175,1178,1182,1183,1185,1188,1192,1195,1200,1204,1205,1203,1201,1201,1204,1206,1207,1209,1211,1209,1207,1208,1210,1210,1209,1208,1207,1206,1202,1201,1196,1190,1188,1185,1181,1177,1174,1170,1163,1156,1153,1153,1152,1150,1149,1151,1157,1159,1159,1155,1153,1153,1155,1154,1156,1158,1161,1164,1169,1175,1183,1190,1196,1200,1206,1212,1210,1208,1209,1210,1214,1219,1225,1229,1232,1229,1220,1213,1206,1199,1196,1195,1197,1203,1210,1212,1206,1193,1182,1173,1164,1157,1150,1145,1141,1134,1130,1129,1127,1126,1124,1120,1119,1121,1121,1118,1114,1113,1112,1109,1110,1111,1113,1113,1110,1107,1107,1106,1104,1102,1102,1098,1097,1095,1094,1093,1090,1089,1088,1086,1085,1085,1085,1086,1090,1093,1095,1095,1097,1096,1096,1098,1103,1106,1108,1111,1121,1136,1140,1141,1141,1140,1138,1140,1144,1145,1141,1142,1142,1137,1138,1143,1142,1143,1144,1144,1143],[1167,1168,1170,1172,1170,1167,1162,1157,1154,1154,1154,1156,1161,1171,1180,1185,1186,1187,1189,1189,1190,1193,1196,1199,1200,1201,1200,1202,1204,1207,1210,1211,1210,1208,1207,1208,1208,1207,1208,1210,1209,1204,1201,1195,1190,1189,1188,1185,1181,1177,1172,1165,1157,1152,1151,1150,1147,1144,1147,1156,1161,1166,1164,1162,1161,1162,1161,1162,1163,1164,1168,1175,1185,1196,1205,1210,1210,1213,1216,1213,1211,1211,1212,1214,1218,1223,1227,1227,1218,1208,1202,1197,1194,1193,1193,1196,1203,1207,1207,1199,1188,1177,1167,1159,1152,1147,1143,1139,1132,1127,1125,1123,1124,1122,1122,1126,1130,1126,1120,1113,1113,1112,1110,1108,1108,1111,1111,1109,1105,1105,1105,1103,1102,1103,1099,1096,1094,1093,1094,1091,1090,1087,1085,1085,1085,1086,1086,1089,1091,1094,1095,1097,1099,1099,1101,1106,1107,1109,1111,1120,1133,1137,1138,1140,1138,1135,1138,1143,1145,1146,1143,1142,1138,1137,1137,1135,1135,1138,1137,1135],[1175,1187,1191,1192,1192,1190,1184,1172,1157,1153,1153,1155,1161,1169,1179,1188,1194,1197,1198,1194,1191,1190,1189,1189,1192,1194,1197,1198,1200,1204,1208,1209,1207,1207,1206,1205,1206,1207,1208,1209,1206,1202,1199,1194,1190,1188,1188,1185,1182,1178,1173,1167,1160,1156,1154,1151,1150,1149,1151,1155,1159,1167,1169,1169,1169,1169,1168,1168,1169,1173,1180,1189,1200,1213,1223,1226,1227,1228,1226,1222,1218,1218,1216,1215,1216,1219,1219,1218,1210,1201,1196,1192,1190,1189,1190,1192,1196,1198,1197,1191,1181,1172,1162,1155,1149,1144,1140,1136,1131,1126,1123,1122,1123,1121,1122,1124,1127,1124,1120,1113,1112,1113,1111,1108,1106,1108,1107,1104,1102,1103,1102,1099,1100,1102,1098,1096,1094,1093,1094,1090,1089,1086,1085,1085,1085,1085,1085,1087,1093,1096,1096,1097,1098,1099,1102,1106,1106,1108,1112,1115,1120,1123,1126,1130,1132,1137,1142,1145,1144,1145,1141,1139,1137,1135,1133,1132,1134,1136,1135,1134],[1188,1197,1202,1203,1204,1201,1194,1182,1165,1158,1156,1156,1163,1172,1182,1190,1201,1212,1212,1202,1194,1191,1189,1187,1185,1184,1185,1191,1195,1199,1204,1204,1202,1202,1202,1204,1208,1210,1205,1203,1202,1200,1199,1194,1190,1187,1186,1183,1181,1178,1173,1168,1161,1156,1154,1152,1155,1160,1160,1157,1158,1161,1165,1170,1172,1173,1174,1176,1180,1187,1196,1208,1222,1235,1240,1242,1242,1240,1238,1233,1228,1225,1220,1216,1212,1212,1215,1213,1203,1195,1190,1188,1187,1186,1186,1186,1187,1187,1186,1182,1175,1166,1156,1149,1144,1141,1137,1133,1131,1127,1126,1125,1124,1122,1122,1124,1125,1121,1118,1113,1112,1112,1110,1108,1107,1106,1104,1100,1099,1099,1099,1097,1099,1100,1098,1096,1094,1094,1093,1090,1088,1085,1085,1084,1085,1085,1085,1087,1091,1094,1096,1097,1099,1100,1103,1105,1106,1109,1111,1113,1115,1117,1122,1132,1136,1145,1149,1149,1145,1144,1137,1136,1135,1136,1130,1129,1132,1134,1133,1132],[1196,1198,1201,1204,1205,1201,1192,1178,1168,1165,1165,1164,1167,1174,1182,1190,1197,1207,1211,1203,1192,1187,1187,1187,1186,1184,1181,1182,1187,1192,1196,1196,1195,1197,1199,1202,1204,1203,1200,1199,1198,1197,1195,1192,1189,1186,1183,1180,1178,1176,1174,1169,1163,1159,1156,1153,1157,1162,1162,1159,1160,1162,1164,1167,1171,1174,1179,1185,1194,1204,1217,1232,1249,1258,1260,1259,1259,1256,1251,1245,1239,1234,1227,1217,1210,1208,1211,1206,1196,1189,1186,1185,1184,1183,1182,1182,1182,1179,1176,1172,1166,1157,1150,1144,1141,1138,1135,1135,1131,1130,1129,1127,1125,1123,1121,1124,1124,1121,1117,1113,1110,1108,1108,1107,1109,1109,1105,1101,1099,1098,1097,1095,1095,1095,1094,1093,1092,1092,1091,1090,1086,1084,1085,1084,1084,1084,1085,1086,1088,1091,1094,1095,1099,1102,1102,1104,1105,1107,1109,1111,1113,1115,1116,1125,1137,1149,1152,1150,1143,1144,1137,1136,1136,1135,1129,1127,1129,1130,1131,1129],[1204,1200,1189,1188,1190,1188,1185,1178,1176,1179,1178,1173,1169,1171,1177,1184,1191,1195,1194,1189,1182,1179,1180,1183,1184,1184,1182,1179,1178,1182,1185,1184,1187,1190,1193,1196,1199,1199,1197,1197,1196,1195,1194,1191,1189,1185,1182,1180,1178,1176,1173,1169,1164,1160,1157,1157,1157,1160,1159,1157,1163,1168,1170,1170,1172,1177,1185,1194,1207,1223,1238,1255,1272,1277,1279,1279,1278,1273,1267,1259,1250,1245,1234,1220,1209,1202,1201,1195,1191,1186,1183,1180,1178,1179,1178,1179,1176,1173,1169,1163,1157,1150,1145,1141,1138,1140,1135,1133,1130,1131,1129,1126,1124,1121,1120,1122,1122,1120,1116,1113,1109,1107,1107,1109,1109,1109,1106,1102,1100,1097,1096,1094,1093,1093,1092,1091,1092,1090,1087,1087,1085,1084,1084,1083,1084,1084,1084,1085,1088,1091,1092,1094,1098,1100,1100,1100,1100,1101,1103,1108,1112,1115,1114,1122,1134,1148,1151,1149,1141,1141,1134,1133,1133,1131,1129,1127,1127,1127,1128,1127],[1198,1192,1178,1176,1175,1174,1179,1181,1184,1187,1189,1184,1175,1170,1171,1176,1181,1184,1182,1179,1175,1175,1174,1173,1174,1175,1177,1177,1177,1177,1178,1171,1176,1183,1187,1191,1193,1195,1197,1199,1200,1200,1197,1194,1190,1186,1183,1183,1186,1183,1176,1170,1164,1159,1156,1157,1156,1156,1157,1157,1164,1171,1174,1176,1178,1185,1193,1205,1221,1241,1257,1277,1290,1293,1294,1293,1292,1287,1279,1269,1258,1252,1239,1221,1207,1200,1194,1189,1184,1181,1178,1175,1174,1174,1173,1172,1169,1165,1161,1155,1150,1146,1142,1139,1139,1138,1137,1133,1130,1129,1128,1124,1123,1120,1120,1121,1121,1118,1114,1112,1109,1109,1109,1111,1111,1110,1105,1101,1099,1097,1098,1099,1101,1099,1096,1093,1093,1090,1088,1086,1085,1085,1084,1084,1085,1085,1084,1086,1087,1090,1093,1094,1096,1096,1097,1097,1096,1097,1100,1106,1111,1113,1111,1113,1121,1134,1141,1140,1134,1127,1125,1129,1130,1130,1129,1128,1124,1124,1125,1124],[1178,1176,1171,1170,1171,1170,1174,1178,1181,1186,1188,1185,1179,1174,1171,1170,1172,1174,1173,1172,1176,1183,1181,1174,1168,1165,1167,1172,1177,1179,1178,1174,1171,1174,1181,1189,1195,1196,1200,1209,1213,1212,1210,1204,1196,1187,1184,1192,1202,1195,1182,1171,1163,1158,1155,1155,1154,1154,1156,1158,1165,1172,1175,1180,1186,1195,1205,1217,1237,1256,1276,1298,1300,1300,1300,1299,1296,1291,1282,1270,1258,1248,1235,1215,1205,1200,1191,1186,1181,1177,1174,1172,1171,1169,1168,1167,1164,1160,1155,1149,1146,1144,1141,1139,1141,1138,1138,1132,1129,1128,1127,1122,1121,1120,1120,1122,1121,1119,1115,1112,1110,1109,1109,1111,1112,1110,1105,1102,1100,1100,1102,1107,1109,1105,1099,1095,1094,1093,1091,1089,1088,1089,1087,1085,1087,1086,1085,1086,1088,1095,1097,1097,1097,1097,1097,1096,1096,1097,1100,1105,1109,1110,1108,1104,1107,1117,1127,1130,1126,1119,1121,1128,1130,1129,1128,1129,1128,1124,1120,1119],[1164,1163,1165,1167,1170,1170,1170,1173,1176,1178,1179,1180,1178,1174,1172,1170,1168,1167,1167,1167,1174,1185,1187,1178,1169,1164,1166,1174,1182,1185,1181,1174,1170,1170,1176,1189,1199,1199,1201,1211,1219,1222,1219,1212,1200,1188,1180,1185,1193,1189,1179,1168,1159,1154,1153,1150,1149,1151,1154,1159,1167,1173,1178,1185,1194,1204,1217,1234,1248,1265,1288,1301,1301,1300,1299,1296,1292,1286,1276,1263,1251,1238,1225,1209,1198,1193,1186,1181,1177,1176,1173,1169,1166,1165,1164,1162,1160,1157,1150,1147,1145,1143,1142,1138,1137,1137,1136,1133,1130,1128,1127,1124,1121,1119,1120,1121,1121,1119,1115,1113,1112,1110,1109,1111,1112,1111,1107,1105,1105,1104,1106,1111,1109,1106,1102,1098,1095,1096,1095,1091,1090,1093,1091,1087,1087,1086,1087,1089,1092,1097,1097,1097,1098,1099,1099,1097,1096,1096,1100,1104,1106,1107,1105,1101,1101,1106,1114,1115,1115,1119,1123,1127,1128,1127,1128,1127,1127,1126,1121,1117],[1158,1161,1162,1164,1168,1168,1169,1170,1171,1172,1173,1174,1173,1172,1170,1168,1165,1163,1162,1162,1164,1169,1171,1168,1164,1163,1171,1189,1199,1200,1191,1178,1168,1165,1169,1178,1186,1188,1188,1192,1195,1197,1199,1197,1190,1182,1174,1172,1173,1171,1166,1161,1157,1153,1151,1148,1149,1151,1153,1162,1171,1179,1187,1195,1205,1217,1231,1243,1256,1271,1288,1296,1295,1292,1289,1285,1282,1274,1264,1253,1243,1232,1217,1202,1190,1185,1180,1176,1173,1170,1166,1164,1163,1161,1159,1159,1158,1154,1150,1147,1146,1143,1140,1138,1135,1133,1132,1130,1128,1127,1126,1124,1123,1124,1122,1118,1119,1118,1115,1113,1112,1110,1110,1113,1117,1115,1111,1110,1110,1110,1109,1107,1105,1105,1103,1100,1098,1097,1095,1091,1090,1089,1089,1087,1090,1087,1087,1090,1093,1095,1096,1098,1100,1102,1102,1100,1099,1097,1097,1100,1103,1101,1099,1098,1098,1099,1101,1109,1122,1128,1129,1128,1125,1123,1124,1127,1130,1126,1121,1118],[1152,1155,1160,1162,1164,1166,1167,1167,1167,1167,1167,1166,1166,1166,1166,1164,1161,1158,1157,1156,1155,1156,1156,1157,1157,1159,1171,1191,1201,1200,1189,1179,1168,1161,1161,1165,1169,1170,1169,1171,1172,1173,1174,1174,1172,1169,1167,1165,1164,1161,1158,1156,1154,1153,1153,1149,1148,1150,1155,1167,1182,1192,1199,1206,1216,1230,1243,1255,1265,1277,1285,1284,1282,1278,1275,1273,1270,1264,1254,1246,1236,1224,1208,1195,1184,1178,1174,1170,1167,1165,1164,1163,1163,1161,1158,1158,1156,1154,1150,1149,1148,1144,1142,1141,1136,1131,1129,1129,1128,1125,1125,1125,1125,1127,1127,1121,1116,1115,1115,1114,1112,1110,1112,1114,1115,1116,1114,1113,1113,1115,1112,1108,1107,1109,1109,1104,1101,1098,1095,1091,1090,1086,1086,1086,1089,1086,1085,1088,1091,1094,1096,1098,1102,1104,1105,1103,1101,1098,1095,1096,1097,1096,1094,1094,1094,1095,1101,1118,1131,1132,1131,1127,1122,1122,1124,1126,1125,1120,1119,1118],[1142,1145,1152,1156,1159,1160,1162,1163,1162,1162,1163,1164,1162,1160,1158,1156,1153,1150,1149,1149,1149,1149,1149,1150,1150,1152,1159,1169,1177,1178,1173,1168,1160,1152,1154,1158,1159,1158,1156,1154,1154,1154,1154,1154,1156,1156,1156,1157,1157,1156,1153,1152,1153,1153,1150,1149,1149,1150,1159,1173,1194,1206,1210,1215,1225,1238,1249,1252,1255,1264,1271,1268,1265,1263,1261,1257,1255,1253,1247,1241,1230,1216,1200,1190,1182,1176,1171,1167,1165,1162,1163,1161,1159,1156,1155,1155,1154,1154,1150,1150,1148,1146,1143,1140,1135,1131,1130,1128,1125,1125,1125,1125,1126,1127,1126,1124,1120,1116,1114,1113,1112,1111,1110,1113,1117,1119,1114,1112,1114,1114,1114,1111,1110,1109,1108,1105,1100,1100,1095,1091,1088,1086,1087,1086,1086,1085,1083,1084,1087,1090,1094,1098,1102,1105,1107,1104,1101,1097,1093,1091,1093,1093,1091,1090,1094,1094,1098,1109,1120,1124,1126,1123,1120,1120,1124,1125,1124,1120,1119,1119],[1152,1149,1145,1145,1150,1153,1154,1155,1155,1157,1160,1164,1162,1156,1152,1145,1140,1139,1140,1141,1143,1144,1145,1145,1145,1146,1148,1151,1156,1158,1157,1152,1147,1143,1142,1146,1150,1151,1152,1151,1149,1147,1146,1144,1144,1144,1147,1150,1151,1150,1150,1150,1149,1148,1147,1147,1148,1150,1158,1169,1180,1189,1197,1207,1220,1232,1234,1232,1234,1243,1252,1252,1250,1249,1247,1243,1240,1241,1240,1236,1226,1210,1199,1192,1188,1178,1169,1166,1163,1160,1159,1156,1156,1156,1155,1154,1153,1154,1151,1149,1147,1146,1143,1139,1133,1131,1133,1130,1126,1125,1125,1125,1126,1125,1124,1123,1120,1116,1114,1113,1113,1110,1110,1113,1118,1119,1116,1114,1115,1118,1119,1114,1109,1108,1106,1100,1097,1095,1093,1090,1087,1085,1086,1089,1088,1085,1084,1083,1084,1086,1092,1097,1103,1105,1105,1103,1100,1095,1090,1088,1089,1089,1089,1090,1092,1098,1104,1107,1109,1111,1114,1117,1119,1120,1123,1125,1125,1121,1120,1121],[1165,1167,1162,1154,1148,1144,1143,1145,1146,1150,1154,1155,1154,1151,1147,1141,1143,1150,1151,1149,1144,1140,1139,1141,1142,1143,1144,1145,1146,1148,1148,1143,1139,1136,1135,1135,1138,1142,1147,1149,1149,1148,1148,1148,1145,1143,1141,1141,1143,1143,1146,1148,1146,1145,1145,1144,1146,1147,1153,1162,1170,1177,1186,1199,1214,1221,1217,1215,1219,1229,1240,1241,1239,1239,1234,1231,1226,1227,1231,1231,1224,1210,1200,1194,1190,1179,1167,1162,1160,1157,1155,1155,1155,1155,1152,1151,1152,1153,1152,1150,1146,1143,1141,1138,1135,1134,1134,1130,1126,1125,1125,1125,1126,1125,1124,1123,1120,1115,1113,1112,1113,1111,1110,1113,1118,1118,1115,1113,1116,1118,1118,1116,1112,1107,1102,1098,1095,1093,1091,1092,1094,1091,1086,1087,1086,1085,1085,1086,1084,1084,1089,1095,1100,1103,1104,1101,1096,1090,1086,1084,1088,1089,1091,1096,1100,1108,1120,1127,1126,1122,1120,1119,1120,1120,1123,1124,1125,1124,1122,1122],[1169,1170,1169,1165,1161,1154,1144,1138,1138,1139,1142,1144,1146,1144,1142,1140,1148,1156,1157,1157,1154,1149,1141,1138,1139,1140,1140,1139,1139,1139,1139,1136,1132,1131,1131,1131,1132,1136,1140,1141,1143,1144,1146,1146,1147,1146,1147,1145,1143,1141,1140,1142,1141,1142,1144,1144,1146,1146,1149,1157,1163,1168,1177,1190,1205,1206,1201,1201,1207,1218,1230,1233,1231,1230,1226,1222,1216,1216,1222,1224,1221,1210,1201,1193,1188,1178,1166,1159,1157,1154,1152,1151,1152,1149,1151,1151,1151,1152,1151,1150,1145,1142,1139,1136,1134,1134,1133,1131,1127,1125,1125,1125,1126,1125,1124,1123,1119,1115,1113,1112,1113,1111,1111,1113,1118,1119,1116,1112,1111,1116,1119,1117,1114,1110,1105,1101,1097,1095,1095,1095,1096,1094,1091,1088,1085,1083,1085,1088,1086,1084,1087,1092,1096,1100,1101,1098,1090,1085,1083,1086,1093,1097,1097,1100,1104,1109,1117,1125,1127,1128,1127,1123,1121,1121,1123,1125,1125,1126,1125,1124],[1172,1171,1170,1167,1165,1159,1152,1147,1143,1139,1138,1138,1137,1138,1137,1138,1147,1156,1159,1159,1159,1156,1151,1146,1141,1139,1138,1138,1138,1138,1137,1135,1135,1136,1137,1137,1131,1132,1134,1136,1138,1140,1142,1142,1142,1142,1143,1145,1146,1146,1145,1143,1142,1141,1141,1142,1144,1145,1147,1151,1156,1160,1166,1175,1182,1184,1183,1186,1196,1208,1222,1226,1224,1223,1220,1214,1207,1205,1212,1215,1213,1204,1195,1188,1186,1175,1164,1157,1154,1151,1147,1148,1146,1150,1154,1155,1154,1152,1151,1151,1147,1143,1139,1135,1132,1131,1134,1132,1129,1128,1126,1127,1127,1127,1126,1123,1119,1114,1112,1111,1111,1111,1111,1112,1115,1115,1113,1111,1110,1115,1118,1115,1111,1108,1107,1102,1098,1096,1099,1098,1095,1093,1092,1089,1086,1086,1085,1084,1082,1082,1085,1089,1093,1096,1094,1090,1084,1082,1083,1089,1096,1101,1103,1102,1102,1106,1111,1116,1121,1122,1125,1124,1123,1121,1122,1127,1125,1124,1123,1121],[1175,1175,1175,1172,1168,1166,1164,1160,1156,1152,1151,1148,1145,1143,1143,1147,1156,1159,1160,1160,1160,1160,1159,1154,1150,1148,1148,1146,1145,1144,1145,1146,1147,1146,1143,1141,1137,1135,1134,1131,1133,1137,1137,1139,1140,1140,1140,1142,1143,1146,1147,1146,1144,1143,1143,1143,1143,1143,1142,1145,1149,1152,1155,1158,1162,1165,1167,1173,1183,1196,1215,1221,1219,1216,1212,1206,1198,1193,1198,1202,1200,1193,1186,1182,1180,1168,1156,1150,1148,1145,1143,1142,1145,1150,1151,1151,1152,1152,1152,1151,1150,1147,1142,1139,1139,1133,1133,1131,1131,1130,1129,1130,1132,1127,1127,1124,1119,1114,1111,1110,1111,1111,1112,1114,1115,1115,1112,1110,1109,1110,1111,1109,1109,1106,1105,1102,1100,1098,1100,1099,1094,1091,1092,1090,1088,1087,1087,1084,1081,1083,1086,1089,1093,1093,1088,1084,1081,1081,1083,1088,1093,1098,1101,1100,1099,1101,1103,1105,1110,1114,1120,1121,1119,1119,1121,1123,1124,1123,1123,1122],[1172,1173,1175,1175,1172,1170,1171,1171,1170,1166,1165,1164,1160,1159,1158,1160,1162,1163,1163,1162,1160,1160,1160,1160,1157,1156,1157,1155,1152,1150,1157,1159,1159,1155,1153,1152,1149,1144,1140,1135,1132,1135,1136,1137,1137,1138,1140,1140,1141,1142,1145,1147,1146,1145,1144,1143,1143,1143,1141,1141,1142,1142,1144,1149,1154,1156,1159,1162,1169,1180,1197,1215,1213,1210,1206,1201,1193,1184,1184,1186,1185,1180,1174,1171,1165,1155,1147,1143,1142,1140,1142,1143,1146,1151,1156,1159,1160,1161,1160,1158,1158,1155,1150,1144,1138,1136,1134,1131,1130,1130,1129,1130,1130,1129,1128,1124,1119,1114,1111,1110,1111,1111,1111,1112,1114,1114,1112,1110,1109,1110,1113,1110,1109,1105,1102,1102,1101,1099,1100,1098,1095,1091,1091,1091,1088,1088,1086,1083,1081,1082,1087,1091,1092,1090,1085,1081,1080,1081,1082,1084,1086,1091,1094,1094,1094,1094,1096,1100,1102,1105,1109,1113,1115,1116,1120,1124,1123,1122,1121,1123],[1175,1175,1175,1176,1174,1172,1172,1172,1172,1171,1170,1171,1168,1167,1166,1165,1164,1163,1163,1162,1161,1160,1160,1160,1160,1160,1160,1160,1160,1161,1162,1163,1161,1157,1156,1156,1155,1153,1147,1139,1132,1132,1134,1135,1134,1134,1137,1139,1139,1139,1141,1144,1145,1145,1144,1143,1142,1140,1139,1140,1140,1139,1140,1141,1145,1149,1155,1157,1160,1168,1182,1202,1204,1202,1200,1195,1186,1174,1169,1172,1172,1168,1164,1159,1152,1144,1140,1139,1137,1137,1144,1151,1158,1164,1168,1172,1174,1177,1179,1180,1179,1175,1166,1157,1147,1138,1134,1131,1130,1131,1129,1130,1130,1129,1127,1124,1120,1115,1111,1110,1109,1109,1108,1109,1111,1113,1112,1112,1110,1108,1113,1115,1109,1108,1103,1100,1099,1097,1097,1094,1091,1092,1090,1089,1088,1087,1086,1082,1079,1080,1085,1089,1089,1087,1082,1080,1082,1086,1087,1085,1084,1085,1087,1087,1088,1092,1100,1108,1112,1115,1118,1119,1118,1117,1117,1122,1122,1122,1121,1121],[1175,1175,1175,1175,1175,1173,1173,1172,1172,1171,1170,1169,1171,1171,1166,1167,1166,1165,1166,1165,1165,1164,1162,1162,1162,1162,1163,1163,1166,1170,1171,1170,1166,1162,1159,1154,1155,1154,1153,1147,1139,1134,1130,1129,1129,1131,1132,1132,1135,1136,1137,1139,1141,1141,1141,1143,1141,1137,1137,1136,1134,1133,1135,1137,1138,1138,1141,1147,1151,1156,1166,1180,1188,1189,1191,1187,1179,1167,1157,1156,1157,1156,1155,1150,1143,1138,1136,1135,1137,1142,1151,1161,1171,1177,1182,1187,1191,1196,1199,1200,1198,1191,1181,1170,1156,1146,1139,1134,1131,1128,1129,1130,1129,1127,1125,1123,1120,1115,1110,1108,1109,1109,1106,1107,1109,1112,1112,1109,1109,1108,1110,1109,1109,1109,1102,1097,1098,1095,1095,1093,1089,1089,1090,1087,1086,1086,1086,1082,1078,1079,1081,1084,1086,1084,1080,1084,1092,1100,1104,1102,1095,1088,1086,1088,1093,1101,1110,1115,1120,1125,1128,1128,1126,1121,1118,1121,1122,1121,1120,1120],[1177,1178,1176,1175,1175,1174,1175,1173,1173,1172,1171,1172,1173,1174,1168,1167,1169,1167,1166,1166,1165,1165,1163,1162,1163,1163,1164,1163,1169,1172,1172,1172,1167,1161,1156,1155,1159,1159,1158,1155,1148,1141,1139,1138,1137,1141,1140,1133,1130,1132,1134,1134,1136,1137,1141,1141,1138,1136,1136,1136,1132,1130,1134,1138,1138,1138,1138,1141,1145,1149,1156,1164,1174,1179,1180,1179,1172,1160,1148,1144,1148,1147,1144,1140,1136,1134,1133,1135,1140,1148,1159,1171,1184,1192,1197,1200,1205,1207,1210,1211,1211,1204,1192,1178,1164,1153,1144,1139,1134,1131,1128,1128,1127,1125,1124,1122,1119,1114,1110,1109,1111,1109,1106,1108,1112,1114,1112,1111,1109,1108,1107,1106,1107,1102,1100,1097,1098,1093,1092,1091,1089,1086,1085,1085,1086,1085,1086,1082,1078,1078,1079,1080,1081,1081,1087,1097,1105,1110,1111,1108,1102,1094,1088,1090,1099,1105,1112,1119,1124,1127,1128,1129,1127,1123,1118,1118,1121,1120,1119,1120],[1182,1183,1180,1176,1176,1174,1174,1174,1176,1173,1175,1174,1172,1172,1170,1169,1169,1167,1166,1166,1165,1166,1168,1169,1168,1168,1168,1169,1170,1172,1172,1172,1168,1161,1158,1159,1159,1158,1156,1155,1153,1146,1142,1142,1143,1145,1145,1140,1132,1129,1130,1130,1131,1136,1140,1139,1135,1135,1135,1136,1134,1132,1135,1140,1144,1143,1137,1137,1140,1143,1149,1158,1167,1171,1170,1168,1162,1152,1140,1138,1140,1138,1137,1134,1131,1130,1131,1136,1142,1153,1164,1178,1194,1203,1207,1210,1215,1220,1221,1219,1215,1210,1200,1183,1170,1158,1148,1142,1137,1132,1129,1127,1124,1123,1123,1121,1117,1114,1111,1109,1109,1111,1108,1110,1114,1114,1113,1112,1113,1112,1110,1110,1106,1101,1098,1098,1097,1093,1091,1091,1089,1085,1084,1084,1084,1084,1083,1080,1078,1078,1077,1078,1080,1087,1099,1105,1111,1115,1116,1112,1104,1095,1089,1091,1098,1107,1116,1124,1128,1130,1130,1127,1121,1118,1116,1115,1119,1118,1117,1119],[1185,1185,1183,1177,1177,1176,1175,1177,1178,1175,1175,1174,1174,1174,1176,1174,1173,1170,1166,1166,1166,1167,1171,1174,1174,1174,1174,1173,1173,1173,1173,1172,1168,1163,1158,1160,1162,1162,1159,1159,1158,1154,1151,1148,1147,1145,1145,1144,1136,1128,1124,1125,1127,1133,1136,1135,1134,1134,1135,1137,1134,1132,1133,1137,1137,1137,1136,1135,1136,1139,1142,1149,1157,1162,1161,1157,1147,1135,1127,1130,1132,1133,1132,1130,1128,1128,1130,1135,1144,1156,1169,1183,1199,1206,1212,1217,1223,1226,1227,1225,1219,1211,1200,1183,1169,1158,1149,1141,1136,1132,1128,1126,1123,1121,1120,1119,1117,1114,1110,1107,1109,1111,1109,1111,1112,1113,1114,1111,1116,1110,1112,1105,1103,1102,1100,1095,1093,1092,1091,1091,1090,1088,1085,1084,1084,1084,1083,1081,1077,1077,1077,1080,1089,1099,1107,1111,1117,1121,1122,1119,1110,1100,1091,1089,1095,1105,1114,1121,1127,1130,1131,1127,1121,1117,1115,1115,1116,1117,1119,1118],[1187,1187,1188,1179,1176,1176,1176,1180,1181,1182,1178,1175,1173,1175,1176,1175,1174,1173,1171,1170,1170,1171,1173,1174,1174,1174,1174,1173,1173,1172,1172,1172,1169,1163,1160,1164,1170,1174,1174,1171,1169,1165,1160,1155,1152,1150,1148,1145,1141,1132,1123,1120,1121,1121,1124,1129,1130,1131,1131,1133,1134,1134,1133,1136,1135,1140,1138,1140,1135,1133,1134,1139,1146,1151,1153,1150,1141,1127,1120,1123,1125,1127,1127,1126,1125,1127,1129,1134,1143,1155,1170,1184,1200,1208,1214,1220,1226,1229,1231,1230,1223,1211,1196,1179,1165,1155,1147,1141,1135,1130,1126,1124,1122,1119,1118,1117,1115,1113,1109,1107,1109,1108,1108,1111,1117,1118,1113,1110,1108,1109,1107,1107,1102,1100,1098,1095,1092,1091,1091,1089,1088,1089,1087,1085,1084,1085,1085,1083,1079,1076,1077,1083,1092,1101,1107,1113,1118,1124,1125,1126,1119,1107,1094,1089,1094,1105,1115,1123,1128,1131,1132,1130,1124,1119,1116,1117,1118,1118,1117,1117],[1187,1187,1183,1178,1177,1176,1178,1179,1183,1187,1181,1176,1175,1175,1174,1176,1174,1173,1172,1173,1173,1173,1173,1174,1175,1175,1175,1174,1174,1173,1172,1172,1170,1165,1166,1179,1189,1195,1195,1191,1186,1180,1175,1172,1167,1159,1152,1147,1145,1140,1132,1127,1122,1118,1116,1116,1120,1125,1126,1128,1130,1133,1133,1138,1138,1138,1138,1139,1136,1131,1128,1129,1133,1137,1143,1142,1135,1126,1118,1120,1123,1124,1124,1124,1125,1126,1129,1134,1142,1152,1166,1178,1193,1204,1212,1219,1227,1230,1231,1226,1218,1202,1186,1174,1162,1152,1143,1136,1129,1124,1121,1120,1119,1118,1118,1117,1115,1113,1111,1110,1111,1108,1107,1108,1113,1114,1113,1108,1108,1108,1108,1105,1101,1100,1098,1095,1092,1091,1090,1089,1088,1087,1086,1084,1084,1084,1084,1084,1082,1076,1076,1080,1086,1095,1102,1109,1116,1122,1125,1127,1122,1116,1102,1093,1097,1108,1120,1127,1131,1133,1133,1133,1128,1122,1115,1114,1117,1118,1117,1117],[1189,1187,1183,1179,1177,1177,1180,1180,1186,1191,1182,1177,1177,1179,1181,1175,1176,1175,1178,1176,1176,1177,1176,1178,1178,1179,1177,1176,1177,1176,1175,1175,1173,1174,1184,1198,1214,1225,1224,1217,1209,1202,1196,1192,1187,1178,1169,1157,1148,1145,1141,1137,1131,1122,1118,1115,1115,1121,1130,1133,1130,1133,1134,1137,1134,1134,1132,1130,1131,1128,1126,1126,1128,1129,1134,1135,1130,1121,1114,1118,1124,1124,1123,1123,1124,1127,1132,1135,1140,1148,1158,1170,1182,1192,1201,1209,1214,1215,1214,1209,1199,1189,1176,1170,1159,1149,1139,1129,1120,1119,1119,1118,1116,1118,1118,1118,1117,1115,1114,1112,1111,1108,1107,1107,1109,1112,1112,1111,1109,1109,1106,1107,1103,1100,1099,1095,1091,1090,1089,1088,1087,1085,1084,1084,1083,1083,1084,1085,1083,1078,1076,1076,1079,1087,1095,1103,1110,1115,1121,1124,1123,1116,1105,1096,1096,1109,1119,1124,1125,1130,1130,1131,1130,1123,1116,1116,1119,1119,1118,1118],[1195,1190,1184,1182,1180,1183,1184,1188,1192,1188,1180,1179,1179,1179,1177,1177,1178,1179,1179,1178,1182,1184,1181,1180,1181,1181,1179,1178,1178,1179,1177,1177,1176,1181,1191,1206,1227,1243,1248,1241,1230,1224,1221,1220,1214,1200,1185,1172,1159,1149,1145,1142,1136,1130,1129,1124,1121,1132,1143,1146,1144,1140,1135,1133,1132,1131,1126,1125,1127,1126,1127,1127,1127,1128,1128,1128,1124,1117,1110,1113,1126,1128,1126,1123,1123,1128,1133,1138,1142,1148,1154,1161,1166,1174,1183,1189,1192,1194,1193,1190,1184,1176,1168,1162,1154,1143,1134,1124,1117,1119,1120,1121,1123,1122,1122,1121,1122,1122,1119,1113,1110,1107,1106,1107,1110,1112,1113,1110,1109,1107,1107,1107,1107,1102,1097,1095,1091,1089,1088,1087,1086,1083,1084,1083,1083,1084,1085,1086,1086,1082,1077,1075,1076,1081,1090,1096,1101,1108,1120,1125,1124,1114,1104,1092,1094,1102,1109,1113,1118,1126,1128,1129,1128,1119,1119,1118,1123,1120,1116,1115],[1194,1188,1184,1184,1184,1180,1180,1181,1183,1180,1178,1179,1178,1178,1179,1180,1184,1184,1182,1184,1184,1183,1185,1191,1192,1191,1189,1184,1181,1180,1178,1177,1177,1181,1186,1195,1208,1219,1233,1241,1248,1252,1249,1245,1238,1222,1203,1185,1169,1154,1145,1142,1138,1136,1133,1127,1123,1133,1140,1145,1143,1142,1138,1141,1136,1130,1121,1115,1122,1126,1127,1126,1126,1129,1126,1123,1115,1106,1104,1114,1127,1128,1129,1126,1123,1127,1131,1135,1139,1146,1154,1164,1172,1175,1179,1181,1182,1183,1182,1181,1178,1172,1162,1155,1147,1140,1135,1123,1116,1118,1119,1122,1121,1122,1121,1120,1121,1120,1117,1113,1110,1106,1106,1107,1109,1111,1112,1111,1110,1108,1107,1107,1106,1102,1098,1096,1092,1089,1088,1086,1087,1085,1083,1083,1084,1085,1085,1086,1087,1084,1079,1075,1075,1078,1083,1087,1095,1105,1116,1120,1120,1113,1106,1097,1092,1094,1099,1103,1110,1118,1125,1128,1124,1113,1117,1118,1123,1118,1116,1115],[1187,1184,1181,1179,1179,1175,1176,1178,1181,1181,1179,1180,1180,1179,1181,1181,1182,1184,1185,1184,1186,1186,1197,1209,1216,1216,1212,1201,1189,1182,1180,1177,1178,1179,1179,1185,1191,1198,1211,1226,1246,1257,1253,1251,1246,1233,1216,1192,1170,1154,1145,1141,1138,1137,1135,1127,1120,1131,1134,1137,1138,1136,1136,1140,1136,1136,1124,1117,1122,1126,1126,1125,1125,1126,1123,1114,1105,1104,1102,1111,1120,1125,1126,1128,1126,1123,1130,1134,1135,1140,1148,1162,1173,1176,1179,1179,1178,1179,1178,1178,1175,1168,1157,1148,1141,1135,1130,1122,1114,1118,1121,1121,1123,1122,1121,1121,1122,1121,1116,1110,1106,1104,1104,1105,1108,1110,1112,1114,1112,1109,1108,1106,1103,1100,1099,1096,1093,1089,1087,1086,1087,1085,1083,1083,1084,1085,1085,1086,1086,1083,1078,1075,1075,1080,1084,1084,1088,1094,1101,1108,1112,1114,1116,1113,1105,1096,1095,1099,1101,1107,1112,1117,1117,1114,1114,1113,1116,1117,1117,1114],[1181,1179,1178,1177,1174,1173,1176,1182,1188,1192,1187,1183,1182,1180,1180,1181,1181,1183,1184,1185,1188,1190,1203,1218,1225,1224,1217,1203,1190,1179,1178,1177,1177,1177,1178,1179,1183,1187,1200,1220,1233,1236,1234,1231,1228,1220,1205,1188,1167,1152,1144,1139,1137,1138,1136,1129,1120,1123,1127,1128,1130,1134,1133,1135,1134,1132,1124,1119,1121,1126,1124,1120,1122,1124,1114,1108,1111,1110,1103,1111,1123,1125,1126,1128,1127,1121,1127,1132,1134,1137,1143,1152,1162,1169,1172,1176,1180,1179,1176,1174,1171,1163,1152,1143,1136,1131,1127,1119,1114,1116,1118,1119,1120,1119,1119,1119,1118,1120,1115,1110,1106,1103,1104,1105,1107,1111,1113,1117,1115,1111,1107,1105,1103,1100,1098,1094,1092,1089,1086,1086,1088,1084,1082,1083,1083,1083,1083,1084,1082,1079,1075,1074,1076,1088,1097,1099,1096,1095,1096,1104,1115,1122,1129,1128,1123,1106,1106,1103,1098,1099,1105,1106,1104,1104,1107,1113,1118,1123,1126,1125],[1172,1172,1172,1173,1173,1174,1178,1187,1195,1201,1199,1193,1187,1184,1181,1182,1181,1183,1184,1185,1187,1190,1195,1199,1201,1200,1195,1187,1179,1176,1178,1178,1176,1175,1175,1178,1178,1179,1191,1204,1209,1208,1206,1202,1197,1191,1183,1174,1164,1149,1140,1135,1136,1136,1136,1132,1122,1116,1114,1115,1115,1120,1123,1123,1124,1124,1116,1119,1126,1126,1126,1127,1126,1122,1113,1110,1121,1116,1107,1115,1125,1125,1126,1127,1124,1117,1117,1116,1121,1131,1138,1147,1156,1165,1169,1172,1176,1177,1174,1171,1165,1155,1147,1138,1130,1125,1123,1120,1115,1114,1118,1119,1119,1116,1115,1115,1113,1112,1111,1108,1106,1104,1105,1106,1106,1110,1113,1116,1112,1109,1108,1106,1104,1102,1098,1096,1092,1089,1086,1085,1087,1086,1082,1082,1082,1083,1083,1081,1079,1076,1074,1074,1079,1092,1102,1108,1114,1115,1115,1117,1122,1129,1131,1131,1129,1121,1118,1115,1114,1113,1110,1109,1107,1106,1113,1118,1121,1122,1127,1129],[1167,1167,1167,1169,1171,1173,1177,1185,1196,1208,1211,1210,1206,1199,1190,1185,1183,1184,1184,1183,1184,1186,1187,1187,1189,1189,1183,1178,1179,1179,1178,1177,1175,1175,1176,1177,1174,1174,1176,1182,1182,1180,1179,1176,1174,1171,1168,1164,1156,1145,1138,1138,1138,1137,1134,1135,1132,1129,1126,1123,1123,1116,1113,1114,1113,1112,1113,1119,1126,1128,1129,1132,1129,1119,1111,1119,1127,1126,1112,1106,1110,1115,1123,1125,1120,1109,1101,1100,1101,1112,1130,1139,1146,1155,1162,1168,1175,1176,1171,1168,1156,1146,1140,1132,1125,1122,1119,1115,1113,1113,1115,1115,1116,1116,1115,1118,1119,1117,1111,1105,1103,1102,1101,1101,1104,1108,1112,1115,1112,1109,1107,1106,1105,1101,1096,1094,1091,1088,1085,1083,1087,1086,1082,1082,1082,1082,1080,1078,1076,1074,1073,1075,1082,1092,1103,1111,1120,1123,1125,1127,1130,1135,1135,1136,1135,1130,1131,1132,1130,1128,1123,1113,1111,1109,1112,1117,1118,1123,1125,1129],[1168,1167,1168,1169,1172,1174,1177,1185,1201,1223,1232,1232,1230,1215,1195,1186,1184,1184,1184,1183,1183,1184,1183,1182,1183,1183,1183,1179,1177,1177,1175,1174,1173,1174,1174,1173,1172,1170,1165,1163,1163,1164,1163,1162,1162,1163,1164,1158,1151,1141,1138,1140,1139,1137,1134,1136,1136,1132,1129,1127,1125,1122,1122,1122,1118,1113,1111,1111,1116,1117,1117,1115,1113,1111,1120,1134,1142,1145,1129,1119,1109,1103,1105,1108,1105,1101,1104,1110,1109,1101,1114,1125,1134,1144,1155,1163,1167,1165,1162,1157,1146,1137,1129,1124,1120,1117,1115,1112,1110,1109,1110,1112,1112,1113,1115,1114,1115,1115,1112,1104,1100,1098,1099,1101,1104,1107,1110,1112,1112,1110,1107,1109,1106,1101,1097,1093,1089,1087,1084,1082,1084,1084,1082,1082,1081,1081,1079,1078,1077,1074,1073,1075,1080,1086,1098,1110,1120,1124,1128,1130,1132,1131,1131,1131,1131,1132,1132,1133,1132,1131,1128,1118,1114,1113,1111,1113,1117,1119,1124,1127],[1167,1168,1169,1170,1174,1175,1175,1184,1199,1214,1224,1228,1229,1217,1193,1188,1187,1185,1186,1185,1186,1184,1182,1180,1183,1183,1183,1179,1176,1173,1173,1172,1169,1170,1172,1172,1172,1170,1167,1163,1161,1161,1160,1157,1158,1159,1158,1154,1146,1139,1140,1140,1138,1137,1136,1140,1139,1131,1126,1128,1127,1125,1124,1123,1120,1116,1113,1117,1125,1126,1126,1122,1123,1125,1135,1151,1161,1159,1151,1139,1125,1115,1113,1113,1113,1119,1126,1128,1120,1109,1109,1125,1136,1145,1153,1161,1162,1158,1156,1149,1137,1130,1125,1121,1119,1117,1113,1112,1110,1107,1107,1109,1111,1111,1111,1111,1111,1108,1105,1101,1098,1098,1098,1100,1103,1107,1109,1112,1111,1109,1107,1107,1104,1100,1097,1093,1089,1087,1084,1081,1082,1083,1083,1082,1081,1080,1079,1080,1079,1076,1073,1074,1078,1084,1097,1105,1112,1117,1120,1122,1124,1124,1123,1123,1124,1123,1122,1123,1119,1119,1122,1117,1113,1113,1111,1111,1111,1117,1118,1117],[1167,1168,1169,1172,1174,1175,1177,1181,1187,1197,1203,1206,1205,1201,1191,1188,1187,1185,1185,1185,1183,1180,1178,1178,1178,1177,1177,1175,1172,1172,1171,1170,1169,1169,1172,1176,1179,1171,1165,1164,1160,1157,1156,1154,1154,1151,1149,1145,1140,1137,1139,1139,1138,1136,1138,1142,1141,1130,1130,1138,1133,1130,1125,1124,1123,1121,1120,1128,1135,1137,1143,1144,1144,1146,1157,1172,1184,1181,1167,1156,1147,1142,1144,1145,1141,1138,1138,1138,1132,1123,1116,1117,1134,1145,1158,1167,1161,1150,1144,1136,1128,1124,1122,1121,1121,1116,1112,1111,1112,1114,1113,1111,1108,1106,1106,1108,1107,1105,1103,1102,1100,1099,1098,1099,1101,1105,1106,1110,1111,1108,1107,1106,1103,1100,1095,1092,1089,1087,1084,1081,1081,1082,1084,1085,1082,1079,1080,1079,1079,1078,1075,1074,1075,1081,1091,1101,1107,1111,1112,1113,1116,1115,1113,1112,1115,1116,1115,1114,1111,1109,1112,1117,1118,1116,1115,1110,1109,1113,1118,1121],[1168,1169,1169,1172,1175,1178,1178,1180,1182,1186,1189,1190,1189,1189,1189,1189,1186,1188,1186,1183,1178,1177,1176,1173,1172,1172,1172,1171,1171,1170,1168,1168,1167,1168,1172,1182,1183,1168,1161,1161,1161,1157,1154,1153,1151,1147,1144,1140,1138,1136,1137,1137,1136,1136,1142,1141,1136,1128,1128,1132,1130,1127,1126,1127,1128,1127,1127,1130,1137,1147,1159,1167,1169,1172,1181,1195,1203,1197,1184,1173,1165,1159,1158,1156,1155,1150,1145,1142,1141,1133,1118,1115,1133,1143,1153,1157,1153,1143,1135,1129,1124,1120,1120,1121,1120,1115,1114,1114,1115,1115,1113,1111,1108,1107,1106,1106,1105,1105,1103,1102,1099,1099,1100,1100,1101,1104,1105,1108,1109,1108,1105,1103,1102,1098,1094,1090,1089,1087,1084,1081,1080,1081,1083,1085,1081,1079,1079,1079,1080,1079,1079,1077,1074,1076,1084,1092,1100,1104,1106,1105,1105,1103,1101,1103,1112,1114,1114,1112,1108,1104,1104,1119,1122,1120,1119,1111,1113,1112,1114,1114],[1169,1170,1171,1173,1176,1179,1178,1180,1182,1184,1185,1185,1186,1187,1188,1188,1184,1186,1187,1184,1181,1179,1176,1171,1170,1170,1169,1168,1167,1166,1165,1163,1163,1161,1164,1166,1164,1159,1157,1156,1160,1158,1155,1152,1148,1146,1143,1142,1140,1138,1136,1135,1136,1140,1140,1134,1130,1128,1129,1130,1128,1127,1127,1127,1128,1129,1129,1131,1138,1153,1166,1178,1187,1193,1200,1210,1210,1201,1191,1183,1177,1173,1170,1168,1165,1159,1153,1152,1147,1135,1125,1122,1131,1140,1145,1148,1146,1138,1130,1123,1118,1115,1115,1112,1109,1109,1112,1114,1113,1111,1111,1110,1108,1107,1105,1102,1103,1103,1102,1100,1098,1098,1098,1099,1102,1104,1107,1107,1108,1107,1102,1101,1099,1097,1095,1091,1089,1087,1084,1081,1080,1080,1078,1078,1079,1079,1078,1078,1080,1079,1079,1079,1074,1074,1080,1089,1097,1100,1101,1098,1095,1092,1094,1100,1107,1109,1107,1105,1102,1103,1105,1112,1118,1123,1118,1118,1118,1113,1113,1110],[1168,1170,1173,1174,1178,1180,1180,1181,1184,1187,1188,1186,1185,1186,1187,1187,1184,1184,1184,1182,1178,1176,1175,1171,1170,1170,1169,1166,1165,1165,1162,1162,1160,1159,1159,1160,1156,1153,1157,1156,1158,1158,1155,1152,1146,1142,1141,1142,1141,1141,1138,1139,1140,1138,1136,1131,1130,1130,1129,1130,1127,1129,1130,1129,1130,1132,1131,1133,1144,1158,1174,1188,1197,1203,1212,1222,1219,1209,1200,1192,1188,1185,1183,1182,1180,1177,1174,1169,1160,1146,1127,1115,1120,1132,1140,1144,1141,1133,1123,1115,1109,1103,1096,1096,1096,1096,1096,1106,1109,1109,1109,1108,1107,1107,1106,1103,1103,1100,1099,1099,1098,1096,1095,1098,1099,1101,1104,1107,1106,1102,1099,1099,1097,1097,1093,1089,1088,1087,1084,1084,1083,1079,1077,1077,1077,1079,1078,1077,1077,1078,1079,1077,1074,1075,1080,1088,1095,1095,1092,1089,1088,1090,1095,1100,1101,1099,1099,1103,1109,1110,1116,1121,1124,1125,1120,1119,1116,1117,1110,1109],[1167,1169,1173,1174,1177,1181,1183,1184,1188,1195,1200,1198,1189,1186,1187,1186,1184,1184,1184,1182,1180,1176,1174,1171,1171,1170,1169,1165,1165,1165,1161,1161,1159,1160,1159,1159,1158,1156,1155,1155,1156,1155,1152,1148,1143,1139,1138,1144,1141,1138,1138,1136,1136,1134,1132,1131,1131,1131,1129,1129,1131,1131,1131,1132,1132,1134,1133,1134,1151,1161,1182,1195,1205,1214,1226,1235,1232,1220,1211,1203,1199,1198,1199,1201,1201,1199,1195,1181,1168,1152,1131,1112,1106,1108,1112,1114,1113,1110,1105,1102,1096,1096,1104,1108,1109,1102,1096,1096,1096,1106,1107,1107,1110,1110,1107,1104,1102,1100,1100,1099,1097,1095,1095,1097,1097,1097,1101,1101,1101,1099,1098,1099,1098,1097,1094,1088,1086,1086,1084,1082,1080,1076,1076,1077,1077,1078,1077,1076,1077,1077,1077,1075,1073,1074,1079,1086,1090,1087,1085,1086,1089,1093,1096,1096,1095,1096,1106,1112,1119,1121,1126,1128,1130,1128,1125,1121,1120,1122,1118,1116],[1167,1169,1172,1174,1175,1178,1180,1183,1189,1194,1199,1201,1196,1188,1187,1186,1184,1184,1182,1181,1180,1176,1175,1173,1175,1172,1172,1169,1168,1166,1163,1162,1161,1160,1160,1159,1158,1157,1155,1154,1155,1155,1151,1145,1141,1138,1139,1140,1137,1134,1134,1133,1134,1132,1131,1132,1132,1132,1130,1131,1133,1133,1135,1135,1134,1134,1135,1139,1145,1162,1184,1203,1211,1223,1238,1248,1247,1235,1222,1215,1212,1213,1217,1221,1222,1216,1207,1190,1173,1155,1138,1122,1105,1096,1096,1096,1096,1096,1096,1108,1115,1122,1127,1126,1123,1118,1111,1096,1096,1096,1105,1106,1107,1107,1106,1104,1101,1098,1097,1098,1098,1096,1094,1095,1095,1095,1095,1095,1098,1099,1100,1100,1097,1096,1091,1085,1085,1085,1083,1082,1077,1075,1075,1075,1075,1076,1076,1076,1076,1076,1076,1076,1074,1073,1075,1081,1083,1082,1085,1089,1092,1092,1091,1089,1093,1102,1111,1117,1123,1127,1131,1133,1132,1127,1124,1119,1119,1118,1117,1116],[1166,1168,1174,1176,1176,1176,1178,1181,1186,1186,1187,1188,1187,1186,1187,1189,1189,1188,1187,1184,1182,1177,1176,1176,1175,1175,1174,1174,1173,1172,1170,1168,1168,1167,1165,1162,1159,1156,1156,1155,1153,1152,1148,1144,1139,1138,1137,1136,1135,1134,1136,1141,1137,1134,1132,1135,1133,1134,1132,1133,1133,1136,1138,1136,1135,1136,1136,1137,1148,1165,1190,1205,1217,1227,1241,1252,1259,1251,1235,1224,1220,1225,1233,1240,1237,1229,1220,1207,1190,1173,1158,1145,1129,1117,1113,1115,1124,1132,1139,1145,1146,1145,1144,1139,1134,1128,1120,1112,1104,1096,1096,1096,1096,1096,1096,1096,1096,1096,1096,1096,1091,1089,1086,1087,1089,1089,1089,1092,1097,1100,1098,1096,1094,1096,1092,1086,1085,1085,1082,1081,1078,1076,1077,1073,1073,1074,1074,1074,1075,1075,1075,1075,1073,1072,1075,1078,1079,1081,1086,1088,1086,1084,1084,1089,1100,1108,1110,1114,1123,1128,1135,1134,1134,1123,1122,1123,1119,1117,1115,1114],[1165,1168,1174,1176,1176,1178,1179,1180,1184,1185,1186,1185,1184,1189,1198,1206,1208,1209,1208,1197,1186,1179,1177,1177,1176,1176,1176,1176,1175,1175,1174,1175,1173,1170,1167,1166,1166,1166,1159,1156,1154,1151,1147,1142,1138,1137,1136,1135,1135,1138,1144,1139,1137,1139,1133,1134,1134,1135,1133,1134,1137,1137,1137,1137,1136,1135,1138,1140,1149,1164,1190,1206,1219,1229,1243,1252,1257,1258,1246,1231,1226,1237,1252,1259,1251,1240,1228,1216,1199,1179,1169,1159,1147,1144,1147,1147,1153,1161,1166,1170,1173,1169,1161,1151,1142,1136,1130,1122,1114,1109,1102,1096,1096,1096,1096,1096,1096,1096,1096,1097,1096,1099,1097,1094,1089,1085,1082,1083,1087,1088,1088,1088,1089,1089,1087,1086,1083,1083,1080,1080,1079,1078,1083,1078,1073,1073,1072,1072,1073,1073,1074,1073,1071,1071,1075,1079,1080,1083,1085,1083,1079,1081,1088,1097,1106,1108,1105,1111,1125,1128,1129,1130,1128,1124,1120,1126,1121,1115,1112,1110],[1165,1170,1177,1183,1188,1189,1186,1182,1181,1184,1184,1184,1188,1199,1212,1224,1225,1223,1226,1214,1192,1184,1179,1181,1183,1181,1179,1177,1177,1176,1176,1176,1173,1172,1171,1169,1168,1166,1160,1156,1153,1150,1146,1140,1138,1137,1136,1135,1134,1134,1136,1136,1135,1134,1132,1132,1133,1134,1134,1134,1137,1137,1136,1135,1135,1135,1139,1150,1153,1163,1186,1203,1219,1233,1252,1257,1253,1253,1251,1238,1234,1240,1247,1249,1243,1233,1224,1211,1196,1180,1169,1165,1164,1165,1163,1163,1168,1175,1181,1189,1195,1188,1173,1163,1149,1140,1135,1129,1122,1115,1111,1109,1109,1106,1104,1101,1098,1096,1102,1105,1110,1110,1108,1104,1097,1092,1089,1089,1091,1089,1087,1084,1082,1080,1077,1080,1079,1079,1078,1078,1078,1077,1087,1083,1078,1074,1071,1071,1070,1071,1071,1071,1071,1071,1073,1076,1079,1080,1081,1078,1078,1084,1093,1100,1105,1107,1112,1109,1121,1126,1129,1130,1129,1121,1118,1123,1122,1120,1118,1120],[1166,1174,1185,1192,1198,1200,1198,1194,1186,1182,1183,1184,1188,1197,1213,1226,1226,1220,1217,1210,1198,1186,1183,1182,1184,1182,1182,1182,1180,1179,1176,1175,1175,1172,1172,1171,1168,1164,1160,1154,1151,1149,1146,1140,1140,1138,1137,1135,1134,1134,1133,1133,1133,1132,1134,1133,1133,1134,1134,1135,1137,1137,1138,1144,1146,1149,1156,1165,1163,1164,1184,1198,1212,1226,1241,1249,1247,1249,1247,1236,1226,1225,1228,1232,1231,1224,1215,1203,1192,1181,1175,1175,1174,1170,1168,1172,1177,1185,1193,1202,1205,1192,1173,1164,1150,1141,1137,1132,1125,1119,1115,1113,1111,1108,1106,1106,1102,1099,1099,1101,1106,1108,1105,1099,1094,1090,1090,1093,1096,1098,1095,1092,1089,1083,1081,1079,1079,1078,1076,1076,1076,1077,1085,1084,1079,1078,1073,1070,1069,1069,1070,1070,1071,1071,1071,1072,1073,1074,1075,1075,1077,1084,1090,1097,1104,1107,1110,1108,1115,1120,1125,1125,1123,1117,1115,1120,1119,1118,1116,1117],[1166,1173,1181,1189,1196,1200,1200,1197,1193,1187,1183,1183,1184,1186,1190,1197,1201,1200,1196,1191,1186,1185,1185,1187,1187,1182,1181,1178,1178,1177,1176,1176,1176,1174,1175,1173,1169,1163,1157,1151,1150,1149,1143,1143,1142,1140,1139,1136,1135,1135,1135,1137,1138,1135,1135,1135,1136,1136,1135,1136,1138,1144,1155,1167,1175,1181,1185,1186,1179,1172,1178,1190,1201,1214,1226,1232,1234,1238,1236,1229,1221,1221,1224,1228,1227,1220,1212,1203,1195,1189,1184,1179,1178,1174,1174,1177,1182,1190,1201,1208,1205,1189,1170,1161,1149,1141,1137,1130,1123,1119,1116,1111,1105,1100,1104,1107,1106,1102,1100,1098,1099,1099,1097,1094,1093,1093,1094,1096,1100,1103,1100,1097,1091,1089,1089,1086,1082,1079,1077,1077,1077,1080,1085,1083,1078,1076,1075,1072,1070,1070,1069,1070,1070,1070,1071,1073,1076,1079,1079,1078,1077,1080,1085,1091,1099,1105,1108,1109,1111,1114,1115,1114,1114,1115,1116,1118,1117,1117,1120,1121],[1163,1165,1169,1175,1182,1188,1192,1192,1190,1191,1190,1184,1182,1185,1185,1186,1186,1187,1186,1184,1185,1186,1188,1184,1185,1181,1179,1177,1177,1177,1176,1177,1176,1177,1175,1173,1168,1158,1151,1151,1152,1148,1144,1142,1140,1143,1138,1139,1136,1135,1138,1142,1139,1136,1137,1136,1137,1137,1138,1138,1148,1164,1176,1186,1196,1210,1213,1207,1196,1186,1178,1178,1187,1199,1210,1215,1217,1221,1221,1217,1220,1226,1231,1233,1230,1222,1215,1208,1201,1195,1190,1185,1182,1180,1181,1181,1183,1190,1199,1201,1196,1182,1167,1158,1148,1142,1136,1128,1123,1122,1120,1113,1105,1104,1110,1111,1109,1106,1102,1100,1098,1096,1096,1096,1095,1095,1097,1101,1105,1106,1102,1098,1094,1093,1092,1090,1086,1081,1078,1081,1089,1090,1088,1085,1080,1079,1076,1072,1069,1069,1070,1069,1069,1070,1072,1077,1082,1088,1091,1089,1085,1080,1081,1086,1091,1097,1100,1101,1105,1111,1111,1114,1111,1112,1115,1118,1119,1125,1129,1126],[1165,1164,1162,1159,1166,1172,1178,1182,1186,1189,1192,1193,1188,1183,1184,1184,1184,1184,1185,1185,1184,1184,1184,1182,1180,1177,1175,1177,1180,1179,1178,1177,1179,1175,1174,1171,1168,1158,1151,1156,1150,1144,1144,1142,1141,1144,1141,1140,1137,1134,1136,1138,1137,1135,1137,1137,1138,1139,1139,1141,1156,1177,1198,1208,1219,1226,1221,1214,1205,1197,1188,1181,1183,1189,1195,1197,1202,1210,1214,1216,1223,1232,1238,1238,1233,1226,1220,1213,1207,1201,1196,1191,1188,1185,1183,1183,1183,1185,1187,1187,1182,1171,1161,1154,1147,1140,1136,1133,1131,1129,1126,1124,1121,1119,1119,1117,1112,1108,1104,1101,1099,1098,1098,1097,1096,1096,1099,1103,1107,1108,1103,1099,1097,1098,1094,1089,1086,1083,1081,1086,1093,1092,1088,1084,1080,1078,1076,1072,1070,1068,1068,1069,1070,1071,1075,1079,1086,1092,1095,1095,1091,1087,1085,1082,1083,1087,1094,1094,1098,1107,1113,1111,1108,1109,1114,1116,1119,1118,1119,1119],[1166,1166,1165,1165,1163,1162,1164,1169,1174,1180,1185,1188,1192,1192,1188,1184,1184,1183,1184,1184,1183,1185,1180,1176,1172,1170,1170,1172,1180,1180,1178,1177,1177,1174,1171,1168,1164,1151,1149,1151,1144,1144,1142,1139,1140,1142,1140,1138,1137,1135,1135,1135,1136,1137,1137,1138,1139,1142,1143,1147,1161,1187,1208,1225,1240,1235,1225,1219,1214,1208,1199,1196,1197,1195,1195,1201,1209,1214,1215,1220,1229,1239,1244,1242,1237,1230,1224,1218,1212,1205,1198,1194,1191,1188,1186,1183,1182,1182,1181,1179,1173,1165,1162,1154,1146,1145,1146,1145,1142,1140,1138,1136,1133,1130,1128,1123,1117,1111,1107,1103,1101,1100,1098,1096,1096,1097,1100,1104,1107,1109,1106,1104,1103,1102,1095,1089,1085,1084,1083,1087,1090,1090,1087,1082,1078,1076,1075,1074,1071,1069,1068,1068,1070,1073,1078,1082,1089,1093,1097,1100,1095,1095,1094,1089,1088,1094,1100,1103,1108,1115,1116,1113,1110,1112,1115,1115,1116,1115,1113,1114],[1173,1170,1169,1170,1170,1171,1168,1164,1164,1167,1172,1176,1181,1184,1186,1188,1189,1186,1183,1179,1178,1179,1165,1160,1165,1167,1167,1172,1174,1174,1175,1173,1170,1168,1164,1160,1152,1144,1143,1142,1145,1144,1138,1137,1138,1138,1136,1136,1135,1134,1134,1133,1137,1138,1139,1138,1139,1142,1143,1152,1167,1185,1201,1217,1235,1236,1228,1224,1221,1213,1205,1207,1209,1206,1201,1210,1217,1218,1221,1232,1243,1251,1250,1246,1239,1232,1227,1221,1214,1206,1200,1196,1193,1189,1187,1184,1181,1181,1179,1176,1170,1166,1162,1158,1158,1158,1154,1152,1148,1147,1146,1144,1141,1136,1132,1126,1120,1113,1108,1104,1103,1101,1097,1096,1095,1097,1100,1105,1108,1111,1110,1110,1110,1105,1097,1089,1085,1085,1084,1085,1086,1086,1083,1081,1079,1077,1076,1074,1071,1069,1068,1069,1070,1075,1080,1084,1091,1094,1099,1100,1102,1103,1102,1101,1102,1108,1111,1113,1117,1118,1116,1115,1117,1116,1116,1116,1118,1111,1112,1114],[1187,1183,1179,1179,1179,1182,1183,1180,1171,1164,1163,1163,1167,1171,1176,1180,1182,1183,1183,1180,1175,1172,1162,1160,1160,1162,1163,1163,1164,1165,1166,1168,1165,1161,1156,1151,1144,1142,1143,1143,1142,1140,1137,1137,1138,1136,1135,1135,1134,1132,1132,1134,1138,1138,1138,1138,1138,1140,1142,1148,1163,1178,1193,1208,1228,1239,1235,1231,1230,1223,1214,1217,1221,1219,1211,1214,1224,1223,1224,1236,1248,1252,1249,1246,1240,1236,1233,1225,1217,1209,1204,1199,1194,1190,1188,1183,1181,1179,1177,1174,1169,1166,1165,1168,1169,1167,1161,1156,1153,1150,1150,1148,1144,1139,1135,1129,1121,1114,1108,1105,1102,1099,1096,1095,1095,1098,1103,1109,1112,1115,1115,1115,1114,1108,1098,1091,1086,1086,1084,1084,1083,1081,1080,1081,1080,1080,1079,1075,1073,1069,1068,1069,1069,1075,1079,1086,1090,1094,1097,1100,1104,1107,1107,1106,1108,1113,1118,1119,1120,1120,1119,1117,1115,1116,1116,1118,1123,1116,1115,1116],[1193,1192,1190,1190,1190,1190,1189,1185,1180,1173,1166,1163,1162,1162,1164,1167,1169,1172,1175,1175,1175,1170,1158,1154,1157,1159,1158,1156,1155,1155,1154,1156,1153,1152,1148,1145,1141,1140,1140,1141,1140,1139,1137,1138,1138,1137,1136,1136,1136,1132,1131,1134,1138,1138,1139,1139,1139,1140,1141,1145,1154,1170,1186,1202,1229,1245,1246,1244,1241,1236,1230,1234,1236,1233,1225,1221,1231,1232,1228,1229,1236,1246,1250,1246,1244,1242,1239,1231,1223,1216,1211,1206,1197,1192,1188,1184,1181,1180,1177,1175,1171,1171,1174,1173,1173,1169,1164,1159,1156,1153,1152,1147,1143,1139,1135,1129,1120,1111,1107,1104,1102,1099,1097,1096,1096,1098,1103,1110,1115,1118,1117,1116,1114,1109,1100,1091,1086,1086,1087,1087,1087,1082,1081,1083,1085,1083,1080,1076,1072,1069,1068,1068,1068,1072,1078,1086,1090,1096,1098,1102,1107,1109,1111,1110,1111,1117,1120,1118,1119,1121,1122,1116,1115,1116,1117,1115,1117,1115,1112,1111],[1188,1190,1192,1195,1196,1194,1191,1187,1180,1173,1165,1162,1162,1162,1162,1161,1161,1163,1162,1162,1160,1160,1158,1154,1153,1152,1152,1152,1151,1150,1148,1146,1146,1144,1144,1141,1138,1139,1140,1139,1137,1136,1136,1137,1137,1137,1136,1136,1136,1129,1128,1129,1133,1134,1138,1141,1141,1142,1142,1143,1148,1168,1184,1206,1233,1250,1259,1262,1257,1253,1251,1253,1252,1247,1237,1231,1240,1245,1241,1237,1243,1254,1257,1254,1252,1252,1247,1240,1233,1225,1219,1211,1202,1196,1191,1186,1183,1180,1177,1172,1172,1180,1181,1176,1172,1169,1164,1160,1156,1153,1149,1146,1142,1138,1132,1125,1116,1109,1105,1103,1101,1100,1099,1096,1096,1097,1102,1111,1116,1118,1117,1116,1114,1109,1101,1092,1087,1086,1087,1087,1087,1084,1084,1085,1086,1083,1081,1078,1073,1069,1068,1067,1068,1070,1076,1084,1091,1095,1099,1104,1107,1111,1114,1112,1111,1117,1116,1116,1117,1119,1119,1116,1115,1115,1114,1111,1110,1110,1109,1111],[1176,1181,1186,1192,1193,1191,1189,1185,1178,1169,1162,1156,1155,1157,1159,1162,1163,1162,1157,1156,1155,1155,1153,1153,1152,1152,1150,1148,1149,1147,1143,1140,1142,1141,1141,1139,1136,1137,1138,1140,1138,1137,1135,1136,1136,1137,1136,1135,1135,1134,1130,1131,1132,1136,1142,1142,1142,1143,1144,1142,1152,1173,1190,1209,1230,1250,1269,1280,1277,1274,1275,1275,1274,1268,1256,1248,1254,1257,1256,1252,1256,1266,1270,1270,1267,1264,1261,1254,1245,1235,1225,1216,1207,1199,1193,1187,1183,1180,1176,1170,1177,1183,1182,1178,1174,1170,1166,1162,1160,1155,1149,1144,1140,1135,1127,1118,1111,1106,1103,1102,1101,1100,1100,1097,1096,1097,1102,1111,1115,1117,1116,1115,1114,1109,1101,1092,1087,1086,1086,1085,1085,1085,1086,1085,1085,1084,1080,1077,1074,1070,1068,1067,1068,1071,1079,1085,1091,1096,1101,1106,1107,1111,1111,1111,1112,1117,1116,1116,1117,1116,1115,1116,1119,1119,1119,1113,1111,1110,1108,1110],[1171,1171,1173,1176,1180,1185,1184,1181,1177,1167,1162,1152,1151,1151,1153,1153,1154,1152,1151,1149,1148,1149,1149,1148,1149,1149,1147,1147,1148,1145,1141,1141,1143,1142,1140,1138,1137,1136,1138,1142,1138,1137,1137,1137,1135,1137,1135,1134,1134,1133,1132,1133,1134,1139,1142,1141,1143,1143,1143,1142,1153,1173,1192,1209,1230,1252,1270,1289,1300,1297,1297,1298,1297,1287,1275,1267,1266,1270,1273,1270,1273,1282,1288,1290,1284,1280,1276,1264,1253,1240,1228,1218,1208,1200,1193,1187,1182,1179,1176,1174,1181,1186,1185,1181,1176,1172,1170,1166,1160,1153,1147,1142,1138,1131,1123,1115,1108,1106,1103,1102,1101,1100,1099,1098,1097,1097,1101,1108,1113,1115,1114,1112,1110,1106,1100,1092,1087,1086,1086,1085,1084,1085,1086,1087,1086,1084,1080,1077,1073,1070,1067,1067,1069,1076,1082,1088,1093,1101,1105,1107,1108,1108,1107,1107,1109,1114,1114,1113,1112,1112,1114,1115,1115,1114,1112,1112,1113,1113,1112,1111],[1169,1169,1170,1172,1172,1177,1182,1179,1175,1169,1161,1153,1151,1151,1149,1148,1146,1144,1144,1144,1146,1147,1148,1148,1149,1147,1147,1148,1147,1143,1141,1138,1142,1139,1138,1136,1138,1140,1139,1138,1136,1137,1137,1137,1140,1137,1135,1132,1131,1132,1132,1132,1136,1142,1141,1142,1142,1143,1143,1144,1151,1171,1190,1211,1230,1253,1268,1290,1300,1304,1309,1311,1308,1297,1284,1275,1276,1282,1289,1293,1296,1300,1307,1313,1306,1296,1283,1270,1259,1242,1229,1219,1210,1201,1193,1186,1181,1177,1175,1176,1185,1190,1189,1181,1175,1174,1175,1168,1158,1150,1145,1139,1135,1127,1119,1112,1108,1106,1103,1102,1102,1101,1101,1100,1098,1098,1100,1105,1110,1112,1112,1109,1106,1104,1100,1091,1086,1085,1086,1085,1083,1082,1086,1087,1087,1086,1081,1076,1073,1069,1067,1068,1072,1080,1084,1088,1093,1099,1103,1105,1104,1103,1101,1102,1102,1108,1113,1113,1111,1112,1112,1113,1114,1114,1112,1113,1115,1117,1113,1113],[1169,1170,1170,1172,1170,1170,1177,1179,1177,1171,1163,1154,1151,1152,1153,1152,1148,1146,1145,1145,1146,1149,1148,1149,1142,1144,1145,1150,1148,1149,1145,1144,1143,1139,1138,1139,1137,1138,1137,1138,1137,1138,1137,1136,1137,1136,1136,1137,1140,1139,1135,1135,1140,1143,1144,1144,1142,1139,1142,1144,1151,1174,1192,1216,1237,1251,1264,1272,1276,1281,1287,1290,1291,1288,1281,1277,1278,1282,1290,1299,1305,1308,1313,1320,1318,1297,1281,1268,1256,1244,1230,1220,1210,1200,1192,1186,1181,1176,1173,1174,1184,1190,1185,1177,1173,1172,1174,1166,1154,1146,1140,1135,1130,1123,1118,1112,1108,1106,1103,1102,1102,1102,1101,1101,1100,1099,1100,1104,1107,1110,1111,1107,1105,1102,1098,1091,1086,1085,1086,1083,1080,1080,1084,1084,1083,1083,1079,1074,1070,1068,1067,1068,1072,1079,1084,1088,1091,1096,1098,1099,1099,1099,1096,1096,1101,1107,1112,1113,1113,1114,1114,1116,1117,1115,1113,1112,1111,1112,1111,1110],[1175,1171,1170,1170,1171,1173,1174,1171,1174,1173,1168,1159,1152,1151,1155,1151,1148,1146,1146,1148,1147,1149,1150,1149,1145,1144,1147,1149,1148,1150,1144,1144,1144,1141,1140,1139,1138,1139,1138,1138,1138,1138,1137,1137,1140,1137,1140,1150,1159,1155,1146,1143,1145,1145,1146,1145,1145,1145,1146,1147,1165,1185,1202,1218,1237,1249,1254,1257,1257,1258,1260,1262,1263,1261,1260,1261,1262,1263,1271,1281,1285,1291,1297,1301,1298,1287,1274,1264,1254,1244,1232,1220,1208,1197,1190,1185,1178,1174,1171,1171,1176,1180,1175,1173,1173,1167,1163,1154,1145,1139,1135,1130,1125,1121,1116,1110,1107,1105,1104,1103,1103,1104,1104,1103,1104,1102,1100,1103,1105,1108,1111,1108,1103,1100,1096,1090,1086,1084,1085,1082,1075,1077,1082,1082,1080,1079,1076,1072,1068,1067,1066,1067,1069,1075,1084,1086,1088,1091,1093,1093,1094,1095,1092,1094,1099,1108,1113,1114,1115,1115,1116,1117,1116,1115,1113,1113,1112,1112,1113,1112],[1187,1180,1173,1171,1171,1174,1175,1174,1168,1174,1171,1163,1156,1153,1151,1149,1147,1147,1149,1148,1148,1149,1150,1149,1146,1146,1147,1150,1148,1148,1146,1150,1149,1146,1143,1141,1139,1139,1137,1138,1138,1137,1138,1139,1140,1137,1143,1157,1166,1161,1148,1146,1146,1147,1147,1151,1147,1147,1148,1155,1178,1196,1214,1231,1242,1250,1252,1251,1247,1245,1243,1242,1241,1239,1238,1239,1242,1245,1251,1259,1264,1269,1276,1279,1277,1273,1267,1261,1255,1246,1233,1218,1206,1197,1190,1181,1174,1171,1170,1170,1169,1169,1166,1165,1166,1161,1151,1144,1137,1132,1129,1125,1121,1117,1111,1108,1107,1105,1104,1104,1106,1107,1107,1106,1105,1103,1102,1101,1103,1106,1109,1108,1103,1098,1093,1090,1087,1085,1085,1081,1074,1072,1073,1072,1072,1072,1072,1073,1071,1069,1067,1065,1067,1073,1080,1082,1082,1083,1084,1086,1087,1088,1090,1093,1102,1113,1115,1116,1117,1118,1119,1118,1117,1116,1115,1114,1113,1113,1114,1113],[1189,1185,1178,1172,1169,1168,1172,1169,1168,1170,1167,1164,1157,1153,1150,1149,1149,1148,1148,1147,1148,1149,1148,1149,1147,1145,1146,1151,1150,1148,1152,1151,1151,1146,1144,1142,1139,1139,1138,1138,1138,1137,1138,1139,1138,1137,1139,1146,1154,1154,1147,1146,1147,1147,1148,1150,1147,1147,1152,1168,1188,1207,1226,1241,1254,1261,1261,1257,1249,1242,1237,1230,1225,1224,1224,1225,1229,1234,1238,1244,1251,1255,1259,1261,1260,1260,1264,1265,1261,1250,1235,1221,1211,1201,1189,1177,1171,1170,1170,1169,1168,1167,1166,1164,1160,1154,1150,1151,1143,1132,1126,1122,1117,1113,1110,1109,1107,1106,1105,1106,1108,1110,1109,1107,1104,1103,1103,1102,1101,1103,1106,1107,1103,1098,1093,1089,1086,1082,1082,1078,1072,1069,1072,1083,1088,1085,1081,1077,1073,1069,1067,1066,1069,1073,1075,1075,1074,1075,1078,1083,1086,1088,1089,1094,1103,1112,1119,1121,1123,1125,1122,1119,1117,1117,1116,1117,1115,1114,1115,1115],[1184,1180,1174,1168,1168,1167,1165,1162,1162,1161,1160,1158,1156,1154,1152,1150,1148,1147,1149,1151,1148,1149,1150,1149,1148,1146,1147,1149,1150,1149,1151,1150,1148,1151,1142,1142,1139,1139,1138,1138,1138,1138,1138,1137,1136,1136,1142,1137,1139,1140,1144,1147,1149,1149,1148,1148,1147,1150,1163,1181,1197,1221,1236,1249,1268,1278,1280,1272,1258,1246,1237,1227,1219,1216,1218,1220,1223,1226,1230,1234,1239,1244,1249,1252,1252,1254,1260,1265,1264,1256,1241,1229,1219,1203,1187,1174,1170,1169,1169,1168,1168,1168,1167,1164,1160,1155,1153,1155,1145,1133,1125,1120,1115,1112,1111,1110,1108,1108,1108,1108,1111,1112,1110,1106,1103,1104,1103,1102,1100,1101,1103,1105,1102,1100,1098,1092,1086,1080,1078,1073,1069,1071,1088,1105,1105,1094,1085,1080,1075,1071,1067,1066,1070,1072,1073,1076,1082,1084,1081,1085,1087,1089,1091,1094,1098,1104,1115,1120,1125,1127,1124,1120,1118,1118,1118,1118,1116,1115,1115,1115],[1169,1170,1167,1164,1163,1163,1163,1164,1164,1163,1165,1162,1161,1163,1159,1157,1154,1151,1150,1150,1152,1152,1154,1155,1155,1152,1153,1150,1151,1151,1153,1148,1146,1147,1142,1142,1140,1139,1138,1138,1138,1138,1139,1138,1136,1137,1144,1138,1136,1139,1144,1148,1148,1147,1148,1148,1150,1158,1175,1190,1210,1233,1249,1263,1279,1292,1297,1291,1272,1252,1238,1225,1217,1216,1216,1217,1218,1221,1225,1229,1233,1239,1245,1247,1246,1245,1248,1253,1254,1250,1240,1227,1213,1195,1179,1170,1170,1169,1171,1170,1169,1168,1169,1166,1160,1153,1150,1147,1140,1131,1123,1117,1115,1113,1111,1111,1110,1111,1109,1109,1112,1113,1109,1106,1104,1104,1102,1101,1100,1099,1099,1101,1103,1103,1098,1092,1084,1078,1072,1069,1071,1082,1098,1104,1104,1095,1086,1082,1078,1072,1068,1066,1067,1074,1077,1086,1093,1096,1093,1092,1093,1093,1093,1095,1098,1100,1105,1113,1121,1125,1125,1121,1119,1119,1117,1118,1117,1114,1111,1110],[1162,1162,1162,1162,1162,1163,1165,1173,1176,1176,1174,1172,1169,1169,1169,1164,1159,1155,1155,1156,1156,1157,1157,1159,1159,1158,1159,1157,1155,1151,1149,1149,1146,1146,1144,1143,1141,1140,1139,1138,1138,1139,1139,1137,1136,1137,1138,1136,1136,1139,1144,1147,1149,1151,1156,1161,1166,1175,1188,1203,1225,1244,1261,1280,1290,1299,1301,1295,1278,1254,1240,1224,1217,1217,1216,1216,1217,1219,1222,1228,1234,1239,1245,1247,1244,1242,1240,1239,1237,1232,1223,1212,1199,1185,1173,1171,1170,1171,1171,1171,1170,1169,1168,1166,1159,1150,1142,1133,1129,1125,1120,1117,1115,1113,1111,1111,1111,1113,1111,1109,1112,1113,1109,1105,1103,1102,1101,1100,1099,1099,1096,1098,1101,1100,1093,1086,1081,1076,1070,1071,1081,1094,1094,1092,1091,1088,1084,1080,1078,1073,1068,1066,1066,1072,1079,1091,1098,1102,1102,1099,1097,1095,1095,1096,1098,1100,1102,1109,1115,1121,1122,1120,1119,1118,1117,1118,1115,1113,1111,1111],[1164,1162,1166,1164,1163,1164,1169,1179,1182,1183,1182,1180,1179,1177,1172,1165,1157,1155,1156,1158,1159,1159,1159,1159,1160,1161,1161,1160,1155,1152,1150,1150,1147,1146,1145,1144,1140,1140,1139,1139,1138,1138,1139,1137,1135,1136,1134,1136,1137,1142,1150,1159,1168,1177,1183,1185,1185,1190,1198,1216,1234,1252,1271,1284,1294,1300,1303,1296,1278,1257,1238,1222,1217,1217,1216,1216,1217,1219,1222,1228,1235,1243,1251,1252,1248,1242,1238,1232,1223,1216,1208,1199,1189,1179,1172,1171,1170,1171,1171,1171,1171,1170,1169,1168,1163,1154,1145,1136,1130,1125,1121,1118,1115,1112,1111,1112,1113,1115,1112,1110,1112,1112,1108,1104,1102,1100,1100,1099,1099,1097,1096,1096,1094,1091,1086,1081,1081,1074,1069,1073,1086,1094,1091,1089,1087,1085,1082,1078,1077,1073,1067,1066,1066,1070,1078,1095,1104,1107,1106,1105,1101,1097,1095,1096,1099,1101,1103,1106,1109,1112,1117,1119,1118,1117,1119,1117,1115,1115,1115,1115],[1166,1164,1164,1163,1163,1167,1174,1179,1181,1182,1183,1184,1183,1181,1176,1169,1158,1155,1156,1158,1160,1161,1161,1164,1166,1166,1162,1162,1154,1152,1150,1149,1148,1146,1146,1144,1140,1140,1139,1139,1138,1138,1139,1138,1138,1138,1138,1136,1139,1148,1162,1176,1187,1195,1202,1203,1202,1200,1208,1220,1234,1250,1262,1270,1276,1280,1283,1282,1272,1256,1237,1222,1218,1217,1216,1216,1216,1219,1223,1230,1240,1251,1258,1256,1249,1241,1233,1222,1211,1204,1199,1191,1182,1174,1171,1172,1172,1172,1172,1171,1171,1171,1170,1169,1167,1158,1149,1140,1134,1127,1121,1118,1115,1112,1112,1113,1115,1116,1113,1109,1110,1110,1107,1103,1100,1099,1099,1099,1097,1096,1094,1092,1088,1085,1081,1080,1078,1073,1070,1070,1078,1088,1089,1090,1087,1083,1081,1080,1079,1072,1067,1067,1066,1067,1074,1084,1098,1107,1111,1111,1109,1105,1099,1096,1097,1100,1103,1105,1106,1110,1118,1119,1116,1118,1119,1118,1118,1118,1118,1118],[1169,1167,1165,1164,1165,1171,1177,1182,1180,1178,1179,1181,1180,1176,1174,1170,1163,1157,1156,1157,1160,1161,1160,1161,1162,1161,1159,1160,1155,1152,1150,1148,1148,1146,1146,1145,1143,1142,1140,1139,1138,1139,1136,1138,1137,1137,1135,1136,1142,1156,1176,1196,1207,1217,1226,1224,1214,1205,1206,1213,1223,1235,1244,1249,1251,1255,1258,1260,1255,1243,1231,1220,1217,1217,1216,1215,1216,1221,1227,1236,1247,1258,1261,1254,1243,1233,1222,1210,1202,1198,1193,1185,1176,1172,1172,1172,1172,1172,1173,1172,1172,1172,1172,1172,1169,1163,1155,1145,1136,1129,1124,1120,1116,1113,1113,1115,1117,1117,1113,1109,1108,1108,1105,1102,1099,1097,1097,1097,1096,1094,1090,1086,1085,1082,1081,1080,1081,1079,1075,1071,1071,1079,1087,1091,1089,1083,1082,1081,1080,1074,1068,1066,1066,1067,1071,1082,1098,1107,1111,1112,1110,1107,1102,1097,1096,1099,1101,1102,1102,1108,1116,1116,1117,1117,1118,1120,1119,1119,1119,1120],[1176,1172,1168,1168,1168,1171,1175,1177,1176,1175,1176,1176,1175,1174,1170,1163,1160,1161,1156,1157,1161,1163,1160,1157,1155,1154,1154,1154,1152,1151,1150,1149,1148,1147,1146,1144,1143,1143,1142,1140,1139,1138,1137,1137,1137,1136,1137,1139,1142,1159,1179,1205,1217,1221,1224,1216,1198,1192,1196,1203,1211,1220,1229,1233,1234,1235,1237,1236,1227,1219,1218,1218,1218,1219,1217,1219,1221,1227,1235,1244,1256,1262,1256,1244,1231,1220,1210,1201,1195,1191,1186,1179,1174,1173,1172,1172,1172,1173,1174,1173,1174,1176,1179,1180,1176,1167,1157,1147,1138,1132,1126,1121,1118,1114,1113,1117,1119,1118,1113,1108,1107,1106,1103,1100,1098,1095,1095,1095,1094,1090,1086,1085,1084,1084,1084,1083,1086,1085,1079,1073,1071,1072,1084,1090,1090,1085,1081,1080,1079,1078,1068,1066,1066,1066,1070,1081,1098,1110,1112,1113,1110,1109,1106,1100,1096,1094,1096,1097,1098,1108,1115,1117,1118,1118,1119,1121,1120,1120,1120,1120],[1180,1177,1173,1171,1170,1172,1172,1173,1174,1176,1179,1177,1176,1173,1172,1166,1159,1158,1154,1158,1167,1173,1166,1159,1158,1157,1155,1154,1153,1153,1151,1150,1149,1148,1148,1147,1144,1143,1143,1140,1140,1141,1142,1141,1137,1137,1137,1137,1139,1151,1174,1196,1214,1216,1209,1195,1181,1177,1185,1192,1198,1206,1212,1214,1213,1213,1216,1215,1207,1203,1207,1214,1218,1220,1224,1227,1230,1237,1244,1252,1258,1253,1243,1231,1219,1209,1201,1194,1189,1185,1181,1177,1174,1173,1173,1173,1173,1175,1177,1177,1180,1185,1189,1189,1182,1170,1159,1148,1142,1135,1128,1122,1118,1114,1115,1119,1120,1119,1114,1108,1105,1104,1101,1098,1097,1094,1094,1093,1090,1083,1081,1082,1085,1087,1085,1081,1081,1079,1076,1072,1070,1074,1086,1089,1089,1085,1081,1080,1079,1077,1070,1067,1065,1065,1068,1076,1093,1103,1111,1113,1113,1111,1106,1101,1096,1093,1091,1092,1099,1108,1114,1117,1117,1118,1119,1120,1120,1120,1119,1118],[1191,1185,1178,1176,1175,1175,1174,1173,1174,1175,1178,1177,1177,1176,1178,1174,1163,1158,1156,1159,1162,1170,1169,1162,1158,1157,1156,1153,1153,1154,1152,1151,1152,1149,1149,1148,1146,1145,1142,1140,1140,1141,1142,1141,1139,1137,1136,1137,1139,1144,1161,1181,1193,1193,1189,1177,1164,1166,1176,1183,1188,1194,1196,1194,1194,1197,1200,1199,1191,1190,1200,1212,1218,1223,1228,1232,1237,1245,1253,1257,1251,1240,1228,1217,1208,1200,1194,1189,1185,1182,1179,1176,1174,1176,1177,1176,1178,1181,1182,1185,1188,1194,1199,1198,1186,1175,1160,1151,1143,1135,1127,1122,1117,1113,1115,1120,1122,1120,1114,1108,1104,1102,1099,1097,1096,1092,1089,1085,1079,1074,1074,1074,1076,1080,1078,1074,1072,1072,1071,1071,1073,1088,1092,1089,1088,1085,1082,1081,1081,1078,1072,1068,1067,1065,1066,1071,1083,1100,1107,1112,1109,1107,1103,1097,1091,1089,1088,1091,1098,1105,1113,1116,1116,1116,1118,1119,1120,1119,1115,1110],[1198,1193,1185,1179,1177,1176,1176,1176,1177,1176,1176,1178,1178,1180,1183,1174,1163,1160,1158,1156,1163,1165,1163,1161,1160,1159,1159,1156,1155,1156,1154,1154,1153,1150,1149,1148,1144,1144,1142,1139,1139,1139,1139,1139,1138,1137,1136,1137,1138,1138,1145,1157,1165,1168,1164,1156,1151,1157,1167,1174,1180,1184,1180,1173,1169,1171,1172,1171,1169,1177,1195,1209,1221,1228,1233,1236,1241,1248,1251,1247,1236,1224,1212,1203,1195,1191,1189,1186,1185,1183,1179,1176,1173,1175,1178,1180,1182,1185,1189,1191,1197,1205,1209,1205,1186,1172,1160,1151,1143,1134,1126,1120,1116,1113,1115,1119,1122,1120,1115,1109,1103,1099,1095,1096,1096,1091,1086,1080,1076,1081,1082,1082,1079,1077,1077,1077,1074,1073,1073,1074,1082,1095,1095,1090,1090,1087,1083,1081,1079,1076,1072,1070,1068,1065,1066,1070,1084,1098,1105,1105,1104,1101,1096,1090,1087,1087,1087,1091,1097,1106,1114,1116,1115,1115,1117,1119,1120,1118,1112,1105],[1199,1197,1193,1190,1187,1186,1181,1177,1176,1178,1179,1177,1177,1180,1181,1175,1165,1161,1158,1159,1159,1160,1162,1162,1163,1162,1160,1158,1156,1155,1155,1157,1155,1151,1149,1147,1144,1143,1141,1140,1139,1140,1139,1138,1138,1138,1137,1141,1138,1137,1139,1141,1145,1146,1145,1143,1144,1153,1161,1166,1170,1169,1164,1156,1154,1155,1154,1154,1157,1161,1180,1200,1222,1235,1236,1235,1230,1231,1230,1225,1217,1207,1197,1191,1189,1188,1187,1187,1186,1186,1182,1177,1178,1181,1182,1183,1189,1194,1193,1199,1210,1220,1219,1202,1183,1170,1159,1151,1142,1133,1125,1119,1115,1113,1115,1119,1122,1120,1115,1109,1103,1097,1089,1090,1091,1088,1082,1077,1082,1089,1089,1093,1094,1092,1090,1085,1079,1076,1074,1078,1082,1087,1091,1089,1088,1086,1082,1079,1078,1077,1074,1070,1068,1065,1065,1069,1083,1090,1095,1096,1094,1090,1088,1086,1086,1088,1090,1093,1100,1109,1116,1117,1118,1116,1117,1119,1116,1108,1106,1110],[1211,1209,1205,1204,1203,1202,1203,1194,1184,1178,1178,1179,1179,1178,1176,1174,1166,1160,1159,1158,1156,1159,1162,1163,1168,1168,1163,1161,1158,1157,1156,1158,1155,1152,1148,1146,1144,1143,1141,1140,1140,1140,1140,1139,1138,1137,1138,1139,1140,1141,1143,1140,1137,1140,1140,1141,1141,1145,1150,1156,1156,1152,1152,1150,1148,1148,1148,1150,1152,1158,1170,1190,1214,1224,1220,1215,1212,1210,1209,1206,1201,1195,1190,1188,1188,1188,1189,1190,1190,1189,1185,1182,1183,1186,1192,1198,1203,1204,1201,1204,1216,1226,1216,1192,1180,1168,1157,1149,1140,1132,1124,1118,1114,1114,1115,1119,1122,1120,1114,1108,1102,1093,1082,1077,1079,1081,1081,1083,1088,1091,1093,1096,1098,1097,1095,1088,1083,1077,1075,1079,1080,1081,1084,1085,1083,1082,1081,1081,1080,1080,1074,1070,1067,1065,1065,1068,1079,1084,1087,1087,1084,1081,1085,1088,1092,1096,1096,1098,1103,1109,1114,1120,1122,1119,1118,1116,1109,1106,1113,1115],[1225,1220,1215,1212,1211,1211,1212,1212,1206,1195,1183,1175,1177,1179,1176,1168,1163,1161,1161,1161,1162,1158,1160,1161,1163,1165,1164,1162,1162,1161,1159,1158,1155,1152,1150,1146,1144,1144,1141,1141,1141,1141,1140,1141,1140,1140,1138,1142,1142,1143,1142,1139,1138,1140,1141,1141,1141,1143,1144,1147,1148,1147,1148,1148,1148,1148,1149,1153,1154,1159,1167,1192,1205,1207,1201,1196,1194,1194,1196,1196,1193,1190,1188,1189,1191,1192,1193,1193,1194,1193,1190,1188,1195,1205,1213,1219,1220,1216,1204,1204,1213,1212,1201,1185,1174,1163,1153,1145,1137,1130,1122,1117,1114,1114,1116,1120,1123,1119,1113,1105,1093,1082,1077,1083,1090,1091,1091,1091,1091,1094,1097,1099,1100,1101,1098,1092,1086,1080,1076,1079,1080,1081,1084,1085,1085,1084,1083,1082,1081,1078,1072,1069,1067,1066,1065,1068,1075,1077,1077,1074,1075,1084,1093,1097,1100,1103,1102,1102,1106,1111,1115,1118,1121,1120,1118,1112,1107,1114,1121,1121],[1228,1224,1218,1215,1213,1210,1207,1204,1201,1199,1194,1186,1180,1180,1174,1174,1172,1169,1164,1162,1161,1159,1160,1159,1160,1161,1162,1162,1162,1160,1158,1155,1153,1150,1147,1145,1144,1144,1142,1141,1142,1141,1141,1140,1140,1139,1138,1139,1137,1138,1141,1140,1139,1142,1142,1142,1143,1145,1144,1148,1151,1155,1156,1155,1155,1154,1155,1160,1166,1172,1180,1192,1194,1191,1186,1184,1186,1188,1189,1190,1190,1190,1192,1194,1197,1198,1200,1201,1201,1201,1202,1203,1213,1224,1232,1235,1231,1219,1203,1198,1196,1187,1179,1172,1163,1155,1147,1141,1134,1127,1121,1115,1113,1114,1116,1120,1122,1116,1109,1096,1081,1080,1085,1090,1094,1094,1093,1093,1093,1097,1101,1101,1102,1104,1100,1094,1088,1083,1080,1080,1080,1081,1086,1093,1094,1091,1089,1085,1082,1077,1072,1071,1069,1066,1066,1066,1072,1073,1071,1073,1081,1093,1101,1104,1106,1106,1106,1106,1108,1111,1114,1118,1123,1123,1118,1109,1113,1122,1127,1128],[1222,1219,1215,1212,1208,1204,1199,1196,1193,1191,1190,1189,1190,1188,1177,1173,1174,1173,1169,1165,1160,1159,1156,1157,1158,1159,1160,1159,1158,1158,1158,1156,1157,1155,1149,1146,1145,1144,1142,1142,1143,1142,1141,1140,1139,1137,1138,1136,1137,1137,1139,1139,1139,1141,1141,1141,1143,1147,1150,1157,1163,1166,1165,1163,1161,1160,1162,1164,1168,1172,1178,1180,1180,1180,1181,1183,1187,1191,1193,1195,1197,1201,1207,1212,1212,1211,1211,1210,1209,1210,1211,1214,1223,1232,1235,1230,1220,1207,1196,1189,1178,1168,1162,1158,1152,1146,1140,1136,1131,1125,1120,1115,1111,1111,1113,1116,1111,1101,1089,1080,1084,1087,1090,1092,1095,1096,1095,1095,1097,1100,1104,1103,1104,1106,1103,1096,1091,1086,1084,1082,1079,1082,1094,1106,1105,1101,1097,1093,1089,1082,1075,1073,1070,1066,1065,1066,1069,1070,1071,1079,1089,1100,1106,1107,1107,1107,1105,1105,1106,1109,1110,1114,1121,1124,1115,1109,1121,1126,1129,1131],[1215,1213,1210,1206,1203,1199,1195,1191,1187,1184,1186,1192,1198,1200,1195,1182,1173,1171,1170,1164,1163,1160,1157,1153,1153,1159,1159,1154,1151,1157,1159,1165,1171,1167,1154,1146,1144,1142,1141,1140,1141,1141,1141,1143,1139,1143,1138,1139,1136,1138,1139,1139,1140,1141,1142,1141,1145,1150,1160,1168,1172,1175,1174,1170,1167,1166,1169,1172,1175,1176,1175,1174,1178,1184,1186,1188,1193,1197,1202,1206,1212,1220,1228,1232,1230,1226,1224,1222,1222,1222,1219,1222,1227,1227,1219,1210,1199,1188,1181,1173,1161,1152,1148,1146,1142,1138,1135,1132,1129,1125,1122,1118,1113,1108,1104,1100,1093,1085,1086,1092,1095,1095,1094,1095,1097,1097,1097,1097,1100,1103,1105,1105,1106,1107,1105,1098,1093,1087,1082,1080,1081,1083,1094,1106,1109,1106,1103,1099,1094,1086,1079,1074,1071,1067,1065,1066,1067,1068,1076,1088,1098,1104,1106,1106,1105,1103,1102,1101,1102,1104,1103,1106,1114,1120,1112,1109,1123,1128,1131,1132],[1208,1207,1205,1203,1200,1197,1193,1190,1187,1186,1188,1194,1203,1207,1203,1197,1188,1175,1170,1169,1168,1164,1158,1155,1153,1150,1151,1151,1153,1159,1170,1182,1188,1178,1161,1147,1144,1141,1141,1141,1141,1141,1141,1143,1142,1139,1138,1139,1136,1139,1139,1140,1139,1142,1144,1147,1149,1157,1167,1176,1180,1181,1180,1177,1175,1175,1177,1179,1182,1184,1187,1187,1191,1195,1196,1197,1202,1209,1217,1225,1233,1241,1249,1253,1251,1248,1244,1241,1239,1233,1227,1222,1215,1207,1198,1187,1178,1169,1161,1153,1147,1142,1140,1138,1135,1132,1131,1129,1128,1127,1124,1121,1115,1106,1096,1087,1085,1094,1104,1103,1100,1100,1099,1098,1100,1100,1098,1100,1102,1106,1107,1107,1107,1108,1106,1100,1095,1089,1081,1079,1083,1085,1092,1099,1101,1103,1105,1103,1097,1090,1083,1076,1073,1070,1067,1066,1066,1068,1075,1085,1094,1099,1103,1102,1100,1097,1094,1091,1092,1092,1092,1100,1112,1118,1111,1117,1124,1128,1130,1131],[1205,1203,1201,1200,1199,1196,1193,1191,1188,1187,1189,1194,1205,1214,1209,1206,1201,1195,1179,1171,1166,1166,1161,1156,1153,1152,1150,1154,1158,1167,1183,1189,1189,1175,1155,1146,1145,1144,1144,1144,1144,1144,1144,1144,1144,1140,1138,1139,1138,1140,1138,1140,1144,1147,1149,1150,1156,1165,1176,1185,1188,1186,1185,1184,1181,1181,1183,1185,1187,1192,1196,1199,1203,1205,1206,1208,1215,1224,1235,1245,1253,1261,1270,1275,1273,1269,1266,1260,1249,1233,1221,1210,1200,1190,1179,1169,1159,1152,1146,1140,1135,1133,1132,1131,1130,1131,1129,1126,1127,1129,1127,1122,1112,1101,1093,1087,1096,1108,1111,1107,1104,1104,1102,1101,1102,1102,1101,1102,1105,1108,1109,1108,1107,1109,1107,1101,1097,1091,1083,1080,1084,1089,1100,1104,1103,1106,1112,1112,1105,1096,1087,1079,1076,1073,1070,1066,1066,1068,1071,1078,1086,1092,1093,1094,1093,1090,1086,1084,1084,1084,1088,1099,1113,1119,1108,1113,1122,1126,1126,1126],[1206,1202,1199,1199,1198,1196,1193,1191,1188,1186,1186,1188,1197,1208,1210,1206,1199,1192,1186,1182,1175,1167,1165,1161,1157,1153,1151,1152,1156,1170,1181,1181,1176,1164,1150,1145,1145,1146,1146,1147,1146,1145,1145,1145,1143,1142,1141,1140,1139,1139,1139,1143,1152,1153,1154,1161,1170,1178,1186,1194,1197,1195,1194,1191,1189,1190,1190,1192,1195,1199,1203,1208,1210,1214,1218,1224,1232,1242,1252,1262,1271,1279,1284,1284,1281,1274,1266,1251,1234,1219,1208,1195,1183,1174,1161,1152,1146,1141,1134,1130,1129,1129,1128,1129,1130,1130,1128,1125,1127,1126,1122,1116,1107,1102,1105,1108,1111,1113,1113,1113,1112,1110,1109,1109,1108,1106,1105,1106,1108,1109,1110,1109,1108,1110,1109,1103,1099,1094,1088,1088,1088,1099,1116,1120,1118,1117,1121,1119,1112,1103,1094,1085,1079,1075,1071,1066,1065,1067,1070,1076,1082,1085,1086,1088,1085,1081,1080,1080,1082,1084,1088,1101,1113,1115,1109,1110,1119,1124,1124,1120],[1208,1203,1201,1200,1198,1196,1194,1190,1186,1183,1182,1181,1184,1193,1201,1202,1197,1188,1181,1178,1176,1170,1165,1163,1161,1156,1153,1151,1154,1161,1166,1166,1160,1152,1146,1143,1145,1147,1146,1146,1145,1144,1144,1145,1145,1148,1144,1145,1145,1146,1145,1152,1159,1164,1170,1180,1188,1189,1193,1200,1205,1206,1206,1204,1202,1200,1200,1202,1205,1209,1213,1217,1221,1225,1231,1240,1250,1260,1269,1277,1282,1280,1274,1267,1260,1251,1241,1226,1216,1201,1189,1177,1166,1157,1147,1141,1135,1132,1131,1127,1128,1129,1130,1130,1129,1125,1122,1120,1118,1114,1109,1100,1097,1105,1112,1115,1114,1115,1117,1115,1114,1112,1110,1111,1111,1112,1111,1111,1111,1111,1111,1111,1110,1111,1110,1107,1105,1104,1103,1102,1100,1104,1118,1124,1125,1124,1127,1126,1118,1108,1100,1091,1083,1077,1073,1069,1066,1066,1068,1073,1080,1081,1078,1077,1077,1077,1078,1080,1083,1085,1090,1100,1109,1113,1112,1110,1113,1116,1118,1114],[1205,1204,1201,1200,1198,1196,1194,1190,1185,1180,1177,1175,1175,1179,1185,1191,1190,1181,1174,1171,1170,1166,1163,1161,1158,1158,1158,1154,1149,1152,1154,1154,1150,1146,1144,1144,1146,1147,1147,1146,1145,1145,1145,1145,1146,1147,1144,1150,1152,1154,1153,1157,1172,1181,1191,1197,1198,1192,1198,1208,1215,1216,1214,1211,1208,1209,1211,1214,1217,1220,1224,1228,1232,1237,1243,1254,1266,1276,1281,1279,1270,1262,1254,1245,1238,1230,1217,1206,1195,1184,1172,1162,1152,1145,1140,1132,1125,1126,1128,1126,1127,1128,1126,1124,1122,1119,1116,1111,1103,1094,1088,1092,1105,1116,1121,1121,1118,1119,1121,1118,1116,1112,1107,1106,1105,1105,1106,1107,1109,1112,1113,1113,1111,1110,1111,1109,1108,1108,1108,1109,1108,1108,1110,1111,1112,1113,1114,1115,1114,1111,1105,1098,1090,1082,1075,1072,1068,1065,1066,1070,1076,1076,1074,1074,1078,1083,1085,1088,1090,1095,1100,1103,1109,1117,1118,1111,1116,1112,1107,1105],[1207,1203,1200,1199,1197,1196,1194,1190,1186,1180,1176,1174,1172,1171,1171,1173,1170,1166,1163,1163,1164,1162,1160,1158,1156,1152,1154,1157,1155,1150,1147,1154,1150,1146,1144,1146,1148,1147,1146,1145,1146,1146,1146,1145,1146,1146,1147,1149,1151,1152,1152,1159,1175,1192,1208,1206,1197,1191,1196,1206,1211,1212,1209,1206,1210,1216,1221,1225,1227,1229,1233,1235,1238,1244,1250,1260,1269,1275,1273,1265,1256,1248,1239,1231,1222,1209,1196,1186,1178,1167,1157,1151,1144,1138,1130,1125,1123,1123,1122,1124,1125,1125,1122,1111,1103,1097,1092,1089,1089,1093,1104,1117,1130,1132,1128,1125,1123,1122,1122,1119,1117,1113,1108,1106,1105,1106,1106,1107,1108,1111,1115,1115,1113,1110,1111,1109,1105,1102,1098,1098,1100,1102,1106,1110,1112,1114,1112,1111,1110,1109,1107,1105,1101,1093,1082,1074,1066,1064,1066,1072,1077,1079,1080,1083,1089,1091,1092,1096,1099,1101,1102,1103,1107,1109,1109,1106,1106,1104,1103,1102],[1212,1205,1200,1197,1196,1195,1196,1193,1187,1180,1176,1175,1173,1170,1167,1164,1161,1159,1158,1157,1156,1155,1155,1155,1152,1149,1147,1148,1152,1154,1152,1151,1149,1147,1145,1147,1148,1147,1147,1145,1146,1147,1146,1146,1146,1148,1149,1150,1151,1152,1155,1160,1170,1179,1183,1185,1182,1179,1181,1186,1190,1192,1193,1193,1199,1205,1210,1215,1220,1224,1229,1229,1230,1233,1239,1246,1252,1254,1254,1249,1242,1235,1227,1216,1205,1192,1181,1171,1159,1152,1146,1138,1133,1128,1121,1118,1119,1123,1126,1126,1124,1122,1116,1098,1091,1097,1105,1112,1117,1123,1136,1146,1145,1139,1134,1130,1127,1124,1121,1119,1118,1115,1110,1108,1106,1106,1107,1107,1108,1110,1113,1113,1111,1109,1110,1109,1105,1101,1093,1087,1089,1097,1107,1112,1115,1117,1116,1113,1112,1114,1111,1105,1098,1090,1082,1072,1066,1064,1063,1070,1076,1082,1089,1094,1098,1100,1101,1101,1101,1101,1101,1102,1102,1101,1102,1104,1104,1104,1106,1106],[1209,1203,1198,1196,1195,1199,1203,1198,1189,1182,1180,1181,1179,1173,1168,1164,1160,1157,1156,1153,1151,1149,1149,1149,1146,1144,1143,1142,1143,1144,1146,1151,1154,1154,1149,1149,1150,1149,1149,1147,1147,1147,1146,1147,1148,1149,1151,1152,1153,1155,1157,1159,1161,1162,1164,1166,1167,1167,1168,1169,1170,1173,1176,1178,1182,1187,1192,1196,1200,1205,1208,1209,1209,1211,1217,1223,1227,1229,1231,1229,1225,1221,1215,1206,1196,1180,1169,1158,1153,1144,1131,1125,1121,1118,1120,1125,1128,1128,1128,1125,1120,1113,1102,1099,1107,1118,1126,1136,1145,1152,1161,1165,1157,1149,1144,1139,1135,1131,1127,1123,1120,1117,1112,1109,1108,1107,1107,1108,1107,1109,1112,1112,1110,1109,1108,1108,1104,1100,1092,1085,1088,1099,1115,1126,1127,1121,1116,1113,1114,1117,1116,1112,1105,1095,1085,1073,1067,1065,1064,1066,1072,1081,1085,1089,1093,1095,1095,1096,1098,1099,1101,1101,1102,1102,1103,1110,1111,1110,1111,1110],[1194,1193,1192,1192,1192,1195,1202,1201,1190,1182,1181,1181,1179,1175,1171,1167,1162,1159,1159,1157,1154,1153,1152,1150,1147,1143,1142,1141,1143,1141,1140,1141,1146,1150,1151,1154,1157,1159,1159,1158,1158,1156,1156,1155,1155,1154,1153,1154,1155,1156,1159,1161,1163,1164,1165,1167,1168,1168,1168,1168,1170,1170,1167,1167,1166,1168,1171,1176,1181,1187,1190,1190,1191,1193,1195,1197,1200,1202,1205,1206,1207,1206,1203,1195,1183,1170,1160,1155,1149,1139,1128,1121,1122,1127,1130,1129,1124,1122,1123,1120,1111,1101,1094,1112,1126,1137,1145,1154,1161,1165,1171,1171,1164,1159,1155,1149,1144,1139,1136,1132,1127,1121,1114,1110,1108,1107,1107,1107,1107,1108,1110,1112,1109,1107,1105,1104,1101,1098,1093,1088,1086,1094,1109,1124,1129,1125,1118,1114,1116,1118,1118,1116,1109,1098,1087,1076,1068,1065,1065,1066,1070,1076,1083,1087,1091,1092,1091,1091,1096,1103,1106,1107,1108,1110,1111,1112,1112,1110,1108,1109],[1186,1185,1184,1186,1188,1188,1187,1186,1182,1178,1179,1179,1174,1171,1168,1167,1163,1159,1158,1158,1158,1163,1163,1158,1152,1146,1142,1141,1142,1141,1140,1140,1143,1144,1147,1150,1153,1160,1163,1163,1162,1162,1162,1163,1163,1163,1162,1161,1160,1160,1161,1162,1164,1164,1165,1167,1168,1168,1169,1168,1170,1170,1168,1168,1167,1168,1166,1165,1168,1171,1170,1172,1173,1175,1178,1180,1183,1186,1189,1189,1191,1190,1187,1180,1169,1158,1153,1149,1141,1131,1128,1130,1133,1131,1129,1128,1126,1125,1120,1111,1102,1093,1102,1124,1142,1154,1160,1165,1172,1176,1178,1178,1173,1168,1164,1158,1153,1149,1144,1139,1133,1125,1117,1112,1109,1108,1107,1107,1107,1108,1109,1111,1110,1108,1108,1108,1106,1102,1098,1093,1088,1091,1098,1110,1117,1123,1118,1110,1109,1109,1109,1109,1104,1097,1089,1079,1071,1067,1065,1064,1066,1070,1079,1085,1084,1086,1086,1088,1096,1104,1109,1110,1112,1113,1112,1111,1110,1109,1106,1105],[1181,1179,1178,1179,1181,1181,1179,1178,1176,1173,1170,1168,1164,1162,1159,1158,1156,1157,1159,1160,1163,1166,1163,1158,1152,1146,1143,1141,1141,1140,1140,1143,1149,1148,1152,1159,1156,1161,1168,1168,1167,1164,1162,1163,1166,1169,1169,1168,1167,1165,1164,1164,1165,1165,1165,1167,1167,1168,1169,1168,1169,1170,1170,1168,1166,1165,1164,1165,1166,1163,1158,1162,1163,1166,1165,1166,1168,1171,1174,1176,1176,1176,1174,1167,1157,1151,1143,1137,1134,1134,1135,1133,1128,1124,1129,1135,1132,1126,1116,1103,1093,1099,1117,1141,1157,1166,1170,1175,1179,1183,1184,1184,1181,1177,1172,1166,1162,1155,1150,1144,1137,1129,1120,1114,1110,1109,1107,1107,1107,1109,1111,1113,1111,1109,1109,1110,1107,1104,1101,1095,1091,1095,1103,1112,1113,1116,1112,1105,1101,1099,1098,1099,1097,1093,1087,1081,1075,1070,1065,1064,1064,1066,1070,1073,1074,1076,1079,1085,1094,1104,1110,1110,1112,1111,1107,1104,1104,1107,1107,1104],[1183,1179,1178,1178,1178,1179,1175,1172,1169,1166,1163,1159,1157,1155,1154,1153,1153,1154,1157,1159,1158,1158,1155,1152,1148,1145,1143,1141,1141,1141,1141,1145,1149,1154,1163,1164,1159,1160,1166,1165,1166,1166,1166,1168,1172,1178,1181,1182,1181,1179,1177,1176,1174,1172,1170,1167,1166,1165,1167,1166,1166,1166,1166,1167,1166,1165,1162,1161,1166,1167,1161,1161,1161,1165,1164,1161,1158,1160,1163,1164,1162,1160,1158,1154,1148,1143,1140,1139,1139,1135,1129,1123,1116,1111,1115,1121,1122,1115,1105,1095,1097,1117,1136,1155,1165,1172,1178,1182,1184,1190,1192,1190,1187,1183,1177,1172,1167,1159,1153,1146,1139,1131,1123,1118,1112,1109,1107,1108,1108,1109,1112,1113,1112,1110,1111,1111,1107,1106,1104,1096,1093,1099,1110,1123,1121,1117,1107,1099,1095,1093,1092,1094,1092,1087,1084,1079,1074,1072,1067,1064,1064,1065,1067,1070,1074,1079,1085,1089,1092,1100,1109,1111,1110,1105,1102,1103,1106,1111,1111,1105],[1187,1185,1184,1181,1178,1175,1172,1163,1161,1163,1161,1158,1156,1155,1153,1152,1150,1149,1149,1151,1151,1150,1149,1148,1147,1145,1143,1142,1144,1144,1145,1146,1148,1155,1164,1164,1158,1158,1163,1163,1163,1166,1170,1173,1175,1181,1188,1190,1190,1190,1194,1202,1205,1198,1190,1181,1175,1173,1173,1173,1170,1168,1164,1162,1168,1165,1159,1159,1160,1160,1158,1159,1160,1162,1161,1161,1158,1158,1157,1157,1155,1150,1149,1145,1144,1143,1142,1138,1134,1126,1118,1111,1107,1104,1104,1105,1103,1094,1094,1104,1120,1137,1153,1166,1176,1184,1189,1192,1193,1196,1201,1200,1196,1189,1183,1176,1170,1162,1153,1145,1138,1132,1124,1119,1114,1110,1108,1107,1108,1107,1109,1110,1112,1110,1110,1111,1108,1107,1105,1098,1096,1100,1111,1122,1122,1120,1111,1102,1094,1089,1086,1088,1087,1084,1081,1079,1073,1072,1070,1065,1064,1065,1066,1072,1080,1086,1091,1095,1098,1104,1113,1119,1120,1116,1111,1107,1107,1112,1112,1105],[1190,1186,1184,1181,1177,1174,1173,1165,1166,1168,1165,1162,1159,1157,1155,1153,1150,1149,1149,1154,1153,1150,1148,1147,1148,1148,1147,1145,1147,1149,1148,1147,1148,1152,1155,1156,1156,1160,1162,1162,1164,1168,1172,1175,1177,1184,1191,1194,1195,1196,1205,1218,1217,1206,1195,1185,1180,1178,1180,1184,1187,1187,1182,1175,1168,1163,1159,1157,1156,1156,1156,1156,1155,1155,1154,1154,1153,1152,1152,1151,1151,1149,1150,1151,1154,1154,1149,1142,1133,1124,1116,1107,1103,1102,1099,1095,1093,1100,1115,1128,1139,1154,1168,1180,1190,1197,1201,1203,1208,1212,1214,1212,1206,1198,1190,1182,1175,1167,1159,1150,1142,1134,1124,1119,1115,1112,1109,1106,1106,1105,1106,1106,1108,1109,1109,1110,1108,1107,1106,1102,1098,1099,1105,1113,1118,1120,1115,1106,1098,1092,1086,1084,1083,1082,1079,1080,1075,1070,1070,1066,1063,1064,1067,1074,1080,1084,1090,1097,1102,1107,1112,1117,1121,1121,1120,1115,1108,1108,1108,1102],[1185,1183,1180,1178,1178,1182,1182,1181,1179,1177,1174,1169,1164,1162,1159,1156,1153,1151,1150,1153,1153,1149,1149,1152,1158,1160,1156,1152,1150,1150,1150,1149,1151,1151,1152,1155,1155,1159,1162,1165,1170,1172,1175,1177,1181,1188,1194,1196,1199,1201,1210,1219,1217,1209,1198,1189,1185,1184,1186,1191,1193,1190,1182,1173,1166,1161,1159,1157,1156,1155,1157,1157,1156,1154,1153,1152,1152,1153,1155,1158,1159,1159,1158,1161,1166,1169,1162,1149,1139,1131,1122,1109,1098,1097,1092,1096,1110,1122,1134,1145,1156,1167,1178,1187,1196,1204,1209,1213,1218,1221,1222,1220,1211,1201,1193,1186,1178,1171,1162,1152,1143,1137,1130,1124,1117,1112,1109,1106,1105,1104,1103,1103,1104,1106,1107,1108,1106,1106,1106,1104,1099,1097,1101,1107,1114,1118,1115,1109,1102,1095,1090,1088,1088,1084,1080,1079,1075,1067,1066,1066,1064,1064,1069,1077,1079,1079,1088,1095,1101,1106,1110,1114,1118,1121,1122,1121,1117,1109,1104,1100],[1174,1172,1171,1175,1183,1189,1190,1188,1187,1186,1184,1179,1172,1169,1167,1164,1160,1155,1153,1153,1154,1156,1161,1166,1171,1170,1165,1159,1154,1152,1152,1152,1153,1152,1150,1154,1156,1160,1163,1167,1171,1174,1177,1179,1182,1191,1199,1204,1204,1207,1214,1223,1223,1213,1203,1195,1193,1194,1197,1202,1203,1196,1183,1172,1165,1161,1157,1156,1155,1154,1154,1153,1152,1151,1151,1152,1154,1157,1160,1161,1160,1161,1162,1166,1171,1176,1172,1160,1149,1139,1125,1110,1098,1092,1101,1117,1132,1142,1149,1158,1170,1179,1186,1192,1201,1210,1216,1220,1223,1223,1223,1220,1212,1204,1196,1189,1182,1173,1164,1155,1146,1141,1135,1127,1120,1114,1109,1106,1104,1103,1102,1101,1103,1107,1106,1106,1104,1105,1106,1104,1099,1097,1099,1104,1111,1115,1117,1114,1108,1101,1094,1093,1095,1094,1087,1081,1076,1068,1065,1064,1064,1065,1071,1075,1073,1074,1083,1091,1095,1099,1105,1111,1116,1121,1121,1120,1116,1110,1104,1100],[1165,1167,1171,1179,1187,1192,1191,1191,1192,1193,1194,1193,1191,1188,1183,1178,1171,1162,1157,1157,1160,1170,1181,1191,1192,1187,1182,1175,1166,1157,1153,1152,1152,1151,1153,1154,1157,1162,1165,1171,1174,1174,1178,1182,1187,1197,1203,1204,1208,1210,1215,1227,1226,1216,1206,1200,1201,1207,1210,1212,1209,1198,1185,1173,1164,1158,1155,1154,1154,1153,1152,1151,1150,1150,1152,1153,1156,1158,1158,1159,1162,1164,1165,1166,1167,1170,1165,1154,1144,1132,1114,1101,1098,1112,1126,1139,1149,1154,1160,1167,1177,1186,1193,1200,1208,1216,1223,1226,1227,1226,1224,1219,1212,1205,1199,1191,1183,1177,1169,1160,1152,1145,1140,1130,1123,1117,1113,1108,1104,1102,1101,1100,1100,1102,1104,1104,1104,1104,1105,1105,1099,1097,1098,1101,1108,1116,1117,1115,1110,1104,1097,1095,1101,1101,1093,1088,1085,1076,1067,1064,1063,1066,1069,1068,1068,1069,1075,1079,1080,1089,1102,1109,1113,1117,1118,1116,1108,1105,1104,1102],[1166,1172,1178,1187,1194,1195,1192,1191,1191,1192,1192,1193,1192,1192,1188,1183,1176,1167,1163,1162,1168,1180,1192,1201,1197,1193,1196,1187,1178,1168,1158,1154,1150,1154,1153,1155,1162,1165,1170,1173,1174,1174,1176,1183,1195,1206,1212,1214,1215,1212,1217,1231,1226,1218,1212,1209,1211,1217,1217,1214,1205,1190,1181,1171,1162,1156,1153,1152,1152,1151,1151,1151,1150,1151,1152,1154,1157,1157,1156,1159,1163,1165,1164,1159,1155,1152,1144,1133,1122,1110,1097,1102,1118,1132,1143,1153,1162,1167,1170,1175,1183,1193,1201,1209,1218,1226,1232,1234,1233,1230,1228,1222,1214,1207,1201,1195,1188,1182,1174,1166,1157,1150,1143,1135,1128,1121,1116,1111,1104,1102,1101,1100,1100,1102,1105,1103,1104,1104,1103,1102,1099,1097,1097,1099,1103,1111,1114,1112,1107,1102,1097,1095,1099,1099,1095,1092,1090,1086,1072,1064,1065,1066,1066,1065,1065,1066,1066,1070,1078,1090,1100,1103,1105,1109,1113,1110,1106,1105,1106,1105],[1177,1182,1191,1206,1217,1214,1205,1198,1194,1192,1192,1191,1190,1187,1182,1177,1172,1168,1166,1166,1169,1175,1183,1190,1193,1198,1197,1187,1178,1169,1159,1153,1153,1152,1155,1161,1165,1167,1175,1177,1176,1174,1175,1185,1200,1214,1224,1233,1232,1222,1220,1228,1226,1220,1217,1217,1218,1219,1213,1205,1195,1185,1177,1167,1159,1154,1152,1151,1151,1151,1151,1150,1150,1151,1152,1152,1152,1153,1154,1159,1160,1159,1153,1147,1136,1127,1116,1107,1098,1094,1101,1117,1134,1142,1151,1165,1176,1181,1182,1187,1193,1200,1210,1220,1230,1239,1244,1244,1241,1236,1232,1226,1218,1211,1205,1199,1193,1186,1179,1171,1164,1156,1148,1142,1135,1127,1120,1113,1105,1101,1101,1100,1099,1102,1105,1104,1105,1108,1106,1103,1101,1097,1096,1096,1097,1101,1103,1104,1102,1099,1097,1099,1102,1101,1096,1092,1091,1088,1077,1065,1066,1069,1066,1066,1067,1066,1064,1067,1076,1088,1095,1096,1098,1103,1108,1108,1106,1105,1107,1110],[1189,1198,1215,1237,1249,1247,1236,1224,1213,1205,1202,1200,1199,1198,1189,1178,1171,1168,1167,1167,1169,1172,1175,1178,1184,1189,1189,1186,1177,1167,1156,1151,1154,1157,1158,1162,1166,1170,1177,1180,1179,1177,1178,1190,1209,1226,1239,1240,1231,1219,1215,1217,1217,1213,1209,1207,1207,1205,1198,1191,1184,1177,1168,1159,1153,1151,1150,1149,1149,1149,1148,1147,1149,1150,1150,1151,1151,1152,1155,1159,1157,1149,1140,1128,1115,1098,1095,1096,1099,1105,1116,1131,1140,1146,1157,1173,1186,1191,1191,1196,1202,1210,1220,1231,1242,1251,1256,1256,1252,1244,1237,1232,1223,1215,1208,1203,1197,1191,1184,1177,1169,1162,1155,1147,1139,1130,1122,1114,1106,1101,1100,1099,1098,1098,1101,1103,1105,1111,1108,1105,1103,1098,1096,1096,1096,1097,1097,1096,1098,1102,1103,1104,1105,1105,1098,1092,1090,1088,1083,1074,1073,1073,1071,1070,1069,1068,1064,1066,1075,1085,1089,1088,1090,1095,1105,1106,1109,1110,1113,1117],[1203,1216,1239,1257,1266,1266,1261,1252,1242,1236,1230,1226,1223,1221,1203,1183,1171,1169,1172,1176,1181,1185,1184,1183,1184,1184,1183,1181,1174,1164,1157,1154,1158,1163,1163,1165,1168,1173,1177,1180,1180,1181,1185,1195,1218,1238,1242,1231,1220,1212,1208,1205,1203,1199,1192,1190,1188,1186,1182,1175,1170,1164,1156,1151,1149,1149,1148,1149,1147,1145,1145,1146,1146,1147,1148,1150,1153,1159,1165,1164,1157,1142,1125,1114,1097,1098,1107,1110,1113,1118,1130,1140,1146,1153,1163,1175,1187,1193,1197,1204,1211,1219,1230,1241,1253,1265,1272,1269,1265,1255,1244,1234,1225,1219,1212,1205,1201,1195,1188,1180,1172,1165,1158,1149,1139,1130,1121,1114,1106,1101,1099,1098,1097,1097,1098,1100,1105,1109,1107,1105,1104,1101,1096,1095,1096,1097,1094,1094,1098,1100,1103,1103,1101,1099,1095,1090,1089,1088,1084,1081,1078,1077,1075,1073,1071,1072,1068,1064,1070,1077,1080,1080,1084,1087,1097,1100,1104,1110,1115,1122],[1214,1233,1256,1265,1269,1269,1264,1264,1261,1256,1249,1242,1236,1226,1204,1184,1173,1174,1181,1189,1195,1199,1199,1197,1195,1191,1190,1186,1177,1167,1157,1157,1166,1177,1180,1176,1174,1176,1178,1179,1179,1179,1183,1195,1215,1230,1232,1225,1215,1204,1197,1194,1191,1184,1178,1173,1170,1169,1165,1159,1155,1152,1149,1148,1148,1147,1146,1143,1137,1138,1141,1140,1139,1141,1143,1149,1156,1163,1167,1166,1153,1135,1119,1106,1101,1115,1122,1120,1121,1129,1140,1150,1158,1166,1172,1179,1189,1197,1204,1212,1220,1227,1237,1245,1255,1264,1269,1268,1264,1259,1248,1237,1229,1222,1215,1209,1205,1199,1192,1184,1176,1167,1158,1148,1138,1129,1121,1113,1106,1102,1099,1098,1097,1096,1096,1099,1104,1106,1106,1104,1104,1101,1096,1095,1097,1097,1096,1096,1104,1103,1101,1100,1100,1097,1090,1088,1087,1086,1084,1081,1078,1078,1076,1073,1073,1073,1069,1063,1065,1069,1070,1072,1076,1079,1083,1090,1097,1106,1115,1121],[1218,1237,1258,1265,1269,1269,1268,1266,1263,1260,1253,1247,1240,1227,1209,1193,1183,1184,1193,1201,1202,1202,1203,1200,1195,1192,1192,1186,1177,1166,1157,1160,1175,1182,1184,1182,1183,1182,1180,1179,1177,1175,1177,1185,1198,1208,1211,1208,1204,1196,1191,1187,1181,1173,1167,1161,1157,1154,1151,1150,1148,1147,1147,1147,1145,1143,1137,1126,1119,1120,1126,1130,1131,1134,1136,1143,1150,1156,1160,1159,1145,1128,1116,1106,1111,1127,1127,1124,1128,1138,1149,1160,1171,1179,1185,1189,1195,1203,1211,1216,1224,1231,1237,1240,1241,1245,1248,1250,1249,1249,1245,1238,1231,1225,1220,1214,1208,1201,1194,1186,1177,1168,1159,1149,1138,1128,1120,1112,1106,1102,1099,1098,1096,1095,1096,1098,1102,1105,1103,1102,1102,1101,1096,1097,1098,1097,1095,1094,1099,1100,1097,1096,1097,1095,1089,1086,1085,1083,1082,1081,1077,1076,1075,1073,1073,1075,1072,1065,1063,1065,1076,1088,1096,1098,1101,1103,1109,1113,1116,1117],[1219,1234,1249,1260,1265,1267,1265,1262,1261,1260,1255,1250,1243,1233,1220,1206,1196,1194,1199,1205,1210,1212,1209,1203,1198,1193,1189,1179,1169,1160,1155,1161,1177,1184,1185,1185,1186,1182,1180,1178,1174,1175,1179,1185,1192,1197,1201,1201,1198,1194,1187,1178,1171,1166,1160,1155,1150,1149,1148,1147,1146,1146,1145,1144,1140,1130,1118,1120,1126,1125,1118,1120,1126,1128,1129,1131,1135,1139,1143,1144,1135,1121,1108,1101,1113,1124,1125,1128,1135,1145,1157,1170,1184,1192,1195,1197,1203,1210,1214,1218,1222,1224,1223,1220,1220,1222,1227,1230,1232,1233,1234,1234,1231,1226,1222,1215,1207,1200,1193,1186,1178,1169,1160,1149,1138,1127,1118,1110,1106,1102,1098,1096,1095,1095,1095,1097,1099,1100,1100,1102,1102,1101,1098,1096,1098,1097,1095,1091,1093,1093,1093,1091,1089,1088,1087,1086,1084,1084,1083,1082,1078,1073,1073,1072,1073,1073,1071,1068,1064,1065,1083,1095,1101,1106,1110,1113,1115,1115,1112,1107],[1214,1220,1236,1251,1259,1261,1260,1258,1258,1259,1257,1252,1246,1234,1225,1217,1210,1207,1211,1218,1224,1221,1214,1207,1201,1194,1191,1177,1167,1158,1155,1160,1173,1179,1180,1180,1182,1181,1180,1177,1178,1181,1185,1189,1195,1204,1212,1214,1210,1200,1186,1174,1166,1161,1156,1151,1148,1147,1146,1146,1145,1143,1142,1140,1124,1117,1124,1130,1133,1134,1132,1124,1118,1115,1118,1121,1121,1125,1132,1133,1123,1112,1106,1103,1114,1121,1125,1131,1141,1151,1164,1179,1193,1197,1197,1202,1210,1214,1211,1207,1205,1203,1201,1200,1201,1204,1207,1209,1211,1214,1218,1221,1222,1221,1217,1211,1203,1196,1190,1183,1176,1169,1159,1149,1137,1126,1115,1109,1105,1102,1098,1095,1095,1094,1095,1096,1098,1098,1099,1102,1102,1104,1099,1097,1095,1097,1094,1092,1091,1090,1091,1089,1087,1086,1087,1089,1085,1083,1082,1080,1077,1074,1073,1073,1071,1070,1070,1068,1062,1065,1077,1090,1099,1104,1107,1109,1109,1107,1101,1094],[1210,1213,1220,1236,1247,1251,1252,1253,1255,1258,1259,1253,1244,1236,1231,1225,1220,1218,1220,1220,1219,1217,1211,1204,1197,1193,1188,1180,1173,1162,1156,1157,1163,1168,1169,1171,1176,1181,1179,1179,1183,1188,1191,1194,1203,1216,1228,1229,1221,1207,1189,1175,1164,1157,1153,1148,1146,1146,1145,1145,1145,1142,1140,1131,1118,1123,1131,1136,1138,1140,1141,1136,1129,1120,1114,1110,1115,1123,1125,1122,1114,1113,1110,1106,1113,1122,1128,1136,1146,1158,1170,1184,1194,1195,1197,1200,1203,1202,1197,1192,1189,1187,1187,1187,1188,1189,1190,1191,1194,1197,1201,1206,1211,1214,1212,1207,1199,1191,1184,1179,1172,1163,1154,1144,1134,1122,1112,1106,1104,1101,1097,1095,1094,1094,1095,1096,1098,1097,1099,1102,1102,1101,1098,1096,1095,1096,1094,1091,1090,1089,1089,1089,1088,1089,1090,1088,1086,1082,1082,1081,1079,1075,1073,1071,1070,1071,1068,1065,1062,1070,1080,1089,1094,1099,1102,1102,1100,1096,1090,1082],[1207,1209,1212,1222,1233,1237,1240,1246,1252,1257,1258,1253,1244,1236,1227,1220,1217,1216,1216,1214,1212,1212,1209,1204,1199,1196,1192,1187,1178,1167,1158,1158,1162,1166,1165,1168,1172,1176,1177,1183,1189,1192,1194,1200,1210,1226,1242,1241,1230,1210,1192,1176,1163,1155,1150,1145,1145,1145,1145,1144,1142,1139,1136,1127,1121,1130,1136,1137,1139,1139,1138,1133,1127,1121,1116,1113,1111,1120,1121,1119,1117,1119,1121,1114,1117,1124,1134,1143,1150,1161,1172,1182,1190,1193,1194,1197,1201,1202,1197,1191,1186,1182,1180,1178,1177,1177,1176,1176,1180,1183,1187,1193,1199,1205,1205,1202,1195,1187,1177,1168,1162,1154,1145,1136,1128,1118,1109,1104,1101,1099,1096,1094,1094,1094,1095,1096,1099,1097,1098,1101,1101,1100,1098,1095,1095,1094,1093,1090,1089,1089,1089,1088,1088,1089,1089,1088,1085,1084,1082,1081,1080,1077,1072,1071,1069,1069,1067,1063,1063,1069,1076,1082,1089,1093,1094,1091,1086,1082,1078,1081],[1204,1205,1205,1209,1216,1221,1231,1245,1255,1258,1256,1248,1236,1225,1216,1212,1209,1207,1206,1209,1214,1219,1216,1209,1204,1201,1196,1190,1180,1167,1159,1160,1161,1164,1163,1166,1170,1174,1179,1186,1192,1195,1199,1206,1218,1234,1243,1242,1227,1205,1189,1173,1160,1151,1146,1143,1144,1144,1143,1141,1139,1138,1136,1128,1128,1135,1138,1138,1139,1137,1134,1133,1131,1126,1123,1118,1114,1113,1112,1114,1113,1113,1112,1107,1111,1120,1128,1138,1152,1167,1181,1193,1202,1206,1209,1215,1219,1214,1204,1195,1187,1180,1174,1169,1166,1165,1162,1163,1168,1171,1176,1182,1190,1196,1198,1192,1187,1181,1172,1161,1150,1140,1132,1126,1121,1115,1107,1103,1100,1098,1095,1095,1093,1093,1093,1095,1097,1098,1097,1100,1101,1100,1097,1094,1095,1093,1092,1091,1088,1089,1089,1088,1090,1089,1088,1084,1081,1080,1080,1081,1079,1080,1075,1070,1069,1067,1065,1062,1063,1067,1071,1077,1082,1084,1082,1078,1073,1073,1081,1090],[1198,1199,1200,1200,1201,1204,1219,1243,1253,1253,1244,1231,1220,1211,1205,1202,1200,1199,1199,1204,1212,1220,1219,1213,1207,1201,1194,1186,1177,1166,1160,1161,1163,1161,1161,1165,1171,1176,1181,1188,1195,1201,1206,1218,1231,1241,1237,1223,1207,1191,1177,1165,1154,1147,1142,1141,1142,1140,1139,1138,1137,1137,1135,1127,1126,1134,1136,1135,1134,1134,1138,1146,1149,1142,1132,1122,1115,1114,1109,1105,1104,1105,1108,1108,1108,1114,1123,1135,1154,1176,1195,1209,1223,1227,1229,1228,1220,1210,1199,1189,1180,1172,1165,1158,1154,1154,1153,1155,1157,1159,1163,1170,1178,1186,1189,1182,1173,1167,1161,1154,1145,1136,1127,1119,1115,1112,1107,1103,1099,1097,1095,1094,1093,1092,1092,1094,1096,1096,1096,1098,1100,1100,1097,1094,1094,1091,1091,1092,1088,1090,1091,1089,1086,1083,1082,1082,1081,1079,1080,1081,1081,1081,1077,1072,1068,1066,1064,1063,1061,1061,1065,1069,1073,1073,1071,1072,1076,1085,1094,1101],[1190,1190,1193,1194,1193,1195,1205,1227,1241,1240,1230,1217,1206,1199,1195,1193,1192,1192,1194,1199,1207,1215,1217,1214,1210,1202,1192,1184,1175,1166,1160,1158,1159,1158,1160,1165,1171,1179,1187,1195,1204,1211,1219,1229,1236,1236,1224,1207,1190,1178,1166,1154,1146,1141,1138,1136,1136,1136,1137,1139,1138,1135,1131,1123,1121,1129,1131,1132,1132,1137,1148,1158,1157,1147,1133,1120,1113,1113,1114,1113,1109,1111,1113,1112,1109,1113,1122,1134,1151,1169,1186,1201,1211,1215,1214,1209,1201,1192,1183,1173,1164,1158,1154,1152,1151,1152,1152,1153,1156,1160,1163,1168,1175,1179,1177,1170,1160,1151,1145,1141,1137,1133,1128,1121,1114,1110,1107,1104,1100,1097,1095,1094,1092,1092,1092,1092,1093,1094,1095,1097,1098,1097,1096,1093,1092,1091,1090,1091,1089,1087,1086,1085,1083,1082,1081,1081,1083,1081,1081,1082,1082,1078,1073,1069,1066,1065,1065,1063,1061,1060,1060,1064,1067,1066,1068,1079,1090,1097,1101,1102],[1180,1181,1186,1188,1189,1192,1199,1215,1229,1229,1221,1209,1199,1192,1188,1186,1186,1187,1191,1198,1207,1215,1218,1219,1213,1202,1192,1183,1175,1168,1160,1154,1150,1151,1157,1165,1171,1181,1193,1205,1216,1222,1221,1222,1225,1217,1202,1187,1177,1167,1155,1146,1141,1138,1135,1133,1134,1136,1137,1135,1131,1125,1120,1117,1119,1126,1133,1136,1140,1147,1156,1162,1159,1145,1128,1117,1113,1112,1113,1115,1113,1111,1111,1111,1110,1115,1125,1140,1155,1170,1185,1198,1207,1208,1203,1196,1187,1179,1172,1166,1160,1157,1154,1154,1154,1155,1157,1162,1168,1174,1179,1186,1191,1190,1184,1175,1162,1150,1139,1131,1127,1124,1123,1120,1116,1112,1110,1108,1106,1102,1099,1095,1093,1092,1092,1091,1092,1093,1094,1097,1097,1094,1094,1093,1092,1091,1090,1092,1089,1086,1086,1084,1083,1083,1083,1081,1081,1080,1078,1078,1076,1073,1070,1068,1067,1066,1064,1062,1062,1062,1060,1061,1063,1064,1070,1080,1087,1095,1097,1097],[1174,1174,1179,1180,1180,1184,1193,1206,1221,1225,1219,1208,1197,1189,1183,1181,1181,1182,1185,1194,1204,1211,1214,1215,1208,1198,1189,1182,1176,1169,1161,1153,1147,1150,1156,1161,1168,1180,1192,1204,1212,1213,1208,1206,1201,1191,1177,1169,1165,1157,1148,1143,1140,1137,1133,1132,1133,1131,1128,1122,1119,1122,1125,1124,1127,1134,1140,1145,1149,1152,1156,1158,1151,1139,1126,1117,1114,1113,1113,1113,1113,1112,1112,1112,1113,1123,1136,1151,1166,1182,1198,1211,1216,1213,1203,1193,1184,1176,1170,1167,1166,1162,1158,1158,1160,1163,1168,1175,1181,1187,1194,1201,1205,1201,1194,1184,1171,1159,1150,1142,1135,1128,1121,1117,1115,1118,1119,1120,1121,1121,1116,1104,1093,1091,1091,1090,1091,1092,1094,1096,1096,1093,1093,1094,1093,1092,1100,1097,1090,1087,1087,1086,1084,1083,1082,1081,1081,1081,1078,1076,1075,1073,1069,1067,1066,1065,1064,1063,1062,1062,1061,1060,1061,1063,1067,1073,1078,1082,1087,1088],[1173,1175,1177,1176,1177,1180,1187,1202,1218,1228,1226,1212,1197,1186,1180,1177,1176,1177,1178,1183,1189,1193,1196,1197,1195,1191,1186,1181,1175,1169,1161,1153,1146,1148,1153,1157,1162,1170,1180,1189,1194,1194,1188,1181,1174,1167,1159,1156,1156,1151,1145,1144,1141,1137,1132,1130,1127,1121,1120,1127,1135,1139,1138,1135,1139,1148,1156,1160,1162,1162,1162,1158,1149,1139,1128,1122,1118,1116,1115,1113,1112,1112,1113,1114,1118,1129,1143,1158,1175,1192,1204,1212,1214,1209,1199,1191,1185,1180,1176,1173,1170,1166,1163,1163,1165,1169,1176,1185,1193,1200,1207,1212,1213,1208,1198,1187,1178,1171,1164,1158,1150,1140,1129,1118,1115,1124,1128,1129,1126,1119,1111,1099,1092,1091,1091,1090,1090,1090,1091,1092,1094,1092,1091,1090,1090,1091,1091,1090,1088,1087,1087,1089,1093,1093,1089,1091,1093,1091,1084,1077,1074,1071,1067,1066,1065,1065,1065,1066,1064,1064,1064,1065,1064,1063,1062,1063,1066,1067,1068,1069],[1175,1177,1175,1176,1175,1177,1181,1194,1211,1217,1215,1204,1190,1180,1176,1172,1171,1172,1174,1178,1182,1185,1187,1188,1188,1190,1186,1179,1173,1167,1160,1151,1145,1147,1151,1153,1156,1161,1167,1173,1176,1172,1166,1160,1154,1149,1144,1143,1145,1144,1142,1141,1136,1128,1122,1119,1120,1128,1138,1147,1151,1150,1147,1146,1152,1163,1173,1178,1178,1177,1173,1163,1152,1143,1136,1131,1126,1124,1121,1118,1114,1113,1114,1115,1120,1130,1141,1155,1168,1181,1190,1194,1195,1194,1191,1188,1186,1184,1181,1177,1172,1169,1167,1165,1167,1174,1182,1192,1201,1211,1217,1217,1216,1213,1207,1197,1186,1178,1172,1164,1156,1146,1134,1120,1110,1113,1114,1111,1107,1101,1096,1092,1090,1090,1092,1091,1091,1092,1091,1090,1090,1091,1093,1094,1092,1093,1092,1089,1088,1086,1088,1096,1103,1102,1096,1094,1094,1091,1086,1079,1075,1072,1069,1068,1070,1072,1070,1069,1068,1069,1069,1068,1069,1069,1066,1062,1061,1062,1063,1063],[1176,1176,1174,1175,1174,1175,1176,1180,1187,1190,1189,1183,1177,1173,1171,1168,1166,1167,1170,1181,1184,1185,1184,1181,1181,1189,1184,1175,1168,1164,1158,1150,1144,1146,1150,1151,1154,1156,1159,1160,1159,1156,1152,1147,1143,1140,1137,1136,1137,1136,1135,1134,1126,1122,1127,1133,1142,1150,1157,1160,1159,1155,1155,1159,1167,1178,1190,1195,1192,1188,1185,1173,1158,1146,1141,1137,1131,1129,1127,1125,1122,1117,1114,1117,1127,1142,1157,1169,1181,1194,1203,1202,1196,1195,1196,1195,1195,1192,1189,1186,1182,1179,1175,1174,1174,1179,1188,1201,1214,1224,1228,1227,1225,1221,1215,1202,1185,1174,1164,1155,1147,1140,1131,1120,1109,1102,1100,1098,1096,1093,1092,1090,1090,1090,1092,1090,1090,1092,1091,1090,1091,1092,1095,1095,1094,1095,1092,1091,1090,1088,1089,1091,1093,1093,1091,1090,1088,1085,1082,1079,1076,1073,1070,1074,1078,1074,1072,1070,1069,1070,1068,1068,1067,1066,1065,1066,1064,1060,1060,1065],[1175,1176,1174,1172,1173,1173,1171,1173,1174,1174,1174,1171,1169,1169,1167,1166,1163,1164,1166,1174,1182,1178,1173,1169,1170,1174,1172,1166,1162,1158,1153,1147,1144,1146,1149,1150,1151,1150,1150,1149,1148,1147,1145,1141,1137,1135,1134,1135,1134,1132,1131,1127,1120,1131,1141,1147,1154,1161,1163,1162,1160,1160,1163,1172,1188,1198,1207,1210,1207,1204,1196,1179,1162,1151,1146,1142,1139,1139,1138,1136,1134,1127,1118,1119,1135,1154,1166,1177,1189,1199,1210,1209,1200,1202,1210,1214,1215,1216,1214,1210,1206,1202,1197,1192,1188,1195,1205,1219,1232,1242,1238,1227,1219,1212,1204,1190,1177,1169,1160,1151,1143,1136,1128,1119,1110,1102,1097,1094,1092,1091,1090,1090,1089,1089,1091,1090,1089,1091,1090,1090,1092,1092,1095,1096,1096,1096,1094,1091,1092,1092,1092,1093,1092,1092,1092,1090,1085,1081,1078,1077,1074,1072,1072,1074,1076,1073,1071,1069,1069,1069,1069,1072,1069,1066,1066,1066,1065,1061,1061,1072],[1175,1175,1173,1171,1170,1170,1168,1169,1168,1170,1169,1168,1168,1168,1167,1165,1163,1161,1160,1162,1165,1163,1163,1161,1161,1160,1159,1157,1156,1153,1148,1144,1143,1148,1151,1149,1147,1145,1144,1144,1142,1141,1139,1135,1132,1129,1132,1133,1130,1127,1129,1128,1120,1126,1142,1151,1161,1167,1167,1167,1168,1166,1165,1179,1197,1202,1206,1208,1209,1205,1193,1179,1166,1158,1153,1150,1149,1150,1151,1148,1141,1129,1119,1122,1136,1152,1165,1175,1187,1199,1212,1213,1208,1211,1217,1225,1232,1231,1229,1224,1219,1213,1207,1201,1197,1202,1211,1221,1227,1228,1222,1214,1205,1197,1188,1179,1170,1163,1157,1150,1141,1133,1126,1118,1110,1103,1098,1094,1091,1091,1090,1089,1089,1088,1089,1089,1089,1091,1092,1092,1093,1093,1091,1094,1095,1094,1092,1090,1092,1092,1093,1095,1098,1090,1089,1087,1084,1079,1076,1074,1073,1072,1072,1070,1071,1070,1069,1069,1067,1066,1068,1071,1066,1065,1065,1062,1060,1061,1066,1080],[1175,1175,1174,1172,1170,1168,1166,1166,1167,1167,1167,1168,1168,1170,1170,1165,1163,1161,1160,1159,1159,1158,1159,1158,1155,1152,1152,1154,1151,1148,1144,1141,1141,1147,1148,1144,1142,1140,1140,1140,1139,1137,1134,1131,1129,1127,1126,1126,1124,1124,1130,1128,1121,1129,1146,1162,1171,1173,1172,1171,1169,1168,1170,1179,1189,1192,1195,1198,1201,1200,1192,1178,1167,1161,1157,1155,1157,1162,1165,1161,1152,1136,1122,1123,1135,1148,1162,1178,1196,1210,1221,1220,1217,1217,1218,1220,1224,1222,1220,1217,1211,1205,1200,1196,1195,1197,1200,1203,1205,1204,1203,1199,1193,1186,1178,1170,1162,1155,1147,1140,1133,1127,1121,1115,1109,1103,1097,1094,1092,1091,1090,1089,1089,1088,1088,1088,1088,1090,1092,1092,1093,1094,1092,1095,1093,1093,1093,1092,1093,1092,1093,1094,1098,1091,1088,1088,1084,1080,1075,1073,1072,1072,1073,1071,1070,1070,1069,1068,1064,1064,1064,1065,1067,1066,1062,1063,1065,1067,1073,1083],[1174,1175,1176,1173,1171,1169,1167,1164,1164,1162,1164,1166,1167,1168,1167,1163,1160,1160,1158,1156,1156,1155,1156,1152,1148,1148,1148,1147,1144,1142,1140,1139,1139,1142,1144,1142,1139,1136,1136,1138,1137,1134,1131,1130,1128,1127,1126,1124,1122,1123,1123,1120,1131,1149,1165,1174,1177,1177,1176,1174,1174,1174,1179,1183,1183,1182,1183,1185,1192,1196,1190,1178,1169,1163,1159,1159,1166,1171,1171,1164,1154,1140,1127,1125,1136,1152,1169,1191,1211,1226,1231,1227,1225,1225,1225,1222,1217,1210,1205,1201,1197,1192,1187,1184,1182,1181,1181,1180,1180,1180,1179,1179,1176,1173,1166,1160,1152,1145,1138,1131,1126,1121,1116,1110,1105,1101,1096,1094,1092,1091,1090,1090,1089,1088,1088,1088,1088,1087,1088,1088,1089,1090,1091,1094,1092,1092,1090,1091,1092,1090,1089,1091,1091,1088,1086,1087,1086,1081,1075,1073,1073,1072,1071,1071,1070,1069,1068,1067,1065,1064,1064,1063,1065,1064,1062,1065,1069,1071,1074,1078],[1176,1177,1175,1174,1172,1169,1167,1164,1159,1158,1160,1163,1164,1165,1161,1159,1157,1155,1153,1154,1155,1153,1151,1148,1143,1142,1141,1141,1141,1139,1139,1138,1138,1140,1139,1137,1135,1132,1132,1134,1133,1132,1130,1131,1132,1135,1133,1127,1120,1117,1121,1134,1151,1166,1178,1182,1183,1180,1178,1180,1181,1187,1190,1187,1180,1177,1179,1183,1189,1187,1182,1175,1171,1166,1161,1160,1166,1170,1168,1161,1149,1136,1128,1132,1148,1166,1184,1201,1216,1228,1232,1230,1229,1225,1220,1214,1208,1199,1192,1186,1180,1173,1167,1162,1163,1161,1159,1157,1157,1157,1156,1156,1157,1156,1152,1147,1140,1133,1127,1122,1118,1115,1111,1106,1101,1098,1096,1093,1092,1091,1090,1090,1089,1089,1089,1089,1090,1088,1087,1087,1087,1088,1089,1088,1087,1088,1089,1089,1088,1086,1084,1085,1087,1086,1081,1079,1079,1077,1074,1073,1072,1069,1068,1068,1070,1073,1071,1068,1066,1066,1065,1065,1064,1064,1061,1065,1070,1072,1073,1074],[1178,1178,1177,1175,1173,1169,1167,1163,1157,1154,1155,1160,1163,1162,1158,1156,1156,1154,1151,1153,1152,1150,1149,1147,1144,1142,1140,1140,1140,1139,1139,1139,1140,1139,1135,1132,1129,1128,1129,1130,1131,1130,1131,1134,1138,1137,1132,1124,1118,1124,1136,1149,1163,1177,1184,1187,1188,1186,1186,1188,1193,1197,1193,1185,1178,1177,1183,1188,1187,1183,1178,1176,1174,1170,1165,1161,1160,1160,1155,1147,1138,1131,1130,1140,1160,1176,1192,1207,1222,1233,1234,1228,1222,1216,1209,1202,1195,1187,1180,1172,1166,1159,1150,1143,1140,1136,1133,1131,1131,1132,1133,1134,1135,1136,1135,1129,1124,1119,1115,1112,1109,1106,1104,1103,1099,1096,1094,1093,1092,1091,1091,1090,1090,1090,1090,1090,1093,1090,1089,1089,1091,1091,1089,1089,1087,1086,1087,1087,1084,1082,1081,1080,1082,1080,1075,1073,1071,1068,1067,1067,1068,1070,1071,1069,1072,1079,1072,1068,1067,1067,1066,1065,1063,1064,1060,1062,1069,1071,1069,1067],[1187,1187,1185,1183,1178,1173,1169,1163,1155,1151,1151,1155,1161,1160,1158,1155,1155,1154,1148,1148,1148,1148,1148,1146,1143,1143,1142,1142,1141,1139,1139,1140,1140,1136,1132,1129,1127,1125,1126,1127,1130,1134,1136,1132,1129,1125,1120,1120,1130,1141,1150,1161,1174,1186,1193,1194,1193,1193,1194,1197,1201,1200,1193,1183,1178,1182,1188,1189,1187,1184,1185,1187,1185,1178,1170,1163,1157,1152,1147,1141,1135,1132,1135,1147,1163,1180,1198,1215,1229,1234,1228,1219,1212,1206,1199,1190,1182,1176,1170,1163,1156,1149,1141,1137,1133,1128,1124,1120,1116,1114,1114,1115,1117,1119,1118,1114,1110,1105,1101,1100,1099,1099,1099,1098,1097,1097,1098,1095,1092,1091,1091,1092,1091,1092,1091,1091,1093,1091,1090,1090,1092,1092,1090,1089,1086,1086,1085,1086,1083,1082,1083,1081,1082,1081,1077,1076,1075,1071,1068,1070,1073,1072,1071,1069,1071,1074,1071,1069,1068,1069,1070,1067,1063,1063,1060,1062,1065,1066,1065,1064],[1206,1206,1204,1199,1192,1180,1174,1167,1157,1151,1150,1151,1155,1156,1155,1152,1150,1147,1145,1144,1144,1147,1147,1143,1141,1144,1147,1148,1146,1141,1137,1133,1133,1132,1129,1129,1131,1128,1125,1127,1135,1142,1137,1127,1119,1120,1127,1137,1145,1151,1158,1169,1182,1195,1201,1201,1200,1200,1201,1205,1205,1200,1191,1183,1180,1186,1190,1187,1186,1187,1197,1205,1202,1190,1177,1164,1156,1151,1147,1142,1137,1134,1140,1150,1163,1176,1194,1210,1222,1226,1222,1214,1211,1207,1200,1191,1182,1177,1173,1168,1163,1156,1151,1149,1148,1145,1139,1132,1126,1120,1115,1109,1107,1106,1105,1104,1102,1103,1105,1106,1108,1110,1111,1110,1110,1112,1110,1105,1100,1096,1094,1094,1093,1093,1092,1092,1092,1090,1091,1090,1091,1091,1091,1090,1086,1087,1086,1085,1083,1081,1081,1080,1081,1081,1078,1078,1085,1089,1085,1079,1075,1071,1071,1070,1070,1074,1075,1071,1068,1067,1065,1064,1063,1063,1062,1060,1065,1064,1063,1067],[1228,1227,1224,1217,1208,1195,1178,1168,1162,1153,1148,1147,1149,1150,1149,1147,1146,1145,1144,1143,1144,1145,1144,1142,1142,1146,1148,1147,1147,1142,1137,1131,1129,1128,1127,1127,1127,1126,1125,1130,1138,1136,1126,1121,1127,1134,1140,1147,1153,1159,1166,1177,1190,1202,1207,1206,1206,1203,1205,1209,1208,1201,1191,1183,1183,1186,1186,1182,1182,1189,1202,1210,1204,1192,1178,1167,1158,1151,1147,1143,1139,1137,1143,1148,1155,1167,1182,1199,1212,1219,1214,1209,1207,1205,1201,1195,1191,1190,1186,1180,1173,1166,1160,1159,1158,1153,1146,1139,1133,1127,1122,1117,1110,1105,1105,1107,1112,1120,1127,1131,1132,1132,1132,1135,1135,1131,1128,1124,1118,1111,1103,1098,1095,1094,1094,1094,1092,1091,1092,1092,1091,1092,1095,1091,1089,1087,1086,1085,1082,1080,1080,1079,1080,1080,1081,1091,1102,1103,1097,1087,1079,1072,1069,1070,1069,1073,1071,1069,1068,1067,1066,1065,1064,1063,1061,1057,1060,1064,1065,1074],[1252,1249,1243,1235,1224,1211,1191,1172,1165,1155,1149,1147,1146,1146,1145,1145,1144,1144,1143,1143,1144,1145,1144,1143,1144,1146,1145,1143,1143,1142,1140,1136,1132,1128,1127,1129,1126,1123,1123,1125,1125,1121,1123,1132,1140,1141,1144,1150,1158,1166,1176,1187,1199,1209,1211,1211,1210,1206,1206,1207,1207,1200,1191,1185,1184,1181,1178,1174,1173,1179,1188,1192,1188,1181,1174,1171,1164,1153,1149,1145,1140,1139,1144,1149,1157,1166,1178,1192,1205,1208,1204,1200,1202,1203,1201,1197,1195,1193,1187,1181,1174,1168,1162,1160,1157,1151,1144,1138,1133,1128,1124,1118,1110,1106,1113,1125,1136,1146,1153,1155,1152,1151,1153,1155,1154,1148,1140,1134,1126,1118,1110,1102,1098,1097,1097,1096,1094,1093,1093,1093,1092,1092,1094,1091,1088,1086,1085,1084,1081,1080,1080,1080,1082,1082,1085,1095,1103,1105,1099,1090,1084,1077,1070,1069,1066,1066,1068,1068,1068,1067,1066,1064,1062,1061,1061,1057,1059,1065,1069,1073],[1253,1249,1245,1240,1231,1216,1194,1176,1166,1160,1158,1155,1151,1148,1147,1146,1145,1145,1145,1146,1149,1150,1150,1148,1147,1146,1141,1138,1139,1140,1147,1152,1148,1141,1134,1131,1127,1124,1121,1118,1119,1131,1143,1144,1143,1144,1148,1157,1166,1175,1185,1195,1206,1212,1213,1211,1209,1205,1205,1207,1205,1197,1189,1184,1181,1177,1172,1168,1168,1169,1173,1175,1174,1171,1171,1173,1166,1152,1146,1143,1143,1147,1150,1156,1164,1171,1177,1183,1189,1193,1192,1190,1194,1199,1201,1198,1194,1189,1185,1179,1173,1167,1161,1158,1154,1148,1143,1137,1131,1126,1121,1115,1109,1112,1124,1140,1154,1168,1175,1178,1178,1176,1176,1174,1166,1156,1146,1138,1131,1123,1115,1107,1102,1100,1099,1096,1095,1094,1093,1093,1092,1092,1093,1090,1088,1086,1085,1085,1082,1080,1081,1081,1083,1083,1083,1090,1099,1102,1099,1093,1088,1083,1075,1068,1064,1065,1067,1066,1066,1066,1066,1063,1061,1059,1058,1056,1059,1066,1070,1072],[1226,1224,1221,1218,1214,1207,1194,1180,1169,1175,1181,1178,1171,1164,1157,1152,1152,1152,1154,1154,1155,1156,1155,1151,1148,1145,1139,1137,1138,1144,1157,1161,1156,1153,1145,1133,1129,1125,1120,1118,1129,1149,1152,1150,1147,1148,1155,1166,1177,1189,1201,1212,1220,1221,1219,1216,1211,1208,1209,1208,1201,1194,1189,1183,1178,1174,1171,1169,1166,1165,1164,1163,1164,1163,1162,1160,1154,1146,1144,1149,1155,1159,1160,1163,1171,1179,1185,1190,1190,1189,1186,1185,1187,1191,1194,1194,1190,1185,1180,1177,1173,1167,1162,1158,1153,1147,1141,1133,1124,1118,1115,1112,1111,1120,1134,1147,1159,1170,1183,1191,1191,1189,1185,1178,1169,1160,1152,1144,1136,1128,1120,1113,1108,1105,1101,1098,1096,1095,1095,1095,1093,1092,1094,1092,1088,1087,1086,1086,1084,1082,1082,1082,1082,1083,1083,1087,1096,1101,1099,1095,1090,1085,1078,1071,1066,1065,1066,1064,1064,1065,1065,1063,1062,1060,1057,1056,1062,1065,1068,1072],[1205,1204,1202,1200,1199,1197,1190,1179,1174,1186,1198,1197,1191,1184,1172,1165,1162,1162,1163,1164,1164,1165,1162,1156,1149,1143,1139,1137,1140,1149,1154,1154,1149,1142,1130,1125,1122,1120,1118,1130,1148,1156,1155,1153,1151,1152,1162,1174,1188,1201,1213,1223,1225,1223,1221,1219,1215,1212,1210,1206,1200,1194,1189,1184,1180,1177,1176,1174,1170,1167,1164,1162,1161,1158,1153,1149,1148,1149,1154,1161,1166,1167,1168,1173,1184,1195,1204,1209,1209,1203,1194,1190,1189,1190,1192,1194,1193,1190,1187,1183,1178,1172,1163,1156,1150,1143,1135,1127,1119,1115,1113,1113,1115,1125,1138,1151,1163,1176,1192,1204,1203,1198,1191,1183,1175,1166,1159,1151,1142,1134,1126,1119,1114,1110,1103,1099,1097,1096,1095,1095,1095,1093,1094,1093,1089,1087,1086,1086,1085,1083,1082,1082,1083,1083,1084,1088,1099,1103,1102,1096,1090,1085,1078,1071,1067,1065,1065,1063,1063,1064,1064,1063,1061,1060,1057,1058,1062,1064,1068,1071],[1194,1193,1192,1191,1189,1188,1185,1178,1173,1177,1179,1177,1177,1176,1174,1171,1169,1171,1174,1178,1181,1180,1173,1162,1150,1142,1138,1134,1132,1133,1135,1135,1130,1125,1129,1137,1134,1127,1127,1146,1159,1158,1155,1152,1150,1154,1166,1181,1196,1211,1224,1228,1228,1227,1225,1222,1217,1214,1209,1203,1198,1192,1188,1187,1185,1184,1185,1183,1180,1178,1177,1173,1168,1162,1156,1153,1156,1163,1172,1180,1185,1185,1183,1188,1200,1213,1221,1224,1222,1211,1202,1198,1196,1199,1203,1206,1204,1200,1194,1186,1179,1171,1163,1155,1149,1144,1138,1131,1124,1118,1115,1117,1122,1132,1143,1156,1169,1186,1206,1213,1207,1200,1194,1186,1178,1170,1162,1152,1143,1135,1127,1120,1113,1109,1104,1100,1098,1097,1096,1096,1095,1094,1095,1093,1089,1088,1087,1086,1085,1083,1083,1085,1087,1089,1088,1089,1097,1102,1102,1097,1090,1084,1078,1066,1063,1060,1062,1062,1062,1062,1062,1062,1061,1061,1058,1057,1060,1063,1066,1071],[1186,1185,1184,1183,1182,1181,1179,1176,1173,1169,1167,1163,1161,1163,1168,1174,1174,1179,1185,1191,1194,1190,1177,1161,1149,1142,1136,1131,1130,1130,1128,1125,1123,1130,1140,1146,1141,1131,1131,1147,1152,1151,1148,1145,1145,1153,1167,1183,1201,1221,1233,1235,1235,1233,1230,1226,1222,1217,1211,1204,1197,1191,1191,1195,1197,1198,1197,1192,1187,1187,1186,1181,1175,1169,1162,1160,1169,1185,1198,1208,1210,1206,1203,1209,1220,1232,1237,1237,1232,1220,1211,1205,1203,1209,1213,1213,1207,1200,1190,1182,1175,1167,1160,1154,1149,1144,1138,1132,1126,1119,1118,1123,1128,1134,1144,1156,1167,1186,1207,1213,1207,1199,1192,1185,1177,1168,1159,1151,1142,1134,1126,1118,1111,1106,1103,1101,1098,1097,1096,1097,1096,1094,1095,1094,1090,1088,1087,1088,1088,1085,1084,1087,1093,1098,1099,1097,1095,1096,1098,1096,1090,1084,1078,1068,1062,1058,1056,1058,1060,1061,1061,1060,1059,1059,1057,1055,1058,1059,1062,1065],[1177,1176,1176,1175,1176,1175,1174,1172,1168,1164,1160,1155,1152,1153,1159,1165,1175,1185,1192,1191,1183,1174,1163,1151,1144,1138,1132,1130,1131,1128,1123,1127,1136,1146,1149,1148,1142,1132,1127,1131,1135,1138,1138,1139,1142,1153,1166,1181,1198,1218,1232,1241,1243,1238,1234,1232,1229,1224,1217,1211,1203,1197,1197,1201,1201,1201,1196,1189,1185,1183,1181,1178,1175,1170,1166,1165,1181,1202,1223,1230,1227,1223,1222,1229,1239,1246,1248,1248,1240,1228,1216,1207,1205,1209,1209,1204,1197,1189,1181,1172,1164,1156,1152,1148,1145,1141,1136,1130,1124,1118,1121,1128,1133,1136,1146,1158,1167,1182,1194,1200,1199,1194,1187,1179,1172,1164,1155,1147,1139,1131,1124,1116,1109,1105,1103,1101,1098,1097,1097,1096,1096,1094,1095,1095,1091,1088,1088,1090,1090,1087,1086,1087,1093,1096,1097,1100,1100,1101,1098,1095,1091,1086,1080,1072,1065,1060,1057,1055,1056,1059,1059,1057,1056,1056,1055,1054,1057,1061,1064,1069],[1168,1167,1167,1167,1167,1167,1167,1166,1162,1159,1155,1150,1144,1143,1150,1157,1166,1176,1178,1172,1165,1157,1150,1144,1138,1131,1127,1126,1124,1121,1126,1137,1144,1152,1154,1151,1143,1134,1127,1129,1131,1130,1133,1136,1142,1151,1162,1173,1188,1203,1216,1229,1240,1243,1243,1242,1239,1233,1222,1212,1205,1199,1196,1193,1191,1189,1185,1181,1178,1176,1174,1173,1173,1169,1167,1169,1182,1203,1223,1229,1228,1228,1233,1242,1250,1253,1250,1245,1234,1222,1211,1203,1200,1201,1197,1192,1185,1179,1170,1162,1153,1146,1143,1141,1139,1136,1131,1126,1123,1119,1121,1128,1135,1141,1149,1160,1170,1176,1179,1181,1182,1179,1175,1171,1166,1159,1152,1145,1139,1130,1123,1115,1109,1105,1103,1101,1100,1098,1097,1096,1096,1094,1094,1094,1091,1089,1091,1094,1092,1088,1086,1085,1087,1088,1089,1091,1094,1097,1097,1095,1092,1087,1081,1075,1069,1063,1059,1055,1054,1055,1055,1055,1054,1055,1060,1064,1069,1072,1077,1081],[1160,1157,1157,1158,1157,1159,1159,1158,1157,1151,1146,1144,1140,1139,1144,1149,1154,1157,1157,1154,1150,1147,1144,1140,1132,1124,1122,1123,1125,1126,1128,1131,1134,1140,1146,1147,1143,1136,1130,1132,1134,1132,1132,1135,1141,1149,1158,1170,1184,1200,1217,1234,1250,1254,1255,1252,1245,1234,1221,1210,1204,1199,1194,1188,1184,1181,1178,1176,1173,1169,1166,1168,1170,1168,1168,1169,1177,1192,1206,1214,1221,1230,1242,1249,1249,1243,1235,1227,1217,1208,1201,1197,1194,1191,1187,1181,1175,1168,1161,1155,1147,1138,1137,1136,1133,1130,1128,1126,1124,1121,1124,1128,1135,1143,1152,1162,1170,1171,1168,1166,1167,1168,1167,1163,1161,1157,1152,1147,1142,1134,1126,1118,1111,1106,1104,1103,1100,1098,1097,1095,1095,1094,1093,1092,1091,1092,1095,1097,1094,1089,1085,1083,1083,1083,1085,1085,1086,1088,1091,1091,1090,1086,1081,1078,1072,1064,1059,1055,1055,1056,1057,1056,1057,1063,1071,1078,1083,1086,1093,1098],[1157,1154,1154,1153,1152,1156,1158,1158,1152,1146,1141,1138,1136,1138,1141,1145,1149,1149,1149,1147,1145,1143,1139,1131,1124,1121,1124,1126,1130,1130,1130,1130,1131,1132,1133,1135,1137,1136,1132,1130,1132,1135,1135,1137,1144,1153,1166,1181,1196,1214,1234,1251,1261,1261,1261,1255,1243,1229,1217,1207,1200,1195,1190,1185,1181,1178,1175,1174,1172,1166,1162,1162,1163,1164,1165,1167,1171,1179,1186,1195,1208,1224,1238,1240,1232,1230,1221,1215,1207,1199,1195,1190,1187,1183,1178,1173,1168,1162,1156,1150,1142,1134,1132,1131,1130,1132,1133,1131,1126,1124,1128,1134,1141,1150,1160,1169,1170,1164,1157,1154,1154,1154,1158,1164,1166,1163,1158,1153,1148,1139,1131,1123,1116,1110,1106,1104,1100,1100,1098,1097,1095,1093,1093,1092,1092,1093,1095,1097,1093,1088,1085,1084,1083,1081,1081,1081,1081,1084,1087,1087,1086,1085,1082,1077,1070,1066,1063,1058,1058,1059,1058,1059,1062,1072,1080,1087,1093,1099,1105,1109],[1156,1155,1153,1152,1153,1156,1161,1160,1152,1145,1141,1137,1135,1136,1139,1143,1146,1146,1145,1143,1141,1137,1128,1122,1125,1130,1132,1134,1137,1138,1139,1140,1139,1138,1138,1138,1141,1138,1133,1133,1139,1141,1140,1140,1147,1159,1174,1192,1208,1224,1248,1262,1266,1264,1256,1243,1230,1218,1210,1203,1196,1191,1186,1183,1180,1176,1174,1174,1171,1165,1161,1160,1161,1161,1163,1164,1165,1168,1172,1177,1190,1206,1214,1215,1213,1211,1206,1201,1194,1186,1183,1182,1178,1175,1172,1168,1164,1159,1153,1147,1140,1133,1130,1130,1133,1138,1136,1133,1128,1124,1131,1138,1147,1156,1164,1167,1161,1153,1146,1143,1145,1153,1167,1178,1178,1175,1169,1162,1155,1146,1137,1129,1120,1112,1107,1104,1102,1101,1099,1098,1096,1094,1093,1092,1093,1092,1092,1093,1090,1088,1085,1083,1083,1081,1078,1077,1077,1080,1084,1082,1081,1080,1079,1075,1072,1068,1065,1062,1061,1062,1059,1059,1065,1072,1083,1092,1101,1108,1112,1116]];var Ke=([n,t])=>[(n-262)/.738,(t-477)/.738],z5={1:[837,430],2:[843,451,12,9],3:[859,428,11,15],4:[883,406,19,9],5:[889,430,15,14],6:[880,437,5,7],7:[883,455,16,10],8:[865,474,20,9],9:[851,457,7,5],10:[915,402,10,10],11:[942,414,15,29],12:[946,373,25,8],13:[955,453,29,22],14:[959,486,29,22],15:[962,520,29,22],16:[919,505,27,14],17:[897,560,41,22],18:[903,604,32,53],19:[896,294,32,10],20:[338,113],21:[282,253,34,68],22:[236,299,22,34],23:[272,312,29,8],24:[354,271],25:[342,299],26:[328,331],27:[391,288],28:[379,312],29:[366,337],30:[414,302],31:[407,326],32:[279,344],33:[202,360,14,53],34:[235,392,23,23],35:[216,398],36:[211,429,23,20],37:[279,390,22,24],38:[311,391],39:[294,425,31,32],40:[331,394],41:[333,424,21,37],42:[212,476,23,21],43:[211,506,21,20],44:[192,533],45:[192,558],46:[193,580,20,12],47:[307,477],48:[330,510,10,5],49:[314,522],50:[272,527],51:[233,541],52:[230,567],53:[229,586],54:[168,673,37,46],55:[220,649,18,32],56:[221,687,18,31],57:[222,724],58:[254,653],59:[281,655,19,30],60:[307,669,20,20],61:[302,690],62:[277,694],63:[251,728],64:[365,659],65:[414,650,46,15],66:[172,737,33,56],67:[308,777],68:[417,799],69:[152,451],70:[150,590],71:[219,319.4],72:[137,706],73:[471,198],74:[457,174],75:[838,274],76:[918,278],77:[964,401],78:[1002,534],79:[935,568]},Y5=[["\u897F\u5927\u95E8\u4E2D\u8F74",6,133,451,152,451,157,451,160,441,169,441,174,451,193,451,224,451,246,451,254,451],["\u897F\u5927\u95E8\u4E2D\u8F74",6,157,451,160,461,169,461,174,451],["\u9F0E\u65B0\u6E56\u4E1C\u5E7F\u573A",11,293,452,329,452,351,452],["\u82B1\u71D5\u8DEF",12,323,87,305,130,273,193,240,254,205,312.5,180,362,151,398,141,409,134,421,133,436,133,451,133,470,138,537,137,590,134,636,124,706,116,766],["\u680B\u9752\u8DEF",10,87,451,133,451],["",6,108,590,137,590,150,590],["\u601D\u6768\u8DEF",12,245,67,323,87,373,99,402,113,434,135,461,152,489,164,530,175,583,183,605,189,626,201,641,217,658,245,671,269,687,281,709,286,735,281,778,269,810,264,839,265,916,270,944,274,982,285,1031,298,1070,309],["\u7530\u56ED\u8DEF",12,1074,189,1070,309,1065,400,1063,445,1066,524,1069,629],["\u5EB6\u660C\u8DEF",6.8,237,331,232,340,231,345.5,223,358,215,369,212,376,211,380,207,385,199,393,195,399,193,407,193,410,193,451,193,482,193,516,174,519,174,563,174,590,174,605],["\u82E5\u98DE\u8DEF",7,237,331,240,326,244,323.5,249,321.2,255,321.4,267,322.2,276,322.7,286,322.1,289,321.5,293,320,302,317,309,306,332,261,344,249,357,249,377,256,410,269,427,276,431,291,431,322,420,345,383,359,347,382],["\u9053\u771F\u8DEF",7,205,312.5,219,319.4,228,324,234.5,328.5,237,331,241,335.5,247,344,252,351,257,353,264,356.5,267,357,279,359,292,360.5,301,361.5,312,363,324,366,333,369,341,372,350,373,359,371,383,359],["\u5E7F\u5FD7\u8DEF",6.2,312,363,333,354,356,320,367,294,377,256,387,239,423,266,430,258,438,248],["\u5F71\u5C71\u8DEF",8,347,382,351,400,351,452,352,471,350,489,347,507,339,520,319,536,292,546,271,555,255,566,246,582,244,593,251,610,273,636,284,633],["\u9676\u6731\u8DEF",7,150,590,174,590,205,590,232,593,244,599,273,627,284,633,309,637,326,647,330,664,327,680,316,696,290,713,278,733,278,755,284,767],["\u5B50\u8D21\u8DEF",6.5,174,605,194,627,203,639,204,653,204,690,204,706,205,741,210,752,218,760,232,765,256,768,284,767],["\u4FEE\u8EAB\u8DEF",6.6,284,767,336,765,369,768,435,777,502,792,538,797,563,796,579,791,612,746,647,725,707,685,715,674,715,608,714,586,699,578,691,557,698,524,710,496,708,435,710,428],["\u9F50\u5BB6\u8DEF",6.2,309,637,340,640,357,646,369,644,391,636,416,632,445,632,450,636,449,646,439,661,438,666,446,673,459,677,474,676,511,665,588,658,633,652,664,634,693,615,715,608],["\u4FEE\u8EAB\u8DEF",6.4,715,608,743,590,778,573,779,537,786,493,792,438,794,405,795,383,791,356,781,339,763,330,759,326,733,329,691,347,650,354,640,350,630,328,623,319,620,303,611,295,544,269,517,244,511,243,488,260,463,263,445,262,430,258],["\u91CC\u4EC1\u8DEF",4.4,154,704,144,718,137,752,143,764,159,771,202,778,256,786,321,795,376,819,456,829,538,818,580,818,612,809],["",4,137,706,154,704,168,702,188,705,204,706],["",4,161,590,153,545,160,521,174,471,193,470],["",4,153,545,174,547],["",4,205,590,205,550,205,518,226,518,250,518,250,555],["",3.6,205,582,215,582,215,518],["",3.8,193,516,205,518],["",4,232,593,236,627,236,635,236,668,236,705,236,743,251,748,278,748],["",3.5,194,627,236,627],["",3.5,236,635,268,635,268,668,268,680,293,680,327,680],["",3.4,236,668,268,668],["",3.4,236,705,260,705,260,711,236,711],["",3.8,236,743,278,743],["",3.3,293,634.4,293,680],["",3.5,193,407,224,407,249,407,249,435,249,451],["",3.5,224,407,224,451,224,466,224,518],["",3.6,267,357,265,395,267,405,314,405,314,452],["",3.5,324,366,324,374,347,382],["",4,293,452,293,473,284,473,284,498,329,498,329,452],["",3.8,284,498,286,505,347,505],["",3.3,286,505,287,510,287,535,304,535,319,536],["",3.5,301,361.5,297,330,302,317,316,313,344,249],["",3.5,383,359,416,344,431,301],["",3.8,193,410,168,411,166,422,174,436,193,436],["",4,246,451,246,466,224,466],["",4,246,466,246,470],["",3.6,193,495,224,495],["",3.5,351,411,369,411],["",3.4,357,249,367,231,369,214,365,196],["",3.6,256,768,256,748],["",4,124,706,137,706],["",4,385,638,385,664,414,665,439,661],["",4,340,640,345,658,343,679,316,696],["",3.7,352,766.45,356,783,364,788,365,814],["",3.8,612,809,635,766,692,727,731,699,743,687,765,683,779,686,790,696,787,701,711,729],["",3.8,731,699,767,705,790,696],["",3.4,710,428,695,432,671,428,636,410,632,413,644,444,628,503,623,489,619,489,603,516,604,522,612,526],["\u6CB3\u6EE8\u8DEF",6,450,217,462,214,471,198,479,188,493,191,530,200,583,207,606,212,629,225,642,239,655,265,671,284,688,293,704,294,737,282,766,274,786,272,807,277,835,296],["\u6CB3\u6EE8\u6865",6.4,438,248,450,217],["",5,450,217,442,209],["",5.8,461,152,470,171,463,168,457,174,447,193,442,209],["",5.4,470,171,489,176,501,167],["",5.5,387,239,401,265.45],["\u5C1A\u793C\u8DEF",6.5,839,265,838,274,835,296,826,305],["\u4E07\u6C5F\u6865",6.6,826,305,807,334],["\u660E\u5FB7\u8DEF",8,916,270,918,278,921,318],["\u660E\u5FB7\u8DEF\u6865",8,921,318,923,342],["\u660E\u5FB7\u8DEF",8,923,342,925,358,928,386,929,399,932,433,936,468,940,501,944,544],["\u662D\u660E\u8DEF",7,761,319,767,316,776,317,792,325,807,334,823,350,843,352,869,355,890,359,895,364,904,391,906,408,905,430,900,448,891,469,888,500,895,520,903,532,919,541,944,544,956,546,972,544,1002,534,1028,524,1066,508],["\u6587\u745E\u8DEF",6.7,904,391,928,386],["",5.7,929,399,933,388,951,388,954,401,964,401,988,400,1065,405],["",4.5,925,358,951,357,959,360,974,401,967,427,962,431,932,433],["",5,974,401,997,530,990,538],["\u4E2D\u548C\u8DEF",6.7,790,696,791,705,799,708,819,705,839,699,851,692,860,675,865,671,884,665,897,656,908,645,947,616,951,610,946,596,936,576,935,568,940,553,944,544],["\u5D07\u4EC1\u8DEF",6.5,801,395,810,409,826,396,849,396,867,405,874,420,874,437,866,453,851,464,838,474,829,493,810,500],["\u81F3\u5584\u8DEF",6.4,790,696,794,673,806,648,813,621,811,597,806,565,804,538,810,500,818,485,827,461,817,441,810,409],["",5.7,801,395,798,383,797,351,782,338,763,330,761,319],["",4.3,902,437,908,436.25],["",4.3,927.4,433.575,932,433],["",4.3,891,469,896,471.33],["",4.3,931.2,469.28,936,468],["\u7EF4\u52CB\u6865",4.3,908,436.25,927.4,433.575],["\u9038\u7FA4\u6865",4.3,896,471.33,906,476,931.2,469.28],["",3.7,895,520,919,523,942,523],["",3.5,932,439,980,436],["",3.5,936,471,986,468],["",3.5,940,503,992,501],["",3.5,944,539,990,538],["",3.4,874,420,897,417,903,435,899,446,884,443,871,443],["",3.6,867,405,873,395,898,388,904,391],["",3.5,866,453,876,468,891,469],["",3.4,875,467,878,484,888,500],["",3.4,810,409,817,403,840,402,855,407],["",3.4,817,441,819,456,839,464,851,464],["",3.6,944,544,930,549,903,535,895,520],["",3.5,801,395,794.5,395],["",4.1,921,318,952,318,967,308,949,295,943,274]],Z5=[[257,377,262,377,265,404,271,420,273,441,287,445,291,455,285,465,281,488,232,488,232,469,250,469,258,456,256,439,252,430,256,410],[326,350,331,331,346,303,336,338,330,350],[220,520,225,519,224,570,218,574],[342,163,393,214,443,234,480,232,499,220,520,222,544,237,582,245,612,237,628,246,651,298,687,307,743,296,764,295,764,305,702,318,651,310,619,250,612,246,582,255,539,246,503,231,488,240,443,242,390,223,341,169],[916,405,921,405,922,423,928,450,925,464,930,483,900,487,899,477,905,461,912,443,915,426],[764,295,786,300,822,328,855,334,900,319,914,330,903,344,878,352,829,345,806,333,781,311,764,305]],zh=n=>Array.from({length:n.length/2},(t,e)=>[n[2*e],n[2*e+1]]);function Yh(n,t,e){for(let r of n){let[o,a,c,l]=z5[r.id];r.id===33&&(r.a=28*Math.PI/180),r.id===73&&(r.a=205*Math.PI/180),r.id===74&&(r.a=225*Math.PI/180),r.id===79&&(r.a=8*Math.PI/180),Object.assign(r,{x:(o-262)/.738,z:(a-477)/.738}),c&&(r.w=c/.738,r.d=l/.738)}let i=new Map,s=Y5.map(([r,o,...a])=>{let c=zh(a);for(let l of c)i.set(String(l),1+(i.get(String(l))||0));return{name:r,w:o,pts:c}});t.length=0;for(let{name:r,w:o,pts:a}of s){let c=[];for(let[l,h]of a.entries()){let u=a[l-1],d=a[l+1];if(!u||!d||i.get(String(h))>1||o<5||/中轴|桥/.test(r)||n.some(M=>M.type==="\u6821\u95E8"&&Math.hypot(M.x-Ke(h)[0],M.z-Ke(h)[1])<5)){c.push(h);continue}let f=M=>Math.hypot(M[0]-h[0],M[1]-h[1]),x=Math.min(8,f(u)*.39,f(d)*.39),v=(M,_,T)=>M.map((R,S)=>R+(_[S]-R)*T),m=v(h,u,x/f(u)),p=v(h,d,x/f(d));if(f(v(m,p,.5))<.5){c.push(h);continue}for(let M of[0,.33,.67,1])c.push(v(v(m,h,M),v(h,p,M),M))}t.push({name:r,w:o,pts:c.map(Ke)})}e.forEach((r,o)=>r.pts=zh(Z5[o]).map(Ke))}var U1=[],ie=[],ye=[];var bl=0,Rl=0;function D1(n,t,e,i,s,r,o="\u6559\u5B66",a=0,c="",l=5,h=""){U1.push({id:n,name:t,x:e+bl,z:i+Rl,w:s,d:r,type:o,a,shape:c,floors:l,note:h})}function ls(n,...t){ye.push({name:n,pts:Q5(t)})}function Q5(n){return Array.from({length:n.length/2},(t,e)=>[n[e*2]+bl,n[e*2+1]+Rl])}function Ht(n,t,e,i,s,r,o=0,a="H"){D1(n,t,e,i,s,r,"\u5BBF\u820D",o,a,6)}function Bs(n,t,e,i,s,r,o,a){D1(n,t,e,i,s,r,"\u98DF\u5802",o,"",3,"\u7B2C"+a+"\u98DF\u5802")}function hs(n,t,e,i,s,r,o=0,a="track"){D1(n,t,e,i,s,r,"\u8FD0\u52A8",o,a,1)}function Oe(n,t,e,i,s){D1(n,t,e,i,16,4,"\u6821\u95E8",s,"gate",1)}hs(21,"\u5317\u533A\u4F53\u80B2\u573A",540,91,89,180,27);Ht(22,"\u4E39\u6842\u82D1\u4E09\u680B",428,209,54,103,26,"E");Ht(23,"\u4E39\u6842\u82D1\u56DB\u680B",564,287,75,20,0,"");Bs(24,"\u5170\u9999\u56ED",755,169,55,41,26,"\u56DB");Ht(25,"\u4E39\u6842\u82D1\u4E8C\u680B",711,246,49,106,26,"E");Ht(26,"\u4E39\u6842\u82D1\u4E00\u680B",666,334,49,64,26);Ht(27,"\u7389\u5170\u82D1\u4E00\u680B",876,206,65,66,27);Ht(28,"\u7389\u5170\u82D1\u4E09\u680B",833,281,65,62,27);Ht(29,"\u7389\u5170\u82D1\u4E94\u680B",784,370,63,104,27,"E");Ht(30,"\u7389\u5170\u82D1\u4E8C\u680B",934,253,48,20,27,"");Ht(31,"\u7389\u5170\u82D1\u56DB\u680B",899,331,52,91,27,"E");Bs(32,"\u6842\u9999\u56ED",517,397,55,52,0,"\u4E09");hs(33,"\u7BEE\u7403\u573A",268,526,37,135,29,"court");D1(34,"\u535A\u5B66\u697C",394,530,62,68,"\u6559\u5B66",0,"C",5,"\u56FD\u9645\u5B66\u9662");D1(35,"\u6863\u6848\u9986",335,539,22,48,"\u573A\u9986");D1(36,"\u6B63\u5FB7\u697C",317,638,64,59,"\u6559\u5B66",0,"C",5,"\u516C\u5171\u7BA1\u7406\u5B66\u9662");D1(37,"\u9038\u592B\u827A\u672F\u697C",527,518,62,74,"\u6559\u5B66",0,"T",5,"\u827A\u672F\u5B66\u9662");D1(38,"\u52B1\u5B66\u697C",607,532,49,63,"\u6559\u5B66",0,"H",5,"\u5916\u56FD\u8BED\u5B66\u9662");D1(39,"\u5B66\u751F\u6D3B\u52A8\u4E2D\u5FC3",556,625,88,99,"\u573A\u9986",0,"hall",4);D1(40,"\u4E50\u5B66\u697C",674,539,35,33);D1(41,"\u6587\u5FB7\u697C",681,620,64,101,"\u6559\u5B66",0,"E",5,"\u9A6C\u514B\u601D\u4E3B\u4E49\u5B66\u9662\u3001\u6587\u5B66\u9662\u3001\u6CD5\u5B66\u9662");D1(42,"\u5D07\u5FB7\u697C",316,782,70,60,"\u6559\u5B66",0,"C",5,"\u5DE5\u5546\u7BA1\u7406\u5B66\u9662");D1(43,"\u660E\u5FB7\u697C",317,919,58,67,"\u6559\u5B66",0,"C",5,"\u5927\u6570\u636E\u5E94\u7528\u4E0E\u7ECF\u6D4E\u5B66\u9662");D1(44,"\u7B03\u884C\u697CA",244,1005,47,71,"\u6559\u5B66",0,"H");D1(45,"\u7B03\u884C\u697CB",244,1086,47,72,"\u6559\u5B66",0,"H");D1(46,"\u4FEE\u5FB7\u697C",266,1193,95,49,"\u6559\u5B66",0,"T",5,"\u5927\u6570\u636E\u7EDF\u8BA1\u5B66\u9662");D1(47,"\u56FE\u4E66\u9986",616,781,87,88,"\u573A\u9986",0,"library",9,"\u897F\u533A\u56FE\u4E66\u9986\u4E8E 2013 \u5E74 9 \u6708\u6295\u5165\u4F7F\u7528\uFF0C\u66FE\u83B7\u4E2D\u56FD\u5EFA\u7B51\u5DE5\u7A0B\u9C81\u73ED\u5956\u3002");D1(48,"\u529B\u884C\u697C",698,858,42,17);D1(49,"\u7ACB\u5FB7\u697C",621,920,80,51,"\u6559\u5B66",0,"Z");D1(50,"\u8FDB\u5FB7\u697C",517,951,55,64,"\u6559\u5B66",0,"C");D1(51,"\u52E4\u5B66\u697C",393,989,74,68,"\u6559\u5B66",0,"H");D1(52,"\u5FD7\u5B66\u697C",367,1073,66,66,"\u6559\u5B66",0,"C",5,"\u6570\u5B66\u4E0E\u7EDF\u8BA1\u5B66\u9662\u3001\u4FE1\u606F\u5B66\u9662");D1(53,"\u8FDB\u5B66\u697C",382,1135,36,16);hs(54,"\u4F53\u80B2\u9986",178,1395,107,133,0,"arena");Ht(55,"\u7FE0\u7AF9\u82D1\u4E09\u680B",334,1335,50,107,0,"E");Ht(56,"\u7FE0\u7AF9\u82D1\u4E8C\u680B",334,1461,50,107,0,"E");Ht(57,"\u7FE0\u7AF9\u82D1\u4E00\u680B",334,1569,50,62);Bs(58,"\u7AF9\u9999\u56ED",443,1323,68,61,0,"\u4E8C");Ht(59,"\u6A31\u82B1\u82D1\u4E00\u680B",528,1354,63,99,0,"E");Ht(60,"\u6A31\u82B1\u82D1\u4E8C\u680B",606,1375,62,58);Ht(61,"\u6A31\u82B1\u82D1\u56DB\u680B",577,1438,53,20,0,"");Ht(62,"\u6A31\u82B1\u82D1\u4E09\u680B",498,1468,49,61);Bs(63,"\u6A31\u9999\u56ED",424,1587,63,57,0,"\u4E00");D1(64,"\u533B\u4FDD\u4E2D\u5FC3",775,1391,55,30,"\u573A\u9986",5,"",2);D1(65,"\u6566\u884C\u697C",911,1394,153,52,"\u6559\u5B66",0,"H");hs(66,"\u5357\u533A\u4F53\u80B2\u573A",165,1586,121,180);D1(67,"\u6D77\u68E0\u82D1",580,1712,168,40,"\u751F\u6D3B",-4,"group",5);D1(68,"\u535A\u96C5\u82D1",813,1758,214,74,"\u751F\u6D3B",10,"group",5);D1(20,"\u601D\u96C5\u6587\u69AD",668,-209,94,30,"\u573A\u9986",-10,"",3);Oe(69,"\u897F\u5927\u95E8",145,708,90);Oe(70,"\u897F\u95E8",91,1142,90);Oe(71,"\u897F\u5317\u95E8",267,391,116);Oe(72,"\u897F\u5357\u95E8",52,1454,90);Oe(73,"\u5317\u4E00\u95E8",1032,-104,200);Oe(74,"\u5317\u4E8C\u95E8",924,-156,202);ls("\u9F0E\u65B0\u6E56",443,521,464,515,479,541,495,593,500,670,509,685,544,698,550,720,526,760,527,804,518,821,464,812,399,819,379,811,377,764,414,763,446,744,458,727,460,676,447,610,448,556);ls("",560,426,623,428,665,423,706,349,730,311,717,353,697,411,674,447,624,438,564,433);ls("",306,966,317,967,310,1031,321,1083,299,1096,295,1062);ls("\u601D\u96C5\u6CB3",603,-101,651,-80,676,-43,729,-52,817,-6,928,39,974,34,1010,-5,1048,-15,1111,12,1141,95,1199,141,1255,137,1390,211,1458,241,1551,210,1621,173,1719,172,1719,213,1608,192,1467,257,1374,228,1244,153,1198,158,1123,104,1099,24,1046,2,982,51,925,55,793,-1,731,-37,670,-25,638,-68,595,-90);bl=1900;Rl=-28;D1(1,"\u6587\u534E\u697C",192,686,119,118,"\u6559\u5B66",0,"arc",6,"\u6587\u534E\u5E7F\u573A");D1(2,"\u6587\u9526\u56FE\u4E66\u5BA4",230,785,60,42,"\u573A\u9986",-26,"",4);D1(3,"\u6587\u96C6\u56FE\u4E66\u5BA4",298,716,41,57,"\u573A\u9986",19,"",4);D1(4,"\u6587\u6C47\u697C",394,600,64,31,"\u6559\u5B66",-27,"",5,"\u897F\u5BC6\u6B47\u6839\u5B66\u9662");D1(5,"\u6587\u6E0A\u697C",412,700,74,44,"\u6559\u5B66",0,"H",6,"\u4F1A\u8BA1\u5B66\u9662");D1(6,"\u6587\u601D\u9636\u6559",364,734,22,30,"\u6559\u5B66",23,"",3);D1(7,"\u6587\u6F9C\u697C",395,790,74,40,"\u6559\u5B66",27,"H",5,"\u7ECF\u6D4E\u5B66\u9662");D1(8,"\u6587\u6EAF\u697C",320,866,76,34,"\u6559\u5B66",47,"H",6,"\u7BA1\u7406\u79D1\u5B66\u4E0E\u5DE5\u7A0B\u5B66\u9662");D1(9,"\u6587\u96C5\u9636\u6559",266,862,36,23,"\u6559\u5B66",-39,"",3);D1(10,"\u6587\u6D25\u62A5\u544A\u5385",511,571,49,43,"\u573A\u9986",-7,"",3);D1(11,"\u6587\u6B63\u697C",653,658,64,123,"\u6559\u5B66",-3,"H",6);Ht(12,"\u6587\u5FC3\u82D1\u4E00\u680B",635,491,112,21,-4,"");Ht(13,"\u6587\u5FC3\u82D1\u4E8C\u680B",672,807,114,82,-5);Ht(14,"\u6587\u5FC3\u82D1\u4E09\u680B",686,952,114,82,-5);Ht(15,"\u6587\u5FC3\u82D1\u56DB\u680B",699,1078,114,82,-5);Bs(16,"\u6C81\u9999\u56ED",503,973,82,40,-3,"\u4E94");hs(17,"\u4E1C\u533A\u8FD0\u52A8\u573A",466,1207,181,117,-14,"court");hs(18,"\u4E1C\u533A\u4F53\u80B2\u573A",506,1389,132,220,-14);D1(19,"\u601D\u96C5\u6587\u8F69",432,134,115,37,"\u573A\u9986",34,"",4);Oe(75,"\u5317\u95E8",194,48,180);Oe(76,"\u5317\u5927\u95E8",546,338,175);Oe(77,"\u4E1C\u95E8",714,508,-95);Oe(78,"\u4E1C\u5357\u95E8",810,1131,-102);Oe(79,"\u5357\u95E8",635,1218,-20);ls("\u6587\u6D25\u6E56",489,611,516,600,544,598,534,662,555,762,542,814,545,874,564,919,450,942,433,920,449,894,481,857,507,773,508,697);ls("\u601D\u96C5\u6CB3",-174,91,-80,136,12,175,134,265,268,289,374,257,436,251,483,298,645,297,844,353,842,375,641,317,474,317,395,397,321,353,157,326,66,288,-82,179,-174,123);U1.sort((n,t)=>n.id-t.id);var js=.47,tn=n=>(n-470)*js,De=n=>(n-780)*js;for(let n of U1)n.zone=n.id===19||n.id===20||n.id===21||n.id===73||n.id===74?"\u5317\u533A":n.id>=66&&n.id<=68?"\u5357\u533A":n.id<=18||n.id>=75?"\u4E1C\u533A":"\u897F\u533A",n.x=tn(n.x),n.z=De(n.z),n.w*=js,n.d*=js,n.a*=Math.PI/180;for(let n of[...ye,...ie])n.pts=n.pts.map(([t,e])=>[tn(t),De(e)]),n.w&&(n.w*=js);Yh(U1,ie,ye);o0(U1,ie);var Ot=(n,t,e)=>n+(t-n)*e,Xe=(n,t,e)=>Math.max(t,Math.min(n,e)),gt=(n,t,e)=>{let i=Xe((e-n)/(t-n),0,1);return i*i*(3-2*i)};function j5(n,t){let e=Xe(49+n*.0791,0,178.99),i=Xe(73.6+t*.0714,0,148.99),s=e|0,r=i|0;return Ot(Ot(Qs[r][s],Qs[r][s+1],e-s),Ot(Qs[r+1][s],Qs[r+1][s+1],e-s),i-r)}var Et=U1[0],mi=512,gi=400,pt=4,xi=-448,yi=-800,ct=mi+1,T1=new Float32Array(ct*(gi+1));function Zh(n,t){let e=(j5(n,t)-1133)*.392,i=gt(78,236,n)*(1-gt(571,756,n))*gt(-411,-258,t)*(1-gt(275,456,t)),s=Math.max(i,gt(490,660,Math.abs(t)),gt(665,880,Math.abs(n-442))),r=gt(-226,-375,t),o=1.9-3.25*gt(807,856,n)-2.2*gt(861,891,n),a=1.75*gt(132,317,t)+2.4*gt(-135,-274,t),c=Ot(a,o,gt(368,719,n)),l=Ot(c,-6-5.2*gt(76,706,n),r),h=Ot(l,e,s);if(Math.abs(n-Et.x)>155||Math.abs(t-Et.z)>155)return h;let[u,d]=jn(n-Et.x,t-Et.z),f=Ot(Ot(Qn,on,gt(6,43,d)),Zn,gt(46,83,d)),x=(1-gt(26,77,Math.abs(u)))*gt(-96,-43,d)*(1-gt(86,106,d));return Ot(h,f,x)}for(let n=0;n<=gi;n++)for(let t=0;t<=mi;t++)T1[t+n*ct]=Zh(xi+t*pt,yi+n*pt);function fs(n,t,e,i,s){for(let r=Math.max(0,Math.floor((t-i-yi)/pt));r<=Math.min(gi,(t+i-yi)/pt);r++)for(let o=Math.max(0,Math.floor((n-e-xi)/pt));o<=Math.min(mi,(n+e-xi)/pt);o++)s(o+r*ct,xi+o*pt,yi+r*pt)}var Ks=[];for(let n of ie)for(let t=1;t<n.pts.length;t++){let[e,i]=n.pts[t-1],[s,r]=n.pts[t],o=s-e,a=r-i,c=Math.hypot(o,a);c<.1||Ks.push({x:e,z:i,dx:o,dz:a,L:c,w:n.w,bridge:n.name.endsWith("\u6865")})}function tr(n,t){let{x:e,z:i,dx:s,dz:r,L:o,w:a}=n,c=a/2+17;fs(e+s/2,i+r/2,Math.abs(s)/2+c,Math.abs(r)/2+c,(l,h,u)=>{let d=Xe(((h-e)*s+(u-i)*r)/(o*o),0,1),f=Math.hypot(h-e-s*d,u-i-r*d);f<c&&t(l,d,f)})}function wt(n,t){if(Math.abs(n-Et.x)<90&&Math.abs(t-Et.z)<90){let[e,i]=jn(n-Et.x,t-Et.z);if(r0(e,i))return Qn;if(Math.abs(e)<=7.1&&i>=12&&i<=83)return vs(i)}return Al(n,t)}function Al(n,t){let e=Xe((n-xi)/pt,0,mi-.001),i=Xe((t-yi)/pt,0,gi-.001),s=Math.floor(e)+Math.floor(i)*ct;return e%=1,i%=1,e+i<=1?T1[s]*(1-e-i)+T1[s+1]*e+T1[s+ct]*i:T1[s+ct+1]*(e+i-1)+T1[s+1]*(1-i)+T1[s+ct]*(1-e)}for(let n=0;n<3;n++)for(let t of Ks){let{x:e,z:i,dx:s,dz:r,L:o,w:a}=t,c=Al(e,i),l=Al(e+s,i+r);tr(t,(h,u,d)=>{T1[h]=Ot(T1[h],Ot(c,l,u),.86*(1-gt(a/2+1,a/2+16,d)))})}var At=new Uint8Array(T1.length),ds=new Uint8Array(T1.length);for(let n of Ks)tr(n,(t,e,i)=>{i<n.w/2+6&&(ds[t]=1)});for(let n of U1){let t=n.type==="\u6821\u95E8"?4:6,e=Math.cos(n.a),i=Math.sin(n.a);n.base=Zh(n.x,n.z),[39,47,69].includes(n.id)&&(n.base=0),n.id<=18&&(n.base=[1,2,3,8,9].includes(n.id)?-.45:-2.4),(n.id>=21&&n.id<=32||n.id===71)&&(n.base=-1.42),n.id===19&&(n.base=-3.8),n.id===74&&(n.base=-3.1),n.terrace!=null&&(n.base=n.terrace),n.id>=33&&n.id<=53&&(n.base=0),n.id>=54&&n.id<=65&&(n.base=1.65),[75,76].includes(n.id)&&(n.base=-3.8),[77,78,79].includes(n.id)&&(n.base=-2.4);let s=(n.w+n.d)/2+22;fs(n.x,n.z,s,s,(r,o,a)=>{let c=o-n.x,l=a-n.z,h=Math.max(Math.abs(c*e+l*i)-n.w/2,Math.abs(l*e-c*i+(n.id===1?9:0))-n.d/2-(n.id===1?9:0));h<4.8?(At[r]=1,T1[r]=n.base):At[r]||(T1[r]=Ot(T1[r],n.base,1-gt(t,t+12,h)))})}for(let[n,t]of ye.entries()){t.base=[0,0,0,-3.1,-2.4,-3.8][n];for(let e=0;e<t.pts.length;e++){let[i,s]=t.pts[e],[r,o]=t.pts[(e+1)%t.pts.length];tr({x:i,z:s,dx:r-i,dz:o-s,L:Math.hypot(r-i,o-s),w:6},(a,c,l)=>{l<3.3&&!At[a]?(T1[a]=t.base,At[a]=1):At[a]||(T1[a]=Ot(T1[a],t.base,1-gt(5,18,l)))})}}for(let n of Ks.filter(t=>t.bridge)){let t=n.x>810?-2.4:n.x>480?-3.8:-3.1;tr(n,(e,i,s)=>{s<5&&!At[e]?(At[e]=1,T1[e]=t):At[e]||(T1[e]=Ot(T1[e],t,1-gt(6,18,s)))})}function B5(){fs(Et.x,Et.z,90,90,(n,t,e)=>{let[i,s]=jn(t-Et.x,e-Et.z);if(Math.abs(i)>11||s<13||s>88)return;let r=vs(s),a=s>40&&s<57||s>82?r:Math.min(T1[n],r-1.18);At[n]||(T1[n]=Ot(T1[n],a,1-gt(8,11,Math.abs(i))),Math.abs(i)<8&&(At[n]=1))})}B5();var Mi=new Float32Array(T1.length),vi=new Float32Array(T1.length);for(let n=0;n<T1.length;n++)Mi[n]=At[n]?T1[n]:-120,vi[n]=At[n]?T1[n]:120;function us(n,t,e){if(At[n])return;let i=e*(ds[n]&&ds[t]?.34:1.63);Mi[n]=Math.max(Mi[n],Mi[t]-i),vi[n]=Math.min(vi[n],vi[t]+i)}for(let n=0;n<4;n++){for(let t=ct+1;t<T1.length-ct;t++)us(t,t-1,1),us(t,t-ct,1),us(t,t-ct-1,1.414);for(let t=T1.length-ct-2;t>ct;t--)us(t,t+1,1),us(t,t+ct,1),us(t,t+ct+1,1.414)}for(let n=0;n<T1.length;n++)At[n]||(T1[n]=Mi[n]>vi[n]?(Mi[n]+vi[n])/2:Xe(T1[n],Mi[n],vi[n]));var Qh=[];for(let n=ct+1;n<T1.length-ct-1;n++)ds[n]&&Qh.push(n);for(let n=0;n<145;n++){for(let t of Qh)for(let e of[1,ct]){let i=t+e;if(!ds[i]||At[t]&&At[i])continue;let s=T1[t]-T1[i],r=s-Xe(s,-.394,.394);At[t]||(T1[t]-=r*(At[i]?1:.5)),At[i]||(T1[i]+=r*(At[t]?1:.5))}if(n%8===0&&n<48)for(let t=ct+1;t<T1.length-ct-1;t++)At[t]||(T1[t]=Ot(T1[t],(T1[t-1]+T1[t+1]+T1[t-ct]+T1[t+ct])/4,ds[t]?.12:.49))}var _i=new Uint8Array(T1.length);fs(Et.x,Et.z,117,117,(n,t,e)=>{let[i,s]=jn(t-Et.x,e-Et.z);Math.abs(i)<10&&s>38&&s<57&&(_i[n]=1,T1[n]=on),Math.abs(i)<19&&s>=80&&s<93&&(_i[n]=1,T1[n]=Zn),s>=10&&s<40&&Math.abs(i)<8&&(T1[n]=Math.min(T1[n],vs(s)-1)),s>=58&&s<=80&&Math.abs(i)<8&&(T1[n]=Math.min(T1[n],vs(s)-1))});for(let n of U1.slice(0,10))fs(n.x,n.z,42,42,(t,e,i)=>{let s=e-n.x,r=i-n.z,o=Math.cos(n.a),a=Math.sin(n.a),c=Math.max(Math.abs(s*o+r*a)-n.w/2,Math.abs(r*o-s*a+(n.id===1?9:0))-n.d/2-(n.id===1?9:0));c<4.85&&(T1[t]=n.base),c<1.8&&(_i[t]=1)});for(let n of Ks.filter(t=>t.bridge))tr(n,(t,e,i)=>{i<5&&(_i[t]=1)});function jh(n,t){let e=(n-xi)/pt,i=(t-yi)/pt,s=Math.floor(e)+Math.floor(i)*ct,r=e%1,o=i%1;return r+o<1?[[s,1-r-o],[s+1,r],[s+ct,o]]:[[s+ct+1,r+o-1],[s+1,1-o],[s+ct,1-r]]}for(let n of U1.slice(0,10)){let t=Math.cos(n.a),e=Math.sin(n.a);for(let i=-24;i<=24;i++)for(let s=-24;s<=24;s++)if(Math.abs(i)===24||Math.abs(s)===24){let r=i*n.w/48,o=s*n.d/48;for(let[a,c]of jh(n.x+r*t-o*e,n.z+r*e+o*t))c>.035&&(_i[a]=1,T1[a]=n.base)}}var Bh=[];function J5(n,t){let e=n.reduce((i,[s,r])=>i+(_i[s]?0:r*r),0);e>1e-5&&Bh.push({co:n,den:Math.max(.025,e),max:t})}for(let n of ie)if(!n.name.endsWith("\u6865")&&n.name!=="\u6587\u534E\u5927\u53F0\u9636")for(let t=1;t<n.pts.length;t++){let[e,i]=n.pts[t-1],[s,r]=n.pts[t],o=s-e,a=r-i,c=Math.hypot(o,a);if(Math.hypot(e-Et.x,i-Et.z)>130&&Math.hypot(s-Et.x,r-Et.z)>130)continue;let l=Math.ceil(c/.85);{let h;for(let u=0;u<=l;u++){let d=jh(e+o*u/l,i+a*u/l);if(h){let f=new Map(d);for(let[x,v]of h)f.set(x,(f.get(x)||0)-v);J5([...f],(n.w>5?.115:.22)*c/l)}h=d}}}for(let n=0;n<190;n++)for(let{co:t,den:e,max:i}of Bh){let s=0;for(let[o,a]of t)s+=a*T1[o];if(Math.abs(s)<=i)continue;let r=(s-Xe(s,-i,i))/e;for(let[o,a]of t)_i[o]||(T1[o]-=r*a)}var Js=U1[68];fs(Js.x,Js.z,69,61,(n,t,e)=>{let i=Math.max(Js.x-t-41,t-Js.x-56,Math.abs(e-Js.z)-46);T1[n]*=gt(0,12,i)});function Jh(n){let t=new be(mi*pt,gi*pt,mi,gi);t.rotateX(-Math.PI/2),t.translate(xi+mi*pt/2,0,yi+gi*pt/2);let e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i)-455,r=e.getZ(i),o=(a,c)=>a+Math.sign(a)*Math.max(0,Math.abs(a)-c)**2*.073;e.setXYZ(i,455+o(s,759),T1[i]-.032,o(r,585))}return t.computeVertexNormals(),new nt(t,n)}function Kh(){let n=document.createElement("canvas");n.width=4096,n.height=3072;let t=n.getContext("2d");t.fillStyle="black",t.fillRect(0,0,n.width,n.height),t.scale(2.56,2.56),t.translate(286,576),t.lineCap=t.lineJoin="round";let e=ie.filter(o=>!o.name.endsWith("\u6865")),i=e.filter(o=>o.w>5&&!/广场|中轴/.test(o.name));function s(o,a,c){t.beginPath();for(let l of o)t.lineTo(...l);t.lineWidth=c,t.strokeStyle=a,t.stroke()}for(let[o,a]of[[41,58],[82,90]]){let c=[o,a].map(l=>{let[h,u]=an(0,l);return[Et.x+h,Et.z+u]});s(c,"#00ff00",14)}for(let o of e)s(o.pts,"#00ff00",o.w+(i.includes(o)?3.6:0));for(let o of i)s(o.pts,"#ff003d",o.w+.72);for(let o of i)s(o.pts,"#ff0000",o.w);for(let o of ye){t.beginPath();for(let a of o.pts)t.lineTo(...a);t.closePath(),t.fillStyle="#0000ff",t.fill()}let r=new ne(n);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=me,r}function tu(){let n=document.createElement("canvas");n.width=1536,n.height=1152;let t=n.getContext("2d"),e=t.createImageData(n.width,n.height);for(let i=0;i<n.height;i++)for(let s=0;s<n.width;s++){let r=s-275,o=i-566,a=wt(r,o),c=4*(i*n.width+s),l=Xe((wt(r+3,o+3)-wt(r-3,o-3))*6,-40,28),h=Xe((a+12)/78,0,1),u=l-(a>5&&a%8<.46?15:0);e.data[c]=220-113*h+u,e.data[c+1]=235-74*h+u,e.data[c+2]=209-89*h+u,e.data[c+3]=255}return t.putImageData(e,0,0),n}function eu(){let n=ie.filter(l=>l.w>5&&!/广场|中轴|桥/.test(l.name)),t=new Map;for(let l of n)for(let[h,u]of l.pts.entries()){let d=u.join(),f=t.get(d)||{p:u,arms:0,w:0};f.arms+=h&&h<l.pts.length-1?2:1,f.w=Math.max(f.w,l.w),t.set(d,f)}let e=[],i=[];function s(l,h,u,d,f,x,v=!1){let m=v?[.93,.59,.085]:[.87,.86,.79],p=(I,A)=>[l+u*I-d*A,h+d*I+u*A],M=[p(0,-x/2),p(f,-x/2),p(f,x/2),p(0,x/2)],_=(I,A,$,g)=>{let y=[];for(let F=0;F<I.length;F++){let H=I[F],w=I[(F+1)%I.length],N=H[0]*A+H[1]*$+g,P=w[0]*A+w[1]*$+g;N>=0&&y.push(H),N*P<0&&y.push([Ot(H[0],w[0],N/(N-P)),Ot(H[1],w[1],N/(N-P))])}return y},T=I=>M.map(A=>A[I]),R=T(0),S=T(1);for(let I=Math.floor(Math.min(...R)/pt)*pt;I<Math.max(...R);I+=pt)for(let A=Math.floor(Math.min(...S)/pt)*pt;A<Math.max(...S);A+=pt){let $=_(_(_(_(M,1,0,-I),-1,0,I+pt),0,1,-A),0,-1,A+pt);for(let g of[-1,1]){let y=_($,g,g,-g*(I+A+pt));for(let F=2;F<y.length;F++)for(let[H,w]of[y[0],y[F-1],y[F]])e.push(H,wt(H,w)-.024,w),i.push(...m)}}}let r=[[133,451,0,12],[137,590,0,12],[193,451,0,6.8],[174,590,0,6.8],[351,452,0,8],[944,544,-.09,8],[928,386,-.1,8],[267,357,1.74,7],[309,637,1.68,7]],o=[...t.values()].filter(l=>l.arms>=3);for(let[l,h,u,d]of r){let f=(l-262)/.738,x=(h-477)/.738,v=Math.cos(u),m=Math.sin(u);o.push({p:[f,x],w:d+7});for(let p of[-1,1]){if(l===944&&p===1||l===309&&p===1||l===133&&p===-1)continue;let M=p*(d>9?9:6.8)-1.52;for(let _=-Math.floor(d/2)+1;_<d/2-.45;_++)s(f+v*_-m*M,x+m*_+v*M,-m,v,3.04,.45)}}for(let{pts:l,w:h}of n){if(h<6.5)continue;let u=0;for(let d=1;d<l.length;d++){let[f,x]=l[d-1],[v,m]=l[d],p=Math.hypot(v-f,m-x),M=(v-f)/p,_=(m-x)/p,T=R=>o.some(S=>Math.hypot(f+M*R-S.p[0],x+_*R-S.p[1])<S.w*.61);for(let R=0;R<p;){let S=Math.min(p-R,h>=10?2:u<2.48?2.5-u:6-u);if(!T(R+S/2)){if(h>=10)for(let I of[-1,1])s(f+M*R-I*_*(h/2-.42),x+_*R+I*M*(h/2-.42),M,_,S,.14);(h>=10||u<2.48)&&s(f+M*R,x+_*R,M,_,S,h>=10?.22:.17,!0)}R+=S,u+=S,u>=5.999&&(u=0)}}}let a=new Tt;a.setAttribute("position",new Q1(e,3)),a.setAttribute("color",new Q1(i,3)),a.computeVertexNormals();let c=new nt(a,new ae({vertexColors:!0,side:Wt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return c.receiveShadow=!0,c}var{sin:nu,cos:iu,hypot:K5,PI:Ul}=Math,{clamp:ps}=as,Vo=class{constructor(t,e,i){this.position=new G(t.x,wt(t.x,t.z)+76,t.z),this.focus=new G,this.yaw=e,this.pitch=this.oblique=.58,this.fov=62,this.velocity=new G,this.fast=!1,this.roofs=i.filter(s=>s.type!=="\u8FD0\u52A8"&&Number.isFinite(s.floors)).map(s=>({x:s.x,z:s.z,c:iu(s.a),s:nu(s.a),w:s.w/2,d:s.d/2,top:s.base+Math.max(s.floors*3.1+6,{1:28,39:23,47:32,54:25,69:25}[s.id]||0)}))}get height(){return this.position.y-wt(this.position.x,this.position.z)}get vertical(){return this.pitch>=Ul/2-.001}look(t,e){this.yaw+=t,this.pitch=ps(this.pitch+e,-1.35,Ul/2)}togglePitch(){this.vertical?this.pitch=this.oblique:(this.oblique=this.pitch>1.31?.58:this.pitch,this.pitch=Ul/2)}visit(t){let e=ps(this.height,65,230);this.position.set(t.x,wt(t.x,t.z)+e,t.z),this.vertical||this.togglePitch()}floor(t,e){let i=wt(t,e)+12;for(let s of this.roofs){let r=t-s.x,o=e-s.z,a=Math.max(0,Math.abs(r*s.c+o*s.s)-s.w-3,Math.abs(o*s.c-r*s.s)-s.d-3);i=Math.max(i,s.top-a*.85)}return i}update(t,e,i,s,r,o){let a=this.position,c=this.velocity,l=(r||this.fast?94:31)*ps(this.height/150,1,2.4),h=l/Math.max(1,K5(e,i)),u=nu(this.yaw),d=iu(this.yaw),f=new G(h*(e*d+i*u),s*l*.74,h*(e*u-i*d));c.lerp(f,1-Math.exp(-t*(f.lengthSq()?6:12))),c.lengthSq()<1e-4&&c.setScalar(0),a.addScaledVector(c,t),a.x=ps(a.x,-252,1120),a.z=ps(a.z,-568,526);let x=this.floor(a.x,a.z);return(a.y<x||a.y>900)&&(c.y=0),a.y=ps(a.y,x,900),o.position.copy(a),o.rotation.set(-this.pitch,-this.yaw,0,"YXZ"),o.fov=this.fov,o.updateProjectionMatrix(),this.focus.set(a.x,wt(a.x,a.z),a.z)}};var su="./huaxi.webp";function $l(n,t){let e=Math.floor(n),i=n-e,s=i*i*(3-2*i),r=o=>{let a=Math.sin(o*173.41+t*8.32)*19597.73;return a-Math.floor(a)};return r(e)*(1-s)+r(e+1)*s}function ru(){let n=document.createElement("canvas"),t=n.width=4096,e=n.height=256,i=n.getContext("2d");for(let r=0;r<3;r++){let o=100*r;for(let a=0;a<t;a++){let c=0;for(let h=0;h<9;h++){let u=8<<h,d=u*a/t;c+=($l(d,o+h)-.5)*Math.pow(.62,h)*.67*Math.min(1,Math.min(d,u-d))}let l=Math.round(e*(.39+r*.192-c*.44));for(let h=l;h<e;h+=2){let u=Math.min(1,(h-l)/88),d=.87+.055*$l(a*.41,h*.5)+.11*$l(a*.053,Math.floor(h*.05)),f=[123,93,53][r]*d+9*u;i.fillStyle="rgb("+f+","+(f+29+r*3)+","+(f+40-10*r)+")",i.fillRect(a,h,1,2)}}}let s=new ne(n);return s.colorSpace=Rt,s.wrapS=gn,s}function ou(n,t){let e=document.createElement("canvas");e.width=3072,e.height=2304;let i=e.getContext("2d");i.fillStyle="white",i.fillRect(0,0,e.width,e.height),i.scale(2,2),i.translate(275,537);for(let{x:a,z:c,w:l,d:h,a:u}of n){i.save(),i.translate(a,c),i.rotate(u),i.fillStyle="#00000039";for(let d of[3.25,1.85,.92,.48])i.fillRect(-l/2-d,-h/2-d,l+2*d,h+2*d);i.restore()}for(let a of t.values())for(let[c,l,h=1]of a){i.fillStyle="#00000021";for(let u of[1.9,1.05,.48])i.beginPath(),i.arc(c,l,u*h,0,Math.PI*2),i.fill()}let s=document.createElement("canvas");s.width=e.width,s.height=e.height;let r=s.getContext("2d");r.filter="blur(2px)",r.drawImage(e,0,0);let o=new ne(s);return o.flipY=!1,o}var au="./day.webp";var cu="./dusk.webp";var lu="./grass.webp";var hu="./stone.webp";var uu="./deck.webp";var du="./road.webp";var fu="./cement.webp";var pu="./brick.webp";var mu="./bark.webp";var gu="./normal.webp";var xu="./slabNormal.webp";var yu="./leaves.webp";var Mu="./leafmask.webp";var p3=new Uo,m3={day:au,dusk:cu,grass:lu,stone:hu,deck:uu,road:du,cement:fu,brick:pu,bark:mu,normal:gu,slabNormal:xu,leaves:yu,leafmask:Mu},Ii={},vu=Promise.all(Object.entries(m3).map(([n,t])=>new Promise((e,i)=>{let s=Ii[n]=p3.load(t,e,void 0,i);s.wrapS=s.wrapT=gn,s.anisotropy=4,["normal","slabNormal","leafmask"].includes(n)||(s.colorSpace=Rt)})));function _u(n,t){let e={value:null},i=new nt(new Nn(360,64,32),new jt({side:Qt,depthWrite:!1,uniforms:{ridge:{value:ru()},day:{value:Ii.day},sunset:{value:Ii.dusk},dusk:{value:0},night:{value:0},cloud:{value:0},season:{value:0},snow:{value:0},rain:{value:0},tm:{value:0}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform sampler2D day,sunset,ridge;uniform float dusk,tm,night,cloud;
  void main(){
   vec3 d=normalize(dir);
   vec2 uv=vec2(atan(d.z,d.x)/6.283185+.5+tm*.00008,asin(clamp(d.y,-1.,1.))/3.141593+.5);
   vec2 dx=dFdx(uv),dy=dFdy(uv);
   dx.x-=round(dx.x);dy.x-=round(dy.x);
   vec3 a=textureGrad(day,uv,dx,dy).rgb;
   vec3 b=textureGrad(sunset,uv,dx,dy).rgb;
   vec3 c=mix(a*vec3(.90,1.,1.04),mix(b*vec3(1.,.64,.52),a*vec3(1.,.64,.48),.36),dusk);
   vec4 land=textureLod(ridge,vec2(uv.x-tm*.00008,clamp(.08+d.y*3.8,.005,.995)),0.);
   vec3 haze=mix(vec3(.55,.715,.8),vec3(.88,.46,.24),dusk);
   c=mix(c,haze,.74*(1.-smoothstep(-.03,.21,d.y)));
   vec3 hills=mix(land.rgb,land.rgb*vec3(.65,.4,.44),dusk);
   c=mix(c,mix(hills,haze,.13+.62*(1.-smoothstep(-.06,.09,d.y))),land.a*(1.-smoothstep(.23,.25,d.y)));
   c=mix(c,vec3(.58,.74,.78),smoothstep(260.,550.,cameraPosition.y)*(1.-smoothstep(-.2,.06,d.y)));float gray=dot(c,vec3(.24,.66,.1));
   c=mix(c,vec3(.58,.64,.72)*(.52+.55*gray),cloud);
   vec3 nightSky=vec3(.006,.012,.045)+vec3(.028,.04,.074)*(1.-smoothstep(.0,.44,d.y));
   vec2 cell=uv*vec2(880.,440.);
   float star=fract(sin(dot(floor(cell),vec2(17.12,25.17)))*3472.);
   float moon=length(d-normalize(vec3(.71,.48,-.51)));
   nightSky+=(1.-cloud)*smoothstep(.15,.32,d.y)*(.52*step(.985,star)*(1.-smoothstep(.02,.26,length(fract(cell)-.5)))+vec3(.92,.9,.74)*(1.-smoothstep(.023,.026,moon)+.25*exp(-moon*19.)));
   c=mix(c,nightSky+c*.029,night);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`}));i.renderOrder=-100,n.add(i);let s=new Ns(384,{generateMipmaps:!0,minFilter:pn}),r={value:null},o=new Cs(.35,390,s),a=new G(9999,9999,9999),c=-1,l=[];function h(v,m,p,M){if(a.distanceToSquared(v)<1225&&c===M)return;c=M,a.copy(v);let _=i.position.clone(),T=m.visible,R=p.visible;o.position.set(v.x,Math.max(wt(v.x,v.z)+7,v.y),v.z),i.position.copy(o.position),m.visible=p.visible=!1;for(let S of l)S.visible=!1;t.shadowMap.autoUpdate=!1,r.value=null,o.update(t,n),r.value=s.texture,t.shadowMap.autoUpdate=!0;for(let S of l)S.visible=!0;m.visible=T,p.visible=R,i.position.copy(_)}let u=new je({vertexColors:!0,side:Wt});u.onBeforeCompile=v=>{v.uniforms.probe={value:s.texture},v.uniforms.isEvening=i.material.uniforms.dusk,v.vertexShader=`varying vec3 P; varying vec3 N;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   P=(modelMatrix*vec4(position,1.)).xyz;N=normalize(mat3(modelMatrix)*normal);`),v.fragmentShader=`varying vec3 P; varying vec3 N;uniform samplerCube probe;uniform float isEvening;
`+v.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 v=normalize(P-cameraPosition);
   vec3 r=reflect(v,normalize(N));
   float f=pow(1.-abs(dot(v,N)),3.);
   vec3 env=textureCube(probe,normalize(r+vec3(0.,.035+(vColor.g-.22)*.06,0.)),.7).rgb;
   float pane=fract(sin(dot(floor(vec2((P.x+P.z)*.64,P.y*.61)),vec2(12.94,7.58)))*3734.5);
   outgoingLight=env*vec3(.42,.59,.75)*(.69+.42*f+vColor.b*.48)+vColor.rgb*.19;
   outgoingLight+=isEvening*smoothstep(.73,.75,pane)*vec3(.93,.48,.14)*.75;
   #include <opaque_fragment>`)};let d=v=>v instanceof A1||[5539225,5535884,7902626,3360339,2375244,11129565].includes(v)?8:v===9747812?1:v===7503493?2:[14340024,14404528,14142387,14601653,14931905].includes(v)?3:v===15118462?4:v===12281916||v===11423794?5:[7754046,7492405,6570291].includes(v)?6:[5473637,5737312].includes(v)?7:0,f={value:Kh()};function x(v,m=!1,p=!1){return v.onBeforeCompile=M=>{for(let T of["grass","stone","deck","road","cement","brick","bark","normal","slabNormal"])M.uniforms["ph_"+T]={value:Ii[T]};M.uniforms.ph_ao=e,M.uniforms.roads=f,M.uniforms.ph_env=r;for(let T of["season","snow","rain","night"])M.uniforms[T]=i.material.uniforms[T];M.uniforms.ph_evening=i.material.uniforms.dusk;let _=`varying vec3 worldP;varying vec3 worldN;varying float surfaceID;
`;M.vertexShader=_+(m||p?"":`attribute float kind;
`)+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    worldP=(modelMatrix*vec4(position,1.)).xyz;worldN=mat3(modelMatrix)*normal;surfaceID=${m?"9.":p?"1.":"kind"};`),M.fragmentShader=_+`uniform sampler2D roads,ph_ao,ph_grass,ph_stone,ph_deck,ph_road,ph_cement,ph_brick,ph_bark,ph_normal,ph_slabNormal;
    uniform samplerCube ph_env;uniform float ph_evening,season,snow,rain,night;
    float hash4(vec2 v){return fract(sin(dot(v,vec2(12.87,78.983)))*4862.5);}
   `+M.fragmentShader.replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec3 nw=normalize(worldN);vec3 an=abs(nw);
    vec2 uv=an.y>.65?worldP.xz:vec2(an.x>an.z?worldP.z:worldP.x,-worldP.y);
    vec3 c=diffuseColor.rgb;
    float k=surfaceID;
    if(k<.5){
     float grit=texture2D(ph_cement,uv*.35).r;
     c*=.74+grit*1.5;
     if(an.y<.5&&c.r>.37&&c.g>.31)c*=.96+.075*hash4(floor(uv*vec2(.7,1.6)));
    }else if(k<1.5){
     vec3 m=texture2D(roads,(worldP.xz+vec2(286.,576.))*2.56/vec2(4096.,3072.)).rgb;
     if(m.b>.48)discard;
     vec3 turf=texture2D(ph_grass,uv/5.).rgb;
     float coarse=texture2D(ph_grass,uv/32.).g;
     c=turf*vec3(.53,1.13,.54)*(.63+coarse*1.85);
     normal=normalize(normal+mat3(viewMatrix)*vec3(texture2D(ph_normal,uv/5.).rg-.5,0.).xzy*.52);
     float wild=smoothstep(3.,21.,worldP.y);
     c=mix(c,vec3(.018,.082,.032)*(.45+texture2D(ph_grass,uv/22.).g*3.7),wild);
     float aerial=smoothstep(135.,440.,cameraPosition.y);
     float slope=clamp(dot(nw.xz,vec2(-1.,.68)),-.60,.80);
     vec3 forest=mix(vec3(.027,.09,.046),vec3(.19,.36,.108),smoothstep(3.,78.,worldP.y));
     c=mix(c,mix(vec3(.27,.45,.18),forest,wild)*(.89+1.14*slope+.14*texture2D(ph_grass,uv/56.).g),aerial);
     if(season==0.)c*=vec3(1.13,1.13,.95);
     if(season==2.)c=mix(c,c.g*vec3(1.1,.78,.25),.65);
     if(season==3.)c=mix(c,c.g*vec3(.94,.91,.72),.84);
     c=mix(c,vec3(.72,.82,.89)*(.83+coarse*.4),snow*.91);
     if(m.r>.48){
      c=texture2D(ph_road,uv/6.).rgb*vec3(.83,.91,.99);
      
      c=mix(c,vec3(.45,.45,.41),smoothstep(.05,.19,m.b));
     }
     else if(m.g>.4)c=texture2D(ph_stone,uv/4.5).rgb*1.84;
     if(m.r>.48||m.g>.4)c=mix(c,vec3(.72,.69,.57),.72*aerial);
    }else if(k<2.5)c=texture2D(ph_road,uv/6.).rgb*vec3(.90,.98,1.06);
    else if(k<3.5){
     c=texture2D(ph_stone,uv/4.5).rgb*vec3(1.78,1.84,1.9);
     normal=normalize(normal+mat3(viewMatrix)*vec3(texture2D(ph_slabNormal,uv/4.5).rg-.5,0.).xzy*.63);
    }else if(k<4.5)c=texture2D(ph_deck,uv/3.28).rgb*vec3(2.3,1.52,1.12);
    else if(k<5.5)c=mix(c,texture2D(ph_brick,uv/2.12).rgb*vec3(1.8,1.12,.88),.63);
    else if(k<6.5)c=texture2D(ph_bark,uv/2.).rgb;
    else if(k<7.5){
     c=vec3(.019,.075,.035)*(.39+texture2D(ph_grass,uv/13.).r*3.1);
     c+=.026*texture2D(ph_grass,worldP.xz/27.).rgb;
    }else{
     if(c.b>c.r*1.08){
      float pane=hash4(floor(uv*vec2(.32,.322)));
      vec3 ray=reflect(normalize(worldP-cameraPosition),nw);
      vec3 skyColor=textureCube(ph_env,ray,2.3).rgb;
      c*=.17+.18*pane;
      totalEmissiveRadiance+=skyColor*vec3(.27,.35,.44)*(.57+.38*pane);
      totalEmissiveRadiance+=vec3(.74,.37,.09)*smoothstep(.79,.81,pane)*ph_evening;
     }else if(c.r>c.g*2.)c*=.54+2.2*texture2D(ph_brick,uv/2.).r;
     else c*=.76+1.26*texture2D(ph_cement,uv*.42).r;
    }
    
    if((k==1.||k==2.||k==3.)&&an.y>.8)c*=texture2D(ph_ao,(worldP.xz+vec2(275.,537.))/vec2(1536.,1152.)).r;
    if(k<7.5&&nw.y>.6){
     c=mix(c,vec3(.8,.86,.92),snow*(k==1.?.22:.58));
     c*=1.-.26*rain;
     c+=rain*.14*pow(1.-max(0.,dot(nw,normalize(cameraPosition-worldP))),3.);
    }
    diffuseColor.rgb=c;
   `).replace("#include <fog_fragment>",`#include <fog_fragment>
    if(surfaceID==1.){
     vec2 edge=abs(worldP.xz-vec2(435.,25.))-vec2(672.,512.);
     float mist=smoothstep(0.,224.,max(edge.x,edge.y))*smoothstep(160.,430.,cameraPosition.y);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,mist);
    }`)},v.customProgramCacheKey=()=>p?"ground-v5":m?"exterior-v4":"terrain-v4",v}return{shade:e,sky:i,capture:h,surface:x,glasses:l,glassMat:u,kind:d}}function Iu(n,t,e,i=101){let s=()=>((i=Math.imul(1664525,i)+1013904223)>>>0)/4294967296,r=(T,R)=>Object.assign(document.createElement("canvas"),{width:T,height:R}),o=r(768,768),a=o.getContext("2d",{willReadFrequently:!0}),c=r(512,512),l=c.getContext("2d");a.drawImage(Ii.leafmask.image,0,0);let h=a.getImageData(0,0,768,768);a.drawImage(Ii.leaves.image,0,0);let u=a.getImageData(0,0,768,768);for(let T=0;T<u.data.length;T+=4)u.data[T+3]=h.data[T],u.data[T]*=1.42,u.data[T+1]*=1.46,u.data[T+2]*=1.15;a.putImageData(u,0,0);for(let T=0;T<23;T++){let R=42+s()*430,S=60+s()*293;l.lineWidth=2,l.strokeStyle="#493923",l.beginPath(),l.moveTo(252,480),l.lineTo(R,S),l.stroke();for(let I=0;I<8;I++){let A=.4+.64*s(),$=38+s()*62;l.save(),l.translate(252+(R-252)*A,480+(S-480)*A),l.rotate(s()*6.28),l.drawImage(o,76,14,221,236,-$*.5,-$*.5,$,$),l.restore()}}let d=new ne(c);d.colorSpace=Rt;let f=new ae({map:d,side:Wt,alphaTest:.32,emissive:1515784});f.onBeforeCompile=T=>{for(let R of["season","snow"])T.uniforms[R]=e.material.uniforms[R];T.vertexShader=`varying float hue;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   hue=fract(sin(dot(floor(instanceMatrix[3].xz/8.),vec2(8.51,17.71)))*965.4);`),T.fragmentShader=`uniform float season,snow;varying float hue;
`+T.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec3 leaf=diffuseColor.rgb;
   float l=dot(leaf,vec3(.4,.95,.12));
   if(season==0.)leaf=hue<.3?l*vec3(4.1,1.68,2.28):leaf*vec3(1.29,1.24,.97);
   if(season==2.)leaf=mix(leaf,l*mix(vec3(2.98,.42,.06),vec3(2.69,1.64,.14),hue),smoothstep(.07,.31,hue));
   if(season==3.)leaf=mix(leaf,l*vec3(.64,.72,.58),.84);
   diffuseColor.rgb=mix(leaf,vec3(.72,.79,.88),snow*min(.86,l*3.8));
  `)};let x=new be(1,1),v=new xe(.055,.14,1,6),m=new ae({map:Ii.bark,color:9730407}),p=new Nt,M=new G(0,1,0),_=[];for(let T of t.values()){let $=function(g,y,F){p.position.copy(g).lerp(y,.5),p.quaternion.setFromUnitVectors(M,y.clone().sub(g).normalize()),p.scale.set(F,g.distanceTo(y),F),p.updateMatrix(),S.setMatrixAt(A++,p.matrix)},R=new Xs(x,f,T.length*38),S=new Xs(v,m,T.length*7),I=0,A=0;for(let[g,y,F]of T){let H=wt(g,y),w=F||.76+s()*.63,N=(3.8+s()*1.3)*w,P=F&&F<.27?10997618:s()<.12?16762471:16777215;w>.27&&$(new G(g,H-.18,y),new G(g,H+N+.4,y),1.6*w);for(let z=0;z<6&&w>.27;z++){let U=z*2.4;$(new G(g,H+N*(.43+z*.055),y),new G(g+1.54*w*Math.cos(U),H+N+w*(z*.26-.55),y+1.54*w*Math.sin(U)),w*.61)}for(let z=0;z<(w<.27?15:38);z++){let U=z*2.4+.5*s(),V=w*(z/(w<.27?5:13)-1),Z=w*Math.sqrt(1-(z/(w<.27?7.5:19)-1)**2)*(.85+s()*1.36);p.position.set(g+Z*Math.cos(U),H+N+V,y+Z*Math.sin(U)),p.rotation.set((s()-.5)*2.2,U+.2,s()*4-2),p.scale.setScalar(w*(1.9+s()*1.25)),p.updateMatrix(),R.setMatrixAt(I,p.matrix),R.setColorAt(I++,new A1(P).multiplyScalar(.49+.97*z/38))}}R.count=I,S.count=A;for(let g of[R,S])g.count&&(g.castShadow=g.receiveShadow=!0,g.computeBoundingSphere(),n.add(g),_.push(g))}return(T,R)=>{for(let S of _)S.visible=R||S.boundingSphere.center.distanceTo(T)<235+S.boundingSphere.radius}}var er=new G;function Ae(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;er.copy(t),er[i]=0,er.normalize();let l=.5*o/(o+a),h=1-er.angleTo(n)/c;return Math.sign(er[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Dn=class extends Be{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new G,c=new G,l=new G(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,x=new G,v=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/f)){case 0:x.set(1,0,0),d[p+0]=Ae(x,c,"z","y",r,i),d[p+1]=1-Ae(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[p+0]=1-Ae(x,c,"z","y",r,i),d[p+1]=1-Ae(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[p+0]=1-Ae(x,c,"x","z",r,t),d[p+1]=Ae(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[p+0]=1-Ae(x,c,"x","z",r,t),d[p+1]=1-Ae(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[p+0]=1-Ae(x,c,"x","y",r,t),d[p+1]=1-Ae(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[p+0]=Ae(x,c,"x","y",r,t),d[p+1]=1-Ae(x,c,"y","x",r,e);break}}};function Tu({box:n,col:t,sign:e,put:i,tree:s,mark:r,scene:o,vec:a,bar:c},l,h){let{cos:u,sin:d,PI:f}=Math,x=15394783,v=4668217,m=12697012,p=5326922,M=(U,V,Z,q,B,i1,X=x,W=0)=>n(X,l+U,V,h+Z,q,B,i1,W),_=(U,V,Z,q,B)=>r(l+U,h+V,Z,q,0,"\u6821\u95E8"),T=(U,V,Z,q,B,i1,X,W)=>t(W,l+U,V,h+Z,q,B,i1,X),R=new Nn(1,12,9),S=(U,V,Z,q,B,i1,X,W=0)=>i(R,X,l+U,V,h+Z,q,B,i1,W);M(-2,-.061,0,18,.21,88,14142387),M(30,-.064,0,49,.21,62,14601653);for(let U=-10;U<=10;U++)M(-2,.046,U*4,18,.004,.139,9343116),Math.abs(U)<=7&&M(30,.044,U*4,49,.004,.103,9014919);for(let U=-2;U<=13;U++)M(U*4,.048,0,.13,.005,U<=1?88:62,9539980);for(let U of[22,25,28]){let V=new bo(U-.125,U+.125,130,1,-.875,1.75);V.rotateX(-f/2),V.rotateY(f),i(V,8028285,l+18,.052,h)}let I=document.createElement("canvas");I.width=I.height=512;let A=I.getContext("2d");A.translate(256,256);let $="#981529";function g(U,V){A.fillStyle=V,A.beginPath(),A.arc(0,0,U,0,f*2),A.fill()}g(254,$),g(242,"#faf4e7"),g(233,$),g(229,"#fffaf1"),g(159,$),g(151,"#fffaf1"),g(145,$);for(let U=0;U<4;U++)A.rotate(f/2),A.fillStyle="#fffaf1",A.beginPath(),A.moveTo(-33,-46),A.lineTo(-55,-82),A.lineTo(-27,-103),A.lineTo(27,-103),A.lineTo(55,-82),A.lineTo(33,-46),A.fill();A.fillRect(-38,-38,76,76);function y(U,V,Z,q,B){A.font="bold "+q+"px serif",A.textAlign="center",A.textBaseline="middle",A.fillStyle=$;for(let i1=0;i1<U.length;i1++)A.save(),A.rotate(B*(i1/(U.length-1)-.5)*Z),A.fillText(U[i1],0,-V*B),A.restore()}y("\u8D35\u5DDE\u8D22\u7ECF\u5927\u5B66",192,2.38,47,1),y("GUIZHOU UNIVERSITY OF FINANCE AND ECONOMICS",195,3.18,23,-1);let F=new ne(I);F.colorSpace=Rt;let H=new je({map:F,transparent:!0,depthWrite:!1});function w(U,V,Z,q,B){M(U,B/2,V,Z-.07,B,q-.07,9866881);let i1=Math.round(B/.562);for(let X=0;X<i1;X++){let W=X<4;M(U,(X+.5)*B/i1,V,Z+(X===3?.11:0),B/i1-.018,q+(X===3?.11:0),W?X===3?p:v:[15657698,15263198,15460574][X%3])}}function N(U,V,Z){let q=Z?5.4:4.65,B=Z?9.55:8.65;w(U,V,4.76,q,B),_(U,V,4.76,q);let i1=Z?12.05:10.42;for(let W of[-1,1]){M(U+W*2.39,3.43,V,.04,6.86,q*.33,1385524),M(U+W*2.42,4.6,V,.027,4.43,q*.3,2375244),M(U+W*2.423,1.17,V,.042,2.28,q*.32,2169889);for(let t1=1;t1<=3;t1++)M(U+W*2.45,2.23+t1*1.12,V,.038,.029,q*.33,2239282);if(Z){let t1=new nt(new Eo(1.21,64),H);t1.rotation.y=W*f/2,t1.position.set(l+U+W*2.45,8.29,h+V),o.add(t1)}M(U,3.45,V+W*(q/2+.009),1.68,6.9,.03,1517107)}let X=new Dn(4.76,i1-B,q,1,.59);i(X,13750214,l+U,(B+i1)/2,h+V);for(let W=0;W<4;W++){let t1=(i1-B)/4;i(new Dn(4.84-(W===3?.29:0),t1-.027,q+.04-(W===3?.29:0),1,.095),W===3?12960439:14539217,l+U,B+t1*(W+.5),h+V)}M(U,i1+.016,V,1.7,.096,1.65,7631732)}for(let U of[-1,1]){N(0,U*11.8,!0),N(-1.45,U*31.4,!1);for(let V=0;V<3;V++){let Z=17.2+V*4.35,q=-.1-V*.36;for(let B of[-1,1]){let i1=(Z+B*.81)*U;w(q,i1,2.86,.93,6.08),_(q,i1,2.86,.93)}M(q,5.95,Z*U,3.03,.52,2.74);for(let B=0;B<3;B++)M(q,6.46+B*.49,Z*U,3.13,.468,1.72)}for(let V=0;V<6;V++)M(-.62,5.49+V*.52,U*21.7,2.59,.5,14.93,x,-U*.071);M(-.62,5.12,U*21.7,2.44,.17,14.93,p,-U*.071),M(-.62,8.38,U*21.7,2.73,.16,14.93,14539214,-U*.071)}for(let U=0;U<3;U++)M(-3,.12+U*.139,37.86,2.49-U*.34,.144,8.95-U*.38,10065551);let P=new Dn(1.14,1.94,7.63,4,.18),z=P.attributes.position;for(let U=0;U<z.count;U++){let V=z.getZ(U);z.getY(U)>.4&&z.setY(U,z.getY(U)+.082*d(2*V)+.046*u(7*V))}P.computeVertexNormals(),i(P,15327957,l-3,1.43,h+37.86),e("\u8D35\u5DDE\u8D22\u7ECF\u5927\u5B66",l-3.59,1.39,h+37.86,7.41,1.46,"#9d2718",-f/2),_(-3,37.86,1.6,8);for(let U of[-1,1]){let V=12.2*U,Z=-7.65,q=14145748;_(Z,V,1.9,1.34);for(let[i1,X,W]of[[.14,1,.19],[.29,.94,.12],[.54,.85,.42],[.81,.94,.13],[.93,1,.14]])M(Z,i1,V,1.93*X,W,1.37*X,i1===.54?11381929:13290439);let B=(i1,X,W,t1,s1,d1,h1=q)=>S(Z+i1,X,V+W,t1,s1,d1,h1);B(.15,1.64,0,.69,.54,.404),B(.435,1.45,0,.38,.43,.41),B(-.31,2.05,0,.423,.66,.42);for(let i1 of[-1,1])B(-.4,1.49,.289*i1,.176,.475,.154),B(-.51,1.13,.3*i1,.264,.137,.19),B(.42,1.34,.32*i1,.33,.34,.19),B(.24,1.135,.35*i1,.34,.135,.17),B(-.33,2.77,.323*i1,.13,.17,.15);B(-.42,2.49,0,.455,.461,.47);for(let i1=0;i1<13;i1++){let X=i1*2*f/13;B(-.27,2.445+.475*d(X),.479*u(X),.184,.146,.143,12567231),B(-.162,2.36+.435*d(X),.435*u(X),.136,.135,.13)}B(-.843,2.36,0,.17,.174,.327),B(-.958,2.44,0,.09,.085,.154,9014155);for(let i1 of[-1,1])B(-.775,2.59,i1*.208,.091,.088,.094,6777968),B(-.744,2.689,i1*.187,.108,.073,.183);B(-.78,2.228,0,.158,.045,.215,6711397),B(-.78,2.153,0,.15,.075,.226)}_(17.2,0,7.1,15.8),M(17.2,.218,0,7.1,.38,15.8,3425098),M(17.2,.424,0,6.74,.046,15.46,3434072),M(16.2,1.38,0,3.88,2.22,14.94,2896959);for(let U=0;U<5;U++)for(let V=-9;V<=9;V++)M(18.16,.66+U*.405,V*.78,.068,.39,.767,(U+V)%2?2503496:3226449);e("\u5112 \u9B42 \u5546 \u624D",l+18.21,1.49,h,9,1.64,"#ffdc80",f/2);for(let[U,V,Z,q]of[[0,-5.6,7.35,1.01],[1,-4,6.95,.87],[2,-2.65,5.75,.92],[3,-1,9.58,1.22],[4,.64,9.12,1.21],[5,2.21,6.2,.88],[6,3.73,7.15,.94],[7,4.94,6.26,.95]]){let B=new xe(q*.86,q,Z-2.29,9,10),i1=B.attributes.position;for(let W=0;W<i1.count;W++){let t1=i1.getX(W),s1=i1.getY(W),d1=i1.getZ(W),h1=1+.127*d(12*t1+U)+.078*u(18*d1+s1)+.083*d(4*s1+U);i1.setXYZ(W,t1*h1+.039*s1,s1+.24*d(2*t1+U)+.15*u(5*d1),d1*h1+.08*d(3*s1))}B.computeVertexNormals();let X=B.toNonIndexed();X.computeVertexNormals(),i(X,[9867644,12629658,13750209,12302762][U%4],l+16+.39*d(U*3.7),(Z+2.29)/2,h+V);for(let W of[-1,1]){let t1=(Z-2.4)*(.49+.39*Math.abs(u(U*2.73))),s1=new xe(.32,.47,t1,6);i(s1,U%3?10066057:12823935,l+16+.39*d(U*3.7)+W*q*.87,2.43+t1/2,h+V+.21*u(U),1,1,.76,U)}}for(let U of[-1,1]){for(let V=0;V<4;V++)s(l+14.4+V*.86,h+U*6.53,.24);for(let V of[26,34,42,50])for(let Z of[7.8,21.5])M(V,.14,U*Z,3,.26,3,11644576),M(V,.28,U*Z,2.72,.096,2.72,5010752),s(l+V,h+U*Z,1.05);for(let V of[32,37,42])s(l+7,h+U*V,1.37);for(let V=0;V<8;V++)s(l-5.4,h+U*(28.9+.68*V),.22);for(let V=0;V<4;V++){let Z=U*(9.5+V*1.54);M(17.2,.071,Z,6.5,.1,.46,10592410)}for(let V=0;V<16;V++){let Z=10+V*1.93;S(-9.5,.35,U*Z,.32,.33,.32,11184543)}}for(let U=-9;U<=9;U++){let V=U*1.55,Z=48;T(Z,4.17,V,.032,.064,8.3,8,10726064),M(Z-.01,7.76,V+.605,.049,.84,1.2,[13054500,16106809,10563620,4619676][(U+9)%4])}}var{sin:vt,cos:St,PI:Me}=Math,Eu=14932158,Le=16051675,Ue=2307138,g3=4351360,Xn=6781572,x3=11423794,y3=12281916,Co=16771007,Mn=[{id:47,title:"\u56FE\u4E66\u9986",eye:[-56,7,-29],aim:[0,11,0],air:[-53,43,-57],hint:"\u4ECE\u4E5D\u66F2\u6865\u671B\u5411\u9519\u843D\u7684\u91D1\u5C5E\u5899\u677F\u548C\u73BB\u7483\u8F6C\u89D2"},{id:39,title:"\u5B66\u751F\u6D3B\u52A8\u4E2D\u5FC3",eye:[-43,6,30],aim:[0,6,0],air:[-49,40,46],hint:"\u6CBF\u6E56\u4E00\u4FA7\u7684\u67F1\u5ECA\u6258\u8D77\u5BBD\u5927\u7684\u767D\u8272\u6311\u6A90"},{id:1,title:"\u6587\u534E\u697C",eye:[69.6,-12.6,52.2],aim:[26.4,-2,19.8],air:[109,46,81.75],hint:"\u4ECE\u662D\u660E\u8DEF\u6CBF\u4E24\u6BB5\u5927\u53F0\u9636\u4E0A\u884C\uFF0C\u7A7F\u8FC7\u5D07\u4EC1\u8DEF\u5230\u6587\u534E\u5E7F\u573A\u3002\u6309 J \u5230\u5761\u811A\u3002"},{id:54,title:"\u4F53\u80B2\u9986",eye:[-7,5,62],aim:[0,6,3],air:[39,38,59],hint:"\u7ED5\u5230\u5357\u4FA7\uFF0C\u770B\u692D\u5706\u6311\u6A90\u548C\u5F27\u5F62\u73BB\u7483\u7A97"},{id:69,title:"\u897F\u5927\u95E8",eye:[-52,3,1],aim:[0,4.8,2],air:[-60,30,8],hint:"\u95E8\u5916\u770B\u53CC\u72EE\u4E0E\u6821\u540D\u77F3\uFF0C\u7A7F\u8FC7\u53CC\u5854\u53EF\u7ED5\u666F\u77F3\u8D70\u5411\u6821\u5185\u5E7F\u573A"}];function Su({tree:n,box:t,bar:e,sign:i,block:s,footprints:r,col:o,rock:a,put:c,scene:l,vec:h}){function d($,g,y,F,H=0,w="\u573A\u9986"){s($,g,y,F,H),r.push({x:$,z:g,w:y,d:F,a:H,t:w})}function f($,g,y,F,H=.046,w=14142387){t(w,$,H-.045,g,y,.09,F);for(let N=1;N<y/2;N++)t(12036760,$-y/2+N*2,H+.002,g,.022,.004,F);for(let N=1;N<F/2;N++)t(12036760,$,H+.002,g-F/2+N*2,y,.004,.022)}function x($,g,y,F){t(13024678,$,.23,g,y,.46,F),t(5274686,$,.55,g,y-.16,.33,F-.17);let H=Math.ceil(Math.max(y,F)/.85);for(let w=0;w<H;w++){let N=$+(y>F?(w+.5-H/2)*y/H:0),P=g+(y>F?0:(w+.5-H/2)*F/H);n(N,P,.152),w%2===0&&a(w%4===0?16758121:16772796,N,.94,P,.085,.06,.09)}}function v($,g){o(Ue,$,2.2,g,.046,.088,4.4,8),o(Ue,$,.22,g,.12,.18,.46,8),o(Co,$,4.5,g,.24,.12,.56,8),o(Ue,$,4.82,g,.04,.31,.16,8)}function m($,g,y,F,H){let w=new ge().setFromAxisAngle(h(0,1,0),H);w.multiply(new ge().setFromAxisAngle(h(1,0,0),Me/2));for(let[N,P,z]of[[0,1,9842724],[1,.87,Le],[2,.68,10761e3],[3,.44,16770730]])c(new xe(F*P,F*P,.042,36),z,$+vt(H)*N*.047,g,y+St(H)*N*.047,1,1,1,w)}function p($,g,y,F,H,w,N,P,z=0){let U=(V,Z,q,B,i1,X,W)=>t(V,$+Z*St(y)+B*vt(y),q,g-Z*vt(y)+B*St(y),i1,X,W,y);U(Ue,0,H+w/2,-.09,F,w,.13);for(let V=0;V<N;V++)for(let Z=0;Z<P;Z++){let q=(V*11+Z*5+V*Z*7)%17,B=new A1(z||g3).lerp(new A1(10605023),(.15+.46*Z/P)*(q===3?.45:.82)+q*.006);!z&&Z<2&&B.multiplyScalar(.65),U(B,(V+.5-N/2)*F/N,H+(Z+.5)*w/P,0,F/N-.048,w/P-.048,.047)}for(let V=0;V<=N;V+=2)U(Xn,(V/N-.5)*F,H+w/2,.041,.051,w,.09);for(let V=0;V<=P;V+=2)U(3557717,0,H+w*V/P,.042,F,.05,.09)}function M($,g,y,F,H){let w=(N,P,z,U,V,Z,q)=>t(N,$+P*St(y)+U*vt(y),z,g-P*vt(y)+U*St(y),V,Z,q,y);w(Ue,0,1.85,.045,F,3.75,.18);for(let N=-2;N<=2;N++){w(5539225,N*F*.181,1.52,.19,F*.171,2.94,.09);for(let P of[-1,1])w(Le,N*F*.181+P*.145,1.29,.26,.041,.64,.067)}w(11975086,0,3.52,1.45,F+2,.18,3.35),w(Ue,0,3.68,1.45,F+1.8,.14,3.16);for(let N of[-1,1])w(12169369,N*(F/2+.35),1.69,2.45,.12,3.4,.12);H&&(w(2702919,0,4.51,.18,F+1,1.47,.37),i(H,$+vt(y)*.41,4.53,g+St(y)*.41,Math.min(9,F+1),1.36,"#ffe7b9",y))}function _({x:$,z:g}){let y=[[-6,12.6,28,14.8,22.5],[12.6,0,14.8,40,26.2]];for(let[w,N,P,z,U]of y){d($+w,g+N,P,z),t(11777968,$+w,U/2,g+N,P,U,z),t(4413026,$+w,U+.17,g+N,P+.12,.34,z+.12),t(Le,$+w,U+.36,g+N,P+.31,.11,z+.31),t(5401198,$+w,1.6,g+N,P+.15,3.2,z+.15);for(let V=-2;V<=2;V++)t(9739675,$+w+V*1.7,U+.74,g+N,1.32,.79,3.48)}function F(w,N,P,z,U){let V=Math.round(z/2.22),Z=Math.floor(U/1.07);for(let q=0;q<Z;q++)for(let B=0;B<V;B++){let i1=(q*71+B*113+B*q*21)%41,X=(B+.5)*z/V-z/2,W=.06+i1%5*.046;t([6850197,12700098,9678522,15064528,7639453,12434865,14868434,5731721][i1%8],$+w+X*St(P)+W*vt(P),3.2+(q+.5)*U/Z,g+N-X*vt(P)+W*St(P),z/V-.018,U/Z-.026,.27,P)}}F(-6.8,5.2,Me,26.4,19.3),F(5.2,-7.4,-Me/2,25.2,23),F(-6,20,0,28,19.3),F(20,0,Me/2,40,23);for(let[w,N,P,z]of[[-20,12.6,-Me/2,22.5],[12.6,-20,Me,26.2]]){p($+w+vt(P)*.22,g+N+St(P)*.22,P,14.8,.2,z-.2,10,16,6131368);for(let U=-5;U<=5;U++){let V=U*1.45,Z=z-(U%3===0?3:0);t(15986144,$+w+V*St(P)+vt(P)*.42,Z/2+(U%3===0?3:0),g+N-V*vt(P)+St(P)*.42,.235,Z,.51,P)}}let H=-3*Me/4;t(Ue,$+3.22,12.4,g+3.22,12.6,24.8,7,H),d($+3.22,g+3.22,12.6,7,-H),p($+.69,g+.69,H,12.6,0,24.77,10,18,1588310),i("\u56FE \u4E66 \u9986",$+.5,18.4,g+.5,11.6,2.28,"#fff4ca",H),M($+.53,g+.53,H,7.25,""),M($+3.7,g+20.39,0,8.2,"\u56FE \u4E66 \u9986"),f($-4.25,g-4.25,16.8,16.8),f($+3.7,g+24.7,14,9),f($-15.6,g-6.7,7.2,6.1),f($-22.5,g-4.4,6.6,10.8);for(let w=0;w<5;w++){let N=$-21+w*4.25,P=g+2.3;n(N,P,.62)}x($-12.05,g+2.8,18.1,1.2),x($-1.55,g-15.82,1.35,6.1);for(let w of[-1,1])x($+3.7+w*8.7,g+24,3.1,6.8),v($-9+(w===1?9:0),g-9+(w===1?0:9))}function T({x:$,z:g,w:y,d:F}){d($,g,y-1,F-1),t(4609892,$,6.4,g,y-3.5,12.8,F-3.5),t(10590858,$,.55,g,y-1,1.1,F-1);for(let H of[-1,1])for(let w of[0,1]){let N=w?H*Me/2:H===1?0:Me,P=(w?F:y)-1,z=(w?y:F)*.5-1.65,U=(V,Z,q,B,i1,X,W)=>t(V,$+St(N)*Z+vt(N)*(z+B),q,g-vt(N)*Z+St(N)*(z+B),i1,X,W,N);p($+vt(N)*z,g+St(N)*z,N,P-2.4,.95,11.4,Math.ceil(P/1.88),7,1849673);for(let V=0;V<=18;V++){let Z=(V/18-.5)*(P-1.72);if(!(Math.abs(V-9)<3&&(!w||H<0))){U(Eu,Z,6.9,.61,1.07,12.1,1.37);for(let q=1;q<16;q++)U(12564127,Z,.84+q*.75,1.31,1.075,.024,.04);U(Le,Z,.92,.63,1.24,.48,1.61)}}U(Le,0,12.59,.74,P,.94,1.58),U(Co,0,1,.55,P,.21,1.65);for(let V=0;V<38;V++)U(8418406,(V-18.5)*(P+1)/38,13.25,1.17,.105,.44,2.64)}t(4800055,$,13.51,g,y+3,.69,F+3),t(Le,$,14.16,g,y+3.8,.87,F+3.8),t(11119786,$,14.62,g,y+2.6,.2,F+2.6);for(let H of[-1,1])t(Le,$+H*y*.41,15,g,y*.14,.9,F*.92),t(Le,$,15,g+H*F*.4,y*.72,.9,F*.12);t(7046281,$,14.89,g,y*.6,.43,F*.57);for(let H=-5;H<=5;H++)t(Le,$+H*2.3,15.12,g,.14,.09,F*.575);M($,g+F*.5-1.49,0,9.1,"\u5B66\u751F\u6D3B\u52A8\u4E2D\u5FC3"),M($-y*.5+1.49,g,-Me/2,9.1,""),f($,g+F*.5+3.2,y+2,8);for(let H of[-1,1])x($+13*H,g+F*.5+2,10,1.15),v($+18*H,g+F*.5+4.5)}function R($){let g=(q,B)=>{let[i1,X]=an(q,B);return[$.x+i1,$.z+X]},y=(q,B,i1,X,W,t1,s1,d1=0)=>{let[h1,$1]=g(B,X);t(q,h1,i1,$1,W,t1,s1,d1-Ee)},F=(q,B,i1,X,W=0)=>d(...g(q,B),i1,X,Ee+W,"\u6559\u5B66"),H=(q,B,i1,X,W,t1,s1)=>{let[d1,h1]=g(B,X);i(q,d1,i1,h1,W,t1,s1,-Ee)};for(let q=-15;q<=15;q++){let B=q*Math.PI/31,i1=Math.sin(B),X=Math.cos(B),W=(t1,s1,d1,h1,$1,O1=2.7,H1=0)=>y(t1,s1*i1+H1*X,d1,-s1*X+H1*i1,O1,h1,$1,-B);F(21*i1,-21*X,2.3,8,B),W(11354680,21,8.5,17,8,2.57);for(let t1=0;t1<5;t1++){let s1=1.7+3.33*t1;for(let d1 of[16.93,25.08]){let h1=d1*.098;W(Ue,d1,s1,2.38,.19,h1);for(let $1 of[-1,0,1])W(5535884,d1+(d1>20?.11:-.11),s1+.04,2.15,.06,h1*.284,$1*h1*.32)}W(t1===3?Co:y3,16.91,s1+1.58,.16,.29,1.79)}W(Le,21,16.7,.36,8.44),W(14802130,21,17.06,.27,8.06,2.61),W(11354680,25,17.5,.74,.18,2.63)}for(let q of[-1,1]){y(11354680,21*q,7.02,1.8,8.55,14.04,6.6),y(14802130,21*q,14.09,1.8,8.83,.27,6.97),F(21*q,1.8,8.55,6.6);for(let B=0;B<4;B++)y(Ue,21*q,1.75+3.36*B,5.13,1.36,1.89,.16);for(let B=0;B<4;B++)y(Xn,q*(11+B*1.6),17.7,-17+B*1.28,1.1,1.15,1.6)}for(let[q,B,i1,X]of[[9.3,3,6,4543580],[9.65,6,.35,Xn],[9.4,6.34,.43,5857636]]){let[W,t1]=g(0,-15.1);o(X,W,B,t1,q,q,i1,48)}for(let q=-10;q<=10;q++){let B=q*.132;y(Ue,9.35*vt(B),4.36,-15.1+9.35*St(B),1.13,1.03,.22,B),y(3360339,9.35*vt(B),1.48,-15.1+9.35*St(B),1.08,2.86,.21,B)}F(0,-11,16,10),H("\u6587 \u534E \u697C",0,5.44,-5.56,6.7,1.18,16769443),H("\u8D35\u5DDE\u8D22\u7ECF\u5927\u5B66",.9,18.58,-16.2,13.8,2.27,8921898);let[z,U]=g(-6.9,-16.2);m(z,18.58,U,1.04,-Ee);for(let q=-7;q<=7;q++)y(Xn,q,17.86,-16.35,.05,2.64,.05);let[V,Z]=g(0,0);c(new xe(1,1,1,96),12960698,V,-4.48,Z,27,9.06,18,-Ee);for(let q=-36;q<36;q++){let B=q*Math.PI/72,i1=(q+1)*Math.PI/72,X=27*vt(B),W=18*St(B),t1=27*vt(i1),s1=18*St(i1);if(Math.abs(X+t1)<14)continue;let d1=Math.atan2(s1-W,t1-X),h1=Math.hypot(t1-X,s1-W);y(9868174,(X+t1)/2,-4.96,(W+s1)/2,h1+.05,10,.34,-d1),y(Co,(X+t1)/2,.09,(W+s1)/2,h1+.06,.22,.4,-d1),y(Xn,X,.57,W,.073,1.09,.073);for(let $1 of[.51,1.06])y(Xn,(X+t1)/2,$1,(W+s1)/2,h1+.09,.073,.073,-d1);Math.abs(X)<25&&s(...g((X+t1)/2,(W+s1)/2),h1,.12,Ee+d1)}y(12960698,0,-.35,17.6,14.2,.81,.92);for(let q=-12;q<=12;q++){let B=17.9*Math.sqrt(1-(q/13)**2);y(9013122,q*2,.056,B/2,.024,.008,B)}for(let[q,B,i1,X,W]of oa){let t1=(B-q)/6,s1=(i1-X)/6;for(let d1=0;d1<6;d1++){let h1=q+d1*t1,$1=i1-Qn-d1*s1;for(let O1=0;O1<=W;O1++){let H1=O1===W?t1*.22:t1*.78/W,C=h1+O1*t1*.78/W+H1/2,Ut=$1-O1*s1/W;y(O1===W?15591641:12106688,0,Ut-5+.05,C,aa,10,H1+.006),y(O1===W?13024421:8817810,0,Ut+.044,C+H1*.46,aa,.025,.027);for(let q1 of[-1,1])y(9013375,q1*7.22,Ut-4.88,C,.45,10.21,H1+.025),O1%3===0&&y(4739666,q1*7.22,Ut+.62,C,.055,.9,.055)}for(let O1 of[-1,1]){let H1=(C,Ut)=>{let[q1,z1]=g(O1*7.22,C);return h(q1,Ut+1.07,z1)};e(Xn,H1(h1,$1),H1(h1+t1*.78,$1-s1),.069),e(Xn,H1(h1+t1*.78,$1-s1),H1(h1+t1,$1-s1),.069)}}for(let d1 of[-1,1])s(...g(d1*7.24,(q+B)/2),.32,B-q,Ee)}}function S({x:$,z:g,w:y,d:F}){let H=y*.46,w=F*.406,N=(P,z,U,V)=>c(new xe(1,1,1,80),P,$,z,g,H*V,U,w*V);N(13268314,-.1,.28,1.21),N(Eu,6.4,12.8,1),N(6446422,13.09,.66,1.06),N(15062717,13.59,.57,1.14),N(Le,13.96,.24,1.151),N(11382433,14.19,.25,1.107),N(6585217,14.38,.24,.6);for(let P=0;P<64;P++){let z=P*Me/32,U=H*vt(z),V=w*St(z),Z=Math.atan2(w*vt(z),H*St(z)),q=Math.hypot(H*St(z),w*vt(z))*Me/32;d($+U*.937,g+V*.937,q*1.08,3.8,-Z),Math.abs(vt(z))<.821&&(p($+U*1.006,g+V*1.006,Z,q+.01,3.6,8.54,2,6,2378074),t(Ue,$+U*1.01,1.63,g+V*1.01,.8,2.97,.14,Z)),t(12301740,$+U*1.01,3.42,g+V*1.01,q+.02,.19,.13,Z),t(11182996,$+U*1.01,12.34,g+V*1.01,q+.02,.29,.15,Z),t(12890772,$+U*1.079,13.1,g+V*1.079,.074,.31,3.26,Z)}for(let P of[-1,1]){for(let z=0;z<4;z++){let U=P*(.38+z*.26),V=$+vt(U)*(H+2.2),Z=g+St(U)*(w+2.8);n(V,Z,.56)}t(x3,$+P*(H+.8),3.5,g,4,7,15),t(Ue,$+P*(H+2.85),4.5,g,.13,2.5,12),d($+P*(H+.8),g,4,15),M($,g+P*(w+.41),P===1?0:Me,6.8,"\u4F53\u80B2\u9986")}}function I({x:$,z:g}){Tu({box:t,col:o,sign:i,put:c,tree:n,mark:d,scene:l,vec:h,bar:e},$,g)}let A={1:R,39:T,47:_,54:S,69:I};return $=>A[$.id]?(A[$.id]($),!0):!1}var ms=class n extends nt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new qt;let i=this,s=e.color!==void 0?new A1(e.color):new A1(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Ge,u=new G,d=new G,f=new G,x=new rt,v=new G(0,0,-1),m=new ft,p=new G,M=new G,_=new ft,T=new rt,R=this.camera,S=new Ce(r,o,{samples:l,type:di}),I=new jt({name:c.name!==void 0?c.name:"unspecified",uniforms:_l.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=S.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=T,this.material=I,this.onBeforeRender=function(A,$,g){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(g.matrixWorld),x.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),x.extractRotation(g.matrixWorld),v.set(0,0,-1),v.applyMatrix4(x),v.add(f),M.subVectors(d,v),M.reflect(u).negate(),M.add(d),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(x),R.up.reflect(u),R.lookAt(M),R.far=g.far,R.updateMatrixWorld(),R.projectionMatrix.copy(g.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(R.projectionMatrix),T.multiply(R.matrixWorldInverse),T.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let y=R.projectionMatrix;_.x=(Math.sign(m.x)+y.elements[8])/y.elements[0],_.y=(Math.sign(m.y)+y.elements[9])/y.elements[5],_.z=-1,_.w=(1+y.elements[10])/y.elements[14],m.multiplyScalar(2/m.dot(_)),y.elements[2]=m.x,y.elements[6]=m.y,y.elements[10]=m.z+1-a,y.elements[14]=m.w,i.visible=!1;let F=A.getRenderTarget(),H=A.xr.enabled,w=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(S),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render($,R),A.xr.enabled=H,A.shadowMap.autoUpdate=w,A.setRenderTarget(F);let N=g.viewport;N!==void 0&&A.state.viewport(N),i.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}};ms.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Fl(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Tt,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=bu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let x=bu(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function bu(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new kt(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let v=h.getComponent(d,x);a.setComponent(d+u,x,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var c1=n=>document.getElementById(n),_t=Math.PI,Ri=2*_t,{sin:J1,cos:lt,abs:Dt,hypot:ot}=Math,en=as.clamp,kl=1958;function Ln(){return kl=Math.imul(kl,1664525)+1013904223>>>0,kl/4294967296}var Ru=n=>n[Math.floor(Ln()*n.length)],Wn=new mo({antialias:!0,canvas:c1("view"),alpha:!1});Wn.shadowMap.enabled=!0;Wn.shadowMap.type=hl;var yt=new xo,W1=new qt(56,1,.04,650),zn=(n,t,e)=>new G(n,t,e);yt.fog=new go(11849690,.00345);var We=new ko(16773080,3.01),Pu=new Fo(14741759,12957863,1.51);yt.add(Pu,We,We.target);We.castShadow=!0;Object.assign(We.shadow.camera,{left:-48,right:48,bottom:-48,top:48,near:1,far:240});We.shadow.mapSize.set(2048,2048);We.shadow.normalBias=.026;We.shadow.bias=-19e-5;var{shade:M3,sky:Lo,capture:v3,surface:Ll,glasses:_3,glassMat:I3,kind:T3}=_u(yt,Wn),Do=[],Gu=()=>{},sr=[],Fe=0,Vu=new Be,Hl={},E3=Ll(new ae({vertexColors:!0,side:Wt}));function Ms(n,t,e,i,s,r=1,o=1,a=1,c=0){let l=n.index?n.toNonIndexed():n.clone();l.deleteAttribute("uv"),l.scale(r,o,a),typeof c=="number"?l.rotateY(c):l.applyQuaternion(c),l.translate(e,i+Fe,s);let h=new A1(t),u=l.attributes.position.count,d=new Float32Array(u*3);for(let x=0;x<u;x++)h.toArray(d,x*3);l.setAttribute("color",new kt(d,3));let f=T3(t);l.setAttribute("kind",new kt(new Float32Array(u).fill(f),1)),f===8?Do.push(l):sr.push(l),sr.length>2200&&Ai()}function Ai(n=!0){if(Do.length){let e=new nt(Fl(Do),I3);_3.push(e),yt.add(e),Do=[]}if(!sr.length)return;let t=new nt(Fl(sr),E3);t.castShadow=n,t.receiveShadow=n,yt.add(t),sr=[]}function Jt(n,t,e,i,s,r,o,a=0){Ms(Vu,n,t,e,i,s,r,o,a)}function zt(n,t,e,i,s,r,o,a=10,c=0){Ms(new xe(s,r,o,a),n,t,e,i,1,1,1,c)}function ys(n,t,e,i,s,r,o,a=0){Ms(Hl[a]??(Hl[a]=new So(1,a)),n,t,e,i,s,r,o,Ln()*Ri)}function le(n,t,e,i,s=i){let r=e.clone().sub(t),o=t.clone().lerp(e,.5);Ms(Vu,n,o.x,o.y,o.z,i,r.length(),s,new ge().setFromUnitVectors(zn(0,1,0),r.normalize()))}function Bo(n,t,e,i,s,r,o="#91342c",a=0){let c=document.createElement("canvas");c.width=768,c.height=144;let l=c.getContext("2d");l.textAlign="center",l.textBaseline="middle",l.font='bold 110px "STKaiti","Songti SC",serif',l.fillStyle=o,l.fillText(n,384,74,751);let h=new ne(c);h.colorSpace=Rt;let u=new nt(new be(s,r),new je({map:h,transparent:!0,depthWrite:!1}));u.position.set(t,e+Fe,i),u.rotation.y=a,yt.add(u)}var No=ms.ReflectorShader,S3={...No,uniforms:{...No.uniforms,tm:{value:0},tint:{value:new A1(2382424)}},vertexShader:"varying vec2 pos;"+No.vertexShader.replace("vUv =","pos=position.xy;vUv ="),fragmentShader:"varying vec2 pos; uniform float tm; uniform vec3 tint;"+No.fragmentShader.replace(/vec4 base = texture2DProj[^]*?1\.0 \);/,`
 vec2 p=pos;
 float a=sin(p.y*13.+sin(p.x*2.2+tm)*1.6+tm*2.)*.5+sin(p.y*27.+p.x*.7+tm*2.7+sin(p.x*2.+p.y*4.+tm))*.28+sin(p.y*47.-tm*1.5+p.x*2.)*.22;
 vec2 uv=vUv.xy/vUv.w+vec2(.0015,.006)*a;
 vec3 base=texture2D(tDiffuse,uv).rgb;
 float sparkle=smoothstep(.94,.99,a)*.24;
 gl_FragColor=vec4(mix(tint,base,clamp(.23+.009*vUv.w,.31,.77))+sparkle+vec3(.012,.020,.022)*a,1.);`)},vn=new ms(new be(1,1),{shader:S3,textureWidth:1024,textureHeight:768,multisample:0,clipBias:.002});vn.rotation.x=-_t/2;vn.position.set(460,-.54,0);yt.add(vn);var gs=10430749,Oo=12992039,Ti=8398111,qn=16104787,ql=2704209,rr=16772047;function Cu(n,t,e,i){let s=ot(e-n,i-t),r=Math.ceil(s/1.9),o=(e-n)/s,a=(i-t)/s,c=(l,h)=>zn(n+l*o,h,t+l*a);for(let l=0;l<=r;l++){let h=l*s/r,u=n+o*h,d=t+a*h;if(Jt(gs,u,.59,d,.14,1.18,.14),Jt(Ti,u,.135,d,.2,.18,.2),Jt(qn,u,1.12,d,.16,.045,.16),zt(Oo,u,1.225,d,.06,.153,.12,4,_t/4),l==r)break;let f=h+s/r/2;for(let x of[-1,1])le(gs,c(f+x*.29,.24),c(f+x*.29,.87),.05),le(Oo,c(f,.86),c(f+x*.287,.55),.046),le(Oo,c(f,.24),c(f+x*.287,.55),.046)}for(let l of[.2,.55,.87,1.03])le(l===1.03?Oo:gs,c(0,l),c(s,l),l===1.03?.105:.057,l===1.03?.11:.057)}var En=[],Jo=[],sn=[];var Nu=[];function hr(n,t,e,i,s=0){En.push({x:n,z:t,w:e/2+.28,d:i/2+.28,c:lt(s),s:J1(s)})}function b3(n,t,e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[c,l]=e[r];a>t!=l>t&&n<(c-o)*(t-a)/(l-a)+o&&(i=!i)}return i}function Ui(n,t,e,i=0){let s=n-e.x,r=t-e.z;return Dt(s*e.c+r*e.s)<e.w+i&&Dt(-s*e.s+r*e.c)<e.d+i}function In(n,t,e){let i=n-e.x,s=t-e.z,r=en((i*e.dx+s*e.dz)/e.ll,0,1);return ot(i-r*e.dx,s-r*e.dz)}var ur=(n,t)=>ye.some(e=>n>=e.left&&n<=e.right&&t>=e.top&&t<=e.bottom&&b3(n,t,e.pts)),R3=tu(),Gl=[],Ou=Jh(Ll(new ae({color:9747812}),!1,!0));Ou.receiveShadow=!0;yt.add(Ou,eu());for(let n of ye){Fe=n.base;let t=new qs(n.pts.map(([o,a])=>new x1(o,-a))),e=new Ro(t),i=new nt(e,new ae({color:4225399,side:Wt}));i.position.y=Fe-.54,i.rotation.x=-_t/2,yt.add(i),Gl.push(i);let s=n.pts.map(o=>o[0]),r=n.pts.map(o=>o[1]);Object.assign(n,{left:Math.min(...s),top:Math.min(...r),right:Math.max(...s),bottom:Math.max(...r)});for(let o=0;o<n.pts.length;o++){let[a,c]=n.pts[o],[l,h]=n.pts[(o+1)%n.pts.length];Jt(12168594,(a+l)/2,-.42,(c+h)/2,ot(a-l,c-h)+.13,.85,.23,-Math.atan2(h-c,l-a))}}Fe=0;var nr=[[tn(424),De(751)],[tn(424),De(767)],[tn(447),De(767)],[tn(447),0],[0,0],[tn(493),0],[tn(493),De(769)],[tn(550),De(769)]];ie.push({name:"\u4E5D\u66F2\u6865",w:4.35,pts:nr});for(let n of ie){let t=n.name.endsWith("\u6865"),e=n.w>5&&!n.name.includes("\u5E7F\u573A")&&!n.name.includes("\u4E2D\u8F74"),i=n.w,s=t?.067:e?.012:.025;for(let r=1;r<n.pts.length;r++){let[o,a]=n.pts[r-1],[c,l]=n.pts[r],h=c-o,u=l-a,d=ot(h,u),f=Math.atan2(u,h),x={x:o,z:a,dx:h,dz:u,ll:d*d,w:i,name:n.name};if(sn.push(x),t&&Nu.push(x),!t)continue;Fe=wt(o,a);let v=n.name==="\u4E5D\u66F2\u6865"?15118462:e?7503493:14340024;if(Jt(v,o+h/2,s-.13,a+u/2,d+.11,.26,i,-f),n.name==="\u4E5D\u66F2\u6865")for(let[m,p]of[[o,a],[c,l]])Jt(v,m,s-.073,p,i,.147,i);else r>1&&zt(v,o,s-.074,a,i/2,i/2,.147,18);if(t){for(let m of[-1,1]){let p=m*(i/2-.104)*J1(f),M=-m*(i/2-.104)*lt(f);if(n.name!=="\u4E5D\u66F2\u6865"){let _=(R,S)=>zn(o+p+lt(f)*R,S,a+M+J1(f)*R);hr(o+h/2+p,a+u/2+M,d-1.6,.32,f);let T=Math.ceil((d-2)/3);le(12828078,_(.8,.24),_(d-.8,.24),.32,.31);for(let R of[.58,1.04])le(6385521,_(.8,R),_(d-.8,R),.095,.11);for(let R=0;R<=T;R++){let S=_(.9+(d-1.8)*R/T,.63);Jt(14078664,S.x,S.y,S.z,.23,1.11,.29,-f)}}}if(n.name==="\u4E5D\u66F2\u6865")for(let m=2.13;m<d-2.13;m+=.38)Jt(12027489,o+m*lt(f),s+.004,a+m*J1(f),.016,.008,i-.12,-f)}}}Fe=0;Ai();for(let n of[-1,1]){let t=nr.map(([e,i],s)=>{let r=h=>{let[u,d]=nr[h],[f,x]=nr[h+1];return[Math.sign(d-x)*n*2.04,Math.sign(f-u)*n*2.04]},[o,a]=r(Math.max(0,s-1)),[c,l]=r(Math.min(s,nr.length-2));return[e+(o||c),i+(a||l)]});for(let e=1;e<t.length;e++){let[i,s]=t[e-1],[r,o]=t[e];Cu(e===5?3.33:i,s,e===4?-3.33:r,o)}}Ai();var A3=yt.children.length;zt(7693397,0,-.42,0,4.3,4.6,.95,24);zt(16242851,0,.022,0,4.33,4.4,.14,24);zt(12887174,0,.081,0,3.52,3.67,.046,12);var ce=(n,t,e)=>zn(t*lt(n*Ri/6),e,t*J1(n*Ri/6));for(let n=0;n<6;n++){let t=ce(n,3.16,0),{x:e,z:i}=t;hr(e,i,.29,.29),zt(gs,e,1.95,i,.155,.178,3.85,14);for(let r of[.2,3.35,3.64])zt(r===.2?6640210:Ti,e,r,i,.24,.23,.32,12);for(let r of[.4,3.14,3.22,3.5])zt(qn,e,r,i,.19,.19,.048,12);if(le(Ti,ce(n,3.16,3.67),ce(n+1,3.16,3.67),.27,.37),le(qn,ce(n,3.16,3.45),ce(n+1,3.16,3.45),.11,.05),n!==1&&n!==4){let r=ce(n,3.78,0),o=ce(n+1,3.78,0);Cu(r.x,r.z,o.x,o.z),le(Ti,ce(n,3.48,.45),ce(n+1,3.48,.45),.39,.15)}let s=ce(n,3.83,0);zt(Ti,s.x,3.83,s.z,.023,.023,.73),ys(16730145,s.x,3.28,s.z,.206,.28,.206,1);for(let r of[3.02,3.54])zt(qn,s.x,r,s.z,.114,.114,.073);zt(gs,s.x,2.89,s.z,.025,.047,.25)}function Du(n,t,e,i){let s=(r,o,a)=>{let c=t*(1-a*.94),l=n+e*(.14*a+.86*a*a)+.55*(1-a)**3*(2*o-1)**6;return ce(r,c,l).lerp(ce(r+1,c,l),o)};for(let r=0;r<6;r++){let o=[];for(let l=0;l<=16;l++)for(let h=0;h<7;h++){let u=s(r,l/16,h/7),d=s(r,l/16,(h+1)/7);if(l<16){let f=s(r,(l+1)/16,h/7),x=s(r,(l+1)/16,(h+1)/7);for(let v of[u,d,f,f,d,x])o.push(...v.toArray());h||(le(rr,u,f,.135,.17),le(Ti,u.clone().setY(u.y-.15),f.clone().setY(f.y-.15),.14))}l!==16&&le(l?12206643:rr,u,d,l?.046:.135)}let a=new Tt;a.setAttribute("position",new Q1(o,3)),a.computeVertexNormals(),Ms(a,6629418,0,0,0),le(rr,s(r,0,0),ce(r,t+.28,n+.94),.127);let c=ce(r,t+.28,n+.99);ys(qn,c.x,c.y,c.z,.118,.16,.118)}}Du(4,4.95,1.96);zt(gs,0,5.3,0,1.87,1.98,1.41,6,_t/6);zt(qn,0,5.57,0,2.13,2.12,.085,6,_t/6);Du(5.87,3.37,2.11);zt(Ti,0,8.15,0,.11,.25,.92);ys(qn,0,8.57,0,.19,.25,.19,1);zt(qn,0,8.93,0,0,.107,.57);Jt(ql,0,3.61,2.93,1.76,.62,.12);Bo("\u9F0E \u65B0 \u6E56",0,3.61,3.004,2.34,.53,"#ffdb89");Ai();for(let n of yt.children.slice(A3))n.rotation.y=_t/2,n.position.applyAxisAngle(zn(0,1,0),_t/2);for(let n of En)[n.x,n.z]=[n.z,-n.x];var Xu={\u98DF\u5802:"#d55b34",\u5BBF\u820D:"#d79a31",\u6559\u5B66:"#3769a1",\u573A\u9986:"#367c87",\u8FD0\u52A8:"#748959",\u6821\u95E8:"#735e98",\u751F\u6D3B:"#b28767",\u98CE\u666F:"#238e81"},wl=new Map;function U3(n){if(wl.has(n))return wl.get(n);let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=(u,d,f,x,v)=>{e.fillStyle=v,e.fillRect(u,d,f,x)},s=n==="\u98DF\u5802",r=n==="\u5BBF\u820D",o=n==="glass",a=n==="lib",c=n==="\u573A\u9986";if(i(0,0,256,256,o?"#2d5567":a?"#d2c6ac":r?"#e8b572":s?"#f6e4c9":c?"#e5daca":"#bc5839"),a)for(let u=0;u<4;u++)for(let d=0;d<4;d++)i(d*64,u*64,63,62,Ru(["#f1e8d7","#a9babb","#d3dadd","#e3dbca"]));else if(o)for(let u=0;u<4;u++)i(u%2*128,Math.floor(u/2)*128,125,125,Ru(["#537e91","#78a5b8","#547d96"]));else{i(0,0,256,9,"#ffefd6"),i(0,10,256,8,"#0002");let u=s||c?222:165,d=(256-u)/2;i(d-5,44,u+10,152,"#6f4c3a"),i(d,49,u,144,"#273e52");for(let f=0;f<3;f++)i(d+5+f*u/3,56,u/3-8,126,"#739eb1"),i(d+5+f*u/3,56,u/3-8,29,"#4d7187");i(d-10,193,u+20,10,"#fff3d8"),i(d-10,203,u+20,9,"#0002"),r&&(i(0,189,256,51,"#b08d76"),i(0,10,14,232,"#ffe5c3"),i(0,233,256,23,"#a45134"))}let l=new ne(t);l.colorSpace=Rt,l.wrapS=l.wrapT=gn,l.anisotropy=4;let h=Ll(new ae({map:l}),!0);return wl.set(n,h),h}function $3(n,t,e,i,s,r,o){let a=r*3.1;hr(n,t,e,i,s),Jo.push({x:n,z:t,w:e,d:i,a:s,t:o});let c=new Be(e,a,i),l=c.attributes.uv;for(let u=0;u<l.count;u++){let d=u<8?i:e;l.setXY(u,l.getX(u)*Math.max(1,Math.round(d/3.32)),l.getY(u)*r)}let h=new nt(c,U3(o));h.position.set(n,a/2+Fe,t),h.rotation.y=-s,h.castShadow=h.receiveShadow=!0,yt.add(h),Jt(16051418,n,a,t,e+.72,.37,i+.72,-s),Jt(o==="\u5BBF\u820D"?10440503:4740966,n,a+.32,t,e+.22,.36,i+.22,-s),Jt(14996924,n,.35,t,e+.1,.74,i+.1,-s);for(let u of[-1,1])for(let d of[-1,1])Jt(16772559,n+u*e/2*lt(s)-d*i/2*J1(s),a/2,t+u*e/2*J1(s)+d*i/2*lt(s),.27,a,.27,-s)}var or=new Map,F3=U1.filter(n=>n.shape==="court"||n.shape==="track");function Lu(n,t,e){return F3.some(i=>{let s=n-i.x,r=t-i.z,o=lt(i.a),a=J1(i.a);return Dt(o*s+a*r)<i.w*.5+e&&Dt(o*r-a*s)<i.d*.5+e})}function dr(n,t,e){if(Lu(n,t,3.8))return;let i=[Math.floor(n/84),Math.floor(t/84)].join("/");or.has(i)||or.set(i,[]),or.get(i).push([n,t,e])}var k3=Su({tree:dr,box:Jt,bar:le,sign:Bo,block:hr,footprints:Jo,col:zt,rock:ys,put:Ms,scene:yt,vec:zn});function H3(n){if(k3(n))return;let{x:t,z:e,w:i,d:s,type:r,a:o,shape:a,floors:c}=n,l=(R,S)=>[t+R*lt(o)-S*J1(o),e+R*J1(o)+S*lt(o)];function h(R,S,I,A,$=c,g=r,y=0){let[F,H]=l(R,S);$3(F,H,I,A,o+y,$,g)}function u(R,S,I,A,$,g,y){let[F,H]=l(S,A);Jt(R,F,I,H,$,g,y,-o)}function d(R,S,I,A,$,g,y="#fff8da",F=0){let[H,w]=l(S,A);Bo(R,H,I,w,$,g,y,F-o)}if(a==="gate"){for(let R of[-6.4,6.4]){u(5391946,R,.8,0,2.3,1.6,2.6);for(let S=1.62;S<5.5;S+=.61)u(15525593,R,S,0,2.15,.586,2.55);hr(...l(R,0),2.2,2.65,o)}u(ql,0,5.25,0,15.1,1.44,1.7),d(n.name,0,5.25,.88,7.5,1.27),d(n.name,0,5.25,-.88,7.5,1.27,"#fff8da",_t);return}if(a==="track"||a==="court"){let R=document.createElement("canvas");R.width=700,R.height=1e3;let S=R.getContext("2d");if(S.fillStyle=a==="track"?"#c9654c":"#c97551",S.fillRect(0,0,700,1e3),S.strokeStyle="#fff5e6",S.lineWidth=3,a==="track"){for(let $=0;$<7;$++)S.beginPath(),S.roundRect(15+$*14,14+$*14,670-$*28,972-$*28,300-$*14),S.stroke();S.fillStyle="#58955c",S.fillRect(113,171,474,658),S.strokeRect(116,178,468,644),S.strokeRect(116,178,468,322);for(let $ of[178,724])S.strokeRect(239,$,222,98);S.beginPath(),S.arc(350,500,78,0,Ri),S.stroke()}else for(let $=0;$<2;$++)for(let g=0;g<2;g++)S.strokeRect($*350+10,g*500+10,330,480),S.beginPath(),S.arc($*350+175,g*500+250,58,0,Ri),S.stroke();let I=new ne(R);I.colorSpace=Rt;let A=new nt(new be(i,s),new ae({map:I}));A.rotation.order="YXZ",A.rotation.x=-_t/2,A.rotation.y=-o,A.position.set(t,.02+Fe,e),A.receiveShadow=!0,yt.add(A);return}let f=Math.min(8,s*.28),x=s/2-f/2;if(["H","E","C","group"].includes(a)){for(let R of[-1,1])h(0,R*x,i,f);a==="E"&&h(0,0,i,f),a!=="group"&&h((a==="H"?r==="\u5BBF\u820D"?.22:0:a==="C"?-.42:.42)*i,0,Math.min(i*.19,6),s-2*f,Math.max(2,c-1))}else a==="Z"||a==="T"?(h(0,-s*.36,i,s*.28),h(0,s*.12,i*.29,s*.75),a==="Z"&&h(-i*.25,s*.38,i*.52,s*.24)):h(0,0,i,s);if(r==="\u5BBF\u820D"||r==="\u98DF\u5802"){let R=r==="\u5BBF\u820D",S=Math.max(1,Math.round(i/3.32)),I=i/S;for(let A of[-1,1]){let $=s/2,g=(y,F,H,w,N,P,z)=>u(y,F,H,A*($+w),N,P,z);for(let y=1;y<c;y++){let F=y*3.1;if(g(15656406,0,F+.13,.23,i+.1,.22,R?1.02:.61),R){g(6374971,0,F+1.24,.675,i,.052,.05),g(16182746,0,F+.52,.66,i,.56,.097);for(let H=0;H<=S*6;H++)g(5392964,H*I/6-i/2,F+.99,.68,.024,.49,.03)}}for(let y=0;y<=S;y++){let F=y*I-i/2;if(g(R?15326923:11905434,F,c*1.55+1.55,.21,R?.16:.22,c*3.1-3.1,R?.93:.56),R&&y<S){for(let H=1;H<c;H++)if((H*3+y+n.id)%4!==0){let w=F+.52,N=H*3.1+2.53;g(13816264,w,N,.19,.81,.47,.43),g(7174003,w-.13,N,.42,.33,.329,.024);for(let P=-2;P<=2;P++)g(12106156,w-.13,N+P*.06,.441,.33,.019,.02)}}}}}let v=r==="\u98DF\u5802",m=a==="T"?0:a==="Z"?-i*.23:0,p=Math.min(i*.93,v?14:10),M=s/2+.12,_=v?10957600:r==="\u5BBF\u820D"?1333596:3032413;u(2704468,m,1.57,M,p*.63,3.14,.28);for(let R=-2;R<=2;R++){let S=m+p*.116*R;if(u(5539225,S,1.52,M+.16,p*.108,2.82,.07),u(3161927,S,2.41,M+.219,p*.11,.052,.062),u(15196109,S,1.15,M+.216,p*.11,.064,.037),Math.abs(R)<2)for(let I of[-1,1])u(12895935,S+I*.126,1.14,M+.28,.035,.63,.055)}u(rr,m,3.16,M+.94,p+.4,.26,2.7),u(_,m,3.92,M+2.22,p+.15,1.35,.28),u(11576460,m,4.62,M+2.22,p+.32,.062,.46),d(n.name,m,3.92,M+2.371,Math.min(p*.87,Math.max(6.45,n.name.length*1.49)),1.21);for(let R of[-1,1]){let S=m+R*(p*.39);u(15129023,S,1.61,M+.28,.98,3.2,.71),u(7498589,S,.29,M+.28,1.05,.58,.77),u(3293515,S,1.84,M+.65,.52,.62,.06),d(String(n.id).padStart(2,"0"),S,1.86,M+.688,1.91,.42)}let T=n.terrace!=null?2.9:r==="\u5BBF\u820D"?6:9;if(u(14404528,m,-.047,M+T*.5,p+2,.13,T),v){for(let R of[-1,1]){u(11705473,R*(p*.5+1.27),.31,M+4.36,1.04,.61,6.4);for(let S=0;S<8;S++){let[I,A]=l(R*(p*.5+1.27),M+1.7+S*.75);dr(I,A,.197),ys(S%2?16755291:16764075,I,1.16,A,.106,.082,.115)}}for(let R=-3;R<=3;R++)u(R%2?16770223:13981488,R*p/7,3.16,M+2.31,p/7,.39,.42);for(let R of[-1,1]){u(12142632,R*p*.55,2.44,M+1.8,.35,4.88,.36);let[S,I]=l(R*p*.55,M+1.8);ys(16733229,S,3.81,I,.49,.63,.49,1)}u(rr,0,c*3.1+1,0,i+2,.47,s+2)}}for(let n of U1)Fe=n.base,H3(n),Ai();Fe=0;function Wl(n,t){return U1.some(e=>{let i=n-e.x,s=t-e.z,r=i*lt(e.a)+s*J1(e.a),o=-i*J1(e.a)+s*lt(e.a);return e.id===1&&Dt(r)<30&&o>-30&&o<89||[39,47,54].includes(e.id)&&Dt(r)<e.w/2+3&&Dt(o)<e.d/2+4?!0:e.id===69?Dt(r)<47&&Dt(o)<57:e.type==="\u6821\u95E8"?Dt(r)<7&&Dt(o)<24:Dt(r)<(e.type==="\u98DF\u5802"?10:7)&&o>e.d/2-1&&o<e.d/2+19})}var Vl=[];for(let n=0;n<sn.length;n++){let t=sn[n],e=Math.sqrt(t.ll);if(!(t.name.endsWith("\u6865")||t.w<4.7))for(let i of[-1,1])for(let s=4;s<e;s+=8.8){let r=(t.w/2+2.5)*i,o=t.x+(t.dx*s-t.dz*r)/e,a=t.z+(t.dz*s+t.dx*r)/e;ur(o,a)||En.some(c=>Ui(o,a,c,1.8))||sn.some(c=>In(o,a,c)<c.w/2+1.75)||Vl.some(([c,l])=>ot(c-o,l-a)<5.1)||Vl.push([o,a])}}function qu(n,t){Wl(n,t)||ot(n,t)<24||Mn.some(e=>{let i=U1[e.id-1],s=n-i.x,r=t-i.z;return ot(s-e.eye[0],r-e.eye[2])<8})||dr(n,t)}for(let n of Vl)qu(...n);for(let n=0;n<920;n++){let t=-197+1336*Ln(),e=-470+915*Ln();ur(t,e)||En.some(i=>Ui(t,e,i,4))||sn.some(i=>In(t,e,i)<i.w/2+4)||U1.some(i=>ot(t-i.x,e-i.z)<Math.max(i.w,i.d)*.7+3)||qu(t,e)}for(let n of ye.slice(0,1))for(let t=0;t<n.pts.length;t++){let[e,i]=n.pts[t],[s,r]=n.pts[(t+1)%n.pts.length],o=ot(e-s,i-r);for(let a=1;a<o;a+=1.23){let c=e+(s-e)*a/o,l=i+(r-i)*a/o,h=a%13<1.24?.81:.17+.1*Ln();for(let u of[1,-1]){let d=c+u*2.7*(r-i)/o,f=l-u*2.7*(s-e)/o;ur(d,f)||Wl(d,f)||En.some(x=>Ui(d,f,x,2))||sn.some(x=>In(d,f,x)<x.w/2+1.65)||Math.sin(a*.37+t*5)>.18&&dr(d,f,h)}}}for(let n=0;n<2400;n++){let t=95+Ln()*628,e=-305+Ln()*690;wt(t,e)<8||sn.some(i=>In(t,e,i)<i.w/2+3)||dr(t,e,.75+Ln()*.72)}Ai(!1);M3.value=ou(Jo,or);var Au=new Set;for(let n of sn){if(!n.name.endsWith("\u8DEF")||Au.has(n.name)||Math.sqrt(n.ll)<16)continue;let t=Math.atan2(n.dx,n.dz),e=n.w/2+1.15,i=n.x+n.dx*.48+lt(t)*e,s=n.z+n.dz*.48-J1(t)*e;if(!(ur(i,s)||Lu(i,s,2)||Wl(i,s)||En.some(r=>Ui(i,s,r,1.6))||sn.some(r=>r!==n&&In(i,s,r)<r.w/2+1.85))){Fe=wt(i,s),Au.add(n.name),zt(ql,i,1.65,s,.056,.086,3.3),Jt(1991261,i,3.1,s,3.62,.94,.17,t);for(let r of[-1,1])Bo(n.name,i+.104*r*J1(t),3.1,s+.104*r*lt(t),4.96,.84,"#ffffff",t+(r===1?0:_t))}}Ai();var Cl=(n,t,e=0)=>n>-252&&n<1120&&t>-568&&t<De(1900)&&!En.some(i=>Ui(n,t,i,e))&&(!ur(n,t)||ot(n,t)<3.46||Nu.some(i=>In(n,t,i)<i.w*.5-.32));function w3(n){let t=n.shape==="gate"?[0]:[0,_t,-_t/2,_t/2],e=null;for(let i of t)for(let s of[1.49,1.2,1,.93,.82,.74,.65,.52,.35,.12]){let r=n.a+i,o=(Dt(J1(i))>.5?n.w:n.d)*.5+s*8.5,a=n.x-o*J1(r),c=n.z+o*lt(r);if(n.shape==="arc"&&(a=n.x+8.8,c=n.z+6.6),n.id===69&&(a=n.x-53,c=n.z+2),n.id===47&&(a=n.x-13,c=n.z-13),n.id===54&&(a=n.x,c=n.z+33.6),!Cl(a,c,.3)||i===0&&(n.type==="\u5BBF\u820D"||n.type==="\u98DF\u5802")&&[.3,.55,.78].some(u=>!Cl(a+J1(r)*s*8.5*u,c-lt(r)*s*8.5*u)))continue;let l=n.id===69?_t*.5:n.id===47?_t*.75:r,h=(i===0?6:i===_t?2:0)+s*4;for(let u=1;u<=7;u++)En.some(d=>Ui(a-u*J1(l),c+u*lt(l),d,.05))&&(h-=.13);(!e||h>e.score)&&(e={x:a,z:c,yaw:l,score:h})}if(!e)throw Error("\u65E0\u6CD5\u8BBE\u7F6E\u5230\u8FBE\u70B9 "+n.name);return e}for(let n of U1)n.spawn=w3(n);U1.push({name:"\u4E5D\u66F2\u6865",id:80,type:"\u98CE\u666F",zone:"\u897F\u533A",x:17.5,z:De(769),spawn:{x:17.5,z:De(769),yaw:-_t/2-.19},note:"\u6CBF\u9F0E\u65B0\u6E56\u7684\u7EA2\u680F\u8F6C\u8FC7\u51E0\u9053\u5F2F\uFF0C\u5C31\u80FD\u5230\u6E56\u5FC3\u4EAD\u3002"},{name:"\u6E56\u5FC3\u4EAD",id:81,type:"\u98CE\u666F",zone:"\u897F\u533A",x:0,z:0,spawn:{x:1.65,z:0,yaw:-_t/2},note:"\u8F6C\u8EAB\u5411\u4E1C\uFF0C\u53EF\u4EE5\u770B\u5230\u9F0E\u65B0\u6E56\u4E1C\u5357\u5CB8\u7684\u56FE\u4E66\u9986\u3002"});var Uu=U1.map(n=>[n.name,n.spawn.x,n.spawn.z,n.note||n.zone+" \xB7 "+n.type]);Mn.push({id:47,title:"\u82B1\u6EAA\u5168\u666F",eye:[362,860,799],air:[362,1240,30],aim:[362,5,118],hint:"\u897F\u533A\u5728\u5DE6\uFF0C\u4E1C\u533A\u5728\u53F3\u3002\u62D6\u52A8\u73AF\u770B\u4E2D\u90E8\u5C71\u5CAD\u4E0E\u5317\u4FA7\u6CB3\u8C37\u3002"});var qe=!0,it=-1,Si=!1,zl=0,Yl=0,qo=1;function Wu(){qe=!qe,ea(),qe||(Tn=en(Tn,-.225,.72)),c1("perspective").firstChild.textContent=qe?"\u7B2C\u4E00\u4EBA\u79F0 ":"\u7B2C\u4E09\u4EBA\u79F0 ",Zl(qe?"\u5DF2\u5207\u6362\u5230\u7B2C\u4E00\u4EBA\u79F0":"\u5DF2\u5207\u6362\u5230\u7B2C\u4E09\u4EBA\u79F0")}c1("perspective").onclick=Wu;function Ie(n,t=!1){E1&&Ko();let e=n===5;if(W1.near=e?2:.04,W1.far=e?5e3:650,yt.fog.density=e?22e-5:.00345,c1("slope").hidden=n!==2,c1("land").textContent=e?"\u5230\u56FE\u4E66\u9986":n===4?"\u5230\u95E8\u524D":"\u5230\u697C\u524D",fr(),it=n,Si=t,zl=Yl=0,qo=1,document.body.classList.toggle("observing",n>=0),n<0){lr=cr="",ea();return}let i=Mn[n];c1("vname").textContent=i.title;let s=c1("sources").firstElementChild;s.textContent=n===4?"\u6821\u65B9\u95E8\u697C\u5B9E\u62CD \u2197":"\u6821\u65B9\u5B9E\u62CD \u2197",s.href=n===4?"https://www.gufe.edu.cn/__local/7/0E/E0/A2DB28DE39193C64DFB5AD989D7_AD93256C_33212.webp":"https://www.gufe.edu.cn/info/1179/2046.htm",c1("vdesc").textContent=i.hint,c1("vnum").textContent="0"+(n+1)+" / 06",c1("mode").textContent=e?Si?"\u659C\u4FEF\u89C6":"\u6B63\u4FEF\u89C6":Si?"\u5730\u9762\u89C6\u89D2":"\u7A7A\u4E2D\u4FEF\u77B0",c1("here").innerHTML=$i("pin")+(e?"\u82B1\u6EAA\u6821\u533A \xB7 \u5730\u5F62\u603B\u89C8":U1[i.id-1].zone+" \xB7 \u5EFA\u7B51\u5DE1\u6E38")}function P3(){let n=Mn[it],t=U1[n.id-1],e=Si?n.air:n.eye,[i,s,r]=e.map((h,u)=>h-n.aim[u]),o=Math.atan2(i,r)+zl,a=en(Math.atan2(s,ot(i,r))+Yl,it===5?.49:-.37,it===5?1.55:1.38),c=ot(i,s,r)*qo;it===4&&(c*=Math.max(1,1.5/W1.aspect)**.63),it===5&&(c*=Math.max(1,1.43/W1.aspect)**.88);let l=zn(t.x+n.aim[0],t.base+n.aim[1],t.z+n.aim[2]);return W1.position.copy(l).add(zn(c*lt(a)*J1(o),c*J1(a),c*lt(a)*lt(o))),W1.position.y=Math.max(W1.position.y,wt(W1.position.x,W1.position.z)+1.4),W1.lookAt(l),nn.visible=!1,W1.fov=it===5?56:W1.aspect<.9?Math.min(109,2*Math.atan(.61/W1.aspect)*180/_t):56,W1.updateProjectionMatrix(),l}function Wo(n){Ie((it+n+Mn.length)%Mn.length,Si)}var zu="cloud-gufe-stamps-v2",xt=new Set,$u=Cl;function G3(){let n=new Ze,t=16759607,e=2311531,i=16774623,s=16433811,r=3352118,o=[],a=[],c=(h,u,d,f,x=n)=>(x.add(h),h.position.set(u,d,f),h);function l(h,u,d,f,x,v,m,p,M=n){let _=new nt(p===0?new Nn(.5,18,12).scale(x,v,m):new Dn(x,v,m,2,p),new ae({color:h}));return _.castShadow=!0,c(_,u,d,f,M)}l(t,0,1.04,0,.57,.69,.41,.14),l(16767648,0,.78,0,.57,.082,.39,.04),l(t,0,1.35,.055,.694,.25,.54,0),l(s,0,1.651,-.04,.65,.596,.594,.211),l(r,0,1.755,.044,.728,.645,.671,.234),l(r,0,1.904,-.219,.66,.25,.29,.118),l(i,0,2,.012,.812,.43,.746,0),l(e,0,1.938,-.275,.786,.093,.602,0),l(e,0,1.97,.36,.335,.108,.05,.042),l(e,0,2.216,0,.078,.03,.078,0);for(let h of[-1,1]){l(s,.337*h,1.652,0,.112,.164,.114,0),l(r,.146*h,1.676,-.34,.058,.09,.034,0),l(e,.203*h,1.15,0,.081,.545,.476,.04);let u=c(new Ze,h*.15,.787,0),d=c(new Ze,h*.34,1.282,0);o.push(u),a.push(d),l(e,0,-.309,0,.233,.68,.265,.079,u),l(i,0,-.68,-.047,.254,.203,.38,.083,u),l(15431493,0,-.65,.138,.151,.044,.02,.01,u),l(t,0,-.213,0,.214,.53,.244,.104,d),l(s,0,-.505,-.023,.166,.197,.192,0,d),d.rotation.z=.14*h}return l(1388627,0,1.016,.27,.506,.571,.23,.094),l(e,0,1.187,.304,.52,.263,.217,.081),l(4680851,0,.927,.389,.403,.191,.071,.035),l(16573098,0,1.176,.416,.106,.104,.019,.015).rotation.z=.785,yt.add(n),{g:n,move(h,u){for(let d=0;d<2;d++)o[d].rotation.x=J1(h+d*_t)*u*.64,a[d].rotation.x=-J1(h+d*_t)*u*.59;n.rotation.z=J1(h)*u*.037}}}var Yu=G3(),nn=Yu.g,k1=nn.position,he=new Set,xs=-1,Vt=0,Tn=.07,ar=6.33,Pl=0,zo=!1,Yo=0,Zo=0,Fu=performance.now(),ve="",ku;try{he=new Set(JSON.parse(localStorage.getItem(zu)||"[]"))}catch{}function Zl(n){c1("toast").textContent=n,c1("toast").hidden=!1,clearTimeout(ku),ku=setTimeout(()=>c1("toast").hidden=!0,2550)}var E1=null,Hu=56,Qo=0,wu=null;function Zu(){let n=E1?E1.fast:zo;c1("sprint").classList.toggle("active",n),c1("sprint").textContent=E1?n?"\u5E38\u901F":"\u52A0\u901F":n?"\u6B65\u884C":"\u5954\u8DD1"}function Ko(){fr(),E1?(E1=null,W1.near=.04,W1.far=650,W1.fov=Hu,yt.fog.density=.00345,lr=cr="",ju()):(it>=0&&Ie(-1),Hu=W1.fov,E1=new Vo(k1,Vt,U1),ot(k1.x-U1[79].x,k1.z-U1[79].z)<1&&Dt(Vt-U1[79].spawn.yaw)<.08&&(E1.yaw=1.18,E1.pitch=E1.oblique=1.11,E1.fov=72),W1.near=.35,W1.far=4e3,c1("here").innerHTML=$i("pin")+"\u65E0\u4EBA\u673A \xB7 \u81EA\u7531\u822A\u62CD",Qo=0),W1.updateProjectionMatrix();let n=We.shadow.camera,t=E1?185:48;Object.assign(n,{left:-t,right:t,top:t,bottom:-t,far:E1?760:240}),n.updateProjectionMatrix(),document.body.classList.toggle("flying",!!E1),c1("toast").hidden=!0,Zu()}c1("launch").onclick=c1("returnHome").onclick=Ko;c1("gimbal").onclick=()=>E1?.togglePitch();for(let n of["rise","sink"]){let t=c1(n);jl(t,()=>{E1&&!ve&&xt.add(n)},()=>xt.delete(n))}function V3(n,t,e,i){let s=+(xt.has("KeyE")||xt.has("Space")||xt.has("rise"))-+(xt.has("KeyQ")||xt.has("sink"));E1.look((xt.has("ArrowRight")-xt.has("ArrowLeft"))*n*1.55,(xt.has("ArrowDown")-xt.has("ArrowUp"))*n*1.1);let r=E1.update(n,t,e,s,xt.has("ShiftLeft")||xt.has("ShiftRight"),W1);nn.visible=!1,yt.fog.density=27e-5+.00148/(1+(E1.height/119)**1.6);let o=(Math.round(E1.yaw*180/_t)%360+360)%360,a=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(o/45)%8],c=(l,h)=>{l.textContent!==h&&(l.textContent=h)};return c(c1("bearing"),a+" "+String(o).padStart(3,"0")+"\xB0"),c(c1("height"),"\u79BB\u5730 "+Math.round(E1.height)+" m"),c(c1("range"),"\u8DDD\u8D77\u70B9 "+Math.round(ot(r.x-k1.x,r.z-k1.z))+" m"),c(c1("gimbal").firstChild,E1.vertical?"\u6062\u590D\u659C\u62CD":"\u5782\u76F4\u4FEF\u62CD"),i>=Qo&&(ta(),Qo=i+95),r}function C3(n,t,e,i){Vt+=(xt.has("ArrowRight")-xt.has("ArrowLeft"))*n*1.85;let s=xt.has("ShiftLeft")||xt.has("ShiftRight")||zo?10.6:4.45,r=ot(t,e),o=n*s/Math.max(1,r),a=(t*lt(Vt)+e*J1(Vt))*o,c=(t*J1(Vt)-e*lt(Vt))*o,l=k1.x,h=k1.z;$u(l+a,h)&&(k1.x+=a),$u(k1.x,h+c)&&(k1.z+=c);let u=ot(k1.x-l,k1.z-h);if(r>.01){let p=Math.atan2(-a,-c);nn.rotation.y+=Math.atan2(J1(p-nn.rotation.y),lt(p-nn.rotation.y))*Math.min(1,n*16)}Pl+=u*2.88,Yu.move(Pl,u>0?1:0);let d=wt(k1.x,k1.z);k1.y=d+(ot(k1.x,k1.z)<3.62?.116:.052)+(u>0?Dt(J1(Pl))*.092:.006*J1(i*2));let f=ar;for(let p=.6;p<=ar;p+=.18){let M=k1.x-J1(Vt)*p,_=k1.z+lt(Vt)*p;if(En.some(T=>T.w>1&&Ui(M,_,T))){f=p-.12;break}}let x=qe?1.66:Math.max(.65,2.84+f*(Tn-.07));qe&&(f=0);let v=k1.x-J1(Vt)*f,m=k1.z+lt(Vt)*f;return W1.position.set(v,Math.max(wt(v,m)+.6,d+Math.min(x,ot(v,m)<4.6?2.89:8)),m),W1.rotation.set(-Tn,-Vt,0,"YXZ"),nn.visible=f>1.4,k1}function Nl(n){let t=Math.min(.06,(n-Fu)*.001),e=n*.001;Fu=n;let i=Yo+(+xt.has("KeyD")-xt.has("KeyA")),s=Zo+(+xt.has("KeyW")-xt.has("KeyS"));if($e.update(n,!!ve),ve){requestAnimationFrame(Nl);return}let r=E1?V3(t,i,s,n):it>=0?P3():C3(t,i,s,e);Gu(r,!!E1||it===5),Lo.position.copy(W1.position),Lo.material.uniforms.tm.value=e,vn.material.uniforms.tm.value=e,We.target.position.copy(r),We.position.copy($e.sun).multiplyScalar(E1?4:1).add(r),E1||(yt.fog.density=it===5?22e-5:.00345),yt.fog.density*=$e.fog;let o=E1||it===5?-1:ye.findIndex(a=>r.x>a.left-84&&r.x<a.right+84&&r.z>a.top-84&&r.z<a.bottom+84);vn.visible=o>=0,Gl.forEach((a,c)=>a.visible=c!==o),o>=0&&(vn.geometry=Gl[o].geometry,vn.position.set(0,ye[o].base-.54,0)),!E1&&it<0&&ju(),(!E1&&it!==5||wu!==$e.probe)&&(v3(it<0||it===5?r:W1.position,vn,nn,$e.probe),wu=$e.probe),$e.draw(e),Wn.render(yt,W1),requestAnimationFrame(Nl)}var N3={pin:"M19 10Q19 15 12 22Q5 15 5 10A7 7 0 1 1 19 10ZM14 10A2 2 0 1 1 10 10A2 2 0 1 1 14 10",photo:"M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",help:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9C9 5 16 5 15 9Q15 11 12 12V14M12 17V17.3",sun:"M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V3M12 21V23M3 12H1M21 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4",dusk:"M2 17H22M6 21H18M6 17A6 6 0 1 1 18 17M12 3V6M3 7L5 9M21 7L19 9",fold:"M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22",book:"M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21",close:"M6 6L18 18M6 18L18 6",drag:"M5 9A7 7 0 1 1 19 9V15A7 7 0 1 1 5 15ZM12 6V10"};function $i(n){return'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+N3[n]+'"/></svg>'}for(let n of["photo","help","close","fold"])c1(n).innerHTML=$i(n);var $e=Wh({scene:yt,sky:Lo,ambient:Pu,sun:We,lake:vn,camera:W1,icon:$i,reset:fr});c1("drag").innerHTML=$i("drag")+"\u62D6\u52A8\u89C6\u89D2";function Qu(){c1("book").innerHTML=$i("book")+"\u6253\u5361\u518C <b>"+he.size+" / "+U1.length+"</b>"}Qu();var _n="\u5168\u6821",bi="\u5168\u90E8",Ei="";var Xo=[],cr="",lr="",O3={\u897F\u533A:[70,150,469,803],\u4E1C\u533A:[730,233,1094,730],\u5168\u6821:[71,48,1092,845]},ir=new Image,_e=0;ir.onload=()=>{_e&&c1("big")&&ta(!0)};function ta(n=!1){let t=c1(n?"big":"radar"),e=t.getContext("2d"),i=t.width,s=t.height,[r,o,a,c]=O3[_n],[l,h]=Ke([r,o]),[u,d]=Ke([a,c]),f=E1?E1.position:k1,x=n?Math.min((i-55)/(u-l),(s-55)/(d-h)):E1?en(157/(E1.height+70),.22,1.45):2.12,v=n?(l+u)/2:f.x,m=n?(h+d)/2:f.z,p=I=>i/2+x*(I-v),M=I=>s/2+x*(I-m);e.setTransform(1,0,0,1,0,0),e.fillStyle="#d6e7ce",e.fillRect(0,0,i,s);function _(I,A,$=0){e.beginPath();for(let[g,y]of I)e.lineTo(p(g),M(y));$?(e.strokeStyle=A,e.lineWidth=$,e.lineJoin=e.lineCap="round",e.stroke()):(e.fillStyle=A,e.fill())}function T(I,A,$,g,y){e.font="600 "+g+'px "PingFang SC",sans-serif',e.textAlign="center",e.textBaseline="middle",e.lineWidth=4,e.strokeStyle="#fffff8e6",e.strokeText(I,A,$),e.fillStyle=y,e.fillText(I,A,$)}e.drawImage(R3,p(-275),M(-566),1536*x,1152*x);let R=n&&_e===3;if(R&&(e.fillStyle="#eff5eebf",e.fillRect(0,0,i,s)),n&&(_e===1||_e===2)&&!ir.src&&(ir.src=su),n&&(_e===1||_e===2)&&ir.naturalWidth){let[I,A]=Ke([23,39]),[$,g]=Ke([1129,900]);if(e.fillStyle="#183835",e.fillRect(0,0,i,s),e.drawImage(ir,p(I),M(A),($-I)*x,(g-A)*x),_e===2){Xo=[],T("\u2191 \u5317",i-52,42,24,"#17463d");return}e.globalAlpha=.67}for(let I of ye)_(I.pts,"#70c1ce");for(let I of ie)I.w>5&&_(I.pts,R?"#fdfbf5":"#94a795",I.w*x+2);for(let I of ie)I.w<=5&&_(I.pts,R?"#8ca6a5":"#fffef6",Math.max(n?2:1.8,I.w*x*.83));for(let I of ie)I.w>5&&_(I.pts,R?I.w>=10&&!I.name.includes("\u5E7F\u573A")?"#d98038":"#247776":"#fffef6",I.w*x);for(let I of ie)I.name.endsWith("\u6865")&&_(I.pts,"#b95d49",Math.max(4,I.w*x));R&&(e.globalAlpha=.4);for(let[I,A]of[[18,42],[56,83]]){let $=[];for(let g of[I,A]){let[y,F]=an(0,g);$.push([U1[0].x+y,U1[0].z+F])}_($,"#a6a7a2",14*x);for(let g=I;g<A;g+=2)_([-7,7].map(y=>{let[F,H]=an(y,g);return[U1[0].x+F,U1[0].z+H]}),"#fffbea",.95*x)}for(let{x:I,z:A,w:$,d:g,a:y,t:F}of Jo)e.save(),e.translate(p(I),M(A)),e.rotate(y),e.fillStyle=F==="\u5BBF\u820D"?"#e6bc78":F==="\u98DF\u5802"?"#e87c53":"#91a9ba",e.fillRect(-$*x/2,-g*x/2,$*x,g*x),e.restore();for(let I of U1.filter(A=>A.type==="\u8FD0\u52A8"))e.save(),e.translate(p(I.x),M(I.z)),e.rotate(I.a),e.beginPath(),e.roundRect(-I.w*x/2,-I.d*x/2,I.w*x,I.d*x,I.shape==="court"?0:I.w*x*.42),e.fillStyle=I.shape==="court"?"#da916a":"#89b892",e.fill(),e.strokeStyle="#db927a",e.lineWidth=x*3,e.stroke(),e.restore();if(n){Xo=[],e.globalAlpha=1;for(let[I,A,$]of[["\u9F0E\u65B0\u6E56",261,430],["\u6587\u6D25\u6E56",911,448],["\u897F\u533A",181,267],["\u4E1C\u533A",962,319],["\u5317\u533A",546,133],["\u5357\u533A",355,732],["\u4FEE\u8EAB\u8DEF",709,491],["\u6CB3\u6EE8\u8DEF",564,209],["\u601D\u6768\u8DEF",398,109],["\u82B1\u71D5\u8DEF",158,397],["\u4E2D\u548C\u8DEF",905,641],["\u7530\u56ED\u8DEF",1058,458],["\u91CC\u4EC1\u8DEF",510,817],["\u9F50\u5BB6\u8DEF",555,666],["\u81F3\u5584\u8DEF",794,632],["\u82E5\u98DE\u8DEF",293,318],["\u5B50\u8D21\u8DEF",194,673],["\u9676\u6731\u8DEF",255,613],["\u660E\u5FB7\u8DEF",929,354],["\u5D07\u4EC1\u8DEF",846,390],["\u5F71\u5C71\u8DEF",350,499],["\u662D\u660E\u8DEF",865,362]]){if(!R&&_n==="\u5168\u6821"&&["\u5F71\u5C71\u8DEF","\u660E\u5FB7\u8DEF","\u9676\u6731\u8DEF","\u82E5\u98DE\u8DEF","\u5B50\u8D21\u8DEF"].includes(I))continue;let[g,y]=Ke([A,$]);T(I,p(g),M(y),I.endsWith("\u533A")?32:21,I.endsWith("\u6E56")?"#186d8b":"#416e5a")}}let S=R&&!Ei&&bi==="\u5168\u90E8"?Ol().filter(I=>I.type==="\u6821\u95E8"):n?Ol():U1;for(let I of S){let A=p(I.x),$=M(I.z),g=n?_n==="\u5168\u6821"?15:19:5.5;A<0||A>i||$<0||$>s||(e.beginPath(),e.arc(A,$,g,0,Ri),e.fillStyle=Xu[I.type],e.fill(),e.lineWidth=n?2:1.6,e.strokeStyle="#fff",e.stroke(),n&&(Xo.push({x:A,z:$,b:I}),e.fillStyle="#fff",e.font="bold "+Math.round(g*1.1)+"px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(I.id<=68?I.id:I.type==="\u6821\u95E8"?"\u95E8":"\u4EAD",A,$+1),(S.length<=10||bi==="\u98DF\u5802"||R&&I.type==="\u6821\u95E8")&&T(I.name,A+(R&&I.id===73?43:0),$+(R&&[73,77,79].includes(I.id)?g+16:-g-16),23,"#213e50")))}E1&&ot(f.x-k1.x,f.z-k1.z)*x>26&&(e.beginPath(),e.arc(p(k1.x),M(k1.z),10,0,Ri),e.fillStyle="#ffda74",e.fill(),e.lineWidth=3,e.strokeStyle="#183e57",e.stroke()),e.save(),e.translate(p(f.x),M(f.z)),e.rotate(E1?E1.yaw:Vt),e.beginPath(),e.moveTo(0,-20),e.lineTo(14,16),e.lineTo(0,11),e.lineTo(-14,16),e.closePath(),e.fillStyle="#155edc",e.fill(),e.lineWidth=3,e.strokeStyle="#fff",e.stroke(),e.restore(),n&&T("\u2191 \u5317",i-53,43,25,"#20484b")}function ju(){let n=[k1.x,k1.z,Vt].join(",");if(n===cr)return;cr=n,ta();let t=Uu.map(([,c,l],h)=>{if(h===68)return Math.min(ot(c-k1.x,l-k1.z),Math.max(0,Dt(k1.x-U1[68].x+10)-25,Dt(k1.z-U1[68].z)-39));let u=U1[h],d=ot(c-k1.x,l-k1.z);return u.type!=="\u98DF\u5802"&&u.type!=="\u5BBF\u820D"?d:Math.min(d,ot(u.x-(u.d/2+3)*J1(u.a)-k1.x,u.z+(u.d/2+3)*lt(u.a)-k1.z))}),e=t.indexOf(Math.min(...t));xs=t[e]<(e===80?4:6.8)?e:-1;let i=sn.filter(c=>c.name).reduce((c,l)=>In(k1.x,k1.z,l)<In(k1.x,k1.z,c)?l:c),s=U1[e],r=t[e]<14?s.name:In(k1.x,k1.z,i)<i.w/2+4?i.name:s.name+"\u9644\u8FD1",[o,a]=jn(k1.x-U1[0].x,k1.z-U1[0].z);Dt(o)<8&&a>16&&a<89&&(r="\u6587\u534E\u5927\u53F0\u9636",s=U1[0]),(r!==lr||c1("here").textContent.includes("\u5EFA\u7B51\u5DE1\u6E38"))&&(c1("here").innerHTML=$i("pin")+s.zone+" \xB7 "+r,lr=r),c1("action").hidden=xs<0,xs>=0&&c1("action").dataset.focus!==e+""+he.size&&(c1("action").dataset.focus=e+""+he.size,c1("action").innerHTML="<kbd>E</kbd>"+(he.has(e)?"\u67E5\u770B":"\u6253\u5361")+" \xB7 "+Uu[e][0])}function Bu(){Yo=Zo=0,c1("knob").style.transform=""}function fr(){xt.clear(),Bu(),E1?.velocity.setScalar(0)}function jo(n,t,e){$e.show(!1),fr(),ve=n,c1("title").textContent=t,c1("overlay").hidden=!1,c1("content").innerHTML=e,c1("close").focus({preventScroll:!0}),c1("overlay").classList.toggle("atlas",n==="map")}function pr(){ve="",c1("overlay").hidden=!0,cr=""}function mr(n,t=!0){let e=U1[n],i=e.spawn;if(pr(),E1){E1.visit(e),Qo=0;return}if(k1.set(i.x,.065,i.z),Vt=i.yaw,nn.rotation.y=-Vt,Tn=n===79?.018:qe?n===46?-.45:n===68?-.076:n===0?-.28:-.21:-.022,ar=n===79?6.5:8.4,qe&&["\u5BBF\u820D","\u98DF\u5802"].includes(e.type)){let s=ot(i.x-e.x,i.z-e.z)-e.d*.5;Tn=-en(Math.atan2(1.97,s-1.78),.195,.55)}t&&(c1("toast").hidden=!0)}function Ol(){let n=t=>t.replace(/第/g,"").replace(/[一二三四五]/g,e=>String("\u4E00\u4E8C\u4E09\u56DB\u4E94".indexOf(e)+1)).toLowerCase();return U1.filter(t=>(_n==="\u5168\u6821"||t.zone===_n)&&(bi==="\u5168\u90E8"||t.type===bi)&&(Ei===""||(/^\d+$/.test(Ei)?+Ei===t.id:n(t.name+t.note+t.type+t.zone).includes(n(Ei)))))}function Ql(n){if(!n){jo("book","\u6253\u5361\u518C \xB7 "+he.size+" / "+U1.length,'<p>\u5230\u8FBE\u5730\u6807\u540E\u6309 E \u6216\u70B9\u6253\u5361\u3002\u5DF2\u6536\u96C6\u7684\u5730\u70B9\u53EF\u518D\u6B21\u67E5\u770B\u3002</p><div id="list"></div>'),Dl([...U1].sort((e,i)=>he.has(i.id-1)-he.has(e.id-1)));return}_n="\u5168\u6821",bi="\u5168\u90E8",Ei="",_e=0,jo("map",E1?"\u822A\u62CD\u5730\u56FE \xB7 \u9009\u70B9\u4FEF\u62CD":"\u82B1\u6EAA\u6821\u56ED\u5730\u56FE",'<div id="mapbar"><div class="zones"></div><div id="layers"></div></div><div id="layout"><div class="mapwrap"><canvas id="big" width="1350" height="1080"></canvas><small id="legend"></small></div><div class="finder"><input id="q" autocomplete="off" placeholder="\u641C\u7D22\u697C\u540D\u3001\u98DF\u5802\u6216\u6821\u56FE\u7F16\u53F7"><div id="filters"></div><div id="list"></div></div></div>');let t=()=>{for(let[e,i,s]of[[".zones",["\u5168\u6821","\u897F\u533A","\u4E1C\u533A"],_n],["#filters",["\u5168\u90E8","\u98DF\u5802","\u5BBF\u820D","\u6559\u5B66","\u6821\u95E8","\u8FD0\u52A8","\u573A\u9986"],bi]]){let r=document.querySelector(e);r.innerHTML=i.map(o=>'<button class="'+(o===s?"sel":"")+'">'+o+"</button>").join("");for(let o of r.children)o.onclick=()=>{e===".zones"?_n=o.textContent:bi=o.textContent,t()}}c1("layers").innerHTML=["\u5730\u56FE","\u53E0\u52A0","\u536B\u661F","\u8DEF\u7F51"].map((e,i)=>'<button class="'+(_e===i?"sel":"")+'">'+e+"</button>").join(""),Array.from(c1("layers").children).forEach((e,i)=>e.onclick=()=>{_e=i,t()}),c1("legend").textContent=_e===3?"\u6A59\u8272\u5916\u56F4\u8DEF \xB7 \u9752\u8272\u6821\u5185\u8DEF \xB7 \u7070\u8272\u6B65\u9053 \xB7 \u7EA2\u8272\u6865\u6881 \xB7 \u70B9\u51FB\u95E8\u6807\u524D\u5F80":_e?"Sentinel-2 \xB7 2026.12.05 \xB7 "+(_e===2?"\u539F\u666F\uFF0C\u5217\u8868\u53EF\u524D\u5F80":"\u8DEF\u7F51\u4E0E\u5730\u70B9\u53E0\u52A0"):"\u5317\u5411\u4E0A \xB7 \u6570\u5B57\u5BF9\u5E94\u6821\u56FE\u7F16\u53F7 \xB7 \u70B9\u51FB\u6807\u8BB0\u524D\u5F80",c1("big").height=_n==="\u5168\u6821"?1080:1610,ta(!0),Dl(Ol())};c1("q").oninput=e=>{Ei=e.target.value.trim(),t()},c1("big").onclick=e=>{let i=c1("big"),s=e.offsetX/i.clientWidth*i.width,r=e.offsetY/i.clientHeight*i.height,o=Xo.map(a=>({...a,r:ot(s-a.x,r-a.z)})).sort((a,c)=>a.r-c.r)[0];o&&o.r<40&&mr(o.b.id-1)},t()}function Dl(n){c1("list").innerHTML=n.map(t=>'<button class="row" data-i="'+(t.id-1)+'"><i style="background:'+Xu[t.type]+';color:white">'+(he.has(t.id-1)?"\u2713":t.id<=68?t.id:t.type[0])+"</i><div>"+t.name+"<small>"+t.zone+" \xB7 "+(t.type==="\u98DF\u5802"?t.note:t.type)+"</small></div><span>"+(ve==="book"&&he.has(t.id-1)?"\u67E5\u770B":E1?"\u4FEF\u62CD":"\u524D\u5F80")+" \u203A</span></button>").join("")||"<p>\u672A\u627E\u5230\u5730\u70B9\uFF0C\u8BD5\u8BD5\u5207\u6362\u5230\u5168\u6821\u6216\u5168\u90E8\u5206\u7C7B\u3002</p>",c1("list").scrollTop=0,c1("list").querySelectorAll("button").forEach(t=>t.onclick=()=>{let e=+t.dataset.i;ve==="book"&&he.has(e)?Ju(e):mr(e)})}function Ju(n){let t=U1[n],e=U1.filter(i=>i!==t&&i.zone===t.zone).sort((i,s)=>ot(t.x-i.x,t.z-i.z)-ot(t.x-s.x,t.z-s.z)).slice(0,3);jo("story",t.name,"<p>"+t.zone+" \xB7 "+(t.note||t.type)+(t.id<=68?"\u3000\u6821\u56FE "+t.id+" \u53F7":"")+"</p><small>\u5DF2\u6253\u5361 "+he.size+" / "+U1.length+'\u3000\u9644\u8FD1\u5730\u70B9</small><div id="list"></div><button id="next" class="primary">\u7EE7\u7EED\u6F2B\u6E38</button>'),Dl(e),c1("next").onclick=pr}function Ku(){if(!(xs<0)){he.add(xs);try{localStorage.setItem(zu,JSON.stringify([...he]))}catch{}Qu(),Ju(xs)}}function td(){jo("help","\u6F2B\u6E38\u6307\u5357",'<p>W A S D \u79FB\u52A8\uFF0C\u6309\u4F4F Shift \u5954\u8DD1\u3002\u62D6\u52A8\u89C6\u89D2\uFF0C\u6EDA\u8F6E\u8C03\u6574\u8FDC\u8FD1\u3002\u624B\u673A\u7528\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\uFF0C\u6ED1\u52A8\u753B\u9762\u8F6C\u5411\u3002</p><p>\u6309 C \u5207\u6362\u7B2C\u4E00\u548C\u7B2C\u4E09\u4EBA\u79F0\u3002\u6309 J \u524D\u5F80\u4E1C\u533A\u5927\u53F0\u9636\u4E0B\u65B9\uFF0C\u6309 X \u76F4\u8FBE\u897F\u5927\u95E8\uFF0C\u6309 G \u67E5\u770B\u5168\u6821\u5730\u5F62\u3002\u6309 V \u5F00\u542F\u5EFA\u7B51\u5DE1\u6E38\uFF0C\u5DE6\u53F3\u952E\u6362\u666F\uFF0CF \u5207\u6362\u4FEF\u77B0\uFF0CEsc \u56DE\u5230\u539F\u4F4D\u3002\u6309 M \u6253\u5F00\u5730\u56FE\uFF0C\u53EF\u6309\u7F16\u53F7\u3001\u697C\u540D\u6216\u98DF\u5802\u5E8F\u53F7\u641C\u7D22\u3002\u6309 E \u6253\u5361\uFF0CP \u62CD\u7167\uFF0CEsc \u8FD4\u56DE\u3002\u6309 T \u6216\u70B9\u53F3\u4E0A\u89D2\u65F6\u949F\uFF0C\u9009\u62E9\u5B63\u8282\u3001\u5929\u6C14\u548C\u65F6\u95F4\u3002\u62D6\u52A8\u65F6\u95F4\u8F74\u4F1A\u6682\u505C\u65F6\u949F\uFF0C\u9009\u62E9\u500D\u901F\u7EE7\u7EED\u3002\u5F00\u542F\u56DB\u5B63\u8F6E\u6362\u540E\uFF0C\u6BCF\u4E2A\u6E38\u620F\u65E5\u6362\u5B63\u4E00\u6B21\u3002</p><p><b>\u65E0\u4EBA\u673A\u822A\u62CD</b>\u3000\u6309 B \u8D77\u98DE\uFF0CWASD \u5E73\u79FB\uFF0CE \u4E0A\u5347\uFF0CQ \u4E0B\u964D\uFF0CShift \u52A0\u901F\u3002\u62D6\u52A8\u6216\u7528\u65B9\u5411\u952E\u8F6C\u52A8\u955C\u5934\uFF0C\u6EDA\u8F6E\u53D8\u7126\uFF0CF \u5207\u6362\u5782\u76F4\u4FEF\u62CD\u3002\u624B\u673A\u7528\u5DE6\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u4FA7\u957F\u6309\u5347\u964D\u3002M \u9009\u70B9\u4FEF\u62CD\uFF0CP \u62CD\u7167\uFF0CB \u6216 Esc \u8FD4\u56DE\u8D77\u98DE\u5904\u3002\u9EC4\u8272\u5706\u70B9\u8868\u793A\u8D77\u70B9\uFF0C\u9AD8\u5EA6\u548C\u8DDD\u79BB\u4E3A\u6E38\u620F\u4F30\u7B97\u3002</p><small>\u9053\u8DEF\u8D70\u5411\u53C2\u7167\u9AD8\u5FB7\u5730\u56FE\uFF0C\u897F\u5317\u95E8\u4E00\u5E26\u6309\u536B\u661F\u56FE\u6807\u6CE8\u4FEE\u8BA2\u3002\u8DEF\u7F51\u56FE\u53EF\u67E5\u770B\u6821\u95E8\u548C\u9053\u8DEF\u5206\u5E03\u3002\u8DDD\u79BB\u3001\u5165\u53E3\u548C\u5916\u7ACB\u9762\u7ECF\u8FC7\u7B80\u5316\uFF0C\u4EC5\u4F9B\u6E38\u620F\u63A2\u7D22\u3002\u5E03\u5C40\u53C2\u8003 2025 \u5E74\u6269\u5EFA\u53D8\u66F4\u516C\u793A\u548C\u536B\u661F\u5F71\u50CF\uFF0C\u5730\u5F62\u4F7F\u7528 Copernicus DEM\uFF0C\u5761\u5EA6\u5DF2\u8C03\u6574\u3002<br>Contains modified Copernicus DEM data (2021) and modified Copernicus Sentinel data (2026).</small><button class="primary" id="back">\u56DE\u5230\u897F\u5927\u95E8</button>'),c1("back").onclick=()=>mr(68)}mr(68,!1);function ed(){E1&&Ko(),Ie(-1);let n=U1[0],[t,e]=an(0,87);k1.set(n.x+t,0,n.z+e),Vt=Ee,nn.rotation.y=-Vt,Tn=-.235,Zl("\u4E1C\u533A \xB7 \u6CBF\u5927\u53F0\u9636\u4E0A\u884C\u81F3\u6587\u534E\u697C")}c1("slope").onclick=ed;c1("overview").onclick=()=>Ie(5);c1("tour").onclick=()=>Ie(0);c1("prev").onclick=()=>Wo(-1);c1("nextView").onclick=()=>Wo(1);c1("mode").onclick=()=>Ie(it,!Si);c1("leave").onclick=()=>Ie(-1);c1("land").onclick=()=>{let n=Mn[it].id-1;Ie(-1),mr(n)};function Xl(){Wn.render(yt,W1);let n=document.createElement("a"),t=E1?"\u65E0\u4EBA\u673A\u822A\u62CD":it>=0?Mn[it].title:lr;n.download="\u4E91\u4E0A\u8D35\u8D22-"+t+"-"+Date.now()+".png",n.href=Wn.domElement.toDataURL(),n.click(),Zl("\u5DF2\u62CD\u6444 \xB7 "+t)}c1("mini").onclick=()=>Ql(!0);c1("book").onclick=()=>Ql(!1);c1("close").onclick=pr;c1("action").onclick=Ku;c1("overlay").onclick=n=>{n.target===c1("overlay")&&pr()};c1("help").onclick=td;c1("photo").onclick=Xl;c1("sprint").onclick=()=>{E1?E1.fast=!E1.fast:zo=!zo,Zu()};addEventListener("keydown",n=>{if(!ve&&!n.repeat&&!n.metaKey&&!n.ctrlKey&&!n.altKey){if(n.code==="KeyT"){$e.show(!$e.open);return}if($e.open&&n.code==="Escape"){$e.show(!1);return}}if(!(n.target.tagName==="INPUT"&&n.code!=="Escape")&&!(n.metaKey||n.ctrlKey||n.altKey||n.repeat)){if(ve){(n.code==="Escape"||ve==="map"&&n.code==="KeyM")&&pr();return}if(n.code==="KeyJ"){ed();return}if(n.code==="KeyB"||E1&&n.code==="Escape"){Ko();return}if(E1&&n.code==="KeyF"){E1.togglePitch();return}if(E1&&n.code==="Space"&&n.preventDefault(),!E1&&n.code==="KeyC"&&it<0){Wu();return}if(!ve&&n.code==="KeyX"){Ie(it===4?-1:4);return}if(!ve&&n.code==="KeyG"){Ie(it===5?-1:5);return}if(!ve&&n.code==="KeyV"){Ie(it<0?0:-1);return}if(it>=0){n.code==="Escape"&&Ie(-1),n.code==="ArrowRight"&&Wo(1),n.code==="ArrowLeft"&&Wo(-1),n.code==="KeyP"&&Xl(),n.code==="KeyF"&&Ie(it,!Si);return}xt.add(n.code),!E1&&n.code==="KeyE"&&Ku(),n.code==="KeyM"&&Ql(!0),n.code==="KeyH"&&td(),n.code==="KeyP"&&Xl()}});addEventListener("keyup",n=>xt.delete(n.code));addEventListener("blur",fr);function jl(n,t,e){let i=null,s,r;n.onpointerdown=o=>{i===null&&(i=o.pointerId,n.setPointerCapture(i),s=o.clientX,r=o.clientY,e&&t(o,0,0))},n.onpointermove=o=>{i===o.pointerId&&(t(o,o.clientX-s,o.clientY-r),s=o.clientX,r=o.clientY)},n.onlostpointercapture=()=>{i=null,e&&e()}}jl(c1("view"),(n,t,e)=>{if(E1){E1.look(t*.005,e*.004);return}if(it>=0){zl-=t*.004,Yl+=e*.004;return}Vt+=t*.005,Tn=en(Tn+e*.0035,qe?-.96:-.225,.84)});jl(c1("stick"),n=>{let t=c1("stick").getBoundingClientRect(),e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,s=Math.max(33,ot(e,i));Yo=e/s,Zo=-i/s,c1("knob").style.transform="translate("+Yo*31+"px,"+-Zo*31+"px)"},Bu);c1("view").onwheel=n=>{if(E1){E1.fov=en(E1.fov+n.deltaY*.035,23,86);return}it>=0?qo=en(qo+n.deltaY*.001,it===5?.27:.76,1.22):qe?(W1.fov=en(W1.fov+n.deltaY*.027,33,80),W1.updateProjectionMatrix()):ar=en(ar+n.deltaY*.007,3.35,11)};function ea(){W1.aspect=innerWidth/innerHeight,W1.fov=W1.aspect<.8?69:56,W1.updateProjectionMatrix(),Wn.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(33e5/(innerWidth*innerHeight)))),Wn.setSize(innerWidth,innerHeight,!1)}addEventListener("resize",ea);ea();vu.then(()=>{Gu=Iu(yt,or,Lo),requestAnimationFrame(Nl),requestAnimationFrame(()=>document.getElementById("loading")?.remove())});})();
