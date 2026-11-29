const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    const htmlPath = path.join(__dirname, 'presentation.html');
    const outputPath = path.join(__dirname, 'SyReBIM_Pitch_Deck.pdf');

    await page.goto(`file://${htmlPath}`, {
        waitUntil: 'networkidle0'
    });

    // Wait for the page to fully load
    await page.waitForTimeout(1000);

    // Generate PDF with high quality settings
    await page.pdf({
        path: outputPath,
        format: 'A4',
        landscape: true,
        printBackground: true,
        margin: {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
        },
        preferCSSPageSize: true
    });

    await browser.close();
    console.log('PDF exported successfully to:', outputPath);
})();
