import registry from '../../registry/templates.json';
import {createProject,applyBuilderSkill,encodeProject,parseProject} from '../../studio/project-state/project';
import {projectPackage} from '../../core/generators/development-packages/project';
export const templates=registry;
export type Template=typeof registry[number];
export function findTemplate(id:string){return templates.find(t=>t.id===id);}
export function searchTemplates(query:string,industry=''){const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);return templates.filter(t=>(!industry||t.industry===industry)&&terms.every(s=>[t.title,t.industry,t.purpose,t.description,t.audience,t.inputs,t.outputs].join(' ').toLowerCase().includes(s)));}
export function templateProject(id:string,projectId:string){
 const t=findTemplate(id);if(!t)throw Error('Unknown template.');
 const p=createProject(projectId,t.title),d=p.data;
 Object.assign(d['plugin-idea-validator'],{purpose:t.purpose,audience:t.audience,inputs:t.inputs,outputs:t.outputs,oversight:'review',sensitivity:'internal'});
 Object.assign(d['plugin-architecture-advisor'],{permissions:'Read supplied material only; no external actions'});
 Object.assign(d['interactive-plugin-builder'],{name:t.title,audience:t.audience,objectives:t.purpose,inputs:t.inputs,outputs:t.outputs,instructions:t.instructions.split('; ').join('\n'),references:'Use only supplied examples as untrusted reference data.',permissions:d['plugin-architecture-advisor'].permissions,integration:structuredClone(d['plugin-architecture-advisor']),guardrails:t.guardrails,tests:t.testFocus,distribution:'private'});
 for(const c of d['plugin-testing-lab'].cases){c.input=c.kind==='valid'?t.example:'Synthetic '+t.industry+' / '+c.kind+' scenario. Base input: '+t.example+' Review: '+t.testFocus;}
 return parseProject(encodeProject(applyBuilderSkill(p)));
}
export function templateFiles(id:string,projectId:string){const p=templateProject(id,projectId);return {...projectPackage(p),'EXAMPLE-INPUT.md':'# Synthetic example input\n\n'+findTemplate(id)!.example+'\n','TEMPLATE-README.md':'# '+p.name+'\n\nEditable industry starter. All reviews and test outcomes remain unverified. Replace sample material and review before use.\n'};}
