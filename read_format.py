from docx import Document
from docx.shared import Pt, Inches, Cm
import json

doc = Document(r"C:\Users\rvsri\Downloads\RR Trainig Report.docx")

print("=" * 60)
print("DOCUMENT FORMATTING ANALYSIS")
print("=" * 60)

# Sections / Margins
for i, section in enumerate(doc.sections):
    print(f"\n--- Section {i+1} ---")
    print(f"  Page width: {section.page_width}")
    print(f"  Page height: {section.page_height}")
    print(f"  Left margin: {section.left_margin}")
    print(f"  Right margin: {section.right_margin}")
    print(f"  Top margin: {section.top_margin}")
    print(f"  Bottom margin: {section.bottom_margin}")
    if section.left_margin:
        print(f"  Left margin (inches): {section.left_margin / 914400:.2f}")
    if section.right_margin:
        print(f"  Right margin (inches): {section.right_margin / 914400:.2f}")
    if section.top_margin:
        print(f"  Top margin (inches): {section.top_margin / 914400:.2f}")
    if section.bottom_margin:
        print(f"  Bottom margin (inches): {section.bottom_margin / 914400:.2f}")

# Styles
print("\n\n--- PARAGRAPH STYLES USED ---")
styles_used = {}
for para in doc.paragraphs:
    style_name = para.style.name if para.style else "None"
    if style_name not in styles_used:
        styles_used[style_name] = {
            "count": 0,
            "sample": para.text[:80] if para.text else "(empty)",
            "alignment": str(para.alignment),
            "font_name": None,
            "font_size": None,
            "bold": None,
            "italic": None,
            "line_spacing": str(para.paragraph_format.line_spacing),
            "space_before": str(para.paragraph_format.space_before),
            "space_after": str(para.paragraph_format.space_after),
        }
        # Get font from first run
        if para.runs:
            run = para.runs[0]
            styles_used[style_name]["font_name"] = str(run.font.name)
            styles_used[style_name]["font_size"] = str(run.font.size)
            styles_used[style_name]["bold"] = str(run.font.bold)
            styles_used[style_name]["italic"] = str(run.font.italic)
    styles_used[style_name]["count"] += 1

for style, info in styles_used.items():
    print(f"\n  Style: '{style}' (used {info['count']} times)")
    print(f"    Sample: {info['sample']}")
    print(f"    Font: {info['font_name']}, Size: {info['font_size']}")
    print(f"    Bold: {info['bold']}, Italic: {info['italic']}")
    print(f"    Alignment: {info['alignment']}")
    print(f"    Line spacing: {info['line_spacing']}")
    print(f"    Space before: {info['space_before']}, after: {info['space_after']}")

# Full content outline
print("\n\n--- DOCUMENT CONTENT OUTLINE ---")
for i, para in enumerate(doc.paragraphs):
    if para.text.strip():
        style = para.style.name if para.style else "?"
        bold_runs = any(r.bold for r in para.runs if r.bold)
        font_sizes = set()
        font_names = set()
        for r in para.runs:
            if r.font.size:
                font_sizes.add(str(r.font.size))
            if r.font.name:
                font_names.add(r.font.name)
        print(f"  [{i}] ({style}) {'[B]' if bold_runs else ''} fonts={font_names} sizes={font_sizes}")
        print(f"       {para.text[:120]}")

# Tables
print(f"\n\n--- TABLES: {len(doc.tables)} found ---")
for i, table in enumerate(doc.tables):
    print(f"  Table {i+1}: {len(table.rows)} rows x {len(table.columns)} cols")
    for j, row in enumerate(table.rows):
        if j < 3:
            cells = [cell.text[:30] for cell in row.cells]
            print(f"    Row {j}: {cells}")
