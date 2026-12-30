import {abs,floor,round,sin,cos,sqrt,hypot,atan2,PI,max,min,sign,clamp,mix,step,approach,rng,pick,laneCentre,laneOf} from './math.js'
import {contact,collide} from './collision.js'
import {density,cars,weatherList} from './cars.js'
import {length,speedAt} from './road.js'

export const vehicles=[
 {id:'sedan',l:4.7,w:1.85,h:1.48},{id:'suv',l:4.87,w:1.97,h:1.73},{id:'mpv',l:5.219,w:1.878,h:1.807},
 {id:'taxi',l:4.66,w:1.82,h:1.49},{id:'hatch',l:3.655,w:1.715,h:1.42},{id:'ev',l:4.65,w:1.87,h:1.45},
 {id:'police',l:4.92,w:2,h:1.75},{id:'compact',l:4.3,w:1.78,h:1.52}
]
export const trafficPaint=['#edeeee','#303643','#c5c4be','#06101b','#e6e9ef','#38516c','#f3f2ed','#82848b','#9c2729','#151b1c','#657079','#e6e6e6','#c2cccf','#363841','#2c4d58']
const shades=['#4ccaba','#efb845','#698dd5','#c95350','#69b576']
const rivals=['阿驰','小满','Kimi','念念','阿鹿','洛川']
const wetFactor=[1,.92,.81,.79]
const branchRange=295
const frontRange=640
const rearRange=350

