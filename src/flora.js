import * as T from 'three'
import {seed} from './atmosphere.js'
import {Batch,TAU,sin,cos} from './mesh.js'
// Faceted, bent coastal leaves with a paler midrib and occluded base.
function leaf(b,x,y,z,dx,dy,dz,width,col){
 const v=Math.hypot(dx,dz)||.001,u=dz*width/v,w=-dx*width/v;
 const a=b.vert(x,y,z,col.clone().multiplyScalar(.22));
 const mid=col.clone().multiplyScalar(.79);
 b.vert(x+dx*.49-u,y+dy*.7,z+dz*.49-w,mid);
 b.vert(x+dx*.51,y+dy*.76+.02,z+dz*.51,col);
 b.vert(x+dx*.49+u,y+dy*.7,z+dz*.49+w,mid);
 b.vert(x+dx,y+dy,z+dz,col.clone().multiplyScalar(1.42));
 b.i.push(a,a+1,a+2,a,a+2,a+3,a+1,a+4,a+2,a+2,a+4,a+3)
}
export function shorePlants(scene,isles){
 const r=seed(1497),foliage=new Batch(),pebbles=new Batch();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
 const green=new T.Color(),pebble=new T.Color();
 for(const p of isles){
   if(!p.land&&!p.tower&&(p.y<-.4||Math.abs(p.x)>36))continue;
   const n=p.land?p.w*8:p.w*3;
   for(let i=0;i<n;i++){
     const a=TAU*r(),s=p.land?.5:.84;
     const xx=Math.sign(cos(a))*Math.abs(cos(a))**s,zz=Math.sign(sin(a))*Math.abs(sin(a))**s;
     const rad=p.land?.915+.086*r():.77+r()*.14;
     const x=p.x+xx*p.w*.5*rad,z=p.z+zz*p.l*.5*rad;
     if(p.land&&Math.abs(x-p.x)<1.85)continue;
     const size=(p.land?.35:.69)*(.57+r()*.98);
     green.setHSL(.18+r()*.106,.56+r()*.25,.13+r()*.2);
     for(let j=0;j<11;j++){
       let t=r()*TAU,d=size*(.23+r()*.75);
       leaf(foliage,x,p.y-.074,z,d*cos(t),size*(.31+r()*.93),d*sin(t),size*(.08+r()*.12),green);
     }
     if(!p.land||r()>.52)continue;
     const length=r()*1.5+.22;
     for(let j=0;j<length;j+=.074){
       const d=(1-j/length)*.22+.076;
       const bx=p.x+xx*p.w*.535+sin(j*6)*.05,bz=p.z+zz*p.l*.535+cos(j*6)*.063;
       const t=r()*TAU;
       const c=green.clone().multiplyScalar(.38+r()*.98);
       leaf(foliage,bx,p.y-j,bz,d*cos(t),-(.14+r()*.12),d*sin(t),d*.5,c)
     }
   }
   if(!p.land)continue;
   for(let i=0;i<p.w*p.l*1.4;i++){
     const u=(r()-.5)*.962,v=(r()-.5)*.962;
     if((u*2)**4+(v*2)**4>.91)continue;
     const x=p.x+p.w*u,z=p.z+v*p.l,h=p.y;
     const rad=(Math.abs(u)*p.w>1.4?.19:.073)*(.24+r());
     pebble.setHSL(.1+r()*.07,.09+r()*.16,.28+r()*.37);
     const k=pebbles.vert(x,h+rad*.56,z,pebble);
     for(let j=0;j<6;j++){
       const a=TAU*j/6;
       pebbles.vert(x+rad*cos(a)*(.66+r()*.65),h-.023,z+rad*sin(a)*.76,pebble.clone().multiplyScalar(.29));
       pebbles.i.push(k,k+1+(j+1)%6,k+1+j)
     }
   }
 }
 foliage.build(scene,mat,true);pebbles.build(scene,mat,false)
}
// Each tree silhouette is broken up by small, differently lit sprays.
export function treeLeaves(scene,centers){
 const b=new Batch(),r=seed(673);
 for(const [x,y,z,w] of centers){
   if(Math.abs(x)>54)continue;
   for(let j=0;j<21;j++){
     const a=r()*TAU,h=r()*2-1,d=Math.sqrt(1-h*h);
     const u=x+w*d*cos(a),v=y+w*h*.71,f=z+w*d*sin(a);
     const c=new T.Color().setHSL(.19+r()*.12,.46+r()*.37,.16+r()*.1+.046*h);
     const k=b.vert(u,v,f,c.clone().multiplyScalar(.67));
     b.vert(u+w*(r()-.5),v+.32*w,f+w*(r()-.5),c);
     b.vert(u+w*(r()-.5),v-.18*w,f+w*(r()-.5),c);
     b.i.push(k,k+1,k+2)
   }
 }
 b.build(scene,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),false)
}

