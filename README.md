# PartnerLab

PartnerLab is a browser-first engineering toolkit by Moonshine Capital. Phase 01 provides five independent PluginLab tools within the existing Voltage Brutalism application.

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

Each active tool works at `/tools/[slug]/`, `/embed/[slug]/` and `/widget/[slug]/`. The seven remaining modules are labeled planned. Studio provides navigation between tools. Persistent projects remain planned.

## Validation

```powershell
npm run typecheck
npm test
npm run build
npm run test:browser
```

The browser check serves the static export on localhost and requires Google Chrome. Set `PARTNERLAB_BROWSER_CHANNEL` to another installed Playwright browser channel when needed. The browser check does not deploy anything.

## Data handling

Tool inputs stay in the current browser session. JSON imports are limited to supported versioned documents and 256 KB. Imported instructions are treated as text. Generated packages require human review and do not guarantee installation or platform approval.

## Release preparation

See [Phase 01 release handoff](docs/deployment/PHASE-01-HANDOFF.md) for the proposed GitHub and Vercel configuration, indexing controls and Wix embedding guidance. No external release is included in Phase 01.
