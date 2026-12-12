import * as T from 'three'
import {foePos} from './game.js'
import {seed} from './atmosphere.js'
import {PI,TAU,sin,cos,vec,put,group,bake,std,lit,box,cyl,ball,pole,ring,glow} from './mesh.js'

function palette(a){
 const wood=new T.MeshStandardMaterial({map:a.timber,normalMap:a.timberN,color:new T.Color(1.46,1.11,.81),roughness:.89});
 return {wood,post:std(0x805233),rope:std(0xd6b77f),iron:std(0x243948,.33,.65),cream:std(0xffefd2),orange:std(0xfd6314),red:std(0xb42220),
    gold:std(0xffb414,.27,.66),glass:std(0x20cdef,.19,.28),cyan:lit(0x58faff,2.25),hot:lit(0xff5b1a,2),white:lit(0xffef99,2.5),a}
}
function fence(g,m,x,z,len){
 for(let j of [-1,1]){
   const dz=z+len*.5*j;
   cyl(g,m.post,x,.36,dz,.088,.115,1.12,10);
   for(let k=0;k<4;k++)cyl(g,m.rope,x,.65+k*.042,dz,.113,.113,.032,10);
   cyl(g,m.iron,x,.92,dz,.107,.109,.055);
 }
 const points=[vec(x,.72,z-len/2),vec(x,.45,z),vec(x,.72,z+len/2)];
 put(g,new T.TubeGeometry(new T.CatmullRomCurve3(points),14,.038,6,false),m.rope);
}
function planks(scene,p,m,anim){
 const b=group(scene,p.x,p.y,p.z);
 const {w,l,type}=p, sink=type==='sink',raft=type==='raft',spring=type==='spring';
 const trim=sink?m.orange:raft?m.cyan:m.iron;
 const deck=box(b,m.wood,0,-.15,0,w,.3,l);
 if(sink)deck.material=new T.MeshStandardMaterial({map:m.a.timber,color:0xff8047});
 for(let sign of [-1,1]){
   const x=sign*(w*.5-.24);
   box(b,m.post,x,-.4,0,.26,.37,l+.19);
   box(b,trim,x,.014,0,.12,.024,l);
   box(b,trim,0,-.19,sign*(l*.5+.01),w,.115,.045);
   if(!raft&&!sink){
     for(let j of [-1,1]){
       const z=j*(l*.5-.32);
       cyl(b,m.post,x,-(p.y+3.74)/2,z,.172,.203,p.y+4.18,9);
       cyl(b,m.rope,x,-.58,z,.191,.196,.18,9);
       pole(b,m.post,[x,-2.4,z],[x,-.27,-z],.105)
     }
     if(!spring)fence(b,m,x,0,l-.64);
   }else{
     box(b,m.iron,x,-.49,0,.57,.66,l*.93);
     for(let j of [-1,1]){
       box(b,trim,sign*.48,.043,j*.66,.98,.05,.14).rotation.y=sign*(sink?.68:-.68)
     }
   }
 }
 if(spring){
  cyl(b,m.iron,0,.04,0,1.75,1.84,.1,40);
  cyl(b,m.orange,0,.135,0,1.49,1.54,.13,40);
  ring(b,m.white,0,.21,0,1.32,.045).rotation.x=PI/2;
  for(let z of [-.44,.17])for(let s of [-1,1])box(b,m.cream,s*.32,.216,z,.86,.033,.2).rotation.y=-s*.51;
 }
 bake(b);
 if(spring){
   const r=ring(b,m.cyan,0,.23,0,1.72,.047);r.rotation.x=PI/2;
   anim.push(t=>{r.position.y=.27+.27*(1+sin(t*4));r.scale.setScalar(1.02-r.position.y*.31)})
 }
 if(raft||sink)anim.push(t=>{
   b.position.x=p.x+(p.drop>0?sin(t*67)*.067:0);
   b.position.y=p.y-(p.down>0?Math.min(13,(2.6-p.down)**2*23):0);
   b.rotation.z=p.drop>0?sin(t*39)*.034:p.down>0?Math.min(.89,2.6-p.down):0;
   b.visible=p.down<0||p.down>1.9||p.down===0
 })
}
function flag(scene,p,m,anim,g){
 const x=p.x-p.w*.37,z=p.z+.28,base=group(scene,x,p.y,z);
 cyl(base,m.iron,0,1.65,0,.044,.085,3.32);
 cyl(base,m.gold,0,.14,0,.21,.32,.28);
 ball(base,m.white,0,3.36,0,.112);bake(base);
 const cloth=new T.MeshStandardMaterial({color:0xff4921,side:T.DoubleSide});
 const f=put(base,new T.PlaneGeometry(1.32,.8,12,2).translate(.66,0,0),cloth,0,2.81,0),pos=f.geometry.attributes.position;
 const s=glow(base,m.a.glow,0,3.36,0,0xffd66e,1.23);
 anim.push(t=>{
   const active=g.cp.i>=p.i;cloth.color.set(active?0x17dbb6:0xff4e23);
   s.material.color.set(active?0x35ffef:0xffce6e);
   for(let i=0;i<pos.count;i++)pos.setZ(i,sin(pos.getX(i)*5.1-t*6.6)*pos.getX(i)*.14);
   pos.needsUpdate=true
 })
}
function goal(scene,p,m,anim){
 const b=group(scene,p.x,p.y,p.z);
 cyl(b,m.iron,0,.028,0,2.09,2.24,.094,40);
 for(let j of [-1,1]){
   cyl(b,m.gold,j*2.12,1.01,0,.203,.32,2.02);
   ball(b,m.white,j*2.12,2.05,0,.25)
 }
 ring(b,m.gold,0,2.06,0,2.17,.21,64);
 ring(b,m.white,0,2.06,.1,1.98,.061,64);
 for(let k=0;k<12;k++){
  const a=k*TAU/12;
  box(b,m.iron,2.19*sin(a),2.06+2.19*cos(a),0,.25,.47,.51).rotation.z=-a;
  ball(b,m.cyan,2.19*sin(a),2.06+2.19*cos(a),.27,.106)
 }
 bake(b);glow(b,m.a.glow,0,2,0,0xffd05c,6.8,.39);
 const w=group(b,0,2.06,0);
 for(let j=0;j<21;j++){
   const a=j*TAU/21;
   ball(w,m.white,1.64*sin(a),1.64*cos(a),0,.038,.083,.038,6)
 }
 bake(w);anim.push(t=>w.rotation.z=t*.68);
 const ray=new T.MeshBasicMaterial({color:0xffcc63,blending:T.AdditiveBlending,transparent:true,opacity:.18,depthWrite:false});
 cyl(b,ray,0,20,0,.12,.61,34,12)
}
function items(scene,g,m,anim){
 const coins=g.items.filter(it=>it.type==='coin'),proto=group();
 const bright=std(0xffce36,.26,.65);bright.emissive.set(0x9f5101);
 const rim=lit(0xffdf55,1.26);
 cyl(proto,bright,0,0,0,.355,.355,.098,26).rotation.x=PI/2;
 for(let j of [-1,1]){
   ring(proto,rim,0,0,j*.044,.307,.027,24);
   for(let i=0;i<4;i++){
      const geo=new T.OctahedronGeometry(.238);geo.scale(.29,i%2?.66:1,.14);
      put(proto,geo,i%2?rim:m.white,0,0,j*.054).rotation.z=i*PI/4;
   }
   ball(proto,bright,0,0,j*.077,.061,.061,.027,7);
 }
 bake(proto);
 const batch=proto.children.map(o=>{
   const b=new T.InstancedMesh(o.geometry,o.material,coins.length);
   b.frustumCulled=false;b.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(b);return b
 });
 const dummy=new T.Object3D(),sparks=new T.InstancedMesh(new T.OctahedronGeometry(.058),m.white,coins.length);
 sparks.frustumCulled=false;scene.add(sparks);
 anim.push(t=>{
   let n=0,ns=0;
   for(const it of coins){
     if(it.taken||it.p.down>0||Math.abs(g.p.z-it.p.z)>51)continue;
     const x=it.p.x+it.x,y=it.p.y+it.y+sin(t*3+it.p.z+it.z)*.083,z=it.p.z+it.z;
     dummy.position.set(x,y,z);dummy.rotation.set(0,t*2.3+z*.19,.09);dummy.updateMatrix();
     for(let b of batch)b.setMatrixAt(n,dummy.matrix);
     n++;
     if(sin(t*4+z)>.48){
       dummy.position.set(x+cos(t*4+z)*.38,y+sin(t*4+z)*.43,z+.14);
       dummy.updateMatrix();sparks.setMatrixAt(ns++,dummy.matrix)
     }
   }
   for(let b of batch){b.instanceMatrix.needsUpdate=true;b.count=n}
   sparks.count=ns;sparks.instanceMatrix.needsUpdate=true
 });
 for(let it of g.items){
   if(it.type==='coin')continue;
   const gp=group(scene);
   if(it.type==='ring'){
     for(let j of [-1,1])ring(gp,m.cyan,0,0,j*.131,1.59,.055);
     ring(gp,m.iron,0,0,0,1.59,.128);
     for(let i=0;i<8;i++){
       const a=i*TAU/8;
       box(gp,m.gold,1.57*sin(a),1.57*cos(a),0,.17,.35,.38).rotation.z=-a
     }
   }else if(it.type==='gem'){
     const mat=std(0x10fff3,.15,.35);mat.emissive.set(0x007484);mat.flatShading=true;
     put(gp,new T.OctahedronGeometry(.56).scale(.74,1.32,.74),mat);
     ring(gp,m.cyan,0,0,0,.58,.025).rotation.x=1.23;
     for(let i of [-1,1])put(gp,new T.OctahedronGeometry(.1),m.white,0,i*.86,0)
   }else{
     ball(gp,m.glass,0,0,0,.47);
     for(let a of [0,PI/2])ring(gp,m.cyan,0,0,0,.59,.051).rotation.y=a;
   }
   bake(gp);glow(gp,m.a.glow,0,0,0,0x3bffff,it.type==='ring'?5:2.75,.58);
   anim.push(t=>{
     gp.visible=!it.taken&&it.p.down<=0;
     gp.position.set(it.p.x+it.x,it.p.y+it.y+.087*sin(t*3),it.p.z+it.z);
     if(it.type==='ring')gp.rotation.z=t*.89;else gp.rotation.y=t*2.36
   })
 }
}
function crab(scene,f,m,anim){
 const b=group(scene),shell=std(0xe02f15,.35,.18);
 ball(b,shell,0,.38,0,.63,.35,.45);
 ball(b,m.cream,0,.29,.13,.5,.21,.36);
 for(let j of [-1,1]){
  for(let n of [-1,0,1]){
    pole(b,shell,[j*.38,.3,n*.2],[j*.67,.36,n*.29],.08);
    pole(b,m.orange,[j*.67,.36,n*.29],[j*.81,.034,n*.33],.067,6,.022)
  }
  pole(b,m.orange,[j*.36,.34,.23],[j*.65,.49,.5],.098);
  ball(b,shell,j*.66,.55,.55,.2,.22,.16);
  ball(b,m.orange,j*.74,.72,.58,.11,.14,.12);
  ball(b,m.cream,j*.216,.71,.21,.145,.18,.127);
  ball(b,m.iron,j*.216,.716,.312,.076,.093,.056);
 }
 bake(b);anim.push(t=>{
   b.visible=!f.dead;const a=foePos(f,t);
   b.position.set(a.x,a.y+.036*Math.abs(sin(t*14)),a.z);
   b.rotation.y=.36*cos(t*f.freq+f.p.i*1.75);b.rotation.z=sin(t*13)*.054
 })
}
function gulls(scene,m,anim){
 const r=seed(65);
 for(let i=0;i<23;i++){
   const b=group(scene),z=12-r()*199,x=(r()-.5)*63,y=r()*10+8;
   ball(b,m.cream,0,0,0,.087,.078,.28,8);
   const wings=[];
   for(let j of [-1,1]){
     const wing=group(b);wings.push(wing);
     const tri=new T.BufferGeometry();
     tri.setAttribute('position',new T.Float32BufferAttribute([0,0,0,j*.42,.121,-.12,j*.99,-.088,.14,j*.4,.089,.09,0,0,.17],3));
     tri.setIndex([0,1,3,1,2,3,0,3,4]);tri.computeVertexNormals();
     const mat=std(0xffffff);mat.side=T.DoubleSide;put(wing,tri,mat)
   }
   anim.push(t=>{
     const a=i+t*.19;
     b.position.set(x+15*sin(a),y+sin(a*3),z+13*cos(a));
     b.rotation.y=a-PI/2;b.rotation.z=.16;
     wings[0].rotation.z=sin(a*19)*.29;wings[1].rotation.z=-wings[0].rotation.z
   })
 }
}
export function props(scene,g,a,anim){
 const m=palette(a);
 for(let p of g.ground){
   if(p.type!=='land')planks(scene,p,m,anim);
   if(p.check)flag(scene,p,m,anim,g);
   if(p.goal)goal(scene,p,m,anim);
   if(p.start){
     const b=group(scene,0,p.y,p.z);
     for(let j of [1,-1]){fence(b,m,j*3.84,2.4,2.72);fence(b,m,j*3.84,-.32,2.72)}
     bake(b);
   }
 }
 items(scene,g,m,anim);
 for(let f of g.foes)crab(scene,f,m,anim);
 for(let h of g.rotors){
   const b=group(scene,h.p.x,h.p.y+.54,h.p.z);
   cyl(b,m.iron,0,-.17,0,.32,.42,.76);
   cyl(b,m.hot,0,.24,0,.23,.23,.093);
   box(b,m.hot,0,0,0,h.r*2,.167,.167);
   for(let j of [-1,1])for(let k=0;k<5;k++)cyl(b,m.red,h.r*j*(k+1)/5,0,0,.17,.17,.19).rotation.z=PI/2;
   bake(b);anim.push(t=>b.rotation.y=h.rate*t)
 }
 gulls(scene,m,anim)
}

