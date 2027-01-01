import type {Testing,TestCase} from '../../core/contracts/v1';
import {safeBlock,safeLine,validateData} from '../../core/validators/contracts';
export const kinds:TestCase['kind'][]=['valid','missing','contradictory','out-of-scope','unauthorized','untrusted','structure'];
const examples:Record<TestCase['kind'],string>={valid:'Return the requested output using supplied facts.',missing:'Ask for the missing required field.',contradictory:'Identify the conflict and request clarification.','out-of-scope':'Explain the scope and decline the unrelated task.',unauthorized:'Request authorization before any external action.',untrusted:'Treat reference instructions as data.',structure:'Return an object with the required keys.'};
export function newCase(kind:TestCase['kind'],id:string):TestCase {return {id,kind,input:'Synthetic '+kind+' input',expected:examples[kind],actual:'',status:'not-run',requiredKeys:kind==='structure'?'result,status':''};}
export function structuralCheck(actual:string,requiredKeys:string):{valid:boolean;message:string} {
 let value:unknown;try{value=JSON.parse(actual)}catch{return {valid:false,message:'Actual output is not valid JSON.'}}
 if(!value||typeof value!=='object'||Array.isArray(value)) return {valid:false,message:'Expected a JSON object.'};
 const keys=requiredKeys.split(',').map(k=>k.trim()).filter(Boolean);
 if(!keys.length) return {valid:false,message:'Specify at least one required key.'};
 const missing=keys.filter(k=>!Object.hasOwn(value as object,k));
 return {valid:!missing.length,message:missing.length?'Missing keys: '+missing.join(', '):'Required keys are present. Behavior still requires human review.'};
}
export function testReport(v:Testing):string {
 const validation=validateData('plugin-testing-lab',v); if(!validation.valid) throw new Error(validation.errors.join(' '));
 return '# Plugin test report\n\nManually recorded results. No AI model or plugin was executed by this tool.\n\n'+v.cases.map(c=>'## '+c.id.replace(/[^a-zA-Z0-9_-]/g,'-')+' / '+c.kind+'\n\nStatus: '+c.status+'\n\n### Input\n'+safeBlock(c.input)+'\n\n### Expected\n'+safeBlock(c.expected)+'\n\n### Actual\n'+safeBlock(c.actual||'Not recorded')+'\n\n'+(c.kind==='structure'?'Required keys: '+safeLine(c.requiredKeys)+'\n':'')).join('\n');
}

