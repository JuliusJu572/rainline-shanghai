import {step,clamp,min,max,PI,abs,sin,cos,round,floor,formatTime,distance} from './math.js'
import {speedAt,locate,bridge} from './road.js'
import {icon} from './icons.js'
const $=s=>document.getElementById(s)
function set(id,t){let el=$(id);if(el.textContent!==t)el.textContent=t}
export const basicKeys=`<kbd>W</kbd><kbd>S</kbd><span>油门 / 刹车</span><kbd>A</kbd><kbd>D</kbd><span>转向</span><kbd>C</kbd><span>视角</span><kbd>Esc</kbd><span>暂停</span>`
export const shortKeys=`<kbd>W</kbd>油门 <kbd>S</kbd>刹车 <kbd>A</kbd><kbd>D</kbd>转向 <kbd>C</kbd>视角`

export class HUD{
 constructor(){
  this.canvas=$('map')
  this.g=this.canvas.getContext('2d')
  this.counter=0
  this.filled=$('progressLine').firstElementChild
  this.pursuit=$('pursuit');this.rev=document.querySelector('.rev i')
  this.speed=document.querySelector('#speed b')
  this.mirror=$('mirror')
  this.hidden=false;this.init=false
  $('keysHint').innerHTML=shortKeys
 }
 start(game){
  this.hidden=false
  $('hud').hidden=false
  this.timer=0;this.init=true
  $('count').hidden=true;$('line').hidden=true;$('pursuit').hidden=true
  $('rank').hidden=!game.traffic.racers.length
  this.update(game,0)
 }
 tilt(on){
  $('tiltHUD').classList.toggle('active',on)
  $('pad').hidden=on;$('balance').hidden=!on
  $('calibrate').innerHTML=icon('focus',18)+'回正'
 }
 update(game,bank){
  if(this.hidden)return
  const p=game.p,opt=game.config
  $('hud').classList.toggle('drivingSeat',opt.view===1)
  const speed=round(p.v*3.6),limit=speedAt(p.s)
  if(this.speed.textContent!=speed)this.speed.textContent=speed
  $('speed').classList.toggle('over',speed>limit+1)
  set('limit',String(limit))
  set('gear',p.c.ev?'D':String(p.gear+1))
  this.rev.style.transform='scaleX('+clamp(p.rpm/p.c.red)+')'
  this.rev.classList.toggle('red',p.rpm/p.c.red>.89)
  $('tc').classList.toggle('active',p.tc>.19)
  $('esc').classList.toggle('active',p.stability>.13)
  $('abs').classList.toggle('active',p.absActive>.17)
  $('seam').classList.toggle('active',p.seam>0)
  $('bank').firstElementChild.style.transform='translateX('+bank*50+'px)'
  $('impact').style.opacity=clamp((p.vibration-.25)*1.04)
  if(game.traffic.racers.length)set('rank',game.rank+' / '+(game.traffic.racers.length+1))
  let delta=game.replay.gap()
  if(delta!==null){
   set('bestDiff',(delta>0?'+':'−')+abs(delta).toFixed(2)+' s')
   $('bestDiff').className=delta>0?'behind':'ahead'
  }else set('bestDiff','')
  this.filled.style.transform='scaleX('+clamp(game.travel/game.total)+')'
  set('runTime',opt.mode===3?'':formatTime(game.elapsed,opt.mode===2||opt.mode===1))
  set('runDistance',distance(game.remaining))
  const hunt=game.state==='pursuit',cop=game.traffic.police
  this.pursuit.hidden=game.state==='off'
  if(!this.pursuit.hidden){
   this.pursuit.classList.toggle('hot',hunt)
   const dir=cop&&(cop.s-p.s)*p.dir>0?'前方':'后方'
   let label=hunt?'警车在'+dir+' '+round(abs(p.s-cop.s))+' m': '持续超速 · 减速解除警戒'
   const intercept=game.traffic.intercept
   if(hunt&&intercept){
    const gap=(intercept.source.s-p.s)*p.dir
    label=gap>12?'前方入口有警车 · '+distance(gap):'警车正从右侧汇入'
   }else if(hunt&&game.traffic.units.length>1)label='两车追捕 · 最近'+dir+' '+round(abs(p.s-cop.s))+' m'
   if(game.busted>.03)label='即将被截停 · '+round(game.busted*100)+'%'
   if(game.safe>.15)label='即将脱离追捕'
   set('pursuitLabel',label)
   this.pursuit.querySelector('i').style.width=100*(hunt?game.safe?game.safe/4.5:game.busted:game.heat)+'%'
  }
  $('line').hidden=!(opt.voice&&game.line&&game.line.until>game.elapsed)
  if(!$('line').hidden)set('line',game.line.text)
  $('keysHint').classList.toggle('fade',game.elapsed>7||!$('line').hidden)
  let rear=opt.view!==1&&opt.mirror&&innerWidth>=886&&innerHeight>=530
  this.mirror.hidden=!rear
  this.mirrorRect=rear?this.mirror.getBoundingClientRect():null
  $('direction').classList.toggle('warn',game.p.s>6900&&game.p.s<7900)
  if(++this.counter%4===0||this.init){
   this.init=false;this.map(game)
   let next=game.road.next(p.s,p.dir)
   const gap=next?abs(next.s-p.s):Infinity
   let place=locate(p.s),hint=next&&(game.end-next.s)*p.dir>0?next.name.split(/[ （]/)[0]+'出口  '+distance(gap):game.to+'  '+distance(game.remaining)
   const bend=game.road.bend(p.s,p.dir,215)
   if(abs(bend.cur)>.00246&&gap>165){
    hint=(bend.cur>0?'前方右弯':'前方左弯')+'  '+(bend.dist>24?distance(bend.dist):'注意车速')
   }
   if(abs(p.s-bridge)<225)place='卢浦大桥 · 黄浦江'
   set('current',place);set('nextJunction',hint)
  }
 }
 map(game){
  const g=this.g,p=game.p,d=p.dir,r=game.road,here=r.frame(p.s,d,p.x)
  g.clearRect(0,0,340,270)
  const xy=f=>{
   let x=f.x-here.x,z=f.z-here.z
   return [170+(x*here.c+z*here.h)*.75,198-(x*here.h-z*here.c)*.75]
  }
  const path=(arr,color,w)=>{
   g.beginPath();arr.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
   g.strokeStyle=color;g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.stroke()
  }
  if(abs(p.s-bridge)<610){
   let q=r.line(bridge)
   path([xy({x:q.x-500,z:q.z-155}),xy({x:q.x+500,z:q.z+155})],'#6db3e849',332)
  }
  let lane=[]
  for(let s=-115;s<320;s+=6)lane.push(xy(r.frame(p.s+s*d,d,4.5)))
  for(let b of r.forDir(d)){
   let gap=(b.s-p.s)*d
   if(gap< -310||gap>475)continue
   path(b.path.points.map(xy),'#b2b8c5b9',5.9)
  }
  path(lane,'#000918aa',18);path(lane,'#e4ecf492',13)
  path(lane.slice(19),'#ff6137',7)
  g.fillStyle='#fff1b8'
  for(let a of game.traffic.racers){
   if(a.finished)continue
   g.beginPath();g.arc(...xy(r.frame(a.s,d,a.x)),6,0,2*PI);g.fill()
  }
  for(const cop of game.traffic.units){
   if(cop.branch)path(cop.branch.path.points.map(xy),'#5da6f8',8)
   const cf=cop.branch?cop.branch.path.sample(cop.branchU,-cop.branch.entry):r.frame(cop.s,d,cop.x)
   g.beginPath();g.arc(...xy(cf),9,0,2*PI)
   g.fillStyle=game.elapsed%.5<.25?'#428bff':'#ff3934';g.fill()
  }
  g.save();g.translate(170,198);g.rotate(p.yaw+p.spin)
  g.beginPath();g.moveTo(0,-21);g.lineTo(-13,14);g.lineTo(0,9);g.lineTo(13,14);g.closePath()
  g.lineWidth=5;g.strokeStyle='#0b1321';g.stroke();g.fillStyle='#fff';g.fill();g.restore()
 }
}
