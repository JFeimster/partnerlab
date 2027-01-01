const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
// Load project TypeScript for Node's built-in test runner without a second compiler.
require.extensions['.ts']=(module,filename)=>{
 const source=fs.readFileSync(filename,'utf8');
 module._compile(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
};
const c=require('../../core/validators/contracts.ts');
const {toolIds}=require('../../core/contracts/v1.ts');
const {assessIdea}=require('../../tools/plugin-idea-validator/engine.ts');
const {recommendArchitecture}=require('../../tools/plugin-architecture-advisor/engine.ts');
const {generateSkill,validateSkill}=require('../../tools/skill-md-generator/engine.ts');
const {buildPackage,buildSpecification}=require('../../tools/interactive-plugin-builder/engine.ts');
const {newCase,structuralCheck,testReport}=require('../../tools/plugin-testing-lab/engine.ts');
const idea={purpose:'Checklist',audience:'Operators',frequency:'daily',repeatable:true,inputs:'Notes',outputs:'Checklist',minutes:30,complexity:'low',sensitivity:'public',oversight:'review'};
const decision={externalData:false,externalActions:false,permissions:'Read notes',authentication:false,existingConnection:'unverified',customIntegration:false};
const skill={name:'check-list',description:'A "quoted" description\nwith another line',invocation:'On request',inputs:'Notes',steps:'Review\nReturn',output:'Checklist',references:'Examples',missing:'Ask',validation:'Check',safety:'No external actions'};
const builder={name:'Check list',audience:'Operators',objectives:'Create a checklist',inputs:'Notes',outputs:'Checklist',instructions:'Review notes',references:'Example',integration:decision,permissions:'Read notes',guardrails:'Review',tests:'Check missing inputs',distribution:'private'};
test('idea scoring boundaries and blockers',()=>{
 assert.equal(assessIdea(idea).score,100);
 const low=assessIdea({...idea,purpose:'',audience:'',repeatable:false,inputs:'',outputs:'',minutes:0,complexity:'high',sensitivity:'sensitive',oversight:'none'});
 assert.equal(low.score,0);assert.ok(low.blockers.length>=5);assert.match(low.scope,/does not predict/);
 assert.ok(assessIdea({...idea,frequency:'rare'}).score<100);
});
test('architecture selects simplest stated option',()=>{
 assert.equal(recommendArchitecture(decision).architecture,'skills');
 assert.equal(recommendArchitecture({...decision,externalData:true,existingConnection:'verified'}).architecture,'connected');
 assert.equal(recommendArchitecture({...decision,externalActions:true}).architecture,'mcp');
 assert.equal(recommendArchitecture({...decision,externalData:true,existingConnection:'verified',customIntegration:true}).architecture,'mcp');
 assert.ok(recommendArchitecture({...decision,externalActions:true}).security.some(s=>s.includes('authorization')));
});
test('skill generation escapes YAML and blocks invalid names',()=>{
 const markdown=generateSkill(skill), lines=markdown.split('\n');
 assert.equal(JSON.parse(lines[1].slice(6)),skill.name);
 assert.equal(JSON.parse(lines[2].slice(13)),skill.description);
 assert.equal(validateSkill({...skill,name:'Bad: name'}).valid,false);
 assert.throws(()=>generateSkill({...skill,name:'Bad: name'}));
 assert.ok(generateSkill({...skill,safety:'<script>alert(1)</script>'}).includes('\\<script'));
});
test('builder package is consistent and uses shared skill engine',()=>{
 const pkg=buildPackage(builder);
 assert.deepEqual(Object.keys(pkg.files).sort(),['README.md','PLUGIN-SPEC.md','ARCHITECTURE.md','skills/workflow/SKILL.md','GUARDRAILS.md','TEST-CASES.md','RELEASE-CHECKLIST.md','project.json'].sort());
 const spec=JSON.parse(pkg.files['project.json']);assert.equal(spec.recommendation.architecture,'skills');
 assert.equal(pkg.files['skills/workflow/SKILL.md'],generateSkill(buildSpecification(builder).skill));
 assert.match(pkg.files['README.md'],/not guaranteed/);
 assert.throws(()=>buildPackage({...builder,objectives:''}));
 const {zipSync,unzipSync,strToU8,strFromU8}=require('fflate');
 const files=unzipSync(zipSync(Object.fromEntries(Object.entries(pkg.files).map(([k,v])=>[k,strToU8(v)]))));
 assert.equal(strFromU8(files['project.json']),pkg.files['project.json']);
});
test('test lab separates manual results from structural checks',()=>{
 const item=newCase('structure','T1');assert.equal(item.status,'not-run');
 assert.equal(structuralCheck('{bad','result').valid,false);
 assert.equal(structuralCheck('{"result":1}','result,status').valid,false);
 assert.equal(structuralCheck('{"result":1}','result').valid,true);
 assert.throws(()=>testReport({cases:[{...item,status:'pass'}]}));
 assert.match(testReport({cases:[{...item,actual:'Observed',status:'pass'}]}),/No AI model or plugin was executed/);
 assert.equal(c.validateData('plugin-testing-lab',{cases:[item,item]}).valid,false);
});
test('versioned documents round trip and reject invalid input',()=>{
 for(const [id,data] of [['plugin-idea-validator',idea],['plugin-architecture-advisor',decision],['skill-md-generator',skill],['interactive-plugin-builder',builder],['plugin-testing-lab',{cases:[newCase('valid','T1')]}]]){
  const doc=c.makeDocument(id,data);assert.deepEqual(c.parseDocument(JSON.stringify(doc),id),doc);
 }
 assert.throws(()=>c.parseDocument('{','plugin-idea-validator'),/Malformed/);
 assert.throws(()=>c.parseDocument(' '.repeat(256001),'plugin-idea-validator'),/limit/);
 assert.throws(()=>c.parseDocument(JSON.stringify({...c.makeDocument('plugin-idea-validator',idea),schemaVersion:'9'}),'plugin-idea-validator'),/Unsupported/);
 assert.throws(()=>c.parseDocument(JSON.stringify(c.makeDocument('skill-md-generator',skill)),'plugin-idea-validator'),/Unsupported/);
 assert.equal(c.validateData('plugin-idea-validator',{...idea,minutes:-1}).valid,false);
 assert.equal(c.validateData('plugin-idea-validator',{...idea,purpose:'\u0000'}).valid,false);
 assert.equal(c.validateData('plugin-idea-validator',{...idea,extra:true}).valid,false);
});
test('canonical registry, resources and route files agree',()=>{
 const entries=require('../../registry/tools.json'),resources=require('../../registry/resources.json'),modes=require('../../registry/distribution.json');
 assert.equal(entries.length,12);assert.deepEqual(entries.filter(t=>t.status==='active').map(t=>t.slug).sort(),[...toolIds,...require('../../core/contracts/knowledge.ts').knowledgeToolIds,...require('../../core/contracts/advanced.ts').advancedToolIds].sort());
 assert.equal(new Set(entries.map(t=>t.slug)).size,entries.length);
 for(const t of entries){
  for(const id of t.resourceIds)assert.ok(resources.some(r=>r.id===id));
  for(const m of modes)assert.ok(fs.existsSync(path.join(process.cwd(),'app',m.mode==='standalone'?'(website)':'(distribution)',m.mode==='standalone'?'tools':m.mode,'[slug]','page.tsx')));
 }
});
