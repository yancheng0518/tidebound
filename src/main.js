import {View} from './render.js'
import {Sound} from './audio.js'
import {DT,create,tick,titles,targets,clamp,respawn} from './game.js'
import {icon} from './icons.js'

const $=id=>document.getElementById(id);
for(const el of document.querySelectorAll('[data-icon]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));
const audio=new Sound(),saveKey='tidebound_save_1';
let data={records:[[],[]],unlock:0,audio:true,low:false},canSave=true;
try{
 const old=JSON.parse(localStorage.getItem(saveKey));
 if(old?.records?.length===2&&old.unlock>=0&&old.unlock<=2)data=old
}catch{canSave=false}
function save(){try{localStorage.setItem(saveKey,JSON.stringify(data))}catch{canSave=false}}
function refreshSound(){
 $('sound').innerHTML=icon(data.audio?'audio':'mute');
 $('sound').title=(data.audio?'关闭':'开启')+'声音 · M';
 if(audio.ctx||!data.audio||!audio.enabled)audio.setEnabled(data.audio)
}
refreshSound();
let reward=0;
let state='home',panel='',g,view,ready,mode=0,selected=0,energy=0,prev=0,acc=0,toastUntil=0,held=new Set(),edges={},drag,wasRecord=false,tipKey='',frame=0;
const times=[24,30,36],timing=t=>{
 const ticks=Math.round(t*10);
 return String(Math.floor(ticks/600)).padStart(2,'0')+':'+((ticks%600)/10).toFixed(1).padStart(4,'0')
};
function resetKeys(){held.clear();edges={};drag=null}
function initView(){
 if(!ready)try{
    view=new View($('world'));view.quality(data.low);
    ready=view.ready.catch(error=>{console.error(error);return false})
 }catch(e){ready=Promise.resolve(false);console.error(e)}
 return ready
}
function showHome(){
 state='home';panel='';resetKeys();audio.setPaused(true);
 $('menu').hidden=$('cover').hidden=false;
 $('overlay').hidden=$('hud').hidden=$('pause').hidden=$('shade').hidden=$('wait').hidden=true;
 $('begin').innerHTML=icon('play')+(data.unlock&&!data.records[0][2]?'继续冒险':'开始冒险');
 mode=0;selected=0
}
showHome();
setTimeout(initView,80);
function button(act,txt,ico,cls='glass'){
 return '<button class="'+cls+'" data-action="'+act+'">'+(ico?icon(ico):'')+txt+'</button>'
}
function modal(id,label,title,content,wide=false,cancel=true){
 panel=id;resetKeys();
 $('overlay').hidden=false;
 $('dialog').className='panel'+(wide?' wide':'');
 $('dialog').innerHTML=(cancel?'<button class="close" data-action="close" aria-label="返回">'+icon('close')+'</button>':'')+
 '<div class="kicker">'+label+'</div><h2>'+title+'</h2>'+content;
 $('dialog').scrollTop=0
}
function close(){
 if(panel==='help'&&state==='paused')return pause();
 if(state==='paused')return resume();
 if(state==='home'){$('overlay').hidden=true;panel='';return}
 if(state==='result'&&panel==='map')return results(g.done)
}
function help(){
 modal('help','Field notes','操作指南',
 `<div class="grid">
 <div>移动 <kbd>W A S D　/　方向键</kbd></div><div>跳跃 / 空中再跳 <kbd>空格</kbd></div>
 <div>向前冲刺 <kbd>Shift</kbd></div><div>空中重击 <kbd>X</kbd></div>
 <div>旋转视角 <kbd>鼠标拖动 / Q E</kbd></div><div>拉近 / 拉远 <kbd>滚轮</kbd></div>
 <div>重置镜头 <kbd>C</kbd></div><div>回到检查点 <kbd>R</kbd></div>
 <div>暂停 / 返回 <kbd>Esc</kbd></div><div>全屏 / 静音 <kbd>F / M</kbd></div></div>
 <div class="legend">
 <div>${icon('flag')}在旗帜岛上激活复活点，抵达金环通关</div><div>${icon('gem')}每关有 3 枚潮晶，岔路也值得探索</div>
 <div>${icon('coin')}每集齐 10 枚金币，恢复一颗心</div><div>${icon('shield')}蓝球和青色光环能挡一次伤害</div>
 <div>${icon('wing')}弹跳垫自动起跳，空中还能再跳</div><div>${icon('bolt')}踩蟹、冲刺或重击都能击退螃蟹</div>
 </div><p>留心会下沉的橙色木板，跳过旋转横杆。青色落点圈会指示脚下的平台。</p>`+
 button('close','知道了',null,'primary'),true)
}
const paints=['日出橙','薄荷浪','星云紫','灯塔金'];
function collected(){
 return [0,1,2].reduce((sum,i)=>sum+Math.max(0,...data.records.map(row=>row[i]?.gems||0)),0)
}
function styles(){
 const count=collected(),idx=data.paint||0;
 return '<div class="skins"><div><strong>涂装 · '+paints[idx]+'</strong><small>潮晶 '+count+' / 9　'+(count<9?'下套需 '+(Math.floor(count/3)+1)*3+' 枚':'全部解锁')+'</small></div><div class="row">'+
 ['#ff7d22','#04caae','#9756ff','#ffca28'].map((c,i)=>{
   const locked=i*3>count;
   return '<button class="skin '+(idx===i?'picked':'')+'" style="background-color:'+c+'" title="'+paints[i]+(locked?' · 需要 '+i*3+' 枚':'')+'" '+(locked?'disabled':'')+' aria-label="'+paints[i]+'" data-action="coat'+i+'">'+(locked?icon('lock'):idx===i?'✓':'')+'</button>'
 }).join('')+'</div></div>'
}
function map(){
 modal('map','Island routes','选择航线',
 '<div class="modes">'+button('story','自由冒险','compass',!selected?'selected':'')+button('rush','限时寻宝','timer',selected?'selected':'')+'</div>'+
 '<p>'+(selected?'金币补充 1 秒，潮晶补充 4 秒。落海扣 4 秒，在倒计时结束前抵达金环。':'每关可获三枚星章。完成航线、收齐潮晶、达到目标时间，各得一枚。')+'</p>'+
 titles.map((title,i)=>{
   const locked=i>data.unlock,s=data.records[selected][i];
   return `<button class="stage ${['sun','dusk','night'][i]}" ${locked?'disabled':''} data-action="stage${i}">
   ${icon(['sun','dusk','night'][i])}<div><strong>0${i+1}　${title}</strong><small>${locked?'完成上一条航线解锁':s?'最快 '+timing(s.time)+'　潮晶 '+s.gems+'/3　金币 '+s.coins:
   selected?'初始时间 '+times[i]+' 秒':['海风与弹跳垫','横移木筏与塌落桥','夜航与旋转横杆'][i]}</small></div>
   <span class="right">${locked?icon('lock'):s?('★'.repeat(1+Number(s.gems===3)+Number(s.time<=targets[i]))+' '+icon('arrow')):icon('arrow')}</span></button>`
 }).join('')+styles()+(canSave?'':'<p>此浏览器已限制存储，记录只保留到关闭页面。</p>'),true)
}
function pause(){
 state='paused';audio.setPaused(true);
 modal('pause','0'+(g.level+1)+'　·　'+titles[g.level],'航行暂停',
 '<div class="menuStack">'+button('resume','继续游戏','play','primary')+button('retry','重新挑战','again')+
 button('help','操作指南','pad')+button('quality','画质　'+(data.low?'流畅':'高清'))+
 styles()+button('home','返回标题','home')+'</div>')
}
function resume(){
 $('overlay').hidden=true;panel='';resetKeys();state='play';audio.setPaused(false);prev=performance.now();acc=0
}
async function launch(level,nextMode=mode){
 if(level>data.unlock||state==='loading')return;
 state='loading';panel='';resetKeys();mode=selected=nextMode;acc=0;
 $('overlay').hidden=$('menu').hidden=true;$('wait').hidden=false;
 $('loadText').textContent='0'+(level+1)+'　'+titles[level];
 $('desc').textContent=['顺着金币跃向金环，探索两旁的潮晶。','橙色木板会塌落，穿过蓝环可获得护盾。','跳过发光横杆，点亮最后的灯塔。'][level];
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 try{
   const ok=await initView();
   if(ok===false)throw new Error('WebGL2 unavailable');
   g=create(level,handle);energy=times[level];toastUntil=0;$('toast').textContent='';tipKey='';frame=0;
   view.setup(g);view.hero.recolor(data.paint||0);view.draw(0);
   $('courseName').textContent='0'+(level+1)+'　'+titles[level]+(mode?' · 限时':'');
   $('hud').hidden=$('pause').hidden=$('shade').hidden=false;
   $('cover').hidden=$('wait').hidden=true;
   audio.setLevel(level);resume();hud();
 }catch(e){
   console.error(e);showHome();
   modal('error','Display','场景未能加载','<p>请用开启了硬件加速的新版 Chrome 或 Edge 打开本地游戏文件，并确认 WebGL 2 可用。</p>'+button('close','返回标题',null,'primary'))
 }
}
function complete(success){
 state='result';resetKeys();reward=0;
 const was=Math.floor(collected()/3);
 if(success){
   const row=data.records[mode],best=row[g.level];
   wasRecord=!best||g.elapsed<best.time;
   row[g.level]={time:Math.min(g.elapsed,best?.time??Infinity),gems:Math.max(g.gems,best?.gems||0),coins:Math.max(g.coins,best?.coins||0)};
   if(Math.floor(collected()/3)>was)reward=Math.floor(collected()/3);
   data.unlock=Math.max(data.unlock,Math.min(2,g.level+1));save();
   if(g.level===2)audio.play('win')
 }else audio.play('fall');
 results(success)
}
function results(success){
 const i=g.level,all=i===2;
 const medal=(ok,label,val)=>'<div class="'+(ok?'won':'')+'">'+icon('star')+label+'<span>'+val+'</span></div>';
 modal('result',titles[i]+' · '+(mode?'限时寻宝':'自由冒险'),!success?'时间到了':all?'灯塔已点亮':'航线完成',
 '<p>'+(!success?'多拿金币和潮晶，可以延长航行时间。':(wasRecord?'刷新航线纪录　':'航行用时　')+timing(g.elapsed)+'　·　复位 '+g.falls+' 次')+'</p>'+
 '<div class="medals">'+medal(success,'抵达金环',g.coins+' 枚金币')+medal(success&&g.gems===3,'收齐潮晶',g.gems+' / 3')+
 medal(success&&g.elapsed<=targets[i],'极速通关','目标 '+targets[i]+' 秒')+'</div>'+
 (reward?'<p>解锁涂装「'+paints[reward]+'」　可在暂停或航线图中换装</p>':'')+
 (success&&all?'<p>三座海岛的旅程到此结束。<br>还可以在航线图中挑战未获得的星章。</p>':'')+
 '<div class="menuStack">'+(success?all?button('map','查看航线','map','primary'):button('next','前往'+titles[i+1],'arrow','primary'):button('retry','再来一次','again','primary'))+
 '<div class="row">'+(success?button('retry','重新挑战','again'):button('map','选择航线','map'))+button('home','返回标题','home')+'</div></div>',false,false)
}
function toast(text,duration=1.65){
 $('toast').textContent=text;$('toast').hidden=false;toastUntil=g.t+duration
}
function handle(name,obj){
 view.event(name,obj);
 if(name!=='shake')audio.play(name);
 switch(name){
 case 'gem': if(mode)energy+=4;toast('潮晶  '+g.gems+' / 3'+(mode?'　+4 秒':g.gems===3?'　已全部找到':''));break;
 case 'coin': if(mode)energy+=1;if(g.coins%10===0)toast('金币 × '+g.coins+'　生命补给');break;
 case 'stomp': toast('击退巡逻蟹',.95);break;
 case 'ring':case 'shield':toast(g.p.shield?'获得海潮护盾':'护盾抵挡了伤害');break;
 case 'fall': if(mode)energy-=4;toast('返回检查点'+(mode?'　−4 秒':''),.85);break;
 case 'respawn':toast('已回到检查点',1);break;
 case 'checkpoint':toast('检查点已激活　生命已补满');break;
 case 'hurt':$('hit').animate([{opacity:.86},{opacity:0}],{duration:420});break;
 case 'spring':toast('弹跳升空　还能再跳一次',1.25);break;
 case 'shake':toast('木板要塌了！',.73);break;
 }
}
function advice(){
 const d=-g.p.z;
 if(mode&&g.t<4)return '<b>限时寻宝</b>　金币 +1 秒　潮晶 +4 秒';
 if(g.level===0){
   if(d<5&&g.t<24)return '<b>W A S D</b>　移动　　<b>空格</b>　跳跃　　再按一次　<b>二段跳</b>';
   if(d<15)return '空中再按一次 <b>空格</b>　跳得更远';
   if(d<27)return '跳起踩蟹，或按 <b>Shift</b> 向前冲刺';
   if(d<36)return '在红旗小岛落地　激活<b>检查点</b>';
   if(d<49)return '左侧藏着<b>潮晶</b>　橙色圆盘可将你弹起';
   if(d>83)return '穿过终点的<b>金色圆环</b>'
 }else if(g.level===1){
   if(d<18)return '看准<b>横移木筏</b>的位置　穿过蓝环可获得护盾';
   if(d<33)return '<b>橙色木板</b>会塌落　落脚后尽快起跳';
   if(d>54&&d<68)return '空中按 <b>X</b> 重击　快速落在木筏上'
 }else if(d<16)return '跳过<b>旋转横杆</b>　右侧有一枚潮晶';
 if(g.goal.z-g.p.z>-16)return '穿过终点的<b>金色圆环</b>';
 return ''
}
let hp=0;
function hud(){
 const p=g.p;
 if(hp!==p.hp){hp=p.hp;$('life').innerHTML=[0,1,2].map(i=>icon('heart',i<hp?'':'lost')).join('')}
 $('money').textContent=g.coins;$('jewels').textContent=g.gems;
 $('meter').style.width=(clamp(p.z/g.goal.z,0,1)*100)+'%';
 $('time').textContent=mode?Math.max(0,energy).toFixed(1)+' s':timing(g.elapsed);
 $('timeBox').classList.toggle('alert',!!mode&&energy<9);
 $('boost').classList.toggle('spent',p.cool>0||p.used);
 $('wing').classList.toggle('spent',p.air>0);
 $('armor').hidden=!p.shield;
 $('toast').hidden=toastUntil<=g.t;
 const key=advice();
 if(key!==tipKey||!frame){$('hint').hidden=!key;$('hint').innerHTML=key;tipKey=key}
}
function audioToggle(){data.audio=!data.audio;refreshSound();if(data.audio)audio.start();save()}
async function full(){
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}
}
function act(a){
 if(!a||state==='loading')return;
 if(data.audio)audio.start();
 if(a!=='audio')audio.play('ui');
 if(a.startsWith('coat')){
   let id=Number(a.slice(4));
   if(id*3>collected())return;
   data.paint=id;save();
   if(state==='paused'){view.hero.recolor(id);view.draw(0)}
   document.querySelector('.skins').outerHTML=styles();return
 }
 if(a.startsWith('stage'))return launch(Number(a.slice(5)),selected);
 switch(a){
 case 'home':return showHome();
 case 'audio':return audioToggle();
 case 'full':return full();
 case 'pause':return pause();
 case 'help':return help();
 case 'close':return close();
 case 'map':return map();
 case 'rush':selected=1;return map();
 case 'story':selected=0;return map();
 case 'begin':return launch(data.records[0][2]?0:data.unlock,0);
 case 'retry':return launch(g.level);
 case 'next':return launch(g.level+1);
 case 'resume':return resume();
 case 'quality':data.low=!data.low;view.quality(data.low);save();return pause()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b&&!b.disabled){b.blur();act(b.dataset.action)}
 else if(e.target===$('overlay')&&panel!=='result')close()
});
addEventListener('keydown',e=>{
 const c=e.code;
 if(e.ctrlKey||e.metaKey||e.altKey||state==='loading')return;
 if(c==='Tab'&&panel){
   const list=Array.from($('dialog').querySelectorAll('button:not(:disabled)'));
   e.preventDefault();list[(list.indexOf(document.activeElement)+(e.shiftKey?-1:1)+list.length)%list.length]?.focus();return
 }
 if(e.target?.closest?.('button')&&(c==='Space'||c==='Enter')&&state!=='play')return;
 if(['Space','ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Enter'].includes(c))e.preventDefault();
 if(e.repeat)return;
 if(c==='KeyM')return act('audio');
 if(c==='KeyF')return act('full');
 if(c==='Escape'||c==='KeyP'){
  if(state==='play')return pause();
  return close()
 }
 if(c==='Enter'||c==='Space'&&state==='home'&&!panel){
   if(!panel&&state==='home')act('begin');
   else if(panel==='pause')act('resume');
   else if(panel==='result')act(g.done?(g.level<2?'next':'map'):'retry');
   else if(panel==='help')close();return
 }
 if(state!=='play')return;
 held.add(c);
 if(c==='Space')edges.jump=true;
 if(c==='ShiftLeft'||c==='ShiftRight')edges.dash=true;
 if(c==='KeyX')edges.dive=true;
 if(c==='KeyC')view.reset();
 if(c==='KeyR'&&!g.p.dead){g.falls++;if(mode)energy-=4;respawn(g)}
});
addEventListener('keyup',e=>held.delete(e.code));
addEventListener('blur',()=>{resetKeys();if(state==='play')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play')pause()});
$('world').addEventListener('pointerdown',e=>{
 if(state!=='play')return;
 $('world').setPointerCapture(e.pointerId);
 drag=[e.clientX,e.clientY,view.yaw,view.pitch]
});
addEventListener('pointermove',e=>{
 if(!drag)return;
 view.yaw=drag[2]-(e.clientX-drag[0])*.006;
 view.pitch=clamp(drag[3]+(e.clientY-drag[1])*.018,-2.1,4)
});
for(const name of ['pointerup','pointercancel'])addEventListener(name,()=>drag=null);
$('world').oncontextmenu=e=>e.preventDefault();
$('world').onwheel=e=>{if(state==='play')view.zoom=clamp(view.zoom+Math.sign(e.deltaY)*.08,.74,1.54)};
const key=(...names)=>Number(names.some(k=>held.has(k)));
function control(){
 view.yaw+=(key('KeyQ')-key('KeyE'))*DT*2.4;
 const x=key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'),z=key('KeyS','ArrowDown')-key('KeyW','ArrowUp');
 const c=Math.cos(view.yaw),s=Math.sin(view.yaw);
 const input={x:x*c+z*s,z:z*c-x*s,...edges};edges={};return input
}
function loop(now){
 requestAnimationFrame(loop);
 if(state!=='play')return;
 const dt=clamp((now-prev)*.001,0,.095);prev=now;acc+=dt;
 while(acc>=DT){
   tick(g,control());acc-=DT;
   if(mode)energy-=DT;
   if(g.done||mode&&energy<=0)break
 }
 view.draw(dt);hud();frame++;
 if(g.done||mode&&energy<=0)complete(g.done)
}
requestAnimationFrame(loop);

