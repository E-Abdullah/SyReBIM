# SyReBIM Pitch Deck

This directory contains the complete SyReBIM pitch deck materials.

## Files

- `presentation.html` - Interactive presentation with navigation controls (view in browser)
- `presentation-printable.html` - Print-optimized version for PDF export
- `SyReBIM_Pitch_Deck_Brief.md` - Original content brief
- `reference_analysis.md` - Visual design analysis
- `SyReBIM_Pitch_Deck.pdf` - Final PDF export (after export)

## How to View the Presentation

### Interactive Version
1. Open `presentation.html` in any modern web browser
2. Use the arrow keys or on-screen buttons to navigate between slides
3. Press "Export PDF" button to generate a PDF (requires html2canvas and jsPDF libraries)

### Printable Version (Recommended for PDF Export)
1. Open `presentation-printable.html` in a web browser
2. Press `Ctrl+P` (or `Cmd+P` on Mac) to open the print dialog
3. Select "Save as PDF" or "Microsoft Print to PDF" as the printer
4. Ensure:
   - Layout: Landscape
   - Paper size: A4
   - Margins: None or Minimum
   - Background graphics: Enabled
5. Click Save and name the file `SyReBIM_Pitch_Deck.pdf`

## Automated PDF Export (Optional)

### Using Python
```bash
python export-pdf.py
```
This will open the printable HTML in your default browser. You'll still need to manually print to PDF.

### Using Node.js (requires Playwright)
```bash
npm install playwright
npx playwright install chromium
node export-pdf.js
```

## Design Notes

The presentation follows the visual principles outlined in `reference_analysis.md`:
- Cinematic, editorial, and technically credible visual language
- Restrained colour palette (deep neutral background, blue accent)
- Strong typography hierarchy using Inter font
- Generous whitespace and clear information hierarchy
- Authentic presentation of facts without sensationalism

## Content Accuracy

All content has been verified against the original brief:
- SyReBIM is free and open source under MIT licence
- Al Raqqa case study is clearly labelled as retrospective
- No revenue generated to date
- Roadmap items (spatial capture, IFC interoperability, AI assistant) are marked as planned
- No structural safety certification claims
- No measured injury reduction or lives saved claims

## Slide Structure

1. Cover - Safer assessments begin with better information
2. The Problem - Assessment risks and disconnected evidence
3. The Solution - One evidence trail from field to model
4. The Product - Connected toolkit components
5. How it Works - 5-step workflow diagram
6. Intended Impact - Safer assessment workflows
7. Case Study - Al Raqqa retrospective case study
8. Users and Sustainability - Open source institutional model
9. Roadmap - Planned features (spatial capture, IFC, AI)
10. Founder and Ask - Eng. Abdullah Al Ahmed and support needed

## Assets Needed

The following assets would strengthen the presentation if available:
- SyReBIM logo or wordmark
- ResQ Field Android app screenshots
- ResQ for Revit plugin screenshots
- ResQ for Civil 3D integration screenshots
- Exported PDF report examples
- GIS map export examples
- Bilingual Knowledge Hub screenshots
- Al Raqqa case study photographs
- Founder portrait photograph

Current presentation uses typographic and diagrammatic layouts where authentic screenshots are unavailable.
