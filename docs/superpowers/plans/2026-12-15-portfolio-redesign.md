# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Shorten and re-layout the shassanahmed.space homepage (featured carousel + compact project grid, experience timeline, contact panel) and add rendered motion (HyperFrames hero loop and project clips) plus Canva cover art.

**Architecture:** The site stays static HTML/CSS/JS on GitHub Pages. Pure logic (featured selection, category/filter model, experience truncation) lives in `redesign-core.js` (UMD, testable with `node --test`); DOM wiring lives in `redesign.js`; styles in `redesign.css`, loaded last so it overrides the layered legacy CSS. Videos are produced in a separate `motion/` HyperFrames project and rendered into `media/`.

**Tech Stack:** HTML/CSS/vanilla JS, Node 26 `node:test`, HyperFrames CLI (`npx hyperframes`), ffmpeg 9.1, Canva connector, built-in browser for verification.

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-redesign-design.md`

## Global Constraints

- Hero video ≤ ~1.5 MB; each preview clip ≤ ~600 KB; clips `muted playsinline loop`, `preload="none"`, started only when in view.
- `prefers-reduced-motion: reduce` → no video plays; static SVG/poster/cover shown.
- Keyboard-operable tiles and carousel, visible focus, 44px minimum targets, alt text on every image.
- Palette: background `#0b1424`, panel `#19283c`, accent `#82b5ff`; headings Space Grotesk, body DM Sans.
- Featured six, in order: `identity-asset-intelligence`, `compliance-as-code`, `soc2-audit-evidence-tracker`, `ai-governance`, `assurance`, `vendor-risk`.
- `/presentation/` keeps all 31 slides; homepage carousel shows only the featured six.
- Do not commit, push or deploy; the owner publishes.

## Review Focus

- A project whose category has no human label (future data) → still gets a filter button (falls back to capitalized category). Test in Task 1.
- Featured id missing from slide data → skipped, carousel still renders the rest. Test in Task 1.
- Role with ≤ 3 points → no "Show all" toggle. Test in Task 1.
- Video file fails to load or autoplay is blocked → static image stays visible (video sits on top of poster, hidden on `error`). Checked in Task 6 browser verification.
- Deep links `#project-<id>` from journey/skills cards → land on the tile and open it. Checked in Task 6.

---

### Task 1: Pure logic module

**Files:**
- Create: `redesign-core.js`
- Test: `tests/redesign-core.test.mjs`

