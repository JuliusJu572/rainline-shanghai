import {abs,sign,clamp,max,min,step,approach,exp,cos,sin,mix,round,PI,sqrt,atan2} from './math.js'
import {speedAt,bridge,roof,jointDistance,jointKey} from './road.js'
import {cars,weatherList} from './cars.js'

const GRAV=9.80665
export class Driver{
 constructor(road,config,s,lateral=5.25){
  this.road=road;this.config=config;this.c=cars[config.car]
  this.w=this.c.w;this.l=this.c.l
  this.type='player';this.dir=config.dir;this.s=s;this.x=lateral;this.v=0
  this.gear=0;this.shift=0;this.shiftLock=0;this.rpm=this.c.idle
  this.steer=0;this.input=0;this.yaw=0;this.side=0;this.yawRate=0;this.slip=0;this.spin=0;this.spinV=0
  this.motor=0;this.gas=0;this.brake=0;this.absActive=0;this.tc=0;this.stability=0
  this.pitch=0;this.roll=0;this.bump=0;this.bumpV=0;this.lateralAcc=0;this.acc=0
  this.wet=0;this.wind=0;this.cover=0;this.slide=0;this.drift=0;this.skid=0;this.vibration=0
  this.wheel=0;this.t=0;this.joints=[null,null,null,null];this.hits=[0,0,0,0];this.tire=[1,1,1,1]
  this.damage=[null,null,null,null];this.lastHit=null;this.kick=this.pushPitch=this.pushRoll=this.rubbing=this.interrupt=0
  this.seam=0;this.scrape=0;this.grace=0;this.braking=false;this.blink=0
 }
 shiftTo(i){
  this.gear=i;this.shift=this.c.driveTime;this.shiftLock=.5
 }
 motorStep(dt,input,speed){
  const c=this.c,g=c.gears,u=speed*3.6
  let rpm=this.rpm,n=this.gear
  this.shift=max(0,this.shift-dt);this.shiftLock=max(0,this.shiftLock-dt)
  if(c.ev)rpm=c.red*u/g[0]
  else{
   const powerShift=.68+input*.305
   if(!this.shiftLock){
    if(u>powerShift*g[n]&&n<g.length-1)this.shiftTo(++n)
    else if(n>0&&u<g[n-1]*(.45+.285*input))this.shiftTo(--n)
   }
   rpm=max(c.idle+input*min(3100,c.red*.39)*step(18,0,speed),c.red*u/g[n])
  }
  this.rpm=approach(this.rpm,rpm,c.ev?25:19,dt)
  this.motor=approach(this.motor,input,1/c.lag,dt)
  const q=clamp(rpm/c.red),drive=c.power*1000/c.m/max(1,speed)
  const torque=c.ev?min(c.init,drive):min(c.init*(.88+.16*step(.12,.57,q)),drive*clamp(.23+1.07*q-.28*q*q,.32,1))
  return torque*this.motor*(this.shift>0?.19:1)*step(c.vmax+1,c.vmax-3,u)
 }
 tires(dt,wet){
  // Sweep the whole travelled interval at each tyre, including narrow seams at high speed.
  const c=this.c
  for(let i=0;i<4;i++){
   const axle=i<2?1:-1,side=i&1?1:-1
   const wheelX=this.x+side*(c.w*.412)+this.yaw*axle*c.base*.5
   const wheelS=this.s+this.dir*(axle*c.base*.5-side*this.yaw*c.w*.412)
   const distance=jointDistance(wheelS)
   if(distance<.135+this.v*dt*.52&&this.v>1){
    const key=jointKey(wheelS)
    if(this.joints[i]!==key){
     this.joints[i]=key;this.hits[i]=.076+wet*.078
     this.seam=.27;this.vibration=max(this.vibration,.22)
     this.bumpV+=.06*min(1,this.v/15)
     if(i%2===0)this.event?.('seam',i/2)
    }
   }
   this.hits[i]=max(0,this.hits[i]-dt)
   let paint=abs(wheelX-round(wheelX/3.5)*3.5)<.10&&(wheelS%9<3.0)
   const surface=(paint?1-wet*.225:1)*(1-(.16+wet*.44)*step(0,.050,this.hits[i]))
   this.tire[i]=surface*c.mu*(1-.295*wet)
  }
 }
 step(dt,cmd){
  const c=this.c,opt=this.config,d=this.dir,road=this.road,weather=weatherList[opt.weather]
  this.t+=dt
  const s=this.s,v=this.v,kph=v*3.6,f=road.line(s,d),maxKph=speedAt(s)
  let gas=clamp(cmd.gas||0),brake=clamp(cmd.brake||0)
  this.interrupt=max(0,this.interrupt-dt);this.rubbing*=exp(-dt*6.5)
  this.kick*=exp(-dt*5.41);this.pushPitch*=exp(-dt*6.17);this.pushRoll*=exp(-dt*5.51)
  gas*=1-step(0,.267,this.interrupt)
  this.grace=max(0,this.grace-dt);this.scrape=max(0,this.scrape-dt)
  this.cover=approach(this.cover,roof(s,d)?1:0,5,dt)
  const wet=clamp(weather.wet*(.96+.045*sin(s*.117)+.04*sin(s*.028))*(1-this.cover*.88)-(weather.id==='wet'?min(.28,this.t*.00046):0))
  this.wet=wet;this.seam=max(0,this.seam-dt)
  this.tires(dt,wet)
  this.vibration*=exp(-dt*9);this.bumpV+=(-200*this.bump-9*this.bumpV)*dt;this.bump+=this.bumpV*dt
  if(opt.limit){
   gas*=step(maxKph+.1,maxKph-2.7,kph)
   brake=max(brake,step(maxKph+.2,maxKph+5,kph)*.36)
  }
  if(brake>.08)gas*=clamp(1-3*brake)
  this.gas=gas;this.brake=approach(this.brake,brake,21,dt)
  const drive=this.motorStep(dt,gas,v)
  const resistance=c.drag*v*v/c.m+.155
  let decel=this.brake*11.8+(gas<.04?c.regen*step(.1,4,v):0)
  const raw=drive-decel
  const front=.5*(this.tire[0]+this.tire[1]),rear=.5*(this.tire[2]+this.tire[3])
  const limit=(front+rear)*.5*GRAV,accLimit=raw<0?limit:mix(limit,GRAV*rear*.89,c.gripBias)
  const assisted=opt.assist!==0
  this.tc=approach(this.tc,raw>accLimit?1:0,12,dt)
  this.absActive=approach(this.absActive,-raw>limit?1:0,13,dt)
  const accel=clamp(raw,-limit,accLimit)
  this.acc=accel-resistance-GRAV*f.slope
  this.v=max(0,v+this.acc*dt)
  if(v<.03&&!gas&&brake<.1)this.v=0
  this.braking=this.brake>.06||this.acc< -1.46
  this.wheel+=this.v*dt/(c.h>1.6?.39:.343)
  const turn=clamp(cmd.steer||0,-1,1)
  this.input=approach(this.input,turn,abs(turn)>abs(this.input)?9.8:16,dt)
  // Progressive steering rack with speed-sensitive lock and a limited lane tangent correction.
  const demand=this.input*(.66+.34*abs(this.input)),rack=c.turn*(assisted?10.15:11.25)
  const desiredAngle=demand*min(.445,atan2(c.base*rack,v*v+5))
  const anticipation=road.line(s+v*d*.33,d).k
  const curvature=mix(f.k,anticipation,.45)
  const ratio=assisted?.817-.34*step(100,200,kph):.56-.32*step(70,180,kph)
  const follow=curvature*ratio
  const desiredYaw=follow*v+Math.tan(desiredAngle)*v/c.base
  const restore=(assisted?4.6:3.8)*this.yaw*(1-abs(demand)*.52)
  const yawTarget=desiredYaw-restore
  const turnSpeed=step(.1,7,v)
  this.steer=approach(this.steer,desiredAngle+c.base*follow,12*c.stiff,dt)
  const demandedLat=yawTarget*v
  const friction=clamp(abs(accel)/max(.3,limit),0,.99)
  const available=limit*sqrt(max(.12,1-friction*friction*.84))
  const lateralLimit=available*(c.drive==='前置前驱'?1-.26*this.motor*step(.5,5,abs(demandedLat)):1)
  const force=clamp(demandedLat,-lateralLimit,lateralLimit)
  const wind=step(610,240,abs(s-bridge))*(weather.fog*1.12+.12)*(sin(this.t*.55)+.62*sin(s*.018))*d*step(2,22,v)*(c.h/1.55)
  this.wind=wind
  const rearBreak=clamp((abs(demandedLat)+max(0,raw)*(.5+c.gripBias*.36)-GRAV*rear*.94)/7)
  const loss=sign(demandedLat)*rearBreak*step(.3,3.7,abs(demandedLat))*step(4,17,v)
  const sideways=loss*(.27+wet*.48)*(assisted?.64:1.08)*(c.gripBias+.43)
  this.drift=approach(this.drift,sideways,9,dt)
  this.stability=approach(this.stability,abs(this.drift)>.095?1:0,11,dt)
  this.spinV+=(-this.spin*(assisted?29:20)-this.spinV*(assisted?8:5.9)+this.drift*8)*dt
  this.spin=clamp(this.spin+this.spinV*dt,-.34,.34)
  this.yawRate=approach(this.yawRate,force/max(.14,v),c.stiff*(assisted?15.8:12.2),dt)
  const along=v*cos(this.yaw)/clamp(1-(this.x+f.g)*f.k,.83,1.19)
  this.yaw=clamp(this.yaw+(this.yawRate-f.k*along)*dt,-.42,.42)
  this.yaw*=exp(-dt*((1-turnSpeed)*6+step(0,1,1-abs(turn))*.6))
  this.skid=approach(this.skid,clamp((abs(demandedLat)-available*.88)/4+abs(sideways)*.56+this.absActive*.5),12,dt)
  const targetSide=v*sin(this.yaw)-this.drift*1.45+wind*.4
  this.side=approach(this.side,targetSide,(assisted?15:11)*max(.5,1-wet*.23),dt)
  this.slide=atan2(this.side,max(v,1))
  this.x+=this.side*dt;this.s+=d*along*dt
  this.lateralAcc=approach(this.lateralAcc,force+wind,13,dt)
  this.roll=approach(this.roll,c.roll*this.lateralAcc/GRAV,9*c.stiff,dt)
  this.pitch=approach(this.pitch,c.flex*this.acc/GRAV,8*c.stiff,dt)
  const left=c.w*.5+.075,right=max(left,road.width(this.s,d)+road.aux(this.s,d)-left+.19)
  if(this.x<left||this.x>right){
   const n=this.x<left?1:-1
   this.x=clamp(this.x,left,right)
   const strength=abs(this.side)+abs(this.yaw)*v
   if(!this.scrape&&!this.grace&&strength>.24){
    const power=clamp(.102+strength*.071+v*.0037,.12,1)
    this.event?.('rail',{kind:'rail',side:-n,along:clamp(.37+strength*.064,.33,.98),power,force:strength})
    this.scrape=.69;this.v*=clamp(.957-strength*.035,.56,.96)
   }
   this.v*=exp(-dt*.38)
   this.rubbing=max(this.rubbing,min(.81,this.v*.027))
   const rebound=clamp(.36+strength*.18,.28,3.84)
   this.side=n*rebound;this.yaw=n*min(.114,rebound*1.08/max(5,v));this.yawRate=0
   this.spinV=n*min(2.16,.23+strength*.171)
  }
 }
}
