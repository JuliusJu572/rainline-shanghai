import {length,stages,speedAt,locate} from './road.js'
import {Take} from './replay.js'
import {Driver} from './physics.js'
import {recordContact} from './collision.js'
import {Traffic} from './traffic.js'
import {settings,cars,density,speech} from './cars.js'
import {clamp,abs,floor,round,step,approach,PI,max,min,mix,sign,pick,laneCentre,laneOf} from './math.js'

function read(key,fallback=null){
 try{return JSON.parse(localStorage.getItem('rainline:'+key))??fallback}catch{return fallback}
}
export function store(key,value){
 try{localStorage.setItem('rainline:'+key,JSON.stringify(value));return true}catch{return false}
}
export const loadPrefs=()=>({...settings,...read('prefs',{})})
export function tripKey(o){
 return ['time',o.stage,o.dir,o.car,o.time,o.weather,o.assist,o.mode,o.traffic,o.rivals,+o.police,+o.limit].join('-')
}
export function best(o){return read(tripKey(o))}
class RecordedLap{
 constructor(game){
  this.g=game;this.interval=.125;this.next=0;this.samples=[]
  this.prev=game.config.mode===2&&game.config.ghost?read('ghost:'+tripKey(game.config)):null
 }
 step(){
  const g=this.g,p=g.p
  if(g.elapsed>=this.next){
   this.samples.push([round(p.s*10),round(p.x*100),round((p.yaw+p.spin)*1000),round(p.v*10),round(p.roll*1000)])
   this.next+=this.interval
  }
 }
 at(time,buf=this.samples){
  if(!buf||time<0)return null
  const u=time/this.interval,i=floor(u),t=u-i
  if(i>=buf.length-1)return null
  const a=buf[i],b=buf[i+1]
  return {s:mix(a[0],b[0],t)*.1,x:mix(a[1],b[1],t)*.01,yaw:mix(a[2],b[2],t)*.001,
   v:mix(a[3],b[3],t)*.1,roll:mix(a[4],b[4],t)*.001,dir:this.g.p.dir}
 }
 gap(){
  let buf=this.prev
  if(!buf||!buf.length)return null
  let lo=0,hi=buf.length-1,q=this.g.p.s*10,d=this.g.p.dir
  while(lo+1<hi){const m=(lo+hi)>>1;if((buf[m][0]-q)*d<0)lo=m;else hi=m}
  const den=buf[hi][0]-buf[lo][0]
  return this.g.elapsed-(lo+clamp((q-buf[lo][0])/(den||1)))*this.interval
 }
}
export class Session{
 constructor(road,config,notify=()=>{},customStart=null){
  this.road=road;this.config={...config};this.notify=notify
  let cfg=this.config
  if(cfg.mode===2){cfg.police=false;cfg.rivals=0;cfg.traffic=0}
  this.tourStart=customStart
  const d=cfg.dir
  const stage=customStart==null?stages[cfg.stage]:{...stages[0],name:'地标巡游',
   ...(d===1?{a:customStart,from:locate(customStart)}:{b:customStart,to:locate(customStart)})}
  this.stage=stage;this.start=d===1?stage.a:stage.b;this.end=d===1?stage.b:stage.a;this.total=stage.b-stage.a
  this.from=d===1?stage.from:stage.to;this.to=d===1?stage.to:stage.from
  this.done=false;this.elapsed=0;this.travel=0;this.ticks=0;this.disqualified=false
  this.p=new Driver(road,cfg,this.start,road.lanes(this.start,d)>2?5.25:1.75)
  this.p.event=(k,arg)=>this.event(k,arg)
  this.traffic=new Traffic(this)
  this.state='off';this.heat=0;this.busted=0;this.safe=0;this.cool=0;this.suspended=0;this.alert=0
  this.contacts=[];this.crashes=0;this.near=0;this.fastest=0;this.escapes=0;this.foul=0;this.overspeed=0;this.hard=0
  this.callTimeout=0;this.lastCall=-1;this.lastEvent=-1;this.line=null
  this.remaining=this.total;this.splitIndex=0;this.splits=[];this.rank=1
  this.lastZone=locate(this.p.s);this.lastSpeed=speedAt(this.p.s)
  this.replay=new RecordedLap(this);this.ref=best(cfg);this.take=new Take(this)
  this.par=0
  for(let s=stage.a;s<stage.b;s+=50){
   let congestion=cfg.traffic?density(s,d,cfg.time,cfg.weekend):0
   this.par+=min(stage.b-s,50)/(speedAt(s)/3.6*clamp(.93-.375*congestion,.45,.96))
  }
 }
 event(k,arg){
  if(k==='rail'){
   this.crashes++;this.disqualified=true;recordContact(this,arg)
   if(this.config.mode===2)this.notify('note','擦碰护栏 · 本次不计纪录')
  }else this.notify(k,arg)
 }
 hit(a,contact){
  this.crashes++;this.disqualified=true
  recordContact(this,contact,a)
  if(a.type!=='police')this.call('hit')
 }
 nearMiss(a,dx){
  this.near++
  this.notify('pass',sign(dx))
  if(a.impact<=0)this.call(abs(this.p.side)>.7?'cut':'close')
 }
 call(kind){
  if(!this.config.voice||this.callTimeout>0||this.elapsed<1.45)return
  const lines={hit:[0,2,8,9],cut:[0,4,8],close:[3,9,4],speed:[1,5,6],rain:[7,1]}
  let list=lines[kind]
  let id=pick(this.traffic.rand,list.filter(x=>x!==this.lastCall))
  this.lastCall=id
  this.line={text:speech[id],until:this.elapsed+2.95}
  this.callTimeout=8+this.traffic.rand()*6
  this.notify('line',{id,kind})
 }
 patrol(dt){
  const cfg=this.config,p=this.p,v=p.v*3.6,over=v-speedAt(p.s)
  if(over>3)this.overspeed+=dt
  const fast=over>28
  this.foul=max(0,this.foul+(fast?dt:-dt*2))
  if(this.foul>=1.7&&cfg.mode!==2&&this.traffic.traffic&&this.traffic.list.some(a=>a.type==='city'&&a.dir===p.dir&&abs(a.s-p.s)<38)){
   this.call(cfg.weather===2&&this.traffic.rand()<.45?'rain':'speed')
   this.foul=-4
  }
  if(!cfg.police||this.cool>0){this.cool=max(0,this.cool-dt);return}
  if(this.state!=='pursuit'){
   this.suspended=clamp(this.suspended+(over>6?dt:-dt*2.55),0,3)
   const was=this.state
   this.heat=clamp(this.heat+(this.suspended>=3?dt*clamp((over-3)*.0048,.036,.54):-dt*.185))
   this.state=this.heat>.001?'warning':'off'
   if(was==='off'&&this.state==='warning')this.notify('warning')
   if(this.heat>=1){
    this.traffic.dispatch()
    if(this.traffic.police){this.state='pursuit';this.notify('siren');this.safe=0}
   }
  }else{
   this.traffic.reinforce()
   const cop=this.traffic.police
   if(!cop){this.state='off';this.heat=0;return}
   if(cop.branch||cop.entry){
    this.busted=max(0,this.busted-dt*.23);this.safe=0
    return
   }
   const gap=abs((p.s-cop.s)*p.dir)
   this.busted=clamp(this.busted+((gap<16&&v<35||gap<10&&abs(p.x-cop.x)<3.5)?dt*(v<18?.4:.122):-dt*.19))
   if(this.busted>=1){this.finish('caught');return}
   const free=this.traffic.units.every(a=>!a.branch&&((p.s-a.s)*p.dir>205||abs(a.s-p.s)>350&&v<40))
   this.safe=clamp(this.safe+(free?dt:-dt*1.9),0,4.5)
   if(this.safe>=4.5){
    this.notify('escaped')
    this.traffic.retire();this.escapes++;this.state='off';this.heat=this.safe=this.busted=this.suspended=0;this.cool=19
   }
  }
 }
 reset(){
  const p=this.p,r=this.road,d=p.dir
  let x=1.75,n=r.lanes(p.s,d)
  for(let i=0;i<n;i++){
   const q=laneCentre(i)
   if(!this.traffic.list.some(a=>a.dir===d&&!a.branch&&abs(a.s-p.s)<12&&abs(a.x-q)<2.15)){x=q;break}
  }
  p.x=x;p.yaw=p.yawRate=p.spin=p.spinV=p.side=p.v=p.roll=p.motor=p.steer=0;p.gear=0;p.grace=2.5
  p.lastHit=null;p.damage=[null,null,null,null];p.kick=p.pushPitch=p.pushRoll=p.rubbing=p.interrupt=p.bump=p.bumpV=0
  this.disqualified=true;this.crashes++;this.notify('note',this.config.mode===2?'已复位 · 本次不计纪录':'已复位')
 }
 step(dt,cmd){
  if(this.done)return
  this.ticks++;this.elapsed+=dt;this.callTimeout-=dt
  if(this.config.limit&&this.traffic.traffic&&this.p.v>.1){
   const p=this.p
   let brake=0
   for(const a of this.traffic.list){
    if(a.dir!==p.dir||a.branch||abs(a.x-p.x)>2.04)continue
    const gap=(a.s-p.s)*p.dir-(p.l+a.l)*.5
    const closing=p.v-a.v
    if(gap>=0&&gap<max(3.2,p.v*1.3+max(0,closing)*max(0,closing)/10)){
     const wish=(closing+.5*(p.v*1.1+1.85-gap))*.18
     brake=max(brake,clamp(wish))
    }
   }
   if(brake>.03)cmd={...cmd,gas:0,brake:max(brake,cmd.brake||0)}
  }
  this.p.step(dt,cmd)
  const cut=this.p.lastHit
  if(cut?.kind==='rail'&&this.p.rubbing>.42&&this.p.v>7&&this.elapsed-(this.contacts.at(-1)?.at??0)>.061){
   this.contacts.push({...cut,at:this.elapsed,s:this.p.s,x:this.p.x,v:this.p.v,along:.71-this.traffic.rand()*1.6,seed:this.ticks*42+1,drag:true,power:.25*this.p.rubbing+.087})
   if(this.contacts.length>220)this.contacts.shift()
  }
  if(this.ticks%3===0)this.traffic.step(dt*3)
  this.patrol(dt)
  const p=this.p
  this.fastest=max(this.fastest,p.v*3.6)
  this.remaining=max(0,(this.end-p.s)*p.dir)
  this.travel=clamp(this.total-this.remaining,0,this.total)
  this.rank=1+this.traffic.racers.filter(a=>a.finished||(a.s-p.s)*p.dir>0).length
  if(abs(p.lateralAcc)>4.7||p.acc< -5.6||p.acc>5.9)this.hard+=dt
  this.replay.step();this.take.record()
  const limit=speedAt(p.s)
  if(limit!==this.lastSpeed){this.notify('limit',limit);this.lastSpeed=limit}
  let progress=this.travel/this.total
  if(progress>=(this.splitIndex+1)*.25&&this.splitIndex<3){
   this.splits.push(this.elapsed)
   this.notify('split',this.splitIndex++)
  }
  if(this.remaining<=0&&!this.done)this.finish('arrived')
 }
 finish(reason){
  if(this.done)return
  this.done=reason;this.take.record(true)
  const cfg=this.config
  this.score=reason==='caught'?0:round(400*clamp(this.par/max(1,this.elapsed))+
    350*clamp(1-this.crashes*.21)+250*clamp(1-(this.overspeed+this.hard*1.2)/max(1,this.elapsed)))
  let clean=cfg.mode!==2||!this.disqualified
  this.record=reason==='arrived'&&clean&&cfg.mode!==3&&(!this.ref||this.elapsed<this.ref.time)
  if(this.record){
   if(cfg.mode===2)this.ghostSaved=store('ghost:'+tripKey(cfg),this.replay.samples)
   this.saved=store(tripKey(cfg),{time:this.elapsed,splits:this.splits,score:this.score})
  }
  this.notify('finish',reason)
 }
}
