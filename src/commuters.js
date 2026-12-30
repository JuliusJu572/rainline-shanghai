import * as T from 'three'
import {Batch,vertex,tint,vnorm,vcross,vsub,vadd,vmix,vup} from './geometry.js'
import {clamp,abs,PI,TAU,mix,min,max,sin,cos,sqrt,step,curve} from './math.js'
import {tube} from './hardware.js'

// Two original vehicles for the city traffic. All cross sections are in metres.
// The van uses the overall envelope and wheelbase of the 2024 GL8 ES.
export const extraCars=[
 {id:'tour',w:1.878,h:1.807,l:5.219,base:3.088,paint:['#333739'],radius:.359},
 {id:'saloon',w:1.837,h:1.485,l:4.682,base:2.746,paint:['#ededee'],radius:.33}
]
export const cityMeta={
 tour:{head:[.683,.887,-2.54],tail:[.702,1.02,2.504],plate:[0,.756,2.628],plateRX:-.048},
 saloon:{head:[.655,.732,-2.271],tail:[.698,.827,2.281],plate:[0,.676,2.354],plateRX:-.047}
}
const dark=0x141921,rubber=0x101115,glassTint=0x243341,light=0xcdd4d7,bright=0xeaeae8,gray=0x7f898c,shadow=0x34373c
function wheelParts(b,i,d,van,r,k){
 const major=van?.213:.194,n=k===2?9:k===1?17:32
 const axis=(x,y,z)=>[x*d,y,z]
 const shell=column=>{
  for(let j=1;j<column.length;j++){
   let [x,R,col]=column[j-1],[x2,q]=column[j]
   tube(b,axis(x,0,0),axis(x2,0,0),R,col,n,q)
  }
 }
 if(k===2){
  tube(b,axis(-.114,0,0),axis(.119,0,0),r,0x16171a,n,r,true)
  tube(b,axis(.12,0,0),axis(.122,0,0),major,0x868a8c,n,major,true)
  return
 }
 tube(b,axis(-.112,0,0),axis(.108,0,0),r*.902,rubber,n,r*.902,true)
 shell([[-.111,r*.937,rubber],[-.081,r*.998,0x17191c],[.078,r*.999,0x1c1e23],[.103,r*.952,0x1e2125],[.114,r*.8,0x1b1c1f],[.108,major+.016,0x292b2d],[.111,major+.01,light],[.11,major-.002,gray],[.098,major-.014,shadow],[.072,major-.024]])
 tube(b,axis(.063,0,0),axis(.077,0,0),major*.857,0x484c4e,n,major*.857,true)
 tube(b,axis(.093,0,0),axis(.121,0,0),.061,0x686d72,n/2|0,.058,true)
 const spokes=van?10:5
 for(let s=0;s<spokes;s++){
  let a=s*TAU/spokes,l=cos(a),u=sin(a)
  let at=(q,o,x)=>axis(x,l*q-o*u,u*q+o*l)
  b.beam(at(.041,0,.11),at(major,-.021,.113),.017,.031,van?0x94999d:0x92969b,0,.64)
  if(k===0){
   b.beam(at(.076,-.008,.115),at(major,.031,.114),.012,.014,light,0,1.16)
   b.beam(at(.052,.008,.114),at(major,-.019,.118),.007,.009,light)
   if(s%2===0||!van)tube(b,at(.041,0,.121),at(.041,0,.124),.008,shadow,6,.008,true)
  }
 }
 tube(b,axis(.12,0,0),axis(.126,0,0),.029,0x222832,10,.028,true)
}
function frameBody(car,k){
 const van=car.id==='tour',h=car.h,w=car.w*.5,l=car.l*.5
 const r=car.radius,z0=van?-1.597:-1.399,z1=z0+car.base
 const parts={paint:new Batch(),details:new Batch(),metals:new Batch(),glass:new Batch(),head:new Batch(),tail:new Batch()}
 const {paint,metals:alloy,details:b,glass,head,tail}=parts
 const fine=k<2,near=k===0
 const stations=van?
 [[-l,.918,.851,.791],[-2.41,.966,.91,.831],[-1.94,1.013,.934,.89],[-1.52,1.049,.939,.951],[-1.395,1.109,.938,.973],[-.531,1.723,.938,.994],[-.27,1.787,.939,1.008],[.23,1.806,.939,1.035],[1.551,1.806,.939,1.081],[2.115,1.78,.927,1.102],[2.371,1.732,.894,1.112],[2.517,1.503,.883,1.113],[l,1.129,.837,1.11]]:
 [[-l,.793,.788,.712],[-2.19,.846,.86,.766],[-1.82,.899,.906,.815],[-1.31,.938,.914,.842],[-1.109,.969,.918,.862],[-.354,1.398,.916,.896],[-.111,1.466,.918,.901],[.362,1.485,.916,.922],[.737,1.459,.914,.931],[1.012,1.41,.919,.945],[1.808,1.036,.91,.978],[2.085,1.006,.886,.979],[l,.98,.831,.954]]
 const n=stations.length-1
 const at=(z,i)=>{
  if(z< -l)return stations[0][i]
  for(let j=0;j<n;j++){
   const a=stations[j],b=stations[j+1]
   if(z<=b[0])return mix(a[i],b[i],(z-a[0])/(b[0]-a[0]))
  }
  return stations[n][i]
 }
 const sideX=(z,y)=>at(z,2)-.047*step(.565,.194,y)-.013*step(.419,.577,y)+.013*step(.58,.721,y)
 const roofW=z=>at(z,2)-.024-(van?.142:.168)*step(.0,.458,at(z,1)-at(z,3))
 const upper=(z,j,d)=>[d*mix(at(z,2)-.012,roofW(z),j),mix(at(z,3),at(z,1)-.066,j),z]
 const full=(z,j,d)=>[d*roofW(z)*j,at(z,1)-.043*j*j-.023*j**10,z]
 const body=(z,y,d,e=0)=>[d*(sideX(z,y)+e),y,z]
 const width=k===2?[0,.84,1]:[0,.32,.67,.86,.953,1]
 for(const d of [-1,1]){
  for(let m=0;m<n;m++){
   const z=stations[m][0],u=stations[m+1][0]
   let panel=m===4||(!van&&m===9)||van&&m>=10?glass:paint
   let color=panel===glass?glassTint:0xffffff
   for(let j=1;j<width.length;j++){
    let a=width[j-1],q=width[j]
    panel.face(full(z,a,d),full(z,q,d),full(u,q,d),full(u,a,d),color)
   }
   const win=m>=4&&m<(van?10:10)
   const side=win?glass:paint
   side.face(upper(z,0,d),upper(z,1,d),upper(u,1,d),upper(u,0,d),win?glassTint:0xffffff)
   paint.face(body(z,at(z,3),d),body(u,at(u,3),d),upper(u,0,d),upper(z,0,d),0xffffff)
   if(win&&fine){
    b.beam(upper(z,.01,d),upper(u,.01,d),.026,.039,dark,0)
    alloy.beam(upper(z,0,d),upper(u,0,d),.028,.017,silverTone,0)
    b.beam(upper(z,.946,d),upper(u,.946,d),.041,.053,dark,0)
    alloy.beam(upper(z,1,d),upper(u,1,d),.039,.023,silverTone,0)
   }
  }
  const points=[[-l,.229],[-l+.026,.213],[-l+.063,.207],[-l+.112,.2]]
  const aperture=r+.041
  for(let z of [z0,z1]){
   const span=k===2?6:k===1?12:22
   points.push([z-aperture-.023,.19])
   for(let j=0;j<=span;j++)points.push([z-aperture*cos(j/span*PI),r+aperture*sin(j/span*PI)])
   points.push([z+aperture+.023,.19])
  }
  points.push([l-.135,.207],[l-.081,.22],[l-.037,.229],[l,.24])
  for(const [z] of stations)if(!points.some(q=>abs(q[0]-z)<.082))points.push([z,.196])
  for(const [z] of [...points])if(min(abs(z-z0),abs(z-z1))<aperture-.002){
   const local=min(abs(z-z0),abs(z-z1))
   points.find(q=>q[0]===z)[1]=r+sqrt(max(0,aperture*aperture-local*local))
  }
  points.sort((a,b)=>a[0]-b[0])
  for(let m=1;m<points.length;m++){
   const [z,y]=points[m-1],[u,h2]=points[m]
   const arch=y>.226||h2>.226
   const make=(a,t)=>{
    const hi=at(a,3)
    return (fine?[t,mix(t,hi,.192),mix(t,hi,.59),mix(t,hi,.817),mix(t,hi,.926),hi]:[t,mix(t,hi,.79),hi]).map(q=>body(a,q,d))
   }
   const p=make(z,y),q=make(u,h2)
   for(let j=1;j<p.length;j++){
    paint.face(p[j-1],p[j],q[j],q[j-1],0xffffff)
   }
   b.face(p[0],q[0],[d*.551,h2,u],[d*.551,y,z],dark)
   if(arch&&fine)b.beam(p[0],q[0],.018,.023,van?0x292e33:0x25292d,0)
  }
  if(fine){
   const start=stations[4][0],end=stations[10][0]
   let posts=van?[[start,-.546,.067],[.182,.221,.093],[1.42,1.401,.083],[2.351,2.119,.117]]:[[start,-.339,.059],[.18,.221,.081],[1.702,.967,.143]]
   for(let [z,q,th] of posts){
    const p=upper(z,.033,d),top=upper(q,.955,d)
    b.beam(p,top,.041,th*.71,dark)
    if(near)alloy.beam([p[0]+d*.024,p[1],p[2]],vadd(top,[d*.024,0,0]),.012,.008,0x585f65)
   }
   const rear=van?1.423:1.199
   for(let edge of [start+.079,.21,rear]){
    const low=edge===rear?van?.765:.772:.275
    let seq=[at(edge,3),.844,.79,.671,.487,.305,low].filter(y=>y>=low&&y<=at(edge,3))
    let previous
    for(let y of seq){
     const v=step(at(edge,3),low,y)
     let uv=body(edge-.029*step(.0,.6,v)-.021*v,y,d,.014)
     if(previous)b.beam(previous,uv,.0065,.0085,0x232429,0)
     previous=uv
    }
   }
   for(let z of van?[.033,.402]:[.043,1.069]){
    let y=at(z,3)-.102
    b.beam(body(z-.086,y,d,.006),body(z+.078,y+.007,d,.009),.026,.025,0x343942)
    alloy.beam(body(z-.079,y+.009,d,.024),body(z+.068,y+.016,d,.019),.021,.019,0xbcbfc1)
   }
   alloy.beam(body(z0+.41,.245,d),body(z1-.412,.245,d),.032,.031,silverTone)
   if(van){
    b.beam(body(1.101,1.025,d),body(2.414,1.042,d),.01,.021,dark)
    alloy.beam(full(-.335,.79,d),full(2.32,.799,d),.046,.041,silverTone)
   }
   b.beam(body(start+.095,.293,d,.006),body(rear-.36,.293,d,.006),.011,.01,0x242529)
   const z=van?-.884:-.751,y=van?1.12:.976
   b.beam(body(z,.912,d),[d*(w+.083),y,z],.068,.055,dark)
   b.ellipsoid(vertex(d*(w+.071),y,z),.119,.069,.081,0,dark,12,6)
   paint.ellipsoid(vertex(d*(w+.071),y+.003,z-.012),.118,.066,.076,.0,0xffffff,14,5,0,PI/2)
   alloy.beam([d*(w+.151),y+.007,z+.033],[d*(w+.124),y+.007,z-.081],.014,.01,0xcbd2d4)
  }
 }
 const floor=.206
 b.box([0,floor,0],1.516,.082,car.l-.24,0x191b1f)
 b.box([0,.586,0],1.12,.657,car.l-.42,0x212427)
 fascia(parts,car,van,stations,near,fine,full)
 return {parts,z0,z1}
}
const silverTone=0xb7c2cc


