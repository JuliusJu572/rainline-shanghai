import * as T from 'three'
import {readJSON,packedModel} from './resources.js'
import {Bodywork} from './bodywork.js'
import {Fragments} from './debris.js'
import {SpecularLights,TyreFx} from './roadfx.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {cars as playable} from './cars.js'
import {cityMeta,extraCars,commuter} from './commuters.js'
const cars=[...playable,...extraCars]
import {Batch,tint,canvasTexture,vertex,vup} from './geometry.js'
import {localLayer,groundLayer,detailsLayer,driverLayer} from './materials.js'
import {abs,min,max,round,rng,cos,sin,PI,TAU,clamp,step,atan2,mix,floor,hypot} from './math.js'
import {on,pose} from './road.js'

const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const cache=new Map()
function model(src){
 let k='./models/'+src+'.glb'
 if(!cache.has(k)){
  const load=src.includes('/')||window.rainStart?.[src]?packedModel(loader,src):loader.loadAsync(k)
  cache.set(k,load.then(g=>g.scene).catch(e=>{cache.delete(k);throw e}))
 }
 return cache.get(k)
}
export const metaData=()=>readJSON('models/cars.json','traffic').then(data=>({...data,...cityMeta}))
export function loadCar(index,small=false){return index>=5?Promise.resolve(commuter(index-5)):model(cars[index].id+(small?'-lod':''))}
export function loadFleet(){return Promise.all(['traffic/','city/'].flatMap((prefix,k)=>cars.map((c,i)=>i>=5?commuter(i-5,k+1):model(prefix+c.id))))}
const frustum=new T.Frustum(),proj=new T.Matrix4(),hull=new T.Sphere(new T.Vector3(),3.6)
export const frontTraffic=7,rearTraffic=8
function panel(text,width,height,green=false,bg,fg){
 return canvasTexture(512,152,(ctx,w,h)=>{
  if(green){
   let g=ctx.createLinearGradient(0,0,0,h)
   g.addColorStop(0,'#f9fffe');g.addColorStop(1,'#4fd883');ctx.fillStyle=g
  }else ctx.fillStyle=bg||'#15448b'
  ctx.fillRect(0,0,w,h)
  ctx.strokeStyle=fg||'#e4efff';ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(9,7,w-18,h-14,10);ctx.stroke()
  ctx.fillStyle=fg||(green?'#14272c':'#eff7ff')
  ctx.font='700 111px "Arial Narrow",Arial,"PingFang SC",sans-serif'
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(text,w/2,h*.53,w-44)
  for(let x of [31,481])for(let y of [17,135]){
   ctx.fillStyle='rgba(20,30,40,.65)';ctx.beginPath();ctx.arc(x,y,5,0,TAU);ctx.fill()
  }
 })
}
const plates=new Map()
const mounts={
 ferrari458:[.414,-2.276,.039,.441],tesla3:[.523,-2.351,.01,.48],x5:[.532,-2.478,.014,.486],
 mini:[.422,-1.842,.008,.441],peugeot2008:[.518,-2.161,.008,.453],tour:[.524,-2.669,0,.454],saloon:[.45,-2.399,0,.46]
}
function plate(texture,p,w,h,angle,rot=0){
 let mesh=new T.Mesh(new T.PlaneGeometry(w,h,13,5),new T.MeshLambertMaterial({map:texture,emissiveMap:texture,emissive:0x565656}))
 mesh.position.set(...p);mesh.rotation.set(angle,rot,0,'YXZ');return mesh
}
function mountPlate(root,id,meta,number,police,small){
 const green=id==='tesla3'||id==='saloon'&&number%2===0, [frontY,frontZ,rx,width]=mounts[id]
 const n=(number*113+817)%7891,tag=String.fromCharCode(65+(n%7))+'·'+(green?'D':'')+(n%2?'L':'K')+String(n+1000)
 const txt=police?'沪·警 021':small?'沪'+tag:green?'沪 A·RL2026':'沪 A·RL0'+String(number+1).padStart(2,'0')
 if(!plates.has(txt))plates.set(txt,panel(txt,0,0,green,police?'#f3f6fd':null,police?'#111e3b':null))
 const backWidth=id==='x5'?.495:green?.469:.441
 const tex=plates.get(txt)
 const rear=plate(tex,meta.plate,backWidth,id==='x5'?.131:.141,meta.plateRX)
 const front=plate(tex,[0,frontY,frontZ],width,.141,rx,PI)
 front.userData.licence=rear.userData.licence=true
 root.add(rear,front)
 if(!small){
  for(const [item,w] of [[rear,backWidth],[front,width]]){
   const base=new T.Mesh(new T.BoxGeometry(w+.016,.15,.022,13,5,1),new T.MeshStandardMaterial({roughness:.33,color:0x192029,metalness:.63}))
   base.userData.licence=true;base.position.copy(item.position);base.rotation.copy(item.rotation);base.translateZ(-.012)
   root.add(base)
  }
 }
}
let taxiMap,doorLabel
function taxiKit(root,h=1.504,z=.064){
 const roof=new Batch(),c=0xecf7f4
 let loop=(y,w,d)=>[[-w,y,z+d],[w,y,z+d],[w,y,z-d],[-w,y,z-d]]
 const a=loop(h,.324,.12),b=loop(h+.041,.33,.123),g=loop(h+.201,.253,.076)
 for(let i=0;i<4;i++){
  let j=(i+1)%4
  roof.face(a[i],a[j],b[j],b[i],0x182025)
  roof.face(b[i],b[j],g[j],g[i],i%2?0x149688:c)
 }
 roof.face(...g,c)
 roof.box([0,h+.215,z],.454,.025,.132,0x225451)
 roof.add(root,new T.MeshLambertMaterial({vertexColors:true}))
 if(!doorLabel)doorLabel=canvasTexture(768,277,(c,W,H)=>{
  c.fillStyle='#164651'
  c.font='700 112px Arial,"PingFang SC",sans-serif';c.textAlign='center'
  c.fillText('申城出租',W*.56,131)
  c.font='700 50px Arial';c.fillText('S H A N G H A I    •    T A X I',W*.56,202)
  c.lineWidth=14;c.strokeStyle='#164651'
  for(let i=0;i<3;i++){
   c.beginPath();c.moveTo(36+i*27,176);c.lineTo(84+i*27,76);c.stroke()
  }
 })
 for(const d of [-1,1]){
  const l=plate(doorLabel,[.932*d,.65,-.38],.787,.269,.002,d*PI*.5)
  l.material.alphaTest=.3;l.material.side=T.DoubleSide
  root.add(l)
 }
 if(!taxiMap)taxiMap=panel('出 租 · TAXI',0,0,false,'#edf4e8','#085944')
 for(const d of [-1,1]){
  const label=plate(taxiMap,[0,h+.119,z+d*.104],.518,.138,-.28,d===1?0:PI)
  label.material.emissive.set(0xbecbbd)
  root.add(label)
 }
}

