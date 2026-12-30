import {icon,checker,logo} from './icons.js'
import {modes,speech,weatherList,times,cars,density} from './cars.js'
import {levels,cameras,coarse} from './view.js'
import {stages,speedAt,places,length,bridge} from './road.js'
import {distance,formatTime,round,min,max,clamp} from './math.js'
import {basicKeys} from './hud.js'
import {best} from './session.js'
const $=id=>document.getElementById(id)
const line=(label,description='',k='')=>`<div class="blockLabel">${k?icon(k):''}<div><b>${label}</b>${description?'<small>'+description+'</small>':''}</div></div>`
const row=(title,k,val,sub='',dis=false)=>`<button class="row switch ${val?'on':''}" data-toggle="${k}" role="switch" aria-checked="${!!val}" ${dis?'disabled':''}>${line(title,sub)}<i></i></button>`
const sect=name=>`<h3 class="sect">${name}</h3>`
const choose=(k,values,current,style='',disabled=false)=>`<div class="options ${style}">${values.map((v,i)=>{
 let [title,value]=Array.isArray(v)?v:[v,i]
 return `<button data-key="${k}" data-value="${value}" aria-pressed="${current===value}" class="${current===value?'on':''}" ${disabled?'disabled':''}>${title}</button>`
}).join('')}</div>`
const slider=(title,k,v,l,h)=>`<label class="range"><span>${title} <em id="value-${k}">${round(v*100)}%</em></span><input data-input="${k}" type="range" min="${l}" max="${h}" value="${v}" step=".05" aria-label="${title}"></label>`
const action=(k,txt,cls='primary',iconKey='')=>`<button class="${cls}" data-act="${k}">${iconKey?icon(iconKey):''}${txt}</button>`
const setupTabs=[['mode','玩法'],['world','时段与天气'],['settings','驾驶设置']]
const subnav=tab=>`<div class="subnav">${setupTabs.map(([k,title])=>`<button data-act="${k}" class="${k===tab?'on':''}">${title}</button>`).join('')}</div>`
const startOf=opt=>stages[opt.stage][opt.dir===1?'a':'b']
const clock=t=>String(times[t].hour).padStart(2,'0')+':00'
const cred=`<div class="prose">
 <h3>南北高架路网</h3>
 <p>按浦星公路接地段至北外环蕰川公路方向重建，包含济阳路、卢浦大桥和共和新路高架。游戏共用中线长约 29.06 km。主线以外的出口供车流进出，玩家沿主线行驶。</p>
 <p>道路与地图 © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>，经 <a href="https://download.geofabrik.de/asia/china/shanghai.html">Geofabrik</a> 提取并处理。衍生地理数据按 <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a> 开放。</p>
 <p>建筑补充来自 Yecheng Zhang、Huimin Zhao、Ying Long（2025）<a href="https://doi.org/10.17632/b4t2wxhn2y.5">CMAB V5</a>，经裁剪、配准与简化，部分楼高采用估算。采用 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。</p>
 <p class="refs">${['road','buildings','building-index','landmarks','terrain','horizon','milestones','spans','meta'].map((k,i)=>`<a href="./data/${k}.json">${['主线与匝道','建筑','建筑索引','地标','地形','天际线','里程标','分段','原始里程'][i]}</a>`).join(' ')} <a href="./data/blockmap.json">街区</a> <a href="./data/groves.bin">树木</a> <a href="./data/parking.bin">停车位</a> <a href="./data/CITY.txt">数据说明</a></p>
 <h3>限速与还原范围</h3>
 <p>桥南主线与卢浦大桥游戏限速 60 km/h，匝道车流参考 40 km/h。浦西及北段采用 80 km/h 模拟基准。车道数以开放地图为主，缺漏部分按工程资料和邻段估计。道路高程、匝道坡度、伸缩缝和标牌为近似重建。仅供虚拟驾驶，不能用于实际导航。</p>
 <p class="refs"><a href="https://sghexport.shobserver.com/html/baijiahao/2021/02/05/353721.html">南延伸通车资料</a> <a href="https://sghexport.shobserver.com/html/baijiahao/2024/04/16/1297498.html">浦东下桥弯</a> <a href="https://ptmc.tongji.edu.cn/yyljsen/article/pdf/200706003#page=2">卢浦大桥设计</a> <a href="https://news.sohu.com/53/22/news204732253.shtml">北段设计资料</a> <a href="https://www.bilibili.com/video/BV1FeKMz9Ex8/">沿线航拍参考</a></p>
 <h3>模型、声音与图像</h3>
 <p>车辆原作来自 David_Holiday、vicent091036、BMW Car IT、cenobyte 等，依照 CC BY 4.0 适配车身比例、车轮、材质、灯组和远景版本。车辆调校均为游戏设定。</p>
 <p><a href="./models/CREDITS.txt">车辆作者、原作与许可详情</a></p>
 <p>天空、沥青、混凝土及环境反射取材于 <a href="https://polyhaven.com/">Poly Haven</a>（CC0）。建筑立面和树木采用 AI 生成素材。沪语为合成配音，读音可能与本地口音不同。</p>
 <p>使用 <a href="https://threejs.org/">Three.js</a>、<a href="https://github.com/zeux/meshoptimizer">Meshoptimizer</a> 和 <a href="./fonts/OFL.txt">Barlow Condensed</a>。<a href="./licenses.txt">软件许可</a> · <a href="./credits.txt">素材来源</a></p>
 </div>`
