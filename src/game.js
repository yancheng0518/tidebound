// Coordinates in metres: +Y up, forward is -Z. Simulation always advances by 1/120 s.
export const DT=1/120, SEA=-3.5;
export const titles=['风铃海岬','落日峡湾','星灯长夜'];
export const targets=[38,48,56];
export const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
export const mix=(a,b,t)=>a+(b-a)*t;
const {hypot,abs,sin,cos,PI}=Math;
export function layout(level){
  const ground=[], items=[], foes=[], rotors=[];
  function add(x,d,y,w=5,l=5,type='land',props={}){
    let o={i:ground.length,x,z:-d,y,w,l,type,bx:x,by:y,bz:-d,drop:0,down:0,...props};
    ground.push(o);return o;
  }
  const side=(x,d,y,w=4,l=4,type='land',props={})=>add(x,d,y,w,l,type,{side:true,...props});
  function item(p,type,x=0,z=0,y=1){items.push({p,type,x,z,y,taken:false})}
  const gem=(p,x,z)=>item(p,'gem',x,z,1.25);
  const crab=(p,z=0,a=.85)=>foes.push({p,z,range:p.w*.33,freq:a,dead:false});
  const gate=(p)=>item(p,'ring',0,0,1.6);
  const rotor=(p,rate)=>rotors.push({p,rate,r:p.w*.44});
  const check=(x,d,y)=>add(x,d,y,7,7,'land',{check:true});
  const pad=(x,d,y)=>add(x,d,y,4.6,4.6,'spring');
  const raft=(x,d,y,amp=2,rate=1)=>add(x,d,y,4.6,4.6,'raft',{amp,rate});
  const sink=(x,d,y)=>add(x,d,y,4.1,4.1,'sink');
  const finish=(x,d,y)=>add(x,d,y,10,9,'land',{goal:true});
  add(0,0,0,11,12,'land',{start:true});
  if(level===0){
    add(0,10,.3,6.5,6);
    gem(add(2,18,1,6,6));
    crab(add(5,26,1.25,7,6));
    item(side(10,19,2),'shield');
    check(4,35,1.5);
    add(-1,42,1.9,5,5,'wood');
    gem(side(-8,43,3.3));
    pad(-3,50,2);
    add(-3,59,5.4,7,7);
    raft(0,67,4.6,1.4,.95);
    crab(check(3,76,3),-1.9);
    gem(side(10,79,4.4,4.4,4.4,'wood'));
    add(4,85,3.5,5.5,5.5);
    add(0,93,4.2,5.5,6,'wood');
    finish(-2,103,4.6);
  }else if(level===1){
    raft(0,10,0,2.7,.94);
    gate(add(0,17,.25,5.5,5,'wood'));
    sink(-3,24,.8);
    gem(side(-9,24,2));
    sink(-4,31,1.3);
    check(-2,39,2);
    pad(2,46,2);
    gem(side(8,51,6,4.8,5,'wood'));
    crab(add(1,56,5,7,7),0,1.25);
    raft(-2,64,4.5,3.6,1.12);
    raft(-4,71,4,-3.3,1.12);
    item(side(-11,71,5.2),'shield');
    check(-3,80,3.6);
    gate(sink(1,88,3.1));
    sink(3,95,3.6);
    gem(side(10,98,5.4));
    rotor(add(3,103,4,7,7),1.5);
    raft(0,112,4.4,2,.94);
    finish(-4,121,5);
  }else{
    rotor(add(0,11,.5,8,8),1.7);
    gem(side(8,13,1.4));
    sink(2,20,1.1);
    raft(0,28,1.2,3.3,1.22);
    crab(add(-4,36,2,7,6),0,1.4);
    check(-3,45,2);
    pad(1,52,2.4);
    gate(add(1,62,6,6,6,'wood'));
    sink(5,70,5.6);
    gem(side(11.2,73,7,4,4,'wood'));
    raft(4,78,5.2,2.7,1.3);
    rotor(add(1,86,4.8,7,7),-2);
    check(-4,94,4.2);
    item(side(-11,94,5.4),'shield');
    sink(-4,102,4);
    sink(-1,109,4.5);
    rotor(add(3,117,4.8,8,8),2.2);
    raft(5,126,5.3,3.1,1.3);
    gem(side(11,132,6.2));
    pad(3,134,5.2);
    finish(0,144,8.6);
  }
  const route=ground.filter(p=>!p.side);
  route.forEach((p,i)=>{
    if(p.start){for(let j=0;j<3;j++)item(p,'coin',0,-1.2-1.8*j,.95)}
    else if(!p.goal&&!items.some(it=>it.p===p)){
      if(p.type==='spring')item(p,'coin',0,0,3.1);
      else if(p.check){item(p,'coin',0,1.7);item(p,'coin',0,-1.7)}
      else {item(p,'coin',0,1);item(p,'coin',0,-1)}
    }
    if(i>0&&!p.amp&&!route[i-1].amp){
      const from=route[i-1],high=from.type==='spring';
      item(p,'coin',(from.x-p.x)/2,(from.z-p.z)/2,Math.max(from.y-p.y,0)+(high?2.45:2.1))
    }
  });
  return {ground,items,foes,rotors,route,goal:route.at(-1),total:items.filter(o=>o.type==='coin').length}
}
export function inside(p,x,z,extra=.12){
  if(p.down>0)return false;
  const u=abs(x-p.x)/(p.w/2+extra),v=abs(z-p.z)/(p.l/2+extra);
  return p.type==='land'? u**4+v**4<=1 : u<=1&&v<=1
}
export function foePos(f,t){
  return {x:f.p.x+sin(t*f.freq+f.p.i*1.75)*f.range,y:f.p.y,z:f.p.z+f.z}
}
export function create(level=0,send=()=>{}){
  const g={...layout(level),level,send,t:0,elapsed:0,coins:0,gems:0,hits:0,falls:0,defeated:0,done:false,cp:null,p:null};
  g.cp=g.ground[0];respawn(g,true);return g
}
export function respawn(g,first=false){
  const p=g.cp;
  g.p={x:p.x,y:p.y,z:p.z+(p.start?1.4:.6),vx:0,vy:0,vz:0,face:0,hp:3,ground:p,grace:.1,buffer:0,air:0,dash:0,cool:0,used:false,dive:false,inv:first?0:2,shield:false,knock:0,dead:0,walk:0,spring:0};
  if(!first)g.send('respawn')
}
function hurt(g,dx,dz){
  const p=g.p;if(p.inv>0||p.dead>0)return;
  if(p.shield){p.shield=false;p.inv=1.2;g.send('shield');return}
  g.hits++;p.inv=1.8;p.hp--;g.send('hurt');
  if(!p.hp){die(g);return}
  const scale=4/(hypot(dx,dz)||1);
  p.vx=dx*scale;p.vz=dz*scale;p.vy=6.5;p.ground=null;p.knock=.2;p.dash=0
}
function die(g){
  g.p.dead=.68;g.falls++;g.send('fall')
}
function approach(current,target,acc){return current+clamp(target-current,-acc,acc)}
export function tick(g,input){
  if(g.done)return;
  const dt=DT, p=g.p;
  g.t+=dt;g.elapsed+=dt;
  for(const f of g.ground){
    const old=f.x;
    if(f.amp){f.x=f.bx+f.amp*sin(g.t*f.rate);if(p.ground===f)p.x+=f.x-old}
    if(f.drop>0&&(f.drop-=dt)<=0){
      f.down=2.6;g.send('crumble',f);
      if(p.ground===f){p.ground=null;p.grace=.12}
    }else if(f.down>0)f.down-=dt;
  }
  if(p.dead>0){if((p.dead-=dt)<=0)respawn(g);return}
  for(let k of ['inv','knock','grace','buffer','cool','dash','spring'])p[k]=Math.max(0,p[k]-dt);
  const ax=input.x||0, az=input.z||0, len=hypot(ax,az);
  if(input.jump)p.buffer=.145;
  if(p.ground){p.grace=.105;p.air=0;p.used=false}
  if(p.knock<=0){
    if(len>.05&&p.dash<=0)p.face=Math.atan2(-ax,-az);
    if(p.buffer>0&&!p.dive&&(p.grace>0||p.air===0)){
      const second=p.grace<=0;
      p.vy=second?10.4:11.2;
      if(second)p.air++;
      p.ground=null;p.grace=p.buffer=p.dash=p.spring=0;
      g.send(second?'double':'jump')
    }
    if(input.dash&&!p.used&&p.cool<=0&&!p.dive){
      p.dash=.175;p.used=true;p.cool=.5;
      p.vx=-sin(p.face)*19;p.vz=-cos(p.face)*19;
      p.vy=Math.max(0,p.vy*.45);g.send('dash')
    }
    if(input.dive&&!p.ground&&!p.dive){p.dive=true;p.dash=0;p.vy=-23;p.vx*=.12;p.vz*=.12;g.send('dive')}
    if(!p.dash){
      const a=p.dive?18:p.ground?58:39;
      const speed=(p.dive?1.2:8)/Math.max(1,len);
      p.vx=approach(p.vx,ax*speed,a*dt);p.vz=approach(p.vz,az*speed,a*dt)
    }
  }
  p.x+=p.vx*dt;p.z+=p.vz*dt;
  if(p.ground&&!inside(p.ground,p.x,p.z))p.ground=null;
  const oldY=p.y;
  if(!p.ground){
    if(!p.dash)p.vy=Math.max(-29,p.vy-30*dt);
    p.y+=p.vy*dt;
    let land=null;
    if(p.vy<=0)for(let f of g.ground){
      if(f.y<=oldY+.01&&f.y>=p.y-.001&&(!land||f.y>land.y)&&inside(f,p.x,p.z))land=f
    }
    if(land){
      const heavy=p.dive;
      p.y=land.y;p.vy=0;p.ground=land;p.air=0;p.used=false;p.dive=false;p.grace=.1;
      if(land.type==='sink'&&land.drop<=0){land.drop=1.15;g.send('shake',land)}
      if(land.type==='spring'){
        p.vy=19.5;p.spring=1.26;p.grace=0;p.buffer=0;p.ground=null;g.send('spring')
      }else g.send('land',heavy);
      if(heavy)for(let f of g.foes){
        const a=foePos(f,g.t);
        if(!f.dead&&hypot(a.x-p.x,a.z-p.z,a.y-p.y)<3){f.dead=true;g.defeated++;g.send('stomp',a)}
      }
      if(land.check&&land.z<g.cp.z){
        g.cp=land;p.hp=3;g.send('checkpoint',land)
      }
    }else if(p.y<SEA+.02){die(g);return}
  }else{
    p.walk+=hypot(p.vx,p.vz)*dt;
    if(p.walk>1.55){p.walk=0;g.send('step')}
  }
  for(let it of g.items){
    if(it.taken||it.p.down>0)continue;
    const x=it.p.x+it.x,y=it.p.y+it.y,z=it.p.z+it.z;
    const r=it.type==='ring'?1.6:1.08;
    if(hypot(x-p.x,z-p.z,Math.max(0,abs(y-p.y-.88)-.5))<r){
      it.taken=true;
      if(it.type==='coin'){g.coins++;if(g.coins%10===0)p.hp=Math.min(3,p.hp+1)}
      if(it.type==='gem')g.gems++;
      if(it.type==='shield')p.shield=true;
      if(it.type==='ring'){p.air=0;p.used=false;p.cool=0;p.shield=true}
      g.send(it.type,{x,y,z})
    }
  }
  for(let f of g.foes){
    if(f.dead)continue;
    const a=foePos(f,g.t),dx=p.x-a.x,dz=p.z-a.z;
    if(hypot(dx,dz)<.94&&p.y>a.y-.15&&p.y<a.y+.91){
      if((p.vy<0&&oldY>a.y+.43)||p.dash||p.dive){
        f.dead=true;g.defeated++;g.send('stomp',a);
        if(!p.dash){p.ground=null;p.vy=10;p.air=0;p.used=false;p.grace=0;p.dive=false}
      }else hurt(g,dx,dz)
    }
  }
  for(let h of g.rotors){
    const dx=p.x-h.p.x,dz=p.z-h.p.z,t=g.t*h.rate;
    if(hypot(dx,dz)<h.r+.28&&abs(dx*sin(t)+dz*cos(t))<.46&&p.y-h.p.y<.87&&p.y>=h.p.y-.1)hurt(g,dx,dz)
  }
  if(p.ground===g.goal&&hypot(p.x-g.goal.x,p.z-g.goal.z)<2.2){
    g.done=true;g.send('finish')
  }
}

