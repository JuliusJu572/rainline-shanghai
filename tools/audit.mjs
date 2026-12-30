import {rails} from '../src/metro.js'
import {Road,on,project,makePath,length} from '../src/road.js'
import fs from 'node:fs'
const data=k=>JSON.parse(fs.readFileSync(new URL('../docs/data/'+k+'.json',import.meta.url)))
const road=new Road(data('road')),terrain=data('terrain')
const clips={}
export function closest(x,z,r=road){
 let md=Infinity,at,v
 for(let i=0;i<r.n;i+=6){
  let p=r.points[i]
  let dx=p.x-x,dz=p.z-z,q=dx*dx+dz*dz
  if(q<md){md=q;at=i}
 }
 let s=at*r.ds
 for(let j=0;j<3;j++){
  v=r.line(s);s+=(x-v.x)*v.h-(z-v.z)*v.c
 }
 v=r.line(s)
 return {s,offset:(x-v.x)*v.c+(z-v.z)*v.h,y:v.y,g:v.g}
}
function conflict(x,y,z,w,label,deck=false,allowJoin=false){
 const near=closest(x,z)
 let side=near.offset>0?1:-1
 let d=Math.abs(near.offset)-near.g
 if(d+w<.26||d-w>road.width(near.s,side)+road.aux(near.s,side)-.23||near.s<0||near.s>length)return
 const rise=y-near.y
 if(rise<-.16||rise>(deck?5.95:4.51))return
 if(allowJoin&&Math.abs(rise)<.42)return
 if(!clips[label])clips[label]=[near.s,near.s,rise,rise,d,w]
 else {
  let c=clips[label];c[0]=Math.min(c[0],near.s);c[1]=Math.max(c[1],near.s);c[2]=Math.min(c[2],rise);c[3]=Math.max(c[3],rise)
 }
}
if(process.argv[1]?.endsWith('audit.mjs')){
 for(let ramp of road.ramps){
  for(let u=43;u<ramp.len;u+=2){
   const f=ramp.path.sample(u,-ramp.entry)
   for(let k of [-1,1]){
    let w=1.75+(ramp.lanes-1)*Math.min(1,Math.max(0,(u-60)/100))*1.75
    let [x,y,z]=on(f,k*(w+.28),.91)
    conflict(x,y,z,.24,'r'+ramp.id+' '+ramp.s+' '+ramp.name)
   }
  }
 }
 for(let {line,track,d} of rails(road,terrain)){
  for(let p of track.points){
   conflict(p.x,p.y,p.z,1.996,'metro'+line+':'+d,true)
   for(let y of [1.07,2.91,4.2,5.88])conflict(p.x,p.y+y,p.z,1.825,'train'+line+':'+d)
  }
 }
 for(let [i,[y,p,n]] of terrain.rail.entries()){
  if(y<4||n==='上海地铁1号线'||n==='上海地铁8号线')continue
  let path=makePath(p.map(ll=>{let [x,z]=project(...ll);return {x,y,z}}))
  for(let q=0;q<path.len;q+=3){let {x,y,z}=path.sample(q);conflict(x,y,z,1.82,'metro'+i,true)}
 }


 for(let [i,[lon,lat,h,w,d,deg,type,outline]] of data('buildings').entries()){
  const [x,z]=project(lon,lat),theta=-deg*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta)
  let vertices=[]
  if(outline){for(let j=0;j<outline.length;j+=2)vertices.push([x+outline[j],z-outline[j+1]])}
  else for(let [u,v] of [[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]])vertices.push([x+u*c-v*s,z+u*s+v*c])
  for(let [u,v] of vertices){
   let f=closest(u,v)
   if(h>f.y)conflict(u,f.y+1,v,.54,'b'+i)
  }
 }
 console.log('Overlap summary',Object.keys(clips).length)
 for(let [k,c] of Object.entries(clips))console.log(k,c.map(t=>+t.toFixed(1)).join(' '))
}
