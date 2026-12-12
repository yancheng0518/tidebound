import {build} from 'esbuild'
import fs from 'node:fs'
const test=process.argv.includes('--preview')
const out=await build({entryPoints:[test?'tests/preview.js':'src/main.js'],bundle:true,minify:true,format:'iife',platform:'browser',target:'chrome111',write:false,loader:{'.jpg':'dataurl','.hdr':'dataurl','.png':'dataurl'},legalComments:'none'})
const html=test?'<style>body{margin:0}canvas{width:100%;height:100%}</style><canvas></canvas>':fs.readFileSync('src/index.html','utf8').replace('COVER_PNG',()=>fs.readFileSync('assets/cover.png').toString('base64'))
const file=test?'tests/preview.html':'潮汐岛.html'
const license=fs.readFileSync('node_modules/three/LICENSE','utf8')
fs.writeFileSync(file,'<!doctype html><html lang="zh-CN"><meta charset=utf-8>'+html+'<script>'+out.outputFiles[0].text.replaceAll('</script','<\\/script')+'</script><!-- Three.js\n'+license+'\nTextures and environment · Poly Haven CC0 · https://polyhaven.com/license --></body></html>')
console.log(file,fs.statSync(file).size)

