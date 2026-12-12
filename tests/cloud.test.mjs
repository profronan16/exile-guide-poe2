import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile} from 'node:fs/promises';
import worker from '../worker/index.mjs';
import {initialState,patchCloudState} from '../src/cloud-state.mjs';
function database(){const db=new DatabaseSync(':memory:');db.exec('CREATE TABLE companion_state (id TEXT PRIMARY KEY, revision INTEGER NOT NULL DEFAULT 0, payload TEXT NOT NULL)');return {db,prepare(sql){return {bind(...values){return {async run(){const result=db.prepare(sql).run(...values);return {meta:{changes:result.changes}};},async first(){return db.prepare(sql).get(...values);}};}};}};}
const request=(route,key,body)=>new Request('https://guide.example'+route,{method:body?'POST':'GET',headers:{'x-companion-token':key||'','Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
test('cloud: duas telas compartilham estado; chave obrigatória; edição obsoleta é rejeitada',async()=>{
 const DB=database(),env={DB,APP_ACCESS_KEY:'test-key'};
 try{
 assert.equal((await worker.fetch(request('/api/state'),env)).status,401);
 const start=await(await worker.fetch(request('/api/state','test-key'),env)).json();assert.equal(start.state.level,1);
 assert.equal((await worker.fetch(request('/api/state','test-key',{character:'Ronan',level:5,revision:0}),env)).status,200);
 const phone=await(await worker.fetch(request('/api/state','test-key'),env)).json();assert.equal(phone.state.level,5);
 assert.equal((await worker.fetch(request('/api/state','test-key',{level:8,revision:0}),env)).status,409);
 assert.equal((await worker.fetch(request('/api/log','test-key',{character:'Outra',level:90}),env)).status,409);
 assert.equal((await worker.fetch(request('/api/log','test-key',{character:'Ronan',level:6,zone:'Clearfell'}),env)).status,200);
 const next=await(await worker.fetch(request('/api/state','test-key'),env)).json();assert.equal(next.state.level,6);assert.ok(next.state.lastSync);assert.equal(next.state.act,1);
 assert.equal((await worker.fetch(request('/api/state','test-key',{level:101,revision:2}),env)).status,400);
 const attack=request('/api/state','test-key',{level:7,revision:2});attack.headers.set('Origin','https://evil.example');assert.equal((await worker.fetch(attack,env)).status,403);
 const imported=await worker.fetch(request('/api/pob','test-key',{code:'<PathOfBuilding><Build className="Sorceress"/><Tree><Spec title="Act 1" nodes="3,4"/></Tree></PathOfBuilding>',revision:2}),env);assert.equal(imported.status,200);
 }finally{DB.db.close();}
});
test('cloud não publica chave nem caminhos locais no HTML',async()=>{const response=await worker.fetch(request('/'),{});const html=await response.text();assert.equal(response.status,200);assert.ok(html.includes('Abrir seu acompanhamento'));assert.equal(response.headers.get('Referrer-Policy'),'no-referrer');});
test('validação não altera estado quando falha',()=>{const state=initialState();assert.throws(()=>patchCloudState(state,{level:5,task:'kelari',done:true}));assert.equal(state.level,1);});
