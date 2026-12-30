import {min,max,abs,floor,round,clamp,pick,rng,sin,cos,hypot} from './math.js'
import {on,project} from './road.js'

const key=p=>round(p.x*2)*131072+round(p.z*2)
export class Crossings{
 constructor(data){
  this.nodes=new Map()
  for(let [w,points,,y] of data.streets){
   if(y>.6||w<5.4)continue
   for(let coords of points){
    const [x,z]=project(...coords),k=key({x,z}),link=this.nodes.get(k)||{count:0,w:0}
    link.count++;link.w=max(link.w,w);this.nodes.set(k,link)
   }
  }
 }
 set(path,width,oneway,elevated=false){
  const pts=path.points,n=pts.length
  const junction=i=>this.nodes.get(key(pts[i]))
  const cutoff=i=>{
   let node=junction(i)
   if(path.len<39||elevated||width<6.35||pts[i].y>.7||!node||node.count<3)return 0
   return min(path.len*.23,node.w*.59+3.15)
  }
  const phase=(abs(pts[0].x*3.41-pts[0].z*2.217))%32
  return {mark:[cutoff(0),cutoff(n-1)?path.len-cutoff(n-1):0,phase],
   attr:[width,clamp(round((width-.36)/3.37),1,5),elevated?2:abs(oneway||0)],half:width*.5,phase}
 }
}
export function streetTop(way,a,b,g,left,right){
 const {half:w,mark,attr}=way
 g.face(left(-w,0),left(w,0),right(w,0),right(-w,0),mark,[-w,a.u,w,a.u,w,b.u,-w,b.u],attr)
}

export function streetFurniture(path,way,bin,nearest){
 const {half,phase,mark}=way
 if(half<2.8||path.len<13)return
 const margin=half>5?2.83:1.89
 const start=mark[0]>0?mark[0]+1.97:.35,until=mark[1]>0?mark[1]-1.97:path.len-.35
 const pts=path.points
 // Paving is set below the motor lanes to leave clean junction mouths.
 for(let i=0;i<pts.length-1;i++){
  let p=pts[i],q=pts[i+1]
  if(q.u<=start||p.u>=until||p.y>.35)continue
  if(p.u<start)p=path.sample(start)
  if(q.u>until)q=path.sample(until)
  const sec=bin(p.z)
  for(let side of [-1,1]){
   const u=half*side,v=(half+margin)*side
   const length=hypot(q.x-p.x,q.z-p.z)
   sec.quay.face(on(p,u,-.026),on(p,v,-.026),on(q,v,-.026),on(q,u,-.026),0xc3bfb2,[0,0,margin*.36,0,margin*.36,length*.36,0,length*.36])
   sec.trim.face(on(p,u,-.016),on(p,u+.26*side,-.016),on(q,u+.26*side,-.016),on(q,u,-.016),0x898e86)
  }
 }
 if(path.len<44||half<3.15)return
 const h=half>4.2?8.35:6.71
 for(let j=16-phase;j<until-4;j+=32){
  if(j<start+4)continue
  const f=path.sample(j)
  for(let sign of half>5?[-1,1]:[1]){
   const base=sign*(half+.61),m=on(f,base)
   const prox=nearest(m[0],m[2])
   if(prox&&prox.dist<30)continue
   const {trim,light}=bin(m[2])
   trim.beam(m,on(f,base,h-.26),.146,.13,0x596166,0,.54)
   const head=on(f,base-sign*1.513,h)
   trim.beam(on(f,base,h-.54),head,.077,.078,0x7d8586,0)
   trim.box(head,.861,.12,.417,0x444a4b,f.a)
   light.box(on(f,base-sign*1.614,h-.075),.615,.064,.361,0xffd4a1,f.a)
   if(j>until-40&&mark[1]>0&&sign===1){
    const a=on(f,base-.17,4.44)
    trim.box(a,.545,1.54,.41,0x23292c,f.a)
    for(let l of [-1,0,1]){
     const lit=(floor(phase)%3===0?1:-1)===l
     const col=l>0?0xe33e25:0x4ad684
     ;(lit?light:trim).box(on(f,base-.17,4.44+l*.446,.232),.273,.278,.08,lit?col:0x323335,f.a)
    }
   }
  }
 }
}

