import {chromium} from 'playwright-core'
import {pathToFileURL} from 'url'
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--allow-file-access-from-files','--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage({viewport:{width:1440,height:810}});
 p.on('pageerror',e=>console.log('ERROR',e));p.on('console',m=>console.log(m.type(),m.text().slice(0,2400)));
 await p.goto(pathToFileURL('tests/preview.html').href);
 console.log(await p.evaluate(()=>{let gl=view.renderer.getContext();return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}));
 for(let a of process.argv.slice(2)){
   let args=a.split(',').map(Number);
   console.log(a,await p.evaluate(args=>go(...args),args));
   await p.screenshot({path:'tests/screen-'+a+'.jpg',quality:93,timeout:30000})
 }
}finally{await b.close()}

