# Six Copper layouts

[Compare the six phone layouts](../previews/options.jpg). First light is the working version in the branch. The other five live in this review gallery only. The gallery reuses both pages from the local production build, including the contact download and the link to Pasture LLC.

| Design | What changes | What to check |
| --- | --- | --- |
| 01 First light | A small sunrise beside the portrait and name | Can you find the two contact actions at a glance? |
| 02 Field card | A wide, dark engraving and a rounded contact button | Does the larger landscape help you remember the card? |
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

Open the [gallery](http://127.0.0.1:3158/) or [compare two phone views](http://127.0.0.1:3158/#01+04?theme=dark&phone). Use the arrows to change designs and Escape to return. Compare appears from 800px up. On smaller screens, use the picker to switch one layout at a time. Choose System, Light or Dark. Copy link preserves the selected view for someone with access to the same server.

With EffectCraft CLI on PATH, run `npm run studies:boards` after exporting the gallery. The two folders in `out/proofs/` each contain a portable project, its Sources folder and a PNG. The phone sheet ends at the introduction. Desktop shows the full pages in the opposite theme. Keep the sources with each project when moving it.

## Revise a study

Change the SVG artwork in the matching VectorCraft file. Export to the neighboring SVG with two decimal places. The site engraving has [its own sources](../artwork/copper/). Adjust the study’s named rules in [studies.css](studies.css) and its structure in [gallery.mts](gallery.mts). Keep the two contact actions operable and verify the guide and return link. Repeat the phone, desktop and keyboard checks in [the change process](../../docs/changes.md).

If another layout becomes the default, move its essential markup, art and styles to the site. Update the gallery so the six-way comparison remains accurate. Keep the gallery scripts and unused styles outside the app and public assets.
