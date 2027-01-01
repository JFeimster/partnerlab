import type {MetadataRoute} from 'next';
import tools from '../registry/tools.json';
import templates from '../registry/templates.json';
import guides from '../content/guides/index.json';
import {siteUrl,indexingEnabled} from '../config/site';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap {
 if(!indexingEnabled)return [];
 return ['/', '/tools/', '/collections/pluginlab/', '/resources/', '/templates/', '/guides/', '/downloads/', ...templates.map(t=>'/templates/'+t.id+'/'), ...guides.map(g=>'/guides/'+g.slug+'/'), ...tools.filter(t=>t.status==='active').map(t=>'/tools/'+t.slug+'/')].map(path=>({url:new URL(path,siteUrl).href}));
}
