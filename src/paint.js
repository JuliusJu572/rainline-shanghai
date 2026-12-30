import * as T from 'three'
import {prepareSurface,sidewall,doors} from './panels.js'

// A camera anchored just above the bonnet. The environment sampled by the
// clear coat changes as the car passes under trusses, cables and gantries.
export class PaintProbe{
 constructor(renderer,mat){
  const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')
  this.cube=new T.WebGLCubeRenderTarget(256,{type:hdr?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  this.eye=new T.CubeCamera(.17,3600,this.cube)
  this.eye.layers.set(0)
  this.eye.layers.enable(3);this.eye.layers.enable(12)
  this.eye.coordinateSystem=renderer.coordinateSystem
  this.eye.updateCoordinateSystem()
  this.phase=0;this.station=NaN;this.weather=''
  this.u={localEnvironment:{value:this.cube.texture},amount:{value:0},water:mat.u.uWet,rain:mat.u.uRain}
  this.prev=NaN
 }
 draw(r,scene,p,f,opt,quality,menu,time){
  const k=opt.time*10+opt.weather
  if(quality===1&&!menu){this.u.amount.value=0;this.station=NaN;return}
  const desired=quality>3?384:quality>2?256:128
  let full=!(Math.abs(this.station-p.s)<40)||k!==this.weather
  if(desired!==this.cube.width){this.cube.setSize(desired,desired);full=true}
  if(time<this.last)full=true
  if(!full&&Math.abs(p.s-this.prev)<.5&&time-this.last<.5)return
  if(!full&&quality<=2&&time-this.last<.072)return
  this.last=time;this.prev=p.s;this.u.amount.value=1;this.weather=k
  if(quality>=3){this.eye.layers.enable(10);this.eye.layers.enable(3)}
  else{this.eye.layers.disable(10);this.eye.layers.disable(3)}
  this.eye.position.set(f.x,f.y+1.14,f.z)
  this.eye.updateMatrixWorld()
  const update=r.shadowMap.autoUpdate
  r.shadowMap.autoUpdate=false
  const t=this.cube.texture
  t.generateMipmaps=false
  // An initial sweep, then time-slice the moving probe across frames.
  const n=full?6:quality===4?2:1
  for(let i=0;i<n;i++){
   let face=full?i:[0,1,5,4,2][this.phase++%5]
   if(i===n-1)t.generateMipmaps=true
   r.setRenderTarget(this.cube,face)
   r.render(scene,this.eye.children[face])
  }
  r.setRenderTarget(null)
  this.station=p.s;r.shadowMap.autoUpdate=update
 }
 nearby(car){
  for(let key of ['paint','glass']){
   const m=car.materials[key]
   if(!m)continue
   const base=key==='paint'?.118:.315
   m.envMapIntensity=.78
   m.customProgramCacheKey=()=>'moving-car-'+key
   m.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,this.u)
    sh.fragmentShader='uniform samplerCube localEnvironment; uniform float amount;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 n=inverseTransformDirection(normal,viewMatrix);
     vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
     vec3 r=reflect(-eye,n);
     float weight=pow(clamp(1.-dot(eye,n),.0,1.),4.);
     float seen=(1.-smoothstep(16.,42.,length(vViewPosition)))*amount;
     vec3 e=textureLod(localEnvironment,r,1.65).rgb;
     e=mix(vec3(.035,.036,.042),e,smoothstep(-.36,-.09,r.y));
     float coat=seen*mix(${base.toFixed(3)},.62,weight);
     outgoingLight=mix(outgoingLight,e,coat);
     #include <opaque_fragment>`)
   }
  }
 }
 apply(car){
  prepareSurface(car)
  const mats=car.materials
  for(let name of ['paint','glass','metals','lens','wheeltrim']){
   const m=mats[name]
   if(!m?.isMeshStandardMaterial)continue
   const glass=name==='glass'||name==='lens'
   const paint=name==='paint'
   const wheel=name==='wheeltrim'
   const gain=glass?.47:paint?.162:wheel?.08:.32
   m.envMapIntensity=paint?.56:glass?.29:.85
   if(paint){m.clearcoatRoughness=.114;m.roughness=.267;m.metalness=.302}
   m.customProgramCacheKey=()=>'local-coat-'+name
   m.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,this.u,{dents:{value:car.bodywork.marks},stamp:{value:doors(car.i)},rubber:{value:sidewall()}})
    sh.vertexShader='attribute vec3 shellCoord; varying vec3 vSheet;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vSheet=shellCoord;
    `)
    sh.fragmentShader=`uniform samplerCube localEnvironment;
     uniform sampler2D stamp,rubber;
     uniform vec4 dents[4];
     uniform float water,amount,rain;
     varying vec3 vSheet;
     float coatHash(vec3 p){
      vec3 a=fract(p*vec3(.1213,.1557,.1359));a+=dot(a,a.zxy+29.77);
      return fract(a.z*(a.x+a.y));
     }
     vec3 bead(vec3 xyz,float rate,float wet){
      vec3 p=xyz*rate,id=floor(p);
      float a=coatHash(id);
      vec3 offset=vec3(a,coatHash(id.yzx+2.),coatHash(id.zxy+5.))-.5;
      vec3 diff=fract(p)-.5-offset*.57;
      float size=.025+.163*wet*a;
      float d=length(diff);
      return diff*(1.-smoothstep(size*.78,size,d))*step(.29,a)*2.7;
     }
    `+sh.fragmentShader.replace('#include <opaque_fragment>',`
      if(amount>.0){
       vec3 N=inverseTransformDirection(normal,viewMatrix);
       vec3 V=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
       float facing=max(.0,dot(V,N));
       float edge=pow(1.-facing,4.5);
       float closeUp=1.-smoothstep(2.3,7.6,length(vViewPosition));
       float wet=water*.52+rain*.42;
       float glitter=(coatHash(floor(vSheet*390.))-.5)*closeUp;
       vec3 droplet=vec3(0.);
       if(wet>.12&&closeUp>.0){
        droplet=bead(vSheet,47.,wet)+bead(vSheet,98.,wet)*.71;
        droplet*=wet*closeUp;
       }
       vec3 bent=normalize(N+droplet+glitter*.003);
       vec3 R=reflect(-V,bent);
       float level=${paint?'.43+roughnessFactor*1.44+abs(glitter)*.37':glass?'.52':'1.58'};
       vec3 world=textureLod(localEnvironment,R,level).rgb;
       vec3 floorColor=vec3(.049,.055,.059)*(1.-water*.48);
       world=mix(world,floorColor+.041*world,1.-smoothstep(-.36,-.064,R.y));
       float glancing=mix(${gain.toFixed(3)},1.,edge);
       vec3 signal=world*mix(vec3(1.),diffuseColor.rgb,${paint?'.21':'.061'});
       float amountReflected=glancing*${paint?'.52':glass?'.696':'.36'};
       outgoingLight=outgoingLight*(1.-amountReflected*${paint?'.85':'.53'})+signal*amountReflected;
       outgoingLight+=glitter*${paint?'.032':'.002'}*outgoingLight;
       outgoingLight+=length(droplet)*signal*.41;
       ${paint?'outgoingLight*=vec3(1.057,1.026,1.02);':''}
       ${glass?'diffuseColor.a=min(1.,diffuseColor.a+edge*.34);':''}
      }
      ${paint||name==='glass'?`
      vec2 projected=vec2(.5-vSheet.z/5.28,(vSheet.y+.21)/2.08);
      float sideArea=smoothstep(.612,.726,abs(vSheet.x));
      vec4 panel=texture2D(stamp,projected);
      vec3 recess=mix(.11*outgoingLight,min(outgoingLight*1.26+.037,panel.rgb),smoothstep(.025,.18,panel.g));
      outgoingLight=mix(outgoingLight,recess,sideArea*panel.a*.916);
      `:''}
      ${paint?`
      for(int j=0;j<4;j++){
       vec4 mark=dents[j];
       if(mark.w<.12)continue;
       vec3 local=vSheet-mark.xyz;
       vec2 q=vec2(j>=2?local.z:local.x,local.y+.057*local.x+.081*local.z);
       float back=j>=2?abs(local.x):abs(local.z);
       float abrasion=(1.-smoothstep(.135,.395,back))*(1.-smoothstep(.026,.716,length(q*vec2(.715,2.34))))*mark.w;
       float fleck=coatHash(floor(vSheet*vec3(91.,188.,111.)));
       float line=coatHash(vec3(floor(q.y*144.+.85*sin(q.x*6.)),float(j),3.));
       float stain=clamp((.24+line*.86+fleck*.36)*abrasion,0.,1.);
       float scratch=step(.739,stain)*step(.37,fleck);
       vec3 scuff=mix(vec3(.086,.065,.048),vec3(.49,.496,.47),step(.74,line))*(.47+fleck*.48);
       outgoingLight=mix(outgoingLight*(1.-.47*stain),scuff,clamp(.165*stain+.51*scratch,.0,.72));
      }
      `:''}
      ${wheel?`
      float r=length(vSheet.yz);
      float mask=1.-smoothstep(.036,.10,diffuseColor.g);
      float tire=mask*smoothstep(.626,.723,r);
      vec3 logo=texture2D(rubber,vSheet.zy*.50+.5).rgb;
      float grooves=1.-smoothstep(.06,.197,abs(fract(vSheet.x*10.7)-.5));
      float tread=mix(1.,.58,grooves*smoothstep(.93,1.,r));
      vec3 shadeTire=(.135+logo*.48)*outgoingLight+logo*.236+vec3(.0024,.0028,.0034);
      outgoingLight=mix(outgoingLight,shadeTire*tread,tire);
      if(r<.615&&diffuseColor.g>.11)outgoingLight*=.78+.08*sin(317.*r);
      `:''}
      #include <opaque_fragment>`)
   }
  }
 }
}
