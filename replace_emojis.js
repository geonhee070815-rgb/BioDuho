const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'pages.js');
let content = fs.readFileSync(targetFile, 'utf8');

const replacements = {
    '🍓': '<i data-lucide="diamond"></i>',
    '🏆': '<i data-lucide="award"></i>',
    '🚛': '<i data-lucide="truck"></i>',
    '🌱': '<i data-lucide="leaf"></i>',
    '✨': '<i data-lucide="sparkles"></i>',
    '🤝': '<i data-lucide="handshake"></i>',
    '🧁': '<i data-lucide="coffee"></i>',
    '🏬': '<i data-lucide="building"></i>',
    '🏨': '<i data-lucide="building-2"></i>',
    '🔭': '<i data-lucide="telescope"></i>',
    '🎯': '<i data-lucide="target"></i>',
    '🏅': '<i data-lucide="medal"></i>',
    '🔬': '<i data-lucide="microscope"></i>',
    '🌿': '<i data-lucide="leaf"></i>',
    '🏔️': '<i data-lucide="mountain"></i>',
    '🌏': '<i data-lucide="globe"></i>',
    '🤖': '<i data-lucide="cpu"></i>',
    '🔮': '<i data-lucide="eye"></i>',
    '🔍': '<i data-lucide="search"></i>',
    '📦': '<i data-lucide="package"></i>',
    '📞': '<i data-lucide="phone"></i>',
    '📧': '<i data-lucide="mail"></i>',
    '📍': '<i data-lucide="map-pin"></i>'
};

for (const [emoji, replacement] of Object.entries(replacements)) {
    // Replace all occurrences
    const regex = new RegExp(emoji, 'g');
    content = content.replace(regex, replacement);
}

fs.writeFileSync(targetFile, content, 'utf8');
console.log('Replaced all emojis with lucide icons in pages.js');
