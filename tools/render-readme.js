/**
 * Renders the README images from docs/readme/*.html (HTML + CSS) with headless
 * Chrome at 2x, then writes assets/readme/<page>.webp. GitHub strips CSS from
 * READMEs, so the designed sections ship as images.
 *
 * Usage: node tools/render-readme.js [page ...]   (default: every page)
 * Needs Chrome or Chromium (set CHROME to its path if it isn't found) and
 * ImageMagick's `magick` for the WebP step. Fonts load from Google Fonts.
 */

const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "docs", "readme");
const OUT = path.join(ROOT, "assets", "readme");
const CHROME = process.env.CHROME ||
  ["google-chrome-stable", "google-chrome", "chromium", "chromium-browser"].find((c) => {
    try { execFileSync("which", [c], { stdio: "ignore" }); return true; } catch { return false; }
  });
if (!CHROME) throw new Error("Chrome not found: set CHROME");

// Each page's size in CSS pixels; the frame fills it.
const PAGES = { hero: [1280, 640], features: [1280, 1280] };
const pages = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PAGES);

fs.mkdirSync(OUT, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "readme-"));
for (const page of pages) {
  const [w, h] = PAGES[page];
  const png = path.join(tmp, `${page}.png`);
  execFileSync(CHROME, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=2", "--default-background-color=00000000", "--virtual-time-budget=8000",
    `--window-size=${w},${h}`, `--screenshot=${png}`, `file://${path.join(SRC, `${page}.html`)}`,
  ], { stdio: "ignore" });
  const out = path.join(OUT, `${page}.webp`);
  execFileSync("magick", [png, "-trim", "+repage", "-quality", "90", "-define", "webp:alpha-quality=100", out]);
  console.log(`✅ assets/readme/${page}.webp`);
}
fs.rmSync(tmp, { recursive: true, force: true });
