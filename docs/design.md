# Andrew Fulton and Pasture LLC

Someone who has just met Andrew should recognize him, remember the conversation and know how to reach him. The [profile](../design/previews/mobile.png) and [card](../design/cards/pasture.jpg) share the same Iowa horizon and the same question.

> What would you do for every customer if you had the time?

## Voice

Write as Andrew. Start with a job someone did recently. Ask where they waited, repeated a step or had to fix a mistake. Give one concrete way to test whether a simpler process, software or AI would help. Make it easy to answer with a sentence.

“Applied AI Engineer” describes Andrew’s work to a business owner. Keep his specific job title with Yahoo. Pasture LLC is his business. Show curiosity about what owners face, including work they rarely have time to do. Never turn an example into a client story or an interest into a product announcement.

[Copyfolio’s profiles](https://blog.copyfol.io/personal-brand-examples) informed the use of a recognizable face and a consistent voice across formats. The question and the field illustration do more here than a list of services.

## Screen

Use [the stylesheet](../app/globals.css) for the implemented values. The [FigCraft source](../design/Andrew-Fulton.figcraft) contains editable components, two color modes, text styles, the card layouts and a separate page of browser captures. The [system preview](../design/previews/system.png) shows the key decisions together.

| Purpose | CSS token | Day | Night |
| --- | --- | --- | --- |
| Reading surface | `--paper` | #FAFAF6 | #111D19 |
| Headings and names | `--ink` | #162F28 | #F1F5EC |
| Body | `--text` | #374940 | #D1DBD4 |
| Secondary links | `--subtle` | #50645C | #ADC1B7 |
| Actions and focus | `--accent` | #116248 | #95DBB6 |
| Dividers | `--rule` | #D9E1D9 | #33483D |
| Sky behind the title | `--sky` | #F6F3E6 | #1C302C |

- Keep a single reading column up to 35rem with 1.25rem side margins on phones. Preserve the small portrait, name and role above the ridge. Leave the email readable and “Save contact” visible on a 320 × 568 screen at normal text size.
- Use Newsreader for the name and headings, Geist for the text and actions. The base text is 1.04rem on a 1.6 line height. The name ranges from 1.65rem to 2.65rem. Allow wrapping when a reader enlarges the text. [Steve Jobs’ account of studying type](https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says) informed the attention to spacing on both paper and screen.
- Keep inline links underlined, action labels visible, keyboard focus clear and standalone controls at least 44px tall. The email works without an app account. This applies [Don Norman’s work on signifiers](https://jnd.org/signifiers-not-affordances/) and [Nielsen’s recognition principle](https://www.nngroup.com/articles/ten-usability-heuristics/).
- Use translucency for the portrait rim and Save contact surface over known backgrounds. Keep body text on solid paper. Even the secondary link on paper exceeds 6 to 1 contrast in both themes. Recheck composites and focus states against [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) after palette changes. See [Figma on glass](https://www.figma.com/resource-library/glassmorphism/) and [NN/g on legibility](https://www.nngroup.com/articles/glassmorphism/).
- Respect system appearance and reduced motion. The only moving control shifts one pixel on hover or press over 140ms. Keep the [animated card](../design/motion/pasture.mp4) off the site. [Figma’s trend survey](https://www.figma.com/resource-library/web-design-trends/) informed the theme variations. [Dieter Rams’ principles](https://www.vitsoe.com/us/about/good-design) informed the decision to leave the reading surface alone.

## Cards

Use the [question back](../design/cards/back.png) after talking with an owner. Use the [contact-only back](../design/cards/simple.png) for a general introduction. Both pair with [one front](../design/cards/front.png). Keep the address in text even when the QR works.

The QR goes straight to `https://andrewfulton.dev/`. Leave its [four-module quiet zone](https://www.qrcode.com/en/howto/code.html) clear. Both faces are 2100 × 1200 pixels at trim, 600 pixels per inch on a [US 3½ × 2 inch card](https://www.moo.com/us/business-cards/standard-size). The [two-page RGB proof](../output/pdf/pasture-card.pdf) includes ⅛ inch of bleed on each edge and uses the question back.

[Henry Dreyfuss’s work on human dimensions](https://www.cooperhewitt.org/exhibitions/beautiful-users/) suggests the final test. Hold a proof printed at actual size. Can you read the email in room light and scan the code in one hand? Try another phone and check the printer’s stock, bleed and color requirements before ordering. A mockup simulates paper and lighting.