const axis=new T.Vector3(0,.342,.94)
function rider(root,idx){
 const ferrari=idx===0
 if(!ferrari)return null
 const body=new Batch(),head=new Batch(),visor=new Batch(),arms=[]
 const p=vertex(-.346,1.016,.122)
 body.ellipsoid(p,.176,.263,.122,-.349,0x242931,12,12)
 body.ellipsoid(p,.213,.122,.126,-.225,0x22252b,16,10)
 body.pipe(p(0,-.284,0),p(0,-.092,0),.071,0x292a2c,10)
 head.ellipsoid(p,.132,.144,.151,.016,0x38404b,24,16)
 for(let k of [-1,1]){
  head.ellipsoid(vertex(-.346+k*.051,1.028,.121),.017,.146,.154,0,0xd0dbdc,14,14)
  body.pipe(p(k*.112,-.161,.018),p(k*.044,-.487,-.117),.025,0x9e282c,6)
 }
 visor.ellipsoid(p,.128,.059,.101,.025,0x182c3c,18,10)
 head.pipe(p(0,-.073,-.075),p(0,-.019,-.075),.098,0x151d27,18)
 const hGroup=new T.Group()
 root.add(hGroup)
 head.add(hGroup,new T.MeshStandardMaterial({vertexColors:true,metalness:.46,roughness:.23}),{cast:true})
 visor.add(hGroup,new T.MeshStandardMaterial({vertexColors:true,metalness:.8,roughness:.14}))
 body.add(root,new T.MeshLambertMaterial({vertexColors:true}),{cast:true})
 const mat=new T.MeshStandardMaterial({color:0x191d23,roughness:.77})
 for(let side of [-1,1]){
  const from=new T.Vector3(-.346+side*.176,.812,.051)
  const top=new T.Mesh(new T.CapsuleGeometry(.053,.155,4,8),mat)
  const fore=new T.Mesh(new T.CapsuleGeometry(.046,.143,4,8),mat)
  const glove=new T.Mesh(new T.SphereGeometry(.046,10,8),mat)
  root.add(top,fore,glove);arms.push({side,from,top,fore,glove})
 }
 const up=new T.Vector3(0,1,0),dx=new T.Vector3(),elbow=new T.Vector3(),hand=new T.Vector3(),base=new T.Vector3(-.346,.799,-.346)
 function segment(mesh,a,b){
  mesh.position.copy(a).lerp(b,.5)
  mesh.quaternion.setFromUnitVectors(up,dx.subVectors(b,a).normalize())
  mesh.scale.y=a.distanceTo(b)/.244
 }
 return (angle,cabin)=>{
  hGroup.visible=!cabin
  for(let {side,from,top,fore,glove} of arms){
   hand.set(.166*side,0,0).applyAxisAngle(axis,angle).add(base)
   elbow.copy(from).lerp(hand,.51);elbow.y-=.104;elbow.x+=side*.052;elbow.z+=.054
   glove.position.copy(hand);segment(top,from,elbow);segment(fore,elbow,hand)
  }
 }
}
function policeKit(root){
 let b=new Batch()
 b.box([0,1.798,.036],1.31,.112,.287,0x202832)
 b.box([0,1.849,.029],.281,.144,.245,0xcbd0d3)
 b.add(root,new T.MeshLambertMaterial({vertexColors:true}))
 const bars=[]
 for(let i of [-1,1]){
  let color=i>0?0x215dff:0xff2220
  let l=new T.Mesh(new T.BoxGeometry(.523,.13,.273),new T.MeshBasicMaterial({color}))
  l.position.set(.405*i,1.86,.031);root.add(l);bars.push(l)
  let p=plate(panel('警 察 · POLICE',0,0,false,'#132756','#f2f4fa'),[i*1.006,.902,.11],2.24,.356,0,i*PI*.5)
  root.add(p)
 }
 let p=plate(panel('POLICE',0,0,false,'#172b59','#f5f6ff'),[0,.706,2.427],1.08,.218,-.17)
 root.add(p)
 return bars
}
export class CarModel{
 constructor(object,i,meta,{small=false,police=false,taxi=false,ghost=false,color,plateNumber=0,traffic=false}={}){
  this.spec=cars[i];this.ghost=ghost;this.police=police;this.taxi=taxi;this.traffic=traffic;this.i=i;this.small=small
  this.meta=meta[this.spec.id];this.pivot=new T.Group();this.root=new T.Group()
  this.pivot.add(this.root);this.pivot.name=this.spec.id
  const body=this.body=object.clone(true)
  this.root.add(body)
  const materials=this.materials={}
  const wheels=this.wheels=[]
  const common=new Map()
  const ghostMat=ghost?new T.MeshBasicMaterial({color:0x7fdcec,transparent:true,opacity:.21,depthWrite:false}):null
  body.traverse(o=>{
   if(o.name.startsWith('wheel_')&&o.name.length===8)wheels.push(o)
   if(o.name==='steering_wheel'){this.wheel=o;this.wheelQ=o.quaternion.clone()}
   if(!o.isMesh)return
   o.castShadow=!ghost;o.receiveShadow=!ghost
   if(ghost){o.material=ghostMat;this.ghostMat=ghostMat;return}
   const m=o.material
   if(!common.has(m)){
    let next=m.clone()
    if(m.name==='paint'&&!small){
     const p=new T.MeshPhysicalMaterial()
     T.MeshStandardMaterial.prototype.copy.call(p,m)
     p.clearcoat=1;p.clearcoatRoughness=.125;p.roughness=.245;p.metalness=.41
     p.envMapIntensity=1.47
     next=p
    }
    if(m.name==='glass'){
     next.transparent=true;next.depthWrite=false
     next.roughness=.105;next.metalness=.31;next.opacity=i===0?.29:i>=5?.862:.68
     next.envMapIntensity=1.02
    }
    if(m.name==='metals'||m.name==='wheeltrim')next.envMapIntensity=1.5
    if(m.name==='paint'&&small){next.roughness=.211;next.metalness=.413;next.envMapIntensity=1.46}
    if(m.name==='plate')next.visible=false
    if(m.name==='tail')next.emissive.setRGB(1,.011,.006)
    if(m.name==='head')next.emissive.setRGB(.82,.9,1)
    common.set(m,next)
    materials[m.name]=next
   }
   o.material=common.get(m)
  })
  if(!ghost){
   this.paint(color??this.spec.paint[0])
   mountPlate(this.root,this.spec.id,this.meta,plateNumber,police,small)
   if(taxi)taxiKit(this.root,i===6?1.477:1.504)
   if(police){this.bars=policeKit(this.root);this.paint('#f2f3f8')}
   if(!small){this.rider=rider(this.root,i);this.bodywork=new Bodywork(this)}
  }
  this.pivot.traverse(o=>{if(o.isMesh)o.layers.set(small?localLayer:driverLayer)})
 }
 paint(color){
  let m=this.materials.paint
  if(m)m.color.set(color)
 }
 show(f,p,lamp,t,cabin=false){
  if(!this.bodywork&&p.damage&&!this.ghost)this.bodywork=new Bodywork(this)
  this.bodywork?.respond(p.damage)
  const yaw=-(f.a+(p.yaw||0)+(p.spin||0))
  const tilt=Math.atan(f.slope)
  this.pivot.visible=true;this.pivot.position.set(f.x,f.y+.011+(p.bump||0),f.z)
  this.pivot.rotation.set(tilt,yaw,0,'YXZ')
  const pitch=(p.pitch??(p.acc||0)*.005)*.54+(p.pushPitch||0)*.74,roll=(p.roll??(p.side||0)*.012)*.71+(p.pushRoll||0)*.84
  this.root.rotation.set(pitch,0,roll)
  const steer=p.steer??(p.yaw||0)*.55
  for(let wh of this.wheels){
   const front=wh.name.indexOf('_f')>=0
   wh.rotation.set(-(p.wheel||0),front?-steer:0,0,'YXZ')
   if(!wh.userData.start)wh.userData.start=wh.position.clone()
   const start=wh.userData.start
   wh.position.y=start.y+pitch*start.z-roll*start.x
  }
  const angle=-clamp(steer*9.52,-1.93,1.93)
  if(this.wheel)this.wheel.quaternion.copy(this.wheelQ).rotateTowards(this.wheelQ,0).premultiply(_q.setFromAxisAngle(axis,angle))
  if(this.rider)this.rider(angle,cabin)
  const m=this.materials
  if(m.tail)m.tail.emissiveIntensity=p.braking?2.18:.066+.48*lamp
  if(m.head)m.head.emissiveIntensity=.074+lamp*1.83
  if(m.glass)m.glass.visible=!cabin
  if(this.bars){
   this.bars[0].material.color.set(0xff140b).multiplyScalar(t% .32<.16?5:.35)
   this.bars[1].material.color.set(0x094bff).multiplyScalar(t% .32>.16?5:.35)
  }
  return this.pivot
 }
 dispose(){
  this.bodywork?.release()
  this.pivot.removeFromParent()
  this.ghostMat?.dispose()
  for(let m of Object.values(this.materials))m.dispose()
  this.root.traverse(o=>{
   if(o.isMesh&&!this.body.getObjectById(o.id)){o.geometry.dispose();o.material.dispose()}
  })
 }
}
const _q=new T.Quaternion()
function trafficMat(u){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.39,metalness:.31})
 m.onBeforeCompile=sh=>{
  sh.uniforms.uLamp=u.uLamp
  sh.vertexShader='attribute vec3 paintColor; attribute vec2 signals; varying vec3 vPaint; varying vec2 vMasks; varying vec2 vSignals;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vPaint=paintColor;vMasks=uv;vSignals=signals;
  `)
  sh.fragmentShader='uniform float uLamp; varying vec3 vPaint; varying vec2 vMasks; varying vec2 vSignals;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    if(vMasks.x>.9)diffuseColor.rgb*=vPaint;
    if(vSignals.y<.5&&vMasks.y>.9)totalEmissiveRadiance+=vec3(1.,.012,.005)*(.17+uLamp*.91+vSignals.x*3.7);
    if(vSignals.y<.5&&vMasks.y>.39&&vMasks.y<.62)totalEmissiveRadiance+=vec3(.83,.93,1.)*(.17+uLamp*2.72);
  `)
 }
 return m
}
const _mat=new T.Matrix4(),obj=new T.Object3D(),_col=new T.Color(),_v=new T.Vector3(),_eye=new T.Vector3(),_qm=new T.Quaternion()
function createInstanced(geo,mat,capacity,layer){
 const mesh=new T.InstancedMesh(geo,mat,capacity)
 mesh.count=0;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.layers.set(layer)
 return mesh
}
function commit(mesh){
 mesh.visible=mesh.count>0;mesh.instanceMatrix.needsUpdate=true
 if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
}
function occlusion(){
 return canvasTexture(128,256,(ctx,w,h)=>{
  ctx.filter='blur(7px)';ctx.fillStyle='rgba(0,0,0,.74)';ctx.beginPath();ctx.roundRect(19,23,90,210,27);ctx.fill()
  ctx.filter='blur(3px)';ctx.fillStyle='rgba(0,0,0,.88)';ctx.beginPath();ctx.roundRect(27,40,74,176,14);ctx.fill()
  for(let x of [22,106])for(let y of [56,200])ctx.fillRect(x-8,y-12,16,24)
 })
}
const plane=()=>new T.PlaneGeometry(1,1).rotateX(-PI/2)
export class GroundFx{
 constructor(scene,m){
  this.shadows=createInstanced(plane(),new T.MeshBasicMaterial({map:occlusion(),transparent:true,depthWrite:false,opacity:.88,polygonOffset:true,polygonOffsetFactor:-1}),220,groundLayer)
  this.shadows.renderOrder=2
  this.halo=new SpecularLights(scene,m)

  this.flares=createInstanced(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:m.glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}),767,localLayer)
  this.flares.renderOrder=5;scene.add(this.shadows,this.flares)
 }
 start(camera){
  this.camera=camera;this.shadows.count=0;this.halo.start(camera);this.flares.count=0
 }
 flare(x,y,z,w,h,hex,gain){
  let g=this.flares
  if(g.count>=765||gain<.008)return
  obj.position.set(x,y,z);obj.quaternion.copy(this.camera.quaternion);obj.scale.set(w,h,1);obj.updateMatrix()
  g.setMatrixAt(g.count,obj.matrix);g.setColorAt(g.count++,_col.set(hex).multiplyScalar(gain))
 }
 lamp(x,y,z,w,gain,hex=0xffce88){
  let cam=this.camera
  let dist=hypot(x-cam.position.x,y-cam.position.y,z-cam.position.z)
  if(dist<285)this.flare(x,y,z,w*(1+dist*.013),w*(1+dist*.013),hex,gain*step(285,125,dist))
 }
 ground(f,w,l,yaw=0){
  const mesh=this.shadows
  if(mesh.count>=219)return
  obj.position.set(f.x,f.y+.031,f.z);obj.rotation.set(Math.atan(f.slope),-f.a-yaw,0,'YXZ');obj.scale.set(w*1.43,1,l*1.23)
  obj.updateMatrix();mesh.setMatrixAt(mesh.count++,obj.matrix)
 }
 end(){
  commit(this.shadows);this.halo.end();commit(this.flares)
 }


}
const ids=[6,2,5,6,3,1,2,4]
export class Fleet{
 constructor(scene,models,meta,mat){
  Object.assign(this,{scene,mat,meta})
  this.groups=[];this.fx=new GroundFx(scene,mat);this.tyres=new TyreFx(scene,mat)
  let mt=trafficMat(mat.u),double=trafficMat(mat.u)
  double.side=T.DoubleSide
  for(let i=0;i<models.length+cars.length;i++){
   let geo
   ;(models[i]||models[i-cars.length]).traverse(o=>{if(o.isMesh)geo=i<models.length?o.geometry:o.geometry.clone()})
   const capacity=184
   geo.setAttribute('paintColor',new T.InstancedBufferAttribute(new Float32Array(3*capacity),3))
   geo.setAttribute('signals',new T.InstancedBufferAttribute(new Float32Array(2*capacity),2))
   const carGroup=createInstanced(geo,i%cars.length>=5?double:mt,capacity,i<models.length?frontTraffic:rearTraffic)
   carGroup.name='Fleet '+i
   carGroup.receiveShadow=i<cars.length
   carGroup.castShadow=i<cars.length
   scene.add(carGroup)
   this.groups.push(carGroup)
  }
  this.debris=new Fragments(scene,mat);this.fx.tyres=this.tyres
  this.details=new Map();this.near=Array.from({length:8},()=>[]);this.library=[];this.revision=0
 }
 clear(){
  this.tyres.clear();this.revision=(this.revision||0)+1
  for(let c of this.details.values())c?.dispose()
  this.details.clear()
  for(const pool of this.near)for(const car of pool){
   car.pivot.visible=false;car.key=-1
  }
 }
 ensure(key,i,color,police=false,ghost=false){
  if(this.details.has(key))return this.details.get(key)
  this.details.set(key,null)
  const gen=this.revision
  loadCar(i,true).then(object=>{
   if(this.revision!==gen||!this.details.has(key))return
   let car=new CarModel(object,i,this.meta,{small:true,police,ghost,color,plateNumber:31+(typeof key==='number'?key:1)})
   this.scene.add(car.pivot);this.details.set(key,car)
  }).catch(()=>{if(this.revision===gen)this.details.delete(key)})
 }
 neighbour(a,i,dist,low){
  const taxi=a.model===3
  const kind=taxi?7:i, pool=this.near[kind]
  const existing=pool.find(v=>v.key===a.id)
  const cut=low?16:36
  if(dist>cut&&(!existing||dist>cut+6))return
  if(!this.library[i]){
   this.library[i]={ready:false}
   loadCar(i,true).then(data=>{this.library[i]={ready:true,data}}).catch(()=>{})
  }
  if(!this.library[i].ready)return
  let c=existing||pool.find(e=>!e.pivot.visible)
  if(!c){
   if(pool.length>=(low?2:6))return
   c=new CarModel(this.library[i].data,i,this.meta,{small:true,color:a.paint,traffic:true,taxi,plateNumber:62+kind*7+pool.length})
   this.probe?.nearby(c)
   pool.push(c);this.scene.add(c.pivot)
  }
  if(c.key!==a.id){c.key=a.id;c.paint(a.paint)}
  return c
 }

