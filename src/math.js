export const {abs, atan2, cos, exp, floor, hypot, max, min, PI, pow, round, sign, sin, sqrt}=Math
export const TAU=PI*2, D2R=PI/180
export const clamp=(x,lo=0,hi=1)=>x<lo?lo:x>hi?hi:x
export const mix=(a,b,t)=>a+(b-a)*t
export const smooth=t=>t*t*(3-2*t)
export const step=(a,b,x)=>smooth(clamp((x-a)/(b-a)))
export const approach=(x,t,k,dt)=>mix(x,t,1-exp(-k*dt))
export const wrap=(v,n)=>(v%n+n)%n
export const bend=(a,b)=>wrap(b-a+PI,TAU)-PI
export function rng(seed=1){
 let a=(seed>>>0)||1
 return function(){ a^=a<<13;a^=a>>>17;a^=a<<5;return (a>>>0)/4294967296 }
}
export const randomInt=(r,n)=>floor(r()*n)
export const pick=(r,array)=>array[randomInt(r,array.length)]
export function curve(points){
 const secants=points.slice(1).map(([x,y],i)=>(y-points[i][1])/(x-points[i][0]))
 const d=points.map((p,i)=>{
  let a=secants[i-1]||0,b=secants[i]||0
  return a*b>0?2*a*b/(a+b):0
 })
 return x=>{
  if(x<=points[0][0])return points[0][1]
  let lo=0,hi=points.length-1
  if(x>=points[hi][0])return points[hi][1]
  while(hi-lo>1){let i=(lo+hi)>>1;if(x>=points[i][0])lo=i;else hi=i}
  let a=points[lo],b=points[hi],h=b[0]-a[0],t=(x-a[0])/h
  return mix(a[1],b[1],smooth(t))+h*t*(1-t)*((1-t)*d[lo]-t*d[hi])
 }
}
export function formatTime(seconds,ms=true){
 if(!Number.isFinite(seconds)||seconds<0)return '—'
 const pad=x=>String(floor(x)).padStart(2,'0')
 return pad(seconds/60)+':'+pad(seconds%60)+(ms?'.'+pad(seconds*100%100):'')
}
export const distance=x=>x<995?round(max(x,0)/10)*10+' m':(x/1000).toFixed(1)+' km'
export const laneCentre=n=>1.75+3.5*n
export const laneOf=x=>max(0,floor(x/3.5))
