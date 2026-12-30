import * as T from 'three'
import {on,speedAt,bridge} from './road.js'
import {abs,round,min,max,PI} from './math.js'
import {canvasTexture} from './geometry.js'
import {detailsLayer} from './materials.js'

const pinyin={'芦恒路':'Luheng Rd','上浦路':'Shangpu Rd','杨思路':'Yangsi Rd','耀华路':'Yaohua Rd','耀龙路':'Yaolong Rd','徐家汇路':'Xujiahui Rd','淮海中路':'Huaihai Rd (M)','延安高架路':'Yan’an Elevated Rd','北京西路':'Beijing Rd (W)','天目中路':'Tianmu Rd (M)','永兴路':'Yongxing Rd','新闸路':'Xinzha Rd','中兴路':'Zhongxing Rd','延长路':'Yanchang Rd','江场路':'Jiangchang Rd','临汾路':'Linfen Rd','共江路':'Gongjiang Rd','联谊路':'Lianyi Rd','呼玛路':'Huma Rd','广中路':'Guangzhong Rd','威海路':'Weihai Rd','中环路':'Middle Ring Rd','外环高速':'S20 Outer Ring','内环高架路':'Inner Ring Rd','卢浦大桥':'Lupu Bridge','蕰川公路':'Wenchuan Hwy','南北高架路':'N-S Elevated Rd','浦星公路':'Puxing Hwy'}
function label(ctx,t,x,y,size,w=900,weight=600){
 ctx.font=weight+' '+size+'px Arial,"PingFang SC","Microsoft YaHei",sans-serif'
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y,w)
}
function arrow(ctx,x,y,a=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(a)
 ctx.beginPath();ctx.moveTo(0,-52);ctx.lineTo(41,-8);ctx.lineTo(41,10)
 ctx.lineTo(9,-15);ctx.lineTo(9,55);ctx.lineTo(-9,55);ctx.lineTo(-9,-15);ctx.lineTo(-41,10);ctx.lineTo(-41,-8);ctx.closePath();ctx.fill();ctx.restore()
}
function panel(texW,name,dist,turn,count){
 return canvasTexture(texW,384,(ctx,w,h)=>{
  let g=ctx.createLinearGradient(0,0,0,h)
  g.addColorStop(0,'#008865');g.addColorStop(1,'#00654e')
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#fff';ctx.lineWidth=9;ctx.beginPath();ctx.roundRect(9,9,w-18,h-18,23);ctx.stroke()
  ctx.fillStyle='#f4fffe'
  let raw=name.split(/[ （]/)[0],en=pinyin[raw]||'Exit'
  if(turn){
   ctx.fillStyle='#f0fcf7';ctx.fillRect(10,10,195,75);ctx.fillStyle='#00654e';label(ctx,'出口',107,50,55)
   ctx.fillStyle='#f5fff6';label(ctx,dist,507,54,55)
   label(ctx,raw,352,192,114,w-85,650);label(ctx,en,300,308,51,w-190)
   arrow(ctx,w-86,306,PI*.25)
  }else{
   label(ctx,name,w*.5,95,122,w-62);label(ctx,en,w*.5,189,52,w-50)
   for(let i=0;i<count;i++)arrow(ctx,w*(i+.5)/count,301,PI)
  }
 })
}
function face(root,tex,p,w,h,a,transparent=false){
 const m=new T.MeshBasicMaterial({map:tex,transparent,alphaTest:transparent?.21:0,fog:true})
 let mesh=new T.Mesh(new T.PlaneGeometry(w,h),m)
 mesh.position.set(...p);mesh.rotation.y=-a;mesh.userData.ownMat=true;mesh.layers.set(detailsLayer)
 root.add(mesh)
}
function targets(s,d){
 if(d>0)return s<8500?'卢浦大桥':s<17700?'南北高架路':s<26700?'外环高速':'蕰川公路'
 return s>17600?'内环高架路':s>9770?'卢浦大桥':s>2910?'外环高速':'浦星公路'
}
export function gantry(s,d,road,b,root,next,dist){
 const f=road.frame(s,d),w=road.width(s,d)+road.aux(s,d),z=5.99
 const at=(x,y=0,a=0)=>on(f,x,y,a)
 const col=0x9babb5
 for(let i of [-.25,w+.72]){
  b.pipe(at(i,0),at(i,z+1.81),.145,col,8)
  b.pipe(at(i,.1),at(i,1.32),.21,0x637381,8)
 }
 for(let i of [0,1])b.pipe(at(-.25,z+.17+i*1.31),at(w+.72,z+.17+i*1.31),.097,col,6)
 for(let i=0;i<w;i+=1.37)b.beam(at(i,z+.17),at(i+1.37,z+1.47),.074,.095,col)
 const lanes=road.lanes(s,d),half=w*(lanes>2?.6:.51)
 const a1=half*.5,a2=(w+half)*.5+.48
 const tex0=panel(1024,targets(s,d),'',false,max(1,lanes-1))
 const tex1=panel(704,next.name,round(dist)+' m',true,1)
 for(let [x,width,tex] of [[a1,half-.09,tex0],[a2,w-half+.54,tex1]]){
  b.box(at(x,z+.85,-.128),width,2.44,.115,0x7c888e,f.a)
  face(root,tex,at(x,z+.85,-.195),width,2.42,f.a)
  for(let i of [-1,1])b.box(at(x+width*.31*i,z+.85,-.03),.075,2.22,.08,0xc0c7c6,f.a)
 }
}
export function speedSign(s,d,road,b,root){
 let f=road.frame(s,d),w=road.width(s,d)+road.aux(s,d)+.556
 let tex=canvasTexture(256,256,(ctx,w,h)=>{
  for(let [r,color] of [[126,'#ffffff'],[121,'#d52323'],[101,'#fcfdfb']]){
   ctx.fillStyle=color;ctx.beginPath();ctx.arc(128,128,r,0,PI*2);ctx.fill()
  }
  ctx.fillStyle='#0c1319';label(ctx,String(speedAt(s)),128,138,128,178,800)
 })
 b.pipe(on(f,w,.46),on(f,w,3.53),.059,0x8e9ca1,10)
 for(let u of [1.127,1.323])b.box(on(f,w-.091,u),.253,.039,.109,0x7f888c,f.a)
 for(let u of [3.01,3.37])b.box(on(f,w,u,-.068),.92,.052,.041,0x99a0a2,f.a)
 face(root,tex,on(f,w,3.2,-.102),1.19,1.19,f.a,true)
 b.pipe(on(f,w,3.2,-.088),on(f,w,3.2,-.063),.588,0x808887,30,.588,3)
}
export function arrows(b,f,x,turn){
 const at=(dx,z)=>on(f,x+dx,.028,z)
 const color=0xdedfd9
 b.face(at(-.105,0),at(.105,0),at(.105,3.16),at(-.105,3.16),color)
 b.tri(at(-.355,2.8),at(.355,2.8),at(0,5.25),color)
 if(turn){
  b.face(at(0,1.6),at(.06,1.08),at(.75,2.38),at(.75,2.87),color)
  b.tri(at(.47,2.77),at(.81,2.18),at(1.11,3.84),color)
 }
}
export function planSigns(road){
 let signs=[]
 for(let dir of [1,-1]){
  let prev=-1e4
  for(let r of road.forDir(dir)){
   if(r.entry===1)continue
   let s=r.s-dir*300
   if(abs(s-bridge)<395)s=bridge-dir*419
   if((s-prev)*dir<220&&abs(prev)<9999||s<45||s>29014)continue
   signs.push({kind:'exit',s,dir,r,dist:round(abs(r.s-s)/50)*50})
   prev=s
  }
  for(let t=dir===1?70:28986;t>0&&t<29060;t+=dir*905){
   let s=round(t)
   if(abs(s-bridge)<360||abs(s-10544)<190)continue
   signs.push({kind:'speed',s,dir})
  }
  for(let s of [10544+dir*3,bridge-dir*540])signs.push({kind:'speed',s,dir})
 }
 return signs
}
