import * as T from 'three'
import {Hardware,tube} from './hardware.js'
import {Batch,tint,release,vup,vmix} from './geometry.js'
import {groundLayer,detailsLayer} from './materials.js'
import {length,lane,on,pose,roof,bridge} from './road.js'
import {planSigns,arrows,gantry,speedSign} from './signs.js'
import {sin,cos,PI,floor,round,abs,min,max,mix,clamp,step,rng} from './math.js'
const lightGray=0xaeb4b7,blue=0x307295,cap=0xd2d9df
const CHUNK=240
function pier(b,f,center,span,double=false){
 const width=min(span*.195,2.8),k=f.y,at=(x,y,z=0)=>on(f,center+x,-k+y,z)
 if(k<2.25)return
 const cols=double?[-1,1]:[0]
 for(let side of cols){
  const x=side*max(1,span*.31)
  b.box(at(x,(k-2.25)*.5),width,k-2.25,2.1,0x929799,f.a)
  b.beam(at(x,k-3.9),at(x,k-2),2.3,2.15,lightGray,3,1.52)
 }
 b.box(at(0,k-1.97),span*.87,1.18,2.56,0xadb1ad,f.a)
}
function barrier(b,c,steel,fittings,a1,a2,x1,x2,s,t,side,inBridge){
 const p=(dx,y)=>on(a1,x1+dx*side,y),q=(dx,y)=>on(a2,x2+dx*side,y)
 const back=.37
 const st=s*.2,end=t*.2
 let profile=[[-.13,-.26],[-.13,.124],[-.071,.235],[.03,.70],[.036,.797],[.066,.83],[.355,.83],[back,.805],[back,-.45]]
 const colors=[0xbbbcb5,0xc6c9c9,0xe1e5e8,0xe3e8eb,0xf4f7f8,0xe4ebee,0xc4c9ca,0xbabebd]
 for(let i=1;i<profile.length;i++){
  let [x,y]=profile[i-1],[z,h]=profile[i]
  let u=i===6?.85:y,v=i===6?1.10:h
  c.face(p(x,y),q(x,y),q(z,h),p(z,h),colors[i-1],[st,u,end,u,end,v,st,v])
 }
 const color=inBridge?0x8d9fa8:side===-1?0x597c91:0x64889f
 tube(steel,p(.183,1.004),q(.183,1.004),.068,color,8)
 if(s%5===0){
  fittings.place('hold',a1,x1+.183*side,.83)
  if(t-s>4)fittings.place('hold',a1,x1+.183*side,.83,1,(t-s)*.5*(a1.c*(a1.z-a2.z)+a1.h*(a2.x-a1.x)>0?1:-1))
  if(s%10===0)fittings.place('marker',a1,x1-.044*side,.516,-side)
  if(s%20===0&&side===1)fittings.place('drain',a1,x1-.222,.009,-side)
 }
 // Cast the rail's continuous shadow with a narrow proxy under the tube.
 b.face(p(.184,.953),p(.184,1.034),q(.184,1.034),q(.184,.953),color)
}

function roadside(b,steel,glass,a1,a2,w1,w2,s,d){
 const closed=roof(s,d)
 const sound=closed||((s>1120&&s<1650)||(s>2780&&s<3390)||(s>4610&&s<5100)||(s>5760&&s<6600)||(s>10850&&s<11130)||(s>11860&&s<12200)||(s>16400&&s<16730)||(s>19220&&s<19440)||(s>22340&&s<22580))
 if(!sound)return
 const p=(x,y)=>on(a1,w1+.64+x,y),q=(x,y)=>on(a2,w2+.64+x,y)
 let h=closed?5.44:2.82
 b.beam(p(0,.72),p(0,h),.119,.139,0x849298)
 for(let k of [1.5,h])b.beam(p(0,k),q(0,k),.096,.125,0xa6b6b9,0)
 glass.face(p(0,1),q(0,1),q(0,h),p(0,h),0x8dabb1)
 b.face(p(-.02,1),q(-.02,1),q(-.02,1.67),p(-.02,1.67),0x9ca8a4)
 if(closed){
  let a=on(a1,-.29,5.53),z=on(a2,-.29,5.53)
  b.beam(on(a1,-.29,.79),a,.125,.152,lightGray)
  b.beam(a,p(0,h),.22,.27,0x9eabad)
  const top1=on(a1,w1*.5,6.45),top2=on(a2,w2*.5,6.45)
  for(let [l,r] of [[a,z],[p(0,h),q(0,h)]]){
   b.beam(l,top1,.16,.22,0x7e8d98);b.face(l,r,top2,top1,0xdde3de)
  }
  b.beam(top1,top2,.16,.17,lightGray,0)
  steel.beam(p(-2.6,5.7),q(-2.6,5.7),.08,.105,0xfff4c4,0)
 }
}
function lamps(fittings,b,glows,road,s,d){
 let f=road.frame(s,d)
 if(roof(s,d))return
 if(abs(s-bridge)<371){
  const x=12.124+road.aux(s,d)
  fittings.place('bridge',f,x,.17,-1);glows.push(on(f,x-3.004,7.21))
  b.box(on(f,x,.057),.53,.31,.65,0x888d91,f.a)
  return
 }
 let double=f.g<.92&&!roof(s,-d)
 if(!double||d===1){
  const x=double?-f.g:-.379
  b.box(on(f,x,.764),double?max(.495,2*f.g-.44):.466,.648,.524,0x949a9a,f.a)
  fittings.place(double?'center':'one',f,x,1.076,1)
  for(let side of (double?[-1,1]:[1]))glows.push(on(f,x+3.004*side,(double?9.605:9.315)))
 }
 if(s%64===0&&!road.mouth(s,d,6)&&road.aux(s,d)<.02&&road.width(s,d)>12){
  let x=road.width(s,d)+.442
  b.box(on(f,x,.957),.357,.33,.545,0x959b9c,f.a)
  fittings.place('one',f,x,1.098,-1);glows.push(on(f,x-3.004,9.348))
 }
}

