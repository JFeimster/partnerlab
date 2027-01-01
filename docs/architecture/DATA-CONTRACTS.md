# Data contracts

Version 1.0.0 contracts live in `core/contracts/v1.ts`. They cover workflow requirements, plugin specifications, skills, recommendations, validation results, test cases and export packages.

Tool JSON documents contain `schemaVersion`, `kind` and `data`. The validator in `core/validators/contracts.ts` rejects unsupported versions, kinds, fields, invalid values and documents larger than 256 KB. Imports are data only and are never executed.

The builder's project.json contains its configuration, architecture recommendation and generated skill definition. The development package includes the same skill output as the SKILL.md Generator. The package is a starter scaffold requiring review.