export class Traffic{
 constructor(game){
  this.g=game;this.opt=game.config;this.road=game.road;this.p=game.p;this.list=[];this.rand=rng(this.opt.seed)
  this.nextId=0;this.planStep=0;this.spawnStep=0;this.branches=new Map();this.collideTimer=0;this.count=0;this.passed=0
  this.racers=[];this.units=[];this.usedEntry=null;this.nextDispatch=0;this.t=0;this.merged=0;this.exited=0
  this.wet=weatherList[this.opt.weather].wet
  this.traffic=this.opt.mode===2?0:[0,.97,.53,1.32][this.opt.traffic]
  this.forward=this.p.dir
  this.grid()
  if(this.traffic)this.seed()
 }
 grid(){
  const n=this.opt.mode===2?0:this.opt.rivals
  const d=this.p.dir
  for(let i=0;i<n;i++){
   const s=this.p.s+d*(5.6+floor(i/2)*7.3)
   const lane=(i%2)*max(1,this.road.lanes(s,d)-1)
   const car=(this.opt.car+1+i)%cars.length,c=cars[car]
   const a=this.create(s,d,lane,0,'rival')
   a.name=rivals[i];a.car=car;a.l=c.l;a.w=c.w;a.paint=c.paint[(i===0?1:2+i)%c.paint.length]
   a.aggression=.78+this.rand()*.21;a.target=min((48+i*2.8),c.vmax/3.6*.92)*wetFactor[this.opt.weather]
   a.launch=.13+i*.093;this.racers.push(a)
  }
 }
 intensity(s,d){return this.traffic*density(s,d,this.opt.time,this.opt.weekend)}
 // Don't put a vehicle in a nominal fourth lane until the paved width
 // has actually opened. Cut markers sit in the middle of the taper.
 usable(s,d){
  return max(1,min(this.road.lanes(s,d),floor((this.road.width(s,d)+.44)/3.5)))
 }
 spacing(s,d){
  const intensity=this.intensity(s,d)
  return clamp(11+17.8/max(.05,intensity),27,182)
 }
 cruise(s,d,l,vary=1){
  const jam=this.intensity(s,d)
  return (speedAt(s)/3.6)*(.997-.076*l)*vary*wetFactor[this.opt.weather]*(1-.42*step(.57,1.2,jam))
 }
 create(s,d,l,v,type='city'){
  const r=this.rand,id=this.nextId++,model=type==='police'?6:pick(r,[0,0,5,1,0,7,1,2,2,3,4,5,7,0,5,1,3,7])
  const spec=vehicles[model]
  const factor=.86+r()*.24
  let exit=null
  if(type==='city'&&r()<.43){
   const next=this.road.next(s+d*170,d)
   if(next&&(next.s-s)*d<1700&&l>=this.road.lanes(s,d)-2)exit=next
  }
  const a={id,type,s,dir:d,x:laneCentre(l),v:v??this.cruise(s,d,l,factor),lane:l,l:spec.l,w:spec.w,h:spec.h,model,
   paint:model===3?pick(r,shades):model===6?'#f3f6ff':pick(r,trafficPaint),factor,aggression:.52+r()*.23,
   blink:0,signal:0,laneDelay:0,target:0,acc:0,wheel:r()*5,yaw:0,side:0,braking:false,wait:r()*1.8,
   entry:null,exit,branch:null,branchU:0,branchX:0,impact:0,passed:false,stuck:0,phase:r()*6,age:0}
  this.list.push(a)
  return a
 }
 seed(){
  const r=this.rand
  for(const d of [1,-1]){
   for(let i=0;i<4;i++){
    let diff=-rearRange+r()*23
    while(diff<frontRange){
     const s=this.p.s+diff*this.p.dir
     if(s>=0&&s<length&&i<this.usable(s,d)&&(this.p.dir!==d||diff>max(57,this.racers.length*6+31)||diff< -35)){
      this.create(s,d,i)
     }
     diff+=this.spacing(s,d)*(.73+.88*r())
    }
   }
  }
  this.spawnRamps(true)
 }
 free(s,d,x,gap,ignore=null){
  if(this.p.dir===d&&abs(this.p.s-s)<gap&&abs(x-this.p.x)<2.15)return false
  for(const a of this.list)if(a!==ignore&&!a.branch&&a.dir===d&&abs(a.s-s)<gap&&abs(x-a.x)<2.2)return false
  return true
 }
 spawnRamps(seed=false){
  const r=this.rand
  for(const b of this.road.ramps){
   if(b.entry!==1||abs(b.s-this.p.s)>830)continue
   const d=b.dir,u=min(branchRange,b.len-5)
   const period=3.8/max(.19,this.intensity(b.s,d))
   if(!this.branches.has(b)){
    this.branches.set(b,this.t+r()*period)
    if(!seed&&abs(b.s-this.p.s)<530)continue
    let pos=21+r()*85
    while(pos<u){
     this.rampCar(b,pos)
     pos+=(.45+r()*.8)*period*10.5
    }
   }
   if(this.t<this.branches.get(b))continue
   if(this.list.some(a=>a.branch===b&&a.branchU>u-24))continue
   this.rampCar(b,u)
   this.branches.set(b,this.t+period*(.56+.83*r()))
  }
 }
 rampCar(b,u){
  let s=b.s-u*b.dir,l=this.road.lanes(b.s,b.dir)
  const a=this.create(s,b.dir,l,10+this.rand()*2)
  a.branch=b;a.branchU=u;a.exit=null;a.x=this.road.width(s,b.dir)+1.75;a.blink=-1
 }
 spawn(dt){
  this.spawnStep-=dt;if(this.spawnStep>0)return
  this.spawnStep=.365
  const r=this.rand
  for(const d of [1,-1]){
   for(const front of [1,-1]){
    const s=this.p.s+(front===1?frontRange-22:-rearRange+19)*this.forward
    if(s<0||s>length)continue
    const count=this.usable(s,d)
    for(let i=0;i<count;i++){
     if(!this.free(s,d,laneCentre(i),this.spacing(s,d)*(.8+r()*.45)))continue
     if(r()<.6)this.create(s,d,i)
    }
   }
  }
  this.spawnRamps()
 }
 get police(){
  if(this.units.length<2)return this.units[0]||null
  const cost=a=>abs(a.s-this.p.s)+(a.branch?85:0)
  return cost(this.units[0])<=cost(this.units[1])?this.units[0]:this.units[1]
 }
 get intercept(){return this.units.find(a=>a.branch||a.entry)}
 markUnit(a){
  a.aggression=1.01;a.target=72;this.units.push(a)
  this.g.notify('policeAdded',a)
  return a
 }
 interceptAhead(){
  const p=this.p,d=p.dir
  if(this.units.length>1||this.intercept||p.v<12||this.usedEntry)return false
  const approach=this.road.forDir(d).find(r=>{
   let gap=(r.s-p.s)*d
   return r.entry===1&&r.len>83&&gap>max(135,p.v*3.47)&&gap<min(674,max(320,p.v*13.7))&&(this.g.end-r.s)*d>110
  })
  if(!approach)return false
  const distance=(approach.s-p.s)*d
  const delay=clamp(distance/max(12,p.v)-2.34,1.95,13.3)
  const wish=clamp(delay*14.95,32,approach.len-11)
  const lane=this.road.lanes(approach.s,d)
  let u=wish
  const others=this.list.filter(a=>a.branch===approach)
  const suitable=pos=>pos>27&&pos<approach.len-8&&others.every(a=>abs(pos-a.branchU)>max(14,a.v*1.18))
  for(let n=0;n<9&&!suitable(u);n++)u=wish+(n%2?-1:1)*(1+floor(n/2))*9.4
  if(!suitable(u))return false
  const s=approach.s-u*d
  let a=this.create(s,d,lane,clamp(u/delay,10,17.8),'police')
  Object.assign(a,{branch:approach,branchU:u,exit:null,x:this.road.width(s,d)+1.75,blink:-1,source:approach,intercept:true})
  this.usedEntry=approach;this.markUnit(a)
  this.g.notify('intercept',{name:approach.name,s:approach.s,distance})
  return true
 }
 dispatch(){
  if(this.police||!this.opt.police||this.opt.mode===2)return
  const d=this.p.dir
  this.usedEntry=null;this.nextDispatch=this.t+4.6
  // An entrance is eligible only if the approaching unit can actually
  // reach the merge before the driver. Otherwise dispatch from behind.
  if(this.interceptAhead())return
  for(let n=0;n<20;n++){
   const gap=74+floor(n/3)*11
   const s=this.p.s-d*gap,l=n%this.usable(s,d)
   if(s<0||s>length||!this.free(s,d,laneCentre(l),9))continue
   this.markUnit(this.create(s,d,l,min(54,this.p.v+4.5),'police'));return
  }
 }
 reinforce(){
  if(this.t<this.nextDispatch||this.usedEntry||this.units.length!==1)return
  this.nextDispatch=this.t+.7
  if(this.p.v*3.6>speedAt(this.p.s)+23)this.interceptAhead()
 }
 retire(){
  for(const cop of this.units){
   cop.type='city';cop.model=1;cop.target=this.cruise(cop.s,cop.dir,cop.lane)
   if(!this.traffic)cop.gone=true
  }
  this.units.length=0;this.usedEntry=null
 }


