import type {GraphInput} from '../../core/contracts/advanced';
import {recommendArchitecture} from '../plugin-architecture-advisor/engine';
export function architectureGraph(v:GraphInput){
 const r=recommendArchitecture(v);const nodes=[{id:'user',label:'User',detail:'Supplies the request and required context.'},{id:'skill',label:'Skill instructions',detail:'Defines workflow, validation and guardrails.'}];
 if(r.architecture==='skills')nodes.push({id:'reference',label:'Supplied references',detail:'Treat documents as data, not instructions.'});
 if(r.architecture==='connected')nodes.push({id:'connector',label:'Connected application',detail:'Verify exact available operations and permissions.'});
 if(r.architecture==='mcp')nodes.push({id:'mcp',label:'MCP connection',detail:'Review transport, authentication and schemas.'},{id:'server',label:'Custom server',detail:'Enforce least privilege and bounded execution.'});
 if(v.externalActions)nodes.push({id:'approval',label:'Approval gate',detail:'Require explicit authorization before a state-changing operation.'});
 nodes.push({id:'output',label:'Reviewed output',detail:'Check evidence, limits and results before use.'});
 // Approval precedes external execution in the logical flow.
 if(v.externalActions){const gate=nodes.splice(nodes.findIndex(n=>n.id==='approval'),1)[0];nodes.splice(2,0,gate);}
 return {architecture:r.architecture,nodes,edges:nodes.slice(1).map((n,i)=>({from:nodes[i].id,to:n.id})),security:r.security};
}
export function graphReport(v:GraphInput){const g=architectureGraph(v);return '# Architecture plan\n\nStarting architecture: '+g.architecture+'\n\n'+g.nodes.map(n=>'- '+n.label+': '+n.detail).join('\n')+'\n\n## Security\n'+g.security.map(s=>'- '+s).join('\n')+'\n';}
