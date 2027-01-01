# Creative production workspace

The sibling `PartnerLab Creative Production` folder holds the local creative workspace. Its `docs/WORKSPACE.md` describes the active layout, source inventory, and the static PNG renderer. It is outside this Git repository and is not deployed by the application.

The active Brand Masters v1.1 canonical mark and both wordmarks match the existing three files under `public/images/brand/` by SHA-256. Those public paths and their existing entries in `registry/assets.json` remain the website's canonical registered assets. Creative templates and example renders are drafts; this integration does not register or release them as approved artwork.

Run the local renderer from the repository root:

```powershell
python "../PartnerLab Creative Production/scripts/render_examples.py" --instance "../PartnerLab Creative Production/campaigns/example-instance.json" --out "../PartnerLab Creative Production/exports/my-draft.png"
```

The renderer uses the installed Playwright package and a locally installed Chrome or Edge, or the browser installed for Playwright. `PARTNERLAB_CHROMIUM` can specify an executable. It does not overwrite an existing output. It supports one static fixed-size profile as PNG per invocation. The HTML shells share a basic composition and require visual review; this is not a motion, vector, or artwork release engine. Inputs stay local.

The repository has artwork directories but no executable artwork release engine in the inspected checkout. Registration and release automation require separate implementation and approval. See the sibling workspace's source inventory and archive before modifying packaged masters.
