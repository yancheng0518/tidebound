import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'

// All URLs are relative to the project's Pages subdirectory.
const dir = 'docs'
const result = await build({
  entryPoints: ['src/main.js'],
  platform: 'browser', format:'iife', target:'chrome111',
  bundle:true, minify:true, legalComments:'none', metafile:true,
  outdir:dir, entryNames:'game-[hash]', assetNames:'assets/[name]-[hash]',
  loader:{'.jpg':'file','.hdr':'file','.png':'file'}
})
const entry = Object.keys(result.metafile.outputs).find(k=>k.endsWith('.js'))
const script = path.relative(dir,entry).split(path.sep).join('/')
const license = fs.readFileSync('node_modules/three/LICENSE','utf8')
const html = fs.readFileSync('src/index.html','utf8').trimStart()
  .replace('data:image/png;base64,COVER_PNG','./assets/cover.png')
if(!html.includes('./assets/cover.png')) throw new Error('Title image missing')
fs.copyFileSync('assets/cover.png',dir+'/assets/cover.png')
fs.writeFileSync(dir+'/.nojekyll','')
fs.writeFileSync(dir+'/index.html',`<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='15' fill='%23092b45'/%3E%3Cpath d='M16 2L20 12L30 16L20 20L16 30L12 20L2 16L12 12Z' fill='%23ffd558'/%3E%3C/svg%3E">
<link rel="preload" as="image" href="./assets/cover.png">
<meta name="description" content="潮汐岛 TIDEBOUND 是一款原创 3D 平台冒险游戏。用键鼠在三条海岛航线上跳跃、寻宝，点亮灯塔。">
${html}
<script src="./${script}"></script>
<!-- Three.js
${license}
Environment and textures · Poly Haven CC0 · https://polyhaven.com/license
-->
</body></html>`)
console.log('Pages build ready:',dir,script)
