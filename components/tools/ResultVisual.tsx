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
  return <div className="result-visual"><strong>Preparation score · {result.score}/100</strong><meter min={0} max={100} value={result.score} aria-label="Workflow preparation score"/><p className="muted">{result.scope}</p></div>;
 }
 if(id==='plugin-architecture-advisor'){
  const result=recommendArchitecture(data as DecisionInput);
  return <div className="result-visual"><strong>Starting architecture · {result.architecture}</strong><div className="architecture-diagram" aria-label="Architecture diagram">{result.diagram.map((line,i)=><div key={line}>{i>0&&<span aria-hidden="true" className="diagram-arrow">↓</span>}<div className="diagram-node">{line}</div></div>)}</div></div>;
 }
 if(id==='plugin-readiness-assessment'){const r=assessReadiness(data as ToolData['plugin-readiness-assessment']);return <div className="result-visual"><strong>Self-reported readiness · {r.score}/100</strong><meter min={0} max={100} value={r.score} aria-label="Self-reported readiness"/><p className="muted">{r.scope}</p></div>;}
 if(id==='plugin-roi-calculator'){const r=calculateROI(data as ToolData['plugin-roi-calculator']);return <div className="result-visual"><strong>Estimated monthly net value · {r.net.toLocaleString('en-US',{style:'currency',currency:'USD'})}</strong><p className="muted">{r.hours.toFixed(1)} hours saved per month · {r.payback===null?'No payback':r.payback.toFixed(1)+' months to payback'}</p></div>;}
 return null;
}
