import {readJSON} from './resources.js'
import {PI,abs,mix,step,clamp,curve,cos,sin,atan2,hypot,min,max,round,floor,bend,exp} from './math.js'

export const length=29059.467, bridge=9185.74, lane=3.5
export const places=[
 [0,'浦星公路'],[710,'芦恒路'],[1480,'三林'],[1920,'外环济阳路立交'],[3250,'上浦路'],[3760,'中环济阳路立交'],[4600,'前滩'],[5070,'杨思路'],[5785,'川杨河'],[6110,'德州路'],[6530,'耀华路'],[6890,'世博文化公园'],[7990,'世博大道'],[8790,'卢浦大桥'],[9580,'鲁班路立交'],[10640,'鲁班路'],[11100,'徐家汇路'],[11780,'复兴公园'],[12645,'淮海中路'],[13110,'延安东路立交'],[13815,'南京西路'],[14330,'北京西路'],[14840,'新闸路'],[15270,'苏州河'],[15470,'天目中路立交'],[16200,'中兴路'],[16900,'内环共和新路立交'],[18160,'洛川中路'],[18670,'延长路'],[19170,'大宁'],[19610,'上海马戏城'],[20110,'灵石路'],[20800,'中环共和新路立交'],[21660,'汶水路'],[22460,'场中路'],[22600,'彭浦新村'],[23100,'临汾路'],[24100,'共康路'],[25000,'共和新路'],[25430,'通河新村'],[26340,'呼兰路'],[26940,'蕰藻浜'],[27360,'联谊路'],[27980,'外环蕰川路立交'],[28690,'蕰川公路']
]
export function locate(s){
 let i=places.length-1;while(i>0&&places[i][0]>s)i--
 return places[i][1]
}
export const stages=[
 {id:'all',name:'南北高架全线',a:0,b:length,from:'浦星公路',to:'蕰川公路'},
 {id:'expo',name:'卢浦大桥 · 世博弯',a:6210,b:10080,from:'耀华路',to:'鲁班路立交'},
 {id:'south',name:'前滩天际线',a:0,b:6210,from:'浦星公路',to:'耀华路'},
 {id:'core',name:'浦西连弯',a:10080,b:15430,from:'鲁班路立交',to:'苏州河'},
 {id:'jingan',name:'静安穿行',a:15430,b:21100,from:'苏州河',to:'汶水路'},
 {id:'rail',name:'与列车并行',a:21100,b:length,from:'汶水路',to:'蕰川公路'},
 {id:'river',name:'前滩至苏州河',a:4210,b:15430,from:'前滩',to:'苏州河'}
]
export const speedAt=s=>s<10544?60:80
export const project=(lon,lat)=>[(lon-121.47641419)*95311,(31.19112552-lat)*110875]
// Heights in metres. Horizontal distances are geodetic. This vertical profile is a reconstruction.
const height=curve([[0,.33],[100,.4],[540,9.8],[1250,10.2],[1690,11.2],[2190,19.7],[2740,11.8],[3500,11.5],[4220,8.8],[4700,11],[5840,13.7],[6390,11.5],[6950,9],[7600,15.5],[8000,23.5],[8540,44],[8811,50.4],[bridge,53.8],[9561,50.4],[9810,42.6],[10360,24],[10900,12.2],[11870,13.5],[12440,11.9],[12920,13],[13350,11.5],[13820,13.5],[14400,12.3],[14700,13],[15355,9.1],[15850,9.4],[16330,12.6],[16700,14.4],[17420,20.8],[18050,11.6],[19000,12.6],[19900,12.8],[20300,13.5],[20900,20.7],[21420,23.5],[22000,19.9],[22800,21.4],[23700,18.7],[24410,21.6],[25080,18.5],[25740,21.3],[26765,15.2],[27135,8.8],[27385,.7],[28010,.55],[28268,7.3],[28525,11.5],[28815,5.1],[29050,.4]])
export function roof(s,d){
 return d===1&&((s>1410&&s<1830)||(s>2850&&s<3130)||(s>5030&&s<5280)||(s>6090&&s<6220)||(s>6410&&s<6735))
}
export function jointDistance(s){
 return abs(s-bridge)<375?abs((s-bridge)-round((s-bridge)/92.5)*92.5):abs(s-round(s/67)*67)
}
export const jointKey=s=>abs(s-bridge)<375?'B'+round((s-bridge)/92.5):round(s/67)
export function on(frame,x=0,y=0,along=0){
 return [frame.x+frame.c*x+frame.h*along,frame.y+y+frame.slope*along,frame.z+frame.h*x-frame.c*along]
}
export function pose(f,offset,up=0){
 return {x:f.x+f.c*offset,y:f.y+up,z:f.z+f.h*offset,a:f.a,c:f.c,h:f.h,slope:f.slope,k:f.k}
}
function prepareLine(data){
 const n=data.line.length/3,ds=data.length/(n-1)
 const points=[]
 for(let i=0;i<n;i++){
  let x=0,z=0,gap=0,w=0,s=i*ds
  for(let j=-6;j<=6;j++){
   let id=clamp(i+j,0,n-1)*3,coef=exp(-j*j/8)
   x+=data.line[id]*coef;z+=data.line[id+1]*coef
   gap+=data.line[id+2]*coef;w+=coef
  }
  let t=step(0,40,min(s,data.length-s))
  let split=step(26100,26500,s)
  gap=gap/(w*20)
  points.push({x:mix(data.line[i*3],x/w,t)/20,z:mix(data.line[i*3+1],z/w,t)/20,
   y:height(s),g:mix(.85+clamp((gap-13.6)*.6,0,5),max(10.33,gap-12.75),split)*.5})
 }
 const get=i=>points[clamp(i,0,n-1)]
 for(let i=0;i<n;i++){
  const a=get(i-2),b=get(i+2),p=points[i]
  p.a=atan2(b.x-a.x,a.z-b.z);p.slope=(b.y-a.y)/max(.01,hypot(b.x-a.x,b.z-a.z))
 }
 for(let i=0;i<n;i++)get(i).k=bend(get(i-3).a,get(i+3).a)/(6*ds)
 return {get,n,ds,points}
}
function makePath(p){
 let len=0
 for(let i=0;i<p.length;i++){
  const a=p[max(0,i-1)],b=p[min(i+1,p.length-1)],q=p[i]
  q.a=atan2(b.x-a.x,a.z-b.z);q.c=cos(q.a);q.h=sin(q.a);q.slope=(b.y-a.y)/max(.01,hypot(b.x-a.x,b.z-a.z))
  q.u=len+=hypot(q.x-a.x,q.z-a.z)
 }
 function sample(dist,d=1){
  const u=clamp(dist,0,len);let i=0,j=p.length-1
  while(j-i>1){const m=(i+j)>>1;if(p[m].u<=u)i=m;else j=m}
  const l=p[i],r=p[j],t=(u-l.u)/max(.001,r.u-l.u)
  const a=l.a+bend(l.a,r.a)*t+(d<0?PI:0)
  return {x:mix(l.x,r.x,t),y:mix(l.y,r.y,t),z:mix(l.z,r.z,t),c:cos(a),h:sin(a),a,slope:d*mix(l.slope,r.slope,t)}
 }
 return {len,sample,points:p}
}
export {makePath}

