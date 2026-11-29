const { exec } = require('child_process');
const path = require('path');

const htmlPath = path.join(__dirname, 'presentation-printable.html');
const pdfPath = path.join(__dirname, 'SyReBIM_Pitch_Deck.pdf');

// Use Microsoft Edge (or Chrome) to print to PDF
// This uses the command line to open Edge and print
const command = `"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe" --headless --disable-gpu --print-to-pdf="${pdfPath}" "${htmlPath}"`;

console.log('Attempting to generate PDF using Edge...');
console.log('If this fails, please open presentation-printable.html in a browser and use Ctrl+P to save as PDF');

exec(command, (error, stdout, stderr) => {
    if (error) {
        console.error('Error:', error);
        console.log('Please manually open presentation-printable.html in a browser and print to PDF');
        return;
    }
    console.log('PDF generated successfully:', pdfPath);
});
