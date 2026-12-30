import * as T from 'three'
import {Batch,tint,vertex,vadd,vup,vsub,vnorm,vcross,vmix} from './geometry.js'
import {floor,sin,cos,TAU,PI,abs,pick,max,min,rng,step} from './math.js'
import {detailsLayer} from './materials.js'
export function expoHill(at,item,m,group,nearest){
 const {w,d,h,id}=item
 const R=rng(id==='twinEast'?8452:62448)
 const slope=new Batch(),stone=new Batch(),foliage=new Batch(),rail=new Batch()
 const rx=w*.48,rz=d*.451,n=96,count=47
 function point(t,u){
  const q=(1-u)*(.905+.089*sin(3*t)+.046*cos(7*t))
  let y=h*(1.015-(1-u)**1.39)+sin(t*3+u)*sin(u*PI)*2.65
  y+=sin(11*t+u*4.82)*sin(u*PI)*1.02
  y+=sin(14*t-7*u)*sin(u*PI)*.39
  return at(rx*cos(t)*q,y-.33,rz*sin(t)*q)
 }
 const green=[0x527547,0x527345,0x587841,0x537446]
 // Reduce artificial edges with smoothed surface normals and ground texture.
 for(let i=0;i<n;i++)for(let j=0;j<count;j++){
  const t=i/n*TAU,u=j/count,t1=t+TAU/n,u1=(j+1)/count
  const a=point(t,u),b=point(t1,u),c=point(t1,u1),e=point(t,u1)
  let col=pick(R,green)
  slope.face(a,e,c,b,col)
  let normals=[a,e,c,b].map((p,k)=>{
   const v=k===0||k===3?u:u1,x=k<2?t:t1
   let g=vnorm(vcross(vsub(point(x,v+.002),point(x,v-.002)),vsub(point(x+.002,v),point(x-.002,v))))
   return g[1]<0?g.map(z=>-z):g
  })
  slope.N.splice(slope.N.length-12,12,...normals.flat())
 }
 // Following the contour, each path has edging and occasional sections of handrail.
 const foot=(t,j)=>.153+.258*j+.062*sin(3*t+j*2.3)+.028*cos(t*6)
 for(let j=0;j<3;j++){
  for(let i=0;i<206;i++){
   const t=i/206*TAU,b=(i+1)/206*TAU
   let x=foot(t,j),z=foot(b,j)
   const path=(q,u)=>vup(point(q,u),.34)
   const p=path(t,x),r=path(b,z)
   stone.face(p,path(t,x+.021),path(b,z+.021),r,0xaf9b82)
   if(i%51<20){
    rail.beam(p,vup(p,.93),.088,.091,0x86715b)
    rail.beam(vup(p,.93),vup(r,.93),.096,.118,0xb1997d,0)
   }
  }
 }
 const palette=[0xced19b,0xb8c596,0x839d69,0xc6d599,0xadc280]
 for(let i=0;i<1830;i++){
  let t=TAU*R(),u=1.-Math.sqrt(R())
  if([0,1,2].some(j=>abs(u-foot(t,j)-.009)<.022)||u>.92)continue
  let p=point(t,u),ht=2.1+R()*5.85
  let f=nearest(p[0],p[2])
  if(f&&f.dist<26)continue
  const col=tint(pick(R,palette),.75+R()*.46)
  const atlas=[0,0,0,1,2,3][floor(R()*6)],U=atlas%2*.5+.006,V=atlas>1?.006:.506
  let yaw=TAU*R(),a=vertex(...p,yaw)
  for(let k=0;k<4;k++){
   let phi=PI*k*.5,c=cos(phi),s=sin(phi)
   let r=ht*(.31+R()*.25),h1=ht*(.70+R()*.37)
   let base=vup(p,-.61),top=a(r*c,h1,r*s)
   let f=[s*r,0,-c*r],n=[c*.48,.877,s*.48]
   foliage.face(vadd(base,f,-1),vadd(base,f),vadd(top,f),vadd(top,f,-1),col,[U,V,U+.488,V,U+.488,V+.488,U,V+.488],null,n)
  }
 }
 const terrace=vertex(...point(.36,.995))
 stone.ring(terrace,8,7,-2.44,.76,0xaca594,24,1,1,2)
 for(let j=0;j<24;j++){
  const v=i=>terrace(7.88*cos(i/24*TAU),.77,6.88*sin(i/24*TAU))
  rail.beam(v(j),vup(v(j),1.17),.11,.13,0x5d6159)
  rail.beam(vup(v(j),1.13),vup(v(j+1),1.13),.134,.111,0x66675d,0)
 }
 if(id==='twinEast'){
  stone.box(terrace(0,1.83,0),7.49,2.33,4.84,0x898574)
  stone.box(terrace(0,3.15,0),9.39,.36,6.18,0xb0aea1)
 }
 slope.add(group,m.grass,{receive:true})
 stone.add(group,m.solid)
 foliage.add(group,new T.MeshLambertMaterial({map:m.tex.canopy,side:T.DoubleSide,vertexColors:true,alphaTest:.38}),{layer:detailsLayer})
 rail.add(group,m.flat,{layer:detailsLayer})
}
