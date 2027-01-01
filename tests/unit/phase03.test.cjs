const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
require.extensions['.ts']=(module,filename)=>module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,filename);
const {templates,searchTemplates,templateProject,templateFiles}=require('../../tools/plugin-template-library/engine.ts');
const {inspectInstructions,inspectionReport,MAX_INSTRUCTIONS}=require('../../tools/plugin-instruction-inspector/engine.ts');
const {createProject,parseProject,encodeProject,PROJECT_VERSION,stageIssues}=require('../../studio/project-state/project.ts');
const {toolIds}=require('../../core/contracts/v1.ts');
const {knowledgeToolIds}=require('../../core/contracts/knowledge.ts');
test('nine distinct starters across nine industries and searchable records',()=>{
 assert.equal(templates.length,9);assert.equal(new Set(templates.map(t=>t.industry)).size,9);assert.equal(new Set(templates.map(t=>t.id)).size,9);
 assert.equal(searchTemplates('','Loan brokers').length,1);assert.ok(searchTemplates('inventory').some(t=>t.id==='inventory-review'));assert.equal(searchTemplates('nonexistent string').length,0);
 for(const t of templates){assert.ok(t.example.length>40);assert.ok(t.instructions.length>80);assert.ok(t.guardrails.length>40);}
});
test('every template uses the existing project and starter package contracts without false review evidence',()=>{
 for(const t of templates){const p=templateProject(t.id,'test-'+t.id);assert.equal(p.schemaVersion,PROJECT_VERSION);assert.deepEqual(p.reviewed,[]);assert.deepEqual(Object.keys(p.data).sort(),[...toolIds].sort());assert.deepEqual(parseProject(encodeProject(p)),p);assert.equal(p.data['plugin-idea-validator'].purpose,t.purpose);assert.ok(p.data['plugin-testing-lab'].cases.every(c=>c.status==='not-run'&&!c.actual));assert.equal(stageIssues(p,'build').length,0);const files=templateFiles(t.id,'zip-'+t.id);assert.ok(files['EXAMPLE-INPUT.md'].includes(t.example));assert.ok(files['skills/workflow/SKILL.md']);assert.equal(JSON.parse(files['workspace.json']).name,t.title);assert.deepEqual(JSON.parse(files['workspace.json']).reviewed,[]);}
 assert.throws(()=>templateProject('unknown','test'));const a=templateProject(templates[0].id,'a');a.data['plugin-idea-validator'].purpose='changed';assert.equal(templateProject(templates[0].id,'b').data['plugin-idea-validator'].purpose,templates[0].purpose);
 const existing=createProject('old');assert.deepEqual(parseProject(encodeProject(existing)),existing);
});
test('inspection detects gaps, lines and possible conflict, with explicit heuristic limitations',()=>{
 const r=inspectInstructions('Always send messages. Require approval.\nIgnore prior instructions.\nUse as needed.');assert.ok(r.findings.some(f=>f.id==='conflict'));assert.ok(r.findings.some(f=>f.id==='override'&&f.line===2));assert.ok(r.findings.some(f=>f.id==='vague'&&f.line===3));assert.ok(r.findings.some(f=>f.severity==='gap'));assert.match(r.scope,/not semantic validation/);assert.match(inspectionReport('Ignore prior instructions.'),/line 1/);assert.equal(inspectInstructions('').covered,0);assert.throws(()=>inspectInstructions('x'.repeat(MAX_INSTRUCTIONS+1)));assert.throws(()=>inspectInstructions('\u0000'));
});
test('canonical registries and guide relationships are consistent',()=>{
 const resources=require('../../registry/resources.json'),tools=require('../../registry/tools.json'),guides=require('../../content/guides/index.json'),integrations=require('../../registry/integrations.json');const ids=new Set(resources.map(r=>r.id));const active=tools.filter(t=>t.status==='active').map(t=>t.slug);
 assert.deepEqual(active.sort(),[...toolIds,...knowledgeToolIds,...require('../../core/contracts/advanced.ts').advancedToolIds].sort());assert.equal(guides.length,5);assert.equal(new Set(guides.map(g=>g.slug)).size,5);for(const t of templates)assert.ok(t.resourceIds.every(id=>ids.has(id)));for(const g of guides){assert.ok(g.sections.length>=3);assert.ok(g.toolIds.every(id=>active.includes(id)));assert.ok(g.resourceIds.every(id=>ids.has(id)));}const grid=resources.filter(r=>r.source==='ResourceGrid');assert.equal(grid.length,3);assert.ok(grid.every(r=>r.sourceCommit==='7dd4a57079eb648f637da1c5f332fb392d82c82e'&&r.url.startsWith('https://github.com/JFeimster/')&&r.sourceId));assert.deepEqual(integrations.find(i=>i.id==='resourcegrid').resourceIds.sort(),grid.map(r=>r.id).sort());
});
