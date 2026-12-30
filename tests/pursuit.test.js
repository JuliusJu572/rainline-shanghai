import {test} from 'node:test'
import assert from 'node:assert/strict'
import {race,road} from './fixtures.js'
import {density} from '../src/cars.js'
import {speedAt} from '../src/road.js'

test('rush hour changes with direction, time of day and weekends',()=>{
 assert.ok(density(7100,1,1)>density(7100,-1,1))
 assert.ok(density(7100,1,1)>density(7100,1,1,true))
 assert.ok(density(21200,1,3)>density(21200,-1,3))
 const n=i=>race({time:i,traffic:1}).traffic.list.length
 assert.ok(n(5)<n(1))
})
test('the pre-alert is cancellable and the police switch is honoured',()=>{
 for(const police of [true,false]){
  const g=race({police})
  Object.assign(g.p,{s:6290,v:35})
  for(let i=0;i<41;i++)g.patrol(.1)
  assert.equal(g.state,police?'warning':'off')
  g.p.v=15
  for(let i=0;i<31;i++)g.patrol(.1)
  assert.equal(g.state,'off')
  assert.equal(g.traffic.police,null)
  g.p.v=47
  for(let i=0;i<90;i++)g.patrol(.1)
  assert.equal(g.state,police?'pursuit':'off')
  assert.equal(!!g.traffic.police,police)
 }
})
test('a patrol enters via each usable ramp and joins traffic before chasing',()=>{
 let tested=0
 for(const b of road.ramps.filter(r=>r.len>83&&r.entry===1)){
  const dir=b.dir,g=race({dir,police:true,traffic:1,weather:1}),p=g.p,t=g.traffic
  p.s=b.s-dir*343;p.v=37
  t.list=[];t.branches.clear();t.seed();t.dispatch()
  const cop=t.intercept
  if(!cop){
   assert.ok((t.police.s-p.s)*dir<0)
   continue
  }
  assert.equal(cop.type,'police')
  assert.equal(cop.branch.entry,1)
  assert.equal(cop.branch.dir,dir)
  assert.ok((cop.source.s-p.s)*dir>110&&cop.branchU>25)
  let entry=false
  for(let i=0;i<1600;i++){
   p.s+=dir*p.v/40;g.elapsed+=.025
   t.step(.025)
   if(cop.entry)entry=true
   if(entry&&!cop.entry)break
  }
  assert.ok(entry&&!cop.branch&&!cop.entry,'stalled patrol at '+b.name)
  tested++
 }
 assert.ok(tested>=38,'too few available entrances '+tested)
})
test('a trailing patrol can call one unit from a later entrance',()=>{
 const g=race({police:true}),t=g.traffic
 Object.assign(g.p,{s:6010,v:35})
 t.dispatch()
 assert.equal(t.units.length,1)
 assert.equal(t.intercept,undefined)
 Object.assign(g.p,{s:6600,v:36})
 t.t=9;t.reinforce();t.t=15;t.reinforce()
 assert.equal(t.units.length,2)
 assert.equal(t.intercept.source.name,'耀华路')
})
test('opening a gap clears the chase, staying boxed in ends the run',()=>{
 for(let escape of [true,false]){
  const g=race({police:true})
  g.p.s=6010;g.p.v=32;g.traffic.dispatch();g.state='pursuit'
  const cop=g.traffic.police
  cop.x=g.p.x;cop.s=g.p.s-(escape?257:6)
  g.p.v=escape?42:1
  for(let i=0;i<70&&!g.done;i++)g.patrol(.1)
  assert.equal(g.done,escape?false:'caught')
  if(escape){
   assert.equal(g.escapes,1)
   assert.ok(g.cool>0)
   assert.equal(g.traffic.police,null)
  }else assert.equal(g.score,0)
 }
})
test('a pinch at the taper never pushes a vehicle through the outer edge',()=>{
 const t=race().traffic
 const a=t.create(13189,1,2,9),b=t.create(13190,1,3,11)
 a.x=8.75;b.x=10.21
 t.step(.025)
 assert.ok(Math.abs(a.s-b.s)>(a.l+b.l)*.5||Math.abs(a.x-b.x)>=(a.w+b.w)*.5)
 for(let q of [a,b])assert.ok(q.x+q.w*.5<=road.width(q.s,1)+.02)
})
test('driver lines are conditional and obey the cooldown',()=>{
 const g=race({voice:1})
 g.elapsed=4
 g.call('speed')
 const prev=g.line
 assert.ok(prev.text)
 g.call('cut')
 assert.equal(g.line,prev)
 g.config.voice=0;g.callTimeout=0;g.line=null
 g.call('hit');assert.equal(g.line,null)
})

