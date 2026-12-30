import * as T from 'three'
import {step,rng,cos,sin,max,min,abs,PI,TAU,clamp,mix,hypot} from './math.js'
import {groundLayer,localLayer} from './materials.js'
import {on} from './road.js'
import {canvasTexture} from './geometry.js'

const position=new T.Vector3(),dir=new T.Vector3(),up=new T.Vector3(),right=new T.Vector3(),aim=new T.Vector3(),tint=new T.Color(),tr=new T.Matrix4()
const newAttribute=(size,cap)=>new T.InstancedBufferAttribute(new Float32Array(cap*size),size).setUsage(T.DynamicDrawUsage)
function instanced(scene,geo,material,max,order,layer=groundLayer){
 const mesh=new T.InstancedMesh(geo,material,max)
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.layers.set(layer)
 mesh.frustumCulled=false;mesh.renderOrder=order;mesh.count=0;scene.add(mesh)
 return mesh
}
// A lamp illuminates its own patch of tarmac. Both the light and the eye
// participate in the half-vector; the highlight slides when the camera moves.
export class SpecularLights{
 constructor(scene,m){
  const cap=236
  const plane=new T.PlaneGeometry(1,1).rotateX(-PI/2)
  const source=this.source=newAttribute(4,cap)
  plane.setAttribute('bulb',source)
  this.mesh=instanced(scene,plane,new T.ShaderMaterial({
   uniforms:m.u,blending:T.AdditiveBlending,transparent:true,depthWrite:false,
   polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
   vertexShader:`
    attribute vec4 bulb;
    varying vec4 lightPoint;
    varying vec3 rgb,xyz,planeN;
    varying vec2 coverage;
    void main(){
     vec4 p=instanceMatrix*vec4(position,1.);
     xyz=p.xyz;
     planeN=normalize(instanceMatrix[1].xyz);
     lightPoint=bulb;rgb=instanceColor;coverage=uv;
     gl_Position=projectionMatrix*viewMatrix*p;
    }
   `,
   fragmentShader:`
    uniform sampler2D uRough,uPits,uFine;
    uniform float uWet,uRain;
    varying vec4 lightPoint;
    varying vec3 rgb,xyz,planeN;
    varying vec2 coverage;
    void main(){
     vec3 V=cameraPosition-xyz,L=lightPoint.xyz-xyz;
     float ll=length(L),vv=length(V);
     vec3 H=normalize(L/ll+V/vv);
     vec2 tc=xyz.xz;
     vec2 rough=texture2D(uRough,tc*.166).rg-.5;
     vec2 pits=texture2D(uPits,tc*.133).rg-.5;
     vec2 fine=texture2D(uFine,tc*.279).rg;
     vec2 slopes=rough*1.14+pits*.78;
     float wetness=clamp(uWet+3.11*(fine.x-.066)-length(slopes)*.83,.07,1.);
     vec3 N=normalize(planeN+vec3(slopes.x,.0,slopes.y)*mix(.74,.24,wetness));
     float nDotH=clamp(dot(N,H),0.,1.);
     float nDotV=clamp(dot(N,V/vv),0.,1.);
     float nDotL=clamp(dot(N,L/ll),.0,1.);
     float a=mix(.29,.093,wetness)+.47*length(slopes)+.036*lightPoint.w;
     float a2=a*a;
     float k=a2/(nDotH*nDotH*(a2-1.)+1.);
     float fresnel=.093+.907*pow(1.-nDotV,3.);
     float spec=k*k*(.138+1.04*fresnel)*min(1.,3.6*nDotL);
     float diffuse=.018*nDotL;
     float attenuation=1./(1.+.124*ll*ll+.006*vv);
     float cap=pow(min(1.,length(coverage*2.-1.)),4.);
     float frame=smoothstep(.015,.46,coverage.x)*smoothstep(.015,.46,1.-coverage.x);
     float m=(1.-cap)*smoothstep(.0,.167,coverage.y)*smoothstep(.0,.173,1.-coverage.y);
     float granule=clamp(.45+fine.y*6.34+2.78*rough.y,.183,1.8);
     vec3 light=rgb*(spec*wetness*wetness*7.35+diffuse)*attenuation*granule*m*frame;
     gl_FragColor=vec4(light,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }
   `
  }),cap,3)
 }
 start(cam){this.cam=cam;this.mesh.count=0}
 point(f,x,height,s,hex,power,broad=0){
  if(power<.011||this.mesh.count>=236)return
  const obj=this.mesh,slot=obj.count++
  position.set(...on(f,x,.029,s))
  up.set(-f.h*f.slope,1,f.c*f.slope).normalize()
  aim.copy(position).addScaledVector(up,height)
  dir.subVectors(position,this.cam.position)
  const h=max(.33,-dir.dot(up))
  dir.addScaledVector(up,h)
  const distance=dir.length();dir.normalize()
  if(distance<.02)dir.set(-f.h,0,f.c)
  right.crossVectors(up,dir).normalize()
  const reach=clamp(distance*height/(h+height),.4,12)
  const span=clamp(3.41+2.45*reach,3.55,23)
  position.addScaledVector(dir,-span*.346)
  right.multiplyScalar(2.56+reach*.715+broad*2.24);dir.multiplyScalar(span)
  tr.makeBasis(right,up,dir).setPosition(position)
  obj.setMatrixAt(slot,tr)
  obj.setColorAt(slot,tint.set(hex).multiplyScalar(power))
  this.source.setXYZW(slot,aim.x,aim.y,aim.z,broad)
 }
 end(){
  const g=this.mesh
  g.visible=g.count>0
  if(g.count){
   g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=this.source.needsUpdate=true
  }
 }
}


