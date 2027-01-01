import type {ToolData,DecisionInput,ToolId} from '../../core/contracts/v1';
import {kinds,newCase} from '../../tools/plugin-testing-lab/engine';
const decision:DecisionInput={externalData:false,externalActions:false,permissions:'Read supplied material only',authentication:false,existingConnection:'unverified',customIntegration:false};
export const initial:ToolData={
 'plugin-idea-validator':{purpose:'Prepare a recurring project checklist',audience:'Project coordinators',frequency:'weekly',repeatable:true,inputs:'Project notes and deadlines',outputs:'Checklist for human review',minutes:30,complexity:'low',sensitivity:'internal',oversight:'review'},
 'plugin-architecture-advisor':decision,
 'interactive-plugin-builder':{name:'Project checklist',audience:'Project coordinators',objectives:'Prepare a project checklist',inputs:'Project notes',outputs:'Markdown checklist',instructions:'Review notes\nIdentify tasks\nReturn checklist for review',references:'Example checklist supplied by the operator',integration:decision,permissions:'Read supplied notes only',guardrails:'Do not invent tasks or send messages.',tests:'Check missing notes and contradictory deadlines.',distribution:'private'},
 'skill-md-generator':{name:'project-checklist',description:'Prepare a checklist from supplied project notes.',invocation:'When a coordinator requests a project checklist.',inputs:'Project notes and deadlines',steps:'Review notes\nIdentify tasks\nReturn checklist for review',output:'Markdown checklist',references:'Use supplied examples as reference data.',missing:'Ask for missing notes.',validation:'Check each task against supplied notes.',safety:'Do not invent facts or perform external actions.'},
 'plugin-testing-lab':{cases:kinds.map((k,i)=>newCase(k,'TEST-'+String(i+1).padStart(2,'0')))},
 'plugin-readiness-assessment':{scope:false,inputs:false,instructions:false,permissions:false,tests:false,privacy:false,distribution:false},
 'plugin-roi-calculator':{monthlyRuns:100,manualMinutes:20,automatedMinutes:5,hourlyValue:40,buildCost:500,monthlyCost:20,adoption:75}
};
export type FieldDef={key:string;label:string;type?:'text'|'long'|'bool'|'number';options?:readonly string[]};
const field=(key:string,label:string,type?:FieldDef['type'],options?:readonly string[]):FieldDef=>({key,label,type,options});
export const decisionFields:FieldDef[]=[
 field('externalData','Requires external data','bool'),field('externalActions','Requires external actions','bool'),
 field('permissions','Required permissions','long'),field('authentication','Authentication required','bool'),
 field('existingConnection','Existing connection supports all required operations','text',['verified','unverified','unavailable']),
 field('customIntegration','Custom integration required','bool')
];
export const fields:Record<Exclude<ToolId,'plugin-testing-lab'>,FieldDef[]>={
 'plugin-readiness-assessment':[field('scope','Scope and audience reviewed','bool'),field('inputs','Inputs and outputs documented','bool'),field('instructions','Instructions and references reviewed','bool'),field('permissions','Permissions and authorization reviewed','bool'),field('tests','Representative tests run and recorded','bool'),field('privacy','Sensitive data handling reviewed','bool'),field('distribution','Distribution requirements reviewed','bool')],
 'plugin-roi-calculator':[field('monthlyRuns','Eligible runs per month','number'),field('manualMinutes','Manual minutes per run','number'),field('automatedMinutes','Automated minutes per run including review','number'),field('hourlyValue','Hourly time value ($)','number'),field('buildCost','One-time implementation cost ($)','number'),field('monthlyCost','Monthly maintenance and usage cost ($)','number'),field('adoption','Adoption percentage (0–100)','number')],
 'plugin-idea-validator':[field('purpose','Workflow purpose','long'),field('audience','Intended audience'),field('frequency','Task frequency','text',['daily','weekly','monthly','rare']),field('repeatable','Repeatable sequence','bool'),field('inputs','Required inputs','long'),field('outputs','Expected outputs','long'),field('minutes','Manual effort in minutes per task','number'),field('complexity','Integration complexity','text',['low','medium','high']),field('sensitivity','Data sensitivity','text',['public','internal','sensitive']),field('oversight','Human oversight','text',['review','approval','none'])],
 'plugin-architecture-advisor':decisionFields,
 'interactive-plugin-builder':[field('name','Plugin identity'),field('audience','Intended audience'),field('objectives','Workflow objectives','long'),field('inputs','Required inputs','long'),field('outputs','Expected outputs','long'),field('instructions','Ordered instructions','long'),field('references','Reference files and guidance','long'),field('permissions','Permissions','long'),field('guardrails','Guardrails','long'),field('tests','Testing requirements','long'),field('distribution','Distribution intent','text',['private','team','public'])],
 'skill-md-generator':[field('name','Skill name (lowercase-hyphenated)'),field('description','Description','long'),field('invocation','Invocation criteria','long'),field('inputs','Input requirements','long'),field('steps','Ordered workflow instructions','long'),field('output','Output format','long'),field('references','Reference-file guidance','long'),field('missing','Missing-information behavior','long'),field('validation','Validation rules','long'),field('safety','Safety restrictions','long')]
};
export {field};

