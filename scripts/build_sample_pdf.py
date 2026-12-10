"""Render the demo PDF from the same page data the browser indexes."""

import json
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.pdfgen import canvas


root = Path(__file__).resolve().parents[1]
data = json.loads((root / "rag-ui/src/sample-guide.json").read_text(encoding="utf-8"))
output = root / "rag-ui/public/sample/harbor-library-room-booking-guide.pdf"
output.parent.mkdir(parents=True, exist_ok=True)
pdf = canvas.Canvas(str(output), pagesize=A4, invariant=True)
pdf.setTitle(data["title"])
width, height = A4
ink = HexColor("#1e322c")
green = HexColor("#245846")
muted = HexColor("#53645e")
border = HexColor("#cbd7ce")
paragraph_style = ParagraphStyle(
    "passage", fontName="Helvetica", fontSize=12, leading=19, textColor=ink
)

for page_number, page in enumerate(data["pages"], start=1):
    pdf.setFillColor(HexColor("#f1f5ee"))
    pdf.rect(0, height - 216, width, 216, stroke=0, fill=1)
    pdf.setFillColor(green)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(57, height - 65, "HARBOR LIBRARY")
    pdf.setFillColor(ink)
    pdf.setFont("Times-Roman", 33)
    pdf.drawString(55, height - 113, "Room Booking Guide")
    pdf.setFont("Helvetica", 15)
    pdf.drawString(57, height - 153, page["title"])

    top = height - 260
    for passage in page["passages"]:
        pdf.setStrokeColor(border)
        pdf.line(57, top, width - 57, top)
        pdf.setFillColor(green)
        pdf.setFont("Helvetica-Bold", 13)
        pdf.drawString(57, top - 26, passage["heading"])
        paragraph = Paragraph(passage["text"], paragraph_style)
        _, text_height = paragraph.wrap(width - 114, height)
        paragraph.drawOn(pdf, 57, top - 38 - text_height)
        top -= 68 + text_height

    pdf.setStrokeColor(border)
    pdf.line(57, 72, width - 57, 72)
    pdf.setFillColor(muted)
    pdf.setFont("Helvetica", 9)
    pdf.drawString(57, 52, "Fictional sample document for the RAG System demo")
    pdf.drawRightString(width - 57, 52, f"{page_number} / {len(data['pages'])}")
    pdf.showPage()

pdf.save()
