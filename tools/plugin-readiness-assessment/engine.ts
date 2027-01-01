import type {Readiness} from '../../core/contracts/v1';
export const checks = [
 ['scope','Scope and intended users',15],['inputs','Inputs and outputs documented',10],['instructions','Instructions and reference material reviewed',15],['permissions','Permissions and authorization boundaries reviewed',20],['tests','Representative tests run and recorded',20],['privacy','Sensitive data handling reviewed',10],['distribution','Distribution requirements reviewed',10]
] as const;
export function assessReadiness(v:Readiness){
 const factors=checks.map(([key,label,weight])=>({key,label,weight,done:v[key]}));
 const score=factors.reduce((s,f)=>s+(f.done?f.weight:0),0);
 const blockers=factors.filter(f=>!f.done).map(f=>f.label);
 return {score,factors,blockers,scope:'Self-reported development preparation, not platform approval or independent verification.'};
}
export function readinessReport(v:Readiness){const r=assessReadiness(v);return '# Plugin readiness assessment\n\n'+r.scope+'\n\nScore: '+r.score+'/100\n\n'+r.factors.map(f=>'- ['+(f.done?'x':' ')+'] '+f.label+' ('+f.weight+' points)').join('\n')+'\n\n## Remaining work\n'+(r.blockers.map(b=>'- Review '+b.toLowerCase()).join('\n')||'No unchecked self-reported items. Obtain applicable independent reviews.');}
