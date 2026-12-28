# Interactive Evidence Micro-Interactions

Use **2 to 4 domain-fitted evidence modules** per deck. Every module must serve proof — never add decorative motion that obscures text or data.

## 1. Dwell-and-Move Optical Loupe (Microscopy / Maps / UI Proofs)
- **Problem**: Static side-by-side images lose detail on a projector; continuous orbital loupe movement looks jittery and distracting.
- **Solution**: Define 3 curated points of interest `STOPS = [{ nx, ny, label }, ...]` in normalized coordinates `[0..1]`.
  1. Animate lens smoothly (`duration: 850ms`, `ease: 'inOutCubic'`) from Stop A to Stop B.
  2. **Dwell** calmly for `1600ms` so the audience actually reads the magnified grain/detail (`zoom = 2.1x`, synced `background-position` inside circular lens with subtle glass rim + crosshair).
  3. Pause auto-tour immediately on pointer hover (`stopTour()`), allowing the speaker to inspect manually if a judge asks during Q&A.
  4. In `?print=1` static mode, lock the loupe cleanly over Stop 1.

## 2. Connected Vertical Spine Rail (Multi-Screen Methodology)
- **Use Case**: A 3-step or 4-step workflow spread across consecutive screens (e.g., *Verify Source → Build 6 Tests → Blind Grading*).
- **Mechanics**:
  - Render a slim left vertical rail with numbered step nodes (`01`, `02`, `03`) connected by a faint dashed track + a solid cobalt progress fill line.
  - On screen arrival, animate the vertical fill downward with Anime.js (`scaleY: [prevRatio, curRatio]`, `duration: 460ms`, `ease: 'outExpo'`) and pulse the newly reached node.
  - Pair with vertical sub-slide transitions (`translateY`) so judges literally feel the methodology flowing step by step from top to bottom.

## 3. Single-Variable Live Toggle (Rule / Counterfactual Proof)
- **Use Case**: Proving that flipping **one** character, parameter, or setting changes the expected verdict (e.g., `M01 / M02` replicate vs `M01 / M01` conflict).
- **Mechanics**:
  - Map Beat A to State 0 (clean baseline) and Beat B (next clicker press on the **same screen**) to State 1 (single variable flipped).
  - Animate the toggle pill (`positionGlider()`), highlight the single mutated character in vermilion (`#D9483B`), swap the verdict badge with `outBack` spring pop, and fire a subtle `ClickSpark` burst at the mutated token.

## 4. Flashlight / Spotlight Evidence Sweep (Raw Logs & Audit Trails)
- **Use Case**: Highlighting 2–3 exact smoking-gun lines inside real verbatim output logs or tables.
- **Mechanics**:
  - Beat A displays the KPI summary + raw log cards cleanly.
  - Beat B dims non-evidence text gently, sweeps a diagonal light beam across the log pane (`translateX`), and draws crisp hand-drawn SVG red circles (`stroke-dashoffset` draw-in) around the exact anomalous phrases.

## 5. Tactile Ambient Polish (Restrained)
- **Title Entrance**: Crisp baseline slit reveal (`translateY: ['105%', '0%']` inside `overflow: hidden` wrapper) or soft `BlurText` focus-in (`filter: blur(6px) → 0`, `320ms`).
- **Card Hover Physics**: Subtle radial spotlight (`--mx`, `--my`) + 2px lift (`translateY(-2px)`). Never use heavy 3D card flips on body text cards.
- **ClickSpark Canvas**: Lightweight `<canvas>` fixed overlay (`pointer-events: none`) that spawns 6–8 crisp radial line sparks on key state flips and auto-stops its `requestAnimationFrame` loop when idle (zero CPU burn when still).
