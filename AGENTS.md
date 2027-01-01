# PartnerLab Development Instructions

## Architecture

- Preserve one repository and one deployable application.
- Keep tools modular and independently distributable.
- Reuse shared components, contracts and engines.
- Maintain canonical registries rather than duplicate catalogs.
- Use a single implementation per tool across distribution modes.
- Keep browser-side processing as the default.
- Add external services only when justified and authorized.

## Security

- Never commit credentials, API keys or local environment files.
- Do not transmit sensitive tool inputs without explicit consent.
- Validate imported files and untrusted input.
- Do not promise funding approval or platform compatibility.

## Release

- Follow the operator's current Standing Development and Release Directive.
- Preserve existing working infrastructure.
- Use targeted validation appropriate to the change.
- External writes and deployments require applicable authorization.