**Interfaces:**
- Produces (on `window.RedesignCore` in browser, `module.exports` in Node):
  - `FEATURED_IDS: string[]` (the six above)
  - `pickFeatured(slides: Slide[], projects: Project[], ids = FEATURED_IDS) -> Slide[]` — maps each id to a project's `presentation.id`, then to the slide whose `title` equals that project's `name` (or whose `url` contains the project's `presentation.demo`); missing ones skipped; order follows `ids`.
  - `categoryFilters(projects) -> {key, label, count}[]` — `all` first, then each distinct category in first-seen order. Labels: assurance "Assurance & audit", cloud "Cloud engineering", engineering "GRC engineering", governance "Governance", security "Security", practice "Practice labs"; unknown → capitalized key.
  - `splitPoints(points: string[], n = 3) -> {shown: string[], hidden: string[]}`

- [ ] **Step 1: Write failing tests** — `categoryFilters` on the real `data.js` returns keys `[all, engineering, assurance, governance, security, practice, cloud]` with `all.count === 23` and per-key counts summing to 23; unknown category `"ot"` gets label `"Ot"`; `pickFeatured` on real data returns 6 slides whose titles start with "Identity & Asset", "AWS Compliance", "SOC 2 Audit", "Responsible AI", "Cloud Assurance", "Third-Party"; with ids `["nope","vendor-risk"]` returns 1; `splitPoints(["a","b"])` → `hidden.length === 0`; `splitPoints` of 9 → 3/6.
- [ ] **Step 2:** `node --test tests/` → FAIL (module missing).
- [ ] **Step 3:** Implement `redesign-core.js` (UMD wrapper).
- [ ] **Step 4:** `node --test tests/` → all pass.

### Task 2: HyperFrames hero loop

**Files:**
- Create: `motion/` (HyperFrames project, `motion/hero/index.html`), outputs `media/hero-loop.mp4`, `media/hero-loop.webm`, `media/hero-poster.jpg`

- [ ] **Step 1:** Load skills `hyperframes`, `hyperframes-cli`; scaffold project in `motion/`.
- [ ] **Step 2:** Composition 1160×930, 6 s, 30 fps, seamless loop: noisy broadcast waveform (`#526b8c` on `#a2b6d1` card, same grid as SVG) → peaks settle to the flat line → line converges into the centre → shield draws, check mark pops → orbits pulse → fades back to frame 0. Labels "01 / ON AIR" and "02 / CLOUD SECURITY" as in the SVG.
- [ ] **Step 3:** Render; encode with ffmpeg to H.264 MP4 (`-crf 28 -preset slow -movflags +faststart -an`) and VP9 WebM; poster = frame 0.
- [ ] **Step 4:** Verify: `ls -l media/` sizes ≤ 1.5 MB each; extract frames at 0 s and 5.9 s and confirm they match visually (loop seam).

### Task 3: HyperFrames preview clips for the featured six

**Files:**
- Create: `motion/clip/index.html` (one composition, parameterized), outputs `media/clips/<id>.mp4` + `.jpg` poster

- [ ] **Step 1:** Composition 960×540, 5 s: project cover/screenshot slow push-in, metric (`slide.proof` first segment) counts/slides in, three `frames` steps tick in sequence, accent `#82b5ff` on `#0b1424`.
- [ ] **Step 2:** Render once per featured id with variables from `project-showcase-data.js`.
- [ ] **Step 3:** Verify each clip ≤ 600 KB and poster exists.

### Task 4: Canva covers and share image

**Files:**
- Create: `media/covers/<presentation-id>.png` for the 10 projects without `presentation.image`; `media/og-image.png` (1200×630)
- Modify: `index.html` `<head>` — add `og:image`, `twitter:card`

- [ ] **Step 1:** Generate one consistent cover style in Canva (dark navy, accent blue, project title + kicker, abstract GRC motif); export PNG 1000×560.
- [ ] **Step 2:** Generate OG image (name, "Live news. Cloud security.", role line); export 1200×630.
- [ ] **Step 3:** If Canva is unavailable, render the same covers from a HyperFrames still composition and note it.
- [ ] **Step 4:** Verify each file opens and is < 250 KB (compress with ffmpeg if not).

### Task 5: Homepage layout (grid, featured carousel, timeline, contact, fonts)

**Files:**
- Create: `redesign.js`, `redesign.css`
- Modify: `index.html` (load core + redesign last; carousel `data-featured`; replace stacked-card render with tile render; experience + contact render), `project-showcase.js` (honour `slider.dataset.featured` via `RedesignCore.pickFeatured`)

**Interfaces:** Consumes Task 1 API; media paths from Tasks 2–4.

- [ ] **Step 1:** Hero: `<video class="hero-video" autoplay muted loop playsinline poster="media/hero-poster.jpg">` layered over the SVG figure; JS removes it under reduced motion or on `error`.
- [ ] **Step 2:** Carousel on homepage shows featured six; slide visual shows the clip (falls back to image).
- [ ] **Step 3:** Grid: 3 columns ≥ 1000px, 2 ≥ 640px, 1 below. Tile = cover (image / Canva cover), kicker, title, summary clamped to 2 lines, ≤ 3 tags, "Details" button (`aria-expanded`) that expands the tile to full row with question, proof, points, actions. Keep `id="project-<id>"`; on `hashchange`/load, open the targeted tile.
- [ ] **Step 4:** Filters built from `categoryFilters`, with counts.
- [ ] **Step 5:** Experience timeline: first 3 points per role, "Show all N" toggle (`aria-expanded`).
- [ ] **Step 6:** Contact panel: headline, copy-email button (Clipboard API, "Copied" live region), LinkedIn, resume buttons.
- [ ] **Step 7:** `redesign.css` forces `.project-slide h2` and all headings to `var(--heading)`.

### Task 6: Verification

- [ ] **Step 1:** `node --test tests/` passes.
- [ ] **Step 2:** Serve locally (`.claude/launch.json`, `npx http-server -p 4173 -c-1`); check console has no errors; page height roughly halved (record before/after `document.body.scrollHeight`).
- [ ] **Step 3:** Desktop and mobile (375px) screenshots of every section; each filter shows ≥ 1 tile and the 3 previously orphaned projects appear under their filter.
- [ ] **Step 4:** Reduced-motion emulation → no video elements playing; `#project-isms` deep link opens that tile; /presentation still shows 31 slides.
