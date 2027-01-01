'use client';
import React from 'react';
import type {ToolId,ToolData,Idea,DecisionInput} from '../../core/contracts/v1';
import {assessIdea} from '../../tools/plugin-idea-validator/engine';
import {recommendArchitecture} from '../../tools/plugin-architecture-advisor/engine';
import {assessReadiness} from '../../tools/plugin-readiness-assessment/engine';
import {calculateROI} from '../../tools/plugin-roi-calculator/engine';
export function ResultVisual({id,data}:{id:ToolId;data:ToolData[ToolId]}){
 if(id==='plugin-idea-validator'){
  const result=assessIdea(data as Idea);
  return <div className="result-visual"><div className="pl-metric-head"><div><span>Preparation score</span><strong>{result.score}<small>/100</small></strong></div><span className="pl-metric-tag">Heuristic</span></div><meter min={0} max={100} value={result.score} aria-label="Workflow preparation score"/><p className="muted">{result.scope}</p></div>;
 }
 if(id==='plugin-architecture-advisor'){
  const result=recommendArchitecture(data as DecisionInput);
  return <div className="result-visual"><strong>Starting architecture · {result.architecture}</strong><div className="architecture-diagram" aria-label="Architecture diagram">{result.diagram.map((line,i)=><div key={line}>{i>0&&<span aria-hidden="true" className="diagram-arrow">↓</span>}<div className="diagram-node">{line}</div></div>)}</div></div>;
 }
 if(id==='plugin-readiness-assessment'){const r=assessReadiness(data as ToolData['plugin-readiness-assessment']);return <div className="result-visual"><div className="pl-metric-head"><div><span>Self-reported readiness</span><strong>{r.score}<small>/100</small></strong></div><span className="pl-metric-tag">Self-assessed</span></div><meter min={0} max={100} value={r.score} aria-label="Self-reported readiness"/><p className="muted">{r.scope}</p></div>;}
 if(id==='plugin-roi-calculator'){const r=calculateROI(data as ToolData['plugin-roi-calculator']);return <div className="result-visual"><div className="pl-metric-head"><div><span>Estimated monthly net value</span><strong>{r.net.toLocaleString('en-US',{style:'currency',currency:'USD'})}</strong></div></div><div className="pl-metric-pair"><div><span>Hours saved / month</span><strong>{r.hours.toFixed(1)}</strong></div><div><span>Estimated payback</span><strong>{r.payback===null?'None':r.payback.toFixed(1)+' mo'}</strong></div></div><p className="muted">Estimate based on your inputs, not guaranteed savings.</p></div>;}
 return null;
}
