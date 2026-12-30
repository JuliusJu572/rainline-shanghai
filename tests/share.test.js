import test from 'node:test'
import assert from 'node:assert/strict'
import {settings,cars} from '../src/cars.js'
import {stages} from '../src/road.js'
import {runHash,readRun,modeDefaults} from '../src/share.js'

test('Challenge links round-trip all stage, car, direction and mode combinations',()=>{
 for(let stage=0;stage<stages.length;stage++)for(let car=0;car<cars.length;car++)
 for(let mode=0;mode<4;mode++)for(let dir of [1,-1]){
  const o={...settings,...modeDefaults(mode),stage,dir,car,mode,paint:5,weather:2,time:0,weekend:true,assist:0}
  if(mode===1)Object.assign(o,{police:true,rivals:5,traffic:2})
  const h=runHash(o),read=readRun(h)
  assert.deepEqual({...settings,...read},o)
  for(let key of ['sound','quality','sensitivity','shake','volume','voice','view','controls','mirror'])assert.ok(!(key in read))
 }
})
test('Expo preset selects a full Model 3 and a police-enabled event',()=>{
 const run=readRun('#run/expo?car=tesla3&m=1&p=1')
 assert.equal(run.car,1);assert.equal(run.stage,1);assert.equal(run.police,true)
 assert.equal(run.rivals,3);assert.equal(run.traffic,0);assert.equal(run.time,3)
 assert.equal(readRun('#run/expo?m=2&p=1').police,false)
 assert.equal(readRun('#run/rail?d=-1&c=3&sound=0').sound,undefined)
})
test('Invalid presets are ignored',()=>{
 for(let bad of ['#spot/lupu','#run/xxx','#run/all?car=0','#run/core?t=NaN','#run/rail?m=9','#run/expo?d=0','#run/expo?w=4','#run/expo?r=8','#run/expo?c=-1','#run/core?p=2']){
  assert.equal(readRun(bad),null)
 }
})
