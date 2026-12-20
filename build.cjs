const fs=require('fs')
let js=require('esbuild').buildSync({entryPoints:['game.js'],bundle:true,minify:true,write:false}).outputFiles[0].text
fs.writeFileSync('Still Hour.html',fs.readFileSync('page.html','utf8').replace('GAME_CODE',()=>js.replace(/<\/script/gi,'<\\/script')))
