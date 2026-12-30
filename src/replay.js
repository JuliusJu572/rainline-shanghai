import {min,max,clamp,floor,mix,abs,formatTime} from './math.js'

const $=id=>document.getElementById(id)
const fps=15,capacity=21*fps+1
const fields=['s','x','v','wheel','yaw','side','acc','branchU','roll','pitch','spin','bump','pushPitch','pushRoll','kick','vibration','steer','rpm','skid','wet','cover','blink','motor','t','input','gas','brake','rubbing']
const saveVehicle=a=>({
 id:a.id,w:a.w,l:a.l,h:a.h,phase:a.phase,type:a.type,model:a.model,paint:a.paint,dir:a.dir,car:a.car,
 branch:a.branch,branchU:a.branchU,entry:a.entry,blink:a.blink,braking:a.braking,
 x:a.x,s:a.s,v:a.v,yaw:a.yaw,wheel:a.wheel,side:a.side,acc:a.acc,skid:a.skid||0,damage:a.damage
})
function blend(a,b,f,out){
 Object.assign(out,f<1?a:b)
 if(a===b||!b||abs(a.s-b.s)>13)return out
 for(const k of fields)if(a[k]!==undefined&&b[k]!==undefined)out[k]=mix(a[k],b[k],f)
 return out
}

// One rolling in-memory take per race. A separate small ghost can be persisted
// after a clean time trial. No replay or input data leaves the browser.
export class Take{
 constructor(g){
  this.game=g
  this.ring=new Array(capacity);this.next=0;this.count=0
  this.out={p:{},traffic:{list:[],t:0}}
  this.record()
 }
 record(force=false){
  const g=this.game
  if(!force&&this.next>g.elapsed+.00001)return
  if(this.count&&g.elapsed===this.last)return
  const frame={at:g.elapsed,p:{...g.p},cars:new Map()}
  for(const a of g.traffic.list){
   if(a.finished||a.gone||abs(a.s-g.p.s)>480)continue
   frame.cars.set(a.id,saveVehicle(a))
  }
  this.ring[this.count++%capacity]=frame
  this.last=g.elapsed
  this.next=(floor(g.elapsed*fps+.00001)+1)/fps
 }
 get earliest(){return this.ring[max(0,this.count-capacity)%capacity].at}
 get start(){return max(this.earliest,this.last-19)}
 at(t){
  const g=this.game
  let l=max(0,this.count-capacity),r=this.count-1
  t=clamp(t,this.earliest,this.last)
  while(l<r-1){
   let m=(l+r)>>1
   if(this.ring[m%capacity].at<=t)l=m;else r=m
  }
  let a=this.ring[l%capacity],b=this.ring[r%capacity]
  const f=clamp((t-a.at)/max(.000001,b.at-a.at))
  const out=this.out,shown=out.traffic.list
  out.p=blend(a.p,b.p,f,out.p)
  if(a.p.damage!==b.p.damage&&b.p.lastHit?.at<=t){
   out.p.damage=b.p.damage;out.p.lastHit=b.p.lastHit
  }
  if(!out.p.lastHit)out.p.kick=0
  let idx=0
  for(let [id,x] of a.cars){
   const y=b.cars.get(id)
   if(!y&&f>=1)continue
   const v=shown[idx]||{}
   shown[idx++]=blend(x,y||x,f,v)
   if(y&&x.damage!==y.damage&&b.p.lastHit?.other===id&&b.p.lastHit.at<=t)v.damage=y.damage
   if(v.branch!==y?.branch&&y&&f>=.5){
    v.branch=y.branch;v.branchU=y.branchU
   }
  }
  if(f>=1)for(const [id,y] of b.cars)if(!a.cars.has(id))shown[idx++]=Object.assign(shown[idx-1]||{},y)
  shown.length=idx
  out.traffic.t=out.elapsed=t
  out.road=g.road;out.config=g.config;out.replay=g.replay;out.contacts=g.contacts
  return out
 }
}
export class Review{
 constructor(app){
  this.app=app;this.mode='pause'
  this.ui=$('review')
  this.ui.innerHTML=`<button id="reviewPlay" data-act="playReview" aria-label="播放或暂停"></button>
   <time id="reviewClock"></time><input id="reviewSeek" type="range" min="0" max="1" step=".0001" value="0" aria-label="回放进度">
   <button id="reviewRate" data-act="rateReview"></button>
   <button data-act="exitReview">退出回看</button>`
  $('reviewSeek').addEventListener('input',e=>{
   this.running=false;this.time=mix(this.start,this.until,+e.target.value)
   this.render(true)
  })
 }
 enter(){
  const a=this.app,g=a.game
  if(!g||g.elapsed<.54||!['pause','finish'].includes(a.state))return
  this.mode=a.state;this.running=true;this.index=1
  g.take.record(true)
  this.start=this.time=g.take.start;this.until=g.take.last
  a.ui.close();a.state='replay';a.view.photo=true;a.view.radius=8.94;a.view.raise=.245
  a.view.deg=2.79
  a.input.reset();a.view.fleet.tyres.clear()
  $('hud').hidden=true;this.ui.hidden=false
  document.body.classList.add('orbiting')
  this.render(true)
 }
 render(seek=false){
  const a=this.app,g=a.game
  this.shown=g.take.at(this.time)
  if(seek){a.view.fleet.tyres.clear();a.view.viaduct.move(this.shown.p.s)}
  const duration=max(.001,this.until-this.start)
  const clock=formatTime(this.time-this.start,false)+' / '+formatTime(duration,false)
  if($('reviewPlay').textContent!==(this.running?'暂停':'播放'))$('reviewPlay').textContent=this.running?'暂停':'播放'
  if($('reviewRate').textContent!==[.25,.5,1,1.5][this.index]+'×')$('reviewRate').textContent=[.25,.5,1,1.5][this.index]+'×'
  if($('reviewClock').textContent!==clock)$('reviewClock').textContent=clock
  $('reviewSeek').value=(this.time-this.start)/duration
 }
 tick(dt){
  const a=this.app
  const elapsed=this.running?dt*[.25,.5,1,1.5][this.index]:0
  this.time=min(this.until,this.time+elapsed)
  if(this.time>=this.until)this.running=false
  this.render()
  a.view.draw(this.shown,elapsed,{opt:this.shown.config,replay:true})
 }
 act(k){
  const a=this.app
  if(k==='playReview'||k==='confirm'){
   if(this.time>=this.until)this.time=this.start
   this.running=!this.running;this.render(this.time===this.start)
  }
  if(k==='rateReview'){this.index=(this.index+1)%4;this.render()}
  if(['exitReview','escape','pause','endReplay','photoExit'].includes(k)){
   a.view.photo=false;this.ui.hidden=true;a.state=this.mode;a.input.reset();a.view.fleet.tyres.clear()
   document.body.classList.remove('orbiting')
   $('hud').hidden=this.mode==='finish';a.ui.open(this.mode);a.dirty=true
   this.shown=null
  }
 }
}
