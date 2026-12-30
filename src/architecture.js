import {towers} from './towers.js'
import {venues} from './venues.js'
import {pudong} from './pudong.js'
import {crown,arena,expoAxis} from './expo.js'
import * as T from 'three'
import {expoHill} from './hills.js'
import {Batch,vertex,vup,vmix,vadd,tint,canvasTexture} from './geometry.js'
import {project,on,bridge} from './road.js'
import {detailsLayer,landmarkLayer} from './materials.js'
import {abs,hypot,clamp,rng,pick,min,max,PI,TAU,D2R,sin,cos,mix,round,step} from './math.js'
const white=0xe4e7e7,gray=0x8c999f,glazing=0x7797aa,black=0x333c47,silver=0xc6d1d6

export function wall(b,a,z,h,y,col,type,seed,base=0){
 const n=max(1,round(hypot(z[0]-a[0],z[2]-a[2])/(type===0?3.34:2.05)))
 const m=max(1,round(h/(type===0?3.04:3.81)))
 const lo=vup(a,y),ro=vup(z,y)
 b.face(lo,ro,vup(ro,h),vup(lo,h),col,[base,0,base+n,0,base+n,m,base,m],[type,seed,seed%1])
}
function buildingBox(b,at,w,d,h,y,c,seed){
 let ring=[[-w/2,-d/2],[-w/2,d/2],[w/2,d/2],[w/2,-d/2]].map(([x,z])=>at(x,0,z))
 for(let i=0;i<4;i++)wall(b,ring[i],ring[(i+1)%4],h,y,c,1,seed+i)
}
function placeSign(root,title,p,w,h,a,color='#ffffff'){
 const tx=canvasTexture(1024,128,(ctx,W,H)=>{
  ctx.fillStyle=color;ctx.shadowBlur=3;ctx.shadowColor='rgba(0,0,0,.7)';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='bold 103px "PingFang SC", "Microsoft YaHei",sans-serif';ctx.fillText(title,W/2,H/2,W-9)
 })
 const mat=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat)
 mesh.position.set(...p);mesh.rotation.y=-a;mesh.layers.set(detailsLayer);root.add(mesh)
}
function labelBuilding(root,landmark,road,w,d,h,at,a,txt,col){
 let f=road.line(landmark.station)
 const [cx,,cz]=at(0,0,0),dx=f.x-cx,dz=f.z-cz
 let theta=Math.atan2(-dx,dz)-a
 let side=round(theta/(PI*.5)),angle=a+side*PI*.5
 let front=abs(side)%2===0
 let z=(front?d:w)/2+.44,m=front?w:d
 const pos=[cx-sin(angle)*z,h,cz+cos(angle)*z]
 placeSign(root,txt,pos,min(m*.81,txt.length*4.3),min(max(2.4,h*.12),6.6),angle,col)
}

