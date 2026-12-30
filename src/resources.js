// Short-lived packed downloads for the first scene. Full-size material maps
// stream independently once the driver is able to interact.
const downloads=new Map()
const decoder=new TextDecoder()
const limits={surfaces:5e6,map:7e6,traffic:2e6}
async function download(group){
 if(group==='map'&&typeof DecompressionStream==='undefined')return null
 const preload=window.rainStart?.[group]
 const abort=new AbortController()
 const stop=preload?.timer||setTimeout(()=>abort.abort(),22000)
 try{
  const response=await (preload?.request||fetch('./start/'+group+'.bin',{signal:abort.signal}))
  if(!response?.ok)return null
  const raw=group==='map'?new Response(response.body.pipeThrough(new DecompressionStream('gzip'))):response
  const buf=await raw.arrayBuffer()
  if(buf.byteLength<8||buf.byteLength>limits[group])return null
  const n=new DataView(buf).getUint32(4,true)
  if(n>7680||n+8>buf.byteLength||decoder.decode(new Uint8Array(buf,0,4))!=='RAIN')return null
  const index=JSON.parse(decoder.decode(new Uint8Array(buf,8,n)))
  const items=new Map()
  let offset=n+8
  for(const [name,size] of index){
   if(!Number.isSafeInteger(size)||size<=0||offset+size>buf.byteLength)return null
   items.set(name,new Uint8Array(buf,offset,size))
   offset+=size
  }
  return offset===buf.byteLength?items:null
 }catch{return null}finally{clearTimeout(stop)}
}
async function entry(group,name){
 if(!downloads.has(group))downloads.set(group,download(group))
 return (await downloads.get(group))?.get(name)
}
export const releaseBootFiles=()=>{downloads.clear();delete window.rainStart}
export async function readJSON(name,group='map'){
 const path=group==='map'?'data/'+name+'.json':name
 const bytes=await entry(group,path)
 if(bytes)try{return JSON.parse(decoder.decode(bytes))}catch{}
 const res=await fetch('./'+path)
 if(!res.ok)throw Error('Missing '+path)
 return res.json()
}
export async function packedModel(loader,name){
 const path='models/'+name+'.glb'
 const bytes=await entry('traffic',path)
 if(bytes){
  const copy=bytes.slice().buffer
  try{return await loader.parseAsync(copy,'./models/')}catch{}
 }
 return loader.loadAsync('./'+path)
}
export async function packedTexture(loader,name){
 const path='mobile/'+name+'.webp'
 const bytes=await entry('surfaces',path)
 if(bytes){
  const url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}))
  try{return await loader.loadAsync(url)}catch{}finally{URL.revokeObjectURL(url)}
 }
 return loader.loadAsync('./'+path).catch(()=>loader.loadAsync('./assets/'+name+'.webp'))
}

const order=['gold','noon','cloud','aggregate','aggregateN','distress','chip','pits','wall','mould','stain','canopy','trees','bark','highrise','lanehouse','curtain','office','apartment','shops','roof','grass','weeds','pavers','slab','leather','river','bund']
const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(resolve))
export class DetailStream{
 constructor(materials){
  this.m=materials
  this.cursor=0
  this.images=new TLoader()
 }
 enable(active){
  this.active=active
  if(active&&!this.work){
   this.work=Promise.all([this.worker(),this.worker(),this.worker()])
    .finally(()=>{this.work=null;if(this.active&&this.cursor<order.length)this.enable(true)})
  }
 }
 async worker(){
  while(this.active&&this.cursor<order.length){
   const name=order[this.cursor++],t=this.m.tex[name]
   if(!t)continue
   try{
    const img=await this.images.loadAsync('./assets/'+name+'.webp')
    if(img.width<=t.image.width&&img.height<=t.image.height)continue
    await nextPaint()
    // The object identity is shared with already compiled shaders.
    t.dispose()
    t.image=img;t.anisotropy=t.anisotropy>1?4:t.anisotropy
    t.needsUpdate=true
   }catch{/* Retain the compact map if the larger asset is unavailable. */}
  }
 }
}
import {ImageLoader as TLoader} from 'three'

