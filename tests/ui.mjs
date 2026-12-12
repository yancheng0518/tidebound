import {chromium} from 'playwright-core'
import {pathToFileURL} from 'url'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const browser=await chromium.launch({channel:process.env.BROWSER||'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']})
const p=await browser.newPage({viewport:{width:1440,height:810},offline:true})
const logs=[],errors=[]
p.on('pageerror',e=>{console.log('ERROR',e);errors.push(String(e))})
p.on('console',m=>{console.log(m.type(),m.text().slice(0,500));if(m.type()==='error')errors.push(m.text().slice(0,200))})
p.on('request',r=>{if(/^https?:/.test(r.url()))logs.push(r.url())})
let t=performance.now()
const click=async a=>p.locator('[data-action="'+a+'"]:visible').first().click({timeout:9000})
const snap=async a=>p.screenshot({path:'tests/'+a+'.jpg',quality:94})
async function perf(label){
 const intervals=await p.evaluate(()=>new Promise(resolve=>{
    let t=performance.now(),start=t,arr=[];
    function frame(now){if(now>t)arr.push(now-t);t=now;if(now-start>3700)resolve(arr);else requestAnimationFrame(frame)}
    requestAnimationFrame(frame);
 }));
 intervals.sort((a,b)=>a-b);
 const data={label,frames:intervals.length,fps:Math.round(intervals.length*1000/intervals.reduce((a,b)=>a+b,0)),ms50:intervals[Math.floor(intervals.length*.5)],ms95:intervals[Math.floor(intervals.length*.95)],worst:intervals.at(-1)};
 console.log(data);return data
}
try{
 await p.goto(pathToFileURL(process.env.GAME||'潮汐岛.html').href)
 const load=performance.now()-t;
 const renderer=await p.evaluate(()=>{const gl=document.createElement('canvas').getContext('webgl2');return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)})
 console.log('title',load,renderer);
 await snap('title')
 await click('help');await p.waitForTimeout(370);await snap('help');await click('close')
 await click('map');await click('rush');await p.waitForTimeout(310);await snap('map');await click('close')
 t=performance.now();await click('begin');
 await p.locator('#hud').waitFor({state:'visible',timeout:15000});
 const ready=performance.now()-t;
 console.log('level ready',ready);
 await p.waitForTimeout(960);await snap('coast');
 const high=await perf('high');
 await p.keyboard.down('w');await p.waitForTimeout(540);
 await p.keyboard.press('Space');await p.waitForTimeout(320);await p.keyboard.press('Space');await p.waitForTimeout(180);await snap('air')
 await p.waitForTimeout(220);await p.keyboard.up('w');await p.waitForTimeout(820);
 await snap('landing');console.log('coins:',await p.locator('#money').textContent());
 await p.keyboard.press('Escape');await p.waitForTimeout(280);await snap('pause');
 const before=await p.locator('#time').textContent();await p.waitForTimeout(220);assert.equal(before,await p.locator('#time').textContent())
 await click('quality');await click('resume');await p.waitForTimeout(560);
 const low=await perf('low');
 await p.keyboard.press('r');await p.waitForTimeout(130);await p.keyboard.down('a');await p.waitForTimeout(2150);await p.keyboard.up('a');await p.waitForTimeout(370);await snap('respawn')
 await p.keyboard.press('Escape');await click('home');await click('map');await click('rush');await click('stage0');
 await p.locator('#hud').waitFor({state:'visible'});await p.waitForTimeout(540);console.log('rush',await p.locator('#time').textContent());
 await p.keyboard.press('m');await p.reload();await p.waitForTimeout(500);
 console.log('save',await p.evaluate(()=>localStorage.getItem('tidebound_save_1')))
 assert.deepEqual(logs,[]);assert.deepEqual(errors,[])
 fs.writeFileSync('tests/'+(process.env.BROWSER||'chrome')+'-ui.json',JSON.stringify({renderer,load,ready,high,low,logs,errors},null,2))
}finally{await browser.close()}

