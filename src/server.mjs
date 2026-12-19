import http from 'node:http';
import {readFile,writeFile,mkdir,rename,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import os from 'node:os';
import {randomBytes} from 'node:crypto';
import {metadata,tasks,purchases,source,skillSets,statFields} from './guide.mjs';
import {followLog} from './log.mjs';
import {parsePob} from './pob.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
export async function startServer({port=Number(process.env.PORT||4317),host=process.env.HOST||'0.0.0.0',dataDir=path.join(root,'data')}={}){
 await mkdir(dataDir,{recursive:true});
 const statePath=path.join(dataDir,'state.json');
 let state={character:'',level:1,act:1,done:{},unlocks:{},tracking:false,zone:'',logPath:'',revision:0,pob:null,stats:{},statSource:'Manual'};
 try{const loaded=JSON.parse(await readFile(statePath,'utf8'));state={...state,...loaded,stats:{...state.stats,...(loaded.stats||{})}};}catch(e){if(e.code!=='ENOENT')throw e;}
 const tokenPath=path.join(dataDir,'access-token.txt');
 let token='';try{token=(await readFile(tokenPath,'utf8')).trim();}catch(e){if(e.code!=='ENOENT')throw e;}
 if(!/^[a-f0-9]{48}$/.test(token)){token=randomBytes(24).toString('hex');await writeFile(tokenPath,token,{encoding:'utf8'});}
 let logStatus='manual',persist=Promise.resolve();
 function save(){state.revision++;const snapshot=JSON.stringify(state,null,2); persist=persist.then(async()=>{await writeFile(statePath+'.tmp',snapshot);await rename(statePath+'.tmp',statePath);});return persist;}
 const stopLog=followLog(()=>state,event=>{Object.assign(state,event);save().catch(console.error);},s=>logStatus=s);
 const send=(res,status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
 const server=http.createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost');
   if(url.pathname==='/api/mode')return send(res,200,{mode:'local'});
   if(url.pathname.startsWith('/api/')){
    if(req.headers['x-companion-token']!==token)return send(res,401,{error:'Abra o link de acesso exibido no computador.'});
    if(req.method==='GET'&&url.pathname==='/api/state')return send(res,200,{state,logStatus,metadata,tasks,purchases,skillSets,statFields,source});
    if(req.method==='GET'&&url.pathname==='/api/network'){
     const ips=Object.values(os.networkInterfaces()).flat().filter(i=>i.family==='IPv4'&&!i.internal).map(i=>`http://${i.address}:${server.address().port}/#${token}`);
     return send(res,200,{urls:ips});
    }
    if(req.method==='POST'){
     let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>1024*1024)return send(res,413,{error:'Máximo 1 MB.'});}
     const body=JSON.parse(raw||'{}');
     if(url.pathname==='/api/state'){
      // Validate into a detached draft: rejected requests must not change live state.
      const draft=structuredClone(state);
      if(body.level!==undefined&&(!Number.isInteger(body.level)||body.level<1||body.level>100))throw Error('Nível deve estar entre 1 e 100.');
      if(body.act!==undefined&&(!Number.isInteger(body.act)||body.act<1||body.act>6))throw Error('Ato deve estar entre 1 e 6.');
      if(body.character!==undefined){if(typeof body.character!=='string'||body.character.length>100)throw Error('Nome inválido.');draft.character=body.character;}
      for(const key of ['level','act'])if(body[key]!==undefined)draft[key]=body[key];
      if(body.stats!==undefined){if(!body.stats||typeof body.stats!=='object'||Array.isArray(body.stats))throw Error('Estatisticas invalidas.');for(const f of statFields){if(body.stats[f.id]===undefined)continue;const n=Number(body.stats[f.id]);if(!Number.isFinite(n)||n<0||n>100000)throw Error('Valor de estatistica invalido.');draft.stats[f.id]=Math.round(n);}}
      if(body.statSource!==undefined){if(typeof body.statSource!=='string'||body.statSource.length>100)throw Error('Origem invalida.');draft.statSource=body.statSource;}
      if(body.task){const task=tasks.find(t=>t.id===body.task);if(!task||typeof body.done!=='boolean')throw Error('Etapa inválida.');if(body.done&&(task.requires||[]).some(k=>!draft.unlocks[k]))throw Error('Confirme os desbloqueios primeiro.');draft.done[task.id]=body.done;if(task.unlock)draft.unlocks[task.unlock]=body.done;}
      if(typeof body.tracking==='boolean')draft.tracking=body.tracking;
      if(body.logPath!==undefined){
       if(!isLocal(req))return send(res,403,{error:'Configure o arquivo no computador.'});
       if(typeof body.logPath!=='string'||path.basename(body.logPath).toLowerCase()!=='client.txt')throw Error('Selecione um arquivo Client.txt.');
       if(!(await stat(body.logPath)).isFile())throw Error('Arquivo não encontrado.');draft.logPath=body.logPath;
      }
      state=draft;
     }else if(url.pathname==='/api/pob'){if(typeof body.code!=='string')throw Error('Código ausente.');state.pob=parsePob(body.code);}
     else return send(res,404,{error:'Rota não encontrada.'});
     await save();return send(res,200,{ok:true});
    }
    return send(res,405,{error:'Método inválido.'});
   }
   const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css','/readability.css':'readability.css'};
   if(req.method!=='GET'||!files[url.pathname]){res.writeHead(404);return res.end();}
   res.writeHead(200,{'Content-Type':url.pathname.endsWith('.js')?'text/javascript; charset=utf-8':url.pathname.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'",'Cache-Control':'no-store'});
   res.end(await readFile(path.join(root,'public',files[url.pathname])));
  }catch(e){send(res,400,{error:e.message||'Não foi possível salvar.'});}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,host,resolve);});
 const url=`http://127.0.0.1:${server.address().port}/#${token}`;
 return {server,url,close:async()=>{stopLog();await persist;await new Promise(r=>server.close(r));}};
}
function isLocal(req){return ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress);}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const instance=await startServer();console.log(`\nGuia de campanha: ${instance.url}\nNo celular: Configurar → Acesso no celular.\nCtrl+C encerra o servidor.`);
}
