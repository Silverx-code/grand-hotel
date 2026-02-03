/**
 * generate-simple-images.js
 * Generates SVG placeholder images for each room (no external dependencies)
 * Run: node generate-simple-images.js
 */

const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, 'images');
if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir, { recursive: true });

// Color schemes per room type
const rooms = [
  // Single rooms – warm tones
  { file: 'single-101.jpg', num: '101', type: 'Single', colors: ['#c0392b', '#e74c3c'] },
  { file: 'single-102.jpg', num: '102', type: 'Single', colors: ['#d35400', '#e67e22'] },
  { file: 'single-103.jpg', num: '103', type: 'Single', colors: ['#b7950b', '#f39c12'] },
  { file: 'single-104.jpg', num: '104', type: 'Single', colors: ['#1e8449', '#27ae60'] },
  { file: 'single-105.jpg', num: '105', type: 'Single', colors: ['#1a5276', '#2e86c1'] },

  // Double rooms – cool blues/purples
  { file: 'double-201.jpg', num: '201', type: 'Double', colors: ['#4a235a', '#8e44ad'] },
  { file: 'double-202.jpg', num: '202', type: 'Double', colors: ['#1a5276', '#2980b9'] },
  { file: 'double-203.jpg', num: '203', type: 'Double', colors: ['#0e6655', '#1abc9c'] },
  { file: 'double-204.jpg', num: '204', type: 'Double', colors: ['#784212', '#d35400'] },
  { file: 'double-205.jpg', num: '205', type: 'Double', colors: ['#4a235a', '#6c3483'] },

  // Suite rooms – rich jewel tones
  { file: 'suite-301.jpg', num: '301', type: 'Suite', colors: ['#1b2631', '#2c3e50'] },
  { file: 'suite-302.jpg', num: '302', type: 'Suite', colors: ['#3b241e', '#a04000'] },
  { file: 'suite-303.jpg', num: '303', type: 'Suite', colors: ['#1a5276', '#21618c'] },
  { file: 'suite-304.jpg', num: '304', type: 'Suite', colors: ['#4a235a', '#7d3c98'] },
  { file: 'suite-305.jpg', num: '305', type: 'Suite', colors: ['#0b2545', '#13274f'] },

  // Deluxe rooms – luxury gold/dark tones
  { file: 'deluxe-401.jpg', num: '401', type: 'Deluxe', colors: ['#7d6608', '#b7950b'] },
  { file: 'deluxe-402.jpg', num: '402', type: 'Deluxe', colors: ['#641e16', '#922b21'] },
  { file: 'deluxe-403.jpg', num: '403', type: 'Deluxe', colors: ['#1b2631', '#2e4057'] },
  { file: 'deluxe-404.jpg', num: '404', type: 'Deluxe', colors: ['#6e2c00', '#d35400'] },
  { file: 'deluxe-405.jpg', num: '405', type: 'Deluxe', colors: ['#0a0a0a', '#212121'] },
];

function generateSVG(room) {
  const [c1, c2] = room.colors;
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="550" xmlns="http://www.w3.org/2000/svg">
  <!-- Gradient background -->
  <defs>
    <linearGradient id="bg-${room.num}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${c1};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${c2};stop-opacity:1" />
    </linearGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/>
    </filter>
  </defs>
  
  <!-- Background -->
  <rect width="800" height="550" fill="url(#bg-${room.num})"/>
  
  <!-- Decorative circles -->
  <circle cx="640" cy="110" r="140" fill="white" opacity="0.08"/>
  <circle cx="120" cy="410" r="100" fill="white" opacity="0.08"/>
  <circle cx="400" cy="275" r="70" fill="white" opacity="0.08"/>
  
  <!-- Grid pattern overlay -->
  <g stroke="white" stroke-width="0.5" opacity="0.04">
    ${Array.from({length: 20}, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="550"/>`).join('')}
    ${Array.from({length: 14}, (_, i) => `<line x1="0" y1="${i * 40}" x2="800" y2="${i * 40}"/>`).join('')}
  </g>
  
  <!-- Bottom dark gradient -->
  <defs>
    <linearGradient id="bottom-${room.num}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:black;stop-opacity:0" />
      <stop offset="100%" style="stop-color:black;stop-opacity:0.6" />
    </linearGradient>
  </defs>
  <rect y="400" width="800" height="150" fill="url(#bottom-${room.num})"/>
  
  <!-- Decorative line -->
  <line x1="80" y1="465" x2="720" y2="465" stroke="white" stroke-width="2" opacity="0.3"/>
  
  <!-- Large room icon -->
  <text x="400" y="240" font-size="96" text-anchor="middle" fill="white" opacity="0.15">🛏️</text>
  
  <!-- Room type badge -->
  <rect x="320" y="300" width="160" height="40" rx="20" fill="white" opacity="0.15" stroke="white" stroke-width="1.5" opacity="0.25"/>
  <text x="400" y="326" font-size="16" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif">${room.type.toUpperCase()}</text>
  
  <!-- Room number at bottom -->
  <text x="80" y="510" font-size="32" font-weight="bold" fill="white" font-family="Arial, sans-serif">Room ${room.num}</text>
  
  <!-- Hotel watermark -->
  <text x="720" y="50" font-size="20" font-weight="bold" text-anchor="end" fill="white" opacity="0.06" font-family="Arial, sans-serif">GRAND HOTEL</text>
</svg>`;
}

rooms.forEach(room => {
  const svg = generateSVG(room);
  const outPath = path.join(imgDir, room.file);
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log(`✅  ${room.file}`);
});

console.log(`\n🎨  All 20 room images generated as SVG in ./images/`);
console.log(`💡  These will display perfectly in browsers as they're vector graphics.`);