const help=`<div class="prose">
 <h3>第一次驾驶</h3><p>按住油门起步，松开后滑行。轻点方向修正车道，长按连续转向。大弯前先松油，驶过湿接缝时尽量把前轮摆正。</p>
 <div class="keyTable">
 <b>W / ↑</b>油门<b>S / ↓ / 空格</b>刹车<b>A · D / ← · →</b>转向<b>Shift</b>半油门与精细转向<b>C / V</b>切换视角 / 按住后视<b>Q / E</b>按住左右看<b>B / M</b>鸣笛 / 声音<b>P / Esc</b>暂停与继续<b>R / H</b>复位 / 显隐界面</div>
 <p>手柄使用左摇杆、RT 油门和 LT 刹车。Y 切换镜头，X 鸣笛，菜单键暂停或继续。</p>
 <h3>手机驾驶</h3><p>横屏握住手机，点「体感」并允许访问运动传感器。保持正对屏幕，按「回正」将当前角度设为零。两侧略微倾斜即可转向，没收到传感器数据时使用左右按键。</p>
 <h3>沿途取景</h3>
 <p>行驶中可左右拖动画面看街景，松开回正。暂停后选「附近地标」可查看沿线风景。拖动调整取景，滚轮或双指缩放，照片不带界面。主菜单「地标」可从取景点开始巡游。</p>
 <p>行车超过一秒后，暂停或结算时可回看最近 19 秒。拖动进度条定位，用倍速按钮慢放，拖动画面查看车损和周围车辆。</p>
 <h3>追捕与计分</h3>
 <p>选择好车型和路线后，点「玩法」或「时段与天气」里的「复制挑战链接」。对方打开即可使用相同的车辆、赛道和交通条件。画质、声音和体感使用各自设备的设置。</p>
 <p>持续超速会累计警戒。预警时减速可解除，追捕中需拉开距离。警车也会从前方入口驶来，留意导航上的蓝色匝道与红蓝警灯。低速被警车逼近或持续近距离跟随会被截停。</p>
 <p>城市穿行按准时抵达 40%、无碰撞 35%、平顺守速 25% 计分。公路竞速按抵达顺序排名。个人计时碰撞或复位后不存纪录。各项最佳成绩保存在当前浏览器。</p>
 <p>本作只模拟虚拟道路，请勿在现实道路上竞速。</p></div>`
