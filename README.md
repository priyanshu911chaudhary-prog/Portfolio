# Priyanshu Chaudhary - Portfolio

Personal portfolio exploring full-stack engineering, generative AI, and creative development.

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
- Stage 4: Engineering Expertise with four project examples, a layered diagram and two pausable technology tracks.
- Stage 5: Creative Lab with locally captured previews and links to Fizzi and Net-Craft Studio.
- Stage 6: About with a personal introduction, education and BU-SIH placement.
- Stage 7: Contact with email, copy-to-clipboard support, LinkedIn and GitHub. Edit contact details in `src/content/site.ts`.
- Stage 8: responsive footer wordmark, back-to-top link, PC favicon and conditional loading of the animated hero role.
- Dark, light, and system theme options, including reduced-motion and mobile hero fallbacks.

Selected Work uses illustrative project artwork. Creative Lab uses screenshots of the live sites.

## Component provenance

- [React Bits source overview](src/components/react-bits/README.md) and [license](src/components/react-bits/LICENSE.md).
- Stage 3: [Magic Bento](src/components/react-bits/MagicBento/PROVENANCE.md), [Electric Border](src/components/react-bits/ElectricBorder/PROVENANCE.md), [Scroll Float](src/components/react-bits/ScrollFloat/PROVENANCE.md), [Animated Content](src/components/react-bits/AnimatedContent/PROVENANCE.md), and [Fade Content](src/components/react-bits/FadeContent/PROVENANCE.md).

## Performance

The hero loads Rotating Text and its motion library separately on supported desktop devices. Mobile and reduced-motion layouts use static role text. Creative Lab screenshots load lazily.
