import {type IntegrationPlanInput,planningScope} from '../../core/contracts/advanced';
import {safeBlock} from '../../core/validators/contracts';
export function planIntegration(v:IntegrationPlanInput){
 const gaps:string[]=[];
 if(!v.system.trim()||!v.operation.trim())gaps.push('Define the target system and exact operation.');
 if(!v.scope.trim())gaps.push('Define least-privilege permissions.');
 if(v.access==='write'&&!v.approval)gaps.push('Require explicit approval before external writes.');
 if(v.transport==='remote'&&v.authentication==='none')gaps.push('Verify remote authentication requirements.');
 if(!v.syntheticTests)gaps.push('Prepare synthetic success, denial and malformed-input tests.');
 const steps=['Confirm an existing connector cannot satisfy the operation.','Define a bounded tool schema and validate all arguments.',v.transport==='local'?'Review local process access and environment isolation.':'Use authenticated transport and verify server identity.',v.access==='write'?'Separate read operations from writes and require explicit approval.':'Enforce read-only scope.','Treat tool results as untrusted data.','Test denied permissions, missing inputs and failures; never retry writes automatically.'];
 return {gaps,steps,scope:planningScope};
}
export function integrationReport(v:IntegrationPlanInput){const r=planIntegration(v);return '# MCP integration plan\n\n'+r.scope+'\n\n## Declared operation\n'+safeBlock([v.system,v.operation,v.access,v.transport,v.authentication,v.scope].join('\n'))+'\n\n## Review gaps\n'+(r.gaps.map(x=>'- '+x).join('\n')||'No checklist gaps identified; verify actual capabilities.')+'\n\n## Implementation steps\n'+r.steps.map(x=>'- '+x).join('\n')+'\n';}
