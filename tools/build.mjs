import {build} from 'esbuild'
const opts={entryPoints:['src/app.js'],bundle:true,minify:!process.argv.includes('--debug'),format:'esm',target:['chrome100','safari16','firefox115'],outfile:'docs/drive.js',legalComments:'eof',charset:'utf8',define:{'__QA__':process.argv.includes('--qa')?'true':'false'}}
await build(opts)

