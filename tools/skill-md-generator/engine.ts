import type {Skill,Validation} from '../../core/contracts/v1';
import {safeBlock,safeLine} from '../../core/validators/contracts';
export function validateSkill(v:Skill):Validation {
 const errors:string[]=[];
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v.name)||v.name.length>64) errors.push('Name must be 1–64 lowercase letters or digits separated by hyphens.');
 if(!v.description.trim()||v.description.length>1024) errors.push('Description must contain 1–1,024 characters.');
 for(const key of ['invocation','inputs','steps','output','references','missing','validation','safety'] as const) if(!v[key].trim()) errors.push(key+' is required.');
 return {valid:!errors.length,errors};
}
export function generateSkill(v:Skill):string {
 const validation=validateSkill(v); if(!validation.valid) throw new Error(validation.errors.join(' '));
 // JSON double-quoted strings are valid YAML scalars.
 const quote=(s:string)=>JSON.stringify(s).split(String.fromCharCode(0x2028)).join('\\u2028').split(String.fromCharCode(0x2029)).join('\\u2029');
 const sections:[string,string][]=[['Invocation',v.invocation],['Inputs',v.inputs],['Workflow',v.steps],['Output format',v.output],['Reference files',v.references],['Missing information',v.missing],['Validation',v.validation],['Safety restrictions',v.safety]];
 return '---\nname: '+quote(v.name)+'\ndescription: '+quote(v.description)+'\n---\n\n# Workflow skill\n\n'+sections.map(([title,body])=>'## '+title+'\n\n'+(title==='Workflow'?body.split(/\r?\n/).filter(line=>line.trim()).map((line,i)=>(i+1)+'. '+safeLine(line.replace(/^\s*(?:\d+[.)]|[-*])\s*/,''))).join('\n'):safeBlock(body))).join('\n\n')+'\n';
}


