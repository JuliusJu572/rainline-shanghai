import {abs,min,max,hypot,clamp,mix,round,floor,sin,cos,PI,step,wrap,pick,rng} from './math.js'
import {makePath,on,pose,project,bridge} from './road.js'
import {trafficPaint} from './traffic.js'
import {density} from './cars.js'
import {vup,vmix,tint} from './geometry.js'

const makePoints=(pts,y)=>pts.map(p=>{const [x,z]=project(...p);return {x,y,z}})
const keyFor=p=>round(p.x*5)*500000+round(p.z*5)
const keyGrid=(x,z)=>floor(x/32)*2048+floor(z/32)
function rampHeights(road){
 const grid=new Map()
 for(let r of road.ramps)for(let p of r.path.points){
  if(p.u<69)continue
  const key=keyGrid(p.x,p.z)
  if(!grid.has(key))grid.set(key,[])
  grid.get(key).push(p)
 }
 return function match(p,reach=5.7){
  let target=null,best=reach
  for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
   const pts=grid.get(keyGrid(p.x+u*32,p.z+v*32))
   if(!pts)continue
   for(let q of pts){
    let d=hypot(q.x-p.x,q.z-p.z)
    if(d<best&&abs(q.c*p.c+q.h*p.h)>.58){best=d;target=q}
   }
  }
  return target
 }
}

// Map layers are ordinal. Consolidate way endpoints before finding a continuous
// height profile, while retaining a protected volume above the playable lanes.
export function sideDecks(terrain,road,nearest){
 const matchRamp=rampHeights(road),anchors=new Map(),paths=[]
 const refer=(p,w,kind)=>{
  const key=keyFor(p)
  if(!anchors.has(key))anchors.set(key,{samples:[],weight:0,sum:0})
  const a=anchors.get(key);a.weight+=w;a.sum+=w*p.y;a.samples.push({p,kind})
  return a
 }
 for(const [,arr,name,y] of terrain.streets){
  for(const p of makePoints(arr,y))refer(p,2.6,'surface')
 }
 for(let [arr,link] of [[terrain.elevated,false],[terrain.interchanges,true]]){
  for(const desc of arr){
   const [width,coords,name,layer,h]=desc
   const raw=makePoints(coords,h)
   if(raw.length<2)continue
   const src=makePath(raw)
   if(src.len<1)continue
   const n=max(1,Math.ceil(src.len/7.4)),pts=[]
   const descPath={name,width,h,layer,link,dir:desc.at(-1),n,pts,src,anchors:[]}
   paths.push(descPath)
   for(let i=0;i<=n;i++){
    const u=i*src.len/n,p=src.sample(u)
    p.u=u;p.low=.136;p.high=79;p.base=h;p.weight=link?.12:.29
    pts.push(p)
   }
   for(let i=0;i<raw.length;i++){
    const p=raw[i],end=i===0||i===raw.length-1
    const anchor=refer(p,link?(h<1?1.5:1):2.45,end?'end':'middle')
    let height=null
    if(end&&link){
     const target=matchRamp(p)
     if(target){
      height=target.y
      let anchorPoint=pts[end&&i===0?0:n]
      const along=(anchorPoint.x-target.x)*target.h-(anchorPoint.z-target.z)*target.c
      anchorPoint.join={x:target.x+along*target.h,z:target.z-along*target.c,y:target.y+along*target.slope}
     }
    }
    if(height!=null){anchor.weight+=14;anchor.sum+=height*14}
    descPath.anchors.push({i:round(p.u/src.len*n),anchor})
   }
  }
 }
 for(let path of paths){
  const {pts,n,name,h,link,width}=path
  for(let {i,anchor} of path.anchors){
   if(anchor.samples.length<2&&anchor.weight<3)continue
   let p=pts[i],height=anchor.sum/anchor.weight
   p.weight=20;p.base=height
   if(anchor.samples.some(k=>k.kind==='surface'))p.street=true
  }
  let sign=0
  for(let i=0;i<=n;i++){
   const p=pts[i],near=nearest(p.x,p.z)
   if(!near)continue
   if(near.dist<46+width*.5){
    const tunnel=near.s>3920&&near.s<4410||near.s>15530&&near.s<16040
    if(!sign)sign=h>near.y||tunnel||name==='北横通道'?1:-1
    if(near.y<7.8)sign=1
    const pad=step(48+width*.5,21+width*.5,near.dist)
    const loc=road.nearest(p.x,p.z,near.s),side=loc.offset>0?1:-1
    const margin=abs(loc.offset)-loc.g-road.width(loc.s,side)-road.aux(loc.s,side)-width*.5
    if(pad>.066&&margin<3.48){
     if(sign>0)p.low=mix(.136,near.y+7.55,pad)
     else p.high=mix(79,max(.36,near.y-7.5),pad)
    }
   }
   if(!link||near.dist>47||near.y>4.55||p.y>near.y+6.36)continue
   const loc=road.nearest(p.x,p.z,near.s),side=loc.offset<0?-1:1
   const shift=loc.g+road.width(loc.s,side)+road.aux(loc.s,side)+width*.5+.64-abs(loc.offset)
   if(shift>0&&shift<12){p.x+=shift*side*loc.c;p.z+=shift*side*loc.h}
  }
  for(const p of pts)p.y=clamp(p.base,p.low,p.high)
 }
 for(let j=0;j<105;j++){
  for(let {pts,n} of paths){
   for(let k=0;k<=n;k++){
    let i=j%2===1?k:n-k,p=pts[i],a=pts[max(0,i-1)],b=pts[min(n,i+1)]
    let weight=p.weight
    const blend=(p.base*weight+(a.y+b.y)*7.18)/(weight+14.36)
    p.y=clamp(blend,p.low,p.high)
   }
  }
 }
 // A hard join at each shared OSM anchor removes the small remaining gaps.
 for(let {pts,n,anchors} of paths){
  for(let {i,anchor} of anchors){
   if(i!==0&&i!==n||pts[i].weight<2)continue
   const join=pts[i].join
   const shift=clamp(join?join.y-.055:pts[i].base,pts[i].low,pts[i].high)-pts[i].y
   const shiftX=join?join.x-pts[i].x:0,shiftZ=join?join.z-pts[i].z:0
   for(let k=max(0,i-8);k<=min(n,i+8);k++){
    const p=pts[k]
    const dist=abs(pts[i].u-p.u),weight=step(58,0,dist)
    p.y=clamp(p.y+shift*weight,p.low,p.high)
    if(join){
     p.x+=shiftX*weight;p.z+=shiftZ*weight
     p.taper=step(1,23,dist)
    }
   }
  }
 }
 return paths
}