export class UI{
 constructor(app){
  this.app=app
  this.page=null;this.toastTimer=0
  document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
  $('mark').innerHTML=logo
  $('go').innerHTML=checker+'开始驾驶<kbd>Enter</kbd>'
  $('helpLine').innerHTML=basicKeys
  $('tiltHome').innerHTML=icon('tilt')+'体感'
  document.addEventListener('click',e=>{
   let b=e.target.closest('button')
   if(!b||b.disabled)return
   if(e.detail!==0)b.blur()
   if(b.dataset.key){app.change(b.dataset.key,Number(b.dataset.value));return}
   if(b.dataset.toggle){const key=b.dataset.toggle;app.change(key,!app.opt[key]);return}
   if(b.dataset.act)app.act(b.dataset.act)
  })
  document.addEventListener('input',e=>{
   const k=e.target.dataset.input
   if(k){
    let v=Number(e.target.value)
    $('value-'+k).textContent=round(v*100)+'%';app.change(k,v,true)
   }
  })
  $('veil').onclick=()=>app.act('back')
 }
 notice(message,ms=2300){
  $('toast').textContent=message;$('toast').hidden=false
  clearTimeout(this.toastTimer);this.toastTimer=setTimeout(()=>$('toast').hidden=true,ms)
 }
 home(){
  const opt=this.app.opt,stage=stages[opt.stage],mode=modes[opt.mode]
  const car=cars[opt.car],map=stage.name
  const from=opt.dir===1?stage.from:stage.to,to=opt.dir===1?stage.to:stage.from
  $('routeHead').innerHTML=`<div class="eyebrow">上海 <span class="city">SHANGHAI</span><span class="metres">${((stage.b-stage.a)/1000).toFixed(2)} KM</span></div>
  <h1 class="${map.length>7?'long':''}">${map}</h1><div class="journey">${icon('pin',18)}${from}<span class="connector"></span>${to}<span class="direction">${opt.dir===1?'北行':'南行'}</span></div>`
  let desc=[]
  if(opt.mode===2)desc.push('封闭赛道')
  else{
   if(opt.police)desc.push('追捕开启')
   if(opt.rivals)desc.push(opt.rivals+' 名对手')
   if(!desc.length)desc.push(opt.limit?'限速辅助':'自由驾驶')
  }
  $('selectMode').innerHTML=`${icon(['wheel','flag','timer','eye'][opt.mode],24)}<strong>${mode.name}</strong><span class="extra">${desc.join(' · ')}</span>${icon('settings',17)}`
  $('selectWorld').innerHTML=`${icon(weatherList[opt.weather].id,24)}<strong>${times[opt.time].name} · ${weatherList[opt.weather].name}</strong><span class="extra">${clock(opt.time)}</span>${icon('settings',17)}`
  $('modelLabel').innerHTML=`<div><small>${car.brand}</small><b>${car.model}</b></div><span class="badge">${icon('garage',26)}</span>`
  $('speaker').innerHTML=icon(opt.sound?'sound':'mute',20)
  $('tiltHome').classList.toggle('active',this.app.input.active)
 }
 close(){
  this.page=null;$('drawer').hidden=true;$('veil').hidden=true;document.body.removeAttribute('data-page')
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('selected',b.dataset.tab==='home'))
 }
 open(page,remember=false){
  const app=this.app,o=app.opt,stage=stages[o.stage],car=cars[o.car],time=times[o.time],wx=weatherList[o.weather],g=app.game
  const same=page===this.page,old=same?$('drawerBody').scrollTop:0
  this.page=page;document.body.dataset.page=page
  const race=o.mode===1,tt=o.mode===2
  let title,body='',actions=action('back','完成')
  if(page==='garage'){
   title='车库'
   body=`<section class="garageName"><div class="eyebrow">${car.brand}</div><h3>${car.model}</h3><p>${car.drive} · ${car.motor}</p></section>
   <div class="paints">${car.paint.map((c,i)=>`<button data-key="paint" aria-label="车漆 ${i+1}" data-value="${i}" aria-pressed="${o.paint===i}" class="${i===o.paint?'picked':''}" style="--swatch:${c}"></button>`).join('')}</div>
   <div class="carSpecs"><div><b>${car.vmax}</b> km/h<small>模拟极速</small></div><div><b>${car.m}</b> kg<small>整车质量</small></div><div><b>${car.power}</b> kW<small>游戏功率</small></div></div>
   <p class="summary">${car.summary}</p>
   <div class="carsList">${cars.map((v,i)=>`<button data-key="car" data-value="${i}" class="${o.car===i?'on':''}"><span>${v.brand} <b>${v.model}</b></span>${i===o.car?icon('check',19):''}</button>`).join('')}</div>`
   actions=action('back','使用车辆')
  }else if(page==='route'){
   title='选择路线'
   body=choose('dir',[['北行 · 往蕰川',1],['南行 · 往浦星',-1]],o.dir)+`<div class="routes">${stages.map((v,i)=>{
    const a=o.dir===1?v.from:v.to,b=o.dir===1?v.to:v.from
    return `<button class="routeRow ${o.stage===i?'on':''}" data-key="stage" data-value="${i}"><div><strong>${v.name}</strong><small>${a} 至 ${b}</small></div><b>${((v.b-v.a)/1000).toFixed(2)} <small>km</small></b></button>`
   }).join('')}</div><div class="note">主线双向通行。匝道供其他车辆汇入和驶出。</div>`
   actions=action('sights','沿途取景','secondary','camera')+action('back','确认路线')
  }else if(page==='mode'){
   title='驾驶选项'
   body=subnav(page)+sect('玩法')+choose('mode',modes.map(v=>v.name),o.mode,'grid2')+`<p class="summary">${modes[o.mode].summary}</p>`
   if(!tt){
    body+=row('警车追捕','police',o.police,'持续超速会引起警戒')+sect('竞速对手')+choose('rivals',[['无',0],['1 名',1],['3 名',3],['5 名',5]],o.rivals)+sect('社会车流')+choose('traffic',['关闭','随时段','稀疏','密集'],o.traffic)
   }else body+=row('最佳影像','ghost',o.ghost,'显示同一条件下你的最快无碰撞记录')
   body+=row('限速与跟车辅助','limit',o.limit,'接近限速或慢车时主动减速')
  }else if(page==='world'){
   title='驾驶选项'
   const intensity=o.traffic&&!tt?density(startOf(o),o.dir,o.time,o.weekend)*[0,.97,.53,1.32][o.traffic]:0
   body=subnav(page)+sect('出发时间')+choose('time',times.map((t,i)=>t.name+' '+clock(i)),o.time,'grid2')+
    row('周末车流','weekend',o.weekend,'根据出发时段模拟车流密度',tt)+sect('路面天气')+
    choose('weather',weatherList.map(w=>icon(w.id,21)+w.name),o.weather,'grid2')+
    `<p class="summary">${wx.desc}。</p><div class="density"><b>起点车流</b><span>${intensity>.68?'密集':intensity>.38?'适中':intensity>.01?'稀疏':'无车流'}</span><div class="track"><i style="width:${clamp(intensity)*100}%"></i></div></div>`
  }else if(page==='settings'){
   title=app.state==='home'?'驾驶选项':'设置'
   body=(app.state==='home'?subnav(page):'')+sect('操作')+choose('assist',['运动','标准辅助'],o.assist)+
    `<p class="summary">${o.assist?'适度修正方向并抑制甩尾，高速和湿地仍需要手动控车。':'降低弯道修正，允许更大侧滑，方向输入更直接。'}</p>`+
    `<button class="row" data-act="tilt">${line('体感转向','使用手机倾斜控制方向','tilt')}<strong>${app.input.active?'关闭':'启用'}</strong></button>`+
    slider('体感与手柄灵敏度','sensitivity',o.sensitivity,.55,1.7)+sect('显示')+choose('quality',levels,o.quality)+
    choose('view',cameras,o.view,'grid2')+slider('镜头震动','shake',o.shake,0,1)+
    row('后视镜','mirror',o.mirror,'驾驶位内置，车外视角需宽屏')+sect('声音')+
    row('游戏音效','sound',o.sound)+slider('音量','volume',o.volume,0,1)+
    sect('沪语吐槽')+choose('voice',['关闭','仅字幕','语音加字幕'],o.voice)+
    `<p class="summary">偶尔带有粗话，由超速、险些碰撞或抢道触发。语音为合成配音。</p>`+
    action('sample','试听一句','secondary','sound')
  }else if(page==='pause'){
   title='已暂停'
   body=`<p class="summary">${g.stage.name} · ${g.from} 至 ${g.to}</p>
    <div class="carSpecs"><div><b>${(g.travel/1000).toFixed(2)}</b> km<small>已行驶</small></div><div><b>${formatTime(g.elapsed,false)}</b><small>用时</small></div>
    <div><b>${round(g.fastest)}</b> km/h<small>最高速度</small></div></div>
    <div class="pauseList">${action('photo','环绕观景','secondary','camera')}${action('sights','附近地标','secondary','eye')}${action('settings','驾驶设置','secondary','settings')}${action('reset','车辆复位','secondary','focus')}${action('restart','重新出发','secondary','flag')}${action('home','回主菜单','secondary','road')}</div>`
   actions=(g.elapsed>.54?action('replay','回看最近路段','secondary','camera'):'')+action('resume','继续驾驶')
  }else if(page==='finish'){
   const caught=g.done==='caught'
   title=caught?'被截停':g.rank===1&&g.traffic.racers.length?'率先抵达':'已抵达'+g.to
   body=`<section class="finish">
    <div class="eyebrow">${modes[g.config.mode].name}</div><h3>${formatTime(g.elapsed)}</h3>
    <div class="summary">${g.stage.name} · ${car.name}</div></section>`+
    (g.config.mode===0?`<div class="row">驾驶得分 <b>${g.score} / 1000</b></div>`:'')+
    (g.traffic.racers.length&& !caught?`<div class="row">完成名次 <b>${g.rank} / ${1+g.traffic.racers.length}</b></div>`:'')+
    `<div class="row">里程 <b>${(g.travel/1000).toFixed(2)} km</b></div><div class="row">最高时速 <b>${round(g.fastest)} km/h</b></div>
    <div class="row">超越车辆 <b>${g.traffic.passed}</b></div><div class="row">碰撞与复位 <b>${g.crashes}</b></div>
    <p class="summary">${caught?'警车持续逼近，本次驾驶结束。':g.config.mode===2&&g.disqualified?'本次有碰撞或复位，不计纪录。':g.record&&g.saved?'已刷新个人最佳成绩。':g.ref?'历史最佳 '+formatTime(g.ref.time):''}</p>`
   if(g.elapsed>.54)body+=action('replay','回看最后一段','secondary','camera')
   actions=action('home','主菜单','secondary')+action('restart','再跑一次')
  }else if(page==='credits'||page==='help'){
   title=page==='help'?'驾驶指南':'资料与署名';body=page==='help'?help:cred
   actions=action(page==='help'?'credits':'help',page==='help'?'资料与署名':'驾驶指南','secondary')+action('back','关闭')
  }
  if(!title)return
  if((page==='mode'||page==='world')&&app.state==='home')actions=action('copyRun','复制挑战链接','secondary','link')+actions
  $('drawerTitle').textContent=title
  $('drawerBody').innerHTML=body
  $('drawerBody').querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
  $('drawerFoot').innerHTML=actions
  $('veil').hidden=false;$('drawer').hidden=false;$('drawerBody').scrollTop=old
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('selected',b.dataset.tab===page))
 }
}
