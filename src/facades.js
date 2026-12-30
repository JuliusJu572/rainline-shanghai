import * as T from 'three'
import {Batch,vertex,tint,vup,vadd,vmix,release} from './geometry.js'
import {min,max,rng,pick,hypot,abs,round,floor,sin,cos,atan2,PI,TAU} from './math.js'
import {closeLayer} from './materials.js'
import {tube} from './hardware.js'

// Reusable sections in metres. Each module's outward normal is +Z.
function modules(m){
 const units={}
 function define(name,create){
  let b=new Batch()
  create(b)
  units[name]=b.geometry()
 }
 define('balcony',b=>{
  b.box([0,0,.535],3.155,.196,1.188,0xe7e6de)
  b.box([0,.152,1.015],3.14,.226,.161,0xc1bbb0)
  b.box([0,1.073,1.048],3.117,.057,.07,0x384a4e)
  b.box([0,.845,1.048],3.117,.028,.039,0x586365)
  for(let j=-6;j<=6;j++){
   const u=j*.248,z=1.054
   b.face([u-.018,.15,z],[u+.018,.15,z],[u+.018,1.072,z],[u-.018,1.072,z],0x37434a)
   if(j%3===0)b.face([u,.15,z-.02],[u,.15,z+.02],[u,1.07,z+.02],[u,1.07,z-.02],0x50595c)
  }
  for(let k of [-1,1]){
   b.box([k*1.527,.58,.494],.106,.993,1.07,0xc3c1b8)
   b.box([k*1.527,1.082,.494],.127,.082,1.13,0xd9d7cf)
   b.box([k*1.207,-.184,.23],.189,.244,.525,0x898578)
  }
 })
 define('bay',b=>{
  b.box([0,.756,.209],2.515,1.54,.454,0x243845)
  b.box([0,.756,.46],2.421,1.414,.021,0x4f6670)
  b.box([0,.342,.478],2.424,.617,.022,0x395463)
  for(let y of [-.075,1.563])b.box([0,y,.239],2.716,.147,.568,0xc8c4b7)
  for(let x of [-1.235,-.616,.61,1.235])b.box([x,.75,.494],.056,1.556,.067,0xa1a398)
  b.box([0,.542,.486],2.52,.041,.04,0x728387)
  for(let x of [-1,1])b.box([x*1.248,.762,.212],.076,1.51,.468,0x637276)
 })
 define('hot',b=>{
  b.box([0,0,.272],.832,.56,.396,0xdddccf)
  b.box([-.084,0,.475],.502,.491,.026,0x70736e)
  tube(b,[-.084,0,.474],[-.084,0,.502],.222,0x393d3d,12,.222,true)
  for(let i=-3;i<=3;i++)b.box([-.084,i*.06,.511],.452,.015,.018,0xa3aca8)
  b.box([.284,.143,.477],.112,.044,.013,0x547785)
  for(let k of [-1,1]){
   b.box([.274*k,-.334,.249],.045,.06,.487,0x636563)
   b.box([.274*k,-.19,.034],.049,.52,.064,0x555755)
  }
 })
 define('fanPlant',b=>{
  b.box([0,.72,0],2.65,1.41,1.54,0x9fa9a8)
  b.box([0,.095,0],2.78,.19,1.67,0x565c5b)
  for(let x of [-.663,.663]){
   tube(b,[x,1.42,0],[x,1.6,0],.565,0x485357,14,.574,true)
   for(let i=-3;i<=3;i++)b.box([x,1.634,i*.134],.95,.018,.024,0x858c8d)
  }
  for(let i=0;i<5;i++)b.box([0,.27+i*.227,.8],2.61,.074,.06,0x484e4c)
 })
 define('planter',b=>{
  b.box([0,.139,0],.55,.275,.254,0x9a5642)
  b.box([0,.244,0],.59,.058,.28,0xc57955)
  for(let i=-1;i<=1;i++)b.ellipsoid(vertex(.16*i,.29,0),.125,.207,.14,0,i===0?0x536338:0x304825,5,3)
 })
 define('shade',b=>{
  for(let i=0;i<6;i++){
   let x=-1.35+i*.45,c=i%2?0xebe1c8:0x8c3b2a
   b.face([x,0,0],[x+.45,0,0],[x+.45,-.335,.95],[x,-.335,.95],c)
   b.face([x,-.335,.95],[x+.45,-.335,.95],[x+.45,-.465,.95],[x,-.465,.95],c)
  }
 })
 return units
}
class Fittings{
 constructor(){
  this.groups={};this.obj=new T.Object3D()
 }
 set(key,xyz,yaw,w=1,h=1,d=1,col=0xffffff){
  let o=this.obj
  o.position.set(...xyz);o.rotation.y=-yaw;o.scale.set(w,h,d);o.updateMatrix()
  ;(this.groups[key]||=[]).push([o.matrix.clone(),col])
 }
 flush(root,kit,m){
  let c=new T.Color()
  for(let [key,entries] of Object.entries(this.groups)){
   const unit=new T.InstancedMesh(kit[key],m.flat,entries.length)
   unit.userData.keep=true;unit.receiveShadow=true
   unit.castShadow=key==='bay'
   for(let i=0;i<entries.length;i++){
    unit.setMatrixAt(i,entries[i][0]);unit.setColorAt(i,c.set(entries[i][1]))
   }
   unit.name='façade · '+key;unit.layers.set(closeLayer)
   unit.computeBoundingSphere();root.add(unit)
  }
 }
}
const stone=[0xd5d0c2,0xd2cac3,0xa4aaa6,0xbcb8ab,0xc0b9a6,0xd7c5b3]
const sand=[0xd5d9da,0xadbabc,0xaab4b8,0xb6c3c5,0xc6c0b9]
function decorate(house,m,parts,road){
 const {vertices,h,base,tintColor,idx,apt,seed,w,d,at,a,x,z,roofed,type}=house
 const {concrete:b,trim,shop,kit}=parts
 const station=idx[0],offset=abs(idx[1])
 const R=rng(Math.trunc(seed*281532+station))
 let close=offset<74
 let curb=road.line(station)
 let slab=pick(R,apt?stone:sand)
 let balconies=apt&&(type==='res'||type==='historic')&&h>=7
 let old=apt&&h<33
 const floors=max(1,round((h+.47-base)/(apt?3.04:3.81)))
 const level=(h+.47-base)/floors
 const L=vertices.length
 for(let i=0;i<L;i++){
  let l=vertices[i],r=vertices[(i+1)%L]
  if((r[0]-l[0])*(l[2]-z)-(r[2]-l[2])*(l[0]-x)<0)[l,r]=[r,l]
  const angle=atan2(r[2]-l[2],r[0]-l[0])
  let width=hypot(r[0]-l[0],r[2]-l[2])
  if(width<2.11)continue
  const ux=cos(angle),uz=sin(angle)
  const facing=-(curb.x-l[0])*uz+(curb.z-l[2])*ux
  if(facing< -4.5)continue
  const P=vertex(l[0],-.47,l[2],angle)
  const box=(dst,u,v,y,wx,wy,wz,col)=>dst.box(P(u,v,y),wx,wy,wz,col,angle)
  const count=max(1,round(width/(apt?3.34:2.05)))
  const dx=width/count
  let phase=floor(R()*3)
  let col1=tint(slab,.94+R()*.19)
  if(base&&width>4){
   let n=max(1,round(width/6.36))
   let row=type==='retail'?floor(R()*3):apt?(R()<.56?0:2):(R()<.5?1:3)
   let u0=R()<.5?0:1/3,u1=u0+n/3
   let v0=1-(row+1)*.25+.002,v1=v0+.246
   shop.face(P(0,.19,.056),P(width,.19,.056),P(width,base,.056),P(0,base,.056),0xffffff,[u0,v0,u1,v0,u1,v1,u0,v1])
   const rc=[0x923331,0x3d566a,0x506f5a,0x6e787c][row]
   for(let j=0;j<n;j++){
    let m=width/n
    box(b,j*m,base*.5,.112,.235,base,.32,col1)
    if(row===2||row===0){
     box(trim,(j+.5)*m,base*.739,.426,m-.194,.112,.84,rc)
     box(trim,(j+.5)*m,base*.71,.832,m-.194,.187,.074,rc)
    }
   }
   box(b,width*.5,base-.041,.16,width+.22,.207,.57,col1)
   box(b,width*.5,.29,.66,width,.185,1.31,0x908e85)
  }
  if(apt){
   for(let j=0;j<=count;j++){
    if(j%3===phase||j===count)box(b,j*dx,h*.5,.09,.246,h+.42,.22,col1)
    if(close&&j%3===phase&&j<count)tube(trim,P(j*dx+.19,.34,.188),P(j*dx+.19,h,.188),.067,0xa5a697,6)
   }
   for(let k=0;k<floors;k++){
    let y=base+k*level
    if(k%3===1||old)box(b,width*.5,y+.101,.13,width,.122,.35,slab)
    if(y>77||y>45&&!close)continue
    let phaseBal=phase+1
    for(let j=0;j<count;j++){
     let mid=(j+.5)*dx
     if(balconies&&k>0&&(j+phase)%3===0){
      kit.set('balcony',P(mid,y+.226,.021),angle,dx/3.38,1,.83+phase*.089,tintColor)
      if(R()<.245)kit.set('planter',P(mid+(R()-.5),y+1.326,1.023),angle)
      if(close&&old&&R()<.135)kit.set('shade',P(mid,y+2.7,.101),angle,dx/3.26)
     }else if(balconies&&!old&&(j+phaseBal)%3===2){
      kit.set('bay',P(mid,y+level*.264,.019),angle,dx/3.35,level/3.12,.74+R()*.36)
     }else if(close||R()<.132){
      box(b,mid,y+level*.247,.071,dx*.784,.133,.357,col1)
      if(close&&R()<.461)kit.set('hot',P(mid+dx*.274,y+.54,.078),angle,.93,.97,.97,R()<.37?0xcdc2af:0xfafafa)
     }
    }
   }
  }else{
   let every=R()<.33?2:1
   for(let j=0;j<=count;j+=every){
    const thick=j%4===phase?.224:.092
    box(trim,j*dx,(h+base)*.5,.033,thick,h-base+.7,thick*1.9,slab)
   }
   for(let k=1;k<=floors;k++){
    let y=base+k*level
    if(k%8===0||k===floors){
     box(b,width*.5,y-.46,.19,width+.18,.89,.486,0x545f66)
     for(let t=0;t<3;t++)box(trim,width*.5,y-.18-t*.26,.442,width,.067,.118,col1)
    }else if(close||k%3===0){
     box(trim,width*.5,y-.024,.065,width,.129,.25,col1)
    }
   }
  }
  if(roofed)tube(trim,P(0,h+.48,.19),P(width,h+.48,.19),.099,0x784531,6)
  box(trim,width*.5,h+.512,.011,width+.196,.157,.474,0x9d9a91)
 }
 if(!roofed&&h>4.6&&w>12&&d>9&&(!house.outline||w<63)){
  for(let j=0;j<min(5,floor(d/3));j++){
   kit.set('fanPlant',at(.329*w,h+.02,-.36*d+j*1.95),a,1,.69+R()*.48,.921)
  }
  if(h>15&&R()<.62){
   let p=at(-w*.29,h+.02,d*.22)
   tube(b,p,vup(p,2.61),1.19,0x8a9593,16,1.19,true)
   for(let j=0;j<3;j++)tube(trim,vup(p,.37+j*.93),vup(p,.51+j*.93),1.225,0x667174,16)
   tube(trim,vup(p,2.62),vup(p,3.51),1.235,0xa4a9a5,16,.28,true)
  }
 }
}
const STEP=145
export class Facades{
 constructor(scene,m,road){
  this.bins=Array.from({length:203},()=>new Map());this.live=new Map()
  this.scene=scene;this.m=m;this.road=road;this.kit=modules(m);this.last=''
 }
 register(entry){
  if(abs(entry.idx[1])>132||entry.h<4)return
  let k=floor(entry.idx[0]/STEP)
  this.bins[k].set(entry.idx[2],entry)
 }
 create(k){
  let root=new T.Group(),m=this.m,parts={concrete:new Batch(),trim:new Batch(),shop:new Batch(),kit:new Fittings()}
  for(let house of this.bins[k].values())decorate(house,m,parts,this.road)
  parts.concrete.add(root,m.flat,{receive:true,cast:true,layer:closeLayer})
  parts.trim.add(root,m.steel,{receive:true,layer:closeLayer})
  parts.shop.add(root,m.shops,{receive:true})
  parts.kit.flush(root,this.kit,m)
  root.name='street fronts:'+k
  this.live.set(k,root);this.scene.add(root)
 }
 move(s,low,force){
  let k=floor(s/STEP),n=1
  if(this.last===k+':'+n&&!force)return
  this.last=k+':'+n
  for(let [i,node] of this.live)if(abs(i-k)>n){release(node);this.live.delete(i)}
  for(let i=max(0,k-n);i<=min(k+n,this.bins.length-1);i++)if(!this.live.has(i))this.create(i)
 }
}