function slab(b,l,r,w,u,h=1.27){
 const p=(x,y)=>on(l,x,y),q=(x,y)=>on(r,x,y)
 b.face(p(-.25,.001),q(-.25,.001),q(.3,-.53),p(.3,-.53),0xb7b7b3)
 b.face(p(w+.55,-.13),q(u+.55,-.13),q(u-.14,-.67),p(w-.14,-.67),0x9ba3a7)
 b.face(p(.3,-.53),q(.3,-.53),q(u-.14,-.67),p(w-.14,-.67),0x8a9498)
 b.face(p(.35,-.56),q(.35,-.56),q(.89,-h),p(.89,-h),0x798389)
 b.face(p(w-.5,-.52),q(u-.5,-.52),q(u-1.09,-h),p(w-1.09,-h),0x7f8c94)
 b.face(p(.89,-h),q(.89,-h),q(u-1.09,-h),p(w-1.09,-h),0x7e8589)
}
function deck(b,l,r,s,t,w,u,z,z1,cover,cover1,col=0xffffff){
 let right=w+z+.51,end=u+z1+.51
 b.face(on(l,-.37),on(l,right),on(r,end),on(r,-.37),col,
 [-.37,s,right,s,end,t,-.37,t],[w,z,cover,w,z,cover,u,z1,cover1,u,z1,cover1],[0,1,0])
}
function rampShapes(ramp,surface,b,c,steel,light,road){
 const n=Math.ceil(ramp.len/5)
 for(let i=0;i<n;i++){
  const s=i/n*ramp.len,t=(i+1)/n*ramp.len
  let w=3.5+step(60,160,s)*(ramp.lanes-1)*3.5
  let u=3.5+step(60,160,t)*(ramp.lanes-1)*3.5
  const f=ramp.path.sample(s,-ramp.entry),g=ramp.path.sample(t,-ramp.entry)
  const l=pose(f,-w*.5),r=pose(g,-u*.5)
  if(ramp.entry<0)deck(surface,l,r,s,t,w,u,0,0,-1,-1,0xebeced)
  else deck(surface,r,l,t,s,u,w,0,0,-1,-1,0xebeced)
  slab(b,l,r,w,u,1.06)
  b.beam(on(l,w+.34,.23),on(r,u+.34,.23),.36,1.18,lightGray,0)
  steel.beam(on(l,w+.34,.93),on(r,u+.34,.93),.135,.115,blue,0)
  if(s>32){
   b.beam(on(l,-.32,.25),on(r,-.32,.25),.35,1.14,lightGray,0)
   steel.beam(on(l,-.32,.93),on(r,-.32,.93),.135,.115,blue,0)
  }
  if(i>4&&i%6===0&&f.y>3){
   const at=road.nearest(f.x,f.z,ramp.s-ramp.dir*ramp.entry*s)
   if(f.y<at.y-4||abs(at.offset)>at.g+road.width(at.s,at.offset>0?1:-1)+w*.6+4.4)pier(b,l,w*.5,w+.66)
  }
  if(i%4===0&&i<10)light.box(on(l,w+.155,.561),.08,.139,.18,0xffae4b,l.a)
 }
}
export class Viaduct{
 constructor(scene,road,mat){
  Object.assign(this,{scene,road,mat})
  this.hardware=new Hardware(mat)
  this.signs=planSigns(road);this.segments=new Map();this.center=-1e3;this.drawDist=930
  this.queue=[];this.glows=[]
 }
 create(k){
  const start=k*CHUNK,end=start+CHUNK,road=this.road,m=this.mat
  const root=new T.Group();root.name='viaduct:'+k;root.userData.lights=[]
  const surface=new Batch(true),b=new Batch(),c=new Batch(),steel=new Batch(),glass=new Batch(),light=new Batch(),paint=new Batch()
  const fittings=this.hardware.batch(root)
  for(let d of [1,-1]){
   let cuts=[start,end]
   for(let s=start+5;s<end;s+=5)cuts.push(s)
   for(let r of road.forDir(d))if(r.s>start&&r.s<end)cuts.push(r.s)
   cuts.sort((a,b)=>a-b)
   for(let i=0;i<cuts.length-1;i++){
    const s=cuts[i],t=cuts[i+1],mid=(s+t)*.5
    if(t-s<.01)continue
    const a=road.frame(s,d),z=road.frame(t,d)
    let w=road.width(s,d),u=road.width(t,d),aux=road.aux(s+.001,d),aux2=road.aux(t-.001,d)
    let inBridge=abs(mid-bridge)<375
    if(d>0)deck(surface,a,z,s,t,w,u,aux,aux2,+roof(s,d),+roof(t,d))
    else deck(surface,z,a,t,s,u,w,aux2,aux,+roof(t,d),+roof(s,d))
    let r1=w+aux,r2=u+aux2
    if(!inBridge)slab(b,a,z,r1,r2,s>20100?1.64:1.32)
    const open=road.mouth(mid,d)
    barrier(b,c,steel,fittings,a,z,-.18,-.18,s,t,-1,inBridge)
    if(!open){
     barrier(b,c,steel,fittings,a,z,r1+.25,r2+.25,s,t,1,inBridge)
     if(!inBridge&&aux<.03)roadside(b,steel,glass,a,z,w,u,s,d)
    }
    if(!inBridge&&s%35===0&&a.y>2.65){
     pier(b,a,w*.55,w+.52,w>12)
    }
    if(s%10===0&&s>0&&s<length){
     let rpt=road.forDir(d).find(rr=>rr.entry===-1&&(rr.s-s)*d>80&&(rr.s-s)*d<170)
     if(rpt&&s%40===0){
      let n=road.lanes(s,d)
      for(let j=0;j<n;j++)arrows(paint,a,j*lane+lane*.5,j===n-1)
     }
    }
   }
   for(let s=Math.ceil(start/32)*32;s<end;s+=32){
    lamps(fittings,b,root.userData.lights,road,s,d)
   }
  }
  fittings.finish()
  for(let item of this.signs){
   if(item.s<start||item.s>=end)continue
   if(item.kind==='speed')speedSign(item.s,item.dir,road,b,root)
   else if(!roof(item.s,item.dir))gantry(item.s,item.dir,road,b,root,item.r,item.dist)
  }
  for(let r of road.ramps)if(r.s>=start&&r.s<end)rampShapes(r,surface,b,c,steel,light,road)
  surface.add(root,m.road,{layer:groundLayer,receive:true,name:'pavement'})
  b.add(root,m.flat,{receive:true,cast:true})
  c.add(root,m.cement,{receive:true,cast:true})
  steel.add(root,m.steel,{receive:true,layer:detailsLayer})
  paint.add(root,m.flat,{receive:true,layer:groundLayer})
  glass.add(root,m.glass,{layer:detailsLayer})
  light.add(root,m.light)
  this.scene.add(root);this.segments.set(k,root)
 }
 move(s,force=false){
  let k=floor(s/CHUNK),range=Math.ceil(this.drawDist/CHUNK)
  if(k!==this.center||force){
   this.center=k
   for(let [i,node] of this.segments){
    if(abs(i-k)>range+1){release(node);this.segments.delete(i)}
   }
   let q=[]
   for(let n=0;n<=range;n++)for(let i of n===0?[k]:[k+n,k-n]){
    if(i>=-1&&i<=122&&!this.segments.has(i))q.push(i)
   }
   this.queue=q
  }
  for(let [i,node] of this.segments){
   let near=abs(i-k)<=1
   if(node.userData.fine!==near){
    node.userData.fine=near
    for(let o of node.children)if(o.userData.fine)o.visible=near
   }
  }
  if(this.queue.length){
   do{
    this.create(this.queue.shift())
   }while(this.queue.length&&(force||abs(this.queue[0]-k)<=1))
   this.glows=Array.from(this.segments.values()).flatMap(v=>v.userData.lights)
  }
 }
}
