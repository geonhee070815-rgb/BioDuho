const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'pages.js');
let content = fs.readFileSync(targetFile, 'utf8');

const replacements = {
    '<i data-lucide="diamond"></i>': '<span class="emoji-icon">🍓</span>',
    '<i data-lucide="award"></i>': '<span class="emoji-icon">🏆</span>',
    '<i data-lucide="truck"></i>': '<span class="emoji-icon">🚛</span>',
    '<i data-lucide="leaf"></i>': '<span class="emoji-icon">🌱</span>',
    '<i data-lucide="sparkles"></i>': '<span class="emoji-icon">✨</span>',
    '<i data-lucide="handshake"></i>': '<span class="emoji-icon">🤝</span>',
    '<i data-lucide="coffee"></i>': '<span class="emoji-icon">🧁</span>',
    '<i data-lucide="building"></i>': '<span class="emoji-icon">🏬</span>',
    '<i data-lucide="building-2"></i>': '<span class="emoji-icon">🏨</span>',
    '<i data-lucide="telescope"></i>': '<span class="emoji-icon">🔭</span>',
    '<i data-lucide="target"></i>': '<span class="emoji-icon">🎯</span>',
    '<i data-lucide="medal"></i>': '<span class="emoji-icon">🏅</span>',
    '<i data-lucide="microscope"></i>': '<span class="emoji-icon">🔬</span>',
    '<i data-lucide="mountain"></i>': '<span class="emoji-icon">🏔️</span>',
    '<i data-lucide="globe"></i>': '<span class="emoji-icon">🌏</span>',
    '<i data-lucide="cpu"></i>': '<span class="emoji-icon">🤖</span>',
    '<i data-lucide="eye"></i>': '<span class="emoji-icon">🔮</span>',
    '<i data-lucide="search"></i>': '<span class="emoji-icon">🔍</span>',
    '<i data-lucide="package"></i>': '<span class="emoji-icon">📦</span>',
    '<i data-lucide="phone"></i>': '<span class="emoji-icon">📞</span>',
    '<i data-lucide="mail"></i>': '<span class="emoji-icon">📧</span>',
    '<i data-lucide="map-pin"></i>': '<span class="emoji-icon">📍</span>'
};

for (const [lucide, replacement] of Object.entries(replacements)) {
    // Replace all occurrences of lucide HTML with the emoji wrapper
    // Make sure to escape < and > or just use split/join
    content = content.split(lucide).join(replacement);
}

fs.writeFileSync(targetFile, content, 'utf8');
console.log('Restored all lucide icons to beautiful emojis in pages.js');
