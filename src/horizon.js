import * as T from 'three'
import {distantLayer} from './materials.js'
import {floor,cos,sin,rng,abs,max,min,PI,pick,D2R} from './math.js'

const skyVert=`
attribute vec4 tower;
attribute vec4 shape;
attribute vec3 tone;
attribute vec2 feature;
varying vec3 color;
varying float range,facade,id,office,high;
varying vec2 win;
varying vec2 wallUV;
varying vec3 refl,point;
uniform float uNight,uDay;
uniform vec3 uSun;
void main(){
 float c=shape.z,s=shape.w;
 mat2 turn=mat2(c,s,-s,c);
 vec2 xz=turn*(position.xz*shape.xy)+tower.xy;
 vec3 p=vec3(xz.x,(position.y+.5)*tower.z+feature.x,xz.y);
 vec4 view=modelViewMatrix*vec4(p,1.);
 range=length(view.xyz);
 gl_Position=projectionMatrix*view;
 float w=dot(shape.xy,abs(normal.zx));
 office=tower.w;
 vec2 walls=vec2(office>.5?2.1:3.72,office>.5?3.81:3.);
 win=uv*max(vec2(1.),floor(vec2(w,tower.z)/walls+.5));
 wallUV=uv;
 vec2 n=turn*normal.xz;
 vec3 N=vec3(n.x,normal.y,n.y);
 refl=reflect(normalize(p-cameraPosition),N);point=p;
 float shade=dot(N,uSun);
 facade=1.-abs(normal.y);
 id=feature.y;
 high=p.y;
 float ambient=mix(.34,.646,smoothstep(.0,54.,p.y));
 float sun=max(.0,shade)*.672;
 color=tone*((ambient+sun)*uDay+.041)*mix(.425,1.,smoothstep(-2.,19.,p.y));
}
`
const skyFrag=`
uniform float uNight,uLamp,uFog,uDay,uVista,uRain;
uniform vec3 uHorizon,uSky,uSun;
uniform sampler2D uApt,uOffice,uBlue,uLane,uHigh,uWall;
varying vec3 color,refl,point;
varying float range,facade,id,office,high;
varying vec2 win;
varying vec2 wallUV;
float grab(vec2 p){
 vec3 v=fract(p.xyx*vec3(.153,.134,.107));
 v+=dot(v,v.zxy+25.5);
 return fract((v.x+v.y)*v.z);
}
void main(){
 vec3 col=color;
 vec2 panel=abs(fract(win)-.5);
 float seed=fract(id*17.51);
 float detail=1.-smoothstep(1110.+uVista*1470.,2480.+uVista*3910.,range);
 if(facade>.5 && office<1.5){
  vec2 room=floor(win);
  float light=grab(room+id);
  float block=grab(floor(win*vec2(.264,1.))+floor(id)*2.);
  bool glass=office>.5;
  float mask=step(panel.x,glass?.447:.353)*step(panel.y,glass?.34:.28);
  vec3 skin;
  if(glass){
   if(seed>.37)skin=texture2D(uBlue,win/vec2(16.,6.)).rgb;
   else skin=texture2D(uOffice,win/vec2(10.,2.)).rgb;
   skin=mix(vec3(.366,.46,.54),skin,detail);
   vec3 reflection=mix(uHorizon,uSky,clamp(.29+refl.y*1.36,.0,.83));
   float glint=pow(max(.0,dot(refl,uSun)),47.)*(1.-uRain);
   float column=step(.42,abs(fract(win.x*.20)-.5));
   float stripe=step(.468,abs(fract(win.y*.158)-.5));
   col*=skin*(1.51+block*.36);
   col+=reflection*(.039+mask*.057)*(.65+seed*.62);
   col+=(glint*.365*uDay)*vec3(1.,.84,.58);
   col*=1.-.27*stripe+.11*column;
  }else{
   if(seed>.673)skin=texture2D(uHigh,win/vec2(6.,5.)).rgb;
   else if(seed>.284)skin=texture2D(uApt,win/vec2(4.,8.)).rgb;
   else skin=texture2D(uLane,win/vec2(4.,4.)).rgb;
   col*=mix(vec3(.65),skin*1.26,detail)*(.85+.22*block);
   float band=1.-smoothstep(.14,.4,panel.y);
   col*=1.-.14*band;
  }
  float frame=1.-smoothstep(.87,.992,max(abs(wallUV.x*2.-1.),abs(wallUV.y*2.-1.)));
  col*=.892+.108*frame;
  float selected=step(glass?.56:.836,light)*step(.226,block);
  vec3 led=mix(vec3(.69,.879,1.),vec3(1.,.63,.287),step(.343,block));
  col+=led*(mask*selected*(.047+.166*block)+step(.945,block)*.052)*uLamp;
  if(glass&&seed>.575)col+=vec3(.795,.589,.42)*uLamp*.367*step(.988,wallUV.y);
 }else{
  vec2 t=point.xz*.073;
  vec2 tile=abs(fract(t*1.3)-.5);
  float curb=smoothstep(.43,.493,max(tile.x,tile.y));
  float stain=texture2D(uWall,t).r;
  col*=(.716+.33*stain-.237*curb);
  vec2 cap=abs(wallUV-.5);
  col*=.88+.18*step(.46,max(cap.x,cap.y));
  if(office>2.5)col+=vec3(.929,.558,.267)*uLamp*.36*facade;
 }
 float haze=(.000407-uVista*.000246+uFog*.00167)*range;
 float cover=1.-exp(-haze);
 cover*=mix(1.,.83,smoothstep(24.,235.,high));
 cover=mix(cover,1.,smoothstep(4640.+uVista*1440.,7080.+uVista*1830.,range));
 col=mix(col,uHorizon*.82,cover);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`

