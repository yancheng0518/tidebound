import * as T from 'three'
import {shorePlants,treeLeaves} from './flora.js'
import {SEA,clamp} from './game.js'
import {seed} from './atmosphere.js'
import {sin,cos,PI,TAU,Batch,group,put,bake,std,lit,ball,box,cyl,pole,ring,glow} from './mesh.js'

function materials(assets){
 const cliff=new T.MeshStandardMaterial({map:assets.stone,normalMap:assets.stoneN,normalScale:new T.Vector2(1.4,1.4),roughness:.91,vertexColors:true});
 const lawn=new T.MeshStandardMaterial({map:assets.grass,normalMap:assets.grassN,vertexColors:true,roughness:1});
 lawn.onBeforeCompile=s=>{
   s.uniforms.trail={value:assets.path};
   s.fragmentShader='uniform sampler2D trail;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      vec3 soil=texture2D(trail,vMapUv*1.48).rgb;
      vec3 turf=texture2D(map,vMapUv).rgb*vec3(.46,1.43,.34);
      float weight=smoothstep(.19,.87,vColor.r+(soil.r-.25)*.6+(turf.r-.2)*.65);
      diffuseColor.rgb*=mix(turf,soil*vec3(1.48,1.28,1.),weight)*vColor.g;
   `).replace('#include <color_fragment>','')
 };
 const leaf=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:1});
 const grass=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 const time={value:0};
 grass.onBeforeCompile=s=>{
   s.uniforms.clock=time;
   s.vertexShader='uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    vec3 transformed=position;
    transformed.x+=uv.y*(.045+.042*sin(position.z*1.4+position.x*.43+clock*2.6));
   `)
 };
 return {cliff,lawn,leaf,grass,time}
}
function rock(b,x,y,z,w,h,d,r,c,n=9){
 const sx=r()*.3-.15,sz=r()*.3-.15;
 let at=b.v.length/3;
 for(let j=0;j<4;j++){
   const t=[0,.23,.85,1][j],q=[.94,1,.85,.58][j];
   for(let i=0;i<=n;i++){
     const a=i/n*TAU,l=q*(.88+.22*r());
     const vx=x+w*(l*cos(a)+t*sx),vz=z+d*(l*sin(a)+t*sz);
     const u=i*5*w/n;
     const col=c.clone().multiplyScalar((.55+t*.55)*(.75+r()*.41));
     b.vert(vx,y+h*(t+(r()-.5)*.12),vz,col,u/4,t*h/4);
     const k=at+j*(n+1)+i;
     if(j&&i)b.quad(k-n-2,k-1,k,k-n-1);
     if(j===3&&i>1)b.i.push(at+3*(n+1),k,k-1)
   }
 }
}
function stack(cliff,cap,p,r){
 const {x,y,z,w,l,land}=p, a=w/2,b=l/2;
 const n=land?64:34,hh=y-SEA+.8,shape=land?.5:.82;
 const profile=[];
 const shift=r()*5;
 const stone=new T.Color(0xb6bec9);
 for(let i=0;i<=n;i++){
   const u=i/n*TAU,k=land?1+.012*sin(u*7+shift)+.012*cos(u*13):1+.11*sin(u*4+shift)+.09*cos(u*7+shift)+.08*r();
   profile.push([Math.sign(cos(u))*Math.abs(cos(u))**shape*a*k,Math.sign(sin(u))*Math.abs(sin(u))**shape*b*k]);
 }
 profile[n]=profile[0];
 let start=cliff.v.length/3;
 const heights=[0,.18,.48,.78,1-.42/hh,1-.15/hh,1];
 for(let j=0;j<heights.length;j++){
   const t=heights[j];
   for(let i=0;i<=n;i++){
     const [u,v]=profile[i];
     const rad=[1.1,1.035,.97,1,1.04,1.022,.978][j]+(j===6?0:(r()-.48)*(j>3?.033:.14));
     const py=y+(t-1)*hh+(j===6?-.044:(r()-.5)*(j>3?.14:.54));
     const tint=stone.clone().multiplyScalar((.75+r()*.54)*(j===6?.48:j===5?.69:py<SEA+1?.48:1));
     if(j>=5)tint.multiply(new T.Color(.66,.95,.42));
     const k=cliff.vert(x+u*rad,py,z+v*rad,tint,i/n*(a+b)*.85,py*.24);
     if(i&&j)cliff.quad(k-n-2,k-1,k,k-n-1);
   }
 }
 const rings=land?14:3;
 for(let j=0;j<=rings;j++){
   const t=(j+.01)/(rings+.01);
   for(let i=0;i<=n;i++){
     const [u,v]=profile[i],px=x+t*u,pz=z+t*v;
     const path=land?clamp(1.27-Math.abs(u*t-.28*sin(pz*1.4))*.67+r()*.27-.18,0,1):0;
     const shade=land?(1.08-.28*t+.18*r()):.36+r()*.33;
     const k=cap.vert(px,y+(r()-.5)*.04-(j===rings?.05:0),pz,new T.Color(path,shade,1),px/4,pz/4);
     if(i&&j)cap.quad(k-n-2,k-n-1,k,k-1);
   }
 }
 // Eroded basalt columns break up the sides and water line.
 const count=land?Math.round(w*2.7):18;
 for(let i=0;i<count;i++){
   const [u,v]=profile[Math.floor(r()*n)];
   const sc=(land?.2:.38)+r()*.22, size=Math.min(a,b)*sc;
   const tall=land?hh*(.22+r()*.66):hh*(.26+r()*.73);
   rock(cliff,x+u*.96,SEA-.69,z+v*.96,size*.76,tall,size*.73,r,stone,land?7:6);
 }
}
function sprigs(grass,flowers,p,r){
 const area=p.l*p.w,green=new T.Color(),tip=new T.Color(),petal=new T.Color();
 for(let i=0;i<area*23;i++){
   const u=r()-.5,v=r()-.5,x=p.x+u*p.w,z=p.z+v*p.l;
   if((2*u)**4+(2*v)**4>.953)continue;
   if(Math.abs(u*p.w-.28*sin(z*1.4))<1.26+r()*.39&&r()>.055)continue;
   if(p.start&&Math.abs(u*p.w)<.76)continue;
   const density=.69+.28*sin(x*3+z*.89)+.21*sin(z*5.9),height=(.12+r()*.26)*density;
   green.setHSL(.182+r()*.065,.58,.078+r()*.04);
   tip.setHSL(.155+r()*.09,.64,.29+r()*.24);
   for(let j=0;j<6;j++){
     const a=TAU*r(),rx=x+(r()-.5)*.28,rz=z+(r()-.5)*.28;
     const w=.01+r()*.016,dx=w*cos(a),dz=w*sin(a),h=height*(.65+r()*.76);
     const k=grass.vert(rx-dx,-.032+p.y,rz-dz,green);
     grass.vert(rx+dx,p.y-.032,rz+dz,green);
     grass.vert(rx+dz*4,p.y+h,rz-dx*4,tip,0,1);
     grass.i.push(k,k+1,k+2);
   }
   if(r()>.166)continue;
   const py=p.y+height*1.26+.08;
   const k=grass.vert(x-.012,p.y,z,green);grass.vert(x+.012,p.y,z,green);grass.vert(x,py,z,tip,0,1);grass.i.push(k,k+1,k+2);
   petal.set([0xffd126,0xfff1c9,0xfffbef,0xff9316,0xfa5831,0xcc98fc][Math.floor(r()*6)]).multiplyScalar(1.35);
   const size=.046+r()*.064;
   for(let j=0;j<5;j++){
     const a=j*TAU/5,dx=cos(a)*size,dz=sin(a)*size;
     const k=flowers.vert(x,py,z,new T.Color(0xffad12));
     flowers.vert(x+dx-dz*.45,py+.018+r()*.025,z+dz+dx*.45,petal);
     flowers.vert(x+dx+dz*.45,py+.028,z+dz-dx*.45,petal);
     flowers.i.push(k,k+1,k+2)
   }
 }
}
function lighthouse(root,island,assets,level,anim){
 const g=group(root,island.x,island.y,island.z),white=std(0xfff0cf),red=std(0xbb3120),black=std(0x243948,.39,.32),warm=lit(0xffdf8a,3);
 for(const [mat,scale] of [[white,.2],[red,.29]]){
   mat.map=assets.stone;mat.normalMap=assets.stoneN;mat.normalScale.set(.115,.115);
   mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
     vec3 grime=texture2D(map,vMapUv*vec2(3.,2.5)).rgb;
     diffuseColor.rgb*=mix(vec3(.76),grime*1.83,${scale});
   `)}
   mat.customProgramCacheKey=()=>String(scale)
 }
 const cylinder=(m,h,a,b,y,n=36)=>cyl(g,m,0,y,0,a,b,h,n);
 cylinder(black,.54,2.32,2.54,.21);
 cylinder(white,11,1.38,2.1,5.85);
 for(let y of [4,8]){const radius=2.105-(y-.35)*.065;cylinder(red,1.9,radius-.06,radius+.073,y)}
 for(let i=0;i<8;i++){
   const a=i*PI*.5,y=i*1.28+1.48,d=2.16-(y-.35)*.065;
   const window=group(g,d*sin(a),y,d*cos(a));window.rotation.y=a;
   box(window,black,0,0,0,.56,.96,.17);box(window,warm,0,0,.09,.34,.75,.03)
 }
 cylinder(black,.36,2.07,1.6,11.42);cylinder(white,.21,2.14,2.14,11.7);
 for(let y of [12.23,12.69])ring(g,black,0,y,0,2.01,.04).rotation.x=PI/2;
 for(let i=0;i<16;i++){const a=i/16*TAU;cyl(g,black,cos(a)*2,12.23,sin(a)*2,.038,.041,.96)}
 cylinder(red,.68,1.24,1.34,12.1);
 cylinder(warm,1.7,1.09,1.09,13.19);
 for(let i=0;i<10;i++){const a=i*TAU/10;cyl(g,black,cos(a)*1.12,13.2,sin(a)*1.12,.06,.06,1.85)}
 cylinder(black,.18,1.48,1.48,14.09);
 cylinder(red,1.29,.27,1.66,14.81);cylinder(black,1.26,.045,.075,15.82);
 ball(g,red,0,16.48,0,.13);
 const hut=group(g,-2.55,0,.37);
 box(hut,white,0,1.42,0,3.8,2.84,4.6);
 for(let s of [-1,1])box(hut,red,s*1.04,3.26,0,2.54,.24,5.2).rotation.z=-s*.43;
 const triangle=new T.Shape();triangle.moveTo(-2.02,0);triangle.lineTo(0,.98);triangle.lineTo(2.02,0);triangle.closePath();
 put(hut,new T.ExtrudeGeometry(triangle,{depth:4.6,bevelEnabled:false}),white,0,2.77,-2.3);
 box(hut,black,-.44,1.04,2.33,.92,2.18,.1);
 box(hut,black,.72,1.65,2.33,.95,1.05,.1);
 box(hut,warm,.72,1.65,2.39,.73,.85,.1);
 box(hut,black,.72,1.65,2.48,.056,.86,.06);
 box(hut,black,.72,1.65,2.48,.73,.04,.06);
 bake(g,false);
 glow(g,assets.glow,0,13.23,0,0xffbe52,level?11:6);
 const beacon=group(g,0,13.2,0);
 const beam=new T.ShaderMaterial({transparent:true,uniforms:{power:{value:level===2?.15:level===1?.048:.017}},blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:'varying float t;void main(){t=clamp((position.y+16.)/32.,0.,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying float t;uniform float power;void main(){gl_FragColor=vec4(1.,.9,.68,power*pow(1.-t,1.65));}'
 });
 cyl(beacon,beam,16,0,0,3.3,.52,32,32).rotation.z=-PI/2;
 anim.push(t=>beacon.rotation.y=t*.61)
}
function trees(parent,isles,r){
 const centers=[];
 const leaves=[0x36541a,0x455b11,0x5a7824,0x214622].map(c=>std(c)),trunk=std(0x67452e);
 for(let p of isles){
   if(!p.far||p.tower||p.w<7||p.y<0)continue;
   for(let j=0;j<p.w*.39;j++){
     const x=p.x+(r()-.5)*p.w*.72,z=p.z+(r()-.5)*p.l*.64;
     const size=.46+r()*1.35;
     pole(parent,trunk,[x,p.y-.6,z],[x+.32,p.y+size*1.86,z],.145*size,6,.05);
     for(let i=0;i<8;i++){
       const dx=(r()-.45)*size*1.2, dz=(r()-.5)*size;
       const m=leaves[Math.floor(r()*4)];
       const o=put(parent,new T.DodecahedronGeometry(size*(.28+r()*.48),0),m,x+dx+.26,p.y+(1.54+r()*.68)*size,z+dz);
       o.scale.y=.72;centers.push([...o.position.toArray(),o.geometry.parameters.radius]);
     }
   }
 }
 bake(parent,false);treeLeaves(parent,centers)
}
export function islands(scene,g,a,anim){
 const r=seed(77+g.level*17),mat=materials(a),isles=g.ground.filter(p=>p.type==='land').map(p=>({...p,land:true}));
 function far(x,d,y,w,l,tower=false){const p={x,z:-d,y,w,l,far:true,tower};isles.push(p);return p}
 const first=far(g.level===1?-22:22,48,2.2,13,15,true);
 const end=far(g.goal.x+6,-g.goal.z+12,g.goal.y+.6,17,14,true);
 for(let sign of [-1,1]){
   for(let i=0;i<17;i++){
     const d=-24+i*13+r()*9, close=r()>.52;
     let x=(close?23+r()*15:40+r()*23)*sign;
     if(Math.hypot(x-first.x,d-48)<19)x+=sign*19;
     let h=close?1+r()*13:7+r()*26;
     if(sign===1&&g.level!==1)h*=.18; else if(sign===-1&&g.level===1)h*=.13;else h*=.67;
     far(x,d,h,close?8+r()*9:14+r()*24,11+r()*18);
   }
   for(let j=0;j<10;j++)far(sign*(56+r()*33),j*25-36,(7+r()*27)*(sign===(g.level===1?-1:1)?.27:1),17+r()*27,18+r()*22);
   for(let j=0;j<25;j++)far(sign*(13+r()*19),r()*166,-3+r()*2.82,1+r()*6,1+r()*6);
 }
 for(let j=0;j<9;j++)far((r()-.5)*118,-g.goal.z+39+r()*43,r()*10+.3,11+r()*22,16+r()*26);
 const cliff=new Batch(),cap=new Batch(),plants=new Batch(),flowers=new Batch();
 for(let p of isles){
   stack(cliff,cap,p,r);
   if(p.land)sprigs(plants,flowers,p,r);
 }
 cliff.build(scene,mat.cliff,true);cap.build(scene,mat.lawn,true);
 plants.build(scene,mat.grass,false);flowers.build(scene,mat.leaf,false);
 anim.push(t=>mat.time.value=t);
 lighthouse(scene,first,a,g.level,anim);lighthouse(scene,end,a,g.level,anim);
 trees(group(scene),isles,r);shorePlants(scene,isles);
 return isles
}

