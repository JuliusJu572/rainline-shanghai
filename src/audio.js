import {clamp,max,min,abs,PI,TAU,sin,rng,step} from './math.js'
import {Drivetrain} from './drivetrain.js'
import {soundCuts,weatherList} from './cars.js'

function noise(ctx,dur=2){
 const buf=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate)
 const data=buf.getChannelData(0),r=rng(5417)
 for(let i=0;i<data.length;i++)data[i]=r()*2-1
 return buf
}
export class Sound{
 constructor(){
  this.started=false;this.muted=false;this.playing=false;this.drive=new Drivetrain()
 }
 preload(){
  if(this.speechData)return
  this.drive.preload()
  this.speechData=fetch('./audio/hua.mp3').then(r=>r.arrayBuffer()).catch(()=>null)
 }
 start(){
  if(this.started){if(this.ctx?.state==='suspended')this.ctx.resume().catch(()=>{});return}
  this.preload()
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  try{
   const ctx=this.ctx=new Audio({latencyHint:'interactive'})
   this.master=ctx.createGain();this.master.gain.value=.5
   this.bus=ctx.createGain();this.bus.gain.value=0;this.bus.connect(this.master)
   const comp=ctx.createDynamicsCompressor();comp.threshold.value=-8;comp.ratio.value=5
   this.master.connect(comp).connect(ctx.destination)
   this.noise=noise(ctx);this.drive.init(this)
   this.wind=this.loop('highpass',700,.38)
   this.tyre=this.loop('bandpass',345,.49)
   this.rain=this.loop('highpass',2800,.22)
   this.scuff=this.loop('bandpass',838,1.16)
   this.skid=this.loop('bandpass',1500,2.18)
   this.road=this.loop('lowpass',123,.24)
   this.exhaust=this.loop('bandpass',149,1.86)
   this.continuous=[]
   for(let i=0;i<7;i++){
    let o=ctx.createOscillator(),g=ctx.createGain()
    o.type=i>4?'triangle':'sine';g.gain.value=0
    o.frequency.value=50
    o.connect(g).connect(this.bus);o.start();this.continuous.push({o,g})
   }
   this.spatial=ctx.createStereoPanner?.()||ctx.createGain()
   this.spatial.connect(this.bus)
   this.patrol=this.tone('triangle',0,this.spatial)
   this.siren2=this.tone('sine',0,this.spatial)
   this.squeal=this.tone('sine',0,this.bus)
   this.started=true
   this.speechData.then(buf=>buf&&ctx.decodeAudioData(buf)).then(v=>this.lines=v).catch(()=>{})
   ctx.resume().catch(()=>{})
  }catch(e){this.started=false}
 }
 loop(type,f,q){
  const c=this.ctx,s=c.createBufferSource(),filter=c.createBiquadFilter(),g=c.createGain()
  filter.type=type;filter.frequency.value=f;filter.Q.value=q
  s.buffer=this.noise;s.loop=true;s.playbackRate.value=.64+f*.00012
  g.gain.value=0;s.connect(filter).connect(g).connect(this.bus);s.start()
  return {s,g,filter}
 }
 tone(type,gain,to){
  const c=this.ctx,o=c.createOscillator(),g=c.createGain()
  o.type=type;g.gain.value=gain;o.connect(g).connect(to);o.start()
  return {o,g}
 }
 adjust(opt,playing){
  this.playing=playing;this.muted=!opt.sound
  if(!this.started)return
  this.master.gain.setTargetAtTime(opt.sound?opt.volume*.81:0,this.ctx.currentTime,.035)
  this.bus.gain.setTargetAtTime(playing?1:0,this.ctx.currentTime,.032)
 }
 update(game){
  if(!this.started||this.muted||!this.playing)return
  const p=game.p,c=p.c,t=this.ctx.currentTime
  const adjust=(v,target,sec=.057)=>v.setTargetAtTime(target,t,sec)
  const power=clamp(.29+p.motor*.51+p.rpm/c.red*.22)
  const cabin=game.config.view===1
  const electric=this.drive.update(p,cabin)
  const freq=c.ev?max(6,electric.rotor):max(20,p.rpm/60)
  const cylinders=c.id==='ferrari458'?8:c.id==='x5'?6:c.id==='peugeot2008'?3:4
  const factors=c.ev?[1,2.01,4,7.992,14.03,1.02,3.94]:[.5,1,cylinders*.5,cylinders,cylinders*1.5,1.006,.495*cylinders]
  const {electric:load,inverter,drag}=electric
  const gain=c.ev?[.044*load,.024*load+.014*drag,.017*inverter,.0058*inverter,.0031*inverter,.0073*drag,.009*load]:[.093,.14,.144,.071,.038,.054,.068]
  for(let i=0;i<this.continuous.length;i++){
   let {o,g}=this.continuous[i]
   adjust(o.frequency,min(5200,freq*factors[i]),.023)
   adjust(g.gain,c.ev?gain[i]:gain[i]*power*(p.shift>0?.48:1)*(1+.04*sin(t*13)),.027)
  }
  const speed=clamp(p.v/60)
  adjust(this.scuff.g.gain,(p.rubbing||0)*(.104+.46*speed),.028)
  adjust(this.scuff.filter.frequency,570+1430*speed+106*sin(t*41))
  adjust(this.exhaust.g.gain,c.ev?0:power*.184)
  adjust(this.exhaust.filter.frequency,clamp(freq*cylinders*.44,65,600))
  adjust(this.wind.g.gain,(.001+.062*speed**1.85)*(1-.5*p.cover)*(cabin?.63:1))
  adjust(this.wind.filter.frequency,420+speed*1380)
  adjust(this.tyre.g.gain,(.024+speed*.152)*step(0,2,p.v)*(1+p.wet*.34))
  adjust(this.tyre.filter.frequency,310+710*speed)
  adjust(this.rain.g.gain,weatherList[game.config.weather].rain*(.043+p.v*.00052)*(1-.77*p.cover))
  adjust(this.road.g.gain,(.035+speed*.21)*step(0,5,p.v))
  adjust(this.skid.g.gain,p.skid*step(2,10,p.v)*.36)
  adjust(this.squeal.g.gain,p.skid*step(4,14,p.v)*.083)
  adjust(this.squeal.o.frequency,815+sin(t*19)*45+speed*142)
  let patrol=game.traffic.police,gainS=patrol?clamp(1.15-abs(p.s-patrol.s)/225)*.14:0
  const intercept=game.traffic.intercept
  if(intercept)gainS=max(gainS,.048)
  const pan=intercept?.69:patrol?clamp((patrol.x-p.x)/max(3,abs(patrol.s-p.s)*.42),-.77,.77):0
  if(this.spatial.pan)adjust(this.spatial.pan,pan,.13)
  const doppler=patrol?clamp(1+Math.sign((patrol.s-p.s)*p.dir)*(p.v-patrol.v)/338,.86,1.19):1
  const tone=(638+468*(.5+.5*sin(t*(intercept?8.2:5.3))))*doppler
  adjust(this.patrol.o.frequency,tone);adjust(this.siren2.o.frequency,tone*1.49)
  adjust(this.patrol.g.gain,gainS);adjust(this.siren2.g.gain,gainS*.37)
 }
 fx(freq,to,dur,level,kind='sine',delay=0,pan=0){
  if(!this.started||this.muted)return
  const c=this.ctx,t=c.currentTime+delay,g=c.createGain()
  let o
  if(kind==='noise'){
   o=c.createBufferSource();o.buffer=this.noise
   const f=c.createBiquadFilter();f.type='lowpass'
   f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(to,t+dur)
   o.connect(f).connect(g)
  }else{
   o=c.createOscillator();o.type=kind
   o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(to,t+dur);o.connect(g)
  }
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+.009)
  g.gain.exponentialRampToValueAtTime(.0001,t+dur)
  if(pan&&c.createStereoPanner){
   let s=c.createStereoPanner();s.pan.value=pan;g.connect(s).connect(this.master)
  }else g.connect(this.master)
  o.start(t);o.stop(t+dur+.02)
 }
 line(id){
  if(!this.lines||!this.started||this.muted)return
  const c=this.ctx,s=c.createBufferSource(),v=c.createGain(),filter=c.createBiquadFilter()
  const [a,b]=soundCuts[id]
  filter.type='lowpass';filter.frequency.value=6100
  s.buffer=this.lines;v.gain.value=1.42;s.connect(filter).connect(v).connect(this.bus)
  s.start(0,a,b-a)
 }
 horn(){
  for(let f of [387,478])this.fx(f,f-.7,.49,.127,'triangle')
 }
 event(k,v,game){
  if(!this.started||this.muted)return
  if(k==='seam'){
   const volume=clamp(game.p.v/41,.12,1)
   this.fx(92,40,.095,.17*volume,'sine')
   this.fx(1100,102,.082,.165*volume,'noise')
  }else if(k==='hit'){
   this.drive.collision(typeof v==='number'?{power:v}:v,this)
  }else if(k==='pass'){
   this.fx(1448,236,.47,.173,'noise',0,v*.8)
  }else if(k==='line'){
   if(v.kind==='cut'||v.kind==='hit')this.horn()
   if(game.config.voice===2)this.line(v.id)
  }else if(k==='warning'){
   this.fx(745,698,.18,.093)
  }else if(k==='tick')this.fx(720,717,.19,.09)
  else if(k==='go')this.fx(1134,1091,.38,.12)
  else if(k==='click')this.fx(1220,780,.05,.038)
 }
}
