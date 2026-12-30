import * as T from 'three'
import {canvasTexture,glowTexture} from './geometry.js'
import {times,weatherList} from './cars.js'
import {max,min,clamp,mix,rng,PI,TAU,cos,sin} from './math.js'
export const localLayer=1, groundLayer=2, detailsLayer=3, driverLayer=4, closeLayer=5,
 distantLayer=9, landmarkLayer=10, cityLayer=11, avenueLayer=12

const prefix=`
uniform float uNow, uNight, uWet, uRain, uLamp, uDay, uFog;
uniform vec3 uSun, uHorizon, uSky;
uniform vec3 uCar;
uniform float uDir,uLake;
varying vec3 vPoint;
varying vec2 vCoord;
float hash12(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float lineMask(float dist,float width){
 float aa=clamp(fwidth(dist)*.55,.006,.28);
 return 1.-smoothstep(width-aa,width+aa,abs(dist));
}
`
function modify(mat,name,uniforms,custom={}){
 mat.customProgramCacheKey=()=>name
 mat.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,uniforms)
  sh.vertexShader='varying vec3 vPoint; varying vec2 vCoord;\\n'.replace('\\n','\n')+(custom.has?'attribute vec3 extra; varying vec3 vExt;\n':'')+sh.vertexShader.replace('#include <begin_vertex>',
   `#include <begin_vertex>
    vPoint=(modelMatrix*vec4(position,1.)).xyz;
    vCoord=uv;
    ${custom.has?'vExt=extra;':''}
   `)
  sh.fragmentShader=prefix+(custom.has?'varying vec3 vExt;\n':'')+(custom.def||'')+'\n'+sh.fragmentShader
  for(const [chunk,code] of Object.entries(custom.after||{})){
   const needle='#include <'+chunk+'>'
   sh.fragmentShader=sh.fragmentShader.replace(needle,needle+'\n'+code)
  }
  if(custom.finish)sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',custom.finish+'\n#include <opaque_fragment>')
  if(custom.fog)sh.fragmentShader=sh.fragmentShader.replace('#include <fog_fragment>',custom.fog)
 }
 return mat
}
const longFog=`#ifdef USE_FOG
 float fd=vFogDepth*fogDensity;
 float veil=mix(.74,.99,uFog);
 float farFog=mix(1.-exp(-fd*.57),1.-exp(-fd*fd),uFog)*veil;
 farFog=mix(farFog,1.,smoothstep(7420.,9510.,vFogDepth));
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,farFog);
#endif`
function cityMaterial(u){
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 return modify(mat,'town-v5',u,{has:true,def:`
uniform sampler2D uApt,uOffice,uLane,uHigh,uBlue;
`,after:{color_fragment:`
 vec2 win=vCoord;
 vec3 faceN=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
 bool apt=vExt.x<.5;
 float seed=vExt.y,variety=fract(seed*.4931);
 float range=length(vPoint-cameraPosition);
 vec3 skin;
 float hSide=0.;
 vec2 pn=fract(win);
 if(apt){
  if(variety>.725)skin=texture2D(uLane,win/vec2(4.,4.)).rgb*1.63;
  else if(variety>.355)skin=texture2D(uHigh,win/vec2(6.,5.)).rgb*1.36;
  else skin=texture2D(uApt,win/vec2(4.,8.)).rgb*1.12;
 }else{
  if(variety>.33)skin=texture2D(uBlue,win/vec2(16.,6.)).rgb;
  else skin=texture2D(uOffice,win/vec2(10.,2.)).rgb;
 }
 float lights=hash12(floor(win)+vec2(seed,seed*7.0));
 vec3 view=normalize(vPoint-cameraPosition);
 vec3 refl=reflect(view,faceN);
 float vertical=clamp(.31+refl.y*1.77,.05,.98);
 vec3 shine=mix(uHorizon,uSky,vertical)*(.3+vertical*.36);
 float hot=pow(max(0.,dot(refl,uSun)),47.);
 vec3 base=diffuseColor.rgb;
 float group=hash12(vec2(floor(win.x*.2),seed+floor(win.y*1.)));
 float edge=1.-smoothstep(.12,.875,abs(dot(faceN,-view)));
 vec3 glass=mix(skin*1.28,shine,clamp(.09+vertical*.18+edge*.21,.0,.74))*(.73+.27*lights);
 vec3 color=apt?skin:glass;
 float ao=smoothstep(-7.,30.+seed*.18,vPoint.y);
 float foot=clamp((vPoint.y+6.)*.077,.0,1.);
 vec2 w=abs(pn-.5);
 float frame=apt?(1.-smoothstep(.337,.39,w.x))*(1.-smoothstep(.194,.238,abs(pn.y-.575))):
      (1.-smoothstep(.422,.493,w.x))*(1.-smoothstep(.26,.323,abs(pn.y-.59)));
 diffuseColor.rgb=base*color*(apt?1.17:1.14)*mix(.53,1.,ao)*mix(.66,1.,foot);
 diffuseColor.rgb*=mix(.89,1.07,group);
 float shade=smoothstep(.17,.32,abs(pn.y-.55));
 float warm=hash12(floor(win*vec2(.45,1.))+seed);
 float lit=step(lights,mix(.031,apt?.24:.49,uNight))*frame*pow(uLamp,1.38);
 vec3 tungsten=mix(vec3(.73,.842,1.),vec3(1.,.63,.309),step(.34,warm));
 lit*=mix(.26,1.,warm)*(1.-.33*shade);
 lit*=1.-.44*step(.962,pn.x);
 float cut=1.-smoothstep(86.,625.,range);
 float broad=step(.745,group)*.12;
 totalEmissiveRadiance+=tungsten*mix(lit,broad*uLamp*.49,.8*(1.-cut))*(.13+vExt.z*.18+lights*.47)*(apt?.67:.94);
 totalEmissiveRadiance+=(apt?.035:.21)*hot*uDay*vec3(1.,.89,.724);
 totalEmissiveRadiance+=shine*base*(apt?.024:.095)*frame*uDay;
 if(!apt){
  diffuseColor.rgb*=1.-.255*step(pn.x,.031);
  if(vExt.x>1.5){
   float seam=1.-smoothstep(.426,.498,w.y);
   float elevation=smoothstep(10.,608.,vPoint.y);
   vec3 ss=mix(vec3(.069,.118,.159),uHorizon*.89,smoothstep(-.26,.45,refl.y));
   float specular=pow(max(0.,dot(refl,uSun)),26.)*(1.-uRain);
   float skyline=clamp(.29+.56*elevation+dot(faceN,uSun)*.36,.09,1.);
   diffuseColor.rgb=base*(.31+.43*group+.286*seam)*(skyline+.157);
   totalEmissiveRadiance+=ss*(.017+.221*skyline)*mix(.69,1.,seam)+uDay*specular*vec3(.56,.49,.36);
   totalEmissiveRadiance+=tungsten*lit*.57+uLamp*vec3(.045,.071,.147)*group;
  }
  totalEmissiveRadiance+=vec3(.9,.55,.23)*uLamp*.18*step(.985,fract(vCoord.y*.125))*step(.64,vExt.z);
 }
`},fog:longFog})
}

