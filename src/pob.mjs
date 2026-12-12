import {inflateSync} from 'node:zlib';
import {parsePobXml} from './pob-xml.mjs';
export function parsePob(input){
 let xml=input.trim();
 if(!xml.startsWith('<')){if(!/^[\w+/=\s-]+$/.test(xml))throw Error('Cole o código exportado ou XML, não um link.'); xml=inflateSync(Buffer.from(xml,'base64url'),{maxOutputLength:4*1024*1024}).toString('utf8');}
 return parsePobXml(xml);
}