function fascia(parts,car,van,stations,near,fine,full){
 const l=car.l*.5,w=car.w*.5
 const {paint,details:b,metals:m,head,tail}=parts
 for(let d of [-1,1]){
  const rear=d>0,station=rear?stations.at(-1):stations[0]
  const W=station[2],Y=station[3]
  const s=(x,y,dz=0)=>[x,y,d*(l+dz-.027*(x/W)**2)]
  const x0=van?.41:.34
  const y1=rear?Y-.098:Y-.03
  const rect=(part,x,y,dx,dy,z,col)=>part.face(s(x-dx*.5,y-dy*.5,z),s(x+dx*.5,y-dy*.5,z),s(x+dx*.5,y+dy*.5,z),s(x-dx*.5,y+dy*.5,z),col)
  const profile=rear?[[.22,-.046],[.287,.002],[.376,.011],[.424,.006],[.527,.018],[.598,.0],[Y-.203,-.016],[Y-.132,-.012],[Y,-.017]]:
    [[.22,-.034],[.283,.016],[.31,.002],[.411,-.018],[.51,-.036],[Y,-.031]]
  for(let side of [-1,1]){
   const width=fine?[0,.238,.422,.551,.685,.799,.856,.927,.97,1]:[0,.312,.585,.82,.933,1]
   const edge=(f,y,z)=>s(side*f*W,y,mix(z,.028,step(.65,1,f)))
   for(let k=1;k<width.length;k++){
    const a=width[k-1],b=width[k]
    for(let j=1;j<=profile.length;j++){
     const p=profile[j-1],q=profile[j]
     const x=q?edge(a,...q):full(d*l,a,side),y=q?edge(b,...q):full(d*l,b,side)
     const shade=j===1?.54:j===3?.85:.984
     paint.face(edge(a,...p),edge(b,...p),y,x,[shade,shade,shade])
    }
   }
  }
  if(rear){
   const y=Y-.072
   for(let j=-4;j<4;j++){
    let x=j*.204,u=x+.204
    b.face(s(x,y-.05,.014),s(u,y-.05,.014),s(u,y+.044,.015),s(x,y+.044,.015),0x14191e)
   }
   rect(tail,0,y+.023,1.004,.012,.023,0x98171c)
   for(let a of [-1,1]){
    const u=x=>s(a*x,y,.024)
    const n=fine?12:4
    for(let j=0;j<n;j++){
     let t=j/n,u=(j+1)/n
     let p=(v,l)=>s(a*(.418+.419*v),y+mix(-.018-.054*v,.046-.014*v,l),.053+.034*v**3)
     b.face(p(t,0),p(u,0),p(u,1),p(t,1),0x560916)
     for(let i=0;i<(fine?3:1);i++){
      const dot=(v,l)=>{const q=p(v,l);q[2]+=.006;return q}
      let lo=fine?.096+.288*i:0,up=fine?lo+.166:1
      tail.face(dot(t,lo),dot(u,lo),dot(u,up),dot(t,up),0xee141a)
     }
    }
    const edge=[[a*.824,l+.077],[a*.866,l+.045],[a*.884,l-.039],[a*(w-.03),l-.176],[a*(w-.006),l-.337]]
    for(let j=1;j<edge.length;j++){
     const p=(j,k)=>[edge[j][0],y+(.032+.011*j)-(k?.089-.013*j:0),edge[j][1]]
     tail.face(p(j-1,0),p(j,0),p(j,1),p(j-1,1),0xc51218)
    }
    if(fine){
     m.beam(s(a*.387,y-.043,.024),s(a*.763,y-.084,.027),.009,.013,silverTone)
     b.beam(s(a*.61,.372,.032),s(a*.774,.361,.028),.023,.069,0x292931)
     rect(tail,.691*a,.378,.13,.014,.053,0x6f101c)
     b.beam(s(a*.78,.253,.016),s(a*.756,y-.08,.005),.008,.008,0x151619)
     m.beam(s(a*.788,.296,.022),s(a*.337,.293,.023),.026,.019,light)
     if(near)for(let j=0;j<5;j++)rect(m,a*(.512+.026*j),y-.163,.017,.019,.01,light)
    }
   }
   const yy=van?.75:.674
   rect(b,0,yy,.507,.169,.003,0x15191d)
   if(!near)rect(b,0,yy,.45,.139,.019,0x15449d)
   if(van){
    b.box([0,1.752,l-.226],1.578,.054,.221,dark)
    paint.box([0,1.779,l-.221],1.589,.029,.219,0xf5f5f5)
    tail.box([0,1.738,l-.114],.556,.016,.017,0xdb1116)
    b.beam([-.373,1.173,l-.012],[.179,1.156,l+.004],.039,.017,blackMat)
   }else{
    tail.box([0,1.081,1.7],.266,.019,.036,0xaa1515)
    m.beam(s(-.728,.607,.012),s(.728,.607,.012),.022,.012,silverTone)
   }
   if(fine){
    b.box(s(0,.266,.012),1.208,.077,.021,shadow)
    m.box(s(0,.29,.018),1.347,.019,.019,silverTone)
    if(near)for(let j=-4;j<=4;j++)m.box(s(j*.064,y-.093,.007),.022,.021,.012,silverTone)
    m.ellipsoid(vertex(...s(0,y,.035)),.048,.038,.013,0,silverTone,12,7)
   }
  }else{
   const hi=van?.805:.74
   const top=van?.529:.504,low=van?.653:.398
   b.face(s(-low,.244,.023),s(low,.244,.023),s(top,hi,.032),s(-top,hi,.032),dark)
   for(let a of [-1,1]){
    const y=van?.851:.726
    head.face(s(.456*a,y-.035,.04),s(.818*a,y-.059,.036),s(.801*a,y+.054,.037),s(.416*a,y+.044,.039),0xd4efff)
    head.face(s(a*.812,y-.059,.036),[a*(w-.042),y+.01,-l+.33],[a*(w-.034),y+.103,-l+.288],s(a*.813,y+.054,.037),0xe8f0f6)
    b.face(s(.607*a,.32,.031),s(.791*a,.293,.032),s(.758*a,.598,.032),s(.55*a,.615,.033),0x1c2129)
    if(fine){
     m.beam(s(.416*a,y+.052,.044),s(.799*a,y+.066,.044),.02,.017,light)
     b.beam(s(.515*a,y-.021,.042),s(.788*a,y+.025,.044),.014,.015,0x393d40)
     m.beam(s(top*a,hi,.029),s(low*a,.241,.019),.022,.029,silverTone)
     head.beam(s(.68*a,.546,.041),s(.766*a,.563,.04),.02,.021,light)
    }
   }
   if(fine)for(let j=0;j<8;j++){
    let x=mix(low,top,j/8)
    m.beam(s(-x,.286+j*.065,.031),s(x,.286+j*.065,.031),.01,.011,j%3===0?0x8f9ca6:0x444c53)
   }
   rect(b,0,van?.521:.444,.505,.154,.039,blackMat)
   if(!near)rect(b,0,van?.521:.444,.443,.134,.046,0x183f91)
   m.beam(s(-.73,.225,.017),s(.73,.225,.017),.046,.02,silverTone)
  }
 }
}
const blackMat=0x10141a
const placed=new Map()
function material(name){
 if(placed.has(name))return placed.get(name)
 const paint=name==='paint',glass=name==='glass',metal=name==='metals'
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
  metalness:paint?.37:metal?.81:glass?.5:.17,roughness:glass?.18:metal?.26:paint?.29:.54})
 mat.name=name
 placed.set(name,mat)
 return mat
}
function masks(b,other,k,x,y,z){
 const offset=b.count
 for(let j=0;j<other.count;j++){
  let i=j*3
  b.P.push(x+other.P[i],y+other.P[i+1],z+other.P[i+2])
  b.N.push(other.N[i],other.N[i+1],other.N[i+2])
  b.C.push(other.C[i],other.C[i+1],other.C[i+2])
  b.U.push(k==='paint'?1:0,k==='head'?.5:k==='tail'?1:0)
 }
 for(let index of other.I)b.I.push(index+offset)
}
const registry=new Map()
export function commuter(i,k=0){
 const key=i*3+k
 if(registry.has(key))return registry.get(key)
 const car=extraCars[i],van=i===0
 const {parts,z0,z1}=frameBody(car,k)
 const group=new T.Group(),merged=new Batch()
 for(let [name,b] of Object.entries(parts)){
  if(!k&&name==='details')furnishings(b,van)
  sculpt(b,car,name==='paint'||name==='glass')
  if(!k)b.add(group,material(name))
  else masks(merged,b,name,0,0,0)
 }
 for(let d of [-1,1])for(let z of [z0,z1]){
  const wheel=new Batch()
  const x=d*(car.w*.5-.115),y=car.radius
  wheelParts(wheel,i,d,van,y,k)
  if(k)masks(merged,wheel,'details',x,y,z)
  else{
   const pivot=new T.Group()
   pivot.position.set(x,y,z);pivot.name='wheel_'+(z<0?'f':'r')+(d<0?'l':'r')
   group.add(pivot)
   wheel.add(pivot,material('wheeltrim'))
  }
 }
 if(k)merged.add(group,material('traffic'))
 registry.set(key,group)
 return group
}

