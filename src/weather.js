import * as T from 'three'
import {rng,PI,TAU,sin,cos,clamp,min,max,wrap,round,abs,approach} from './math.js'
import {localLayer} from './materials.js'

export class Rain{
 constructor(canvas,scene){
  this.canvas=canvas
  this.ctx=canvas.getContext('2d')
  this.rand=rng(602017)
  this.geometry=new T.BufferGeometry()
  this.coords=new Float32Array(6*1380)
  this.geometry.setAttribute('position',new T.BufferAttribute(this.coords,3).setUsage(T.DynamicDrawUsage))
  this.mat=new T.LineBasicMaterial({color:0xd3e1ef,opacity:.27,transparent:true,depthWrite:false})
  this.field=new T.LineSegments(this.geometry,this.mat);this.field.layers.set(localLayer)
  this.field.frustumCulled=false;this.field.renderOrder=4;this.amount=0;this.field.visible=false
  scene.add(this.field);this.drops=[]
  for(let i=0;i<1380;i++)this.drops.push([this.rand()*46-23,this.rand()*22,this.rand()*58-29,this.rand()])
  this.speed=0;this.cleared=true
 }
 resize(w,h){
  this.scale=min(1.35,devicePixelRatio||1,1440/w)
  this.canvas.width=round(w*this.scale);this.canvas.height=round(h*this.scale)
  this.w=this.canvas.width;this.h=this.canvas.height
  this.splashes=[]
  this.ctx.clearRect(0,0,this.w,this.h);this.cleared=true
 }
 move(cam,p,dt,time,opt,menu,low,cabin){
  let rain=opt.weather===2
  this.amount=approach(this.amount,rain?(1-p.cover):0,6,dt)
  let k=this.amount
  if(k<.013||!rain){
   if(!this.cleared){this.ctx.clearRect(0,0,this.w,this.h);this.cleared=true}
   this.field.visible=false;return
  }
  this.field.visible=true;this.cleared=false
  const c=this.coords,n=round((low?790:1380)*k)
  this.geometry.setDrawRange(0,n*2)
  const view=new T.Vector3(0,0,-1).applyQuaternion(cam.quaternion)
  this.field.position.copy(cam.position);this.field.position.addScaledVector(view,11)
  for(let i=0;i<n;i++){
   let a=this.drops[i],v=a[3]
   a[0]=wrap(a[0]+23+dt*(.97+v*1.68-view.x*p.v),46)-23
   a[1]=wrap(a[1]+dt*(-17-v*4.1),22)
   a[2]=wrap(a[2]+29-dt*view.z*p.v,58)-29
   let j=i*6
   c[j]=a[0];c[j+1]=a[1]-4;c[j+2]=a[2]
   c[j+3]=a[0]+.031-view.x*p.v*.016;c[j+4]=a[1]-4.24-v*.24;c[j+5]=a[2]-view.z*p.v*.016
  }
  this.geometry.attributes.position.needsUpdate=true
  this.mat.opacity=(menu?.165:.218)*k
  const g=this.ctx,w=this.w,h=this.h
  if(cabin){g.clearRect(0,0,w,h);this.splashes.length=0;return}
  g.clearRect(0,0,w,h)
  let count=round(dt*k*w*h*.000063+this.rand())
  for(let i=0;i<count;i++){
   let x=this.rand()*w,y=this.rand()*h
   if(x>w*.24&&x<w*.76&&y>h*.12&&y<h*.87)continue
   this.splashes.push({x,y,s:1+this.rand()**2*4.75*this.scale,t:0,life:.67+this.rand()*1.34})
  }
  let n2=0
  for(let d of this.splashes){
   d.t+=dt
   if(d.t>d.life)continue
   d.y+=dt*d.s*1.96
   d.x+=dt*(d.x/w-.5)*p.v
   this.splashes[n2++]=d
   let alpha=(1-d.t/d.life)*k
   g.globalAlpha=.38*alpha
   g.fillStyle='#304051';g.beginPath();g.ellipse(d.x,d.y,d.s*.87,d.s,0,0,TAU);g.fill()
   g.globalAlpha=.66*alpha
   g.lineWidth=.4+d.s*.143;g.strokeStyle='#dbf1ff';g.beginPath();g.arc(d.x,d.y,d.s*.83,.91,2.64);g.stroke()
   g.fillStyle='white';g.beginPath();g.arc(d.x+d.s*.33,d.y-d.s*.41,d.s*.29,0,TAU);g.fill()
  }
  this.splashes.length=n2
  g.globalAlpha=1
 }
}
