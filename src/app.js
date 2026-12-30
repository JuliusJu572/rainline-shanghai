import {View,cameras,coarse} from './view.js'
import {UI} from './ui.js'
import {readRun,runHash,copyRun,modeDefaults} from './share.js'
import {Review} from './replay.js'
import {Sights,sights} from './sights.js'
import {HUD} from './hud.js'
import {Sound} from './audio.js'
import {Inputs,orbitDrag} from './controls.js'
import {Session,loadPrefs,store} from './session.js'
import {cars,modes,speech,settings} from './cars.js'
import {Driver} from './physics.js'
import {min,max,round,clamp,formatTime,PI,abs,approach} from './math.js'
import {speedAt,stages,locate} from './road.js'
const $=id=>document.getElementById(id)
const sleepFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
const timeStep=1/120
const menuPages=['garage','route','mode','settings','world','help','credits']
const visible=()=>!document.hidden
const textLoad=(str,n)=>{
 $('bootMsg').textContent=str
 $('percent').textContent=round(n*100)+'%'
 document.querySelector('.loadTrack i').style.width=(100*n)+'%'
}
class App{
 constructor(){
  this.state='loading';this.progress=.01;this.opt=loadPrefs();this.time=0
  if(!cars[this.opt.car]||!stages[this.opt.stage]||!modes[this.opt.mode])this.opt={...settings}
  this.preset=readRun(location.hash)
  if(this.preset)Object.assign(this.opt,this.preset)
  this.hud=new HUD()
  this.input=new Inputs(k=>this.act(k))
  this.audio=new Sound()
  this.ui=new UI(this);this.sights=new Sights(this);this.review=new Review(this)
  this.busy=false;this.last=0;this.frames=0;this.accum=0
  this.frame=this.frame.bind(this)
  document.body.classList.toggle('touch',coarse())
  addEventListener('pointerdown',e=>{
   if(e.pointerType==='touch')document.body.classList.add('touch')
   if(!this.audio.started&&this.opt.sound){this.audio.start();this.audio.adjust(this.opt,false)}
  },true)
  document.addEventListener('visibilitychange',()=>{
   this.last=performance.now();this.input.reset()
   if(document.hidden&&['race','countdown'].includes(this.state))this.pause()
  })
  addEventListener('resize',()=>document.body.classList.toggle('touch',coarse()))
  $('view').addEventListener('webglcontextlost',ev=>{ev.preventDefault();this.pause();this.ui.notice('图形资源已暂停，正在恢复…',8000)})
  $('view').addEventListener('webglcontextrestored',()=>{this.ui.notice('图形资源已恢复');this.dirty=true})
 }
 async run(){
  const view=this.view=new View($('view'),$('weather'))
  await view.init(this.opt,n=>{
   this.progress+=n
   textLoad(this.progress>.75?'正在布置南北高架':this.progress>.48?'正在装配车辆':'正在载入上海南北高架',max(this.progress,parseInt($('percent').textContent)*.01||0))
  })
  this.audio.preload()
  this.road=view.road
  orbitDrag($('orbit'),view,()=>this.state==='home')
  orbitDrag($('view'),view,()=>this.state==='photo'||this.state==='replay')
  this.home()
  await sleepFrame()
  view.draw(this.game,.016,{menu:true,opt:this.opt})
  textLoad('路面就绪',1)
  await sleepFrame();this.last=performance.now()
  $('boot').classList.add('ready')
  setTimeout(()=>$('boot').hidden=true,520)
  this.sights.fromURL()
  addEventListener('hashchange',()=>{
   if(this.state==='sights'&&this.sights.prev==='home')this.sights.exit()
   if(this.state!=='home')return
   if(location.hash.startsWith('#spot/')){this.sights.fromURL();return}
   const next=readRun(location.hash)
   if(next||this.preset){
    this.preset=next
    this.opt={...loadPrefs(),...next}
    this.home()
    this.view.choose(this.opt.car,this.opt.paint).catch(()=>this.ui.notice('请在车库重新选择车型'))
   }
  })
  requestAnimationFrame(this.frame)
 }
 home(){
  this.state='home';this.ui.close();this.ui.home();this.input.reset();this.audio.adjust(this.opt,false)
  this.view.configure(this.opt);this.view.resetOrbit();this.view.photo=false
  this.view.fleet.clear();this.view.rear=false;this.view.look=0
  this.game=null;this.view.game=null;this.preview=null
  this.view.showroom.p.s=8844;this.view.showroom.p.x=5.25
  $('home').hidden=false;$('hud').hidden=true;$('photoTools').hidden=true
  document.body.classList.remove('orbiting');this.last=performance.now()
 }
 async start(customStart=null,lighting=null){
  if(this.busy)return
  this.busy=true
  const o=this.opt
  this.audio.start();this.audio.adjust(o,false)
  this.input.reset();this.ui.close()
  try{
   $('go').disabled=true
   await this.view.choose(o.car,o.paint)
   const cfg=customStart==null?o:{...o,stage:0,mode:3,police:false,rivals:0,limit:true,traffic:o.traffic||1,time:lighting?.time??o.time,weather:lighting?.weather??o.weather}
   const g=this.game=new Session(this.road,cfg,(k,v)=>this.event(k,v),customStart)
   this.view.setPlay(g)
   this.state='countdown';this.preview=null
   $('home').hidden=true;$('photoTools').hidden=true
   $('toast').hidden=true;this.hud.start(g);this.hud.tilt(this.input.active)
   this.accum=0;this.counter=2.95;this.seconds=0;this.countVal=-1
   this.last=performance.now();this.dirty=true
  }catch(e){
   this.home();this.ui.notice('载入车辆失败，请重试');console.error(e)
  }finally{$('go').disabled=false;this.busy=false}
 }
 pause(){
  if(!['race','countdown'].includes(this.state))return
  this.input.reset();this.audio.adjust(this.opt,false);$('toast').hidden=true
  this.state='pause';this.ui.open('pause');this.dirty=true
  this.view.rear=false;this.view.look=0
 }
 resume(){
  if(this.state!=='pause')return
  this.ui.close()
  this.state=this.counter>0?'countdown':'race';this.hud.hidden=false
  $('hud').hidden=false;this.audio.start();this.audio.adjust(this.opt,this.state==='race')
  this.last=performance.now();this.input.reset()
 }
 showPhoto(){
  if(this.state!=='pause')return
  this.ui.close();this.state='photo';this.view.photo=true
  this.view.resetOrbit();this.view.deg=2.46
  $('hud').hidden=true;$('photoTools').hidden=false
  document.body.classList.add('orbiting')
 }
 exitPhoto(){
  this.state='pause';this.view.photo=false;$('photoTools').hidden=true
  $('hud').hidden=false;this.dirty=true;this.ui.open('pause');document.body.classList.remove('orbiting')
 }
 snapshot(scenery=null){
  this.view.draw(scenery?.session||this.game,0,{opt:scenery?.opts||this.game.config})
  const shotName=scenery?.place.name||locate(this.game.p.s)
  const view=$('view')
  view.toBlob(blob=>{
   if(!blob)return
   const href=URL.createObjectURL(blob),a=document.createElement('a')
   a.download='雨线-'+shotName+'.png';a.href=href;a.click()
   setTimeout(()=>URL.revokeObjectURL(href),15000)
  })
 }
 event(k,v){
  const g=this.game
  this.audio.event(k,v,g)
  if(k==='policeAdded'){
   this.view.fleet.ensure(v.id,2,v.paint,true)
  }else if(k==='intercept'){
   this.ui.notice(v.name.split(' ')[0]+'入口 · 注意右侧警灯',2450)
  }else if(k==='finish'){
   this.state='finish';this.audio.adjust(this.opt,false)
   setTimeout(()=>{if(this.game===g&&this.state==='finish'){this.ui.open('finish');$('hud').hidden=true}},470)
  }else if(k==='note')this.ui.notice(v)
  else if(k==='escaped')this.ui.notice('已脱离追捕',1700)
  else if(k==='split'&&g.config.mode!==3)this.ui.notice('完成 '+(v+1)*25+'%  ·  '+formatTime(g.elapsed),1800)
  else if(k==='limit')this.ui.notice('前方限速 '+v+' km/h',1600)
 }
 change(k,value,quiet=false){
  const o=this.opt
  if(k==='mode'&&value!==o.mode){
   Object.assign(o,modeDefaults(value))
  }
  if(k==='car')o.paint=0
  o[k]=value
  if(this.preset){
   if(k in this.preset){
    this.preset=readRun(runHash(o))
    try{history.replaceState(null,'',runHash(o))}catch{}
   }else store('prefs',{...loadPrefs(),[k]:value})
  }else store('prefs',o)
  if(this.game&&this.state!=='home')this.game.config[k]=value
  if(!quiet)this.audio.event('click')
  this.audio.adjust(o,this.state==='race')
  this.view.configure(this.game?.config||o)
  if(k==='car'||k==='paint')this.view.choose(o.car,o.paint).catch(()=>this.ui.notice('车辆加载暂时失败，请重新选择'))
  this.ui.home()
  if(!quiet&&this.ui.page)this.ui.open(this.ui.page,true)
  this.dirty=true
 }
 act(k){
  if(this.state==='loading'||!this.view.ready)return
  if(this.state==='replay'){this.review.act(k);return}
  if(this.state==='sights'){this.sights.act(k);return}
  if(k==='sights'){this.sights.enter();return}
  if(k==='copyRun'&&this.state==='home'){copyRun(this);return}
  const ui=this.ui,v=this.view,input=this.input
  if(k==='confirm')k=ui.page?ui.page==='finish'?'restart':'back':this.state==='home'?'go':this.state==='pause'?'resume':this.state==='countdown'?'skip':''
  if(k==='escape')k=this.state==='photo'?'photoExit':ui.page?'back':this.state==='home'?'':'pause'
  if(!k)return
  if(menuPages.includes(k)){
   if(this.state==='home'||(this.state==='pause'&&k==='settings')){
    ui.open(k);this.audio.event('click')
   }
   return
  }
  if(k==='back'){
   if(this.state==='pause'){
    if(ui.page==='pause')this.resume()
    else ui.open('pause')
   }else if(this.state==='finish')this.home()
   else ui.close()
  }
  if(k==='go'&&this.state==='home')this.start()
  if(k==='restart'&&this.game)this.start(this.game.tourStart,this.game.config)
  if(k==='home')this.home()
  if(k==='pause'){
   if(this.state==='pause')this.resume()
   else if(this.state==='photo')this.exitPhoto()
   else this.pause()
  }
  if(k==='resume')this.resume()
  if(k==='photo'){
   if(this.state==='race')this.pause()
   this.showPhoto()
  }
  if(k==='photoExit')this.exitPhoto()
  if(k==='snapshot'&&this.state==='photo')this.snapshot()
  if(k==='reset'&&this.game&&['race','pause'].includes(this.state)){this.game.reset();if(this.state==='pause')this.resume()}
  if(k==='camera'&&this.game&&['countdown','race'].includes(this.state)){
   this.change('view',(this.opt.view+1)%4,true);ui.notice(cameras[this.opt.view],1220)
  }
  if(k==='rear'&&this.game)v.rear=true
  if(k==='ahead')v.rear=false
  if(k==='horn'&&this.state==='race')this.audio.horn()
  if(k==='audio'){this.audio.start();this.change('sound',!this.opt.sound)}
  if(k==='sample'){
   this.audio.start()
   if(!this.opt.sound)this.change('sound',true)
   this.audio.adjust(this.opt,true)
   this.audio.line(6);ui.notice(speech[6],2560)
   setTimeout(()=>this.audio.adjust(this.opt,this.state==='race'),2790)
  }
  if(k==='full')this.full()
  if(k==='skip'&&this.state==='countdown')this.counter=.01
  if(k==='hud'&&this.state==='race'&&!coarse()){
   this.hud.hidden=!this.hud.hidden;$('hud').hidden=this.hud.hidden
  }
  if(k==='tilt'){
   if(input.active){input.disable();this.act('touch')}
   else input.enable()
  }
  if(k.startsWith('motion')||k==='touch'){
   const messages={touch:'已切换到按键转向',motionUnavailable:'未收到倾斜数据，已切换为按键转向',motionDenied:'未获得传感器权限，请使用按键转向',motionReady:'体感已开启 · 按回正重新校准',motionWait:'请握稳手机，正在校准…'}
   if(k!=='motionWait'){
    this.hud.tilt(input.active);this.ui.home()
    if(ui.page==='settings')ui.open('settings')
   }
   ui.notice(messages[k]||'')
  }
  if(k==='calibrate'||k==='recalibrated'){input.calibrate();ui.notice('已回正',950)}
  if(k==='replay')this.review.enter()
 }
 async full(){
  try{
   if(document.fullscreenElement){await document.exitFullscreen();return}
   const el=document.documentElement
   if(el.requestFullscreen)await el.requestFullscreen({navigationUI:'hide'})
   else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen()
   else this.ui.notice('浏览器未提供全屏功能，可直接横屏游玩')
  }catch{this.ui.notice('当前窗口没有全屏权限')}
 }
 tick(dt,age){
  if(this.input.pollPad(this.state,this.ui.page))return
  if(this.state==='replay'){this.review.tick(dt);return}
  if(this.state==='sights'){this.sights.tick(dt);return}
  const g=this.game,opt=g?.config||this.opt
  if(this.state==='countdown'){
   this.counter-=dt
   let n=max(0,Math.ceil(this.counter))
   if(n!==this.countVal){
    this.countVal=n
    $('count').hidden=false;$('count').textContent=n||'GO'
    this.audio.event(n?'tick':'go')
   }
   if(this.counter<=0){this.state='race';this.audio.adjust(opt,true)}
  }
  if(this.state==='race'){
   this.seconds+=dt
   if(this.seconds>.59)$('count').hidden=true
   this.accum+=dt
   let cmd=this.input.read(dt,opt.sensitivity)
   this.view.look=approach(this.view.look,cmd.look,8.1,dt)
   if(this.state==='race')while(this.accum>=timeStep&&!g.done){
    g.step(timeStep,cmd);this.accum-=timeStep
   }
   this.hud.update(g,this.input.bank)
   this.audio.update(g);this.view.adaptive(age,false)
  }
  if(this.state==='pause'||this.state==='finish'){
   if(!this.dirty)return
   this.dirty=false
  }
  const showMirror=this.state==='race'||this.state==='countdown'
  this.view.draw(g,dt,{menu:this.state==='home',opt,mirror:showMirror&&!this.hud.hidden?this.hud.mirrorRect:null})
 }
 frame(now){
  const age=max(.0001,(now-this.last)/1000)
  if(this.state==='home'&&age<.028){requestAnimationFrame(this.frame);return}
  this.last=now
  const dt=min(age,.103)
  if(visible()){
   this.time+=dt;this.frames++
   try{this.tick(dt,age)}catch(e){failure(e);return}
  }
  requestAnimationFrame(this.frame)
 }
}

function failure(e){
 console.error(e)
 $('boot').hidden=false;$('boot').classList.remove('ready')
 textLoad(/webgl/i.test(e?.message)?'图形加速不可用，请启用 WebGL 2 后重试。':'载入中断，请检查网络后再试。',0)
 $('percent').innerHTML='<button onclick="location.reload()">重试</button>'
}
const app=new App()
if(__QA__)window.game=app
app.run().catch(failure)
