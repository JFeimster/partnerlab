import {pageMetadata} from '../../../../config/site';
import {ToolScreen} from '../../../../components/layouts/Screens';
import {catalog,getTool} from '../../../../components/tools/Catalog';
import {notFound} from 'next/navigation';
export const dynamicParams=false;
export function generateStaticParams(){return catalog.map(t=>({slug:t.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return pageMetadata('/tools/'+slug+'/',getTool(slug)?.title||'Tool preview',getTool(slug)?.status==='active')}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!getTool(slug))notFound();return <ToolScreen slug={slug} mode="standalone"/>}
