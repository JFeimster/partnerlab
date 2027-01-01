# Phase 01 release handoff

## Proposed integration

| Setting | Value |
| --- | --- |
| GitHub repository | JFeimster/partnerlab |
| Default branch | main |
| Repository root | PartnerLab |
| Vercel team | jason-feimsters-projects |
| Vercel project | partnerlab |
| Framework | Next.js |
| Preferred URL | https://partnerlab.vercel.app |
| Build | npm run build |
| Static export | out/ |

These settings are proposals. No remote repository, Vercel project, deployment or external release has been created by this phase. Connecting or publishing requires separate authorization.

## Validation

Run `npm ci`, `npm run typecheck`, `npm test`, `npm run build` and `npm run test:browser`. The browser check requires Chrome. The CI workflow runs these checks on future pull requests and pushes.

## Indexing

The default is noindex with a disallow-all robots policy. Set `NEXT_PUBLIC_SITE_URL` to the authorized HTTPS origin at build time if it differs from the preferred URL. Set `PARTNERLAB_INDEXING=enabled` only for an approved release. The sitemap then includes the public directory, collection, resources and active standalone tools. Planned tools and distribution routes remain noindex.

## Wix embeds

Use the full embed route for interactive tools. The desktop preset is 940 px wide and 1200 px high. Adjust the height for the tool and set the container width to 100% on mobile. Longer forms may need scrolling.

```html
<iframe
  src="https://partnerlab.vercel.app/embed/plugin-idea-validator/"
  title="PartnerLab Idea Validator"
  width="940"
  height="1200"
  style="width:100%;border:0"
  loading="lazy">
</iframe>
```

Use `/widget/[slug]/` for a compact presentation. Verify framing policies, downloads, clipboard access and mobile behavior on the actual host before publishing. Host and Wix settings have not been tested in production.

## Release review

- Review source changes and the lockfile for secrets and dependency issues.
- Confirm canonical origin and indexing settings.
- Verify standalone, embed and widget routes on the authorized host.
- Verify iframe permissions and content security policy on the target Wix page.
- Obtain authorization before creating remote resources or deploying.
