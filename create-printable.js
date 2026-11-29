const fs = require('fs');
const path = require('path');

// Read the HTML file
const htmlPath = path.join(__dirname, 'presentation.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

// Extract slide content and create a simple printable version
const slides = htmlContent.match(/<div class="slide[^"]*"[^>]*>([\s\S]*?)<\/div>/g);

if (slides) {
    let printableHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SyReBIM Pitch Deck - Printable</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: white;
            color: #1a1a1a;
        }

        .slide {
            width: 297mm;
            height: 210mm;
            display: flex;
            flex-direction: column;
            background: white;
            padding: 20mm 25mm;
            page-break-after: always;
            position: relative;
        }

        .slide-number {
            position: absolute;
            bottom: 10mm;
            right: 15mm;
            font-size: 10pt;
            font-weight: 400;
            color: #666;
            letter-spacing: 0.5px;
        }

        .slide-1 {
            background: white;
            justify-content: center;
            align-items: center;
            text-align: center;
        }

        .slide-1 .main-title {
            font-size: 36pt;
            font-weight: 700;
            line-height: 1.2;
            margin-bottom: 25pt;
            color: #1a1a1a;
            letter-spacing: -1px;
        }

        .slide-1 .syrebim-logo {
            font-size: 32pt;
            font-weight: 700;
            color: #3b82f6;
            margin-bottom: 15pt;
            letter-spacing: 2px;
        }

        .slide-1 .tagline {
            font-size: 14pt;
            font-weight: 300;
            color: #666;
            max-width: 500pt;
            line-height: 1.6;
            margin-bottom: 18pt;
        }

        .slide-1 .built-in {
            font-size: 12pt;
            font-weight: 500;
            color: #3b82f6;
            margin-bottom: 28pt;
            letter-spacing: 1px;
        }

        .slide-1 .human-purpose {
            font-size: 14pt;
            font-weight: 400;
            color: #333;
            max-width: 450pt;
            line-height: 1.5;
            padding-top: 18pt;
            border-top: 1px solid #ccc;
        }

        .slide-title {
            font-size: 32pt;
            font-weight: 700;
            color: #1a1a1a;
            margin-bottom: 28pt;
            letter-spacing: -1px;
            line-height: 1.2;
        }

        .slide-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
        }

        .body-text {
            font-size: 14pt;
            font-weight: 300;
            line-height: 1.7;
            color: #333;
            max-width: 650pt;
        }

        .closing-line {
            font-size: 16pt;
            font-weight: 500;
            color: #3b82f6;
            margin-top: 28pt;
            line-height: 1.4;
        }

        .visual-container {
            display: flex;
            gap: 25pt;
            margin-top: 30pt;
            align-items: center;
        }

        .fragmented-records {
            display: flex;
            gap: 12pt;
        }

        .fragment {
            width: 70pt;
            height: 90pt;
            background: #f0f0f0;
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10pt;
            color: #666;
            font-weight: 500;
        }

        .arrow {
            font-size: 30pt;
            color: #3b82f6;
        }

        .organized-record {
            width: 110pt;
            height: 90pt;
            background: #3b82f6;
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11pt;
            color: white;
            font-weight: 600;
        }

        .solution-points {
            display: flex;
            gap: 30pt;
            margin-top: 30pt;
        }

        .solution-point {
            flex: 1;
            padding: 18pt;
            background: #f5f5f5;
            border-radius: 8px;
            border-left: 4px solid #3b82f6;
        }

        .solution-point h3 {
            font-size: 16pt;
            font-weight: 600;
            color: #3b82f6;
            margin-bottom: 10pt;
        }

        .solution-point p {
            font-size: 12pt;
            font-weight: 300;
            color: #333;
            line-height: 1.5;
        }

        .intro-line {
            font-size: 12pt;
            font-weight: 400;
            color: #666;
            margin-bottom: 22pt;
        }

        .components-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18pt;
        }

        .component {
            padding: 18pt;
            background: #f5f5f5;
            border-radius: 8px;
        }

        .component h3 {
            font-size: 14pt;
            font-weight: 600;
            color: #3b82f6;
            margin-bottom: 8pt;
        }

        .component p {
            font-size: 11pt;
            font-weight: 300;
            color: #333;
            line-height: 1.5;
        }

        .component.full-width {
            grid-column: span 2;
        }

        .workflow-diagram {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 30pt;
            padding: 0 22pt;
        }

        .workflow-step {
            text-align: center;
            width: 105pt;
        }

        .workflow-step .step-number {
            font-size: 28pt;
            font-weight: 700;
            color: #3b82f6;
            margin-bottom: 10pt;
        }

        .workflow-step h4 {
            font-size: 12pt;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 8pt;
        }

        .workflow-step p {
            font-size: 9pt;
            font-weight: 300;
            color: #666;
            line-height: 1.4;
        }

        .workflow-arrow {
            font-size: 22pt;
            color: #3b82f6;
        }

        .value-points {
            margin-top: 28pt;
        }

        .value-points ul {
            list-style: none;
        }

        .value-points li {
            font-size: 12pt;
            font-weight: 300;
            color: #333;
            margin-bottom: 10pt;
            padding-left: 18pt;
            position: relative;
        }

        .value-points li::before {
            content: "•";
            position: absolute;
            left: 0;
            color: #3b82f6;
            font-size: 16pt;
        }

        .responsibility-statement {
            margin-top: 28pt;
            padding: 18pt;
            background: #f5f5f5;
            border-left: 4px solid #3b82f6;
            border-radius: 6px;
        }

        .responsibility-statement p {
            font-size: 11pt;
            font-weight: 400;
            color: #333;
            line-height: 1.5;
        }

        .evidence-label {
            font-size: 12pt;
            font-weight: 600;
            color: #3b82f6;
            margin-top: 18pt;
            margin-bottom: 10pt;
        }

        .evidence-text {
            font-size: 12pt;
            font-weight: 300;
            color: #333;
            margin-bottom: 18pt;
        }

        .status-strip {
            display: flex;
            gap: 30pt;
            margin-top: 18pt;
            padding: 14pt;
            background: #f5f5f5;
            border-radius: 6px;
        }

        .status-item h4 {
            font-size: 10pt;
            font-weight: 500;
            color: #666;
            margin-bottom: 5pt;
        }

        .status-item p {
            font-size: 12pt;
            font-weight: 600;
            color: #1a1a1a;
        }

        .limitation {
            margin-top: 18pt;
            font-size: 10pt;
            font-weight: 400;
            color: #888;
            font-style: italic;
        }

        .two-zones {
            display: flex;
            gap: 30pt;
            margin-top: 22pt;
        }

        .zone {
            flex: 1;
            padding: 22pt;
            background: #f5f5f5;
            border-radius: 8px;
        }

        .zone h3 {
            font-size: 16pt;
            font-weight: 600;
            color: #3b82f6;
            margin-bottom: 14pt;
        }

        .zone h4 {
            font-size: 12pt;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 8pt;
            margin-top: 14pt;
        }

        .zone p {
            font-size: 11pt;
            font-weight: 300;
            color: #333;
            line-height: 1.5;
            margin-bottom: 10pt;
        }

        .zone .bottom-line {
            margin-top: 18pt;
            padding-top: 14pt;
            border-top: 1px solid #ccc;
            font-size: 12pt;
            font-weight: 500;
            color: #333;
        }

        .zone .disclosure {
            margin-top: 14pt;
            font-size: 9pt;
            font-weight: 400;
            color: #888;
            font-style: italic;
        }

        .intro-copy {
            font-size: 12pt;
            font-weight: 300;
            color: #666;
            margin-bottom: 28pt;
            max-width: 650pt;
        }

        .roadmap-items {
            display: flex;
            gap: 22pt;
        }

        .roadmap-item {
            flex: 1;
            padding: 22pt;
            background: #f5f5f5;
            border-radius: 8px;
            border-top: 4px solid #3b82f6;
        }

        .roadmap-item .planned-badge {
            display: inline-block;
            background: #3b82f6;
            color: white;
            font-size: 8pt;
            font-weight: 600;
            padding: 3pt 10pt;
            border-radius: 12pt;
            margin-bottom: 12pt;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .roadmap-item h3 {
            font-size: 14pt;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 10pt;
        }

        .roadmap-item p {
            font-size: 11pt;
            font-weight: 300;
            color: #333;
            line-height: 1.5;
        }

        .status-statement {
            margin-top: 22pt;
            padding: 14pt;
            background: #f5f5f5;
            border-radius: 6px;
            font-size: 10pt;
            font-weight: 400;
            color: #333;
        }

        .founder-section {
            margin-bottom: 28pt;
        }

        .founder-name {
            font-size: 18pt;
            font-weight: 700;
            color: #3b82f6;
            margin-bottom: 10pt;
        }

        .founder-bio {
            font-size: 11pt;
            font-weight: 300;
            color: #333;
            line-height: 1.6;
            max-width: 600pt;
        }

        .ask-section {
            margin-top: 28pt;
        }

        .ask-intro {
            font-size: 12pt;
            font-weight: 400;
            color: #333;
            margin-bottom: 18pt;
        }

        .ask-list {
            margin-bottom: 18pt;
        }

        .ask-list h4 {
            font-size: 14pt;
            font-weight: 600;
            color: #3b82f6;
            margin-bottom: 14pt;
        }

        .ask-list ul {
            list-style: none;
        }

        .ask-list li {
            font-size: 11pt;
            font-weight: 300;
            color: #333;
            margin-bottom: 10pt;
            padding-left: 18pt;
            position: relative;
        }

        .ask-list li::before {
            content: "→";
            position: absolute;
            left: 0;
            color: #3b82f6;
        }

        @media print {
            @page {
                size: A4 landscape;
                margin: 0;
            }
            body {
                margin: 0;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
            .slide {
                page-break-after: always;
                page-break-inside: avoid;
            }
        }
    </style>
</head>
<body>`;

    slides.forEach((slide, index) => {
        // Clean up the slide HTML and add it to printable version
        const cleanSlide = slide
            .replace(/data-slide="[^"]*"/, '')
            .replace(/style="[^"]*"/g, '')
            .replace(/class="slide"/, `class="slide slide-${index + 1}"`);
        printableHTML += cleanSlide;
    });

    printableHTML += `
</body>
</html>`;

    const outputPath = path.join(__dirname, 'presentation-printable.html');
    fs.writeFileSync(outputPath, printableHTML);
    console.log('Printable HTML created:', outputPath);
    console.log('Open this file in a browser and use Ctrl+P to save as PDF');
} else {
    console.log('No slides found in HTML');
}
