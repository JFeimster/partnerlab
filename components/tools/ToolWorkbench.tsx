'use client';
import React,{useState,useId,useRef} from 'react';
import {zipSync,strToU8} from 'fflate';
import {type ToolId,type ToolData,type DecisionInput,type Idea,type Skill,type Builder,type Testing,type TestCase} from '../../core/contracts/v1';
import {makeDocument,parseDocument,validateData} from '../../core/validators/contracts';
import {assessIdea} from '../../tools/plugin-idea-validator/engine';
import {recommendArchitecture} from '../../tools/plugin-architecture-advisor/engine';
import {generateSkill} from '../../tools/skill-md-generator/engine';
import {buildPackage} from '../../tools/interactive-plugin-builder/engine';
import {newCase,kinds,structuralCheck,testReport} from '../../tools/plugin-testing-lab/engine';
import {ResultVisual} from './ResultVisual';
import {readinessReport} from '../../tools/plugin-readiness-assessment/engine';
import {roiReport} from '../../tools/plugin-roi-calculator/engine';
import {initial,fields,decisionFields,field,type FieldDef} from './workbench-data';
export function download(name:string,content:string|Uint8Array,type:string){
 const blob=new Blob([typeof content==='string'?content:new Uint8Array(content)],{type});
 const url=URL.createObjectURL(blob),a=document.createElement('a'); a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function Fields({defs,value,change,prefix=''}:{defs:FieldDef[];value:object;change:(key:string,v:unknown)=>void;prefix?:string}){
 const values=value as Record<string,unknown>;
 return <>{defs.map(d=>{const id=prefix+d.key;return <div className="field" key={id}><label htmlFor={id}>{d.label}</label>{d.type==='bool'?<input id={id} type="checkbox" checked={Boolean(values[d.key])} onChange={e=>change(d.key,e.target.checked)}/>:d.options?<select id={id} value={String(values[d.key]??'')} onChange={e=>change(d.key,e.target.value)}>{d.options.map(o=><option key={o}>{o}</option>)}</select>:d.type==='long'?<textarea id={id} rows={3} maxLength={8000} value={String(values[d.key]??'')} onChange={e=>change(d.key,e.target.value)}/>:<input id={id} type={d.type==='number'?'number':'text'} min={d.type==='number'?0:undefined} max={d.type==='number'?100000:undefined} maxLength={8000} value={String(values[d.key]??'')} onChange={e=>change(d.key,d.type==='number'?Number(e.target.value):e.target.value)}/>}</div>})}</>;
}
function CaseEditor({cases,change}:{cases:TestCase[];change:(v:TestCase[])=>void}){
 const [checks,setChecks]=useState<Record<number,string>>({});
 function update(i:number,key:string,v:unknown){change(cases.map((c,j)=>j===i?{...c,[key]:v}:c));setChecks({});}
 return <>{cases.map((c,i)=><fieldset className="case-editor" key={i}><legend>Scenario {i+1}</legend><Fields prefix={'case-'+i+'-'} defs={[field('id','Case ID'),field('kind','Scenario type','text',kinds),field('input','Synthetic input','long'),field('expected','Expected behavior','long'),field('actual','Manually observed actual result','long'),field('status','Manual result','text',['not-run','pass','fail']),...(c.kind==='structure'?[field('requiredKeys','Required JSON keys (comma separated)')]:[])]} value={c} change={(k,v)=>update(i,k,v)}/>
 {c.kind==='structure'&&<><button type="button" className="btn" onClick={()=>setChecks({...checks,[i]:structuralCheck(c.actual,c.requiredKeys).message})}>Check JSON structure</button><p role="status">{checks[i]}</p></>}
 <button type="button" className="btn" disabled={cases.length===1} onClick={()=>{change(cases.filter((_,j)=>j!==i));setChecks({});}}>Remove scenario</button></fieldset>)}
 <button type="button" className="btn" disabled={cases.length>=50} onClick={()=>{let n=1;while(cases.some(c=>c.id==='TEST-'+n))n++;change([...cases,newCase('valid','TEST-'+n)]);}}>Add scenario</button></>;
}
export function ToolWorkbench({id,controlledData,onDataChange}:{id:ToolId;controlledData?:ToolData[ToolId];onDataChange?:(value:ToolData[ToolId])=>void}){
 const [localData,setLocalData]=useState<ToolData[ToolId]>(()=>structuredClone(initial[id]));
 const data=controlledData??localData;
 function setData(next:ToolData[ToolId]|((prev:ToolData[ToolId])=>ToolData[ToolId])){if(onDataChange)onDataChange(typeof next==='function'?next(data):next);else setLocalData(next);}
 const instance=useId(); const inputsRef=useRef<HTMLElement>(null),resultRef=useRef<HTMLElement>(null); const [message,setMessage]=useState(''); const [importText,setImportText]=useState('');
 const validation=validateData(id,data); let output='',error='',files:Record<string,string>|undefined;
 if(validation.valid){try{
  if(id==='plugin-idea-validator'){const result=assessIdea(data as Idea);output='# Idea assessment\n\n'+result.scope+'\n\nScore: '+result.score+'/100\n\n'+result.factors.map(f=>'- '+f.label+': '+f.points+' points. '+f.reason).join('\n')+'\n\nBlockers\n'+(result.blockers.join('\n')||'None identified')+'\n\nImprovements\n'+(result.improvements.join('\n')||'None identified');}
  if(id==='plugin-architecture-advisor'){const r=recommendArchitecture(data as DecisionInput);output='# Architecture specification\n\nStarting architecture: '+r.architecture+'\n\n'+[['Rationale',r.rationale],['Components',r.components],['Security',r.security],['Diagram',r.diagram],['Checklist',r.checklist]].map(([label,items])=>'## '+label+'\n'+(items as string[]).map(s=>'- '+s).join('\n')).join('\n\n');}
  if(id==='skill-md-generator')output=generateSkill(data as Skill);
  if(id==='interactive-plugin-builder'){files=buildPackage(data as Builder).files;output=Object.entries(files).map(([name,body])=>'===== '+name+' =====\n'+body).join('\n');}
  if(id==='plugin-testing-lab')output=testReport(data as Testing);
  if(id==='plugin-readiness-assessment')output=readinessReport(data as ToolData['plugin-readiness-assessment']);
  if(id==='plugin-roi-calculator')output=roiReport(data as ToolData['plugin-roi-calculator']);
 }catch(e){error=e instanceof Error?e.message:'Unable to generate output.';}}
 else error=validation.errors.join(' ');
 function update(key:string,v:unknown){setData(prev=>({...prev,[key]:v}));setMessage('');}
 function importDocument(s:string){try{const parsed=parseDocument(s,id);setData(parsed.data);setMessage('JSON imported.');}catch(e){setMessage(e instanceof Error?e.message:'Import failed.');}}
 async function copy(){try{await navigator.clipboard.writeText(output);setMessage('Output copied.');}catch{setMessage('Clipboard unavailable. Select and copy the output preview.');}}
 return <div className="pl-workbench-frame"><nav className="pl-workbench-nav" aria-label="Workbench navigation"><span className="pl-workbench-state"><i data-valid={validation.valid&&!error?'true':'false'}/>{validation.valid&&!error?'Output ready':'Inputs need attention'}</span><div className="actions"><button type="button" className="btn" onClick={()=>{inputsRef.current?.scrollIntoView({block:'start'});inputsRef.current?.focus({preventScroll:true});}}>Edit inputs</button><button type="button" className="btn" onClick={()=>{resultRef.current?.scrollIntoView({block:'start'});resultRef.current?.focus({preventScroll:true});}}>View output ↓</button>{!onDataChange&&<button type="button" className="btn" onClick={()=>{if(window.confirm('Restore the example inputs?')){setData(structuredClone(initial[id]));setMessage('Example restored.');}}}>Restore example</button>}</div></nav><div className="tool-grid workbench"><section className="pane" ref={inputsRef} tabIndex={-1} aria-labelledby={instance+'-inputs'}><div className="pane-head"><div className="eyebrow">01 / Configuration</div><h2 id={instance+'-inputs'}>Workflow inputs</h2><p className="muted">Examples are editable. Processing stays in this browser.</p></div>
 {id==='plugin-testing-lab'?<CaseEditor cases={(data as Testing).cases} change={cases=>{setData({cases});setMessage('');}}/>:<Fields prefix={instance+'-'} defs={fields[id]} value={data} change={update}/>}
 {id==='interactive-plugin-builder'&&<><h3>Integration requirements</h3><Fields prefix={instance+'-integration-'} defs={decisionFields} value={(data as Builder).integration} change={(k,v)=>update('integration',{...(data as Builder).integration,[k]:v})}/></>}
 <details><summary>Import or export JSON</summary><div className="stack"><label className="field">Choose JSON file<input type="file" accept=".json,application/json" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>256000){setMessage('Document exceeds the 256 KB limit.');return;}try{importDocument(await f.text());}catch{setMessage('Unable to read file.');}e.target.value='';}}/></label>
 <label className="field">JSON document<textarea rows={5} value={importText} onChange={e=>setImportText(e.target.value)} maxLength={256001}/></label>
 <button className="btn" onClick={()=>importDocument(importText)}>Import JSON text</button>
 <button className="btn" disabled={!validation.valid} onClick={()=>download(id+'.json',JSON.stringify(makeDocument(id,data),null,2),'application/json')}>Export JSON</button></div></details>
 </section><section className="pane inspector" ref={resultRef} tabIndex={-1} aria-labelledby={instance+'-output'}><div className="pane-head"><div className="eyebrow">02 / Live output</div><h2 id={instance+'-output'}>{id==='interactive-plugin-builder'?'Development package':'Result preview'}</h2></div>
 {id==='interactive-plugin-builder'&&<p className="notice">Development starter package. Installation and platform approval are not guaranteed.</p>}
 {id==='plugin-testing-lab'&&<p className="notice">Record observed behavior manually. Structural checks only inspect JSON. No plugin or AI model is executed.</p>}
 {validation.valid&&<ResultVisual id={id} data={data}/>}
 {error?<div role="alert" className="notice">{error}</div>:<><div className="pl-output-document"><div className="pl-document-bar"><span>{files?'PACKAGE CONTENTS':'OUTPUT DOCUMENT'}</span><span>{output.trim()?output.trim().split(/\s+/).length:0} words</span></div><pre className="preview" tabIndex={0}>{output}</pre></div><div className="actions"><button className="btn" onClick={copy}>Copy output</button><button className="btn primary" onClick={()=>{if(files){const entries=Object.fromEntries(Object.entries(files).map(([name,body])=>[name,strToU8(body)]));download('partnerlab-starter.zip',zipSync(entries),'application/zip');}else download(id==='skill-md-generator'?'SKILL.md':id+'.md',output,'text/markdown');}}>Download {files?'ZIP':'Markdown'}</button></div></>}
 <p role="status" aria-live="polite">{message}</p></section></div></div>;
}

