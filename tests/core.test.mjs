import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,appendFile,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {deflateSync} from 'node:zlib';
import {parseLine,followLog} from '../src/log.mjs';
import {parsePob} from '../src/pob.mjs';
import {nextTasks} from '../src/guide.mjs';
import {startServer} from '../src/server.mjs';
test('log filtra personagem e não confunde nível de área com personagem',()=>{
 assert.equal(parseLine('[DEBUG Client 2] Generating level 65 area "Hideout"','Ronan'),null);
 assert.equal(parseLine('[INFO Client 2] Outra (Sorceress) is now level 25','Ronan'),null);
 assert.equal(parseLine('[INFO Client 2] Ronan (Sorceress) is now level 25','Ronan').level,25);
 assert.equal(parseLine('[INFO Client 2] Ronan is now level 26','Ronan').level,26);
 assert.equal(parseLine('[INFO Client 2] Ronan atingiu o nível 27','Ronan').level,27);
 assert.equal(parseLine('[INFO Client 2] Ronan is now level 26',''),null);
 assert.equal(parseLine('[SCENE] Set Source [(null)]','Ronan'),null);
});
test('transição exige confirmação da ascendência',()=>{const s={act:2,done:{},unlocks:{}};const n=nextTasks(s);assert.ok(!n.some(t=>t.id==='kelari'));});
test('PoB XML e código comprimido preservam snapshots sem inventar sequência',()=>{
 const xml='<PathOfBuilding><Build className="Sorceress" level="20"/><Tree><Spec title="Act 1" nodes="4,2,9" treeVersion="test"/></Tree><Skills><SkillSet title="Act 1"><Skill><Gem nameSpec="Contagion"/></Skill></SkillSet></Skills></PathOfBuilding>';
 for(const input of [xml,deflateSync(xml).toString('base64url')]){const result=parsePob(input);assert.equal(result.className,'Sorceress');assert.deepEqual(result.trees[0].nodes,['4','2','9']);assert.equal(result.skills[0].gems[0],'Contagion');}
 assert.throws(()=>parsePob('https://pobb.in/example'));assert.throws(()=>parsePob('<other/>'));assert.throws(()=>parsePob('<!DOCTYPE a><PathOfBuilding/>'));
});
test('API autentica, valida e mantém progresso entre sessões',async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'poe-guide-'));let instance;
 try{instance=await startServer({port:0,host:'127.0.0.1',dataDir:dir});const u=new URL(instance.url);const headers={'x-companion-token':u.hash.slice(1),'Content-Type':'application/json'};
 const route=u.origin+'/api/state';assert.equal((await fetch(route)).status,401);
 assert.equal((await fetch(route,{method:'POST',headers,body:JSON.stringify({level:101})})).status,400);
 assert.equal((await fetch(route,{method:'POST',headers,body:JSON.stringify({task:'kelari',done:true})})).status,400);
 assert.equal((await fetch(route,{method:'POST',headers,body:JSON.stringify({level:12,act:2,task:'ascend',done:true})})).status,200);
 const s=await (await fetch(route,{headers})).json();assert.equal(s.state.level,12);assert.equal(s.state.unlocks.ascended,true);
 await instance.close();instance=await startServer({port:0,host:'127.0.0.1',dataDir:dir});const v=new URL(instance.url);const persisted=await(await fetch(v.origin+'/api/state',{headers:{'x-companion-token':v.hash.slice(1)}})).json();assert.equal(persisted.state.level,12);
 }finally{await instance?.close();await rm(dir,{recursive:true,force:true});}
});
test('leitor ignora histórico e só emite linha nova completa',async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'poe-log-'));const logPath=path.join(dir,'Client.txt');const events=[];
 await writeFile(logPath,'[INFO Client 2] Ronan is now level 90\n');const stop=followLog(()=>({tracking:true,logPath,character:'Ronan'}),e=>events.push(e),()=>{});
 try{await new Promise(r=>setTimeout(r,1150));assert.equal(events.length,0);await appendFile(logPath,'[INFO Client 2] Ronan is now level ');await new Promise(r=>setTimeout(r,1100));assert.equal(events.length,0);await appendFile(logPath,'2\n');await new Promise(r=>setTimeout(r,1100));assert.equal(events[0].level,2);}finally{stop();await rm(dir,{recursive:true,force:true});}
});
