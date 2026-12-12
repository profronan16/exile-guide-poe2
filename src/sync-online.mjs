import {createInterface} from 'node:readline/promises';
import {stdin,stdout} from 'node:process';
import {readFile,writeFile,mkdir,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {followLog} from './log.mjs';
const approvedOrigin='https://exile-guide-ronan.humaneparsley8.chatgpt.site';
const configFile=new URL('../data/online-sync.json',import.meta.url);
await mkdir(new URL('../data/',import.meta.url),{recursive:true});
let config;
try{config=JSON.parse(await readFile(configFile,'utf8'));}catch{}
const rl=createInterface({input:stdin,output:stdout});
if(!config||process.argv.includes('--configurar')){
 const value=await rl.question('Cole o link online COMPLETO com a chave: ');
 const url=new URL(value.trim());if(url.origin!==approvedOrigin||!url.hash)throw Error('Use o link do Exile Guide publicado, incluindo # e a chave.');
 const defaultLog='C:\\Program Files (x86)\\Steam\\steamapps\\common\\Path of Exile 2\\logs\\Client.txt';
 const logPath=(await rl.question('Caminho de Client.txt (Enter para Steam padrão): ')).trim()||defaultLog;
 if(!(await stat(logPath)).isFile())throw Error('Log não encontrado.');
 config={origin:url.origin,token:url.hash.slice(1),logPath};await writeFile(configFile,JSON.stringify(config,null,2));
}
rl.close();
if(config.origin!==approvedOrigin)throw Error('Destino de sincronização inválido.');
async function api(route,body){const response=await fetch(config.origin+'/api/'+route,{method:body?'POST':'GET',headers:{'x-companion-token':config.token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error((await response.json()).error||'Falha de conexão.');return response.json();}
let character='',lastStatus='',queue=Promise.resolve(),pending={};
const status=message=>{if(lastStatus!==message){console.log(message);lastStatus=message;}};
async function heartbeat(){try{const result=await api('state');character=result.state.character;if(!character){status('Defina o nome do personagem em Configurar no painel online.');return;}await api('log',{character,...pending});pending={};status('Conectado. Aguardando novos níveis e áreas de '+character+'.');}catch(e){status('Sem sincronização: '+e.message);}}
await heartbeat();
followLog(()=>({tracking:true,logPath:config.logPath,character}),event=>{
 const patch={};if(event.level)patch.level=event.level;if(event.zone)patch.zone=event.zone;
 pending={...pending,...patch};queue=queue.then(async()=>{if(character)await heartbeat();}).catch(e=>status(e.message));
},s=>{if(s==='arquivo indisponível')status('Arquivo de log indisponível. Confira o caminho.');});
setInterval(()=>{queue=queue.then(heartbeat);},15000);
console.log('Leitura somente de novos eventos. Ctrl+C encerra. O painel online permanece disponível.');
