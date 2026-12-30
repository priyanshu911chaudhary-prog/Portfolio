# Phase 1 · Identity studies

The HTML file at the repo root is a second Vite dev entry. Open [/design-lab](http://localhost:5173/design-lab) without a trailing slash. The normal app imports none of this folder. Keep Vite's production entry at index.html only. Do not move the lab HTML into public or deploy a source tree.

The URL records concept (1–5), size (Desktop, Tablet, Mobile), theme (light, dark), and optionally with (the second concept). Frame URLs use frame instead of concept. Frames have independent documents and real CSS widths of 1280, 820 and 390 pixels. They scale down on narrow hosts. Full size opens a responsive viewport without the lab controls. Later phases are listed but deliberately unavailable pending approval.

Source of truth for portfolio information and links is ../content/site.ts. The forms, landscape, conceptual technology map and stickers are original SVG/CSS studies, not product screenshots. Afterimage uses the two existing Creative Lab captures.

## React Bits review

Reviewed the [official catalogue](https://reactbits.dev/get-started/index) and the [official license](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md). The normalized license matched [the project's copy](../components/react-bits/LICENSE.md), MIT plus Commons Clause. Keep that notice with the app. Do not sell or redistribute the components separately.

Registry SHA-256 values below identify the downloaded TypeScript/CSS JSON items prior to local adaptations.

| Source | Registry SHA-256 | Local use |
| --- | --- | --- |
| [Magnet](https://reactbits.dev/r/Magnet-TS-CSS.json) | 2B97D63129C6531E270E857710CED49D50680126D49D9AD74A7C3D2AA391AA47 | Redshift and Soft Press, no external dependency. Shared pointer listeners, spring sleeps at rest. Limited offsets, no moving hit areas. Spans for button content and post-commit settings updates. |
| [Blur Text](https://reactbits.dev/r/BlurText-TS-CSS.json) | E540E132143F6DCEDF46A77DCA6077D0BC37A8590A4397772DA571752A7FC890 | Fieldnotes and Soft Press, Motion 12.23.12. Load trigger only, short word groups, no looping. Kept the accessible text equivalent, moved callback sync out of render and removed unused mid-flight trigger changes. |
| [Animated Content](https://reactbits.dev/r/AnimatedContent-TS-CSS.json) | 4B1D19C4AFB76660CF6246B33245B1CEFDE8AF77AE6561724265252F5B7C3838 | Redshift and Circuit. Reuse existing GSAP 3.15.0 adaptation, limited translation and opacity on mount. |
| [Fade Content](https://reactbits.dev/r/FadeContent-TS-CSS.json) | A02F1C4DEC8A28BDB10383BB81BA54BE2B375DBFF42AA1D12BC5F63268F759AC | Circuit and Afterimage. Reuse existing GSAP version, opacity only. No noise filter, continuous animation or scroll listener needed for the reveal. |

No new runtime dependencies. The GSAP sources differ from the registry only in existing callback synchronization and target selection. Both revert their contexts and honor reduced motion. Preview remounts on motion preference changes. With reduced motion, Blur Text becomes static text, Magnet is disabled and CSS transitions and animations are suppressed. Primary actions are native buttons, links, disclosure controls and a range input.

Also considered Variable Proximity, Decrypted Text, Shiny Text, Count Up and Circular Text. Avoided per-letter measurements, scrambling, perpetual highlights and counters because they obscure these type samples or suggest unsupported metrics. The library's navigation, scrolling, gallery, background and logo components can be reviewed separately for their respective phases.

Fraunces, IBM Plex Mono, Bricolage Grotesque and Anton are pinned Fontsource dev dependencies with OFL-1.1 notices in their installed packages. Inter and Space Grotesk are already local. No remote font or image requests are required.
