# /imported — source of truth from Stitch MCP

Raw, untouched export of the **Cosmos Cinematic Space Experience** project (Stitch project `10587783866729264782`). Do **not** modify these files. All fixes must build on top of this directory and diff against it at every step.

## Contents

```
imported/
├── README.md                       this file
├── raw/
│   ├── screen.html                 Cosmos Interstellar Landing Page (single-file Tailwind CDN export, 443 lines)
│   ├── design-system.json          Cosmos Liquid Glass tokens (colors, typography, spacing, radii)
│   └── project-metadata.json       project + screen metadata, IDs, dimensions, source URIs
└── assets/
    └── screenshot.png              project thumbnail
```

## What was imported

- **1 screen** — `Cosmos Interstellar Landing Page`, mobile-first, 780×19158 px, single HTML file
- **1 design system** — `Cosmos Liquid Glass`, dark mode, glassmorphism aesthetic
- **0 separate component files** — Stitch exports the screen as one self-contained HTML document with inline `<style>`, inline `<script>` Tailwind config, and CDN-loaded Tailwind + Google Fonts (Space Grotesk, Manrope, Material Symbols Outlined)

## Stack characteristics

- Static HTML, no framework, no build system
- Tailwind via CDN with custom theme extension
- Liquid-glass utility classes defined in inline `<style>`: `.liquid-glass`, `.nebula-glow`, `.hud-line`, `.perspective-container`
- All images point to `lh3.googleusercontent.com/aida-public/...` URLs (Stitch-hosted placeholders)
- 8 sections: TopAppBar/Header → Hero → Mission → Fleet → Destinations → Experience → Safety/Tech → Pricing → Testimonials/CTA → Footer
