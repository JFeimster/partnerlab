import {toolIds,type ToolData,type ToolId,type DecisionInput} from '../../core/contracts/v1';
import {validateData} from '../../core/validators/contracts';
import {initial} from '../../components/tools/workbench-data';
import {assessIdea} from '../../tools/plugin-idea-validator/engine';
import {buildPackage} from '../../tools/interactive-plugin-builder/engine';
import {validateSkill} from '../../tools/skill-md-generator/engine';
import {builderSkill} from '../../tools/plugin-architecture-advisor/engine';
export const PROJECT_VERSION='1.0.0' as const;
export const STAGES=['discover','design','build','validate','distribute'] as const;
export type Stage=typeof STAGES[number];
export const STAGE_TOOLS:Record<Stage,ToolId[]>={discover:['plugin-idea-validator','plugin-roi-calculator'],design:['plugin-architecture-advisor'],build:['interactive-plugin-builder','skill-md-generator'],validate:['plugin-testing-lab','plugin-readiness-assessment'],distribute:[]};
export type Project={schemaVersion:typeof PROJECT_VERSION;kind:'partnerlab-project';collection:'pluginlab';id:string;name:string;updatedAt:string;stage:Stage;reviewed:Stage[];data:ToolData};
export const MAX_PROJECT_BYTES=1000000;
const bytes=(s:string)=>new TextEncoder().encode(s).length;
const obj=(x:unknown):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x);
const exact=(x:Record<string,unknown>,keys:readonly string[])=>Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
export function createProject(id:string,name='Untitled plugin'):Project{
 const data=structuredClone(initial);
 Object.assign(data['plugin-idea-validator'],{purpose:'',audience:'',inputs:'',outputs:'',minutes:0});
 Object.assign(data['plugin-architecture-advisor'],{permissions:''});
 const b=data['interactive-plugin-builder']; for(const k of ['name','audience','objectives','inputs','outputs','instructions','references','permissions','guardrails','tests'] as const)b[k]='';b.integration=structuredClone(data['plugin-architecture-advisor']);
 const s=data['skill-md-generator'];for(const k of Object.keys(s) as (keyof typeof s)[])s[k]='';
 Object.assign(data['plugin-roi-calculator'],{monthlyRuns:0,manualMinutes:0,automatedMinutes:0,hourlyValue:0,buildCost:0,monthlyCost:0,adoption:100});
 return {schemaVersion:PROJECT_VERSION,kind:'partnerlab-project',collection:'pluginlab',id,name,updatedAt:new Date().toISOString(),stage:'discover',reviewed:[],data};
}
export function parseProject(text:string):Project{
 if(bytes(text)>MAX_PROJECT_BYTES)throw new Error('Project exceeds the 1 MB limit.');
 let v:unknown;try{v=JSON.parse(text)}catch{throw new Error('Malformed project JSON.');}
 if(!obj(v)||!exact(v,['schemaVersion','kind','collection','id','name','updatedAt','stage','reviewed','data'])||v.schemaVersion!==PROJECT_VERSION||v.kind!=='partnerlab-project'||v.collection!=='pluginlab')throw new Error('Unsupported project version, collection or structure.');
 if(typeof v.id!=='string'||!/^[-a-zA-Z0-9]{1,80}$/.test(v.id)||typeof v.name!=='string'||!v.name.trim()||v.name.length>120||/[\x00-\x1f]/.test(v.name)||typeof v.updatedAt!=='string'||!Number.isFinite(Date.parse(v.updatedAt))||!STAGES.includes(v.stage as Stage)||!Array.isArray(v.reviewed)||v.reviewed.length>STAGES.length||v.reviewed.some((s,i)=>s!==STAGES[i]))throw new Error('Invalid project identity or stage metadata.');
 if(!obj(v.data)||!exact(v.data,toolIds))throw new Error('Invalid project tool records.');
 for(const id of toolIds){const r=validateData(id,v.data[id],true);if(!r.valid)throw new Error(id+': '+r.errors.join(' '));}
 // Imported completion flags are never trusted as release evidence.
 const p=v as unknown as Project;const reviewed=p.reviewed.filter((s,i)=>i===0||p.reviewed[i-1]===STAGES[i-1]);
 const firstBad=reviewed.findIndex(s=>stageIssues(p,s).length>0);
 return {...p,reviewed:firstBad<0?reviewed:reviewed.slice(0,firstBad)};
}
export function encodeProject(p:Project){const text=JSON.stringify(p,null,2);parseProject(text);return text;}
export function changeTool(p:Project,id:ToolId,value:ToolData[ToolId]):Project{
 const at=STAGES.findIndex(s=>STAGE_TOOLS[s].includes(id));
 return {...p,updatedAt:new Date().toISOString(),data:{...p.data,[id]:value},reviewed:p.reviewed.filter(s=>STAGES.indexOf(s)<at)};
}
export function stageIssues(p:Project,stage:Stage):string[]{
 const issues:string[]=[];
 for(const id of STAGE_TOOLS[stage]){const r=validateData(id,p.data[id]);if(!r.valid)issues.push(...r.errors);}
 if(issues.length)return issues;
 if(stage==='discover'){const i=p.data['plugin-idea-validator'];if(!i.purpose.trim()||!i.audience.trim()||!i.inputs.trim()||!i.outputs.trim())issues.push('Define purpose, audience, inputs and outputs.');}
 if(stage==='design'){const d=p.data['plugin-architecture-advisor'];if((d.externalActions||d.externalData)&&!d.permissions.trim())issues.push('Document external permissions.');}
 if(stage==='build'){try{buildPackage(p.data['interactive-plugin-builder']);}catch(e){issues.push(String(e));}const skill=validateSkill(p.data['skill-md-generator']);if(!skill.valid)issues.push(...skill.errors);if((Object.keys(p.data['plugin-architecture-advisor']) as (keyof DecisionInput)[]).some(k=>p.data['interactive-plugin-builder'].integration[k]!==p.data['plugin-architecture-advisor'][k]))issues.push('Apply the reviewed architecture to the builder.');}
 if(stage==='validate'){const cases=p.data['plugin-testing-lab'].cases;if(cases.some(c=>c.status!=='pass'))issues.push('Record passing manual results for all current test cases.');if(Object.values(p.data['plugin-readiness-assessment']).some(v=>!v))issues.push('Review all readiness checklist items.');}
 if(stage==='distribute'){for(const s of STAGES.slice(0,4))if(!p.reviewed.includes(s))issues.push('Review '+s+' before distribution.');}
 return issues;
}
export function reviewStage(p:Project,stage:Stage):Project{
 const i=STAGES.indexOf(stage);if(p.reviewed.length<i)throw new Error('Review earlier stages first.');const issues=stageIssues(p,stage);if(issues.length)throw new Error(issues.join(' '));
 return {...p,reviewed:STAGES.slice(0,Math.max(i+1,p.reviewed.length)),updatedAt:new Date().toISOString()};
}
export function applyDiscovery(p:Project){const i=p.data['plugin-idea-validator'];return changeTool(p,'interactive-plugin-builder',{...p.data['interactive-plugin-builder'],audience:i.audience,objectives:i.purpose,inputs:i.inputs,outputs:i.outputs});}
export function applyArchitecture(p:Project){const d=p.data['plugin-architecture-advisor'];return changeTool(p,'interactive-plugin-builder',{...p.data['interactive-plugin-builder'],integration:structuredClone(d),permissions:d.permissions});}
export function applyBuilderSkill(p:Project){return changeTool(p,'skill-md-generator',builderSkill(p.data['interactive-plugin-builder']));}
export function ideaReport(p:Project){const r=assessIdea(p.data['plugin-idea-validator']);return '# Idea assessment\n\n'+r.scope+'\n\nScore: '+r.score+'/100\n\n'+r.factors.map(f=>'- '+f.label+': '+f.points+' points').join('\n')+'\n\n'+r.blockers.join('\n');}