function asphalt(u){
 const mat=new T.MeshStandardMaterial({roughness:.82,metalness:.015,side:T.DoubleSide,vertexColors:true,envMapIntensity:.23})
 return modify(mat,'asphalt-v3',u,{has:true,def:`
 uniform sampler2D uTar,uFine,uRough,uMirror,uWear,uPits;
 uniform mat4 uReflectPV;
 uniform float uReflect;
 float surfNoise(vec2 p){
  vec2 a=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash12(a),hash12(a+vec2(1.,0.)),f.x),mix(hash12(a+vec2(0.,1.)),hash12(a+1.),f.x),f.y);
 }
 float band(float dx,float blur){return 1.-smoothstep(.0,blur,abs(dx));}
 `,after:{color_fragment:`
 float x=vCoord.x,s=vCoord.y,span=vExt.x,aux=vExt.y,covered=max(vExt.z,0.);
 float wet=uWet*(1.-covered*.94),viewDist=length(cameraPosition-vPoint);
 float sharp=1.-smoothstep(18.,195.,viewDist);
 vec2 p=vCoord.xy;
 vec2 mac=vec2(x+.006*s,s)*vec2(.318,.122);
 vec2 uv1=vec2(p.x+p.y*.153,p.y-p.x*.153)*.102;
 vec2 uv2=vec2(p.x+p.y*.051,p.y-p.x*.051)*.158;
 vec3 rough=texture2D(uRough,uv2).rgb-.5;
 vec3 pit=texture2D(uPits,vec2(x*.089,s*.091)).rgb-.5;
 vec3 large=texture2D(uTar,uv1).rgb;
 vec3 micro=texture2D(uFine,uv2).rgb;
 vec3 wear=texture2D(uWear,vec2(x*.076,s*.071)).rgb;
 float fine=min(1.,micro.g*9.4);
 float ash=clamp((micro.g-.062)*13.,-.48,.68);
 float chip=clamp(large.g-.195,-.095,.12);
 float crack=clamp((wear.g-.121)*4.65,-.565,.45);
 float poolNoise=surfNoise(mac)*.56+.255*surfNoise(mac*3.79)+.185*surfNoise(mac*11.);
 float longMark=surfNoise(vec2(x*12.,s*.18));
 float cent=mod(x+.011*sin(s*.21),3.5)-1.75;
 float tread=abs(cent)-.822-.062*sin(s*.065);
 float worn=band(tread,.45);
 float roller=band(tread,.163)*(.2+.7*longMark);
 float shoulder=min(x,span+aux-x);
 float hump=band(cent,.91);
 float dark=clamp(1.-worn*.149-roller*.082-hump*.049,.61,1.);
 float ac=clamp(micro.g*.68+.037+chip*.161+crack*.053,.017,.223)*dark;
 float paver=band(abs(cent)-1.61+.051*(poolNoise-.5),.021+.008*longMark);
 float scuff=band(abs(cent+.068*sin(s*.023))-.96,.18)*(.44+.67*surfNoise(vec2(x*37.,s*.62)));
 float scratch=band(x-3.5*floor(x/3.5+.5)-.276-.064*surfNoise(mac*1.6),.028)*smoothstep(.50,.81,surfNoise(mac*.25));
 ac*=1.-paver*.175-scuff*.106-.58*scratch;
 ac*=1.+sharp*(ash*.204+crack*.096);
 vec3 asphalt=vec3(.993,1.,1.047)*ac*(.81+.294*poolNoise);
 float depression=.42*surfNoise(mac*.41)+.35*poolNoise+.17*worn+.127*longMark+.12*crack+.1*chip;
 float pool=smoothstep(.564,.78,depression+.129*(wet-.72))*smoothstep(.17,.94,wet);
 float water=wet*clamp(.255+.52*poolNoise+.205*worn+.238*longMark+.14*crack,.09,1.);
 float film=clamp(.66*water+.75*pool,0.,1.);
 asphalt*=1.-film*.49;
 float apron=smoothstep(-.16,.87,shoulder);
 asphalt*=mix(.58,1.,apron);
 float stripe=1.-smoothstep(1.481-fwidth(s)*.30,1.524+fwidth(s)*.3,abs(mod(s,9.)-1.5+chip*.05));
 float abrade=sharp*(chip*.109+crack*.012+ash*.016);
 float edge=lineMask(shoulder-.115+abrade,.082);
 float laneLine=lineMask(cent-1.75*sign(cent)+abrade,.077)*stripe*step(1.66,x)*step(x,span+aux-.93);
 float rub=surfNoise(vec2(x*2.,s*.36));
 float colorLoss=clamp(.77+longMark*.183+crack*.432+chip*.51+ash*.39,.153,.982);
 colorLoss*=1.-.67*smoothstep(.615,.923,rub+.27*crack-.35*ash)*sharp;
 float marking=max(edge,laneLine)*colorLoss;
 if(vExt.z<-.5)marking=edge*colorLoss;
 vec3 laneTint=vec3(.736,.726,.688)*(1.-.22*film)*(.859+fine*.253);
 diffuseColor.rgb*=mix(asphalt,laneTint,marking);
 float seam=abs(s-67.*floor(s/67.+.5));
 if(abs(s-9185.74)<375.)seam=abs(mod(s-9185.74+46.25,92.5)-46.25);
 if(vExt.z<-.5)seam=9.;
 float strip=lineMask(seam,.251)*sharp;
 float comb=abs(fract(x*8.333)-.5);
 float cut=max(lineMask(seam,.023+.031*step(.24,comb)),lineMask(seam-.159,.019))*sharp;
 float bolt=lineMask(seam-.104,.024)*lineMask(mod(x+.15,.3)-.15,.023)*sharp;
 float steelEdge=lineMask(seam-.067,.016)*sharp;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.111,.119,.123)*(.86+crack*.4),strip*.89);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01,.013,.017),max(cut,bolt));
 diffuseColor.rgb+=vec3(.192,.201,.21)*steelEdge;
 diffuseColor.rgb*=.982-.52*covered;
 float edgeDrain=band(shoulder+.045,.148)*smoothstep(.28,.82,poolNoise+crack*.25);
 diffuseColor.rgb*=1.-.72*edgeDrain;
 `,roughnessmap_fragment:`
 roughnessFactor=clamp(.875+rough.y*1.31+crack*.236+ash*.058-.605*film-strip*.35+cut*.37,.219,.986);
 roughnessFactor=mix(roughnessFactor,.476-.09*wet,marking*.58);
 `,normal_fragment_maps:`
 vec2 bump=rough.xy*1.34+pit.xy*.93;
 vec3 perturb=mat3(viewMatrix)*vec3(bump.x,0.,bump.y);
 normal=normalize(normal+perturb*(1.17-.79*film)*sharp*(1.-.73*strip));
 `},finish:`
 float incident=clamp(dot(normalize(cameraPosition-vPoint),vec3(0.,1.,0.)),0.,1.);
 float fresnel=.035+.965*pow(1.-incident,4.7);
 float angleLoss=1.-smoothstep(18.,109.,viewDist);
 if(uReflect>.0&&uLake<.5&&wet>.04&&viewDist<159.){
  vec4 qR=uReflectPV*vec4(vPoint,1.);
  vec2 st=qR.xy/qR.w*.5+.5;
  float fade=smoothstep(.0,.083,st.x)*smoothstep(.0,.083,1.-st.x)*smoothstep(.0,.052,st.y)*smoothstep(.0,.052,1.-st.y);
  float gloss=clamp(film*.67+pool*.71,0.,1.);
  vec2 ripple=vec2(surfNoise(mac*9.)-.5,poolNoise-.5)*.025;
  vec2 jitter=(bump*vec2(.167,.42)+ripple)*mix(1.12,.171,gloss);
  float blur=mix(4.12,.62,gloss);
  vec3 specBlur=textureLod(uMirror,clamp(st+jitter,.001,.999),blur).rgb;
  specBlur+=textureLod(uMirror,clamp(st+vec2(-jitter.x,-2.28*jitter.y)-.5*ripple,.001,.999),blur+.49).rgb;
  specBlur+=textureLod(uMirror,clamp(st+vec2(.31*jitter.x,1.47*jitter.y),.001,.999),blur+.76).rgb;
  specBlur*=.333;
  float contribution=(.095+.68*fresnel)*clamp(.39*film+.514*pool,0.,1.)*fade*angleLoss;
  outgoingLight=mix(outgoingLight,specBlur,contribution*(1.-marking*.63));
 }else{
  outgoingLight+=uHorizon*.065*fresnel*film;
 }
 vec2 localCar=vec2(x-uCar.x,(s-uCar.y)*uDir);
 if(vExt.z>-.5){
  float y=localCar.y;
  float lamps=smoothstep(2.15,4.2,y)*(1.-smoothstep(12.,41.,y))*
  (1.-smoothstep(.24,1.,abs(abs(localCar.x)-.88)/max(1.35,y*.284)));
  outgoingLight+=vec3(.39,.45,.53)*lamps*uLamp*(.11+marking*.59)*(.68+.4*fine);
 }
 float pole=abs(mod(s+16.,32.)-16.);
 float light=(1.-smoothstep(0.,12.,pole))*(1.-smoothstep(.5,12.,x));
 outgoingLight+=vec3(.89,.61,.34)*uLamp*light*(.015+film*.016);
 outgoingLight*=.984+sharp*(.65*bump.x+.194*ash*(1.-film*.42)+.161*crack);
 `})
}

