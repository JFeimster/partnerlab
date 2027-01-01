import type {Metadata} from 'next';
const fallback='https://partnerlab.vercel.app';
function siteOrigin(){
 try{const url=new URL(process.env.NEXT_PUBLIC_SITE_URL||fallback);return url.protocol==='https:'?url.origin:fallback;}catch{return fallback;}
}
export const siteUrl=siteOrigin();
// Indexing is opt-in at build time after a release review.
export const indexingEnabled=process.env.PARTNERLAB_INDEXING==='enabled';
export function pageMetadata(path:string,title?:string,indexable=true):Metadata {
 const index=indexingEnabled&&indexable;
 return {title,alternates:{canonical:new URL(path,siteUrl).href},robots:{index,follow:index}};
}