export class Road{
 constructor(data){
  const {get,n,ds,points}=prepareLine(data)
  this.points=points;this.ds=ds;this.n=n
  this.cuts=data.lanes
  this.ramps=[];this.pieces=Array.from({length:Math.ceil(length/200)+2},()=>[])
  this.line=(s,d=1)=>{
   const u=clamp(s/ds,0,n-1),i=min(n-2,floor(u)),l=get(i),r=get(i+1),t=u-i
   const a=mix(l.a,r.a,t)+(d<0?PI:0),h=sin(a),c=cos(a)
   const past=s-clamp(s,0,length),g=mix(l.g,r.g,t)
   return {x:mix(l.x,r.x,t)+h*past*d,z:mix(l.z,r.z,t)-c*past*d,y:past?height(s):mix(l.y,r.y,t),g,
    a,c,h,slope:mix(l.slope,r.slope,t)*d,k:mix(l.k,r.k,t)*d}
  }
  for(let [dir,entry,s,name,lanes,coords,road,id] of data.junctions){
   const ramp={dir,entry,s,name,lanes,road,id}
   ramp.path=this.makeRamp(ramp,coords)
   ramp.len=ramp.path.len
   this.ramps.push(ramp)
   for(let i=max(0,floor((s-180)/200));i<=floor((s+180)/200);i++)this.pieces[i].push(ramp)
  }
  for(let r of this.ramps)this.separate(r)
  this.forDir=d=>d>0?this.north:this.south
  this.north=this.ramps.filter(r=>r.dir===1);this.south=this.ramps.filter(r=>r.dir===-1)
 }
 frame(s,d=1,x=0){
  const f=this.line(s,d)
  f.x+=f.c*(f.g+x);f.z+=f.h*(f.g+x)
  return f
 }
 lanes(s,d=1){
  let cuts=this.cuts[d>0?0:1],i=cuts.length-1
  while(i>0&&(s-cuts[i][0])*d<0)i--
  return cuts[i][1]
 }
 width(s,d=1){
  const cuts=this.cuts[d>0?0:1]
  let l=cuts[0][1]
  for(let i=1;i<cuts.length;i++){
   const [q,next]=cuts[i],u=(s-q)*d
   const taper=abs(l-next)===1?65:98
   if(u<=-taper)break
   if(u<taper)return lane*mix(l,next,step(-taper,taper,u))
   l=next
  }
  return lane*l
 }
 near(s){return this.pieces[clamp(floor(s/200),0,this.pieces.length-1)]}
 mouth(s,d,pad=0){
  for(let r of this.near(s)){
   if(r.dir!==d)continue
   const q=(s-r.s)*d*r.entry
   if(q<pad&&q> -39-pad)return true
  }
  return false
 }
 aux(s,d){
  let t=0
  for(const r of this.near(s)){
   if(r.dir!==d)continue
   const x=(s-r.s)*d*r.entry
   if(x>=0)t=max(t,1-step(59,146,x))
  }
  if(s>bridge&&s<9660)t*=step(bridge+265,bridge+353,s)
  return t*lane
 }
 next(s,d,kind=-1){
  return this.forDir(d).find(r=>r.entry===kind&&(r.s-s)*d>0)
 }
 bend(s,d,ahead=140){
  let cur=0,dist=0
  for(let i=0;i<ahead;i+=20){
   const k=this.line(s+i*d,d).k
   if(abs(k)>abs(cur)){cur=k;dist=i}
  }
  return {cur,dist}
 }
 // Project a local point back to the road. Iterate along the tangent to
 // preserve true stationing when a looping ramp doubles back.
 nearest(x,z,station){
  let s=station
  for(let n=0;n<5;n++){
   const p=this.line(s),ds=(x-p.x)*p.h-(z-p.z)*p.c
   s+=ds
   if(abs(ds)<.005)break
  }
  const p=this.line(s)
  return {s,y:p.y,g:p.g,c:p.c,h:p.h,offset:(x-p.x)*p.c+(z-p.z)*p.h}
 }
 separate(r){
  const pts=r.path.points
  const count=pts.length
  const near=pts.map(p=>{
   let f=this.nearest(p.x,p.z,r.s-r.entry*r.dir*p.u)
   let side=f.offset>=0?1:-1
   let gap=abs(f.offset)-f.g-this.width(f.s,side)-this.aux(f.s,side)
   const w=lane*.5*(1+step(60,160,p.u)*(r.lanes-1))
   let align=(f.h*p.h+f.c*p.c)*(-r.entry*r.dir)
   return {...f,side,gap,w,align}
  })
  // A ramp crossing the other carriageway changes level. Blend the
  // reconstructed elevation far enough out to avoid a crest at the crossing.
  const centers=[]
  near.forEach((q,i)=>{
   const p=pts[i]
   if(p.u<76||q.gap>q.w+2.5)return
   if(q.align<.88||q.side!==r.dir||q.gap<q.w-2.88&&p.u>142){
    centers.push(p.u)
   }
  })
  for(let i=0;i<count;i++){
   const p=pts[i],q=near[i]
   let f=0
   for(let c of centers)f=max(f,1-step(22,149,abs(c-p.u)))
   f*=step(8,128,p.u)
   let cross=q.s>3740&&q.s<4580||q.y<8.34||r.s===12929
   if(f>0){
    const target=cross?max(q.y+8.26,p.y):max(.35,min(q.y-7.94,p.y))
    p.y=mix(p.y,target,f)
   }
   let enough=p.y-q.y>6.65||p.y-q.y< -4.95
   if(p.u>10&&!enough&&q.side===r.dir&&q.align>.90){
    let offset=max(0,q.w+.964-q.gap)*step(7,32,p.u)
    q.push=min(8.1,offset)
   }
  }
  // Smooth lateral corrections with a bounded taper either side of the pinch.
  for(let i=0;i<count;i++){
   const p=pts[i],q=near[i]
   if(q.side!==r.dir||q.align<.84)continue
   let delta=0
   for(let j=max(0,i-16);j<min(count,i+17);j++)delta=max(delta,(near[j].push||0)*(1-step(2,66,abs(pts[j].u-p.u))))
   delta*=step(0,26,p.u)
   p.x+=q.c*delta*r.dir;p.z+=q.h*delta*r.dir
  }
  // Constrain isolated height samples, including incomplete survey tails.
  for(let i=1;i<count;i++){
   const a=pts[i-1],p=pts[i],limit=hypot(p.x-a.x,p.z-a.z)*.079
   p.y=clamp(p.y,a.y-limit,a.y+limit)
  }
  for(let n=0;n<2;n++){
   const y=pts.map(p=>p.y)
   for(let i=1;i<count-1;i++)pts[i].y=(y[i-1]+2*y[i]+y[i+1])*.25
  }
  r.path=makePath(pts);r.len=r.path.len
 }

