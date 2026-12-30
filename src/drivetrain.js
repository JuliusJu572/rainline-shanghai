import {step,clamp,abs,max,min,mix,rng} from './math.js'

// Sample offsets are in decoded seconds. The two finite PCM loops have
// phase-matched boundaries, no MP3 encoder padding and independent load curves.
const atlas=[[0,1.046],[1.246,1.21],[2.656,1.126],[3.982,1.627],[5.809,3.194],[9.203,1.1]]
const read=name=>fetch('./audio/'+name).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
export class Drivetrain{
 constructor(){
  this.lastPickup=-1;this.lastHit=-2;this.lastMotor=0;this.rand=rng(91871)
 }
 preload(){this.buffers??=['impacts.mp3','traction.wav','recoup.wav'].map(read)}
 init(parent){
  this.preload()
  this.ctx=parent.ctx;this.out=parent.bus
  const setup=async (src,i)=>{
   try{
    let data=await src
    if(!data)return
    const ctx=this.ctx,buf=await ctx.decodeAudioData(data)
    if(!i){this.bank=buf;return}
    const node=ctx.createBufferSource(),vol=ctx.createGain(),f=ctx.createBiquadFilter()
    node.buffer=buf;node.loop=true;node.playbackRate.value=.75
    f.type='lowpass';f.frequency.value=760;f.Q.value=.14
    vol.gain.value=0
    node.connect(f).connect(vol).connect(this.out);node.start()
    this[i===1?'load':'recover']={rate:node.playbackRate,gain:vol.gain,freq:f.frequency}
   }catch{}
  }
  this.buffers.forEach(setup)
 }
 shot(idx,volume,rate,delay=0,pan=0){
  if(!this.bank||volume<.005)return
  const ctx=this.ctx,s=ctx.createBufferSource(),gain=ctx.createGain()
  s.buffer=this.bank;s.playbackRate.value=rate
  const [start,duration]=atlas[idx],now=ctx.currentTime+delay,stop=now+duration/rate
  gain.gain.setValueAtTime(volume,now)
  gain.gain.setValueAtTime(volume,stop-.084)
  gain.gain.exponentialRampToValueAtTime(.00001,stop)
  s.connect(gain)
  if(pan&&ctx.createStereoPanner){
   const spatial=ctx.createStereoPanner()
   spatial.pan.value=pan;gain.connect(spatial).connect(this.out)
  }else gain.connect(this.out)
  s.start(now,start,duration);s.stop(stop+.01)
 }
 update(p,cabin){
  const t=this.ctx.currentTime,ev=p.c.ev
  const motor=ev?p.motor:0,v=ev?max(0,p.v):0
  const speed=step(.5,4.6,v),load=motor**.62,warm=step(0,18,v)
  const drag=ev?(1-step(.01,.29,motor))*step(.65,5.9,v)*step(.78,2.47,-p.acc+.24):0
  const rate=clamp(.257+v*.0223,.251,1.93)
  const body=cabin?.8:1
  const set=(param,v,tc=.039)=>param.setTargetAtTime(v,t,tc)
  if(this.load){
   set(this.load.rate,rate,.034)
   set(this.load.freq,(cabin?850:1320)+load*1110+v*8)
   const gentleness=1-.371*step(12,53,v)
   set(this.load.gain,(.024+load*.329)*step(.1,1.6,v)*body*gentleness,.046)
  }
  if(this.recover){
   set(this.recover.rate,clamp(.37+v*.015,.35,1.39),.056)
   set(this.recover.freq,342+warm*349)
   set(this.recover.gain,(.04*speed+.164*drag+.092*load*(1-warm))*body,.071)
  }
  if(ev&&v<5.8&&this.lastMotor<.42&&motor>=.42&&t-this.lastPickup>1.25){
   this.shot(0,(.16+.078*p.gas)*body,1.21+min(v,5)*.03)
   this.lastPickup=t
  }
  this.lastMotor=motor
  const rotor=p.rpm/60
  const electric=speed*(.03+.97*load)*(1-.52*step(12,60,v))*body
  const inverter=(speed*.03+.64*electric+.31*drag)*body
  return {rotor,electric,inverter,drag}
 }
 collision(hit,parent){
  let {power,side=0,kind}=hit
  const now=this.ctx.currentTime
  if(now-this.lastHit<.125&&power<.82)return
  this.lastHit=now
  const pan=side*.63,pitch=.9+this.rand()*.17,m=.35+.65*power
  const metal=kind==='rail'||kind==='side'
  if(metal){
   this.shot(1,.78*m,pitch*.86,0,pan)
   if(power>.48)this.shot(3,.44*power,pitch,.044,pan)
  }else if(power>.59){
   this.shot(4,1.27*m,pitch,0,pan)
   this.shot(3,.43*m,pitch*.83,.08,pan*.47)
  }else this.shot(2,.97*m,pitch,0,pan)
  if(power>.31)this.shot(5,power*.41,1.05+this.rand()*.34,.15+power*.13,-pan*.62)
  parent.fx(121+38*power,32,.28+.34*power,.52*m,'sine',0,pan)
  parent.fx(metal?3220:1908,160,.22+power*.49,.69*m,'noise',.004,pan)
  parent.fx(74,26,.45,.29*m,'sine',.086,pan*.38)
  if(metal)parent.fx(4800,1300,.37+.35*power,.21*m,'noise',.096,pan)
 }
}

