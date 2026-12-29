---
name: cinematic-html-deck
description: >-
  Create reusable offline interactive HTML presentations, thesis defenses, research
  talks, portfolios and product pitches. Use for HTML slides, 翻页笔演示, 答辩,
  金翎, 朱墨, 错版, 紫晶光室, 青绿山河, 磁力构成, 晴海放映, timed speaking scripts and printable 16:9 handouts.
---

# Cinematic HTML Deck

Create a single-file presentation that works offline. Preserve the user's language, audience and substantive claims. Use the user's supplied evidence. Label illustrative data clearly, and remove template filler before delivering a final talk.

## Select a visual system

Use the [studio](templates/Cinematic-Deck.html) and its [model reference](references/studio.md). The studio contains seven styles, with one active at a time. Honor a requested style. Otherwise automatically choose one style based on topic, audience, evidence and mood. Do not ask the user to pick. Include audience and purpose in your local working model if known. Use the offline auto selector by default. If its keywords miss the meaning of the source, use the matching explicit style name. Preserve the recognizable silhouette, readable negative space and accessible interactive controls.

| Style | Build name | Direction |
| --- | --- | --- |
| 朱墨 | folio | Warm editorial paper, vermilion and indigo, a torn edge controlled by the presenter. Default for narrative and general decks. |
| 金翎 | kin | Gold leaf, lacquer and flying cranes. A folding fan opens across chapter changes. Use short vertical Chinese titles where possible. |
| 错版 | offset | Cobalt, halftone sculpture and acid-yellow strips. Use bold headlines and a light data layout. |

| 紫晶光室 | prism | Faceted crystal and a movable beam for science or technical research. |
| 青绿山河 | ink | Mineral landscapes and spreading ink for ecology, art and nature. |
| 磁力构成 | swiss | Brushed metal dial and magnetic needle for engineering and business metrics. |
| 晴海放映 | solar | Silkscreen coastline with draggable sun for photography and personal stories. |

The four [standalone examples](templates) retain their own controls. For the optical bench, folding letter, mechanical dial or cassette specifically, customize a copy of its standalone HTML. Use the shared editor when switching a deck across visual systems.

For a fully bespoke layout, a minimal [starter shell](templates/deck-shell.html) is also available. Read [visual systems](references/visual-systems.md) for additional directions. These references describe several possible engines. For the studio, keep its built-in Canvas and Web Animations implementation. It runs offline without an external library.

## Plan the talk

1. Extract the main question, evidence, limitations, takeaway and next action. Use the supplied time limit and audience. Ask only for essential missing information.
2. Map each screen to one point. Separate slide count from click count. Follow [clicker beats](references/clicker-beats.md). Allow extra presses for a data reveal, inspection, switch or comparison. Make the references traceable to the supplied documents.
3. Choose two to four interactions that expose evidence. Use the [interaction guide](references/micro-interactions.md). For example, a loupe can inspect a figure and a scan can pinpoint discrepant rows. Retain navigation, keyboard controls and reduced motion. Remove nonessential examples.
4. Plan a distinct chapter change for each major boundary. Use the eight local effects described in [studio.md](references/studio.md). Keep the title hold and input timeout. For a custom Anime.js implementation, see [transition notes](references/transitions-anime-v4.md).

## Build the artifact

- For a reusable editor, deliver a copy of `templates/Cinematic-Deck.html`. Its `model` JSON contains `theme` and `doc`. Set auto to true for automatic choice. For an explicit style set auto to false and theme to its 0–6 index in the table.
- For a finished presentation, clone the first example from `src/data.cjs`, replace its content, and write a UTF-8 JSON file outside the source tree. Preserve all required chapter and slide keys. Use local PNG, JPEG or WebP data URLs for custom figures. Do not copy unrelated files or external scripts into the artifact.
- Run `node scripts/build.cjs talk.json auto talk.html` from this skill directory, substituting the intended paths and style. It embeds only the chosen art and removes the authoring panel. With no Node.js runtime, edit the model in a working copy of the offline HTML and use its export control. Escape less-than characters in model strings as `\u003c` before inline insertion.
- To change the shared source, edit `src/` and `assets/`, then run `node scripts/build.cjs` followed by `node scripts/check.cjs`. Avoid modifying the user's installed copy for a one-off talk.

## Verify and deliver

Open the resulting HTML in a browser offline. Verify every beat at 1280×720 and 1440×900. Confirm image rendering, active chapter, first and last screens, clicker navigation, direct jumps, timer, transitions and no stuck input on repeated presses. Check long headings, subtitles, units and source labels for overlap. Split dense screens as needed.

For a PDF, use print mode `?print=1` or the [Windows PDF script](scripts/export-pdf.ps1). Expect exactly one 16:9 page per screen. For a timed script or Q&A handout, use the [script guide](references/print-and-script.md), label each advance and allow for transitions and pauses. Report which files were produced and any untested behavior.
