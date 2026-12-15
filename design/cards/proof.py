# /// script
# requires-python = ">=3.11"
# dependencies = ["reportlab==5.1.3"]
# ///
"""Combine the full-bleed artwork into a two-page RGB print proof."""

from pathlib import Path

from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas

here = Path(__file__).resolve().parent
output = here.parents[1] / "output" / "pdf" / "pasture-card.pdf"
output.parent.mkdir(parents=True, exist_ok=True)

# A point is 1/72 inch. Trim to 3.5 by 2 inches with 1/8 inch of bleed.
page = (270, 162)
pdf = Canvas(
    str(output), pagesize=page, invariant=True,
    trimBox=(9, 9, 261, 153), bleedBox=(0, 0, *page),
)
pdf.setTitle("Andrew Fulton | Pasture LLC")
pdf.setAuthor("Pasture LLC")
for face in ("front", "back"):
    image = ImageReader(str(here / "bleed" / f"{face}.png"))
    if image.getSize() != (2250, 1350):
        raise ValueError(f"{face} must be a full-bleed 600 ppi export")
    pdf.drawImage(image, 0, 0, width=page[0], height=page[1])
    pdf.showPage()
pdf.save()
print(output)