function waterMaterial(u){
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
 return modify(mat,'river',u,{fog:longFog,def:'uniform sampler2D uRough,uMirror,uWear;uniform mat4 uReflectPV;',after:{color_fragment:`
 vec2 drift=vec2(uNow*.033,uNow*.017);
 vec3 r=texture2D(uRough,vPoint.xz*.03+drift).rgb-.5;
 r+=texture2D(uRough,vPoint.xz*.08-drift.yx).rgb-.5;
 vec2 w=vPoint.xz;
 float dist=max(1.,distance(cameraPosition,vPoint));
 float detail=1.-smoothstep(140.,1410.,dist);
 float chop=sin(1.37*w.x+1.27*w.y+uNow*1.28+sin(.21*w.y-.22*w.x+uNow*.29));
 float peak=sin(.59*w.x+.87*w.y-uNow*1.477+sin(.11*w.x+uNow*.36)*3.21);
 float longWave=sin(.232*w.x-1.783*w.y+.73*uNow+sin(.39*w.y));
 float fine=sin(3.42*w.x-1.96*w.y+uNow*1.993+chop+peak)*detail;
 float coarse=.23*chop+.47*peak+.166*longWave+.228*fine;
 r.xy+=vec2(coarse*.117,.061*(longWave+.66*peak+.5*fine));
 vec3 n=normalize(vec3(r.r*.402,1.,r.g*.574));
 vec3 eye=normalize(vPoint-cameraPosition);
 float power=pow(1.-abs(dot(eye,n)),3.);
 vec3 ref=reflect(eye,n);
 float sun=pow(max(.0,dot(ref,uSun)),110.);
 vec3 bed=mix(vec3(.042,.074,.078),vec3(.127,.129,.097),clamp(.497+.216*coarse-abs(eye.y)*.28,0.,1.));
 vec3 color=mix(bed,uHorizon,.062+power*.51)*mix(.069,1.,uDay);
 vec3 micro=texture2D(uWear,vPoint.xz*vec2(.023,.052)+vec2(.013,-.03)*uNow).rgb;
 float large=texture2D(uWear,vPoint.xz*.003-drift*.069).g;
 float swell=sin(.52*vPoint.x+.9*vPoint.z+uNow*1.23+large*15.)*.47;
 if(uLake>.5){
  vec4 P=uReflectPV*vec4(vPoint,1.);
  vec2 uv=P.xy/P.w*.5+.5;
  vec2 offset=r.rg*vec2(.057,.238)+vec2(.009*(large-.123),.003*swell);
  float mixA=smoothstep(0.,.07,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
  vec3 env=textureLod(uMirror,clamp(uv+offset,.002,.998),1.35).rgb;
  env+=textureLod(uMirror,clamp(uv-offset*.7,.002,.998),1.49).rgb;
  float fresnel=pow(1.-clamp(-eye.y,0.,1.),3.);
  color=mix(color,env*.5,mixA*(.23+.49*fresnel));
 }
 color*=.791+1.04*micro.g+.28*large+.076*swell+.114*coarse;
 diffuseColor.rgb=color+(sun*.63+pow(max(.0,dot(ref,uSun)),1370.)*3.71)*vec3(1.,.76,.47)*uDay*(1.-uRain);
`}})
}
function lamps(u){
 const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 return modify(mat,'lights',u,{after:{color_fragment:`
 diffuseColor.rgb*=.31+2.9*uLamp;
 `},fog:longFog})
}
export async function textures(small=false){
 const loader=new T.TextureLoader(),out={}
 await Promise.all(['aggregate','aggregateN','chip','pits','distress','wall','mould','stain','apartment','office','curtain','lanehouse','highrise','grass','bark','canopy','weeds','shops','pavers','roof','slab','leather','trees','gold','noon','cloud','river','bund'].map(async name=>{
  const t=await loader.loadAsync((small?'./mobile/':'./assets/')+name+'.webp').catch(e=>{
   if(!small)throw e
   return loader.loadAsync('./assets/'+name+'.webp')
  })
  if(!['aggregateN','mould','pits','leather','gold','noon','cloud'].includes(name))t.colorSpace=T.SRGBColorSpace
  if(['aggregate','aggregateN','chip','pits','distress','wall','mould','stain','apartment','office','curtain','lanehouse','highrise','grass','bark','weeds','shops','pavers','roof','slab','leather'].includes(name)){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=small?2:4}
  if(['gold','noon','cloud'].includes(name))t.wrapS=T.RepeatWrapping
  if(['river','bund'].includes(name))t.mapping=T.EquirectangularReflectionMapping
  out[name]=t
 }))
 return out
}
export class Materials{
 constructor(tex){
  this.tex=tex
  const uni={uNow:0,uDusk:0,uNight:0,uDay:1,uLamp:0,uWet:0,uRain:0,uSky:new T.Color(),uHorizon:new T.Color(),uSun:new T.Vector3(),
   uSlab:tex.slab,uCar:new T.Vector3(),uLake:0,uVista:0,uDir:1,uFog:0,uReflect:0,uMirror:null,uReflectPV:new T.Matrix4(),
   uGrass:tex.grass,uWeeds:tex.weeds,uApt:tex.apartment,uOffice:tex.office,uTar:tex.chip,uFine:tex.aggregate,uRough:tex.aggregateN,uPits:tex.pits,uWear:tex.distress,uWall:tex.wall,uMould:tex.mould,uStain:tex.stain,uBlue:tex.curtain,uHigh:tex.highrise,uLane:tex.lanehouse,uDome:tex.noon}
  const u=this.u=Object.fromEntries(Object.entries(uni).map(([k,value])=>[k,{value}]))
  const common={vertexColors:true,side:T.DoubleSide}
  this.road=asphalt(u)
  this.street=streetSurface(u)
  this.flat=new T.MeshLambertMaterial(common)
  this.solid=modify(new T.MeshLambertMaterial(common),'structure',u,{fog:longFog})
  this.water=waterMaterial(u)
  this.roof=modify(new T.MeshLambertMaterial({...common,map:tex.roof}),'terracotta',u,{
   after:{color_fragment:`
    diffuseColor.rgb*=vec3(2.95,3.65,7.22);
    float edge=1.-smoothstep(.0,.13,vCoord.y);
    diffuseColor.rgb*=1.-edge*.42;
   `},fog:longFog})
  this.shops=modify(new T.MeshLambertMaterial({...common,map:tex.shops}),'shop',u,{
   after:{color_fragment:`
    totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(.07),vec3(.594,.412,.294),uLamp);
   `}})
  this.terrace=modify(new T.MeshLambertMaterial(common),'roof terraces',u,{fog:longFog,
   def:'uniform sampler2D uSlab,uWall,uPits;',
   after:{color_fragment:`
    vec2 loc=vPoint.xz;
    vec3 concrete=texture2D(uSlab,loc*.112).rgb;
    vec3 wear=texture2D(uWall,loc*.021).rgb;
    vec2 tile=abs(fract(loc*vec2(.217,.0833))-.5);
    float edge=max(tile.x,tile.y);
    float gap=smoothstep(.474,.5,edge);
    diffuseColor.rgb*=vec3(.57)+concrete*1.34+wear*.472;
    diffuseColor.rgb*=1.-gap*.36-uWet*.22;
   `}})
  this.pavers=new T.MeshLambertMaterial({...common,map:tex.pavers})
  this.slab=new T.MeshLambertMaterial({...common,map:tex.slab})
  this.building=cityMaterial(u)
  this.steel=modify(new T.MeshStandardMaterial({...common,metalness:.39,roughness:.42}),'mildSteel',u,{fog:longFog})
  this.glass=new T.MeshStandardMaterial({...common,metalness:.51,roughness:.205,transparent:true,opacity:.62,depthWrite:false})
  this.cement=castConcrete(u)
  this.tree=midTrees(u,tex.trees)
  this.light=lamps(u)
  this.glow=glowTexture()
  this.grass=soil(u);this.earth=soil(u,true)
  this.dark=new T.MeshBasicMaterial(common)
  this.paint=new T.MeshStandardMaterial({...common,metalness:.18,roughness:.5})
 }
}
export function makeSky(scene,mat){
 let geo=new T.SphereGeometry(9200,44,22)
 let shader=new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,fog:false,uniforms:mat.u,
  vertexShader:`varying vec3 vDir; void main(){vDir=position;vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0); gl_Position=q.xyww;}`,
  fragmentShader:`uniform sampler2D uDome;uniform float uDusk,uNight,uDay,uRain,uFog,uLamp;uniform vec3 uSun,uSky,uHorizon;varying vec3 vDir;
  void main(){
   vec3 dir=normalize(vDir);
   float az=atan(dir.z,dir.x);
   float sunAz=atan(uSun.z,uSun.x);
   float el=asin(clamp(dir.y,-1.,1.));
   vec2 uv=vec2(fract(.599+(az-sunAz)/6.283185307),clamp(el*.63661977,.002,.999));
   vec2 dx=dFdx(uv),dy=dFdy(uv);
   dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
   vec3 encoded=textureGrad(uDome,uv,dx,dy).rgb;
   vec3 x=pow(encoded,vec3(1.63934));
   vec3 field=min(vec3(28.),x/max(vec3(.008),1.-x));
   float upward=smoothstep(.0,.49,dir.y);
   float dusk=uDusk;
   vec3 sky=field*mix(vec3(1.21,1.23,1.25),vec3(1.44,.99,.82),dusk);
   float sx=clamp(dot(uSun,dir),0.,1.);
   vec3 night=mix(vec3(.067,.081,.145),vec3(.005,.009,.024),upward)*(.37+min(field,vec3(1.))*.67);
   sky=mix(sky,sky*vec3(.25,.338,.435),uRain);
   float glow=pow(sx,16.)*.40+pow(sx,159.)*.76+pow(sx,1560.)*1.6;
   sky+=vec3(1.,.565,.253)*glow*uDay*(1.-uRain)*(1.-uFog);
   float haze=mix(.029,.48,uFog*uFog);
   sky=mix(uHorizon,sky,smoothstep(-.032,haze,dir.y));
   sky=mix(sky,night,smoothstep(.365,.995,uNight));

   gl_FragColor=vec4(sky,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})
 const dome=new T.Mesh(geo,shader);dome.renderOrder=-100;dome.frustumCulled=false;scene.add(dome)
 return dome
}
export class Lighting{
 constructor(scene,mat){
  this.scene=scene;this.mat=mat;this.u=mat.u;this.sky=makeSky(scene,mat)
  this.hemi=new T.HemisphereLight(0xe7edff,0xb4aca8,1.74)
  this.key=new T.DirectionalLight(0xffe2bc,2.04);this.key.castShadow=true
  this.fill=new T.DirectionalLight(0x9ac6ed,.42)
  this.fill.position.set(-45,30,-35)
  const shadow=this.key.shadow
  Object.assign(shadow.camera,{left:-43,right:43,top:43,bottom:-43,near:5,far:240})
  shadow.normalBias=.043;shadow.bias=-.000181;shadow.mapSize.set(1536,1536);shadow.radius=2.2
  this.sun=new T.Vector3()
  scene.add(this.hemi,this.key,this.key.target,this.fill)
  scene.fog=new T.FogExp2(0xa2b2c6,.00114)
 }
 set(opt){
  const w=weatherList[opt.weather],t=times[opt.time],u=this.u
  const rain=w.rain,dusk=opt.time===3||opt.time===0,night=t.night
  const lamp=this.lamp=clamp(night*1.49+rain*.34+w.fog*.17)
  const day=1-night*.93
  const dir=[1,1,.55,-1,-1,-1][opt.time]
  this.sun.set(dir,[.22,.54,1.8,.231,.41,.45][opt.time],[-.63,.22,.43,-1.45,.36,-.65][opt.time]).normalize()
  this.key.color.set(dusk?0xffc386:0xfff1df).lerp(new T.Color(0xa5c4ff),max(night*.77,rain*.69))
  this.key.intensity=(dusk?3.7:3.13)*(1-rain*.82)*(1-w.fog*.62)*day+.12
  this.hemi.intensity=mix(1.53,.43,night)*(1-rain*.25)
  this.hemi.color.set(0xdae8fe).lerp(new T.Color(0x819ed8),night)
  this.fill.intensity=mix(.48,.19,night)
  this.scene.environment=this.mat.tex[night>.72?'bund':'river']
  this.scene.environmentIntensity=mix(.42,.18,night)
  const horizon=new T.Color(dusk?0xffd4ae:0xb4cfe5).lerp(new T.Color(0x303e5c),night).lerp(new T.Color(night>.8?0x27303b:0x9aa9b8),clamp(rain*.7+w.fog))
  if(opt.time===3&&!rain)horizon.set(0xe2bba0)
  this.scene.fog.color.copy(horizon)
  this.scene.fog.density=this.fog=.00068+w.fog*.00195+night*.00016
  u.uSun.value.copy(this.sun);u.uHorizon.value.copy(horizon);u.uSky.value.set(night>.8?0x10182e:0x679fc7)
  u.uDusk.value=dusk&&!rain&&opt.weather!==3?1:0;u.uNight.value=night;u.uDay.value=day;u.uLamp.value=lamp;u.uWet.value=w.wet;u.uRain.value=rain;u.uFog.value=w.fog
  u.uDome.value=this.mat.tex[rain||opt.weather===3?'cloud':t.sky]
 }
 move(p,f,time,sight=null){
  const key=this.key,shadow=key.shadow,cam=shadow.camera
  this.u.uVista.value=sight?1:0
  this.scene.fog.density=this.fog*(sight?mix(sight.place.fov<11?.258:.667,1.,this.u.uFog.value):1.)
  const width=sight?clamp(sight.place.fov*7,150,342):43
  const focus=sight?.focus
  if(cam.right!==width){
   Object.assign(cam,{left:-width,right:width,top:width,bottom:-width,near:5,far:sight?2400:240})
   cam.updateProjectionMatrix()
   shadow.bias=sight?-.000062:-.000181
   shadow.normalBias=sight?.24:.043
  }
  if(sight){
   key.target.position.set(focus[0],focus[1]*.53,focus[2])
   key.position.copy(key.target.position).addScaledVector(this.sun,1100)
  }else{
   key.target.position.set(f.x+f.h*18,f.y,f.z-f.c*18)
   key.position.copy(key.target.position).addScaledVector(this.sun,130)
  }
  this.u.uCar.value.set(p.x,p.s,p.dir);this.u.uDir.value=p.dir;this.u.uNow.value=time
 }
}
function castConcrete(u){
 return modify(new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:.026,roughness:.88,envMapIntensity:.15}),'barrier-plinth',u,{
 def:'uniform sampler2D uWall,uStain,uMould;',
 after:{color_fragment:`
  float x=vCoord.x,y=vCoord.y;
  vec2 face=vec2(x*1.53,y*.494);
  vec3 w=texture2D(uWall,face).rgb;
  float patina=texture2D(uStain,vec2(x*.735,y*.492)).g;
  vec3 mold=texture2D(uMould,face).rgb-.5;
  float slot=abs(fract(x+.5)-.5)*5.;
  float cut=lineMask(slot,.009);
  float seam=(1.-smoothstep(.0,.051,slot));
  float wide=mix(.79,1.04,hash12(vec2(floor(x),1.)));
  float base=1.-smoothstep(.015,.235,y+patina*.134);
  float dirt=clamp((patina-.21)*5.14+(w.r-.37)*3.54,-.4,.34);
  float run=texture2D(uStain,vec2(x*4.693,.14*y+.2)).r;
  float streak=(1.-smoothstep(.18,.34,run))*smoothstep(-.04,.91,y);
  float wtr=uWet*clamp(.42+.56*base+.31*streak,.0,1.);
  float metalShade=(1.-smoothstep(.70,.854,y))*.066+.92;
  vec3 clay=mix(w,vec3(patina),.396)*wide;
  clay*=vec3(.93,.992,1.083)*(.953+.53*dirt);
  clay*=1.-.516*base-.22*streak-.14*seam;
  clay*=1.-.65*cut;
  vec2 holeCoord=vec2(fract(x*2.+.035)-.5,(y-.47)*.4);
  float recess=lineMask(length(holeCoord),.007);
  diffuseColor.rgb*=clay*metalShade*(1.-.28*wtr)*(1.-.613*recess);
  `,roughnessmap_fragment:`
    roughnessFactor=clamp(.858-wtr*.329+.28*dirt,.37,.97);
  `,normal_fragment_maps:`
    vec3 Tdir=normalize(dFdx(vPoint));
    vec3 Udir=normalize(dFdy(vPoint));
    normal=normalize(normal+mat3(viewMatrix)*(Tdir*mold.x+Udir*mold.y)*2.5);
  `}})
}
function soil(u,city=false){
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 return modify(mat,'ground-'+city,u,{fog:longFog,
  def:'uniform sampler2D uGrass,uWeeds,uTar,uWall;',
  after:{color_fragment:`
   vec2 tile=vPoint.xz;
   vec3 grass=texture2D(uGrass,tile*.1953).rgb;
   vec3 weeds=texture2D(uWeeds,tile*.017).rgb;
   vec3 farTint=texture2D(uGrass,tile*.003).rgb;
   float high=grass.g;
   float near=1.-smoothstep(62.,465.,length(cameraPosition-vPoint));
   vec3 park=mix(weeds*.73,grass,near*.78)*vec3(.55,1.156,.67);
   park*=.73+.41*farTint.g*5.;
   ${city?`
     vec3 plaza=texture2D(uTar,tile*.095).rgb;
     float lots=smoothstep(.055,.18,texture2D(uWeeds,floor(tile*.037)*.1).g);
     vec3 soil=mix(park,plaza*vec3(.66,.653,.595),lots*.87);
     diffuseColor.rgb=soil*mix(.58,.82,near);
   `:`
     diffuseColor.rgb*=park*vec3(7.,5.6,7.);
   `}
   diffuseColor.rgb*=1.-uWet*.24;
  `}
 })
}
function midTrees(u,map){
 return modify(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,map,alphaTest:.37}),'tree-cards',u,{
 after:{color_fragment:`
  float distanceToTree=distance(vPoint,cameraPosition);
  if(distanceToTree<156.)discard;
  diffuseColor.rgb*=vec3(.97,1.12,1.13)*mix(.86,1.15,smoothstep(.02,.84,vCoord.y));
 `}})
}

export function blockTexture(u,map){
 const m=new T.MeshLambertMaterial({map})
 return modify(m,'city-lots',u,{fog:longFog,def:'uniform sampler2D uGrass,uTar,uWall,uWeeds;',after:{map_fragment:`
  vec2 at=vPoint.xz;
  float green=smoothstep(.005,.078,diffuseColor.g-diffuseColor.r);
  vec3 grain=texture2D(uGrass,at*.12).rgb;
  vec3 broad=texture2D(uWeeds,at*.0143).rgb;
  vec3 street=texture2D(uTar,at*.086).rgb;
  float lights=hash12(floor(at/vec2(13.,11.)));
  float change=hash12(floor(at/vec2(35.,41.)));
  float apron=mix(.83,1.13,change);
  vec3 speckle=mix(vec3(.614)+street*1.6,vec3(.53,.6,.69)+grain.g*2.91+broad.g*.51,green);
  diffuseColor.rgb*=speckle*(.814-.18*uWet)*apron;
  totalEmissiveRadiance+=vec3(.027,.016,.009)*uLamp*step(.63,lights)*(1.-green*.91)*diffuseColor.g*6.;
 `}})
}


// Narrow streets and parallel elevated roads use a cheaper material than
// the driven carriageway. Lane marks are expressed in metres per OSM way.
function streetSurface(u){
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 return modify(mat,'city-traffic-ways',u,{has:true,fog:longFog,def:`uniform sampler2D uTar,uFine,uWear;`,after:{color_fragment:`
  float wide=vExt.x,lanes=vExt.y;
  float x=vCoord.x,s=vCoord.y,halfW=wide*.5;
  float w=(wide-.46)/lanes,laneX=(x+halfW-.23)/w;
  float reach=distance(cameraPosition,vPoint);
  float close=1.-smoothstep(185.,700.,reach);
  float grain=texture2D(uTar,vPoint.xz*.086).g;
  float stain=texture2D(uWear,vPoint.xz*.051).g;
  float wheel=abs(fract(laneX)-.5)*w;
  float band=1.-smoothstep(.16,.51,abs(wheel-.78));
  float side=halfW-abs(x);
  float wip=(.72+grain*.94+stain*.57)*(.98-band*.135);
  float ledge=lineMask(side-.267,.095)*step(5.2,wide);
  float ix=floor(laneX+.5);
  float dash=1.-smoothstep(1.34,1.73,abs(mod(s,8.)-4.));
  float border=lineMask((laneX-ix)*w,.086)*step(.5,ix)*step(ix,lanes-.5);
  float mid=lineMask(x,.098)*(1.-step(.5,vExt.z))*step(5.51,wide);
  float prev=vColor.r>0.?s-vColor.r:10000.;
  float next=vColor.g>0.?vColor.g-s:10000.;
  float curb=min(prev,next);
  float transition=smoothstep(1.97,3.48,curb);
  float stripes=lineMask(abs(mod(x,1.)-.5),.218)*(1.-smoothstep(1.24,1.92,abs(curb)))*step(.46,side);
  float stopLine=lineMask(curb-3.28,.169)*step(.3,side);
  float paint=clamp(max(stripes,stopLine)+max(ledge,dash*border)*transition,0.,1.);
  vec3 bed=mix(vec3(.087,.093,.102),vec3(.069,.073,.083),step(1.5,vExt.z))*wip;
  bed*=.7+.3*smoothstep(0.,.68,side);
  bed=mix(bed,vec3(.71,.677,.593)*wip,paint*mix(.32,.86,close));
  bed=mix(bed,vec3(.747,.467,.104)*wip,mid*transition*.76);
  float lampSpacing=mod(s+vColor.b,32.)-16.;
  float pool=exp(-(.025*side*side+.016*lampSpacing*lampSpacing));
  vec3 view=normalize(cameraPosition-vPoint);
  vec3 halfV=normalize(view+uSun);
  float sun=pow(max(0.,halfV.y),114.)*(1.-uRain);
  float shine=.39+.47*smoothstep(.12,.27,grain);
  diffuseColor.rgb=bed*(.79-.21*uWet);
  totalEmissiveRadiance+=uLamp*pool*vec3(.13,.093,.059)*(.5+shine*.84);
  totalEmissiveRadiance+=shine*uWet*(uHorizon*.081+uDay*sun*vec3(.518,.362,.195));
 `}})
}
