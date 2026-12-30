import * as T from 'three'
import {rng,TAU,step,sin,cos,min,max,abs,clamp,mix} from './math.js'
import {on} from './road.js'
import {localLayer} from './materials.js'

const obj=new T.Object3D(),dir=new T.Vector3(),color=new T.Color(),longAxis=new T.Vector3(0,0,1)
function make(scene,geometry,material,count,order){
 const m=new T.InstancedMesh(geometry,material,count)
 m.count=0;m.layers.set(localLayer);m.renderOrder=order;m.frustumCulled=false
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(m)
 return m
}
function place(mesh,shade,gain){
 if(mesh.count>=mesh.instanceMatrix.count)return
 obj.updateMatrix()
 mesh.setMatrixAt(mesh.count,obj.matrix)
 mesh.setColorAt(mesh.count++,color.set(shade).multiplyScalar(gain))
}
const chips=[0x17212a,0x26292c,0x99b7c6,0xb2d4ea,0x51535c,0x802124,0x353639,0x1c1d22]
// Film sparks at a short simulated shutter angle. The contact point and
// clock are stored in the replay, so rewinding reproduces the same flight.
export class Fragments{
 constructor(scene,m){
  this.hot=make(scene,new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}),380,6)
  this.chips=make(scene,new T.IcosahedronGeometry(.58,0),new T.MeshStandardMaterial({metalness:.54,roughness:.29}),175,1)
  this.flash=make(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:m.glow,blending:T.AdditiveBlending,transparent:true,depthWrite:false}),70,7)
  this.sets=[this.hot,this.chips,this.flash]
 }
 draw(g,cam,fx,low){
  for(let m of this.sets)m.count=0
  const time=g.elapsed
  const p=g.p,events=g.contacts
  if(events)for(let z=events.length-1;z>=0;z--){
   const hit=events[z],age=time-hit.at
   if(age<0)continue
   if(age>2.2)break
   if(abs(p.s-hit.s)>78)continue
   const power=hit.power,R=rng(hit.seed),rail=hit.kind==='rail',sideHit=rail||hit.kind==='side'
   if(power<.12||hit.drag&&age>.53)continue
   const side=hit.side,along=hit.along*p.l*.5,f=g.road.frame(hit.s+hit.dir*along,hit.dir,hit.x+side*p.w*.483)
   const k=step(.07,.9,power),spray=rail?1.47:1
   const vis=low?.62:1
   const speed=hit.v
   const glow=step(hit.drag?.074:.137,0,age)*power
   if(glow>.008){
    obj.position.set(...on(f,0,.44,0));obj.quaternion.copy(cam.quaternion)
    obj.scale.set(1.85*glow+.18,.92*glow+.13,1)
    place(this.flash,0xffc67b,(hit.drag?.62:2.6)*glow)
    fx.halo.point(f,0,.47,0,0xff8026,glow*1.86,.27)
   }
   if(age<.85){
    const count=(hit.drag?18:(17+83*k)*spray)*vis*(1-p.wet*.255)
    for(let j=0;j<count;j++){
     const start=R()*(hit.drag?.037:.137),t=age-start
     const life=(.112+R()*.37)*(.55+.58*k)
     const dx=(R()-.5)*(rail?5.5:16)*(k+.32)-(rail?side*2.64:0)
     const dy=(R()-.19)*(2.3+4.86*k)
     const dz=(hit.drag?.42+R()*.4:.42+R()*.61)*speed-(rail?8.5:5)*R()
     const width=.005+R()*.018,hot=R(),height=.25+R()*.46
     if(t<0||t>life)continue
     let x=dx*t,y=height+dy*t-6.78*t*t,z=dz*t+.76*speed*start
     if(y<.025)y=.03+abs(y)*.172
     const gain=step(life,.05,t)*(.56+hot*.64)*(.66+k*.54)
     obj.position.set(...on(f,x,y,z))
     dir.set(f.c*dx+(dz-.45*speed)*f.h,dy-13.56*t,f.h*dx-(dz-.45*speed)*f.c)
     const len=dir.length()
     obj.quaternion.setFromUnitVectors(longAxis,dir.normalize())
     obj.scale.set(width,width*1.12,.026+len*(.0045+hot*.0094))
     place(this.hot,hot<.35?0xff6c1b:hot<.84?0xffac33:0xffefb2,gain*(6+hot*8))
     if(hot>.71){
      obj.quaternion.copy(cam.quaternion);obj.scale.setScalar(.102+width*3)
      place(this.flash,0xff9009,gain*.385)
     }
    }
   }
   if(hit.drag)continue
   const num=(rail?5:13+42*k)*vis
   for(let j=0;j<num;j++){
    const start=R()*.136,t=age-start
    const dx=(R()-.5)*(.8+k)*7-(rail?side*1.66:0)
    const dz=speed*mix(.33,.953,R())+(R()-.58)*13
    const dy=R()*5.1*(.55+k)-.63,height=.28+R()*.48
    const life=.865+R()*1.33,sz=(.025+R()*.107)*(.42+.64*k)
    const a=R()*TAU,b=R()*TAU,c=R()*TAU,spin=8+R()*19
    const shade=chips[j%chips.length]
    if(t<0||t>life)continue
    const bounce=(dy+Math.sqrt(dy*dy+19.62*height))/9.81
    let y=height+dy*t-4.905*t*t
    let r=t
    if(t>bounce){
     const u=t-bounce
     const v=(9.81*bounce-dy)*.375
     y=u*(v-4.905*u)
     r=bounce+.22*(1-Math.exp(-u*2.81))
     if(y<0)y=.018*abs(sin(t*21))
    }
    const scale=sz*step(life,life-.216,t)
    obj.position.set(...on(f,dx*r,max(.014,y),dz*r+start*speed*.92))
    obj.rotation.set(a+spin*r,b+spin*.73*r,c+spin*1.34*r)
    obj.scale.set(scale,scale*(j%4?.25:.86),scale*1.82)
    place(this.chips,shade,1.2)
   }
   if(age<1.26&&power>.21){
    const wet=p.wet
    for(let j=0;j<12*vis;j++){
     let t=age-R()*.096
     if(t<0)continue
     let w=(.69+R()*.93)*(1+t*1.68)*(.68+k*.64)
     let dx=(R()-.5)*(.76+2.78*t)-side*.68*t
     let pt=on(f,dx,.24+R()*.42+t*(.68+R()*.71),speed*t*(.07+R()*.71))
     let opacity=(.071+power*.1)*step(1.24,.09,t)*step(0,.085,t)*(.96-.45*wet)
     fx.tyres.sprite(...pt,w*1.32,w,R()*TAU,opacity,.37+.096*wet,.366+.097*wet,.347+.15*wet)
    }
   }
  }
  for(let m of this.sets){m.visible=m.count>0;if(m.count)m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true}
 }
}

