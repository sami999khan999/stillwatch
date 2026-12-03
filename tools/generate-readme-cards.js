// Writes the README's section cards, assets/cards/*.svg (not stats.svg, which is hand-made).
// Usage: node tools/generate-readme-cards.js
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "assets", "cards");
fs.mkdirSync(OUT, { recursive: true });

// 24x24 line icons, drawn with stroke="currentColor"-style white strokes.
const ICONS = {
  clean: `<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12.2 2.2 2.2 4.3-4.6"/>`,
  listen: `<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3.5" y="13.5" width="4" height="6.5" rx="1.6"/><rect x="16.5" y="13.5" width="4" height="6.5" rx="1.6"/>`,
  playback: `<path d="M4.5 6.5v11l7-5.5-7-5.5Z"/><path d="M12.5 6.5v11l7-5.5-7-5.5Z"/>`,
  habits: `<path d="M4 20h16"/><path d="M7 16v-4"/><path d="M12 16V7"/><path d="M17 16v-7"/>`,
  data: `<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2.5"/>`,
  keys: `<rect x="3" y="6.5" width="18" height="11" rx="2.5"/><path d="M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"/>`,
  install: `<path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M5 19.5h14"/>`,
  sync: `<path d="M19.5 12a7.5 7.5 0 0 1-13 5.1"/><path d="M4.5 12a7.5 7.5 0 0 1 13-5.1"/><path d="M17.5 3.5v3.4h-3.4"/><path d="M6.5 20.5v-3.4h3.4"/>`,
  privacy: `<circle cx="12" cy="12" r="3"/><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/>`,
  dev: `<path d="m8.5 8-4 4 4 4"/><path d="m15.5 8 4 4-4 4"/><path d="m13.5 5.5-3 13"/>`,
};

const card = (id, title, sub, w = 880) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="200" viewBox="0 0 ${w} 200">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="${w}" y2="200" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#1c0a12"/><stop offset="1" stop-color="#3f0a1d"/>
    </linearGradient>
    <linearGradient id="tile" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fb7185"/><stop offset="0.5" stop-color="#e11d48"/><stop offset="1" stop-color="#881337"/>
    </linearGradient>
    <radialGradient id="halo" cx="100" cy="100" r="180" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#e11d48" stop-opacity="0.35"/><stop offset="1" stop-color="#e11d48" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="1" y="1" width="${w - 2}" height="198" rx="26" fill="url(#bg)"/>
  <rect x="1" y="1" width="${w - 2}" height="198" rx="26" fill="url(#halo)"/>
  <g fill="none" stroke="#fff" stroke-opacity="0.05" stroke-width="2">
    <circle cx="${w - 60}" cy="200" r="90"/><circle cx="${w - 60}" cy="200" r="150"/>
  </g>
  <rect x="1" y="1" width="${w - 2}" height="198" rx="26" fill="none" stroke="#fb7185" stroke-opacity="0.28" stroke-width="2"/>
  <rect x="40" y="40" width="120" height="120" rx="30" fill="url(#tile)"/>
  <g transform="translate(64 64) scale(3)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[id]}</g>
  <g font-family="'Inter', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif">
    <text x="194" y="94" fill="#fff" font-size="44" font-weight="800" letter-spacing="-1">${title}</text>
    <text x="196" y="138" fill="#fecdd3" font-size="26" font-weight="500">${sub}</text>
  </g>
</svg>
`;

const CARDS = [
  ["clean", "Watch without the noise", "Ads, Shorts and distractions, gone"],
  ["listen", "Keep listening", "A player that outlives the tab"],
  ["playback", "Smarter playback", "Resume, skip sponsors, jump ahead"],
  ["habits", "Know your habits", "Real watch time, trends and breaks"],
];
const WIDE = [
  ["data", "Your data, your way", "Local storage, backups and GitHub sync, with no account"],
  ["install", "Install", "Load unpacked in any Chromium browser, in about a minute"],
  ["keys", "Keyboard shortcuts", "Every key can be remapped in Settings → Hotkeys"],
  ["sync", "Sync across browsers", "Combine history from every browser in a private repo"],
  ["privacy", "Privacy", "No telemetry, no tracking, nothing leaves without you"],
  ["dev", "Development", "Plain JavaScript, no dependencies, one build script"],
];
for (const [id, t, s] of CARDS) fs.writeFileSync(path.join(OUT, `${id}.svg`), card(id, t, s));
for (const [id, t, s] of WIDE) fs.writeFileSync(path.join(OUT, `${id}.svg`), card(id, t, s, 1280));
console.log(fs.readdirSync(OUT).join(" "));
