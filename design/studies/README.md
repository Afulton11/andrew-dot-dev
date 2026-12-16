# Six Copper layouts

The site uses [02 Field card](../previews/mobile.png). [Compare all six phone layouts](../previews/options.jpg) to see how the same profile reads in each design. The gallery reuses the homepage from the local production build, including the contact download and the link to Pasture LLC.

| Design | What changes | What to check |
| --- | --- | --- |
| 01 First light | A small sunrise beside the portrait and name | Can you find the two contact actions at a glance? |
| 02 Field card | Iowa fields span the dark header above a rounded Save contact button | Can you see the landscape and both contact actions on a small phone? |
| 03 Letterpress | Centered portrait, wheat, serif text and an italic question | Does it feel like a personal note? |
| 04 Portrait | A larger photograph on copper, with a separate contact panel | Do you recognize Andrew after meeting him? |
| 05 Directory | A monogram, strong sans serif type and expandable work entries | Can you find the work you care about? |
| 06 Crossing | A broad introduction and a view of the High Trestle Bridge | Does the Iowa scene make a natural pause before Experience? |

## Run the comparison

After `npm run check`, start `npm start` in one terminal. In another, run these commands from the repository root.

```sh
npm run studies -- http://127.0.0.1:3000/
python3 -m http.server 3158 --bind 127.0.0.1 --directory out/copper
```

Open the [gallery](http://127.0.0.1:3158/) or [compare Field card with First light](http://127.0.0.1:3158/#02+01?theme=dark&phone). Use the arrows to change designs and Escape to return. Compare appears from 800px up. On smaller screens, use the picker to switch one layout at a time. Choose System, Light or Dark. Copy link preserves the selected view for someone with access to the same server.

With EffectCraft CLI on PATH, run `npm run studies:boards` after exporting the gallery. The two folders in `out/proofs/` each contain a portable project, its Sources folder and a PNG. The phone sheet ends at the introduction. Desktop shows the full pages in the opposite theme. Keep the sources with each project when moving it.

## Revise a study

For Field card, edit the [site header](../../app/field-card.tsx) and follow the [artwork instructions](../../docs/changes.md#rebuild-the-artwork). Those instructions also cover the smaller First light engraving, which appears only in the gallery.

For the bridge, wheat or initials, edit the matching VectorCraft file and export the neighboring SVG with two decimal places. Adjust the study’s named rules in [studies.css](studies.css) and its structure in [gallery.mts](gallery.mts). Keep both contact actions operable and check that Visit Pasture LLC links directly to the business site in all six layouts. Repeat the phone, desktop and keyboard checks in [the change process](../../docs/changes.md).

If another layout becomes the default, move its essential markup, art and styles to the site. Update the gallery so the six-way comparison remains accurate. Keep the gallery scripts and unused styles outside the app and public assets.
