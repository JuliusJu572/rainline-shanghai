import {Batch,vertex,tint,vmix,vup,vadd} from './geometry.js'
import {abs,max,min,round,cos,sin,sqrt,mix,PI,TAU,rng,clamp,pick} from './math.js'

// Components in metres, expressed in the axes of the structure. Keep the
// different colours of red on the cantilevers, eaves and shaded soffits.
const white=0xd7d8d2,steel=0x8c9699,black=0x19262b
const ink=0x342533,vermilion=0xc32015,lacquer=0x971408,shadow=0x510f0f
export function crown({b,metal,win,lights,at,a}){
 const r=rng(802)
 function box(x,y,z,w,h,d,c,batch=b){batch.box(at(x,y,z),w,h,d,c,a)}
 const turn=(i,x,y,z)=>at(i===0?x:i===1?-z:i===2?-x:z,y,i===0?z:i===1?x:i===2?-z:-x)
 function band(i,x,y,z,w,h,d,c,batch=b){batch.box(turn(i,x,y,z),w,h,d,c,a+i*PI*.5)}
 // Recessed forecourt flanked by the much lower regional halls.
 box(0,.05,0,244,.64,228,0xb0aba4)
 for(let i=0;i<2;i++){
  const s=2*i-1
  box(0,6.03,s*91,240,12.34,37,0x797577)
  box(0,12.75,s*91,242,1.16,38,0xbdb7a8)
  for(let side of [-1,1]){
   box(side*120.4,7,s*91,.85,12.76,38,0x98989b)
   for(let k=-9;k<=9;k++)box(side*120.93,6.77,s*91+k*1.93,.18,12.24,.12,0xbfbebc,metal)
   for(let j=0;j<4;j++)box(side*121,2.3+j*2.98,s*91,.22,.21,37,0xf7e2c3,lights)
  }
  for(let j=-9;j<=9;j++){
   box(j*12.5,13.07,s*91,12.2,.55,36,0xa6a193)
   if(abs(j)%4===0){
    box(j*12.5,3.51,s*91,6.4,6.6,37.5,black)
    box(j*12.5,6.93,s*91,7,.51,39.5,0xdacfc2)
   }
  }
  for(let j=0;j<24;j++){
   let offs=71+j*1.97
   box(s*offs,3.74-j*.139,0,2.04,6.77-j*.278,83,j%2?0x8e8580:0xa49d95)
  }
  for(let k of [-1,1]){
   box(s*96,6.43,k*57,47,12.66,30,0xb1a893)
   box(s*95,13,k*57,46,.69,30,0x888984)
   box(s*95,13.55,k*57,39,.79,15,0x77746c)
   for(let t=-2;t<=2;t++)box(s*95+t*7,14.12,k*57,4.69,.58,10.7,0x596069,metal)
  }
 }
 box(0,3.5,0,141,7.57,140,0xa19792)
 box(0,7.4,0,142,.4,141,0xbfb6ad)
 box(0,7.75,0,72,.36,72,0x675959)
 box(0,18,0,36,21,36,0x1f252c)
 // Four ribbed concrete cores. Gilded vertical strips are separately lit.
 for(let v of [-1,1])for(let u of [-1,1]){
  const cx=u*24,cz=v*24
  box(cx,21.26,cz,21.62,26.59,21.62,0x884244)
  box(cx,8.2,cz,23.4,1.13,23.4,0x403131)
  for(let s of [-1,1])for(let k=-1;k<=1;k++){
   const off=k*8.8
   box(cx+off,21.75,cz+s*10.88,4.34,26.4,1.38,vermilion)
   box(cx+s*10.88,21.75,cz+off,1.38,26.4,4.34,0xc5271a)
   if(k===1)continue
   box(cx+off+4.37,21.73,cz+s*10.906,3.95,25.6,.35,0xf2b285,lights)
   box(cx+s*10.967,21.73,cz+off+4.37,.35,25.6,3.95,0xffc38a,lights)
  }
 }
 // Set back the glazing from the brackets; the lower ring starts at 33.3 m.
 box(0,32.21,0,71,2.2,71,shadow)
 for(let i=0;i<4;i++){
  const P=(x,y,z)=>turn(i,x,y,z)
  const points=(j,end)=>P((30.9+5.14*j)*end,33.06+j*4.39,30.9+5.14*j)
  for(let j=0;j<6;j++){
   const w=60+j*10
   b.face(points(j,-1),points(j,1),points(j+1,1),points(j+1,-1),0x492427)
   band(i,0,34.95+4.39*j,(31+j*5.13)+2.98,w+3,1.87,.36,0xdb8052,lights)
   for(let k=-4;k<5;k++){
    const l=k*w/9
    b.beam(P(l,33+j*4.39,32+j*5.15),P(l+4,37.43+j*4.39,37.16+j*5.15),.92,.84,0x882319,0)
   }
  }
 }
 for(let row=0;row<8;row++){
  const top=row===7,y=33.45+row*3.63
  const half=36.9+4.56*row,len=half*2
  const h=top?2.65:1.83
  const shade=[0x97201b,0xb31b10,0xae1f1b,0xc4271d,0xba2318,0xc52a17,0xcc2719,0xce2515][row]
  for(let i=0;i<4;i++){
   // Alternating beams slot into one another at the corners. Daylight is
   // visible between the bracket heads instead of a solid stepped pyramid.
   const count=5+min(6,row),reach=half-(top?1.5:3.3)
   band(i,0,y-.13,reach,len-(top?2:7),h,2.07,shade)
   band(i,0,y-h*.5-.27,reach,len-(top?2.4:7.1),.29,2.68,shadow)
   band(i,0,y+h*.5-.05,reach+.23,len-(top?2:7),.23,2.29,0xe33921)
   for(let n=0;n<count;n++){
    const k=(n/(count-1)-.5)*(len-8),span=(len-8)/(count-1)
    const next=n<count-1&&(n%2!==row%2)
    band(i,k,y+.22,half-4.11,2.49,h+.49,8.94,shade)
    band(i,k,y+.22,half+.43,2.3,h+.23,.24,0xea3a21)
    if(next)band(i,k+.5*span,y+.8,half-5.13,span,1.6,2.45,lacquer)
   }
  }
 }
 box(0,60.18,0,140.2,2.01,140.2,0xab1e12)
 box(0,61.28,0,138.6,.42,138.6,0xc39c86)
 box(0,64.87,0,98,7.1,98,0x242a31)
 for(let i=0;i<4;i++){
  const f=(x,y,z)=>turn(i,x,y,z)
  win.face(f(-49,61.53,49.12),f(49,61.53,49.12),f(49,68.83,49.12),f(-49,68.83,49.12),0x627485,[0,0,44,0,44,2,0,2],[1,51+i,.75])
  band(i,0,68.64,49,100,1.18,1.39,vermilion)
  band(i,0,60.95,70.19,140.8,1.18,.63,0xd42213)
  band(i,0,61.76,67.48,132,.84,2,0x768691,metal)
  band(i,0,60.19,70.51,140.89,.28,.24,0xf14f1e,lights)
  for(let k=-21;k<=21;k++)band(i,k*2.24,65.16,49.3,.21,6.77,.36,k%6?steel:0xd3381a)
  for(let k=-3;k<=3;k++)band(i,k*16.93,61.88,57.9,14.8,.85,3.8,tint(0x466038,.67+.33*r()))
  for(let k=-3;k<=3;k++)band(i,k*13.7,69.12,43.56,13.5,.45,10.1,0x334352,metal)
  band(i,0,69.49,38.33,77,.65,1.49,vermilion)
 }
 box(0,68.71,0,76,.57,76,0xc6ae9b)
 box(0,69.27,0,32.71,.38,32.71,0x48667d,metal)
 for(let t of [-1,1]){
  box(17.78*t,69.3,0,2.39,.96,76.54,vermilion)
  box(0,69.3,17.78*t,76.54,.96,2.39,vermilion)
 }
 for(let k=-4;k<=4;k++)box(k*3.81,69.5,0,.14,.28,32.87,0x54595f)
}