 instanced(i,f,a,lod=0){
  let g=this.groups[i+cars.length*lod],n=g.count
  if(n>=183)return
  obj.position.set(f.x,f.y+.019,f.z);obj.rotation.set(Math.atan(f.slope),-f.a-(a.yaw||0),0,'YXZ')
  obj.scale.setScalar(1)
  obj.updateMatrix();g.setMatrixAt(n,obj.matrix)
  _col.set(a.paint)
  g.geometry.attributes.paintColor.setXYZ(n,_col.r,_col.g,_col.b)
  g.geometry.attributes.signals.setXY(n,a.braking?1:0,a.parked?1:0)
  g.count++
 }
 lights(i,f,a,dist,t,lamp,wet,hero=false){
  const fx=this.fx,c=cars[i],meta=this.meta[c.id]
  let delta=(this.camera.position.x-f.x)*f.h-(this.camera.position.z-f.z)*f.c
  let tail=delta<0,pos=tail?meta.tail:meta.head
  let fade=step(240,90,dist),power=tail?a.braking?1.12:lamp*.415+.014:lamp*.61+.018
  let gain=power*fade*(hero?.51:.77),col=tail?0xff2109:0xcfe2ff
  if(gain<.021&&a.type!=='police'&&!a.blink)return
  let size=(tail?.58:1.08)*(1+min(3,dist*.021))*(a.braking?1.33:1)
  for(let d of [-1,1]){
   const off=pos[0]*d
   const aim=f.a+(a.yaw||0)+(a.spin||0)
   const ground={...f,a:aim,h:sin(aim),c:cos(aim)}
   const q=on(ground,off,pos[1],-pos[2]+(tail?-.13:.13))
   if(a.blink===d&&t%.72<.356&&!hero){
    fx.flare(...q,size*1.15,size,0xff8a05,1.55*fade)
   }else{
    fx.flare(...q,size,size*.82,col,gain)
   }
   if(dist<95&&wet>.06&&fade>.02){
    const flash=a.blink===d&&t%.72<.356&&!hero
    const hot=flash?0xff8105:col
    const power=flash?.45:gain*(tail?.68:1.33)*(hero?.74:1)
    fx.halo.point(ground,off,pos[1],-pos[2],hot,power*wet,.1)
   }


  }
  if(a.type==='police'){
   let side=t%.32<.16?-1:1,point=on(f,side*.39,1.99)
   const policeColor=side<0?0xff0c1c:0x1557ff
   fx.flare(...point,4.07,3.25,policeColor,2.04)
   fx.halo.point(f,side*.39,1.98,0,policeColor,1.81*fade,1)
   for(let s of [-1,1])fx.halo.point(f,s*1.61,1.24,.26,policeColor,.31*fade,.8)
  }
 }
 show(game,road,cam,player,pf,t,lights,lamps,low,menu=false,ghost=null,rear=false,surround=null){
  const fx=this.fx,p=game.p
  this.camera=cam;fx.start(cam)
  cam.updateMatrixWorld()
  frustum.setFromProjectionMatrix(proj.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  const remainder=clamp((game.elapsed||0)-(game.traffic.t||0),0,.024)
  for(let g of this.groups)g.count=0
  for(let c of this.details.values())if(c)c.pivot.visible=false
  for(let pool of this.near)for(let c of pool)c.pivot.visible=false
  const lamp=lights.lamp,wet=this.mat.u.uWet.value
  this.tyres.begin(cam,t,wet,lamp,low,game)
  if(!menu)this.tyres.vehicle(pf,p,p.c,cam.position.distanceTo(player.pivot.position),true)
  fx.ground(pf,p.w,p.l,p.yaw+p.spin)
  this.lights(player.i,pf,p,cam.position.distanceTo(player.pivot.position),t,max(lamp,menu?.44:0),wet,true)
  if(ghost){
   const source=this.ensure('ghost',player.i,null,false,true)
   if(source&&abs(ghost.s-p.s)<275&&abs(ghost.s-p.s)>.6)source.show(road.frame(ghost.s,ghost.dir,ghost.x),ghost,0,t)
  }
  for(let a of game.traffic.list){
   if(a.finished||a.gone)continue
   let gap=(a.s-p.s)*p.dir
   if(abs(gap)>(low?294:446))continue
   let dir=a.dir
   const advance=a.v*remainder
   const f=a.branch?a.branch.path.sample(a.branchU-advance*a.branch.entry,-a.branch.entry):road.frame(a.s+advance*dir,dir,a.x+(a.side||0)*remainder)
   let dist=hypot(f.x-cam.position.x,f.z-cam.position.z,f.y-cam.position.y)
   if(dist>(low?315:446))continue
   if(menu&&a.dir===p.dir&&dist<58)continue
   hull.center.set(f.x,f.y+.75,f.z)
   const main=dist<12||frustum.intersectsSphere(hull)
   const back=rear&&gap<6&&dist<230
   if(!main&&!back)continue
   let i=a.type==='rival'?a.car:ids[a.model],spec=cars[i]
   let detail=(a.type==='rival'||a.type==='police')&&dist<190
   const clone=detail?this.ensure(a.id,i,a.paint,a.type==='police'):a.type==='city'&&dist<43&&(main||dist<21)?this.neighbour(a,i,dist,low):null
   if(clone)clone.show(f,a,lamp,t)
   else{
    if(main)this.instanced(i,f,a,dist>(low?41:89)?1:0)
    if(back)this.instanced(i,f,a,2)
   }
   if(dist<75)this.tyres.vehicle(f,a,spec,dist)
   if(dist<148)fx.ground(f,spec.w,spec.l,a.yaw)
   if(dist<236)this.lights(i,f,a,dist,t,lamp,wet)
  }
  if(surround&&!menu)surround.local.show(cam,game,game.elapsed,low,frustum,hull,(i,f,a,d)=>{
   this.instanced(i,f,a,d<49&&!low?0:1)
   if(d<145)fx.ground(f,cars[i].w,cars[i].l,0)
   if(!a.parked&&d<193&&lamp>.12)this.lights(i,f,a,d,t,lamp,0)
  })
  for(let g of this.groups){
   commit(g)
   if(g.count){g.geometry.attributes.paintColor.needsUpdate=true;g.geometry.attributes.signals.needsUpdate=true}
  }
  if(lamp>.071)for(let p of lamps)fx.lamp(...p,1.94,lamp*.35)
  if(!menu)this.debris.draw(game,cam,fx,low)
  else for(const m of this.debris.sets)m.visible=false
  this.tyres.end();fx.end()
 }
}
