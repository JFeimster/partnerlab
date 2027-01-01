import type {MetadataRoute} from 'next';
import {siteUrl,indexingEnabled} from '../config/site';
export const dynamic='force-static';
export default function robots():MetadataRoute.Robots {
 return {rules:{userAgent:'*',...(indexingEnabled?{allow:'/',disallow:['/embed/','/widget/','/print/','/studio/']}:{disallow:'/'})},...(indexingEnabled?{sitemap:siteUrl+'/sitemap.xml'}:{})};
}
