# Priyanshu Chaudhary - Portfolio

Work-in-progress personal portfolio exploring full-stack engineering, generative AI, and creative development.

## Development

Requires a compatible Node.js version and npm. Install the locked dependencies:

    npm ci

Start the local development server:

    npm run dev

Validate the project:

    npm run lint -- --deny-warnings
    npm run build

## Current implementation

- Stage 1: React + TypeScript + Vite foundation, design tokens, self-hosted fonts, persistent theme preference, shared content, and semantic page structure.
- Stage 2: cinematic two-line particle title, particle backdrop, rotating roles, Star Border call to action, and floating responsive Pill Nav with active-section tracking.
- Stage 3: responsive Selected Work Magic Bento showcase featuring Archon, PRism, and fit-PRO, with project descriptions, technologies, repository links, and a live-app link where available. The showcase uses Electric Border, Scroll Float, Animated Content, and Fade Content with desktop motion gating and static mobile/reduced-motion layouts.
- Dark, light, and system theme options, including reduced-motion and mobile hero fallbacks.

Project card artwork is illustrative rather than a screenshot of the actual products. Real screenshots are deferred. Expertise, Creative Lab, About, and Contact are structural previews for subsequent stages.

## Component provenance

- [React Bits source overview](src/components/react-bits/README.md) and [license](src/components/react-bits/LICENSE.md).
- Stage 3: [Magic Bento](src/components/react-bits/MagicBento/PROVENANCE.md), [Electric Border](src/components/react-bits/ElectricBorder/PROVENANCE.md), [Scroll Float](src/components/react-bits/ScrollFloat/PROVENANCE.md), [Animated Content](src/components/react-bits/AnimatedContent/PROVENANCE.md), and [Fade Content](src/components/react-bits/FadeContent/PROVENANCE.md).

## Performance follow-up

The Stage 3 production build succeeds; the added animations increase the JavaScript entry chunk beyond Vite's default size-warning threshold. Bundle optimization is deferred to the performance pass rather than hidden by raising the warning limit.
