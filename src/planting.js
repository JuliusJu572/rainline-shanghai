import * as T from 'three'
import {Batch,tint,vadd,vsub,vnorm,scale,vcross,vmix,canvasTexture} from './geometry.js'
import {min,max,floor,abs,clamp,PI,TAU,sin,cos,rng,mix,pick,hypot} from './math.js'
import {on,bridge,length,project} from './road.js'
import {detailsLayer,groundLayer,closeLayer} from './materials.js'

// Tapered oblique trunks and lateral scaffold branches at the same metre scale
// as the street and car. The bark UV follows the branch axis.
function branch(batch,p,q,r0,r1,col,n=7){
 const axis=vnorm(vsub(q,p)),side=vnorm(vcross(axis,[0,0,1])),up=vcross(axis,side)
 const start=batch.count,h=hypot(...vsub(p,q))
 for(let i=0;i<=n;i++){
  const angle=TAU*i/n,x=i/n,g=vadd(scale(side,cos(angle)),up,sin(angle)),j=start+2*i
  batch.P.push(...vadd(p,g,r0),...vadd(q,g,r1))
  batch.N.push(...g,...g);batch.U.push(x,0,x,h*.51)
  batch.C.push(...tint(col,.74),...tint(col))
  if(i<n)batch.I.push(j,j+2,j+3,j,j+3,j+1)
 }
}
function spray(b,p,v,tx,sy,tile,col,angle,R){
 let d=scale(vnorm(v),sy),across=vnorm(vcross(d,[cos(angle),R()*.65,sin(angle)]))
 let u=tile%2*.5+.002,y=tile>1?.002:.502
 let uv=[u,y,u+.496,y,u+.496,y+.496,u,y+.496]
 if(R()>.5)uv=[uv[2],y,u,y,u,y+.496,u+.496,y+.496]
 const a=vadd(p,across,-tx/2),c=vadd(p,across,tx/2),top=vadd(p,d)
 b.face(a,c,vadd(top,across,tx*.53),vadd(top,across,-tx*.53),col,uv,null,vnorm(vadd(vnorm(v),[0,.98,0])))
}
function specimen(kind,near=true){
 const trunk=new Batch(),crown=new Batch(),R=rng(kind*801+673)
 const bark=0xf4eee3,shrub=kind===4
 const chest=shrub?.72:kind===2?2.23:3.13
 const height=shrub?1.7:kind===2?11.7:10.4
 let lean=(R()-.5)*.73,leanZ=(R()-.5)*.56
 let base=[0,-.5,0],knee=[lean*.17,chest*.55,leanZ*.47],fork=[lean,chest,leanZ]
 const r=shrub?.08:.19+R()*.112
 branch(trunk,base,knee,r*1.235,r,bark,9)
 branch(trunk,knee,fork,r*1.06,r*.87,bark,8)
 if(near&&!shrub){
  for(let i=0;i<6;i++)branch(trunk,[lean*.05,.52,0],[cos(i)*.632,-.05,sin(i)*.632],r*.55,.081,0xb6ae97,5)
 }
 const limbs=shrub?6:kind===2?14:11
 for(let i=0;i<limbs;i++){
  let turn=2.39996*i+R()*.6
  let t=i/(limbs-1),out=(shrub?.92:kind===2?1.43:3.42)*(.51+R()*.45)*(1.-t*t*.72)
  let endpoint=[lean+cos(turn)*out,chest+(height-chest)*(.174+.524*t+.18*R()),leanZ+sin(turn)*out]
  let a=vmix(knee,fork,.63+R()*.37),b=vmix(fork,endpoint,.458)
  b[0]+=(R()-.5)*.54;b[2]+=(R()-.5)*.42
  let baseR=r*(.16+R()*.24)
  if(!shrub){
   branch(trunk,a,b,baseR*1.62,baseR,bark,near?7:4)
   branch(trunk,b,endpoint,baseR,.024,bark,near?5:3)
  }
  let units=near?(shrub?3:5):2
  for(let j=0;j<units;j++){
   const az=turn+2.139*j+R()*.2,len=(shrub?.32:kind===2?.92:1.30)*(.55+R()*.75)
   let reach=[cos(az)*len,.61*len+R()*len*1.18,sin(az)*len]
   let q=vmix(b,endpoint,.29+R()*.71)
   if(near&&j%2===0&&!shrub)branch(trunk,q,vadd(q,reach,.91),.035,.01,bark,5)
   let at=vadd(q,reach,.233)
   for(let k=0;k<(near?4:3);k++){
    let tile=shrub?2:kind===0?0:kind===3?1:kind===1?3:R()<.53?0:1
    let w=(shrub?.862:kind===2?1.96:2.36)*(.71+R()*.56)*(near?1:1.41)
    const tint0=tint(0xedead8,(.49+.51*t)*(.74+R()*.43))
    const aim=vnorm([reach[0]+(R()-.5)*2,.39+R()*.91,reach[2]+(R()-.5)*2])
    if(k===2)aim[1]=-.44
    spray(crown,at,aim,w,w*(.87+R()*.31),tile,tint0,k*1.571+az,R)
   }
  }
 }
 return {stems:trunk.geometry(),leaves:crown.geometry()}
}
const gridKey=(x,z)=>x*4096+z
class Site{
 constructor(road,data){
  this.grid=new Map()
  for(let list of [data.terrain.rail,data.terrain.streets,data.terrain.elevated,data.terrain.interchanges])for(let [w,p] of list){
   let last=null
   for(let ll of p){
    let [x,z]=project(...ll)
    if(last)this.add(...last,x,z,list===data.terrain.rail?1.98:w*.5+.81)
    last=[x,z]
   }
  }
  for(let r of road.ramps)for(let i=1;i<r.path.points.length;i++){
   let a=r.path.points[i-1],b=r.path.points[i]
   this.add(a.x,a.z,b.x,b.z,r.lanes*1.82+1.43)
  }
  for(let [lon,lat,h,w,d,deg] of data.buildings){
   let [x,z]=project(lon,lat),a=deg*PI/180,l=max(w-d,0)*.5
   this.add(x-cos(a)*l,z+sin(a)*l,x+cos(a)*l,z-sin(a)*l,min(d,w)*.54)
  }
 }
 add(x,z,u,v,r){
  const vx=u-x,vz=v-z,inv=1/(vx*vx+vz*vz||1)
  let rec=[x,z,vx,vz,inv,r*r]
  for(let i=floor((min(x,u)-r)*.05);i<=floor((max(x,u)+r)*.05);i++){
   for(let j=floor((min(z,v)-r)*.05);j<=floor((max(z,v)+r)*.05);j++){
    const key=gridKey(i,j)
    if(!this.grid.has(key))this.grid.set(key,[])
    this.grid.get(key).push(rec)
   }
  }
 }
 blocked(x,z){
  const list=this.grid.get(gridKey(floor(x*.05),floor(z*.05)))
  if(!list)return false
  for(let [a,b,vx,vz,inv,r] of list){
   let dx=x-a,dz=z-b,t=clamp((dx*vx+dz*vz)*inv)
   if((dx-t*vx)**2+(dz-t*vz)**2<r)return true
  }
  return false
 }
}
const binSize=160
const palette=[0xb4ce9a,0xe8e1b2,0xc4deab,0x93bb86,0xd9e3ae,0xced3a4]
function catalog(road,data){
 const rows=Array.from({length:Math.ceil(length/binSize)+1},()=>[])
 const site=new Site(road,data),R=rng(61985)
 const plant=(x,y,z,h,s,kind)=>{
  if(site.blocked(x,z))return false
  let k=floor(clamp(s,0,length)/binSize)
  const scale=h/(kind===4?1.8:10)
  rows[k].push({x,y,z,s,kind,scale,aspect:.75+R()*.48,yaw:TAU*R(),tint:pick(R,palette)})
  return true
 }
 for(let s=-65;s<length+80;s+=6.85+R()*3.65){
  if(abs(s-bridge)<246||abs(s-15366)<27||abs(s-27130)<51||abs(s-5885)<32)continue
  for(let d of [-1,1]){
   let ground=s<1850||s>26650
   const leftPark=s>6680&&s<8801&&d<0
   const midRing=s>3605&&s<4060||s>27430&&s<28300
   const inner=road.width(s,d)+road.aux(s,d)
   let f=road.frame(s,d)
   let near=ground?12.56:4.28
   const places=leftPark||midRing?13:ground?5:s<6760||s>19900?3:2
   for(let i=0;i<places;i++){
    let off=inner+near+(i===0?(R()-.5)*2.98:R()*6+i*(5+R()*7))
    let [x,,z]=on(f,off,0,R()*7.5-3.75)
    let h=i===0?7+R()*5:6+R()*10
    if(leftPark)h*=1.15
    let kind=i===0?(floor(s/730)+4)%4:floor(R()*4)
    if(plant(x,-.085,z,h,s,kind)&&i<3)site.add(x,z,x,z,3.15)
   }
   if(ground||leftPark||midRing||s<5900){
    let first=inner+near-(ground?2.06:1.158)
    for(let j=0;j<5;j++){
     let [x,,z]=on(f,first+R()*.66,0,j*1.756-3.91)
     plant(x,-.123,z,1.04+R()*1.22,s,4)
    }
   }
  }
 }
 return rows
}

