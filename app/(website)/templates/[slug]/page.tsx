import {notFound} from 'next/navigation';
import {pageMetadata} from '../../../../config/site';
import {SiteShell} from '../../../../components/layouts/Shell';
import {TemplateLibrary} from '../../../../components/discovery/KnowledgeTools';
import templates from '../../../../registry/templates.json';
export const dynamicParams=false;
export function generateStaticParams(){return templates.map(t=>({slug:t.id}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return pageMetadata('/templates/'+slug+'/',templates.find(t=>t.id===slug)?.title||'Template');}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!templates.some(t=>t.id===slug))notFound();return <SiteShell current="/templates/"><div className="page-head"><div className="eyebrow">PLUGINLAB / TEMPLATE</div><h1>Industry starter.</h1></div><TemplateLibrary initialId={slug}/></SiteShell>}
