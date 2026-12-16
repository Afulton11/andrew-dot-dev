# /// script
# requires-python = ">=3.11"
# dependencies = ["fonttools==4.65.0", "Brotli==1.2.0"]
# ///
"""Make the site's pinned Latin faces available to FigCraft CLI."""

from pathlib import Path
from shutil import copyfile

from fontTools.ttLib import TTFont

target = Path(__file__).resolve().parent
packages = target.parents[1] / "node_modules" / "@fontsource-variable"

for package, style in [("manrope", "normal"), ("newsreader", "normal"), ("newsreader", "italic")]:
    home = packages / package
    face = TTFont(home / "files" / f"{package}-latin-wght-{style}.woff2")
    face.flavor = None
    face.recalcTimestamp = False
    # The CLI matches by family, including the default axis label in the webfonts.
    family = package.capitalize()
    variant = "Italic" if style == "italic" else "Regular"
    for record in face["name"].names:
        if record.nameID in (1, 16, 21):
            record.string = family.encode(record.getEncoding())
        elif record.nameID in (2, 17, 22):
            record.string = variant.encode(record.getEncoding())
        elif record.nameID == 4:
            record.string = f"{family} {variant}".encode(record.getEncoding())
    face.save(target / f"{package}-{style}.ttf")
    copyfile(home / "LICENSE", target / f"{package}-license.txt")
