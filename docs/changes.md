# Changing the brand

Use one branch and one pull request per coherent change. The PR records the decision and the checks. Routine design and copy choices need no meeting or approval form.

## Decide what changed

The lead follows [AGENTS.md](../AGENTS.md), delegates named roles and asks each specialist to research their role first. A small edit can use an editor and a separate reviewer. Start with the person affected and the behavior they should see. For example, a business owner scanning an older card should still be able to save Andrew’s current contact.

Use Andrew’s latest public instructions for attribution. Use first-party sources for product names and URLs. The [App Store](https://apps.apple.com/us/app/yahoo-scout-ask-ai-search/id361071600), [Google Play](https://play.google.com/store/apps/details?id=com.yahoo.mobile.client.android.search) and [PellaPro listing](https://apps.apple.com/us/app/pellapro/id1632482375) are useful checks. A release announcement alone does not establish Andrew’s contribution. Leave unsupported features, results, clients and metrics out. Keep all private source material out of the public repo.

| Change | Edit first | Check before handoff |
| --- | --- | --- |
| Add or revise work | [Profile](../lib/profile.ts) | Confirm tense, scope and links. Compare HTML, Markdown, contact, metadata and agent summary. |
| Change the business invitation | [Profile](../lib/profile.ts) | Check that the single link below the question opens [Pasture LLC](https://www.builtbypasture.com/) directly. Compare its destination with the Markdown, agent index and organization record. |
| Add a page | Its reader’s task and a link from an existing page | Give it a distinct title, canonical, Markdown route and alternate link. Update the [sitemap](../app/sitemap.ts), [index](../lib/formats.ts) and tests. |
| Retire content | Source record or route | Remove stale links, claims, schemas, screenshots and alternates together. Redirect moved URLs to a matching replacement. A genuinely deleted URL can return 404. Keep the printed root URL working. |
| Change style | A named token or component in [FigCraft](../design/Andrew-Fulton.figcraft) and [CSS](../app/globals.css) | Record why the existing element falls short. Compare both themes and a small phone against the [brand guide](design.md). Carry the change through affected artwork. |
| Change contact or print | [Profile](../lib/profile.ts) and [Copper artwork](../design/cards/copper/README.md) | Check the visible email, mail link, vCard, QR destination, share image and paper proof. Update outlined lettering by hand. Treat old cards as still in circulation. |
| Update dependencies | Package manifests and lockfiles | Check published versions, release notes and peer support. Use a clean install, `npm outdated`, `npm audit` and the [tool checks](agent-tools.md). Keep compatible upstream pins where required. |

## Verify

1. Run `npm ci`, `npx playwright install chromium webkit` and `npm run check`. Check the existing behavior before changing it. Add a failing test for a new behavior. Run `npm run quality`, `npm run mutate` and `npm run uml` for code changes with the [documented tools](agent-tools.md).
2. Start a production preview with `npm start`. Have an independent reviewer use the email link without sending, download the vCard and check [search discovery](search.md). Check phone and desktop, dark and light, keyboard focus, 200% text and reduced motion. Record the distinction between browser emulation and physical tests.
3. Refresh affected previews and creative assets. Inspect the output and the diff including media metadata, generated files and commit history. A public branch is visible even before merge.

## Review a new layout

Use [02 Field card](../design/previews/mobile.png) as the baseline in the [local gallery](../design/studies/README.md). Compare how quickly a visitor can recognize Andrew, save his contact and find the link to Pasture LLC. Check keyboard switching in both panes, oversized text at 320px and 944px, and the light and dark thumbnails. Keep alternatives in the gallery. Ship one layout on the website.

## Rebuild the artwork

Run the commands below from the repository root as needed. The website build uses the checked-in exports. It needs none of the desktop design apps.

- Run `npm run previews` against a production build on port 3000 to capture the profile and social image. For a different port, append `-- http://127.0.0.1:PORT/`. Refresh the browser reference layers in FigCraft at native size. Use `npm run studies` and `npm run studies:boards` for gallery and EffectCraft exports.
- Use FigCraft CLI 0.20 or newer. From the repository root, run `mkdir -p out` and `figcraft-cli run design/figcraft.json --in design/Andrew-Fulton.figcraft --out out/check.figcraft --strict`. This loads [the typefaces](../design/fonts/README.md) for this session and exports the system board. Verify zero missing families and check the italic and bold samples.
- For the profile, edit [the Iowa fields](../design/artwork/copper/iowa-fields.vectorcraft) in VectorCraft. Run `vectorcraft-cli --safe-mode convert design/artwork/copper/iowa-fields.vectorcraft public/iowa-fields.svg --decimals 2`. Preserve the group and object IDs in [the SVG](../public/iowa-fields.svg), including `Swallow1`, `Swallow2` and `Swallow3`. The [Field card header](../app/field-card.tsx) uses them to move the birds while the sun and fields stay still.
- Only the gallery’s 01 First light uses the smaller engraving. Export it with `vectorcraft-cli --safe-mode convert design/artwork/copper/rise-day.vectorcraft design/studies/rise-day.svg --decimals 2` and repeat for `rise-night`. Keep the [three swallows](../design/studies/first-light.svg) separate so the fields stay still. Check the study with reduced motion enabled.
- Run `npm run proof` with uv to regenerate the [Copper proof](../output/pdf/pasture-card.pdf) directly from the two outlined SVGs. Inspect the 600 ppi faces before and after trimming. Scan the QR, then compare the downloaded contact with the visible email. For foil, see the [finishing notes](../design/cards/copper/README.md).
- The historical landscape cards use `npm run cards` and the [Blender instructions](../design/cards/studio/README.md). Their motion study uses `npm run motion` with AniCraft and EffectCraft on PATH. Neither command changes Copper’s proof or the website share image.

## Hand off and roll back

Use an Angular-style commit subject. In the PR, name the visitor problem, evidence, reviewer findings, test results, remaining limits and a rollback. Link the new previews. Leave it unmerged unless Andrew authorized publishing. A PR alone never authorizes printing, outreach, external listings or domain changes.

If a check fails before release, fix the branch or revert the affected commit there. For a released regression, prepare a revert of the merged change, including generated assets. Recheck the [public URLs](search.md#check-a-release), business link and QR destination, then follow the authorized release process.