function sculpt(b,car,soft){
 const van=car.id==='tour',l=car.l*.5
 const P=b.P,N=b.N
 const map=new Map()
 for(let j=0;j<P.length;j+=3){
  let x=P[j],y=P[j+1],z=P[j+2],h=abs(z)
  const edge=step(.453,.923,abs(x)),cap=step(l-.526,l+.093,h)
  let shoulder=step(.32,.552,y)*step(van?1.09:.95,.747,y)
  const taper=(.046+.058*edge)*cap*cap
  const bevel=step(.594,.885,abs(x))
  P[j]=x*(1-taper*.89*edge+.017*shoulder-.005*step(.31,.245,y))
  P[j+1]=y-.03*bevel*cap*cap-.022*step(1.1,1.61,y)*edge+.009*shoulder
  P[j+2]=z-Math.sign(z)*(.122*edge*edge*edge+.067*bevel)*cap-.024*step(1.,1.13,y)*cap*step(.43,.834,x)
  if(soft){
   const key=Math.round(x*340)+','+Math.round(y*340)+','+Math.round(z*340)
   if(!map.has(key))map.set(key,[])
   map.get(key).push(j)
  }
 }
 const nn=new Float32Array(P.length)
 for(let t=0;t<b.I.length;t+=3){
  let a=b.I[t]*3,p=b.I[t+1]*3,q=b.I[t+2]*3
  const v=[P[p]-P[a],P[p+1]-P[a+1],P[p+2]-P[a+2]],w=[P[q]-P[a],P[q+1]-P[a+1],P[q+2]-P[a+2]]
  let n=vnorm(vcross(v,w))
  for(let j of [a,p,q])for(let i=0;i<3;i++)nn[j+i]+=n[i]
 }
 for(let i=0;i<N.length;i+=3){
  const v=vnorm([nn[i],nn[i+1],nn[i+2]])
  for(let j=0;j<3;j++)N[i+j]=v[j]
 }
 if(!soft)return
 for(let row of map.values())for(let j of row){
  let a=N[j],b=N[j+1],c=N[j+2]
  let dx=0,dy=0,dz=0
  for(let q of row){
   let dot=a*N[q]+b*N[q+1]+c*N[q+2]
   let weight=step(.34,.75,abs(dot))*Math.sign(dot)
   dx+=weight*N[q];dy+=weight*N[q+1];dz+=weight*N[q+2]
  }
  let n=vnorm([dx,dy,dz])
  for(let m=0;m<3;m++)nn[j+m]=n[m]
 }
 for(let i=0;i<N.length;i++)N[i]=nn[i]
}
function furnishings(b,van){
 const y=van?1.19:1.027
 b.box([0,y-.183,-.761],1.53,.21,.447,0x20252b)
 b.box([0,.704,van?2.18:1.795],1.66,van?.701:.476,.545,0x202329)
 for(let row of van?[.053,.967,1.857]:[.116,1.136])for(let d of [-1,1]){
  const x=d*.422
  b.ellipsoid(vertex(x,y-.261,row),.285,.351,.088,0,0x303034,10,7)
  b.ellipsoid(vertex(x,y+.031,row),.142,.143,.079,0,0x323238,9,6)
  if(row<.9&&d===-1){
   b.ellipsoid(vertex(x,y-.048,row-.176),.219,.251,.103,0,0x292b30,10,7)
   b.ellipsoid(vertex(x,y+.129,row-.189),.113,.157,.123,0,0x1b1919,10,7)
  }
 }
}

