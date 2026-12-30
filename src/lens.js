import * as T from 'three'
import {windscreen} from './windscreen.js'
import {min,max,round,clamp} from './math.js'

// Render in scene linear space. Do the transfer to sRGB once, after optical effects.
const vertex=`varying vec2 pos;
void main(){pos=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`
const filter=`varying vec2 pos;
uniform vec2 stride;
uniform sampler2D source;
uniform float threshold;
vec3 tap(vec2 d){
 vec3 c=texture2D(source,pos+stride*d).rgb;
 if(threshold<=0.)return c;
 float l=max(c.r,max(c.g,c.b));
 return min(vec3(6.),c)*smoothstep(.48*threshold,1.44*threshold,l);
}
void main(){
 vec3 c=tap(vec2(.0))*.125;
 c+=.125*(tap(vec2(-1.,1.))+tap(vec2(-1.,-1.))+tap(vec2(1.,1.))+tap(vec2(1.,-1.)));
 c+=.0625*(tap(vec2(-2.,0.))+tap(vec2(2.,0.))+tap(vec2(.0,2.))+tap(vec2(.0,-2.)));
 c+=.03125*(tap(vec2(-2.,-2.))+tap(vec2(2.,-2.))+tap(vec2(-2.,2.))+tap(vec2(2.,2.)));
 gl_FragColor=vec4(c,1.);
}`
const develop=`
varying vec2 pos;
uniform sampler2D frame,zBuffer,hot,soft,wide;
uniform vec2 px,projection;
uniform float impact,vista,ambient,aperture,focus,speed,shakeOff,night,gold,wet;
uniform vec2 vanish;
${windscreen}
float distanceAt(vec2 uv){
 return projection.x/(projection.y-texture2D(zBuffer,uv).r);
}
float noise(vec2 p){
 return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
}
vec3 read(vec2 p){return texture2D(frame,p).rgb;}
float occ(float a,float b,float zone){
 float delta=a-b;
 return smoothstep(.03,.47,delta/zone)*(1.-smoothstep(.65,2.75,abs(delta/zone)));
}
float pair(vec2 stepUV,float z,float r){
 float a=distanceAt(pos+stepUV),b=distanceAt(pos-stepUV);
 // Opposite taps cancel slanted planes, silhouettes do not occlude the sky.
 float q=abs((a+b)*.5-z)/r;
 return (occ(z,a,r)+occ(z,b,r))*smoothstep(.043,.235,q);
}
void main(){
 float z=distanceAt(pos);
 float grain=noise(gl_FragCoord.xy);
 vec3 sample0=read(pos);
 vec3 color=sample0;
 float near=1.-smoothstep(37.,111.,z);
 float radius=clamp(.059*z,.1,.96);
 vec2 stepUV=px*clamp((radius/z)*.32/px.y,1.13,24.);
 float theta=grain*1.571;
 vec2 a=vec2(cos(theta),sin(theta)),b=vec2(-a.y,a.x);
 float occl=0.;
 if(near>0.){
  occl=pair(stepUV*a,z,radius)+pair(stepUV*b,z,radius);
  occl+=pair(stepUV*(a+b)*.29,z,radius*.56)+pair(stepUV*(a-b)*.29,z,radius*.56);
  occl=clamp(occl*.107,0.,.48)*near;
 }
 vec2 fromVanishing=pos-vanish;
 float edge=length((pos-.5)*vec2(1.28,1.05));
 float focal=smoothstep(20.,245.,z)*.89+smoothstep(120.,800.,z)*.77;
 if(aperture>0.)focal=aperture*smoothstep(.08,.93,max(0.,z-focus*.94)/max(1.,z));
 float detail=clamp(.00133/px.y,.7,1.6);
 float blur=focal*detail*mix(1.,.23,vista);
 float move=speed*smoothstep(.164,.69,edge)*smoothstep(.41,1.7,z)*(1.-smoothstep(29.,170.,z));
 if(shakeOff>.5)move*=smoothstep(.12,.193,abs(pos.x-.5))+smoothstep(.35,.55,pos.y);
 move+=impact*impact*(.64+1.5*edge);
 if(blur>.18||move>.025){
  vec2 axis=fromVanishing*move*.039;
  vec3 taps=sample0*1.12;
  float base=1.12;
  vec2 n=a;
  for(int i=0;i<10;i++){
   float t=(float(i)+grain)*.1;
   n=mat2(-.737,.676,-.676,-.737)*n;
   vec2 off=px*n*sqrt(t)*blur+(t-.5)*axis;
   float z1=distanceAt(pos+off);
   float w=mix(1.,smoothstep(.53,.95,z1/z),step(.3,blur));
   taps+=w*read(pos+off);base+=w;
  }
  color=taps/base;
 }else{
  vec3 ring=read(pos+vec2(px.x,0.))+read(pos-vec2(px.x,0.))+read(pos+vec2(0.,px.y))+read(pos-vec2(0.,px.y));
  vec3 residual=sample0-.25*ring;
  color+=clamp(residual*.17,-color*.13,color*.115);
 }
 if(impact>.03){
  vec2 split=px*impact*(pos-.5)*7.;
  color.rb=mix(color.rb,vec2(read(pos+split).r,read(pos-split).b),.74*impact);
  color*=1.+.29*impact-.46*edge*impact;
 }
 if(windshield>.03)color=windshieldRain(pos,z,color);
 color*=1.-occl*ambient;
 vec3 bloom=texture2D(hot,pos).rgb*.29+texture2D(soft,pos).rgb*.41+texture2D(wide,pos).rgb*.30;
 color+=bloom*(.098+.21*night+.026*wet);
 // A short horizontal scatter, confined to bright light sources.
 vec3 scatter=texture2D(hot,pos+vec2(.023,0.)).rgb+texture2D(hot,pos-vec2(.023,0.)).rgb;
 color+=scatter*vec3(.008,.012,.018)*(.47+night);
 float lum=dot(color,vec3(.2126,.7152,.0722));
 float dark=1.-smoothstep(.013,.42,lum);
 vec3 white=mix(vec3(1.,1.01,1.02),vec3(1.071,1.012,.931),gold);
 color*=mix(white,vec3(.923,1.02,1.084),.71*dark);
 color=mix(vec3(lum),color,.947+.082*gold);
 color*=1.-smoothstep(.25,.86,edge)*.245;
 color*=1.+.115*night;
 gl_FragColor=vec4(max(color,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 vec3 rgb=gl_FragColor.rgb;
 rgb=mix(rgb,rgb*rgb*(3.-2.*rgb),.112);
 rgb+=vec3(.018,.022,.028)*(1.-smoothstep(.0,.48,rgb.g));
 gl_FragColor.rgb=rgb+(grain-.5)*.009;
}`
export class Lens{
 constructor(r){
  this.active=false
  const ok=r.extensions.has('EXT_color_buffer_float')||r.extensions.has('EXT_color_buffer_half_float')
  this.supported=ok
  const type=ok?T.HalfFloatType:T.UnsignedByteType
  this.target=new T.WebGLRenderTarget(2,2,{type,depthBuffer:true,depthTexture:new T.DepthTexture(2,2,T.UnsignedIntType)})
  this.blur=[0,1,2].map(()=>new T.WebGLRenderTarget(2,2,{type,depthBuffer:false}))
  this.camera=new T.Camera()
  const tri=new T.BufferGeometry()
  tri.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
  const mat=(fragmentShader,values,toneMapped)=>new T.ShaderMaterial({
   vertexShader:vertex,fragmentShader,toneMapped,depthTest:false,depthWrite:false,
   uniforms:Object.fromEntries(Object.entries(values).map(([key,value])=>[key,{value}]))
  })
  this.filter=mat(filter,{stride:new T.Vector2(),source:null,threshold:1},false)
  this.photo=mat(develop,{
   frame:this.target.texture,zBuffer:this.target.depthTexture,px:new T.Vector2(),projection:new T.Vector2(),
   hot:this.blur[0].texture,soft:this.blur[1].texture,wide:this.blur[2].texture,
   impact:0,vista:0,night:0,gold:0,wet:0,cab:new T.Matrix4(),invProject:new T.Matrix4(),windshield:0,swipe:0,ambient:1,speed:0,aperture:0,focus:1,shakeOff:1,vanish:new T.Vector2()
  },true)
  this.mesh=new T.Mesh(tri,this.photo);this.mesh.frustumCulled=false
 }
 resize(r,level){
  this.active=level>=2&&this.supported
  if(!this.active)return
  const {x:w,y:h}=r.getDrawingBufferSize(new T.Vector2())
  const samples=level>2?min(4,r.capabilities.maxSamples):0
  if(this.target.samples!==samples){this.target.dispose();this.target.samples=samples}
  this.target.setSize(w,h)
  this.photo.uniforms.px.value.set(1/w,1/h)
  this.blur.forEach((rt,i)=>rt.setSize(max(1,round(w/(4<<i))),max(1,round(h/(4<<i)))))
 }
 draw(r,scene,cam,p,opt,mat,menu,photo,radius,glass=null){
  if(!this.active){r.render(scene,cam);return}
  r.setRenderTarget(this.target);r.render(scene,cam)
  const n=mat.u.uNight.value,w=mat.u.uWet.value
  const f=this.filter.uniforms
  this.mesh.material=this.filter
  for(let i=0;i<3;i++){
   const src=i?this.blur[i-1]:this.target
   f.source.value=src.texture;f.stride.value.set((i?1.2:1.87)/src.width,(i?1.2:1.87)/src.height)
   f.threshold.value=i?0:1.06-.62*n
   r.setRenderTarget(this.blur[i]);r.render(this.mesh,this.camera)
  }
  const q=this.photo.uniforms
  q.projection.value.set(cam.near*cam.far/(cam.far-cam.near),cam.far/(cam.far-cam.near))
  q.impact.value=photo||menu?0:(p.kick||0)*opt.shake;q.vista.value=this.sights?1:0;q.night.value=n;q.wet.value=w;q.gold.value=(opt.time===0||opt.time===3)?1-mat.u.uRain.value*.77:0
  q.speed.value=(photo||menu)?0:clamp((p.v-12)/52)*clamp(opt.shake*1.75)
  q.windshield.value=glass&&opt.weather===2?1-p.cover:0
  if(q.windshield.value>.0){
   q.swipe.value=glass.phase
   q.cab.value.copy(glass.group.matrixWorld).invert().multiply(cam.matrixWorld)
   q.invProject.value.copy(cam.projectionMatrixInverse)
  }
  q.ambient.value=.88;q.vanish.value.set(.5,.602)
  q.aperture.value=menu?3.08:photo?2.34:0
  q.focus.value=radius;q.shakeOff.value=opt.view===0||opt.view===3?1:0
  this.mesh.material=this.photo;r.setRenderTarget(null);r.render(this.mesh,this.camera)
 }
}