// Fine tyre mist has a short ballistic phase and then hangs in the slipstream.
// Use the last few axle positions to prevent the trail swinging with the car.
function puffTexture(){
 return canvasTexture(128,128,(ctx,w,h)=>{
  const r=rng(9034)
  for(let i=0;i<1580;i++){
   const t=r()*TAU,k=r()**.73
   const x=64+cos(t)*k*50,y=64+sin(t)*k*49
   const rad=1.35+14*r()
   const g=ctx.createRadialGradient(x,y,.5,x,y,rad)
   g.addColorStop(0,'rgba(255,255,255,'+(.13*(1-k))+')');g.addColorStop(1,'rgba(255,255,255,0)')
   ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2)
  }
  for(let i=0;i<390;i++){
   let a=r()*TAU,rad=r()**.68*61
   let x=64+cos(a)*rad,y=64+sin(a)*rad
   ctx.fillStyle='rgba(255,255,255,'+(.13+r()*.54)*(1-rad/82)+')';ctx.fillRect(x,y,.5+r()*.61,.74+r()*2.13)
  }
 })
}
const basePlane=(n)=>new T.PlaneGeometry(1,1)
const rot=new T.Quaternion(),dimensions=new T.Vector3(),normal=new T.Vector3(0,0,1)
const stations=new T.Vector3(),offset=new T.Vector3()
export class TyreFx{
 constructor(scene,m){
  const cap=1050
  this.vehicles=new Map()
  const geometry=basePlane()
  this.strength=newAttribute(1,cap)
  geometry.setAttribute('strength',this.strength)
  const mat=new T.MeshBasicMaterial({map:puffTexture(),transparent:true,depthWrite:false,opacity:.89,fog:true})
  mat.onBeforeCompile=sh=>{
   sh.vertexShader='attribute float strength; varying float fineMist;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfineMist=strength;')
   sh.fragmentShader='varying float fineMist;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a*=fineMist;')
  }
  this.haze=instanced(scene,geometry,mat,cap,4,localLayer)
  const marks=new T.PlaneGeometry(1,1).rotateX(-PI/2)
  const opacity=this.opacity=newAttribute(1,520)
  marks.setAttribute('track',opacity)
  this.ruts=instanced(scene,marks,new T.ShaderMaterial({
   uniforms:m.u,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
   vertexShader:`
    attribute float track;
    varying float k,offset;
    varying vec3 xyz;
    void main(){
     vec4 p=instanceMatrix*vec4(position,1.);
     xyz=p.xyz;k=track;offset=uv.x;
     gl_Position=projectionMatrix*viewMatrix*p;
    }
   `,
   fragmentShader:`
    uniform sampler2D uRough,uPits;
    varying float k,offset;
    varying vec3 xyz;
    void main(){
     vec2 uv=xyz.xz;
     float pits=texture2D(uPits,uv*.136).r-.5;
     float grain=texture2D(uRough,uv*.143).g-.5;
     float x=offset+grain*.21;
     float tread=smoothstep(.011,.18,x)*smoothstep(.011,.18,1.-x);
     float channel=1.-smoothstep(.1,.224,abs(fract(x*4.+.48)-.5));
     float strength=clamp(.73+grain*2.5+pits*2.04,.23,1.);
     gl_FragColor=vec4(.0017,.0027,.0033,k*strength*tread*(1.-channel*.42));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }
   `
  }),520,1)
  this.salt=Array.from({length:1024},rng(5817))
  this.frame=0
 }
 clear(){this.vehicles.clear()}
 begin(cam,t,wet,lamp,low,game){
  this.cam=cam;this.t=t;this.wet=wet;this.lamp=lamp;this.low=low
  this.frame++
  if(this.game!==game){this.clear();this.game=game}
  this.ruts.count=this.haze.count=0
 }
 sprite(x,y,z,w,h,angle,alpha,r,g,b){
  const m=this.haze
  if(m.count>=1050||alpha<.007)return
  const slot=m.count++
  position.set(x,y,z)
  rot.setFromAxisAngle(normal,angle).premultiply(this.cam.quaternion)
  tr.compose(position,rot,dimensions.set(w,h,1));m.setMatrixAt(slot,tr)
  m.setColorAt(slot,tint.setRGB(r,g,b))
  this.strength.setX(slot,alpha)
 }
 strip(a,b,width,gain){
  const m=this.ruts
  if(m.count>=520||gain<.019)return
  const slot=m.count++
  dir.subVectors(a,b)
  const len=dir.length()
  if(len<.018||len>7){m.count--;return}
  dir.multiplyScalar(1/len)
  up.set(0,1,0)
  right.crossVectors(up,dir).normalize()
  up.crossVectors(dir,right)
  position.copy(a).lerp(b,.5);position.y+=.018
  tr.makeBasis(right.multiplyScalar(width),up,dir.multiplyScalar(len+.006)).setPosition(position)
  m.setMatrixAt(slot,tr)
  this.opacity.setX(slot,gain)
 }
 vehicle(f,a,spec,dist,hero=false){
  if(dist>(this.low?38:75)||a.v<1.35)return
  const t=this.t,k=hero?-1:a.id,wet=this.wet*(1-(a.cover||0)*.97)
  const speed=step(3,31,a.v),drift=step(.14,.87,a.skid||0)
  if(wet<.18&&drift<.02&&!hero&&!this.vehicles.has(k))return
  const w=spec.w*.41,rear=spec.base*.492
  const yaw=f.a+(a.yaw||0)+(a.spin||0)
  const h=sin(yaw),c=cos(yaw)
  const wheels={...f,h,c}
  const v=this.vehicles.get(k)||{path:[],time:-100,s:NaN}
  const path=v.path
  if(abs(a.s-v.s)>10||t-v.time>.27)path.length=0
  const skid=drift*speed,depth=step(.27,.99,wet)
  const wake=(.31+speed*.69)*depth
  if(!path.length||abs(a.s-v.s)>(hero?.46:1.33)||t-v.time>.082){
   const sample={s:a.s,time:t,intensity:.33*wake+skid*(.78-depth*.52)}
   const cap=hero?61:13
   for(const i of [-1,1])sample[i]=new T.Vector3(...on(wheels,w*i,.0,-rear))
   path.unshift(sample)
   if(path.length>cap)path.pop()
   v.time=t;v.s=a.s
  }
  v.last=this.frame;this.vehicles.set(k,v)
  const roadClose=step(41,16,dist)
  const visibility=step(72,24,dist)
  const rainForce=wake*speed
  const life=hero?1.5:.67
  if((hero||!this.low)&&roadClose>0)for(let j=1;j<path.length;j++){
   const prev=path[j-1],p=path[j]
   let strength=p.intensity*step(life,life*.155,t-prev.time)*roadClose
   if(strength<.02)continue
   for(let d of [-1,1])this.strip(prev[d],p[d],.301,strength)
  }
  if(rainForce+skid<.06||visibility<=0)return
  const n=hero?(this.low?14:32):dist>28?7:15
  const brightness=(1-this.lamp*.755)*(.76+skid*.12)
  const stop=a.braking?.12:.05*this.lamp
  const salt=this.salt,phase=3.26
  const m=hero?.73:1.
  for(let j=0;j<n;j++)for(let side of [-1,1]){
   const idx=(j+155+(side<0?325:0)+abs(k)*7)%864
   const u=(j/n+salt[idx]*.023+t*phase)%1.,rand=salt[idx+21]
   const behind=.23+rand*.21+u*(.68+rand*.78)*(1.13+a.v*.125)
   const at=path[0][side]
   let pivot=null,before=0
   for(let y=1;y<path.length;y++){
    let delta=abs(v.s-path[y].s)
    if(delta>=behind){
     pivot=stations.lerpVectors(path[y-1][side],path[y][side],clamp((behind-before)/max(.01,delta-before)))
     break
    }
    before=delta
   }
   if(!pivot)pivot=stations.copy(at).add(offset.set(-h*behind,-f.slope*behind,c*behind))
   const across=side*(.07+(rand-.34)*u*(1.28+speed*.47))+.03
   const rise=.07+(salt[idx+14]*.63+.091)*u*(.66+speed*.58)
   const size=.37+(.74+.86*salt[idx+37])*(.16+u)*(.77+speed*.87)
   const alpha=(rainForce*.132+skid*.157)*visibility*(1-u*.84)*min(1,u*15)*m
   this.sprite(pivot.x+across*c,pivot.y+rise,pivot.z+across*h,size*(1.15+u*.52),size*.93,salt[idx+7]*TAU,alpha,
    brightness*.81+stop*(1-u),brightness*.911,brightness)
  }
 }
 end(){
  for(const [id,v] of this.vehicles)if(v.last<this.frame-3)this.vehicles.delete(id)
  for(const g of [this.haze,this.ruts]){
   g.visible=g.count>0
   if(g.count){
    g.instanceMatrix.needsUpdate=true
    if(g.instanceColor)g.instanceColor.needsUpdate=true
   }
  }
  this.strength.needsUpdate=this.opacity.needsUpdate=true
 }
}

