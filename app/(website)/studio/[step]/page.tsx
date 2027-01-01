import {Studio} from '../../../../components/layouts/Screens';
import {stages} from '../../../../components/tools/Catalog';
import {notFound} from 'next/navigation';
export const dynamicParams=false;
export function generateStaticParams(){return stages.map(s=>({step:s.toLowerCase()}))}
export default async function Page({params}:{params:Promise<{step:string}>}){const {step}=await params;if(!stages.some(s=>s.toLowerCase()===step))notFound();return <Studio step={step}/>}
