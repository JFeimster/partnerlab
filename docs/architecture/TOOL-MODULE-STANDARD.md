# Tool Module Standard

Each tool uses the following target structure:

tool-slug/
  index.ts
  tool.config.ts
  schema.ts
  types.ts
  engine.ts
  validation.ts
  defaults.ts
  components/
    Tool.tsx
    Inputs.tsx
    Results.tsx
    Preview.tsx
  exports/
  examples/
  content/
    overview.md
    instructions.md
    faq.md
  tests/
  README.md

Implementation files are created during development.

Pure domain logic must remain independent of route components.
Standalone and embedded experiences reuse the same tool.