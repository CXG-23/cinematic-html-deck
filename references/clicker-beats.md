# Clicker Beat Engine & Stage Shortcuts

Wireless presentation clickers typically emit `PageDown` / `PageUp` or `ArrowRight` / `ArrowLeft` (and sometimes `Space` / `Enter`). Never rely on hover-only or mouse-only clicks to reveal critical content on stage.

## 1. Screen vs. Beat Separation

Define an explicit ordered `BEATS` array where each entry maps a clicker press to `(screenId, chapterIndex, subAction, label)`:

```js
const BEATS = [
  { screen: 'cover', sec: 0, label: '封面' },
  { screen: 'home',  sec: 0, label: '汇报提纲' },
  { screen: 's1a',   sec: 1, label: '一·选题 1/2' },
  // Same screen 's1b' stepped across 3 clicker beats!
  { screen: 's1b',   sec: 1, sub: 'overview', label: '表 1 全览' },
  { screen: 's1b',   sec: 1, sub: 'sampleA',  label: '样品 A 正确对照' },
  { screen: 's1b',   sec: 1, sub: 'mismatch', label: '样品 B 错配链路' },
  // ...
];
```

### Why This Works on Stage
- When `nextBeat.screen === curScreen` (same screen, different `sub`): **do not re-mount the DOM or trigger a page transition** — invoke the screen's live state controller (e.g., `setS1Mode('sampleA', true)`) with a crisp micro-animation and ClickSpark!
- When `nextBeat.screen !== curScreen` and `nextBeat.sec === curSec`: run a fast same-chapter slide transition (`~280ms`).
- When `nextBeat.sec !== curSec`: run the bespoke Anime.js v4 chapter transition with the `1.2s` chapter title seal hold.

## 2. Standard Stage Keyboard & Clicker Map

| Key / Input | Action |
|---|---|
| `ArrowRight`, `PageDown`, `Space`, `Enter` | Next beat (`goToBeat(curBeat + 1)`) |
| `ArrowLeft`, `PageUp`, `Backspace` | Previous beat (`goToBeat(curBeat - 1)`) |
| `Home` / `End` | Jump to Beat `0` / Last Beat |
| `G` | Toggle **Q&A Quick-Jump Grid** (thumbnail/card list of all screens for instant judge Q&A jumps) |
| `N` | Toggle **Rehearsal Countdown Timer** (e.g., `06:00` or `07:00`, turns amber at `< 1:00`, red at overtime) |
| `F` | Toggle native Fullscreen (`document.documentElement.requestFullscreen()`) |
| `Escape` | Close Q&A grid / modal |
| Top Chapter Pill Click | Jump straight to that chapter's first beat (`CHAPTER_FIRST_BEAT[sec]`) |

> Guard against hijacking inputs: ignore keyboard navigation when `e.target` is an `<input>`, `<textarea>`, or `<select>`, or when `metaKey`/`ctrlKey`/`altKey` is held.

## 3. Top Stage Bar Active Highlight Discipline

Every inner screen renders a shared top bar showing all chapters (`01`..`05`):
- Call `hydrateStageBar(layer, isCrossChapter)` on mount.
- Set `.is-active` on the button matching `beat.sec`, filling it with primary accent ink (`--accent`) and white text so the audience always knows where they are in the talk.
- Keep the beat counter badge (`05 / 21`) synchronized on **both** cross-screen jumps and in-screen sub-beat steps (`syncBeatMetaOnly(idx)`).
