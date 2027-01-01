import type {MetadataRoute} from 'next';
import tools from '../registry/tools.json';
import {siteUrl,indexingEnabled} from '../config/site';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap {
 if(!indexingEnabled)return [];
 return ['/', '/tools/', '/collections/pluginlab/', '/resources/', ...tools.filter(t=>t.status==='active').map(t=>'/tools/'+t.slug+'/')].map(path=>({url:new URL(path,siteUrl).href}));
}
