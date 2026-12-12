import {walk} from './route.mjs';
import {tick,create,DT} from '../src/game.js';
import assert from 'node:assert/strict';
for(let level=0;level<3;level++)for(let all of [false,true]){
 let {g,inputs,log,events}=walk(level,all);
 console.log({level,all,time:g.t,done:g.done,cp:g.cp.i,coins:g.coins,gems:g.gems,events});
 if(!g.done||all&&g.gems!==3){console.log(log,g.p);process.exitCode=1}
}
let g=create();
for(let i=0;i<180;i++)tick(g,{x:1});
assert.equal(g.falls,1);
for(let i=0;i<80;i++)tick(g,{});
assert.equal(g.p.ground,g.cp);assert.equal(g.p.hp,3);
tick(g,{jump:true});assert(g.p.vy>0);
for(let i=0;i<45;i++)tick(g,{});
tick(g,{jump:true});assert.equal(g.p.air,1);
tick(g,{dash:true});assert(g.p.dash>0);tick(g,{dive:true});assert(g.p.vy<0);
console.log("Recovery, jump, dash and dive OK");
