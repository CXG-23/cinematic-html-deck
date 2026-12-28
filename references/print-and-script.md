# Print-to-PDF Handouts, Citations & Timed Scripts

## 1. Exact N-Page 16:9 Widescreen PDF Handout

Live animated single-file decks only mount one active screen at a time in `#stage`. To export a crisp, judge-ready 16:9 PDF handout where **every screen renders cleanly on its own page**:

1. **Print-Book Trigger (`?print=1` + `@media print`)**:
   - Check `const IS_PRINT = new URLSearchParams(location.search).get('print') === '1';`
   - When `IS_PRINT` is true (or on `beforeprint`), hide `#stage`, `#fxStage`, and HUD chrome, and populate `#printBook` by iterating over the unique ordered screens (`SCREEN_ORDER`).
   - Mount each screen inside `<section class="print-page">` sized strictly to `width: 1440px; height: 810px; page-break-after: always; break-after: page;` (`break-after: auto` on `:last-child` to prevent a trailing blank page).
   - Call `hydrateAssets(page)`, `hydrateStageBar(page, false)`, and set each interactive screen to its richest proof state (e.g., loupe pinned to primary crop, final numbers revealed, no `opacity: 0` waiting on scroll/animation).
2. **Page CSS**:
   ```css
   @page { size: 1440px 810px; margin: 0; }
   @media print {
     body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
     #stage, #fxStage, .hud, .qa-modal { display: none !important; }
     #printBook { display: block !important; }
     .print-page { width: 1440px; height: 810px; overflow: hidden; break-after: page; }
     .print-page:last-child { break-after: auto; }
   }
   ```
3. **Headless Edge Export**:
   - Run `scripts/export-pdf.ps1 -InputHtml "<deck>.html" -OutputPdf "<handout>.pdf" -PrintQuery`.
   - Always use a fresh temporary `--user-data-dir` so headless Edge never collides with the user's open browser profile.
   - Verify the exported PDF's `/Type /Page` count equals `SCREEN_ORDER.length` and visually inspect key pages.

## 2. Chinese Academic Citation Standard (GB/T 7714—2025)

When building academic defense decks, verify real authors, year, title, journal/conference, volume(issue), pages/article ID, and DOI/URL before formatting:
- **Journal article `[J]`**:
  `LEE J M, PARK Y S, MOON J W, et al. Ionic and electronic conductivities of ...[J]. Frontiers in Chemistry, 2021, 9: 778057. DOI:10.3389/fchem.2021.778057.`
  `吴思远, 李泓. 大语言模型在电池科研全流程应用的测评与无机固态电解质综合数据库构建[J]. 物理学报, 2025, 74(16): 160701.`
- **Preprint `[PP/OL]`**:
  `HE J, LU Y, CHENG X, et al. Title[PP/OL]. arXiv(2026-11)[2026-12-21]. https://arxiv.org/abs/...`
- **Conference paper `[C]//`**:
  `WANG X, LIU C. Title[C]//VLDB 2026 Workshop on ..., 2026.`
- **Typography**: Set reference lists in clean Roman (non-italic) serif/songti (`font-style: normal`) with consistent spacing. Never fabricate or guess author names.

## 3. Timed Spoken Script & Minimalist Reading PDF

When producing a companion speaking script + Q&A cheat sheet:
1. **Length Calibration**:
   - Natural Chinese defense pace (including English acronyms, numbers, and `1.2s` chapter transitions): **~250 Hanzi / minute**.
   - Formula: `TargetHanzi ≈ (TargetMinutes × 250)` — e.g. 6 min → `~1,500` Hanzi; 7 min (under 8-min limit) → `~1,750` Hanzi.
   - Always measure actual Hanzi count (`[\u4e00-\u9fff]`) programmatically rather than guessing.
2. **Beat Synchronization**:
   - Prefix every spoken block with its exact beat cue and timestamp: `【第 04 拍 · 切表 1 全览 ｜ 1:16 – 1:30】`.
   - Insert 3–4 bold **控时红线** checkpoints matching major chapter endings.
3. **Minimalist Printable Reading PDF**:
   - Clean A4 portrait (`@page { size: A4 portrait; margin: 13mm 16mm; }`), pure black-on-white typography, no heavy color banners, sized cleanly onto exact double-sided sheet multiples (e.g., 2 pages script + 2 pages basic Q&As + 2 pages deep Q&As & 1-min cheat sheet = 6 full pages, zero orphan trailing page).
4. **Spoken Tone (Anti-AI-Slop)**:
   - Write like a real presenter speaking to live professors — short sentences, concrete numbers, honest scope boundaries, zero flattery openers ("老师问得非常好"), zero double em-dashes (`——`).
