import {notFound} from 'next/navigation';
import {pageMetadata} from '../../../../config/site';
import {SiteShell} from '../../../../components/layouts/Shell';
import {ResourceLinks} from '../../../../components/discovery/KnowledgeTools';
import guides from '../../../../content/guides/index.json';
import tools from '../../../../registry/tools.json';
export const dynamicParams=false;
export function generateStaticParams(){return guides.map(g=>({slug:g.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return pageMetadata('/guides/'+slug+'/',guides.find(g=>g.slug===slug)?.title||'Guide');}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const g=guides.find(x=>x.slug===slug);if(!g)notFound();return <SiteShell current="/guides/"><div className="page-head"><div className="eyebrow">GUIDE / {g.stage}</div><h1>{g.title}</h1></div><section className="pane"><ol>{g.sections.map((s,i)=><li key={i}><p>{s}</p></li>)}</ol><h2>Related tools</h2><div className="actions">{tools.filter(t=>g.toolIds.includes(t.slug)).map(t=><a className="btn" key={t.slug} href={'/tools/'+t.slug+'/'}>{t.title}</a>)}</div><h2>Related resources</h2><ResourceLinks ids={g.resourceIds}/><a className="btn" href="/guides/">All guides</a></section></SiteShell>}
