import * as THREE from 'three'
import {cos,sin,hypot,sqrt,max,min,abs,clamp,TAU,PI,mix} from './math.js'

const cache=new Map()
export function tint(hex,gain=1){
 if(Array.isArray(hex))return gain===1?hex:hex.map(t=>t*gain)
 if(!cache.has(hex)){
  let col=new THREE.Color(hex);cache.set(hex,[col.r,col.g,col.b])
 }
 const rgb=cache.get(hex)
 return gain===1?rgb:[rgb[0]*gain,rgb[1]*gain,rgb[2]*gain]
}
export const vadd=(a,b,f=1)=>[a[0]+b[0]*f,a[1]+b[1]*f,a[2]+b[2]*f]
export const vsub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
export const vcross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
export const vnorm=a=>{const u=1/(hypot(...a)||1);return [a[0]*u,a[1]*u,a[2]*u]}
export const normal=(a,b,c)=>vnorm(vcross(vsub(b,a),vsub(c,a)))
export const vmix=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
export const vup=(a,y)=>[a[0],a[1]+y,a[2]]
export const scale=(a,k)=>[a[0]*k,a[1]*k,a[2]*k]
export const vertex=(x,y,z,a=0)=>{
 const c=cos(a),h=sin(a)
 return (dx,dy,dz)=>[x+c*dx-h*dz,y+dy,z+h*dx+c*dz]
}
const fullUV=[0,0,1,0,1,1,0,1]
const normals=[[0,1,0],[0,-1,0]]
export class Batch{
 constructor(extra=false){
  this.P=[];this.N=[];this.C=[];this.U=[];this.I=[]
  this.E=extra?[]:null
 }
 get count(){return this.P.length/3}
 face(a,b,c,d,col=0xffffff,uv=fullUV,attrs=null,norm=null){
  if(typeof __QA__!=='undefined'&&__QA__&&!(isFinite(a[0]+a[1]+a[2]+b[0]+b[1]+b[2]+c[0]+c[1]+c[2])))throw Error('Invalid triangle '+JSON.stringify([a,b,c]))
  let i=this.count,nn=norm||normal(a,b,c),color=tint(col)
  this.P.push(...a,...b,...c)
  this.N.push(...nn,...nn,...nn)
  this.C.push(...color,...color,...color)
  this.U.push(uv[0],uv[1],uv[2],uv[3],uv[4],uv[5])
  this.I.push(i,i+1,i+2)
  if(d){
   this.P.push(...d);this.N.push(...nn);this.C.push(...color)
   this.U.push(uv[6],uv[7]);this.I.push(i,i+2,i+3)
  }
  if(this.E){
   if(attrs&&attrs.length>3)this.E.push(...attrs)
   else{
    attrs=attrs||[0,0,0]
    for(let j=0;j<(d?4:3);j++)this.E.push(...attrs)
   }
  }
 }
 tri(a,b,c,col){this.face(a,b,c,null,col)}
 box(p,w,h,d,col,a=0){
  const at=vertex(...p,a),x=w/2,y=h/2,z=d/2
  this.block([at(-x,-y,z),at(x,-y,z),at(x,y,z),at(-x,y,z)],
   [at(-x,-y,-z),at(x,-y,-z),at(x,y,-z),at(-x,y,-z)],col)
 }
 block(l,r,col,caps=3){
  if(caps&1)this.face(l[0],l[1],l[2],l[3],col)
  if(caps&2)this.face(r[1],r[0],r[3],r[2],col)
  for(let i=0;i<4;i++){
   let j=(i+1)%4
   this.face(l[i],r[i],r[j],l[j],col)
  }
 }
 beam(a,b,w,h,col,caps=3,scale2=1){
  const v=vnorm(vsub(b,a))
  const r=abs(v[1])>.999?[1,0,0]:vnorm([-v[2],0,v[0]])
  const u=vnorm(vcross(r,v))
  function end(p,k){
   const l=vadd(p,r,-w*.5*k),q=vadd(p,r,w*.5*k),n=h*.5*k
   return [vadd(l,u,-n),vadd(q,u,-n),vadd(q,u,n),vadd(l,u,n)]
  }
  this.block(end(a,1),end(b,scale2),col,caps)
 }
 pipe(a,b,radius,col,n=8,r2=radius,caps=0){
  const v=vnorm(vsub(b,a))
  const r=abs(v[1])>.999?[1,0,0]:vnorm([-v[2],0,v[0]])
  const u=vnorm(vcross(r,v))
  let pa,pb
  for(let i=0;i<=n;i++){
   const t=TAU*i/n,ax=vadd(scale(r,cos(t)),u,sin(t))
   const qa=vadd(a,ax,radius),qb=vadd(b,ax,r2)
   if(i){
    this.face(pa,pb,qb,qa,col)
    if(caps&1)this.tri(a,pa,qa,col)
    if(caps&2)this.tri(b,qb,pb,col)
   }
   pa=qa;pb=qb
  }
 }
 ring(at,rx,rz,y0,y1,col,n=24,endScale=1,startScale=1,caps=0){
  let last0,last1
  for(let i=0;i<=n;i++){
   let t=TAU*i/n,x=rx*cos(t),z=rz*sin(t)
   let p=at(x*startScale,y0,z*startScale),q=at(x*endScale,y1,z*endScale)
   if(i){
    this.face(last0,last1,q,p,col)
    if(caps&1)this.tri(at(0,y0,0),last0,p,col)
    if(caps&2)this.tri(at(0,y1,0),q,last1,col)
   }
   last0=p;last1=q
  }
 }
 ellipsoid(at,rx,ry,rz,cy,col,n=20,layers=10,lo=-PI/2,hi=PI/2){
  for(let j=0;j<layers;j++){
   let t=mix(lo,hi,j/layers),u=mix(lo,hi,(j+1)/layers)
   this.ring(at,rx,rz,cy+sin(t)*ry,cy+sin(u)*ry,col,n,max(.0001,cos(u)),max(.0001,cos(t)))
  }
 }
 polygon(ring,y,color,scale=1){
  const pts=ring.map(p=>new THREE.Vector2(p[0],p[1]))
  const ix=THREE.ShapeUtils.triangulateShape(pts,[])
  for(let t of ix){
   const a=ring[t[2]],b=ring[t[1]],c=ring[t[0]]
   this.face([a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],null,color,[a[0]/scale,a[1]/scale,b[0]/scale,b[1]/scale,c[0]/scale,c[1]/scale],null,normals[0])
  }
 }
 geometry(){
  const g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.Float32BufferAttribute(this.P,3))
  g.setAttribute('color',new THREE.Float32BufferAttribute(this.C,3))
  g.setAttribute('normal',new THREE.Float32BufferAttribute(this.N,3))
  g.setAttribute('uv',new THREE.Float32BufferAttribute(this.U,2))
  if(this.E)g.setAttribute('extra',new THREE.Float32BufferAttribute(this.E,3))
  g.setIndex(this.I);g.computeBoundingSphere()
  return g
 }
 add(group,mat,{cast=false,receive=false,layer=0,order=0,name=''}={}){
  if(!this.count)return null
  const mesh=new THREE.Mesh(this.geometry(),mat)
  mesh.castShadow=cast;mesh.receiveShadow=receive;mesh.renderOrder=order
  mesh.layers.set(layer);mesh.name=name
  group.add(mesh)
  return mesh
 }
}
export function release(root){
 root.traverse(o=>{
  if(o.isInstancedMesh)o.dispose()
  if(o.geometry&&!o.userData.keep)o.geometry.dispose()
  if(o.userData.ownMat){o.material?.map?.dispose();o.material?.dispose()}
 })
 root.removeFromParent()
}
export function canvasTexture(w,h,paint,space=THREE.SRGBColorSpace){
 const c=document.createElement('canvas');c.width=w;c.height=h
 const ctx=c.getContext('2d');paint(ctx,w,h)
 let tex=new THREE.CanvasTexture(c);tex.colorSpace=space;tex.anisotropy=4
 return tex
}
export function glowTexture(hard=.14){
 return canvasTexture(128,128,(ctx,w,h)=>{
  const g=ctx.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#fff');g.addColorStop(hard,'rgba(255,255,255,.61)')
  g.addColorStop(.44,'rgba(255,255,255,.13)');g.addColorStop(1,'rgba(255,255,255,0)')
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 })
}
