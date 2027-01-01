'use client';
import React,{useEffect,useState} from 'react';
import {trackedPath} from '../../core/distribution/engine';
export function TrackedToolLink({slug}:{slug:string}){const [href,setHref]=useState('/tools/'+slug+'/');useEffect(()=>setHref(trackedPath('/tools/'+slug+'/',new URLSearchParams(location.search))),[slug]);return <a className="linked" href={href} target="_blank" rel="noreferrer">Open standalone tool ↗</a>}
