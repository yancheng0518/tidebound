(()=>{var ch=0,Yu=1,hh=2;var Ku=1,Mm=2,Qt=3,an=0,Oi=1,vi=2,ln=0,Gn=1,It=2,Uu=3,bu=4,lh=5,Rn=100,kh=101,dh=102,fh=103,ph=104,xh=200,yh=201,Zh=202,gh=203,Lr=204,Dr=205,jh=206,wh=207,vh=208,Vh=209,Rh=210,qh=211,Mh=212,Ih=213,_h=214,Im=0,_m=1,Ym=2,Bn=3,Km=4,Um=5,bm=6,Tm=7,Wm=0,Yh=1,Kh=2,kn=0,Uh=1,bh=2,Th=3,Xm=4,Wh=5,Xh=6,Sh=7;var Tu=300,$n=301,eo=302,Co=303,Sm=304,ur=306,qn=1e3,Xt=1001,$r=1002,tt=1003,zh=1004;var cr=1005;var Mi=1006,zm=1007;var dn=1008,Wu=1008,_t=1009,Xu=1010,Su=1011,Ao=1012,Nm=1013,Tn=1014,Di=1015,Yt=1016,Om=1017,Jm=1018,Lo=1020,zu=35902,Nu=35899,Ou=1021,Ju=1022,Zt=1023,Wo=1026,Do=1027,Fm=1028,Qm=1029,Fu=1030,Em=1031;var Pm=1033,hr=33776,lr=33777,kr=33778,dr=33779,Hm=35840,Gm=35841,Bm=35842,Cm=35843,Am=36196,Lm=37492,Dm=37496,$m=37808,ea=37809,ia=37810,ta=37811,na=37812,oa=37813,sa=37814,ra=37815,ma=37816,aa=37817,ua=37818,ca=37819,ha=37820,la=37821,ka=36492,da=36494,fa=36495,pa=36283,xa=36284,ya=36285,Za=36286;var Is=2300,em=2301,Ar=2302,Zu=2400,gu=2401,ju=2402;var Nh=3200,Oh=3201;var ga=0,Jh=1,fn="",Li="srgb",un="srgb-linear",_s="linear",oi="srgb";var Pn=7680;var wu=519,Fh=512,Qh=513,Eh=514,Qu=515,Ph=516,Hh=517,Gh=518,Bh=519,im=35044,$o=35048;var Eu="300 es",Rt=2e3,Ys=2001;var cn=class{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[e]===void 0&&(t[e]=[]),t[e].indexOf(i)===-1&&t[e].push(i)}hasEventListener(e,i){let t=this._listeners;return t===void 0?!1:t[e]!==void 0&&t[e].indexOf(i)!==-1}removeEventListener(e,i){let t=this._listeners;if(t===void 0)return;let o=t[e];if(o!==void 0){let s=o.indexOf(i);s!==-1&&o.splice(s,1)}}dispatchEvent(e){let i=this._listeners;if(i===void 0)return;let t=i[e.type];if(t!==void 0){e.target=this;let o=t.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}},Fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pa=Math.PI/180,tm=180/Math.PI;function rn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(Fi[n&255]+Fi[n>>8&255]+Fi[n>>16&255]+Fi[n>>24&255]+"-"+Fi[e&255]+Fi[e>>8&255]+"-"+Fi[e>>16&15|64]+Fi[e>>24&255]+"-"+Fi[i&63|128]+Fi[i>>8&255]+"-"+Fi[i>>16&255]+Fi[i>>24&255]+Fi[t&255]+Fi[t>>8&255]+Fi[t>>16&255]+Fi[t>>24&255]).toLowerCase()}function Ce(n,e,i){return Math.max(e,Math.min(i,n))}function jk(n,e){return(n%e+e)%e}function Ha(n,e,i){return(1-i)*n+i*e}function Wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ue=class n{constructor(e=0,i=0){n.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let i=this.x,t=this.y,o=e.elements;return this.x=o[0]*i+o[3]*t+o[6],this.y=o[1]*i+o[4]*t+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this}clampLength(e,i){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Ce(t,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let t=this.dot(e)/i;return Math.acos(Ce(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,t=this.y-e.y;return i*i+t*t}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,t){return this.x=e.x+(i.x-e.x)*t,this.y=e.y+(i.y-e.y)*t,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){let t=Math.cos(i),o=Math.sin(i),s=this.x-e.x,r=this.y-e.y;return this.x=s*t-r*o+e.x,this.y=s*o+r*t+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,i=0,t=0,o=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=t,this._w=o}static slerpFlat(e,i,t,o,s,r,m){let a=t[o+0],u=t[o+1],c=t[o+2],h=t[o+3],l=s[r+0],k=s[r+1],p=s[r+2],x=s[r+3];if(m===0){e[i+0]=a,e[i+1]=u,e[i+2]=c,e[i+3]=h;return}if(m===1){e[i+0]=l,e[i+1]=k,e[i+2]=p,e[i+3]=x;return}if(h!==x||a!==l||u!==k||c!==p){let f=1-m,d=a*l+u*k+c*p+h*x,g=d>=0?1:-1,Z=1-d*d;if(Z>Number.EPSILON){let q=Math.sqrt(Z),R=Math.atan2(q,d*g);f=Math.sin(f*R)/q,m=Math.sin(m*R)/q}let y=m*g;if(a=a*f+l*y,u=u*f+k*y,c=c*f+p*y,h=h*f+x*y,f===1-m){let q=1/Math.sqrt(a*a+u*u+c*c+h*h);a*=q,u*=q,c*=q,h*=q}}e[i]=a,e[i+1]=u,e[i+2]=c,e[i+3]=h}static multiplyQuaternionsFlat(e,i,t,o,s,r){let m=t[o],a=t[o+1],u=t[o+2],c=t[o+3],h=s[r],l=s[r+1],k=s[r+2],p=s[r+3];return e[i]=m*p+c*h+a*k-u*l,e[i+1]=a*p+c*l+u*h-m*k,e[i+2]=u*p+c*k+m*l-a*h,e[i+3]=c*p-m*h-a*l-u*k,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,t,o){return this._x=e,this._y=i,this._z=t,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){let t=e._x,o=e._y,s=e._z,r=e._order,m=Math.cos,a=Math.sin,u=m(t/2),c=m(o/2),h=m(s/2),l=a(t/2),k=a(o/2),p=a(s/2);switch(r){case"XYZ":this._x=l*c*h+u*k*p,this._y=u*k*h-l*c*p,this._z=u*c*p+l*k*h,this._w=u*c*h-l*k*p;break;case"YXZ":this._x=l*c*h+u*k*p,this._y=u*k*h-l*c*p,this._z=u*c*p-l*k*h,this._w=u*c*h+l*k*p;break;case"ZXY":this._x=l*c*h-u*k*p,this._y=u*k*h+l*c*p,this._z=u*c*p+l*k*h,this._w=u*c*h-l*k*p;break;case"ZYX":this._x=l*c*h-u*k*p,this._y=u*k*h+l*c*p,this._z=u*c*p-l*k*h,this._w=u*c*h+l*k*p;break;case"YZX":this._x=l*c*h+u*k*p,this._y=u*k*h+l*c*p,this._z=u*c*p-l*k*h,this._w=u*c*h-l*k*p;break;case"XZY":this._x=l*c*h-u*k*p,this._y=u*k*h-l*c*p,this._z=u*c*p+l*k*h,this._w=u*c*h+l*k*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){let t=i/2,o=Math.sin(t);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(e){let i=e.elements,t=i[0],o=i[4],s=i[8],r=i[1],m=i[5],a=i[9],u=i[2],c=i[6],h=i[10],l=t+m+h;if(l>0){let k=.5/Math.sqrt(l+1);this._w=.25/k,this._x=(c-a)*k,this._y=(s-u)*k,this._z=(r-o)*k}else if(t>m&&t>h){let k=2*Math.sqrt(1+t-m-h);this._w=(c-a)/k,this._x=.25*k,this._y=(o+r)/k,this._z=(s+u)/k}else if(m>h){let k=2*Math.sqrt(1+m-t-h);this._w=(s-u)/k,this._x=(o+r)/k,this._y=.25*k,this._z=(a+c)/k}else{let k=2*Math.sqrt(1+h-t-m);this._w=(r-o)/k,this._x=(s+u)/k,this._y=(a+c)/k,this._z=.25*k}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let t=e.dot(i)+1;return t<1e-8?(t=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=t):(this._x=0,this._y=-e.z,this._z=e.y,this._w=t)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=t),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,i){let t=this.angleTo(e);if(t===0)return this;let o=Math.min(1,i/t);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){let t=e._x,o=e._y,s=e._z,r=e._w,m=i._x,a=i._y,u=i._z,c=i._w;return this._x=t*c+r*m+o*u-s*a,this._y=o*c+r*a+s*m-t*u,this._z=s*c+r*u+t*a-o*m,this._w=r*c-t*m-o*a-s*u,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);let t=this._x,o=this._y,s=this._z,r=this._w,m=r*e._w+t*e._x+o*e._y+s*e._z;if(m<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,m=-m):this.copy(e),m>=1)return this._w=r,this._x=t,this._y=o,this._z=s,this;let a=1-m*m;if(a<=Number.EPSILON){let k=1-i;return this._w=k*r+i*this._w,this._x=k*t+i*this._x,this._y=k*o+i*this._y,this._z=k*s+i*this._z,this.normalize(),this}let u=Math.sqrt(a),c=Math.atan2(u,m),h=Math.sin((1-i)*c)/u,l=Math.sin(i*c)/u;return this._w=r*h+this._w*l,this._x=t*h+this._x*l,this._y=o*h+this._y*l,this._z=s*h+this._z*l,this._onChangeCallback(),this}slerpQuaternions(e,i,t){return this.copy(e).slerp(i,t)}random(){let e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),t=Math.random(),o=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(i),s*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,i=0,t=0){n.prototype.isVector3=!0,this.x=e,this.y=i,this.z=t}set(e,i,t){return t===void 0&&(t=this.z),this.x=e,this.y=i,this.z=t,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Sc.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Sc.setFromAxisAngle(e,i))}applyMatrix3(e){let i=this.x,t=this.y,o=this.z,s=e.elements;return this.x=s[0]*i+s[3]*t+s[6]*o,this.y=s[1]*i+s[4]*t+s[7]*o,this.z=s[2]*i+s[5]*t+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let i=this.x,t=this.y,o=this.z,s=e.elements,r=1/(s[3]*i+s[7]*t+s[11]*o+s[15]);return this.x=(s[0]*i+s[4]*t+s[8]*o+s[12])*r,this.y=(s[1]*i+s[5]*t+s[9]*o+s[13])*r,this.z=(s[2]*i+s[6]*t+s[10]*o+s[14])*r,this}applyQuaternion(e){let i=this.x,t=this.y,o=this.z,s=e.x,r=e.y,m=e.z,a=e.w,u=2*(r*o-m*t),c=2*(m*i-s*o),h=2*(s*t-r*i);return this.x=i+a*u+r*h-m*c,this.y=t+a*c+m*u-s*h,this.z=o+a*h+s*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let i=this.x,t=this.y,o=this.z,s=e.elements;return this.x=s[0]*i+s[4]*t+s[8]*o,this.y=s[1]*i+s[5]*t+s[9]*o,this.z=s[2]*i+s[6]*t+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this}clampLength(e,i){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Ce(t,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,t){return this.x=e.x+(i.x-e.x)*t,this.y=e.y+(i.y-e.y)*t,this.z=e.z+(i.z-e.z)*t,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){let t=e.x,o=e.y,s=e.z,r=i.x,m=i.y,a=i.z;return this.x=o*a-s*m,this.y=s*r-t*a,this.z=t*m-o*r,this}projectOnVector(e){let i=e.lengthSq();if(i===0)return this.set(0,0,0);let t=e.dot(this)/i;return this.copy(e).multiplyScalar(t)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let t=this.dot(e)/i;return Math.acos(Ce(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,t=this.y-e.y,o=this.z-e.z;return i*i+t*t+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,t){let o=Math.sin(i)*e;return this.x=o*Math.sin(t),this.y=Math.cos(i)*e,this.z=o*Math.cos(t),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,t){return this.x=e*Math.sin(i),this.y=t,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){let i=this.setFromMatrixColumn(e,0).length(),t=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=t,this.z=o,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,i=Math.random()*2-1,t=Math.sqrt(1-i*i);return this.x=t*Math.cos(e),this.y=i,this.z=t*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ga=new U,Sc=new hn,Ee=class n{constructor(e,i,t,o,s,r,m,a,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,t,o,s,r,m,a,u)}set(e,i,t,o,s,r,m,a,u){let c=this.elements;return c[0]=e,c[1]=o,c[2]=m,c[3]=i,c[4]=s,c[5]=a,c[6]=t,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let i=this.elements,t=e.elements;return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[8]=t[8],this}extractBasis(e,i,t){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let t=e.elements,o=i.elements,s=this.elements,r=t[0],m=t[3],a=t[6],u=t[1],c=t[4],h=t[7],l=t[2],k=t[5],p=t[8],x=o[0],f=o[3],d=o[6],g=o[1],Z=o[4],y=o[7],q=o[2],R=o[5],_=o[8];return s[0]=r*x+m*g+a*q,s[3]=r*f+m*Z+a*R,s[6]=r*d+m*y+a*_,s[1]=u*x+c*g+h*q,s[4]=u*f+c*Z+h*R,s[7]=u*d+c*y+h*_,s[2]=l*x+k*g+p*q,s[5]=l*f+k*Z+p*R,s[8]=l*d+k*y+p*_,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){let e=this.elements,i=e[0],t=e[1],o=e[2],s=e[3],r=e[4],m=e[5],a=e[6],u=e[7],c=e[8];return i*r*c-i*m*u-t*s*c+t*m*a+o*s*u-o*r*a}invert(){let e=this.elements,i=e[0],t=e[1],o=e[2],s=e[3],r=e[4],m=e[5],a=e[6],u=e[7],c=e[8],h=c*r-m*u,l=m*a-c*s,k=u*s-r*a,p=i*h+t*l+o*k;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(o*u-c*t)*x,e[2]=(m*t-o*r)*x,e[3]=l*x,e[4]=(c*i-o*a)*x,e[5]=(o*s-m*i)*x,e[6]=k*x,e[7]=(t*a-u*i)*x,e[8]=(r*i-t*s)*x,this}transpose(){let e,i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,t,o,s,r,m){let a=Math.cos(s),u=Math.sin(s);return this.set(t*a,t*u,-t*(a*r+u*m)+r+e,-o*u,o*a,-o*(-u*r+a*m)+m+i,0,0,1),this}scale(e,i){return this.premultiply(Ba.makeScale(e,i)),this}rotate(e){return this.premultiply(Ba.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ba.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){let i=Math.cos(e),t=Math.sin(e);return this.set(i,-t,0,t,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){let i=this.elements,t=e.elements;for(let o=0;o<9;o++)if(i[o]!==t[o])return!1;return!0}fromArray(e,i=0){for(let t=0;t<9;t++)this.elements[t]=e[t+i];return this}toArray(e=[],i=0){let t=this.elements;return e[i]=t[0],e[i+1]=t[1],e[i+2]=t[2],e[i+3]=t[3],e[i+4]=t[4],e[i+5]=t[5],e[i+6]=t[6],e[i+7]=t[7],e[i+8]=t[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new Ee;function Pu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ch(){let n=Xo("canvas");return n.style.display="block",n}var zc={};function So(n){n in zc||(zc[n]=!0,console.warn(n))}function Ah(n,e,i){return new Promise(function(t,o){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:t()}}setTimeout(s,i)})}var Nc=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wk(){let n={enabled:!0,workingColorSpace:un,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===oi&&(o.r=mn(o.r),o.g=mn(o.g),o.b=mn(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===oi&&(o.r=bo(o.r),o.g=bo(o.g),o.b=bo(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===fn?_s:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return So("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return So("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,s)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],t=[.3127,.329];return n.define({[un]:{primaries:e,whitePoint:t,transfer:_s,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Li},outputColorSpaceConfig:{drawingBufferColorSpace:Li}},[Li]:{primaries:e,whitePoint:t,transfer:oi,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Li}}}),n}var $e=wk();function mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fo,nm=class{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fo===void 0&&(fo=Xo("canvas")),fo.width=e.width,fo.height=e.height;let o=fo.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),t=fo}return t.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let i=Xo("canvas");i.width=e.width,i.height=e.height;let t=i.getContext("2d");t.drawImage(e,0,0,e.width,e.height);let o=t.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=mn(s[r]/255)*255;return t.putImageData(o,0,0),i}else if(e.data){let i=e.data.slice(0);for(let t=0;t<i.length;t++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[t]=Math.floor(mn(i[t]/255)*255):i[t]=mn(i[t]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vk=0,zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vk++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let t={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,m=o.length;r<m;r++)o[r].isDataTexture?s.push(Ca(o[r].image)):s.push(Ca(o[r]))}else s=Ca(o);t.url=s}return i||(e.images[this.uuid]=t),t}};function Ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vk=0,Aa=new U,Pi=class n extends cn{constructor(e=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,t=Xt,o=Xt,s=Mi,r=dn,m=Zt,a=_t,u=n.DEFAULT_ANISOTROPY,c=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vk++}),this.uuid=rn(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=t,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=m,this.internalFormat=null,this.type=a,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Aa).x}get height(){return this.source.getSize(Aa).y}get depth(){return this.source.getSize(Aa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let i in e){let t=e[i];if(t===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let o=this[i];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}o&&t&&o.isVector2&&t.isVector2||o&&t&&o.isVector3&&t.isVector3||o&&t&&o.isMatrix3&&t.isMatrix3?o.copy(t):this[i]=t}}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let t={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),i||(e.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Xt:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Xt:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pi.DEFAULT_IMAGE=null;Pi.DEFAULT_MAPPING=Tu;Pi.DEFAULT_ANISOTROPY=1;var xi=class n{constructor(e=0,i=0,t=0,o=1){n.prototype.isVector4=!0,this.x=e,this.y=i,this.z=t,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,t,o){return this.x=e,this.y=i,this.z=t,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let i=this.x,t=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*i+r[4]*t+r[8]*o+r[12]*s,this.y=r[1]*i+r[5]*t+r[9]*o+r[13]*s,this.z=r[2]*i+r[6]*t+r[10]*o+r[14]*s,this.w=r[3]*i+r[7]*t+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,t,o,s,a=e.elements,u=a[0],c=a[4],h=a[8],l=a[1],k=a[5],p=a[9],x=a[2],f=a[6],d=a[10];if(Math.abs(c-l)<.01&&Math.abs(h-x)<.01&&Math.abs(p-f)<.01){if(Math.abs(c+l)<.1&&Math.abs(h+x)<.1&&Math.abs(p+f)<.1&&Math.abs(u+k+d-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let Z=(u+1)/2,y=(k+1)/2,q=(d+1)/2,R=(c+l)/4,_=(h+x)/4,M=(p+f)/4;return Z>y&&Z>q?Z<.01?(t=0,o=.707106781,s=.707106781):(t=Math.sqrt(Z),o=R/t,s=_/t):y>q?y<.01?(t=.707106781,o=0,s=.707106781):(o=Math.sqrt(y),t=R/o,s=M/o):q<.01?(t=.707106781,o=.707106781,s=0):(s=Math.sqrt(q),t=_/s,o=M/s),this.set(t,o,s,i),this}let g=Math.sqrt((f-p)*(f-p)+(h-x)*(h-x)+(l-c)*(l-c));return Math.abs(g)<.001&&(g=1),this.x=(f-p)/g,this.y=(h-x)/g,this.z=(l-c)/g,this.w=Math.acos((u+k+d-1)/2),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this.w=Ce(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this.w=Ce(this.w,e,i),this}clampLength(e,i){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Ce(t,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,t){return this.x=e.x+(i.x-e.x)*t,this.y=e.y+(i.y-e.y)*t,this.z=e.z+(i.z-e.z)*t,this.w=e.w+(i.w-e.w)*t,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},om=class extends cn{constructor(e=1,i=1,t={}){super(),t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},t),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=t.depth,this.scissor=new xi(0,0,e,i),this.scissorTest=!1,this.viewport=new xi(0,0,e,i);let o={width:e,height:i,depth:t.depth},s=new Pi(o);this.textures=[];let r=t.count;for(let m=0;m<r;m++)this.textures[m]=s.clone(),this.textures[m].isRenderTargetTexture=!0,this.textures[m].renderTarget=this;this._setTextureOptions(t),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview}_setTextureOptions(e={}){let i={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let t=0;t<this.textures.length;t++)this.textures[t].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,t=1){if(this.width!==e||this.height!==i||this.depth!==t){this.width=e,this.height=i,this.depth=t;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=e,this.textures[o].image.height=i,this.textures[o].image.depth=t,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,t=e.textures.length;i<t;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let o=Object.assign({},e.textures[i].image);this.textures[i].source=new zo(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},St=class extends om{constructor(e=1,i=1,t={}){super(e,i,t),this.isWebGLRenderTarget=!0}},Ks=class extends Pi{constructor(e=null,i=1,t=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:t,depth:o},this.magFilter=tt,this.minFilter=tt,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sm=class extends Pi{constructor(e=null,i=1,t=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:t,depth:o},this.magFilter=tt,this.minFilter=tt,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=new U(1/0,1/0,1/0),i=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,t=e.length;i<t;i+=3)this.expandByPoint(wt.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,t=e.count;i<t;i++)this.expandByPoint(wt.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,t=e.length;i<t;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){let t=wt.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(t),this.max.copy(e).add(t),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);let t=e.geometry;if(t!==void 0){let s=t.getAttribute("position");if(i===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,m=s.count;r<m;r++)e.isMesh===!0?e.getVertexPosition(r,wt):wt.fromBufferAttribute(s,r),wt.applyMatrix4(e.matrixWorld),this.expandByPoint(wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wt),wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,t;return e.normal.x>0?(i=e.normal.x*this.min.x,t=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,t=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,t+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,t+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,t+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,t+=e.normal.z*this.min.z),i<=-e.constant&&t>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),qr.subVectors(this.max,ps),po.subVectors(e.a,ps),xo.subVectors(e.b,ps),yo.subVectors(e.c,ps),Zn.subVectors(xo,po),gn.subVectors(yo,xo),Jn.subVectors(po,yo);let i=[0,-Zn.z,Zn.y,0,-gn.z,gn.y,0,-Jn.z,Jn.y,Zn.z,0,-Zn.x,gn.z,0,-gn.x,Jn.z,0,-Jn.x,-Zn.y,Zn.x,0,-gn.y,gn.x,0,-Jn.y,Jn.x,0];return!La(i,po,xo,yo,qr)||(i=[1,0,0,0,1,0,0,0,1],!La(i,po,xo,yo,qr))?!1:(Mr.crossVectors(Zn,gn),i=[Mr.x,Mr.y,Mr.z],La(i,po,xo,yo,qr))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Lt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Lt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Lt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Lt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Lt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Lt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Lt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Lt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Lt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Lt=[new U,new U,new U,new U,new U,new U,new U,new U],wt=new U,Rr=new zt,po=new U,xo=new U,yo=new U,Zn=new U,gn=new U,Jn=new U,ps=new U,qr=new U,Mr=new U,Fn=new U;function La(n,e,i,t,o){for(let s=0,r=n.length-3;s<=r;s+=3){Fn.fromArray(n,s);let m=o.x*Math.abs(Fn.x)+o.y*Math.abs(Fn.y)+o.z*Math.abs(Fn.z),a=e.dot(Fn),u=i.dot(Fn),c=t.dot(Fn);if(Math.max(-Math.max(a,u,c),Math.min(a,u,c))>m)return!1}return!0}var Rk=new zt,xs=new U,Da=new U,Nt=class{constructor(e=new U,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){let t=this.center;i!==void 0?t.copy(i):Rk.setFromPoints(e).getCenter(t);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,t.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){let t=this.center.distanceToSquared(e);return i.copy(e),t>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let i=xs.lengthSq();if(i>this.radius*this.radius){let t=Math.sqrt(i),o=(t-this.radius)*.5;this.center.addScaledVector(xs,o/t),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Da)),this.expandByPoint(xs.copy(e.center).sub(Da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dt=new U,$a=new U,Ir=new U,jn=new U,eu=new U,_r=new U,iu=new U,rm=class{constructor(e=new U,i=new U(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dt)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);let t=i.dot(this.direction);return t<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let i=Dt.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Dt.copy(this.origin).addScaledVector(this.direction,i),Dt.distanceToSquared(e))}distanceSqToSegment(e,i,t,o){$a.copy(e).add(i).multiplyScalar(.5),Ir.copy(i).sub(e).normalize(),jn.copy(this.origin).sub($a);let s=e.distanceTo(i)*.5,r=-this.direction.dot(Ir),m=jn.dot(this.direction),a=-jn.dot(Ir),u=jn.lengthSq(),c=Math.abs(1-r*r),h,l,k,p;if(c>0)if(h=r*a-m,l=r*m-a,p=s*c,h>=0)if(l>=-p)if(l<=p){let x=1/c;h*=x,l*=x,k=h*(h+r*l+2*m)+l*(r*h+l+2*a)+u}else l=s,h=Math.max(0,-(r*l+m)),k=-h*h+l*(l+2*a)+u;else l=-s,h=Math.max(0,-(r*l+m)),k=-h*h+l*(l+2*a)+u;else l<=-p?(h=Math.max(0,-(-r*s+m)),l=h>0?-s:Math.min(Math.max(-s,-a),s),k=-h*h+l*(l+2*a)+u):l<=p?(h=0,l=Math.min(Math.max(-s,-a),s),k=l*(l+2*a)+u):(h=Math.max(0,-(r*s+m)),l=h>0?s:Math.min(Math.max(-s,-a),s),k=-h*h+l*(l+2*a)+u);else l=r>0?-s:s,h=Math.max(0,-(r*l+m)),k=-h*h+l*(l+2*a)+u;return t&&t.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy($a).addScaledVector(Ir,l),k}intersectSphere(e,i){Dt.subVectors(e.center,this.origin);let t=Dt.dot(this.direction),o=Dt.dot(Dt)-t*t,s=e.radius*e.radius;if(o>s)return null;let r=Math.sqrt(s-o),m=t-r,a=t+r;return a<0?null:m<0?this.at(a,i):this.at(m,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(e.normal)+e.constant)/i;return t>=0?t:null}intersectPlane(e,i){let t=this.distanceToPlane(e);return t===null?null:this.at(t,i)}intersectsPlane(e){let i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let t,o,s,r,m,a,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,l=this.origin;return u>=0?(t=(e.min.x-l.x)*u,o=(e.max.x-l.x)*u):(t=(e.max.x-l.x)*u,o=(e.min.x-l.x)*u),c>=0?(s=(e.min.y-l.y)*c,r=(e.max.y-l.y)*c):(s=(e.max.y-l.y)*c,r=(e.min.y-l.y)*c),t>r||s>o||((s>t||isNaN(t))&&(t=s),(r<o||isNaN(o))&&(o=r),h>=0?(m=(e.min.z-l.z)*h,a=(e.max.z-l.z)*h):(m=(e.max.z-l.z)*h,a=(e.min.z-l.z)*h),t>a||m>o)||((m>t||t!==t)&&(t=m),(a<o||o!==o)&&(o=a),o<0)?null:this.at(t>=0?t:o,i)}intersectsBox(e){return this.intersectBox(e,Dt)!==null}intersectTriangle(e,i,t,o,s){eu.subVectors(i,e),_r.subVectors(t,e),iu.crossVectors(eu,_r);let r=this.direction.dot(iu),m;if(r>0){if(o)return null;m=1}else if(r<0)m=-1,r=-r;else return null;jn.subVectors(this.origin,e);let a=m*this.direction.dot(_r.crossVectors(jn,_r));if(a<0)return null;let u=m*this.direction.dot(eu.cross(jn));if(u<0||a+u>r)return null;let c=-m*jn.dot(iu);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class n{constructor(e,i,t,o,s,r,m,a,u,c,h,l,k,p,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,t,o,s,r,m,a,u,c,h,l,k,p,x,f)}set(e,i,t,o,s,r,m,a,u,c,h,l,k,p,x,f){let d=this.elements;return d[0]=e,d[4]=i,d[8]=t,d[12]=o,d[1]=s,d[5]=r,d[9]=m,d[13]=a,d[2]=u,d[6]=c,d[10]=h,d[14]=l,d[3]=k,d[7]=p,d[11]=x,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let i=this.elements,t=e.elements;return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=t[11],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15],this}copyPosition(e){let i=this.elements,t=e.elements;return i[12]=t[12],i[13]=t[13],i[14]=t[14],this}setFromMatrix3(e){let i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,t){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(e,i,t){return this.set(e.x,i.x,t.x,0,e.y,i.y,t.y,0,e.z,i.z,t.z,0,0,0,0,1),this}extractRotation(e){let i=this.elements,t=e.elements,o=1/Zo.setFromMatrixColumn(e,0).length(),s=1/Zo.setFromMatrixColumn(e,1).length(),r=1/Zo.setFromMatrixColumn(e,2).length();return i[0]=t[0]*o,i[1]=t[1]*o,i[2]=t[2]*o,i[3]=0,i[4]=t[4]*s,i[5]=t[5]*s,i[6]=t[6]*s,i[7]=0,i[8]=t[8]*r,i[9]=t[9]*r,i[10]=t[10]*r,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){let i=this.elements,t=e.x,o=e.y,s=e.z,r=Math.cos(t),m=Math.sin(t),a=Math.cos(o),u=Math.sin(o),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let l=r*c,k=r*h,p=m*c,x=m*h;i[0]=a*c,i[4]=-a*h,i[8]=u,i[1]=k+p*u,i[5]=l-x*u,i[9]=-m*a,i[2]=x-l*u,i[6]=p+k*u,i[10]=r*a}else if(e.order==="YXZ"){let l=a*c,k=a*h,p=u*c,x=u*h;i[0]=l+x*m,i[4]=p*m-k,i[8]=r*u,i[1]=r*h,i[5]=r*c,i[9]=-m,i[2]=k*m-p,i[6]=x+l*m,i[10]=r*a}else if(e.order==="ZXY"){let l=a*c,k=a*h,p=u*c,x=u*h;i[0]=l-x*m,i[4]=-r*h,i[8]=p+k*m,i[1]=k+p*m,i[5]=r*c,i[9]=x-l*m,i[2]=-r*u,i[6]=m,i[10]=r*a}else if(e.order==="ZYX"){let l=r*c,k=r*h,p=m*c,x=m*h;i[0]=a*c,i[4]=p*u-k,i[8]=l*u+x,i[1]=a*h,i[5]=x*u+l,i[9]=k*u-p,i[2]=-u,i[6]=m*a,i[10]=r*a}else if(e.order==="YZX"){let l=r*a,k=r*u,p=m*a,x=m*u;i[0]=a*c,i[4]=x-l*h,i[8]=p*h+k,i[1]=h,i[5]=r*c,i[9]=-m*c,i[2]=-u*c,i[6]=k*h+p,i[10]=l-x*h}else if(e.order==="XZY"){let l=r*a,k=r*u,p=m*a,x=m*u;i[0]=a*c,i[4]=-h,i[8]=u*c,i[1]=l*h+x,i[5]=r*c,i[9]=k*h-p,i[2]=p*h-k,i[6]=m*c,i[10]=x*h+l}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qk,e,Mk)}lookAt(e,i,t){let o=this.elements;return at.subVectors(e,i),at.lengthSq()===0&&(at.z=1),at.normalize(),wn.crossVectors(t,at),wn.lengthSq()===0&&(Math.abs(t.z)===1?at.x+=1e-4:at.z+=1e-4,at.normalize(),wn.crossVectors(t,at)),wn.normalize(),Yr.crossVectors(at,wn),o[0]=wn.x,o[4]=Yr.x,o[8]=at.x,o[1]=wn.y,o[5]=Yr.y,o[9]=at.y,o[2]=wn.z,o[6]=Yr.z,o[10]=at.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let t=e.elements,o=i.elements,s=this.elements,r=t[0],m=t[4],a=t[8],u=t[12],c=t[1],h=t[5],l=t[9],k=t[13],p=t[2],x=t[6],f=t[10],d=t[14],g=t[3],Z=t[7],y=t[11],q=t[15],R=o[0],_=o[4],M=o[8],j=o[12],v=o[1],Y=o[5],b=o[9],W=o[13],X=o[2],O=o[6],N=o[10],A=o[14],F=o[3],me=o[7],se=o[11],Ze=o[15];return s[0]=r*R+m*v+a*X+u*F,s[4]=r*_+m*Y+a*O+u*me,s[8]=r*M+m*b+a*N+u*se,s[12]=r*j+m*W+a*A+u*Ze,s[1]=c*R+h*v+l*X+k*F,s[5]=c*_+h*Y+l*O+k*me,s[9]=c*M+h*b+l*N+k*se,s[13]=c*j+h*W+l*A+k*Ze,s[2]=p*R+x*v+f*X+d*F,s[6]=p*_+x*Y+f*O+d*me,s[10]=p*M+x*b+f*N+d*se,s[14]=p*j+x*W+f*A+d*Ze,s[3]=g*R+Z*v+y*X+q*F,s[7]=g*_+Z*Y+y*O+q*me,s[11]=g*M+Z*b+y*N+q*se,s[15]=g*j+Z*W+y*A+q*Ze,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){let e=this.elements,i=e[0],t=e[4],o=e[8],s=e[12],r=e[1],m=e[5],a=e[9],u=e[13],c=e[2],h=e[6],l=e[10],k=e[14],p=e[3],x=e[7],f=e[11],d=e[15];return p*(+s*a*h-o*u*h-s*m*l+t*u*l+o*m*k-t*a*k)+x*(+i*a*k-i*u*l+s*r*l-o*r*k+o*u*c-s*a*c)+f*(+i*u*h-i*m*k-s*r*h+t*r*k+s*m*c-t*u*c)+d*(-o*m*c-i*a*h+i*m*l+o*r*h-t*r*l+t*a*c)}transpose(){let e=this.elements,i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,t){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=i,o[14]=t),this}invert(){let e=this.elements,i=e[0],t=e[1],o=e[2],s=e[3],r=e[4],m=e[5],a=e[6],u=e[7],c=e[8],h=e[9],l=e[10],k=e[11],p=e[12],x=e[13],f=e[14],d=e[15],g=h*f*u-x*l*u+x*a*k-m*f*k-h*a*d+m*l*d,Z=p*l*u-c*f*u-p*a*k+r*f*k+c*a*d-r*l*d,y=c*x*u-p*h*u+p*m*k-r*x*k-c*m*d+r*h*d,q=p*h*a-c*x*a-p*m*l+r*x*l+c*m*f-r*h*f,R=i*g+t*Z+o*y+s*q;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/R;return e[0]=g*_,e[1]=(x*l*s-h*f*s-x*o*k+t*f*k+h*o*d-t*l*d)*_,e[2]=(m*f*s-x*a*s+x*o*u-t*f*u-m*o*d+t*a*d)*_,e[3]=(h*a*s-m*l*s-h*o*u+t*l*u+m*o*k-t*a*k)*_,e[4]=Z*_,e[5]=(c*f*s-p*l*s+p*o*k-i*f*k-c*o*d+i*l*d)*_,e[6]=(p*a*s-r*f*s-p*o*u+i*f*u+r*o*d-i*a*d)*_,e[7]=(r*l*s-c*a*s+c*o*u-i*l*u-r*o*k+i*a*k)*_,e[8]=y*_,e[9]=(p*h*s-c*x*s-p*t*k+i*x*k+c*t*d-i*h*d)*_,e[10]=(r*x*s-p*m*s+p*t*u-i*x*u-r*t*d+i*m*d)*_,e[11]=(c*m*s-r*h*s-c*t*u+i*h*u+r*t*k-i*m*k)*_,e[12]=q*_,e[13]=(c*x*o-p*h*o+p*t*l-i*x*l-c*t*f+i*h*f)*_,e[14]=(p*m*o-r*x*o-p*t*a+i*x*a+r*t*f-i*m*f)*_,e[15]=(r*h*o-c*m*o+c*t*a-i*h*a-r*t*l+i*m*l)*_,this}scale(e){let i=this.elements,t=e.x,o=e.y,s=e.z;return i[0]*=t,i[4]*=o,i[8]*=s,i[1]*=t,i[5]*=o,i[9]*=s,i[2]*=t,i[6]*=o,i[10]*=s,i[3]*=t,i[7]*=o,i[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],t=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,t,o))}makeTranslation(e,i,t){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,t,0,0,0,1),this}makeRotationX(e){let i=Math.cos(e),t=Math.sin(e);return this.set(1,0,0,0,0,i,-t,0,0,t,i,0,0,0,0,1),this}makeRotationY(e){let i=Math.cos(e),t=Math.sin(e);return this.set(i,0,t,0,0,1,0,0,-t,0,i,0,0,0,0,1),this}makeRotationZ(e){let i=Math.cos(e),t=Math.sin(e);return this.set(i,-t,0,0,t,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){let t=Math.cos(i),o=Math.sin(i),s=1-t,r=e.x,m=e.y,a=e.z,u=s*r,c=s*m;return this.set(u*r+t,u*m-o*a,u*a+o*m,0,u*m+o*a,c*m+t,c*a-o*r,0,u*a-o*m,c*a+o*r,s*a*a+t,0,0,0,0,1),this}makeScale(e,i,t){return this.set(e,0,0,0,0,i,0,0,0,0,t,0,0,0,0,1),this}makeShear(e,i,t,o,s,r){return this.set(1,t,s,0,e,1,r,0,i,o,1,0,0,0,0,1),this}compose(e,i,t){let o=this.elements,s=i._x,r=i._y,m=i._z,a=i._w,u=s+s,c=r+r,h=m+m,l=s*u,k=s*c,p=s*h,x=r*c,f=r*h,d=m*h,g=a*u,Z=a*c,y=a*h,q=t.x,R=t.y,_=t.z;return o[0]=(1-(x+d))*q,o[1]=(k+y)*q,o[2]=(p-Z)*q,o[3]=0,o[4]=(k-y)*R,o[5]=(1-(l+d))*R,o[6]=(f+g)*R,o[7]=0,o[8]=(p+Z)*_,o[9]=(f-g)*_,o[10]=(1-(l+x))*_,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,i,t){let o=this.elements,s=Zo.set(o[0],o[1],o[2]).length(),r=Zo.set(o[4],o[5],o[6]).length(),m=Zo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],vt.copy(this);let u=1/s,c=1/r,h=1/m;return vt.elements[0]*=u,vt.elements[1]*=u,vt.elements[2]*=u,vt.elements[4]*=c,vt.elements[5]*=c,vt.elements[6]*=c,vt.elements[8]*=h,vt.elements[9]*=h,vt.elements[10]*=h,i.setFromRotationMatrix(vt),t.x=s,t.y=r,t.z=m,this}makePerspective(e,i,t,o,s,r,m=Rt,a=!1){let u=this.elements,c=2*s/(i-e),h=2*s/(t-o),l=(i+e)/(i-e),k=(t+o)/(t-o),p,x;if(a)p=s/(r-s),x=r*s/(r-s);else if(m===Rt)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(m===Ys)p=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+m);return u[0]=c,u[4]=0,u[8]=l,u[12]=0,u[1]=0,u[5]=h,u[9]=k,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,i,t,o,s,r,m=Rt,a=!1){let u=this.elements,c=2/(i-e),h=2/(t-o),l=-(i+e)/(i-e),k=-(t+o)/(t-o),p,x;if(a)p=1/(r-s),x=r/(r-s);else if(m===Rt)p=-2/(r-s),x=-(r+s)/(r-s);else if(m===Ys)p=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+m);return u[0]=c,u[4]=0,u[8]=0,u[12]=l,u[1]=0,u[5]=h,u[9]=0,u[13]=k,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let i=this.elements,t=e.elements;for(let o=0;o<16;o++)if(i[o]!==t[o])return!1;return!0}fromArray(e,i=0){for(let t=0;t<16;t++)this.elements[t]=e[t+i];return this}toArray(e=[],i=0){let t=this.elements;return e[i]=t[0],e[i+1]=t[1],e[i+2]=t[2],e[i+3]=t[3],e[i+4]=t[4],e[i+5]=t[5],e[i+6]=t[6],e[i+7]=t[7],e[i+8]=t[8],e[i+9]=t[9],e[i+10]=t[10],e[i+11]=t[11],e[i+12]=t[12],e[i+13]=t[13],e[i+14]=t[14],e[i+15]=t[15],e}},Zo=new U,vt=new ni,qk=new U(0,0,0),Mk=new U(1,1,1),wn=new U,Yr=new U,at=new U,Jc=new ni,Fc=new hn,nt=class n{constructor(e=0,i=0,t=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=t,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,t,o=this._order){return this._x=e,this._y=i,this._z=t,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,t=!0){let o=e.elements,s=o[0],r=o[4],m=o[8],a=o[1],u=o[5],c=o[9],h=o[2],l=o[6],k=o[10];switch(i){case"XYZ":this._y=Math.asin(Ce(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-c,k),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(l,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(m,k),this._z=Math.atan2(a,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-h,k),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(l,k),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(m,k));break;case"XZY":this._z=Math.asin(-Ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(l,u),this._y=Math.atan2(m,s)):(this._x=Math.atan2(-c,k),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,t===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,t){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,i,t)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nt.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ik=0,Qc=new U,go=new hn,$t=new ni,Kr=new U,ys=new U,_k=new U,Yk=new hn,Ec=new U(1,0,0),Pc=new U(0,1,0),Hc=new U(0,0,1),Gc={type:"added"},Kk={type:"removed"},jo={type:"childadded",child:null},tu={type:"childremoved",child:null},wi=class n extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ik++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,i=new nt,t=new hn,o=new U(1,1,1);function s(){t.setFromEuler(i,!1)}function r(){i.setFromQuaternion(t,void 0,!1)}i._onChange(s),t._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ni},normalMatrix:{value:new Ee}}),this.matrix=new ni,this.matrixWorld=new ni,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return go.setFromAxisAngle(e,i),this.quaternion.multiply(go),this}rotateOnWorldAxis(e,i){return go.setFromAxisAngle(e,i),this.quaternion.premultiply(go),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,i){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($t.copy(this.matrixWorld).invert())}lookAt(e,i,t){e.isVector3?Kr.copy(e):Kr.set(e,i,t);let o=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$t.lookAt(ys,Kr,this.up):$t.lookAt(Kr,ys,this.up),this.quaternion.setFromRotationMatrix($t),o&&($t.extractRotation(o.matrixWorld),go.setFromRotationMatrix($t),this.quaternion.premultiply(go.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),jo.child=e,this.dispatchEvent(jo),jo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Kk),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$t.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$t.multiply(e.parent.matrixWorld)),e.applyMatrix4($t),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),jo.child=e,this.dispatchEvent(jo),jo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let t=0,o=this.children.length;t<o;t++){let r=this.children[t].getObjectByProperty(e,i);if(r!==void 0)return r}}getObjectsByProperty(e,i,t=[]){this[e]===i&&t.push(this);let o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,i,t);return t}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,_k),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Yk,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);let i=this.children;for(let t=0,o=i.length;t<o;t++)i[t].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let i=this.children;for(let t=0,o=i.length;t<o;t++)i[t].traverseVisible(e)}traverseAncestors(e){let i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let i=this.children;for(let t=0,o=i.length;t<o;t++)i[t].updateMatrixWorld(e)}updateWorldMatrix(e,i){let t=this.parent;if(e===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){let i=e===void 0||typeof e=="string",t={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(m=>({...m,boundingBox:m.boundingBox?m.boundingBox.toJSON():void 0,boundingSphere:m.boundingSphere?m.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(m=>({...m})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(m,a){return m[a.uuid]===void 0&&(m[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);let m=this.geometry.parameters;if(m!==void 0&&m.shapes!==void 0){let a=m.shapes;if(Array.isArray(a))for(let u=0,c=a.length;u<c;u++){let h=a[u];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let m=[];for(let a=0,u=this.material.length;a<u;a++)m.push(s(e.materials,this.material[a]));o.material=m}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let m=0;m<this.children.length;m++)o.children.push(this.children[m].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let m=0;m<this.animations.length;m++){let a=this.animations[m];o.animations.push(s(e.animations,a))}}if(i){let m=r(e.geometries),a=r(e.materials),u=r(e.textures),c=r(e.images),h=r(e.shapes),l=r(e.skeletons),k=r(e.animations),p=r(e.nodes);m.length>0&&(t.geometries=m),a.length>0&&(t.materials=a),u.length>0&&(t.textures=u),c.length>0&&(t.images=c),h.length>0&&(t.shapes=h),l.length>0&&(t.skeletons=l),k.length>0&&(t.animations=k),p.length>0&&(t.nodes=p)}return t.object=o,t;function r(m){let a=[];for(let u in m){let c=m[u];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let t=0;t<e.children.length;t++){let o=e.children[t];this.add(o.clone())}return this}};wi.DEFAULT_UP=new U(0,1,0);wi.DEFAULT_MATRIX_AUTO_UPDATE=!0;wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vt=new U,en=new U,nu=new U,tn=new U,wo=new U,vo=new U,Bc=new U,ou=new U,su=new U,ru=new U,mu=new xi,au=new xi,uu=new xi,on=class n{constructor(e=new U,i=new U,t=new U){this.a=e,this.b=i,this.c=t}static getNormal(e,i,t,o){o.subVectors(t,i),Vt.subVectors(e,i),o.cross(Vt);let s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,i,t,o,s){Vt.subVectors(o,i),en.subVectors(t,i),nu.subVectors(e,i);let r=Vt.dot(Vt),m=Vt.dot(en),a=Vt.dot(nu),u=en.dot(en),c=en.dot(nu),h=r*u-m*m;if(h===0)return s.set(0,0,0),null;let l=1/h,k=(u*a-m*c)*l,p=(r*c-m*a)*l;return s.set(1-k-p,p,k)}static containsPoint(e,i,t,o){return this.getBarycoord(e,i,t,o,tn)===null?!1:tn.x>=0&&tn.y>=0&&tn.x+tn.y<=1}static getInterpolation(e,i,t,o,s,r,m,a){return this.getBarycoord(e,i,t,o,tn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,tn.x),a.addScaledVector(r,tn.y),a.addScaledVector(m,tn.z),a)}static getInterpolatedAttribute(e,i,t,o,s,r){return mu.setScalar(0),au.setScalar(0),uu.setScalar(0),mu.fromBufferAttribute(e,i),au.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(mu,s.x),r.addScaledVector(au,s.y),r.addScaledVector(uu,s.z),r}static isFrontFacing(e,i,t,o){return Vt.subVectors(t,i),en.subVectors(e,i),Vt.cross(en).dot(o)<0}set(e,i,t){return this.a.copy(e),this.b.copy(i),this.c.copy(t),this}setFromPointsAndIndices(e,i,t,o){return this.a.copy(e[i]),this.b.copy(e[t]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,i,t,o){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,t),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vt.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Vt.cross(en).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return n.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,t,o,s){return n.getInterpolation(e,this.a,this.b,this.c,i,t,o,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){let t=this.a,o=this.b,s=this.c,r,m;wo.subVectors(o,t),vo.subVectors(s,t),ou.subVectors(e,t);let a=wo.dot(ou),u=vo.dot(ou);if(a<=0&&u<=0)return i.copy(t);su.subVectors(e,o);let c=wo.dot(su),h=vo.dot(su);if(c>=0&&h<=c)return i.copy(o);let l=a*h-c*u;if(l<=0&&a>=0&&c<=0)return r=a/(a-c),i.copy(t).addScaledVector(wo,r);ru.subVectors(e,s);let k=wo.dot(ru),p=vo.dot(ru);if(p>=0&&k<=p)return i.copy(s);let x=k*u-a*p;if(x<=0&&u>=0&&p<=0)return m=u/(u-p),i.copy(t).addScaledVector(vo,m);let f=c*p-k*h;if(f<=0&&h-c>=0&&k-p>=0)return Bc.subVectors(s,o),m=(h-c)/(h-c+(k-p)),i.copy(o).addScaledVector(Bc,m);let d=1/(f+x+l);return r=x*d,m=l*d,i.copy(t).addScaledVector(wo,r).addScaledVector(vo,m)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function cu(n,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?n+(e-n)*6*i:i<1/2?e:i<2/3?n+(e-n)*6*(2/3-i):n}var ge=class{constructor(e,i,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,t)}set(e,i,t){if(i===void 0&&t===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,i,t);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,i),this}setRGB(e,i,t,o=$e.workingColorSpace){return this.r=e,this.g=i,this.b=t,$e.colorSpaceToWorking(this,o),this}setHSL(e,i,t,o=$e.workingColorSpace){if(e=jk(e,1),i=Ce(i,0,1),t=Ce(t,0,1),i===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+i):t+i-t*i,r=2*t-s;this.r=cu(r,s,e+1/3),this.g=cu(r,s,e),this.b=cu(r,s,e-1/3)}return $e.colorSpaceToWorking(this,o),this}setStyle(e,i=Li){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=o[1],m=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(m))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,i);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(m))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,i);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(m))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,i);if(r===6)return this.setHex(parseInt(s,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Li){let t=Lh[e.toLowerCase()];return t!==void 0?this.setHex(t,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Li){return $e.workingToColorSpace(Qi.copy(this),e),Math.round(Ce(Qi.r*255,0,255))*65536+Math.round(Ce(Qi.g*255,0,255))*256+Math.round(Ce(Qi.b*255,0,255))}getHexString(e=Li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=$e.workingColorSpace){$e.workingToColorSpace(Qi.copy(this),i);let t=Qi.r,o=Qi.g,s=Qi.b,r=Math.max(t,o,s),m=Math.min(t,o,s),a,u,c=(m+r)/2;if(m===r)a=0,u=0;else{let h=r-m;switch(u=c<=.5?h/(r+m):h/(2-r-m),r){case t:a=(o-s)/h+(o<s?6:0);break;case o:a=(s-t)/h+2;break;case s:a=(t-o)/h+4;break}a/=6}return e.h=a,e.s=u,e.l=c,e}getRGB(e,i=$e.workingColorSpace){return $e.workingToColorSpace(Qi.copy(this),i),e.r=Qi.r,e.g=Qi.g,e.b=Qi.b,e}getStyle(e=Li){$e.workingToColorSpace(Qi.copy(this),e);let i=Qi.r,t=Qi.g,o=Qi.b;return e!==Li?`color(${e} ${i.toFixed(3)} ${t.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(t*255)},${Math.round(o*255)})`}offsetHSL(e,i,t){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+i,vn.l+t)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,t){return this.r=e.r+(i.r-e.r)*t,this.g=e.g+(i.g-e.g)*t,this.b=e.b+(i.b-e.b)*t,this}lerpHSL(e,i){this.getHSL(vn),e.getHSL(Ur);let t=Ha(vn.h,Ur.h,i),o=Ha(vn.s,Ur.s,i),s=Ha(vn.l,Ur.l,i);return this.setHSL(t,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let i=this.r,t=this.g,o=this.b,s=e.elements;return this.r=s[0]*i+s[3]*t+s[6]*o,this.g=s[1]*i+s[4]*t+s[7]*o,this.b=s[2]*i+s[5]*t+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qi=new ge;ge.NAMES=Lh;var Uk=0,Ot=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uk++}),this.uuid=rn(),this.name="",this.type="Material",this.blending=Gn,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lr,this.blendDst=Dr,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pn,this.stencilZFail=Pn,this.stencilZPass=Pn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let i in e){let t=e[i];if(t===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let o=this[i];if(o===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(t):o&&o.isVector3&&t&&t.isVector3?o.copy(t):this[i]=t}}toJSON(e){let i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});let t={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(t.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(t.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(e).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(e).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(e).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(e).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(e).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==Gn&&(t.blending=this.blending),this.side!==an&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==Lr&&(t.blendSrc=this.blendSrc),this.blendDst!==Dr&&(t.blendDst=this.blendDst),this.blendEquation!==Rn&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==Bn&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pn&&(t.stencilFail=this.stencilFail),this.stencilZFail!==Pn&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==Pn&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function o(s){let r=[];for(let m in s){let a=s[m];delete a.metadata,r.push(a)}return r}if(i){let s=o(e.textures),r=o(e.images);s.length>0&&(t.textures=s),r.length>0&&(t.images=r)}return t}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let i=e.clippingPlanes,t=null;if(i!==null){let o=i.length;t=new Array(o);for(let s=0;s!==o;++s)t[s]=i[s].clone()}return this.clippingPlanes=t,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ct=class extends Ot{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nt,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sn=bk();function bk(){let n=new ArrayBuffer(4),e=new Float32Array(n),i=new Uint32Array(n),t=new Uint32Array(512),o=new Uint32Array(512);for(let a=0;a<256;++a){let u=a-127;u<-27?(t[a]=0,t[a|256]=32768,o[a]=24,o[a|256]=24):u<-14?(t[a]=1024>>-u-14,t[a|256]=1024>>-u-14|32768,o[a]=-u-1,o[a|256]=-u-1):u<=15?(t[a]=u+15<<10,t[a|256]=u+15<<10|32768,o[a]=13,o[a|256]=13):u<128?(t[a]=31744,t[a|256]=64512,o[a]=24,o[a|256]=24):(t[a]=31744,t[a|256]=64512,o[a]=13,o[a|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),m=new Uint32Array(64);for(let a=1;a<1024;++a){let u=a<<13,c=0;for(;(u&8388608)===0;)u<<=1,c-=8388608;u&=-8388609,c+=947912704,s[a]=u|c}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)r[a]=a<<23;r[31]=1199570944,r[32]=2147483648;for(let a=33;a<63;++a)r[a]=2147483648+(a-32<<23);r[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(m[a]=1024);return{floatView:e,uint32View:i,baseTable:t,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:m}}function Tk(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Ce(n,-65504,65504),sn.floatView[0]=n;let e=sn.uint32View[0],i=e>>23&511;return sn.baseTable[i]+((e&8388607)>>sn.shiftTable[i])}function Wk(n){let e=n>>10;return sn.uint32View[0]=sn.mantissaTable[sn.offsetTable[e]+(n&1023)]+sn.exponentTable[e],sn.floatView[0]}var Mn=class{static toHalfFloat(e){return Tk(e)}static fromHalfFloat(e){return Wk(e)}},qi=new U,br=new ue,Xk=0,Ni=class{constructor(e,i,t=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xk++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=t,this.usage=im,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,t){e*=this.itemSize,t*=i.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=i.array[t+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,t=this.count;i<t;i++)br.fromBufferAttribute(this,i),br.applyMatrix3(e),this.setXY(i,br.x,br.y);else if(this.itemSize===3)for(let i=0,t=this.count;i<t;i++)qi.fromBufferAttribute(this,i),qi.applyMatrix3(e),this.setXYZ(i,qi.x,qi.y,qi.z);return this}applyMatrix4(e){for(let i=0,t=this.count;i<t;i++)qi.fromBufferAttribute(this,i),qi.applyMatrix4(e),this.setXYZ(i,qi.x,qi.y,qi.z);return this}applyNormalMatrix(e){for(let i=0,t=this.count;i<t;i++)qi.fromBufferAttribute(this,i),qi.applyNormalMatrix(e),this.setXYZ(i,qi.x,qi.y,qi.z);return this}transformDirection(e){for(let i=0,t=this.count;i<t;i++)qi.fromBufferAttribute(this,i),qi.transformDirection(e),this.setXYZ(i,qi.x,qi.y,qi.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let t=this.array[e*this.itemSize+i];return this.normalized&&(t=Wt(t,this.array)),t}setComponent(e,i,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize+i]=t,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Wt(i,this.array)),i}setX(e,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Wt(i,this.array)),i}setY(e,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Wt(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Wt(i,this.array)),i}setW(e,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,t){return e*=this.itemSize,this.normalized&&(i=ai(i,this.array),t=ai(t,this.array)),this.array[e+0]=i,this.array[e+1]=t,this}setXYZ(e,i,t,o){return e*=this.itemSize,this.normalized&&(i=ai(i,this.array),t=ai(t,this.array),o=ai(o,this.array)),this.array[e+0]=i,this.array[e+1]=t,this.array[e+2]=o,this}setXYZW(e,i,t,o,s){return e*=this.itemSize,this.normalized&&(i=ai(i,this.array),t=ai(t,this.array),o=ai(o,this.array),s=ai(s,this.array)),this.array[e+0]=i,this.array[e+1]=t,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==im&&(e.usage=this.usage),e}};var bs=class extends Ni{constructor(e,i,t){super(new Uint16Array(e),i,t)}};var Ts=class extends Ni{constructor(e,i,t){super(new Uint32Array(e),i,t)}};var Ae=class extends Ni{constructor(e,i,t){super(new Float32Array(e),i,t)}},Sk=0,xt=new ni,hu=new wi,Vo=new U,ut=new zt,Zs=new zt,Ti=new U,ki=class n extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sk++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pu(e)?Ts:bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,t=0){this.groups.push({start:e,count:i,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new Ee().getNormalMatrix(e);t.applyNormalMatrix(s),t.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xt.makeRotationFromQuaternion(e),this.applyMatrix4(xt),this}rotateX(e){return xt.makeRotationX(e),this.applyMatrix4(xt),this}rotateY(e){return xt.makeRotationY(e),this.applyMatrix4(xt),this}rotateZ(e){return xt.makeRotationZ(e),this.applyMatrix4(xt),this}translate(e,i,t){return xt.makeTranslation(e,i,t),this.applyMatrix4(xt),this}scale(e,i,t){return xt.makeScale(e,i,t),this.applyMatrix4(xt),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(e){let i=this.getAttribute("position");if(i===void 0){let t=[];for(let o=0,s=e.length;o<s;o++){let r=e[o];t.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ae(t,3))}else{let t=Math.min(e.length,i.count);for(let o=0;o<t;o++){let s=e[o];i.setXYZ(o,s.x,s.y,s.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let t=0,o=i.length;t<o;t++){let s=i[t];ut.setFromBufferAttribute(s),this.morphTargetsRelative?(Ti.addVectors(this.boundingBox.min,ut.min),this.boundingBox.expandByPoint(Ti),Ti.addVectors(this.boundingBox.max,ut.max),this.boundingBox.expandByPoint(Ti)):(this.boundingBox.expandByPoint(ut.min),this.boundingBox.expandByPoint(ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nt);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let t=this.boundingSphere.center;if(ut.setFromBufferAttribute(e),i)for(let s=0,r=i.length;s<r;s++){let m=i[s];Zs.setFromBufferAttribute(m),this.morphTargetsRelative?(Ti.addVectors(ut.min,Zs.min),ut.expandByPoint(Ti),Ti.addVectors(ut.max,Zs.max),ut.expandByPoint(Ti)):(ut.expandByPoint(Zs.min),ut.expandByPoint(Zs.max))}ut.getCenter(t);let o=0;for(let s=0,r=e.count;s<r;s++)Ti.fromBufferAttribute(e,s),o=Math.max(o,t.distanceToSquared(Ti));if(i)for(let s=0,r=i.length;s<r;s++){let m=i[s],a=this.morphTargetsRelative;for(let u=0,c=m.count;u<c;u++)Ti.fromBufferAttribute(m,u),a&&(Vo.fromBufferAttribute(e,u),Ti.add(Vo)),o=Math.max(o,t.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=i.position,o=i.normal,s=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ni(new Float32Array(4*t.count),4));let r=this.getAttribute("tangent"),m=[],a=[];for(let M=0;M<t.count;M++)m[M]=new U,a[M]=new U;let u=new U,c=new U,h=new U,l=new ue,k=new ue,p=new ue,x=new U,f=new U;function d(M,j,v){u.fromBufferAttribute(t,M),c.fromBufferAttribute(t,j),h.fromBufferAttribute(t,v),l.fromBufferAttribute(s,M),k.fromBufferAttribute(s,j),p.fromBufferAttribute(s,v),c.sub(u),h.sub(u),k.sub(l),p.sub(l);let Y=1/(k.x*p.y-p.x*k.y);isFinite(Y)&&(x.copy(c).multiplyScalar(p.y).addScaledVector(h,-k.y).multiplyScalar(Y),f.copy(h).multiplyScalar(k.x).addScaledVector(c,-p.x).multiplyScalar(Y),m[M].add(x),m[j].add(x),m[v].add(x),a[M].add(f),a[j].add(f),a[v].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let M=0,j=g.length;M<j;++M){let v=g[M],Y=v.start,b=v.count;for(let W=Y,X=Y+b;W<X;W+=3)d(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let Z=new U,y=new U,q=new U,R=new U;function _(M){q.fromBufferAttribute(o,M),R.copy(q);let j=m[M];Z.copy(j),Z.sub(q.multiplyScalar(q.dot(j))).normalize(),y.crossVectors(R,j);let Y=y.dot(a[M])<0?-1:1;r.setXYZW(M,Z.x,Z.y,Z.z,Y)}for(let M=0,j=g.length;M<j;++M){let v=g[M],Y=v.start,b=v.count;for(let W=Y,X=Y+b;W<X;W+=3)_(e.getX(W+0)),_(e.getX(W+1)),_(e.getX(W+2))}}computeVertexNormals(){let e=this.index,i=this.getAttribute("position");if(i!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new Ni(new Float32Array(i.count*3),3),this.setAttribute("normal",t);else for(let l=0,k=t.count;l<k;l++)t.setXYZ(l,0,0,0);let o=new U,s=new U,r=new U,m=new U,a=new U,u=new U,c=new U,h=new U;if(e)for(let l=0,k=e.count;l<k;l+=3){let p=e.getX(l+0),x=e.getX(l+1),f=e.getX(l+2);o.fromBufferAttribute(i,p),s.fromBufferAttribute(i,x),r.fromBufferAttribute(i,f),c.subVectors(r,s),h.subVectors(o,s),c.cross(h),m.fromBufferAttribute(t,p),a.fromBufferAttribute(t,x),u.fromBufferAttribute(t,f),m.add(c),a.add(c),u.add(c),t.setXYZ(p,m.x,m.y,m.z),t.setXYZ(x,a.x,a.y,a.z),t.setXYZ(f,u.x,u.y,u.z)}else for(let l=0,k=i.count;l<k;l+=3)o.fromBufferAttribute(i,l+0),s.fromBufferAttribute(i,l+1),r.fromBufferAttribute(i,l+2),c.subVectors(r,s),h.subVectors(o,s),c.cross(h),t.setXYZ(l+0,c.x,c.y,c.z),t.setXYZ(l+1,c.x,c.y,c.z),t.setXYZ(l+2,c.x,c.y,c.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let i=0,t=e.count;i<t;i++)Ti.fromBufferAttribute(e,i),Ti.normalize(),e.setXYZ(i,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(m,a){let u=m.array,c=m.itemSize,h=m.normalized,l=new u.constructor(a.length*c),k=0,p=0;for(let x=0,f=a.length;x<f;x++){m.isInterleavedBufferAttribute?k=a[x]*m.data.stride+m.offset:k=a[x]*c;for(let d=0;d<c;d++)l[p++]=u[k++]}return new Ni(l,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new n,t=this.index.array,o=this.attributes;for(let m in o){let a=o[m],u=e(a,t);i.setAttribute(m,u)}let s=this.morphAttributes;for(let m in s){let a=[],u=s[m];for(let c=0,h=u.length;c<h;c++){let l=u[c],k=e(l,t);a.push(k)}i.morphAttributes[m]=a}i.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let m=0,a=r.length;m<a;m++){let u=r[m];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let u in a)a[u]!==void 0&&(e[u]=a[u]);return e}e.data={attributes:{}};let i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let t=this.attributes;for(let a in t){let u=t[a];e.data.attributes[a]=u.toJSON(e.data)}let o={},s=!1;for(let a in this.morphAttributes){let u=this.morphAttributes[a],c=[];for(let h=0,l=u.length;h<l;h++){let k=u[h];c.push(k.toJSON(e.data))}c.length>0&&(o[a]=c,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let m=this.boundingSphere;return m!==null&&(e.data.boundingSphere=m.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=e.name;let t=e.index;t!==null&&this.setIndex(t.clone());let o=e.attributes;for(let u in o){let c=o[u];this.setAttribute(u,c.clone(i))}let s=e.morphAttributes;for(let u in s){let c=[],h=s[u];for(let l=0,k=h.length;l<k;l++)c.push(h[l].clone(i));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}let m=e.boundingBox;m!==null&&(this.boundingBox=m.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cc=new ni,Qn=new rm,Tr=new Nt,Ac=new U,Wr=new U,Xr=new U,Sr=new U,lu=new U,zr=new U,Lc=new U,Nr=new U,yi=class extends wi{constructor(e=new ki,i=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,t=Object.keys(i);if(t.length>0){let o=i[t[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){let m=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[m]=s}}}}getVertexPosition(e,i){let t=this.geometry,o=t.attributes.position,s=t.morphAttributes.position,r=t.morphTargetsRelative;i.fromBufferAttribute(o,e);let m=this.morphTargetInfluences;if(s&&m){zr.set(0,0,0);for(let a=0,u=s.length;a<u;a++){let c=m[a],h=s[a];c!==0&&(lu.fromBufferAttribute(h,e),r?zr.addScaledVector(lu,c):zr.addScaledVector(lu.sub(i),c))}i.add(zr)}return i}raycast(e,i){let t=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere),Tr.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),!(Tr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Tr,Ac)===null||Qn.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(Cc.copy(s).invert(),Qn.copy(e.ray).applyMatrix4(Cc),!(t.boundingBox!==null&&Qn.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(e,i,Qn)))}_computeIntersections(e,i,t){let o,s=this.geometry,r=this.material,m=s.index,a=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,l=s.groups,k=s.drawRange;if(m!==null)if(Array.isArray(r))for(let p=0,x=l.length;p<x;p++){let f=l[p],d=r[f.materialIndex],g=Math.max(f.start,k.start),Z=Math.min(m.count,Math.min(f.start+f.count,k.start+k.count));for(let y=g,q=Z;y<q;y+=3){let R=m.getX(y),_=m.getX(y+1),M=m.getX(y+2);o=Or(this,d,e,t,u,c,h,R,_,M),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=f.materialIndex,i.push(o))}}else{let p=Math.max(0,k.start),x=Math.min(m.count,k.start+k.count);for(let f=p,d=x;f<d;f+=3){let g=m.getX(f),Z=m.getX(f+1),y=m.getX(f+2);o=Or(this,r,e,t,u,c,h,g,Z,y),o&&(o.faceIndex=Math.floor(f/3),i.push(o))}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,x=l.length;p<x;p++){let f=l[p],d=r[f.materialIndex],g=Math.max(f.start,k.start),Z=Math.min(a.count,Math.min(f.start+f.count,k.start+k.count));for(let y=g,q=Z;y<q;y+=3){let R=y,_=y+1,M=y+2;o=Or(this,d,e,t,u,c,h,R,_,M),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=f.materialIndex,i.push(o))}}else{let p=Math.max(0,k.start),x=Math.min(a.count,k.start+k.count);for(let f=p,d=x;f<d;f+=3){let g=f,Z=f+1,y=f+2;o=Or(this,r,e,t,u,c,h,g,Z,y),o&&(o.faceIndex=Math.floor(f/3),i.push(o))}}}};function zk(n,e,i,t,o,s,r,m){let a;if(e.side===Oi?a=t.intersectTriangle(r,s,o,!0,m):a=t.intersectTriangle(o,s,r,e.side===an,m),a===null)return null;Nr.copy(m),Nr.applyMatrix4(n.matrixWorld);let u=i.ray.origin.distanceTo(Nr);return u<i.near||u>i.far?null:{distance:u,point:Nr.clone(),object:n}}function Or(n,e,i,t,o,s,r,m,a,u){n.getVertexPosition(m,Wr),n.getVertexPosition(a,Xr),n.getVertexPosition(u,Sr);let c=zk(n,e,i,t,Wr,Xr,Sr,Lc);if(c){let h=new U;on.getBarycoord(Lc,Wr,Xr,Sr,h),o&&(c.uv=on.getInterpolatedAttribute(o,m,a,u,h,new ue)),s&&(c.uv1=on.getInterpolatedAttribute(s,m,a,u,h,new ue)),r&&(c.normal=on.getInterpolatedAttribute(r,m,a,u,h,new U),c.normal.dot(t.direction)>0&&c.normal.multiplyScalar(-1));let l={a:m,b:a,c:u,normal:new U,materialIndex:0};on.getNormal(Wr,Xr,Sr,l.normal),c.face=l,c.barycoord=h}return c}var qt=class n extends ki{constructor(e=1,i=1,t=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:t,widthSegments:o,heightSegments:s,depthSegments:r};let m=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);let a=[],u=[],c=[],h=[],l=0,k=0;p("z","y","x",-1,-1,t,i,e,r,s,0),p("z","y","x",1,-1,t,i,-e,r,s,1),p("x","z","y",1,1,e,t,i,o,r,2),p("x","z","y",1,-1,e,t,-i,o,r,3),p("x","y","z",1,-1,e,i,t,o,s,4),p("x","y","z",-1,-1,e,i,-t,o,s,5),this.setIndex(a),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2));function p(x,f,d,g,Z,y,q,R,_,M,j){let v=y/_,Y=q/M,b=y/2,W=q/2,X=R/2,O=_+1,N=M+1,A=0,F=0,me=new U;for(let se=0;se<N;se++){let Ze=se*Y-W;for(let Ye=0;Ye<O;Ye++){let Je=Ye*v-b;me[x]=Je*g,me[f]=Ze*Z,me[d]=X,u.push(me.x,me.y,me.z),me[x]=0,me[f]=0,me[d]=R>0?1:-1,c.push(me.x,me.y,me.z),h.push(Ye/_),h.push(1-se/M),A+=1}}for(let se=0;se<M;se++)for(let Ze=0;Ze<_;Ze++){let Ye=l+Ze+O*se,Je=l+Ze+O*(se+1),Le=l+(Ze+1)+O*(se+1),Ge=l+(Ze+1)+O*se;a.push(Ye,Je,Ge),a.push(Je,Le,Ge),F+=6}m.addGroup(k,F,j),k+=F,l+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function io(n){let e={};for(let i in n){e[i]={};for(let t in n[i]){let o=n[i][t];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][t]=null):e[i][t]=o.clone():Array.isArray(o)?e[i][t]=o.slice():e[i][t]=o}}return e}function Hi(n){let e={};for(let i=0;i<n.length;i++){let t=io(n[i]);for(let o in t)e[o]=t[o]}return e}function Nk(n){let e=[];for(let i=0;i<n.length;i++)e.push(n[i].clone());return e}function Hu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Dh={clone:io,merge:Hi},Ok=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jk=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wi=class extends Ot{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ok,this.fragmentShader=Jk,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=Nk(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(let o in this.uniforms){let r=this.uniforms[o].value;r&&r.isTexture?i.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?i.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?i.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?i.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?i.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?i.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?i.uniforms[o]={type:"m4",value:r.toArray()}:i.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let t={};for(let o in this.extensions)this.extensions[o]===!0&&(t[o]=!0);return Object.keys(t).length>0&&(i.extensions=t),i}},Ws=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ni,this.projectionMatrix=new ni,this.projectionMatrixInverse=new ni,this.coordinateSystem=Rt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new U,Dc=new ue,$c=new ue,Ei=class extends Ws{constructor(e=50,i=1,t=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=t,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let i=.5*this.getFilmHeight()/e;this.fov=tm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tm*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,t){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,i){return this.getViewBounds(e,Dc,$c),i.subVectors($c,Dc)}setViewOffset(e,i,t,o,s,r){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=t,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,i=e*Math.tan(Pa*.5*this.fov)/this.zoom,t=2*i,o=this.aspect*t,s=-.5*o,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,u=r.fullHeight;s+=r.offsetX*o/a,i-=r.offsetY*t/u,o*=r.width/a,t*=r.height/u}let m=this.filmOffset;m!==0&&(s+=e*m/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,i,i-t,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}},Ro=-90,qo=1,mm=class extends wi{constructor(e,i,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Ei(Ro,qo,e,i);o.layers=this.layers,this.add(o);let s=new Ei(Ro,qo,e,i);s.layers=this.layers,this.add(s);let r=new Ei(Ro,qo,e,i);r.layers=this.layers,this.add(r);let m=new Ei(Ro,qo,e,i);m.layers=this.layers,this.add(m);let a=new Ei(Ro,qo,e,i);a.layers=this.layers,this.add(a);let u=new Ei(Ro,qo,e,i);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,i=this.children.concat(),[t,o,s,r,m,a]=i;for(let u of i)this.remove(u);if(e===Rt)t.up.set(0,1,0),t.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),m.up.set(0,1,0),m.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Ys)t.up.set(0,-1,0),t.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),m.up.set(0,-1,0),m.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of i)this.add(u),u.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,m,a,u,c]=this.children,h=e.getRenderTarget(),l=e.getActiveCubeFace(),k=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,e.setRenderTarget(t,0,o),e.render(i,s),e.setRenderTarget(t,1,o),e.render(i,r),e.setRenderTarget(t,2,o),e.render(i,m),e.setRenderTarget(t,3,o),e.render(i,a),e.setRenderTarget(t,4,o),e.render(i,u),t.texture.generateMipmaps=x,e.setRenderTarget(t,5,o),e.render(i,c),e.setRenderTarget(h,l,k),e.xr.enabled=p,t.texture.needsPMREMUpdate=!0}},Xs=class extends Pi{constructor(e=[],i=$n,t,o,s,r,m,a,u,c){super(e,i,t,o,s,r,m,a,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},am=class extends St{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;let t={width:e,height:e,depth:1},o=[t,t,t,t,t,t];this.texture=new Xs(o),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new qt(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:io(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Oi,blending:ln});s.uniforms.tEquirect.value=i;let r=new yi(o,s),m=i.minFilter;return i.minFilter===dn&&(i.minFilter=Mi),new mm(1,10,this).update(e,r),i.minFilter=m,r.geometry.dispose(),r.material.dispose(),this}clear(e,i=!0,t=!0,o=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(i,t,o);e.setRenderTarget(s)}},yt=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fk={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let i=this._hand;if(i)for(let t of e.hand.values())this._getHandJoint(i,t)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,t){let o=null,s=null,r=null,m=this._targetRay,a=this._grip,u=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let x of e.hand.values()){let f=i.getJointPose(x,t),d=this._getHandJoint(u,x);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],l=c.position.distanceTo(h.position),k=.02,p=.005;u.inputState.pinching&&l>k+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&l<=k-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=i.getPose(e.gripSpace,t),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));m!==null&&(o=i.getPose(e.targetRaySpace,t),o===null&&s!==null&&(o=s),o!==null&&(m.matrix.fromArray(o.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,o.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(o.linearVelocity)):m.hasLinearVelocity=!1,o.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(o.angularVelocity)):m.hasAngularVelocity=!1,this.dispatchEvent(Fk)))}return m!==null&&(m.visible=o!==null),a!==null&&(a.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){let t=new yt;t.matrixAutoUpdate=!1,t.visible=!1,e.joints[i.jointName]=t,e.add(t)}return e.joints[i.jointName]}},Ss=class n{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=i}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nt,this.environmentIntensity=1,this.environmentRotation=new nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}},Ns=class{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=im,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,t){e*=this.stride,t*=i.stride;for(let o=0,s=this.stride;o<s;o++)this.array[e+o]=i.array[t+o];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(i,this.stride);return t.setUsage(this.usage),t}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ai=new U,Oo=class n{constructor(e,i,t,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=t,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,t=this.data.count;i<t;i++)Ai.fromBufferAttribute(this,i),Ai.applyMatrix4(e),this.setXYZ(i,Ai.x,Ai.y,Ai.z);return this}applyNormalMatrix(e){for(let i=0,t=this.count;i<t;i++)Ai.fromBufferAttribute(this,i),Ai.applyNormalMatrix(e),this.setXYZ(i,Ai.x,Ai.y,Ai.z);return this}transformDirection(e){for(let i=0,t=this.count;i<t;i++)Ai.fromBufferAttribute(this,i),Ai.transformDirection(e),this.setXYZ(i,Ai.x,Ai.y,Ai.z);return this}getComponent(e,i){let t=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(t=Wt(t,this.array)),t}setComponent(e,i,t){return this.normalized&&(t=ai(t,this.array)),this.data.array[e*this.data.stride+this.offset+i]=t,this}setX(e,i){return this.normalized&&(i=ai(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=ai(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=ai(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=ai(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Wt(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Wt(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Wt(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Wt(i,this.array)),i}setXY(e,i,t){return e=e*this.data.stride+this.offset,this.normalized&&(i=ai(i,this.array),t=ai(t,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=t,this}setXYZ(e,i,t,o){return e=e*this.data.stride+this.offset,this.normalized&&(i=ai(i,this.array),t=ai(t,this.array),o=ai(o,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=t,this.data.array[e+2]=o,this}setXYZW(e,i,t,o,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=ai(i,this.array),t=ai(t,this.array),o=ai(o,this.array),s=ai(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=t,this.data.array[e+2]=o,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let t=0;t<this.count;t++){let o=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[o+s])}return new Ni(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let t=0;t<this.count;t++){let o=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jo=class extends Ot{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mo,gs=new U,Io=new U,_o=new U,Yo=new ue,js=new ue,$h=new ni,Jr=new U,ws=new U,Fr=new U,eh=new ue,ku=new ue,ih=new ue,Os=class extends wi{constructor(e=new Jo){if(super(),this.isSprite=!0,this.type="Sprite",Mo===void 0){Mo=new ki;let i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new Ns(i,5);Mo.setIndex([0,1,2,0,2,3]),Mo.setAttribute("position",new Oo(t,3,0,!1)),Mo.setAttribute("uv",new Oo(t,2,3,!1))}this.geometry=Mo,this.material=e,this.center=new ue(.5,.5),this.count=1}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),$h.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_o.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-_o.z);let t=this.material.rotation,o,s;t!==0&&(s=Math.cos(t),o=Math.sin(t));let r=this.center;Qr(Jr.set(-.5,-.5,0),_o,r,Io,o,s),Qr(ws.set(.5,-.5,0),_o,r,Io,o,s),Qr(Fr.set(.5,.5,0),_o,r,Io,o,s),eh.set(0,0),ku.set(1,0),ih.set(1,1);let m=e.ray.intersectTriangle(Jr,ws,Fr,!1,gs);if(m===null&&(Qr(ws.set(-.5,.5,0),_o,r,Io,o,s),ku.set(0,1),m=e.ray.intersectTriangle(Jr,Fr,ws,!1,gs),m===null))return;let a=e.ray.origin.distanceTo(gs);a<e.near||a>e.far||i.push({distance:a,point:gs.clone(),uv:on.getInterpolation(gs,Jr,ws,Fr,eh,ku,ih,new ue),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qr(n,e,i,t,o,s){Yo.subVectors(n,i).addScalar(.5).multiply(t),o!==void 0?(js.x=s*Yo.x-o*Yo.y,js.y=o*Yo.x+s*Yo.y):js.copy(Yo),n.copy(e),n.x+=js.x,n.y+=js.y,n.applyMatrix4($h)}var In=class extends Pi{constructor(e=null,i=1,t=1,o,s,r,m,a,u=tt,c=tt,h,l){super(null,r,m,a,u,c,o,s,h,l),this.isDataTexture=!0,this.image={data:e,width:i,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends Ni{constructor(e,i,t,o=1){super(e,i,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ko=new ni,th=new ni,Er=[],nh=new zt,Qk=new ni,vs=new yi,Vs=new Nt,_n=class extends yi{constructor(e,i,t){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<t;o++)this.setMatrixAt(o,Qk)}computeBoundingBox(){let e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<i;t++)this.getMatrixAt(t,Ko),nh.copy(e.boundingBox).applyMatrix4(Ko),this.boundingBox.union(nh)}computeBoundingSphere(){let e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<i;t++)this.getMatrixAt(t,Ko),Vs.copy(e.boundingSphere).applyMatrix4(Ko),this.boundingSphere.union(Vs)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){let t=i.morphTargetInfluences,o=this.morphTexture.source.data.data,s=t.length+1,r=e*s+1;for(let m=0;m<t.length;m++)t[m]=o[r+m]}raycast(e,i){let t=this.matrixWorld,o=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(t),e.ray.intersectsSphere(Vs)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Ko),th.multiplyMatrices(t,Ko),vs.matrixWorld=th,vs.raycast(e,Er);for(let r=0,m=Er.length;r<m;r++){let a=Er[r];a.instanceId=s,a.object=this,i.push(a)}Er.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){let t=i.morphTargetInfluences,o=t.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(o*this.count),o,this.count,Fm,Di));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<t.length;u++)r+=t[u];let m=this.geometry.morphTargetsRelative?1:1-r,a=o*e;s[a]=m,s.set(t,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},du=new U,Ek=new U,Pk=new Ee,Tt=class{constructor(e=new U(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,t,o){return this.normal.set(e,i,t),this.constant=o,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,t){let o=du.subVectors(t,i).cross(Ek.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){let t=e.delta(du),o=this.normal.dot(t);if(o===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:i.copy(e.start).addScaledVector(t,s)}intersectsLine(e){let i=this.distanceToPoint(e.start),t=this.distanceToPoint(e.end);return i<0&&t>0||t<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){let t=i||Pk.getNormalMatrix(e),o=this.coplanarPoint(du).applyMatrix4(e),s=this.normal.applyMatrix3(t).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},En=new Nt,Hk=new ue(.5,.5),Pr=new U,Qo=class{constructor(e=new Tt,i=new Tt,t=new Tt,o=new Tt,s=new Tt,r=new Tt){this.planes=[e,i,t,o,s,r]}set(e,i,t,o,s,r){let m=this.planes;return m[0].copy(e),m[1].copy(i),m[2].copy(t),m[3].copy(o),m[4].copy(s),m[5].copy(r),this}copy(e){let i=this.planes;for(let t=0;t<6;t++)i[t].copy(e.planes[t]);return this}setFromProjectionMatrix(e,i=Rt,t=!1){let o=this.planes,s=e.elements,r=s[0],m=s[1],a=s[2],u=s[3],c=s[4],h=s[5],l=s[6],k=s[7],p=s[8],x=s[9],f=s[10],d=s[11],g=s[12],Z=s[13],y=s[14],q=s[15];if(o[0].setComponents(u-r,k-c,d-p,q-g).normalize(),o[1].setComponents(u+r,k+c,d+p,q+g).normalize(),o[2].setComponents(u+m,k+h,d+x,q+Z).normalize(),o[3].setComponents(u-m,k-h,d-x,q-Z).normalize(),t)o[4].setComponents(a,l,f,y).normalize(),o[5].setComponents(u-a,k-l,d-f,q-y).normalize();else if(o[4].setComponents(u-a,k-l,d-f,q-y).normalize(),i===Rt)o[5].setComponents(u+a,k+l,d+f,q+y).normalize();else if(i===Ys)o[5].setComponents(a,l,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),En.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),En.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(En)}intersectsSprite(e){En.center.set(0,0,0);let i=Hk.distanceTo(e.center);return En.radius=.7071067811865476+i,En.applyMatrix4(e.matrixWorld),this.intersectsSphere(En)}intersectsSphere(e){let i=this.planes,t=e.center,o=-e.radius;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<o)return!1;return!0}intersectsBox(e){let i=this.planes;for(let t=0;t<6;t++){let o=i[t];if(Pr.x=o.normal.x>0?e.max.x:e.min.x,Pr.y=o.normal.y>0?e.max.y:e.min.y,Pr.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(e){let i=this.planes;for(let t=0;t<6;t++)if(i[t].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Js=class extends Pi{constructor(e,i,t,o,s,r,m,a,u){super(e,i,t,o,s,r,m,a,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fs=class extends Pi{constructor(e,i,t=Tn,o,s,r,m=tt,a=tt,u,c=Wo,h=1){if(c!==Wo&&c!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:i,depth:h};super(l,o,s,r,m,a,c,t,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}},Qs=class extends Pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yn=class n extends ki{constructor(e=1,i=1,t=1,o=32,s=1,r=!1,m=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:t,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:m,thetaLength:a};let u=this;o=Math.floor(o),s=Math.floor(s);let c=[],h=[],l=[],k=[],p=0,x=[],f=t/2,d=0;g(),r===!1&&(e>0&&Z(!0),i>0&&Z(!1)),this.setIndex(c),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(k,2));function g(){let y=new U,q=new U,R=0,_=(i-e)/t;for(let M=0;M<=s;M++){let j=[],v=M/s,Y=v*(i-e)+e;for(let b=0;b<=o;b++){let W=b/o,X=W*a+m,O=Math.sin(X),N=Math.cos(X);q.x=Y*O,q.y=-v*t+f,q.z=Y*N,h.push(q.x,q.y,q.z),y.set(O,_,N).normalize(),l.push(y.x,y.y,y.z),k.push(W,1-v),j.push(p++)}x.push(j)}for(let M=0;M<o;M++)for(let j=0;j<s;j++){let v=x[j][M],Y=x[j+1][M],b=x[j+1][M+1],W=x[j][M+1];(e>0||j!==0)&&(c.push(v,Y,W),R+=3),(i>0||j!==s-1)&&(c.push(Y,b,W),R+=3)}u.addGroup(d,R,0),d+=R}function Z(y){let q=p,R=new ue,_=new U,M=0,j=y===!0?e:i,v=y===!0?1:-1;for(let b=1;b<=o;b++)h.push(0,f*v,0),l.push(0,v,0),k.push(.5,.5),p++;let Y=p;for(let b=0;b<=o;b++){let X=b/o*a+m,O=Math.cos(X),N=Math.sin(X);_.x=j*N,_.y=f*v,_.z=j*O,h.push(_.x,_.y,_.z),l.push(0,v,0),R.x=O*.5+.5,R.y=N*.5*v+.5,k.push(R.x,R.y),p++}for(let b=0;b<o;b++){let W=q+b,X=Y+b;y===!0?c.push(X,X+1,W):c.push(X+1,X,W),M+=3}u.addGroup(d,M,y===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Es=class n extends ki{constructor(e=[],i=[],t=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:t,detail:o};let s=[],r=[];m(o),u(t),c(),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(s.slice(),3)),this.setAttribute("uv",new Ae(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function m(g){let Z=new U,y=new U,q=new U;for(let R=0;R<i.length;R+=3)k(i[R+0],Z),k(i[R+1],y),k(i[R+2],q),a(Z,y,q,g)}function a(g,Z,y,q){let R=q+1,_=[];for(let M=0;M<=R;M++){_[M]=[];let j=g.clone().lerp(y,M/R),v=Z.clone().lerp(y,M/R),Y=R-M;for(let b=0;b<=Y;b++)b===0&&M===R?_[M][b]=j:_[M][b]=j.clone().lerp(v,b/Y)}for(let M=0;M<R;M++)for(let j=0;j<2*(R-M)-1;j++){let v=Math.floor(j/2);j%2===0?(l(_[M][v+1]),l(_[M+1][v]),l(_[M][v])):(l(_[M][v+1]),l(_[M+1][v+1]),l(_[M+1][v]))}}function u(g){let Z=new U;for(let y=0;y<s.length;y+=3)Z.x=s[y+0],Z.y=s[y+1],Z.z=s[y+2],Z.normalize().multiplyScalar(g),s[y+0]=Z.x,s[y+1]=Z.y,s[y+2]=Z.z}function c(){let g=new U;for(let Z=0;Z<s.length;Z+=3){g.x=s[Z+0],g.y=s[Z+1],g.z=s[Z+2];let y=f(g)/2/Math.PI+.5,q=d(g)/Math.PI+.5;r.push(y,1-q)}p(),h()}function h(){for(let g=0;g<r.length;g+=6){let Z=r[g+0],y=r[g+2],q=r[g+4],R=Math.max(Z,y,q),_=Math.min(Z,y,q);R>.9&&_<.1&&(Z<.2&&(r[g+0]+=1),y<.2&&(r[g+2]+=1),q<.2&&(r[g+4]+=1))}}function l(g){s.push(g.x,g.y,g.z)}function k(g,Z){let y=g*3;Z.x=e[y+0],Z.y=e[y+1],Z.z=e[y+2]}function p(){let g=new U,Z=new U,y=new U,q=new U,R=new ue,_=new ue,M=new ue;for(let j=0,v=0;j<s.length;j+=9,v+=6){g.set(s[j+0],s[j+1],s[j+2]),Z.set(s[j+3],s[j+4],s[j+5]),y.set(s[j+6],s[j+7],s[j+8]),R.set(r[v+0],r[v+1]),_.set(r[v+2],r[v+3]),M.set(r[v+4],r[v+5]),q.copy(g).add(Z).add(y).divideScalar(3);let Y=f(q);x(R,v+0,g,Y),x(_,v+2,Z,Y),x(M,v+4,y,Y)}}function x(g,Z,y,q){q<0&&g.x===1&&(r[Z]=g.x-1),y.x===0&&y.z===0&&(r[Z]=q/2/Math.PI+.5)}function f(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ps=class n extends Es{constructor(e=1,i=0){let t=(1+Math.sqrt(5))/2,o=1/t,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-t,0,-o,t,0,o,-t,0,o,t,-o,-t,0,-o,t,0,o,-t,0,o,t,0,-t,0,-o,t,0,-o,-t,0,o,t,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new n(e.radius,e.detail)}};var ht=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){let t=this.getUtoTmapping(e);return this.getPoint(t,i)}getPoints(e=5){let i=[];for(let t=0;t<=e;t++)i.push(this.getPoint(t/e));return i}getSpacedPoints(e=5){let i=[];for(let t=0;t<=e;t++)i.push(this.getPointAt(t/e));return i}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],t,o=this.getPoint(0),s=0;i.push(0);for(let r=1;r<=e;r++)t=this.getPoint(r/e),s+=t.distanceTo(o),i.push(s),o=t;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){let t=this.getLengths(),o=0,s=t.length,r;i?r=i:r=e*t[s-1];let m=0,a=s-1,u;for(;m<=a;)if(o=Math.floor(m+(a-m)/2),u=t[o]-r,u<0)m=o+1;else if(u>0)a=o-1;else{a=o;break}if(o=a,t[o]===r)return o/(s-1);let c=t[o],l=t[o+1]-c,k=(r-c)/l;return(o+k)/(s-1)}getTangent(e,i){let o=e-1e-4,s=e+1e-4;o<0&&(o=0),s>1&&(s=1);let r=this.getPoint(o),m=this.getPoint(s),a=i||(r.isVector2?new ue:new U);return a.copy(m).sub(r).normalize(),a}getTangentAt(e,i){let t=this.getUtoTmapping(e);return this.getTangent(t,i)}computeFrenetFrames(e,i=!1){let t=new U,o=[],s=[],r=[],m=new U,a=new ni;for(let k=0;k<=e;k++){let p=k/e;o[k]=this.getTangentAt(p,new U)}s[0]=new U,r[0]=new U;let u=Number.MAX_VALUE,c=Math.abs(o[0].x),h=Math.abs(o[0].y),l=Math.abs(o[0].z);c<=u&&(u=c,t.set(1,0,0)),h<=u&&(u=h,t.set(0,1,0)),l<=u&&t.set(0,0,1),m.crossVectors(o[0],t).normalize(),s[0].crossVectors(o[0],m),r[0].crossVectors(o[0],s[0]);for(let k=1;k<=e;k++){if(s[k]=s[k-1].clone(),r[k]=r[k-1].clone(),m.crossVectors(o[k-1],o[k]),m.length()>Number.EPSILON){m.normalize();let p=Math.acos(Ce(o[k-1].dot(o[k]),-1,1));s[k].applyMatrix4(a.makeRotationAxis(m,p))}r[k].crossVectors(o[k],s[k])}if(i===!0){let k=Math.acos(Ce(s[0].dot(s[e]),-1,1));k/=e,o[0].dot(m.crossVectors(s[0],s[e]))>0&&(k=-k);for(let p=1;p<=e;p++)s[p].applyMatrix4(a.makeRotationAxis(o[p],k*p)),r[p].crossVectors(o[p],s[p])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Eo=class extends ht{constructor(e=0,i=0,t=1,o=1,s=0,r=Math.PI*2,m=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=t,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=m,this.aRotation=a}getPoint(e,i=new ue){let t=i,o=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);let m=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(m),u=this.aY+this.yRadius*Math.sin(m);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),l=a-this.aX,k=u-this.aY;a=l*c-k*h+this.aX,u=l*h+k*c+this.aY}return t.set(a,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},um=class extends Eo{constructor(e,i,t,o,s,r){super(e,i,t,t,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let n=0,e=0,i=0,t=0;function o(s,r,m,a){n=s,e=m,i=-3*s+3*r-2*m-a,t=2*s-2*r+m+a}return{initCatmullRom:function(s,r,m,a,u){o(r,m,u*(m-s),u*(a-r))},initNonuniformCatmullRom:function(s,r,m,a,u,c,h){let l=(r-s)/u-(m-s)/(u+c)+(m-r)/c,k=(m-r)/c-(a-r)/(c+h)+(a-m)/h;l*=c,k*=c,o(r,m,l,k)},calc:function(s){let r=s*s,m=r*s;return n+e*s+i*r+t*m}}}var Hr=new U,fu=new Gu,pu=new Gu,xu=new Gu,Po=class extends ht{constructor(e=[],i=!1,t="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=t,this.tension=o}getPoint(e,i=new U){let t=i,o=this.points,s=o.length,r=(s-(this.closed?0:1))*e,m=Math.floor(r),a=r-m;this.closed?m+=m>0?0:(Math.floor(Math.abs(m)/s)+1)*s:a===0&&m===s-1&&(m=s-2,a=1);let u,c;this.closed||m>0?u=o[(m-1)%s]:(Hr.subVectors(o[0],o[1]).add(o[0]),u=Hr);let h=o[m%s],l=o[(m+1)%s];if(this.closed||m+2<s?c=o[(m+2)%s]:(Hr.subVectors(o[s-1],o[s-2]).add(o[s-1]),c=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){let k=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(h),k),x=Math.pow(h.distanceToSquared(l),k),f=Math.pow(l.distanceToSquared(c),k);x<1e-4&&(x=1),p<1e-4&&(p=x),f<1e-4&&(f=x),fu.initNonuniformCatmullRom(u.x,h.x,l.x,c.x,p,x,f),pu.initNonuniformCatmullRom(u.y,h.y,l.y,c.y,p,x,f),xu.initNonuniformCatmullRom(u.z,h.z,l.z,c.z,p,x,f)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(u.x,h.x,l.x,c.x,this.tension),pu.initCatmullRom(u.y,h.y,l.y,c.y,this.tension),xu.initCatmullRom(u.z,h.z,l.z,c.z,this.tension));return t.set(fu.calc(a),pu.calc(a),xu.calc(a)),t}copy(e){super.copy(e),this.points=[];for(let i=0,t=e.points.length;i<t;i++){let o=e.points[i];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let i=0,t=this.points.length;i<t;i++){let o=this.points[i];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,t=e.points.length;i<t;i++){let o=e.points[i];this.points.push(new U().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oh(n,e,i,t,o){let s=(t-e)*.5,r=(o-i)*.5,m=n*n,a=n*m;return(2*i-2*t+s+r)*a+(-3*i+3*t-2*s-r)*m+s*n+i}function Gk(n,e){let i=1-n;return i*i*e}function Bk(n,e){return 2*(1-n)*n*e}function Ck(n,e){return n*n*e}function qs(n,e,i,t){return Gk(n,e)+Bk(n,i)+Ck(n,t)}function Ak(n,e){let i=1-n;return i*i*i*e}function Lk(n,e){let i=1-n;return 3*i*i*n*e}function Dk(n,e){return 3*(1-n)*n*n*e}function $k(n,e){return n*n*n*e}function Ms(n,e,i,t,o){return Ak(n,e)+Lk(n,i)+Dk(n,t)+$k(n,o)}var Hs=class extends ht{constructor(e=new ue,i=new ue,t=new ue,o=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=t,this.v3=o}getPoint(e,i=new ue){let t=i,o=this.v0,s=this.v1,r=this.v2,m=this.v3;return t.set(Ms(e,o.x,s.x,r.x,m.x),Ms(e,o.y,s.y,r.y,m.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cm=class extends ht{constructor(e=new U,i=new U,t=new U,o=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=t,this.v3=o}getPoint(e,i=new U){let t=i,o=this.v0,s=this.v1,r=this.v2,m=this.v3;return t.set(Ms(e,o.x,s.x,r.x,m.x),Ms(e,o.y,s.y,r.y,m.y),Ms(e,o.z,s.z,r.z,m.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends ht{constructor(e=new ue,i=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new ue){let t=i;return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new ue){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hm=class extends ht{constructor(e=new U,i=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new U){let t=i;return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new U){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends ht{constructor(e=new ue,i=new ue,t=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=t}getPoint(e,i=new ue){let t=i,o=this.v0,s=this.v1,r=this.v2;return t.set(qs(e,o.x,s.x,r.x),qs(e,o.y,s.y,r.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends ht{constructor(e=new U,i=new U,t=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=t}getPoint(e,i=new U){let t=i,o=this.v0,s=this.v1,r=this.v2;return t.set(qs(e,o.x,s.x,r.x),qs(e,o.y,s.y,r.y),qs(e,o.z,s.z,r.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},As=class extends ht{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new ue){let t=i,o=this.points,s=(o.length-1)*e,r=Math.floor(s),m=s-r,a=o[r===0?r:r-1],u=o[r],c=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return t.set(oh(m,a.x,u.x,c.x,h.x),oh(m,a.y,u.y,c.y,h.y)),t}copy(e){super.copy(e),this.points=[];for(let i=0,t=e.points.length;i<t;i++){let o=e.points[i];this.points.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let i=0,t=this.points.length;i<t;i++){let o=this.points[i];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,t=e.points.length;i<t;i++){let o=e.points[i];this.points.push(new ue().fromArray(o))}return this}},lm=Object.freeze({__proto__:null,ArcCurve:um,CatmullRomCurve3:Po,CubicBezierCurve:Hs,CubicBezierCurve3:cm,EllipseCurve:Eo,LineCurve:Gs,LineCurve3:hm,QuadraticBezierCurve:Bs,QuadraticBezierCurve3:Cs,SplineCurve:As}),km=class extends ht{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){let t=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lm[t](i,e))}return this}getPoint(e,i){let t=e*this.getLength(),o=this.getCurveLengths(),s=0;for(;s<o.length;){if(o[s]>=t){let r=o[s]-t,m=this.curves[s],a=m.getLength(),u=a===0?0:1-r/a;return m.getPointAt(u,i)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],i=0;for(let t=0,o=this.curves.length;t<o;t++)i+=this.curves[t].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){let i=[];for(let t=0;t<=e;t++)i.push(this.getPoint(t/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){let i=[],t;for(let o=0,s=this.curves;o<s.length;o++){let r=s[o],m=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(m);for(let u=0;u<a.length;u++){let c=a[u];t&&t.equals(c)||(i.push(c),t=c)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,t=e.curves.length;i<t;i++){let o=e.curves[i];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,t=this.curves.length;i<t;i++){let o=this.curves[i];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,t=e.curves.length;i<t;i++){let o=e.curves[i];this.curves.push(new lm[o.type]().fromJSON(o))}return this}},Ls=class extends km{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,t=e.length;i<t;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){let t=new Gs(this.currentPoint.clone(),new ue(e,i));return this.curves.push(t),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,t,o){let s=new Bs(this.currentPoint.clone(),new ue(e,i),new ue(t,o));return this.curves.push(s),this.currentPoint.set(t,o),this}bezierCurveTo(e,i,t,o,s,r){let m=new Hs(this.currentPoint.clone(),new ue(e,i),new ue(t,o),new ue(s,r));return this.curves.push(m),this.currentPoint.set(s,r),this}splineThru(e){let i=[this.currentPoint.clone()].concat(e),t=new As(i);return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,t,o,s,r){let m=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+m,i+a,t,o,s,r),this}absarc(e,i,t,o,s,r){return this.absellipse(e,i,t,t,o,s,r),this}ellipse(e,i,t,o,s,r,m,a){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,i+c,t,o,s,r,m,a),this}absellipse(e,i,t,o,s,r,m,a){let u=new Eo(e,i,t,o,s,r,m,a);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ho=class extends Ls{constructor(e){super(e),this.uuid=rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let i=[];for(let t=0,o=this.holes.length;t<o;t++)i[t]=this.holes[t].getPoints(e);return i}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let i=0,t=e.holes.length;i<t;i++){let o=e.holes[i];this.holes.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let i=0,t=this.holes.length;i<t;i++){let o=this.holes[i];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let i=0,t=e.holes.length;i<t;i++){let o=e.holes[i];this.holes.push(new Ls().fromJSON(o))}return this}};function ed(n,e,i=2){let t=e&&e.length,o=t?e[0]*i:n.length,s=el(n,0,o,i,!0),r=[];if(!s||s.next===s.prev)return r;let m,a,u;if(t&&(s=sd(n,e,s,i)),n.length>80*i){m=1/0,a=1/0;let c=-1/0,h=-1/0;for(let l=i;l<o;l+=i){let k=n[l],p=n[l+1];k<m&&(m=k),p<a&&(a=p),k>c&&(c=k),p>h&&(h=p)}u=Math.max(c-m,h-a),u=u!==0?32767/u:0}return Ds(s,r,i,m,a,u,0),r}function el(n,e,i,t,o){let s;if(o===pd(n,e,i,t)>0)for(let r=e;r<i;r+=t)s=sh(r/t|0,n[r],n[r+1],s);else for(let r=i-t;r>=e;r-=t)s=sh(r/t|0,n[r],n[r+1],s);return s&&Go(s,s.next)&&(er(s),s=s.next),s}function Cn(n,e){if(!n)return n;e||(e=n);let i=n,t;do if(t=!1,!i.steiner&&(Go(i,i.next)||pi(i.prev,i,i.next)===0)){if(er(i),i=e=i.prev,i===i.next)break;t=!0}else i=i.next;while(t||i!==e);return e}function Ds(n,e,i,t,o,s,r){if(!n)return;!r&&s&&cd(n,t,o,s);let m=n;for(;n.prev!==n.next;){let a=n.prev,u=n.next;if(s?td(n,t,o,s):id(n)){e.push(a.i,n.i,u.i),er(n),n=u.next,m=u.next;continue}if(n=u,n===m){r?r===1?(n=nd(Cn(n),e),Ds(n,e,i,t,o,s,2)):r===2&&od(n,e,i,t,o,s):Ds(Cn(n),e,i,t,o,s,1);break}}}function id(n){let e=n.prev,i=n,t=n.next;if(pi(e,i,t)>=0)return!1;let o=e.x,s=i.x,r=t.x,m=e.y,a=i.y,u=t.y,c=Math.min(o,s,r),h=Math.min(m,a,u),l=Math.max(o,s,r),k=Math.max(m,a,u),p=t.next;for(;p!==e;){if(p.x>=c&&p.x<=l&&p.y>=h&&p.y<=k&&Rs(o,m,s,a,r,u,p.x,p.y)&&pi(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function td(n,e,i,t){let o=n.prev,s=n,r=n.next;if(pi(o,s,r)>=0)return!1;let m=o.x,a=s.x,u=r.x,c=o.y,h=s.y,l=r.y,k=Math.min(m,a,u),p=Math.min(c,h,l),x=Math.max(m,a,u),f=Math.max(c,h,l),d=vu(k,p,e,i,t),g=vu(x,f,e,i,t),Z=n.prevZ,y=n.nextZ;for(;Z&&Z.z>=d&&y&&y.z<=g;){if(Z.x>=k&&Z.x<=x&&Z.y>=p&&Z.y<=f&&Z!==o&&Z!==r&&Rs(m,c,a,h,u,l,Z.x,Z.y)&&pi(Z.prev,Z,Z.next)>=0||(Z=Z.prevZ,y.x>=k&&y.x<=x&&y.y>=p&&y.y<=f&&y!==o&&y!==r&&Rs(m,c,a,h,u,l,y.x,y.y)&&pi(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;Z&&Z.z>=d;){if(Z.x>=k&&Z.x<=x&&Z.y>=p&&Z.y<=f&&Z!==o&&Z!==r&&Rs(m,c,a,h,u,l,Z.x,Z.y)&&pi(Z.prev,Z,Z.next)>=0)return!1;Z=Z.prevZ}for(;y&&y.z<=g;){if(y.x>=k&&y.x<=x&&y.y>=p&&y.y<=f&&y!==o&&y!==r&&Rs(m,c,a,h,u,l,y.x,y.y)&&pi(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nd(n,e){let i=n;do{let t=i.prev,o=i.next.next;!Go(t,o)&&tl(t,i,i.next,o)&&$s(t,o)&&$s(o,t)&&(e.push(t.i,i.i,o.i),er(i),er(i.next),i=n=o),i=i.next}while(i!==n);return Cn(i)}function od(n,e,i,t,o,s){let r=n;do{let m=r.next.next;for(;m!==r.prev;){if(r.i!==m.i&&kd(r,m)){let a=nl(r,m);r=Cn(r,r.next),a=Cn(a,a.next),Ds(r,e,i,t,o,s,0),Ds(a,e,i,t,o,s,0);return}m=m.next}r=r.next}while(r!==n)}function sd(n,e,i,t){let o=[];for(let s=0,r=e.length;s<r;s++){let m=e[s]*t,a=s<r-1?e[s+1]*t:n.length,u=el(n,m,a,t,!1);u===u.next&&(u.steiner=!0),o.push(ld(u))}o.sort(rd);for(let s=0;s<o.length;s++)i=md(o[s],i);return i}function rd(n,e){let i=n.x-e.x;if(i===0&&(i=n.y-e.y,i===0)){let t=(n.next.y-n.y)/(n.next.x-n.x),o=(e.next.y-e.y)/(e.next.x-e.x);i=t-o}return i}function md(n,e){let i=ad(n,e);if(!i)return e;let t=nl(i,n);return Cn(t,t.next),Cn(i,i.next)}function ad(n,e){let i=e,t=n.x,o=n.y,s=-1/0,r;if(Go(n,i))return i;do{if(Go(n,i.next))return i.next;if(o<=i.y&&o>=i.next.y&&i.next.y!==i.y){let h=i.x+(o-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(h<=t&&h>s&&(s=h,r=i.x<i.next.x?i:i.next,h===t))return r}i=i.next}while(i!==e);if(!r)return null;let m=r,a=r.x,u=r.y,c=1/0;i=r;do{if(t>=i.x&&i.x>=a&&t!==i.x&&il(o<u?t:s,o,a,u,o<u?s:t,o,i.x,i.y)){let h=Math.abs(o-i.y)/(t-i.x);$s(i,n)&&(h<c||h===c&&(i.x>r.x||i.x===r.x&&ud(r,i)))&&(r=i,c=h)}i=i.next}while(i!==m);return r}function ud(n,e){return pi(n.prev,n,e.prev)<0&&pi(e.next,n,n.next)<0}function cd(n,e,i,t){let o=n;do o.z===0&&(o.z=vu(o.x,o.y,e,i,t)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,hd(o)}function hd(n){let e,i=1;do{let t=n,o;n=null;let s=null;for(e=0;t;){e++;let r=t,m=0;for(let u=0;u<i&&(m++,r=r.nextZ,!!r);u++);let a=i;for(;m>0||a>0&&r;)m!==0&&(a===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,m--):(o=r,r=r.nextZ,a--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;t=r}s.nextZ=null,i*=2}while(e>1);return n}function vu(n,e,i,t,o){return n=(n-i)*o|0,e=(e-t)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ld(n){let e=n,i=n;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==n);return i}function il(n,e,i,t,o,s,r,m){return(o-r)*(e-m)>=(n-r)*(s-m)&&(n-r)*(t-m)>=(i-r)*(e-m)&&(i-r)*(s-m)>=(o-r)*(t-m)}function Rs(n,e,i,t,o,s,r,m){return!(n===r&&e===m)&&il(n,e,i,t,o,s,r,m)}function kd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!dd(n,e)&&($s(n,e)&&$s(e,n)&&fd(n,e)&&(pi(n.prev,n,e.prev)||pi(n,e.prev,e))||Go(n,e)&&pi(n.prev,n,n.next)>0&&pi(e.prev,e,e.next)>0)}function pi(n,e,i){return(e.y-n.y)*(i.x-e.x)-(e.x-n.x)*(i.y-e.y)}function Go(n,e){return n.x===e.x&&n.y===e.y}function tl(n,e,i,t){let o=Br(pi(n,e,i)),s=Br(pi(n,e,t)),r=Br(pi(i,t,n)),m=Br(pi(i,t,e));return!!(o!==s&&r!==m||o===0&&Gr(n,i,e)||s===0&&Gr(n,t,e)||r===0&&Gr(i,n,t)||m===0&&Gr(i,e,t))}function Gr(n,e,i){return e.x<=Math.max(n.x,i.x)&&e.x>=Math.min(n.x,i.x)&&e.y<=Math.max(n.y,i.y)&&e.y>=Math.min(n.y,i.y)}function Br(n){return n>0?1:n<0?-1:0}function dd(n,e){let i=n;do{if(i.i!==n.i&&i.next.i!==n.i&&i.i!==e.i&&i.next.i!==e.i&&tl(i,i.next,n,e))return!0;i=i.next}while(i!==n);return!1}function $s(n,e){return pi(n.prev,n,n.next)<0?pi(n,e,n.next)>=0&&pi(n,n.prev,e)>=0:pi(n,e,n.prev)<0||pi(n,n.next,e)<0}function fd(n,e){let i=n,t=!1,o=(n.x+e.x)/2,s=(n.y+e.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&o<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(t=!t),i=i.next;while(i!==n);return t}function nl(n,e){let i=Vu(n.i,n.x,n.y),t=Vu(e.i,e.x,e.y),o=n.next,s=e.prev;return n.next=e,e.prev=n,i.next=o,o.prev=i,t.next=i,i.prev=t,s.next=t,t.prev=s,t}function sh(n,e,i,t){let o=Vu(n,e,i);return t?(o.next=t.next,o.prev=t,t.next.prev=o,t.next=o):(o.prev=o,o.next=o),o}function er(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vu(n,e,i){return{i:n,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pd(n,e,i,t){let o=0;for(let s=e,r=i-t;s<i;s+=t)o+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return o}var Ru=class{static triangulate(e,i,t=2){return ed(e,i,t)}},Hn=class n{static area(e){let i=e.length,t=0;for(let o=i-1,s=0;s<i;o=s++)t+=e[o].x*e[s].y-e[s].x*e[o].y;return t*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,i){let t=[],o=[],s=[];rh(e),mh(t,e);let r=e.length;i.forEach(rh);for(let a=0;a<i.length;a++)o.push(r),r+=i[a].length,mh(t,i[a]);let m=Ru.triangulate(t,o);for(let a=0;a<m.length;a+=3)s.push(m.slice(a,a+3));return s}};function rh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function mh(n,e){for(let i=0;i<e.length;i++)n.push(e[i].x),n.push(e[i].y)}var ir=class n extends ki{constructor(e=new Ho([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];let t=this,o=[],s=[];for(let m=0,a=e.length;m<a;m++){let u=e[m];r(u)}this.setAttribute("position",new Ae(o,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals();function r(m){let a=[],u=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,h=i.depth!==void 0?i.depth:1,l=i.bevelEnabled!==void 0?i.bevelEnabled:!0,k=i.bevelThickness!==void 0?i.bevelThickness:.2,p=i.bevelSize!==void 0?i.bevelSize:k-.1,x=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,d=i.extrudePath,g=i.UVGenerator!==void 0?i.UVGenerator:xd,Z,y=!1,q,R,_,M;d&&(Z=d.getSpacedPoints(c),y=!0,l=!1,q=d.computeFrenetFrames(c,!1),R=new U,_=new U,M=new U),l||(f=0,k=0,p=0,x=0);let j=m.extractPoints(u),v=j.shape,Y=j.holes;if(!Hn.isClockWise(v)){v=v.reverse();for(let ee=0,L=Y.length;ee<L;ee++){let C=Y[ee];Hn.isClockWise(C)&&(Y[ee]=C.reverse())}}function W(ee){let C=10000000000000001e-36,B=ee[0];for(let le=1;le<=ee.length;le++){let te=le%ee.length,ce=ee[te],ze=ce.x-B.x,Ne=ce.y-B.y,I=ze*ze+Ne*Ne,w=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(B.x),Math.abs(B.y)),J=C*w*w;if(I<=J){ee.splice(te,1),le--;continue}B=ce}}W(v),Y.forEach(W);let X=Y.length,O=v;for(let ee=0;ee<X;ee++){let L=Y[ee];v=v.concat(L)}function N(ee,L,C){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(L,C)}let A=v.length;function F(ee,L,C){let B,le,te,ce=ee.x-L.x,ze=ee.y-L.y,Ne=C.x-ee.x,I=C.y-ee.y,w=ce*ce+ze*ze,J=ce*I-ze*Ne;if(Math.abs(J)>Number.EPSILON){let P=Math.sqrt(w),ie=Math.sqrt(Ne*Ne+I*I),H=L.x-ze/P,_e=L.y+ce/P,he=C.x-I/ie,qe=C.y+Ne/ie,Me=((he-H)*I-(qe-_e)*Ne)/(ce*I-ze*Ne);B=H+ce*Me-ee.x,le=_e+ze*Me-ee.y;let ne=B*B+le*le;if(ne<=2)return new ue(B,le);te=Math.sqrt(ne/2)}else{let P=!1;ce>Number.EPSILON?Ne>Number.EPSILON&&(P=!0):ce<-Number.EPSILON?Ne<-Number.EPSILON&&(P=!0):Math.sign(ze)===Math.sign(I)&&(P=!0),P?(B=-ze,le=ce,te=Math.sqrt(w)):(B=ce,le=ze,te=Math.sqrt(w/2))}return new ue(B/te,le/te)}let me=[];for(let ee=0,L=O.length,C=L-1,B=ee+1;ee<L;ee++,C++,B++)C===L&&(C=0),B===L&&(B=0),me[ee]=F(O[ee],O[C],O[B]);let se=[],Ze,Ye=me.concat();for(let ee=0,L=X;ee<L;ee++){let C=Y[ee];Ze=[];for(let B=0,le=C.length,te=le-1,ce=B+1;B<le;B++,te++,ce++)te===le&&(te=0),ce===le&&(ce=0),Ze[B]=F(C[B],C[te],C[ce]);se.push(Ze),Ye=Ye.concat(Ze)}let Je;if(f===0)Je=Hn.triangulateShape(O,Y);else{let ee=[],L=[];for(let C=0;C<f;C++){let B=C/f,le=k*Math.cos(B*Math.PI/2),te=p*Math.sin(B*Math.PI/2)+x;for(let ce=0,ze=O.length;ce<ze;ce++){let Ne=N(O[ce],me[ce],te);Re(Ne.x,Ne.y,-le),B===0&&ee.push(Ne)}for(let ce=0,ze=X;ce<ze;ce++){let Ne=Y[ce];Ze=se[ce];let I=[];for(let w=0,J=Ne.length;w<J;w++){let P=N(Ne[w],Ze[w],te);Re(P.x,P.y,-le),B===0&&I.push(P)}B===0&&L.push(I)}}Je=Hn.triangulateShape(ee,L)}let Le=Je.length,Ge=p+x;for(let ee=0;ee<A;ee++){let L=l?N(v[ee],Ye[ee],Ge):v[ee];y?(_.copy(q.normals[0]).multiplyScalar(L.x),R.copy(q.binormals[0]).multiplyScalar(L.y),M.copy(Z[0]).add(_).add(R),Re(M.x,M.y,M.z)):Re(L.x,L.y,0)}for(let ee=1;ee<=c;ee++)for(let L=0;L<A;L++){let C=l?N(v[L],Ye[L],Ge):v[L];y?(_.copy(q.normals[ee]).multiplyScalar(C.x),R.copy(q.binormals[ee]).multiplyScalar(C.y),M.copy(Z[ee]).add(_).add(R),Re(M.x,M.y,M.z)):Re(C.x,C.y,h/c*ee)}for(let ee=f-1;ee>=0;ee--){let L=ee/f,C=k*Math.cos(L*Math.PI/2),B=p*Math.sin(L*Math.PI/2)+x;for(let le=0,te=O.length;le<te;le++){let ce=N(O[le],me[le],B);Re(ce.x,ce.y,h+C)}for(let le=0,te=Y.length;le<te;le++){let ce=Y[le];Ze=se[le];for(let ze=0,Ne=ce.length;ze<Ne;ze++){let I=N(ce[ze],Ze[ze],B);y?Re(I.x,I.y+Z[c-1].y,Z[c-1].x+C):Re(I.x,I.y,h+C)}}}G(),$();function G(){let ee=o.length/3;if(l){let L=0,C=A*L;for(let B=0;B<Le;B++){let le=Je[B];we(le[2]+C,le[1]+C,le[0]+C)}L=c+f*2,C=A*L;for(let B=0;B<Le;B++){let le=Je[B];we(le[0]+C,le[1]+C,le[2]+C)}}else{for(let L=0;L<Le;L++){let C=Je[L];we(C[2],C[1],C[0])}for(let L=0;L<Le;L++){let C=Je[L];we(C[0]+A*c,C[1]+A*c,C[2]+A*c)}}t.addGroup(ee,o.length/3-ee,0)}function $(){let ee=o.length/3,L=0;de(O,L),L+=O.length;for(let C=0,B=Y.length;C<B;C++){let le=Y[C];de(le,L),L+=le.length}t.addGroup(ee,o.length/3-ee,1)}function de(ee,L){let C=ee.length;for(;--C>=0;){let B=C,le=C-1;le<0&&(le=ee.length-1);for(let te=0,ce=c+f*2;te<ce;te++){let ze=A*te,Ne=A*(te+1),I=L+B+ze,w=L+le+ze,J=L+le+Ne,P=L+B+Ne;Be(I,w,J,P)}}}function Re(ee,L,C){a.push(ee),a.push(L),a.push(C)}function we(ee,L,C){ri(ee),ri(L),ri(C);let B=o.length/3,le=g.generateTopUV(t,o,B-3,B-2,B-1);K(le[0]),K(le[1]),K(le[2])}function Be(ee,L,C,B){ri(ee),ri(L),ri(B),ri(L),ri(C),ri(B);let le=o.length/3,te=g.generateSideWallUV(t,o,le-6,le-3,le-2,le-1);K(te[0]),K(te[1]),K(te[3]),K(te[1]),K(te[2]),K(te[3])}function ri(ee){o.push(a[ee*3+0]),o.push(a[ee*3+1]),o.push(a[ee*3+2])}function K(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes,t=this.parameters.options;return yd(i,t,e)}static fromJSON(e,i){let t=[];for(let s=0,r=e.shapes.length;s<r;s++){let m=i[e.shapes[s]];t.push(m)}let o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new lm[o.type]().fromJSON(o)),new n(t,e.options)}},xd={generateTopUV:function(n,e,i,t,o){let s=e[i*3],r=e[i*3+1],m=e[t*3],a=e[t*3+1],u=e[o*3],c=e[o*3+1];return[new ue(s,r),new ue(m,a),new ue(u,c)]},generateSideWallUV:function(n,e,i,t,o,s){let r=e[i*3],m=e[i*3+1],a=e[i*3+2],u=e[t*3],c=e[t*3+1],h=e[t*3+2],l=e[o*3],k=e[o*3+1],p=e[o*3+2],x=e[s*3],f=e[s*3+1],d=e[s*3+2];return Math.abs(m-c)<Math.abs(r-u)?[new ue(r,1-a),new ue(u,1-h),new ue(l,1-p),new ue(x,1-d)]:[new ue(m,1-a),new ue(c,1-h),new ue(k,1-p),new ue(f,1-d)]}};function yd(n,e,i){if(i.shapes=[],Array.isArray(n))for(let t=0,o=n.length;t<o;t++){let s=n[t];i.shapes.push(s.uuid)}else i.shapes.push(n.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}var Jt=class n extends Es{constructor(e=1,i=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,o,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new n(e.radius,e.detail)}},Mt=class n extends ki{constructor(e=1,i=1,t=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:t,heightSegments:o};let s=e/2,r=i/2,m=Math.floor(t),a=Math.floor(o),u=m+1,c=a+1,h=e/m,l=i/a,k=[],p=[],x=[],f=[];for(let d=0;d<c;d++){let g=d*l-r;for(let Z=0;Z<u;Z++){let y=Z*h-s;p.push(y,-g,0),x.push(0,0,1),f.push(Z/m),f.push(1-d/a)}}for(let d=0;d<a;d++)for(let g=0;g<m;g++){let Z=g+u*d,y=g+u*(d+1),q=g+1+u*(d+1),R=g+1+u*d;k.push(Z,y,R),k.push(y,q,R)}this.setIndex(k),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ft=class n extends ki{constructor(e=1,i=32,t=16,o=0,s=Math.PI*2,r=0,m=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:t,phiStart:o,phiLength:s,thetaStart:r,thetaLength:m},i=Math.max(3,Math.floor(i)),t=Math.max(2,Math.floor(t));let a=Math.min(r+m,Math.PI),u=0,c=[],h=new U,l=new U,k=[],p=[],x=[],f=[];for(let d=0;d<=t;d++){let g=[],Z=d/t,y=0;d===0&&r===0?y=.5/i:d===t&&a===Math.PI&&(y=-.5/i);for(let q=0;q<=i;q++){let R=q/i;h.x=-e*Math.cos(o+R*s)*Math.sin(r+Z*m),h.y=e*Math.cos(r+Z*m),h.z=e*Math.sin(o+R*s)*Math.sin(r+Z*m),p.push(h.x,h.y,h.z),l.copy(h).normalize(),x.push(l.x,l.y,l.z),f.push(R+y,1-Z),g.push(u++)}c.push(g)}for(let d=0;d<t;d++)for(let g=0;g<i;g++){let Z=c[d][g+1],y=c[d][g],q=c[d+1][g],R=c[d+1][g+1];(d!==0||r>0)&&k.push(Z,y,R),(d!==t-1||a<Math.PI)&&k.push(y,q,R)}this.setIndex(k),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var An=class n extends ki{constructor(e=1,i=.4,t=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:t,tubularSegments:o,arc:s},t=Math.floor(t),o=Math.floor(o);let r=[],m=[],a=[],u=[],c=new U,h=new U,l=new U;for(let k=0;k<=t;k++)for(let p=0;p<=o;p++){let x=p/o*s,f=k/t*Math.PI*2;h.x=(e+i*Math.cos(f))*Math.cos(x),h.y=(e+i*Math.cos(f))*Math.sin(x),h.z=i*Math.sin(f),m.push(h.x,h.y,h.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),l.subVectors(h,c).normalize(),a.push(l.x,l.y,l.z),u.push(p/o),u.push(k/t)}for(let k=1;k<=t;k++)for(let p=1;p<=o;p++){let x=(o+1)*k+p-1,f=(o+1)*(k-1)+p-1,d=(o+1)*(k-1)+p,g=(o+1)*k+p;r.push(x,f,g),r.push(f,d,g)}this.setIndex(r),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var tr=class n extends ki{constructor(e=new Cs(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),i=64,t=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:t,radialSegments:o,closed:s};let r=e.computeFrenetFrames(i,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let m=new U,a=new U,u=new ue,c=new U,h=[],l=[],k=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(k,2));function x(){for(let Z=0;Z<i;Z++)f(Z);f(s===!1?i:0),g(),d()}function f(Z){c=e.getPointAt(Z/i,c);let y=r.normals[Z],q=r.binormals[Z];for(let R=0;R<=o;R++){let _=R/o*Math.PI*2,M=Math.sin(_),j=-Math.cos(_);a.x=j*y.x+M*q.x,a.y=j*y.y+M*q.y,a.z=j*y.z+M*q.z,a.normalize(),l.push(a.x,a.y,a.z),m.x=c.x+t*a.x,m.y=c.y+t*a.y,m.z=c.z+t*a.z,h.push(m.x,m.y,m.z)}}function d(){for(let Z=1;Z<=i;Z++)for(let y=1;y<=o;y++){let q=(o+1)*(Z-1)+(y-1),R=(o+1)*Z+(y-1),_=(o+1)*Z+y,M=(o+1)*(Z-1)+y;p.push(q,R,M),p.push(R,_,M)}}function g(){for(let Z=0;Z<=i;Z++)for(let y=0;y<=o;y++)u.x=Z/i,u.y=y/o,k.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new lm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var _i=class extends Ot{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ln=class extends Ot{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nt,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dm=class extends Ot{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fm=class extends Ot{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Dn=class{constructor(e,i,t,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new i.constructor(t),this.sampleValues=i,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(e){let i=this.parameterPositions,t=this._cachedIndex,o=i[t],s=i[t-1];t:{e:{let r;i:{n:if(!(e<o)){for(let m=t+2;;){if(o===void 0){if(e<s)break n;return t=i.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===m)break;if(s=o,o=i[++t],e<o)break e}r=i.length;break i}if(!(e>=s)){let m=i[1];e<m&&(t=2,s=m);for(let a=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===a)break;if(o=s,s=i[--t-1],e>=s)break e}r=t,t=0;break i}break t}for(;t<r;){let m=t+r>>>1;e<i[m]?r=m:t=m+1}if(o=i[t],s=i[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return t=i.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,o)}return this.interpolate_(t,s,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let i=this.resultBuffer,t=this.sampleValues,o=this.valueSize,s=e*o;for(let r=0;r!==o;++r)i[r]=t[s+r];return i}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pm=class extends Dn{constructor(e,i,t,o){super(e,i,t,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(e,i,t){let o=this.parameterPositions,s=e-2,r=e+1,m=o[s],a=o[r];if(m===void 0)switch(this.getSettings_().endingStart){case gu:s=e,m=2*i-t;break;case ju:s=o.length-2,m=i+o[s]-o[s+1];break;default:s=e,m=t}if(a===void 0)switch(this.getSettings_().endingEnd){case gu:r=e,a=2*t-i;break;case ju:r=1,a=t+o[1]-o[0];break;default:r=e-1,a=i}let u=(t-i)*.5,c=this.valueSize;this._weightPrev=u/(i-m),this._weightNext=u/(a-t),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,i,t,o){let s=this.resultBuffer,r=this.sampleValues,m=this.valueSize,a=e*m,u=a-m,c=this._offsetPrev,h=this._offsetNext,l=this._weightPrev,k=this._weightNext,p=(t-i)/(o-i),x=p*p,f=x*p,d=-l*f+2*l*x-l*p,g=(1+l)*f+(-1.5-2*l)*x+(-.5+l)*p+1,Z=(-1-k)*f+(1.5+k)*x+.5*p,y=k*f-k*x;for(let q=0;q!==m;++q)s[q]=d*r[c+q]+g*r[u+q]+Z*r[a+q]+y*r[h+q];return s}},xm=class extends Dn{constructor(e,i,t,o){super(e,i,t,o)}interpolate_(e,i,t,o){let s=this.resultBuffer,r=this.sampleValues,m=this.valueSize,a=e*m,u=a-m,c=(t-i)/(o-i),h=1-c;for(let l=0;l!==m;++l)s[l]=r[u+l]*h+r[a+l]*c;return s}},ym=class extends Dn{constructor(e,i,t,o){super(e,i,t,o)}interpolate_(e){return this.copySampleValue_(e-1)}},lt=class{constructor(e,i,t,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cr(i,this.TimeBufferType),this.values=Cr(t,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let i=e.constructor,t;if(i.toJSON!==this.toJSON)t=i.toJSON(e);else{t={name:e.name,times:Cr(e.times,Array),values:Cr(e.values,Array)};let o=e.getInterpolation();o!==e.DefaultInterpolation&&(t.interpolation=o)}return t.type=e.ValueTypeName,t}InterpolantFactoryMethodDiscrete(e){return new ym(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let i;switch(e){case Is:i=this.InterpolantFactoryMethodDiscrete;break;case em:i=this.InterpolantFactoryMethodLinear;break;case Ar:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return em;case this.InterpolantFactoryMethodSmooth:return Ar}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let i=this.times;for(let t=0,o=i.length;t!==o;++t)i[t]+=e}return this}scale(e){if(e!==1){let i=this.times;for(let t=0,o=i.length;t!==o;++t)i[t]*=e}return this}trim(e,i){let t=this.times,o=t.length,s=0,r=o-1;for(;s!==o&&t[s]<e;)++s;for(;r!==-1&&t[r]>i;)--r;if(++r,s!==0||r!==o){s>=r&&(r=Math.max(r,1),s=r-1);let m=this.getValueSize();this.times=t.slice(s,r),this.values=this.values.slice(s*m,r*m)}return this}validate(){let e=!0,i=this.getValueSize();i-Math.floor(i)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let t=this.times,o=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let m=0;m!==s;m++){let a=t[m];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,m,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,m,a,r),e=!1;break}r=a}if(o!==void 0&&Zd(o))for(let m=0,a=o.length;m!==a;++m){let u=o[m];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,m,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),i=this.values.slice(),t=this.getValueSize(),o=this.getInterpolation()===Ar,s=e.length-1,r=1;for(let m=1;m<s;++m){let a=!1,u=e[m],c=e[m+1];if(u!==c&&(m!==1||u!==e[0]))if(o)a=!0;else{let h=m*t,l=h-t,k=h+t;for(let p=0;p!==t;++p){let x=i[h+p];if(x!==i[l+p]||x!==i[k+p]){a=!0;break}}}if(a){if(m!==r){e[r]=e[m];let h=m*t,l=r*t;for(let k=0;k!==t;++k)i[l+k]=i[h+k]}++r}}if(s>0){e[r]=e[s];for(let m=s*t,a=r*t,u=0;u!==t;++u)i[a+u]=i[m+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=i.slice(0,r*t)):(this.times=e,this.values=i),this}clone(){let e=this.times.slice(),i=this.values.slice(),t=this.constructor,o=new t(this.name,e,i);return o.createInterpolant=this.createInterpolant,o}};lt.prototype.ValueTypeName="";lt.prototype.TimeBufferType=Float32Array;lt.prototype.ValueBufferType=Float32Array;lt.prototype.DefaultInterpolation=em;var Kn=class extends lt{constructor(e,i,t){super(e,i,t)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Is;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zm=class extends lt{constructor(e,i,t,o){super(e,i,t,o)}};Zm.prototype.ValueTypeName="color";var gm=class extends lt{constructor(e,i,t,o){super(e,i,t,o)}};gm.prototype.ValueTypeName="number";var jm=class extends Dn{constructor(e,i,t,o){super(e,i,t,o)}interpolate_(e,i,t,o){let s=this.resultBuffer,r=this.sampleValues,m=this.valueSize,a=(t-i)/(o-i),u=e*m;for(let c=u+m;u!==c;u+=4)hn.slerpFlat(s,0,r,u-m,r,u,a);return s}},nr=class extends lt{constructor(e,i,t,o){super(e,i,t,o)}InterpolantFactoryMethodLinear(e){return new jm(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Un=class extends lt{constructor(e,i,t){super(e,i,t)}};Un.prototype.ValueTypeName="string";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=Is;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var wm=class extends lt{constructor(e,i,t,o){super(e,i,t,o)}};wm.prototype.ValueTypeName="vector";var To={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},vm=class{constructor(e,i,t){let o=this,s=!1,r=0,m=0,a,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=t,this.abortController=new AbortController,this.itemStart=function(c){m++,s===!1&&o.onStart!==void 0&&o.onStart(c,r,m),s=!0},this.itemEnd=function(c){r++,o.onProgress!==void 0&&o.onProgress(c,r,m),r===m&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(c){o.onError!==void 0&&o.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,l=u.length;h<l;h+=2){let k=u[h],p=u[h+1];if(k.global&&(k.lastIndex=0),k.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ol=new vm,bn=class{constructor(e){this.manager=e!==void 0?e:ol,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){let t=this;return new Promise(function(o,s){t.load(e,o,i,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var nn={},qu=class extends Error{constructor(e,i){super(e),this.response=i}},Vm=class extends bn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,i,t,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=To.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{i&&i(s),this.manager.itemEnd(e)},0),s;if(nn[e]!==void 0){nn[e].push({onLoad:i,onProgress:t,onError:o});return}nn[e]=[],nn[e].push({onLoad:i,onProgress:t,onError:o});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),m=this.mimeType,a=this.responseType;fetch(r).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let c=nn[e],h=u.body.getReader(),l=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),k=l?parseInt(l):0,p=k!==0,x=0,f=new ReadableStream({start(d){g();function g(){h.read().then(({done:Z,value:y})=>{if(Z)d.close();else{x+=y.byteLength;let q=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:k});for(let R=0,_=c.length;R<_;R++){let M=c[R];M.onProgress&&M.onProgress(q)}d.enqueue(y),g()}},Z=>{d.error(Z)})}}});return new Response(f)}else throw new qu(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(a){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(c=>new DOMParser().parseFromString(c,m));case"json":return u.json();default:if(m==="")return u.text();{let h=/charset="?([^;"\s]*)"?/i.exec(m),l=h&&h[1]?h[1].toLowerCase():void 0,k=new TextDecoder(l);return u.arrayBuffer().then(p=>k.decode(p))}}}).then(u=>{To.add(`file:${e}`,u);let c=nn[e];delete nn[e];for(let h=0,l=c.length;h<l;h++){let k=c[h];k.onLoad&&k.onLoad(u)}}).catch(u=>{let c=nn[e];if(c===void 0)throw this.manager.itemError(e),u;delete nn[e];for(let h=0,l=c.length;h<l;h++){let k=c[h];k.onError&&k.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Uo=new WeakMap,Rm=class extends bn{constructor(e){super(e)}load(e,i,t,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=To.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){i&&i(r),s.manager.itemEnd(e)},0);else{let h=Uo.get(r);h===void 0&&(h=[],Uo.set(r,h)),h.push({onLoad:i,onError:o})}return r}let m=Xo("img");function a(){c(),i&&i(this);let h=Uo.get(this)||[];for(let l=0;l<h.length;l++){let k=h[l];k.onLoad&&k.onLoad(this)}Uo.delete(this),s.manager.itemEnd(e)}function u(h){c(),o&&o(h),To.remove(`image:${e}`);let l=Uo.get(this)||[];for(let k=0;k<l.length;k++){let p=l[k];p.onError&&p.onError(h)}Uo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){m.removeEventListener("load",a,!1),m.removeEventListener("error",u,!1)}return m.addEventListener("load",a,!1),m.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(m.crossOrigin=this.crossOrigin),To.add(`image:${e}`,m),s.manager.itemStart(e),m.src=e,m}};var or=class extends bn{constructor(e){super(e)}load(e,i,t,o){let s=this,r=new In,m=new Vm(this.manager);return m.setResponseType("arraybuffer"),m.setRequestHeader(this.requestHeader),m.setPath(this.path),m.setWithCredentials(s.withCredentials),m.load(e,function(a){let u;try{u=s.parse(a)}catch(c){if(o!==void 0)o(c);else{console.error(c);return}}u.image!==void 0?r.image=u.image:u.data!==void 0&&(r.image.width=u.width,r.image.height=u.height,r.image.data=u.data),r.wrapS=u.wrapS!==void 0?u.wrapS:Xt,r.wrapT=u.wrapT!==void 0?u.wrapT:Xt,r.magFilter=u.magFilter!==void 0?u.magFilter:Mi,r.minFilter=u.minFilter!==void 0?u.minFilter:Mi,r.anisotropy=u.anisotropy!==void 0?u.anisotropy:1,u.colorSpace!==void 0&&(r.colorSpace=u.colorSpace),u.flipY!==void 0&&(r.flipY=u.flipY),u.format!==void 0&&(r.format=u.format),u.type!==void 0&&(r.type=u.type),u.mipmaps!==void 0&&(r.mipmaps=u.mipmaps,r.minFilter=dn),u.mipmapCount===1&&(r.minFilter=Mi),u.generateMipmaps!==void 0&&(r.generateMipmaps=u.generateMipmaps),r.needsUpdate=!0,i&&i(r,u)},t,o),r}},sr=class extends bn{constructor(e){super(e)}load(e,i,t,o){let s=new Pi,r=new Rm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(m){s.image=m,s.needsUpdate=!0,i!==void 0&&i(s)},t,o),s}},rr=class extends wi{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}},mr=class extends rr{constructor(e,i,t){super(e,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}},yu=new ni,ah=new U,uh=new U,Mu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=_t,this.map=null,this.mapPass=null,this.matrix=new ni,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qo,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new xi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let i=this.camera,t=this.matrix;ah.setFromMatrixPosition(e.matrixWorld),i.position.copy(ah),uh.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(uh),i.updateMatrixWorld(),yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu,i.coordinateSystem,i.reversedDepth),i.reversedDepth?t.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ar=class extends Ws{constructor(e=-1,i=1,t=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=t,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,t,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=t,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,o=(this.top+this.bottom)/2,s=t-e,r=t+e,m=o+i,a=o-i;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,m-=c*this.view.offsetY,a=m-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,m,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}},Iu=class extends Mu{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bo=class extends rr{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qm=class extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Bu="\\[\\]\\.:\\/",gd=new RegExp("["+Bu+"]","g"),Cu="[^"+Bu+"]",jd="[^"+Bu.replace("\\.","")+"]",wd=/((?:WC+[\/:])*)/.source.replace("WC",Cu),vd=/(WCOD+)?/.source.replace("WCOD",jd),Vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),Rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),qd=new RegExp("^"+wd+vd+Vd+Rd+"$"),Md=["material","materials","bones","map"],_u=class{constructor(e,i,t){let o=t||li.parseTrackName(i);this._targetGroup=e,this._bindings=e.subscribe_(i,o)}getValue(e,i){this.bind();let t=this._targetGroup.nCachedObjects_,o=this._bindings[t];o!==void 0&&o.getValue(e,i)}setValue(e,i){let t=this._bindings;for(let o=this._targetGroup.nCachedObjects_,s=t.length;o!==s;++o)t[o].setValue(e,i)}bind(){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,t=e.length;i!==t;++i)e[i].bind()}unbind(){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,t=e.length;i!==t;++i)e[i].unbind()}},li=class n{constructor(e,i,t){this.path=i,this.parsedPath=t||n.parseTrackName(i),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,t){return e&&e.isAnimationObjectGroup?new n.Composite(e,i,t):new n(e,i,t)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gd,"")}static parseTrackName(e){let i=qd.exec(e);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let t={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},o=t.nodeName&&t.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let s=t.nodeName.substring(o+1);Md.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,o),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return t}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){let t=e.skeleton.getBoneByName(i);if(t!==void 0)return t}if(e.children){let t=function(s){for(let r=0;r<s.length;r++){let m=s[r];if(m.name===i||m.uuid===i)return m;let a=t(m.children);if(a)return a}return null},o=t(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){let t=this.resolvedProperty;for(let o=0,s=t.length;o!==s;++o)e[i++]=t[o]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){let t=this.resolvedProperty;for(let o=0,s=t.length;o!==s;++o)t[o]=e[i++]}_setValue_array_setNeedsUpdate(e,i){let t=this.resolvedProperty;for(let o=0,s=t.length;o!==s;++o)t[o]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){let t=this.resolvedProperty;for(let o=0,s=t.length;o!==s;++o)t[o]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node,i=this.parsedPath,t=i.objectName,o=i.propertyName,s=i.propertyIndex;if(e||(e=n.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let u=i.objectIndex;switch(t){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[t]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[o];if(r===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",e);return}let m=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?m=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(m=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=o;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][m]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};li.Composite=_u;li.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};li.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};li.prototype.GetterByBindingType=[li.prototype._getValue_direct,li.prototype._getValue_array,li.prototype._getValue_arrayElement,li.prototype._getValue_toArray];li.prototype.SetterByBindingTypeAndVersioning=[[li.prototype._setValue_direct,li.prototype._setValue_direct_setNeedsUpdate,li.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[li.prototype._setValue_array,li.prototype._setValue_array_setNeedsUpdate,li.prototype._setValue_array_setMatrixWorldNeedsUpdate],[li.prototype._setValue_arrayElement,li.prototype._setValue_arrayElement_setNeedsUpdate,li.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[li.prototype._setValue_fromArray,li.prototype._setValue_fromArray_setNeedsUpdate,li.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tg=new Float32Array(1);function Au(n,e,i,t){let o=Id(t);switch(i){case Ou:return n*e;case Fm:return n*e/o.components*o.byteLength;case Qm:return n*e/o.components*o.byteLength;case Fu:return n*e*2/o.components*o.byteLength;case Em:return n*e*2/o.components*o.byteLength;case Ju:return n*e*3/o.components*o.byteLength;case Zt:return n*e*4/o.components*o.byteLength;case Pm:return n*e*4/o.components*o.byteLength;case hr:case lr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kr:case dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gm:case Cm:return Math.max(n,16)*Math.max(e,8)/4;case Hm:case Bm:return Math.max(n,8)*Math.max(e,8)/2;case Am:case Lm:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dm:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $m:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ia:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ta:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case na:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ra:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ma:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case aa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ua:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ha:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case la:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ka:case da:case fa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pa:case xa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ya:case Za:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Id(n){switch(n){case _t:case Xu:return{byteLength:1,components:1};case Ao:case Su:case Yt:return{byteLength:2,components:1};case Om:case Jm:return{byteLength:2,components:4};case Tn:case Nm:case Di:return{byteLength:4,components:1};case zu:case Nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Il(){let n=null,e=!1,i=null,t=null;function o(s,r){i(s,r),t=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&i!==null&&(t=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(t),e=!1},setAnimationLoop:function(s){i=s},setContext:function(s){n=s}}}function bd(n){let e=new WeakMap;function i(m,a){let u=m.array,c=m.usage,h=u.byteLength,l=n.createBuffer();n.bindBuffer(a,l),n.bufferData(a,u,c),m.onUploadCallback();let k;if(u instanceof Float32Array)k=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)k=n.HALF_FLOAT;else if(u instanceof Uint16Array)m.isFloat16BufferAttribute?k=n.HALF_FLOAT:k=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)k=n.SHORT;else if(u instanceof Uint32Array)k=n.UNSIGNED_INT;else if(u instanceof Int32Array)k=n.INT;else if(u instanceof Int8Array)k=n.BYTE;else if(u instanceof Uint8Array)k=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)k=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:l,type:k,bytesPerElement:u.BYTES_PER_ELEMENT,version:m.version,size:h}}function t(m,a,u){let c=a.array,h=a.updateRanges;if(n.bindBuffer(u,m),h.length===0)n.bufferSubData(u,0,c);else{h.sort((k,p)=>k.start-p.start);let l=0;for(let k=1;k<h.length;k++){let p=h[l],x=h[k];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++l,h[l]=x)}h.length=l+1;for(let k=0,p=h.length;k<p;k++){let x=h[k];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function o(m){return m.isInterleavedBufferAttribute&&(m=m.data),e.get(m)}function s(m){m.isInterleavedBufferAttribute&&(m=m.data);let a=e.get(m);a&&(n.deleteBuffer(a.buffer),e.delete(m))}function r(m,a){if(m.isInterleavedBufferAttribute&&(m=m.data),m.isGLBufferAttribute){let c=e.get(m);(!c||c.version<m.version)&&e.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}let u=e.get(m);if(u===void 0)e.set(m,i(m,a));else if(u.version<m.version){if(u.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(u.buffer,m,a),u.version=m.version}}return{get:o,remove:s,update:r}}var Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fd=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,of=`#define PI 3.141592653589793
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
} // validated`,sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,bf=`struct PhysicalMaterial {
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
}`,Tf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ef=`#if defined( USE_POINTS_UV )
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
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,ix=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,mx=`#define TOON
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
}`,ax=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Td,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:Sd,alphatest_fragment:zd,alphatest_pars_fragment:Nd,aomap_fragment:Od,aomap_pars_fragment:Jd,batching_pars_vertex:Fd,batching_vertex:Qd,begin_vertex:Ed,beginnormal_vertex:Pd,bsdfs:Hd,iridescence_fragment:Gd,bumpmap_pars_fragment:Bd,clipping_planes_fragment:Cd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Dd,color_fragment:$d,color_pars_fragment:ef,color_pars_vertex:tf,color_vertex:nf,common:of,cube_uv_reflection_fragment:sf,defaultnormal_vertex:rf,displacementmap_pars_vertex:mf,displacementmap_vertex:af,emissivemap_fragment:uf,emissivemap_pars_fragment:cf,colorspace_fragment:hf,colorspace_pars_fragment:lf,envmap_fragment:kf,envmap_common_pars_fragment:df,envmap_pars_fragment:ff,envmap_pars_vertex:pf,envmap_physical_pars_fragment:Mf,envmap_vertex:xf,fog_vertex:yf,fog_pars_vertex:Zf,fog_fragment:gf,fog_pars_fragment:jf,gradientmap_pars_fragment:wf,lightmap_pars_fragment:vf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Rf,lights_pars_begin:qf,lights_toon_fragment:If,lights_toon_pars_fragment:_f,lights_phong_fragment:Yf,lights_phong_pars_fragment:Kf,lights_physical_fragment:Uf,lights_physical_pars_fragment:bf,lights_fragment_begin:Tf,lights_fragment_maps:Wf,lights_fragment_end:Xf,logdepthbuf_fragment:Sf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Of,map_fragment:Jf,map_pars_fragment:Ff,map_particle_fragment:Qf,map_particle_pars_fragment:Ef,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Gf,morphcolor_vertex:Bf,morphnormal_vertex:Cf,morphtarget_pars_vertex:Af,morphtarget_vertex:Lf,normal_fragment_begin:Df,normal_fragment_maps:$f,normal_pars_fragment:ep,normal_pars_vertex:ip,normal_vertex:tp,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:mp,opaque_fragment:ap,packing:up,premultiplied_alpha_fragment:cp,project_vertex:hp,dithering_fragment:lp,dithering_pars_fragment:kp,roughnessmap_fragment:dp,roughnessmap_pars_fragment:fp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:xp,shadowmap_vertex:yp,shadowmask_pars_fragment:Zp,skinbase_vertex:gp,skinning_pars_vertex:jp,skinning_vertex:wp,skinnormal_vertex:vp,specularmap_fragment:Vp,specularmap_pars_fragment:Rp,tonemapping_fragment:qp,tonemapping_pars_fragment:Mp,transmission_fragment:Ip,transmission_pars_fragment:_p,uv_pars_fragment:Yp,uv_pars_vertex:Kp,uv_vertex:Up,worldpos_vertex:bp,background_vert:Tp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:Sp,cube_vert:zp,cube_frag:Np,depth_vert:Op,depth_frag:Jp,distanceRGBA_vert:Fp,distanceRGBA_frag:Qp,equirect_vert:Ep,equirect_frag:Pp,linedashed_vert:Hp,linedashed_frag:Gp,meshbasic_vert:Bp,meshbasic_frag:Cp,meshlambert_vert:Ap,meshlambert_frag:Lp,meshmatcap_vert:Dp,meshmatcap_frag:$p,meshnormal_vert:ex,meshnormal_frag:ix,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ox,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:mx,points_vert:ax,points_frag:ux,shadow_vert:cx,shadow_frag:hx,sprite_vert:lx,sprite_frag:kx},fe={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Et={basic:{uniforms:Hi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Hi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ge(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Hi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Hi([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Hi([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ge(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Hi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Hi([fe.points,fe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Hi([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Hi([fe.common,fe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Hi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Hi([fe.sprite,fe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Hi([fe.common,fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Hi([fe.lights,fe.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Et.physical={uniforms:Hi([Et.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var ja={r:0,b:0,g:0},to=new nt,dx=new ni;function fx(n,e,i,t,o,s,r){let m=new ge(0),a=s===!0?0:1,u,c,h=null,l=0,k=null;function p(Z){let y=Z.isScene===!0?Z.background:null;return y&&y.isTexture&&(y=(Z.backgroundBlurriness>0?i:e).get(y)),y}function x(Z){let y=!1,q=p(Z);q===null?d(m,a):q&&q.isColor&&(d(q,1),y=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(Z,y){let q=p(y);q&&(q.isCubeTexture||q.mapping===ur)?(c===void 0&&(c=new yi(new qt(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:io(Et.backgroundCube.uniforms),vertexShader:Et.backgroundCube.vertexShader,fragmentShader:Et.backgroundCube.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(c)),to.copy(y.backgroundRotation),to.x*=-1,to.y*=-1,to.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),c.material.uniforms.envMap.value=q,c.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(to)),c.material.toneMapped=$e.getTransfer(q.colorSpace)!==oi,(h!==q||l!==q.version||k!==n.toneMapping)&&(c.material.needsUpdate=!0,h=q,l=q.version,k=n.toneMapping),c.layers.enableAll(),Z.unshift(c,c.geometry,c.material,0,0,null)):q&&q.isTexture&&(u===void 0&&(u=new yi(new Mt(2,2),new Wi({name:"BackgroundMaterial",uniforms:io(Et.background.uniforms),vertexShader:Et.background.vertexShader,fragmentShader:Et.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(u)),u.material.uniforms.t2D.value=q,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=$e.getTransfer(q.colorSpace)!==oi,q.matrixAutoUpdate===!0&&q.updateMatrix(),u.material.uniforms.uvTransform.value.copy(q.matrix),(h!==q||l!==q.version||k!==n.toneMapping)&&(u.material.needsUpdate=!0,h=q,l=q.version,k=n.toneMapping),u.layers.enableAll(),Z.unshift(u,u.geometry,u.material,0,0,null))}function d(Z,y){Z.getRGB(ja,Hu(n)),t.buffers.color.setClear(ja.r,ja.g,ja.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return m},setClearColor:function(Z,y=1){m.set(Z),a=y,d(m,a)},getClearAlpha:function(){return a},setClearAlpha:function(Z){a=Z,d(m,a)},render:x,addToRenderList:f,dispose:g}}function px(n,e){let i=n.getParameter(n.MAX_VERTEX_ATTRIBS),t={},o=l(null),s=o,r=!1;function m(v,Y,b,W,X){let O=!1,N=h(W,b,Y);s!==N&&(s=N,u(s.object)),O=k(v,W,b,X),O&&p(v,W,b,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,y(v,Y,b,W),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function a(){return n.createVertexArray()}function u(v){return n.bindVertexArray(v)}function c(v){return n.deleteVertexArray(v)}function h(v,Y,b){let W=b.wireframe===!0,X=t[v.id];X===void 0&&(X={},t[v.id]=X);let O=X[Y.id];O===void 0&&(O={},X[Y.id]=O);let N=O[W];return N===void 0&&(N=l(a()),O[W]=N),N}function l(v){let Y=[],b=[],W=[];for(let X=0;X<i;X++)Y[X]=0,b[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:b,attributeDivisors:W,object:v,attributes:{},index:null}}function k(v,Y,b,W){let X=s.attributes,O=Y.attributes,N=0,A=b.getAttributes();for(let F in A)if(A[F].location>=0){let se=X[F],Ze=O[F];if(Ze===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(Ze=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(Ze=v.instanceColor)),se===void 0||se.attribute!==Ze||Ze&&se.data!==Ze.data)return!0;N++}return s.attributesNum!==N||s.index!==W}function p(v,Y,b,W){let X={},O=Y.attributes,N=0,A=b.getAttributes();for(let F in A)if(A[F].location>=0){let se=O[F];se===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(se=v.instanceColor));let Ze={};Ze.attribute=se,se&&se.data&&(Ze.data=se.data),X[F]=Ze,N++}s.attributes=X,s.attributesNum=N,s.index=W}function x(){let v=s.newAttributes;for(let Y=0,b=v.length;Y<b;Y++)v[Y]=0}function f(v){d(v,0)}function d(v,Y){let b=s.newAttributes,W=s.enabledAttributes,X=s.attributeDivisors;b[v]=1,W[v]===0&&(n.enableVertexAttribArray(v),W[v]=1),X[v]!==Y&&(n.vertexAttribDivisor(v,Y),X[v]=Y)}function g(){let v=s.newAttributes,Y=s.enabledAttributes;for(let b=0,W=Y.length;b<W;b++)Y[b]!==v[b]&&(n.disableVertexAttribArray(b),Y[b]=0)}function Z(v,Y,b,W,X,O,N){N===!0?n.vertexAttribIPointer(v,Y,b,X,O):n.vertexAttribPointer(v,Y,b,W,X,O)}function y(v,Y,b,W){x();let X=W.attributes,O=b.getAttributes(),N=Y.defaultAttributeValues;for(let A in O){let F=O[A];if(F.location>=0){let me=X[A];if(me===void 0&&(A==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),A==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),me!==void 0){let se=me.normalized,Ze=me.itemSize,Ye=e.get(me);if(Ye===void 0)continue;let Je=Ye.buffer,Le=Ye.type,Ge=Ye.bytesPerElement,G=Le===n.INT||Le===n.UNSIGNED_INT||me.gpuType===Nm;if(me.isInterleavedBufferAttribute){let $=me.data,de=$.stride,Re=me.offset;if($.isInstancedInterleavedBuffer){for(let we=0;we<F.locationSize;we++)d(F.location+we,$.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let we=0;we<F.locationSize;we++)f(F.location+we);n.bindBuffer(n.ARRAY_BUFFER,Je);for(let we=0;we<F.locationSize;we++)Z(F.location+we,Ze/F.locationSize,Le,se,de*Ge,(Re+Ze/F.locationSize*we)*Ge,G)}else{if(me.isInstancedBufferAttribute){for(let $=0;$<F.locationSize;$++)d(F.location+$,me.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let $=0;$<F.locationSize;$++)f(F.location+$);n.bindBuffer(n.ARRAY_BUFFER,Je);for(let $=0;$<F.locationSize;$++)Z(F.location+$,Ze/F.locationSize,Le,se,Ze*Ge,Ze/F.locationSize*$*Ge,G)}}else if(N!==void 0){let se=N[A];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(F.location,se);break;case 3:n.vertexAttrib3fv(F.location,se);break;case 4:n.vertexAttrib4fv(F.location,se);break;default:n.vertexAttrib1fv(F.location,se)}}}}g()}function q(){M();for(let v in t){let Y=t[v];for(let b in Y){let W=Y[b];for(let X in W)c(W[X].object),delete W[X];delete Y[b]}delete t[v]}}function R(v){if(t[v.id]===void 0)return;let Y=t[v.id];for(let b in Y){let W=Y[b];for(let X in W)c(W[X].object),delete W[X];delete Y[b]}delete t[v.id]}function _(v){for(let Y in t){let b=t[Y];if(b[v.id]===void 0)continue;let W=b[v.id];for(let X in W)c(W[X].object),delete W[X];delete b[v.id]}}function M(){j(),r=!0,s!==o&&(s=o,u(s.object))}function j(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:m,reset:M,resetDefaultState:j,dispose:q,releaseStatesOfGeometry:R,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:g}}function xx(n,e,i){let t;function o(u){t=u}function s(u,c){n.drawArrays(t,u,c),i.update(c,t,1)}function r(u,c,h){h!==0&&(n.drawArraysInstanced(t,u,c,h),i.update(c,t,h))}function m(u,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,u,0,c,0,h);let k=0;for(let p=0;p<h;p++)k+=c[p];i.update(k,t,1)}function a(u,c,h,l){if(h===0)return;let k=e.get("WEBGL_multi_draw");if(k===null)for(let p=0;p<u.length;p++)r(u[p],c[p],l[p]);else{k.multiDrawArraysInstancedWEBGL(t,u,0,c,0,l,0,h);let p=0;for(let x=0;x<h;x++)p+=c[x]*l[x];i.update(p,t,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=m,this.renderMultiDrawInstances=a}function yx(n,e,i,t){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(_){return!(_!==Zt&&t.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(_){let M=_===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==_t&&t.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Di&&!M)}function a(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=i.precision!==void 0?i.precision:"highp",c=a(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let h=i.logarithmicDepthBuffer===!0,l=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),k=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),Z=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),q=p>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:m,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:l,maxTextures:k,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:g,maxVaryings:Z,maxFragmentUniforms:y,vertexTextures:q,maxSamples:R}}function Zx(n){let e=this,i=null,t=0,o=!1,s=!1,r=new Tt,m=new Ee,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,l){let k=h.length!==0||l||t!==0||o;return o=l,t=h.length,k},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,l){i=c(h,l,0)},this.setState=function(h,l,k){let p=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,d=n.get(h);if(!o||p===null||p.length===0||s&&!f)s?c(null):u();else{let g=s?0:t,Z=g*4,y=d.clippingState||null;a.value=y,y=c(p,l,Z,k);for(let q=0;q!==Z;++q)y[q]=i[q];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function u(){a.value!==i&&(a.value=i,a.needsUpdate=t>0),e.numPlanes=t,e.numIntersection=0}function c(h,l,k,p){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=a.value,p!==!0||f===null){let d=k+x*4,g=l.matrixWorldInverse;m.getNormalMatrix(g),(f===null||f.length<d)&&(f=new Float32Array(d));for(let Z=0,y=k;Z!==x;++Z,y+=4)r.copy(h[Z]).applyMatrix4(g,m),r.normal.toArray(f,y),f[y+3]=r.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function gx(n){let e=new WeakMap;function i(r,m){return m===Co?r.mapping=$n:m===Sm&&(r.mapping=eo),r}function t(r){if(r&&r.isTexture){let m=r.mapping;if(m===Co||m===Sm)if(e.has(r)){let a=e.get(r).texture;return i(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let u=new am(a.height);return u.fromEquirectangularTexture(n,r),e.set(r,u),r.addEventListener("dispose",o),i(u.texture,r.mapping)}else return null}}return r}function o(r){let m=r.target;m.removeEventListener("dispose",o);let a=e.get(m);a!==void 0&&(e.delete(m),a.dispose())}function s(){e=new WeakMap}return{get:t,dispose:s}}var is=4,sl=[.125,.215,.35,.446,.526,.582],so=20,Lu=new ar,rl=new ge,Du=null,$u=0,ec=0,ic=!1,oo=(1+Math.sqrt(5))/2,es=1/oo,ml=[new U(-oo,es,0),new U(oo,es,0),new U(-es,0,oo),new U(es,0,oo),new U(0,oo,-es),new U(0,oo,es),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],jx=new U,ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,t=.1,o=100,s={}){let{size:r=256,position:m=jx}=s;Du=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,t,o,a,m),i>0&&this._blur(a,0,0,i),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Du,$u,ec),this._renderer.xr.enabled=ic,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===$n||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Du=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=i||this._allocateTargets();return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,t={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Yt,format:Zt,colorSpace:un,depthBuffer:!1},o=al(e,i,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=al(e,i,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wx(s)),this._blurMaterial=vx(s,e,i)}return o}_compileMaterial(e){let i=new yi(this._lodPlanes[0],e);this._renderer.compile(i,Lu)}_sceneToCubeUV(e,i,t,o,s){let a=new Ei(90,1,i,t),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,l=h.autoClear,k=h.toneMapping;h.getClearColor(rl),h.toneMapping=kn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(o),h.clearDepth(),h.setRenderTarget(null));let x=new ct({name:"PMREM.Background",side:Oi,depthWrite:!1,depthTest:!1}),f=new yi(new qt,x),d=!1,g=e.background;g?g.isColor&&(x.color.copy(g),e.background=null,d=!0):(x.color.copy(rl),d=!0);for(let Z=0;Z<6;Z++){let y=Z%3;y===0?(a.up.set(0,u[Z],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[Z],s.y,s.z)):y===1?(a.up.set(0,0,u[Z]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[Z],s.z)):(a.up.set(0,u[Z],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[Z]));let q=this._cubeSize;wa(o,y*q,Z>2?q:0,q,q),h.setRenderTarget(o),d&&h.render(f,a),h.render(e,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=k,h.autoClear=l,e.background=g}_textureToCubeUV(e,i){let t=this._renderer,o=e.mapping===$n||e.mapping===eo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ul());let s=o?this._cubemapMaterial:this._equirectMaterial,r=new yi(this._lodPlanes[0],s),m=s.uniforms;m.envMap.value=e;let a=this._cubeSize;wa(i,0,0,3*a,2*a),t.setRenderTarget(i),t.render(r,Lu)}_applyPMREM(e){let i=this._renderer,t=i.autoClear;i.autoClear=!1;let o=this._lodPlanes.length;for(let s=1;s<o;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),m=ml[(o-s-1)%ml.length];this._blur(e,s-1,s,r,m)}i.autoClear=t}_blur(e,i,t,o,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,i,t,o,"latitudinal",s),this._halfBlur(r,e,t,t,o,"longitudinal",s)}_halfBlur(e,i,t,o,s,r,m){let a=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new yi(this._lodPlanes[o],u),l=u.uniforms,k=this._sizeLods[t]-1,p=isFinite(s)?Math.PI/(2*k):2*Math.PI/(2*so-1),x=s/p,f=isFinite(s)?1+Math.floor(c*x):so;f>so&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${so}`);let d=[],g=0;for(let _=0;_<so;++_){let M=_/x,j=Math.exp(-M*M/2);d.push(j),_===0?g+=j:_<f&&(g+=2*j)}for(let _=0;_<d.length;_++)d[_]=d[_]/g;l.envMap.value=e.texture,l.samples.value=f,l.weights.value=d,l.latitudinal.value=r==="latitudinal",m&&(l.poleAxis.value=m);let{_lodMax:Z}=this;l.dTheta.value=p,l.mipInt.value=Z-t;let y=this._sizeLods[o],q=3*y*(o>Z-is?o-Z+is:0),R=4*(this._cubeSize-y);wa(i,q,R,3*y,2*y),a.setRenderTarget(i),a.render(h,Lu)}};function wx(n){let e=[],i=[],t=[],o=n,s=n-is+1+sl.length;for(let r=0;r<s;r++){let m=Math.pow(2,o);i.push(m);let a=1/m;r>n-is?a=sl[r-n+is-1]:r===0&&(a=0),t.push(a);let u=1/(m-2),c=-u,h=1+u,l=[c,c,h,c,h,h,c,c,h,h,c,h],k=6,p=6,x=3,f=2,d=1,g=new Float32Array(x*p*k),Z=new Float32Array(f*p*k),y=new Float32Array(d*p*k);for(let R=0;R<k;R++){let _=R%3*2/3-1,M=R>2?0:-1,j=[_,M,0,_+2/3,M,0,_+2/3,M+1,0,_,M,0,_+2/3,M+1,0,_,M+1,0];g.set(j,x*p*R),Z.set(l,f*p*R);let v=[R,R,R,R,R,R];y.set(v,d*p*R)}let q=new ki;q.setAttribute("position",new Ni(g,x)),q.setAttribute("uv",new Ni(Z,f)),q.setAttribute("faceIndex",new Ni(y,d)),e.push(q),o>is&&o--}return{lodPlanes:e,sizeLods:i,sigmas:t}}function al(n,e,i){let t=new St(n,e,i);return t.texture.mapping=ur,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function wa(n,e,i,t,o){n.viewport.set(e,i,t,o),n.scissor.set(e,i,t,o)}function vx(n,e,i){let t=new Float32Array(so),o=new U(0,1,0);return new Wi({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function ul(){return new Wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function cl(){return new Wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function Vx(n){let e=new WeakMap,i=null;function t(m){if(m&&m.isTexture){let a=m.mapping,u=a===Co||a===Sm,c=a===$n||a===eo;if(u||c){let h=e.get(m),l=h!==void 0?h.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==l)return i===null&&(i=new ns(n)),h=u?i.fromEquirectangular(m,h):i.fromCubemap(m,h),h.texture.pmremVersion=m.pmremVersion,e.set(m,h),h.texture;if(h!==void 0)return h.texture;{let k=m.image;return u&&k&&k.height>0||c&&k&&o(k)?(i===null&&(i=new ns(n)),h=u?i.fromEquirectangular(m):i.fromCubemap(m),h.texture.pmremVersion=m.pmremVersion,e.set(m,h),m.addEventListener("dispose",s),h.texture):null}}}return m}function o(m){let a=0,u=6;for(let c=0;c<u;c++)m[c]!==void 0&&a++;return a===u}function s(m){let a=m.target;a.removeEventListener("dispose",s);let u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function r(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:t,dispose:r}}function Rx(n){let e={};function i(t){if(e[t]!==void 0)return e[t];let o;switch(t){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(t)}return e[t]=o,o}return{has:function(t){return i(t)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(t){let o=i(t);return o===null&&So("THREE.WebGLRenderer: "+t+" extension not supported."),o}}}function qx(n,e,i,t){let o={},s=new WeakMap;function r(h){let l=h.target;l.index!==null&&e.remove(l.index);for(let p in l.attributes)e.remove(l.attributes[p]);l.removeEventListener("dispose",r),delete o[l.id];let k=s.get(l);k&&(e.remove(k),s.delete(l)),t.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,i.memory.geometries--}function m(h,l){return o[l.id]===!0||(l.addEventListener("dispose",r),o[l.id]=!0,i.memory.geometries++),l}function a(h){let l=h.attributes;for(let k in l)e.update(l[k],n.ARRAY_BUFFER)}function u(h){let l=[],k=h.index,p=h.attributes.position,x=0;if(k!==null){let g=k.array;x=k.version;for(let Z=0,y=g.length;Z<y;Z+=3){let q=g[Z+0],R=g[Z+1],_=g[Z+2];l.push(q,R,R,_,_,q)}}else if(p!==void 0){let g=p.array;x=p.version;for(let Z=0,y=g.length/3-1;Z<y;Z+=3){let q=Z+0,R=Z+1,_=Z+2;l.push(q,R,R,_,_,q)}}else return;let f=new(Pu(l)?Ts:bs)(l,1);f.version=x;let d=s.get(h);d&&e.remove(d),s.set(h,f)}function c(h){let l=s.get(h);if(l){let k=h.index;k!==null&&l.version<k.version&&u(h)}else u(h);return s.get(h)}return{get:m,update:a,getWireframeAttribute:c}}function Mx(n,e,i){let t;function o(l){t=l}let s,r;function m(l){s=l.type,r=l.bytesPerElement}function a(l,k){n.drawElements(t,k,s,l*r),i.update(k,t,1)}function u(l,k,p){p!==0&&(n.drawElementsInstanced(t,k,s,l*r,p),i.update(k,t,p))}function c(l,k,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,k,0,s,l,0,p);let f=0;for(let d=0;d<p;d++)f+=k[d];i.update(f,t,1)}function h(l,k,p,x){if(p===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<l.length;d++)u(l[d]/r,k[d],x[d]);else{f.multiDrawElementsInstancedWEBGL(t,k,0,s,l,0,x,0,p);let d=0;for(let g=0;g<p;g++)d+=k[g]*x[g];i.update(d,t,1)}}this.setMode=o,this.setIndex=m,this.render=a,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Ix(n){let e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,r,m){switch(i.calls++,r){case n.TRIANGLES:i.triangles+=m*(s/3);break;case n.LINES:i.lines+=m*(s/2);break;case n.LINE_STRIP:i.lines+=m*(s-1);break;case n.LINE_LOOP:i.lines+=m*s;break;case n.POINTS:i.points+=m*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:o,update:t}}function _x(n,e,i){let t=new WeakMap,o=new xi;function s(r,m,a){let u=r.morphTargetInfluences,c=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,h=c!==void 0?c.length:0,l=t.get(m);if(l===void 0||l.count!==h){let j=function(){_.dispose(),t.delete(m),m.removeEventListener("dispose",j)};l!==void 0&&l.texture.dispose();let k=m.morphAttributes.position!==void 0,p=m.morphAttributes.normal!==void 0,x=m.morphAttributes.color!==void 0,f=m.morphAttributes.position||[],d=m.morphAttributes.normal||[],g=m.morphAttributes.color||[],Z=0;k===!0&&(Z=1),p===!0&&(Z=2),x===!0&&(Z=3);let y=m.attributes.position.count*Z,q=1;y>e.maxTextureSize&&(q=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*q*4*h),_=new Ks(R,y,q,h);_.type=Di,_.needsUpdate=!0;let M=Z*4;for(let v=0;v<h;v++){let Y=f[v],b=d[v],W=g[v],X=y*q*4*v;for(let O=0;O<Y.count;O++){let N=O*M;k===!0&&(o.fromBufferAttribute(Y,O),R[X+N+0]=o.x,R[X+N+1]=o.y,R[X+N+2]=o.z,R[X+N+3]=0),p===!0&&(o.fromBufferAttribute(b,O),R[X+N+4]=o.x,R[X+N+5]=o.y,R[X+N+6]=o.z,R[X+N+7]=0),x===!0&&(o.fromBufferAttribute(W,O),R[X+N+8]=o.x,R[X+N+9]=o.y,R[X+N+10]=o.z,R[X+N+11]=W.itemSize===4?o.w:1)}}l={count:h,texture:_,size:new ue(y,q)},t.set(m,l),m.addEventListener("dispose",j)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,i);else{let k=0;for(let x=0;x<u.length;x++)k+=u[x];let p=m.morphTargetsRelative?1:1-k;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",u)}a.getUniforms().setValue(n,"morphTargetsTexture",l.texture,i),a.getUniforms().setValue(n,"morphTargetsTextureSize",l.size)}return{update:s}}function Yx(n,e,i,t){let o=new WeakMap;function s(a){let u=t.render.frame,c=a.geometry,h=e.get(a,c);if(o.get(h)!==u&&(e.update(h),o.set(h,u)),a.isInstancedMesh&&(a.hasEventListener("dispose",m)===!1&&a.addEventListener("dispose",m),o.get(a)!==u&&(i.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&i.update(a.instanceColor,n.ARRAY_BUFFER),o.set(a,u))),a.isSkinnedMesh){let l=a.skeleton;o.get(l)!==u&&(l.update(),o.set(l,u))}return h}function r(){o=new WeakMap}function m(a){let u=a.target;u.removeEventListener("dispose",m),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:s,dispose:r}}var _l=new Pi,hl=new Fs(1,1),Yl=new Ks,Kl=new sm,Ul=new Xs,ll=[],kl=[],dl=new Float32Array(16),fl=new Float32Array(9),pl=new Float32Array(4);function os(n,e,i){let t=n[0];if(t<=0||t>0)return n;let o=e*i,s=ll[o];if(s===void 0&&(s=new Float32Array(o),ll[o]=s),e!==0){t.toArray(s,0);for(let r=1,m=0;r!==e;++r)m+=i,n[r].toArray(s,m)}return s}function Yi(n,e){if(n.length!==e.length)return!1;for(let i=0,t=n.length;i<t;i++)if(n[i]!==e[i])return!1;return!0}function Ki(n,e){for(let i=0,t=e.length;i<t;i++)n[i]=e[i]}function Ra(n,e){let i=kl[e];i===void 0&&(i=new Int32Array(e),kl[e]=i);for(let t=0;t!==e;++t)i[t]=n.allocateTextureUnit();return i}function Kx(n,e){let i=this.cache;i[0]!==e&&(n.uniform1f(this.addr,e),i[0]=e)}function Ux(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Yi(i,e))return;n.uniform2fv(this.addr,e),Ki(i,e)}}function bx(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Yi(i,e))return;n.uniform3fv(this.addr,e),Ki(i,e)}}function Tx(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Yi(i,e))return;n.uniform4fv(this.addr,e),Ki(i,e)}}function Wx(n,e){let i=this.cache,t=e.elements;if(t===void 0){if(Yi(i,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ki(i,e)}else{if(Yi(i,t))return;pl.set(t),n.uniformMatrix2fv(this.addr,!1,pl),Ki(i,t)}}function Xx(n,e){let i=this.cache,t=e.elements;if(t===void 0){if(Yi(i,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ki(i,e)}else{if(Yi(i,t))return;fl.set(t),n.uniformMatrix3fv(this.addr,!1,fl),Ki(i,t)}}function Sx(n,e){let i=this.cache,t=e.elements;if(t===void 0){if(Yi(i,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ki(i,e)}else{if(Yi(i,t))return;dl.set(t),n.uniformMatrix4fv(this.addr,!1,dl),Ki(i,t)}}function zx(n,e){let i=this.cache;i[0]!==e&&(n.uniform1i(this.addr,e),i[0]=e)}function Nx(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Yi(i,e))return;n.uniform2iv(this.addr,e),Ki(i,e)}}function Ox(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Yi(i,e))return;n.uniform3iv(this.addr,e),Ki(i,e)}}function Jx(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Yi(i,e))return;n.uniform4iv(this.addr,e),Ki(i,e)}}function Fx(n,e){let i=this.cache;i[0]!==e&&(n.uniform1ui(this.addr,e),i[0]=e)}function Qx(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Yi(i,e))return;n.uniform2uiv(this.addr,e),Ki(i,e)}}function Ex(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Yi(i,e))return;n.uniform3uiv(this.addr,e),Ki(i,e)}}function Px(n,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Yi(i,e))return;n.uniform4uiv(this.addr,e),Ki(i,e)}}function Hx(n,e,i){let t=this.cache,o=i.allocateTextureUnit();t[0]!==o&&(n.uniform1i(this.addr,o),t[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(hl.compareFunction=Qu,s=hl):s=_l,i.setTexture2D(e||s,o)}function Gx(n,e,i){let t=this.cache,o=i.allocateTextureUnit();t[0]!==o&&(n.uniform1i(this.addr,o),t[0]=o),i.setTexture3D(e||Kl,o)}function Bx(n,e,i){let t=this.cache,o=i.allocateTextureUnit();t[0]!==o&&(n.uniform1i(this.addr,o),t[0]=o),i.setTextureCube(e||Ul,o)}function Cx(n,e,i){let t=this.cache,o=i.allocateTextureUnit();t[0]!==o&&(n.uniform1i(this.addr,o),t[0]=o),i.setTexture2DArray(e||Yl,o)}function Ax(n){switch(n){case 5126:return Kx;case 35664:return Ux;case 35665:return bx;case 35666:return Tx;case 35674:return Wx;case 35675:return Xx;case 35676:return Sx;case 5124:case 35670:return zx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ox;case 35669:case 35673:return Jx;case 5125:return Fx;case 36294:return Qx;case 36295:return Ex;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Lx(n,e){n.uniform1fv(this.addr,e)}function Dx(n,e){let i=os(e,this.size,2);n.uniform2fv(this.addr,i)}function $x(n,e){let i=os(e,this.size,3);n.uniform3fv(this.addr,i)}function ey(n,e){let i=os(e,this.size,4);n.uniform4fv(this.addr,i)}function iy(n,e){let i=os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,i)}function ty(n,e){let i=os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,i)}function ny(n,e){let i=os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,i)}function oy(n,e){n.uniform1iv(this.addr,e)}function sy(n,e){n.uniform2iv(this.addr,e)}function ry(n,e){n.uniform3iv(this.addr,e)}function my(n,e){n.uniform4iv(this.addr,e)}function ay(n,e){n.uniform1uiv(this.addr,e)}function uy(n,e){n.uniform2uiv(this.addr,e)}function cy(n,e){n.uniform3uiv(this.addr,e)}function hy(n,e){n.uniform4uiv(this.addr,e)}function ly(n,e,i){let t=this.cache,o=e.length,s=Ra(i,o);Yi(t,s)||(n.uniform1iv(this.addr,s),Ki(t,s));for(let r=0;r!==o;++r)i.setTexture2D(e[r]||_l,s[r])}function ky(n,e,i){let t=this.cache,o=e.length,s=Ra(i,o);Yi(t,s)||(n.uniform1iv(this.addr,s),Ki(t,s));for(let r=0;r!==o;++r)i.setTexture3D(e[r]||Kl,s[r])}function dy(n,e,i){let t=this.cache,o=e.length,s=Ra(i,o);Yi(t,s)||(n.uniform1iv(this.addr,s),Ki(t,s));for(let r=0;r!==o;++r)i.setTextureCube(e[r]||Ul,s[r])}function fy(n,e,i){let t=this.cache,o=e.length,s=Ra(i,o);Yi(t,s)||(n.uniform1iv(this.addr,s),Ki(t,s));for(let r=0;r!==o;++r)i.setTexture2DArray(e[r]||Yl,s[r])}function py(n){switch(n){case 5126:return Lx;case 35664:return Dx;case 35665:return $x;case 35666:return ey;case 35674:return iy;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return oy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return my;case 5125:return ay;case 36294:return uy;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}var nc=class{constructor(e,i,t){this.id=e,this.addr=t,this.cache=[],this.type=i.type,this.setValue=Ax(i.type)}},oc=class{constructor(e,i,t){this.id=e,this.addr=t,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=py(i.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,t){let o=this.seq;for(let s=0,r=o.length;s!==r;++s){let m=o[s];m.setValue(e,i[m.id],t)}}},tc=/(\w+)(\])?(\[|\.)?/g;function xl(n,e){n.seq.push(e),n.map[e.id]=e}function xy(n,e,i){let t=n.name,o=t.length;for(tc.lastIndex=0;;){let s=tc.exec(t),r=tc.lastIndex,m=s[1],a=s[2]==="]",u=s[3];if(a&&(m=m|0),u===void 0||u==="["&&r+2===o){xl(i,u===void 0?new nc(m,n,e):new oc(m,n,e));break}else{let h=i.map[m];h===void 0&&(h=new sc(m),xl(i,h)),i=h}}}var ts=class{constructor(e,i){this.seq=[],this.map={};let t=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let o=0;o<t;++o){let s=e.getActiveUniform(i,o),r=e.getUniformLocation(i,s.name);xy(s,r,this)}}setValue(e,i,t,o){let s=this.map[i];s!==void 0&&s.setValue(e,t,o)}setOptional(e,i,t){let o=i[t];o!==void 0&&this.setValue(e,t,o)}static upload(e,i,t,o){for(let s=0,r=i.length;s!==r;++s){let m=i[s],a=t[m.id];a.needsUpdate!==!1&&m.setValue(e,a.value,o)}}static seqWithValue(e,i){let t=[];for(let o=0,s=e.length;o!==s;++o){let r=e[o];r.id in i&&t.push(r)}return t}};function yl(n,e,i){let t=n.createShader(e);return n.shaderSource(t,i),n.compileShader(t),t}var yy=37297,Zy=0;function gy(n,e){let i=n.split(`
`),t=[],o=Math.max(e-6,0),s=Math.min(e+6,i.length);for(let r=o;r<s;r++){let m=r+1;t.push(`${m===e?">":" "} ${m}: ${i[r]}`)}return t.join(`
`)}var Zl=new Ee;function jy(n){$e._getMatrix(Zl,$e.workingColorSpace,n);let e=`mat3( ${Zl.elements.map(i=>i.toFixed(4))} )`;switch($e.getTransfer(n)){case _s:return[e,"LinearTransferOETF"];case oi:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gl(n,e,i){let t=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(t&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let m=parseInt(r[1]);return i.toUpperCase()+`

`+s+`

`+gy(n.getShaderSource(e),m)}else return s}function wy(n,e){let i=jy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function vy(n,e){let i;switch(e){case Uh:i="Linear";break;case bh:i="Reinhard";break;case Th:i="Cineon";break;case Xm:i="ACESFilmic";break;case Xh:i="AgX";break;case Sh:i="Neutral";break;case Wh:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+n+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var va=new U;function Vy(){$e.getLuminanceCoefficients(va);let n=va.x.toFixed(4),e=va.y.toFixed(4),i=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function qy(n){let e=[];for(let i in n){let t=n[i];t!==!1&&e.push("#define "+i+" "+t)}return e.join(`
`)}function My(n,e){let i={},t=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<t;o++){let s=n.getActiveAttrib(e,o),r=s.name,m=1;s.type===n.FLOAT_MAT2&&(m=2),s.type===n.FLOAT_MAT3&&(m=3),s.type===n.FLOAT_MAT4&&(m=4),i[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:m}}return i}function fr(n){return n!==""}function jl(n,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(n){return n.replace(Iy,Yy)}var _y=new Map;function Yy(n,e){let i=He[e];if(i===void 0){let t=_y.get(e);if(t!==void 0)i=He[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t);else throw new Error("Can not resolve #include <"+e+">")}return rc(i)}var Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(n){return n.replace(Ky,Uy)}function Uy(n,e,i,t){let o="";for(let s=parseInt(e);s<parseInt(i);s++)o+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Vl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function by(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ku?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qt&&(e="SHADOWMAP_TYPE_VSM"),e}function Ty(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $n:case eo:e="ENVMAP_TYPE_CUBE";break;case ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case eo:e="ENVMAP_MODE_REFRACTION";break}return e}function Xy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wm:e="ENVMAP_BLENDING_MULTIPLY";break;case Yh:e="ENVMAP_BLENDING_MIX";break;case Kh:e="ENVMAP_BLENDING_ADD";break}return e}function Sy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let i=Math.log2(e)-2,t=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:t,maxMip:i}}function zy(n,e,i,t){let o=n.getContext(),s=i.defines,r=i.vertexShader,m=i.fragmentShader,a=by(i),u=Ty(i),c=Wy(i),h=Xy(i),l=Sy(i),k=Ry(i),p=qy(s),x=o.createProgram(),f,d,g=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(fr).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(fr).join(`
`),d.length>0&&(d+=`
`)):(f=[Vl(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+a:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),d=[Vl(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+a:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==kn?"#define TONE_MAPPING":"",i.toneMapping!==kn?He.tonemapping_pars_fragment:"",i.toneMapping!==kn?vy("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,wy("linearToOutputTexel",i.outputColorSpace),Vy(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(fr).join(`
`)),r=rc(r),r=jl(r,i),r=wl(r,i),m=rc(m),m=jl(m,i),m=wl(m,i),r=vl(r),m=vl(m),i.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[k,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",i.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let Z=g+f+r,y=g+d+m,q=yl(o,o.VERTEX_SHADER,Z),R=yl(o,o.FRAGMENT_SHADER,y);o.attachShader(x,q),o.attachShader(x,R),i.index0AttributeName!==void 0?o.bindAttribLocation(x,0,i.index0AttributeName):i.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function _(Y){if(n.debug.checkShaderErrors){let b=o.getProgramInfoLog(x)||"",W=o.getShaderInfoLog(q)||"",X=o.getShaderInfoLog(R)||"",O=b.trim(),N=W.trim(),A=X.trim(),F=!0,me=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,x,q,R);else{let se=gl(o,q,"vertex"),Ze=gl(o,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+O+`
`+se+`
`+Ze)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||A==="")&&(me=!1);me&&(Y.diagnostics={runnable:F,programLog:O,vertexShader:{log:N,prefix:f},fragmentShader:{log:A,prefix:d}})}o.deleteShader(q),o.deleteShader(R),M=new ts(o,x),j=My(o,x)}let M;this.getUniforms=function(){return M===void 0&&_(this),M};let j;this.getAttributes=function(){return j===void 0&&_(this),j};let v=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=o.getProgramParameter(x,yy)),v},this.destroy=function(){t.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Zy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=q,this.fragmentShader=R,this}var Ny=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let i=e.vertexShader,t=e.fragmentShader,o=this._getShaderStage(i),s=this._getShaderStage(t),r=this._getShaderCacheForMaterial(e);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let i=this.materialCache.get(e);for(let t of i)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let i=this.materialCache,t=i.get(e);return t===void 0&&(t=new Set,i.set(e,t)),t}_getShaderStage(e){let i=this.shaderCache,t=i.get(e);return t===void 0&&(t=new ac(e),i.set(e,t)),t}},ac=class{constructor(e){this.id=Ny++,this.code=e,this.usedTimes=0}};function Oy(n,e,i,t,o,s,r){let m=new Us,a=new mc,u=new Set,c=[],h=o.logarithmicDepthBuffer,l=o.vertexTextures,k=o.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(j){return u.add(j),j===0?"uv":`uv${j}`}function f(j,v,Y,b,W){let X=b.fog,O=W.geometry,N=j.isMeshStandardMaterial?b.environment:null,A=(j.isMeshStandardMaterial?i:e).get(j.envMap||N),F=A&&A.mapping===ur?A.image.height:null,me=p[j.type];j.precision!==null&&(k=o.getMaxPrecision(j.precision),k!==j.precision&&console.warn("THREE.WebGLProgram.getParameters:",j.precision,"not supported, using",k,"instead."));let se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ze=se!==void 0?se.length:0,Ye=0;O.morphAttributes.position!==void 0&&(Ye=1),O.morphAttributes.normal!==void 0&&(Ye=2),O.morphAttributes.color!==void 0&&(Ye=3);let Je,Le,Ge,G;if(me){let ti=Et[me];Je=ti.vertexShader,Le=ti.fragmentShader}else Je=j.vertexShader,Le=j.fragmentShader,a.update(j),Ge=a.getVertexShaderID(j),G=a.getFragmentShaderID(j);let $=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Re=W.isInstancedMesh===!0,we=W.isBatchedMesh===!0,Be=!!j.map,ri=!!j.matcap,K=!!A,ee=!!j.aoMap,L=!!j.lightMap,C=!!j.bumpMap,B=!!j.normalMap,le=!!j.displacementMap,te=!!j.emissiveMap,ce=!!j.metalnessMap,ze=!!j.roughnessMap,Ne=j.anisotropy>0,I=j.clearcoat>0,w=j.dispersion>0,J=j.iridescence>0,P=j.sheen>0,ie=j.transmission>0,H=Ne&&!!j.anisotropyMap,_e=I&&!!j.clearcoatMap,he=I&&!!j.clearcoatNormalMap,qe=I&&!!j.clearcoatRoughnessMap,Me=J&&!!j.iridescenceMap,ne=J&&!!j.iridescenceThicknessMap,ye=P&&!!j.sheenColorMap,Se=P&&!!j.sheenRoughnessMap,Ke=!!j.specularMap,pe=!!j.specularColorMap,Pe=!!j.specularIntensityMap,T=ie&&!!j.transmissionMap,ae=ie&&!!j.thicknessMap,ke=!!j.gradientMap,ve=!!j.alphaMap,oe=j.alphaTest>0,D=!!j.alphaHash,Ie=!!j.extensions,Qe=kn;j.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let ci={shaderID:me,shaderType:j.type,shaderName:j.name,vertexShader:Je,fragmentShader:Le,defines:j.defines,customVertexShaderID:Ge,customFragmentShaderID:G,isRawShaderMaterial:j.isRawShaderMaterial===!0,glslVersion:j.glslVersion,precision:k,batching:we,batchingColor:we&&W._colorsTexture!==null,instancing:Re,instancingColor:Re&&W.instanceColor!==null,instancingMorph:Re&&W.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:un,alphaToCoverage:!!j.alphaToCoverage,map:Be,matcap:ri,envMap:K,envMapMode:K&&A.mapping,envMapCubeUVHeight:F,aoMap:ee,lightMap:L,bumpMap:C,normalMap:B,displacementMap:l&&le,emissiveMap:te,normalMapObjectSpace:B&&j.normalMapType===Jh,normalMapTangentSpace:B&&j.normalMapType===ga,metalnessMap:ce,roughnessMap:ze,anisotropy:Ne,anisotropyMap:H,clearcoat:I,clearcoatMap:_e,clearcoatNormalMap:he,clearcoatRoughnessMap:qe,dispersion:w,iridescence:J,iridescenceMap:Me,iridescenceThicknessMap:ne,sheen:P,sheenColorMap:ye,sheenRoughnessMap:Se,specularMap:Ke,specularColorMap:pe,specularIntensityMap:Pe,transmission:ie,transmissionMap:T,thicknessMap:ae,gradientMap:ke,opaque:j.transparent===!1&&j.blending===Gn&&j.alphaToCoverage===!1,alphaMap:ve,alphaTest:oe,alphaHash:D,combine:j.combine,mapUv:Be&&x(j.map.channel),aoMapUv:ee&&x(j.aoMap.channel),lightMapUv:L&&x(j.lightMap.channel),bumpMapUv:C&&x(j.bumpMap.channel),normalMapUv:B&&x(j.normalMap.channel),displacementMapUv:le&&x(j.displacementMap.channel),emissiveMapUv:te&&x(j.emissiveMap.channel),metalnessMapUv:ce&&x(j.metalnessMap.channel),roughnessMapUv:ze&&x(j.roughnessMap.channel),anisotropyMapUv:H&&x(j.anisotropyMap.channel),clearcoatMapUv:_e&&x(j.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(j.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&x(j.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(j.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(j.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(j.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(j.sheenRoughnessMap.channel),specularMapUv:Ke&&x(j.specularMap.channel),specularColorMapUv:pe&&x(j.specularColorMap.channel),specularIntensityMapUv:Pe&&x(j.specularIntensityMap.channel),transmissionMapUv:T&&x(j.transmissionMap.channel),thicknessMapUv:ae&&x(j.thicknessMap.channel),alphaMapUv:ve&&x(j.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(B||Ne),vertexColors:j.vertexColors,vertexAlphas:j.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!O.attributes.uv&&(Be||ve),fog:!!X,useFog:j.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:j.flatShading===!0&&j.wireframe===!1,sizeAttenuation:j.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:W.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ze,morphTextureStride:Ye,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:j.dithering,shadowMapEnabled:n.shadowMap.enabled&&Y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Be&&j.map.isVideoTexture===!0&&$e.getTransfer(j.map.colorSpace)===oi,decodeVideoTextureEmissive:te&&j.emissiveMap.isVideoTexture===!0&&$e.getTransfer(j.emissiveMap.colorSpace)===oi,premultipliedAlpha:j.premultipliedAlpha,doubleSided:j.side===vi,flipSided:j.side===Oi,useDepthPacking:j.depthPacking>=0,depthPacking:j.depthPacking||0,index0AttributeName:j.index0AttributeName,extensionClipCullDistance:Ie&&j.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&j.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:j.customProgramCacheKey()};return ci.vertexUv1s=u.has(1),ci.vertexUv2s=u.has(2),ci.vertexUv3s=u.has(3),u.clear(),ci}function d(j){let v=[];if(j.shaderID?v.push(j.shaderID):(v.push(j.customVertexShaderID),v.push(j.customFragmentShaderID)),j.defines!==void 0)for(let Y in j.defines)v.push(Y),v.push(j.defines[Y]);return j.isRawShaderMaterial===!1&&(g(v,j),Z(v,j),v.push(n.outputColorSpace)),v.push(j.customProgramCacheKey),v.join()}function g(j,v){j.push(v.precision),j.push(v.outputColorSpace),j.push(v.envMapMode),j.push(v.envMapCubeUVHeight),j.push(v.mapUv),j.push(v.alphaMapUv),j.push(v.lightMapUv),j.push(v.aoMapUv),j.push(v.bumpMapUv),j.push(v.normalMapUv),j.push(v.displacementMapUv),j.push(v.emissiveMapUv),j.push(v.metalnessMapUv),j.push(v.roughnessMapUv),j.push(v.anisotropyMapUv),j.push(v.clearcoatMapUv),j.push(v.clearcoatNormalMapUv),j.push(v.clearcoatRoughnessMapUv),j.push(v.iridescenceMapUv),j.push(v.iridescenceThicknessMapUv),j.push(v.sheenColorMapUv),j.push(v.sheenRoughnessMapUv),j.push(v.specularMapUv),j.push(v.specularColorMapUv),j.push(v.specularIntensityMapUv),j.push(v.transmissionMapUv),j.push(v.thicknessMapUv),j.push(v.combine),j.push(v.fogExp2),j.push(v.sizeAttenuation),j.push(v.morphTargetsCount),j.push(v.morphAttributeCount),j.push(v.numDirLights),j.push(v.numPointLights),j.push(v.numSpotLights),j.push(v.numSpotLightMaps),j.push(v.numHemiLights),j.push(v.numRectAreaLights),j.push(v.numDirLightShadows),j.push(v.numPointLightShadows),j.push(v.numSpotLightShadows),j.push(v.numSpotLightShadowsWithMaps),j.push(v.numLightProbes),j.push(v.shadowMapType),j.push(v.toneMapping),j.push(v.numClippingPlanes),j.push(v.numClipIntersection),j.push(v.depthPacking)}function Z(j,v){m.disableAll(),v.supportsVertexTextures&&m.enable(0),v.instancing&&m.enable(1),v.instancingColor&&m.enable(2),v.instancingMorph&&m.enable(3),v.matcap&&m.enable(4),v.envMap&&m.enable(5),v.normalMapObjectSpace&&m.enable(6),v.normalMapTangentSpace&&m.enable(7),v.clearcoat&&m.enable(8),v.iridescence&&m.enable(9),v.alphaTest&&m.enable(10),v.vertexColors&&m.enable(11),v.vertexAlphas&&m.enable(12),v.vertexUv1s&&m.enable(13),v.vertexUv2s&&m.enable(14),v.vertexUv3s&&m.enable(15),v.vertexTangents&&m.enable(16),v.anisotropy&&m.enable(17),v.alphaHash&&m.enable(18),v.batching&&m.enable(19),v.dispersion&&m.enable(20),v.batchingColor&&m.enable(21),v.gradientMap&&m.enable(22),j.push(m.mask),m.disableAll(),v.fog&&m.enable(0),v.useFog&&m.enable(1),v.flatShading&&m.enable(2),v.logarithmicDepthBuffer&&m.enable(3),v.reversedDepthBuffer&&m.enable(4),v.skinning&&m.enable(5),v.morphTargets&&m.enable(6),v.morphNormals&&m.enable(7),v.morphColors&&m.enable(8),v.premultipliedAlpha&&m.enable(9),v.shadowMapEnabled&&m.enable(10),v.doubleSided&&m.enable(11),v.flipSided&&m.enable(12),v.useDepthPacking&&m.enable(13),v.dithering&&m.enable(14),v.transmission&&m.enable(15),v.sheen&&m.enable(16),v.opaque&&m.enable(17),v.pointsUvs&&m.enable(18),v.decodeVideoTexture&&m.enable(19),v.decodeVideoTextureEmissive&&m.enable(20),v.alphaToCoverage&&m.enable(21),j.push(m.mask)}function y(j){let v=p[j.type],Y;if(v){let b=Et[v];Y=Dh.clone(b.uniforms)}else Y=j.uniforms;return Y}function q(j,v){let Y;for(let b=0,W=c.length;b<W;b++){let X=c[b];if(X.cacheKey===v){Y=X,++Y.usedTimes;break}}return Y===void 0&&(Y=new zy(n,v,j,s),c.push(Y)),Y}function R(j){if(--j.usedTimes===0){let v=c.indexOf(j);c[v]=c[c.length-1],c.pop(),j.destroy()}}function _(j){a.remove(j)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:y,acquireProgram:q,releaseProgram:R,releaseShaderCache:_,programs:c,dispose:M}}function Jy(){let n=new WeakMap;function e(r){return n.has(r)}function i(r){let m=n.get(r);return m===void 0&&(m={},n.set(r,m)),m}function t(r){n.delete(r)}function o(r,m,a){n.get(r)[m]=a}function s(){n=new WeakMap}return{has:e,get:i,remove:t,update:o,dispose:s}}function Fy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ql(){let n=[],e=0,i=[],t=[],o=[];function s(){e=0,i.length=0,t.length=0,o.length=0}function r(h,l,k,p,x,f){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:l,material:k,groupOrder:p,renderOrder:h.renderOrder,z:x,group:f},n[e]=d):(d.id=h.id,d.object=h,d.geometry=l,d.material=k,d.groupOrder=p,d.renderOrder=h.renderOrder,d.z=x,d.group=f),e++,d}function m(h,l,k,p,x,f){let d=r(h,l,k,p,x,f);k.transmission>0?t.push(d):k.transparent===!0?o.push(d):i.push(d)}function a(h,l,k,p,x,f){let d=r(h,l,k,p,x,f);k.transmission>0?t.unshift(d):k.transparent===!0?o.unshift(d):i.unshift(d)}function u(h,l){i.length>1&&i.sort(h||Fy),t.length>1&&t.sort(l||Rl),o.length>1&&o.sort(l||Rl)}function c(){for(let h=e,l=n.length;h<l;h++){let k=n[h];if(k.id===null)break;k.id=null,k.object=null,k.geometry=null,k.material=null,k.group=null}}return{opaque:i,transmissive:t,transparent:o,init:s,push:m,unshift:a,finish:c,sort:u}}function Qy(){let n=new WeakMap;function e(t,o){let s=n.get(t),r;return s===void 0?(r=new ql,n.set(t,[r])):o>=s.length?(r=new ql,s.push(r)):r=s[o],r}function i(){n=new WeakMap}return{get:e,dispose:i}}function Ey(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new U,color:new ge};break;case"SpotLight":i={position:new U,direction:new U,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":i={color:new ge,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=i,i}}}function Py(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=i,i}}}var Hy=0;function Gy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function By(n){let e=new Ey,i=Py(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)t.probe.push(new U);let o=new U,s=new ni,r=new ni;function m(u){let c=0,h=0,l=0;for(let j=0;j<9;j++)t.probe[j].set(0,0,0);let k=0,p=0,x=0,f=0,d=0,g=0,Z=0,y=0,q=0,R=0,_=0;u.sort(Gy);for(let j=0,v=u.length;j<v;j++){let Y=u[j],b=Y.color,W=Y.intensity,X=Y.distance,O=Y.shadow&&Y.shadow.map?Y.shadow.map.texture:null;if(Y.isAmbientLight)c+=b.r*W,h+=b.g*W,l+=b.b*W;else if(Y.isLightProbe){for(let N=0;N<9;N++)t.probe[N].addScaledVector(Y.sh.coefficients[N],W);_++}else if(Y.isDirectionalLight){let N=e.get(Y);if(N.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let A=Y.shadow,F=i.get(Y);F.shadowIntensity=A.intensity,F.shadowBias=A.bias,F.shadowNormalBias=A.normalBias,F.shadowRadius=A.radius,F.shadowMapSize=A.mapSize,t.directionalShadow[k]=F,t.directionalShadowMap[k]=O,t.directionalShadowMatrix[k]=Y.shadow.matrix,g++}t.directional[k]=N,k++}else if(Y.isSpotLight){let N=e.get(Y);N.position.setFromMatrixPosition(Y.matrixWorld),N.color.copy(b).multiplyScalar(W),N.distance=X,N.coneCos=Math.cos(Y.angle),N.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),N.decay=Y.decay,t.spot[x]=N;let A=Y.shadow;if(Y.map&&(t.spotLightMap[q]=Y.map,q++,A.updateMatrices(Y),Y.castShadow&&R++),t.spotLightMatrix[x]=A.matrix,Y.castShadow){let F=i.get(Y);F.shadowIntensity=A.intensity,F.shadowBias=A.bias,F.shadowNormalBias=A.normalBias,F.shadowRadius=A.radius,F.shadowMapSize=A.mapSize,t.spotShadow[x]=F,t.spotShadowMap[x]=O,y++}x++}else if(Y.isRectAreaLight){let N=e.get(Y);N.color.copy(b).multiplyScalar(W),N.halfWidth.set(Y.width*.5,0,0),N.halfHeight.set(0,Y.height*.5,0),t.rectArea[f]=N,f++}else if(Y.isPointLight){let N=e.get(Y);if(N.color.copy(Y.color).multiplyScalar(Y.intensity),N.distance=Y.distance,N.decay=Y.decay,Y.castShadow){let A=Y.shadow,F=i.get(Y);F.shadowIntensity=A.intensity,F.shadowBias=A.bias,F.shadowNormalBias=A.normalBias,F.shadowRadius=A.radius,F.shadowMapSize=A.mapSize,F.shadowCameraNear=A.camera.near,F.shadowCameraFar=A.camera.far,t.pointShadow[p]=F,t.pointShadowMap[p]=O,t.pointShadowMatrix[p]=Y.shadow.matrix,Z++}t.point[p]=N,p++}else if(Y.isHemisphereLight){let N=e.get(Y);N.skyColor.copy(Y.color).multiplyScalar(W),N.groundColor.copy(Y.groundColor).multiplyScalar(W),t.hemi[d]=N,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=fe.LTC_FLOAT_1,t.rectAreaLTC2=fe.LTC_FLOAT_2):(t.rectAreaLTC1=fe.LTC_HALF_1,t.rectAreaLTC2=fe.LTC_HALF_2)),t.ambient[0]=c,t.ambient[1]=h,t.ambient[2]=l;let M=t.hash;(M.directionalLength!==k||M.pointLength!==p||M.spotLength!==x||M.rectAreaLength!==f||M.hemiLength!==d||M.numDirectionalShadows!==g||M.numPointShadows!==Z||M.numSpotShadows!==y||M.numSpotMaps!==q||M.numLightProbes!==_)&&(t.directional.length=k,t.spot.length=x,t.rectArea.length=f,t.point.length=p,t.hemi.length=d,t.directionalShadow.length=g,t.directionalShadowMap.length=g,t.pointShadow.length=Z,t.pointShadowMap.length=Z,t.spotShadow.length=y,t.spotShadowMap.length=y,t.directionalShadowMatrix.length=g,t.pointShadowMatrix.length=Z,t.spotLightMatrix.length=y+q-R,t.spotLightMap.length=q,t.numSpotLightShadowsWithMaps=R,t.numLightProbes=_,M.directionalLength=k,M.pointLength=p,M.spotLength=x,M.rectAreaLength=f,M.hemiLength=d,M.numDirectionalShadows=g,M.numPointShadows=Z,M.numSpotShadows=y,M.numSpotMaps=q,M.numLightProbes=_,t.version=Hy++)}function a(u,c){let h=0,l=0,k=0,p=0,x=0,f=c.matrixWorldInverse;for(let d=0,g=u.length;d<g;d++){let Z=u[d];if(Z.isDirectionalLight){let y=t.directional[h];y.direction.setFromMatrixPosition(Z.matrixWorld),o.setFromMatrixPosition(Z.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(f),h++}else if(Z.isSpotLight){let y=t.spot[k];y.position.setFromMatrixPosition(Z.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(Z.matrixWorld),o.setFromMatrixPosition(Z.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(f),k++}else if(Z.isRectAreaLight){let y=t.rectArea[p];y.position.setFromMatrixPosition(Z.matrixWorld),y.position.applyMatrix4(f),r.identity(),s.copy(Z.matrixWorld),s.premultiply(f),r.extractRotation(s),y.halfWidth.set(Z.width*.5,0,0),y.halfHeight.set(0,Z.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),p++}else if(Z.isPointLight){let y=t.point[l];y.position.setFromMatrixPosition(Z.matrixWorld),y.position.applyMatrix4(f),l++}else if(Z.isHemisphereLight){let y=t.hemi[x];y.direction.setFromMatrixPosition(Z.matrixWorld),y.direction.transformDirection(f),x++}}}return{setup:m,setupView:a,state:t}}function Ml(n){let e=new By(n),i=[],t=[];function o(c){u.camera=c,i.length=0,t.length=0}function s(c){i.push(c)}function r(c){t.push(c)}function m(){e.setup(i)}function a(c){e.setupView(i,c)}let u={lightsArray:i,shadowsArray:t,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:u,setupLights:m,setupLightsView:a,pushLight:s,pushShadow:r}}function Cy(n){let e=new WeakMap;function i(o,s=0){let r=e.get(o),m;return r===void 0?(m=new Ml(n),e.set(o,[m])):s>=r.length?(m=new Ml(n),r.push(m)):m=r[s],m}function t(){e=new WeakMap}return{get:i,dispose:t}}var Ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Dy(n,e,i){let t=new Qo,o=new ue,s=new ue,r=new xi,m=new dm({depthPacking:Oh}),a=new fm,u={},c=i.maxTextureSize,h={[an]:Oi,[Oi]:an,[vi]:vi},l=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Ay,fragmentShader:Ly}),k=l.clone();k.defines.HORIZONTAL_PASS=1;let p=new ki;p.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yi(p,l),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let d=this.type;this.render=function(R,_,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;let j=n.getRenderTarget(),v=n.getActiveCubeFace(),Y=n.getActiveMipmapLevel(),b=n.state;b.setBlending(ln),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let W=d!==Qt&&this.type===Qt,X=d===Qt&&this.type!==Qt;for(let O=0,N=R.length;O<N;O++){let A=R[O],F=A.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);let me=F.getFrameExtents();if(o.multiply(me),s.copy(F.mapSize),(o.x>c||o.y>c)&&(o.x>c&&(s.x=Math.floor(c/me.x),o.x=s.x*me.x,F.mapSize.x=s.x),o.y>c&&(s.y=Math.floor(c/me.y),o.y=s.y*me.y,F.mapSize.y=s.y)),F.map===null||W===!0||X===!0){let Ze=this.type!==Qt?{minFilter:tt,magFilter:tt}:{};F.map!==null&&F.map.dispose(),F.map=new St(o.x,o.y,Ze),F.map.texture.name=A.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let se=F.getViewportCount();for(let Ze=0;Ze<se;Ze++){let Ye=F.getViewport(Ze);r.set(s.x*Ye.x,s.y*Ye.y,s.x*Ye.z,s.y*Ye.w),b.viewport(r),F.updateMatrices(A,Ze),t=F.getFrustum(),y(_,M,F.camera,A,this.type)}F.isPointLightShadow!==!0&&this.type===Qt&&g(F,M),F.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(j,v,Y)};function g(R,_){let M=e.update(x);l.defines.VSM_SAMPLES!==R.blurSamples&&(l.defines.VSM_SAMPLES=R.blurSamples,k.defines.VSM_SAMPLES=R.blurSamples,l.needsUpdate=!0,k.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new St(o.x,o.y)),l.uniforms.shadow_pass.value=R.map.texture,l.uniforms.resolution.value=R.mapSize,l.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(_,null,M,l,x,null),k.uniforms.shadow_pass.value=R.mapPass.texture,k.uniforms.resolution.value=R.mapSize,k.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(_,null,M,k,x,null)}function Z(R,_,M,j){let v=null,Y=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(Y!==void 0)v=Y;else if(v=M.isPointLight===!0?a:m,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let b=v.uuid,W=_.uuid,X=u[b];X===void 0&&(X={},u[b]=X);let O=X[W];O===void 0&&(O=v.clone(),X[W]=O,_.addEventListener("dispose",q)),v=O}if(v.visible=_.visible,v.wireframe=_.wireframe,j===Qt?v.side=_.shadowSide!==null?_.shadowSide:_.side:v.side=_.shadowSide!==null?_.shadowSide:h[_.side],v.alphaMap=_.alphaMap,v.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,v.map=_.map,v.clipShadows=_.clipShadows,v.clippingPlanes=_.clippingPlanes,v.clipIntersection=_.clipIntersection,v.displacementMap=_.displacementMap,v.displacementScale=_.displacementScale,v.displacementBias=_.displacementBias,v.wireframeLinewidth=_.wireframeLinewidth,v.linewidth=_.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let b=n.properties.get(v);b.light=M}return v}function y(R,_,M,j,v){if(R.visible===!1)return;if(R.layers.test(_.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Qt)&&(!R.frustumCulled||t.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let W=e.update(R),X=R.material;if(Array.isArray(X)){let O=W.groups;for(let N=0,A=O.length;N<A;N++){let F=O[N],me=X[F.materialIndex];if(me&&me.visible){let se=Z(R,me,j,v);R.onBeforeShadow(n,R,_,M,W,se,F),n.renderBufferDirect(M,null,W,se,R,F),R.onAfterShadow(n,R,_,M,W,se,F)}}}else if(X.visible){let O=Z(R,X,j,v);R.onBeforeShadow(n,R,_,M,W,O,null),n.renderBufferDirect(M,null,W,O,R,null),R.onAfterShadow(n,R,_,M,W,O,null)}}let b=R.children;for(let W=0,X=b.length;W<X;W++)y(b[W],_,M,j,v)}function q(R){R.target.removeEventListener("dispose",q);for(let M in u){let j=u[M],v=R.target.uuid;v in j&&(j[v].dispose(),delete j[v])}}}var $y={[Im]:_m,[Ym]:bm,[Km]:Tm,[Bn]:Um,[_m]:Im,[bm]:Ym,[Tm]:Km,[Um]:Bn};function eZ(n,e){function i(){let T=!1,ae=new xi,ke=null,ve=new xi(0,0,0,0);return{setMask:function(oe){ke!==oe&&!T&&(n.colorMask(oe,oe,oe,oe),ke=oe)},setLocked:function(oe){T=oe},setClear:function(oe,D,Ie,Qe,ci){ci===!0&&(oe*=Qe,D*=Qe,Ie*=Qe),ae.set(oe,D,Ie,Qe),ve.equals(ae)===!1&&(n.clearColor(oe,D,Ie,Qe),ve.copy(ae))},reset:function(){T=!1,ke=null,ve.set(-1,0,0,0)}}}function t(){let T=!1,ae=!1,ke=null,ve=null,oe=null;return{setReversed:function(D){if(ae!==D){let Ie=e.get("EXT_clip_control");D?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ae=D;let Qe=oe;oe=null,this.setClear(Qe)}},getReversed:function(){return ae},setTest:function(D){D?$(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(D){ke!==D&&!T&&(n.depthMask(D),ke=D)},setFunc:function(D){if(ae&&(D=$y[D]),ve!==D){switch(D){case Im:n.depthFunc(n.NEVER);break;case _m:n.depthFunc(n.ALWAYS);break;case Ym:n.depthFunc(n.LESS);break;case Bn:n.depthFunc(n.LEQUAL);break;case Km:n.depthFunc(n.EQUAL);break;case Um:n.depthFunc(n.GEQUAL);break;case bm:n.depthFunc(n.GREATER);break;case Tm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=D}},setLocked:function(D){T=D},setClear:function(D){oe!==D&&(ae&&(D=1-D),n.clearDepth(D),oe=D)},reset:function(){T=!1,ke=null,ve=null,oe=null,ae=!1}}}function o(){let T=!1,ae=null,ke=null,ve=null,oe=null,D=null,Ie=null,Qe=null,ci=null;return{setTest:function(ti){T||(ti?$(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(ti){ae!==ti&&!T&&(n.stencilMask(ti),ae=ti)},setFunc:function(ti,At,bt){(ke!==ti||ve!==At||oe!==bt)&&(n.stencilFunc(ti,At,bt),ke=ti,ve=At,oe=bt)},setOp:function(ti,At,bt){(D!==ti||Ie!==At||Qe!==bt)&&(n.stencilOp(ti,At,bt),D=ti,Ie=At,Qe=bt)},setLocked:function(ti){T=ti},setClear:function(ti){ci!==ti&&(n.clearStencil(ti),ci=ti)},reset:function(){T=!1,ae=null,ke=null,ve=null,oe=null,D=null,Ie=null,Qe=null,ci=null}}}let s=new i,r=new t,m=new o,a=new WeakMap,u=new WeakMap,c={},h={},l=new WeakMap,k=[],p=null,x=!1,f=null,d=null,g=null,Z=null,y=null,q=null,R=null,_=new ge(0,0,0),M=0,j=!1,v=null,Y=null,b=null,W=null,X=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,A=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=A>=1):F.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=A>=2);let me=null,se={},Ze=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),Je=new xi().fromArray(Ze),Le=new xi().fromArray(Ye);function Ge(T,ae,ke,ve){let oe=new Uint8Array(4),D=n.createTexture();n.bindTexture(T,D),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<ke;Ie++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ae+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return D}let G={};G[n.TEXTURE_2D]=Ge(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=Ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=Ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=Ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),m.setClear(0),$(n.DEPTH_TEST),r.setFunc(Bn),C(!1),B(Yu),$(n.CULL_FACE),ee(ln);function $(T){c[T]!==!0&&(n.enable(T),c[T]=!0)}function de(T){c[T]!==!1&&(n.disable(T),c[T]=!1)}function Re(T,ae){return h[T]!==ae?(n.bindFramebuffer(T,ae),h[T]=ae,T===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ae),T===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function we(T,ae){let ke=k,ve=!1;if(T){ke=l.get(ae),ke===void 0&&(ke=[],l.set(ae,ke));let oe=T.textures;if(ke.length!==oe.length||ke[0]!==n.COLOR_ATTACHMENT0){for(let D=0,Ie=oe.length;D<Ie;D++)ke[D]=n.COLOR_ATTACHMENT0+D;ke.length=oe.length,ve=!0}}else ke[0]!==n.BACK&&(ke[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ke)}function Be(T){return p!==T?(n.useProgram(T),p=T,!0):!1}let ri={[Rn]:n.FUNC_ADD,[kh]:n.FUNC_SUBTRACT,[dh]:n.FUNC_REVERSE_SUBTRACT};ri[fh]=n.MIN,ri[ph]=n.MAX;let K={[xh]:n.ZERO,[yh]:n.ONE,[Zh]:n.SRC_COLOR,[Lr]:n.SRC_ALPHA,[Rh]:n.SRC_ALPHA_SATURATE,[vh]:n.DST_COLOR,[jh]:n.DST_ALPHA,[gh]:n.ONE_MINUS_SRC_COLOR,[Dr]:n.ONE_MINUS_SRC_ALPHA,[Vh]:n.ONE_MINUS_DST_COLOR,[wh]:n.ONE_MINUS_DST_ALPHA,[qh]:n.CONSTANT_COLOR,[Mh]:n.ONE_MINUS_CONSTANT_COLOR,[Ih]:n.CONSTANT_ALPHA,[_h]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(T,ae,ke,ve,oe,D,Ie,Qe,ci,ti){if(T===ln){x===!0&&(de(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),T!==lh){if(T!==f||ti!==j){if((d!==Rn||y!==Rn)&&(n.blendEquation(n.FUNC_ADD),d=Rn,y=Rn),ti)switch(T){case Gn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case It:n.blendFunc(n.ONE,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case It:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}g=null,Z=null,q=null,R=null,_.set(0,0,0),M=0,f=T,j=ti}return}oe=oe||ae,D=D||ke,Ie=Ie||ve,(ae!==d||oe!==y)&&(n.blendEquationSeparate(ri[ae],ri[oe]),d=ae,y=oe),(ke!==g||ve!==Z||D!==q||Ie!==R)&&(n.blendFuncSeparate(K[ke],K[ve],K[D],K[Ie]),g=ke,Z=ve,q=D,R=Ie),(Qe.equals(_)===!1||ci!==M)&&(n.blendColor(Qe.r,Qe.g,Qe.b,ci),_.copy(Qe),M=ci),f=T,j=!1}function L(T,ae){T.side===vi?de(n.CULL_FACE):$(n.CULL_FACE);let ke=T.side===Oi;ae&&(ke=!ke),C(ke),T.blending===Gn&&T.transparent===!1?ee(ln):ee(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),r.setFunc(T.depthFunc),r.setTest(T.depthTest),r.setMask(T.depthWrite),s.setMask(T.colorWrite);let ve=T.stencilWrite;m.setTest(ve),ve&&(m.setMask(T.stencilWriteMask),m.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),m.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),te(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function C(T){v!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),v=T)}function B(T){T!==ch?($(n.CULL_FACE),T!==Y&&(T===Yu?n.cullFace(n.BACK):T===hh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),Y=T}function le(T){T!==b&&(N&&n.lineWidth(T),b=T)}function te(T,ae,ke){T?($(n.POLYGON_OFFSET_FILL),(W!==ae||X!==ke)&&(n.polygonOffset(ae,ke),W=ae,X=ke)):de(n.POLYGON_OFFSET_FILL)}function ce(T){T?$(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function ze(T){T===void 0&&(T=n.TEXTURE0+O-1),me!==T&&(n.activeTexture(T),me=T)}function Ne(T,ae,ke){ke===void 0&&(me===null?ke=n.TEXTURE0+O-1:ke=me);let ve=se[ke];ve===void 0&&(ve={type:void 0,texture:void 0},se[ke]=ve),(ve.type!==T||ve.texture!==ae)&&(me!==ke&&(n.activeTexture(ke),me=ke),n.bindTexture(T,ae||G[T]),ve.type=T,ve.texture=ae)}function I(){let T=se[me];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function P(){try{n.texSubImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ie(){try{n.texSubImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function he(){try{n.texStorage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function qe(){try{n.texStorage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Me(){try{n.texImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ne(){try{n.texImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ye(T){Je.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),Je.copy(T))}function Se(T){Le.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),Le.copy(T))}function Ke(T,ae){let ke=u.get(ae);ke===void 0&&(ke=new WeakMap,u.set(ae,ke));let ve=ke.get(T);ve===void 0&&(ve=n.getUniformBlockIndex(ae,T.name),ke.set(T,ve))}function pe(T,ae){let ve=u.get(ae).get(T);a.get(ae)!==ve&&(n.uniformBlockBinding(ae,ve,T.__bindingPointIndex),a.set(ae,ve))}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},me=null,se={},h={},l=new WeakMap,k=[],p=null,x=!1,f=null,d=null,g=null,Z=null,y=null,q=null,R=null,_=new ge(0,0,0),M=0,j=!1,v=null,Y=null,b=null,W=null,X=null,Je.set(0,0,n.canvas.width,n.canvas.height),Le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),m.reset()}return{buffers:{color:s,depth:r,stencil:m},enable:$,disable:de,bindFramebuffer:Re,drawBuffers:we,useProgram:Be,setBlending:ee,setMaterial:L,setFlipSided:C,setCullFace:B,setLineWidth:le,setPolygonOffset:te,setScissorTest:ce,activeTexture:ze,bindTexture:Ne,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:J,texImage2D:Me,texImage3D:ne,updateUBOMapping:Ke,uniformBlockBinding:pe,texStorage2D:he,texStorage3D:qe,texSubImage2D:P,texSubImage3D:ie,compressedTexSubImage2D:H,compressedTexSubImage3D:_e,scissor:ye,viewport:Se,reset:Pe}}function iZ(n,e,i,t,o,s,r){let m=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ue,c=new WeakMap,h,l=new WeakMap,k=!1;try{k=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return k?new OffscreenCanvas(I,w):Xo("canvas")}function x(I,w,J){let P=1,ie=Ne(I);if((ie.width>J||ie.height>J)&&(P=J/Math.max(ie.width,ie.height)),P<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let H=Math.floor(P*ie.width),_e=Math.floor(P*ie.height);h===void 0&&(h=p(H,_e));let he=w?p(H,_e):h;return he.width=H,he.height=_e,he.getContext("2d").drawImage(I,0,0,H,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+H+"x"+_e+")."),he}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function f(I){return I.generateMipmaps}function d(I){n.generateMipmap(I)}function g(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function Z(I,w,J,P,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let H=w;if(w===n.RED&&(J===n.FLOAT&&(H=n.R32F),J===n.HALF_FLOAT&&(H=n.R16F),J===n.UNSIGNED_BYTE&&(H=n.R8)),w===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(H=n.R8UI),J===n.UNSIGNED_SHORT&&(H=n.R16UI),J===n.UNSIGNED_INT&&(H=n.R32UI),J===n.BYTE&&(H=n.R8I),J===n.SHORT&&(H=n.R16I),J===n.INT&&(H=n.R32I)),w===n.RG&&(J===n.FLOAT&&(H=n.RG32F),J===n.HALF_FLOAT&&(H=n.RG16F),J===n.UNSIGNED_BYTE&&(H=n.RG8)),w===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(H=n.RG8UI),J===n.UNSIGNED_SHORT&&(H=n.RG16UI),J===n.UNSIGNED_INT&&(H=n.RG32UI),J===n.BYTE&&(H=n.RG8I),J===n.SHORT&&(H=n.RG16I),J===n.INT&&(H=n.RG32I)),w===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(H=n.RGB8UI),J===n.UNSIGNED_SHORT&&(H=n.RGB16UI),J===n.UNSIGNED_INT&&(H=n.RGB32UI),J===n.BYTE&&(H=n.RGB8I),J===n.SHORT&&(H=n.RGB16I),J===n.INT&&(H=n.RGB32I)),w===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),J===n.UNSIGNED_INT&&(H=n.RGBA32UI),J===n.BYTE&&(H=n.RGBA8I),J===n.SHORT&&(H=n.RGBA16I),J===n.INT&&(H=n.RGBA32I)),w===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),w===n.RGBA){let _e=ie?_s:$e.getTransfer(P);J===n.FLOAT&&(H=n.RGBA32F),J===n.HALF_FLOAT&&(H=n.RGBA16F),J===n.UNSIGNED_BYTE&&(H=_e===oi?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(I,w){let J;return I?w===null||w===Tn||w===Lo?J=n.DEPTH24_STENCIL8:w===Di?J=n.DEPTH32F_STENCIL8:w===Ao&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Tn||w===Lo?J=n.DEPTH_COMPONENT24:w===Di?J=n.DEPTH_COMPONENT32F:w===Ao&&(J=n.DEPTH_COMPONENT16),J}function q(I,w){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==tt&&I.minFilter!==Mi?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function R(I){let w=I.target;w.removeEventListener("dispose",R),M(w),w.isVideoTexture&&c.delete(w)}function _(I){let w=I.target;w.removeEventListener("dispose",_),v(w)}function M(I){let w=t.get(I);if(w.__webglInit===void 0)return;let J=I.source,P=l.get(J);if(P){let ie=P[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&j(I),Object.keys(P).length===0&&l.delete(J)}t.remove(I)}function j(I){let w=t.get(I);n.deleteTexture(w.__webglTexture);let J=I.source,P=l.get(J);delete P[w.__cacheKey],r.memory.textures--}function v(I){let w=t.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),t.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(w.__webglFramebuffer[P]))for(let ie=0;ie<w.__webglFramebuffer[P].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[P][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[P]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[P])}else{if(Array.isArray(w.__webglFramebuffer))for(let P=0;P<w.__webglFramebuffer.length;P++)n.deleteFramebuffer(w.__webglFramebuffer[P]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let P=0;P<w.__webglColorRenderbuffer.length;P++)w.__webglColorRenderbuffer[P]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[P]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=I.textures;for(let P=0,ie=J.length;P<ie;P++){let H=t.get(J[P]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),r.memory.textures--),t.remove(J[P])}t.remove(I)}let Y=0;function b(){Y=0}function W(){let I=Y;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),Y+=1,I}function X(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function O(I,w){let J=t.get(I);if(I.isVideoTexture&&ce(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let P=I.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(J,I,w);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+w)}function N(I,w){let J=t.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){G(J,I,w);return}i.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+w)}function A(I,w){let J=t.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){G(J,I,w);return}i.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+w)}function F(I,w){let J=t.get(I);if(I.version>0&&J.__version!==I.version){$(J,I,w);return}i.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+w)}let me={[qn]:n.REPEAT,[Xt]:n.CLAMP_TO_EDGE,[$r]:n.MIRRORED_REPEAT},se={[tt]:n.NEAREST,[zh]:n.NEAREST_MIPMAP_NEAREST,[cr]:n.NEAREST_MIPMAP_LINEAR,[Mi]:n.LINEAR,[zm]:n.LINEAR_MIPMAP_NEAREST,[dn]:n.LINEAR_MIPMAP_LINEAR},Ze={[Fh]:n.NEVER,[Bh]:n.ALWAYS,[Qh]:n.LESS,[Qu]:n.LEQUAL,[Eh]:n.EQUAL,[Gh]:n.GEQUAL,[Ph]:n.GREATER,[Hh]:n.NOTEQUAL};function Ye(I,w){if(w.type===Di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Mi||w.magFilter===zm||w.magFilter===cr||w.magFilter===dn||w.minFilter===Mi||w.minFilter===zm||w.minFilter===cr||w.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,me[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,me[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,me[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,se[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,se[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ze[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tt||w.minFilter!==cr&&w.minFilter!==dn||w.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||t.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),t.get(w).__currentAnisotropy=w.anisotropy}}}function Je(I,w){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",R));let P=w.source,ie=l.get(P);ie===void 0&&(ie={},l.set(P,ie));let H=X(w);if(H!==I.__cacheKey){ie[H]===void 0&&(ie[H]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,J=!0),ie[H].usedTimes++;let _e=ie[I.__cacheKey];_e!==void 0&&(ie[I.__cacheKey].usedTimes--,_e.usedTimes===0&&j(w)),I.__cacheKey=H,I.__webglTexture=ie[H].texture}return J}function Le(I,w,J){return Math.floor(Math.floor(I/J)/w)}function Ge(I,w,J,P){let H=I.updateRanges;if(H.length===0)i.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,J,P,w.data);else{H.sort((ne,ye)=>ne.start-ye.start);let _e=0;for(let ne=1;ne<H.length;ne++){let ye=H[_e],Se=H[ne],Ke=ye.start+ye.count,pe=Le(Se.start,w.width,4),Pe=Le(ye.start,w.width,4);Se.start<=Ke+1&&pe===Pe&&Le(Se.start+Se.count-1,w.width,4)===pe?ye.count=Math.max(ye.count,Se.start+Se.count-ye.start):(++_e,H[_e]=Se)}H.length=_e+1;let he=n.getParameter(n.UNPACK_ROW_LENGTH),qe=n.getParameter(n.UNPACK_SKIP_PIXELS),Me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ne=0,ye=H.length;ne<ye;ne++){let Se=H[ne],Ke=Math.floor(Se.start/4),pe=Math.ceil(Se.count/4),Pe=Ke%w.width,T=Math.floor(Ke/w.width),ae=pe,ke=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,T),i.texSubImage2D(n.TEXTURE_2D,0,Pe,T,ae,ke,J,P,w.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function G(I,w,J){let P=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(P=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(P=n.TEXTURE_3D);let ie=Je(I,w),H=w.source;i.bindTexture(P,I.__webglTexture,n.TEXTURE0+J);let _e=t.get(H);if(H.version!==_e.__version||ie===!0){i.activeTexture(n.TEXTURE0+J);let he=$e.getPrimaries($e.workingColorSpace),qe=w.colorSpace===fn?null:$e.getPrimaries(w.colorSpace),Me=w.colorSpace===fn||he===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ne=x(w.image,!1,o.maxTextureSize);ne=ze(w,ne);let ye=s.convert(w.format,w.colorSpace),Se=s.convert(w.type),Ke=Z(w.internalFormat,ye,Se,w.colorSpace,w.isVideoTexture);Ye(P,w);let pe,Pe=w.mipmaps,T=w.isVideoTexture!==!0,ae=_e.__version===void 0||ie===!0,ke=H.dataReady,ve=q(w,ne);if(w.isDepthTexture)Ke=y(w.format===Do,w.type),ae&&(T?i.texStorage2D(n.TEXTURE_2D,1,Ke,ne.width,ne.height):i.texImage2D(n.TEXTURE_2D,0,Ke,ne.width,ne.height,0,ye,Se,null));else if(w.isDataTexture)if(Pe.length>0){T&&ae&&i.texStorage2D(n.TEXTURE_2D,ve,Ke,Pe[0].width,Pe[0].height);for(let oe=0,D=Pe.length;oe<D;oe++)pe=Pe[oe],T?ke&&i.texSubImage2D(n.TEXTURE_2D,oe,0,0,pe.width,pe.height,ye,Se,pe.data):i.texImage2D(n.TEXTURE_2D,oe,Ke,pe.width,pe.height,0,ye,Se,pe.data);w.generateMipmaps=!1}else T?(ae&&i.texStorage2D(n.TEXTURE_2D,ve,Ke,ne.width,ne.height),ke&&Ge(w,ne,ye,Se)):i.texImage2D(n.TEXTURE_2D,0,Ke,ne.width,ne.height,0,ye,Se,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){T&&ae&&i.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ke,Pe[0].width,Pe[0].height,ne.depth);for(let oe=0,D=Pe.length;oe<D;oe++)if(pe=Pe[oe],w.format!==Zt)if(ye!==null)if(T){if(ke)if(w.layerUpdates.size>0){let Ie=Au(pe.width,pe.height,w.format,w.type);for(let Qe of w.layerUpdates){let ci=pe.data.subarray(Qe*Ie/pe.data.BYTES_PER_ELEMENT,(Qe+1)*Ie/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Qe,pe.width,pe.height,1,ye,ci)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,pe.width,pe.height,ne.depth,ye,pe.data)}else i.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ke,pe.width,pe.height,ne.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else T?ke&&i.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,pe.width,pe.height,ne.depth,ye,Se,pe.data):i.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ke,pe.width,pe.height,ne.depth,0,ye,Se,pe.data)}else{T&&ae&&i.texStorage2D(n.TEXTURE_2D,ve,Ke,Pe[0].width,Pe[0].height);for(let oe=0,D=Pe.length;oe<D;oe++)pe=Pe[oe],w.format!==Zt?ye!==null?T?ke&&i.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,pe.width,pe.height,ye,pe.data):i.compressedTexImage2D(n.TEXTURE_2D,oe,Ke,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):T?ke&&i.texSubImage2D(n.TEXTURE_2D,oe,0,0,pe.width,pe.height,ye,Se,pe.data):i.texImage2D(n.TEXTURE_2D,oe,Ke,pe.width,pe.height,0,ye,Se,pe.data)}else if(w.isDataArrayTexture)if(T){if(ae&&i.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ke,ne.width,ne.height,ne.depth),ke)if(w.layerUpdates.size>0){let oe=Au(ne.width,ne.height,w.format,w.type);for(let D of w.layerUpdates){let Ie=ne.data.subarray(D*oe/ne.data.BYTES_PER_ELEMENT,(D+1)*oe/ne.data.BYTES_PER_ELEMENT);i.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,D,ne.width,ne.height,1,ye,Se,Ie)}w.clearLayerUpdates()}else i.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,Se,ne.data)}else i.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,ne.width,ne.height,ne.depth,0,ye,Se,ne.data);else if(w.isData3DTexture)T?(ae&&i.texStorage3D(n.TEXTURE_3D,ve,Ke,ne.width,ne.height,ne.depth),ke&&i.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,Se,ne.data)):i.texImage3D(n.TEXTURE_3D,0,Ke,ne.width,ne.height,ne.depth,0,ye,Se,ne.data);else if(w.isFramebufferTexture){if(ae)if(T)i.texStorage2D(n.TEXTURE_2D,ve,Ke,ne.width,ne.height);else{let oe=ne.width,D=ne.height;for(let Ie=0;Ie<ve;Ie++)i.texImage2D(n.TEXTURE_2D,Ie,Ke,oe,D,0,ye,Se,null),oe>>=1,D>>=1}}else if(Pe.length>0){if(T&&ae){let oe=Ne(Pe[0]);i.texStorage2D(n.TEXTURE_2D,ve,Ke,oe.width,oe.height)}for(let oe=0,D=Pe.length;oe<D;oe++)pe=Pe[oe],T?ke&&i.texSubImage2D(n.TEXTURE_2D,oe,0,0,ye,Se,pe):i.texImage2D(n.TEXTURE_2D,oe,Ke,ye,Se,pe);w.generateMipmaps=!1}else if(T){if(ae){let oe=Ne(ne);i.texStorage2D(n.TEXTURE_2D,ve,Ke,oe.width,oe.height)}ke&&i.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Se,ne)}else i.texImage2D(n.TEXTURE_2D,0,Ke,ye,Se,ne);f(w)&&d(P),_e.__version=H.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function $(I,w,J){if(w.image.length!==6)return;let P=Je(I,w),ie=w.source;i.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+J);let H=t.get(ie);if(ie.version!==H.__version||P===!0){i.activeTexture(n.TEXTURE0+J);let _e=$e.getPrimaries($e.workingColorSpace),he=w.colorSpace===fn?null:$e.getPrimaries(w.colorSpace),qe=w.colorSpace===fn||_e===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let D=0;D<6;D++)!Me&&!ne?ye[D]=x(w.image[D],!0,o.maxCubemapSize):ye[D]=ne?w.image[D].image:w.image[D],ye[D]=ze(w,ye[D]);let Se=ye[0],Ke=s.convert(w.format,w.colorSpace),pe=s.convert(w.type),Pe=Z(w.internalFormat,Ke,pe,w.colorSpace),T=w.isVideoTexture!==!0,ae=H.__version===void 0||P===!0,ke=ie.dataReady,ve=q(w,Se);Ye(n.TEXTURE_CUBE_MAP,w);let oe;if(Me){T&&ae&&i.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Pe,Se.width,Se.height);for(let D=0;D<6;D++){oe=ye[D].mipmaps;for(let Ie=0;Ie<oe.length;Ie++){let Qe=oe[Ie];w.format!==Zt?Ke!==null?T?ke&&i.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ie,0,0,Qe.width,Qe.height,Ke,Qe.data):i.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ie,Pe,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):T?ke&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ie,0,0,Qe.width,Qe.height,Ke,pe,Qe.data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ie,Pe,Qe.width,Qe.height,0,Ke,pe,Qe.data)}}}else{if(oe=w.mipmaps,T&&ae){oe.length>0&&ve++;let D=Ne(ye[0]);i.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Pe,D.width,D.height)}for(let D=0;D<6;D++)if(ne){T?ke&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,ye[D].width,ye[D].height,Ke,pe,ye[D].data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Pe,ye[D].width,ye[D].height,0,Ke,pe,ye[D].data);for(let Ie=0;Ie<oe.length;Ie++){let ci=oe[Ie].image[D].image;T?ke&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ie+1,0,0,ci.width,ci.height,Ke,pe,ci.data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ie+1,Pe,ci.width,ci.height,0,Ke,pe,ci.data)}}else{T?ke&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,Ke,pe,ye[D]):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Pe,Ke,pe,ye[D]);for(let Ie=0;Ie<oe.length;Ie++){let Qe=oe[Ie];T?ke&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ie+1,0,0,Ke,pe,Qe.image[D]):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ie+1,Pe,Ke,pe,Qe.image[D])}}}f(w)&&d(n.TEXTURE_CUBE_MAP),H.__version=ie.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function de(I,w,J,P,ie,H){let _e=s.convert(J.format,J.colorSpace),he=s.convert(J.type),qe=Z(J.internalFormat,_e,he,J.colorSpace),Me=t.get(w),ne=t.get(J);if(ne.__renderTarget=w,!Me.__hasExternalTextures){let ye=Math.max(1,w.width>>H),Se=Math.max(1,w.height>>H);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?i.texImage3D(ie,H,qe,ye,Se,w.depth,0,_e,he,null):i.texImage2D(ie,H,qe,ye,Se,0,_e,he,null)}i.bindFramebuffer(n.FRAMEBUFFER,I),te(w)?m.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,P,ie,ne.__webglTexture,0,le(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,P,ie,ne.__webglTexture,H),i.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(I,w,J){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let P=w.depthTexture,ie=P&&P.isDepthTexture?P.type:null,H=y(w.stencilBuffer,ie),_e=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=le(w);te(w)?m.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,H,w.width,w.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,H,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,H,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,I)}else{let P=w.textures;for(let ie=0;ie<P.length;ie++){let H=P[ie],_e=s.convert(H.format,H.colorSpace),he=s.convert(H.type),qe=Z(H.internalFormat,_e,he,H.colorSpace),Me=le(w);J&&te(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,qe,w.width,w.height):te(w)?m.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,qe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,qe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=t.get(w.depthTexture);P.__renderTarget=w,(!P.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let ie=P.__webglTexture,H=le(w);if(w.depthTexture.format===Wo)te(w)?m.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===Do)te(w)?m.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Be(I){let w=t.get(I),J=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let P=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),P){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,P.removeEventListener("dispose",ie)};P.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=P}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let P=I.texture.mipmaps;P&&P.length>0?we(w.__webglFramebuffer[0],I):we(w.__webglFramebuffer,I)}else if(J){w.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(i.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[P]),w.__webglDepthbuffer[P]===void 0)w.__webglDepthbuffer[P]=n.createRenderbuffer(),Re(w.__webglDepthbuffer[P],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=w.__webglDepthbuffer[P];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,H)}}else{let P=I.texture.mipmaps;if(P&&P.length>0?i.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Re(w.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,H)}}i.bindFramebuffer(n.FRAMEBUFFER,null)}function ri(I,w,J){let P=t.get(I);w!==void 0&&de(P.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Be(I)}function K(I){let w=I.texture,J=t.get(I),P=t.get(w);I.addEventListener("dispose",_);let ie=I.textures,H=I.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(P.__webglTexture===void 0&&(P.__webglTexture=n.createTexture()),P.__version=w.version,r.memory.textures++),H){J.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[he]=[];for(let qe=0;qe<w.mipmaps.length;qe++)J.__webglFramebuffer[he][qe]=n.createFramebuffer()}else J.__webglFramebuffer[he]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)J.__webglFramebuffer[he]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(_e)for(let he=0,qe=ie.length;he<qe;he++){let Me=t.get(ie[he]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&te(I)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],i.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let he=0;he<ie.length;he++){let qe=ie[he];J.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[he]);let Me=s.convert(qe.format,qe.colorSpace),ne=s.convert(qe.type),ye=Z(qe.internalFormat,Me,ne,qe.colorSpace,I.isXRRenderTarget===!0),Se=le(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,ye,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,J.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(J.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){i.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let qe=0;qe<w.mipmaps.length;qe++)de(J.__webglFramebuffer[he][qe],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe);else de(J.__webglFramebuffer[he],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);f(w)&&d(n.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(_e){for(let he=0,qe=ie.length;he<qe;he++){let Me=ie[he],ne=t.get(Me),ye=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),i.bindTexture(ye,ne.__webglTexture),Ye(ye,Me),de(J.__webglFramebuffer,I,Me,n.COLOR_ATTACHMENT0+he,ye,0),f(Me)&&d(ye)}i.unbindTexture()}else{let he=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),i.bindTexture(he,P.__webglTexture),Ye(he,w),w.mipmaps&&w.mipmaps.length>0)for(let qe=0;qe<w.mipmaps.length;qe++)de(J.__webglFramebuffer[qe],I,w,n.COLOR_ATTACHMENT0,he,qe);else de(J.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,he,0);f(w)&&d(he),i.unbindTexture()}I.depthBuffer&&Be(I)}function ee(I){let w=I.textures;for(let J=0,P=w.length;J<P;J++){let ie=w[J];if(f(ie)){let H=g(I),_e=t.get(ie).__webglTexture;i.bindTexture(H,_e),d(H),i.unbindTexture()}}}let L=[],C=[];function B(I){if(I.samples>0){if(te(I)===!1){let w=I.textures,J=I.width,P=I.height,ie=n.COLOR_BUFFER_BIT,H=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=t.get(I),he=w.length>1;if(he)for(let Me=0;Me<w.length;Me++)i.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),i.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);i.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let qe=I.texture.mipmaps;qe&&qe.length>0?i.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):i.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);let ne=t.get(w[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,J,P,0,0,J,P,ie,n.NEAREST),a===!0&&(L.length=0,C.length=0,L.push(n.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(L.push(H),C.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,L))}if(i.bindFramebuffer(n.READ_FRAMEBUFFER,null),i.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Me=0;Me<w.length;Me++){i.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);let ne=t.get(w[Me]).__webglTexture;i.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,ne,0)}i.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&a){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function le(I){return Math.min(o.maxSamples,I.samples)}function te(I){let w=t.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(I){let w=r.render.frame;c.get(I)!==w&&(c.set(I,w),I.update())}function ze(I,w){let J=I.colorSpace,P=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==un&&J!==fn&&($e.getTransfer(J)===oi?(P!==Zt||ie!==_t)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function Ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=W,this.resetTextureUnits=b,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=A,this.setTextureCube=F,this.rebindTextures=ri,this.setupRenderTarget=K,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=de,this.useMultisampledRTT=te}function tZ(n,e){function i(t,o=fn){let s,r=$e.getTransfer(o);if(t===_t)return n.UNSIGNED_BYTE;if(t===Om)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Jm)return n.UNSIGNED_SHORT_5_5_5_1;if(t===zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Nu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Xu)return n.BYTE;if(t===Su)return n.SHORT;if(t===Ao)return n.UNSIGNED_SHORT;if(t===Nm)return n.INT;if(t===Tn)return n.UNSIGNED_INT;if(t===Di)return n.FLOAT;if(t===Yt)return n.HALF_FLOAT;if(t===Ou)return n.ALPHA;if(t===Ju)return n.RGB;if(t===Zt)return n.RGBA;if(t===Wo)return n.DEPTH_COMPONENT;if(t===Do)return n.DEPTH_STENCIL;if(t===Fm)return n.RED;if(t===Qm)return n.RED_INTEGER;if(t===Fu)return n.RG;if(t===Em)return n.RG_INTEGER;if(t===Pm)return n.RGBA_INTEGER;if(t===hr||t===lr||t===kr||t===dr)if(r===oi)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(t===hr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(t===hr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===lr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===kr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===dr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===Hm||t===Gm||t===Bm||t===Cm)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(t===Hm)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Gm)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Bm)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Cm)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===Am||t===Lm||t===Dm)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(t===Am||t===Lm)return r===oi?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Dm)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(t===$m||t===ea||t===ia||t===ta||t===na||t===oa||t===sa||t===ra||t===ma||t===aa||t===ua||t===ca||t===ha||t===la)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(t===$m)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===ea)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ia)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ta)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===na)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===oa)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===sa)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ra)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ma)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===aa)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ua)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ca)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ha)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===la)return r===oi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===ka||t===da||t===fa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(t===ka)return r===oi?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===da)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===fa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===pa||t===xa||t===ya||t===Za)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(t===pa)return s.COMPRESSED_RED_RGTC1_EXT;if(t===xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Za)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===Lo?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}return{convert:i}}var nZ=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oZ=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){let t=new Qs(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=t}}getMesh(e){if(this.texture!==null&&this.mesh===null){let i=e.cameras[0].viewport,t=new Wi({vertexShader:nZ,fragmentShader:oZ,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new yi(new Mt(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends cn{constructor(e,i){super();let t=this,o=null,s=1,r=null,m="local-floor",a=1,u=null,c=null,h=null,l=null,k=null,p=null,x=typeof XRWebGLBinding<"u",f=new uc,d={},g=i.getContextAttributes(),Z=null,y=null,q=[],R=[],_=new ue,M=null,j=new Ei;j.viewport=new xi;let v=new Ei;v.viewport=new xi;let Y=[j,v],b=new qm,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=q[G];return $===void 0&&($=new No,q[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=q[G];return $===void 0&&($=new No,q[G]=$),$.getGripSpace()},this.getHand=function(G){let $=q[G];return $===void 0&&($=new No,q[G]=$),$.getHandSpace()};function O(G){let $=R.indexOf(G.inputSource);if($===-1)return;let de=q[$];de!==void 0&&(de.update(G.inputSource,G.frame,u||r),de.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){o.removeEventListener("select",O),o.removeEventListener("selectstart",O),o.removeEventListener("selectend",O),o.removeEventListener("squeeze",O),o.removeEventListener("squeezestart",O),o.removeEventListener("squeezeend",O),o.removeEventListener("end",N),o.removeEventListener("inputsourceschange",A);for(let G=0;G<q.length;G++){let $=R[G];$!==null&&(R[G]=null,q[G].disconnect($))}W=null,X=null,f.reset();for(let G in d)delete d[G];e.setRenderTarget(Z),k=null,l=null,h=null,o=null,y=null,Ge.stop(),t.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){m=G,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(G){u=G},this.getBaseLayer=function(){return l!==null?l:k},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(o,i)),h},this.getFrame=function(){return p},this.getSession=function(){return o},this.setSession=async function(G){if(o=G,o!==null){if(Z=e.getRenderTarget(),o.addEventListener("select",O),o.addEventListener("selectstart",O),o.addEventListener("selectend",O),o.addEventListener("squeeze",O),o.addEventListener("squeezestart",O),o.addEventListener("squeezeend",O),o.addEventListener("end",N),o.addEventListener("inputsourceschange",A),g.xrCompatible!==!0&&await i.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Re=null,we=null;g.depth&&(we=g.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,de=g.stencil?Do:Wo,Re=g.stencil?Lo:Tn);let Be={colorFormat:i.RGBA8,depthFormat:we,scaleFactor:s};h=this.getBinding(),l=h.createProjectionLayer(Be),o.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),y=new St(l.textureWidth,l.textureHeight,{format:Zt,type:_t,depthTexture:new Fs(l.textureWidth,l.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}else{let de={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};k=new XRWebGLLayer(o,i,de),o.updateRenderState({baseLayer:k}),e.setPixelRatio(1),e.setSize(k.framebufferWidth,k.framebufferHeight,!1),y=new St(k.framebufferWidth,k.framebufferHeight,{format:Zt,type:_t,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:k.ignoreDepthValues===!1,resolveStencilBuffer:k.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),u=null,r=await o.requestReferenceSpace(m),Ge.setContext(o),Ge.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function A(G){for(let $=0;$<G.removed.length;$++){let de=G.removed[$],Re=R.indexOf(de);Re>=0&&(R[Re]=null,q[Re].disconnect(de))}for(let $=0;$<G.added.length;$++){let de=G.added[$],Re=R.indexOf(de);if(Re===-1){for(let Be=0;Be<q.length;Be++)if(Be>=R.length){R.push(de),Re=Be;break}else if(R[Be]===null){R[Be]=de,Re=Be;break}if(Re===-1)break}let we=q[Re];we&&we.connect(de)}}let F=new U,me=new U;function se(G,$,de){F.setFromMatrixPosition($.matrixWorld),me.setFromMatrixPosition(de.matrixWorld);let Re=F.distanceTo(me),we=$.projectionMatrix.elements,Be=de.projectionMatrix.elements,ri=we[14]/(we[10]-1),K=we[14]/(we[10]+1),ee=(we[9]+1)/we[5],L=(we[9]-1)/we[5],C=(we[8]-1)/we[0],B=(Be[8]+1)/Be[0],le=ri*C,te=ri*B,ce=Re/(-C+B),ze=ce*-C;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ze),G.translateZ(ce),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),we[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ne=ri+ce,I=K+ce,w=le-ze,J=te+(Re-ze),P=ee*K/I*Ne,ie=L*K/I*Ne;G.projectionMatrix.makePerspective(w,J,P,ie,Ne,I),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Ze(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(o===null)return;let $=G.near,de=G.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(de=f.depthFar)),b.near=v.near=j.near=$,b.far=v.far=j.far=de,(W!==b.near||X!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),W=b.near,X=b.far),b.layers.mask=G.layers.mask|6,j.layers.mask=b.layers.mask&3,v.layers.mask=b.layers.mask&5;let Re=G.parent,we=b.cameras;Ze(b,Re);for(let Be=0;Be<we.length;Be++)Ze(we[Be],Re);we.length===2?se(b,j,v):b.projectionMatrix.copy(j.projectionMatrix),Ye(G,b,Re)};function Ye(G,$,de){de===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=tm*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(l===null&&k===null))return a},this.setFoveation=function(G){a=G,l!==null&&(l.fixedFoveation=G),k!==null&&k.fixedFoveation!==void 0&&(k.fixedFoveation=G)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(b)},this.getCameraTexture=function(G){return d[G]};let Je=null;function Le(G,$){if(c=$.getViewerPose(u||r),p=$,c!==null){let de=c.views;k!==null&&(e.setRenderTargetFramebuffer(y,k.framebuffer),e.setRenderTarget(y));let Re=!1;de.length!==b.cameras.length&&(b.cameras.length=0,Re=!0);for(let K=0;K<de.length;K++){let ee=de[K],L=null;if(k!==null)L=k.getViewport(ee);else{let B=h.getViewSubImage(l,ee);L=B.viewport,K===0&&(e.setRenderTargetTextures(y,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(y))}let C=Y[K];C===void 0&&(C=new Ei,C.layers.enable(K),C.viewport=new xi,Y[K]=C),C.matrix.fromArray(ee.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(ee.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(L.x,L.y,L.width,L.height),K===0&&(b.matrix.copy(C.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Re===!0&&b.cameras.push(C)}let we=o.enabledFeatures;if(we&&we.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&x){h=t.getBinding();let K=h.getDepthInformation(de[0]);K&&K.isValid&&K.texture&&f.init(K,o.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),h=t.getBinding();for(let K=0;K<de.length;K++){let ee=de[K].camera;if(ee){let L=d[ee];L||(L=new Qs,d[ee]=L);let C=h.getCameraImage(ee);L.sourceTexture=C}}}}for(let de=0;de<q.length;de++){let Re=R[de],we=q[de];Re!==null&&we!==void 0&&we.update(Re,$,u||r)}Je&&Je(G,$),$.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:$}),p=null}let Ge=new Il;Ge.setAnimationLoop(Le),this.setAnimationLoop=function(G){Je=G},this.dispose=function(){}}},no=new nt,sZ=new ni;function rZ(n,e){function i(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function t(f,d){d.color.getRGB(f.fogColor.value,Hu(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function o(f,d,g,Z,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(f,d):d.isMeshToonMaterial?(s(f,d),h(f,d)):d.isMeshPhongMaterial?(s(f,d),c(f,d)):d.isMeshStandardMaterial?(s(f,d),l(f,d),d.isMeshPhysicalMaterial&&k(f,d,y)):d.isMeshMatcapMaterial?(s(f,d),p(f,d)):d.isMeshDepthMaterial?s(f,d):d.isMeshDistanceMaterial?(s(f,d),x(f,d)):d.isMeshNormalMaterial?s(f,d):d.isLineBasicMaterial?(r(f,d),d.isLineDashedMaterial&&m(f,d)):d.isPointsMaterial?a(f,d,g,Z):d.isSpriteMaterial?u(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,i(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,i(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,i(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Oi&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,i(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Oi&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,i(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,i(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,i(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let g=e.get(d),Z=g.envMap,y=g.envMapRotation;Z&&(f.envMap.value=Z,no.copy(y),no.x*=-1,no.y*=-1,no.z*=-1,Z.isCubeTexture&&Z.isRenderTargetTexture===!1&&(no.y*=-1,no.z*=-1),f.envMapRotation.value.setFromMatrix4(sZ.makeRotationFromEuler(no)),f.flipEnvMap.value=Z.isCubeTexture&&Z.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,i(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,i(d.aoMap,f.aoMapTransform))}function r(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,i(d.map,f.mapTransform))}function m(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function a(f,d,g,Z){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*g,f.scale.value=Z*.5,d.map&&(f.map.value=d.map,i(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,i(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,i(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,i(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function h(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function l(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,i(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,i(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function k(f,d,g){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,i(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,i(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,i(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,i(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,i(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Oi&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,i(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,i(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=g.texture,f.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,i(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,i(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,i(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,i(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,i(d.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,d){d.matcap&&(f.matcap.value=d.matcap)}function x(f,d){let g=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(g.matrixWorld),f.nearDistance.value=g.shadow.camera.near,f.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:o}}function mZ(n,e,i,t){let o={},s={},r=[],m=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(g,Z){let y=Z.program;t.uniformBlockBinding(g,y)}function u(g,Z){let y=o[g.id];y===void 0&&(p(g),y=c(g),o[g.id]=y,g.addEventListener("dispose",f));let q=Z.program;t.updateUBOMapping(g,q);let R=e.render.frame;s[g.id]!==R&&(l(g),s[g.id]=R)}function c(g){let Z=h();g.__bindingPointIndex=Z;let y=n.createBuffer(),q=g.__size,R=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,q,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,Z,y),y}function h(){for(let g=0;g<m;g++)if(r.indexOf(g)===-1)return r.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(g){let Z=o[g.id],y=g.uniforms,q=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,Z);for(let R=0,_=y.length;R<_;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let j=0,v=M.length;j<v;j++){let Y=M[j];if(k(Y,R,j,q)===!0){let b=Y.__offset,W=Array.isArray(Y.value)?Y.value:[Y.value],X=0;for(let O=0;O<W.length;O++){let N=W[O],A=x(N);typeof N=="number"||typeof N=="boolean"?(Y.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,b+X,Y.__data)):N.isMatrix3?(Y.__data[0]=N.elements[0],Y.__data[1]=N.elements[1],Y.__data[2]=N.elements[2],Y.__data[3]=0,Y.__data[4]=N.elements[3],Y.__data[5]=N.elements[4],Y.__data[6]=N.elements[5],Y.__data[7]=0,Y.__data[8]=N.elements[6],Y.__data[9]=N.elements[7],Y.__data[10]=N.elements[8],Y.__data[11]=0):(N.toArray(Y.__data,X),X+=A.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,Y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function k(g,Z,y,q){let R=g.value,_=Z+"_"+y;if(q[_]===void 0)return typeof R=="number"||typeof R=="boolean"?q[_]=R:q[_]=R.clone(),!0;{let M=q[_];if(typeof R=="number"||typeof R=="boolean"){if(M!==R)return q[_]=R,!0}else if(M.equals(R)===!1)return M.copy(R),!0}return!1}function p(g){let Z=g.uniforms,y=0,q=16;for(let _=0,M=Z.length;_<M;_++){let j=Array.isArray(Z[_])?Z[_]:[Z[_]];for(let v=0,Y=j.length;v<Y;v++){let b=j[v],W=Array.isArray(b.value)?b.value:[b.value];for(let X=0,O=W.length;X<O;X++){let N=W[X],A=x(N),F=y%q,me=F%A.boundary,se=F+me;y+=me,se!==0&&q-se<A.storage&&(y+=q-se),b.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=y,y+=A.storage}}}let R=y%q;return R>0&&(y+=q-R),g.__size=y,g.__cache={},this}function x(g){let Z={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(Z.boundary=4,Z.storage=4):g.isVector2?(Z.boundary=8,Z.storage=8):g.isVector3||g.isColor?(Z.boundary=16,Z.storage=12):g.isVector4?(Z.boundary=16,Z.storage=16):g.isMatrix3?(Z.boundary=48,Z.storage=48):g.isMatrix4?(Z.boundary=64,Z.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),Z}function f(g){let Z=g.target;Z.removeEventListener("dispose",f);let y=r.indexOf(Z.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(o[Z.id]),delete o[Z.id],delete s[Z.id]}function d(){for(let g in o)n.deleteBuffer(o[g]);r=[],o={},s={}}return{bind:a,update:u,dispose:d}}var Va=class{constructor(e={}){let{canvas:i=Ch(),context:t=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:m=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:l=!1}=e;this.isWebGLRenderer=!0;let k;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");k=t.getContextAttributes().alpha}else k=r;let p=new Uint32Array(4),x=new Int32Array(4),f=null,d=null,g=[],Z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,q=!1;this._outputColorSpace=Li;let R=0,_=0,M=null,j=-1,v=null,Y=new xi,b=new xi,W=null,X=new ge(0),O=0,N=i.width,A=i.height,F=1,me=null,se=null,Ze=new xi(0,0,N,A),Ye=new xi(0,0,N,A),Je=!1,Le=new Qo,Ge=!1,G=!1,$=new ni,de=new U,Re=new xi,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function ri(){return M===null?F:1}let K=t;function ee(V,S){return i.getContext(V,S)}try{let V={alpha:!0,depth:o,stencil:s,antialias:m,premultipliedAlpha:a,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${"180"}`),i.addEventListener("webglcontextlost",ke,!1),i.addEventListener("webglcontextrestored",ve,!1),i.addEventListener("webglcontextcreationerror",oe,!1),K===null){let S="webgl2";if(K=ee(S,V),K===null)throw ee(S)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let L,C,B,le,te,ce,ze,Ne,I,w,J,P,ie,H,_e,he,qe,Me,ne,ye,Se,Ke,pe,Pe;function T(){L=new Rx(K),L.init(),Ke=new tZ(K,L),C=new yx(K,L,e,Ke),B=new eZ(K,L),C.reversedDepthBuffer&&l&&B.buffers.depth.setReversed(!0),le=new Ix(K),te=new Jy,ce=new iZ(K,L,B,te,C,Ke,le),ze=new gx(y),Ne=new Vx(y),I=new bd(K),pe=new px(K,I),w=new qx(K,I,le,pe),J=new Yx(K,w,I,le),ne=new _x(K,C,ce),he=new Zx(te),P=new Oy(y,ze,Ne,L,C,pe,he),ie=new rZ(y,te),H=new Qy,_e=new Cy(L),Me=new fx(y,ze,Ne,B,J,k,a),qe=new Dy(y,J,C),Pe=new mZ(K,le,C,B),ye=new xx(K,L,le),Se=new Mx(K,L,le),le.programs=P.programs,y.capabilities=C,y.extensions=L,y.properties=te,y.renderLists=H,y.shadowMap=qe,y.state=B,y.info=le}T();let ae=new cc(y,K);this.xr=ae,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let V=L.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=L.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(V){V!==void 0&&(F=V,this.setSize(N,A,!1))},this.getSize=function(V){return V.set(N,A)},this.setSize=function(V,S,Q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=V,A=S,i.width=Math.floor(V*F),i.height=Math.floor(S*F),Q===!0&&(i.style.width=V+"px",i.style.height=S+"px"),this.setViewport(0,0,V,S)},this.getDrawingBufferSize=function(V){return V.set(N*F,A*F).floor()},this.setDrawingBufferSize=function(V,S,Q){N=V,A=S,F=Q,i.width=Math.floor(V*Q),i.height=Math.floor(S*Q),this.setViewport(0,0,V,S)},this.getCurrentViewport=function(V){return V.copy(Y)},this.getViewport=function(V){return V.copy(Ze)},this.setViewport=function(V,S,Q,E){V.isVector4?Ze.set(V.x,V.y,V.z,V.w):Ze.set(V,S,Q,E),B.viewport(Y.copy(Ze).multiplyScalar(F).round())},this.getScissor=function(V){return V.copy(Ye)},this.setScissor=function(V,S,Q,E){V.isVector4?Ye.set(V.x,V.y,V.z,V.w):Ye.set(V,S,Q,E),B.scissor(b.copy(Ye).multiplyScalar(F).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(V){B.setScissorTest(Je=V)},this.setOpaqueSort=function(V){me=V},this.setTransparentSort=function(V){se=V},this.getClearColor=function(V){return V.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(V=!0,S=!0,Q=!0){let E=0;if(V){let z=!1;if(M!==null){let re=M.texture.format;z=re===Pm||re===Em||re===Qm}if(z){let re=M.texture.type,xe=re===_t||re===Tn||re===Ao||re===Lo||re===Om||re===Jm,Ve=Me.getClearColor(),je=Me.getClearAlpha(),Xe=Ve.r,Oe=Ve.g,Ue=Ve.b;xe?(p[0]=Xe,p[1]=Oe,p[2]=Ue,p[3]=je,K.clearBufferuiv(K.COLOR,0,p)):(x[0]=Xe,x[1]=Oe,x[2]=Ue,x[3]=je,K.clearBufferiv(K.COLOR,0,x))}else E|=K.COLOR_BUFFER_BIT}S&&(E|=K.DEPTH_BUFFER_BIT),Q&&(E|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(E)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",ke,!1),i.removeEventListener("webglcontextrestored",ve,!1),i.removeEventListener("webglcontextcreationerror",oe,!1),Me.dispose(),H.dispose(),_e.dispose(),te.dispose(),ze.dispose(),Ne.dispose(),J.dispose(),pe.dispose(),Pe.dispose(),P.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",bt),ae.removeEventListener("sessionend",Kc),Nn.stop()};function ke(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;let V=le.autoReset,S=qe.enabled,Q=qe.autoUpdate,E=qe.needsUpdate,z=qe.type;T(),le.autoReset=V,qe.enabled=S,qe.autoUpdate=Q,qe.needsUpdate=E,qe.type=z}function oe(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function D(V){let S=V.target;S.removeEventListener("dispose",D),Ie(S)}function Ie(V){Qe(V),te.remove(V)}function Qe(V){let S=te.get(V).programs;S!==void 0&&(S.forEach(function(Q){P.releaseProgram(Q)}),V.isShaderMaterial&&P.releaseShaderCache(V))}this.renderBufferDirect=function(V,S,Q,E,z,re){S===null&&(S=we);let xe=z.isMesh&&z.matrixWorld.determinant()<0,Ve=fk(V,S,Q,E,z);B.setMaterial(E,xe);let je=Q.index,Xe=1;if(E.wireframe===!0){if(je=w.getWireframeAttribute(Q),je===void 0)return;Xe=2}let Oe=Q.drawRange,Ue=Q.attributes.position,De=Oe.start*Xe,mi=(Oe.start+Oe.count)*Xe;re!==null&&(De=Math.max(De,re.start*Xe),mi=Math.min(mi,(re.start+re.count)*Xe)),je!==null?(De=Math.max(De,0),mi=Math.min(mi,je.count)):Ue!=null&&(De=Math.max(De,0),mi=Math.min(mi,Ue.count));let ji=mi-De;if(ji<0||ji===1/0)return;pe.setup(z,E,Ve,Q,je);let hi,ui=ye;if(je!==null&&(hi=I.get(je),ui=Se,ui.setIndex(hi)),z.isMesh)E.wireframe===!0?(B.setLineWidth(E.wireframeLinewidth*ri()),ui.setMode(K.LINES)):ui.setMode(K.TRIANGLES);else if(z.isLine){let be=E.linewidth;be===void 0&&(be=1),B.setLineWidth(be*ri()),z.isLineSegments?ui.setMode(K.LINES):z.isLineLoop?ui.setMode(K.LINE_LOOP):ui.setMode(K.LINE_STRIP)}else z.isPoints?ui.setMode(K.POINTS):z.isSprite&&ui.setMode(K.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)So("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ui.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))ui.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let be=z._multiDrawStarts,di=z._multiDrawCounts,ei=z._multiDrawCount,rt=je?I.get(je).bytesPerElement:1,ko=te.get(E).currentProgram.getUniforms();for(let mt=0;mt<ei;mt++)ko.setValue(K,"_gl_DrawID",mt),ui.render(be[mt]/rt,di[mt])}else if(z.isInstancedMesh)ui.renderInstances(De,ji,z.count);else if(Q.isInstancedBufferGeometry){let be=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,di=Math.min(Q.instanceCount,be);ui.renderInstances(De,ji,di)}else ui.render(De,ji)};function ci(V,S,Q){V.transparent===!0&&V.side===vi&&V.forceSinglePass===!1?(V.side=Oi,V.needsUpdate=!0,Vr(V,S,Q),V.side=an,V.needsUpdate=!0,Vr(V,S,Q),V.side=vi):Vr(V,S,Q)}this.compile=function(V,S,Q=null){Q===null&&(Q=V),d=_e.get(Q),d.init(S),Z.push(d),Q.traverseVisible(function(z){z.isLight&&z.layers.test(S.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),V!==Q&&V.traverseVisible(function(z){z.isLight&&z.layers.test(S.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let E=new Set;return V.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let re=z.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let Ve=re[xe];ci(Ve,Q,z),E.add(Ve)}else ci(re,Q,z),E.add(re)}),d=Z.pop(),E},this.compileAsync=function(V,S,Q=null){let E=this.compile(V,S,Q);return new Promise(z=>{function re(){if(E.forEach(function(xe){te.get(xe).currentProgram.isReady()&&E.delete(xe)}),E.size===0){z(V);return}setTimeout(re,10)}L.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ti=null;function At(V){ti&&ti(V)}function bt(){Nn.stop()}function Kc(){Nn.start()}let Nn=new Il;Nn.setAnimationLoop(At),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(V){ti=V,ae.setAnimationLoop(V),V===null?Nn.stop():Nn.start()},ae.addEventListener("sessionstart",bt),ae.addEventListener("sessionend",Kc),this.render=function(V,S){if(S!==void 0&&S.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(S),S=ae.getCamera()),V.isScene===!0&&V.onBeforeRender(y,V,S,M),d=_e.get(V,Z.length),d.init(S),Z.push(d),$.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),Le.setFromProjectionMatrix($,Rt,S.reversedDepth),G=this.localClippingEnabled,Ge=he.init(this.clippingPlanes,G),f=H.get(V,g.length),f.init(),g.push(f),ae.enabled===!0&&ae.isPresenting===!0){let re=y.xr.getDepthSensingMesh();re!==null&&Qa(re,S,-1/0,y.sortObjects)}Qa(V,S,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(me,se),Be=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Be&&Me.addToRenderList(f,V),this.info.render.frame++,Ge===!0&&he.beginShadows();let Q=d.state.shadowsArray;qe.render(Q,V,S),Ge===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let E=f.opaque,z=f.transmissive;if(d.setupLights(),S.isArrayCamera){let re=S.cameras;if(z.length>0)for(let xe=0,Ve=re.length;xe<Ve;xe++){let je=re[xe];bc(E,z,V,je)}Be&&Me.render(V);for(let xe=0,Ve=re.length;xe<Ve;xe++){let je=re[xe];Uc(f,V,je,je.viewport)}}else z.length>0&&bc(E,z,V,S),Be&&Me.render(V),Uc(f,V,S);M!==null&&_===0&&(ce.updateMultisampleRenderTarget(M),ce.updateRenderTargetMipmap(M)),V.isScene===!0&&V.onAfterRender(y,V,S),pe.resetDefaultState(),j=-1,v=null,Z.pop(),Z.length>0?(d=Z[Z.length-1],Ge===!0&&he.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,g.pop(),g.length>0?f=g[g.length-1]:f=null};function Qa(V,S,Q,E){if(V.visible===!1)return;if(V.layers.test(S.layers)){if(V.isGroup)Q=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(S);else if(V.isLight)d.pushLight(V),V.castShadow&&d.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||Le.intersectsSprite(V)){E&&Re.setFromMatrixPosition(V.matrixWorld).applyMatrix4($);let xe=J.update(V),Ve=V.material;Ve.visible&&f.push(V,xe,Ve,Q,Re.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||Le.intersectsObject(V))){let xe=J.update(V),Ve=V.material;if(E&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),Re.copy(V.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Re.copy(xe.boundingSphere.center)),Re.applyMatrix4(V.matrixWorld).applyMatrix4($)),Array.isArray(Ve)){let je=xe.groups;for(let Xe=0,Oe=je.length;Xe<Oe;Xe++){let Ue=je[Xe],De=Ve[Ue.materialIndex];De&&De.visible&&f.push(V,xe,De,Q,Re.z,Ue)}}else Ve.visible&&f.push(V,xe,Ve,Q,Re.z,null)}}let re=V.children;for(let xe=0,Ve=re.length;xe<Ve;xe++)Qa(re[xe],S,Q,E)}function Uc(V,S,Q,E){let z=V.opaque,re=V.transmissive,xe=V.transparent;d.setupLightsView(Q),Ge===!0&&he.setGlobalState(y.clippingPlanes,Q),E&&B.viewport(Y.copy(E)),z.length>0&&vr(z,S,Q),re.length>0&&vr(re,S,Q),xe.length>0&&vr(xe,S,Q),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function bc(V,S,Q,E){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[E.id]===void 0&&(d.state.transmissionRenderTarget[E.id]=new St(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?Yt:_t,minFilter:dn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let re=d.state.transmissionRenderTarget[E.id],xe=E.viewport||Y;re.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);let Ve=y.getRenderTarget(),je=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(re),y.getClearColor(X),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Be&&Me.render(Q);let Oe=y.toneMapping;y.toneMapping=kn;let Ue=E.viewport;if(E.viewport!==void 0&&(E.viewport=void 0),d.setupLightsView(E),Ge===!0&&he.setGlobalState(y.clippingPlanes,E),vr(V,Q,E),ce.updateMultisampleRenderTarget(re),ce.updateRenderTargetMipmap(re),L.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let mi=0,ji=S.length;mi<ji;mi++){let hi=S[mi],ui=hi.object,be=hi.geometry,di=hi.material,ei=hi.group;if(di.side===vi&&ui.layers.test(E.layers)){let rt=di.side;di.side=Oi,di.needsUpdate=!0,Tc(ui,Q,E,be,di,ei),di.side=rt,di.needsUpdate=!0,De=!0}}De===!0&&(ce.updateMultisampleRenderTarget(re),ce.updateRenderTargetMipmap(re))}y.setRenderTarget(Ve,je,Xe),y.setClearColor(X,O),Ue!==void 0&&(E.viewport=Ue),y.toneMapping=Oe}function vr(V,S,Q){let E=S.isScene===!0?S.overrideMaterial:null;for(let z=0,re=V.length;z<re;z++){let xe=V[z],Ve=xe.object,je=xe.geometry,Xe=xe.group,Oe=xe.material;Oe.allowOverride===!0&&E!==null&&(Oe=E),Ve.layers.test(Q.layers)&&Tc(Ve,S,Q,je,Oe,Xe)}}function Tc(V,S,Q,E,z,re){V.onBeforeRender(y,S,Q,E,z,re),V.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),z.onBeforeRender(y,S,Q,E,V,re),z.transparent===!0&&z.side===vi&&z.forceSinglePass===!1?(z.side=Oi,z.needsUpdate=!0,y.renderBufferDirect(Q,S,E,z,V,re),z.side=an,z.needsUpdate=!0,y.renderBufferDirect(Q,S,E,z,V,re),z.side=vi):y.renderBufferDirect(Q,S,E,z,V,re),V.onAfterRender(y,S,Q,E,z,re)}function Vr(V,S,Q){S.isScene!==!0&&(S=we);let E=te.get(V),z=d.state.lights,re=d.state.shadowsArray,xe=z.state.version,Ve=P.getParameters(V,z.state,re,S,Q),je=P.getProgramCacheKey(Ve),Xe=E.programs;E.environment=V.isMeshStandardMaterial?S.environment:null,E.fog=S.fog,E.envMap=(V.isMeshStandardMaterial?Ne:ze).get(V.envMap||E.environment),E.envMapRotation=E.environment!==null&&V.envMap===null?S.environmentRotation:V.envMapRotation,Xe===void 0&&(V.addEventListener("dispose",D),Xe=new Map,E.programs=Xe);let Oe=Xe.get(je);if(Oe!==void 0){if(E.currentProgram===Oe&&E.lightsStateVersion===xe)return Xc(V,Ve),Oe}else Ve.uniforms=P.getUniforms(V),V.onBeforeCompile(Ve,y),Oe=P.acquireProgram(Ve,je),Xe.set(je,Oe),E.uniforms=Ve.uniforms;let Ue=E.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Ue.clippingPlanes=he.uniform),Xc(V,Ve),E.needsLights=xk(V),E.lightsStateVersion=xe,E.needsLights&&(Ue.ambientLightColor.value=z.state.ambient,Ue.lightProbe.value=z.state.probe,Ue.directionalLights.value=z.state.directional,Ue.directionalLightShadows.value=z.state.directionalShadow,Ue.spotLights.value=z.state.spot,Ue.spotLightShadows.value=z.state.spotShadow,Ue.rectAreaLights.value=z.state.rectArea,Ue.ltc_1.value=z.state.rectAreaLTC1,Ue.ltc_2.value=z.state.rectAreaLTC2,Ue.pointLights.value=z.state.point,Ue.pointLightShadows.value=z.state.pointShadow,Ue.hemisphereLights.value=z.state.hemi,Ue.directionalShadowMap.value=z.state.directionalShadowMap,Ue.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ue.spotShadowMap.value=z.state.spotShadowMap,Ue.spotLightMatrix.value=z.state.spotLightMatrix,Ue.spotLightMap.value=z.state.spotLightMap,Ue.pointShadowMap.value=z.state.pointShadowMap,Ue.pointShadowMatrix.value=z.state.pointShadowMatrix),E.currentProgram=Oe,E.uniformsList=null,Oe}function Wc(V){if(V.uniformsList===null){let S=V.currentProgram.getUniforms();V.uniformsList=ts.seqWithValue(S.seq,V.uniforms)}return V.uniformsList}function Xc(V,S){let Q=te.get(V);Q.outputColorSpace=S.outputColorSpace,Q.batching=S.batching,Q.batchingColor=S.batchingColor,Q.instancing=S.instancing,Q.instancingColor=S.instancingColor,Q.instancingMorph=S.instancingMorph,Q.skinning=S.skinning,Q.morphTargets=S.morphTargets,Q.morphNormals=S.morphNormals,Q.morphColors=S.morphColors,Q.morphTargetsCount=S.morphTargetsCount,Q.numClippingPlanes=S.numClippingPlanes,Q.numIntersection=S.numClipIntersection,Q.vertexAlphas=S.vertexAlphas,Q.vertexTangents=S.vertexTangents,Q.toneMapping=S.toneMapping}function fk(V,S,Q,E,z){S.isScene!==!0&&(S=we),ce.resetTextureUnits();let re=S.fog,xe=E.isMeshStandardMaterial?S.environment:null,Ve=M===null?y.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:un,je=(E.isMeshStandardMaterial?Ne:ze).get(E.envMap||xe),Xe=E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Oe=!!Q.attributes.tangent&&(!!E.normalMap||E.anisotropy>0),Ue=!!Q.morphAttributes.position,De=!!Q.morphAttributes.normal,mi=!!Q.morphAttributes.color,ji=kn;E.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ji=y.toneMapping);let hi=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ui=hi!==void 0?hi.length:0,be=te.get(E),di=d.state.lights;if(Ge===!0&&(G===!0||V!==v)){let Ci=V===v&&E.id===j;he.setState(E,V,Ci)}let ei=!1;E.version===be.__version?(be.needsLights&&be.lightsStateVersion!==di.state.version||be.outputColorSpace!==Ve||z.isBatchedMesh&&be.batching===!1||!z.isBatchedMesh&&be.batching===!0||z.isBatchedMesh&&be.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&be.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&be.instancing===!1||!z.isInstancedMesh&&be.instancing===!0||z.isSkinnedMesh&&be.skinning===!1||!z.isSkinnedMesh&&be.skinning===!0||z.isInstancedMesh&&be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&be.instancingMorph===!1&&z.morphTexture!==null||be.envMap!==je||E.fog===!0&&be.fog!==re||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==he.numPlanes||be.numIntersection!==he.numIntersection)||be.vertexAlphas!==Xe||be.vertexTangents!==Oe||be.morphTargets!==Ue||be.morphNormals!==De||be.morphColors!==mi||be.toneMapping!==ji||be.morphTargetsCount!==ui)&&(ei=!0):(ei=!0,be.__version=E.version);let rt=be.currentProgram;ei===!0&&(rt=Vr(E,S,z));let ko=!1,mt=!1,fs=!1,fi=rt.getUniforms(),ft=be.uniforms;if(B.useProgram(rt.program)&&(ko=!0,mt=!0,fs=!0),E.id!==j&&(j=E.id,mt=!0),ko||v!==V){B.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),fi.setValue(K,"projectionMatrix",V.projectionMatrix),fi.setValue(K,"viewMatrix",V.matrixWorldInverse);let it=fi.map.cameraPosition;it!==void 0&&it.setValue(K,de.setFromMatrixPosition(V.matrixWorld)),C.logarithmicDepthBuffer&&fi.setValue(K,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(E.isMeshPhongMaterial||E.isMeshToonMaterial||E.isMeshLambertMaterial||E.isMeshBasicMaterial||E.isMeshStandardMaterial||E.isShaderMaterial)&&fi.setValue(K,"isOrthographic",V.isOrthographicCamera===!0),v!==V&&(v=V,mt=!0,fs=!0)}if(z.isSkinnedMesh){fi.setOptional(K,z,"bindMatrix"),fi.setOptional(K,z,"bindMatrixInverse");let Ci=z.skeleton;Ci&&(Ci.boneTexture===null&&Ci.computeBoneTexture(),fi.setValue(K,"boneTexture",Ci.boneTexture,ce))}z.isBatchedMesh&&(fi.setOptional(K,z,"batchingTexture"),fi.setValue(K,"batchingTexture",z._matricesTexture,ce),fi.setOptional(K,z,"batchingIdTexture"),fi.setValue(K,"batchingIdTexture",z._indirectTexture,ce),fi.setOptional(K,z,"batchingColorTexture"),z._colorsTexture!==null&&fi.setValue(K,"batchingColorTexture",z._colorsTexture,ce));let pt=Q.morphAttributes;if((pt.position!==void 0||pt.normal!==void 0||pt.color!==void 0)&&ne.update(z,Q,rt),(mt||be.receiveShadow!==z.receiveShadow)&&(be.receiveShadow=z.receiveShadow,fi.setValue(K,"receiveShadow",z.receiveShadow)),E.isMeshGouraudMaterial&&E.envMap!==null&&(ft.envMap.value=je,ft.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),E.isMeshStandardMaterial&&E.envMap===null&&S.environment!==null&&(ft.envMapIntensity.value=S.environmentIntensity),mt&&(fi.setValue(K,"toneMappingExposure",y.toneMappingExposure),be.needsLights&&pk(ft,fs),re&&E.fog===!0&&ie.refreshFogUniforms(ft,re),ie.refreshMaterialUniforms(ft,E,F,A,d.state.transmissionRenderTarget[V.id]),ts.upload(K,Wc(be),ft,ce)),E.isShaderMaterial&&E.uniformsNeedUpdate===!0&&(ts.upload(K,Wc(be),ft,ce),E.uniformsNeedUpdate=!1),E.isSpriteMaterial&&fi.setValue(K,"center",z.center),fi.setValue(K,"modelViewMatrix",z.modelViewMatrix),fi.setValue(K,"normalMatrix",z.normalMatrix),fi.setValue(K,"modelMatrix",z.matrixWorld),E.isShaderMaterial||E.isRawShaderMaterial){let Ci=E.uniformsGroups;for(let it=0,Ea=Ci.length;it<Ea;it++){let On=Ci[it];Pe.update(On,rt),Pe.bind(On,rt)}}return rt}function pk(V,S){V.ambientLightColor.needsUpdate=S,V.lightProbe.needsUpdate=S,V.directionalLights.needsUpdate=S,V.directionalLightShadows.needsUpdate=S,V.pointLights.needsUpdate=S,V.pointLightShadows.needsUpdate=S,V.spotLights.needsUpdate=S,V.spotLightShadows.needsUpdate=S,V.rectAreaLights.needsUpdate=S,V.hemisphereLights.needsUpdate=S}function xk(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(V,S,Q){let E=te.get(V);E.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,E.__autoAllocateDepthBuffer===!1&&(E.__useRenderToTexture=!1),te.get(V.texture).__webglTexture=S,te.get(V.depthTexture).__webglTexture=E.__autoAllocateDepthBuffer?void 0:Q,E.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,S){let Q=te.get(V);Q.__webglFramebuffer=S,Q.__useDefaultFramebuffer=S===void 0};let yk=K.createFramebuffer();this.setRenderTarget=function(V,S=0,Q=0){M=V,R=S,_=Q;let E=!0,z=null,re=!1,xe=!1;if(V){let je=te.get(V);if(je.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(K.FRAMEBUFFER,null),E=!1;else if(je.__webglFramebuffer===void 0)ce.setupRenderTarget(V);else if(je.__hasExternalTextures)ce.rebindTextures(V,te.get(V.texture).__webglTexture,te.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let Ue=V.depthTexture;if(je.__boundDepthTexture!==Ue){if(Ue!==null&&te.has(Ue)&&(V.width!==Ue.image.width||V.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(V)}}let Xe=V.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(xe=!0);let Oe=te.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(Oe[S])?z=Oe[S][Q]:z=Oe[S],re=!0):V.samples>0&&ce.useMultisampledRTT(V)===!1?z=te.get(V).__webglMultisampledFramebuffer:Array.isArray(Oe)?z=Oe[Q]:z=Oe,Y.copy(V.viewport),b.copy(V.scissor),W=V.scissorTest}else Y.copy(Ze).multiplyScalar(F).floor(),b.copy(Ye).multiplyScalar(F).floor(),W=Je;if(Q!==0&&(z=yk),B.bindFramebuffer(K.FRAMEBUFFER,z)&&E&&B.drawBuffers(V,z),B.viewport(Y),B.scissor(b),B.setScissorTest(W),re){let je=te.get(V.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+S,je.__webglTexture,Q)}else if(xe){let je=S;for(let Xe=0;Xe<V.textures.length;Xe++){let Oe=te.get(V.textures[Xe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Xe,Oe.__webglTexture,Q,je)}}else if(V!==null&&Q!==0){let je=te.get(V.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,je.__webglTexture,Q)}j=-1},this.readRenderTargetPixels=function(V,S,Q,E,z,re,xe,Ve=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=te.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&xe!==void 0&&(je=je[xe]),je){B.bindFramebuffer(K.FRAMEBUFFER,je);try{let Xe=V.textures[Ve],Oe=Xe.format,Ue=Xe.type;if(!C.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}S>=0&&S<=V.width-E&&Q>=0&&Q<=V.height-z&&(V.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ve),K.readPixels(S,Q,E,z,Ke.convert(Oe),Ke.convert(Ue),re))}finally{let Xe=M!==null?te.get(M).__webglFramebuffer:null;B.bindFramebuffer(K.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(V,S,Q,E,z,re,xe,Ve=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=te.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&xe!==void 0&&(je=je[xe]),je)if(S>=0&&S<=V.width-E&&Q>=0&&Q<=V.height-z){B.bindFramebuffer(K.FRAMEBUFFER,je);let Xe=V.textures[Ve],Oe=Xe.format,Ue=Xe.type;if(!C.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,De),K.bufferData(K.PIXEL_PACK_BUFFER,re.byteLength,K.STREAM_READ),V.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ve),K.readPixels(S,Q,E,z,Ke.convert(Oe),Ke.convert(Ue),0);let mi=M!==null?te.get(M).__webglFramebuffer:null;B.bindFramebuffer(K.FRAMEBUFFER,mi);let ji=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Ah(K,ji,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,De),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,re),K.deleteBuffer(De),K.deleteSync(ji),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,S=null,Q=0){let E=Math.pow(2,-Q),z=Math.floor(V.image.width*E),re=Math.floor(V.image.height*E),xe=S!==null?S.x:0,Ve=S!==null?S.y:0;ce.setTexture2D(V,0),K.copyTexSubImage2D(K.TEXTURE_2D,Q,0,0,xe,Ve,z,re),B.unbindTexture()};let Zk=K.createFramebuffer(),gk=K.createFramebuffer();this.copyTextureToTexture=function(V,S,Q=null,E=null,z=0,re=null){re===null&&(z!==0?(So("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=z,z=0):re=0);let xe,Ve,je,Xe,Oe,Ue,De,mi,ji,hi=V.isCompressedTexture?V.mipmaps[re]:V.image;if(Q!==null)xe=Q.max.x-Q.min.x,Ve=Q.max.y-Q.min.y,je=Q.isBox3?Q.max.z-Q.min.z:1,Xe=Q.min.x,Oe=Q.min.y,Ue=Q.isBox3?Q.min.z:0;else{let pt=Math.pow(2,-z);xe=Math.floor(hi.width*pt),Ve=Math.floor(hi.height*pt),V.isDataArrayTexture?je=hi.depth:V.isData3DTexture?je=Math.floor(hi.depth*pt):je=1,Xe=0,Oe=0,Ue=0}E!==null?(De=E.x,mi=E.y,ji=E.z):(De=0,mi=0,ji=0);let ui=Ke.convert(S.format),be=Ke.convert(S.type),di;S.isData3DTexture?(ce.setTexture3D(S,0),di=K.TEXTURE_3D):S.isDataArrayTexture||S.isCompressedArrayTexture?(ce.setTexture2DArray(S,0),di=K.TEXTURE_2D_ARRAY):(ce.setTexture2D(S,0),di=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,S.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,S.unpackAlignment);let ei=K.getParameter(K.UNPACK_ROW_LENGTH),rt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),ko=K.getParameter(K.UNPACK_SKIP_PIXELS),mt=K.getParameter(K.UNPACK_SKIP_ROWS),fs=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,hi.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,hi.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Xe),K.pixelStorei(K.UNPACK_SKIP_ROWS,Oe),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Ue);let fi=V.isDataArrayTexture||V.isData3DTexture,ft=S.isDataArrayTexture||S.isData3DTexture;if(V.isDepthTexture){let pt=te.get(V),Ci=te.get(S),it=te.get(pt.__renderTarget),Ea=te.get(Ci.__renderTarget);B.bindFramebuffer(K.READ_FRAMEBUFFER,it.__webglFramebuffer),B.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ea.__webglFramebuffer);for(let On=0;On<je;On++)fi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,te.get(V).__webglTexture,z,Ue+On),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,te.get(S).__webglTexture,re,ji+On)),K.blitFramebuffer(Xe,Oe,xe,Ve,De,mi,xe,Ve,K.DEPTH_BUFFER_BIT,K.NEAREST);B.bindFramebuffer(K.READ_FRAMEBUFFER,null),B.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(z!==0||V.isRenderTargetTexture||te.has(V)){let pt=te.get(V),Ci=te.get(S);B.bindFramebuffer(K.READ_FRAMEBUFFER,Zk),B.bindFramebuffer(K.DRAW_FRAMEBUFFER,gk);for(let it=0;it<je;it++)fi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pt.__webglTexture,z,Ue+it):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,pt.__webglTexture,z),ft?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ci.__webglTexture,re,ji+it):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ci.__webglTexture,re),z!==0?K.blitFramebuffer(Xe,Oe,xe,Ve,De,mi,xe,Ve,K.COLOR_BUFFER_BIT,K.NEAREST):ft?K.copyTexSubImage3D(di,re,De,mi,ji+it,Xe,Oe,xe,Ve):K.copyTexSubImage2D(di,re,De,mi,Xe,Oe,xe,Ve);B.bindFramebuffer(K.READ_FRAMEBUFFER,null),B.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ft?V.isDataTexture||V.isData3DTexture?K.texSubImage3D(di,re,De,mi,ji,xe,Ve,je,ui,be,hi.data):S.isCompressedArrayTexture?K.compressedTexSubImage3D(di,re,De,mi,ji,xe,Ve,je,ui,hi.data):K.texSubImage3D(di,re,De,mi,ji,xe,Ve,je,ui,be,hi):V.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,re,De,mi,xe,Ve,ui,be,hi.data):V.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,re,De,mi,hi.width,hi.height,ui,hi.data):K.texSubImage2D(K.TEXTURE_2D,re,De,mi,xe,Ve,ui,be,hi);K.pixelStorei(K.UNPACK_ROW_LENGTH,ei),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,rt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,ko),K.pixelStorei(K.UNPACK_SKIP_ROWS,mt),K.pixelStorei(K.UNPACK_SKIP_IMAGES,fs),re===0&&S.generateMipmaps&&K.generateMipmap(di),B.unbindTexture()},this.initRenderTarget=function(V){te.get(V).__webglFramebuffer===void 0&&ce.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?ce.setTextureCube(V,0):V.isData3DTexture?ce.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?ce.setTexture2DArray(V,0):ce.setTexture2D(V,0),B.unbindTexture()},this.resetState=function(){R=0,_=0,M=null,B.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let i=this.getContext();i.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),i.unpackColorSpace=$e._getUnpackColorSpace()}};var qa=class extends or{constructor(e){super(e),this.type=Yt}parse(e){let r=function(M,j){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(j||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(j||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(j||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(j||""))}},h=function(M,j,v){j=j||1024;let b=M.pos,W=-1,X=0,O="",N=String.fromCharCode.apply(null,new Uint16Array(M.subarray(b,b+128)));for(;0>(W=N.indexOf(`
`))&&X<j&&b<M.byteLength;)O+=N,X+=N.length,b+=128,N+=String.fromCharCode.apply(null,new Uint16Array(M.subarray(b,b+128)));return-1<W?(v!==!1&&(M.pos+=X+W+1),O+N.slice(0,W)):!1},l=function(M){let j=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,Y=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,b=/^\s*FORMAT=(\S+)\s*$/,W=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,X={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,N;for((M.pos>=M.byteLength||!(O=h(M)))&&r(1,"no header found"),(N=O.match(j))||r(3,"bad initial token"),X.valid|=1,X.programtype=N[1],X.string+=O+`
`;O=h(M),O!==!1;){if(X.string+=O+`
`,O.charAt(0)==="#"){X.comments+=O+`
`;continue}if((N=O.match(v))&&(X.gamma=parseFloat(N[1])),(N=O.match(Y))&&(X.exposure=parseFloat(N[1])),(N=O.match(b))&&(X.valid|=2,X.format=N[1]),(N=O.match(W))&&(X.valid|=4,X.height=parseInt(N[1],10),X.width=parseInt(N[2],10)),X.valid&2&&X.valid&4)break}return X.valid&2||r(3,"missing format specifier"),X.valid&4||r(3,"missing image size specifier"),X},k=function(M,j,v){let Y=j;if(Y<8||Y>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);Y!==(M[2]<<8|M[3])&&r(3,"wrong scanline width");let b=new Uint8Array(4*j*v);b.length||r(4,"unable to allocate buffer space");let W=0,X=0,O=4*Y,N=new Uint8Array(4),A=new Uint8Array(O),F=v;for(;F>0&&X<M.byteLength;){X+4>M.byteLength&&r(1),N[0]=M[X++],N[1]=M[X++],N[2]=M[X++],N[3]=M[X++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=Y)&&r(3,"bad rgbe scanline format");let me=0,se;for(;me<O&&X<M.byteLength;){se=M[X++];let Ye=se>128;if(Ye&&(se-=128),(se===0||me+se>O)&&r(3,"bad scanline data"),Ye){let Je=M[X++];for(let Le=0;Le<se;Le++)A[me++]=Je}else A.set(M.subarray(X,X+se),me),me+=se,X+=se}let Ze=Y;for(let Ye=0;Ye<Ze;Ye++){let Je=0;b[W]=A[Ye+Je],Je+=Y,b[W+1]=A[Ye+Je],Je+=Y,b[W+2]=A[Ye+Je],Je+=Y,b[W+3]=A[Ye+Je],W+=4}F--}return b},p=function(M,j,v,Y){let b=M[j+3],W=Math.pow(2,b-128)/255;v[Y+0]=M[j+0]*W,v[Y+1]=M[j+1]*W,v[Y+2]=M[j+2]*W,v[Y+3]=1},x=function(M,j,v,Y){let b=M[j+3],W=Math.pow(2,b-128)/255;v[Y+0]=Mn.toHalfFloat(Math.min(M[j+0]*W,65504)),v[Y+1]=Mn.toHalfFloat(Math.min(M[j+1]*W,65504)),v[Y+2]=Mn.toHalfFloat(Math.min(M[j+2]*W,65504)),v[Y+3]=Mn.toHalfFloat(1)},f=new Uint8Array(e);f.pos=0;let d=l(f),g=d.width,Z=d.height,y=k(f.subarray(f.pos),g,Z),q,R,_;switch(this.type){case Di:_=y.length/4;let M=new Float32Array(_*4);for(let v=0;v<_;v++)p(y,v*4,M,v*4);q=M,R=Di;break;case Yt:_=y.length/4;let j=new Uint16Array(_*4);for(let v=0;v<_;v++)x(y,v*4,j,v*4);q=j,R=Yt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:g,height:Z,data:q,header:d.string,gamma:d.gamma,exposure:d.exposure,type:R}}setDataType(e){return this.type=e,this}load(e,i,t,o){function s(r,m){switch(r.type){case Di:case Yt:r.colorSpace=un,r.minFilter=Mi,r.magFilter=Mi,r.generateMipmaps=!1,r.flipY=!0;break}i&&i(r,m)}return super.load(e,s,t,o)}};var ss=.008333333333333333,mo=-3.5,ao=["\u98CE\u94C3\u6D77\u5CAC","\u843D\u65E5\u5CE1\u6E7E","\u661F\u706F\u957F\u591C"],Ya=[38,48,56],$i=(n,e,i)=>Math.max(e,Math.min(n,i));var{hypot:Wn,abs:Ia,sin:Ma,cos:bl,PI:Hw}=Math;function aZ(n){let e=[],i=[],t=[],o=[];function s(g,Z,y,q=5,R=5,_="land",M={}){let j={i:e.length,x:g,z:-Z,y,w:q,l:R,type:_,bx:g,by:y,bz:-Z,drop:0,down:0,...M};return e.push(j),j}let r=(g,Z,y,q=4,R=4,_="land",M={})=>s(g,Z,y,q,R,_,{side:!0,...M});function m(g,Z,y=0,q=0,R=1){i.push({p:g,type:Z,x:y,z:q,y:R,taken:!1})}let a=(g,Z,y)=>m(g,"gem",Z,y,1.25),u=(g,Z=0,y=.85)=>t.push({p:g,z:Z,range:g.w*.33,freq:y,dead:!1}),c=g=>m(g,"ring",0,0,1.6),h=(g,Z)=>o.push({p:g,rate:Z,r:g.w*.44}),l=(g,Z,y)=>s(g,Z,y,7,7,"land",{check:!0}),k=(g,Z,y)=>s(g,Z,y,4.6,4.6,"spring"),p=(g,Z,y,q=2,R=1)=>s(g,Z,y,4.6,4.6,"raft",{amp:q,rate:R}),x=(g,Z,y)=>s(g,Z,y,4.1,4.1,"sink"),f=(g,Z,y)=>s(g,Z,y,10,9,"land",{goal:!0});s(0,0,0,11,12,"land",{start:!0}),n===0?(s(0,10,.3,6.5,6),a(s(2,18,1,6,6)),u(s(5,26,1.25,7,6)),m(r(10,19,2),"shield"),l(4,35,1.5),s(-1,42,1.9,5,5,"wood"),a(r(-8,43,3.3)),k(-3,50,2),s(-3,59,5.4,7,7),p(0,67,4.6,1.4,.95),u(l(3,76,3),-1.9),a(r(10,79,4.4,4.4,4.4,"wood")),s(4,85,3.5,5.5,5.5),s(0,93,4.2,5.5,6,"wood"),f(-2,103,4.6)):n===1?(p(0,10,0,2.7,.94),c(s(0,17,.25,5.5,5,"wood")),x(-3,24,.8),a(r(-9,24,2)),x(-4,31,1.3),l(-2,39,2),k(2,46,2),a(r(8,51,6,4.8,5,"wood")),u(s(1,56,5,7,7),0,1.25),p(-2,64,4.5,3.6,1.12),p(-4,71,4,-3.3,1.12),m(r(-11,71,5.2),"shield"),l(-3,80,3.6),c(x(1,88,3.1)),x(3,95,3.6),a(r(10,98,5.4)),h(s(3,103,4,7,7),1.5),p(0,112,4.4,2,.94),f(-4,121,5)):(h(s(0,11,.5,8,8),1.7),a(r(8,13,1.4)),x(2,20,1.1),p(0,28,1.2,3.3,1.22),u(s(-4,36,2,7,6),0,1.4),l(-3,45,2),k(1,52,2.4),c(s(1,62,6,6,6,"wood")),x(5,70,5.6),a(r(11.2,73,7,4,4,"wood")),p(4,78,5.2,2.7,1.3),h(s(1,86,4.8,7,7),-2),l(-4,94,4.2),m(r(-11,94,5.4),"shield"),x(-4,102,4),x(-1,109,4.5),h(s(3,117,4.8,8,8),2.2),p(5,126,5.3,3.1,1.3),a(r(11,132,6.2)),k(3,134,5.2),f(0,144,8.6));let d=e.filter(g=>!g.side);return d.forEach((g,Z)=>{if(g.start)for(let y=0;y<3;y++)m(g,"coin",0,-1.2-1.8*y,.95);else!g.goal&&!i.some(y=>y.p===g)&&(g.type==="spring"?m(g,"coin",0,0,3.1):g.check?(m(g,"coin",0,1.7),m(g,"coin",0,-1.7)):(m(g,"coin",0,1),m(g,"coin",0,-1)));if(Z>0&&!g.amp&&!d[Z-1].amp){let y=d[Z-1],q=y.type==="spring";m(g,"coin",(y.x-g.x)/2,(y.z-g.z)/2,Math.max(y.y-g.y,0)+(q?2.45:2.1))}}),{ground:e,items:i,foes:t,rotors:o,route:d,goal:d.at(-1),total:i.filter(g=>g.type==="coin").length}}function pr(n,e,i,t=.12){if(n.down>0)return!1;let o=Ia(e-n.x)/(n.w/2+t),s=Ia(i-n.z)/(n.l/2+t);return n.type==="land"?o**4+s**4<=1:o<=1&&s<=1}function _a(n,e){return{x:n.p.x+Ma(e*n.freq+n.p.i*1.75)*n.range,y:n.p.y,z:n.p.z+n.z}}function Xl(n=0,e=()=>{}){let i={...aZ(n),level:n,send:e,t:0,elapsed:0,coins:0,gems:0,hits:0,falls:0,defeated:0,done:!1,cp:null,p:null};return i.cp=i.ground[0],Ka(i,!0),i}function Ka(n,e=!1){let i=n.cp;n.p={x:i.x,y:i.y,z:i.z+(i.start?1.4:.6),vx:0,vy:0,vz:0,face:0,hp:3,ground:i,grace:.1,buffer:0,air:0,dash:0,cool:0,used:!1,dive:!1,inv:e?0:2,shield:!1,knock:0,dead:0,walk:0,spring:0},e||n.send("respawn")}function Tl(n,e,i){let t=n.p;if(t.inv>0||t.dead>0)return;if(t.shield){t.shield=!1,t.inv=1.2,n.send("shield");return}if(n.hits++,t.inv=1.8,t.hp--,n.send("hurt"),!t.hp){Sl(n);return}let o=4/(Wn(e,i)||1);t.vx=e*o,t.vz=i*o,t.vy=6.5,t.ground=null,t.knock=.2,t.dash=0}function Sl(n){n.p.dead=.68,n.falls++,n.send("fall")}function Wl(n,e,i){return n+$i(e-n,-i,i)}function zl(n,e){if(n.done)return;let i=ss,t=n.p;n.t+=i,n.elapsed+=i;for(let a of n.ground){let u=a.x;a.amp&&(a.x=a.bx+a.amp*Ma(n.t*a.rate),t.ground===a&&(t.x+=a.x-u)),a.drop>0&&(a.drop-=i)<=0?(a.down=2.6,n.send("crumble",a),t.ground===a&&(t.ground=null,t.grace=.12)):a.down>0&&(a.down-=i)}if(t.dead>0){(t.dead-=i)<=0&&Ka(n);return}for(let a of["inv","knock","grace","buffer","cool","dash","spring"])t[a]=Math.max(0,t[a]-i);let o=e.x||0,s=e.z||0,r=Wn(o,s);if(e.jump&&(t.buffer=.145),t.ground&&(t.grace=.105,t.air=0,t.used=!1),t.knock<=0){if(r>.05&&t.dash<=0&&(t.face=Math.atan2(-o,-s)),t.buffer>0&&!t.dive&&(t.grace>0||t.air===0)){let a=t.grace<=0;t.vy=a?10.4:11.2,a&&t.air++,t.ground=null,t.grace=t.buffer=t.dash=t.spring=0,n.send(a?"double":"jump")}if(e.dash&&!t.used&&t.cool<=0&&!t.dive&&(t.dash=.175,t.used=!0,t.cool=.5,t.vx=-Ma(t.face)*19,t.vz=-bl(t.face)*19,t.vy=Math.max(0,t.vy*.45),n.send("dash")),e.dive&&!t.ground&&!t.dive&&(t.dive=!0,t.dash=0,t.vy=-23,t.vx*=.12,t.vz*=.12,n.send("dive")),!t.dash){let a=t.dive?18:t.ground?58:39,u=(t.dive?1.2:8)/Math.max(1,r);t.vx=Wl(t.vx,o*u,a*i),t.vz=Wl(t.vz,s*u,a*i)}}t.x+=t.vx*i,t.z+=t.vz*i,t.ground&&!pr(t.ground,t.x,t.z)&&(t.ground=null);let m=t.y;if(t.ground)t.walk+=Wn(t.vx,t.vz)*i,t.walk>1.55&&(t.walk=0,n.send("step"));else{t.dash||(t.vy=Math.max(-29,t.vy-30*i)),t.y+=t.vy*i;let a=null;if(t.vy<=0)for(let u of n.ground)u.y<=m+.01&&u.y>=t.y-.001&&(!a||u.y>a.y)&&pr(u,t.x,t.z)&&(a=u);if(a){let u=t.dive;if(t.y=a.y,t.vy=0,t.ground=a,t.air=0,t.used=!1,t.dive=!1,t.grace=.1,a.type==="sink"&&a.drop<=0&&(a.drop=1.15,n.send("shake",a)),a.type==="spring"?(t.vy=19.5,t.spring=1.26,t.grace=0,t.buffer=0,t.ground=null,n.send("spring")):n.send("land",u),u)for(let c of n.foes){let h=_a(c,n.t);!c.dead&&Wn(h.x-t.x,h.z-t.z,h.y-t.y)<3&&(c.dead=!0,n.defeated++,n.send("stomp",h))}a.check&&a.z<n.cp.z&&(n.cp=a,t.hp=3,n.send("checkpoint",a))}else if(t.y<mo+.02){Sl(n);return}}for(let a of n.items){if(a.taken||a.p.down>0)continue;let u=a.p.x+a.x,c=a.p.y+a.y,h=a.p.z+a.z,l=a.type==="ring"?1.6:1.08;Wn(u-t.x,h-t.z,Math.max(0,Ia(c-t.y-.88)-.5))<l&&(a.taken=!0,a.type==="coin"&&(n.coins++,n.coins%10===0&&(t.hp=Math.min(3,t.hp+1))),a.type==="gem"&&n.gems++,a.type==="shield"&&(t.shield=!0),a.type==="ring"&&(t.air=0,t.used=!1,t.cool=0,t.shield=!0),n.send(a.type,{x:u,y:c,z:h}))}for(let a of n.foes){if(a.dead)continue;let u=_a(a,n.t),c=t.x-u.x,h=t.z-u.z;Wn(c,h)<.94&&t.y>u.y-.15&&t.y<u.y+.91&&(t.vy<0&&m>u.y+.43||t.dash||t.dive?(a.dead=!0,n.defeated++,n.send("stomp",u),t.dash||(t.ground=null,t.vy=10,t.air=0,t.used=!1,t.grace=0,t.dive=!1)):Tl(n,c,h))}for(let a of n.rotors){let u=t.x-a.p.x,c=t.z-a.p.z,h=n.t*a.rate;Wn(u,c)<a.r+.28&&Ia(u*Ma(h)+c*bl(h))<.46&&t.y-a.p.y<.87&&t.y>=a.p.y-.1&&Tl(n,u,c)}t.ground===n.goal&&Wn(t.x-n.goal.x,t.z-n.goal.z)<2.2&&(n.done=!0,n.send("finish"))}var Nl="./assets/kloofendal_48d_partly_cloudy_puresky_2k-BURY4FVP.hdr";var Ol="./assets/grass_ground_diff_1k-FKRVBEER.jpg";var Jl="./assets/grass_ground_nor_gl_1k-UXRGP6L4.jpg";var Fl="./assets/grass_path_2_diff_1k-JTPKTCWC.jpg";var Ql="./assets/rock_face_03_diff_1k-BPLPXDLM.jpg";var El="./assets/rock_face_03_nor_gl_1k-WJSM7JJW.jpg";var Pl="./assets/wood_planks_dirt_diff_1k-EE55U6HL.jpg";var Hl="./assets/wood_planks_dirt_nor_gl_1k-MVR4BJPN.jpg";function Xn(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}async function Bl(n){let e=new sr,i={};return await Promise.all(Object.entries({grass:Ol,grassN:Jl,path:Fl,stone:Ql,stoneN:El,timber:Pl,timberN:Hl,sky:Nl}).map(async([t,o])=>{if(t==="sky"){let s=await new qa().loadAsync(o);s.mapping=Co,s.wrapS=qn,i.sky=s;let r=new ns(n);i.env=r.fromEquirectangular(s).texture,r.dispose()}else{let s=await e.loadAsync(o);s.wrapS=s.wrapT=qn,s.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),t.endsWith("N")||(s.colorSpace=Li),i[t]=s}})),i}var xZ=[{fog:12509162,density:.0102,sun:16772818,power:3.96,hem:14151423,ground:11836290,amb:.93,env:.24,angle:.194,deep:550038,shoal:1235663,sky:10017021},{fog:16759438,density:.0128,sun:16755810,power:4.4,hem:16770287,ground:12810867,amb:.76,env:.18,angle:.137,deep:2376306,shoal:4827307,sky:16761234},{fog:4480402,density:.012,sun:11721983,power:2.2,hem:8236031,ground:7889811,amb:1.15,env:.2,angle:.18,deep:137019,shoal:494257,sky:4809906}];function yZ(n){let t=new Uint8Array(3145728);for(let s of n){let r=s.w/2,m=s.l/2,a=s.land?4:2,u=(s.x+96)*4,c=(s.z+208)*4;for(let h=Math.max(0,Math.floor(c-(m+11)*4));h<Math.min(1024,c+(m+11)*4);h++)for(let l=Math.max(0,Math.floor(u-(r+11)*4));l<Math.min(768,u+(r+11)*4);l++){let k=(l-u)*.25,p=(h-c)*.25,x=(l+h*768)*4,f=((Math.abs(k/r)**a+Math.abs(p/m)**a)**(1/a)-1)*Math.min(r,m);t[x]=Math.max(t[x],255*$i(1-f/11,0,1)),t[x+1]=Math.max(t[x+1],255*$i(1-f/2.6,0,1));let d=((Math.abs((k+1.1)/r)**a+Math.abs((p-1.6)/m)**a)**(1/a)-1)*Math.min(r,m);t[x+2]=Math.max(t[x+2],255*$i(1-d/2,0,1))}}let o=new In(t,768,1024);return o.magFilter=o.minFilter=Mi,o.needsUpdate=!0,o}var Gl=`
 varying vec3 pos;
 uniform float time;
 void main(){
 vec3 p=position;
 #ifdef WATER
 p.y+=sin(p.x*1.51+time*1.13+p.z*.45)*.058+sin(p.z*2.25+p.x*.48-time*1.62)*.047+sin(p.x*.45+p.z*.82+time*.61)*.11;
 #endif
 pos=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,ZZ=`
 uniform sampler2D clouds;
 uniform vec3 sun,sky,fogC;
 uniform float time,level;
 varying vec3 pos;
 float stars(vec2 p){
   vec2 n=floor(p);vec2 s=fract(p)-.5;
   float k=fract(sin(dot(n,vec2(12.9817,71.21)))*3787.45);
   return smoothstep(.985,1.,k)*exp(-dot(s,s)*55.);
 }
 void main(){
   vec3 d=normalize(pos-cameraPosition);
   vec2 st=vec2(atan(d.z,d.x)*.15915494+.51+time*.00017,.5+asin(max(d.y,0.))*.72);
   vec3 s=min(texture2D(clouds,st).rgb,vec3(2.));
   float Y=dot(s,vec3(.21,.72,.07));
   float a=clamp(dot(d,sun),0.,1.);
   s=mix(vec3(Y),s,1.55);
   s=max(s,vec3(.025,.09,.24)) * vec3(.94,1.48,2.24);
   if(level==1.){
     s=mix(vec3(.26,.18,.39),vec3(1.88,.81,.45),smoothstep(.22,.93,Y))*vec3(.8,.72,.8);
     s=mix(s,vec3(.055,.115,.42),smoothstep(.04,.75,d.y)*.81);
   }
   if(level==2.){
     s=mix(vec3(.018,.029,.12),vec3(.002,.005,.018),smoothstep(.0,.75,d.y))*(.55+Y*.85);
     s+=vec3(.6,.8,1.4)*stars(st*vec2(700.,350.))*smoothstep(.0,.12,d.y);
   }
   s=mix(fogC,s,smoothstep(-.01,.15,d.y));
   vec3 glow=level==1.?vec3(1.95,.73,.24):level==2.?vec3(.21,.37,.71):vec3(1.6,1.3,.83);
   s+=glow*(pow(a,14.)*.42+pow(a,160.)*.75+pow(a,1420.)*.72+6.*smoothstep(.99944,.99953,a));
   gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`,gZ=`
 uniform sampler2D waves,coast;
 uniform vec3 sun,deep,shoal,fogC,sky;
 uniform float time,level;
 varying vec3 pos;
 vec3 rip(vec2 q){return texture2D(waves,q*.00390625).rgb-.5;}
 void main(){
   vec3 v=normalize(cameraPosition-pos);
   float dist=length(cameraPosition-pos);
   vec2 p=pos.xz,t=vec2(time*1.06,time*.58);
   vec3 l=rip(p*1.36+t*.41);
   vec3 m=rip(p*3.93-t.yx+l.xy*1.17);
   vec3 h=rip(p*10.1+t*1.62+m.xy*1.31);
   vec3 b=rip(p*21.9-t*.74+h.xy);
   vec2 g=(l.xy*.72+m.xy*.51+h.xy*.36+b.xy*.21);
   vec3 n=normalize(vec3(g.x*.48,1.,g.y*.57));
   vec3 ref=reflect(-v,n);
   float f=.019+.76*pow(1.-max(dot(v,n),0.),4.);
   vec2 st=(p+vec2(96.,208.)+g*1.3)/vec2(192.,256.);
   vec3 k=texture2D(coast,st).rgb*step(.0,st.x)*step(.0,st.y)*step(st.x,1.)*step(st.y,1.);
   float sand=clamp(k.r*.92+l.z*.26+m.z*.17+.08,0.,1.);
   vec3 s=mix(deep,shoal,sand*sand)*(.86+l.y*.25+m.x*.19+h.y*.12);
   s+=shoal*pow(1.-abs(m.z*.6+h.z*.34+l.y*.32),23.)*.13*sand;
   s*=1.-.5*k.b;
   float sp=max(dot(ref,sun),0.);
   vec3 glint=level==1.?vec3(1.9,.81,.31):level==2.?vec3(.36,.59,1.):vec3(1.25,1.15,.92);
   s=mix(s,sky*(.57+.14*l.y+.3*ref.y),clamp(f,0.,1.));
   s+=glint*(pow(sp,12.)*.11+pow(sp,68.)*.31+pow(sp,450.)*3.3+pow(sp,1130.)*16.)*(1.-.94*k.b);
   float wake=k.g*.96+sin(k.g*15.+time*2.+m.x)*.1 + l.z*.25+m.z*.24+h.x*.22+b.x*.23;
   float foam=smoothstep(.67,.83,wake)+smoothstep(.39,.52,g.x)*.24;
   s=mix(s,level==2.?vec3(.18,.56,.83):vec3(1.24,1.44,1.42),min(.92,foam));
   s=mix(s,fogC,smoothstep(35.,165.,dist)*.95);
   gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;function Cl(n,e,i,t){let o=xZ[t],s=t===2;n.environment=e.env,n.environmentIntensity=o.env,n.fog=new Ss(o.fog,o.density);let r=new Bo(o.sun,o.power);r.castShadow=!0,Object.assign(r.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:97}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-32e-5,r.shadow.normalBias=.029;let m=new mr(o.hem,o.ground,o.amb);n.add(m,r,r.target);let a=Xn(100),u=new Uint8Array(256*256*4);for(let d=0;d<u.length;d++)u[d]=a()*256;let c=new In(u,256,256);c.magFilter=Mi,c.minFilter=Wu,c.generateMipmaps=!0,c.wrapS=c.wrapT=qn,c.needsUpdate=!0;let h=yZ(i),l=new U(t===1?-.48:.66,o.angle,-1).normalize(),k={time:{value:0},level:{value:t},waves:{value:c},clouds:{value:e.sky},sun:{value:l},coast:{value:h},deep:{value:new ge(o.deep)},shoal:{value:new ge(o.shoal)},sky:{value:new ge(o.sky)},fogC:{value:n.fog.color}},p=new yi(new Ft(320,40,25),new Wi({vertexShader:Gl,fragmentShader:ZZ,uniforms:k,side:Oi,depthWrite:!1}));p.renderOrder=-10,n.add(p);let x=new yi(new Mt(480,480,158,158).rotateX(-Math.PI/2),new Wi({vertexShader:Gl,fragmentShader:gZ,uniforms:k,defines:{WATER:1}}));x.position.set(0,mo,-70),n.add(x);let f=new Bo(s?8764415:16773329,s?.35:.24);return f.position.set(-5,5,8),n.add(f),{update(d,g,Z){k.time.value=Z,p.position.copy(d.position);let y=Math.round(g.x*2)/2,q=Math.round((g.z-6)*2)/2;r.position.set(y+(t===1?-25:26),t===1?18:25,q-21),r.target.position.set(y,1,q)},dispose(){h.dispose(),c.dispose(),r.shadow.dispose()}}}function Ll(n,e=!1){let i=n[0].index!==null,t=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),s={},r={},m=n[0].morphTargetsRelative,a=new ki,u=0;for(let c=0;c<n.length;++c){let h=n[c],l=0;if(i!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let k in h.attributes){if(!t.has(k))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+k+'" attribute exists among all geometries, or in none of them.'),null;s[k]===void 0&&(s[k]=[]),s[k].push(h.attributes[k]),l++}if(l!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(m!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let k in h.morphAttributes){if(!o.has(k))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[k]===void 0&&(r[k]=[]),r[k].push(h.morphAttributes[k])}if(e){let k;if(i)k=h.index.count;else if(h.attributes.position!==void 0)k=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;a.addGroup(u,k,c),u+=k}}if(i){let c=0,h=[];for(let l=0;l<n.length;++l){let k=n[l].index;for(let p=0;p<k.count;++p)h.push(k.getX(p)+c);c+=n[l].attributes.position.count}a.setIndex(h)}for(let c in s){let h=Al(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;a.setAttribute(c,h)}for(let c in r){let h=r[c][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[c]=[];for(let l=0;l<h;++l){let k=[];for(let x=0;x<r[c].length;++x)k.push(r[c][x][l]);let p=Al(k);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;a.morphAttributes[c].push(p)}}return a}function Al(n){let e,i,t,o=-1,s=0;for(let u=0;u<n.length;++u){let c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=c.normalized),t!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=c.gpuType),o!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*i}let r=new e(s),m=new Ni(r,i,t),a=0;for(let u=0;u<n.length;++u){let c=n[u];if(c.isInterleavedBufferAttribute){let h=a/i;for(let l=0,k=c.count;l<k;l++)for(let p=0;p<i;p++){let x=c.getComponent(l,p);m.setComponent(l+h,p,x)}}else r.set(c.array,a);a+=c.count*i}return o!==void 0&&(m.gpuType=o),m}var jZ=new U(0,1,0),Gi=Math.PI,Ji=2*Gi,{sin:Fe,cos:ii}=Math,rs=(n,e,i)=>new U(n,e,i);function Xi(n,e=0,i=0,t=0){let o=new yt;return o.position.set(e,i,t),n&&n.add(o),o}function Si(n,e,i,t=0,o=0,s=0){let r=new yi(e,i);return r.position.set(t,o,s),r.castShadow=!i.transparent&&!i.isMeshBasicMaterial,r.receiveShadow=!0,n.add(r),r}function Ui(n,e=.75,i=0){return new _i({color:n,roughness:e,metalness:i})}function Pt(n,e=1){return new ct({color:new ge(n).multiplyScalar(e)})}var Bi=(n,e,i,t,o,s,r=s,m=s,a=12)=>Si(n,new Ft(1,a,Math.ceil(a*.7)).scale(s,r,m),e,i,t,o),Vi=(n,e,i,t,o,s,r,m)=>Si(n,new qt(s,r,m),e,i,t,o),Zi=(n,e,i,t,o,s,r,m,a=18)=>Si(n,new Yn(s,r,m,a),e,i,t,o),ot=(n,e,i,t,o,s,r,m=32)=>Si(n,new An(s,r,7,m),e,i,t,o);function uo(n,e,i,t,o=.05,s=8,r=o){let m=rs(...i),a=rs(...t),u=a.clone().sub(m),c=a.add(m).multiplyScalar(.5),h=Zi(n,e,...c.toArray(),r,o,u.length(),s);return h.quaternion.setFromUnitVectors(jZ,u.normalize()),h}function kt(n,e=!0){let i=new Map;n.updateWorldMatrix(!0,!0);let t=n.matrixWorld.clone().invert();n.traverse(o=>{if(!o.isMesh)return;let s=o.geometry;s.index?s=s.toNonIndexed():s=s.clone(),s.applyMatrix4(new ni().multiplyMatrices(t,o.matrixWorld)),i.has(o.material)||i.set(o.material,[]),i.get(o.material).push(s),o.geometry.dispose()}),n.clear();for(let[o,s]of i){let r=Si(n,Ll(s),o);r.castShadow=e&&r.castShadow,s.forEach(m=>m.dispose())}return n}var Kt=class{constructor(){this.v=[],this.i=[],this.uv=[],this.c=[]}vert(e,i,t,o,s=0,r=0){return this.v.push(e,i,t),this.c.push(o.r,o.g,o.b),this.uv.push(s,r),this.v.length/3-1}quad(e,i,t,o){this.i.push(e,i,t,e,t,o)}build(e,i,t=!0){if(!this.i.length)return;let o=new ki;for(let[r,m,a]of[["position",this.v,3],["color",this.c,3],["uv",this.uv,2]])o.setAttribute(r,new Ae(m,a));o.setIndex(this.i),o.computeVertexNormals();let s=Si(e,o,i);return s.castShadow=t,s}};function Dl(){let n=document.createElement("canvas");n.width=n.height=96;let e=n.getContext("2d"),i=e.createRadialGradient(48,48,0,48,48,48);for(let[t,o]of[[0,1],[.12,.66],[.31,.26],[.62,.07],[1,0]])i.addColorStop(t,"rgba(255,255,255,"+o+")");return e.fillStyle=i,e.fillRect(0,0,96,96),new Js(n)}function ms(n,e,i,t,o,s,r,m=.75){let a=new Os(new Jo({map:e,color:s,opacity:m,transparent:!0,blending:It,depthWrite:!1}));return a.position.set(i,t,o),a.scale.setScalar(r),n.add(a),a}function $l(n,e,i,t,o,s,r,m,a){let u=Math.hypot(o,r)||.001,c=r*m/u,h=-o*m/u,l=n.vert(e,i,t,a.clone().multiplyScalar(.22)),k=a.clone().multiplyScalar(.79);n.vert(e+o*.49-c,i+s*.7,t+r*.49-h,k),n.vert(e+o*.51,i+s*.76+.02,t+r*.51,a),n.vert(e+o*.49+c,i+s*.7,t+r*.49+h,k),n.vert(e+o,i+s,t+r,a.clone().multiplyScalar(1.42)),n.i.push(l,l+1,l+2,l,l+2,l+3,l+1,l+4,l+2,l+2,l+4,l+3)}function ek(n,e){let i=Xn(1497),t=new Kt,o=new Kt,s=new _i({vertexColors:!0,roughness:.92,side:vi}),r=new ge,m=new ge;for(let a of e){if(!a.land&&!a.tower&&(a.y<-.4||Math.abs(a.x)>36))continue;let u=a.land?a.w*8:a.w*3;for(let c=0;c<u;c++){let h=Ji*i(),l=a.land?.5:.84,k=Math.sign(ii(h))*Math.abs(ii(h))**l,p=Math.sign(Fe(h))*Math.abs(Fe(h))**l,x=a.land?.915+.086*i():.77+i()*.14,f=a.x+k*a.w*.5*x,d=a.z+p*a.l*.5*x;if(a.land&&Math.abs(f-a.x)<1.85)continue;let g=(a.land?.35:.69)*(.57+i()*.98);r.setHSL(.18+i()*.106,.56+i()*.25,.13+i()*.2);for(let y=0;y<11;y++){let q=i()*Ji,R=g*(.23+i()*.75);$l(t,f,a.y-.074,d,R*ii(q),g*(.31+i()*.93),R*Fe(q),g*(.08+i()*.12),r)}if(!a.land||i()>.52)continue;let Z=i()*1.5+.22;for(let y=0;y<Z;y+=.074){let q=(1-y/Z)*.22+.076,R=a.x+k*a.w*.535+Fe(y*6)*.05,_=a.z+p*a.l*.535+ii(y*6)*.063,M=i()*Ji,j=r.clone().multiplyScalar(.38+i()*.98);$l(t,R,a.y-y,_,q*ii(M),-(.14+i()*.12),q*Fe(M),q*.5,j)}}if(a.land)for(let c=0;c<a.w*a.l*1.4;c++){let h=(i()-.5)*.962,l=(i()-.5)*.962;if((h*2)**4+(l*2)**4>.91)continue;let k=a.x+a.w*h,p=a.z+l*a.l,x=a.y,f=(Math.abs(h)*a.w>1.4?.19:.073)*(.24+i());m.setHSL(.1+i()*.07,.09+i()*.16,.28+i()*.37);let d=o.vert(k,x+f*.56,p,m);for(let g=0;g<6;g++){let Z=Ji*g/6;o.vert(k+f*ii(Z)*(.66+i()*.65),x-.023,p+f*Fe(Z)*.76,m.clone().multiplyScalar(.29)),o.i.push(d,d+1+(g+1)%6,d+1+g)}}}t.build(n,s,!0),o.build(n,s,!1)}function ik(n,e){let i=new Kt,t=Xn(673);for(let[o,s,r,m]of e)if(!(Math.abs(o)>54))for(let a=0;a<21;a++){let u=t()*Ji,c=t()*2-1,h=Math.sqrt(1-c*c),l=o+m*h*ii(u),k=s+m*c*.71,p=r+m*h*Fe(u),x=new ge().setHSL(.19+t()*.12,.46+t()*.37,.16+t()*.1+.046*c),f=i.vert(l,k,p,x.clone().multiplyScalar(.67));i.vert(l+m*(t()-.5),k+.32*m,p+m*(t()-.5),x),i.vert(l+m*(t()-.5),k-.18*m,p+m*(t()-.5),x),i.i.push(f,f+1,f+2)}i.build(n,new Ln({side:vi,vertexColors:!0}),!1)}function wZ(n){let e=new _i({map:n.stone,normalMap:n.stoneN,normalScale:new ue(1.4,1.4),roughness:.91,vertexColors:!0}),i=new _i({map:n.grass,normalMap:n.grassN,vertexColors:!0,roughness:1});i.onBeforeCompile=r=>{r.uniforms.trail={value:n.path},r.fragmentShader=`uniform sampler2D trail;
`+r.fragmentShader.replace("#include <map_fragment>",`
      vec3 soil=texture2D(trail,vMapUv*1.48).rgb;
      vec3 turf=texture2D(map,vMapUv).rgb*vec3(.46,1.43,.34);
      float weight=smoothstep(.19,.87,vColor.r+(soil.r-.25)*.6+(turf.r-.2)*.65);
      diffuseColor.rgb*=mix(turf,soil*vec3(1.48,1.28,1.),weight)*vColor.g;
   `).replace("#include <color_fragment>","")};let t=new _i({side:vi,vertexColors:!0,roughness:1}),o=new Ln({side:vi,vertexColors:!0}),s={value:0};return o.onBeforeCompile=r=>{r.uniforms.clock=s,r.vertexShader=`uniform float clock;
`+r.vertexShader.replace("#include <begin_vertex>",`
    vec3 transformed=position;
    transformed.x+=uv.y*(.045+.042*sin(position.z*1.4+position.x*.43+clock*2.6));
   `)},{cliff:e,lawn:i,leaf:t,grass:o,time:s}}function vZ(n,e,i,t,o,s,r,m,a,u=9){let c=m()*.3-.15,h=m()*.3-.15,l=n.v.length/3;for(let k=0;k<4;k++){let p=[0,.23,.85,1][k],x=[.94,1,.85,.58][k];for(let f=0;f<=u;f++){let d=f/u*Ji,g=x*(.88+.22*m()),Z=e+o*(g*ii(d)+p*c),y=t+r*(g*Fe(d)+p*h),q=f*5*o/u,R=a.clone().multiplyScalar((.55+p*.55)*(.75+m()*.41));n.vert(Z,i+s*(p+(m()-.5)*.12),y,R,q/4,p*s/4);let _=l+k*(u+1)+f;k&&f&&n.quad(_-u-2,_-1,_,_-u-1),k===3&&f>1&&n.i.push(l+3*(u+1),_,_-1)}}}function VZ(n,e,i,t){let{x:o,y:s,z:r,w:m,l:a,land:u}=i,c=m/2,h=a/2,l=u?64:34,k=s-mo+.8,p=u?.5:.82,x=[],f=t()*5,d=new ge(11976393);for(let R=0;R<=l;R++){let _=R/l*Ji,M=u?1+.012*Fe(_*7+f)+.012*ii(_*13):1+.11*Fe(_*4+f)+.09*ii(_*7+f)+.08*t();x.push([Math.sign(ii(_))*Math.abs(ii(_))**p*c*M,Math.sign(Fe(_))*Math.abs(Fe(_))**p*h*M])}x[l]=x[0];let g=n.v.length/3,Z=[0,.18,.48,.78,1-.42/k,1-.15/k,1];for(let R=0;R<Z.length;R++){let _=Z[R];for(let M=0;M<=l;M++){let[j,v]=x[M],Y=[1.1,1.035,.97,1,1.04,1.022,.978][R]+(R===6?0:(t()-.48)*(R>3?.033:.14)),b=s+(_-1)*k+(R===6?-.044:(t()-.5)*(R>3?.14:.54)),W=d.clone().multiplyScalar((.75+t()*.54)*(R===6?.48:R===5?.69:b<mo+1?.48:1));R>=5&&W.multiply(new ge(.66,.95,.42));let X=n.vert(o+j*Y,b,r+v*Y,W,M/l*(c+h)*.85,b*.24);M&&R&&n.quad(X-l-2,X-1,X,X-l-1)}}let y=u?14:3;for(let R=0;R<=y;R++){let _=(R+.01)/(y+.01);for(let M=0;M<=l;M++){let[j,v]=x[M],Y=o+_*j,b=r+_*v,W=u?$i(1.27-Math.abs(j*_-.28*Fe(b*1.4))*.67+t()*.27-.18,0,1):0,X=u?1.08-.28*_+.18*t():.36+t()*.33,O=e.vert(Y,s+(t()-.5)*.04-(R===y?.05:0),b,new ge(W,X,1),Y/4,b/4);M&&R&&e.quad(O-l-2,O-l-1,O,O-1)}}let q=u?Math.round(m*2.7):18;for(let R=0;R<q;R++){let[_,M]=x[Math.floor(t()*l)],j=(u?.2:.38)+t()*.22,v=Math.min(c,h)*j,Y=u?k*(.22+t()*.66):k*(.26+t()*.73);vZ(n,o+_*.96,mo-.69,r+M*.96,v*.76,Y,v*.73,t,d,u?7:6)}}function RZ(n,e,i,t){let o=i.l*i.w,s=new ge,r=new ge,m=new ge;for(let a=0;a<o*23;a++){let u=t()-.5,c=t()-.5,h=i.x+u*i.w,l=i.z+c*i.l;if((2*u)**4+(2*c)**4>.953||Math.abs(u*i.w-.28*Fe(l*1.4))<1.26+t()*.39&&t()>.055||i.start&&Math.abs(u*i.w)<.76)continue;let k=.69+.28*Fe(h*3+l*.89)+.21*Fe(l*5.9),p=(.12+t()*.26)*k;s.setHSL(.182+t()*.065,.58,.078+t()*.04),r.setHSL(.155+t()*.09,.64,.29+t()*.24);for(let g=0;g<6;g++){let Z=Ji*t(),y=h+(t()-.5)*.28,q=l+(t()-.5)*.28,R=.01+t()*.016,_=R*ii(Z),M=R*Fe(Z),j=p*(.65+t()*.76),v=n.vert(y-_,-.032+i.y,q-M,s);n.vert(y+_,i.y-.032,q+M,s),n.vert(y+M*4,i.y+j,q-_*4,r,0,1),n.i.push(v,v+1,v+2)}if(t()>.166)continue;let x=i.y+p*1.26+.08,f=n.vert(h-.012,i.y,l,s);n.vert(h+.012,i.y,l,s),n.vert(h,x,l,r,0,1),n.i.push(f,f+1,f+2),m.set([16765222,16773577,16776175,16749334,16406577,13408508][Math.floor(t()*6)]).multiplyScalar(1.35);let d=.046+t()*.064;for(let g=0;g<5;g++){let Z=g*Ji/5,y=ii(Z)*d,q=Fe(Z)*d,R=e.vert(h,x,l,new ge(16755986));e.vert(h+y-q*.45,x+.018+t()*.025,l+q+y*.45,m),e.vert(h+y+q*.45,x+.028,l+q-y*.45,m),e.i.push(R,R+1,R+2)}}}function tk(n,e,i,t,o){let s=Xi(n,e.x,e.y,e.z),r=Ui(16773327),m=Ui(12267808),a=Ui(2373960,.39,.32),u=Pt(16768906,3);for(let[x,f]of[[r,.2],[m,.29]])x.map=i.stone,x.normalMap=i.stoneN,x.normalScale.set(.115,.115),x.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`
     vec3 grime=texture2D(map,vMapUv*vec2(3.,2.5)).rgb;
     diffuseColor.rgb*=mix(vec3(.76),grime*1.83,${f});
   `)},x.customProgramCacheKey=()=>String(f);let c=(x,f,d,g,Z,y=36)=>Zi(s,x,0,Z,0,d,g,f,y);c(a,.54,2.32,2.54,.21),c(r,11,1.38,2.1,5.85);for(let x of[4,8]){let f=2.105-(x-.35)*.065;c(m,1.9,f-.06,f+.073,x)}for(let x=0;x<8;x++){let f=x*Gi*.5,d=x*1.28+1.48,g=2.16-(d-.35)*.065,Z=Xi(s,g*Fe(f),d,g*ii(f));Z.rotation.y=f,Vi(Z,a,0,0,0,.56,.96,.17),Vi(Z,u,0,0,.09,.34,.75,.03)}c(a,.36,2.07,1.6,11.42),c(r,.21,2.14,2.14,11.7);for(let x of[12.23,12.69])ot(s,a,0,x,0,2.01,.04).rotation.x=Gi/2;for(let x=0;x<16;x++){let f=x/16*Ji;Zi(s,a,ii(f)*2,12.23,Fe(f)*2,.038,.041,.96)}c(m,.68,1.24,1.34,12.1),c(u,1.7,1.09,1.09,13.19);for(let x=0;x<10;x++){let f=x*Ji/10;Zi(s,a,ii(f)*1.12,13.2,Fe(f)*1.12,.06,.06,1.85)}c(a,.18,1.48,1.48,14.09),c(m,1.29,.27,1.66,14.81),c(a,1.26,.045,.075,15.82),Bi(s,m,0,16.48,0,.13);let h=Xi(s,-2.55,0,.37);Vi(h,r,0,1.42,0,3.8,2.84,4.6);for(let x of[-1,1])Vi(h,m,x*1.04,3.26,0,2.54,.24,5.2).rotation.z=-x*.43;let l=new Ho;l.moveTo(-2.02,0),l.lineTo(0,.98),l.lineTo(2.02,0),l.closePath(),Si(h,new ir(l,{depth:4.6,bevelEnabled:!1}),r,0,2.77,-2.3),Vi(h,a,-.44,1.04,2.33,.92,2.18,.1),Vi(h,a,.72,1.65,2.33,.95,1.05,.1),Vi(h,u,.72,1.65,2.39,.73,.85,.1),Vi(h,a,.72,1.65,2.48,.056,.86,.06),Vi(h,a,.72,1.65,2.48,.73,.04,.06),kt(s,!1),ms(s,i.glow,0,13.23,0,16760402,t?11:6);let k=Xi(s,0,13.2,0),p=new Wi({transparent:!0,uniforms:{power:{value:t===2?.15:t===1?.048:.017}},blending:It,depthWrite:!1,vertexShader:"varying float t;void main(){t=clamp((position.y+16.)/32.,0.,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float t;uniform float power;void main(){gl_FragColor=vec4(1.,.9,.68,power*pow(1.-t,1.65));}"});Zi(k,p,16,0,0,3.3,.52,32,32).rotation.z=-Gi/2,o.push(x=>k.rotation.y=x*.61)}function qZ(n,e,i){let t=[],o=[3560474,4545297,5928996,2180642].map(r=>Ui(r)),s=Ui(6767918);for(let r of e)if(!(!r.far||r.tower||r.w<7||r.y<0))for(let m=0;m<r.w*.39;m++){let a=r.x+(i()-.5)*r.w*.72,u=r.z+(i()-.5)*r.l*.64,c=.46+i()*1.35;uo(n,s,[a,r.y-.6,u],[a+.32,r.y+c*1.86,u],.145*c,6,.05);for(let h=0;h<8;h++){let l=(i()-.45)*c*1.2,k=(i()-.5)*c,p=o[Math.floor(i()*4)],x=Si(n,new Ps(c*(.28+i()*.48),0),p,a+l+.26,r.y+(1.54+i()*.68)*c,u+k);x.scale.y=.72,t.push([...x.position.toArray(),x.geometry.parameters.radius])}}kt(n,!1),ik(n,t)}function nk(n,e,i,t){let o=Xn(77+e.level*17),s=wZ(i),r=e.ground.filter(p=>p.type==="land").map(p=>({...p,land:!0}));function m(p,x,f,d,g,Z=!1){let y={x:p,z:-x,y:f,w:d,l:g,far:!0,tower:Z};return r.push(y),y}let a=m(e.level===1?-22:22,48,2.2,13,15,!0),u=m(e.goal.x+6,-e.goal.z+12,e.goal.y+.6,17,14,!0);for(let p of[-1,1]){for(let x=0;x<17;x++){let f=-24+x*13+o()*9,d=o()>.52,g=(d?23+o()*15:40+o()*23)*p;Math.hypot(g-a.x,f-48)<19&&(g+=p*19);let Z=d?1+o()*13:7+o()*26;p===1&&e.level!==1?Z*=.18:p===-1&&e.level===1?Z*=.13:Z*=.67,m(g,f,Z,d?8+o()*9:14+o()*24,11+o()*18)}for(let x=0;x<10;x++)m(p*(56+o()*33),x*25-36,(7+o()*27)*(p===(e.level===1?-1:1)?.27:1),17+o()*27,18+o()*22);for(let x=0;x<25;x++)m(p*(13+o()*19),o()*166,-3+o()*2.82,1+o()*6,1+o()*6)}for(let p=0;p<9;p++)m((o()-.5)*118,-e.goal.z+39+o()*43,o()*10+.3,11+o()*22,16+o()*26);let c=new Kt,h=new Kt,l=new Kt,k=new Kt;for(let p of r)VZ(c,h,p,o),p.land&&RZ(l,k,p,o);return c.build(n,s.cliff,!0),h.build(n,s.lawn,!0),l.build(n,s.grass,!1),k.build(n,s.leaf,!1),t.push(p=>s.time.value=p),tk(n,a,i,e.level,t),tk(n,u,i,e.level,t),qZ(Xi(n),r,o),ek(n,r),r}function MZ(n){return{wood:new _i({map:n.timber,normalMap:n.timberN,color:new ge(1.46,1.11,.81),roughness:.89}),post:Ui(8409651),rope:Ui(14071679),iron:Ui(2373960,.33,.65),cream:Ui(16773074),orange:Ui(16605972),red:Ui(11805216),gold:Ui(16757780,.27,.66),glass:Ui(2149871,.19,.28),cyan:Pt(5831423,2.25),hot:Pt(16735002,2),white:Pt(16773017,2.5),a:n}}function lc(n,e,i,t,o){for(let r of[-1,1]){let m=t+o*.5*r;Zi(n,e.post,i,.36,m,.088,.115,1.12,10);for(let a=0;a<4;a++)Zi(n,e.rope,i,.65+a*.042,m,.113,.113,.032,10);Zi(n,e.iron,i,.92,m,.107,.109,.055)}let s=[rs(i,.72,t-o/2),rs(i,.45,t),rs(i,.72,t+o/2)];Si(n,new tr(new Po(s),14,.038,6,!1),e.rope)}function IZ(n,e,i,t){let o=Xi(n,e.x,e.y,e.z),{w:s,l:r,type:m}=e,a=m==="sink",u=m==="raft",c=m==="spring",h=a?i.orange:u?i.cyan:i.iron,l=Vi(o,i.wood,0,-.15,0,s,.3,r);a&&(l.material=new _i({map:i.a.timber,color:16744519}));for(let k of[-1,1]){let p=k*(s*.5-.24);if(Vi(o,i.post,p,-.4,0,.26,.37,r+.19),Vi(o,h,p,.014,0,.12,.024,r),Vi(o,h,0,-.19,k*(r*.5+.01),s,.115,.045),!u&&!a){for(let x of[-1,1]){let f=x*(r*.5-.32);Zi(o,i.post,p,-(e.y+3.74)/2,f,.172,.203,e.y+4.18,9),Zi(o,i.rope,p,-.58,f,.191,.196,.18,9),uo(o,i.post,[p,-2.4,f],[p,-.27,-f],.105)}c||lc(o,i,p,0,r-.64)}else{Vi(o,i.iron,p,-.49,0,.57,.66,r*.93);for(let x of[-1,1])Vi(o,h,k*.48,.043,x*.66,.98,.05,.14).rotation.y=k*(a?.68:-.68)}}if(c){Zi(o,i.iron,0,.04,0,1.75,1.84,.1,40),Zi(o,i.orange,0,.135,0,1.49,1.54,.13,40),ot(o,i.white,0,.21,0,1.32,.045).rotation.x=Gi/2;for(let k of[-.44,.17])for(let p of[-1,1])Vi(o,i.cream,p*.32,.216,k,.86,.033,.2).rotation.y=-p*.51}if(kt(o),c){let k=ot(o,i.cyan,0,.23,0,1.72,.047);k.rotation.x=Gi/2,t.push(p=>{k.position.y=.27+.27*(1+Fe(p*4)),k.scale.setScalar(1.02-k.position.y*.31)})}(u||a)&&t.push(k=>{o.position.x=e.x+(e.drop>0?Fe(k*67)*.067:0),o.position.y=e.y-(e.down>0?Math.min(13,(2.6-e.down)**2*23):0),o.rotation.z=e.drop>0?Fe(k*39)*.034:e.down>0?Math.min(.89,2.6-e.down):0,o.visible=e.down<0||e.down>1.9||e.down===0})}function _Z(n,e,i,t,o){let s=e.x-e.w*.37,r=e.z+.28,m=Xi(n,s,e.y,r);Zi(m,i.iron,0,1.65,0,.044,.085,3.32),Zi(m,i.gold,0,.14,0,.21,.32,.28),Bi(m,i.white,0,3.36,0,.112),kt(m);let a=new _i({color:16730401,side:vi}),u=Si(m,new Mt(1.32,.8,12,2).translate(.66,0,0),a,0,2.81,0),c=u.geometry.attributes.position,h=ms(m,i.a.glow,0,3.36,0,16766574,1.23);t.push(l=>{let k=o.cp.i>=e.i;a.color.set(k?1563574:16731683),h.material.color.set(k?3538927:16764526);for(let p=0;p<c.count;p++)c.setZ(p,Fe(c.getX(p)*5.1-l*6.6)*c.getX(p)*.14);c.needsUpdate=!0})}function YZ(n,e,i,t){let o=Xi(n,e.x,e.y,e.z);Zi(o,i.iron,0,.028,0,2.09,2.24,.094,40);for(let m of[-1,1])Zi(o,i.gold,m*2.12,1.01,0,.203,.32,2.02),Bi(o,i.white,m*2.12,2.05,0,.25);ot(o,i.gold,0,2.06,0,2.17,.21,64),ot(o,i.white,0,2.06,.1,1.98,.061,64);for(let m=0;m<12;m++){let a=m*Ji/12;Vi(o,i.iron,2.19*Fe(a),2.06+2.19*ii(a),0,.25,.47,.51).rotation.z=-a,Bi(o,i.cyan,2.19*Fe(a),2.06+2.19*ii(a),.27,.106)}kt(o),ms(o,i.a.glow,0,2,0,16765020,6.8,.39);let s=Xi(o,0,2.06,0);for(let m=0;m<21;m++){let a=m*Ji/21;Bi(s,i.white,1.64*Fe(a),1.64*ii(a),0,.038,.083,.038,6)}kt(s),t.push(m=>s.rotation.z=m*.68);let r=new ct({color:16764003,blending:It,transparent:!0,opacity:.18,depthWrite:!1});Zi(o,r,0,20,0,.12,.61,34,12)}function KZ(n,e,i,t){let o=e.items.filter(h=>h.type==="coin"),s=Xi(),r=Ui(16764470,.26,.65);r.emissive.set(10440961);let m=Pt(16768853,1.26);Zi(s,r,0,0,0,.355,.355,.098,26).rotation.x=Gi/2;for(let h of[-1,1]){ot(s,m,0,0,h*.044,.307,.027,24);for(let l=0;l<4;l++){let k=new Jt(.238);k.scale(.29,l%2?.66:1,.14),Si(s,k,l%2?m:i.white,0,0,h*.054).rotation.z=l*Gi/4}Bi(s,r,0,0,h*.077,.061,.061,.027,7)}kt(s);let a=s.children.map(h=>{let l=new _n(h.geometry,h.material,o.length);return l.frustumCulled=!1,l.instanceMatrix.setUsage($o),n.add(l),l}),u=new wi,c=new _n(new Jt(.058),i.white,o.length);c.frustumCulled=!1,n.add(c),t.push(h=>{let l=0,k=0;for(let p of o){if(p.taken||p.p.down>0||Math.abs(e.p.z-p.p.z)>51)continue;let x=p.p.x+p.x,f=p.p.y+p.y+Fe(h*3+p.p.z+p.z)*.083,d=p.p.z+p.z;u.position.set(x,f,d),u.rotation.set(0,h*2.3+d*.19,.09),u.updateMatrix();for(let g of a)g.setMatrixAt(l,u.matrix);l++,Fe(h*4+d)>.48&&(u.position.set(x+ii(h*4+d)*.38,f+Fe(h*4+d)*.43,d+.14),u.updateMatrix(),c.setMatrixAt(k++,u.matrix))}for(let p of a)p.instanceMatrix.needsUpdate=!0,p.count=l;c.count=k,c.instanceMatrix.needsUpdate=!0});for(let h of e.items){if(h.type==="coin")continue;let l=Xi(n);if(h.type==="ring"){for(let k of[-1,1])ot(l,i.cyan,0,0,k*.131,1.59,.055);ot(l,i.iron,0,0,0,1.59,.128);for(let k=0;k<8;k++){let p=k*Ji/8;Vi(l,i.gold,1.57*Fe(p),1.57*ii(p),0,.17,.35,.38).rotation.z=-p}}else if(h.type==="gem"){let k=Ui(1114099,.15,.35);k.emissive.set(29828),k.flatShading=!0,Si(l,new Jt(.56).scale(.74,1.32,.74),k),ot(l,i.cyan,0,0,0,.58,.025).rotation.x=1.23;for(let p of[-1,1])Si(l,new Jt(.1),i.white,0,p*.86,0)}else{Bi(l,i.glass,0,0,0,.47);for(let k of[0,Gi/2])ot(l,i.cyan,0,0,0,.59,.051).rotation.y=k}kt(l),ms(l,i.a.glow,0,0,0,3932159,h.type==="ring"?5:2.75,.58),t.push(k=>{l.visible=!h.taken&&h.p.down<=0,l.position.set(h.p.x+h.x,h.p.y+h.y+.087*Fe(k*3),h.p.z+h.z),h.type==="ring"?l.rotation.z=k*.89:l.rotation.y=k*2.36})}}function UZ(n,e,i,t){let o=Xi(n),s=Ui(14692117,.35,.18);Bi(o,s,0,.38,0,.63,.35,.45),Bi(o,i.cream,0,.29,.13,.5,.21,.36);for(let r of[-1,1]){for(let m of[-1,0,1])uo(o,s,[r*.38,.3,m*.2],[r*.67,.36,m*.29],.08),uo(o,i.orange,[r*.67,.36,m*.29],[r*.81,.034,m*.33],.067,6,.022);uo(o,i.orange,[r*.36,.34,.23],[r*.65,.49,.5],.098),Bi(o,s,r*.66,.55,.55,.2,.22,.16),Bi(o,i.orange,r*.74,.72,.58,.11,.14,.12),Bi(o,i.cream,r*.216,.71,.21,.145,.18,.127),Bi(o,i.iron,r*.216,.716,.312,.076,.093,.056)}kt(o),t.push(r=>{o.visible=!e.dead;let m=_a(e,r);o.position.set(m.x,m.y+.036*Math.abs(Fe(r*14)),m.z),o.rotation.y=.36*ii(r*e.freq+e.p.i*1.75),o.rotation.z=Fe(r*13)*.054})}function bZ(n,e,i){let t=Xn(65);for(let o=0;o<23;o++){let s=Xi(n),r=12-t()*199,m=(t()-.5)*63,a=t()*10+8;Bi(s,e.cream,0,0,0,.087,.078,.28,8);let u=[];for(let c of[-1,1]){let h=Xi(s);u.push(h);let l=new ki;l.setAttribute("position",new Ae([0,0,0,c*.42,.121,-.12,c*.99,-.088,.14,c*.4,.089,.09,0,0,.17],3)),l.setIndex([0,1,3,1,2,3,0,3,4]),l.computeVertexNormals();let k=Ui(16777215);k.side=vi,Si(h,l,k)}i.push(c=>{let h=o+c*.19;s.position.set(m+15*Fe(h),a+Fe(h*3),r+13*ii(h)),s.rotation.y=h-Gi/2,s.rotation.z=.16,u[0].rotation.z=Fe(h*19)*.29,u[1].rotation.z=-u[0].rotation.z})}}function ok(n,e,i,t){let o=MZ(i);for(let s of e.ground)if(s.type!=="land"&&IZ(n,s,o,t),s.check&&_Z(n,s,o,t,e),s.goal&&YZ(n,s,o,t),s.start){let r=Xi(n,0,s.y,s.z);for(let m of[1,-1])lc(r,o,m*3.84,2.4,2.72),lc(r,o,m*3.84,-.32,2.72);kt(r)}KZ(n,e,o,t);for(let s of e.foes)UZ(n,s,o,t);for(let s of e.rotors){let r=Xi(n,s.p.x,s.p.y+.54,s.p.z);Zi(r,o.iron,0,-.17,0,.32,.42,.76),Zi(r,o.hot,0,.24,0,.23,.23,.093),Vi(r,o.hot,0,0,0,s.r*2,.167,.167);for(let m of[-1,1])for(let a=0;a<5;a++)Zi(r,o.red,s.r*m*(a+1)/5,0,0,.17,.17,.19).rotation.z=Gi/2;kt(r),t.push(m=>r.rotation.y=s.rate*m)}bZ(n,o,t)}var jt=Math.PI,yr=jt*2,{sin:Ii,cos:xn,sqrt:TZ,atan2:WZ,acos:XZ}=Math,pn=(n,e=0,i=1)=>Math.max(e,Math.min(n,i)),xr=(n,e,i)=>n+(e-n)*i,lo=16741144,as=14961160,Ht=16773589,Gt=1648179,Zr=923680,co=5466486,dc=11388363,Ua=14883606,ho=2809343;function gt(n,e,i=0,t=0,o=0){let s=new yt;return s.name=e,s.position.set(i,t,o),n.add(s),s}function SZ(n,e,i,t){let o=new qt(n,e,i,4,4,4),{position:s,normal:r}=o.attributes,m=new U,a=new U,u=new U,c=new U(n,e,i).multiplyScalar(.5).addScalar(-t),h=c.clone().negate();for(let l=0;l<s.count;l++)m.fromBufferAttribute(s,l),a.copy(m).clamp(h,c),u.subVectors(m,a).normalize(),m.copy(a).addScaledVector(u,t),s.setXYZ(l,m.x,m.y,m.z),r.setXYZ(l,u.x,u.y,u.z);return o}function kc(n,e,i,t=!1){let o=[],s=[],r=n+(t?0:1);for(let a=0;a<=e;a++)for(let u=0;u<r;u++){if(o.push(...i(u/n,a/e)),a===e||u===n)continue;let c=u+a*r,h=(u+1)%r+a*r;s.push(c,h,c+r,h,h+r,c+r)}let m=new ki;return m.setIndex(s),m.setAttribute("position",new Ae(o,3)),m.computeVertexNormals(),m}function zZ(n){return function(i,t){let o=new Map;function s(c,h,l,k,p,x="shell",f=null){o.has(x)||o.set(x,{p:[],n:[],c:[],idx:[]});let{p:d,n:g,c:Z,idx:y}=o.get(x),q=d.length/3;f&&c.applyMatrix4(new ni().makeRotationFromEuler(new nt(...f))),c.translate(l,k,p);let{position:R,normal:_}=c.attributes,M=new ge(h);for(let j=0;j<R.count;j++)d.push(R.getX(j),R.getY(j),R.getZ(j)),g.push(_.getX(j),_.getY(j),_.getZ(j)),Z.push(M.r,M.g,M.b);for(let j of c.index.array)y.push(q+j);c.dispose()}function r(c,h,l,k,p,x,f,d,g=16,Z){s(new Ft(1,g,Math.max(6,Math.round(g*.65))).scale(p,x,f),c,h,l,k,d,Z)}function m(c,h,l,k,p,x,f,d,g,Z){s(d?SZ(p,x,f,d):new qt(p,x,f),c,h,l,k,Z,g)}function a(c,h,l,k,p,x,f="y",d,g=20,Z=p){s(new Yn(p,Z,x,g),c,h,l,k,d,f==="z"?[jt/2,0,0]:f==="x"?[0,0,-jt/2]:null)}function u(c,h,l,k,p,x,f="z",d,g=24){s(new An(p,x,6,g),c,h,l,k,d,f==="x"?[0,jt/2,0]:f==="y"?[jt/2,0,0]:null)}t({put:s,oval:r,box:m,disk:a,ring:u});for(let[c,{p:h,n:l,c:k,idx:p}]of o){let x=new ki;x.setIndex(p),x.setAttribute("position",new Ae(h,3)),x.setAttribute("normal",new Ae(l,3)),x.setAttribute("color",new Ae(k,3));let f=new yi(x,n[c]);f.name=i.name+"/"+c,f.castShadow=c!=="light",f.receiveShadow=!0,i.add(f)}}}function NZ(n,e){let i=gt(n,"helmet",0,.325,0),t=gt(i,"eyes");return e(i,({put:o,oval:s,box:r,disk:m,ring:a})=>{s(lo,0,0,0,.463,.351,.389,"shell",40);for(let[h,l]of[[0,.172],[-.234,.019],[.234,.019]])o(kc(46,5,(k,p)=>{let x=-1.18+k*3.83,f=h+(p*2-1)*l;return[.465*Ii(f),.353*xn(f)*xn(x),.392*xn(f)*Ii(x)]}),Ht,0,0,0);let u=h=>Math.sign(h)*Math.pow(Math.abs(h),.58);function c(h,l,k,p,x){o(kc(48,12,(f,d)=>{let g=yr*f,Z=d<=.9167?(d*12+.001)/11:1,y=u(xn(g))*Z,q=u(Ii(g))*Z,R=-.439+(.157*y*y+.075*q*q)*h*h+l+(d===1?k:0);return[.432*y*h,.247*q*h,R]},!0),p,0,-.012,0,x)}c(1.02,.034,.256,as),c(.985,.016,.07,dc),c(.948,0,.061,Gt),c(.875,-.011,.035,730677,"glass");for(let h of[-1,1]){let l=k=>k*h;m(Gt,l(.444),-.015,0,.17,.08,"x"),m(Ht,l(.489),-.015,0,.148,.049,"x"),m(co,l(.514),-.015,0,.098,.018,"x"),m(Zr,l(.527),-.015,0,.071,.016,"x"),a(ho,l(.535),-.015,0,.054,.01,"x","light");for(let k=0;k<4;k++)m(co,l(.515),-.015+Ii(k*jt/2)*.122,xn(k*jt/2)*.122,.012,.009,"x","shell",6);for(let k=0;k<3;k++){let p=.31-k*.043;r(Zr,l(p),-.106,.389*TZ(.909-(p/.463)**2),.025,.088,.014,.006,[.34,h*p*2.2,0])}}r(Gt,0,-.127,.363,.251,.109,.039,.018,[.34,0,0]),r(ho,0,-.128,.382,.183,.038,.01,0,[.34,0,0],"light"),m(co,-.346,.202,.01,.04,.068),o(new Yn(.012,.017,.186,10),Gt,-.371,.309,.018,"shell",[.095,0,.255]),s(Ua,-.394,.399,.026,.047,.049,.047,"shell",12),s(16768416,-.394,.41,.026,.043,.043,.043,"light",12)}),e(t,({oval:o})=>{for(let s of[-1,1])o(ho,s*.143,-.006,-.426,.046,.089,.021,"light",16,[0,-.31*s,0]),o(14745599,s*.143,.017,-.437,.036,.061,.014,"light",14,[0,-.31*s,0])}),{head:i,retro:t}}function OZ(n,e){let i=gt(n,"impeller",0,.192,.348);return e(n,({oval:t,box:o,disk:s,ring:r})=>{t(Gt,0,.183,0,.259,.248,.213),t(Ht,0,.25,-.023,.291,.205,.224),s(as,0,.065,0,.231,.058),s(lo,0,.214,-.241,.094,.029,"z"),s(Zr,0,.214,-.264,.063,.024,"z"),s(ho,0,.214,-.279,.04,.018,"z","light"),o(co,0,.19,.192,.448,.391,.168,.068);for(let m of[-1,1]){s(lo,m*.215,.175,.205,.072,.292,"y","shell",14);for(let a of[-1,1])t(Ht,m*.215,.175+a*.148,.205,.071,.044,.071,"shell",12),s(Gt,m*.215,.175+a*.095,.205,.075,.026,"y","shell",14)}s(Ht,0,.192,.285,.219,.109,"z","shell",32),s(Zr,0,.192,.343,.19,.025,"z","shell",32),r(dc,0,.192,.34,.206,.013,"z","shell",32),r(ho,0,.192,.355,.161,.016,"z","light",32),s(8781823,0,.192,.372,.052,.034,"z","light"),r(1210759,0,.192,.366,.064,.012),t(12129810,0,.414,0,.328,.081,.268,"cloth",24),t(Ua,0,.451,0,.323,.08,.249,"cloth",24,[.072,.085,-.08]),t(Ua,-.224,.447,.192,.101,.085,.092,"cloth")}),e(i,({box:t})=>{for(let o=0;o<8;o++){let s=o*jt/4;t(5085347,.099*xn(s),.099*Ii(s),.013,.083,.032,.009,0,[0,0,s+.418])}}),i}function JZ(n,e,i,t){let o=gt(e,"arm"+i,i*.323,.314,0),s=gt(o,"wrist"+i,0,-.201,0),r=gt(n,"thigh"+i,i*.137,0,0),m=gt(r,"shin"+i,0,-.169,0),a=gt(m,"boot"+i,0,-.169,0);return t(o,({oval:u,disk:c})=>{u(lo,0,-.013,0,.117,.113,.115),c(Ht,0,-.129,0,.082,.123,"y","shell",14,.072),c(co,i*.102,-.015,0,.053,.016,"x","shell",12)}),t(s,({oval:u,disk:c})=>{u(Gt,0,0,0,.079,.078,.081,"shell",12),c(Ht,0,-.077,0,.086,.104,"y","shell",16,.099),c(as,0,-.123,0,.101,.049),u(Gt,0,-.196,-.01,.096,.103,.106),u(co,0,-.171,-.087,.052,.056,.056,"shell",10)}),t(r,({oval:u,disk:c})=>{u(Zr,0,0,0,.109,.102,.104,"shell",12),c(Ht,0,-.092,0,.094,.134,"y","shell",14,.079)}),t(m,({oval:u,disk:c})=>{u(Gt,0,0,0,.085,.079,.083,"shell",12),c(dc,i*.078,0,0,.047,.012,"x","shell",12),c(Ht,0,-.074,0,.08,.094,"y","shell",14,.097),c(as,0,-.125,0,.109,.076)}),t(a,({box:u})=>{u(Gt,0,-.078,-.039,.235,.056,.332,.024),u(lo,0,-.011,-.044,.228,.123,.319,.054),u(Ht,0,-.014,-.153,.22,.092,.119,.043),u(co,0,-.009,.102,.162,.057,.057,.022)}),{side:i,arm:o,wrist:s,thigh:r,knee:m,foot:a}}function FZ(n,e){let o=kc(16,6,(a,u)=>[a,u,0]),s=[],r=o.attributes.position;for(let a=0;a<=6;a++)for(let u=0;u<=16;u++){let c=new ge(u===14||u===13?16768905:a===0||a===6?13243664:Ua);s.push(c.r,c.g,c.b)}o.setAttribute("color",new Ae(s,3)),r.setUsage($o),o.attributes.normal.setUsage($o),o.boundingSphere=new Nt(new U(-.49,.33,.43),.73);let m=new yi(o,e);return m.position.set(-.224,.447,.192),m.name="signal flag",m.castShadow=m.receiveShadow=!0,n.add(m),(a,u,c,h)=>{m.rotation.x=h*.78;for(let l=0;l<=16;l++){let k=l/16,p=8*a-8.5*k,x=.76+.39*Ii(p*.6)+.38*Ii(p),f=-k*(.337+(1-u)*.05)-Ii(jt*k)*.049+k*.046*Ii(p*.64),d=k*(.064*Ii(p)-pn(c*.017,-.15,.14))-k*k*(.409-u*.452)+Ii(k*jt)*.067,g=k*(.337+u*.322);for(let Z=0;Z<=6;Z++){let y=(Z/6-.5)*(.148+.035*k),q=l===16?Math.abs(y)*.64:0;r.setXYZ(l+Z*17,f+y*Ii(x)-q*.49,d+y*xn(x)-q*(1-u),g+q*u-y*.14)}}r.needsUpdate=!0,o.computeVertexNormals()}}function QZ(n){let e=new yi(new Ft(1,26,16),new Wi({transparent:!0,depthWrite:!1,blending:It,vertexShader:`
      varying float rim;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        rim = 1. - max(0., dot(normalize(-eye.xyz), normalize(normalMatrix * normal)));
        gl_Position = projectionMatrix * eye;
      }`,fragmentShader:`
      varying float rim;
      void main() {
        gl_FragColor = vec4(.16, .86, 1., .018 + pow(rim, 2.3) * .87);
      }`}));return e.name="shield",e.visible=!1,n.add(e),e}function sk(){let n=new yt;n.name="Buoy";let e=new _i({vertexColors:!0,roughness:.96,side:vi}),i=zZ({shell:new _i({vertexColors:!0,metalness:.225,roughness:.335}),glass:new _i({vertexColors:!0,metalness:.37,roughness:.155}),cloth:e,light:new ct({vertexColors:!0,toneMapped:!1})}),t=gt(n,"somersault",0,.763,0),o=gt(t,"hips"),s=gt(o,"torso"),r=gt(s,"neck",0,.451,0),{head:m,retro:a}=NZ(r,i),u=OZ(s,i),c=FZ(s,e),h=[-1,1].map(b=>JZ(o,s,b,i)),l=QZ(t),k=0,p=0,x=0,f=0,d=0,g=0,Z=!0,y=0,q=!1,R=1,_=0;function M(b,W){let X=W.time||0,O=pn(b,0,.083),N=(de,Re,we)=>xr(de,Re,1-Math.exp(-O*we)),A=pn(W.speed/8),F=pn(W.vy/9,-1,1),me=!W.grounded&&W.airJumps>0;!Z&&W.grounded&&(g=pn(-y*.115,.2,1)),me&&!q&&(R=0),W.grounded&&(R=1),R=Math.min(1,R+O/.425),Z=W.grounded,q=me,y=W.vy,x=N(x,W.grounded?0:1,23),f=N(f,W.dash?1:0,29),d=N(d,W.dive?1:0,23),p=N(p,A,15),k=(k+yr*O*(1.44+A*1.57)*pn(A*8))%yr,_=(_+O*(2.5+A*13+x*21+f*63))%yr;let se=Math.sqrt(p)*(1-x),Ze=1-Math.max(Math.sqrt(p),x),Ye=Ii(k)*se,Je=-xn(k*2)*se,Le=Ii(X*2.67)*Ze,Ge=Ii(jt*R),G=.418+.009*Le+se*.013+Je*.021-.088*g,$=p*.215+f*.719+.079*g;if(o.position.y=G-.763,t.rotation.x=-yr*R*R*(3-R*2),s.rotation.set(-$,-.28*Ye+Ii(X*1.04)*.039*Ze,-.046*Ye),r.rotation.set(.61*$+.103*F*x-.35*Ge,.198*Ye+.119*Ii(X*1.16)*Ze,.086*Ye+.058*Ii(X*1.82)*Ze),m.position.y=.325+Le*.006-g*.029,a.scale.y=1-.92*(1-pn(Math.abs(X%3.69-3.48)/.107)),u.rotation.z=-_,c(X,pn(p*.83+x*.54+f),W.vy,$),l.visible=!!W.shield,W.shield){let de=.89+Ii(X*5.6)*.015;l.scale.set(de,de*1.03,de)}for(let{side:de,arm:Re,wrist:we,thigh:Be,knee:ri,foot:K}of h){let ee=k+(de===1?0:jt),L=Ii(ee),C=xn(ee),B=L*se*.221,le=G-.106-Math.max(0,-C)*.202*se,te=WZ(-B,le),ce=XZ(pn(Math.hypot(le,B)/.338)),ze=W.grounded?0:x,Ne=(de===1?1.19:.48)+.223*F+Ge*.65;Be.rotation.x=xr(te+ce,Ne*(1-d)-f*.72,ze),ri.rotation.x=xr(-2*ce,-(de===1?1.05:1.74)*(1-d)-Ge*.41,ze),K.rotation.x=xr(ce-te-Math.max(0,-C)*se*.67,-.28*(1-d),ze),Re.rotation.x=xr(.894*L*se-.181-.15*g,de*F*.89-.33-f,x),Re.rotation.z=de*(.199+.036*Le+.163*se+x*(.944-f*.76-Ge*.74+d*.69)),we.rotation.x=.229+.822*se+.176*g+Ge*.965}g*=Math.exp(-O*12.8)}M(0,{time:0,speed:0,vy:0,grounded:!0});let j=[],v=[lo,as,ho].map(b=>new ge(b));n.traverse(b=>{let W=b.geometry?.attributes.color;if(!W)return;let X=[],O=new ge;for(let N=0;N<W.count;N++){O.fromBufferAttribute(W,N);let A=v.findIndex(F=>Math.abs(O.r-F.r)+Math.abs(O.g-F.g)+Math.abs(O.b-F.b)<1e-4);A>=0&&X.push([N,A])}X.length&&j.push([W,X])});function Y(b){let W=[[lo,as,ho],[314030,95891,16763442],[8735486,5253505,16744923],[16760873,11888147,5372671]],X=(W[b]||W[0]).map(O=>new ge(O));for(let[O,N]of j){for(let[A,F]of N)O.setXYZ(A,X[F].r,X[F].g,X[F].b);O.needsUpdate=!0}}return{root:n,update:M,recolor:Y}}var ba=(n,e,i,t)=>n+(e-n)*(1-Math.exp(-i*t)),fc=class{constructor(e){this.bits=[],this.obj=new _n(new Jt(1),Pt(16777215,1.4),160),this.obj.frustumCulled=!1,e.add(this.obj),this.tmp=new wi}emit(e,i,t,o=1){for(let s=0;s<t;s++){let r=Math.random()*6.28,m=(1.1+Math.random()*2.5)*o;this.bits.push({x:e.x,y:e.y+.16,z:e.z,vx:Fe(r)*m,vy:(.76+Math.random()*4.47)*o,vz:ii(r)*m,life:.36+Math.random()*.36,c:new ge(i),s:(.029+Math.random()*.089)*o})}this.bits.length>160&&this.bits.splice(0,this.bits.length-160)}update(e){let i=0,t=this.tmp;this.bits=this.bits.filter(o=>o.life>0);for(let o of this.bits)o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.vy-=11*e,o.life-=e,t.position.set(o.x,o.y,o.z),t.rotation.set(o.x,o.life*10,o.z),t.scale.setScalar(o.s*Math.min(1,o.life*4)),t.updateMatrix(),this.obj.setMatrixAt(i,t.matrix),this.obj.setColorAt(i++,o.c);this.obj.count=i,this.obj.instanceMatrix.needsUpdate=!0,i&&(this.obj.instanceColor.needsUpdate=!0)}},Ta=class{constructor(e){let i=this.renderer=new Va({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Mm,i.toneMapping=Xm,i.toneMappingExposure=1.08,this.camera=new Ei(57,1,.085,450),this.low=!1,this.yaw=0,this.pitch=0,this.zoom=1,this.resize(),addEventListener("resize",()=>this.resize()),this.ready=Bl(i).then(t=>{t.glow=Dl(),this.assets=t})}resize(){let e=innerWidth,i=innerHeight;this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((this.low?85e4:22e5)/(e*i)))),this.renderer.setSize(e,i,!1)}quality(e){this.low=e,this.resize(),this.renderer.shadowMap.enabled=!e,this.scene&&this.scene.traverse(i=>{i.material&&(i.material.needsUpdate=!0)})}dispose(){if(!this.scene)return;this.sky.dispose();let e=new Set,i=new Set;this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&!t.isSprite&&i.add(t.geometry),t.material&&e.add(t.material)}),e.forEach(t=>t.dispose()),i.forEach(t=>t.dispose()),this.renderer.renderLists.dispose(),this.scene=null}setup(e){this.dispose(),this.g=e,this.anim=[];let i=this.scene=new zs,t=nk(i,e,this.assets,this.anim);this.sky=Cl(i,this.assets,t,e.level),ok(i,e,this.assets,this.anim),this.fx=new fc(i),this.hero=sk(),i.add(this.hero.root),this.shadow=Si(i,new Mt(2.15,2.15).rotateX(-Gi/2),new ct({map:this.assets.glow,transparent:!0,color:330518,opacity:.91,depthWrite:!1})),this.marker=ot(i,Pt(8585208,1.9),0,0,0,.39,.027),this.marker.rotation.x=Gi/2,this.reset()}reset(){this.yaw=0,this.pitch=0,this.zoom=1;let e=this.g.p;this.lastHeight=this.cy=e.y,this.cx=e.x,this.cz=e.z,this.hero.root.rotation.y=e.face,this.wobble=0}event(e,i){let t=this.g.p;e==="respawn"&&this.reset(),(e==="hurt"||e==="land"&&i)&&(this.wobble=.139);let o={jump:[16771784,8,.58],double:[3534079,17,.74],stomp:[16738866,22],spring:[16756534,29],gem:[4324095,26],coin:[16764723,10,.63],shield:[6606847,18],ring:[4324095,27],hurt:[16730423,26],fall:[13303807,36,1.5],checkpoint:[4784110,32],finish:[16766021,94,1.7],crumble:[11301685,22]};e==="land"&&i&&this.fx.emit(t,16767634,34),o[e]&&this.fx.emit(i?.x!==void 0?i:t,...o[e])}draw(e){let i=this.g,t=i.p,o=this.renderer,s=this.camera,r=i.t,m=this.hero;m.root.position.set(t.x,t.y,t.z),m.root.rotation.y+=Math.atan2(Fe(t.face-m.root.rotation.y),ii(t.face-m.root.rotation.y))*(1-Math.exp(-e*19)),m.root.visible=!(t.inv>0&&Math.floor(r*14)%4===1)&&t.dead<.001,m.update(e,{time:r,speed:Math.hypot(t.vx,t.vz),vy:t.vy,grounded:!!t.ground,dash:t.dash>0,dive:t.dive,invincible:t.inv>0,airJumps:t.air,shield:t.shield});let a=null;for(let f of i.ground)pr(f,t.x,t.z,0)&&t.y>f.y-.06&&(!a||f.y>a.y)&&(a=f);this.shadow.visible=!!a,this.marker.visible=!!a&&!t.ground&&t.y>a.y+.3,a&&(this.shadow.position.set(t.x,a.y+.046,t.z),this.shadow.material.opacity=.96-$i((t.y-a.y)*.083,0,.5),this.marker.position.set(t.x,a.y+.068,t.z)),(t.dash||t.dive)&&this.fx.emit({x:t.x,y:t.y+.34,z:t.z},5627647,3,.69),this.fx.update(e),t.ground&&(this.lastHeight=t.y);let u=Math.max(this.lastHeight-1.55,t.y);this.cy=ba(this.cy,u>this.lastHeight?this.lastHeight+(u-this.lastHeight)*.66:u,7.6,e),this.cx=ba(this.cx,t.x,15,e),this.cz=ba(this.cz,t.z,16,e);let c=this.yaw,h=Fe(c),l=ii(c),k=$i((t.y-this.lastHeight)*.19,0,1),p=7.55*this.zoom,x=(4.5+k*1.77+this.pitch)*this.zoom;this.wobble*=Math.exp(-e*12),s.position.set(this.cx+p*h,this.cy+x+this.wobble*Fe(r*75),this.cz+p*l);for(let f of i.ground)pr(f,s.position.x,s.position.z,.45)&&s.position.y<f.y+.55&&(s.position.y=f.y+.55);s.lookAt(this.cx-h*3.4,this.cy+1.79+k*.12,this.cz-l*3.4),s.fov=ba(s.fov,(s.aspect<1.1?69:60)+(t.dash?7:0),10,e),s.updateProjectionMatrix();for(let f of this.anim)f(r,e);this.sky.update(s,t,r),o.render(this.scene,s)}};var Sn=Math.PI*2,Ut=n=>440*2**((n-69)/12),Zc=(n=271)=>()=>(n=Math.imul(n,1664525)+1013904223>>>0)/2147483648-1,rk=[{bpm:116,scale:[59,62,64,66,67,69,71,73,74,76],harmony:"D G B A F E G A B G D A E G A D",lead:["3..5.2.3","4.3.2..1","0..3.5.6","5...2..5","3..5.8.7","6.4.2..3","4..6.8.6","5....2..","6.5..3.2","1..4.3.2","3..5.8.9","7.5..2..","4.6..4.3","2..1.4.6","5..2.3.2","1......."]},{bpm:104,scale:[57,59,61,62,64,66,67,69,71,73],harmony:"B F G D E B G A G A B F E G A B",lead:["1...3.2.","0..1.3..","4..3..1.","0.....3.","4.6.5..4","3...1..2","3..4..6.","7.......","8..7.6.5","4.5..7..","5..3.2.1","0....3..","4..1..4.","6..5.3..","2.4..2..","1......."]},{bpm:128,scale:[62,64,66,67,69,71,73,74,76,78],harmony:"E A D B E A B F E F A B G A F E",lead:["5..2..3.","4.2..0..","2..4.7..","5....3..","1.2..5.7","6..4.2..","3.2..5..","4...2...","8.7.5..3","4..2..4.","6..7.9..","8.7..5.4","3..5.7..","6..4..2.","4.2..0..","1......."]}],EZ={D:[38,57,62,64,66],G:[43,59,62,66,69],B:[35,54,57,62,66],A:[45,57,61,64,71],F:[42,57,61,64,69],E:[40,55,59,62,66]};function us(n,e){let i=new Float32Array(Math.ceil(24e3*n));for(let t=0;t<i.length;t++){let o=t/24e3;i[t]=e(o)*Math.min(1,(n-o)*60,o*700)}return i}function pc(n,e,i){return us(4.8/i,t=>{let o=Sn*n*t,s=Math.sin(o)+.18*Math.sin(o*1.003);for(let r=0;r<e.length;r+=2)s+=Math.sin(o*e[r])*e[r+1]*Math.exp(-t*(5+r));return s*Math.exp(-t*i)*Math.min(1,t*180)})}function xc(n,e,i,t,o=!1){let s=0;return us(e,r=>{let m=n();return s+=i*(m-s),(o?m-s:s)*Math.exp(-r*t)})}function yc(n,e,i,t,o=1){let s=Math.round(i*24e3)%n.length;for(let r=0;r<e.length-1;r+=o){let m=r|0;n[s]+=t*(e[m]+(e[m+1]-e[m])*(r-m)),++s===n.length&&(s=0)}}function*PZ(n,e){let i=rk[e],t=60/i.bpm,o=n.createBuffer(2,Math.round(64*t*24e3),24e3),s=o.getChannelData(0),r=o.getChannelData(1),m=Zc(774+e),u=pc(440,[[2,.34,3.02,.12,4.01,.18],[2,.14,4,.36,6.03,.1],[2.005,.28,3.99,.27,5.34,.08]][e],[3.6,2.3,2.7][e]);yield;let c=pc(330,[2,.33,3,.17,4.02,.05],4.9),h=pc(98,[2,.4,3,.2],4.5),l=us(.45,d=>Math.sin(Sn*(54*d+3*(1-Math.exp(-45*d))))*Math.exp(-12*d)),k=xc(m,.115,.65,34,!0),p=xc(m,.17,.4,26);yield;let x=us(3.7,d=>(Math.sin(Sn*330*d)+Math.sin(Sn*331.6*d)*.6)*Math.min(d*3,1)*Math.exp(-1.1*d));yield;let f=(d,g,Z,y=0,q=1)=>{yc(s,d,t*g,Z*(1-y),q),yc(r,d,t*g,Z*(1+y),q)};for(let d=0;d<16;d++){let g=EZ[i.harmony.split(" ")[d]],Z=4*d;for(let y=1;y<5;y++)f(x,Z,e===1?.026:.016,(y-2.5)*.32,Ut(g[y])/330),yield;for(let y=0;y<8;y++){let q=Z+y/2+(y%2&&e===0?.045:0),R=i.lead[d][y];if(R!=="."){let M=i.scale[+R];f(u,q,.128+m()*.01,.08,Ut(M)/440),f(u,q+.75,.026,-.64,Ut(M)/441),f(u,q+1.5,.012,.6,Ut(M)/439),d>=8&&!(y%2)&&f(c,q,.028,-.2,Ut(M+12)/330)}let _=[[1,3,0,4,2,0,3,4],[1,2,3,4,2,3,1,0],[1,0,3,2,4,3,0,2]][e][y];_&&f(c,q+.01,.048+m()*.008,y%2?-.4:.34,Ut(g[_])/330),(y===0||y===4||y===7&&d%2===1)&&f(h,q,y===7?.068:.126,0,Ut(g[0]+(y===7?7:0))/98),(d!==15||y<4)&&((y===0||y===(e===0?5:4)||e===2&&y===3)&&f(l,q,.153),y%4===2&&f(p,q,.109,-.12),(y%2||d>7)&&f(k,q+.005,y%2?.072:.032,.39)),yield}}return o}function*HZ(n){let e=n.createBuffer(2,384e3,24e3);for(let i=0;i<2;i++){let t=e.getChannelData(i),o=Zc(7451+i),s=0,r=0,m=0;for(let a=0;a<t.length;a++){let u=a/24e3,c=o(),h=.5+.32*Math.sin(u*Sn*3/16+i*.35)+.18*Math.sin(u*Sn/4);s+=.024*(c-s),r+=.124*(c-r),m+=.55*(c-m),t[a]=(.114*s+.121*(r-s)*h+.039*(m-r)*h**3)*Math.min(1,u*10,(16-u)*10),a%16384||(yield)}}return e}function GZ(n,e){let i=[],t=Zc(),o=(u,c,h,l,k=0,p=5)=>{if(u===c){let f=Sn*u/24e3,d=Math.sin(f),g=Math.cos(f),Z=Math.exp(-p/(h*24e3)),y=0,q=1,R=1;i.push([k,l,us(h,()=>{let _=y*(1+.32*q)*R,M=q*d+y*g;return q=q*g-y*d,y=M,R*=Z,_})]);return}let x=Math.log(c/u)/h;i.push([k,l,us(h,f=>{let d=Sn*u*Math.expm1(x*f)/x;return(Math.sin(d)+.16*Math.sin(2*d))*Math.exp(-p*f/h)})])},s=(u,c,h,l=0)=>i.push([l,h,xc(t,u,c,5/u)]),r=(u,c,h=.195,l=.57)=>u.forEach((k,p)=>o(Ut(k),Ut(k),l,h,p*c));switch(e){case"step":s(.085,.2,.16),o(107,63,.068,.055);break;case"jump":o(265,750,.215,.138,0,3.5),s(.105,.18,.18);break;case"double":o(440,1210,.201,.127,0,3.5),r([86,93],.06,.061,.27);break;case"dive":o(405,64,.274,.14,0,2.2),s(.3,.27,.34);break;case"dash":s(.33,.37,.45),o(137,553,.2,.107);break;case"land":o(152,56,.17,.17),s(.197,.16,.29);break;case"coin":r([88,95],.06,.123,.306);break;case"gem":r([76,81,85,88,93],.077,.14,.78);break;case"hurt":o(272,78,.31,.24),o(215,62,.32,.167,.044),s(.203,.48,.317);break;case"fall":o(484,43,.724,.135,0,2.7),s(.68,.084,.33);break;case"respawn":r([62,69,74],.1);break;case"stomp":o(244,61,.131,.25),o(381,735,.148,.135,.05),s(.13,.19,.252);break;case"checkpoint":r([69,74,78,81],.13,.172,.85);break;case"spring":o(137,1193,.317,.192,0,2.5),o(274,1833,.3,.096,.047);break;case"crumble":for(let u=0;u<8;u++)s(.19,.072+.044*u,.33,u*.046);break;case"finish":r([62,66,69,73,74,81],.117,.17,1.21);break;case"win":r([62,66,69,74,71,74,78,81,86],.163,.182,1.25);for(let u of[50,57,66,73])o(Ut(u),Ut(u),1.6,.112,1.3);break;case"ui":o(719,876,.105,.093);break;case"ring":r([81,88,93],.048,.112,.46);break;case"shield":o(198,690,.46,.126),r([74,81,88,90],.095,.112,.77);break;default:return null}let m=Math.max(...i.map(([u,,c])=>Math.ceil(u*24e3)+c.length)),a=n.createBuffer(1,m,24e3);for(let[u,c,h]of i)yc(a.getChannelData(0),h,u,c);return a}var Wa=class{constructor(){this.enabled=!0,this.paused=!1,this.level=0,this.fx=new Map,this.active=new Set,this.last=new Map,this.loops=new Map,this.sync=()=>{if(!this.ctx)return;let{ctx:e,master:i}=this;clearTimeout(this.timer),i.gain.cancelScheduledValues(e.currentTime),i.gain.setTargetAtTime(this.audible?.8:0,e.currentTime,.021),this.audible?(e.resume().catch(()=>{}),this.prepare()):this.timer=setTimeout(()=>{!this.audible&&e.state==="running"&&e.suspend().catch(()=>{})},120)}}get audible(){return this.enabled&&!this.paused&&!document.hidden}start(){let e=window.AudioContext||window.webkitAudioContext;if(e){if(!this.ctx){let i;try{i=new e({latencyHint:"interactive"})}catch{return}this.ctx=i;let t=i.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=7,t.ratio.value=5,t.attack.value=.003,t.release.value=.16,t.connect(i.destination),this.master=i.createGain(),this.master.gain.value=0,this.master.connect(t),document.addEventListener("visibilitychange",this.sync)}this.sync()}}setEnabled(e){this.enabled=!!e,this.enabled?this.start():this.sync()}setPaused(e){this.paused=!!e,this.sync()}setLevel(e){e===this.level||!rk[e]||(this.level=e,this.ctx&&this.audible&&this.prepare())}prepare(){let e=this.ctx;if(this.rendering||!this.audible)return;let i=this.loops.has("sea")?this.level:"sea";if(this.loops.has(i)){this.music?.key!==i&&this.loop(i);return}this.rendering=!0;let t=i==="sea"?HZ(e):PZ(e,i),o=()=>{if(!this.audible||i!=="sea"&&i!==this.level){this.rendering=!1,this.prepare();return}let s=performance.now()+2.6;do{let r=t.next();if(r.done){this.loops.set(i,r.value),this.loop(i),this.rendering=!1,this.prepare();return}}while(performance.now()<s);setTimeout(o,4)};setTimeout(o,0)}loop(e){let i=this.ctx,t=i.currentTime,o=i.createBufferSource(),s=i.createGain();o.buffer=this.loops.get(e),o.loop=!0,s.gain.value=0,s.gain.setTargetAtTime(e==="sea"?.68:.65,t,.15),o.connect(s).connect(this.master),o.start(),e!=="sea"&&(this.music&&(this.music.gain.gain.setTargetAtTime(0,t,.078),this.music.node.stop(t+.48)),this.music={key:e,node:o,gain:s})}play(e){if(!this.ctx||!this.audible||this.active.size>=22)return;let i=this.ctx.currentTime,t={step:.14,land:.1,coin:.055,crumble:.23,ui:.065}[e]??.038;if(i-(this.last.get(e)??-1)<t)return;this.fx.has(e)||this.fx.set(e,GZ(this.ctx,e));let o=this.fx.get(e);if(!o)return;this.last.set(e,i);let s=this.ctx.createBufferSource();s.buffer=o,(e==="step"||e==="land")&&(s.playbackRate.value=.89+Math.random()*.22),this.active.add(s),s.onended=()=>this.active.delete(s),s.connect(this.master),s.start()}};var BZ={play:'<path fill="currentColor" d="M5 3.5Q5 1 7.5 2.5l13 8Q23 12 20 13.7l-12.5 8Q5 23 5 20Z"/>',map:'<path d="M2 5l7-3 7 3 6-3v17l-6 3-7-3-7 3zM9 2v17m7-14v17"/>',pad:'<path d="M8 6h8q4 0 5 5l1 6q-.5 5-5 1l-2-2H9l-2 2q-4.5 4-5-1l1-6q1-5 5-5ZM6 11h4m-2-2v4m8-1h.15M18 10h.15"/>',full:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',pause:'<path stroke-width="4.6" d="M8 5v14m8-14v14"/>',audio:'<path d="M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9v6h4l5 4V5L7 9Zm13 1 5 5m0-5-5 5"/>',gem:'<path fill="currentColor" d="m12 2 8 9-8 11-8-11Z"/><path stroke="#138eaa" stroke-width="1.3" d="m12 3-3 8 3 10 3-10zM4 11h16"/>',coin:'<circle cx="12" cy="12" r="10" fill="#f8a70a"/><path fill="#ffeb98" stroke="none" d="m12 5 4 7-4 7-4-7z"/>',timer:'<circle cx="12" cy="14" r="8.4"/><path d="M10 1.8h4m-2 4v-4m6 6 2.2-2.2M12 9v5l3 1.5"/>',bolt:'<path d="M14 2 4 14h7l-1 8 10-12h-7Z"/>',wing:'<path d="M21 4C8 4 3 7 4 20c3-1 6-1 8-4H8c3 0 7-1 9-5h-5q7-1 9-7Z"/>',shield:'<path d="m12 2 9 4q0 12-9 16Q3 18 3 6Z"/>',heart:'<path stroke="#ffffff8f" stroke-width="1.2" fill="currentColor" d="M12 21C-5 10 3-2 12 6 21-2 29 10 12 21Z"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m17.5 6.5-3.3 7.7-7.7 3.3 3.3-7.7z"/>',sun:'<circle cx="12" cy="12" r="4.6"/><path d="M12 1v2.5M1 12h2.5M12 23v-2.5M23 12h-2.5M4 4l1.8 1.8M20 4l-1.8 1.8M20 20l-1.8-1.8M4 20l1.8-1.8"/>',dusk:'<path d="M2 16h20M6 16a6 6 0 1 1 12 0M8 20h8M2 8l2 1.7M22 8l-2 1.7M12 2v3"/>',night:'<path d="M21 14A9.5 9.5 0 1 1 10 3a8.5 8.5 0 0 0 11 11Zm-3-11v6m-3-3h6"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',arrow:'<path d="m9 5 7 7-7 7"/>',flag:'<path d="M5 22V3q5-3 8 0t8 0v11q-6 2-9 0t-7 0"/>',star:'<path d="m12 2 3 6.5 7 1-5 5 1.3 7-6.3-3.3-6.3 3.3 1.3-7-5-5 7-1Z"/>',again:'<path d="M3 10a9 9 0 1 1 0 6m0-12v6h6"/>',home:'<path d="m2 11 10-9 10 9m-17-2v12h14V9m-9 12v-7h4v7"/>'},bi=(n,e="")=>'<svg viewBox="0 0 24 24" class="'+e+'" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+BZ[n]+"</svg>";var Te=n=>document.getElementById(n);for(let n of document.querySelectorAll("[data-icon]"))n.insertAdjacentHTML("afterbegin",bi(n.dataset.icon));var dt=new Wa,mk="tidebound_save_1",si={records:[[],[]],unlock:0,audio:!0,low:!1},Vc=!0;try{let n=JSON.parse(localStorage.getItem(mk));n?.records?.length===2&&n.unlock>=0&&n.unlock<=2&&(si=n)}catch{Vc=!1}function Na(){try{localStorage.setItem(mk,JSON.stringify(si))}catch{Vc=!1}}function ak(){Te("sound").innerHTML=bi(si.audio?"audio":"mute"),Te("sound").title=(si.audio?"\u5173\u95ED":"\u5F00\u542F")+"\u58F0\u97F3 \xB7 M",(dt.ctx||!si.audio||!dt.enabled)&&dt.setEnabled(si.audio)}ak();var Oa=0,gi="home",st="",We,Ri,Xa,zi=0,Bt=0,Ct=0,wc=0,gr=0,Rc=0,Fa=new Set,ls={},zn,uk=!1,vc="",qc=0,ck=[24,30,36],Mc=n=>{let e=Math.round(n*10);return String(Math.floor(e/600)).padStart(2,"0")+":"+(e%600/10).toFixed(1).padStart(4,"0")};function ds(){Fa.clear(),ls={},zn=null}function hk(){if(!Xa)try{Ri=new Ta(Te("world")),Ri.quality(si.low),Xa=Ri.ready.catch(n=>(console.error(n),!1))}catch(n){Xa=Promise.resolve(!1),console.error(n)}return Xa}function Ic(){gi="home",st="",ds(),dt.setPaused(!0),Te("menu").hidden=Te("cover").hidden=!1,Te("overlay").hidden=Te("hud").hidden=Te("pause").hidden=Te("shade").hidden=Te("wait").hidden=!0,Te("begin").innerHTML=bi("play")+(si.unlock&&!si.records[0][2]?"\u7EE7\u7EED\u5192\u9669":"\u5F00\u59CB\u5192\u9669"),zi=0,Bt=0}Ic();setTimeout(hk,80);function et(n,e,i,t="glass"){return'<button class="'+t+'" data-action="'+n+'">'+(i?bi(i):"")+e+"</button>"}function wr(n,e,i,t,o=!1,s=!0){st=n,ds(),Te("overlay").hidden=!1,Te("dialog").className="panel"+(o?" wide":""),Te("dialog").innerHTML=(s?'<button class="close" data-action="close" aria-label="\u8FD4\u56DE">'+bi("close")+"</button>":"")+'<div class="kicker">'+e+"</div><h2>"+i+"</h2>"+t,Te("dialog").scrollTop=0}function Ja(){if(st==="help"&&gi==="paused")return ks();if(gi==="paused")return Yc();if(gi==="home"){Te("overlay").hidden=!0,st="";return}if(gi==="result"&&st==="map")return lk(We.done)}function CZ(){wr("help","Field notes","\u64CD\u4F5C\u6307\u5357",`<div class="grid">
 <div>\u79FB\u52A8 <kbd>W A S D\u3000/\u3000\u65B9\u5411\u952E</kbd></div><div>\u8DF3\u8DC3 / \u7A7A\u4E2D\u518D\u8DF3 <kbd>\u7A7A\u683C</kbd></div>
 <div>\u5411\u524D\u51B2\u523A <kbd>Shift</kbd></div><div>\u7A7A\u4E2D\u91CD\u51FB <kbd>X</kbd></div>
 <div>\u65CB\u8F6C\u89C6\u89D2 <kbd>\u9F20\u6807\u62D6\u52A8 / Q E</kbd></div><div>\u62C9\u8FD1 / \u62C9\u8FDC <kbd>\u6EDA\u8F6E</kbd></div>
 <div>\u91CD\u7F6E\u955C\u5934 <kbd>C</kbd></div><div>\u56DE\u5230\u68C0\u67E5\u70B9 <kbd>R</kbd></div>
 <div>\u6682\u505C / \u8FD4\u56DE <kbd>Esc</kbd></div><div>\u5168\u5C4F / \u9759\u97F3 <kbd>F / M</kbd></div></div>
 <div class="legend">
 <div>${bi("flag")}\u5728\u65D7\u5E1C\u5C9B\u4E0A\u6FC0\u6D3B\u590D\u6D3B\u70B9\uFF0C\u62B5\u8FBE\u91D1\u73AF\u901A\u5173</div><div>${bi("gem")}\u6BCF\u5173\u6709 3 \u679A\u6F6E\u6676\uFF0C\u5C94\u8DEF\u4E5F\u503C\u5F97\u63A2\u7D22</div>
 <div>${bi("coin")}\u6BCF\u96C6\u9F50 10 \u679A\u91D1\u5E01\uFF0C\u6062\u590D\u4E00\u9897\u5FC3</div><div>${bi("shield")}\u84DD\u7403\u548C\u9752\u8272\u5149\u73AF\u80FD\u6321\u4E00\u6B21\u4F24\u5BB3</div>
 <div>${bi("wing")}\u5F39\u8DF3\u57AB\u81EA\u52A8\u8D77\u8DF3\uFF0C\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3</div><div>${bi("bolt")}\u8E29\u87F9\u3001\u51B2\u523A\u6216\u91CD\u51FB\u90FD\u80FD\u51FB\u9000\u8783\u87F9</div>
 </div><p>\u7559\u5FC3\u4F1A\u4E0B\u6C89\u7684\u6A59\u8272\u6728\u677F\uFF0C\u8DF3\u8FC7\u65CB\u8F6C\u6A2A\u6746\u3002\u9752\u8272\u843D\u70B9\u5708\u4F1A\u6307\u793A\u811A\u4E0B\u7684\u5E73\u53F0\u3002</p>`+et("close","\u77E5\u9053\u4E86",null,"primary"),!0)}var za=["\u65E5\u51FA\u6A59","\u8584\u8377\u6D6A","\u661F\u4E91\u7D2B","\u706F\u5854\u91D1"];function jr(){return[0,1,2].reduce((n,e)=>n+Math.max(0,...si.records.map(i=>i[e]?.gems||0)),0)}function _c(){let n=jr(),e=si.paint||0;return'<div class="skins"><div><strong>\u6D82\u88C5 \xB7 '+za[e]+"</strong><small>\u6F6E\u6676 "+n+" / 9\u3000"+(n<9?"\u4E0B\u5957\u9700 "+(Math.floor(n/3)+1)*3+" \u679A":"\u5168\u90E8\u89E3\u9501")+'</small></div><div class="row">'+["#ff7d22","#04caae","#9756ff","#ffca28"].map((i,t)=>{let o=t*3>n;return'<button class="skin '+(e===t?"picked":"")+'" style="background-color:'+i+'" title="'+za[t]+(o?" \xB7 \u9700\u8981 "+t*3+" \u679A":"")+'" '+(o?"disabled":"")+' aria-label="'+za[t]+'" data-action="coat'+t+'">'+(o?bi("lock"):e===t?"\u2713":"")+"</button>"}).join("")+"</div></div>"}function gc(){wr("map","Island routes","\u9009\u62E9\u822A\u7EBF",'<div class="modes">'+et("story","\u81EA\u7531\u5192\u9669","compass",Bt?"":"selected")+et("rush","\u9650\u65F6\u5BFB\u5B9D","timer",Bt?"selected":"")+"</div><p>"+(Bt?"\u91D1\u5E01\u8865\u5145 1 \u79D2\uFF0C\u6F6E\u6676\u8865\u5145 4 \u79D2\u3002\u843D\u6D77\u6263 4 \u79D2\uFF0C\u5728\u5012\u8BA1\u65F6\u7ED3\u675F\u524D\u62B5\u8FBE\u91D1\u73AF\u3002":"\u6BCF\u5173\u53EF\u83B7\u4E09\u679A\u661F\u7AE0\u3002\u5B8C\u6210\u822A\u7EBF\u3001\u6536\u9F50\u6F6E\u6676\u3001\u8FBE\u5230\u76EE\u6807\u65F6\u95F4\uFF0C\u5404\u5F97\u4E00\u679A\u3002")+"</p>"+ao.map((n,e)=>{let i=e>si.unlock,t=si.records[Bt][e];return`<button class="stage ${["sun","dusk","night"][e]}" ${i?"disabled":""} data-action="stage${e}">
   ${bi(["sun","dusk","night"][e])}<div><strong>0${e+1}\u3000${n}</strong><small>${i?"\u5B8C\u6210\u4E0A\u4E00\u6761\u822A\u7EBF\u89E3\u9501":t?"\u6700\u5FEB "+Mc(t.time)+"\u3000\u6F6E\u6676 "+t.gems+"/3\u3000\u91D1\u5E01 "+t.coins:Bt?"\u521D\u59CB\u65F6\u95F4 "+ck[e]+" \u79D2":["\u6D77\u98CE\u4E0E\u5F39\u8DF3\u57AB","\u6A2A\u79FB\u6728\u7B4F\u4E0E\u584C\u843D\u6865","\u591C\u822A\u4E0E\u65CB\u8F6C\u6A2A\u6746"][e]}</small></div>
   <span class="right">${i?bi("lock"):t?"\u2605".repeat(1+ +(t.gems===3)+ +(t.time<=Ya[e]))+" "+bi("arrow"):bi("arrow")}</span></button>`}).join("")+_c()+(Vc?"":"<p>\u6B64\u6D4F\u89C8\u5668\u5DF2\u9650\u5236\u5B58\u50A8\uFF0C\u8BB0\u5F55\u53EA\u4FDD\u7559\u5230\u5173\u95ED\u9875\u9762\u3002</p>"),!0)}function ks(){gi="paused",dt.setPaused(!0),wr("pause","0"+(We.level+1)+"\u3000\xB7\u3000"+ao[We.level],"\u822A\u884C\u6682\u505C",'<div class="menuStack">'+et("resume","\u7EE7\u7EED\u6E38\u620F","play","primary")+et("retry","\u91CD\u65B0\u6311\u6218","again")+et("help","\u64CD\u4F5C\u6307\u5357","pad")+et("quality","\u753B\u8D28\u3000"+(si.low?"\u6D41\u7545":"\u9AD8\u6E05"))+_c()+et("home","\u8FD4\u56DE\u6807\u9898","home")+"</div>")}function Yc(){Te("overlay").hidden=!0,st="",ds(),gi="play",dt.setPaused(!1),wc=performance.now(),gr=0}async function Sa(n,e=zi){if(!(n>si.unlock||gi==="loading")){gi="loading",st="",ds(),zi=Bt=e,gr=0,Te("overlay").hidden=Te("menu").hidden=!0,Te("wait").hidden=!1,Te("loadText").textContent="0"+(n+1)+"\u3000"+ao[n],Te("desc").textContent=["\u987A\u7740\u91D1\u5E01\u8DC3\u5411\u91D1\u73AF\uFF0C\u63A2\u7D22\u4E24\u65C1\u7684\u6F6E\u6676\u3002","\u6A59\u8272\u6728\u677F\u4F1A\u584C\u843D\uFF0C\u7A7F\u8FC7\u84DD\u73AF\u53EF\u83B7\u5F97\u62A4\u76FE\u3002","\u8DF3\u8FC7\u53D1\u5149\u6A2A\u6746\uFF0C\u70B9\u4EAE\u6700\u540E\u7684\u706F\u5854\u3002"][n],await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{if(await hk()===!1)throw new Error("WebGL2 unavailable");We=Xl(n,LZ),Ct=ck[n],Rc=0,Te("toast").textContent="",vc="",qc=0,Ri.setup(We),Ri.hero.recolor(si.paint||0),Ri.draw(0),Te("courseName").textContent="0"+(n+1)+"\u3000"+ao[n]+(zi?" \xB7 \u9650\u65F6":""),Te("hud").hidden=Te("pause").hidden=Te("shade").hidden=!1,Te("cover").hidden=Te("wait").hidden=!0,dt.setLevel(n),Yc(),kk()}catch(i){console.error(i),Ic(),wr("error","Display","\u573A\u666F\u672A\u80FD\u52A0\u8F7D","<p>\u8BF7\u7528\u5F00\u542F\u4E86\u786C\u4EF6\u52A0\u901F\u7684\u65B0\u7248 Chrome \u6216 Edge \u6253\u5F00\u672C\u5730\u6E38\u620F\u6587\u4EF6\uFF0C\u5E76\u786E\u8BA4 WebGL 2 \u53EF\u7528\u3002</p>"+et("close","\u8FD4\u56DE\u6807\u9898",null,"primary"))}}}function AZ(n){gi="result",ds(),Oa=0;let e=Math.floor(jr()/3);if(n){let i=si.records[zi],t=i[We.level];uk=!t||We.elapsed<t.time,i[We.level]={time:Math.min(We.elapsed,t?.time??1/0),gems:Math.max(We.gems,t?.gems||0),coins:Math.max(We.coins,t?.coins||0)},Math.floor(jr()/3)>e&&(Oa=Math.floor(jr()/3)),si.unlock=Math.max(si.unlock,Math.min(2,We.level+1)),Na(),We.level===2&&dt.play("win")}else dt.play("fall");lk(n)}function lk(n){let e=We.level,i=e===2,t=(o,s,r)=>'<div class="'+(o?"won":"")+'">'+bi("star")+s+"<span>"+r+"</span></div>";wr("result",ao[e]+" \xB7 "+(zi?"\u9650\u65F6\u5BFB\u5B9D":"\u81EA\u7531\u5192\u9669"),n?i?"\u706F\u5854\u5DF2\u70B9\u4EAE":"\u822A\u7EBF\u5B8C\u6210":"\u65F6\u95F4\u5230\u4E86","<p>"+(n?(uk?"\u5237\u65B0\u822A\u7EBF\u7EAA\u5F55\u3000":"\u822A\u884C\u7528\u65F6\u3000")+Mc(We.elapsed)+"\u3000\xB7\u3000\u590D\u4F4D "+We.falls+" \u6B21":"\u591A\u62FF\u91D1\u5E01\u548C\u6F6E\u6676\uFF0C\u53EF\u4EE5\u5EF6\u957F\u822A\u884C\u65F6\u95F4\u3002")+'</p><div class="medals">'+t(n,"\u62B5\u8FBE\u91D1\u73AF",We.coins+" \u679A\u91D1\u5E01")+t(n&&We.gems===3,"\u6536\u9F50\u6F6E\u6676",We.gems+" / 3")+t(n&&We.elapsed<=Ya[e],"\u6781\u901F\u901A\u5173","\u76EE\u6807 "+Ya[e]+" \u79D2")+"</div>"+(Oa?"<p>\u89E3\u9501\u6D82\u88C5\u300C"+za[Oa]+"\u300D\u3000\u53EF\u5728\u6682\u505C\u6216\u822A\u7EBF\u56FE\u4E2D\u6362\u88C5</p>":"")+(n&&i?"<p>\u4E09\u5EA7\u6D77\u5C9B\u7684\u65C5\u7A0B\u5230\u6B64\u7ED3\u675F\u3002<br>\u8FD8\u53EF\u4EE5\u5728\u822A\u7EBF\u56FE\u4E2D\u6311\u6218\u672A\u83B7\u5F97\u7684\u661F\u7AE0\u3002</p>":"")+'<div class="menuStack">'+(n?i?et("map","\u67E5\u770B\u822A\u7EBF","map","primary"):et("next","\u524D\u5F80"+ao[e+1],"arrow","primary"):et("retry","\u518D\u6765\u4E00\u6B21","again","primary"))+'<div class="row">'+(n?et("retry","\u91CD\u65B0\u6311\u6218","again"):et("map","\u9009\u62E9\u822A\u7EBF","map"))+et("home","\u8FD4\u56DE\u6807\u9898","home")+"</div></div>",!1,!1)}function yn(n,e=1.65){Te("toast").textContent=n,Te("toast").hidden=!1,Rc=We.t+e}function LZ(n,e){switch(Ri.event(n,e),n!=="shake"&&dt.play(n),n){case"gem":zi&&(Ct+=4),yn("\u6F6E\u6676  "+We.gems+" / 3"+(zi?"\u3000+4 \u79D2":We.gems===3?"\u3000\u5DF2\u5168\u90E8\u627E\u5230":""));break;case"coin":zi&&(Ct+=1),We.coins%10===0&&yn("\u91D1\u5E01 \xD7 "+We.coins+"\u3000\u751F\u547D\u8865\u7ED9");break;case"stomp":yn("\u51FB\u9000\u5DE1\u903B\u87F9",.95);break;case"ring":case"shield":yn(We.p.shield?"\u83B7\u5F97\u6D77\u6F6E\u62A4\u76FE":"\u62A4\u76FE\u62B5\u6321\u4E86\u4F24\u5BB3");break;case"fall":zi&&(Ct-=4),yn("\u8FD4\u56DE\u68C0\u67E5\u70B9"+(zi?"\u3000\u22124 \u79D2":""),.85);break;case"respawn":yn("\u5DF2\u56DE\u5230\u68C0\u67E5\u70B9",1);break;case"checkpoint":yn("\u68C0\u67E5\u70B9\u5DF2\u6FC0\u6D3B\u3000\u751F\u547D\u5DF2\u8865\u6EE1");break;case"hurt":Te("hit").animate([{opacity:.86},{opacity:0}],{duration:420});break;case"spring":yn("\u5F39\u8DF3\u5347\u7A7A\u3000\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21",1.25);break;case"shake":yn("\u6728\u677F\u8981\u584C\u4E86\uFF01",.73);break}}function DZ(){let n=-We.p.z;if(zi&&We.t<4)return"<b>\u9650\u65F6\u5BFB\u5B9D</b>\u3000\u91D1\u5E01 +1 \u79D2\u3000\u6F6E\u6676 +4 \u79D2";if(We.level===0){if(n<5&&We.t<24)return"<b>W A S D</b>\u3000\u79FB\u52A8\u3000\u3000<b>\u7A7A\u683C</b>\u3000\u8DF3\u8DC3\u3000\u3000\u518D\u6309\u4E00\u6B21\u3000<b>\u4E8C\u6BB5\u8DF3</b>";if(n<15)return"\u7A7A\u4E2D\u518D\u6309\u4E00\u6B21 <b>\u7A7A\u683C</b>\u3000\u8DF3\u5F97\u66F4\u8FDC";if(n<27)return"\u8DF3\u8D77\u8E29\u87F9\uFF0C\u6216\u6309 <b>Shift</b> \u5411\u524D\u51B2\u523A";if(n<36)return"\u5728\u7EA2\u65D7\u5C0F\u5C9B\u843D\u5730\u3000\u6FC0\u6D3B<b>\u68C0\u67E5\u70B9</b>";if(n<49)return"\u5DE6\u4FA7\u85CF\u7740<b>\u6F6E\u6676</b>\u3000\u6A59\u8272\u5706\u76D8\u53EF\u5C06\u4F60\u5F39\u8D77";if(n>83)return"\u7A7F\u8FC7\u7EC8\u70B9\u7684<b>\u91D1\u8272\u5706\u73AF</b>"}else if(We.level===1){if(n<18)return"\u770B\u51C6<b>\u6A2A\u79FB\u6728\u7B4F</b>\u7684\u4F4D\u7F6E\u3000\u7A7F\u8FC7\u84DD\u73AF\u53EF\u83B7\u5F97\u62A4\u76FE";if(n<33)return"<b>\u6A59\u8272\u6728\u677F</b>\u4F1A\u584C\u843D\u3000\u843D\u811A\u540E\u5C3D\u5FEB\u8D77\u8DF3";if(n>54&&n<68)return"\u7A7A\u4E2D\u6309 <b>X</b> \u91CD\u51FB\u3000\u5FEB\u901F\u843D\u5728\u6728\u7B4F\u4E0A"}else if(n<16)return"\u8DF3\u8FC7<b>\u65CB\u8F6C\u6A2A\u6746</b>\u3000\u53F3\u4FA7\u6709\u4E00\u679A\u6F6E\u6676";return We.goal.z-We.p.z>-16?"\u7A7F\u8FC7\u7EC8\u70B9\u7684<b>\u91D1\u8272\u5706\u73AF</b>":""}var jc=0;function kk(){let n=We.p;jc!==n.hp&&(jc=n.hp,Te("life").innerHTML=[0,1,2].map(i=>bi("heart",i<jc?"":"lost")).join("")),Te("money").textContent=We.coins,Te("jewels").textContent=We.gems,Te("meter").style.width=$i(n.z/We.goal.z,0,1)*100+"%",Te("time").textContent=zi?Math.max(0,Ct).toFixed(1)+" s":Mc(We.elapsed),Te("timeBox").classList.toggle("alert",!!zi&&Ct<9),Te("boost").classList.toggle("spent",n.cool>0||n.used),Te("wing").classList.toggle("spent",n.air>0),Te("armor").hidden=!n.shield,Te("toast").hidden=Rc<=We.t;let e=DZ();(e!==vc||!qc)&&(Te("hint").hidden=!e,Te("hint").innerHTML=e,vc=e)}function $Z(){si.audio=!si.audio,ak(),si.audio&&dt.start(),Na()}async function eg(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}}function hs(n){if(!(!n||gi==="loading")){if(si.audio&&dt.start(),n!=="audio"&&dt.play("ui"),n.startsWith("coat")){let e=Number(n.slice(4));if(e*3>jr())return;si.paint=e,Na(),gi==="paused"&&(Ri.hero.recolor(e),Ri.draw(0)),document.querySelector(".skins").outerHTML=_c();return}if(n.startsWith("stage"))return Sa(Number(n.slice(5)),Bt);switch(n){case"home":return Ic();case"audio":return $Z();case"full":return eg();case"pause":return ks();case"help":return CZ();case"close":return Ja();case"map":return gc();case"rush":return Bt=1,gc();case"story":return Bt=0,gc();case"begin":return Sa(si.records[0][2]?0:si.unlock,0);case"retry":return Sa(We.level);case"next":return Sa(We.level+1);case"resume":return Yc();case"quality":return si.low=!si.low,Ri.quality(si.low),Na(),ks()}}}document.addEventListener("click",n=>{let e=n.target.closest("button");e&&!e.disabled?(e.blur(),hs(e.dataset.action)):n.target===Te("overlay")&&st!=="result"&&Ja()});addEventListener("keydown",n=>{let e=n.code;if(!(n.ctrlKey||n.metaKey||n.altKey||gi==="loading")){if(e==="Tab"&&st){let i=Array.from(Te("dialog").querySelectorAll("button:not(:disabled)"));n.preventDefault(),i[(i.indexOf(document.activeElement)+(n.shiftKey?-1:1)+i.length)%i.length]?.focus();return}if(!(n.target?.closest?.("button")&&(e==="Space"||e==="Enter")&&gi!=="play")&&(["Space","ArrowDown","ArrowUp","ArrowRight","ArrowLeft","Enter"].includes(e)&&n.preventDefault(),!n.repeat)){if(e==="KeyM")return hs("audio");if(e==="KeyF")return hs("full");if(e==="Escape"||e==="KeyP")return gi==="play"?ks():Ja();if(e==="Enter"||e==="Space"&&gi==="home"&&!st){!st&&gi==="home"?hs("begin"):st==="pause"?hs("resume"):st==="result"?hs(We.done?We.level<2?"next":"map":"retry"):st==="help"&&Ja();return}gi==="play"&&(Fa.add(e),e==="Space"&&(ls.jump=!0),(e==="ShiftLeft"||e==="ShiftRight")&&(ls.dash=!0),e==="KeyX"&&(ls.dive=!0),e==="KeyC"&&Ri.reset(),e==="KeyR"&&!We.p.dead&&(We.falls++,zi&&(Ct-=4),Ka(We)))}}});addEventListener("keyup",n=>Fa.delete(n.code));addEventListener("blur",()=>{ds(),gi==="play"&&ks()});document.addEventListener("visibilitychange",()=>{document.hidden&&gi==="play"&&ks()});Te("world").addEventListener("pointerdown",n=>{gi==="play"&&(Te("world").setPointerCapture(n.pointerId),zn=[n.clientX,n.clientY,Ri.yaw,Ri.pitch])});addEventListener("pointermove",n=>{zn&&(Ri.yaw=zn[2]-(n.clientX-zn[0])*.006,Ri.pitch=$i(zn[3]+(n.clientY-zn[1])*.018,-2.1,4))});for(let n of["pointerup","pointercancel"])addEventListener(n,()=>zn=null);Te("world").oncontextmenu=n=>n.preventDefault();Te("world").onwheel=n=>{gi==="play"&&(Ri.zoom=$i(Ri.zoom+Math.sign(n.deltaY)*.08,.74,1.54))};var cs=(...n)=>Number(n.some(e=>Fa.has(e)));function ig(){Ri.yaw+=(cs("KeyQ")-cs("KeyE"))*ss*2.4;let n=cs("KeyD","ArrowRight")-cs("KeyA","ArrowLeft"),e=cs("KeyS","ArrowDown")-cs("KeyW","ArrowUp"),i=Math.cos(Ri.yaw),t=Math.sin(Ri.yaw),o={x:n*i+e*t,z:e*i-n*t,...ls};return ls={},o}function dk(n){if(requestAnimationFrame(dk),gi!=="play")return;let e=$i((n-wc)*.001,0,.095);for(wc=n,gr+=e;gr>=ss&&(zl(We,ig()),gr-=ss,zi&&(Ct-=ss),!(We.done||zi&&Ct<=0)););Ri.draw(e),kk(),qc++,(We.done||zi&&Ct<=0)&&AZ(We.done)}requestAnimationFrame(dk);})();
