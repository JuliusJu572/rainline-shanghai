import {Session} from './session.js'
import {on,project,bridge,locate,length} from './road.js'
import {abs,PI,sin,cos,clamp,round,min,max,mix,wrap,step} from './math.js'
import {icon} from './icons.js'
import {runHash} from './share.js'
import {times,weatherList} from './cars.js'

// station, lateral camera offset, height above deck, focus (landmark or road coordinates),
// vertical field of view. Points on the bridge are shared with the driving scene.
export const sights=[
 ['sanlin','济阳路 · 三林',1036,-18,47,[1260,11,7],43,'沿济阳路向北，远处是外环济阳路立交。'],
 ['qian','前滩中心',4250,14,41,'newBund',37,'主楼和前滩 31 沿济阳路西侧展开。'],
 ['sports','东方体育中心',4943,18,91,'orientalSports',25,'从前滩望向黄浦江边的体育馆。'],
 ['hills','世博文化公园 · 双子山',7115,-8,44,'twinEast',29,'沿弯道抬升，山间有环坡步道。'],
 ['sky','上海 SK 大厦',7488,-22,63,'sk',33,'回望世博文化公园南面的高楼。'],
 ['china','中华艺术宫',8760,43,136,'china',10.9,'从卢浦大桥南引桥望向原世博会中国馆。'],
 ['arena','梅赛德斯-奔驰文化中心',9205,45,89,'arena',12.63,'飞碟状的文化中心位于黄浦江南岸。'],
 ['lupu','卢浦大桥',8918,-68,51,[9186,0,18],33,'钢拱跨越黄浦江，桥面连接世博与鲁班路。'],
 ['pudong','黄浦江 · 陆家嘴',9220,47,71,'tower',10.4,'沿江向东眺望上海中心、金茂大厦和环球金融中心。'],
 ['pearl','东方明珠',9290,55,47,'pearl',8.1,'从桥上远眺陆家嘴北端的东方明珠。'],
 ['luban','鲁班路立交',9700,-26,73,[9970,-12,-2],34,'卢浦大桥北侧，多层匝道在这里衔接内环。'],
 ['huaihai','复兴公园 · 淮海中路',12218,-18,36,[12425,8,18],39,'高架穿行于黄浦区的住宅与写字楼之间。'],
 ['yanan','延安东路立交',13059,-49,88,[13367,5,-1],39,'南北高架在这里与东西走向的延安高架相交。'],
 ['square','明天广场',13817,-42,51,'tomorrow',43,'从高架路侧望向人民广场周边的天际线。'],
 ['circus','上海马戏城',19635,19,24,'circus',42,'共和新路旁的金色穹顶。'],
 ['metro','共和新路 · 轨交一号线',26979,-19,15,[26796,1,3],32,'列车从呼兰路站驶出，穿行于共和新路的两幅桥面之间。'],
 ['river','蕰藻浜',26924,53,48,[27127,0,1],35,'向北越过蕰藻浜，抵达外环蕰川路立交。'],
 ['huangpu','黄浦江 · 世博滨江',9110,555,-18,[9186,0,-12],39.1,'从世博滨江回望卢浦大桥，货船沿江弯穿过钢拱。']
].map(([id,name,s,x,y,to,fov,description])=>({id,name,s,x,y,to,fov,description}))
const $=id=>document.getElementById(id)
const number=n=>String(n).padStart(2,'0')
export class Sights{
 constructor(app){
  this.app=app
  this.pane=$('sights')
  this.index=7;this.scale=1;this.urlKey=''
  this.pane.innerHTML=`
   <div class="vistaTop">
    <button data-act="leaveScenery" class="secondary" aria-label="返回">${icon('cross',18)}<span>返回</span></button>
    <button data-act="sunScenery" class="secondary" title="切换光线">${icon('clock',20)}<span id="vistaTime"></span></button>
    <button data-act="weatherScenery" class="secondary" id="vistaWeather" title="切换天气" aria-label="切换天气"></button>
    <button data-act="linkScenery" class="secondary" title="复制这一处的链接" aria-label="复制地标链接">${icon('link',19)}<span>复制链接</span></button>
    <button data-act="saveScenery" class="secondary" title="保存照片" aria-label="保存照片">${icon('camera',20)}<span>保存照片</span></button>
   </div>
   <div class="vistaBottom">
    <div class="vistaText">
     <div class="eyebrow" id="vistaDistance"></div>
     <h2 id="vistaTitle"></h2><p id="vistaDescription"></p>
    </div>
    <div class="vistaActions">
     <button class="circle" data-act="prevScenery" aria-label="上一处">‹</button>
     <label class="vistaSelector"><span id="vistaCount"></span>⌄
      <select id="vistaPoint" aria-label="选择沿途地标">${sights.map((p,i)=>`<option value="${i}">${number(i+1)} · ${p.name}</option>`).join('')}</select>
     </label>
     <button class="circle" data-act="nextScenery" aria-label="下一处">›</button>
     <button class="primary" data-act="driveScenery" id="driveScenery">从这里巡游</button>
    </div>
   </div>`
  $('vistaPoint').addEventListener('change',ev=>{this.select(+ev.target.value);ev.target.blur()})
  const drag=new Map()
  let pinch=0
  const area=this.pane
  area.addEventListener('pointerdown',e=>{
   if(e.target.closest('button,label,select'))return
   area.setPointerCapture(e.pointerId);drag.set(e.pointerId,[e.clientX,e.clientY]);pinch=0
  })
  const clear=e=>{drag.delete(e.pointerId);pinch=0}
  for(let ev of ['pointerup','lostpointercapture','pointercancel'])area.addEventListener(ev,clear)
  area.addEventListener('pointermove',e=>{
   if(!drag.has(e.pointerId))return
   const [x,y]=drag.get(e.pointerId)
   drag.set(e.pointerId,[e.clientX,e.clientY])
   if(drag.size>1){
    const [a,b]=drag.values(),dist=Math.hypot(a[0]-b[0],a[1]-b[1])
    if(pinch&&dist>1)this.scale=clamp(this.scale*pinch/dist,.46,1.86)
    pinch=dist
   }else{
    this.pan=clamp(this.pan-(e.clientX-x)/innerHeight*this.scale,-1.4,1.4)
    this.tilt=clamp(this.tilt+(e.clientY-y)/innerHeight*this.scale,-.64,.9)
   }
  })
  area.addEventListener('wheel',e=>{e.preventDefault();this.scale=clamp(this.scale*Math.exp(e.deltaY*.001),.46,1.86)},{passive:false})
  addEventListener('keydown',e=>{
   if(this.app.state!=='sights'||e.target.matches('select'))return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight')this.select(this.index+(e.key==='ArrowLeft'?-1:1))
  })
 }
 fromURL(){
  const [key,params='']=location.hash.split('?')
  const i=sights.findIndex(p=>key==='#spot/'+p.id)
  if(i<0)return false
  this.enter(i,new URLSearchParams(params))
  return true
 }
 enter(explicit,params=null){
  const a=this.app
  if(a.state!=='home'&&a.state!=='pause')return
  this.prev=a.state;this.previousMenu=a.ui.page
  let k=this.index
  if(a.game)k=sights.reduce((prev,p,i)=>abs(p.s-a.game.p.s)<abs(sights[prev].s-a.game.p.s)?i:prev,0)
  if(explicit!=null&&sights[explicit])k=explicit
  this.time=a.game?.config.time??a.opt.time
  this.wx=a.game?.config.weather??a.opt.weather
  if(params){
   const get=(k,items,fallback)=>{let n=params.get(k);return n!=null&&/^\d$/.test(n)&&items[+n]?+n:fallback}
   this.time=get('t',times,this.time);this.wx=get('w',weatherList,this.wx)
  }
  this.keep={deg:a.view.deg,radius:a.view.radius,raise:a.view.raise}
  a.state='sights';a.ui.close()
  a.input.reset();a.audio.adjust(a.opt,false)
  $('home').hidden=true;$('hud').hidden=true
  this.pane.hidden=false
  $('driveScenery').hidden=!!a.game
  this.select(k)
 }
 select(index){
  this.index=wrap(index,sights.length)
  const a=this.app,p=this.place=sights[this.index],view=a.view
  this.pan=this.tilt=this.elapsed=0;this.scale=1
  const city=view.city,road=a.road
  this.opts={...a.opt,stage:0,mode:3,time:this.time,weather:this.wx,mirror:false,police:false,rivals:0,traffic:1,dir:a.opt.dir,view:3}
  const g=this.session=new Session(road,this.opts)
  const d=g.p.dir
  g.p.s=p.s;g.p.x=road.lanes(p.s,d)>=3?5.25:1.75;g.p.v=15
  g.traffic.list.length=0;g.traffic.branches.clear();g.traffic.seed()
  g.traffic.list=g.traffic.list.filter(a=>abs(a.s-p.s)>12||a.dir!==d)
  this.landmark=city.landmarks.find(l=>l.id===p.to)
  const [x,z]=this.landmark?project(this.landmark.lon,this.landmark.lat):[0,0]
  const target=this.landmark?[x,this.landmark.h*(this.landmark.h>160?.51:.488),z]:on(road.line(p.to[0]),p.to[1],p.to[2])
  if(p.id==='pudong'){target[0]-=242;target[1]-=10}
  this.focus=target
  $('vistaTitle').textContent=p.name;$('vistaDescription').textContent=p.description
  $('vistaDistance').textContent='沿途取景　/　距浦星公路 '+(p.s/1000).toFixed(2)+' km'
  $('vistaCount').textContent=number(this.index+1)+' / '+number(sights.length)
  $('vistaPoint').value=String(this.index)
  this.describe()
  view.configure(this.opts);view.fleet.clear()
  view.rear=false;view.photo=false
  view.viaduct.move(p.s,true);view.city.move(p.s,true,view.quality===1,view.time)
  view.sights=this
 }
 describe(){
  const weather=weatherList[this.wx]
  $('vistaTime').textContent=times[this.time].name
  $('vistaWeather').innerHTML=icon(weather.id,20)+'<span>'+weather.name+'</span>'
  this.urlKey='#spot/'+this.place.id+'?t='+this.time+'&w='+this.wx
  if(this.prev==='home')try{history.replaceState(null,'',this.urlKey)}catch{}
 }
 async link(){
  const url=new URL(location.href)
  url.hash=this.urlKey
  try{await navigator.clipboard.writeText(url.href);this.app.ui.notice('已复制地标链接，含时间和天气',1500)}
  catch{window.prompt('地标链接',url.href)}
 }
 position(cam,road){
  let p=this.place,k=this.elapsed
  let drift=(sin(k*.117)*12+sin(k*.062)*6)*clamp(p.fov/23,.365,1)
  const frame=road.line(p.s+drift)
  const eye=on(frame,p.x+sin(k*.168)*2,p.y+sin(k*.136)*1.18)
  cam.clearViewOffset();cam.position.set(...eye)
  const distance=Math.hypot(eye[0]-this.focus[0],eye[1]-this.focus[1],eye[2]-this.focus[2])
  cam.near=clamp(distance*.011,2.5,23)
  cam.up.set(0,1,0);cam.lookAt(...this.focus)
  const ref=p.fov*clamp((1.43/cam.aspect)**.73,.89,2.32)
  cam.fov=clamp(ref*this.scale,3.8,86)
  cam.rotateOnWorldAxis(cam.up,-this.pan*ref*PI/180);cam.rotateX(this.tilt*ref*PI/180)
  cam.updateProjectionMatrix()
 }
 tick(dt){
  const a=this.app,g=this.session
  this.elapsed+=dt;g.elapsed+=dt
  g.p.s+=g.p.dir*g.p.v*dt;g.p.wheel+=g.p.v*dt/.347
  if(abs(g.p.s-this.place.s)>280){g.p.s=this.place.s;g.traffic.list=[];g.traffic.seed()}
  this.rest=(this.rest||0)+dt
  while(this.rest>=.025){g.traffic.step(.025);this.rest-=.025}
  a.view.draw(g,dt,{opt:this.opts})
 }
 exit(drive=false){
  const a=this.app,v=a.view
  this.pane.hidden=true;v.cam.near=.095;v.sights=null;v.fleet.clear();Object.assign(v,this.keep)
  v.configure(a.game?.config||a.opt);a.input.reset();a.state=this.prev
  if(this.prev==='home'){
   if(location.hash===this.urlKey)try{history.replaceState(null,'',location.pathname+location.search+(a.preset?runHash(a.opt):''))}catch{}
   if(drive){this.session=null;return a.start(this.place.s,this.opts)}
   $('home').hidden=false;v.viaduct.move(v.showroom.p.s,true);v.city.move(v.showroom.p.s,true,v.quality===1,v.time)
   a.ui.home()
   if(this.previousMenu)a.ui.open(this.previousMenu)
  }else{
   $('hud').hidden=false;v.viaduct.move(a.game.p.s,true);v.city.move(a.game.p.s,true,v.quality===1,v.time)
   a.ui.open('pause');a.dirty=true
  }
  this.session=null
 }
 act(k){
  if(k==='prevScenery'||k==='nextScenery')this.select(this.index+(k==='nextScenery'?1:-1))
  if(k==='leaveScenery'||k==='escape'||k==='pause')this.exit()
  if(k==='driveScenery')this.exit(true)
  if(k==='saveScenery'||k==='photo')this.app.snapshot(this)
  if(k==='linkScenery')this.link()
  if(k==='sunScenery'||k==='weatherScenery'){
   if(k==='sunScenery')this.time=(this.time+1)%times.length
   else this.wx=(this.wx+1)%weatherList.length
   this.session.traffic.wet=weatherList[this.wx].wet
   Object.assign(this.opts,{time:this.time,weather:this.wx})
   this.session.config.time=this.time;this.session.config.weather=this.wx
   this.app.view.configure(this.opts)
   this.describe()
  }
 }
}

