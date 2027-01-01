import type {Idea,Assessment} from '../../core/contracts/v1';
export function assessIdea(v:Idea):Assessment {
 const factors=[
  {label:'Purpose and audience',points:(Number(!!v.purpose.trim())+Number(!!v.audience.trim()))*10,reason:'A defined purpose and audience clarify the workflow.'},
  {label:'Repeatability',points:v.repeatable?(v.frequency==='rare'?8:20):0,reason:'Recurring, repeatable tasks are easier to specify.'},
  {label:'Inputs and outputs',points:(Number(!!v.inputs.trim())+Number(!!v.outputs.trim()))*10,reason:'Explicit inputs and outputs support testing.'},
  {label:'Manual baseline',points:v.minutes>0?10:0,reason:'A measured baseline helps scope the work.'},
  {label:'Integration preparation',points:v.complexity==='low'?15:v.complexity==='medium'?8:0,reason:'Complex integrations need additional planning.'},
  {label:'Data and oversight',points:(v.sensitivity==='public'?7:v.sensitivity==='internal'?5:0)+(v.oversight==='none'?0:8),reason:'Sensitive data and missing review require safeguards.'}
 ];
 const blockers:string[]=[]; const improvements:string[]=[];
 if(!v.purpose.trim()||!v.audience.trim()){blockers.push('Purpose or audience is undefined.');improvements.push('Name the task and its intended users.')}
 if(!v.inputs.trim()||!v.outputs.trim()){blockers.push('Input or output requirements are missing.');improvements.push('Provide a representative input and expected output.')}
 if(!v.repeatable){blockers.push('Workflow is not yet repeatable.');improvements.push('Identify a stable sequence of steps.')}
 if(v.sensitivity==='sensitive'){blockers.push('Sensitive data requires a documented handling plan.');improvements.push('Minimize data and review access and retention.')}
 if(v.oversight==='none'){blockers.push('Human review requirements are undefined.');improvements.push('Define when a person reviews or approves output.')}
 if(v.complexity==='high'){blockers.push('Integration complexity requires investigation.');improvements.push('Verify connection availability and permissions.')}
 if(!v.minutes) improvements.push('Measure current manual effort per task.');
 if(v.frequency==='rare') improvements.push('Check whether reuse justifies maintenance.');
 return {score:factors.reduce((a,b)=>a+b.points,0),factors,blockers,improvements,scope:'Workflow preparation only. This score does not predict commercial success or platform approval.'};
}
