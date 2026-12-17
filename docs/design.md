# Andrew Fulton and Pasture LLC

A visitor who has just met Andrew should recognize his face and find his email on the first screen. [02 Field card](../design/previews/mobile.png) keeps the original site’s narrow column and borrows the cream, dark green and copper of the [Copper business card](../design/cards/copper/studio.jpg). The portrait, name and role sit above a wide view of Iowa fields. Email and Save contact sit directly below.

> What would you do for every customer if you had the time?

## Voice

Write in the first person on the personal site. Andrew is a husband and dad in Ankeny, Iowa. “Applied AI Engineer” describes the work he offers through Pasture LLC. His role at Yahoo belongs in Experience.

Explain how Andrew helps local businesses use AI. Follow the question with one [Visit Pasture LLC](https://carewithpasture.com/) link. Keep the company name in the preceding paragraph as plain text. The [link label should name its destination](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html).

Start the Pella entry with “I briefly led full-stack development on PellaPro” and describe Andrew’s contribution to Avanti separately. Check claims about work, clients and results with [the change process](changes.md).

[Copyfolio’s examples](https://blog.copyfol.io/personal-brand-examples) informed the choice to carry a recognizable face and a single voice across the site. Leave the business site room to explain the company’s services in its own voice.

## Copper on screen

The [stylesheet](../app/globals.css) defines the website. The [FigCraft file](../design/Andrew-Fulton.figcraft) pairs a [system board](../design/previews/system.png) with phone layouts in both appearances, outlined card faces and browser captures. The name, role, question, contact labels, portrait and illustrations are editable on each phone frame. The prose and controls underneath are browser references. Edit the actual content in [the profile](../lib/profile.ts).

| Purpose | CSS token | Day | Night |
| --- | --- | --- | --- |
| Page background | `--paper` | #F8F3E7 | #0F1715 |
| Headings and question | `--ink` | #141D1B | #FCF1D5 |
| Body | `--text` | #2E3733 | #E5DFCE |
| Secondary links | `--subtle` | #5B5E54 | #C1BBAC |
| Actions and focus | `--accent` | #783D1A | #E5AD79 |
| Text on filled buttons | `--on-accent` | #FFF8E9 | #141D1B |
| Dividers | `--rule` | #CAB79E | #6D573F |

- Keep the profile header dark in both themes. Use #151E1B behind the name (#FCF1D5) and role (#EFB281). Give the portrait a #BC905E rim and let the fields span the full header.
- Keep one column up to 35rem wide with 1.25rem phone margins. At 320 × 568 and normal text size, keep the name, role, email, Save contact and the question on screen. Allow them to stack at larger sizes.
- Set the name and headings in Newsreader at weight 440. Use Manrope at 485 for body text, 1.04rem with 1.58 line spacing. Below 22rem, use 1rem with 1.5 line spacing. Check the actual lines and punctuation at phone size. [Steve Jobs on typography](https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says) informed this check.
- Underline links in prose. Give contact actions visible labels, high contrast, keyboard focus and at least 44px of height. Save contact downloads the vCard without a sign-in. See [Don Norman on signifiers](https://jnd.org/signifiers-not-affordances/) and [Nielsen’s recognition principle](https://www.nngroup.com/articles/ten-usability-heuristics/).
- Keep the reading surface and primary action opaque. Reserve translucent details for decorative edges or the comparison viewer. Recheck [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) on the rendered surface in each appearance. [Figma’s glass examples](https://www.figma.com/resource-library/glassmorphism/) and [NN/g’s legibility guidance](https://www.nngroup.com/articles/glassmorphism/) informed that limit.
- Follow system appearance. Keep the sun and fields fixed. The three swallows glide once and settle by 4.03 seconds. With reduced motion, keep the entire scene still.

[Figma’s trend survey](https://www.figma.com/resource-library/web-design-trends/) informed the [six studies](../design/studies/README.md). [Dieter Rams’ design principles](https://www.vitsoe.com/us/about/good-design) informed the decision to keep one short column.

### Footer

The footer is the area below the main content. [Therese Fessenden at Nielsen Norman Group](https://www.nngroup.com/articles/footers/) found that readers often look there for contact information. On a [small phone](../design/previews/short.png), the email address has scrolled out of view by the end of Experience. “Email me” opens the same address there. Keep the full address and Save contact at the top.

Follow the email link with LinkedIn, GitHub and Profile in Markdown. Underline the labels so they look clickable without a mouse. Only the two external profiles get arrows. Keep each link at least 44px tall. Use one row on [desktop](../design/previews/desktop.png), two columns on [phones](../design/previews/mobile.png) and a single column when enlarged text needs the room.

Place `footer` after `main` so screen readers can [jump to the footer](https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/contentinfo.html). In FigCraft, the four labels use the editable `Profile/Footer` style. Keep the divider and icons in the browser reference layer.

## Business card

Use Copper 07. The [front](../design/cards/copper/front.svg) names Andrew, his role and Pasture LLC. The [back](../design/cards/copper/back.svg) prints the website and email next to a QR code for `https://andrewfulton.dev/`. Preserve its [four-module quiet zone](https://www.qrcode.com/en/howto/code.html) and the printed URL.

The [two-page RGB proof](../output/pdf/pasture-card.pdf) includes ⅛ inch of bleed per edge for a [3½ × 2 inch card](https://www.moo.com/us/business-cards/standard-size). The [studio view](../design/cards/copper/studio.jpg) simulates foil. Follow the [finishing notes](../design/cards/copper/README.md) before ordering.

[Henry Dreyfuss’s work on human dimensions](https://www.cooperhewitt.org/exhibitions/beautiful-users/) suggests a practical test. Hold a print at actual size in ordinary room light. Read the email, scan on two phones and save the contact. The older landscape cards and motion study remain in the repository for reference.
