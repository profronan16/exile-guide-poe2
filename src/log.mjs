import {open,stat} from 'node:fs/promises';
import {StringDecoder} from 'node:string_decoder';
export function parseLine(line, character) {
 const level = line.match(/(?:\] )([^\[\]]+?) \([^)]*\) is now level (\d+)/i) || line.match(/\] ([^\[\]]+?) (?:is now level|agora est[áa] no n[íi]vel|atingiu o n[íi]vel) (\d+)/i);
 if(level && character && level[1].trim().toLocaleLowerCase()===character.trim().toLocaleLowerCase()) return {level:Math.min(100,Number(level[2])),lastEvent:'Nível confirmado no log'};
 const zone=line.match(/\[SCENE\] Set Source \[([^\]]+)\]/);
 if(zone && zone[1]!=='(null)') return {zone:zone[1],lastEvent:'Área lida do log (não confirma ato ou missão)'};
 return null;
}
export function followLog(getConfig, onEvent, onStatus) {
 let position=null, current='', carry='', decoder=new StringDecoder('utf8'), busy=false;
 const timer=setInterval(async()=>{
  if(busy)return; busy=true;
  try {
   const {logPath,character,tracking}=getConfig();
   if(!tracking||!logPath){position=null;current='';onStatus('manual');return;}
   const info=await stat(logPath);
   if(current!==logPath||position===null){current=logPath;position=info.size;carry='';decoder=new StringDecoder('utf8');onStatus('aguardando novos eventos');return;}
   if(info.size<position){position=0;carry='';decoder=new StringDecoder('utf8');}
   if(info.size>position){
    const file=await open(logPath,'r');
    try { const buffer=Buffer.alloc(Math.min(info.size-position,256*1024));const {bytesRead}=await file.read(buffer,0,buffer.length,position);position+=bytesRead;
     const lines=(carry+decoder.write(buffer.subarray(0,bytesRead))).split(/\r?\n/);carry=lines.pop();
     for(const line of lines){const event=parseLine(line,character);if(event)onEvent(event);}
    }finally{await file.close();}
   }
   onStatus(character?'conectado':'informe o nome do personagem');
  } catch {onStatus('arquivo indisponível');} finally{busy=false;}
 },1000);
 return ()=>clearInterval(timer);
}
