// Test harness runs the published HTML offline. Only the RAF clock and keyboard are controlled.
import {chromium} from 'playwright-core'
import {pathToFileURL} from 'url'
import fs from 'node:fs'
import {walk} from './route.mjs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.BROWSER||'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']})
const p=await browser.newPage({viewport:{width:1366,height:768},offline:true})
const errors=[],events=[]
p.on('pageerror',e=>{console.log('ERROR',e);errors.push(String(e))})
p.on('console',m=>{if(m.type()==='error'){console.log('ERROR',m.text().slice(0,300));errors.push(m.text().slice(0,200))}})
const click=async a=>p.locator('[data-action="'+a+'"]:visible').first().click({timeout:9000})
const shot=async name=>p.screenshot({path:'tests/'+name+'.jpg',quality:94})
await p.addInitScript(()=>{
 const RAF=window.requestAnimationFrame.bind(window),clock=performance.now.bind(performance);
 let loop,base=0,needBase=true,steps=0,pressed=new Set();
 window.requestAnimationFrame=fn=>{
    if(!loop)loop=fn;
    if(fn===loop)return 0;
    return RAF(fn)
 };
 performance.now=()=>{
   const t=clock();
   if(needBase&&document.getElementById('hud')?.hidden===false&&document.getElementById('wait')?.hidden===true){
     needBase=false;base=t;steps=0
   }
   return t
 };
 window.newLevel=()=>{needBase=false;pressed.clear()};
 document.addEventListener('click',e=>{
    if(/^(next|retry|stage|begin)/.test(e.target.closest('button')?.dataset.action||'')){
      base=0;queueMicrotask(()=>{needBase=true})
    }
 },true);
 const event=(type,code)=>window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}));
 window.pump=inputs=>{
   if(!base)throw Error('no simulation clock');
   for(let i=0;i<inputs.length;){
     let input=inputs[i],n=1;
     while(n<9&&inputs[i+n]===input)n++;
     const next=new Set(input.split(',').filter(Boolean));
     pressed.forEach(c=>{if(!next.has(c))event('keyup',c)});
     next.forEach(c=>{if(!pressed.has(c))event('keydown',c)});
     pressed=next;i+=n;steps+=n;loop(base+steps*1000/120+.05)
   }
   return {seconds:steps/120,hud:document.getElementById('time').textContent,tip:document.getElementById('toast').textContent,coins:document.getElementById('money').textContent}
 }
});
const run=async(start,steps)=>{let r=await p.evaluate(arr=>pump(arr),steps);events.push([start,r]);return r}
const keys=c=>[c.x>0?'KeyD':c.x<0?'KeyA':'',c.z>0?'KeyS':c.z<0?'KeyW':'',c.jump?'Space':''].filter(Boolean).join(',')
const startLevel=async action=>{
 await p.evaluate(()=>newLevel());await click(action);
 await p.locator('#wait').waitFor({state:'hidden',timeout:15000});
 await p.locator('#hud').waitFor({state:'visible',timeout:15000})
}
try{
 await p.goto(pathToFileURL(process.env.GAME||'潮汐岛.html').href);
 for(let mode of [0,1]){
   if(mode){await click('map');await click('coat3');await click('rush');await p.waitForTimeout(270);await shot('unlock')}
   for(let i=0;i<3;i++){
     const {g,inputs}=walk(i,mode===0,true);assert(g.done);
     console.log('level',mode,i,g.t,g.coins,g.gems)
     await startLevel(i?'next':mode?'stage0':'begin');
     const trace=inputs.map(keys);
     for(let j=0;j<trace.length;j+=220){
       const r=await run(j,trace.slice(j,j+220));
       if(j===0||j===1320){console.log(r);if(!mode)await shot('play-'+i+'-'+j);else if(i===0&&j===0)await shot('gold')}
     }
     await p.waitForTimeout(350);
     await shot('result-'+mode+'-'+i);
     const row=await p.evaluate(({mode,i})=>JSON.parse(localStorage.getItem('tidebound_save_1')||'null')?.records[mode][i],{mode,i});
     console.log(row);
     assert.equal(row?.gems,g.gems);assert.equal(row.coins,g.coins);assert(Math.abs(row.time-g.t)<.02)
   }
   await click('home');
   await p.reload();await p.waitForTimeout(280)
 }
 await click('map');await shot('records');await click('rush');await startLevel('stage0');
 await run(0,Array(2900).fill(''));await p.waitForTimeout(300);await shot('timeup')
 assert.equal(await p.locator('h2').textContent(),'时间到了');await startLevel('retry');
 await run(0,Array(70).fill('KeyW'));await run(70,['Space,KeyW']);await run(71,Array(30).fill('KeyW'));
 await run(101,['ShiftLeft,KeyW']);await run(102,['KeyX,KeyW']);await run(103,Array(80).fill('KeyW'));
 await p.keyboard.press('Escape');await click('coat1');await click('home');assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('tidebound_save_1')).paint),1);assert.deepEqual(errors,[])
 console.log('Passed both modes, all three routes, reload, timeout and restart')
}finally{
 fs.writeFileSync('tests/replay.json',JSON.stringify({events,errors},null,2));await browser.close()
}

