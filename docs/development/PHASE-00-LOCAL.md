# Phase 00 local review

The existing scaffold is preserved. New files are installed; exactly empty scaffold arrays in the four registries (tools, collections, themes, assets) may be populated. Their previous bytes are backed up outside the project. Any other conflicting file stops installation before changes. Existing AGENTS.md, README.md and design-system roadmap remain intact. See VOLTAGE-BRUTALISM.md for the Phase 00 extension.

## Fast visual review
Open `preview/index.html` in a browser. It is a dependency-free static snapshot generated from the same React component markup and CSS. Navigation, filtering, theme toggling and print work via the shared browser script. No React runtime or font files are shipped in the preview. The included generator serializes the shared stateless JSX for this offline snapshot; it is not a Next.js build. Run `npm run preview:build` after dependencies are installed to regenerate it. External links open their actual URLs. For query-string embed tests use the local server below.

## Local Next.js application
With Node.js 24 LTS recommended (minimum 20.9) and npm, run in the PartnerLab root:

```powershell
npm install
npm run typecheck
npm run build
npm run dev
```

Then open http://localhost:3000. The package registry was unavailable in the delivery environment; there is no fabricated package-lock.json, and the Next build and real React typecheck remain unverified until dependencies resolve locally. Keep the generated lockfile after successful install. The pinned-major ranges are intended to resolve a supported Next 16/React 19 toolchain; review any reported install/security issue before proceeding. The static output is `out/` after build. No Git or deployment operations are included.

## Distribution
`/tools/`, `/collections/pluginlab/`, `/studio/`, `/studio/{step}/`, `/tools/{slug}/`, `/embed/{slug}/`, `/widget/{slug}/`, `/print/{slug}/`, `/resources/`. The UI preview is noindex. Future production must deliberately switch indexing policy when actual tools are ready. Layout examples use the shared components, not parallel tool implementations. There is no backend, external data transmission, or live plugin execution.

## Optional offline HTTP preview
`node scripts/development/serve-preview.cjs` serves the static snapshot at http://127.0.0.1:4173. Only binds localhost. For ordinary review the HTML opens directly with no Node needed.