const bespoke=new Set(['newBund','orientalSports','sk','opera','greenhouse','twinWest','twinEast','huadian','china','expoCenter','arena','psaStack','tomorrow','k11','circus','pearl','tower','swfc','jinmao','jinganSports','expoHall','aquatics','diving','equestrian','shanghaiRail','museum','grandTheater','newBund31'])
export const specialIds=landmarks=>new Set(landmarks.filter(l=>bespoke.has(l.id)).map(l=>l.buildingIndex).filter(x=>x!=null))
const copper=0xea9a32,warm=0xf5d7a2,blue=0x50ceff
export class Landmarks{
 constructor(scene,landmarks,road,m,nearest){
  let root=new T.Group();this.root=root;root.name='Landmarks';scene.add(root)
  const batches=new Map()
  const R=rng(84311)
  for(const item of landmarks){
   let {w,d,h,deg,id,name,lon,lat}=item
   let [x,z]=project(lon,lat),a=-deg*D2R
   const zone=pudong[id]?'pudong':id==='arena'||id==='china'?'expo':Math.round(x/1550)+'/'+Math.round(z/2200)
   if(!batches.has(zone))batches.set(zone,{b:new Batch(),metal:new Batch(),lights:new Batch(),win:new Batch(true),glass:new Batch(),detail:new Batch()})
   const {b,metal,lights,win,glass,detail}=batches.get(zone)
   let at=vertex(x,0,z,a),box=(u,y,v,sw,sh,sd,c,angle=0)=>b.box(at(u,y,v),sw,sh,sd,c,a+angle)
   const ring=(rx,rz,u,v,c,n=32,s1=1,s2=1,caps=2)=>b.ring(at,rx,rz,u,v,c,n,s2,s1,caps)
   const sign=(txt,ht=h-5,col)=>labelBuilding(root,item,road,w,d,ht,at,a,txt,col)
   const floors=(w,d,y,h,col)=>buildingBox(win,at,w,d,h,y,col,100*R())
   const stripe=(w,d,y,hh,col)=>lights.box(at(0,y,0),w,hh,d,col,a)
   const ctx={root,b,metal,lights,win,glass,detail,at,a,item,label:placeSign}
   if(id==='china'){
    crown(ctx);expoAxis(ctx)
   }else if(id==='arena'){
    arena(ctx)
   }else if(id==='equestrian'||id==='jinganSports'){
    let rx=w*.5,rz=d*.5
    ring(rx,rz,0,h*.42,0x627b89,42,.67,.78)
    ring(rx,rz,h*.42,h*.706,0xb3c1cb,42,.78,1)
    ring(rx,rz,h*.706,h*.81,0x777f8f,42,1,.996)
    ring(rx,rz,h*.81,h*.99,0xd5dbdd,42,1,.6)
    ring(rx,rz,h*.99,h,white,42,.6,.32)
    for(let j=0;j<4;j++)lights.ring(at,rx,rz,h*(.71+j*.026),h*(.72+j*.026),j%2?0xb6ffff:blue,42,1,1)
    for(let j=0;j<56;j++){
     let t=TAU*j/56
     detail.beam(at(rx*.67*cos(t),.45,rz*.67*sin(t)),at(rx*.79*cos(t),h*.428,rz*.79*sin(t)),1.1,1.15,0xc7cfcd)
    }
   }else if(id==='expoHall'||id==='expoCenter'){
    box(0,4.5,0,w,9,d,gray)
    floors(w*.971,d*.973,9,h-10,0xc1d7dc)
    box(0,h-1.22,0,w,2.44,d,silver)
    for(let j=-w*.49;j<w*.5;j+=5.75){
     box(j,h*.57,0,.78,h*.795,d*.984,0xdbdbd5)
     if(id==='expoHall')box(j,h+.45,0,2.67,1,d*.98,white)
    }
    stripe(w,d,h-2.53,.24,0xffdfaf)
    sign(id==='expoHall'?'上海世博展览馆':'世 博 中 心',h*.74,'#ffeee1')
   }else if(venues[id]){
    venues[id](ctx)
   }else if(['twinWest','twinEast'].includes(id)){
    expoHill(at,item,m,root,nearest)

   }else if(id==='greenhouse'||id==='opera'){
    let p=id==='greenhouse',opera=id==='opera'
    let num=p?3:1
    for(let k=0;k<num;k++){
     let r1=w*.487/num,r2=d*(opera?.45:.484),hh=h*(p?1-k*.085:1),center=vertex(...at((k-(num-1)*.5)*w/num,0,0),a)
     b.ring(center,r1,r2,0,hh*.28,p?0x698e84:glazing,36)
     let shell=p?glass:metal
     shell.ellipsoid(center,r1,hh*.81,r2,hh*.28,p?0x568da5:0xd1dbdf,36,10,0,PI*.5)
     for(let i=0;i<32;i++){
      let t=i*TAU/32
      for(let l=0;l<6;l++){
       let v=l*PI/12,s=v+PI/12
       const q=z=>center((r1+.15)*cos(t)*cos(z),hh*(.286+.815*sin(z)),(r2+.15)*sin(t)*cos(z))
       detail.beam(q(v),q(s),p?.3:1.3,p?.5:1.4,white)
      }
     }
     if(opera)for(let j=0;j<48;j++)box(0,hh*.46+j*.55,0,r1*2,1.05,r2*.73,white,j*.036)
    }
   }else if(pudong[id]){
    pudong[id](ctx)
   }else if(towers[id]){
    towers[id](ctx)
   }else if(id==='psaStack'){
    b.pipe(at(0,0,0),at(0,h,0),8,0xa5a4a0,18,4.51)
    lights.beam(at(0,85,6.95),at(0,160,4.97),1.43,1.31,0xf44725)
   }else if(id==='museum'||id==='grandTheater'){
    box(0,h*.35,0,w,h*.7,d,0xa79d90)
    if(id==='museum'){
     ring(w*.38,d*.39,h*.69,h,0xc6b999)
     ring(w*.4,d*.41,h-.65,h,0xcbb895)
    }else{
     for(let i=0;i<12;i++)box(0,h*.65+i*.92,0,w+2.4*i,1.1,d+.6*i,white)
    }
   }else if(id==='shanghaiRail'){
    floors(w,d,0,h,0xbcc0bd)
    box(0,h,0,w+2,1.3,d+1,white)
    sign('上  海  站',h-3.8,'#fa3b29')
   }else if(bespoke.has(id)||item.buildingIndex===null&&h>150){
    let c=id==='k11'?0x92aaa9:id==='huadian'?0xb2cccb:0xa5b9c1
    floors(w,d,0,h,c)
    box(0,h+.38,0,w,1.11,d,gray)
    box(0,h+1.8,0,w*.67,3,d*.7,gray)
    stripe(w+.63,d+.63,h-.39,.88,warm)
    for(let j of [-1,1]){
     for(let l of [-1,1]){
      metal.box(at(j*w*.5,h*.5,l*d*.5),1.31,h,1.21,silver,a)
      lights.box(at(j*(w*.5+.71),h*.49,l*(d*.5+.52)),.51,h*.97,.49,0xffebc4,a)
     }
    }
    if(id==='k11'){
     for(let i=-w*.5+3.7;i<w*.5;i+=3.91)box(i,h*.5,0,.52,h,d+1.2,0xc8c6c2)
     box(0,h-7,0,w+1,14,d+1,0x778994);sign('K11',h-6,'#fffada')
    }
    if(id==='huadian')sign('中国华电',h-4)
    if(id==='newBund31')sign('前滩 31',h-5)
   }else if(['sanlin','taikoo','comac','sml','cinesi','hospital','pearlCreative','xinlu'].includes(id)){
    sign(name.replace('医疗',''),h*.76,id==='hospital'?'#ee2e23':'#f5e6d5')
   }
  }
  for(let {b,metal,lights,win,glass,detail} of batches.values()){
  b.add(root,m.solid,{receive:true,cast:true,layer:landmarkLayer})
  metal.add(root,m.steel,{receive:true,cast:true,layer:landmarkLayer})
  lights.add(root,m.light,{layer:landmarkLayer});win.add(root,m.building,{receive:true,cast:true,layer:landmarkLayer})
  glass.add(root,m.glass,{layer:landmarkLayer});detail.add(root,m.flat,{layer:detailsLayer})
  }
 }
}
