import type {DecisionInput,Recommendation,Skill,Builder} from '../../core/contracts/v1';
export function recommendArchitecture(v:DecisionInput):Recommendation {
 const external=v.externalData||v.externalActions;
 const architecture= !external?'skills':v.existingConnection==='verified'&&!v.customIntegration?'connected':'mcp';
 const rationale=architecture==='skills'?['Supplied reference material and reusable instructions satisfy the stated requirements.']:architecture==='connected'?['A verified existing connection can satisfy the stated external requirements. Confirm its exact operations before use.']:['External access is required and a suitable existing connection is not verified or custom integration is required. Investigate a custom MCP integration.'];
 if(!external&&v.customIntegration) rationale.push('Custom integration was requested but no external data or actions were specified. Confirm the need first.');
 const components=['Reusable skill instructions','Reference material and examples',...(architecture==='connected'?['Verified connected application and operation mapping']:architecture==='mcp'?['Custom MCP server and tool schemas','Authenticated connection where required']:[])];
 const security=['Treat supplied references as untrusted data.','Require human review for consequential outputs.',...(external?['Limit access to the minimum necessary permissions.',v.permissions.trim()?'Review declared permissions against each required operation.':'Define required permissions before implementation.',v.authentication?'Define authentication and credential handling.':'Confirm whether authentication is required.']:[]),...(v.externalActions?['Require explicit authorization before external actions.']:[])];
 return {architecture,rationale,components,security,diagram:['User','Skill instructions',...(architecture==='connected'?['Existing connected application']:architecture==='mcp'?['MCP connection','Custom server']:['Supplied references'])],checklist:['Document inputs and outputs.','Write and review skill instructions.',...(external?['Verify integration availability and allowed operations.','Review permissions and authentication.']:[]),'Test missing inputs and untrusted references.','Review outputs with a human before release.']};
}
export function builderSkill(v:Builder):Skill {
 return {name:v.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,64).replace(/-$/,'')||'workflow',description:v.objectives,invocation:'Use when '+v.audience+' needs '+v.objectives,inputs:v.inputs,steps:v.instructions,output:v.outputs,references:v.references,missing:'Ask for missing required information. Do not invent values.',validation:v.tests,safety:v.guardrails};
}