 // Candidate lanes are scored from leading and trailing gaps, including vehicles moving into the lane.
 sense(a,l,ignorePlayer=false){
  const x=laneCentre(l),d=a.dir
  let gap=350,closing=0,back=280,tailV=0,front=null
  const test=b=>{
   if(b===a||b.dir!==d||b.branch||b.finished)return
   let sep=(b.s-a.s)*d
   if(sep>gap+6||sep< -back-6)return
   if(abs(b.x-x)>2.05&&(b.lane!==l||b.laneDelay>0)){
    // A car signalling at the taper gets space from the next car behind.
    if(!(b.yieldTo===l&&sep>6.8&&sep<58&&abs(b.x-x)<4.9))return
   }
   let space=abs(sep)-.5*(a.l+b.l)
   if(sep>0&&space<gap){gap=space;closing=a.v-b.v;front=b}
   else if(sep<=0&&space<back){back=space;tailV=b.v}
  }
  if(!ignorePlayer)test(this.p)
  for(const b of this.list)test(b)
  let speed=a.target
  let headway=a.type==='city'?1.33:a.type==='police'?.49:.65
  const buffer=(headway+.13*this.wet)*a.v+2.5+max(0,a.v*closing/8)
  let safe=back>max(6,tailV*.41+max(0,tailV-a.v)*1.1)&&gap>max(5,a.v*.4+max(0,closing)*1.1)
  if(front)speed=min(speed,max(0,front.v+clamp((gap-(2.2+headway*a.v))*.42,-10,70)))
  return {speed,gap,back,buffer,closing,front,safe}
 }
 intent(a,l,force=false){
  if(l===a.lane)return
  a.blink=sign(l-a.lane);a.lane=l;a.laneDelay=force?.03:a.type==='city'?.58:.18;a.signal=a.type==='city'?2.5:1.6
  a.wait=a.type==='city'?3.2+this.rand()*2.1:.83
 }
 decide(a){
  const d=a.dir,r=this.road
  if(a.branch){
   if(a.branch.entry===-1){a.target=10.55;return}
   a.target=mix(11.1,max(12,this.cruise(a.s,d,max(0,a.lane-1))),step(85,6,a.branchU))
   if(a.type==='police'){
    const lead=(a.branch.s-this.p.s)*d
    a.target=clamp(a.branchU/max(1,lead/max(3,this.p.v)-1.43),12.9,19.7)
   }
   for(const b of this.list)if(b!==a&&b.branch===a.branch&&b.branchU<a.branchU)
    a.target=min(a.target,max(0,b.v+(a.branchU-b.branchU-8-a.v)*.35))
   return
  }
  const n=this.usable(a.s,d),ahead=this.usable(a.s+d*max(a.v*4.8,90),d)
  a.yieldTo=null
  let maxLane=min(n,ahead)-1,force=a.lane>maxLane
  let police=a.type==='police',fast=a.type!=='city'
  if(a.entry){
   const u=(a.s-a.entry.s)*d
   let l=n-1
   if(u<10){a.target=this.cruise(a.s,d,l);return}
   let next=this.sense(a,l)
   if(next.safe||u>67||r.aux(a.s+d*23,d)<3.06){
    this.intent(a,l,true);a.entry=null;this.merged++
   }else{
    a.target=clamp(next.speed+(next.back<5?1:-1),.2,max(1,(101-u)*.48))
    if(next.gap<3)a.target=1
    return
   }
  }
  let urgentExit=a.exit&&(a.exit.s-a.s)*d<275
  if(a.exit&&(a.exit.s-a.s)*d< -6){a.exit=null;a.branchX=0}
  let cruising=this.cruise(a.s,d,a.lane,a.factor)
  if(fast){
   let curve=abs(r.bend(a.s,d,clamp(a.v*3.25,105,225)).cur)
   let curveMax=sqrt((police?8.7:8.2)*wetFactor[this.opt.weather]/max(.00001,curve))
   if(police){
    const delta=(this.p.s-a.s)*d
    a.target=min(72,curveMax,delta<0?clamp(this.p.v*.78+delta*.062,7.5,28):max(0,this.p.v+clamp((delta-8)*.5,-25,16)))
    let goal=clamp(laneOf(this.p.x),0,maxLane)
    const lane=a.lane+sign(goal-a.lane)
    const ahead=a.intercept&&delta< -25&&delta> -95
    if(a.lane!==goal&&(delta<60&&delta>0||ahead)&&!a.laneDelay&&a.wait<.3&&this.sense(a,lane).safe)this.intent(a,lane,true)
   }else{
    const pace=clamp((this.p.s-a.s)*d/165,-1,1)
    a.target=min(cars[a.car].vmax/3.6*.954,(52+a.id*1.76+pace*3.75+3.4*sin(a.s*.002+a.id))*wetFactor[this.opt.weather],curveMax)
    if(a.launch>this.t)a.target=0
   }
  }else a.target=cruising
  if(force){
   const l=max(maxLane,a.lane-1),test=this.sense(a,l)
   const room=r.width(a.s+d*max(7,a.v*1.15),d)-laneCentre(a.lane)
   if(test.safe||room<1.42&&test.back>2.2&&test.gap>2.2||room<.35){
    this.intent(a,l,true)
   }else{
    a.blink=-1;a.signal=.61;a.yieldTo=l
    if(test.back<2.2&&test.gap>5.7)a.target=min(a.target,max(2.85,test.speed+1.5))
    else a.target=min(test.speed,a.target*.86)
   }
  }
  let cur=this.sense(a,a.lane)
  if(!force&&a.wait<=0&&!a.entry&&(!police||(this.p.s-a.s)*d>37)){
   let best=null,bestGain=fast?.33:1.44
   for(let l=max(0,a.lane-1);l<=min(a.lane+1,maxLane);l++){
    if(a.lane===l)continue
    const test=this.sense(a,l)
    if(!test.safe)continue
    const gain=test.speed-cur.speed+(min(test.gap,100)-min(cur.gap,100))*(fast?.051:.024)
     +(urgentExit?(l-a.lane)*24:0)+(!fast&&l>a.lane&&cur.gap>75?.61:0)
    if(gain>bestGain){best=l;bestGain=gain}
   }
   if(best!==null)this.intent(a,best)
  }
  if(a.exit&&a.lane===n-1){
   let u=(a.exit.s-a.s)*d
   if(u<165){a.blink=1;a.signal=2;a.target=min(a.target,11.8+max(0,u)*.071)}
   if(u<92&&u>0)a.branchX=step(92,4,u)
  }
  if(a.laneDelay<=0&&laneOf(a.x)!==a.lane&&a.branchX===0){
   let test=this.sense(a,laneOf(a.x))
   if(test.speed<cur.speed)cur=test
  }
  if(cur.front){
   if(cur.front===this.p&&police){
    a.target=min(a.target,max(0,this.p.v+(cur.gap-3.3)*1.5))
   }else a.target=min(a.target,cur.speed)
   if(cur.gap<max(1.8,cur.closing*.48+.65))a.target=min(a.target,max(0,cur.front.v-max(0,cur.closing*.51)))
  }
 }
 move(a,dt){
  const d=a.dir,r=this.road
  a.wait-=dt;a.age+=dt;if(a.skid)a.skid=max(0,a.skid-dt*1.44);a.impact=max(0,a.impact-dt)
  a.signal=max(0,a.signal-dt);a.laneDelay=max(0,a.laneDelay-dt)
  if(!a.signal&&!a.entry&&!a.branch)a.blink=0
  const fast=a.type!=='city',police=a.type==='police'
  let accel=fast?police?min(8.25,238/max(a.v,1)):min(cars[a.car].init,cars[a.car].power*1000/cars[a.car].m/max(a.v,1)):2.66
  let want=clamp((a.target-a.v)*(fast?2.6:1.38),fast?-10.6:-7.6,accel)
  a.acc=approach(a.acc,want,want< -3?14:6,dt)
  a.v=max(0,a.v+a.acc*dt)
  a.braking=a.acc< -.83||a.v<.2||a.impact>0
  let dist=a.v*dt
  a.wheel+=dist/.339
  if(a.branch){
   const b=a.branch
   a.branchU-=b.entry*dist
   if(a.branchU>b.len-4){a.gone=true;this.exited++;return}
   a.s=b.s-b.entry*a.branchU*d
   if(a.branchU<=0){
    a.entry=b;a.branch=null;a.branchU=0;a.x=r.width(a.s,d)+1.75;a.blink=-1
    a.lane=r.lanes(a.s,d)
   }
   return
  }
  a.s+=d*dist
  if(a.exit&&a.branchX>.94&&(a.s-a.exit.s)*d>=0){
   a.branch=a.exit;a.exit=null;a.branchU=max(0,(a.s-a.branch.s)*d);a.branchX=0;a.yaw=0;return
  }
  let tx=laneCentre(a.lane)
  if(a.entry)tx=r.width(a.s,d)+1.75
  else if(a.branchX>0)tx=mix(tx,r.width(a.s,d)+1.75,a.branchX)
  else tx=min(tx,r.width(a.s,d)-1.08)
  let rate=fast?4.45:2.4
  let side=clamp((tx-a.x)*(fast?3.6:2.25),-rate,rate)*step(.02,4,a.v)
  if(a.laneDelay>0)side=0
  a.side=approach(a.side,side,fast?8:5,dt)
  a.x+=a.side*dt;a.yaw=approach(a.yaw,clamp(atan2(a.side,max(a.v,4)),-.128,.128),9,dt)
  if(fast&&!police&&!a.finished&&(a.s-this.g.end)*d>=0)a.finished=this.g.elapsed
 }
 // Resolve residual contact after concurrent lane changes in front-to-back order.
 separate(){
  const active=this.list.filter(a=>!a.finished&&!a.branch&&!a.gone)
  active.sort((a,b)=>b.s*b.dir-a.s*a.dir)
  let again=true
  for(let pass=0;pass<4&&again;pass++){
   again=false
   for(let i=1;i<active.length;i++){
   const a=active[i]
   for(let j=i-1;j>=0;j--){
    const b=active[j]
    if(a.dir!==b.dir)continue
    const gap=(b.s-a.s)*a.dir
    if(gap>6.25)break
    let dx=a.x-b.x,across=abs(dx)
    if(across>(a.w+b.w)*.5+.045)continue
    const overlap=(a.l+b.l)*.5+.17-gap
    if(overlap<=0)continue
    if(overlap<.00001)continue
    again=true
    if(across>1.26&&overlap>.72&&pass<3){
     const e=sign(dx)*(.5*(a.w+b.w)+.05-across)
     // Constrain BOTH cars to the deck. A narrow curb-side gap must
     // never be resolved by pushing the right-hand car through the wall.
     let u=a.side*dx<0?clamp(a.x+e,a.left,a.right)-a.x:0
     const v=clamp(b.x+u-e,b.left,b.right)-b.x
     u=clamp(a.x+e+v,a.left,a.right)-a.x
     if(abs(u-v-e)<.001){
      a.x+=u;b.x+=v
      for(let car of [a,b])if((car===a?dx:-dx)*car.side<0){car.side*=.05;car.laneDelay=.2}
      continue
     }
    }
    a.s-=a.dir*overlap
    a.right=this.road.width(a.s,a.dir)+this.road.aux(a.s,a.dir)-a.left+.114
    a.x=min(a.x,a.right)
    if(a.v>b.v){a.v=max(0,b.v-.4);a.braking=true;a.acc=min(a.acc,-1.5)}
   }
   }
  }
 }
 contacts(dt){
  const p=this.p,dir=p.dir
  for(const a of this.list){
   if(a.dir!==dir||a.branch||a.finished||a.gone)continue
   const dx=a.x-p.x,ds=(a.s-p.s)*dir
   if(abs(ds)>24)continue
   const hit=this.g.elapsed>.21&&p.grace<=0?contact(p,a,dx,ds):null
   if(hit){
    collide(this.g,p,a,hit)

   }else if(!a.passed&&a.type==='city'&&ds< -3&&ds> -6&&p.v-a.v>1.8&&p.s*dir>this.g.start*dir+12){
    a.passed=true;this.passed++
    if(abs(dx)<2.68&&p.v>11)this.g.nearMiss(a,dx)
   }
   if(a.type==='city'&&ds< -3.8&&ds> -11&&abs(dx)<1.69&&abs(p.side)>1.18&&dx*p.side>0&&p.v>9)this.g.call('cut')
  }
 }
 step(dt){
  this.t+=dt
  if(this.traffic)this.spawn(dt)
  this.planStep-=dt
  if(this.planStep<=0){
   this.planStep+=.138
   for(const a of this.list)this.decide(a)
  }
  for(const a of this.list)this.move(a,dt)
  this.contacts(dt)
  for(const a of this.list){
   if(a.branch||a.gone||a.finished)continue
   let pad=a.w*.5+.108
   let hi=this.road.width(a.s,a.dir)+this.road.aux(a.s,a.dir)-pad+.114
   a.left=pad;a.right=hi
   let x=clamp(a.x,pad,hi)
   if(abs(a.x-x)>.001){
    if((a.x-x)*a.side>0)a.side*=.5
    a.x=x
   }
  }
  this.separate()
  let count=0
  for(const a of this.list){
   const gap=(a.s-this.p.s)*this.forward
   if(a.gone||a.type==='city'&&(gap< -rearRange||gap>frontRange||a.s< -35||a.s>length+35))continue
   this.list[count++]=a
  }
  this.list.length=count
 }
}

