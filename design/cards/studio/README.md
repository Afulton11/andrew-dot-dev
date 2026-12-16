# Earlier landscape card mockups

Blender maps the 2100 × 1200 trim PNGs onto 3.5 × 2 inch cards with 0.46 mm matte stock. The active [Copper card](../copper/README.md) has its own artwork and [full-bleed proof](../../../output/pdf/pasture-card.pdf).

Start at the repo root. Put `blender` on your PATH or set `BLENDER` to its executable. We used Blender 5.2.3 LTS, macOS `sips` and Swift with Apple Vision. Omit `--metal` to render the portrait on the CPU. Grain can vary by device.

After changing the artwork, run `npm run cards` first. These commands replace the two JPEGs and leave the large renders and packed scene in a temporary directory.

```sh
cd design/cards
out=$(mktemp -d)
./studio/render front.png back.png "$out/pasture.png" \
  --layout editorial --width 2880 --samples 64 --blend "$out/pasture.blend"
./studio/render front.png simple.png "$out/pasture-simple.png" \
  --layout portrait --width 1920 --samples 64 --metal
sips --resampleWidth 1440 -s format jpeg -s formatOptions 91 "$out/pasture.png" --out pasture.jpg
sips --resampleWidth 1080 -s format jpeg -s formatOptions 91 "$out/pasture-simple.png" --out pasture-simple.jpg
swift studio/decode.swift --expect https://andrewfulton.dev/ \
  back.png simple.png pasture.jpg pasture-simple.jpg
```

For a quick framing check, use `--width 1080 --samples 1` and inspect the PNG. Before ordering, scan a physical proof at actual size and check the email and URL by eye.
