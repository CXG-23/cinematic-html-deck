# Visual Systems & Anti-AI-Slop Rules

Choose **one** visual system per presentation based on domain tone. Never mix neon gradients with warm editorial paper, and never use purple/violet as a default "AI" accent.

## 0. The Five Aesthetic Benchmarks (一眼就能记住的视觉语言)

Every template or custom deck must satisfy all five criteria — pass the **Textless Recognition Test**:
1. **Unmistakable Identity**: One bold iconic visual subject per deck, never recycled left-text/right-card skins.
2. **Daring Asymmetric Composition**: Monumental focal sculpture + strong negative space (`60%+` open canvas on cover).
3. **Tactile Materiality**: Procedural grain/fibers, chromatic glass dispersion, machined metal bevels, letterpress ink & cinnabar seals.
4. **Playable Background Installation**: Users can drag, swipe, or click the background itself to manipulate light, ink, compass waves, or solar elevation.
5. **Cross-Domain Reusability**: Clean copy slots fitting academic defenses, product launches, and business keynotes.

## 1. Curated Flagship Visual Systems

| System | Iconic Subject (Textless Signature) | Primary Ground & Alt Theme | Primary Ink | Accent 1 | Accent 2 |
|---|---|---|---|---|---|
| **01. Optical Prism Lab** | Giant 3D triangular crystal prism + sweeping chromatic laser fan | `#05070D` obsidian darkroom (Alt: `#EEF0F3` alabaster gallery) | `#F4F7FC` / `#10141C` | `#5EF2D6` prism mint | `#FF8C66` spectral coral |
| **02. Mineral Ink & Gold Leaf** | Layered malachite mountains + 24K gold ridge tracings + vertical cinnabar seal | `#F3EDE0` fibrous Xuan paper (Alt: `#111413` obsidian gold lacquer) | `#1B2220` / `#F2EAD9` | `#1F5F58` celadon ink | `#B93629` cinnabar seal |
| **03. Brutalist Swiss Monolith** | 72/28 Swiss poster split + giant calibrated compass & magnetic needle field | `#F4F2EC` museum bone (Alt: `#141619` anodized black aluminum) | `#121417` / `#F2F1ED` | `#E03522` signal vermilion | `#1745D6` Swiss cobalt |
| **04. Cinematic Solar Horizon** | Colossal draggable solar orb + 3D liquid ocean reflection light-pillar | `#0E4EA6 → #0A305C` cobalt midday sea (Alt: `#1E224C → #EA7252` golden sunset) | `#FFFFFF` / `#10253C` on paper | `#FFD97D` solar gold | `#F06A4B` film coral |
| **Starter. Risograph Paper + Cobalt** | Clean blank 4-screen architecture for fully custom layouts | `#F6F1E7` warm cotton paper + subtle procedural grain | `#18202C` deep charcoal ink | `#1D4ED8` cobalt riso ink | `#D9483B` vermilion stamp |

## 1.5 Living Canvas Performance Discipline

- **Zero `ctx.filter = blur(...)` in 60fps loops**: Canvas blur filters stall CPU-only laptops and headless PDF/screenshot runners. Achieve soft volumetric glows, silk aurora ribbons, and painterly clouds exclusively with layered `createLinearGradient` / `createRadialGradient` fills.
- **Unoccluded Living Canvas**: Never wrap the slide stage in an opaque full-screen box (`opacity > 0.85`) that hides the animated background. Use airy translucent glass or open postcard margins so 40–60% of the living background remains visible.
- **Print-Safe Polaroids & Gradient Text**: Avoid `text-shadow` directly on `background-clip: text` spans (prevents Chromium PDF vector hairlines), and pair 3D card flips with `opacity`/`z-index` swaps so print PDFs never render mirrored backfaces.

## 2. Hard Layout & Typography Rules

1. **Zero Viewport Overflow**: Every slide stage is strictly `100vw × 100vh` (`overflow: hidden`) designed for both `1440×900` and `1280×720` projector ratios. Use `clamp()` for headings and generous breathing margins (`padding: clamp(20px, 3vh, 38px) clamp(28px, 4vw, 56px)`).
2. **Stage Readability Floors**:
   - Slide title (`h1`/`h2`): `clamp(24px, 2.8vw, 38px)`
   - Primary body & evidence copy: `>= 14px` (target `15–17px`)
   - Captions / badges / footnotes: `>= 11.5px`
   - Tabular figures (`font-variant-numeric: tabular-nums`) on every KPI, metric, and table cell.
3. **Top Chapter Bar Highlight**:
   - Display the presentation's 4–5 chapters in a clean top bar on all inner slides.
   - Dynamically mark the current chapter pill active in primary accent ink (`background: var(--accent); color: #fff`) on every beat change — never leave the header static.
4. **Procedural Paper Grain**:
   - Generate a tiny `128×128` offscreen `<canvas>` noise pattern at 2–4% opacity (`makeGrain`) instead of heavy external texture PNGs. Keeps file size tiny and print crisp.
5. **Anti-AI-Slop Copy Guardrails**:
   - Ban empty buzzwords (`赋能`, `重塑`, `颠覆`, `范式跃迁`, `全链路闭环生态`).
   - Ban double em-dashes (`——`) in body copy; use clean Chinese commas, colons, or split into two crisp sentences.
   - Replace generic "3 equal bullet cards with icons" with real artifacts: annotated source tables, real logs, real microscopy crops, contrast matrices, and timeline spines.
