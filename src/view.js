import * as T from 'three'
import {abs,sin,cos,PI,max,min,round,floor,clamp,step,mix,approach,wrap,sign,rng,hypot,D2R} from './math.js'
import {getRoad,on,bridge,roof} from './road.js'
import {Materials,Lighting,textures,distantLayer,landmarkLayer,cityLayer,avenueLayer,localLayer,driverLayer,detailsLayer,groundLayer} from './materials.js'
import {metaData,loadCar,loadFleet,CarModel,Fleet,frontTraffic,rearTraffic} from './vehicles.js'
import {cityData,City} from './city.js'
import {Viaduct} from './viaduct.js'
import {Lupu} from './bridge.js'
import {Session} from './session.js'
import {cars,weatherList} from './cars.js'
import {Rain} from './weather.js'
import {Lens} from './lens.js'
import {Cabin,cockpitLayer} from './cabin.js'
import {releaseBootFiles,DetailStream} from './resources.js'
import {PaintProbe} from './paint.js'

const V=T.Vector3,v=new V(),w=new V(),up=new V(0,1,0),origin=new V(),target=new V(),direction=new V(),plane=new T.Plane(),clip=new T.Vector4(),q=new T.Vector4()
const profile=[
 {name:'自动',ratio:1,res:1536,shadows:true,view:935},
 {name:'流畅',ratio:.92,res:1110,shadows:false,view:680},
 {name:'均衡',ratio:1.25,res:1600,shadows:true,view:885},
 {name:'精细',ratio:1.75,res:2180,shadows:true,view:1120},
 {name:'极致',ratio:2,res:3100,shadows:true,view:1450}
]
export const levels=profile.map(v=>v.name)
export const cameras=['追尾视角','驾驶位','引擎盖','远景跟车']
export const coarse=()=>matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0&&innerWidth<1280
export const isSmall=()=>innerWidth<715||innerHeight<480
const look=(cam,p,t)=>{
 cam.position.set(...p);cam.up.copy(up)
 cam.lookAt(v.set(...t))
}
export class View{
 constructor(canvas,film){
  this.canvas=canvas;this.scene=new T.Scene()
  const r=this.r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false,stencil:false,preserveDrawingBuffer:false})
  r.info.autoReset=false
  r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.07
  r.shadowMap.type=T.PCFSoftShadowMap
  r.autoClear=true
  this.cam=new T.PerspectiveCamera(54,1,.095,10500)
  this.cam.layers.enableAll();this.cam.layers.disable(rearTraffic)
  this.refCam=new T.PerspectiveCamera()
  this.refCam.layers.enable(frontTraffic);this.refCam.layers.enable(localLayer);this.refCam.layers.enable(detailsLayer);this.refCam.layers.enable(driverLayer)
  this.refTarget=new T.WebGLRenderTarget(768,384,{type:T.UnsignedByteType,depthBuffer:true})
  this.refTarget.texture.colorSpace=T.SRGBColorSpace;this.refTarget.texture.generateMipmaps=true;this.refTarget.texture.minFilter=T.LinearMipmapLinearFilter
  if(__QA__)this.pick=(x,y)=>{
   const cast=new T.Raycaster()
   cast.layers.enableAll()
   cast.setFromCamera(new T.Vector2(x/this.w*2-1,1-y/this.h*2),this.cam)
   return cast.intersectObjects(this.scene.children,true).filter(v=>v.object.parent.visible&&v.object.visible).slice(0,6).map(q=>({obj:q.object.name||q.object.parent.name||Object.keys(this.mat).find(k=>this.mat[k]===q.object.material)||q.object.material?.type,xyz:q.point.toArray().map(t=>Number(t.toFixed(1)))}))
  }
  this.mirrorCam=new T.PerspectiveCamera(28,3.91,.38,1980)
  this.mirrorCam.layers.enable(avenueLayer);this.mirrorCam.layers.enable(cityLayer);this.mirrorCam.layers.enable(landmarkLayer);this.mirrorCam.layers.enable(rearTraffic);this.mirrorCam.layers.enable(localLayer);this.mirrorCam.layers.enable(groundLayer);this.mirrorCam.layers.enable(detailsLayer)
  this.mirrorTarget=new T.WebGLRenderTarget(448,116)
  this.mirrorTarget.texture.colorSpace=T.SRGBColorSpace
  this.mirrorScene=new T.Scene()
  this.mirrorScreen=new T.OrthographicCamera(-1,1,1,-1,0,2);this.mirrorScreen.position.z=1
  const display=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:this.mirrorTarget.texture,toneMapped:false,side:T.DoubleSide}))
  display.scale.x=-1;this.mirrorScene.add(display)
  this.lens=new Lens(r)
  this.rain=new Rain(film,this.scene)
  this.motion=0;this.frame=0;this.time=0;this.deg=.243;this.radius=6.75;this.raise=.118;this.rear=false
  this.quality=2;this.fps=60;this.auto=1;this.smooth=0;this.rotate=0;this.carChange=0
  this.photo=false;this.look=0;this.lastMenu=false;this.cd=0
  addEventListener('resize',()=>this.resize())
  this.resize()
 }
 async init(opt,progress){
  const loading=(promise,n)=>promise.then(x=>{progress(n);return x})
  this.compact=coarse()&&opt.quality<3||opt.quality===1
  let [road,tex,data,meta,models,hero]=await Promise.all([
   loading(getRoad(),.11),loading(textures(this.compact),.17),loading(cityData(),.14),
   loading(metaData(),.06),loading(loadFleet(),.10),loading(loadCar(opt.car),.14)])
  releaseBootFiles()
  this.meta=meta;this.road=road
  this.mat=new Materials(tex);this.mat.compact=this.compact
  this.lighting=new Lighting(this.scene,this.mat)
  this.probe=new PaintProbe(this.r,this.mat)
  this.viaduct=new Viaduct(this.scene,road,this.mat)
  this.bridge=new Lupu(this.scene,road,this.mat)
  this.city=new City(this.scene,road,data,this.mat)
  this.fleet=new Fleet(this.scene,models,meta,this.mat)
  this.fleet.probe=this.probe
  this.showroom=new Session(this.road,{...opt,stage:1,dir:1,traffic:1,police:false,time:4,mode:0,rivals:0})
  this.showroom.p.s=8851
  this.showroom.p.dir=-1
  this.showroom.p.x=5.25
  this.showroom.traffic.list=[]
  progress(.10)
  this.setQuality(opt.quality)
  this.opt=opt;this.lighting.set(opt)
  await this.choose(opt.car,opt.paint)
  this.viaduct.move(8851,true)
  this.city.move(8851,true,this.quality===1,0)
  progress(.1)
  this.ready=true
  this.details=new DetailStream(this.mat)
  requestAnimationFrame(()=>this.details.enable(!this.compact))
 }
 async choose(idx,paint=0){
  let id=++this.carChange
  let color=cars[idx].paint[paint]||cars[idx].paint[0]
  if(this.car&&this.car.i===idx){this.car.paint(color);return}
  const model=await loadCar(idx)
  if(id!==this.carChange)return
  if(this.interior){this.interior.dispose();this.interior=null}
  if(this.car)this.car.dispose()
  this.car=new CarModel(model,idx,this.meta,{color,plateNumber:idx})
  this.probe.apply(this.car)
  this.scene.add(this.car.pivot)
  if(this.showroom)Object.assign(this.showroom.p,{w:cars[idx].w,l:cars[idx].l,c:cars[idx]})
 }
 setQuality(index){
  this.index=index
  this.compact=coarse()&&index<3||index===1
  this.details?.enable(!this.compact)
  if(this.mat)this.mat.compact=this.compact
  const actual=index||(coarse()?2:3)
  this.quality=actual;this.auto=1;this.cd=3.5
  this.r.shadowMap.enabled=profile[actual].shadows
  if(this.city)this.city.lightweight=actual<=2
  this.mirrorTarget.setSize(actual>3?872:actual>2?665:448,actual>3?223:actual>2?170:115)
  this.mirrorCam.far=actual<=2?713:1730;this.mirrorCam.updateProjectionMatrix()
  if(actual<=2){this.mirrorCam.layers.disable(detailsLayer);this.mirrorCam.layers.disable(landmarkLayer)}
  else{this.mirrorCam.layers.enable(detailsLayer);this.mirrorCam.layers.enable(landmarkLayer)}
  if(this.lighting){
   let shadow=this.lighting.key.shadow
   let size=[1024,512,1024,2048,3072][actual]
   if(shadow.mapSize.x!==size){
    shadow.map?.dispose();shadow.map=null;shadow.mapSize.set(size,size)
   }
   this.lighting.key.castShadow=actual>=2
   this.scene.traverse(o=>{
    if(o.material&&!Array.isArray(o.material))o.material.needsUpdate=true
   })
  }
  if(this.viaduct)this.viaduct.drawDist=profile[actual].view
  this.resize()
 }
 resize(){
  const w=max(1,innerWidth),h=max(1,innerHeight)
  const p=profile[this.quality],ratio=min(devicePixelRatio||1,p.ratio,p.res/max(w,h))*this.auto
  this.r.setPixelRatio(max(.53,ratio));this.r.setSize(w,h,false)
  this.w=w;this.h=h;this.aspect=w/h;this.cam.aspect=w/h
  this.cam.updateProjectionMatrix()
  const res=this.quality===4?1100:this.quality>=3?800:506
  this.refTarget.setSize(round(res*min(1,this.aspect)),round(res*min(1,1/this.aspect)))
  this.lens.resize(this.r,this.quality)
  this.rain.resize(w,h)
 }
 configure(opt){
  this.opt=opt;this.lighting.set(opt)
  if(this.index!==opt.quality)this.setQuality(opt.quality)
 }
 setPlay(game){
  this.game=game;this.fleet.clear();this.configure(game.config)
  this.photo=false;this.look=0;this.rear=false
  this.motion=0;this.smooth=0
  this.viaduct.move(game.start,true)
  this.city.move(game.start,true,this.quality===1,this.time)
 }
 resetOrbit(){
  this.deg=.243;this.radius=6.75;this.raise=.118
 }
 showroomView(f,opt,t){
  let cam=this.cam,portrait=this.aspect<.88
  const spec=cars[this.car.i],l=spec.l
  let a=this.deg+sin(t*.147)*.046
  let rad=this.radius*l/4.52
  let x=sin(a)*rad,forward=cos(a)*rad
  let height=.344+spec.h*.27
  const pos=on(f,x,height+this.raise*rad,forward)
  let tilt=height+.07
  let center=on(f,.02,tilt,.09)
  let fov=portrait?2*Math.atan(2.39/rad/this.aspect)*180/PI:clamp(61/this.aspect,26,51)
  cam.fov=fov;cam.clearViewOffset()
  const offsetX=portrait?0:this.w*.15,offsetY=portrait?-this.h*.105:this.h*.054
  cam.setViewOffset(this.w,this.h,-offsetX,-offsetY,this.w,this.h)
  look(cam,pos,center)
  cam.updateProjectionMatrix()
 }
 driverView(game,f,opt,t,dt){
  const p=game.p,cam=this.cam,speed=clamp(p.v/69),view=opt.view
  const ratio=clamp(this.aspect,.38,2.55),portrait=ratio<1
  const tilt=p.vibration*opt.shake
  cam.clearViewOffset()
  if(this.photo){
   cam.fov=portrait?64:47
   const h=1.05+this.raise*this.radius
   const pos=on(f,sin(this.deg)*this.radius,max(.29,h),cos(this.deg)*this.radius)
   look(cam,pos,on(f,0,p.c.h*.56,.07));cam.updateProjectionMatrix();return
  }
  if(this.rear){
   cam.fov=57;look(cam,on(f,.01,2.35,5.8),on(f,0,.87,-2.23))
   cam.updateProjectionMatrix();return
  }
  let pos,center
  const kick=tilt*.075*sin(t*61)+p.bump*opt.shake
  this.smooth=approach(this.smooth,(p.yaw+p.spin*.43)*.58,10,dt)
  this.motion=approach(this.motion,p.lateralAcc,6.8,dt)
  const pan=this.look
  if(view===0||view===3){
   const far=view===3
   const range=(far?10.85:7.37)+speed*1.1+(p.c.l-4.53)*.43+(portrait?1.1:0)
   let h=(far?4.62:2.38)+(p.c.h-1.21)*.57+speed*.305+kick
   let yaw=this.smooth
   pos=on(f,-sin(yaw)*range-this.motion*.031,h,-cos(yaw)*range)
   const ahead=far?10:8.6
   const next=this.road.frame(p.s+p.dir*ahead,p.dir,p.x)
   const to=on(f,sin(yaw)*ahead+this.motion*.064,1.15,cos(yaw)*ahead)
   center=[mix(to[0],next.x,.29*(1-abs(pan)/PI)),to[1]-(far?.89:.87),mix(to[2],next.z,.29*(1-abs(pan)/PI))]
   cam.fov=clamp(2*Math.atan(Math.tan(52*PI/360)*1.52/ratio)*180/PI,44,75)+speed*6.15
   if(portrait)cam.fov=69+speed*6.44
  }else{
   const a=p.yaw+p.spin,at=this.car.meta
   let [x,y,z]=view===1?at.eye:at.hood
   y+=view===1?.046:.15
   pos=on(f,x*cos(a)-z*sin(a),y+kick*.64-p.pitch*z-p.roll*x,-z*cos(a)-x*sin(a))
   const ahead=18,slope=f.slope
   center=[pos[0]+sin(f.a+a)*ahead,pos[1]+(slope-(view===1?.086:.056)+clamp(p.pitch,-.08,.09)*.36)*ahead,pos[2]-cos(f.a+a)*ahead]
   cam.fov=portrait?76:view===1?clamp(86/ratio+11.3,51,76)+speed*4.5:52+speed*5.24
  }
  cam.position.set(...pos);cam.up.copy(up);cam.lookAt(target.set(...center))
  const recoil=(p.kick||0)*opt.shake
  if(recoil>.008){
   const hit=p.lastHit,phase=(game.elapsed-hit.at)*53
   cam.rotateY(-recoil*(.075*hit.side+.026*sin(phase*.65)))
   cam.rotateX(recoil*(.039*hit.along+.067*cos(phase*.52)))
   cam.rotateZ(recoil*(.073*hit.side+.033*sin(phase)))
   cam.fov+=recoil*(view===1?4.22:6.85)
   cam.position.addScaledVector(direction.set(f.h*hit.along+f.c*hit.side,.22,-f.c*hit.along+f.h*hit.side),recoil*(view===1?.075:.63))
  }
  cam.rotateOnWorldAxis(up,-pan*(view===1?.64:1))
  cam.rotateZ(this.motion*(view===1?.0018:.00077)*opt.shake+tilt*.004*sin(t*42))
  if(portrait)cam.rotateX(-.075)
  cam.updateProjectionMatrix()
 }
 reflection(f){
  const r=this.r,cam=this.cam,c=this.refCam,u=this.mat.u
  const lake=!!u.uLake.value
  // Planar asphalt reflections need the near lamps, vehicles and structure.
  // The river pass can see the whole skyline and both embankments.
  for(const [l,show] of [[distantLayer,lake||this.quality===4],[landmarkLayer,lake||this.quality>=3],[cityLayer,lake||this.quality>=3],[avenueLayer,lake||this.quality>=2],[detailsLayer,lake||this.quality>=3]]){
   if(show)c.layers.enable(l);else c.layers.disable(l)
  }
  const n=v.set(-f.slope*f.h,1,f.slope*f.c).normalize()
  origin.set(f.x,f.y+.009,f.z)
  direction.copy(cam.position).sub(origin).reflect(n).add(origin)
  target.set(0,0,-1).applyQuaternion(cam.quaternion).add(cam.position).sub(origin).reflect(n).add(origin)
  c.position.copy(direction)
  c.up.set(0,1,0).applyQuaternion(cam.quaternion).reflect(n)
  c.lookAt(target);c.updateMatrixWorld()
  c.projectionMatrix.copy(cam.projectionMatrix)
  u.uReflectPV.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)
  plane.setFromNormalAndCoplanarPoint(n,origin).applyMatrix4(c.matrixWorldInverse)
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
  const m=c.projectionMatrix.elements
  q.set((sign(clip.x)+m[8])/m[0],(sign(clip.y)+m[9])/m[5],-1,(1+m[10])/m[14])
  clip.multiplyScalar(2/clip.dot(q))
  m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1-.0006;m[14]=clip.w
  c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
  const shadow=r.shadowMap.autoUpdate
  r.shadowMap.autoUpdate=false
  r.setRenderTarget(this.refTarget);r.render(this.scene,c);r.setRenderTarget(null)
  r.shadowMap.autoUpdate=shadow
  u.uMirror.value=this.refTarget.texture;u.uReflect.value=1
 }
 mirror(f,rect){
  const r=this.r,c=this.mirrorCam,u=this.mat.u
  const old=u.uReflect.value
  u.uReflect.value=0
  if(this.frame%2===0||this.quality>3||!this.mirrorFrame||this.frame-this.mirrorFrame>1){
   this.mirrorFrame=this.frame
   look(c,on(f,0,1.69,-.15),on(f,0,1.22,-29))
   r.shadowMap.autoUpdate=false;r.setRenderTarget(this.mirrorTarget);r.render(this.scene,c)
   r.setRenderTarget(null);r.shadowMap.autoUpdate=true
  }
  if(!rect){u.uReflect.value=old;return}
  let {x,y,width,height}=rect
  const box=[x,this.h-y-height,width,height]
  r.setViewport(...box);r.setScissor(...box);r.setScissorTest(true)
  r.render(this.mirrorScene,this.mirrorScreen)
  r.setScissorTest(false);r.setViewport(0,0,this.w,this.h)
  u.uReflect.value=old
 }
 draw(game,dt,{menu=false,opt=this.opt,mirror=null,replay=false}={}){
  if(!this.ready)return
  this.r.info.reset();this.frame++;this.time+=dt
  let t=menu?this.time:game.elapsed,show=menu?this.showroom:game
  let p=show.p
  const pf=this.road.frame(p.s,p.dir,p.x),low=this.quality===1
  this.lighting.move(p,pf,t,this.sights)
  const sight=this.sights,s=sight?sight.place.s:p.s
  this.lens.sights=!!sight
  this.city.move(s,false,low,t+(sight?.place.id==='metro'?25.4:0),sight?.focus);this.viaduct.move(s);this.bridge.move(s,t)
  const cabin=!sight&&!menu&&opt.view===1&&!this.rear&&!this.photo
  this.car.show(pf,p,this.lighting.lamp,t,cabin)
  if(cabin){
   if(!this.interior)this.interior=new Cabin(this.car,this.mat,this.mirrorTarget.texture)
   this.cam.layers.disable(driverLayer);this.cam.layers.enable(cockpitLayer)
   this.interior.update(show,t,opt.mirror)
  }else{this.cam.layers.enable(driverLayer);this.cam.layers.disable(cockpitLayer)}
  if(!sight)this.cam.near=cabin?.068:this.photo?.107:.29
  if(sight)sight.position(this.cam,this.road)
  else if(menu)this.showroomView(pf,opt,t)
  else this.driverView(show,pf,opt,t,dt)
  let ghost=menu||replay||!game.replay.prev?null:game.replay.at(game.elapsed,game.replay.prev)
  this.fleet.show(show,this.road,this.cam,this.car,pf,t,this.lighting,this.viaduct.glows,low,menu,ghost,!!(mirror||cabin&&opt.mirror),this.city)
  this.rain.move(this.cam,p,dt,t,opt,menu,low,cabin)
  this.cam.updateMatrixWorld()
  if(!sight)this.probe.draw(this.r,this.scene,p,pf,opt,this.quality,menu,t)
  let ref=!sight&&this.mat.u.uWet.value>.05&&(!low||menu)
  const lake=!ref&&!low&&(abs(s-bridge)<1425||abs(s-15366)<470||abs(s-27130)<550||abs(s-5882)<470)&&(sight||this.photo||abs(this.look)>.35)
  this.mat.u.uLake.value=lake?1:0
  if(lake)this.reflection({x:0,y:-.08,z:0,c:1,h:0,slope:0})
  else if(ref)this.reflection(pf)
  else this.mat.u.uReflect.value=0
  if(cabin&&opt.mirror)this.mirror(pf,null)
  this.lens.draw(this.r,this.scene,this.cam,p,opt,this.mat,menu,this.photo,this.radius,cabin?this.interior.windshield:null)
  if(mirror&&!menu&&!this.photo&&!this.rear&&!cabin)this.mirror(pf,mirror)
  this.lastMenu=menu
  this.calls=this.r.info.render.calls;this.tri=this.r.info.render.triangles
 }
 adaptive(seconds,menu){
  if(seconds<=0||seconds>.5)return
  this.fps=approach(this.fps,1/seconds,1.51,seconds)
  if(this.index!==0||menu)return
  this.cd-=seconds
  if(this.cd>0)return
  this.cd=3.6
  if(this.fps<28){
   if(this.auto>.82){this.auto-=.16;this.resize()}
   else if(this.quality>1){this.setQuality(this.quality-1);this.index=0}
  }else if(this.fps>55&&this.auto<.97){this.auto=min(1,this.auto+.08);this.resize()}
 }
}