 makeRamp(r,coords){
  let a=[]
  for(let i=0;i<coords.length;i+=2)a.push({x:coords[i]/20,z:coords[i+1]/20,y:0})
  if(r.entry>0)a.reverse()
  const source=makePath(a),line=[],len=source.len
  const way=-r.entry*r.dir,wd=r.dir,gate=this.frame(r.s,wd),w0=this.width(r.s,wd)
  let target=/中环|外环|内环|高架|通道/.test(r.name)?clamp(gate.y-7.8,7.8,16.2):.5
  if(r.s>9300&&r.s<10000)target=20.5
  const n=max(12,round(len/5))
  for(let i=0;i<=n;i++){
   const u=i/n*len,raw=source.sample(u)
   const ss=r.s+way*u,base=this.frame(ss,wd)
   const vx=raw.x-base.x,vz=raw.z-base.z
   const side=vx*base.c+vz*base.h
   const rel=(vx*base.h-vz*base.c)
   const inner=this.width(ss,wd)
   let x=inner+lane*.5+min(3.0,u*u*.00094)
   let realX=mix(x,max(x,side),step(15,90,u))
   const tr=step(110,200,u)
   const q=pose(base,mix(realX,side,tr))
   q.x+=base.h*rel*step(10,105,u);q.z-=base.c*rel*step(10,105,u)
   q.y=mix(base.y,mix(gate.y,target,step(14,max(110,len*.94),u)),step(22,112,u))
   line.push(q)
  }
  for(let j=0;j<5;j++){
   const last=line.map(p=>({...p}))
   for(let i=1;i<n;i++)for(let k of ['x','z','y'])line[i][k]=last[i][k]*.5+.25*(last[i-1][k]+last[i+1][k])
  }
  return makePath(line)
 }
}
export async function getRoad(){
 const data=await readJSON('road')
 return new Road(data)
}
