import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const up=new T.Vector3(0,1,0)
export const PI=Math.PI,TAU=2*PI;
export const {sin,cos}=Math;
export const vec=(x,y,z)=>new T.Vector3(x,y,z)
export function group(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);if(parent)parent.add(g);return g
}
export function put(parent,geo,material,x=0,y=0,z=0){
 const m=new T.Mesh(geo,material);m.position.set(x,y,z);
 m.castShadow=!material.transparent&&!material.isMeshBasicMaterial;m.receiveShadow=true;
 parent.add(m);return m
}
export function std(c,roughness=.75,metalness=0){return new T.MeshStandardMaterial({color:c,roughness,metalness})}
export function lit(c,b=1){return new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(b)})}
export const ball=(p,m,x,y,z,w,h=w,d=w,n=12)=>put(p,new T.SphereGeometry(1,n,Math.ceil(n*.7)).scale(w,h,d),m,x,y,z)
export const box=(p,m,x,y,z,w,h,d)=>put(p,new T.BoxGeometry(w,h,d),m,x,y,z)
export const cyl=(p,m,x,y,z,rt,rb,h,n=18)=>put(p,new T.CylinderGeometry(rt,rb,h,n),m,x,y,z)
export const ring=(p,m,x,y,z,r,t,n=32)=>put(p,new T.TorusGeometry(r,t,7,n),m,x,y,z)
export function pole(p,m,a,b,r=.05,n=8,r2=r){
 const from=vec(...a),to=vec(...b),v=to.clone().sub(from),mid=to.add(from).multiplyScalar(.5);
 const obj=cyl(p,m,...mid.toArray(),r2,r,v.length(),n);obj.quaternion.setFromUnitVectors(up,v.normalize());return obj
}
export function bake(parent,shadows=true){
 const all=new Map();
 parent.updateWorldMatrix(true,true);
 const inv=parent.matrixWorld.clone().invert();
 parent.traverse(o=>{
   if(!o.isMesh)return;
   let geo=o.geometry;
   if(!geo.index)geo=geo.clone();
   else geo=geo.toNonIndexed();
   geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));
   if(!all.has(o.material))all.set(o.material,[]);
   all.get(o.material).push(geo);o.geometry.dispose()
 });
 parent.clear();
 for(const [mat,geos] of all){
   const m=put(parent,mergeGeometries(geos),mat);
   m.castShadow=shadows&&m.castShadow;
   geos.forEach(g=>g.dispose())
 }
 return parent
}
// Mutable indexed triangle batch for terrain, grass and flowers.
export class Batch{
 constructor(){this.v=[];this.i=[];this.uv=[];this.c=[]}
 vert(x,y,z,c,u=0,v=0){this.v.push(x,y,z);this.c.push(c.r,c.g,c.b);this.uv.push(u,v);return this.v.length/3-1}
 quad(a,b,c,d){this.i.push(a,b,c,a,c,d)}
 build(p,mat,cast=true){
  if(!this.i.length)return;
  const g=new T.BufferGeometry();
  for(const [name,data,n] of [['position',this.v,3],['color',this.c,3],['uv',this.uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,n));
  g.setIndex(this.i);g.computeVertexNormals();
  const o=put(p,g,mat);o.castShadow=cast;return o
 }
}
export function glowTexture(){
 const c=document.createElement('canvas');c.width=c.height=96;
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);
 for(let [k,v] of [[0,1],[.12,.66],[.31,.26],[.62,.07],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+v+')');
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96);return new T.CanvasTexture(c)
}
export function glow(p,tex,x,y,z,color,size,opacity=.75){
 const obj=new T.Sprite(new T.SpriteMaterial({map:tex,color,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 obj.position.set(x,y,z);obj.scale.setScalar(size);p.add(obj);return obj
}

