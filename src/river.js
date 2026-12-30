import * as T from 'three'
import {Batch,vertex,vup,tint,vmix} from './geometry.js'
import {on,project,makePath} from './road.js'
import {detailsLayer,groundLayer} from './materials.js'
import {rng,cos,sin,PI,TAU,wrap,clamp,pick,min,max,abs,mix,round,floor,hypot} from './math.js'

// Local metre grid derived from the Huangpu water polygon. Positive z is south.
// Enough river is modelled for hulls to disappear beyond the meanders.
const axis=[[-1293,2570],[-1453,2106],[-1532,1719],[-1527,1348],[-1430,1001],[-1265,707],[-1038,480],[-800,319],[-557,166],[-291,78],[0,-11],[401,-109],[810,-218],[1020,-270],[1196,-345],[1363,-424],[1580,-611],[1780,-866],[1937,-1121],[2110,-1423],[2305,-1782]]
export function fairway(){
 const curve=new T.CatmullRomCurve3(axis.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal')
 return makePath(curve.getPoints(564).map(({x,y,z})=>({x,y,z})))
}
const offWhite=0xe0ded5,gunmetal=0x3d464b,steel=0x626f76,window=0x1c363e,red=0x832922
const paint=[0x283e43,0x403533,0x203b52,0x3e5d57,0x2b474d,0x545652]
const boxes=[0x215571,0x93432b,0xbb8350,0x973937,0x487980,0x3c484a,0xb2b6ad,0x647b4f]

function wakes(m){
 return new T.ShaderMaterial({uniforms:m.u,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
 vertexShader:`varying vec2 v;
 void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 v;
 uniform sampler2D uRough,uWear;
 uniform float uNow,uDay;
 void main(){
  float x=abs(v.x*2.-1.);
  float y=v.y;
  vec2 t=vec2(v.x*2.,v.y*4.-.142*uNow);
  vec3 r=texture2D(uRough,t*vec2(4.7,3.6)).xyz-.5;
  float noise=texture2D(uWear,t+vec2(.0,-uNow*.161)).g*3.5;
  float arm=x-.077-.845*y+r.y*.072+noise*.067;
  float hull=1.-smoothstep(.016,.047+y*.089,abs(arm));
  float crest=sin(y*116.-uNow*2.6+noise*3.29);
  float wake=hull*(.69+.29*crest);
  float inner=(1.-smoothstep(.032,.25+(y-.38)*.17,x+noise*.14))*smoothstep(.31,.4,y)*.81;
  float fade=(1.-smoothstep(.34,1.,y))*smoothstep(0.,.06,y);
  float f=fade*clamp((wake+inner)*(.27+noise+r.x*1.6),.0,.71);
  gl_FragColor=vec4(vec3(.76,.891,.925)*(.12+.71*uDay),f);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
}
function createBoat(m,i,root,wave){
 const group=new T.Group(),b=new Batch(),lamp=new Batch(),trim=new Batch(),R=rng(i*73123+743)
 const ferry=i%7===2,tug=i%7===4,boxship=i%7===0||i%7===6
 const l=tug?28:ferry?51:boxship?91:58+R()*29,w=tug?8.35:ferry?12:boxship?15:9.8+R()*3.1,draft=tug?1.75:ferry?1.73:2.61
 const shade=ferry?0xd9ddd8:pick(R,paint)
 const hullSection=(u,width,y)=>[[-.4*width,.51*y],[-.5*width,y],[-.49*width,-.28*y],[-.395*width,-.5*y],[.395*width,-.5*y],[.49*width,-.28*y],[.5*width,y],[.4*width,.51*y]].map(([x,a])=>[x,a,l*u])
 const profile=[[-.501,.205,1.24],[-.482,.502,1.18],[-.436,.808,1.06],[-.361,.994,1.02],[-.31,1,1],[.35,1,1],[.468,.95,1],[.492,.7,1]]
 let older
 for(let [u,k,h] of profile){
  const next=hullSection(u,k*w,draft*h)
  if(older){
   for(let n=1;n<6;n++)b.face(older[n],next[n],next[n+1],older[n+1],n===1||n===5?shade:red)
   b.face(older[1],older[6],next[6],next[1],ferry?offWhite:0x797774)
   for(let n of [1,6])trim.beam(older[n],next[n],.2,.15,gunmetal)
  }else b.face(next[1],next[6],next[5],next[2],shade)
  older=next
 }
 b.face(older[1],older[2],older[5],older[6],shade)
 const cab=ferry?0:l*.374,hangar=tug?l*.4:ferry?l*.713:11
 let levels=ferry?3:2
 for(let k=0;k<levels;k++){
  let dz=cab-(tug?l*.277:0),y=draft+k*2.56,depth=hangar*(1-.092*k),width=w*(.73+.057*k)
  b.box([0,y+1.29,dz],width,2.56,depth,offWhite)
  b.box([0,y+1.55,dz],width+.14,1.08,depth+.13,window)
  b.box([0,y+2.56,dz],width+.72,.26,depth+.46,offWhite)
  for(let side of [-1,1]){
   for(let a=-depth*.488;a<depth*.5;a+=2.4)trim.box([side*(width*.5+.09),y+1.54,dz+a],.14,1.12,.24,offWhite)
   for(let a=-3;a<=3;a++)trim.box([a*width*.137,y+1.56,dz+side*(depth*.5+.097)],.17,1.09,.13,offWhite)
   if(ferry)lamp.box([side*(width*.5+.112),y+1.26,dz],.07,.32,depth-.67,0xf2c787)
  }
 }
 const mast=(z,y,h)=>{
  b.pipe([0,y,z],[0,y+h,z],.122,steel,6,.071)
  b.box([0,y+h*.73,z],2.34,.132,.123,steel)
  b.box([0,y+h*.64,z],1.37,.12,.12,steel)
  lamp.box([0,y+h+.063,z],.32,.36,.33,0xffc685)
 }
 mast(cab-(tug?l*.28:0),draft+levels*2.56,4.63)
 mast(-l*.446,draft,2.71)
 for(let s of [-1,1]){
  const y=draft+levels*2.56,x=s*w*.353,z=cab-(tug?l*.28:0)
  lamp.box([x,y+.12,z],.51,.32,.4,s<0?0xef3021:0x49ef79)
  b.box([x*.686,y+.56,z+2],.82,1.03,1.04,0x626764)
  b.box([x*.686,y+1.1,z+2],.6,.17,.59,0x1a2323)
  trim.beam([s*w*.438,draft+.38,-l*.351],[s*w*.438,draft+.38,l*.41],.078,.082,steel)
  for(let j=-5;j<=6;j++){
   let z=l*j/16
   trim.pipe([s*w*.438,draft,z],[s*w*.438,draft+.48,z],.057,steel,5)
   if((j+1)%2===0)b.box([s*w*.501,.99,z],.41,1.13,.93,0x131b21)
  }
 }
 if(boxship){
  for(let r=0;r<3;r++)for(let k=0;k<9;k++)for(let j=-2;j<=2;j++){
   if(r===2&&R()<.44)continue
   const x=j*2.55,y=draft+1.33+r*2.66,z=-31+k*6.68
   const shade=pick(R,boxes)
   b.box([x,y,z],2.46,2.5,6.26,shade)
   trim.box([x,y+1.26,z],2.16,.07,5.95,tint(shade,.78+R()*.26))
  }
 }else if(!tug&&!ferry){
  const rows=R()>.55?4:3
  for(let j=0;j<rows;j++){
   const step=.65*l/rows,zz=-l*.36+(j+.5)*step
   b.box([0,draft+.7,zz],w*.824,1.44,step-.56,0x463d32)
   b.box([0,draft+1.36,zz],w*.858,.38,step-.43,0x817461)
   b.box([0,draft+1.62,zz],w*.75,.26,step-1,tint(0x303336,.7+R()*.6))
   for(let k of [-1,1])trim.box([k*w*.353,draft+1.76,zz],.14,.16,step-.43,0xc6b78c)
  }
 }else if(tug){
  b.box([0,2.01,l*.298],w*.733,.69,l*.213,0xc78225)
  for(let j of [-1,1])b.pipe([j*1.39,1.3,l*.391],[j*1.39,2.53,l*.391],.46,steel,8,.48,2)
 }
 b.add(group,m.solid,{receive:true,cast:true});lamp.add(group,m.light);trim.add(group,m.solid,{layer:detailsLayer})
 const geo=new T.PlaneGeometry(1,1)
 geo.rotateX(PI/2);geo.translate(0,0,.5)
 const wake=new T.Mesh(geo,wave)
 wake.layers.set(groundLayer);wake.position.set(0,.01,-l*.483)
 wake.scale.set(w*4.74,1,l*2.89);wake.renderOrder=3
 group.add(wake);root.add(group)
 return {group,wake,l,w}
}
export class Navigation{
 constructor(root,m){
  this.path=fairway()
  this.wave=wakes(m)
  const stagger=[0,288,997,1612,1990,3090,3650,4056,4495,4774,5467,6020,3305,2362]
  this.fleet=stagger.map((base,i)=>({...createBoat(m,i,root,this.wave),base,dir:i%2?1:-1,speed:[3.7,3.96,4.84,4.65][i%4],lane:[54,49,108,109][i%4]}))
 }
 move(time,near){
  for(let boat of this.fleet){
   const {group:g,base,dir,speed,lane,wake}=boat
   const t=wrap(base+time*dir*speed,this.path.len)
   const f=this.path.sample(t,dir),end=min(t,this.path.len-t)
   const p=on(f,lane,0)
   const drop=1-clamp(end/190)
   g.position.set(p[0],-.154+.074*sin(time*1.12+base)-drop*15,p[2])
   g.rotation.y=-f.a;g.rotation.z=.0063*sin(time*1.31+base*.7)
   wake.position.y=-g.position.y-.036;wake.rotation.z=-g.rotation.z
   wake.visible=drop<.02&&near
   g.visible=near||abs(p[0])<1048
  }
 }
}


// Revetments and public paths use the clockwise outer bank, so +x in
// the moving frame is dry ground. The river boundary stays unmodified.
export function waterfront(terrain,bin){
 const R=rng(19171)
 for(let [major,raw] of terrain.quays||[]){
  const path=makePath(raw.map(([x,z])=>({x,z,y:0})))
  const high=major?1.71:.74,depth=major?7.1:3.44
  for(let i=1;i<path.points.length;i++){
   const f=path.points[i-1],next=path.points[i]
   const count=max(1,Math.ceil((next.u-f.u)/14.31))
   for(let k=0;k<count;k++){
    const u=mix(f.u,next.u,k/count),v=mix(f.u,next.u,(k+1)/count)
    const m=path.sample(u),n=path.sample(v)
    const {b,trim,quay,light}=bin(m.z),P=(x,y)=>on(m,x,y),Q=(x,y)=>on(n,x,y)
    const shade=tint(0x81817e,.71+R()*.23)
    b.face(P(-.43,-1.56),Q(-.43,-1.56),Q(-.43,high),P(-.43,high),shade)
    b.face(P(-.52,.16),Q(-.52,.16),Q(-.51,.31),P(-.51,.31),0x4e514f)
    quay.face(P(-.46,high),Q(-.46,high),Q(depth,high),P(depth,high),0xb6b4af,[0,u/5,0,v/5,1.3,v/5,1.3,u/5])
    b.face(P(depth,high),Q(depth,high),Q(depth+2.2,-.22),P(depth+2.2,-.22),0x677650)
    trim.beam(P(-.39,high+.05),Q(-.39,high+.05),.39,.24,0xdddad2,0)
    trim.beam(P(-.03,high+1.16),Q(-.03,high+1.16),.113,.094,0x526068,0)
    if(major){
     trim.beam(P(.03,high+.65),Q(.03,high+.65),.073,.055,0x505359,0)
     b.face(P(3.94,high+.043),Q(3.94,high+.043),Q(6.01,high+.043),P(6.01,high+.043),0x8c4840)
     light.beam(P(-.61,high-.13),Q(-.61,high-.13),.18,.14,0xd7b079,0)
    }
    for(let j=0;j<Math.ceil((v-u)/4.85);j++){
     const pt=on(path.sample(u+j*4.85),-.04,high+.59)
     trim.box(pt,.13,1.18,.13,0x5c6667)
    }
    if(R()<.35){
     const f=path.sample(u)
     if(!major&&abs(m.x+1200)<900&&abs(m.z+5800)<250)continue
     trim.pipe(P(depth-.39,high-.22),P(depth-.39,high+3.61),.117,0x544f4d,5,.086)
     light.box(P(depth-.39,high+3.72),.59,.23,.54,0xffdeaa,m.a)
     trim.box(P(depth-.42,high+3.89),.61,.14,.55,gunmetal,m.a)
     if(v-u>7.6){
      trim.box(P(3.42,high+.42),.64,.18,2.75,0x784937,m.a)
      trim.box(P(3.69,high+.72),.14,.45,2.76,0x875449,m.a)
      trim.box(P(3.42,high+.18),.46,.4,1.84,0x484a45,m.a)
     }
    }
   }
  }
 }
 for(let [loop,pts] of terrain.docks||[]){
  const {b,trim,light}=bin(pts[0][1])
  if(pts.length<3||!loop)continue
  const h=1.74+R()*.81
  b.polygon(pts.slice(0,-1),h,0x9a9287)
  for(let i=1;i<pts.length;i++){
   const l=pts[i-1],r=pts[i]
   const p=(u,y)=>[mix(l[0],r[0],u),y,mix(l[1],r[1],u)]
   const len=hypot(r[0]-l[0],r[1]-l[1])
   b.face(p(0,h),p(1,h),p(1,h-.81),p(0,h-.81),0x58514a)
   if(len>11){
    trim.beam(p(0,h+1.1),p(1,h+1.1),.1,.1,0x738585)
    for(let j=0;j<len;j+=7.9){
     let u=j/len
     trim.pipe(p(u,-.7),p(u,h-.12),.46,0x42423f,7)
     trim.box(p(u,h+.48),.127,1.19,.13,steel)
    }
    if(len>19&&R()<.6)light.beam(p(0,h+.02),p(1,h+.02),.21,.18,0x99683f)
   }
  }
 }
}

