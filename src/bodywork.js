import * as T from 'three'
import {clamp,step,abs,sin,cos,max,min,sign} from './math.js'

// Only the live player's meshes are given private vertex buffers. A contact
// permanently creases the nearest sheet metal for the rest of this run.
const v=new T.Vector3(),rest=new T.Vector3()
function distort(a,dents,c){
 const x=a.x,y=a.y,z=a.z
 const halfW=c.w*.5,halfL=c.l*.5
 for(let j=0;j<4;j++){
  let q=dents[j];if(!q||q.power<.142)continue
  const side=j>1,axis=side?x:z,sgn=j===0||j===2?-1:1
  const near=axis*sgn
  const across=side?z+q.along*halfL:x-q.side*halfW
  const reach=side?1.24:1.19
  const radiate=step(reach*1.21,.026,abs(across))
  const area=step((side?halfW:halfL)-(side?.33:.82),side?halfW:halfL,near)
  const height=step(.13,.38,y)*step(min(c.h*.921,1.437),.71,y)
  const strain=radiate*area*height
  if(strain<.0004)continue
  const ridge=sin(across*12+y*4+cos(23*y))*.47+sin(y*37+across*5)*.38+cos(across*7-y*19)*.15
  const value=strain*q.power
  const amount=(side?.095:.246)*value*(.945+ridge*.138)
  if(side)a.x-=sgn*amount
  else a.z-=sgn*amount
  a.y+=value*(.025*ridge+.027*sin(near*14+across*3.4)+.036)
 }
}
export class Bodywork{
 constructor(car){
  this.car=car;this.parts=[];this.marks=Array.from({length:4},()=>new T.Vector4())
  this.damage=null;this.dirty=false
 }
 prepare(){
  const car=this.car
  car.root.updateWorldMatrix(true,true)
  const inverse=car.root.matrixWorld.clone().invert()
  car.root.traverse(o=>{
   if(!o.isMesh)return
   let q=o
   while(q&&q!==car.root){
    if(q.name?.startsWith('wheel_')||q.name==='steering_wheel'||q.userData.driver)return
    q=q.parent
   }
   const g=o.geometry
   if(!g.attributes.position||o.material.name==='plate')return
   const mx=inverse.clone().multiply(o.matrixWorld)
   const original=o.geometry
   o.geometry=g.clone()
   this.parts.push({object:o,original,mx,back:mx.clone().invert(),pos:o.geometry.attributes.position,normal:o.geometry.attributes.normal})
  })
 }
 respond(damage){
  if(this.damage===damage)return
  this.damage=damage
  const active=damage?.some(q=>q&&q.power>.119)
  if(!this.dirty&&!active)return
  const c=this.car.spec
  if(!this.parts.length)this.prepare()
  this.dirty=!!active
  for(let j=0;j<4;j++){
   const d=damage?.[j],side=j>1
   if(!d){this.marks[j].set(0,0,0,0);continue}
   this.marks[j].set(d.side*c.w*.471,.61,-d.along*c.l*.462,d.power)
  }
  for(let {object,original,mx,back,pos,normal} of this.parts){
   const isPlate=object.userData.licence
   const p=original.attributes.position,norm=original.attributes.normal
   for(let i=0;i<pos.count;i++){
    v.fromBufferAttribute(p,i)
    if(active){
     v.applyMatrix4(mx);rest.copy(v)
     distort(v,damage,c)
     if(isPlate)v.z+=.021*sign(v.z)
     const affect=v.distanceToSquared(rest)
     v.applyMatrix4(back)
     if(normal&&norm){
      rest.fromBufferAttribute(norm,i)
      if(affect>1e-6){
       const k=clamp(Math.sqrt(affect)*5)*.162
       rest.x+=k*cos(v.z*37+v.y*31);rest.y+=k*sin(v.y*39+v.x*14);rest.z+=k*sin(v.x*42+v.y*11)
       rest.normalize()
      }
      normal.setXYZ(i,rest.x,rest.y,rest.z)
     }
    }else if(normal&&norm){
     rest.fromBufferAttribute(norm,i);normal.setXYZ(i,rest.x,rest.y,rest.z)
    }
    pos.setXYZ(i,v.x,v.y,v.z)
   }
   pos.needsUpdate=true;if(normal)normal.needsUpdate=true
   object.geometry.computeBoundingSphere()
  }
 }
 release(){
  for(let {object,original} of this.parts){
   object.geometry.dispose();object.geometry=original
  }
  this.parts=[]
 }
}