function foliage(m){
 const mat=new T.MeshLambertMaterial({map:m.tex.canopy,side:T.DoubleSide,alphaTest:.47,vertexColors:true})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.windClock=m.u.uNow
  sh.uniforms.windRain=m.u.uRain
  sh.uniforms.windSun=m.u.uSun
  sh.uniforms.windSky=m.u.uDay
  sh.vertexShader='uniform float windClock,windRain; varying float transmission;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec3 baseWind=instanceMatrix[3].xyz;
   float wind=sin(dot(baseWind.xz,vec2(.137,.083))+windClock*1.83+position.y*.73);
   float tip=pow(min(1.,position.y*.085),1.45);
   transformed.x+=wind*(.114+windRain*.189)*tip;
   transformed.z+=.068*tip*sin(windClock*2.11+position.x);
   transmission=.41+.58*tip;
  `)
  sh.fragmentShader='varying float transmission;uniform vec3 windSun;uniform float windSky;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye=-normalize(vViewPosition);
   float backlight=pow(max(.0,dot(eye,mat3(viewMatrix)*windSun)),4.);
   vec3 leafGlow=diffuseColor.rgb*(.27+.61*backlight)*transmission*windSky;
   outgoingLight=outgoingLight*vec3(.815,.854,1.051)*(.56+.49*transmission)+leafGlow;
   #include <opaque_fragment>
  `)
 }
 return mat
}
function pool(scene,g,mat,capacity){
 let item=new T.InstancedMesh(g,mat,capacity)
 item.count=0;item.frustumCulled=true;item.name='landscape · near'
 item.castShadow=true;item.receiveShadow=true;item.layers.set(detailsLayer)
 scene.add(item)
 return item
}
const obj=new T.Object3D(),c=new T.Color()
export class Planting{
 constructor(scene,m,road,data){
  this.catalog=catalog(road,data)
  this.areas=[]
  let bark=new T.MeshLambertMaterial({side:T.DoubleSide,map:m.tex.bark,vertexColors:true})
  let leaves=foliage(m)
  this.sets=Array.from({length:10},(_,i)=>{
   let model=specimen(i%5,i<5)
   let branches=pool(scene,model.stems,bark,420)
   let crowns=pool(scene,model.leaves,leaves,420)
   if(i>=5){branches.castShadow=crowns.castShadow=false;branches.layers.set(closeLayer);crowns.layers.set(closeLayer)}
   return [branches,crowns]
  })
  let shade=canvasTexture(128,128,(c,w,h)=>{
   let g=c.createRadialGradient(64,64,1,64,64,64)
   g.addColorStop(0,'rgba(4,10,4,.87)');g.addColorStop(.46,'rgba(9,18,12,.41)');g.addColorStop(1,'rgba(12,18,9,0)')
   c.fillStyle=g;c.fillRect(0,0,w,h)
  })
  this.shade=pool(scene,new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:shade,transparent:true,opacity:.84,depthWrite:false}),1350)
  this.shade.castShadow=false;this.shade.layers.set(groundLayer)
  this.index=-1
 }
 move(s,low,force){
  const key=floor(s/30)
  if(!force&&key===this.index&&low===this.low)return
  this.index=key;this.low=low
  this.shade.count=0
  for(const set of this.sets)for(const mesh of set)mesh.count=0
  const d=low?139:206
  for(let k=max(0,floor((s-d)/binSize));k<=min(this.catalog.length-1,floor((s+d)/binSize));k++){
   let absBin=abs(s-(k+.5)*binSize)
   for(let p of this.catalog[k]){
    let dist=abs(s-p.s)
    if(dist>d||p.kind===4&&dist>(low?63:125))continue
    let set=this.sets[p.kind+(dist<(low?44:77)?0:5)]
    if(set[0].count>=419)continue
    let size=p.scale
    obj.position.set(p.x,p.y,p.z)
    obj.rotation.set(0,p.yaw,0)
    obj.scale.set(size*p.aspect,size,size*p.aspect)
    obj.updateMatrix()
    for(let j=0;j<2;j++){
     let mesh=set[j]
     mesh.setMatrixAt(mesh.count,obj.matrix)
     if(j===1)mesh.setColorAt(mesh.count,c.set(p.tint))
     mesh.count++
    }
    if(this.shade.count<1349&&dist<173){
     obj.position.y=-.071
     const r=size*(p.kind===4?2.5:11)
     obj.scale.set(r,1,r);obj.updateMatrix()
     this.shade.setMatrixAt(this.shade.count++,obj.matrix)
    }
   }
  }
  for(const set of [...this.sets,[this.shade]])for(const o of set){
   o.visible=o.count>0
   if(o.count){
    o.instanceMatrix.needsUpdate=true
    if(o.instanceColor)o.instanceColor.needsUpdate=true
    o.computeBoundingSphere()
   }
  }
 }
}
