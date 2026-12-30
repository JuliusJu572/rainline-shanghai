import {cars,settings,modes,times,weatherList} from './cars.js'
import {stages} from './road.js'

// Only the race set-up travels with a link. Sound, camera, motion permission,
// graphics and other device-specific preferences stay in the current browser.
export const modeDefaults=m=>({
 police:m===0, traffic:[1,0,0,1][m], rivals:m===1?3:0, limit:m===3
})
const bool=[false,true],numbers=n=>Array.from({length:n},(_,i)=>i)
const fields={
 m:['mode',numbers(modes.length)],d:['dir',[1,-1]],t:['time',numbers(times.length)],
 w:['weather',numbers(weatherList.length)],color:['paint',numbers(6)],weekend:['weekend',bool],
 p:['police',bool],r:['rivals',[0,1,3,5]],c:['traffic',[0,1,2,3]],limit:['limit',bool],aid:['assist',[0,1]]
}
export function runHash(opt){
 const base={...settings,...modeDefaults(opt.mode)}
 const q=new URLSearchParams()
 q.set('car',cars[opt.car].id)
 for(const [code,[key]] of Object.entries(fields)){
  if(opt[key]!==base[key])q.set(code,String(+opt[key]))
 }
 return '#run/'+stages[opt.stage].id+'?'+q
}
export function readRun(hash){
 if(!hash?.startsWith('#run/')||hash.length>800)return null
 const [path,query='']=hash.split('?')
 const stage=stages.findIndex(s=>s.id===path.slice(5))
 if(stage<0)return null
 const params=new URLSearchParams(query)
 const car=cars.findIndex(c=>c.id===params.get('car'))
 if(params.has('car')&&car===-1)return null
 const out={stage,car:car<0?settings.car:car}
 const mode=params.get('m')??'0'
 if(!/^\d$/.test(mode)||!modes[+mode])return null
 const defaults={...settings,...modeDefaults(+mode)}
 for(const [code,[key,choices]] of Object.entries(fields)){
  if(!params.has(code)){out[key]=defaults[key];continue}
  const value=choices.find(v=>String(+v)===params.get(code))
  if(value===undefined)return null
  out[key]=value
 }
 if(out.mode===2)Object.assign(out,{rivals:0,police:false,traffic:0})
 return out
}
export async function copyRun(app){
 const url=new URL(location.href)
 url.hash=runHash(app.opt)
 try{
  await navigator.clipboard.writeText(url.href)
  app.ui.notice('已复制挑战链接，含车型、路线、天气和玩法',1850)
 }catch{window.prompt('复制挑战链接',url.href)}
}
