import Page, {generateStaticParams as params,generateMetadata as metadata} from '../../launch/[slug]/page';
export const dynamicParams=false;
export function generateStaticParams(){return params()}
export const generateMetadata=metadata;
export default Page;
