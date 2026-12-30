import {vertex,vup,vmix,tint} from './geometry.js'
import {cos,sin,abs,max,min,round,PI,TAU,mix,clamp,rng,hypot} from './math.js'
import {project} from './road.js'

const pearl=0xcec9c1,silver=0x94a3a9,blue=0x7aa1c2,ink=0x2b3b48,night=0xffdeaf
function facade(wins,pt,from,to,width,color,id,type=2){
 const l=-width/2,r=width/2,n=round(width/1.94),m=round((to-from)/3.89)
 wins.face(pt(l,from,0),pt(r,from,0),pt(r,to,0),pt(l,to,0),color,[0,0,n,0,n,m,0,m],[type,id,id%1])
}
function faces(ctx,scale,fn,turn=0){
 const {item,a}=ctx
 const [x,z]=project(item.lon,item.lat)
 for(let i=0;i<4;i++){
  const w=(i%2?item.d:item.w)*scale,d=(i%2?item.w:item.d)*scale
  const ang=a+turn+i*PI*.5
  const t=vertex(x,0,z,ang)
  fn((x,y,u=0)=>t(x,y,d*.5+u),w,i,ang)
 }
}
function tomorrow(ctx){
 const {b,metal,lights,win,at,item,a}=ctx,H=284.6
 faces(ctx,1,(P,w,i,ang)=>{
  facade(win,P,7,170,w,0x8e9fae,3.65)
  b.beam(P(-w*.5,6),P(-w*.5,169),2.8,2.4,0xced1cf)
  for(let k=-5;k<=5;k++){
   let x=k*w/11
   const m=abs(x)/w,hh=140+m*57
   b.beam(P(x,3,.4),P(x,hh,.4),.49,.66,k%3?0xa3a4a2:0xe1dcd1,0)
   if(k%3===0)lights.beam(P(x,3,.87),P(x,hh,.87),.22,.29,night,0)
  }
  for(let h=11;h<158;h+=3.87){
   const width=w*(.49-.28*clamp((h-140)/31))
   b.beam(P(-width,h,.12),P(width,h,.12),.45,.29,0xb9b9b1,0)
  }
  for(let side of [-1,1]){
   let p=P(side*w*.488,170,.7),q=P(side*w*.488,143,.7),r=P(0,140,1.41),tip=P(0,170,7.3)
   metal.face(p,tip,r,q,0x8394a4)
   b.beam(p,r,1.83,1.87,0xccc9c3,0)
   lights.beam(vup(p,.86),vup(r,.73),.43,.51,0xffd9b4,0)
  }
 })
 faces(ctx,.993,(P,w,i,ang)=>{
  const ledge=w*.49
  facade(win,P,166,244,w,0x708fb2,18.54)
  for(let r of [-1,1]){
   const a=P(ledge*r,165,.27),p=P(ledge*r,244,.27),q=P(ledge*r*.964,247,.27),t=at(0,H,0)
   b.beam(a,p,1.54,1.47,0xdbd7ca)
   metal.tri(q,P(r*1.56,247,.33),t,0x647c9b)
   b.beam(p,t,2.41,2.9,0xd1d2cf,3,.165)
   lights.beam(P(ledge*r,173,.99),P(ledge*r,244,.94),.5,.47,0xf5e0be,0)
   lights.beam(P(ledge*r,245,1.27),t,.72,.69,0xffeece,0)
  }
  for(let k=-4;k<=4;k++)b.beam(P(w*k/10,167,.25),P(w*k/10,245,.25),k%2?.36:.73,.56,silver,0)
  for(let j=0;j<21;j++){
   const y=165+j*3.94
   b.beam(P(-ledge,y,.14),P(ledge,y,.14),.64,j%5?.35:1.06,0xa7b5bb,0)
  }
  b.beam(P(-ledge,245),P(ledge,245),1.6,3.75,pearl)
  lights.beam(P(-ledge,246,.97),P(ledge,246,.97),.32,.41,0xe8c795,0)
  metal.tri(P(0,247,.45),P(2.87,247,.46),at(0,282,0),0x44516a)
 },PI/4)
 lights.box(at(0,H,0),.84,1,.91,0xff4f21)
}
function newBund(ctx){
 const {b,metal,win,lights,at,a,item}=ctx
 const {w,d,h}=item
 faces(ctx,1,(P,W,i,ang)=>{
  facade(win,P,1,h-1.2,W,0x6a8194,8.24)
  // The vertical fins fork near the crown like the branches of a tree.
  const n=18
  for(let k=0;k<=n;k++){
   let x=W*(k/n-.5)
   const hh=213+17*sin(k*1.95+i)
   const start=P(x,.25,.38),fork=P(x,hh,.68)
   const col=k%4===2?0xb4a894:0xddd6c9
   b.beam(start,fork,.69,.78,col,0)
   let u=x
   for(let j=0;j<5;j++){
    const side=(k%2?1:-1)*(j%2?1:-1)
    let v=k===0||k===n?x:x+side*(W/n)*(.157+.294*sin(k*.831+j))
    const y=mix(hh,h,j/5),ny=mix(hh,h,(j+1)/5)
    b.beam(P(u,y,.67),P(v,ny,.77),.688,.716,col,0)
    if(j>0&&(j+k)%4===1){
     let other=k<n?v+W/n:v-W/n
     metal.beam(P(u,y,.54),P(other,ny,.71),.35,.4,pearl,0)
    }
    if(k%3===0)lights.beam(P(u,y,1.07),P(v,ny,1.11),.29,.32,night,0)
    u=v
   }
   if(k%5===0)lights.beam(P(x,46,.91),P(x,hh,1.09),.241,.216,0xf1c899,0)
  }
  for(let y=35;y<h-11;y+=49)metal.beam(P(-W*.5,y,.11),P(W*.5,y,.11),.62,1.46,0x4b5a67,0)
  metal.beam(P(-W*.5,h-1.51),P(W*.5,h-1.51),1.31,2.17,0xaba596)
  lights.beam(P(-W*.5,h-.32,.39),P(W*.5,h-.32,.39),.41,.43,0xf4d9a7,0)
 })
 b.box(at(0,h-1.65,0),w,1.61,d,0x727e83,a)
 b.box(at(0,h-.34,0),w*.69,1.18,d*.59,0x8a9495,a)
}
function sk(ctx){
 const {b,metal,win,lights,at,a,item,label,root}=ctx
 const {w,d,h}=item
 b.box(at(0,5.5,0),w*1.11,11.22,d*1.138,0x536370,a)
 const rand=rng(519)
 faces(ctx,.975,(P,W,i,ang)=>{
  facade(win,P,.3,h-3,W,0x6b92b7,17.71)
  for(let j=-5;j<=5;j++){
   b.beam(P(W*j/11,.09,1.34),P(W*j/11,19,1.31),.85,.84,pearl)
  }
  // Blue-black vision glass alternates with pleated silver spandrels.
  let n=14,rows=24
  for(let j=0;j<rows;j++){
   const y=19+j*(h-19)/rows,len=(h-19)/rows
   const gray=tint(0xeeeae3,1-.13*rand())
   const span=W/n
   for(let k=0;k<n;k++){
    const x=W*(k/n-.5),m=x+span*.5
    const p=P(x,y+len*.077,.319),q=P(m,y+len*.413,1.24),r=P(x+span,y+len*.077,.319)
    const l=P(x,y+len*.658,.41),u=P(m,y+len*.821,1.158),s=P(x+span,y+len*.658,.41)
    b.face(p,q,u,l,gray);b.face(q,r,s,u,tint(gray,.749))
    if(k%3===1&&i%2)metal.beam(q,u,.218,.25,pearl)
    if(j===rows-1){
     b.face(l,u,P(m,h,1.18),P(x,h,.32),gray)
     b.face(u,s,P(x+span,h,.32),P(m,h,1.18),tint(gray,.77))
    }
   }
   if(j%4===1)lights.beam(P(-W*.5,y,.7),P(W*.5,y,.7),.22,.23,0xbdd6fb,0)
  }
  b.beam(P(-W*.5,0,.52),P(-W*.5,h,.52),1.18,1.23,0xe0ded9)
  if(i%2===0)label(root,'SK',P(W*.306,h-4.18,1.77),9.16,5.7,ang,'#ea4022')
 })
 b.box(at(0,h-.44,0),w*.96,.69,d*.964,silver,a)
 b.box(at(0,h+.82,0),w*.7,1.9,d*.57,slate,a)
 lights.box(at(0,h+2.11,0),.91,.99,.98,0xff4b27)
}
const slate=0x404851
export const towers={sk,newBund,tomorrow}

