# Andrew Fulton and Pasture LLC

A visitor who has just met Andrew should recognize his face, remember the conversation and have his email within reach. [First light](../design/previews/mobile.png) borrows the cream paper, dark ink and copper details of the [Copper card](../design/cards/copper/studio.jpg). A small engraving of Iowa fields leaves room for Andrew’s own words.

> What would you do for every customer if you had the time?

## Voice

Write in the first person on the personal site. Andrew is a husband and dad in Ankeny, Iowa. “Applied AI Engineer” is the work he offers through [Pasture LLC](https://carewithpasture.com/). His role at Yahoo belongs in Experience.

Start with a job someone did recently. Ask where they waited, repeated a step or had to fix a mistake. Show how to test a simpler process, software or AI against the same job. Let readers know when an example is hypothetical. Check all claims about work, clients and results with [the change process](changes.md).

[Copyfolio’s examples](https://blog.copyfol.io/personal-brand-examples) informed the choice to carry a recognizable face and a single voice across the site. Leave the business site room to explain the company’s services in its own voice.

## Copper on screen

The [stylesheet](../app/globals.css) defines the website. The [FigCraft file](../design/Andrew-Fulton.figcraft) pairs a [system board](../design/previews/system.png) with phone layouts in both appearances, outlined card faces and browser captures. The name, role, question, contact labels, portrait and illustrations are editable on each phone frame. The prose and controls underneath are browser references. Edit the actual content in [the profile](../lib/profile.ts) and [workflow example](../lib/workflows.ts).

| Purpose | CSS token | Day | Night |
| --- | --- | --- | --- |
| Reading surface | `--paper` | #F8F3E7 | #141D1B |
| Headings and name | `--ink` | #141D1B | #FCF1D5 |
| Body | `--text` | #2E3733 | #E5DFCE |
| Secondary links | `--subtle` | #5B5E54 | #C1BBAC |
| Actions and focus | `--accent` | #783D1A | #E5AD79 |
| Text on filled buttons | `--on-accent` | #FFF8E9 | #141D1B |
| Dividers and portrait rim | `--rule` | #CAB79E | #6D573F |

- Keep one column up to 36rem wide with 1.25rem phone margins. At 320 × 568 and normal text size, keep the name, role, email, Save contact and the question on screen. Allow them to stack at larger sizes.
- Set the name and headings in Newsreader at weight 440. Use Manrope at 485 for body text, 1.04rem with 1.58 line spacing. Below 22rem, use 1rem with 1.5 line spacing. Check the actual lines and punctuation at phone size. [Steve Jobs on typography](https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says) informed this check.
- Underline links in prose. Give contact actions visible labels, high contrast, keyboard focus and at least 44px of height. Save contact downloads the vCard without a sign-in. See [Don Norman on signifiers](https://jnd.org/signifiers-not-affordances/) and [Nielsen’s recognition principle](https://www.nngroup.com/articles/ten-usability-heuristics/).
- Keep the reading surface and primary action opaque. Reserve translucent details for decorative edges or the comparison viewer. Recheck [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) on the rendered surface in each appearance. [Figma’s glass examples](https://www.figma.com/resource-library/glassmorphism/) and [NN/g’s legibility guidance](https://www.nngroup.com/articles/glassmorphism/) informed that limit.
- Follow system appearance. Only the three swallows move in the engraving. They glide once, settle by 4.08 seconds and stay still with reduced motion. Keep the sun and fields fixed. The [trend survey](https://www.figma.com/resource-library/web-design-trends/) informed the range of [six studies](../design/studies/README.md). [Dieter Rams’ design principles](https://www.vitsoe.com/us/about/good-design) informed the restraint of the default.

## Business card

Use Copper 07. The [front](../design/cards/copper/front.svg) names Andrew, his role and Pasture LLC. The [back](../design/cards/copper/back.svg) prints the website and email next to a QR code for `https://andrewfulton.dev/`. Preserve its [four-module quiet zone](https://www.qrcode.com/en/howto/code.html) and the printed URL.

The [two-page RGB proof](../output/pdf/pasture-card.pdf) includes ⅛ inch of bleed per edge for a [3½ × 2 inch card](https://www.moo.com/us/business-cards/standard-size). The [studio view](../design/cards/copper/studio.jpg) simulates foil. Follow the [finishing notes](../design/cards/copper/README.md) before ordering.

[Henry Dreyfuss’s work on human dimensions](https://www.cooperhewitt.org/exhibitions/beautiful-users/) suggests a practical test. Hold a print at actual size in ordinary room light. Read the email, scan on two phones and save the contact. The older landscape cards and motion study remain in the repository for reference.
