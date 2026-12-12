import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
import {build} from 'esbuild';
const assets={};
for(const [url,file,type] of [['/','index.html','text/html; charset=utf-8'],['/app.js','app.js','text/javascript; charset=utf-8'],['/style.css','style.css','text/css; charset=utf-8'],['/readability.css','readability.css','text/css; charset=utf-8']])assets[url]={content:await readFile(new URL('../public/'+file,import.meta.url),'utf8'),type};
await writeFile(new URL('../worker/assets.generated.mjs',import.meta.url),'export default '+JSON.stringify(assets)+';\n');
await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
await build({entryPoints:['worker/index.mjs'],outfile:'dist/server/index.js',format:'esm',bundle:true,platform:'browser',target:'es2022',minify:true});
await copyFile('.openai/hosting.json','dist/.openai/hosting.json');
console.log('Worker e interface compilados.');
