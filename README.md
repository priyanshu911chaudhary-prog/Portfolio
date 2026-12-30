# Priyanshu - Portfolio

Personal portfolio exploring full-stack engineering, generative AI, and creative development.

## Development

Requires a compatible Node.js version and npm. Install the locked dependencies:

    npm ci

Start the local development server:

    npm run dev

Validate the project:

    npm run lint -- --deny-warnings
    npm run build

## Production deployments

The Vercel project `portfolio` tracks `main` on GitHub. Each push to that branch
triggers a production build for [the live portfolio](https://portfolio-sage-nine-96.vercel.app/).
Check the commit SHA and deployment status in Vercel before verifying a release.

## Vercel security

Deploy the Vite build from `dist`. Keep the Vite dev and preview servers local.
`vercel.json` sets response headers and long-lived caching for hashed assets.
The postbuild check verifies the inline theme script against the CSP. Review
intentional script edits before replacing its SHA-256 hash. Inline styles support
the animations. Keep secrets out of browser code and all `VITE_*` variables.

### One-time firewall setup

The production project already has this rule enabled. Skip this step for normal
deployments. For a new project, sign in and link this directory to that
project. Run these commands from the project root.

    npx vercel@69.11.1 login
    npx vercel@69.11.1 link
    npm run firewall:stage

Review the draft in the project's Firewall tab and publish it. Check for unrelated
pending edits first. Deploying the site alone does not publish firewall rules.
Run `node scripts/firewall.mjs --dry-run` to inspect the rule offline.

The starting limit is 1,200 requests per IP per Vercel region per fixed 60-second
window across all paths, including assets. Excess requests receive HTTP 429.
One cold Chromium visit used 28 requests. Watch shared campus IPs and video range
requests in the Firewall dashboard and adjust the rule if normal users hit the
limit. Check [Vercel's plan limits](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
before publishing. Edit the existing rule for changes instead of staging duplicates.

## Current implementation

- Stage 1: React + TypeScript + Vite foundation, design tokens, self-hosted fonts, persistent theme preference, shared content, and semantic page structure.
- Stage 2 includes an interactive Tech Text name, a [Topography](src/components/react-bits/Topography/PROVENANCE.md) background, internship availability, Rotating Text for project types, a student bio, profile links and a centered Pill Nav with active-section tracking.
- Selected Work features Archon, PRism, and fit-PRO in alternating rows. Each project includes a description, technology tags, and links to its repository and any live app.
- Expertise shows four capability cards and two draggable rows of technology logos. Pausing the rows displays the whole stack. The static list is also the default for visitors who prefer reduced motion.
- Stage 5: Creative Lab with locally captured previews and links to Fizzi and Net-Craft Studio.
- The hero now contains the Stage 7 contact actions. [Fold Send](src/components/react-bits/FoldSend/PROVENANCE.md) requests a draft in the visitor’s mail app, [Call Chip](src/components/react-bits/CallChip/PROVENANCE.md) shows clipboard feedback and [Sling Button](src/components/react-bits/SlingButton/PROVENANCE.md) opens LinkedIn and GitHub. Edit contact details in `src/content/site.ts`.
- The footer uses Animated Content and Star Border for the email invitation, profile links and return to the top.
- Squish Switch toggles light and dark themes. The initial theme follows the system until the visitor makes a selection.

## Showcase reels

Place browser-compatible MP4 files in `src/assets/reels/` using the names `archon.mp4`, `prism.mp4`, and `fit-pro.mp4`. Vite discovers them at build time. Each 16:9 slot remains empty until its MP4 is available, then displays the video directly with native controls.

Creative Lab uses a stack of screenshots with React Bits Scroll Float, Animated Content, and Fade Content. Hover or focus a project to bring it forward. Small screens and touch devices show each image alongside its link.

[Behind the build](src/sections/BehindBuildSection.tsx) pairs each project with two interactive scenarios. The diagrams illustrate the code without running the services. When updating [the case studies](src/content/buildNotes.ts), check the implementation and test links against the same Git commit.

## Component provenance

- [React Bits source overview](src/components/react-bits/README.md) and [license](src/components/react-bits/LICENSE.md).
- Hero and header additions include [Tech Text](src/components/react-bits/TechText/PROVENANCE.md) and [Squish Switch](src/components/react-bits/SquishSwitch/PROVENANCE.md).
- Selected Work uses [Scroll Float](src/components/react-bits/ScrollFloat/PROVENANCE.md), [Animated Content](src/components/react-bits/AnimatedContent/PROVENANCE.md), and [Star Border](src/components/react-bits/StarBorder/StarBorder.tsx).
- Expertise uses the same SVG contours as Selected Work behind the grid, Scroll Float for the title, [Magic Bento](src/components/react-bits/MagicBento/PROVENANCE.md) for cards, Fade Content for headings, Animated Content for tags, and [Logo Loop](src/components/react-bits/LogoLoop/PROVENANCE.md) with local SVG logos.

## Performance

The default Topography background loads separately, uses WebGL 2 and renders a still landscape with reduced motion. A subtle dot pattern remains visible without WebGL. Vite development also supports `?bg=aurora` and `?bg=lines` for comparing backgrounds with motion enabled.

The hero uses a static heading and project type for reduced motion. Screen readers receive the full list of project types. Project rotation pauses when the hero is offscreen. Creative Lab screenshots load lazily.
