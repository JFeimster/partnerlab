'use client';
import React from 'react';
import type {ToolId,ToolData,Idea,DecisionInput} from '../../core/contracts/v1';
import {assessIdea} from '../../tools/plugin-idea-validator/engine';
import {recommendArchitecture} from '../../tools/plugin-architecture-advisor/engine';
export function ResultVisual({id,data}:{id:ToolId;data:ToolData[ToolId]}){
 if(id==='plugin-idea-validator'){
  const result=assessIdea(data as Idea);
  return <div className="result-visual"><strong>Preparation score · {result.score}/100</strong><meter min={0} max={100} value={result.score} aria-label="Workflow preparation score"/><p className="muted">{result.scope}</p></div>;
 }
 if(id==='plugin-architecture-advisor'){
  const result=recommendArchitecture(data as DecisionInput);
  return <div className="result-visual"><strong>Starting architecture · {result.architecture}</strong><div className="architecture-diagram" aria-label="Architecture diagram">{result.diagram.map((line,i)=><div key={line}>{i>0&&<span aria-hidden="true" className="diagram-arrow">↓</span>}<div className="diagram-node">{line}</div></div>)}</div></div>;
 }
 return null;
}
