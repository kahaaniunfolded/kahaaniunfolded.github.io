# Kahaani Unfolded

The official home page for **KahaaniUnfolded** — ancient Indian stories retold as
practical wisdom for modern life, in the voice of Sanjay, the eternal witness.

The page is a single scroll-driven journey from darkness into light, inspired by the
prayer _Tamaso ma jyotirgamaya_ ("lead me from darkness to light"): cosmic indigo at
the hero, lamps igniting through the mission, and a golden dawn at the close.

## Stack

- **React + Vite** — fast, modern build.
- **Tailwind CSS** — styling, with the brand palette and the five Google Fonts
  (Cormorant Garamond, EB Garamond, Rozha One, Mukta, Tiro Devanagari Sanskrit).
- **Framer Motion** — section reveals (fade + rise on scroll), the staggered lamp
  ignition, and hover micro-interactions.
- **Lenis** — smooth, premium scrolling.

## Signature moments

- **Darkness to light** — the whole page rides one long gradient from `#0B0A1F`
  (cosmic indigo) to a warm `#E7B23C` gold near the Join section, then quiets back to
  dark at the footer.
- **The three lamps igniting** — each pillar starts as a hidden flame + glow and
  lights one after another as it scrolls into view (`Mission.jsx`).
- **Gold dust** — a lightweight canvas particle field drifts across the page
  (`ParticleField.jsx`).
- **Cursor diya glow** — a soft blurred gold radial follows the pointer
  (`CursorGlow.jsx`).
- **Cosmic hero** — the uploaded painting (Vishnu reclining on Shesha over the golden
  dawn) full-bleed, with a slow Ken Burns drift, a pulsing dawn bloom, and a drifting
  violet nebula.

## Quality

- Fully responsive / mobile-first — the lamps, tiles, and books stack on narrow
  screens via CSS auto-fit grids.
- Respects `prefers-reduced-motion` — particles, cursor glow, smooth scroll, Ken Burns,
  and reveals all fall back to a calm static page.
- Visible keyboard focus states and high-contrast text throughout.
- Hero image compressed to WebP (~260 KB, down from a 2.5 MB PNG).

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Notes on art

The narrator portrait, the three pillar images, and the four Story-Universe motifs are
the brand's own uploaded artwork (extracted from the design handoff). The three book
covers and the Join-the-Journey anchor are still gradient placeholders — drop final art
into `src/assets` and wire it into `Ebooks.jsx` / `JoinJourney.jsx` when ready.

## Deviation from the suggested stack

The design brief floated React Three Fiber (a 3D starfield + a turning Sudarshan
Chakra) and tsParticles. The final design iteration **removed the chakra** in favour of
the cosmic painting as the hero backdrop, so the heavy WebGL scene would have
contradicted where the user landed. The drifting gold dust is therefore a small canvas
field rather than tsParticles, and the darkness-to-light shift is driven by the page
gradient under Lenis smooth scroll. Everything else follows the brief.

राधे राधे
