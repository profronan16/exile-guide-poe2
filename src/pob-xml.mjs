import {XMLParser,XMLValidator} from 'fast-xml-parser';
const arr=v=>v===undefined?[]:Array.isArray(v)?v:[v];
export function parsePobXml(xml){
 if(/<!DOCTYPE|<!ENTITY/i.test(xml)||XMLValidator.validate(xml)!==true)throw Error('XML inválido.');
 const doc=new XMLParser({ignoreAttributes:false,attributeNamePrefix:'',processEntities:false}).parse(xml);
 const root=doc.PathOfBuilding2||doc.PathOfBuilding;
 if(!root||typeof root!=='object')throw Error('Arquivo não reconhecido como Path of Building.');
 const build=root.Build||{};
 const trees=arr(root.Tree?.Spec).map((s,i)=>({title:String(s.title||`Árvore ${i+1}`),version:String(s.treeVersion||''),nodes:String(s.nodes||'').split(',').filter(Boolean)}));
 const skills=arr(root.Skills?.SkillSet).flatMap(s=>arr(s.Skill).map(k=>({set:String(s.title||'Principal'),label:String(k.label||''),gems:arr(k.Gem).map(g=>String(g.nameSpec||g.skillId||'Gema sem nome'))})));
 return {className:String(build.className||''),level:Number(build.level)||null,trees,skills,importedAt:new Date().toISOString(),notice:'Snapshots importados. IDs de nós não definem a ordem de alocação; não há cálculo de DPS nem tradução automática.'};
}
