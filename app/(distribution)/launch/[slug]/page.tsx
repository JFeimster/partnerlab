import {notFound} from 'next/navigation';
import {catalog,getTool} from '../../../../components/tools/Catalog';
import {SiteShell} from '../../../../components/layouts/Shell';
import {DistributionPanel} from '../../../../components/distribution/DistributionPanel';
import resources from '../../../../registry/resources.json';
import {pageMetadata} from '../../../../config/site';
export const dynamicParams=false;
export function generateStaticParams(){return catalog.filter(t=>t.status==='active').map(t=>({slug:t.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return pageMetadata('/launch/'+slug+'/',getTool(slug)?.title||'Tool',false)}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const tool=getTool(slug);if(!tool||tool.status!=='active')notFound();return <SiteShell><div className="page-head"><div className="eyebrow">PLUGINLAB / {tool.stage}</div><h1>{tool.title}</h1><p className="lead">{tool.description}</p><p>Explore the interactive tool and prepare a reusable workflow in your browser.</p></div><DistributionPanel slug={slug} title={tool.title}/><section className="section"><h2>Related resources</h2><div className="actions">{resources.filter(r=>tool.resourceIds.includes(r.id)||['stacklab','capability-lab'].includes(r.id)).map(r=><a className="btn" key={r.id} href={r.url}>{r.title} ↗</a>)}</div></section></SiteShell>}
