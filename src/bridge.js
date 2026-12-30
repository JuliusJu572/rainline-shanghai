import {Navigation} from './river.js'
import * as T from 'three'
import {Batch,vup,vmix,vadd,tint,vertex} from './geometry.js'
import {on,bridge} from './road.js'
import {abs,PI,sin,cos,step,mix,min,max,clamp,wrap} from './math.js'
import {detailsLayer} from './materials.js'
const bone=0xe1e6e7,ice=0xcfdbe2,rail=0x748f9d,steel=0xbac8cd,light=0xffdeac
// 100 + 550 + 100 m, 1:5 inclined steel ribs. Dimensions from Tongji's design notes.
export class Lupu{
 constructor(scene,road,m){
  const root=this.root=new T.Group();root.name='卢浦大桥'
  const b=new Batch(),g=new Batch(),rib=new Batch(),bars=new Batch(),lamp=new Batch(),detail=new Batch()
  const F=t=>road.line(bridge+t,1)
  const at=(s,x,h)=>on(F(s),x,h)
  const p=(t,d,offset=0,up=0)=>{
   let z=t/275,y=100*(1-z*z),x=(26.45-y*.2)*d,h=3.25+y-F(t).y
   return at(t,x+d*offset,h+up)
  }
  for(let d of [-1,1]){
   // Variable-depth box, tapered lower soffit and crown inspection steps
   function section(t){
    const half=1.5+1.5*(t/275)**2
    return [[-2.5,half+1.5],[2.5,half+1.5],[2.5,1.5-half],[1.44,-1.5-half],[-1.44,-1.5-half],[-2.5,1.5-half]].map(([x,y])=>p(t,d,x-.2*y,y))
   }
   for(let i=-110;i<110;i++){
    const s=i*2.5,t=s+2.5,a=section(s),z=section(t)
    for(let k=0;k<a.length;k++){
     const j=(k+1)%a.length
     rib.face(a[k],a[j],z[j],z[k],k===3?0xc3cfd5:k===0?0xf3f4f4:bone)
    }
    for(let j of [1,5]){
     lamp.beam(vup(a[j],.023),vup(z[j],.023),.105,.085,j===5?0xffcea2:0xffe4be,0)
    }
    if(abs(s)<191){
     for(const j of [.86,-.86]){
      const q=vmix(a[0],a[1],.5+j*.21),r=vmix(z[0],z[1],.5+j*.21)
      detail.beam(q,vup(q,1.03),.048,.08,rail)
      detail.beam(vup(q,1.03),vup(r,1.03),.061,.074,0x879eab,0)
     }
    }
   }
   for(let i=0;i<28;i++){
    const t=-182.25+13.5*i
    for(let delta of [-.37,.37]){
     const s=t+delta,a=p(s,d,0,-2.4),e=at(s,16.97*d,-.81)
     bars.pipe(e,a,.096,0x7f96a1,6)
     bars.pipe(e,vmix(e,a,min(.6,2.8/max(1,a[1]-e[1]))),.226,ice,8)
     rib.box(at(s,16.97*d,-.24),1.48,.82,1.47,0xb4c3cd,F(s).a)
    }
   }
   // Main deck, exterior walkway, stiffeners and longitudinal edge lighting.
   for(let i=-75;i<75;i++){
    const s=i*5,t=s+5
    const dx=road.aux(s+bridge,d),dz=road.aux(t+bridge,d)
    const q=(x,y)=>at(s,(x+(x>11?dx:0))*d,y),r=(x,y)=>at(t,(x+(x>11?dz:0))*d,y)
    b.face(q(0,-.19),r(0,-.19),r(19.6,-.19),q(19.6,-.19),0x868d91)
    b.face(q(19.65,-.1),r(19.65,-.1),r(18.25,-2.79),q(18.25,-2.79),ice)
    b.face(q(0,-2.81),r(0,-2.81),r(18.25,-2.81),q(18.25,-2.81),steel)
    b.face(q(12.02,.17),r(12.02,.17),r(14.3,.17),q(14.3,.17),0x9a9891)
    for(const x of [12.32,14.22]){
     bars.beam(q(x,.1),q(x,1.42),.075,.113,rail)
     bars.beam(q(x,1.43),r(x,1.43),.095,.098,rail,0)
     detail.beam(q(x,.96),r(x,.96),.06,.045,rail,0)
    }
    lamp.beam(q(19.54,-.74),r(19.54,-.74),.125,.16,0xffdac4,0)
    if(i%3===0)detail.beam(q(0,-2.93),q(18.55,-2.93),.83,.46,steel)
   }
   for(let side of [-1,1]){
    let s=side*274.5
    const anchor=at(s,d*26.4,-F(s).y+3.4)
    b.box(vup(anchor,-2.4),19,7.8,18.5,0x8895a3,F(s).a)
    b.box(vup(anchor,.52),9.6,4.4,11,ice,F(s).a)
    b.beam(anchor,at(side*313,d*16,-1.29),5.71,5.1,bone)
    b.beam(anchor,at(side*272,d*15,-1),4.57,4.4,ice)
    b.beam(at(side*279,d*25,9-F(s).y),at(side*358,d*(16+road.aux(bridge+side*358,d)),-1.5),4.61,4.63,bone)
    b.beam(at(side*359,d*(16+road.aux(bridge+side*359,d)),-1.55),at(side*359,d*(16+road.aux(bridge+side*359,d)),.2-F(side*359).y),4.3,5.65,0xbbc0be)
    let tower=at(side*365,d*(16.8+road.aux(bridge+side*365,d)),-F(side*365).y)
    let a=F(side*365).a,h=F(side*365).y+12.1
    b.box(vup(tower,h*.5),6.72,h,6.25,0xcdc6b5,a)
    b.box(vup(tower,h+.36),6.92,.78,6.48,0xe5e4d9,a)
    for(let j of [-1,1]){
     const u=vertex(...tower,a)
     g.box(u(0,h*.5,j*3.14),2.25,h-.8,.095,0x455969,a)
     bars.box(u(j*3.39,h*.5,0),.19,h,1.32,0x8a938c,a)
     lamp.box(u(j*2.938,h*.5,j*3.193),.13,h-.62,.11,0xffebc8,a)
    }
   }
  }
  for(let i=-13;i<=13;i++){
   let t=i*13.5,width=abs(i)===13?4.1:2.1,h=abs(i)===13?4.3:2.94+1.164*(i/13)**2
   const a=p(t,-1,0,.6),z=p(t,1,0,.6)
   rib.beam(a,z,width,h,bone)
   if(i%2===0)lamp.beam(vup(a,-h/2-.092),vup(z,-h/2-.092),.22,.18,0xffd1a6,0)
   for(let d of [-1,1])detail.beam(p(t,d,-1.5,-1.67),p(t,d,-4.43,-.41),width*.94,.54,ice)
  }
  const center=F(0)
  const top=vertex(center.x,0,center.z,center.a)
  b.box(top(0,107.45,0),16.83,.55,12.76,bone,center.a)
  bars.box(top(0,107.75,0),16.49,.14,12.61,0x849098,center.a)
  for(let d of [-1,1]){
   for(let x of [-5.71,5.71]){
    b.box(top(x,106.65,d*4.74),1.55,1.43,1.69,0xa7b0b8,center.a)
    detail.beam(top(x,106.15,d*3.93),top(x*.55,107.27,d*3.93),.27,.32,rail)
   }
   b.box(top(d*5.71,106.78,0),.69,1.16,12.52,steel,center.a)
   b.box(top(0,107.03,d*4.95),14.61,.38,.74,0xa6b6be,center.a)
   for(let z of [0,1]){
    let n=z?9:12
    const t=(u,h)=>z?top(d*8.33,h,u*6.27):top(u*8.31,h,d*6.29)
    for(let j=0;j<=n;j++)detail.beam(t(j*2/n-1,107.74),t(j*2/n-1,109.16),.087,.073,rail)
    for(let y of [108.16,108.6,109.16])detail.beam(t(-1,y),t(1,y),.088,.086,0x889598)
    lamp.beam(t(-1,107.77),t(1,107.77),.15,.16,0xffd5ac)
   }
  }
  b.add(root,m.solid,{cast:true,receive:true});rib.add(root,m.flat,{cast:true,receive:true})
  bars.add(root,m.steel,{cast:true});detail.add(root,m.flat,{layer:detailsLayer})
  g.add(root,m.steel);lamp.add(root,m.light)
  scene.add(root)
  this.navigation=new Navigation(root,m)
 }
 move(s,time){
  this.root.visible=abs(bridge-s)<5500
  if(this.root.visible)this.navigation.move(time,abs(bridge-s)<1880)
 }
}
