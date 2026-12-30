// Swept boxes follow the centre and bank of every 4 m stretch of carriageway.
// Only geometry is needed. A no-op drawing surface stands in for sign artwork.
import * as T from 'three'
import {Road,length} from '../src/road.js'
import {City} from '../src/city.js'
import {Lupu} from '../src/bridge.js'
import {Viaduct} from '../src/viaduct.js'
import fs from 'node:fs'
const noop=new Proxy({}, {get:()=>()=>noop})
globalThis.document={createElement:()=>({getContext:()=>noop})}
const load=k=>JSON.parse(fs.readFileSync(new URL('../docs/data/'+k+'.json',import.meta.url)))
const road=new Road(load('road'))
const m={tex:{canopy:null,bark:null},u:{},glow:{}}
for(let key of ['light','solid','steel','grass','earth','water','shops','glass','flat','street','roof','tree','building','road','cement','paint','pavers','slab','terrace','dark'])m[key]=Object.assign(new T.MeshBasicMaterial(),{name:key})
const scene=new T.Scene(), viaduct=new Viaduct(scene,road,m), bridge=new Lupu(scene,road,m), city=new City(scene,road,
 {terrain:load('terrain'),horizon:[],index:load('building-index'),buildings:load('buildings'),landmarks:load('landmarks')},m)
const grid=new Map(),size=17,key=(i,j)=>i*65536+j
const {abs,ceil,floor,max,min}=Math
const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),tri=new T.Triangle()
const tracked=new Map()
let tris=0,tested=0
function register(d,s){
 const f=road.frame(s,d),w=road.width(s,d),aux=road.aux(s,d)
 const start=.34,end=w+(process.argv.includes('--merges')?aux:0)-.36
 const box=new T.Box3(new T.Vector3(start,.126,-2.01),new T.Vector3(end,4.44,2.01))
 let x=f.x+f.c*end,z=f.z+f.h*end
 const rec={f,box,s,d,seen:-1}
 for(let i=floor((min(x,f.x)-3)/size);i<=floor((max(x,f.x)+3)/size);i++)for(let j=floor((min(z,f.z)-3)/size);j<=floor((max(z,f.z)+3)/size);j++){
  let k=key(i,j);if(!grid.has(k))grid.set(k,[])
  grid.get(k).push(rec)
 }
}
for(let d of [-1,1])for(let s=1;s<length;s+=4)register(d,s)
function local(p,f,q){
 let x=p.x-f.x,z=p.z-f.z,front=x*f.h-z*f.c
 q.set(x*f.c+z*f.h,p.y-f.y-f.slope*front,front)
}
function face(source){
 tris++
 let loY=min(a.y,b.y,c.y),hiY=max(a.y,b.y,c.y)
 if(loY>60||hiY<.37)return
 let loX=floor(min(a.x,b.x,c.x)/size),hiX=floor(max(a.x,b.x,c.x)/size),loZ=floor(min(a.z,b.z,c.z)/size),hiZ=floor(max(a.z,b.z,c.z)/size)
 for(let i=loX;i<=hiX;i++)for(let j=loZ;j<=hiZ;j++){
  const set=grid.get(key(i,j))
  if(!set)continue
  for(let region of set){
   if(region.seen===tris)continue
   region.seen=tris
   const {f,s,d,box}=region
   if(f.y+4.7<loY||f.y-.075>hiY)continue
   local(a,f,tri.a);local(b,f,tri.b);local(c,f,tri.c)
   if(max(tri.a.z,tri.b.z,tri.c.z)< -2.01||min(tri.a.z,tri.b.z,tri.c.z)>2.01)continue
   tested++
   if(!box.intersectsTriangle(tri))continue
   const id=source+' '+d
   if(!tracked.has(id))tracked.set(id,new Map())
   let v=tracked.get(id)
   if(!v.has(s))v.set(s,[...tri.a.toArray(),...tri.b.toArray(),...tri.c.toArray()].map(x=>+x.toFixed(3)))
  }
 }
}
function check(group,name){
 group.updateMatrixWorld(true)
 group.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||['tree','water','earth','grass'].includes(o.material.name))return
  let pos=o.geometry.attributes.position,ix=o.geometry.index,n=ix?.count||pos.count
  let desc=name+' '+(o.parent?.name||'')+' '+(o.name||o.material.name)
  for(let i=0;i<n;i+=3){
   a.fromBufferAttribute(pos,ix?ix.getX(i):i).applyMatrix4(o.matrixWorld)
   b.fromBufferAttribute(pos,ix?ix.getX(i+1):i+1).applyMatrix4(o.matrixWorld)
   c.fromBufferAttribute(pos,ix?ix.getX(i+2):i+2).applyMatrix4(o.matrixWorld)
   face(desc)
  }
 })
}
check(bridge.root,'bridge')
check(city.custom.root,'landmark')
for(let {root} of city.sectors)check(root,'city')
for(let i=0;i<59;i++){
 city.skyline.chunk(i);check(city.skyline.groups.get(i),'skyline')
 const g=city.skyline.groups.get(i);g.removeFromParent();city.skyline.groups.delete(i)
}
for(let i=0;i<201;i++){
 let fac=city.skyline.facades
 fac.create(i)
 check(fac.live.get(i),'facade');fac.live.get(i).removeFromParent();fac.live.delete(i)
}
for(let i=-1;i<123;i++){
 viaduct.create(i);check(viaduct.segments.get(i),'road')
 viaduct.segments.get(i).removeFromParent();viaduct.segments.delete(i)
}
console.log('triangles',tris,'narrow tests',tested,'groups',tracked.size)
for(let [what,where] of tracked){
 const sorted=[...where.keys()].sort((a,b)=>a-b)
 const runs=[]
 for(let s of sorted){
  if(s-(runs.at(-1)?.[1]??-100)>4)runs.push([s,s])
  runs.at(-1)[1]=s
 }
 console.log(what,runs.map(([a,b])=>a+'..'+b+' @ '+where.get(a)).join(' / '))
}
if(tracked.size)process.exitCode=1
