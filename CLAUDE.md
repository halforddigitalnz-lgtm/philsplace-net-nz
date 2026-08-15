# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).
- Screenshot your output, compare against reference (or, with no reference, against your own design intent + guardrails), fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Local Server
- **Always serve on localhost** — never screenshot a `file:///` URL.
- Start the dev server: `node serve.mjs` (serves the project root at `http://localhost:3000`)
- `serve.mjs` lives in the project root. Start it in the background before taking any screenshots.
- If the server is already running, do not start a second instance.

## Screenshot Workflow — machine-specific setup (updated 2026-08-15)
This project previously referenced Windows paths (`C:/Users/nateh/...`) left over from a
different machine. On **this** machine (macOS, arm64):

- **Node.js is not installed system-wide** (no Homebrew, no nvm/volta/fnm). A portable copy
  was downloaded straight from nodejs.org and unpacked into `.tools/node-v24.19.0-darwin-arm64/`
  inside this project. Before running any `node`/`npm` command in a new shell, prepend it to PATH:
  ```
  export PATH="$(pwd)/.tools/node-v24.19.0-darwin-arm64/bin:$PATH"
  ```
- **Puppeteer**: installed as `puppeteer-core` (not full `puppeteer`) via `npm install`, so no
  ~200MB bundled Chromium download was needed. It drives the **system Google Chrome**, already
  present at:
  ```
  /Applications/Google Chrome.app/Contents/MacOS/Google Chrome
  ```
  (Chrome 147.0.7727.56 at time of setup.) This path is hardcoded as `CHROME_PATH` at the top of
  `screenshot.mjs` — update it there if Chrome ever moves or a different browser should be used.
- **Known limitation — Google Maps / heavy iframes in fullPage screenshots**: `screenshot.mjs`
  scrolls through the page before capturing to warm up lazy content, but a Google Maps embed
  still comes back blank in the final `fullPage: true` shot even after several seconds of
  dedicated dwell time on it. The resize-to-full-document-height step that `fullPage` capture
  does right before grabbing pixels appears to reset the iframe. The embed itself is not broken —
  a plain (non-fullPage) screenshot taken right after `elementHandle.scrollIntoView()` shows real
  map tiles. When a page has a map or similarly heavy iframe, spot-check it with a one-off
  non-fullPage screenshot rather than trusting the fullPage capture for that component.
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- Optional viewport size: `node screenshot.mjs http://localhost:3000 label 390 844` (width, height — defaults to 1440×900; capture is always full-page regardless of the height passed).
- `screenshot.mjs` lives in the project root. Verified working via a throwaway round-trip test on 2026-08-15.
- After screenshotting, read the PNG from `temporary screenshots/` with the Read tool — Claude can see and analyze the image directly.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px"
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing

## Output Defaults
- This project overrides the single-file default: **five** self-contained HTML files in the
  project root (`index.html`, `catering.html`, `restaurant.html`, `about.html`, `contact.html`),
  each with inline styles, its own `<title>` and meta description.
- Tailwind CSS via CDN: `<script src="https://cdn.tailwindcss.com"></script>`
- Real photography lives in `brand_assets/` (harvested from the client's existing site — see
  `IMAGES.md`). Placeholder images (`https://placehold.co/WIDTHxHEIGHT`) only where no real photo
  exists, and clearly marked as a placeholder needing a real shoot.
- Mobile-first responsive.

## Brand Assets
- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.

## Anti-Generic Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Responsive Formatting
- Verify every page at **360, 390, 768, 1024, 1440px**. No horizontal scroll, no clipped buttons,
  no text touching edges, 44×44px minimum tap targets. (Full rules extracted from the packaged
  `responsive-web-formatting.skill` — see that file for the complete checklist; not registered as
  an installed skill in this session, so its rules are applied manually.)

## Hard Rules (general default — see project brief for this-project overrides)
- Do not add sections, features, or content not in the reference — **suspended for this project**;
  there is no reference image, so design from scratch per the guardrails.
- Do not "improve" a reference design — match it — **suspended for this project**, same reason.
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color
