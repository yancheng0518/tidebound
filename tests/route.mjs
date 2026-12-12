import {tick,create,DT} from '../src/game.js';
export function walk(level,all=false,keyboard=false){
 const events={},g=create(level,(name)=>{events[name]=(events[name]||0)+1});
 const route=all?g.ground.filter(p=>!g.items.some(it=>it.p===p&&it.type==='shield')):g.route.slice();
 const inputs=[],log=[];
 let a=0,takeoff=0;
 function step(c){inputs.push(c);tick(g,c)}
 for(let f=0;f<60*120&&!g.done;f++){
   const p=g.p;
   if(p.dead>0)break;
   if((p.ground||p.spring>1.259)&&a<route.length-1){
     const stand=p.ground||route[a+1];
     if(stand===route[a+1]){
       a++;log.push([stand.i, +g.t.toFixed(2), +p.x.toFixed(1), +p.z.toFixed(1)]);
       if(!p.ground)takeoff=g.t;
     }
   }
   let target=route[Math.min(a+1,route.length-1)];
   const left=p.ground?1.08:Math.max(.02, (p.spring>0?1.15:1.02)-(g.t-takeoff));
   let dx=(target.amp?target.bx+target.amp*Math.sin((g.t+left)*target.rate):target.x)-p.x, dz=target.z-p.z;
   let dist=Math.hypot(dx,dz);
   const controls={x:dx/Math.max(1,dist),z:dz/Math.max(1,dist)};
   if(p.ground&&a<route.length-1){
      const d=target.y-p.y;
      if(dist<(d>1?7.6:8.1)||!((Math.abs(p.x-p.ground.x)<p.ground.w*.36)&&(Math.abs(p.z-p.ground.z)<p.ground.l*.36))){
        controls.jump=true;takeoff=g.t
      }
   }else if(!p.ground&&!p.air&&p.vy<-.25&&(!p.spring||dist>3.9))controls.jump=true;
   if(keyboard){const a=Math.atan2(dz,dx),q=Math.round(a/Math.PI*4)*Math.PI/4;controls.x=dist<.47?0:Math.round(Math.cos(q));controls.z=dist<.47?0:Math.round(Math.sin(q))}
   step(controls)
 }
 return {g,inputs,log,events}
}

