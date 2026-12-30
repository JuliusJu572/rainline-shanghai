import * as T from 'three'
import available from './districtIndex.js'
import {groundLayer,blockTexture} from './materials.js'
import {min,max,abs,hypot} from './math.js'

// OSM paths, street trees, block boundaries and building footprints are baked once
// in the same metre grid as the road. Keep a small moving cache on the GPU.
const half=1024
export class Districts{
 constructor(scene,m){
  this.scene=scene;this.m=m;this.loader=new T.TextureLoader()
  this.tiles=available.map(([i,j])=>({i,j,x:i*half*2,z:j*half*2}))
  this.active=new Map();this.last=NaN
  const geometry=this.geometry=new T.PlaneGeometry(2048,2048,8,8)
  geometry.rotateX(-Math.PI/2)
  const uv=geometry.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,(5+uv.getX(j)*1280)/1290,(5+uv.getY(j)*1280)/1290)
 }
 move(f,low,force,s){
  if(typeof window==='undefined'||!force&&abs(s-this.last)<128)return
  this.last=s
  const wanted=[]
  for(const tile of this.tiles){
   let dist=hypot(max(0,abs(tile.x-f.x)-half),max(0,abs(tile.z-f.z)-half))
   tile.dist=dist
   if(dist<(low?535:1280))wanted.push(tile)
  }
  wanted.sort((a,b)=>a.dist-b.dist)
  const maxCount=low?4:7
  for(let tile of wanted.slice(0,maxCount)){
   if(this.active.has(tile))continue
   const handle={};this.active.set(tile,handle)
   this.loader.load((this.m.compact?'./mobile/districts/':'./districts/')+tile.i+'_'+tile.j+'.webp',texture=>{
    if(this.active.get(tile)!==handle){texture.dispose();return}
    texture.colorSpace=T.SRGBColorSpace
    texture.anisotropy=low?1:4
    const mesh=new T.Mesh(this.geometry,blockTexture(this.m.u,texture))
    mesh.name='Urban land cover'
    mesh.position.set(tile.x,-.215,tile.z)
    mesh.layers.set(groundLayer);mesh.receiveShadow=true
    handle.mesh=mesh;this.scene.add(mesh)
   },undefined,()=>{if(this.active.get(tile)===handle)this.active.delete(tile)})
  }
  let sorted=[...this.active].sort((a,b)=>a[0].dist-b[0].dist)
  for(const [tile,{mesh}] of sorted.slice(maxCount)){
   if(mesh){mesh.removeFromParent();mesh.material.map.dispose();mesh.material.dispose()}
   this.active.delete(tile)
  }
 }
}

