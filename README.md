# PartnerLab

PartnerLab is a browser-first engineering toolkit by Moonshine Capital. Phase 04 provides twelve functional PluginLab tools within the existing Voltage Brutalism application.

## Run locally

Use Node.js 24 LTS where available. The package supports Node.js 20.9 or newer.

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. To build the static application, run `npm run build`. The exported site is in `out/`.

## Tools

- Idea Validator assesses workflow preparation and identifies blockers.
- Architecture Advisor recommends a starting architecture from declared requirements.
- Plugin Builder generates a development starter package.
- SKILL.md Generator produces validated, escaped Markdown with YAML frontmatter.
- Testing Lab records synthetic scenarios and manually observed results.

Each active tool works at `/tools/[slug]/`, `/embed/[slug]/` and `/widget/[slug]/`. All twelve modules are active. Studio connects active tools with browser-local projects, explicit field handoffs, staged review, JSON import/export and ZIP starter packages. Open `/studio/` to create or resume work, or `/studio/projects/` to manage saved projects.

- Readiness Assessment scores self-reported preparation.
- ROI Calculator estimates time value, net costs and payback using user assumptions.

- Template Library provides nine editable industry starters, compatible project JSON and starter ZIPs.
- Instruction Inspector flags heuristic coverage gaps and potential risks without executing instructions.
- Explore `/templates/`, `/guides/`, `/downloads/` and `/resources/`. ResourceGrid references are curated from verified public repository records. Existing workspace schema is unchanged.

- MCP Integration Planner models declared external operations and permissions without execution.
- Architecture Visualizer explores interactive logical nodes and approval gates.
- Distribution Planner creates review checklists and downloadable collection/tool scaffolds. Studio panels use project context without changing the saved schema; planner edits are session-local.

## Validation

```powershell
npm run typecheck
npm test
npm run build
npm run test:browser
```

The browser check serves the static export on localhost and requires Google Chrome. Set `PARTNERLAB_BROWSER_CHANNEL` to another installed Playwright browser channel when needed. The browser check does not deploy anything.

## Data handling

Standalone tool inputs stay in the current browser session. Studio stores up to eight projects locally; exports are portable, unencrypted files. Avoid credentials and confidential records. JSON imports are limited to supported versioned documents and 256 KB. Imported instructions are treated as text. Generated packages require human review and do not guarantee installation or platform approval.

## Release preparation

See [Phase 01 release handoff](docs/deployment/PHASE-01-HANDOFF.md) for the proposed GitHub and Vercel configuration, indexing controls and Wix embedding guidance. No external release is included in Phase 01.
