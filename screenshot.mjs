// Screenshot helper for the local design workflow.
// Usage: node screenshot.mjs <url> [label] [width] [height]
//   url    - page to capture, e.g. http://localhost:3000/catering.html
//   label  - optional suffix, saved as screenshot-N-label.png
//   width  - optional viewport width  (default 1440)
//   height - optional viewport height (default 900; page is captured full-length regardless)
//
// Chrome executable path is resolved for this machine (see CLAUDE.md "Screenshot Workflow").
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'temporary screenshots');

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const [, , url, label, widthArg, heightArg] = process.argv;

if (!url) {
  console.error('Usage: node screenshot.mjs <url> [label] [width] [height]');
  process.exit(1);
}

const width = Number(widthArg) || 1440;
const height = Number(heightArg) || 900;

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

// Auto-increment: screenshot-N[-label].png
const existing = fs.readdirSync(OUT_DIR).filter((f) => /^screenshot-(\d+)/.test(f));
const nextN = existing.reduce((max, f) => {
  const m = f.match(/^screenshot-(\d+)/);
  return m ? Math.max(max, Number(m[1]) + 1) : max;
}, 1);

const filename = label ? `screenshot-${nextN}-${label}.png` : `screenshot-${nextN}.png`;
const outPath = path.join(OUT_DIR, filename);

if (!fs.existsSync(CHROME_PATH)) {
  console.error(`Chrome not found at expected path: ${CHROME_PATH}`);
  console.error('Update CHROME_PATH in screenshot.mjs for this machine.');
  process.exit(1);
}

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: true,
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

  // Scroll through the full page before capturing. A fullPage screenshot
  // resizes and grabs everything in one shot, which never gives lazy content
  // (iframes like Google Maps, IntersectionObserver-driven widgets) a chance
  // to actually initialize — they render blank even though they work fine
  // for a real visitor who scrolls normally. Walking down and back up first
  // forces that content to load before the real capture.
  await page.evaluate(async () => {
    // Pages may set `scroll-behavior: smooth` in CSS, which makes scrollTo()
    // animate instead of jumping — that lets the actual position lag behind
    // these rapid calls and never catch up to the bottom before the final
    // capture. Passing behavior: 'instant' overrides that per-call.
    const step = Math.max(200, Math.floor(window.innerHeight * 0.8));
    const total = document.body.scrollHeight;
    for (let y = 0; y < total; y += step) {
      window.scrollTo({ top: y, left: 0, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });

  // NOTE on iframes (Google Maps etc.): fullPage capture resizes the viewport
  // to the full document height right before grabbing pixels, which appears
  // to reset/blank heavy third-party iframes regardless of prior dwell time —
  // confirmed by testing (scrollIntoView + several seconds' wait still came
  // back blank once fullPage:true ran). A non-fullPage screenshot taken after
  // scrollIntoView (see .tools/debug-map3.mjs) DOES show real map content, so
  // this is a fullPage-capture limitation, not a broken embed. When verifying
  // a page with a map/heavy iframe, spot-check it with a targeted non-fullPage
  // shot rather than trusting the fullPage capture for that one component.

  // Let webfonts/CSS/lazy content settle after the scroll pass
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: outPath, fullPage: true });
  console.log(`Saved ${outPath} (viewport ${width}x${height})`);
} finally {
  await browser.close();
}
