import * as T from 'three'
import {canvasTexture,Batch} from './geometry.js'
import {PI,TAU,cos,sin} from './math.js'

// Orthographic stamps for recessed panel edges. Coordinates are registered to
// the body shell, so the strokes follow the curvature and the paint reflections.
const stamps=new Map()
export function doors(i){
 if(stamps.has(i))return stamps.get(i)
 let map=canvasTexture(2048,768,(c,w,h)=>{
  function line(path,thick=2.15,color='#11141a',shine=true){
   let curve=new Path2D(path)
   c.lineCap='round';c.lineJoin='round'
   if(shine){
    c.save();c.translate(.42,1.65);c.strokeStyle='rgba(255,255,255,.51)';c.lineWidth=thick*.85;c.stroke(curve);c.restore()
   }
   c.lineWidth=thick;c.strokeStyle=color;c.stroke(curve)
  }
  if(i===1){
   c.scale(w/1320,h/520)
   line('M332 208 C345 226 420 332 435 403 L920 405 M604 218 Q621 271 627 396 M911 230 Q926 249 921 303 L919 390 Q918 405 909 405',2.6,'#222328')
   line('M607 229 C588 187 586 151 575 112',27,'#191b21',false)
   line('M256 164 C316 147 405 121 496 114 Q586 107 680 122 Q794 137 910 222 L886 231 Q565 216 327 198 Q287 193 256 164 Z',9,'#1e2027')
   line('M409 397 Q660 385 954 402',3.1,'#303139')
   line('M413 407 L951 410',5,'#25272d',false)
   line('M86 319 Q200 336 222 319 M1147 341 L1247 350 M175 226 Q215 220 260 217 M893 230 C921 232 1022 243 1109 252',1.9,'#33383a')
   line('M109 254 Q93 286 105 317 M235 209 Q194 228 194 266',1.63)
   for(let [x,y] of [[372,232],[664,249]]){
    c.save();c.translate(x,y);c.rotate(.048)
    c.fillStyle='rgba(0,0,0,.61)';c.beginPath();c.roundRect(-14,-3.2,47,8.6,3.6);c.fill();c.restore()
   }
  }else if(i!==0){
   c.scale(w/680,h/268)
   if(i===3){
    line('M269 122 Q262 147 268 192 Q269 199 275 199 L418 202 Q426 202 425 197 L421 123',1.39)
    line('M158 115 L179 75 L366 73 L404 122 Z M272 118 L272 75',5.8)
    line('M135 120 L404 124 M426 127 L448 132 L469 156',1.65,'#34373c')
    line('M269 118 L273 77',10)
   }
   if(i===4){
    line('M183 91 Q209 125 219 184 L318 184 L446 189 Q454 179 453 145 L450 112 M310 99 L316 123 L317 184',1.38)
    line('M185 90 L216 61 L366 59 L444 111 M215 63 L220 93 M313 101 L300 57',4.7,'#111721')
    line('M87 138 L108 134 M550 133 L592 144',1.27)
   }
   if(i===2){
    line('M177 85 Q160 112 172 132 M307 89 Q319 117 312 196 M456 103 Q463 149 456 197 M222 196 L456 197',1.11,'#16181a')
    line('M443 102 L119 84 M307 92 L288 30 M171 83 L194 37',4.4,'#10131a',false)
   }
  }
 })
 stamps.set(i,map);return map
}
let tyreMap
export function sidewall(){
 if(tyreMap)return tyreMap
 tyreMap=canvasTexture(1024,1024,(c,w,h)=>{
  c.translate(w*.5,h*.5);c.fillStyle='#242528';c.fillRect(-512,-512,1024,1024)
  function ring(r,width,col){
   c.beginPath();c.arc(0,0,r,0,TAU);c.lineWidth=width;c.strokeStyle=col;c.stroke()
  }
  for(let r=334;r<498;r+=4)ring(r,.88,'#313338')
  for(let r of [355,367,385,393,458,467,481]){ring(r,3,'#111314');ring(r+2,1.8,'#4f5154')}
  for(let i=0;i<250;i++){
   c.rotate(TAU/250)
   c.fillStyle=i%2?'#191c1f':'#101213';c.fillRect(-1,467,2,16)
   if(i%16===0)c.fillRect(-6,385,12,8)
  }
  function text(s,angle,size){
   let gap=size*.674/422
   c.save();c.rotate(angle-(s.length-1)*gap*.5)
   c.textAlign='center';c.textBaseline='middle'
   c.font='italic 900 '+size+'px Arial'
   for(let char of s){
    c.fillStyle='#101113';c.fillText(char,1,-418.5)
    c.fillStyle='#545558';c.fillText(char,0,-422)
    c.rotate(gap)
   }
   c.restore()
  }
  text('R A I N L I N E',-.1,44)
  text('SPORT   •   RADIAL',PI,32)
  text('TUBELESS  XL',PI*.5,17)
  text('EXTRA LOAD',PI*1.5,19)
 })
 return tyreMap
}
export function prepareSurface(car){
 const body=car.body,v=new T.Vector3()
 body.updateWorldMatrix(true,true)
 const base=body.matrixWorld.clone().invert()
 body.traverse(o=>{
  if(!o.isMesh||!['paint','glass','wheeltrim','metals','lens'].includes(o.material.name))return
  let g=o.geometry
  if(g.attributes.shellCoord)return
  const wh=o.material.name==='wheeltrim'
  let mx=wh?o.parent.matrixWorld.clone().invert():base.clone()
  mx.multiply(o.matrixWorld)
  const p=g.attributes.position,a=new T.BufferAttribute(new Float32Array(p.count*3),3)
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(mx)
   if(wh)v.divideScalar(car.meta.hubs[o.parent.name]?.[1]||.345)
   a.setXYZ(i,v.x,v.y,v.z)
  }
  g.setAttribute('shellCoord',a)
 })
 if(car.i===1){
  const b=new Batch(),chrome=new Batch()
  for(let s of [-1,1])for(let front of [0,1]){
   let x=(s>0?0:.004)+(front?.889:.877),y=front?.875:.943,z=front?-.013:1.156
   const p=(u,v,h)=>[s*(x+h+v*(front?.025:-.017)),y+u+.049*v,z+v]
   b.beam(p(0,-.086,0),p(0,.081,0),.018,.024,0x15171c)
   b.beam(p(0,.024,.001),p(.009,.08,.001),.022,.0028*10,0x191b20)
   chrome.beam(p(.004,-.079,.01),p(.004,.078,.01),.0021,.0052,0x6a6e6f)
  }
  b.add(car.root,new T.MeshStandardMaterial({vertexColors:true,metalness:.59,roughness:.23}))
  chrome.add(car.root,new T.MeshStandardMaterial({vertexColors:true,metalness:.88,roughness:.18}))
 }
}
