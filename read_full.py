import sys
sys.stdout.reconfigure(encoding='utf-8')
from docx import Document
from docx.shared import Pt

doc = Document(r"C:\Users\rvsri\Downloads\RR Trainig Report.docx")

print("=" * 60)
print("FULL DOCUMENT CONTENT (EVERY PARAGRAPH)")
print("=" * 60)

for i, para in enumerate(doc.paragraphs):
    style = para.style.name if para.style else "?"
    align = str(para.alignment)
    bold_runs = any(r.bold for r in para.runs if r.bold)
    fonts = set()
    sizes = set()
    for r in para.runs:
        if r.font.size: sizes.add(round(r.font.size.pt))
        if r.font.name: fonts.add(r.font.name)
    
    line_sp = para.paragraph_format.line_spacing
    sp_before = para.paragraph_format.space_before
    sp_after = para.paragraph_format.space_after
    first_indent = para.paragraph_format.first_line_indent
    
    text = para.text if para.text else "(EMPTY)"
    marker = "[B]" if bold_runs else "   "
    print(f"[{i:3d}] {marker} style='{style}' align={align} fonts={fonts} sizes={sizes} lineSp={line_sp}")
    print(f"      {text[:200]}")
    print()

print("\n\n" + "=" * 60)
print(f"TABLES: {len(doc.tables)}")
print("=" * 60)
for i, table in enumerate(doc.tables):
    print(f"\nTable {i+1}: {len(table.rows)} rows x {len(table.columns)} cols")
    for j, row in enumerate(table.rows):
        cells = [cell.text[:50] for cell in row.cells]
        print(f"  Row {j}: {cells}")
        
print("\n\n" + "=" * 60)
print("IMAGES/SHAPES")
print("=" * 60)
from docx.opc.constants import RELATIONSHIP_TYPE as RT
for rel in doc.part.rels.values():
    if "image" in rel.reltype:
        print(f"  Image: {rel.target_ref}")
