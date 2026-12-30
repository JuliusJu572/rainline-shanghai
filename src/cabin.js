import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {Batch,canvasTexture,tint} from './geometry.js'
import {PI,TAU,min,max,abs,cos,sin,mix,clamp} from './math.js'
import {Display} from './gauges.js'

export const cockpitLayer=6
const leather=0x21232a,silver=0xb3bbc1,black=0x111318,deep=0x07090e
const vector=new T.Vector3(),faceN=new T.Vector3()
class Parts extends Batch{
 piece(geo,color){
  let ci=tint(color),base=this.count
  const pos=geo.attributes.position,n=geo.attributes.normal
  for(let j=0;j<pos.count;j++){
   vector.fromBufferAttribute(pos,j);faceN.fromBufferAttribute(n,j)
   const {x,y,z}=vector
   this.P.push(x,y,z);this.N.push(faceN.x,faceN.y,faceN.z)
   const shade=.577+.423*clamp(.79+faceN.y*.51)
   this.C.push(ci[0]*shade,ci[1]*shade,ci[2]*shade)
   this.U.push((x+.31*z)*3.36,(y-.64*z)*3.36)
   if(!geo.index)this.I.push(base+j)
  }
  if(geo.index)for(let v of geo.index.array)this.I.push(base+v)
  geo.dispose()
 }
 pill(x,y,z,w,h,d,r,col,angle=0,spin=0){
  let g=new RoundedBoxGeometry(w,h,d,2,r)
  if(angle)g.rotateX(angle)
  if(spin)g.rotateZ(spin)
  this.piece(g.translate(x,y,z),col)
 }
 sphere(x,y,z,rx,ry,rz,col,spin=0){
  const g=new T.SphereGeometry(1,20,14).scale(rx,ry,rz)
  if(spin)g.rotateZ(spin)
  this.piece(g.translate(x,y,z),col)
 }
 path(points,r,col,steps=30,n=8,loop=false){
  let path=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q)),loop)
  this.piece(new T.TubeGeometry(path,steps,r,n,loop),col)
 }
 bezel(x,y,z,rx,ry,t,color){
  this.piece(new T.TorusGeometry(1,t/rx,10,64).scale(rx,ry,rx).translate(x,y,z),color)
 }
}
function materials(tex){
 const make=(roughness,metalness,extra={})=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side:T.DoubleSide,envMapIntensity:.63,...extra})
 const hide=make(.76,.04,{normalMap:tex.leather,normalScale:new T.Vector2(.395,.395)})
 const alloy=make(.33,.72),plastic=make(.43,.208)
 const fabric=make(.88,0.,{normalMap:tex.leather,normalScale:new T.Vector2(.88,.88)})
 const glow=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,color:0x939cab})
 const weave=make(.44,.39)
 weave.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 localUv;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalUv=position;')
  sh.fragmentShader='varying vec3 localUv;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 w=vec2(localUv.x+localUv.y,localUv.y-localUv.x+localUv.z)*373.;
    float s=sin((w.x+w.y)*3.14159);
    float aa=1.-smoothstep(.6,2.,max(fwidth(w.x),fwidth(w.y)));
    float c=.5+.5*cos(w.x*3.14159)*cos(w.y*3.14159);
    diffuseColor.rgb*=.429+mix(.42,.5*c+.195*s,aa);
  `)
 }
 return {hide,alloy,plastic,fabric,glow,weave}
}
const palettes=[
 [0x202127,0x303139,0xc33921,0x9d2119],[0x282b2e,0x2b3137,0xaa7a4e,0xabaeb3],[0x24252a,0x323539,0xb4b8bd,0x3869a9],
 [0x25262b,0x33363a,0xdbd6c1,0xd96428],[0x191f23,0x242d31,0x919da3,0x3eb6c1]]
const offsets=[
 [-.274,-.506,.183,-.341],[-.286,-.526,.179,-.32],[-.292,-.499,.187,-.397],[-.274,-.483,.179,-.289],[-.334,-.472,.157,-.301]]
const motion=()=>({hide:new Parts(),alloy:new Parts(),plastic:new Parts(),fabric:new Parts(),glow:new Parts(),weave:new Parts()})
function add(batch,root,m){for(const key of Object.keys(batch))batch[key].add(root,m[key],{receive:key!=='glow',layer:cockpitLayer})}
function vent(b,x,y,z,r,style){
 const {plastic,alloy}=b
 if(style===0||style===3){
  plastic.sphere(x,y,z-.015,r*1.063,r*1.063,.028,black)
  alloy.bezel(x,y,z+.002,r,r,.0055,silver)
  plastic.bezel(x,y,z+.003,r*.845,r*.845,.006,deep)
  for(let i=-3;i<=3;i++){
   const h=i*r*.21,len=max(.01,Math.sqrt((r*.86)**2-h*h))
   plastic.box([x,y+h,z+.007],len*2,.0036,.012,0x292c31)
  }
  alloy.pill(x,y,z+.013,.026,.007,.006,.002,silver)
 }else{
  plastic.pill(x,y,z,.156,.055,.026,.009,0x0b0e12)
  for(let j=-2;j<3;j++)plastic.box([x,y+.0094*j,z+.013],.15,.0028,.007,0x383c43)
  alloy.box([x,y,z+.019],.04,.006,.004,silver)
 }
}
function rimPanel(b,i,R){
 const {hide,alloy,plastic,weave,glow,fabric}=b
 const sport=i===0||i===4
 const at=t=>{
  let x=R*sin(t),y=R*cos(t)
  if(sport)y=max(y,-R*.807)
  if(i===4)y=min(y,R*.876)
  if(i===1)y=max(y,-R*.909)
  return [x,y,.0025*cos(t*2)]
 }
 const nodes=Array.from({length:78},(_,k)=>at(TAU*k/78))
 hide.path(nodes,sport?.0188:.0173,0x26262a,164,22,true)
 for(let d of [-1,1]){
  let points=[]
  for(let j=0;j<=18;j++)points.push(at(d*(1.13+j*.048)))
  hide.path(points,.0208,0x1a1d20,48,16)
  hide.sphere(d*(R-.016),.041,0,.021,.04,.019,leather,-d*.335)
  const tilt=d*.083
  alloy.pill(d*R*.618,-.007,-.004,R*.717,.05,.016,.008,0x636a70,0,tilt)
  plastic.pill(d*R*.61,-.005,.003,R*.703,.046,.02,.008,black,0,tilt)
  for(let j=-1;j<=1;j++){
   let x=d*(R*.583+.015*j)
   plastic.pill(x,.002,.016,.013,.019,.008,.003,0x353539,0,tilt)
   glow.box([x,.003,.0205],.0058,.0017,.001,0xd8e6ec)
  }
  alloy.pill(d*R*.58,-.019,.016,.029,.004,.004,.001,0x858e96,0,tilt)
  if(i!==1){
   alloy.pill(d*(R-.049),.028,-.076,.025,.109,.014,.008,0x656970,.07,-d*.186)
   glow.box([d*(R-.057),.066,-.064],.011,.002,.001,0xeeeeee)
   if(d===1)glow.box([d*(R-.057),.066,-.064],.002,.011,.001,0xeeeeee)
  }
 }
 const bottom=sport?R*.84:R
 if(i!==1)for(let d of [-1,1]){
  alloy.pill(.024*d,-bottom*.536,-.009,.033,bottom*.882,.014,.005,silver,.07,d*.148)
  weave.pill(.024*d,-bottom*.526,.001,.027,bottom*.891,.014,.005,0x34353c,.07,d*.148)
 }
 const cap=i===2?.073:.067
 hide.pill(0,-.006,.023,cap*2.12,.119,.069,.033,0x292b31,-.044)
 if(i!==1)alloy.bezel(0,.002,.059,.028,.028,.0026,silver)
 if(i===0||i===3||i===4){
  const color=palettes[i][3]
  for(let j=0;j<188;j++){
   let a=j/188*TAU
   const left=at(a),right=at(a+.022)
   for(const q of [left,right]){q[0]*=.93;q[1]*=.93;q[2]+=.0147}
   hide.pipe(left,right,.00088,color,4)
  }
 }
 if(i===0){
  weave.pill(0,R,.002,.156,.041,.041,.018,0x333b41)
  for(let j=-2;j<=2;j++)plastic.sphere(j*.021,R,.022,.005,.004,.001,0x424348)
  alloy.bezel(-.104,-.041,.012,.017,.017,.003,silver)
  plastic.sphere(-.104,-.041,.014,.016,.016,.004,0xc22320)
 }
 for(let d of [-1,1]){
  const x=d*(R+.012),base=0x242a32
  fabric.sphere(x,.016,.016,.042,.061,.031,base,d*.251)
  fabric.sphere(x-d*.019,.028,.033,.026,.047,.016,0x33373b,-d*.41)
  fabric.sphere(x+d*.015,-.041,.031,.045,.059,.037,base,d*.35)
  fabric.sphere(x+d*.022,-.072,.046,.046,.046,.039,0x141a21,d*.4)
  for(let k=0;k<4;k++){
   const y=.049-k*.022
   fabric.sphere(x-d*.007,y,-.01,.03,.014,.018,base,d*.12)
   fabric.sphere(x+d*.023,y,.026,.016,.011,.018,black,-d*.18)
  }
  fabric.sphere(x-d*.043,.024,.028,.015,.038,.018,0x252931,-d*.59)
  fabric.sphere(x-d*.057,.044,.019,.016,.019,.017,0x21262e,-d*.5)
  fabric.path([[x+d*.022,.058,.03],[x,.024,.049],[x+d*.008,-.008,.052],[x+d*.025,-.052,.069]],.0015,0xa6a7aa,20)
  fabric.pill(x+d*.019,-.057,.064,.061,.024,.021,.007,0x11161d,.23,.28*d)
  fabric.pill(x+d*.019,-.058,.075,.041,.006,.002,.0015,palettes[i][3],.18,.28*d)
  fabric.sphere(x+d*.041,-.126,.095,.058,.09,.068,0x10161f,d*.28)
 }
}

function instrumentPanel(b,i,cx,baseY,root,displays){
 const {hide,plastic,alloy,glow,weave}=b
 const [trim,top,insert,accent]=palettes[i],ev=i===1
 const lim=i===2?.982:i===0?.91:i===4?.876:.894
 const heights=[[-1.181,.016],[-1.087,.033],[-.926,.039],[-.816,.036],[-.723,.023],[-.676,.009],[-.659,-.018],[-.655,-.05],[-.658,-.087],[-.634,-.106],[-.643,-.143],[-.679,-.245],[-.824,-.39],[-1.06,-.345]]
 for(let j=0;j<40;j++){
  const shape=(t,k)=>{
   let [z,y]=heights[k]
   return [cx+t*lim,baseY+y-t*t*.024,z+.215*t*t]
  }
  const t=j/20-1,u=t+.05
  for(let k=1;k<heights.length;k++){
   const p=shape(t,k-1),q=shape(t,k),r=shape(u,k),s=shape(u,k-1)
   const color=k<6?top:k===8?insert:k===9?deep:trim
   const part=k===8&&i!==1?weave:hide
   const base=part.count
   part.face(p,s,r,q,color)
   for(let a=0;a<4;a++){
    let v=(base+a)*3
    part.U[(base+a)*2]=part.P[v]*3.15
    part.U[(base+a)*2+1]=(part.P[v+1]+part.P[v+2])*2.76
   }
  }
 }
 for(const [dz,dy,r,color] of [[-.702,.019,.0013,accent],[-.65,-.05,.004,silver],[-.627,-.107,.002,i===2||i===4?accent:0x717677]]){
  const line=[]
  for(let j=-12;j<=12;j++){
   const t=j/12;line.push([cx+t*lim,baseY+dy-t*t*.024,dz+.215*t*t])
  }
  const m=r>.003?alloy:i===2||i===4?glow:hide
  m.path(line,r,color,88,5)
 }
 const dial=(center,x,y,z,w,h,tilt=0,round=false)=>{
  const display=new Display(i,center);displays.push(display)
  const panel=new T.Mesh(round?new T.CircleGeometry(w*.5,64):new T.PlaneGeometry(w,h),display.material)
  panel.rotation.x=tilt;panel.position.set(x,y,z);root.add(panel)
 }
 for(let d of [-1,1]){
  let x=cx+d*.352
  plastic.pill(x,baseY+.038,-.958,.488,.01,.073,.004,black)
  for(let j=0;j<6;j++)plastic.box([x,baseY+.044,-.984+j*.0105],.463,.003,.0034,0x313336)
  if(!ev)vent(b,cx+d*(lim-.145),baseY-.056,-.482,.057,i)
 }
 if(!ev){
  const low=i===4
  const y=low?-.184:i===0?-.206:i===2?-.233:-.22
  const z=low?-.657:i===0?-.632:-.654
  const w=i===0?.344:i===3?.201:i===4?.37:.394,h=i===3?.13:i===0?.144:.155
  if(i===3){
   plastic.sphere(0,y,z-.012,.11,.081,.045,black)
   alloy.bezel(0,y,z+.019,.097,.071,.004,silver)
  }else{
   hide.pill(0,y,z-.05,w+.052,h+.052,.118,.024,leather,-.063)
   plastic.pill(0,y,z+.012,w+.022,h+.026,.036,.014,0x12151a,-.055)
   const brow=[[ -w*.626,baseY+.009,z+.059],[-w*.542,y+h*.53,z+.078],[-w*.38,y+h*.595,z+.082],[0,y+h*.622,z+.084],[w*.38,y+h*.595,z+.082],[w*.542,y+h*.53,z+.078],[w*.626,baseY+.009,z+.059]]
   for(let k=0;k<brow.length-1;k++){
    const v=brow[k],u=brow[k+1]
    const y1=(k===0||k===5)?.014:0
    const back=q=>[q[0]*1.07,q[1]-.045-y1,q[2]-.238]
    hide.face(v,back(v),back(u),u,0x23252c)
    const under=q=>[q[0]*.98,baseY-.104,q[2]-.059]
    if(k===0||k===5)plastic.face(v,under(v),under(u),u,0x101216)
   }
   hide.path(brow,.0118,leather,53,14)
   hide.path(brow.map(([x,y,z])=>[x,y+.003,z+.0116]),.00092,accent,64,5)
  }
  if(i===3){
   plastic.pill(0,y,z+.022,.187,.117,.027,.012,black)
   dial(false,0,y,z+.038,.182,.108)
  }else dial(false,0,y,z+.034,w,h,-.058)
 }
 if(i===1||i===2||i===4){
  const y=i===1?-.232:i===2?-.217:-.215
  const x=cx+(i===2?.006:i===1?-.015:.025)
  const z=i===1?-.537:-.59,w=i===1?.334:i===2?.337:.31,h=i===1?.212:.141
  alloy.pill(x,y,z-.016,w+.026,h+.027,.026,.014,silver,-.135)
  plastic.pill(x,y,z,w+.024,h+.025,.023,.011,0x0a0b0c,-.135)
  dial(true,x,y,z+.0129,w,h,-.135)
  if(i===1){
   plastic.pill(cx,baseY-.017,-.636,1.248,.019,.072,.009,black)
   alloy.pill(cx,baseY-.029,-.607,1.22,.005,.014,.002,0x939189)
  }
 }
 if(i===3){
  const y=baseY+.017,z=-.641
  plastic.sphere(cx,y,z-.049,.151,.151,.091,leather)
  alloy.bezel(cx,y,z+.041,.138,.138,.009,silver)
  glow.bezel(cx,y,z+.047,.13,.13,.0027,0xb47b41)
  dial(false,cx,y,z+.052,.254,.254,0,true)
  for(let d of [-1,1])vent(b,cx+d*.211,baseY-.031,-.615,.049,i)
 }
 if(i===0){
  for(let k=0;k<3;k++)vent(b,cx+(k-1)*.112,baseY+.002,-.605,.049,i)
  weave.pill(cx,baseY-.083,-.586,.318,.061,.041,.017,0x36383f)
  for(let j=0;j<9;j++)plastic.pill(cx+(j-4)*.03,baseY-.078,-.561,.026,.023,.014,.006,j===4?0xb5241c:0x1c1e22)
 }
}
function trim(b,cx,i,baseY){
 const {hide,plastic,alloy,glow,weave}=b
 const wide=i===2?.97:i===0?.915:.865,open=i===0
 const def=palettes[i]
 for(const side of [-1,1]){
  const right=cx+wide*side
  const rail=(x,y,z)=>[right-side*x,y,z]
  const a=rail(.041,baseY-.073,-.975),v=rail(.096,.088,-.51),c=rail(.156,.276,-.264)
  const e=rail(.185,.297,-.105)
  hide.path([a,v,c,e],open?.042:.056,0x2e2f32,34,12)
  plastic.path([a,v,c,e].map(([x,y,z])=>[x+.04*side,y,z-.016]),.039,black,32,8)
  hide.path([a,v,c,e].map(([x,y,z])=>[x-.012*side,y,z+.041]),.008,0x23272b,28,6)
  hide.pill(right,baseY-.194,-.028,.165,.41,1.651,.043,0x181c22)
  plastic.pill(right-.064*side,baseY-.012,-.036,.084,.051,1.36,.021,black)
  alloy.box([right-side*.082,baseY+.007,-.021],.009,.005,1.31,0x525961)
  weave.pill(right-side*.088,baseY-.047,-.078,.023,.039,1.34,.009,0x35383b)
  glow.box([right-side*.092,baseY-.074,-.013],.011,.0021,1.131,def[3])
  alloy.pill(right-.127*side,baseY-.129,-.422,.063,.034,.18,.011,silver)
  plastic.pill(right-.132*side,baseY-.134,-.427,.069,.023,.122,.009,black)
 }
 const y=open?.259:.276
 hide.pill(cx,y,-.207,wide*1.75,.104,.175,.04,0x141922)
 if(!open)hide.pill(cx,y+.035,.363,wide*1.81,.099,1.28,.037,leather)
}

function hornMark(i,R){
 const label=canvasTexture(256,256,c=>{
  c.fillStyle=i===0?'#f4b82d':i===2?'#0d1115':'#24272c'
  c.beginPath();c.arc(128,128,124,0,TAU);c.fill()
  c.textAlign='center';c.textBaseline='middle'
  if(i===2){
   c.fillStyle='#fff';c.beginPath();c.arc(128,128,80,0,TAU);c.fill()
   for(let a of [0,PI]){
    c.fillStyle='#3081c0';c.beginPath();c.moveTo(128,128);c.arc(128,128,79,a,a+PI*.5);c.closePath();c.fill()
   }
   c.font='bold 28px Arial';c.fillStyle='#eee';c.fillText('B M W',128,29)
  }else{
   c.fillStyle=i===0?'#181916':'#e8e8e8';c.font='bold '+[76,88,50,64,49][i]+'px Arial'
   c.fillText(['458','T','','MINI','2008'][i],128,128)
  }
 })
 const mark=new T.Mesh(new T.CircleGeometry(i===1?.024:.026,34),new T.MeshLambertMaterial({map:label}))
 mark.position.set(0,.002,.0604)
 return mark
}
const vertex=new T.Vector3()
function bonnet(cabin,car){
 car.body.updateWorldMatrix(true,true)
 const base=car.body.matrixWorld.clone().invert()
 car.body.traverse(node=>{
  if(!node.isMesh||!['paint','darks','metals','lens'].includes(node.material.name))return
  const geo=node.geometry,coord=geo.attributes.position,mx=base.clone().multiply(node.matrixWorld)
  const index=geo.index?.array||Array.from({length:coord.count},(_,i)=>i),indices=[]
  const cut=[-1.102,-1.075,-1.211,-.911,-1.167][car.i]
  const test=k=>{vertex.fromBufferAttribute(coord,k).applyMatrix4(mx);return vertex.z<cut&&vertex.y>.32}
  for(let k=0;k<index.length;k+=3){
   if(test(index[k])||test(index[k+1])||test(index[k+2]))indices.push(index[k],index[k+1],index[k+2])
  }
  if(!indices.length)return
  const part=geo.clone()
  part.setIndex(indices)
  const mesh=new T.Mesh(part,node.material)
  mesh.applyMatrix4(mx)
  mesh.receiveShadow=true
  cabin.add(mesh)
 })
}
export class Cabin{
 constructor(car,mat,mirrorTex){
  const i=this.i=car.i,eye=car.meta.eye
  this.mat=materials(mat.tex)
  const main=this.main=new T.Group(),root=this.root=new T.Group()
  car.root.add(main);main.add(root)
  root.position.set(eye[0],eye[1]+.046,eye[2])
  const cx=-eye[0],base=[-.278,-.284,-.304,-.308,-.296][i]
  const b=motion()
  this.displays=[]
  instrumentPanel(b,i,cx,base,root,this.displays)
  trim(b,cx,i,base)
  const mirrors=this.mirrors=new T.Group(),frame=motion()
  root.add(mirrors)
  const plane=(x,y,z,w,h,tilt,side=false)=>{
   const surf=new T.Mesh(new T.PlaneGeometry(w,h),this.silver)
   surf.position.set(x,y,z);surf.rotation.y=tilt;surf.scale.x=-1;mirrors.add(surf)
   // The driver's wing looks down the neighbouring lane. Crop the wide
   // rear-view feed instead of drawing the whole road into both mirrors.
   let uv=surf.geometry.attributes.uv
   for(let i=0;i<uv.count;i++){
    let u=uv.getX(i),v=uv.getY(i)
    uv.setXY(i,side?.55+.447*u:.104+.792*u,side?.099+.837*v:.066+.882*v)
   }
  }
  // A real rear-facing camera supplies both the centre mirror and the left wing.
  const center=.385
  this.silver=new T.MeshBasicMaterial({map:mirrorTex,color:0xdcdfe1,side:T.DoubleSide})
  frame.plastic.path([[center+.054,.278,-.536],[center+.019,.185,-.626],[center,.129,-.627]],.012,leather)
  frame.plastic.pill(center,.141,-.598,.291,.099,.048,.017,0x0b0c0d)
  plane(center-.016,.137,-.572,.256,.074,0)
  const mx=-.657
  frame.plastic.pill(mx,-.114,-.748,.25,.129,.111,.047,black)
  frame.plastic.pill(mx+.076,-.172,-.759,.172,.064,.104,.021,leather)
  plane(mx+.048,-.106,-.679,.189,.091,0,true)
  add(frame,mirrors,this.mat)
  add(b,root,this.mat)
  const pivot=this.pivot=new T.Group(),wheel=this.wheel=new T.Group()
  const [y,z,r,angle]=offsets[i]
  pivot.position.set(0,y,z)
  pivot.rotation.x=angle;root.add(pivot);pivot.add(wheel)
  const hand=motion()
  rimPanel(hand,i,r)
  add(hand,wheel,this.mat)
  this.mark=hornMark(i,r)
  wheel.add(this.mark)
  this.windshield=windshield(root,this.mat,base)
  bonnet(main,car)
  main.traverse(o=>o.layers.set(cockpitLayer))
 }
 update(game,t,enabled){
  const p=game.p
  const glass=this.windshield
  glass.phase=t*5.14
  const wet=game.config.weather===2&&p.cover<.72
  for(const b of glass.blades)b.rotation.z=wet?.054+.831*(1-cos(glass.phase)):.013
  this.wheel.rotation.z=-clamp(p.steer*13.05+p.input*.168,-1.89,1.89)
  const night=game.config.time>3
  for(let display of this.displays)display.update(game,night)
  this.mirrors.visible=!!enabled
  this.silver.color.setScalar(night?.83:.693)
  this.mat.glow.color.setScalar(night?.83:.525)
 }
 dispose(){
  this.mark.material.map.dispose();this.mark.material.dispose()
  for(const d of this.displays)d.dispose()
  this.silver.dispose()
  Object.values(this.mat).forEach(m=>m.dispose())
  this.main.traverse(o=>o.geometry?.dispose())
  this.main.removeFromParent()
 }
}

function windshield(main,mat,base){
 const group=new T.Group()
 group.position.set(0,base-.019,-1.108);group.rotation.x=.838
 main.add(group)
 const blades=[]
 for(let i=0;i<2;i++){
  const at=new T.Group(),rig=motion()
  group.add(at);at.position.set(i?.354:-.313,0,0)
  const p=rig.plastic,metal=rig.alloy
  p.sphere(0,0,.003,.024,.024,.011,0x141619)
  p.path([[0,0,.0],[.09,.009,.013],[.156,.011,.019],[.309,.006,.033],[.437,0,.017]],.0051,black,21,7)
  metal.path([[.027,0,.0],[.09,.009,.01],[.174,.011,.015]],.0019,0x707170,12,5)
  p.pill(.433,.0,.009,.565,.008,.013,.003,deep)
  metal.pill(.433,.0,.0,.561,.0067,.007,.002,0x393e45)
  p.pill(.436,0,.013,.067,.012,.027,.004,0x171b21)
  for(let d of [-1,1])p.path([[.434,0,.015],[.434+d*.106,.0,.019],[.434+d*.202,.0,.008]],.004,0x151719,14,6)
  add(rig,at,mat)
  blades.push(at)
 }
 return {group,blades,phase:0}
}

