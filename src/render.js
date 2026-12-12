import * as T from 'three'
import {loadAssets,atmosphere} from './atmosphere.js'
import {islands} from './islands.js'
import {props} from './props.js'
import {makeHero} from './hero.js'
import {inside,SEA,clamp} from './game.js'
import {glowTexture,vec,put,lit,ring,PI,sin,cos} from './mesh.js'

const smooth=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
class Spray{
 constructor(scene){
   this.bits=[];
   this.obj=new T.InstancedMesh(new T.OctahedronGeometry(1),lit(0xffffff,1.4),160);
   this.obj.frustumCulled=false;
   scene.add(this.obj);this.tmp=new T.Object3D();
 }
 emit(p,c,n,w=1){
   for(let i=0;i<n;i++){
     let a=Math.random()*6.28,q=(1.1+Math.random()*2.5)*w;
     this.bits.push({x:p.x,y:p.y+.16,z:p.z,vx:sin(a)*q,vy:(.76+Math.random()*4.47)*w,vz:cos(a)*q,
        life:.36+Math.random()*.36,c:new T.Color(c),s:(.029+Math.random()*.089)*w})
   }
   if(this.bits.length>160)this.bits.splice(0,this.bits.length-160)
 }
 update(dt){
   let n=0,o=this.tmp;
   this.bits=this.bits.filter(b=>b.life>0);
   for(let b of this.bits){
     b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vy-=11*dt;b.life-=dt;
     o.position.set(b.x,b.y,b.z);o.rotation.set(b.x,b.life*10,b.z);o.scale.setScalar(b.s*Math.min(1,b.life*4));o.updateMatrix();
     this.obj.setMatrixAt(n,o.matrix);this.obj.setColorAt(n++,b.c)
   }
   this.obj.count=n;this.obj.instanceMatrix.needsUpdate=true;if(n)this.obj.instanceColor.needsUpdate=true
 }
}
export class View{
 constructor(canvas){
   const r=this.renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false});
   r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
   r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;
   this.camera=new T.PerspectiveCamera(57,1,.085,450);
   this.low=false;this.yaw=0;this.pitch=0;this.zoom=1;
   this.resize();addEventListener('resize',()=>this.resize());
   this.ready=loadAssets(r).then(a=>{a.glow=glowTexture();this.assets=a})
 }
 resize(){
   const w=innerWidth,h=innerHeight;
   this.camera.aspect=w/h;
   this.camera.updateProjectionMatrix();
   this.renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((this.low?850000:2200000)/(w*h))));
   this.renderer.setSize(w,h,false)
 }
 quality(low){
   this.low=low;this.resize();this.renderer.shadowMap.enabled=!low;
   if(this.scene)this.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})
 }
 dispose(){
   if(!this.scene)return;
   this.sky.dispose();
   const mats=new Set(),geos=new Set();
   this.scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!o.isSprite)geos.add(o.geometry);if(o.material)mats.add(o.material)});
   mats.forEach(m=>m.dispose());geos.forEach(g=>g.dispose());
   this.renderer.renderLists.dispose();this.scene=null
 }
 setup(g){
   this.dispose();
   this.g=g;this.anim=[];
   const scene=this.scene=new T.Scene();
   const list=islands(scene,g,this.assets,this.anim);
   this.sky=atmosphere(scene,this.assets,list,g.level);
   props(scene,g,this.assets,this.anim);
   this.fx=new Spray(scene);
   this.hero=makeHero();scene.add(this.hero.root);
   this.shadow=put(scene,new T.PlaneGeometry(2.15,2.15).rotateX(-PI/2),new T.MeshBasicMaterial({map:this.assets.glow,transparent:true,color:0x050b16,opacity:.91,depthWrite:false}));
   this.marker=ring(scene,lit(0x82fff8,1.9),0,0,0,.39,.027);this.marker.rotation.x=PI/2;
   this.reset()
 }
 reset(){
   this.yaw=0;this.pitch=0;this.zoom=1;
   const p=this.g.p;this.lastHeight=this.cy=p.y;this.cx=p.x;this.cz=p.z;
   this.hero.root.rotation.y=p.face;this.wobble=0
 }
 event(name,a){
   const p=this.g.p;
   if(name==='respawn')this.reset();
   if(name==='hurt'||name==='land'&&a)this.wobble=.139;
   const args={jump:[0xffeac8,8,.58],double:[0x35ecff,17,.74],stomp:[0xff6a32,22],spring:[0xffaf36,29],gem:[0x41faff,26],coin:[0xffcf33,10,.63],shield:[0x64cfff,18],ring:[0x41faff,27],hurt:[0xff4937,26],fall:[0xcaffff,36,1.5],checkpoint:[0x48ffee,32],finish:[0xffd445,94,1.7],crumble:[0xac7335,22]};
   if(name==='land'&&a)this.fx.emit(p,0xffda92,34);
   if(args[name])this.fx.emit(a?.x!==undefined?a:p,...args[name])
 }
 draw(dt){
   const g=this.g,p=g.p,r=this.renderer,cam=this.camera,t=g.t;
   const h=this.hero;
   h.root.position.set(p.x,p.y,p.z);
   h.root.rotation.y+=Math.atan2(sin(p.face-h.root.rotation.y),cos(p.face-h.root.rotation.y))*(1-Math.exp(-dt*19));
   h.root.visible=!(p.inv>0&&Math.floor(t*14)%4===1)&&p.dead<.001;
   h.update(dt,{time:t,speed:Math.hypot(p.vx,p.vz),vy:p.vy,grounded:!!p.ground,dash:p.dash>0,dive:p.dive,invincible:p.inv>0,airJumps:p.air,shield:p.shield});
   let bottom=null;
   for(let f of g.ground)if(inside(f,p.x,p.z,0)&&p.y>f.y-.06&&(!bottom||f.y>bottom.y))bottom=f;
   this.shadow.visible=!!bottom;
   this.marker.visible=!!bottom&&!p.ground&&p.y>bottom.y+.3;
   if(bottom){
     this.shadow.position.set(p.x,bottom.y+.046,p.z);
     this.shadow.material.opacity=.96-clamp((p.y-bottom.y)*.083,0,.5);
     this.marker.position.set(p.x,bottom.y+.068,p.z)
   }
   if(p.dash||p.dive)this.fx.emit({x:p.x,y:p.y+.34,z:p.z},0x55deff,3,.69);
   this.fx.update(dt);
   if(p.ground)this.lastHeight=p.y;
   const floorY=Math.max(this.lastHeight-1.55,p.y);
   this.cy=smooth(this.cy,floorY>this.lastHeight?this.lastHeight+(floorY-this.lastHeight)*.66:floorY,7.6,dt);
   this.cx=smooth(this.cx,p.x,15,dt);this.cz=smooth(this.cz,p.z,16,dt);
   const yaw=this.yaw,x=sin(yaw),z=cos(yaw);
   const spring=clamp((p.y-this.lastHeight)*.19,0,1);
   const dist=7.55*this.zoom, uplift=(4.5+spring*1.77+this.pitch)*this.zoom;
   this.wobble*=Math.exp(-dt*12);
   cam.position.set(this.cx+dist*x,this.cy+uplift+this.wobble*sin(t*75),this.cz+dist*z);
   // Keep the camera clear of higher terrain when approaching from below.
   for(const f of g.ground)if(inside(f,cam.position.x,cam.position.z,.45)&&cam.position.y<f.y+.55)cam.position.y=f.y+.55;
   cam.lookAt(this.cx-x*3.4,this.cy+1.79+spring*.12,this.cz-z*3.4);
   cam.fov=smooth(cam.fov,(cam.aspect<1.1?69:60)+(p.dash?7:0),10,dt);cam.updateProjectionMatrix();
   for(let fn of this.anim)fn(t,dt);
   this.sky.update(cam,p,t);r.render(this.scene,cam)
 }
}

