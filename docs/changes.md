# Changing the brand

Use one branch and one pull request per coherent change. The PR records the decision and the checks. Routine design and copy choices need no meeting or approval form.

## Decide what changed

The lead follows [AGENTS.md](../AGENTS.md), delegates named roles and asks each specialist to research their role first. A small edit can use an editor and a separate reviewer. Start with the person affected and the behavior they should see. For example, a business owner scanning an older card should still be able to save Andrew’s current contact.

Use Andrew’s latest public instructions for attribution. Use first-party sources for product names and URLs. The [App Store](https://apps.apple.com/us/app/yahoo-scout-ask-ai-search/id361071600), [Google Play](https://play.google.com/store/apps/details?id=com.yahoo.mobile.client.android.search) and [PellaPro listing](https://apps.apple.com/us/app/pellapro/id1632482375) are useful checks. A release announcement alone does not establish Andrew’s contribution. Leave unsupported features, results, clients and metrics out. Keep all private source material out of the public repo.

| Change | Edit first | Check before handoff |
| --- | --- | --- |
| Add or revise work | [Profile](../lib/profile.ts) | Confirm tense, scope and links. Compare HTML, Markdown, contact, metadata and agent summary. |
| Change a business example | [Workflows](../lib/workflows.ts) | Start from a real question or a clearly hypothetical example. Keep a useful next step and a working contact link. |
| Add a page | Its reader’s task and a link from an existing page | Give it a distinct title, canonical, Markdown route and alternate link. Update the [sitemap](../app/sitemap.ts), [index](../lib/formats.ts) and tests. |
| Retire content | Source record or route | Remove stale links, claims, schemas, screenshots and alternates together. Redirect moved URLs to a matching replacement. A genuinely deleted URL can return 404. Keep the printed root URL working. |
| Change style | A named token or component in [FigCraft](../design/Andrew-Fulton.figcraft) and [CSS](../app/globals.css) | Record why the existing element falls short. Compare both themes and a small phone against the [brand guide](design.md). Carry the change through affected artwork. |
| Change contact or print | [Profile](../lib/profile.ts) and [renderer](../design/cards/render.mts) | Check the visible email, mail link, vCard, both QR codes, share image and paper proof. Treat old cards as still in circulation. |
| Update dependencies | Package manifests and lockfiles | Check published versions, release notes and peer support. Use a clean install, `npm outdated`, `npm audit` and the [tool checks](agent-tools.md). Keep compatible upstream pins where required. |

## Verify

1. Run `npm ci`, `npx playwright install chromium webkit` and `npm run check`. Check the existing behavior before changing it. Add a failing test for a new behavior. Run `npm run quality`, `npm run mutate` and `npm run uml` for code changes with the [documented tools](agent-tools.md).
2. Start a production preview with `npm start`. Have an independent reviewer use the email link without sending, download the vCard and check [search discovery](search.md). Check phone and desktop, dark and light, keyboard focus, 200% text and reduced motion. Record the distinction between browser emulation and physical tests.
3. Refresh affected previews and creative assets. Inspect the output and the diff including media metadata, generated files and commit history. A public branch is visible even before merge.

## Rebuild the artwork

Run the commands below from the repository root as needed. The website build uses the checked-in exports. It needs none of the desktop design apps.

- Run `npm run previews` against a locally started production build to refresh the browser images. Compare them with the Website page in FigCraft and update its image layers at their native dimensions.
- Use FigCraft CLI 0.20 or newer. With Newsreader available, `figcraft-cli run design/figcraft.json --in design/Andrew-Fulton.figcraft` loads Geist from npm for this session, reports missing fonts and exports the system board. Check for zero missing families. Opening the native document directly also requires Geist. Its TTF files are in `node_modules/geist/dist/fonts/geist-sans/`.
- Change the illustration in VectorCraft. Export each theme with `vectorcraft-cli --safe-mode convert design/artwork/morning.vectorcraft public/morning.svg --decimals 2` and repeat for `dusk`. Keep the morning flock in a group named `Birds`.
- Run `npm run cards` to redraw the trim artwork and share image. With uv, `npm run proof` also writes the PDF. For the studio mockups and a digital QR check, use the [Blender instructions](../design/cards/studio/README.md).
- Run `npm run motion` with `anicraft-cli` and `effectcraft-cli` on PATH. [AniCraft](../design/motion/birds.anicraft) supplies 72 transparent frames. [EffectCraft](../design/motion/compose.mts) combines them with the still artwork. Check the first, middle and last frames for doubled birds or text collisions.

## Hand off and roll back

Use an Angular-style commit subject. In the PR, name the visitor problem, evidence, reviewer findings, test results, remaining limits and a rollback. Link the new previews. Leave it unmerged unless Andrew authorized publishing. A PR alone never authorizes printing, outreach, external listings or domain changes.

If a check fails before release, fix the branch or revert the affected commit there. For a released regression, prepare a revert of the merged change, including generated assets. Recheck both URLs and the QR destination, then follow the authorized release process.
