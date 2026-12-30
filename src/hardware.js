import * as T from 'three'
import {Batch,tint,vertex,vadd,vsub,vcross,scale,vnorm,vmix} from './geometry.js'
import {on} from './road.js'
import {PI,cos,sin,TAU,abs,min,max} from './math.js'
import {closeLayer} from './materials.js'

// Smooth normals for extruded tubes, flat caps for castings.
export function tube(b,p,q,r0,col,n=10,r1=r0,cap=false){
 const dir=vnorm(vsub(q,p)),axis=vnorm(vcross(dir,abs(dir[1])>.99?[1,0,0]:[0,1,0])),other=vcross(dir,axis)
 let start=b.count,rgb=tint(col)
 for(let i=0;i<n;i++){
  const a=i*TAU/n,v=vadd(scale(axis,cos(a)),other,sin(a)),j=start+2*i,k=start+((i+1)%n)*2
  b.P.push(...vadd(p,v,r0),...vadd(q,v,r1))
  b.N.push(...v,...v);b.U.push(i/n,0,i/n,1);b.C.push(...rgb,...rgb)
  b.I.push(j,k,k+1,j,k+1,j+1)
 }
 if(cap){
  const at=(i,l)=>{const j=(start+2*i+l)*3;return [b.P[j],b.P[j+1],b.P[j+2]]}
  for(let i=1;i<n-1;i++){
   b.tri(at(0,0),at(i+1,0),at(i,0),col);b.tri(at(0,1),at(i,1),at(i+1,1),col)
  }
 }
}
function lampHead(parts,double,height){
 const {steel:s,emitter:e}=parts,col=0xb5bec1
 const h=height
 s.box([0,.026,0],.375,.054,.441,0x5b686f)
 s.box([0,.068,0],.312,.033,.34,0x98a3a8)
 tube(s,[0,.078,0],[0,.384,0],.143,0x808d94,14,.111,true)
 tube(s,[0,.31,0],[0,h-1.007,0],.104,col,14,.069,true)
 tube(s,[0,.321,0],[0,.357,0],.123,0x4e5d66,12,.123,true)
 tube(s,[0,h-1.116,0],[0,h-.951,0],.087,0x6a777e,12,.088,true)
 s.box([.092,.71,0],.014,.42,.087,0x56676d)
 s.box([.103,.71,0],.016,.389,.076,0x9fa9ad)
 for(let k of [-1,1]){
  for(let l of [-1,1])tube(s,[k*.136,.04,l*.153],[k*.136,.103,l*.153],.023,0x687476,6,.023,true)
 }
 for(let side of double?[-1,1]:[1]){
  const start=[0,h-1.032,0],control=[.153*side,h-.18,0],end=[1.763*side,h-.045,0]
  let p=start
  for(let i=1;i<=9;i++){
   const t=i/9,next=vmix(vmix(start,control,t),vmix(control,end,t),t)
   tube(s,p,next,.064-t*.018,col,8,.062-t*.018)
   p=next
  }
  const at=(x,y,z=0)=>[side*x,y+h,z]
  tube(s,end,at(2.58,.025),.049,col,8,.04)
  tube(s,at(2.252,-.005),at(2.486,.016),.065,0x77838a,8,.069,true)
  const cross=(x,w,y)=>[at(x,y-.077,w),at(x,y-.077,-w),at(x,y+.062,-w),at(x,y+.062,w)]
  s.block(cross(2.39,.091,0),cross(2.62,.216,.025),0x808d96)
  s.block(cross(2.62,.216,.025),cross(3.42,.188,.079),0x939da3)
  s.block(cross(3.42,.188,.079),cross(3.528,.102,.107),0x8a969e)
  s.box(at(3.003,-.046),.823,.059,.326,0x455560)
  e.box(at(3.003,-.085),.771,.026,.277,0xffe1ae)
  for(let z of [-.044,.044])s.box(at(3.004,-.101,z),.78,.007,.009,0x7b7d73)
  for(let j=0;j<4;j++)s.box(at(2.505+j*.062,.094),.022,.036,.243,0x61727a)
 }
}
function barrierMount({steel:s},median=false){
 const tint=median?0x78848a:0x829aa9
 s.box([0,.012,0],.239,.024,.229,0x687981)
 s.box([0,.036,0],.151,.032,.174,tint)
 s.box([0,.106,0],.094,.119,.104,tint)
 s.box([0,.136,0],.129,.037,.146,tint)
 for(let k of [-1,1]){
  for(let t of [-1,1])tube(s,[k*.094,.022,t*.083],[k*.094,.047,t*.083],.014,0x777779,6,.014,true)
 }
}
function reflector({steel:s,marker:m}){
 s.box([0,0,0],.04,.124,.238,0x444f57)
 s.box([.017,0,0],.028,.112,.222,0x9aadb6)
 m.box([.037,0,0],.018,.078,.188,0xffb533)
 for(let k of [-1,1])s.box([.046,0,.098*k],.008,.091,.016,0x657079)
}
function scupper({steel:s}){
 s.box([0,0,0],.18,.013,.737,0x363f40)
 for(let i=0;i<13;i++)s.box([.02,.013,i*.052-.312],.104,.013,.025,0x727976)
 s.box([.079,.017,0],.02,.015,.719,0x92999c)
}
function register(draw,mat){
 const parts={steel:new Batch(),emitter:new Batch(),marker:new Batch()}
 draw(parts)
 return Object.keys(parts).filter(k=>parts[k].count).map(k=>({geo:parts[k].geometry(),mat:mat[k],category:k}))
}
export class Hardware{
 constructor(m){
  const steel=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.378,metalness:.413,envMapIntensity:.67})
  const materials={steel,emitter:m.light,marker:new T.MeshStandardMaterial({vertexColors:true,roughness:.238,metalness:.12,emissive:0x4b2503})}
  this.items={
   center:register(p=>lampHead(p,true,8.63),materials),
   one:register(p=>lampHead(p,false,8.35),materials),
   bridge:register(p=>lampHead(p,false,7.16),materials),
   hold:register(barrierMount,materials),
   marker:register(reflector,materials),
   drain:register(scupper,materials)
  }
 }
 batch(root){
  const groups={},tmp=new T.Object3D()
  function place(key,f,x,y,side=1,z=0){
   tmp.position.set(...on(f,x,y,z))
   tmp.rotation.set(key==='drain'?Math.atan(f.slope)*side:0,-f.a+(side<0?PI:0),0,'YXZ')
   tmp.updateMatrix();(groups[key]||=[]).push(tmp.matrix.clone())
  }
  const finish=()=>{
   for(let [key,poses] of Object.entries(groups)){
    const detailed=['hold','drain','marker'].includes(key)
    for(let {mat,geo,category} of this.items[key]){
     const mesh=new T.InstancedMesh(geo,mat,poses.length)
     for(let i=0;i<poses.length;i++)mesh.setMatrixAt(i,poses[i])
     mesh.userData.keep=true;mesh.name='fixture · '+key;mesh.userData.fine=detailed
     mesh.castShadow=!detailed&&category==='steel'
     mesh.receiveShadow=true
     if(detailed)mesh.layers.set(closeLayer)
     mesh.computeBoundingSphere();root.add(mesh)
    }
   }
  }
  return {place,finish}
 }
}
