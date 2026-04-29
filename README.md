# Cosmos Interstellar

A premium space-tourism landing page, ported from a [Google Stitch](https://stitch.withgoogle.com) design into a production-grade React application. Built as a learning project to walk a generated UI through a complete audit, port, animation pass, and accessibility hardening.

> Stack: **Vite 5 · React 18 · TypeScript (strict) · Tailwind CSS 3 · Framer Motion 11**

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Architecture](#architecture)
  - [Design tokens](#design-tokens)
  - [Animation system](#animation-system)
  - [Booking flow](#booking-flow)
  - [Accessibility](#accessibility)
- [Workflow: from Stitch to React](#workflow-from-stitch-to-react)
- [Performance](#performance)
- [Browser support](#browser-support)
- [Roadmap](#roadmap)
- [Credits](#credits)
- [License](#license)

---

## Overview

The project starts from a single-file HTML export produced by Google Stitch (kept untouched in `imported/` as the source of truth) and ports it into a typed, componentized React + Vite codebase. Every audit category from the source design — typography, color, spacing, animation, accessibility, dead code — is addressed in a series of discrete commits, each diffable against the original import.

The end result is a static SPA with cinematic entrance animations, a focus-trapped mobile menu, a shared booking modal that every CTA opens, and full reduced-motion support, served by Vite's dev server in development and producing a small static `dist/` bundle for deployment.

## Features

### User-facing

- **Cinematic hero** with a 1080p NASA Earth-from-ISS background video on continuous loop, scroll-linked parallax (`useScroll` + `useTransform`), and a word-by-word headline reveal
- **Liquid-glass design system** — glassmorphism panels with luminous borders, nebula-glow gradients, and HUD-style typographic accents
- **Scroll-triggered entrances** on every section, card, and image (blur-slide-up, configurable easing, viewport `IntersectionObserver` at 10% threshold)
- **Staggered grids** for fleet, destinations, pricing, and safety metrics (0.09 s per item)
- **Live counters** that animate from zero to their target on viewport entry
- **Animated metric bars** that fill from zero to their reading
- **Spring-physics hover** for cards (`y: -7, scale: 1.018`, spring 300/22) with nested icon depth (`y: -3, delay: 0.15s`)
- **Animated nav indicator** using Framer Motion `layoutId` for shared-element transitions between active links
- **Mobile menu drawer** with hamburger toggle, focus trap, body scroll lock, ESC handler, click-outside dismiss, breakpoint auto-close, and reduced-motion fallback
- **Shared booking modal** opened by every CTA on the page; pricing buttons preselect the tapped tier; form has client-side validation, simulated submit with loading state, and success animation
- **Smooth-scroll** secondary nav (e.g. "Explore Missions" jumps to Fleet)

### Engineering

- **Single source of truth** for design tokens (`src/tokens/index.ts`) consumed by both Tailwind config and CSS custom properties
- **Strict TypeScript** with `noUnusedLocals`, `noUnusedParameters`, and bundler-mode resolution
- **Component-scale architecture** — 10 layout sections, 10 reusable primitives, dedicated booking module
- **Centralized motion library** (`src/lib/motion.ts`) defining easings, durations, transitions, spring profiles, and variant factories that respect `useReducedMotion` at the variant level
- **WCAG-AA-leaning accessibility** with focus-visible rings, skip link, semantic headings (h1 → h2 → h3), `type="button"` on every button, `aria-hidden` on decorative icons, 44 × 44 px tap targets, and focus-trapped modals with focus return on close
- **Native lazy loading** for all non-hero images
- **Two production-grade modal patterns** (mobile menu + booking modal) sharing consistent a11y semantics
- **Inline SVG favicon** to avoid the `/favicon.ico` 404

## Tech stack

| Layer       | Library                          | Version    |
| ----------- | -------------------------------- | ---------- |
| Build       | [Vite](https://vitejs.dev)       | `5.4.11`   |
| UI          | [React](https://react.dev)       | `18.3.1`   |
| Language    | [TypeScript](https://www.typescriptlang.org) | `5.7.3` (strict) |
| Styling     | [Tailwind CSS](https://tailwindcss.com) | `3.4.17` |
| Animation   | [Framer Motion](https://www.framer.com/motion/) | `11.15.0` |
| Type fonts  | Space Grotesk, Manrope, Material Symbols Outlined (Google Fonts) | — |

No runtime dependencies beyond React, React DOM, and Framer Motion.

## Getting started

### Prerequisites

- **Node.js** ≥ 20 (tested on Node 24)
- **npm** ≥ 10

### Installation

```bash
git clone <repo-url>
cd cosmos-interstellar
npm install
```

### Development

```bash
npm run dev
```

Vite serves the app at **http://localhost:3000**. HMR is enabled; edits to `src/**` reflect instantly.

### Production build

```bash
npm run build
npm run preview
```

The build emits `dist/` with the entry HTML, hashed CSS, hashed JS, and copies `public/` (including `hero-bg.mp4`) into the bundle.

## Available scripts

| Script            | Purpose                                                      |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Starts Vite dev server on port 3000 (`--strictPort`)         |
| `npm run build`   | Type-checks the project and builds the production `dist/`    |
| `npm run preview` | Serves the production build locally on port 3000             |
| `npm run typecheck` | Runs `tsc --noEmit` for a CI-friendly type check            |

## Project structure

```
.
├── imported/                       Untouched Stitch export — source of truth
│   ├── README.md                   Inventory + stack notes for the import
│   ├── assets/screenshot.png       Project thumbnail from Stitch
│   └── raw/
│       ├── screen.html             443-line single-file Tailwind CDN export
│       ├── design-system.json      Cosmos Liquid Glass tokens (colors/type/spacing)
│       └── project-metadata.json   Project + screen IDs, dimensions
├── public/
│   └── hero-bg.mp4                 NASA Earth-from-ISS clip (CC0, ~55 MB)
├── src/
│   ├── tokens/index.ts             Single source of truth for design tokens
│   ├── lib/motion.ts               Easings, durations, variant factories
│   ├── data/content.ts             All copy + image URLs in one place
│   ├── components/
│   │   ├── primitives/
│   │   │   ├── Button.tsx          motion.button with hover/tap springs
│   │   │   ├── GlassCard.tsx       Liquid-glass card with optional hover
│   │   │   ├── HudLine.tsx         scaleX-from-left line reveal
│   │   │   ├── Icon.tsx            Material Symbols wrapper, aria-hidden default
│   │   │   ├── MotionImage.tsx     Image with overshoot entrance
│   │   │   ├── MotionSection.tsx   Section with viewport-triggered fade-up
│   │   │   ├── SplitText.tsx       Word-by-word multi-keyframe reveal
│   │   │   ├── Stagger.tsx         Stagger parent + Item / Article / Li
│   │   │   └── StatCounter.tsx     Animate 0 → value on viewport entry
│   │   ├── sections/
│   │   │   ├── Header.tsx          Fixed glass header + nav + hamburger
│   │   │   ├── MobileMenu.tsx      Focus-trapped drawer
│   │   │   ├── Hero.tsx            Video bg, parallax, split headline
│   │   │   ├── Mission.tsx
│   │   │   ├── Fleet.tsx
│   │   │   ├── Destinations.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── SafetyTech.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── Footer.tsx
│   │   └── booking/
│   │       ├── BookingContext.tsx  Provider + useBooking hook
│   │       └── BookingModal.tsx    Form, validation, success state
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                   Tailwind layers + custom properties
├── index.html
├── tailwind.config.ts              Reads tokens from src/tokens
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Architecture

### Design tokens

`src/tokens/index.ts` owns every color, font family, font size, spacing unit, border radius, z-index, blur amount, shadow, and motion timing the design uses. The file is consumed in two places:

1. `tailwind.config.ts` extends Tailwind's theme from these tokens, so utility classes like `bg-secondary`, `text-display-lg`, and `p-glass` resolve to design-system values rather than raw numbers.
2. `src/index.css` declares parallel CSS custom properties (`--cosmos-void`, `--glass-base`, `--cosmos-secondary`) for cases where Tailwind utilities aren't expressive enough — primarily the `.liquid-glass` and `.nebula-glow` component layers.

This means a single token change propagates everywhere with no class renaming.

### Animation system

Framer Motion is the only animation library; CSS transitions are reserved for elements that have no Framer Motion attached (e.g. nav-link underline pseudo-elements) to honor the project's "never mix CSS transitions and Framer Motion on the same element" rule.

`src/lib/motion.ts` exports:

- **Easing curves** — `EASE_STANDARD`, `EASE_SHARP`, `EASE_OVERSHOOT`, `EASE_OUT`
- **Duration constants** — fadeUp, line reveal, image entrance, counter
- **Stagger constants** — items (0.09 s), words (0.1 s)
- **Variant factories** — `fadeUpVariants(reduced)`, `splitWordVariants(reduced)`, `imageEntranceVariants(reduced)`, etc. Each factory takes the result of `useReducedMotion()` and returns the full or fade-only variant.
- **Hover prop builders** — `cardHoverProps`, `buttonHoverProps`, `linkHoverProps` — also reduced-motion-aware

Components consume these factories rather than declaring transitions inline, so a global timing change ripples cleanly.

### Booking flow

`BookingContext` is a tiny React Context with two pieces of state (`open`, `initialTier`) and two actions (`openBooking(tier?)`, `closeBooking()`). It's wired at the App root so any descendant can call `useBooking()` to trigger the modal.

`BookingModal` is rendered once at the App root inside an `AnimatePresence`. When opened, it traps focus, locks body scroll, listens for Escape, and stores a reference to the previously-focused element so focus returns there on close. The form has client-side validation and a simulated 1.2 s submit that swaps to a success state via `AnimatePresence mode="wait"`.

CTAs hooked into the flow:

| Trigger                              | Behavior                            |
| ------------------------------------ | ----------------------------------- |
| Header **BOOK JOURNEY**              | Opens modal                         |
| Mobile menu **BOOK JOURNEY**         | Closes menu, then opens modal       |
| Hero **Book Now**                    | Opens modal                         |
| Hero **Explore Missions**            | Smooth-scrolls to Fleet section     |
| Pricing **Select / Enquire** (×3)    | Opens modal with tier preselected   |
| Final CTA **Initiate Boarding**      | Opens modal                         |

### Accessibility

- **Skip link** as the first focusable element
- **Focus-visible** rings using the secondary brand color, never `outline: none` without a replacement
- **Heading hierarchy** — exactly one `<h1>` (hero), `<h2>` for each section, `<h3>` for cards
- **Buttons** all have `type="button"` (set by the `Button` primitive default)
- **Decorative icons** receive `aria-hidden` automatically via the `Icon` primitive, unless an `ariaLabel` prop is provided
- **All images** carry meaningful `alt` text; the testimonial portrait, destination grid, fleet cards, and experience images have descriptive captions
- **Tap targets** at minimum 44 × 44 px on every button (enforced via `min-h-[44px]` in the `Button` size classes)
- **Focus trap** in the mobile menu and booking modal, with focus return to the trigger element on close
- **Body scroll lock** when either modal is open
- **`prefers-reduced-motion`** respected: every animation factory in `src/lib/motion.ts` checks `useReducedMotion()` and returns opacity-only variants when `true`. Counters snap. Parallax disabled. Hover transforms removed.

## Workflow: from Stitch to React

The repo's commit history is intentionally walkable as a learning artifact:

```
73af4b0  Baseline: raw Stitch import (Cosmos Cinematic Space Experience)
47e3ade  Step 1: scaffold Vite + React + TS + Tailwind + tokens
079b3c8  Steps 2-5: port HTML to React with typography, color, spacing, component fixes
30f0a1f  Step 6: Framer Motion animations + micro-interactions
0c01999  Steps 7-8: responsive tap targets + heading hierarchy
1bc8153  Hero: swap still image for autoplaying NASA Earth-views video
b6842e7  Hero: upgrade video to 1080p + drop the zoom
859d79f  Mobile menu: hamburger + glass-panel drawer with focus trap
b4b8721  Cleanup: silence two harmless console messages
43fab68  Booking flow: shared modal opened by every CTA
```

Each commit only touches the React codebase. The `imported/` directory is never modified.

## Performance

| Metric                            | Value         |
| --------------------------------- | ------------- |
| Production build size (JS)        | 308 KB        |
| Production build size (JS, gzip)  | ~101 KB       |
| Production build size (CSS)       | 24 KB         |
| Production build size (CSS, gzip) | ~5.5 KB       |
| Modules transformed               | 411           |
| First paint asset                 | 32 × 32 inline SVG favicon |
| Lazy-loaded images                | All except the hero poster |
| Hero video                        | 55 MB / 1080p, `preload="auto"`, `playsInline`, `muted`, `loop` |

The hero video can be swapped for a smaller encode by replacing `public/hero-bg.mp4`.

## Browser support

Targets modern evergreen browsers — Chrome, Edge, Firefox, Safari, plus their mobile equivalents on iOS 15.4+ / Android Chrome. Specifically relies on:

- `100svh` viewport unit
- `backdrop-filter` for glass surfaces
- CSS custom properties
- `prefers-reduced-motion`
- `IntersectionObserver` (used by Framer Motion's `whileInView`)

No polyfills bundled.

## Roadmap

Suggested follow-ups, none of which are wired up:

- Replace the simulated booking submit with a real endpoint (Resend, Formspree, or a serverless function)
- Add a CMS layer (Sanity / Contentful) for the copy in `src/data/content.ts`
- Persist active tier selection in URL hash so the modal can deep-link
- Integration tests with Playwright (`focus trap`, `ESC`, `submit happy path`)
- Image optimization with a Vite plugin like `vite-imagetools`
- Replace the NASA placeholder with project-specific footage
- Deploy to Vercel / Netlify / Cloudflare Pages

## Credits

- **Design**: Generated by [Google Stitch](https://stitch.withgoogle.com) — Cosmos Interstellar Travel landing page
- **Hero video**: NASA, [Earth Views from the International Space Station](https://images.nasa.gov/details/Earth%20Views%20from%20the%20International%20Space%20Station). Public domain (NASA imagery is not subject to copyright in the United States).
- **Image placeholders**: Hosted on Google's CDN, generated by Stitch
- **Typography**: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and [Manrope](https://fonts.google.com/specimen/Manrope) by Google Fonts (Open Font License)
- **Iconography**: [Material Symbols Outlined](https://fonts.google.com/icons) by Google (Apache License 2.0)

## License

MIT — see `LICENSE` (add a `LICENSE` file at the repo root before publishing).

The original Stitch-generated design and the NASA video are released under their respective public terms (see [Credits](#credits)). Application code in `src/`, configuration files, and this README are MIT.
