# /// script
# requires-python = ">=3.11"
# dependencies = ["reportlab==5.1.3", "resvg-py==0.5.0"]
# ///
"""Render both sides of the Copper card as a 600 ppi RGB print proof."""

from io import BytesIO
from pathlib import Path
from xml.etree import ElementTree

from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas
from resvg_py import svg_to_bytes

here = Path(__file__).resolve().parent
output = here.parents[1] / "output" / "pdf" / "pasture-card.pdf"
output.parent.mkdir(parents=True, exist_ok=True)

# A point is 1/72 inch. Trim to 3.5 by 2 inches with 1/8 inch of bleed.
page = (270, 162)
pdf = Canvas(
    str(output), pagesize=page, invariant=True,
    trimBox=(9, 9, 261, 153), bleedBox=(0, 0, *page),
)
pdf.setTitle("Andrew Fulton | Pasture LLC | Copper")
pdf.setAuthor("Pasture LLC")
for face in ("front", "back"):
    svg = ElementTree.parse(here / "copper" / f"{face}.svg").getroot()
    if svg.get("viewBox") != "0 0 700 400":
        raise ValueError(f"Check the Copper {face} trim before extending the bleed")
    # Expose the extra 25 units of paper on each edge without scaling the art.
    svg.attrib.update(width="3.75in", height="2.25in", viewBox="-25 -25 750 450")
    png = svg_to_bytes(
        svg_string=ElementTree.tostring(svg, encoding="unicode"),
        dpi=600, skip_system_fonts=True,
    )
    image = ImageReader(BytesIO(png))
    if image.getSize() != (2250, 1350):
        raise ValueError(f"{face} must be a full-bleed 600 ppi export")
    pdf.drawImage(image, 0, 0, width=page[0], height=page[1])
    pdf.showPage()
pdf.save()
print(output)
