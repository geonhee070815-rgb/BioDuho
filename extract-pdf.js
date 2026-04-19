const fs = require('fs');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

async function extractText(filePath, outputFile) {
    const data = new Uint8Array(fs.readFileSync(filePath));
    const doc = await pdfjsLib.getDocument({ data }).promise;
    let fullText = '';
    
    for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map(item => item.str).join(' ');
        fullText += `\n--- Page ${i} ---\n${pageText}\n`;
    }
    
    fs.writeFileSync(outputFile, fullText, 'utf8');
    console.log(`${outputFile}: ${doc.numPages} pages extracted`);
}

(async () => {
    await extractText(
        '(농)바이오두호 IR - 박두호_NotebookLM_2026.01.26_v2.pdf',
        'ir-text.txt'
    );
    await extractText(
        '[바이오두호] 세종동굴 활용 식물공장 딸기 육묘 사업_V3.pdf',
        'plant-text.txt'
    );
})();
