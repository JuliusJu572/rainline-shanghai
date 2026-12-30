import {abs,sign,min,max,clamp,cos,sin,step} from './math.js'
import {cars} from './cars.js'

const mass=[1640,2065,2030,1580,1250,1855,2210,1400]
// Separating axes in the local carriageway frame, including the player's
// slip angle. Leave a few centimetres at the rounded ends of both bumpers.
export function contact(p,a,dx,dz){
 if(abs(dz)>6.15||abs(dx)>4.21)return null
 const theta=p.yaw+p.spin,alpha=a.yaw||0
 const pc=cos(theta),ps=sin(theta),ac=cos(alpha),as=sin(alpha)
 const w0=p.w*.5-.032,w1=a.w*.5-.032,l0=p.l*.5-.076,l1=a.l*.5-.078
 let depth=1e3,x=0,z=0
 const test=(u,v)=>{
  let offset=dx*u+dz*v
  const width=w0*abs(pc*u-ps*v)+l0*abs(ps*u+pc*v)+w1*abs(ac*u-as*v)+l1*abs(as*u+ac*v)
  const overlap=width-abs(offset)
  if(overlap<.00001)return false
  if(overlap<depth){const d=sign(offset)||1;depth=overlap;x=u*d;z=v*d}
  return true
 }
 if(!test(pc,-ps)||!test(ps,pc)||!test(ac,-as)||!test(as,ac))return null
 const forward=abs(z)>.66
 const cornerX=clamp(dx*.65,-w0,w0),cornerZ=clamp(dz*.65,-l0,l0)
 return {depth,x,z,forward,rx:forward?cornerX:w0*sign(x),rz:forward?l0*sign(z):cornerZ}
}
export function collide(game,p,a,h){
 const {x,z,depth,forward,rx,rz}=h
 const m1=p.c.m,m2=a.type==='rival'?cars[a.car].m:mass[a.model]||1710
 const share=m2/(m1+m2),dir=p.dir
 const vx=p.side-a.side,vz=p.v-a.v
 const closing=max(0,vx*x+vz*z),scrub=abs(vz*x-vx*z)
 const severity=closing+min(7.7,scrub*(forward?.152:.205))
 const force=clamp(.09+step(.25,21.4,severity)**.58*.91)
 const recent=game.elapsed-(a.lastContact??-10)<.632
 a.lastContact=game.elapsed
 const first=a.impact<=0&&p.scrape<=0&&severity>1.32&&(!recent||severity>8.1)
 if(first){
  const where=forward?(z>0?'front':'back'):'side'
  a.impact=1.07;p.scrape=.42
  game.hit(a,{kind:where,power:force,side:clamp(rx/(p.w*.5),-1,1),along:rz/(p.l*.5),force:severity})
 }
 const split=(min(depth,.93)+.024)
 p.x-=x*split*share;a.x+=x*split*(1-share)
 p.s-=dir*z*split*share;a.s+=dir*z*split*(1-share)
 if(closing<=0)return
 const restitution=.107+.117*step(13,0,closing)
 const impulse=(1+restitution)*closing
 const friction=min(1.7,scrub*.21,impulse*.38)*sign(vz*x-vx*z)
 const ix=impulse*x-friction*z,iz=impulse*z+friction*x
 p.v=max(0,p.v-iz*share)
 a.v=max(0,a.v+iz*(1-share))
 p.side=clamp(p.side-ix*share,-8.7,8.7)
 a.side=clamp(a.side+ix*(1-share),-7.4,7.4)
 const moment=clamp((iz*rx-ix*rz)*share/(m1*.00078+1.8),-4.66,4.66)
 p.spinV=clamp(p.spinV+moment,-5.4,5.4)
 a.yaw=clamp(a.yaw-moment*.062,-.32,.32)
 a.laneDelay=max(a.laneDelay,min(.41,force*.47));a.wait=max(a.wait,.41)
 if(first){
  p.v*=1-.085*force*force
  p.yaw+=clamp(moment*.029,-.113,.113)
  if(!forward){p.rubbing=max(p.rubbing,force);p.side-=x*force*1.89}
  a.skid=force*.9
 }
}
export function recordContact(game,touch,other){
 const p=game.p
 const {kind,power,along,side}=touch
 const rail=kind==='rail',front=kind==='front',back=kind==='back'
 const sideHit=kind==='side'||rail
 const j=sideHit?(side<0?2:3):front?0:1
 const hit={...touch,at:game.elapsed,s:p.s,x:p.x,dir:p.dir,v:p.v,other:other?.id??-1,
  seed:((game.crashes+7)*7907+Math.round(p.s*67))>>>0}
 const dent={power:clamp((p.damage[j]?.power||0)*.78+power*(rail?.71:1)),along,side,kind}
 p.damage=p.damage.slice();p.damage[j]=dent
 if(other){
  const j2=[1,0,3,2][j]
  other.damage=(other.damage||[null,null,null,null]).slice()
  other.damage[j2]={power:power*.83,along:-along,side:-side,kind}
 }
 p.lastHit=hit
 p.vibration=max(p.vibration,power)
 p.kick=power;p.bumpV+=power*(front?1.57:.95)
 p.pushRoll=clamp(p.pushRoll-side*power*(sideHit?.148:.082),-.19,.19)
 p.pushPitch=clamp(p.pushPitch-along*power*(front||back?.174:.075),-.22,.22)
 p.interrupt=max(p.interrupt,.036+power**1.48*(rail?.18:.385))
 if(sideHit)p.rubbing=max(p.rubbing,min(1,.17+power))
 if(!rail&&power>.23)p.skid=max(p.skid,power)
 game.contacts.push(hit)
 while(game.contacts.length>100||game.contacts[0].at<game.elapsed-26)game.contacts.shift()
 game.notify('hit',hit)
 return hit
}
