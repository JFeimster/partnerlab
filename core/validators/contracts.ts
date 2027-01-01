import { CONTRACT_VERSION, toolIds, type ToolId, type ToolData, type Validation, type Document } from '../contracts/v1';
type Rule = 'text'|'bool'|'number'|readonly string[]|{object:Shape}|{array:Shape};
type Shape = Record<string,Rule>;
const decision:Shape = { externalData:'bool', externalActions:'bool', permissions:'text', authentication:'bool', existingConnection:['verified','unverified','unavailable'], customIntegration:'bool' };
const test:Shape = {id:'text',kind:['valid','missing','contradictory','out-of-scope','unauthorized','untrusted','structure'],input:'text',expected:'text',actual:'text',status:['not-run','pass','fail'],requiredKeys:'text'};
const shapes:Record<ToolId,Shape> = {
 'plugin-idea-validator':{purpose:'text',audience:'text',frequency:['daily','weekly','monthly','rare'],repeatable:'bool',inputs:'text',outputs:'text',minutes:'number',complexity:['low','medium','high'],sensitivity:['public','internal','sensitive'],oversight:['review','approval','none']},
 'plugin-architecture-advisor':decision,
 'interactive-plugin-builder':{name:'text',audience:'text',objectives:'text',inputs:'text',outputs:'text',instructions:'text',references:'text',integration:{object:decision},permissions:'text',guardrails:'text',tests:'text',distribution:['private','team','public']},
 'skill-md-generator':{name:'text',description:'text',invocation:'text',inputs:'text',steps:'text',output:'text',references:'text',missing:'text',validation:'text',safety:'text'},
 'plugin-testing-lab':{cases:{array:test}},
 'plugin-readiness-assessment':{scope:'bool',inputs:'bool',instructions:'bool',permissions:'bool',tests:'bool',privacy:'bool',distribution:'bool'},
 'plugin-roi-calculator':{monthlyRuns:'number',manualMinutes:'number',automatedMinutes:'number',hourlyValue:'number',buildCost:'number',monthlyCost:'number',adoption:'number'}
};
function record(v:unknown):v is Record<string,unknown>{return typeof v==='object' && v!==null && !Array.isArray(v)}
function check(v:unknown,shape:Shape,path:string,errors:string[]):void {
 if(!record(v)){errors.push(path+' must be an object.');return}
 for(const key of Object.keys(v)) if(!Object.hasOwn(shape,key)) errors.push(path+'.'+key+' is unsupported.');
 for(const [key,rule] of Object.entries(shape)){
  const x=v[key], p=path+'.'+key;
  if(rule==='text'){if(typeof x!=='string'||x.length>8000||Array.from(x).some(c=>{const n=c.charCodeAt(0);return n<32&&![9,10,13].includes(n)})) errors.push(p+' must be text of at most 8,000 characters without control characters.');}
  else if(rule==='bool'){if(typeof x!=='boolean') errors.push(p+' must be true or false.');}
  else if(rule==='number'){if(typeof x!=='number'||!Number.isFinite(x)||x<0||x>100000) errors.push(p+' must be a number from 0 to 100,000.');}
  else if(Array.isArray(rule)){if(!rule.includes(x as string)) errors.push(p+' has an unsupported value.');}
  else if('object' in rule) check(x,rule.object,p,errors);
  else if('array' in rule){if(!Array.isArray(x)||x.length<1||x.length>50) errors.push(p+' must contain 1–50 cases.');else x.forEach((item,i)=>check(item,rule.array,p+'['+i+']',errors));}
 }
}
export function validateData<K extends ToolId>(kind:K,data:unknown,draft=false):Validation {
 const errors:string[]=[]; check(data,shapes[kind],'data',errors);
 if(!errors.length && new TextEncoder().encode(JSON.stringify({schemaVersion:CONTRACT_VERSION,kind,data})).length>256000) errors.push('Document exceeds the 256 KB limit.');
 if(!errors.length && kind==='plugin-roi-calculator' && (data as ToolData['plugin-roi-calculator']).adoption>100) errors.push('Adoption must be 0–100%.');
 if(!draft && !errors.length && kind==='plugin-testing-lab'){
  const cases=(data as ToolData['plugin-testing-lab']).cases;
  if(cases.some(c=>!c.id.trim()) || new Set(cases.map(c=>c.id)).size!==cases.length) errors.push('Case IDs must be nonempty and unique.');
  if(cases.some(c=>c.status!=='not-run'&&!c.actual.trim())) errors.push('Record actual results before marking a case pass or fail.');
 }
 return {valid:errors.length===0,errors};
}
export function parseDocument<K extends ToolId>(text:string,expected:K):Document<ToolData[K]> {
 if(new TextEncoder().encode(text).length>256000) throw new Error('Document exceeds the 256 KB limit.');
 let value:unknown; try{value=JSON.parse(text)}catch{throw new Error('Malformed JSON.')}
 if(!record(value)||Object.keys(value).some(k=>!['schemaVersion','kind','data'].includes(k))||value.schemaVersion!==CONTRACT_VERSION||!toolIds.includes(value.kind as ToolId)||value.kind!==expected) throw new Error('Unsupported version or document kind.');
 const result=validateData(expected,value.data); if(!result.valid) throw new Error(result.errors.join(' '));
 return value as Document<ToolData[K]>;
}
export function makeDocument<K extends ToolId>(kind:K,data:ToolData[K]):Document<ToolData[K]> {return {schemaVersion:CONTRACT_VERSION,kind,data};}
export function safeLine(s:string):string {return s.replace(/[\r\n]+/g,' ').replace(/[\\`*_{}\[\]<>#!|]/g,'\\$&').trim();}
export function safeBlock(s:string):string {return s.split(/\r?\n/).map(line=>'> '+safeLine(line)).join('\n');}


