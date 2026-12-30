// Store street fixtures as compact construction records. Expand only the
// neighbourhood in view. A sector can be revisited in either direction.
import * as T from 'three'
import {Batch,normal,tint,release} from './geometry.js'

class Solid extends Batch {
 constructor(vertices,indices){
  super()
  this.P=new Float32Array(vertices*3)
  this.N=new Int8Array(vertices*3)
  this.C=new Uint8ClampedArray(vertices*3)
  this.I=vertices>65534?new Uint32Array(indices):new Uint16Array(indices)
  this.n=0;this.k=0
 }
 get count(){return this.n}
 face(a,b,c,d,col){
  let n=normal(a,b,c),rgb=tint(col),start=this.n
  let i=start*3,j=this.k
  const nx=Math.round(127*n[0]),ny=Math.round(127*n[1]),nz=Math.round(127*n[2])
  const r=rgb[0]*255,g=rgb[1]*255,blue=rgb[2]*255
  for(let t=0;t<(d?4:3);t++){
   const p=t===0?a:t===1?b:t===2?c:d
   this.P[i]=p[0];this.P[i+1]=p[1];this.P[i+2]=p[2]
   this.N[i]=nx;this.N[i+1]=ny;this.N[i+2]=nz
   this.C[i]=r;this.C[i+1]=g;this.C[i+2]=blue
   i+=3
  }
  this.I[j]=start;this.I[j+1]=start+1;this.I[j+2]=start+2
  this.k+=3;this.n+=3
  if(d){
   this.I[j+3]=start;this.I[j+4]=start+2;this.I[j+5]=start+3
   this.k+=3;this.n++
  }
 }
 geometry(){
  if(this.n*3!==this.P.length||this.k!==this.I.length)throw Error('Sector tessellation mismatch')
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(this.P,3))
  g.setAttribute('color',new T.BufferAttribute(this.C,3,true))
  g.setAttribute('normal',new T.BufferAttribute(this.N,3,true))
  g.setIndex(new T.BufferAttribute(this.I,1));g.computeBoundingSphere()
  return g
 }
}
const ncap=c=>(c&1)+(c>>1&1)
export class Sector {
 constructor(){
  this.data=[];this.vertices=0;this.indices=0;this.mesh=null
 }
 record(type,col,p,nq,nt=0){
  this.data.push(type,...tint(col),...p)
  this.vertices+=nq*4+nt*3
  this.indices+=nq*6+nt*3
 }
 box(p,w,h,d,col,a=0){
  this.record(0,col,[...p,w,h,d,a],6)
 }
 beam(a,b,w,h,col,caps=3,scale=1){
  this.record(1,col,[...a,...b,w,h,caps,scale],4+ncap(caps))
 }
 pipe(a,b,r,col,n=8,r2=r,caps=0){
  this.record(2,col,[...a,...b,r,n,r2,caps],n,n*ncap(caps))
 }
 face(a,b,c,d,col){
  if(d)this.record(3,col,[...a,...b,...c,...d],1)
  else this.record(4,col,[...a,...b,...c],0,1)
 }
 polygon(...args){Batch.prototype.polygon.call(this,...args)}
 finish(root,material,options){
  this.data=Float32Array.from(this.data)
  this.root=root;this.mat=material;this.options=options
  // Offline validation walks all sectors, including hidden ones.
  if(typeof window==='undefined')this.show(true)
  return this
 }
 show(visible,keep=false){
  if(!this.vertices)return
  if(this.mesh){
   this.mesh.visible=visible
   if(!visible&&!keep&&typeof window!=='undefined'){
    release(this.mesh);this.mesh=null
   }
   return
  }
  if(!visible)return
  const v=this.data,g=new Solid(this.vertices,this.indices)
  let i=0
  const vec=()=>[v[i++],v[i++],v[i++]]
  while(i<v.length){
   const code=v[i++],col=vec()
   if(code===0)g.box(vec(),v[i++],v[i++],v[i++],col,v[i++])
   else if(code===1)g.beam(vec(),vec(),v[i++],v[i++],col,v[i++],v[i++])
   else if(code===2)g.pipe(vec(),vec(),v[i++],col,v[i++],v[i++],v[i++])
   else g.face(vec(),vec(),vec(),code===3?vec():null,col)
  }
  this.mesh=g.add(this.root,this.mat,this.options)
 }
}
