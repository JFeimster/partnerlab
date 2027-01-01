import React from 'react';
import {Brand, ThemeSwitch, direct, type Linker} from '../layouts/Shell';
import {Icon} from '../ui/Primitives';
import {catalog, type Tool} from '../tools/Catalog';

// Editorial ordering only; titles, descriptions, icons and destinations come from the registry.
const featuredOrder = [
  'mcp-integration-planner', 'plugin-architecture-visualizer',
  'plugin-distribution-planner', 'plugin-roi-calculator',
  'plugin-instruction-inspector', 'plugin-readiness-assessment',
  'interactive-plugin-builder'
];

function HeroSchematic({asset}:{asset:Linker}) {
  return <div className="voltage-scene" data-art-slot="home.hero" aria-hidden="true">
    <svg viewBox="0 0 760 420" className="scene-drawing" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#80959a"/><stop offset=".17" stopColor="#263238"/><stop offset=".48" stopColor="#10191d"/><stop offset=".76" stopColor="#34434a"/><stop offset="1" stopColor="#11191c"/></linearGradient>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#71898f"/><stop offset=".35" stopColor="#253139"/><stop offset=".72" stopColor="#101619"/><stop offset="1" stopColor="#52646a"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#5bf5f4" stopOpacity=".36"/><stop offset=".42" stopColor="#1e6971" stopOpacity=".12"/><stop offset=".8" stopColor="#48dce5" stopOpacity=".27"/><stop offset="1" stopColor="#0b262d" stopOpacity=".65"/></linearGradient>
        <linearGradient id="limeEdge"><stop stopColor="#547c07"/><stop offset=".42" stopColor="#d4ff32"/><stop offset="1" stopColor="#6b9d0b"/></linearGradient>
        <radialGradient id="floorGlow"><stop stopColor="#35e5eb" stopOpacity=".32"/><stop offset="1" stopColor="#35e5eb" stopOpacity="0"/></radialGradient>
        <pattern id="brush" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H5M1 4H4" stroke="#c1d7dc" strokeOpacity=".13" strokeWidth=".6"/></pattern>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#4adce4" strokeOpacity=".12"/></pattern>
      </defs>
      <ellipse cx="416" cy="354" rx="330" ry="63" fill="url(#floorGlow)"/>
      <path d="M37 365H744M82 376H706M128 388H657M185 402H610" stroke="#527178" strokeOpacity=".28"/>
      <path d="M180 350 70 410M266 350 200 410M353 350 335 410M440 350 465 410M528 350 596 410M614 350 728 410" stroke="#527178" strokeOpacity=".23"/>
      <g stroke="#58e5eb" strokeWidth="1.2">
        <path d="M90 115 221 94 221 198 90 218Z" fill="url(#glass)"/>
        <path d="M90 115 221 94 221 198 90 218Z" fill="url(#grid)"/>
        <path d="M113 166 155 143 199 155 155 179Z M113 177 155 191 199 167" fill="none"/>
        <path d="M564 105 693 83 693 183 564 202Z" fill="url(#glass)"/>
        <path d="m594 145 18-17m-18 17 18 8m38-34-15 39m23-30 16 5-16 16" fill="none" strokeWidth="2"/>
        <path d="M576 218 698 200 698 273 576 290Z" fill="url(#glass)"/>
        <path d="M604 245h24v15h-24z M652 229h22v15h-22z M628 251l24-15" fill="none"/>
      </g>
      <g stroke="#53686e" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M90 319 469 282 711 325 328 371Z" fill="url(#steel)"/>
        <path d="M90 319 328 371 328 394 90 343Z" fill="url(#edge)"/>
        <path d="M328 371 711 325 711 348 328 394Z" fill="url(#steel)"/>
        <path d="M90 319 469 282 711 325 328 371Z" fill="url(#brush)"/>
        <path d="M160 292 455 259 644 292 348 332Z" fill="url(#steel)"/>
        <path d="M160 292 348 332 348 350 160 310Z" fill="url(#edge)"/>
        <path d="M348 332 644 292 644 309 348 350Z" fill="url(#steel)"/>
        <path d="M170 311 346 347 627 310 627 315 346 353 170 317Z" fill="url(#limeEdge)" stroke="none"/>
        <path d="M220 265 443 241 577 264 354 294Z" fill="url(#steel)"/>
        <path d="M220 265 354 294 354 316 220 286Z" fill="url(#edge)"/>
        <path d="M354 294 577 264 577 285 354 316Z" fill="url(#steel)"/>
        <path d="M363 306 563 279 563 285 363 312Z" fill="url(#limeEdge)" stroke="none"/>
      </g>
      <g stroke="#6fe5e8" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M258 89 437 62 544 81 367 111Z" fill="url(#glass)"/>
        <path d="M258 89 367 111 367 260 258 237Z" fill="url(#glass)"/>
        <path d="M367 111 544 81 544 228 367 260Z" fill="url(#glass)"/>
        <path d="M273 102 358 119 358 248 273 230Z" fill="url(#grid)"/>
        <path d="M380 121 530 96 530 219 380 247Z" fill="url(#grid)"/>
        <path d="M258 89 367 111 544 81M367 111v149M258 237l109 23 177-32" fill="none" stroke="#a3fbfa"/>
      </g>
      <path d="M286 184C102 171 123 223 301 229L512 214" fill="none" stroke="#40e8ed" strokeOpacity=".7" strokeWidth="2"/>
      <path d="M504 164c155-18 153 19 18 37l-105 14" fill="none" stroke="#c7ff32" strokeWidth="3"/>
      <image href={asset('/images/brand/mark.svg')} x="395" y="122" width="112" height="112" preserveAspectRatio="xMidYMid meet"/>
      <path d="m113 338 198 43m64 0 306-38" stroke="#81949a" strokeOpacity=".65"/>
    </svg>
    <span className="scene-caption">PARTNERLAB / SYSTEM SCHEMATIC</span>
  </div>;
}

export function MarketingCard({tool,link,featured=false,index}:{tool:Tool;link:Linker;featured?:boolean;index:number}) {
  return <a className={'marketing-card'+(featured?' featured':'')} data-tone={['lime','cyan','violet'][index%3]} data-stage={tool.stage} href={link('/tools/'+tool.slug+'/')}>
    <div className="marketing-card-art" data-art-slot={'tool.'+tool.slug} aria-hidden="true"><div className="glyph-plate"><Icon name={tool.icon}/></div></div>
    <div className="marketing-card-copy">
      <span className="card-kicker">{tool.stage} / PluginLab</span>
      <h3>{tool.title}</h3>
      <p>{tool.description}</p>
    </div>
    <div className="marketing-card-foot"><span>Open tool</span><span aria-hidden="true">↗</span></div>
  </a>;
}

export function MarketingHome({link=direct,asset=direct}:{link?:Linker;asset?:Linker}) {
  const ordered = [...featuredOrder.map(id=>catalog.find(t=>t.slug===id)).filter((t):t is Tool=>!!t), ...catalog.filter(t=>!featuredOrder.includes(t.slug))];
  const nav = [['Tools','/tools/'],['Collections','/collections/pluginlab/'],['Templates','/templates/'],['Guides','/guides/'],['Resources','/resources/']];
  const more = [['Collections','Explore PluginLab','/collections/pluginlab/','blocks'],['Templates','Reusable starting points','/templates/','folder'],['Guides','Practical field notes','/guides/','check'],['Studio','Your local workspace','/studio/','network']];
  return <div className="marketing-home">
    <a className="skip" href="#main">Skip to content</a>
    <header className="marketing-header"><div className="shell marketing-header-inner">
      <Brand link={link} asset={asset}/>
      <nav aria-label="Primary navigation">{nav.map(([label,path])=><a key={path} href={link(path)}>{label}</a>)}</nav>
      <div className="marketing-header-actions"><ThemeSwitch/><a className="voltage-button primary-link" href={link('/studio/')}>Open Studio <span aria-hidden="true">→</span></a></div>
    </div></header>
    <main id="main">
      <section className="voltage-hero">
        <HeroSchematic asset={asset}/>
        <div className="shell voltage-hero-inner"><div className="voltage-copy">
          <div className="voltage-kicker"><i/> The plugin engineering platform</div>
          <h1>BUILD, INTEGRATE,<br/>AND DISTRIBUTE<br/><span>PLUGINS AT SCALE.</span></h1>
          <p>Browser-first tools to design, validate, integrate, test and distribute reusable AI workflows.</p>
          <div className="voltage-actions"><a className="voltage-button primary-link" href="#tool-grid">Explore tools <span aria-hidden="true">→</span></a><a className="voltage-button" href={link('/studio/')}>Open Studio <span aria-hidden="true">↗</span></a></div>
          <div className="stage-chips" aria-label="Workflow stages">{['Discover','Design','Build','Validate','Distribute'].map(s=><span key={s}>{s}</span>)}</div>
        </div></div>
      </section>
      <section className="shell marketing-tools" id="tool-grid" aria-labelledby="tool-heading">
        <div className="marketing-section-head"><h2 id="tool-heading"><span aria-hidden="true">▰</span> Explore PartnerLab tools</h2><span>{catalog.length} tools / Glyph previews</span></div>
        <fieldset className="pl-stage-filter"><legend>Find your next move</legend><div className="pl-stage-options">{["All","Discover","Design","Build","Validate","Distribute"].map((stage,i)=><label key={stage}><input type="radio" name="home-stage" value={stage} defaultChecked={i===0}/><span>{stage}</span></label>)}</div></fieldset><div className="marketing-grid">{ordered.map((tool,index)=><MarketingCard key={tool.slug} tool={tool} link={link} index={index} featured={index===0}/>)}</div>
      </section>
      <section className="shell marketing-more" aria-labelledby="more-heading"><h2 id="more-heading">More to explore</h2><div className="more-links">{more.map(([title,desc,path,icon])=><a key={path} href={link(path)}><Icon name={icon}/><span><strong>{title}</strong><small>{desc}</small></span><b aria-hidden="true">→</b></a>)}</div></section>
    </main>
    <footer className="footer"><div className="shell footer-inner"><span>PARTNERLAB / A MOONSHINE CAPITAL PROJECT</span><span>Browser-first tools · <a href={link('/resources/')}>Resources</a></span></div></footer>
  </div>;
}
