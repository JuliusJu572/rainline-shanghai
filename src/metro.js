import * as T from 'three'
import {Batch,vertex,tint,vmix,vup,canvasTexture} from './geometry.js'
import {abs,min,max,round,PI,TAU,sin,cos,atan2,hypot,step,mix,clamp,wrap} from './math.js'
import {project,on,makePath} from './road.js'
import {detailsLayer} from './materials.js'

export function rails(road,terrain){
 const network=[]
 for(let [name,line,guess] of [['上海地铁1号线',1,30040],['上海地铁8号线',8,335]]){
  let raw=[]
  for(let [y,p,n] of terrain.rail){
   if(y<5||name!==n)continue
   for(let ll of p){
    const [x,z]=project(...ll),prev=raw.at(-1)
    if(prev&&hypot(x-prev.x,z-prev.z)<.4)continue
    raw.push({x,y,z})
   }
  }
  const pieces=[]
  if(line===1){
   let j=0
   for(let i=1;i<raw.length;i++)if(raw[i].z>raw[j].z)j=i
   pieces.push(raw.slice(0,j+1),raw.slice(j+1))
  }else pieces.push(raw)
  for(let [index,set] of pieces.entries()){
   if(set.length<2)continue
   const path=makePath(set),d=index===0?-1:1,n=Math.ceil(path.len/6)
   let points=[]
   for(let j=0;j<=n;j++){
    const u=j/n*path.len,q=path.sample(u)
    const p=road.nearest(q.x,q.z,index===0?guess-u:20870+u)
    if(line===1&&p.s>26007){
     // Keep both tracks in the median at the two changing deck levels.
     const offset=mix(p.offset,d*2.35,step(26007,26611,p.s)*step(29400,28980,p.s))
     q.x+=p.c*(offset-p.offset);q.z+=p.h*(offset-p.offset)
    }
    if(line===1)q.y=mix(.29,9,step(20845,21142,p.s))
    q.s=p.s
    points.push(q)
   }
   let track=makePath(points)
   network.push({line,d,track})
  }
 }
 return network
}
function viaduct(line,d,track,road,bin){
 let lastPier=-100
 for(let i=0;i<track.points.length-1;i++){
  let a=track.points[i],b=track.points[i+1],sector=bin(a.z),g=sector.b,trim=sector.trim
  const p=(x,y,z)=>on(a,x,y,z),q=(x,y,z)=>on(b,x,y,z)
  g.face(p(-1.96,-.067),p(1.96,-.067),q(1.96,-.067),q(-1.96,-.067),0x646663)
  g.face(p(-1.27,-1.52),q(-1.27,-1.52),q(1.27,-1.52),p(1.27,-1.52),0x767c7e)
  for(let k of [-1,1]){
   g.face(p(k*1.961,-.062),p(k*1.92,-.52),q(k*1.92,-.52),q(k*1.96,-.062),0xbabfc0)
   g.face(p(k*1.92,-.52),p(k*1.27,-1.52),q(k*1.27,-1.52),q(k*1.92,-.52),0xa9adae)
   g.beam(p(k*.718,.09),q(k*.718,.09),.126,.166,0x5c5754,0)
   trim.beam(p(k*.718,.162),q(k*.718,.162),.101,.048,0x96999a,0)
  }
  if(a.s<20880&&line===1)continue
  const exposed=line===8||a.s>26040
  let sign=line===8?-1:1
  g.beam(p(sign*1.894,.264),q(sign*1.894,.264),.153,.769,0xaaaaa6,0)
  if(exposed){
   for(let l of [.82,1.12])trim.beam(p(sign*1.945,l),q(sign*1.945,l),.047,.048,0x54666f,0)
   for(let j=0;j<3;j++){
    let r=vmix(p(sign*1.945,.43),q(sign*1.945,.43),j/3)
    trim.beam(r,vup(r,.72),.056,.048,0x778388)
   }
   for(let j=0;j<7;j++){
    let t=j/7
    trim.beam(vmix(p(-1.22,.019),q(-1.22,.019),t),vmix(p(1.22,.019),q(1.22,.019),t),.26,.135,0x6e635b,0)
   }
   if(a.s<2700||abs(a.s-26765)>106&&abs(a.s-28515)>104){
    for(let y of [5.43,5.92])trim.beam(p(0,y),q(0,y),.026,.034,0x272b2c,0)
    if(i%5===0){
     g.pipe(p(sign*1.943,-.34),p(sign*1.943,6.31),.116,0x7a8589,6,.083)
     trim.beam(p(sign*1.94,5.84),p(-sign*.355,5.94),.067,.079,0x989c9e)
     trim.beam(p(sign*1.94,4.82),p(sign*.655,5.9),.075,.088,0x8d999e)
    }
   }
  }
  if(a.u-lastPier>28.2&&a.y>2.35){
   lastPier=a.u
   let up=a.y-1.53
   g.box(p(0,-a.y+.5*up),1.524,up+.38,1.74,0x9b9d99,a.a)
   g.box(p(0,-1.855),3.273,.83,1.981,0xb6b5ad,a.a)
   trim.box(p(0,-1.528),2.476,.43,1.21,0x585a56,a.a)
  }
 }
}
function trainMesh(m,line,head){
 const g=new T.Group(),car=new Batch(),windows=new Batch(),lamps=new Batch()
 let L=line===8?18.98:22.27,hw=line===8?1.29:1.471,half=L/2
 let stripe=line===8?0x3676aa:0xbc3333,white=0xd8dddb
 car.box([0,1.986,0],hw*2,2.92,L,white)
 car.box([0,3.51,0],hw*1.81,.259,L-.057,0xbfc7c6)
 car.box([0,.656,0],1.991,.95,L*.866,0x34393c)
 car.box([0,1.246,0],hw*2+.052,.413,L,stripe)
 car.box([0,.786,0],hw*2+.06,.15,L,0x898e91)
 car.box([0,3.204,0],hw*2+.062,.067,L,0x8c9696)
 for(let side of [-1,1]){
  car.box([0,.5,side*L*.337],2.49,.634,2.757,0x323537)
  car.box([0,3.82,side*L*.242],1.936,.364,3.916,0x858f96)
  for(let j=-4;j<=4;j++)car.box([0,4.012,side*L*.242+j*.32],1.67,.049,.113,0x505860)
  const n=line===8?4:5
  for(let i=0;i<n;i++){
   let z=L*((i+.51)/n-.5)
   car.box([side*(hw+.012),1.905,z],.052,2.266,1.526,0x586263)
   for(let d of [-1,1]){
    car.box([side*(hw+.041),1.91,z+.369*d],.031,2.236,.716,0xc9cdcc)
    windows.box([side*(hw+.062),2.378,z+.361*d],.033,1.042,.531,0x334759)
    car.box([side*(hw+.055),1.274,z+.365*d],.034,.275,.705,stripe)
   }
   if(i===n-1)continue
   const t=z+L/n*.50
   windows.box([side*(hw+.024),2.293,t],.042,1.295,L/n-1.923,0x263d4c)
   car.box([side*(hw+.061),2.287,t],.061,1.302,.065,0x465254)
   lamps.box([side*(hw+.048),2.84,t],.021,.041,L/n-2.145,0xc2e0de)
  }
 }
 if(head){
  let dir=head
  car.box([0,2.19,dir*(half+.095)],hw*1.956,2.52,.325,0x344751)
  car.box([0,1.353,dir*(half+.161)],hw*1.967,.812,.291,stripe)
  windows.box([0,2.53,dir*(half+.264)],hw*1.748,1.16,.056,0x173142)
  lamps.box([0,3.27,dir*(half+.271)],1.21,.1,.048,0xffc264)
  for(let k of [-1,1])lamps.box([hw*.68*k,1.435,dir*(half+.324)],.404,.203,.052,dir===1?0xff241b:0xfff8df)
 }else car.box([0,2.021,-half-.275],2.073,2.579,.596,0x252c30)
 car.add(g,m.flat,{receive:true});windows.add(g,m.steel);lamps.add(g,m.light)
 return g
}
function station(s,road,bin){
 const p=road.line(s)
 const b=bin(p.z).b,u=bin(p.z).trim
 const L=166
 for(let j=-1;j<=1;j+=2){
  for(let i=0;i<24;i++){
   const a=road.line(s-L*.5+i*L/24),q=road.line(s-L*.5+(i+1)*L/24)
   const w0=min(7.45,a.g-1.25),w1=min(7.45,q.g-1.25)
   const at=(f,x,h)=>[f.x+f.c*x*j,h,f.z+f.h*x*j]
   const l=(x,h)=>at(a,x,h),r=(x,h)=>at(q,x,h)
   b.face(l(3.96,10.13),l(w0,10.13),r(w1,10.13),r(3.96,10.13),0xc2b7a3)
   b.face(l(w0,7.7),r(w1,7.7),r(w1,10.13),l(w0,10.13),0xa1a198)
   b.face(l(w0,10.13),r(w1,10.13),r(w1,14.533),l(w0,14.533),0x485b65)
   b.face(l(0,16.001),l(w0+.224,14.912),r(w1+.224,14.912),r(0,16.001),0x9eacb0)
   b.beam(l(w0,14.728),r(w1,14.728),.432,.653,0xaebfc5,0)
   b.beam(l(w0+.207,10.144),r(w1+.207,10.144),.143,.46,0xb92328,0)
   b.beam(l(w0,8.023),l(w0,14.885),.389,.287,0xe0e1d9)
   u.beam(l(w0+.082,12.44),r(w1+.082,12.44),.235,.14,0x6a7779,0)
   for(let k=1;k<=3;k++){
    u.beam(vmix(l(w0,9.72),r(w1,9.72),k*.25),vmix(l(w0,14.52),r(w1,14.52),k*.25),.083,.073,0x919b9e)
   }
   if(i%3===0)b.beam(l(w0-.941,0),l(w0-.941,9.72),1.026,1.174,0x868981)
  }
 }
}
export class Metro{
 constructor(scene,m,road,data,bin){
  this.network=rails(road,data.terrain);this.trains=[]
  for(let {line,d,track} of this.network){
   viaduct(line,d,track,road,bin)
   const n=line===1?8:7,len=line===1?22.93:19.58
   let body=trainMesh(m,line,0),lead=trainMesh(m,line,-1),tail=trainMesh(m,line,1)
   for(let j=0;j<(line===1?4:1);j++){
    const cars=Array.from({length:n},(_,i)=>i===0?lead.clone():i===n-1?tail.clone():body.clone())
    scene.add(...cars)
    this.trains.push({line,d,track,len,cars,off:j*track.len/4+(d===1?1720:line===8?210:525)})
   }
  }
  station(26765,road,bin);station(28515,road,bin)
 }
 move(s,t){
  for(let tr of this.trains){
   const {line,d,track,len,cars}=tr
   let lead=wrap(tr.off+t*(line===8?13.72:d>0?16.72:17.29),track.len+len*cars.length)
   for(let [i,car] of cars.entries()){
    let dist=lead-i*len
    let order=clamp(round(dist/track.len*(track.points.length-1)),0,track.points.length-1)
    car.visible=dist>0&&dist<track.len&&abs(track.points[order].s-s)<(line===8?680:1060)
    if(!car.visible)continue
    let f=track.sample(dist)
    car.rotation.set(Math.atan(f.slope),-f.a,0,'YXZ')
    car.position.set(f.x,f.y+.177,f.z)
   }
  }
 }
}
