import {SiteShell} from '../components/layouts/Shell';
import {Action} from '../components/ui/Primitives';
export default function NotFound(){return <SiteShell><div className="page-head"><h1>Not found.</h1><p className="lead">This page is not part of the Phase 00 visual foundation.</p><Action href="/">Return home</Action></div></SiteShell>}
