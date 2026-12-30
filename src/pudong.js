import {Batch,vertex,tint,vmix,vup} from './geometry.js'
import {project} from './road.js'
import {abs,max,min,round,floor,cos,sin,sqrt,mix,PI,TAU,D2R,clamp} from './math.js'
const stainless=0xafbfce, silver=0x8c9fb2,black=0x273748,blue=0x60acfd,gold=0xe6aa65
const facade=(b,a,z,q,t,col,id=10,u=0,step=1.69)=>{
 const x=u+Math.hypot(z[0]-a[0],z[2]-a[2])/step
 const e=a[1]/3.9,r=t[1]/3.9
 b.face(a,z,q,t,col,[u,e,x,e,x,r,u,r],[2,id,id%1])
 return x
}
function shanghaiTower({b,metal,lights,win,item}){
 const [x,z]=project(item.lon,item.lat)
 // Rounded triangular double skin. The upper wind screen has an open seam.
 const center=vertex(x,0,z),N=60,rad=t=>50.14*(1-.53*t)
 const outer=(i,y,d=0)=>{
  const t=min(1,y/606),a=TAU*i/N
  const radius=(rad(t)+d)*(1+.104*cos(3*a)+.026*cos(6*a))
  const v=a+.465+2.0944*t
  return center(radius*cos(v),y,radius*sin(v))
 }
 for(let j=0;j<67;j++){
  const y=590*j/67,ny=590*(j+1)/67
  let u=0
  for(let i=0;i<N;i++){
   const p=outer(i,y),q=outer(i+1,y),top=outer(i,ny),end=outer(i+1,ny)
   const h=(i+4)%20,k=(.88+.126*cos(i*TAU/20-.27))*(h===4?.469:h===5?.675:1)
   u=facade(win,q,p,top,end,tint(0x6a96b1,k),12.72,u,1.89)
   if(h===4){
    b.beam(outer(i,y,.4),outer(i,ny,.4),1.05,1.31,0x93b6c8,0)
    lights.beam(outer(i,y,1.43),outer(i,ny,1.43),.82,.84,0x86d8ff,0)
   }
  }
 }
 // Refuge floors and mechanical bands divide the glass into vertical zones.
 for(let y of [55,118,209,286,359,429,496,548,581]){
  for(let i=0;i<N;i++){
   const ribbon=(batch,h,sz,d,c)=>batch.face(outer(i,h,d),outer(i,h+sz,d),outer(i+1,h+sz,d),outer(i+1,h,d),c)
   ribbon(b,y-2.26,3.27,.47,black);ribbon(metal,y-.1,.94,.65,stainless)
   ribbon(lights,y+.3,.72,.88,0x75b4df)
  }
 }
 b.ring(center,19,19,579,604,0x405768,48,.91,1,2)
 for(let i=0;i<N;i++){
  const height=j=>625.8+6.18*cos(j/N*TAU+.82)
  const base=outer(i,590),next=outer(i+1,590),p=outer(i,height(i),.27),q=outer(i+1,height(i+1),.27)
  if(i===48||i===49)continue
  facade(win,next,base,p,q,0x89a9b8,44.7,i*2)
  lights.beam(vup(p,.24),vup(q,.24),1.45,1.63,0x8fcaf4,0)
  metal.beam(base,p,.42,.38,stainless,0)
 }
 for(let j of [1,17,33,49]){
  const p=outer(j,632);lights.box(p,1.31,1.48,1.39,0xfb5945)
 }
}
function financialCentre({b,metal,lights,win,item}){
 const [x,z]=project(item.lon,item.lat)
 const point=vertex(x,0,z,-50*D2R)
 // A square plan is cut by two gently curving faces. Above the two
 // shoulders, the opening carries through the entire depth of the tower.
 const shell=(y,k=.0)=>{
  const r=42.42+k,s=r-33.73*(y/430)**1.245
  return [[-r,0],[-r+s,s],[r-s,s],[r,0],[r-s,-s],[-r+s,-s]].map(([u,v])=>point(u,y,v))
 }
 for(let j=0;j<44;j++){
  const y=430*j/44,ny=430*(j+1)/44
  const p=shell(y),q=shell(ny)
  for(let k=0;k<6;k++){
   const f=(k+1)%6,diag=k===1||k===4
   facade(win,p[k],p[f],q[f],q[k],diag?0x5c81a8:0x7397ae,32.41+k*.013,0,1.71)
   metal.beam(p[k],q[k],1.18,.94,0xb4cbde,0)
   if(k!==3&&k!==0)lights.beam(shell(y,.76)[k],shell(ny,.76)[k],.73,.82,0x86cdff,0)
   if(j%5===3)b.beam(p[k],p[f],.96,.9,0x465a6a,0)
  }
 }
 const post=(s,y,x)=>{
  const t=(y-430)/62,h=8.79-.69*t
  return [[42.42,0],[42.42-h,h],[x,h],[x,-h],[42.42-h,-h]].map(([r,v])=>point(s*r,y,s*v))
 }
 for(let l of [-1,1]){
  let low=post(l,430,16.9),top=post(l,492,23.6)
  for(let k=0;k<5;k++){
   const j=(k+1)%5
   facade(win,low[j],low[k],top[k],top[j],k===2?0x405069:0x7896b0,99.31)
   metal.beam(low[k],top[k],1.31,1.35,stainless,0)
   if(k===3||k===2)lights.beam(low[k],top[k],1.73,1.71,0xbcd7ff,0)
   b.tri(top[k],top[j],point(l*34,492,0),silver)
  }
  facade(win,point(-22.1,470,l*8.51),point(22.1,470,l*8.51),point(23.7,492,l*8.12),point(-23.7,492,l*8.12),0x86a4be,18.74)
  lights.beam(point(-33,492,l*8.52),point(33,492,l*8.52),1.64,1.53,0xb2dfff,0)
 }
 b.box(point(0,481,0),45,21.94,15.94,0x31475b,-50*D2R)
 metal.box(point(0,430,0),36,1.9,17.46,0xb8cad5,-50*D2R)
 lights.box(point(0,470,0),46,1.46,17.76,0xb5deff,-50*D2R)
}
function goldenProsperity({b,metal,lights,win,item}){
 const [x,z]=project(item.lon,item.lat),at=vertex(x,0,z)
 // Broad cruciform base changes to an eight-ribbed crown and tapering spire.
 const storeys=[0,58,110,155,196,233,263,289,311,330,346,359,370,378.5]
 for(let j=0;j<storeys.length-1;j++){
  const low=storeys[j],high=storeys[j+1]
  const r=37.75-j*1.35-max(0,j-8)*.94
  const P=(i,y,d=0)=>at((r+d)*cos(TAU*i/8+PI/8),y,(r+d)*sin(TAU*i/8+PI/8))
  for(let k=0;k<8;k++){
   const i=k+1
   facade(win,P(i,low),P(k,low),P(k,high),P(i,high),0x758997,51.1643+k*.032)
   const t=i*PI/4,reach=k%2===1?1.071:1.145,a=vertex(x,0,z,t)
   b.box(a(r*(reach-.192),.5*(low+high),0),.285*r,.96+high-low,max(r*.329,5.1),0x495867,t)
   for(let s of [-1,1]){
    metal.beam(a(r*(reach-.056),low,s*r*.163),a(r*(reach-.056),high,s*r*.163),1.39,1.27,0xc5c4b8,0)
   }
   metal.beam(P(i,low,.4),P(i,high+.72,.4),1.43,1.28,stainless,0)
   b.beam(P(i,high),P(k,high),2.21,2.27,0xa7a5a0,0)
   lights.beam(P(i,high+.53,1.23),P(k,high+.53,1.23),1.15,1.08,0xf3b56b,0)
   if(k%2)lights.beam(a(r*(reach-.028),low,0),a(r*(reach-.028),high,0),1.16,.87,gold,0)
  }
  b.ring(at,r,r,high-2,high,0x4c5d67,8,1,1,2)
 }
 metal.pipe(at(0,373,0),at(0,397,0),14.28,0x9f9e9b,8,4.4)
 b.pipe(at(0,391,0),at(0,420.5,0),2.86,stainless,8,1.05)
 for(let i=0;i<8;i++){
  const k=TAU*i/8
  metal.beam(at(21*cos(k),356,21*sin(k)),at(3.6*cos(k),395,3.6*sin(k)),1.72,1.89,0xbab4a7)
 }
 lights.box(at(0,421,0),1.78,1.52,1.86,0xeb4124)
}
function orientalPearl({b,metal,lights,win,at}){
 const radial=(i,r,h,n=3)=>at(cos(TAU*i/n)*r,h,sin(TAU*i/n)*r)
 b.ring(at,45,45,0,11,0x919da4,36,1,1,2)
 for(let j=0;j<3;j++){
  b.pipe(radial(j,12,0),radial(j,12,284),4.6,0xdedbcf,14)
  b.pipe(radial(j,47.7,.3),radial(j,11.4,94),4.59,0xbfc5c9,10)
  for(let y=117;y<262;y+=9){
   metal.pipe(radial(j,12,y),radial(j,12,y+.76),4.81,0x98a2a6,9)
   lights.beam(radial(j,17.18,y),radial(j,17.18,y+9),1.32,1.35,0xf2bce4,0)
  }
 }
 b.pipe(at(0,279,0),at(0,350,0),5.18,stainless,12)
 b.pipe(at(0,349,0),at(0,468,0),3.11,0xe5dfc9,9,.81)
 for(let h=361;h<464;h+=8.9)b.pipe(at(0,h,0),at(0,h+4.2,0),3.29-(h-361)*.017,0x943842,10)
 for(let [y,r] of [[96.4,24.5],[275,21.84],[347.7,8.1]]){
  const N=32,H=18
  for(let j=0;j<H;j++){
   const theta=(j/H-.5)*PI,phi=theta+PI/H
   for(let i=0;i<N;i++){
    const p=(t,k)=>radial(i+k,cos(t)*r,sin(t)*r+y,N)
    const c=abs(j-8.5)<.99?0x2a3744:j%6===0?0xb6afad:0xb12e53
    metal.face(p(theta,0),p(phi,0),p(phi,1),p(theta,1),tint(c,.88+.26*cos(i*3+j*.71)))
    if(j%3===1)lights.beam(p(phi,0),p(phi,1),.69,.84,0xf83985,0)
    if(i%4===0)b.beam(p(theta,0),p(phi,0),.38,.32,0xd38d91,0)
   }
  }
  b.ring(at,r+1.11,r+1.11,y-1.46,y-.25,stainless,36)
  lights.ring(at,r+1.14,r+1.14,y+.34,y+1.23,0xff81ac,34)
 }
 for(let i=0;i<5;i++){
  let y=130+i*25.5
  metal.ellipsoid(at,10.93,9.45,10.93,y,0xb96572,18,7)
  lights.ring(at,11.3,11.3,y-1.36,y+.55,0xf98aa7,20)
 }
 lights.pipe(at(0,465,0),at(0,468,0),1.26,0xf50e0e,6)
}
export const pudong={tower:shanghaiTower,swfc:financialCentre,jinmao:goldenProsperity,pearl:orientalPearl}

