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
            width: 1920px;
            height: 1080px;
            display: flex;
            flex-direction: column;
            background: white;
            padding: 80px 100px;
            page-break-after: always;
            position: relative;
        }

        .slide-number {
            position: absolute;
            bottom: 40px;
            right: 60px;
            font-size: 14px;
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
            font-size: 72px;
            font-weight: 700;
            line-height: 1.2;
            margin-bottom: 40px;
            color: #1a1a1a;
            letter-spacing: -1px;
        }

        .slide-1 .syrebim-logo {
            font-size: 56px;
            font-weight: 700;
            color: #3b82f6;
            margin-bottom: 24px;
            letter-spacing: 2px;
        }

        .slide-1 .tagline {
            font-size: 24px;
            font-weight: 300;
            color: #666;
            max-width: 900px;
            line-height: 1.6;
            margin-bottom: 32px;
        }

        .slide-1 .built-in {
            font-size: 20px;
            font-weight: 500;
            color: #3b82f6;
            margin-bottom: 48px;
            letter-spacing: 1px;
        }

        .slide-1 .human-purpose {
            font-size: 22px;
            font-weight: 400;
            color: #333;
            max-width: 800px;
            line-height: 1.5;
            padding-top: 32px;
            border-top: 1px solid #ccc;
        }

        .slide-title {
            font-size: 56px;
            font-weight: 700;
            color: #1a1a1a;
            margin-bottom: 48px;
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
            font-size: 24px;
            font-weight: 300;
            line-height: 1.7;
            color: #333;
            max-width: 1400px;
        }

        .closing-line {
            font-size: 28px;
            font-weight: 500;
            color: #3b82f6;
            margin-top: 48px;
            line-height: 1.4;
        }

        .visual-container {
            display: flex;
            gap: 40px;
            margin-top: 60px;
            align-items: center;
        }

        .fragmented-records {
            display: flex;
            gap: 20px;
        }

        .fragment {
            width: 120px;
            height: 160px;
            background: #f0f0f0;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            color: #666;
            font-weight: 500;
        }

        .arrow {
            font-size: 48px;
            color: #3b82f6;
        }

        .organized-record {
            width: 200px;
            height: 160px;
            background: #3b82f6;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            color: white;
            font-weight: 600;
        }

        .solution-points {
            display: flex;
            gap: 60px;
            margin-top: 60px;
        }

        .solution-point {
            flex: 1;
            padding: 32px;
            background: #f5f5f5;
            border-radius: 12px;
            border-left: 4px solid #3b82f6;
        }

        .solution-point h3 {
            font-size: 28px;
            font-weight: 600;
            color: #3b82f6;
            margin-bottom: 16px;
        }

        .solution-point p {
            font-size: 20px;
            font-weight: 300;
            color: #333;
            line-height: 1.5;
        }

        .intro-line {
            font-size: 22px;
            font-weight: 400;
            color: #666;
            margin-bottom: 40px;
        }

        .components-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 32px;
        }

        .component {
            padding: 32px;
            background: #f5f5f5;
            border-radius: 12px;
        }

        .component h3 {
            font-size: 26px;
            font-weight: 600;
            color: #3b82f6;
            margin-bottom: 12px;
        }

        .component p {
            font-size: 18px;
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
            margin-top: 60px;
            padding: 0 40px;
        }

        .workflow-step {
            text-align: center;
            width: 180px;
        }

        .workflow-step .step-number {
            font-size: 48px;
            font-weight: 700;
            color: #3b82f6;
            margin-bottom: 16px;
        }

        .workflow-step h4 {
            font-size: 22px;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 12px;
        }

        .workflow-step p {
            font-size: 16px;
            font-weight: 300;
            color: #666;
            line-height: 1.4;
        }

        .workflow-arrow {
            font-size: 36px;
            color: #3b82f6;
        }

        .value-points {
            margin-top: 48px;
        }

        .value-points ul {
            list-style: none;
        }

        .value-points li {
            font-size: 22px;
            font-weight: 300;
            color: #333;
            margin-bottom: 16px;
            padding-left: 32px;
            position: relative;
        }

        .value-points li::before {
            content: "•";
            position: absolute;
            left: 0;
            color: #3b82f6;
            font-size: 28px;
        }

        .responsibility-statement {
            margin-top: 48px;
            padding: 32px;
            background: #f5f5f5;
            border-left: 4px solid #3b82f6;
            border-radius: 8px;
        }

        .responsibility-statement p {
            font-size: 20px;
            font-weight: 400;
            color: #333;
            line-height: 1.5;
        }

        .evidence-label {
            font-size: 20px;
            font-weight: 600;
            color: #3b82f6;
            margin-top: 32px;
            margin-bottom: 16px;
        }

        .evidence-text {
            font-size: 22px;
            font-weight: 300;
            color: #333;
            margin-bottom: 32px;
        }

        .status-strip {
            display: flex;
            gap: 60px;
            margin-top: 32px;
            padding: 24px;
            background: #f5f5f5;
            border-radius: 8px;
        }

        .status-item h4 {
            font-size: 18px;
            font-weight: 500;
            color: #666;
            margin-bottom: 8px;
        }

        .status-item p {
            font-size: 22px;
            font-weight: 600;
            color: #1a1a1a;
        }

        .limitation {
            margin-top: 32px;
            font-size: 18px;
            font-weight: 400;
            color: #888;
            font-style: italic;
        }

        .two-zones {
            display: flex;
            gap: 60px;
            margin-top: 40px;
        }

        .zone {
            flex: 1;
            padding: 40px;
            background: #f5f5f5;
            border-radius: 12px;
        }

        .zone h3 {
            font-size: 28px;
            font-weight: 600;
            color: #3b82f6;
            margin-bottom: 24px;
        }

        .zone h4 {
            font-size: 22px;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 12px;
            margin-top: 24px;
        }

        .zone p {
            font-size: 18px;
            font-weight: 300;
            color: #333;
            line-height: 1.5;
            margin-bottom: 16px;
        }

        .zone .bottom-line {
            margin-top: 32px;
            padding-top: 24px;
            border-top: 1px solid #ccc;
            font-size: 20px;
            font-weight: 500;
            color: #333;
        }

        .zone .disclosure {
            margin-top: 24px;
            font-size: 16px;
            font-weight: 400;
            color: #888;
            font-style: italic;
        }

        .intro-copy {
            font-size: 22px;
            font-weight: 300;
            color: #666;
            margin-bottom: 48px;
            max-width: 1400px;
        }

        .roadmap-items {
            display: flex;
            gap: 40px;
        }

        .roadmap-item {
            flex: 1;
            padding: 40px;
            background: #f5f5f5;
            border-radius: 12px;
            border-top: 4px solid #3b82f6;
        }

        .roadmap-item .planned-badge {
            display: inline-block;
            background: #3b82f6;
            color: white;
            font-size: 14px;
            font-weight: 600;
            padding: 6px 16px;
            border-radius: 20px;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .roadmap-item h3 {
            font-size: 24px;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 16px;
        }

        .roadmap-item p {
            font-size: 18px;
            font-weight: 300;
            color: #333;
            line-height: 1.5;
        }

        .status-statement {
            margin-top: 40px;
            padding: 24px;
            background: #f5f5f5;
            border-radius: 8px;
            font-size: 18px;
            font-weight: 400;
            color: #333;
        }

        .founder-section {
            margin-bottom: 48px;
        }

        .founder-name {
            font-size: 32px;
            font-weight: 700;
            color: #3b82f6;
            margin-bottom: 16px;
        }

        .founder-bio {
            font-size: 20px;
            font-weight: 300;
            color: #333;
            line-height: 1.6;
            max-width: 1200px;
        }

        .ask-section {
            margin-top: 48px;
        }

        .ask-intro {
            font-size: 22px;
            font-weight: 400;
            color: #333;
            margin-bottom: 32px;
        }

        .ask-list {
            margin-bottom: 32px;
        }

        .ask-list h4 {
            font-size: 24px;
            font-weight: 600;
            color: #3b82f6;
            margin-bottom: 24px;
        }

        .ask-list ul {
            list-style: none;
        }

        .ask-list li {
            font-size: 20px;
            font-weight: 300;
            color: #333;
            margin-bottom: 16px;
            padding-left: 32px;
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
                size: landscape;
                margin: 0;
            }
            body {
                margin: 0;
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