const variants=[6,6,6,5,1,1,6,3,4,6,1]
const special=[0x23a7af,0xf79f28,0x61a4c2,0x8bb96b]
export class StreetTraffic{
 constructor(road,nearest){
  this.rand=rng(31861);this.routes=[];this.road=road;this.nearest=nearest
  this.parked=new Map()
  if(typeof window!=='undefined')fetch('./data/parking.bin').then(res=>res.ok?res.arrayBuffer():null).then(buf=>{if(buf)this.readParking(buf)}).catch(()=>{})
 }
 readParking(buf){
  const data=new DataView(buf),R=rng(5141)
  for(let n=0;n+6<=data.byteLength;n+=6){
   const x=data.getUint16(n,true)/6-5700,z=data.getUint16(n+2,true)*.5-21500,a=data.getUint16(n+4,true)*PI*2/65535
   const ix=floor(x/120),iz=floor(z/120),key=ix*1024+iz
   if(!this.parked.has(key))this.parked.set(key,[])
   this.parked.get(key).push({i:pick(R,[1,2,6,6,4,4,3,1]),paint:pick(R,trafficPaint),parked:true,
    f:{x,z,a,y:-.20,slope:0,h:sin(a),c:cos(a)}})
  }
 }
 lots(cam,low,frustum,hull,push){
  const p=cam.position,dist=low?155:322,limit=low?26:104
  const list=[]
  for(let i=floor((p.x-dist)/120);i<=floor((p.x+dist)/120);i++)for(let j=floor((p.z-dist)/120);j<=floor((p.z+dist)/120);j++){
   const cell=this.parked.get(i*1024+j)
   if(!cell)continue
   for(let a of cell){
    const f=a.f,d=(f.x-p.x)**2+(f.z-p.z)**2+p.y*p.y
    if(d>dist*dist)continue
    hull.center.set(f.x,f.y+.8,f.z)
    if(!frustum.intersectsSphere(hull))continue
    a.d=d;list.push(a)
   }
  }
  list.sort((a,b)=>a.d-b.d)
  for(let i=0;i<min(limit,list.length);i++){
   const a=list[i]
   push(a.i,a.f,a,Math.sqrt(a.d))
  }
 }
 add(path,width,oneway,viaduct){
  const R=this.rand
  if(path.len<(viaduct?89:122)||width<4.24)return
  const lanes=clamp(round((width-.55)/3.38),1,4)
  let j=path.sample(path.len*.5)
  if(!viaduct&&path.len<154&&!oneway&&R()<.5)return
  let n=max(1,round(path.len/(viaduct?43:53)))
  for(let line=0;line<lanes;line++){
   if(viaduct&&lanes>2&&line===1&&R()<.32)continue
   let dir=oneway||(+((line+.5)>lanes*.5)*2-1)
   const x=dir*(line-(lanes-1)*.5)*(width-.48)/lanes
   let fleet=[]
   const phase=R(),speed=(viaduct?13.1:7.9)+R()*(viaduct?6.8:3.9)
   for(let k=0;k<n;k++){
    const i=pick(R,variants),taxi=i===6&&R()<.19
    const paint=taxi?pick(R,special):pick(R,trafficPaint)
    fleet.push({i,paint,taxi,offset:(k+phase+R()*.35)/n*path.len,keep:R(),braking:false,blink:0,yaw:0})
   }
   this.routes.push({path,x,dir,viaduct,speed,fleet,X:j.x,Z:j.z,margin:path.len*.5})
  }
 }
 show(cam,g,clock,low,frustum,hull,push){
  const p=g.p,c=g.config,traffic=c.mode===2?0:[0,1,.52,1.45][c.traffic]
  this.lots(cam,low,frustum,hull,push)
  if(traffic===0)return
  const busy=density(p.s,p.dir,c.time,c.weekend),maxVehicles=low?40:125
  let viewDist=low?247:437,shown=0
  const keep=min(.95,(.195+.655*busy)*traffic)
  const vel=1-.382*busy
  for(const route of this.routes){
   let {X,Z,margin,path,x,dir,speed,fleet,viaduct}=route
   if(abs(X-cam.position.x)>viewDist+margin||abs(Z-cam.position.z)>viewDist+margin)continue
   const range=viewDist+(viaduct&&!low?115:0)
   for(const a of fleet){
    if(a.keep>keep+(viaduct?.099:0))continue
    const d=wrap(a.offset+clock*speed*vel*dir,path.len)
    const f=pose(path.sample(d,dir),x,.024)
    const dx=f.x-cam.position.x,dy=f.y-cam.position.y,dz=f.z-cam.position.z
    if(dx*dx+dy*dy+dz*dz>range*range)continue
    hull.center.set(f.x,f.y+.76,f.z)
    if(!frustum.intersectsSphere(hull))continue
    const near=this.nearest(f.x,f.z)
    if(near&&near.dist<28&&f.y>near.y-3.55&&f.y<near.y+5.8&&near.dist<this.road.width(near.s,p.dir)+this.road.aux(near.s,p.dir)+3.85)continue
    a.braking=(!viaduct&&d>path.len-19&&a.keep<.43)||speed<12&&Math.sin(clock*.47+a.offset)>.88
    push(a.i,f,a,Math.sqrt(dx*dx+dy*dy+dz*dz))
    if(++shown===maxVehicles)return
   }
  }
 }
}
