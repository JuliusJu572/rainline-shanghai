import {vmix,vup,tint} from './geometry.js'
import {max,min,abs,round,sin,cos,rng,pick,PI} from './math.js'

// Test against the real roof contour. Many perimeter blocks have L or U
// footprints. Room-scale equipment must not float outside the walls.
function contains(poly,x,z){
 let inPoly=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[i],b=poly[j]
  if((a[2]>z)!==(b[2]>z)&&x<(b[0]-a[0])*(z-a[2])/(b[2]-a[2])+a[0])inPoly=!inPoly
 }
 return inPoly
}
export function equipment(roof,trim,{at,vertices,h,w,d,a,seed,outline,near,tall,apt}){
 const r=rng(Math.floor(seed*10019+479))
 const fits=(x,z,w,d)=>{
  if(!outline)return abs(x)+w*.5<=w0*.495&&abs(z)+d*.5<=d0*.495
  for(let u of [-.5,.5])for(let v of [-.5,.5]){
   const p=at(x+w*u,0,z+d*v)
   if(!contains(vertices,p[0],p[2]))return false
  }
  return true
 }
 const w0=w,d0=d
 const large=w*d>1780
 if(h<4.1||w<10||d<8||!near&&!tall&&!large)return
 const top=(x,z,dy)=>at(x,h+dy,z)
 // The lift house, parapet, HVAC plant, glazed roof lights and PV strips use
 // their own shadows and drawing layer, separate from the close balcony mesh.
 const pale=pick(r,[0x9a9b98,0x9a9995,0xb4aca3,0xa6a8a4,0x868f92])
 let u=min(w*.34,large?19:11),v=min(d*.35,large?12.31:8),height=large?3.37:2.37
 for(let i=0;i<5;i++){
  let x=i?(r()-.5)*(w-u):0,z=i?(r()-.5)*(d-v):0
  if(!fits(x,z,u+1,v+1))continue
  roof.box(top(x,z,height*.484),u,height,v,pale,a)
  trim.box(top(x,z,height+.017),u+.48,.24,v+.51,tint(pale,.72),a)
  if(large){
   for(let j=-2;j<=2;j++)trim.box(top(x+j*(u*.17),z+v*.51,height*.61),u*.129,1.07,.16,0x4b5150,a)
  }
  break
 }
 if(!near&&(large||tall&&w*d>680)){
  for(let i=0;i<vertices.length;i++){
   const p=vertices[i],q=vertices[(i+1)%vertices.length]
   trim.beam(vup(p,h+.6),vup(q,h+.6),.38,.31,pale,0)
  }
 }
 if(!large)return
 for(let k of [-1,1]){
  const z=k*d*.326,shift=r()>.5?1:-1
  const fan=r()<.51
  const n=min(8,Math.floor(w/9))
  for(let j=0;j<n;j++){
   const x=(j-(n-1)*.5)*5.15+shift*w*.11
   if(!fits(x,z,5.4,6.66))continue
   if(fan){
    trim.box(top(x,z,.18),4.6,.46,5.3,0x686b6c,a)
    trim.box(top(x,z,1.06),3.8,1.77,4.53,0xc6c6bd,a)
    for(let side of [-1,1])trim.box(top(x,z+side*1.07,1.952),2.2,.065,1.86,0x424c51,a)
   }else{
    const p=(u,v,y)=>top(x+u,z+v,y)
    for(let l=0;l<3;l++){
     let v=-3+l*2
     let lo=.096+l*.004,hi=.62
     trim.face(p(-2.47,v,hi),p(2.47,v,hi),p(2.47,v+1.876,lo),p(-2.47,v+1.876,lo),tint(0x2b465c,.842+.35*r()))
     trim.face(p(-2.47,v,0),p(2.47,v,0),p(2.47,v,hi),p(-2.47,v,hi),0x737a7b)
    }
   }
  }
 }
}
