import {readFileSync} from 'node:fs'
import {Road} from '../src/road.js'
import {Session} from '../src/session.js'
import {settings} from '../src/cars.js'

export const data=key=>JSON.parse(readFileSync(new URL('../docs/data/'+key+'.json',import.meta.url),'utf8'))
export const road=new Road(data('road'))
export const step=1/120
export const race=(config={},notify)=>new Session(road,{...settings,weather:0,traffic:0,police:false,...config},notify)
export function drive(g,seconds,fn){
 const n=Math.round(seconds/step)
 for(let t=0;t<n&&!g.done;t++)g.step(step,fn?.(g.p,t)||{})
}
export function follow(p,v=25,x=1.75){
 const turn=road.line(p.s,p.dir).k*p.v*p.v*.075
 return {gas:p.v<v?1:0,steer:(x-p.x)*.57-p.side*.3+turn}
}
