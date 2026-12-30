import {test} from 'node:test'
import assert from 'node:assert/strict'
import {road as r,data} from './fixtures.js'
import {stages,length,bridge,locate,speedAt,jointDistance,project} from '../src/road.js'
import {sights} from '../src/sights.js'

test('29.06 km corridor, north and south are continuous offset frames',()=>{
 assert.equal(r.n,5813)
 assert.equal(length,29059.467)
 const p=r.line(bridge)
 assert.ok(Math.hypot(p.x,p.z)<3)
 assert.equal(locate(bridge),'卢浦大桥')
 assert.equal(jointDistance(bridge+92.5),0)
 assert.equal(speedAt(bridge),60)
 assert.equal(speedAt(18800),80)
 for(let d of [1,-1]){
  for(let i=0;i<=length;i+=4){
   const a=r.frame(i,d,1.75),b=r.frame(i+4*d,d,1.75)
   const ds=Math.hypot(b.x-a.x,b.z-a.z)
   assert.ok(ds>3.25&&ds<4.95,'sample spacing at '+i+' / '+d+' = '+ds)
   const q=r.nearest(a.x,a.z,i+4)
   assert.ok(Math.abs(q.s-i)<.19)
   assert.ok(Math.abs(q.offset-d*(q.g+1.75))<.1)
   assert.ok(r.width(i,d)>=7&&r.width(i,d)<=14)
   assert.ok(r.aux(i,d)>=0&&r.aux(i,d)<=3.5)
   assert.ok(Math.abs(a.slope)<.1)
  }
 }
})
test('81 ramp throats align with the outer edge in direction of travel',()=>{
 assert.equal(r.ramps.length,81)
 for(let dir of [1,-1]){
  const list=r.forDir(dir)
  assert.equal(list.filter(b=>b.entry===1).length,21)
  assert.equal(list.filter(b=>b.entry===-1).length,dir===1?20:19)
  for(const [i,b] of list.entries()){
   if(i>0)assert.ok((b.s-list[i-1].s)*dir>=0)
   assert.ok(b.len>25)
   const g=b.path.sample(0,-b.entry),main=r.frame(b.s,dir,r.width(b.s,dir)+1.75)
   assert.ok(Math.hypot(g.x-main.x,g.y-main.y,g.z-main.z)<.01)
   assert.ok(g.c*main.c+g.h*main.h>.95,'ramp heading '+b.s)
   assert.ok(r.near(b.s).includes(b))
  }
 }
})
test('each stage and camera has a valid segment and target',()=>{
 const landmarks=data('landmarks')
 assert.equal(stages.length,7)
 assert.equal(stages[0].b,length)
 for(const e of stages)assert.ok(e.a>=0&&e.b<=length&&e.a<e.b)
 assert.equal(sights.length,18)
 assert.equal(new Set(sights.map(k=>k.id)).size,sights.length)
 for(const sight of sights){
  const {s,to}=sight
  assert.ok(s>0&&s<length)
  if(Array.isArray(to)){assert.ok(to[0]<length&&to[0]>0);continue}
  const f=landmarks.find(b=>b.id===to)
  assert.ok(f,to)
  const [x,z]=project(f.lon,f.lat),p=r.line(s)
  assert.ok(Math.hypot(x-p.x,z-p.z)<10000)
 }
})

