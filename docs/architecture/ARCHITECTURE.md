# PartnerLab Architecture

## Model

Modular monolith with monorepo-ready boundaries.

## Ownership

- app: website routes and distribution shells
- tools: independent feature implementations
- collections: product family organization
- studio: shared multi-tool workflows and project state
- core: reusable domain logic and contracts
- components: shared presentation
- registry: canonical machine-readable metadata
- distribution: reusable marketing and publication packages
- assets: original production assets
- public: optimized deployable assets
- integrations: external system adapters
- config: runtime configuration
- docs: architecture, decisions and operating documentation

## Deployment

Local development -> GitHub -> Vercel

GitHub is the version-controlled source of truth.
Vercel builds the authorized repository revision.

## Distribution

Standalone, embed, widget, studio, campaign, download and print
experiences consume the same registered tool implementations.

## Initial constraints

No authentication, database or paid API dependencies are required
for the initial browser-first implementation.