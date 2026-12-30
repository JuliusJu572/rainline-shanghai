import {build} from 'esbuild'
const opts={entryPoints:['src/app.js'],bundle:true,minify:!process.argv.includes('--debug'),format:'esm',target:['chrome100','safari16','firefox115'],outfile:'docs/drive.js',legalComments:'eof',charset:'utf8',define:{'__QA__':process.argv.includes('--qa')?'true':'false'}}
await build(opts)


// A few same-origin requests on cold startup. The original individual files
// remain addressable if a browser, cache or CDN cannot read a package.
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs'
import {dirname} from 'node:path'
import {gzipSync} from 'node:zlib'
const dir=dirname(opts.outfile)
const files=(path,ext)=>readdirSync(dir+'/'+path).filter(n=>n.endsWith(ext)).sort().map(n=>path+'/'+n)
function pack(label,names,gzip=false){
 const items=[],blocks=[]
 for(const name of names){
  const block=readFileSync(dir+'/'+name)
  items.push([name,block.length])
  blocks.push(block)
 }
 const index=Buffer.from(JSON.stringify(items))
 const header=Buffer.alloc(8)
 header.write('RAIN')
 header.writeUInt32LE(index.length,4)
 const payload=Buffer.concat([header,index,...blocks])
 const out=gzip?gzipSync(payload,{level:8}):payload
 writeFileSync(dir+'/start/'+label+'.bin',out)
 console.log('start/'+label+'.bin',names.length,'files',Math.ceil(out.length/1024),'KiB')
}
mkdirSync(dir+'/start',{recursive:true})
pack('initial',files('initial','.webp'))
pack('surfaces',files('mobile','.webp'))
pack('traffic',[...files('models/traffic','.glb'),...files('models/city','.glb'),'models/cars.json'])
pack('map',['road','terrain','building-index','buildings','landmarks','horizon'].map(k=>'data/'+k+'.json'),true)

