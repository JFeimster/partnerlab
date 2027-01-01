# PartnerLab — Voltage Brutalism / Phase 00

Primary product identity: PartnerLab. First collection: PluginLab. Build systems. Create leverage.

## System
- Public discovery: editorial-scale typography, asymmetric CSS bento, carbon backdrop, acid lime hero, paper and cyan contrast panels. Keep tiles purposeful and avoid oversized decorative gaps.
- Workspaces: persistent stage navigation where space permits, primary task pane, optional inspector. Mobile stacks panels in reading order. No gratuitous animation, glass, or faux telemetry.
- Standalone, embed and widget modes use the same ToolBody component. Embed width is fluid up to 940px; compact layout up to 520px. Support `?theme=light&mode=compact` on the local web server. Host iframe dimensions and permissions still need verification.
- Light mode uses readable dark ink on paper; primary lime uses dark labels. Print stylesheet removes navigation and decoration, includes sample labels.
- Typography: Space Grotesk display, DM Sans UI, IBM Plex Mono metadata. Fontsource packages install separately; offline preview uses system fallbacks. No font files bundled.
- Original modular vector mark and schematic are included. They are not third-party imagery, or finalized trademark clearance. SVG wordmark uses system text; use the live typographic wordmark in the application.

## Source of truth
`styles/tokens.css` and `registry/themes.json` define the selected visual system. The transferable theme in `assets/brand/guidelines/` is an export of the same definition. `registry/tools.json` and `registry/collections.json` identify planned items for design discovery, not production eligibility or approved content. All 12 tools are labeled planned.

## Selective reuse
Supplied theme registry v1.3.0: Voltage FinOS (signal hierarchy), Protocol Grid (technical structure), Punk Utility Brutalism (action contrast), Broker's Manifesto (asymmetry), Agency Signal (workspace clarity). Existing GitHub sources inspected in this conversation: Distilled Partner Hub (CSS grid spans and contrast), FundStack AI (display type and discoverability), FAB (editorial numbering), Prompt Vault (rail/inspector and registry discovery). No external source was copied wholesale. Existing article artwork remains separate; the collection schematic is original vector artwork.

## Scope boundary
Phase 00 contains functional navigation, directory filtering, theme switching, stage navigation and printing. All business inputs and outputs are read-only illustrative samples. No engine, auth, storage of project data, external API, analytics, paid service, deployment or Wix edits. Browser preference storage is limited to the theme. Phase 01 must implement real inputs, validation, project contracts and export engines before presenting any tool as functional.
