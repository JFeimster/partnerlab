import type {Builder,ExportPackage,PluginSpecification} from '../../core/contracts/v1';
import {CONTRACT_VERSION} from '../../core/contracts/v1';
import {recommendArchitecture,builderSkill} from '../plugin-architecture-advisor/engine';
import {generateSkill,validateSkill} from '../skill-md-generator/engine';
import {safeBlock} from '../../core/validators/contracts';
export function buildSpecification(v:Builder):PluginSpecification {
 return {schemaVersion:CONTRACT_VERSION,configuration:v,recommendation:recommendArchitecture(v.integration),skill:builderSkill(v)};
}
export function buildPackage(v:Builder):ExportPackage {
 for(const key of ['name','audience','objectives','inputs','outputs','instructions','references','permissions','guardrails','tests'] as const) if(!v[key].trim()) throw new Error(key+' is required.');
 const spec=buildSpecification(v), skillCheck=validateSkill(spec.skill); if(!skillCheck.valid) throw new Error(skillCheck.errors.join(' '));
 const section=(title:string,body:string)=>'## '+title+'\n\n'+safeBlock(body)+'\n\n';
 const rec=spec.recommendation;
 const files:Record<string,string>={
 'README.md':'# Development starter package\n\nThis package is a planning scaffold. Installation and platform approval are not guaranteed. Review all files before implementation.\n',
 'PLUGIN-SPEC.md':'# Plugin specification\n\n'+(['name','audience','objectives','inputs','outputs','instructions','references','permissions','distribution'] as const).map(k=>section(k,v[k])).join(''),
 'ARCHITECTURE.md':'# Architecture\n\nStarting architecture: '+rec.architecture+'\n\n'+section('Rationale',rec.rationale.join('\n'))+section('Components',rec.components.join('\n'))+section('Security',rec.security.join('\n'))+section('Diagram',rec.diagram.join('\n')),
 'skills/workflow/SKILL.md':generateSkill(spec.skill),
 'GUARDRAILS.md':'# Guardrails\n\n'+section('Restrictions',v.guardrails)+section('Permissions',v.permissions),
 'TEST-CASES.md':'# Test cases\n\n'+section('Planned tests',v.tests)+'Include valid, missing, contradictory, out-of-scope, unauthorized, untrusted and malformed output cases.\n',
 'RELEASE-CHECKLIST.md':'# Release checklist\n\n'+[...rec.checklist,'Review distribution intent and platform requirements.','Obtain required approvals.'].map(s=>'- [ ] '+s).join('\n')+'\n',
 'project.json':JSON.stringify(spec,null,2)+'\n'
 };
 return {schemaVersion:CONTRACT_VERSION,files};
}