const apt=[0xdacdb7,0xcdc5b4,0xd1d6d7,0xb6aaa2,0xeddfcf,0xd4cad2,0xb2bcc3]
const office=[0x86a9bf,0x627f96,0x66829a,0x9aaec1,0x768893,0x7b9798,0x9ba5a8]
const roof=[0x71787c,0x909193,0x737d7a,0x9e9990,0x646c77]
export class Horizon{
 constructor(scene,data,m){
  const mat=new T.ShaderMaterial({uniforms:m.u,vertexShader:skyVert,fragmentShader:skyFrag})
  const r=rng(47423),color=new T.Color(),knots=new Map()
  this.knots=[]
  for(let [x,z,w,d,h,deg,glass] of data){
   const key=floor((z+19000)/1120)*64+floor(x/1210)
   if(!knots.has(key))knots.set(key,{tower:[],shape:[],tone:[],feature:[],caps:[]})
   let t=knots.get(key),a=-deg*D2R,c=cos(a),s=sin(a)
   if(h>97&&d>26&&r()>.42)glass=1
   let shade=x===1797&&z===-5035?0xc78c39:pick(r,glass?office:apt)
   const gain=.74+r()*.37,id=r()*100
   function block(cap,u,v,l,b,ht,bottom,type,shade,size=1){
    color.set(shade).multiplyScalar(gain*size)
    let px=x+u*c-v*s,pz=z+u*s+v*c
    if(cap)t.caps.push(px,pz,ht,type,l,b,c,s,color.r,color.g,color.b,bottom,id)
    else{
     t.tower.push(px,pz,ht,type);t.shape.push(l,b,c,s)
     t.tone.push(color.r,color.g,color.b)
     t.feature.push(bottom,id)
    }
   }
   block(false,0,0,w,d,h+1,-1,glass,shade)
   const flat=pick(r,roof)
   if(h>45&&w>14&&d>10){
    const size=glass?.78:.66
    const ht=glass?2.7+r()*3.5:1+r()*1.41
    if(r()>.85&&glass){
     block(true,0,0,w+.66,d+.66,1.21,h-1.05,3,0x525d67)
    }
    block(true,0,0,w*size,d*size,ht,h-.17,2,flat)
    if(glass&&h>94&&r()>.33){
     block(true,0,0,w*.471,d*.48,3+r()*4,h+ht-.3,2,flat,.865)
    }
    let thickness=min(7,2.6+w*.078)
    if(r()>.28)for(let side of [-1,1]){
     block(true,side*(w*.5-thickness*.53),0,thickness,d+1.2,h+1.43,-1,glass,shade,1.27)
    }
   }else if(h>6&&w>10&&d>7){
    if(!glass&&h<25&&w<65&&r()>.5){
     block(true,0,0,w+.52,d+.73,1.26,h-.43,2,pick(r,[0x9e5341,0x76433b,0x46516a]))
     block(true,0,0,w*.93,d*.492,1.05,h+.65,2,0x924637)
    }else{
     const dz=r()>.5?.23:-.23
     block(true,w*(r()-.5)*.56,dz*d,min(14,w*.43),min(8,d*.36),1.44+r()*.95,h-.18,2,flat)
    }
   }
  }
  const box=new T.BoxGeometry()
  for(let set of knots.values()){
   const base=set.tower.length/4
   for(let a=set.caps,i=0;i<a.length;i+=13){
    set.tower.push(a[i],a[i+1],a[i+2],a[i+3]);set.shape.push(a[i+4],a[i+5],a[i+6],a[i+7])
    set.tone.push(a[i+8],a[i+9],a[i+10]);set.feature.push(a[i+11],a[i+12])
   }
   const geo=new T.InstancedBufferGeometry()
   for(let k of ['position','normal','uv'])geo.setAttribute(k,box.attributes[k])
   geo.setIndex(box.index)
   let bbox=new T.Box3()
   for(let i=0;i<set.tower.length;i+=4)bbox.expandByPoint(new T.Vector3(set.tower[i],set.tower[i+2]+set.feature[i/2],set.tower[i+1]))
   bbox.min.y=0;bbox.expandByScalar(92)
   for(let k of ['tower','shape','tone','feature'])geo.setAttribute(k,new T.InstancedBufferAttribute(new Float32Array(set[k]),k==='tone'?3:k==='feature'?2:4))
   geo.instanceCount=set.tower.length/4;geo.boundingBox=bbox;geo.boundingSphere=bbox.getBoundingSphere(new T.Sphere())
   const mesh=new T.Mesh(geo,mat)
   mesh.name='Urban blocks';mesh.layers.set(distantLayer);mesh.renderOrder=1
   this.knots.push({mesh,bbox,base,count:geo.instanceCount})
   scene.add(mesh)
  }
 }
 move(f,low,focus=null){
  for(let {mesh,bbox,base,count} of this.knots){
   const here=bbox.distanceToPoint(f)
   const lens=focus?bbox.distanceToPoint(centre.set(...focus)):Infinity
   mesh.visible=here<(low?2860:5410)||lens<(low?1930:2830)
   mesh.geometry.instanceCount=min(here,lens)<(low?995:2440)?count:base
  }
 }
}
const centre=new T.Vector3()

