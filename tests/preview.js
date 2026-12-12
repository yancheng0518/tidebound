import {View} from '../src/render.js'
import {create} from '../src/game.js'
const v=new View(document.querySelector('canvas'))
window.go=async (level=0,i=0,yaw=0,pitch=0)=>{
 await v.ready;
 if(!v.g||level!==v.g.level)v.setup(create(level));
 const g=v.g,p=g.ground[i];
 g.p.x=p.x;g.p.y=p.y;g.p.z=p.z+(i?0:1.4);g.p.ground=p;
 v.reset();v.yaw=yaw;v.pitch=pitch;
 for(let j=0;j<3;j++){g.t+=.04;v.draw(.04)}
 return v.renderer.info.render
}
window.view=v

