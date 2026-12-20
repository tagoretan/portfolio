// node studio/build.cjs <Faceplant checkout with dependencies installed>
const path = require('node:path')
const fs = require('node:fs')
const game = path.resolve(process.argv[2])
const deps = path.join(game,'node_modules')
const esbuild = require(path.join(deps,'esbuild'))
const rider = path.join(game,'src/rider.js')
esbuild.build({
  entryPoints:[path.join(__dirname,'models.js')],
  outfile:path.join(__dirname,'../scene.js'),
  nodePaths:[deps],bundle:true,format:'iife',minify:true,write:false,
  alias:{'faceplant-rider':rider},
  plugins:[{name:'pose-only',setup(build){
    build.onLoad({filter:/rider\.js$/},({path:file})=>{
      if(file!==rider)return
      const source=fs.readFileSync(file,'utf8')
      const end=source.indexOf('  function crash(s,event,seed)')
      if(end<0)throw Error('Check Faceplant rider API')
      return {contents:source.slice(0,end)+'return {pose,group,board,normal:normalAt(0,0,.83)};}',loader:'js'}
    })
  }}]
}).then(({outputFiles})=>{
  for (const file of outputFiles) fs.writeFileSync(file.path,file.text.replace(/[ \t]+$/gm,''))
}).catch(error=>{console.error(error);process.exitCode=1})
