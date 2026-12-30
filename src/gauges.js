import * as T from 'three'
import {PI,TAU,rng,round,min,max,cos,sin,step,abs,clamp} from './math.js'
import {locate,speedAt} from './road.js'
import {times} from './cars.js'
import {canvasTexture} from './geometry.js'

function dial(c,x,y,r,v,n,by,fill,ink,needle,fontSize=30){
 c.save();c.translate(x,y)
 const a=-PI*1.28,arc=PI*1.56
 const t=a+arc*clamp(v/n)
 function ring(r,w,col,start=0,end=TAU){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,0,r,start,end);c.stroke()
 }
 c.beginPath();c.arc(0,0,r,0,TAU);c.fillStyle=fill;c.fill()
 ring(r+4,10,'#181c22');ring(r,3,'#bcc0c1')
 ring(r*.93,r*.078,'#e94422',a+.822*arc,a+arc)
 const count=round(n/by)
 const marks=count*5
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.font='bold '+fontSize+'px Arial'
 for(let i=0;i<=marks;i++){
  const k=a+i/marks*arc,l=cos(k),s=sin(k),big=i%5===0
  c.strokeStyle=ink;c.lineWidth=big?5:2;c.beginPath()
  c.moveTo(l*r*.977,s*r*.977);c.lineTo(l*r*(big?.845:.927),s*r*(big?.845:.927));c.stroke()
  if(big)c.fillText(String(i*by/5),l*r*.736,s*r*.736)
 }
 c.save()
 c.rotate(t);c.fillStyle=needle;c.shadowColor=needle;c.shadowBlur=10
 c.beginPath();c.moveTo(r*.932,-3);c.lineTo(r*.932,3);c.lineTo(-r*.194,9);c.lineTo(-r*.194,-9);c.closePath();c.fill()
 c.restore()
 c.fillStyle='#11151b';c.beginPath();c.arc(0,0,r*.124,0,TAU);c.fill()
 ring(.123*r,2,'#51565e')
 c.restore()
}
function clock(o,t){
 let mm=times[o.time].hour*60+Math.floor(t/60)
 return String(Math.floor(mm/60)%24).padStart(2,'0')+':'+String(mm%60).padStart(2,'0')
}
function routePanel(c,g,x,y,w,h,light){
 c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip()
 c.fillStyle=light?'#dadee0':'#141e29';c.fillRect(0,0,w,h)
 c.strokeStyle=light?'#fff':'#243441'
 const a=rng(1811)
 for(let i=-1;i<17;i++){
  c.lineWidth=i%3?5:10;c.beginPath()
  let u=i*56+13+30*a()
  c.moveTo(u,-20);c.lineTo(u+67,h*.53);c.lineTo(u-11,h+8);c.stroke()
  c.beginPath()
  let v=i*51+10*a()
  c.moveTo(-7,v+14);c.lineTo(w*.46,v-12);c.lineTo(w+1,v+45);c.stroke()
 }
 let p=g.p,r=g.road,d=p.dir,f=r.frame(p.s,d,0)
 const uv=k=>{
  const fx=r.frame(p.s+d*k,d,0)
  return [w*.48+((fx.x-f.x)*f.c+(fx.z-f.z)*f.h)*h/630,h*.735-k*h/685]
 }
 c.lineWidth=22;c.strokeStyle=light?'white':'#071323';c.beginPath()
 for(let k=-201;k<532;k+=18)c.lineTo(...uv(k))
 c.stroke();c.lineWidth=13;c.strokeStyle='#158cf9';c.stroke()
 c.translate(...uv(0))
 c.fillStyle='#177adc';c.strokeStyle='white';c.lineWidth=5
 c.beginPath();c.moveTo(0,-29);c.lineTo(21,16);c.lineTo(0,8);c.lineTo(-21,16);c.closePath();c.stroke();c.fill()
 c.restore()
}
function draw(c,i,center,g,night){
 const p=g.p,speed=round(p.v*3.6),rpm=p.rpm/1000,gear=p.c.ev?'D':String(p.gear+1)
 const lim=speedAt(p.s)
 const a=i===0?'#ff572e':i===1?'#70baff':i===2?'#ff8248':i===3?'#ffa65a':'#38e1f6'
 const ink='#edf7ff',sub='#9eb3c9'
 const text=(s,x,y,size,color=ink,weight=600,align='center')=>{
  c.font=weight+' '+size+'px Arial,"PingFang SC",sans-serif'
  c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)
 }
 const box=(x,y,w,h,color,r=0)=>{
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 const roadBadge=(x,y,r)=>{
  c.fillStyle='#f33b31';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
  c.fillStyle='#fafafa';c.beginPath();c.arc(x,y,r*.79,0,TAU);c.fill()
  text(lim,x,y+2,r*.91,'#080f12',800)
 }
 c.clearRect(0,0,1024,512)
 box(0,0,1024,512,'#05080c')
 const time=clock(g.config,g.elapsed)
 const place=locate(p.s)
 if(center){
  const white=i===1&&!night
  const black=white?'#181d22':ink,dim=white?'#616873':sub
  box(0,0,1024,512,white?'#eff1f2':'#0b1018')
  const mapX=i===1?362:0
  routePanel(c,g,mapX,0,1024-mapX,512,white)
  if(i===1){
   text('P   R   N   D',32,30,19,dim,600,'left')
   text('D',136,30,20,black,900)
   text(speed,46,112,103,black,500,'left')
   text('km/h',55,176,22,dim,400,'left')
   roadBadge(299,78,30)
   for(let d of [-1,1]){
    c.fillStyle=white?'#858a94':'#6e818d';c.beginPath();c.moveTo(172+d*22,184);c.lineTo(172+d*107,434);c.lineTo(172+d*113,434);c.lineTo(172+d*24,184);c.fill()
   }
   for(let v of g.traffic.list){
    const dz=p.dir*(v.s-p.s)
    if(v.dir!==p.dir||v.branch||dz<5||dz>63||abs(v.x-p.x)>6)continue
    let dx=175+(v.x-p.x)*27*(1-dz/99)
    box(dx-16,175+108/(.8+dz*.075),32,22,'#8d9caa',7)
   }
   box(136,320,77,93,'#afbac7',19);box(143,360,64,30,'#46515e',7)
   box(141,397,21,7,'#da3135',3);box(187,397,21,7,'#da3135',3)
   text('21.0°       A/C       21.0°',164,470,21,dim)
  }
  box(mapX+26,24,320,107,'#101c2cee',13)
  text('↑   南北高架路',mapX+47,62,32,ink,650,'left')
  text(place,mapX+49,105,25,'#98c4f5',500,'left')
  text(time,946,43,29,black,700)
  return
 }
 if(i===0){
  box(0,80,340,346,'#0c1721');box(684,80,340,346,'#0c1721')
  dial(c,512,253,211,rpm,10,1,'#edaa12','#1b252e','#e02414',39)
  text('RPM  ×1000',512,185,22,'#403626',900)
  box(460,336,104,95,'#14191f',9)
  text(gear,512,387,83,'#fffaea',700)
  text(speed,152,222,105);text('km/h',152,302,31,sub)
  text('SPORT',143,386,28,a,900)
  text(time,852,151,44)
  text(place,846,234,30,ink,500)
  text('DCT    AUTO',847,334,28,sub)
 }else if(i===3){
  c.save();c.scale(2,1)
  dial(c,256,256,238,speed,240,20,'#20232a','#fef1d7','#ff3e21',21)
  box(165,291,182,69,'#0c1114',6);text(speed+'  km/h',256,329,28,a)
  text('SPORT',256,180,15,a)
  text(gear,256,412,59,ink,600)
  c.restore()
 }else{
  const isBMW=i===2
  const accent=isBMW?'#ff6746':'#3be5f3'
  if(isBMW){
   dial(c,223,259,191,speed,280,40,'#101920',ink,accent,30)
   dial(c,801,259,191,rpm,8,1,'#101920',ink,accent,30)
   text('km/h',223,166,22,sub);text('1/min ×1000',800,175,18,sub)
  }else{
   for(let d of [-1,1]){
    const value=clamp(d<0?speed/205:p.rpm/p.c.red)
    for(let k=0;k<38;k++){
     let x=512+d*(426-121*(k/37)**3)
     box(x-38,400-k*8.45,76,6.5,k<value*38?(k>32?'#ff512a':a):'#25384b')
    }
   }
   text('PEUGEOT',512,78,25,sub,500)
   roadBadge(227,227,58);text(gear,792,227,121,ink)
  }
  text(speed,512,219,142,ink)
  text('km/h',512,304,29,sub,500)
  if(isBMW)text('D '+gear,512,371,39,accent)
  text(time,512,444,32,ink,500)
 }
 const k=clamp((p.rpm/p.c.red-.60)*2.66)
 if(i===0)for(let j=0;j<9;j++)box(349+j*36,1,31,14,j<k*9?(j>6?'#5dbaff':'#ff2810'):'#23191b',6)
}
export class Display{
 constructor(i,center=false){
  this.i=i;this.center=center
  this.tex=canvasTexture(1024,512,()=>{})
  this.tex.generateMipmaps=false;this.tex.minFilter=T.LinearFilter
  this.material=new T.MeshBasicMaterial({map:this.tex,color:0xffffff})
 }
 update(g,night){
  if(this.center&&this.last!==undefined&&Math.abs(g.elapsed-this.last)<.082)return
  const p=g.p,k=this.center?floorHz(g.elapsed):round(p.v*3.6)+'/'+round(p.rpm/41)+'/'+p.gear+'/'+Math.floor(g.elapsed/60)
  if(k===this.key&&this.n===night)return
  this.n=night;this.key=k;this.last=g.elapsed
  draw(this.tex.image.getContext('2d'),this.i,this.center,g,night)
  this.tex.needsUpdate=true
  this.material.color.setScalar(night?.565:.87)
 }
 dispose(){this.tex.dispose();this.material.dispose()}
}
const floorHz=t=>Math.floor(t*12)

