import * as T from 'three'
import {Batch,vertex,vup,vmix,tint} from './geometry.js'
import {cos,sin,abs,max,min,PI,TAU,round,sqrt,mix,rng,smooth,clamp} from './math.js'
const porcelain=0xe5e5dc,white=0xd2d9d9,warm=0xffd4a0,steel=0x909da4,slate=0x3c505c,frost=0xb8d8ee

function glazedBelt({win,metal},pt,span,floors,shade=0x7d939d,seed=2.481){
 for(let k=0;k<span;k++){
  const a=pt(k,0),q=pt(k+1,0),p=pt(k,1),r=pt(k+1,1)
  const columns=max(1,round(Math.hypot(q[0]-a[0],q[2]-a[2])/2.16))
  win.face(q,a,p,r,shade,[0,0,columns,0,columns,floors,0,floors],[1,seed,seed%1])
  metal.beam(a,p,.23,.18,steel,0)
 }
}
function sports(ctx){
 const {item,at,a,b,win,metal,detail,lights}=ctx
 const {w,d,h}=item,rx=w*.48,rz=d*.479,R=rng(379)
 const roof=(u,v)=>{
  const t=2*v-1,x=2*u-1
  const l=rx*(1-.141*t*t),r=rz*(1-.057*x*x)
  // Low central valley and rising edges on the long roofs.
  return at(x*l,39.7-4.61*(1.-x*x)+3.45*t*t,r*t)
 }
 const foot=(u,side)=>{
  const x=(u*2-1)*rx*.775
  return at(x,.29,side*rz*(.823-x*x*.000016))
 }
 const shell=(i,k,z)=>{
  const side=i<2?1:-1
  if(i%2===0)return at((k*2-1)*rx*.7,34*z+.21,side*rz*(.83-(k-.5)**2*.169))
  return at(side*rx*(.78-(k-.5)**2*.134),34*z+.21,(k*2-1)*rz*.78)
 }
 // Plaza, steps, glass curtain and interior arena ring.
 b.ring(at,rx*1.46,rz*1.386,-.44,.13,0xa49f95,68,1,1,2)
 for(let j=0;j<5;j++)b.ring(at,rx*1.266-j*1.2,rz*1.25-j*1.2,.11+j*.192,.326+j*.192,j%2?0xb6b0a6:0xbab9af,72,1,1,2)
 b.ring(at,rx*.8,rz*.792,.25,33.8,0x53636b,48,1,1,2)
 for(let i=0;i<4;i++){
  const P=(k,f)=>shell(i,k/21,f)
  glazedBelt(ctx,P,21,8,0x869da2,45.61)
  for(let j=0;j<21;j++){
   const p=P(j,.03),q=P(j+1,.03)
   for(let k=1;k<7;k+=2){
    const l=P(j,k/7),r=P(j+1,k/7)
    b.beam(l,r,.56,.42,0x9ba7a2,0)
   }
   if(j%4===2){
    const r=P(j,.19),s=P(j+1,.19)
    metal.beam(r,s,2.29,.41,0xb8b8b0)
    lights.beam(vup(r,-.3),vup(s,-.3),2.19,.15,warm,0)
   }
  }
 }
 const bays=7,M=22
 for(let j=0;j<bays;j++){
  const t=j/bays,u=(j+1)/bays
  const left=(j+.21)/bays,right=(j+.8)/bays
  for(let k=0;k<M;k++){
   let v=k/M,n=(k+1)/M
   const pane=(l,r,shade,batch=b,y=0)=>batch.face(vup(roof(l,v),y),vup(roof(r,v),y),vup(roof(r,n),y),vup(roof(l,n),y),shade)
   pane(t,left,white);pane(right,u,white)
   pane(left,right,tint(slate,.876+R()*.292),metal,-.49)
   for(let x of [left,right]){
    const p=roof(x,v),q=roof(x,n)
    b.face(p,q,vup(q,-.88),vup(p,-.88),0xced2cd)
   }
   b.beam(roof(t,v),roof(t,n),.79,.72,porcelain,0)
   metal.beam(roof(left,v),roof(right,v),.24,.23,steel,0)
  }
  for(let side of [-1,1]){
   const point=(x,f)=>{
    let row=(j+x)/bays,r=roof(row,side<0?0:1)
    let damp=abs(2*x-1)
    let base=foot(row,side)
    let g=(1.-damp**4.15)*.806
    const p=vmix(base,r,mix(g,1,f))
    p[1]+=.57*sin(PI*x)
    return p
   }
   for(let i=0;i<18;i++){
    let v=i/18,n=(i+1)/18
    let l=point(v,0),q=point(n,0),p=point(v,1),r=point(n,1)
    b.face(l,q,r,p,tint(porcelain,.883+R()*.099))
    b.face(vup(l,-.27),vup(q,-.27),q,l,0xc9d0ce)
    lights.beam(vup(l,-.32),vup(q,-.32),.24,.18,0xefe3cb,0)
    if(i===0||i===17){
     const foot=point(i===0?0:1,0)
     b.beam(foot,point(i===0?.057:.943,1),2.21,3.61,white,3,1.68)
     b.beam(foot,point(i===0?0:1,1),3.81,3.23,porcelain)
    }
   }
  }
 }
 for(let side of [0,1]){
  const point=(u,f)=>{
   let nearest=abs(2*u-1)
   let p=roof(side,u),q=at((side?1:-1)*rx*.734,.31,(u*2-1)*rz*.822)
   let t=.792*(1-nearest**6.72)
   return vmix(q,p,mix(t,1,f))
  }
  for(let i=0;i<32;i++){
   let u=i/32,v=(i+1)/32
   const p=point(u,0),q=point(v,0)
   b.face(p,q,point(v,1),point(u,1),porcelain)
   b.beam(p,q,.62,.74,0xc7cecf,0)
   lights.beam(vup(p,-.35),vup(q,-.35),.54,.3,0xbbe3ff,0)
  }
 }
}
function natatorium(ctx){
 const {at,item,b,metal,detail,win,lights}=ctx
 const r=item.w/2,d=item.d/2,H=item.h
 const point=(u,v,y=0)=>at((u*2-1)*r,3.9+H*.81*(1-(v*2-1)**2)+y,(v*2-1)*d)
 for(let s of [0,1]){
  const face=(i,h)=>{
   const p=point(s,i/30,-.34)
   return [p[0],p[1]*h,p[2]]
  }
  glazedBelt(ctx,face,30,5,0x9eaeb1,87.47)
  for(let i=0;i<30;i++)b.beam(face(i,1),face(i+1,1),1.5,.95,porcelain,0)
  const side=(i,h)=>point(i/38,s,-3.9*(1-h))
  glazedBelt(ctx,side,38,1)
 }
 const N=15
 for(let i=0;i<N;i++)for(let j=0;j<32;j++){
  let a=i/N,c=(i+.5)/N,d=(i+1)/N,e=j/32,f=(j+1)/32
  b.face(point(a,e),point(c,e,2.04),point(c,f,2.04),point(a,f),porcelain)
  b.face(point(c,e,2.04),point(d,e),point(d,f),point(c,f,2.04),0xcbd0d2)
  metal.face(point((i+.59)/N,e,1.81),point((i+.887)/N,e,.61),point((i+.887)/N,f,.61),point((i+.59)/N,f,1.81),slate)
  if(i%3===1)lights.beam(point(c,e,2.26),point(c,f,2.26),.31,.23,0x93d5d9,0)
 }
}
function diving({at,a,b,win,metal,lights}){
 const W=63,D=48
 b.ring(at,W*1.03,D*1.12,-1.71,.87,0xcac5b4,60,1,1,2)
 for(let j=0;j<2;j++)b.box(at(0,1.06,j?14:-9),j?50:48,.43,21,0x32acd5,a)
 const P=(i,k,w=0)=>{
  let t=PI*(-.381+1.76*i/28),wave=sin(t)
  return at((W*k+w)*cos(t),5.3+10.26*(wave*.5+.5)+4.67*(1-k),D*k*sin(t))
 }
 for(let j=0;j<28;j++){
  let p=P(j,1),q=P(j+1,1)
  b.face(p,P(j,.61),P(j+1,.61),q,j%2?white:porcelain)
  metal.beam(p,P(j,.61),.67,.42,steel,0)
  lights.beam(P(j,.6),P(j+1,.6),.42,.29,0xafd7eb,0)
  for(let k=0;k<6;k++){
   const low=(j,h)=>{const p=P(j,.66+h*.047);p[1]=1.32+h*.91;return p}
   b.face(low(j,k),low(j+1,k),low(j+1,k+1),low(j,k+1),k%2?0xbcc2c5:0x8f9899)
  }
  b.beam(p,[p[0],1,p[2]],.86,.73,white)
 }
}
function circus(ctx){
 const {b,metal,at,lights,label,a,root,item}=ctx
 // Each small triangular bay stands proud of the dome, reflecting a different
 // facet of the environment. Use geodesic subdivisions to avoid polar strips.
 const primitive=new T.IcosahedronGeometry(1,8),v=primitive.attributes.position.array
 const r=26.22,R=rng(7413)
 const point=(i,p=1)=>at(v[i]*r*p,6.22+25.9*v[i+1]*p,v[i+2]*r*p)
 const centre=(i,s)=>at((v[i]+v[i+3]+v[i+6])*r*s/3,6.22+25.9*(v[i+1]+v[i+4]+v[i+7])*s/3,(v[i+2]+v[i+5]+v[i+8])*r*s/3)
 b.ellipsoid(at,r*.988,25.43,r*.988,6.22,0x755339,40,18,-.28,PI*.5)
 for(let i=0;i<v.length;i+=9){
  const z=(v[i+1]+v[i+4]+v[i+7])/3
  if(z<-.184)continue
  const p=centre(i,1.0366),gain=.83+R()*.34
  for(let j=0;j<3;j++){
   const l=vmix(point(i+j*3),p,.052),q=vmix(point(i+(j+1)%3*3),p,.052)
   metal.tri(l,q,p,tint([0xeab976,0xe6b373,0xffda97][j],gain))
   if(j===1&&z>0&&R()<.165)lights.face(l,q,vup(q,.08),vup(l,.08),0xefaf72)
  }
 }
 primitive.dispose()
 b.ring(at,24.3,24.3,-.7,5.5,0xad7741,48)
 b.ring(at,43.9,38.5,-.81,.27,0xb6b4aa,56,1,1,2)
 b.ring(at,40.4,35.4,.24,.44,0xb1a498,56,1,1,2)
 const lobby=vertex(...at(16.1,0,.3),a)
 glazedBelt(ctx,(i,t)=>lobby(19.32*cos(i*TAU/64),.36+7.55*t,25.44*sin(i*TAU/64)),64,2,0xb0b7b3,5.39)
 for(let j=0;j<4;j++){
  b.ring(lobby,19.96+j*.4,25.6+j*.5,.32+j*.125,.46+j*.125,0xbbaea1,52,1,1,2)
 }
 const canopy=(rx,rz,dy,u,h,colour,mat=metal)=>mat.ring(lobby,rx,rz,dy,dy+h,colour,64,1,u,2)
 canopy(21,26.2,6.14,.95,.93,0xb9a183)
 canopy(22.82,27.84,7,.902,1.99,0xd7b484)
 canopy(23,28,8.76,1,.34,0xf8c781,lights)
 canopy(23.04,28.12,9.02,1,.4,0xd8c8a0)
 canopy(19.48,24.03,9.32,1,3.14,0xa08762)
 canopy(19.62,24.16,11.03,.99,.42,0xf2b85e,lights)
 canopy(19.75,24.29,12.38,1,.38,0xe8ce98)
 for(let index=0;index<40;index++){
  let u=index*TAU/40
  if(cos(u)<-.5)continue
  let x=20.24*cos(u),z=25.89*sin(u)
  metal.pipe(lobby(x,.65,z),lobby(x,6.98,z),.144,0x867b60,6)
  if(index%4===0)lights.pipe(lobby(x,.86,z),lobby(x,6.88,z),.15,0xffd4a3,6)
 }
 label(root,'上 海 马 戏 城',lobby(23.24,8.29,0),10.54,1.34,a-PI/2,'#fff5d2')
}
export const venues={orientalSports:sports,aquatics:natatorium,diving,circus}

