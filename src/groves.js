import * as T from 'three'
import {max,min,floor,abs,rng} from './math.js'
import {detailsLayer,groundLayer} from './materials.js'

// A 512 m draw cell shares one impostor and one contact shadow geometry.
// Close roadside foliage uses layered branch meshes in planting.js instead.
const groveV=`
 attribute vec4 stem;
 varying vec3 chroma;
 varying vec2 leafUV;
 varying float fog,edge;
 uniform float uVista,uDay,uNight,uFog,uWet;
 uniform vec3 uSun;
 void main(){
  float h=stem.z;
  float shape=floor(stem.w);
  float variation=fract(stem.w);
  vec2 delta=stem.xy-cameraPosition.xz;
  float dist=max(.01,length(delta));
  vec2 side=vec2(-delta.y,delta.x)/dist;
  vec2 rect=shape<.5?vec2(.002,.285):shape<1.5?vec2(.286,.45):shape<2.5?vec2(.452,.731):vec2(.737,.998);
  float w=(rect.y-rect.x)*2.63*h*(.91+variation*.243);
  vec3 p=vec3(stem.x,-.32,stem.y);
  float scatter=exp(-(.000368-uVista*.00018+uFog*.00152)*dist);
  fog=(1.-scatter)*.93;
  #ifdef GROUND
   p.xz+=vec2(position.x*w,position.y*h*.69)-uSun.xz*min(h*.35,4.17);
   p.y=-.094;
   leafUV=uv;
   edge=.33*scatter;
   chroma=vec3(.008,.014,.009);
  #else
   p.xz+=side*w*position.x;
   p.y+=uv.y*h;
   float twist=step(.5,fract(variation*7.));
   leafUV=vec2(mix(rect.x,rect.y,abs(uv.x-twist)),mix(.038,.998,uv.y));
   vec3 green=mix(vec3(.456,.766,.45),vec3(.94,.869,.556),variation*variation);
   float top=.39+.75*smoothstep(.02,.88,uv.y);
   float facing=dot(side,uSun.xz);
   float light=.86+.34*facing*position.x+clamp(dot(-delta/dist,uSun.xz),.0,1.)*.21;
   chroma=green*light*top*(1.32*uDay+.028)*(.87+variation*.32)*(1.-uWet*.22);
   edge=.205+.15*(1.-smoothstep(143.,728.,dist));
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }
`
const groveF=`
 uniform sampler2D crown;
 uniform vec3 uHorizon;
 varying vec3 chroma;
 varying vec2 leafUV;
 varying float fog,edge;
 void main(){
  #ifdef GROUND
   vec2 center=leafUV*2.-1.;
   float visibility=1.-smoothstep(.13,1.,dot(center,center));
   gl_FragColor=vec4(chroma,edge*visibility);
  #else
   vec4 tex=texture2D(crown,leafUV);
   if(tex.a<edge)discard;
   vec3 color=mix(tex.rgb*chroma,uHorizon*.79,fog);
   gl_FragColor=vec4(color,1.);
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`
function material(m,ground){
 return new T.ShaderMaterial({
  uniforms:{...m.u,crown:{value:m.tex.trees}},
  vertexShader:groveV,fragmentShader:groveF,
  defines:ground?{GROUND:1}:{},side:T.DoubleSide,
  depthWrite:!ground,transparent:ground,forceSinglePass:true
 })
}
export class Groves{
 constructor(scene,m){
  this.cells=[];this.last=null
  if(typeof window==='undefined')return
  this.ready=fetch('./data/groves.bin').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status))
   .then(buf=>this.unpack(scene,m,buf)).catch(e=>console.warn('Woodland data unavailable',e))
 }
 unpack(scene,m,buf){
  const bytes=new Uint8Array(buf),rand=rng(89726)
  const rows=new Map()
  const cellAt=i=>((bytes[i+1]>>2)<<8)+(bytes[i+3]>>2)
  for(let i=0;i<bytes.length;i+=5){
   const key=cellAt(i)
   rows.set(key,(rows.get(key)||0)+1)
  }
  for(const [k,n] of rows)rows.set(k,{a:new Float32Array(n*4),j:0})
  for(let i=0;i<bytes.length;i+=5){
   const row=rows.get(cellAt(i)),data=row.a,k=row.j
   data[k]=(bytes[i]+256*bytes[i+1]-24000)*.5
   data[k+1]=(bytes[i+2]+256*bytes[i+3]-44500)*.5
   data[k+2]=(bytes[i+4]&63)*.25
   data[k+3]=(bytes[i+4]>>6)+rand()*.999
   row.j+=4
  }
  this.rows=rows
  this.base=new T.PlaneGeometry(1,1);this.scene=scene
  this.wood=material(m,false);this.shade=material(m,true)
  for(let [k,row] of rows){
   row.x=(k>>8)*512-12000+256;row.z=(k&255)*512-22250+256
   row.k=k
   // Thin the less important strips evenly for the mobile preset.
   for(let i=row.j-4;i>0;i-=4){
    const t=floor(rand()*(1+i*.25))*4
    for(let l=0;l<4;l++){
     const a=row.a,v=a[i+l];a[i+l]=a[t+l];a[t+l]=v
    }
   }
   this.cells.push(row)
  }
  this.last=null
 }
 bind(row){
  const g=new T.InstancedBufferGeometry(),base=this.base
  for(let key of ['position','uv'])g.setAttribute(key,base.getAttribute(key))
  g.setAttribute('stem',new T.InstancedBufferAttribute(row.a,4))
  g.setIndex(base.index)
  g.boundingSphere=new T.Sphere(new T.Vector3(row.x,9,row.z),377)
  const draw=(mat,layer)=>{
   const mesh=new T.Mesh(g,mat);mesh.name='Neighbourhood planting'
   mesh.renderOrder=2;mesh.layers.set(layer)
   this.scene.add(mesh)
   return mesh
  }
  row.geo=g;row.trees=draw(this.wood,detailsLayer);row.floor=draw(this.shade,groundLayer)
 }
 move(f,low,focus=null){
  if(!this.cells.length)return
  let prev=this.last
  if(prev&&prev.low===low&&prev.focus===focus&&abs(prev.x-f.x)<86&&abs(prev.z-f.z)<86)return
  this.last={x:f.x,z:f.z,low,focus}
  for(let row of this.cells){
   const nearest=(x,z)=>max(0,abs(x-row.x)-256)**2+max(0,abs(z-row.z)-256)**2
   const d=min(nearest(f.x,f.z),focus?nearest(focus[0],focus[2]):Infinity)
   const limit=focus?(low?1030:1740):low?651:1320
   if(d>limit**2){
    if(row.geo){
     row.trees.visible=row.floor.visible=false
     if(d>(limit+1210)**2){
      row.trees.removeFromParent();row.floor.removeFromParent();row.geo.dispose()
      row.geo=row.trees=row.floor=null
     }
    }
    continue
   }
   if(!row.geo)this.bind(row)
   row.trees.visible=true;row.floor.visible=!low&&d<(focus?1170:665)**2
   const factor=low?(d<162000?.62:.4):(d>1210000?.74:1)
   row.geo.instanceCount=floor(row.j*.25*factor)
  }
 }
}

