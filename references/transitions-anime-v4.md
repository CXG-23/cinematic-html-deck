# Bespoke Anime.js v4 Chapter Transitions

Use **Anime.js v4 UMD** (`const { animate, createTimeline, stagger } = window.anime;`) vendored inline in `<script id="anime-umd">` so transitions work 100% offline.

## 1. Golden Rules for Stage Transitions

1. **Chapter Seal Hold (`1.2s`)**: When crossing a major chapter boundary (`fromSec !== toSec`), overlay a centered editorial registration seal (`.fx-seal__box` with 4 corner registration crosses `+`, chapter tag `PART II · 02`, Chinese title, and 1-line subtitle). Hold it cleanly for **`900–1200ms`** while swapping the underlying slide behind the opaque/semi-opaque transition surface.
2. **Input Lock + Failsafe `guardTimer`**:
   - Maintain an `inTransition` flag so accidental double-clicks on a wireless clicker don't stack overlapping animations.
   - Always arm `const guardTimer = setTimeout(safeFinish, 2600);` so even if a browser tab pauses mid-animation, the stage swaps cleanly and releases lock.
3. **Direction Awareness (`dir = +1 | -1`)**: Forward presses sweep left-to-right (or top-to-bottom); backward presses reverse the origin cleanly.
4. **Reduced Motion Fallback**: If `prefers-reduced-motion: reduce` or `?print=1` is active, call `onSwap(); onDone();` immediately.

## 2. Six Signature Transition Modes

Assign one distinct mode per chapter boundary (`pairKey = min(fromSec, toSec) + '-' + max(fromSec, toSec)`):

| Boundary | Mode Name | Visual Craft & Key Anime.js v4 Pattern |
|---|---|---|
| `0 ↔ 1` (Cover/Home → Part 1) | **3D Isometric Cubes Flip Wave** | `9×5` grid of true CSS 3D cubes (`preserve-3d`, 4 faces). `stagger(20, { grid: [9, 5], from: dir > 0 ? 'first' : 'last' })` rotating `rotateX: [-72, 0]`, `rotateY: [-65, 0]`, `scale: [0, 1.04, 1]` (`outBack`), hold seal 1.2s, reverse wave out. |
| `1 ↔ 2` | **Dual-Ink Risograph Misregistration + Bayer 4×4 Halftone Seal** | Offset cyan/cobalt & vermilion overprint plates (`translateX: ±8px` misregistration snap), plus a `12×7` grid of halftone dots staggered using a **4×4 Bayer ordered dithering matrix** (`BAYER_4X4[r % 4][c % 4] * 16ms`) for authentic printmaker texture. |
| `2 ↔ 3` | **Duotone Skewed Overprint Ink Curtains** | Two skewed full-height ink curtains (`cobalt` + `vermilion`, `skewX(-8deg)`) sweeping across with a `55ms` registration lag plus a bright hairline trim rule streaking edge-to-edge (`outExpo` → hold seal → `inExpo`). |
| `3 ↔ 4` | **3D Split-Slat Origami Blinds** | 5 horizontal full-width 3D slats (`perspective: 1400px`) folding shut (`rotateX: [-94, 0]`, `stagger(42)`) → hold seal → folding open (`rotateX: [0, 94]`). |
| `4 ↔ 5` | **3D Radial Cubes Ripple** | `10×6` grid of 3D cubes erupting from the center outward (`stagger(18, { grid: [10, 6], from: 'center' })`) → hold seal → collapsing back from center. |
| `5 → End` | **Perforated Stub Tear & 3D Sheet Drop** | Dashed perforation seam glows at top edge; old slide tilts slightly (`rotateZ: -1.6deg`, `translateY: 6px`), then detaches and drops cleanly off-screen (`translateY: '112%'`, `rotateZ: 7.5deg`, `rotateX: -18deg`, `inCubic`) revealing the Closing/References sheet underneath. |

## 3. Minimal Reference Pattern (Seal + Guard)

```js
function runCreativeChapterTransition(fromSec, toSec, dir, oldLayer, nextLayer, onSwap, onDone) {
  const { animate, createTimeline, stagger } = window.anime || {};
  if (!fxStage || !animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onSwap();
    onDone();
    return;
  }
  fxStage.innerHTML = '';
  let finished = false, swapped = false;
  const doSwap = () => { if (!swapped) { swapped = true; onSwap(); } };
  const safeFinish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(guardTimer);
    doSwap();
    fxStage.innerHTML = '';
    onDone();
  };
  const guardTimer = setTimeout(safeFinish, 2600);

  // 1. Animate cover-in (320-410ms) + chapter seal entrance (delay 220ms)
  // 2. Hold chapter seal cleanly for 1200ms -> call doSwap() behind cover
  // 3. Animate seal fade-out + cover-out (300-350ms) -> onComplete: safeFinish
}
```

## 4. Sub-Slide Transitions (Within Same Chapter)

- Keep same-chapter transitions fast and subtle (`240–320ms`) so the speaker maintains conversational momentum:
  - Horizontal deck flow: slight directional slide (`translateX: dir * 36px → 0`, `opacity: 0 → 1`, `outCubic`).
  - Vertical methodology chain (e.g., Section 4 connected spine): vertical slide (`translateY: dir * 44px → 0`) synchronized with the animated vertical progress spine filling down to the next node.
