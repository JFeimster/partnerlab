import {type Project,encodeProject,ideaReport,stageIssues} from '../../../studio/project-state/project';
import {buildPackage,buildSpecification} from '../../../tools/interactive-plugin-builder/engine';
import {generateSkill} from '../../../tools/skill-md-generator/engine';
import {testReport} from '../../../tools/plugin-testing-lab/engine';
import {readinessReport} from '../../../tools/plugin-readiness-assessment/engine';
import {roiReport} from '../../../tools/plugin-roi-calculator/engine';
import {graphReport} from '../../../tools/plugin-architecture-visualizer/engine';
import {inspectionReport,MAX_INSTRUCTIONS} from '../../../tools/plugin-instruction-inspector/engine';
export function projectPackage(p:Project):Record<string,string>{
 const issues=stageIssues(p,'build');if(issues.length)throw new Error(issues.join(' '));
 const files=buildPackage(p.data['interactive-plugin-builder']).files;
 const skill=p.data['skill-md-generator'];
 const spec={...buildSpecification(p.data['interactive-plugin-builder']),skill};
 return {...files,'project.json':JSON.stringify(spec,null,2)+'\n','skills/workflow/SKILL.md':generateSkill(skill),'workspace.json':encodeProject(p),'IDEA-ASSESSMENT.md':ideaReport(p),'ARCHITECTURE-PLAN.md':graphReport(p.data['plugin-architecture-advisor']),'INSTRUCTION-REVIEW.md':inspectionReport(Object.entries(skill).map(([k,v])=>k+': '+v).join('\n').slice(0,MAX_INSTRUCTIONS)),'ROI-ESTIMATE.md':roiReport(p.data['plugin-roi-calculator']),'READINESS.md':readinessReport(p.data['plugin-readiness-assessment']),'TEST-RESULTS.md':testReport(p.data['plugin-testing-lab']),'WORKSPACE-STATUS.md':'# Workspace status\n\nReviewed stages (operator self-report): '+(p.reviewed.join(', ')||'None')+'\n\nThis is a development starter, not an installed plugin or platform approval. Review edited SKILL.md against the plugin specification before implementation. No external actions were performed.\n'};
}
