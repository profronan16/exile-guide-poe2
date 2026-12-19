import {tasks,statFields} from './guide.mjs';
export const initialState=()=>({character:'',level:1,act:1,done:{},unlocks:{},zone:'',revision:0,pob:null,lastSync:null,tracking:false,stats:{},statSource:'Manual'});
export function patchCloudState(current,body){
 if(!body||typeof body!=='object'||Array.isArray(body))throw Error('Dados inválidos.');
 const draft=structuredClone(current);
 if(body.level!==undefined&&(!Number.isInteger(body.level)||body.level<1||body.level>100))throw Error('Nível deve estar entre 1 e 100.');
 if(body.act!==undefined&&(!Number.isInteger(body.act)||body.act<1||body.act>6))throw Error('Ato deve estar entre 1 e 6.');
 if(body.character!==undefined){if(typeof body.character!=='string'||body.character.length>100)throw Error('Nome inválido.');draft.character=body.character.trim();}
 for(const key of ['level','act'])if(body[key]!==undefined)draft[key]=body[key];
 if(body.stats!==undefined){if(!body.stats||typeof body.stats!=='object'||Array.isArray(body.stats))throw Error('Estatisticas invalidas.');for(const f of statFields){if(body.stats[f.id]===undefined)continue;const n=Number(body.stats[f.id]);if(!Number.isFinite(n)||n<0||n>100000)throw Error('Valor de estatistica invalido.');draft.stats[f.id]=Math.round(n);}}
 if(body.statSource!==undefined){if(typeof body.statSource!=='string'||body.statSource.length>100)throw Error('Origem invalida.');draft.statSource=body.statSource;}
 if(body.task){const task=tasks.find(t=>t.id===body.task);if(!task||typeof body.done!=='boolean')throw Error('Etapa inválida.');if(body.done&&(task.requires||[]).some(k=>!draft.unlocks[k]))throw Error('Confirme os desbloqueios primeiro.');draft.done[task.id]=body.done;if(task.unlock)draft.unlocks[task.unlock]=body.done;}
 if(body.logPath!==undefined||body.tracking!==undefined)throw Error('O leitor do log é configurado no computador.');
 draft.revision=current.revision+1;return draft;
}