// Curved aluminium shell, a continuous glazed observation ribbon and a
// perforated shallow dome. The plants on the berm are part of the landscape.
export function arena({b,metal,win,lights,at,a,item,detail,root,label}){
 const {w,d,h}=item,rx=w*.5,rz=d*.5
 const R=rng(31415),N=96
 const q=(s,y,t)=>at(rx*s*cos(t),y,rz*s*sin(t))
 const band=(s0,y0,s1,y1,c,buf=metal)=>buf.ring(at,rx,rz,y0,y1,c,N,s1,s0)
 const panel=(r0,y0,r1,y1,c,mat,skin=false)=>{
  for(let i=0;i<N;i++){
   const t=i*TAU/N,u=(i+1)*TAU/N
   const tone=tint(c,.938+R()*.087)
   const l=q(r0,y0,t),p=q(r0,y0,u),s=q(r1,y1,t),v=q(r1,y1,u)
   if(skin)win.face(p,l,s,v,tone,[i*3,0,i*3+3,0,i*3+3,1,i*3,1],[1,47.8,.29])
   else mat.face(l,s,v,p,tone)
  }
 }
 // The buried shopping zone slopes toward the river. Keep wide paths into
 // the lobby, with glazed and steel canopies at the principal entrances.
 b.ring(at,rx*1.44,rz*1.55,-.23,.21,0xaaa79c,N,1,1,2)
 b.ring(at,rx*1.24,rz*1.31,.27,.42,0x7f827d,N,1,1,2)
 for(let i=0;i<N;i++){
  let t=i*TAU/N,u=(i+1)*TAU/N
  if(abs(sin((t+u)*2))<.35)continue
  const g=tint(0x55683d,.74+R()*.21)
  b.face(q(1.28,.45,t),q(.85,7.56,t),q(.85,7.56,u),q(1.28,.45,u),g)
  b.face(q(.85,7.56,t),q(.716,7.57,t),q(.716,7.57,u),q(.85,7.56,u),g)
  b.face(q(.716,7.57,t),q(.716,.4,t),q(.716,.4,u),q(.716,7.57,u),0x6a6a60)
 }
 panel(.58,.31,.6,11.45,0x638496,win,true)
 for(let j=0;j<12;j++){
  let t=TAU*j/12
  b.pipe(q(.664,.43,t),q(.737,13.03,t),4.26,0xafaead,14,6.6)
  metal.pipe(q(.666,.61,t),q(.671,1.36,t),4.41,0x8a9497,14,4.5)
  if(j%3)continue
  let over=(m,s)=>q(.64+.465*s,(1-s)*6.6+2.4+5.25*(1-m*m),t+.23*m)
  for(let k=0;k<14;k++){
   const m=-1+k/7,n=m+1/7
   metal.face(over(m,0),over(m,1),over(n,1),over(n,0),0x678495)
   b.beam(over(m,0),over(m,1),.46,.41,white,0)
   b.beam(over(m,1),over(n,1),.38,.47,white,0)
  }
  for(let k of [-1,1]){
   b.beam(q(.89,.4,t+k*.22),over(k,1),.53,.61,steel)
   lights.beam(over(k,.31),over(k,1),.31,.27,0x90dee4,0)
  }
 }
 const profile=[[.565,9.63],[.66,10.48],[.769,12.51],[.862,14.83],[.943,17.91],[.987,20.01],[1,21.47],[.998,21.91]]
 for(let j=1;j<profile.length;j++){
  const [sr,sy]=profile[j-1],[er,ey]=profile[j]
  panel(sr,sy,er,ey,j>4?0xb8c0c4:0x96a5aa,metal)
  band(er,ey,er+.0004,ey+.081,0x687379)
 }
 band(.998,21.9,.969,22.1,0xbfc8c9)
 panel(.966,21.67,.966,24.6,0x4e6771,win,true)
 for(let i=0;i<N;i++){
  const t=i*TAU/N
  b.beam(q(.969,21.8,t),q(.969,24.56,t),.23,.18,steel,0)
 }
 band(.984,22.12,.984,22.49,0x8bebff,lights)
 band(.971,24.21,.999,24.53,0xe0e0da)
 band(1,24.52,1,25.04,0xcad1d1)
 band(.992,24.41,.993,24.55,0xfff0cd,lights)
 // Slightly domed CNC roof. Panel joints and roof vents remain visible from above.
 const y=s=>25.02+9.92*(1-s*s)
 for(let i=0;i<18;i++){
  const f=1-i/18,g=1-(i+1)/18
  panel(f,y(f),max(.0001,g),y(g),0xc2c9cc,metal)
  if(i%3===1)band(f,y(f)+.05,f-.0013,y(f-.0013)+.05,0x8d979d)
 }
 for(let j=0;j<120;j++){
  const t=TAU*R(),s=.142+sqrt(R())*.753,r=.32+R()*.482
  const pt=q(s,y(s)+.04,t)
  detail.box(pt,r,.26,r*.93,0x46545c,a)
 }
 const p=at(-71.4,23.24,-54.25)
 // The western sign follows the angular centre of the observation ribbon.
 const theta=PI+.594
 label(root,'梅 赛 德 斯 - 奔 驰 文 化 中 心',q(.994,23.37,theta),37.8,2.42,a+theta-PI/2,'#efece4')
}

