import {clamp,abs,sign,approach,mix,max,min,hypot} from './math.js'

const directions=new Set(['KeyQ','KeyE','KeyA','KeyD','KeyS','KeyW','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'])
const actions={Escape:'escape',Enter:'confirm',KeyP:'pause',KeyC:'camera',KeyR:'reset',KeyV:'rear',KeyB:'horn',KeyM:'audio',KeyT:'tilt',KeyG:'calibrate',KeyH:'hud',KeyF:'full',KeyX:'photo'}
const angle=()=>screen.orientation?.angle??window.orientation??0

export class Inputs{
 constructor(dispatch){
  this.dispatch=dispatch
  this.keys=new Set();this.pointers=new Map();this.raw=0;this.zero=0;this.active=false;this.valid=false;this.bank=0
  this.type='';this.padButtons=[];this.lastSample=0;this.waiting=false
  addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select,textarea')&&e.code!=='Escape')return
   if(directions.has(e.code)){
    if(e.code==='Space'&&e.target.matches('button:focus-visible'))return
    e.preventDefault();this.keys.add(e.code)
   }
   if(actions[e.code]){
    if(e.code==='Enter'&&e.target.matches('button:focus-visible'))return
    e.preventDefault()
    if(!e.repeat)dispatch(actions[e.code])
   }
  })
  addEventListener('keyup',e=>{this.keys.delete(e.code);if(e.code==='KeyV')dispatch('ahead')})
  for(let button of document.querySelectorAll('[data-hold]')){
   button.addEventListener('pointerdown',ev=>{
    ev.preventDefault()
    button.setPointerCapture(ev.pointerId)
    this.pointers.set(ev.pointerId,button.dataset.hold);button.classList.add('down')
   })
   const release=e=>{
    this.pointers.delete(e.pointerId)
    if(!this.held(button.dataset.hold))button.classList.remove('down')
   }
   button.addEventListener('pointerup',release);button.addEventListener('lostpointercapture',release)
   button.addEventListener('pointercancel',release)
   button.addEventListener('contextmenu',e=>e.preventDefault())
  }
  this.pan=0;this.looking=null
  const surface=document.getElementById('game')
  surface.addEventListener('pointerdown',e=>{
   if(document.getElementById('hud').hidden||this.looking||e.target.closest('button,input,select,a,#veil,#drawer'))return
   this.looking={id:e.pointerId,from:e.clientX}
   surface.setPointerCapture(e.pointerId)
  })
  surface.addEventListener('pointermove',e=>{
   if(e.pointerId===this.looking?.id)this.pan=clamp((this.looking.from-e.clientX)/min(innerWidth,innerHeight)*2.95,-1.53,1.53)
  })
  for(const event of ['pointerup','lostpointercapture','pointercancel'])surface.addEventListener(event,e=>{
   if(e.pointerId===this.looking?.id){this.looking=null;this.pan=0}
  })
  addEventListener('blur',()=>this.reset())
  const reorient=()=>{
   this.valid=false
   clearTimeout(this.rotateTimer)
   if(this.active)this.rotateTimer=setTimeout(()=>{this.calibrate();dispatch('recalibrated')},470)
  }
  screen.orientation?.addEventListener?.('change',reorient)
  addEventListener('orientationchange',reorient)
  this.orientation=e=>{
   if(e.beta==null||e.gamma==null||!this.active)return
   let t=angle()*Math.PI/180,b=e.beta*Math.PI/180,c=e.gamma*Math.PI/180
   let x=Math.sin(c)*Math.cos(b),y=Math.sin(b)
   this.raw=Math.asin(clamp(x*Math.cos(t)+y*Math.sin(t),-1,1))*180/Math.PI
   this.sample('orientation')
  }
  this.motion=e=>{
   const g=e.accelerationIncludingGravity
   if(!g||g.x==null||g.y==null||!this.active)return
   if(this.type==='orientation'&&performance.now()-this.lastSample<700)return
   let a=angle()*Math.PI/180
   let dir=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1?1:-1
   this.raw=dir*Math.asin(clamp((g.x*Math.cos(a)-g.y*Math.sin(a))/9.81,-1,1))*180/Math.PI
   this.sample('motion')
  }
  addEventListener('deviceorientation',this.orientation,true)
  addEventListener('devicemotion',this.motion,true)
 }
 held(name){for(let k of this.pointers.values())if(k===name)return true;return false}
 reset(){
  this.keys.clear();this.pointers.clear();this.bank=0;this.pan=0;this.looking=null
  document.querySelectorAll('.control.down').forEach(b=>b.classList.remove('down'))
 }
 sample(type){
  if(!Number.isFinite(this.raw))return
  this.type=type;this.lastSample=performance.now()
  if(!this.valid){
   this.valid=true;this.calibrate()
   if(this.waiting){
    this.waiting=false;clearTimeout(this.timeout);this.dispatch('motionReady')
   }
  }
 }
 calibrate(){this.zero=this.raw;this.bank=0}
 disable(){
  this.active=false;this.valid=false;this.waiting=false;this.type=''
  clearTimeout(this.timeout);this.bank=0
 }
 async enable(){
  if(this.waiting)return
  if(!isSecureContext||!window.DeviceOrientationEvent&&!window.DeviceMotionEvent){
   this.disable();this.dispatch('motionUnavailable');return
  }
  this.waiting=true
  let auth
  try{
   if(typeof window.DeviceOrientationEvent?.requestPermission==='function')auth=await window.DeviceOrientationEvent.requestPermission()
   else if(typeof window.DeviceMotionEvent?.requestPermission==='function')auth=await window.DeviceMotionEvent.requestPermission()
  }catch{auth='denied'}
  if(auth==='denied'){
   this.disable();this.dispatch('motionDenied');return
  }
  this.active=true;this.valid=false;this.enabledAt=performance.now();this.dispatch('motionWait')
  this.timeout=setTimeout(()=>{
   if(!this.valid&&this.waiting){this.disable();this.dispatch('motionUnavailable')}
  },2600)
 }
 pollPad(state,page){
  try{
   const pad=this.pad=navigator.getGamepads?.().find(p=>p?.connected)
   if(!pad){this.padButtons.length=0;return false}
   const b=pad.buttons,pressed=n=>b[n]?.pressed&&!this.padButtons[n]
   let action
   if(state==='home'&&!page&&(pressed(0)||pressed(9)))action='go'
   if((state==='race'||state==='countdown'||state==='pause'&&page==='pause')&&pressed(9))action='pause'
   if(state==='race'){
    if(pressed(3))action='camera'
    if(pressed(8))action='reset'
    if(pressed(2))action='horn'
   }
   for(let i=0;i<b.length;i++)this.padButtons[i]=b[i].pressed
   if(action){this.dispatch(action);return true}
  }catch{this.pad=null}
  return false
 }
 read(dt,sensitivity){
  const k=this.keys
  const left=k.has('KeyA')||k.has('ArrowLeft')||this.held('left')
  const right=k.has('KeyD')||k.has('ArrowRight')||this.held('right')
  let steer=+right-+left
  let gas=+(k.has('KeyW')||k.has('ArrowUp')||this.held('gas'))
  let brake=+(k.has('KeyS')||k.has('ArrowDown')||k.has('Space')||this.held('brake'))
  if(!steer&&this.active&&this.valid){
   const v=this.raw-this.zero
   let target=sign(v)*clamp((abs(v)-1.95)*sensitivity/23.5)
   if(performance.now()-this.lastSample>1800){
    this.disable();this.dispatch('motionUnavailable');target=0
   }
   this.bank=approach(this.bank,target,14,dt)
   steer=this.bank
  }
  if(this.pad){
   const b=this.pad.buttons,axis=this.pad.axes[0]||0
   if(abs(axis)>.1)steer=sign(axis)*clamp((abs(axis)-.1)*sensitivity/.9)
   gas=max(gas,b[7]?.value||b[0]?.value||0)
   brake=max(brake,b[6]?.value||b[1]?.value||0)
  }
  if(k.has('ShiftLeft')||k.has('ShiftRight')){steer*=.42;gas*=.48}
  const look=this.pan||(+k.has('KeyE')- +k.has('KeyQ'))*1.13
  return {gas,brake,steer,look}
 }
}
export function orbitDrag(el,view,enabled){
 const drag=new Map()
 let previous=null
 el.addEventListener('pointerdown',e=>{
  if(!enabled()||e.target.closest('button'))return
  drag.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId)
  previous=null
 })
 const clear=e=>{drag.delete(e.pointerId);previous=null}
 el.addEventListener('pointerup',clear);el.addEventListener('pointercancel',clear)
 el.addEventListener('lostpointercapture',clear)
 function zoom(amount){
  const [lo,hi]=view.photo?[2.3,42]:[4.45,8.4]
  view.radius=clamp(view.radius*amount,lo,hi)
 }
 el.addEventListener('pointermove',e=>{
  if(!enabled()||!drag.has(e.pointerId))return
  const [x,y]=drag.get(e.pointerId);drag.set(e.pointerId,[e.clientX,e.clientY])
  if(drag.size>1){
   let [a,b]=drag.values(),d=max(.1,hypot(a[0]-b[0],a[1]-b[1]))
   if(previous!==null)zoom(previous/d)
   previous=d
  }else{
   view.deg+=(e.clientX-x)*.008
   view.raise=clamp(view.raise+(e.clientY-y)*.0023,view.photo?-.08:.018,view.photo?1.72:.72)
  }
 })
 el.addEventListener('wheel',e=>{if(!enabled())return;e.preventDefault();zoom(Math.exp(clamp(e.deltaY*.001,-.25,.25)))},{passive:false})
}
