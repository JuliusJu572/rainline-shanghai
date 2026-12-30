import * as T from 'three'
import {readJSON} from './resources.js'
import {equipment} from './rooftops.js'
import {Facades} from './facades.js'
import {sideDecks,StreetTraffic} from './streets.js'
import {Crossings,streetTop,streetFurniture} from './avenue.js'
import {Sector} from './sector.js'
import {Metro} from './metro.js'
import {waterfront} from './river.js'
import {Groves} from './groves.js'
import {Districts} from './districts.js'
import {Horizon} from './horizon.js'
import {Planting} from './planting.js'
import {vertex,Batch,tint,release,vmix,vup} from './geometry.js'
import {abs,PI,TAU,sqrt,step,hypot,rng,cos,sin,pick,floor,D2R,max,min,round,mix,clamp,atan2,wrap} from './math.js'
import {bridge,project,on,pose,makePath,length} from './road.js'
import {detailsLayer,groundLayer,cityLayer,avenueLayer} from './materials.js'
import {Landmarks,wall,specialIds} from './architecture.js'

export async function cityData(){
 const arr=await Promise.all(['buildings','building-index','terrain','landmarks','horizon'].map(k=>readJSON(k)))
 return {buildings:arr[0],index:arr[1],terrain:arr[2],landmarks:arr[3],horizon:arr[4]}
}
const apartments=[0xddd8c8,0xe1e1de,0xb2b7ae,0xd5c3b3,0xd8ccc8,0xc9d4da,0xbebbbc,0xefe3d3]
const offices=[0xb4b7b7,0x93adc1,0xc1ccd1,0x94a6ba,0xb9c7d7,0x8ca5b0,0xbebfc9,0x9cb7bd]
const roofs=[0x9d4d35,0x964b3d,0xac5841,0x8e4336,0x916254,0x464e5c]
function buildHouse(info,idx,b,wins,trim,lights,roof,deck,facades,R){
 const [lon,lat,h,w,d,degrees,type,outline,source,name]=info
 const [x,z]=project(lon,lat),a=-degrees*D2R,at=vertex(x,0,z,a)
 const near=abs(idx[1])<185
 const tall=h>48,apt=type==='res'||type==='school'||type==='historic'||type==='public'&&h<25
 const seed=100*R()
 let tintColor=pick(R,apt?apartments:offices)
 let levels=h>8?max(2,round(h/(apt?3:3.7))):1
 let vertices=[]
 if(outline&&outline.length>=6){
  for(let i=0;i<outline.length;i+=2)vertices.push([x+outline[i],-.47,z-outline[i+1]])
 }else vertices=[at(-w/2,-.47,d/2),at(w/2,-.47,d/2),at(w/2,-.47,-d/2),at(-w/2,-.47,-d/2)]
 let roofColor=tint(apt?0x898886:0x808891,.65+R()*.41)
 let base=near&&h>7.2&&(type==='retail'||R()<.604)?3.92:0
 let vertical=near&&tall&&R()<.21
 for(let i=0;i<vertices.length;i++){
  const l=vertices[i],r=vertices[(i+1)%vertices.length],width=hypot(r[0]-l[0],r[2]-l[2])
  const col=tint(tintColor,.83+R()*.29)
  if(width<1.98||h<4.4)b.face(l,r,vup(r,h+.45),vup(l,h+.45),col)
  else wall(wins,l,r,h+.47-base,base,col,apt?0:1,seed+i*3.71)
  if(base)b.face(l,r,vup(r,base),vup(l,base),0x4f5961)
  if(near&&h>12){
   if(vertical){
    let n=min(8,floor(width/(apt?9:6)))
    for(let j=0;j<n;j++){
     let p=vmix(l,r,j/n)
     trim.beam(vup(p,base),vup(p,h+.35),.58,.67,tint(tintColor,.82+R()*.57),0)
    }
   }
   if(width>3.5){
    const p=vup(l,h+.36),q=vup(r,h+.36)
    trim.beam(p,q,.76,.65,0xc5c6bf,0)
    if(tall&&!apt&&R()<.41)lights.beam(vup(p,-.61),vup(q,-.61),.84,.31,pick(R,[0xffb56b,0xd8b99a,0x6abdf3]),0)
    if(apt&&width>8&&h>27&&R()<.47){
     for(let m=0;m<levels;m+=3){
      trim.beam(vup(l,base+(h-base)*(m+1)/levels),vup(r,base+(h-base)*(m+1)/levels),.86,.36,0xb9ada3,0)
     }
    }
   }
  }
 }
 const roofed=!outline&&h<32&&apt&&d<37&&R()<.71
 if(near)facades.register({vertices,h,base,tintColor,idx,apt,seed,w,d,at,a,x,z,roofed,type,outline})
 if(roofed){
  const color=pick(R,roofs)
  const p=vertices.map(v=>vup(v,h+.44)),l=at(-w*.36,h+min(d*.23,4.1),0),r=at(w*.36,h+min(d*.23,4.1),0)
  const tile=R()>.24?pick(R,[0xffdcca,0xfdb392,0xffefe3,0xe6e1e3]):0x87b1dc
  let u=w*.38,v=d*.231
  roof.face(p[0],p[1],r,l,tile,[0,0,u,0,u*.86,v,u*.14,v])
  roof.face(p[2],p[3],l,r,tile,[0,0,u,0,u*.86,v,u*.14,v])
  roof.face(p[3],p[0],l,null,tile,[0,0,d*.38,0,d*.19,v])
  roof.face(p[1],p[2],r,null,tile,[0,0,d*.38,0,d*.19,v])
  if(near){
   trim.beam(l,r,.319,.226,color)
   for(let j=0;j<4;j++)trim.beam(p[j],j===1||j===2?r:l,.178,.135,color)
  }
 }else{
  deck.polygon(vertices.map(p=>[p[0],p[2]]),h,roofColor)
  equipment(b,trim,{at,vertices,h,w,d,a,seed,outline,near,tall,apt})
 }
 if(h>90){
  let p=at(0,h,0)
  b.pipe(p,vup(p,6),.27,0x6f787f,5,.18)
  lights.box(vup(p,6.24),.72,.79,.73,0xff3833)
 }
}
const BIN=500
class Skyline{
 constructor(scene,road,data,m){
  this.m=m;this.scene=scene;this.data=data;this.facades=new Facades(scene,m,road)
  this.houses=Array.from({length:59},()=>[])
  let ids=specialIds(data.landmarks)
  data.buildings.forEach((b,i)=>{
   if(!ids.has(i))this.houses[floor(data.index[i][0]/BIN)].push(i)
  })
  this.groups=new Map();this.queue=[];this.key=-1
 }
 chunk(k){
  let root=new T.Group(),b=new Batch(),wins=new Batch(true),trim=new Batch(),lights=new Batch()
  let roofs=new Batch(),deck=new Batch(),R=rng(k*97+351)
  for(let i of this.houses[k])buildHouse(this.data.buildings[i],this.data.index[i],b,wins,trim,lights,roofs,deck,this.facades,R)
  deck.add(root,this.m.terrace,{receive:true,layer:avenueLayer})
  roofs.add(root,this.m.roof,{receive:true,layer:avenueLayer})
  b.add(root,this.m.solid,{receive:true,layer:avenueLayer})
  wins.add(root,this.m.building,{cast:true,receive:true,layer:avenueLayer})
  trim.add(root,this.m.flat,{layer:detailsLayer})
  lights.add(root,this.m.light)
  root.name='neighbourhood:'+k
  this.groups.set(k,root);this.scene.add(root)
 }
 move(s,force=false,low=false){
  const key=floor(s/BIN),range=low?3:5
  if(this.key!==key||force){
   this.key=key
   for(let [k,g] of this.groups)if(abs(k-key)>range+1){release(g);this.groups.delete(k)}
   let q=[]
   for(let n=0;n<=range;n++)for(let i of n===0?[key]:[key+n,key-n]){
    if(this.houses[i]&&!this.groups.has(i))q.push(i)
   }
   this.queue=q
  }
  if(this.queue.length)do{
   this.chunk(this.queue.shift())
  }while(this.queue.length&&(force||abs(this.queue[0]-key)<=1))
  this.facades.move(s,low,force)
 }
}
export function tree(batch,x,y,z,h,r,angle=r()*PI){
 const parts=[[.002,.285],[.286,.45],[.452,.731],[.737,.997]]
 const [u,v]=pick(r,parts)
 const rad=(v-u)*1.34*h
 const c=tint(0xd9edcd,.63+r()*.65)
 for(let i=0;i<2;i++){
  const a=angle+i*PI/2,dx=cos(a)*rad,dz=sin(a)*rad
  batch.face([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz],c,[u,.038,v,.038,v,.999,u,.999])
 }
}
function nearestSamples(road){
 const grid=new Map()
 const key=(x,z)=>x*2048+z
 for(let i=0;i<road.points.length;i+=2){
  const p=road.points[i],x=floor(p.x/115),z=floor(p.z/115)
  for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
   let idx=key(x+j,z+k)
   if(!grid.has(idx))grid.set(idx,[])
   grid.get(idx).push(i)
  }
 }
 return (x,z)=>{
  const group=grid.get(key(floor(x/115),floor(z/115)))||[]
  let dist=Infinity,best=null
  for(let i of group){
   const p=road.points[i],diff=(p.x-x)**2+(p.z-z)**2
   if(diff<dist){best=i;dist=diff}
  }
  return best===null?null:{dist:sqrt(dist),s:best*road.ds,y:road.points[best].y}
 }
}
function elevated(sec,desc,nearest,traffic,crossings){
  const b=sec.b,rail=sec.trim,{n,pts,width,dir}=desc
  const path=makePath(pts)
  traffic.add(path,width,dir,true)
  const way=crossings.set(path,width,dir,true)
  for(let i=0;i<n;i++){
   let a=pts[i],c=pts[i+1],w=width*.5
   const dw=mix(.095,1,a.taper??1),ew=mix(.095,1,c.taper??1)
   if(hypot(a.x-c.x,a.z-c.z)<.01)continue
   const p=(x,y)=>on(a,x*dw,y),q=(x,y)=>on(c,x*ew,y)
   streetTop(way,a,c,sec.paving,p,q)
   b.face(p(-w,-1.57),p(w,-1.57),q(w,-1.57),q(-w,-1.57),0x9ea6a7)
   for(let side of [1,-1]){
    let v=w*side
    b.face(p(v,dw*.81),p(v,-1.57),q(v,-1.57),q(v,ew*.81),0xaab0b2)
    if(dw<.75||ew<.75)continue
    rail.beam(p(v,.87),q(v,.87),.18,.18,0x396f98,0)
    rail.beam(p(v,.35),q(v,.35),.165,.711,0xb4babc,0)
   }
   if(i%5===0&&a.y>3.85){
    let near=nearest(a.x,a.z)
    if(!near||near.dist>24+width*.5){
     b.box(p(0,-a.y*.5-1.12),2.15,a.y-1.1,2.21,0x989ea0,a.a)
     b.box(p(0,-2.04),width*.8,1.09,2.56,0xa5acab,a.a)
    }
   }
  }
}
export class City{
 constructor(scene,road,data,m){
  this.landmarks=data.landmarks;this.scene=scene;this.m=m;this.road=road
  this.layers=new Districts(scene,m)
  this.horizon=new Horizon(scene,data.horizon,m)
  this.skyline=new Skyline(scene,road,data,m)
  const nearest=nearestSamples(road)
  this.custom=new Landmarks(scene,data.landmarks,road,m,nearest)
  const terrain=data.terrain
  const ground=new Batch(),river=new Batch(),parks=new Batch()
  let gray=0x70756c
  for(let x=-15500;x<14500;x+=650)for(let z=-23500;z<13200;z+=650)
   ground.face([x,-.52,z+650],[x+650,-.52,z+650],[x+650,-.52,z],[x,-.52,z],gray)
  const coords=p=>p.map(q=>project(...q))
  for(let v of terrain.water)river.polygon(coords(v),-.072,0x688599)
  for(let [arr,y,col] of [[terrain.parks,-.17,0x487044],[terrain.plazas,-.139,0x9a988d],[terrain.pitches,-.127,0x3b8056]]){
   for(let poly of arr)parks.polygon(coords(poly),y,col)
  }
  ground.add(scene,m.earth,{layer:groundLayer,receive:true})
  river.add(scene,m.water,{layer:groundLayer});parks.add(scene,m.grass,{layer:groundLayer,receive:true})
  this.sectors=[]
  let bins=Array.from({length:48},()=>({paving:new Batch(true),street:new Batch(),quay:new Batch(),light:new Batch(),tree:new Batch(),b:new Sector(),trim:new Sector()}))
  const bin=z=>bins[clamp(floor((9200-z)/600),0,bins.length-1)]
  this.local=new StreetTraffic(road,nearest)
  this.tracks=[]
  const crossings=new Crossings(terrain)
  for(let [arr,isRail] of [[terrain.streets,false],[terrain.rail,true]]){
   for(let [value,raw,name,h,oneway] of arr){
    if(raw.length<2||isRail&&value>4&&(name==='上海地铁1号线'||name==='上海地铁8号线'))continue
    let width=isRail?3.17:value,level=isRail?value:h
    let pts=coords(raw).map(([x,z])=>({x,y:level,z}))
    let path=makePath(pts)
    const way=isRail?null:crossings.set(path,width,oneway)
    if(!isRail){this.local.add(path,width,oneway,false);streetFurniture(path,way,bin,nearest)}
    if(isRail&&path.len>180&&value>4)this.tracks.push(path)
    for(let i=0;i<pts.length-1;i++){
     let a=pts[i],b=pts[i+1],sec=bin(a.z)
     let p=(x,y=0)=>on(a,x,y),q=(x,y=0)=>on(b,x,y)
     let u=width*.5
     if(isRail)sec.street.face(p(-u),p(u),q(u),q(-u),0x5e6260)
     else streetTop(way,a,b,sec.paving,p,q)
     if(isRail)for(let side of [-1,1])sec.b.beam(p(side*.72,.06),q(side*.72,.06),.15,.18,0x8b8b87,0)
     if(level>2.65){
      sec.b.beam(p(0,-.58),q(0,-.58),width+.23,1.1,0x91989c,0)
      for(let j=0;j<b.u-a.u;j+=28){
       let x=mix(a.x,b.x,j/(b.u-a.u)),z=mix(a.z,b.z,j/(b.u-a.u))
       const prox=nearest(x,z)
       if(!prox||prox.dist>19||level<prox.y-6)sec.b.box([x,level*.5-.63,z],1.24,level-.97,1.31,0x8a9193)
      }
     }
    }
   }
  }
  const R=rng(247)
  for(let s=0;s<length;s+=4+R()*6){
   if(abs(s-bridge)<253||abs(s-15366)<29||abs(s-27130)<57||abs(s-5885)<36)continue
   for(let d of [1,-1]){
    let inner=road.width(s,d),f=road.frame(s,d),n=s>6790&&s<8750&&d<0?6:s<6770||s>18500?2:1
    if(R()<.28)continue
    for(let i=0;i<n;i++){
     let [x,y,z]=on(f,inner+road.aux(s,d)+6+R()*11+i*(8+R()*12),-f.y-.3)
     let h=6+R()*9.45
     tree(bin(z).tree,x,y,z,h,R)
    }
   }
  }
  for(let raw of terrain.parks){
   const points=coords(raw),p=points[0]
   for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],n=min(24,floor(hypot(a[0]-b[0],a[1]-b[1])/11))
    for(let j=0;j<n;j++){
     const x=mix(a[0],b[0],j/n)+R()*3,z=mix(a[1],b[1],j/n)+R()*3
     const near=nearest(x,z)
     if(!near||near.dist>22)tree(bin(z).tree,x,-.15,z,5+R()*10,R)
    }
   }
  }
  waterfront(terrain,bin)
  const decks=sideDecks(terrain,road,nearest)
  for(const path of decks)elevated(bin(path.pts[0].z),path,nearest,this.local,crossings)
  this.rail=new Metro(scene,m,road,data,bin)
  for(let [i,v] of bins.entries()){
   let root=new T.Group()
   v.quay.add(root,m.pavers,{layer:groundLayer,receive:true})
   v.light.add(root,m.light,{layer:detailsLayer})
   v.street.add(root,m.flat,{layer:groundLayer,receive:true})
   v.paving.add(root,m.street,{layer:groundLayer,receive:true,name:'Ground avenues'})
   const b=v.b.finish(root,m.flat,{cast:true,receive:true,layer:cityLayer,name:'Road structures'})
   v.tree.add(root,m.tree,{layer:detailsLayer,receive:true})
   const trim=v.trim.finish(root,m.flat,{layer:detailsLayer,name:'Street furniture'})
   scene.add(root);this.sectors.push({root,b,trim,z:9200-600*i-300})
  }
  this.plants=new Planting(scene,m,road,data)
  this.wood=new Groves(scene,m)

 }
 move(s,force,low,time,focus=null){
  low=low||this.lightweight
  const f=this.road.line(s)
  for(let v of this.sectors){
   const dist=abs(f.z-v.z),range=low?1030:1840
   v.root.visible=dist<range
   v.b.show(v.root.visible,dist<range+375)
   v.trim.show(dist<(low?650:935),dist<range+155)
  }
  this.wood.move(f,low,focus)
  this.layers.move(f,low,force,s);this.plants.move(s,low,force);this.horizon.move(f,low,focus);this.skyline.move(s,force,low);this.rail.move(s,time)
 }
}
