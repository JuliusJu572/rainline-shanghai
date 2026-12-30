import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Driver} from '../src/physics.js'
import {settings,cars} from '../src/cars.js'
import {contact,collide} from '../src/collision.js'
import {road,race,drive,step} from './fixtures.js'
import {bridge} from '../src/road.js'

const car=(i=0,weather=0,s=2200)=>new Driver(road,{...settings,car:i,weather},s)
function straight(i,w){
 const p=car(i,w)
 while(p.t<15&&p.v<100/3.6)p.step(step,{gas:1})
 assert.ok(p.t<15)
 const t=p.t,s=p.s
 while(p.t-t<12&&p.v>.05)p.step(step,{brake:1})
 assert.ok(p.v<.06)
 return {t,braking:p.s-s}
}
test('five distinct cars, the EV launches promptly, rain extends braking',()=>{
 const times=[]
 for(let i=0;i<cars.length;i++){
  const dry=straight(i,0),rain=straight(i,2)
  assert.ok(rain.braking>dry.braking*1.17)
  assert.ok(dry.braking>27&&dry.braking<55)
  times.push(dry.t)
 }
 assert.equal(new Set(times).size,5)
 assert.ok(times[1]<times[2]&&times[0]<times[2])
 const ev=car(1),ice=car(2)
 for(const p of [ev,ice]){
  for(let i=0;i<16;i++)p.step(step,{gas:1})
  p.v=30
  for(let i=0;i<240;i++)p.step(step,{})
 }
 assert.ok(ev.v<ice.v-1.5)
 assert.equal(ev.gear,0)
 assert.ok(ev.rpm>0)
})
test('wet expansion joint unloads both axles separately and grip recovers',()=>{
 const low=[]
 for(let wet of [0,1]){
  const p=car(0,wet?2:0,bridge-4),events=[]
  p.v=28;p.event=(k,i)=>events.push([k,i,p.s])
  let worst=2
  for(let tick=0;tick<70;tick++){
   p.step(step,{gas:.24,steer:.12})
   worst=Math.min(worst,...p.tire)
  }
  const hits=events.filter(x=>x[0]==='seam')
  assert.deepEqual(hits.map(x=>x[1]),[0,1])
  assert.ok(Math.abs(hits[1][2]-hits[0][2]-p.c.base)<.35)
  assert.ok(p.tire.every(value=>value>worst))
  low.push(worst)
 }
 assert.ok(low[1]<low[0]*.57)
})
test('separating axes distinguish front, rear and lateral damage',()=>{
 for(let dir of [1,-1])for(let [dx,dz,speed,kind,slot] of [[.55,4.24,10,'front',0],[-.3,-4.3,50,'back',1],[-1.72,.5,24,'side',2],[1.72,.45,17,'side',3]]){
  const g=race({dir,car:1}),p=g.p
  p.s=8050;p.x=5.25;p.v=30;p.side=Math.sign(dx)*4;g.elapsed=8.2
  const a=g.traffic.create(p.s+dir*dz,dir,1,speed)
  Object.assign(a,{l:4.74,w:1.9,x:p.x+dx})
  const h=contact(p,a,dx,dz)
  assert.ok(h)
  assert.equal(contact(p,a,3,8),null)
  collide(g,p,a,h)
  assert.equal(g.crashes,1)
  assert.equal(p.lastHit.kind,kind)
  assert.ok(p.kick>.15&&p.interrupt>.02&&p.damage[slot])
  assert.ok(a.damage[[1,0,3,2][slot]])
  assert.ok(p.spinV!==0)
  if(kind==='front')assert.ok(a.v>speed&&p.v<25)
  if(kind==='back')assert.ok(p.v>30&&a.v<speed)
  g.reset()
  assert.equal(p.lastHit,null)
  assert.ok(p.damage.every(x=>!x))
 }
})
test('guardrail contact reduces speed and leaves a scrape on the correct side',()=>{
 const g=race(),p=g.p
 Object.assign(p,{s:6700,x:1.06,side:-4,yaw:-.09,v:35})
 drive(g,.09)
 assert.ok(p.v<31)
 assert.ok(p.damage[2]&&p.x>=p.w*.5)
 assert.equal(p.lastHit.kind,'rail')
 assert.ok(g.contacts.length>0)
})

