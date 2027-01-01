import type {Metadata} from 'next';
import {siteUrl,indexingEnabled} from '../config/site';
import Script from 'next/script';
import type {ReactNode} from 'react';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/ibm-plex-mono/500.css';
import './globals.css';
export const metadata:Metadata={title:{default:'PartnerLab | Build systems. Create leverage.',template:'%s | PartnerLab'},description:'Browser-first tools for planning, building and testing reusable AI workflows.',metadataBase:new URL(siteUrl),robots:{index:indexingEnabled,follow:indexingEnabled},icons:{icon:'/icon.svg'}};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}<Script src="/partnerlab-ui.js" strategy="afterInteractive"/></body></html>}
