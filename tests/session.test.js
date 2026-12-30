import {test} from 'node:test'
import assert from 'node:assert/strict'
import {race,road,drive,follow,step} from './fixtures.js'
import {Session,best,tripKey,loadPrefs} from '../src/session.js'
import {settings} from '../src/cars.js'
import {stages,length} from '../src/road.js'

test('stage selection also reverses start, destination and remaining distance',()=>{
 for(let dir of [1,-1])for(let [stage,s] of stages.entries()){
  const g=race({stage,dir})
  assert.equal(g.start,dir===1?s.a:s.b)
  assert.equal(g.to,dir===1?s.to:s.from)
  assert.equal(g.remaining,s.b-s.a)
  drive(g,3,()=>({gas:1}))
  assert.ok(g.remaining<g.total)
  assert.ok(g.p.x>0&&g.p.x<road.width(g.p.s,dir))
 }
})
test('landmark cruises use the chosen station in both directions',()=>{
 for(let dir of [1,-1]){
  const g=new Session(road,{...settings,dir,mode:3},()=>{},8918)
  assert.equal(g.start,8918)
  assert.equal(g.total,dir>0?length-8918:8918)
  assert.equal(g.stage.name,'地标巡游')
 }
})
test('time trial is closed and records a ghost only for a clean run',t=>{
 const store=new Map()
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
 t.after(()=>delete globalThis.localStorage)
 let cfg={mode:2,traffic:3,police:true,rivals:5,stage:1}
 const events=[],g=race(cfg,(key,data)=>events.push(key))
 assert.equal(g.traffic.list.length,0)
 assert.equal(g.config.police,false)
 drive(g,260,p=>follow(p,27,5.25))
 assert.equal(g.done,'arrived')
 assert.equal(g.crashes,0)
 assert.ok(g.saved&&g.ghostSaved)
 assert.equal(events.filter(k=>k==='split').length,3)
 assert.equal(events.at(-1),'finish')
 const next=race(cfg)
 assert.equal(next.ref.time,g.elapsed)
 assert.ok(next.replay.prev.length>500)
 assert.equal(next.replay.gap(),0)
 drive(next,4,p=>follow(p,27,5.25))
 const snapshot=next.replay.at(next.elapsed,next.replay.prev)
 assert.ok(Math.abs(snapshot.s-next.p.s)<.4)
 assert.ok(Math.abs(next.replay.gap())<.06)
 next.reset()
 next.finish('arrived')
 assert.equal(next.record,false)
 assert.equal(best(next.config).time,g.elapsed)
 assert.notEqual(tripKey({...next.config,dir:-1}),tripKey(next.config))
})
test('storage-disabled browsing still supports an entire session',()=>{
 assert.deepEqual(loadPrefs(),settings)
 const g=race({mode:2})
 g.p.s=g.end-.08;g.p.v=20
 g.step(step,{})
 assert.equal(g.done,'arrived');assert.equal(g.saved,false)
})
test('replay ring is bounded, interpolates both traffic and damage without resuming',()=>{
 const g=race({traffic:0,mode:1,rivals:1})
 drive(g,24,p=>follow(p,39,5.25))
 const start=g.take.start,end=g.take.last,position=g.p.s
 assert.ok(Math.abs(end-start-19)<.005)
 assert.ok(g.take.count>g.take.ring.length)
 const first=g.take.at(start+.35)
 const s0=first.p.s,s1=first.traffic.list.at(0).s
 const last=g.take.at(end-.38)
 assert.ok(last.p.s>s0&&last.traffic.list.at(0).s>s1)
 assert.equal(g.p.s,position)
 g.event('rail',{kind:'rail',power:.63,side:1,along:.3})
 drive(g,.3)
 assert.ok(g.take.at(g.elapsed-.08).p.damage[3])
 assert.ok(!g.take.at(g.elapsed-.78).p.damage[3])
})
test('five opponents count toward rank and may finish before the player',()=>{
 const g=race({rivals:5,mode:1,stage:1,dir:-1})
 assert.equal(g.traffic.racers.length,5)
 drive(g,1,p=>follow(p,18))
 assert.equal(g.rank,6)
 g.p.s=g.end+.02;g.p.v=35
 const winner=g.traffic.racers.at(0)
 winner.finished=.98
 g.step(step,{gas:1})
 assert.equal(g.done,'arrived');assert.equal(g.rank,2)
})

