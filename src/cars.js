// Power, drag, chassis and differential are tuning values for this game.
export const cars=[
 {id:'ferrari458',brand:'FERRARI',model:'458 Spider',name:'法拉利 458 Spider',
  drive:'中置后驱',motor:'V8 · 7 挡双离合',summary:'车身低，转向快。出弯时逐渐补油，湿地留意后轮。',m:1510,base:2.65,w:1.94,l:4.53,h:1.21,
  power:398,drag:.405,vmax:325,mu:1.165,init:9.2,regen:.25,gripBias:.77,turn:1.1,lag:.098,stiff:1.15,roll:.041,flex:.07,ev:false,
  red:9000,idle:970,gears:[83,121,161,203,245,285,333],driveTime:.107,paint:['#db2119','#fcc22f','#eceeed','#2759a2','#262934','#8f1629']},
 {id:'tesla3',brand:'TESLA',model:'Model 3',name:'特斯拉 Model 3',
  drive:'双电机四驱',motor:'纯电 · 单速',summary:'扭矩到得快，收电门时回收制动明显。重心低，换道利落。',m:1855,base:2.88,w:1.85,l:4.69,h:1.46,
  power:358,drag:.322,vmax:260,mu:1.06,init:8.28,regen:1.48,gripBias:.37,turn:.99,lag:.037,stiff:1,roll:.052,flex:.087,ev:true,
  red:17800,idle:0,gears:[265],driveTime:0,paint:['#f7f9fb','#ba1920','#23519a','#171c24','#9ba3b0','#709d99']},
 {id:'x5',brand:'BMW',model:'X5',name:'宝马 X5',
  drive:'前置四驱',motor:'直列六缸 · 8 挡自动',summary:'入弯沉稳，悬架起伏更明显。耐受细小修正，重刹要提前。',m:2210,base:2.975,w:2.0,l:4.92,h:1.75,
  power:233,drag:.558,vmax:243,mu:.968,init:5.65,regen:.19,gripBias:.28,turn:.855,lag:.245,stiff:.9,roll:.108,flex:.145,ev:false,
  red:6500,idle:750,gears:[60,91,123,159,194,227,271,322],driveTime:.213,paint:['#22456a','#d3d5d4','#171a20','#848b94','#e9e8e2','#6d3b2a']},
 {id:'mini',brand:'MINI',model:'Cooper S',name:'MINI Cooper S',
  drive:'前置前驱',motor:'四缸 · 6 挡',summary:'车身短，转向敏捷。弯中大油门会让前轮更早推向弯外。',m:1240,base:2.46,w:1.715,l:3.655,h:1.42,
  power:132,drag:.39,vmax:222,mu:1.04,init:5.52,regen:.45,gripBias:.21,turn:1.2,lag:.17,stiff:1.18,roll:.071,flex:.11,ev:false,
  red:6850,idle:850,gears:[54,94,130,172,206,243],driveTime:.166,paint:['#eaa318','#395544','#be2221','#b4c2cb','#e6e4d3','#284783']},
 {id:'peugeot2008',brand:'PEUGEOT',model:'2008',name:'标致 2008',
  drive:'前置前驱',motor:'涡轮增压 · 8 挡自动',summary:'轻快温和，低速跟车细腻。更适合保持车距慢慢看两侧街景。',m:1370,base:2.59,w:1.78,l:4.299,h:1.52,
  power:102,drag:.427,vmax:201,mu:.95,init:4.35,regen:.27,gripBias:.16,turn:.96,lag:.27,stiff:.9,roll:.092,flex:.122,ev:false,
  red:6100,idle:805,gears:[47,78,104,135,161,187,214,260],driveTime:.23,paint:['#e76528','#0e597c','#cdb99d','#f0f4f4','#a62018','#5b646b']}
]
export const weatherList=[
 {name:'晴朗',id:'sun',wet:0,rain:0,fog:0,desc:'附着力高，视野开阔'},
 {name:'雨后',id:'wet',wet:.72,rain:0,fog:.13,desc:'桥面有积水，棚下较干'},
 {name:'阵雨',id:'rain',wet:1,rain:1,fog:.42,desc:'制动距离增加，注意车辙'},
 {name:'江雾',id:'mist',wet:.35,rain:0,fog:1,desc:'远景隐入雾中，留意横风'}
]
export const times=[
 {name:'晨光',hour:6,night:.12,sky:'gold'},
 {name:'早高峰',hour:8,night:0,sky:'noon'},
 {name:'午间',hour:13,night:0,sky:'noon'},
 {name:'晚高峰',hour:18,night:.32,sky:'gold'},
 {name:'入夜',hour:20,night:.91,sky:'gold'},
 {name:'深夜',hour:1,night:1,sky:'cloud'}
]
export const modes=[
 {name:'城市穿行',summary:'与车流同行，安全抵达、平顺驾驶都能得分。'},
 {name:'公路竞速',summary:'冲过终点，与对手争夺第一。可加入社会车辆。'},
 {name:'个人计时',summary:'封闭道路，挑战你的最佳影像。碰撞后无法刷新纪录。'},
 {name:'观景巡游',summary:'默认限速辅助。暂停后可自由环绕车身拍照。'}
]
export const settings={stage:0,dir:1,car:0,paint:0,mode:0,time:3,weather:1,traffic:1,weekend:false,police:true,
 rivals:0,limit:false,voice:2,sound:true,volume:.7,view:0,assist:1,
 shake:.55,sensitivity:1,quality:0,controls:'touch',mirror:true,units:0,seed:32213,ghost:true}
export const speech=[
 '册那！侬哪能开车个啦！','小赤佬！开慢一眼好伐！','乡下宁！侬看路呀！','哎哟！差一眼撞着了！','做啥啦？勿要乱插呀！',
 '侬赶啥辰光啦？','册那，开飞机啊？','落雨天，慢一眼呀！','侬眼睛生勒啥地方啦？','哎哟，吓煞我了！'
]
export const soundCuts=[[.1,2.53],[2.97,5.65],[6,8.68],[9.23,11.7],[12.03,14.75],[15.19,17.75],[18.07,20.71],[20.99,23.66],[24.15,26.67],[27,29.64]]
export function density(s,d,t,weekend=false){
 // Directional peak flows, approximated. Do not use as live traffic data.
 const peak=t===1||t===3
 const rush=(s<15500?d:-d)*(t===1?1:-1)>0
 const busy=s>10200&&s<17900
 let v=[.27,rush?.89:.52,.51,rush?.94:.62,.4,.115][t]
 if(weekend)v=peak?.5:(t===2?.7:v*.91)
 return Math.min(1,v*(busy?1.11:s<3700?.8:1))
}
