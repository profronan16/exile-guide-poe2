import {metadata,tasks,purchases,skillSets,statFields,source} from '../src/guide.mjs';
import {initialState,patchCloudState} from '../src/cloud-state.mjs';
import {parsePobXml} from '../src/pob-xml.mjs';
import assets from './assets.generated.mjs';
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'"};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...headers,'Content-Type':'application/json; charset=utf-8'}});
export async function authorized(actual,secret){if(!secret||!actual)return false;const digest=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));const a=await digest(actual),b=await digest(secret);let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0;}
async function load(env){
 await env.DB.prepare('INSERT OR IGNORE INTO companion_state (id, revision, payload) VALUES (?, ?, ?)').bind('main',0,JSON.stringify(initialState())).run();
 const row=await env.DB.prepare('SELECT revision, payload FROM companion_state WHERE id = ?').bind('main').first();
 return {...JSON.parse(row.payload),revision:row.revision};
}
async function save(env,old,next){
 const result=await env.DB.prepare('UPDATE companion_state SET payload = ?, revision = ? WHERE id = ? AND revision = ?').bind(JSON.stringify(next),next.revision,'main',old.revision).run();
 return result.meta.changes===1;
}
async function parseCode(code){
 if(typeof code!=='string')throw Error('Cole um código ou XML do PoB.');
 let xml=code.trim();
 if(!xml.startsWith('<')){
  if(!/^[\w+/=\s-]+$/.test(xml))throw Error('Cole o código exportado; links ainda não são aceitos.');
  const buffer=Uint8Array.from(atob(xml.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  const reader=new Blob([buffer]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();let length=0,parts=[];
  try{while(true){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>4*1024*1024)throw Error('PoB excede 4 MB descompactado.');parts.push(value);}}finally{await reader.cancel();}
  xml=await new Blob(parts).text();
 }
 return parsePobXml(xml);
}
export default {async fetch(request,env){
 try{
  const url=new URL(request.url);
  if(url.pathname==='/api/mode')return json({mode:'cloud'});
  if(url.pathname.startsWith('/api/')){
   if(!await authorized(request.headers.get('x-companion-token'),env.APP_ACCESS_KEY))return json({error:'Use o link com a chave de acesso para abrir seu acompanhamento.'},401);
   if(url.pathname==='/api/network'&&request.method==='GET')return json({urls:[],mode:'cloud'});
   const state=await load(env);
   if(url.pathname==='/api/state'&&request.method==='GET')return json({state,mode:'cloud',logStatus:state.lastSync?'última sincronização: '+state.lastSync:'leitor do PC não conectado',metadata,tasks,purchases,source});
   if(request.method!=='POST')return json({error:'Rota não encontrada.'},404);
   if(!['/api/state','/api/log','/api/pob'].includes(url.pathname))return json({error:'Rota não encontrada.'},404);
   const origin=request.headers.get('Origin');if(origin&&origin!==url.origin)return json({error:'Origem inválida.'},403);
   const reader=request.body?.getReader();let size=0,parts=[];
   if(reader){try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1024*1024)return json({error:'Máximo 1 MB.'},413);parts.push(value);}}finally{await reader.cancel();}}
   const body=JSON.parse(await new Blob(parts).text()||'{}');
   if(url.pathname!=='/api/log'&&body.revision!==state.revision)return json({error:'O progresso mudou em outro dispositivo. A tela foi atualizada; tente novamente.'},409);
   let next;
   if(url.pathname==='/api/state')next=patchCloudState(state,body);
   if(url.pathname==='/api/pob')next={...state,pob:await parseCode(body.code),revision:state.revision+1};
   if(url.pathname==='/api/log'){
    if(!state.character||typeof body.character!=='string'||body.character.toLowerCase()!==state.character.toLowerCase())return json({error:'Personagem do leitor diferente do painel.'},409);
    next={...state,revision:state.revision+1,lastSync:new Date().toISOString()};
    if(body.level!==undefined){if(!Number.isInteger(body.level)||body.level<1||body.level>100)throw Error('Nível inválido.');next.level=body.level;}
    if(body.zone!==undefined){if(typeof body.zone!=='string'||body.zone.length>200)throw Error('Área inválida.');next.zone=body.zone;}
   }
   if(!await save(env,state,next))return json({error:'Outro dispositivo atualizou o progresso. Tente novamente.'},409);
   return json({ok:true});
  }
  if(request.method!=='GET')return new Response('Método inválido',{status:405,headers});
  const asset=assets[url.pathname];if(!asset)return new Response('Não encontrado',{status:404,headers});
  return new Response(asset.content,{headers:{...headers,'Content-Type':asset.type}});
 }catch(error){return json({error:error.message||'Não foi possível completar a operação.'},400);}
}};