// OSM roof polygons, west-east and north-south diameters. These six cone
// openings follow the Expo Axis, from the river toward Yaohua Road.
const valleys=[[1028,181,40,41],[1065,334,28,34],[1066,436,30,32],[1099,552,32,38],[1127,752,29,32],[1182,999,41,41]]
export function expoAxis({b,metal,lights,glass,win}){
 const angle=-.183
 const A=vertex(1028,0,181,angle)
 const fabric=0xc3c7c5
 b.box(A(0,4.49,418),67,9.68,896,0x7a8588,angle)
 for(let s of [-1,1]){
  b.box(A(34*s,10,418),5.19,.82,896,0xcacbc7,angle)
  for(let j=0;j<20;j++){
   const z=j*44
   win.face(A(s*33.73,.12,z),A(s*33.73,.12,z+44),A(s*33.73,9.55,z+44),A(s*33.73,9.55,z),0x758b93,[0,0,20,0,20,2,0,2],[1,j+.73,.2])
   const top=A(33*s,33.35,z),bottom=A(35*s,0,z)
   metal.beam(bottom,top,.56,.56,white)
   b.beam(top,A(51*s,.2,z),.23,.23,steel,0)
   for(let k of [-1,1])b.beam(top,A(34*s,24,z+22*k),.23,.23,white,0)
   lights.beam(A(s*36.73,10.33,z),A(s*36.73,10.33,z+44),.38,.28,j%3?0x8dd3ea:0xefa477,0)
   const K=6
   function membrane(i,j){
    const x=34*i/K,y=44*j/K,t=abs(i/K),v=abs(1-2*j/K)
    const h=12.8+6.2*t*t+6.2*v*v+4.85*t*v
    return A(s*x,h,z+y)
   }
   for(let i=0;i<K;i++)for(let l=0;l<K;l++){
    const p=membrane(i,l),q=membrane(i+1,l),f=membrane(i+1,l+1),d=membrane(i,l+1)
    const x=(p[0]+f[0])*.5,dz=(p[2]+f[2])*.5
    if(valleys.some(([cx,cz])=>(x-cx)**2+(dz-cz)**2<171))continue
    b.face(p,q,f,d,fabric)
    if(i===K-1)metal.beam(q,f,.17,.25,0x999e9c,0)
   }
  }
 }
 for(let [idx,[x,z,rx,rz]] of valleys.entries()){
  const at=vertex(x,0,z,angle)
  const n=46,rows=11
  const pt=(i,j,k=.0)=>{
   const u=j/rows,t=TAU*(i+(j%2)*.5)/n
   const s=(.201+.804*u**2.33)
   return at(cos(t)*(s*rx+k),8.8+24.5*u+u**2*(sin(t+idx)*2.5+cos(2*t)*1.27),sin(t)*(s*rz+k))
  }
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   const p=pt(i,j),q=pt(i+1,j),f=pt(i+1,j+1),d=pt(i,j+1)
   glass.face(p,d,f,q,0x6e97aa)
   // Single sided ribbon edges for sub-pixel steel sections.
   const frame=(u,v,w,c,batch=metal)=>batch.face(u,v,vup(v,w),vup(u,w),c)
   frame(p,q,.24,white)
   frame(p,d,.31,white)
   if(j%2)frame(p,f,.36,0xadbabf)
   else frame(q,d,.36,0xadbabf)
   if(j===rows-1)frame(f,d,.46,idx%2?0x60ceff:0x9eb1ff,lights)
  }
 }
}

