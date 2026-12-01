# OBSIDIAN AURORA / Design system V2

![Visual identity](../assets/brand/hero.svg)

## Art direction
Deep obsidian canvas, precision geometry, ice-cyan accents, violet spectrum, editorial typography. The customer journey uses consistent bilingual calls to action rather than decorative badges. All graphics are editable local SVG, with no external font or tracker dependencies.

| Token | Value | Role |
|---|---|---|
| Obsidian | #080c18 | Canvas |
| Surface | #121c30 | Cards |
| Text | #f1f5ff | Main text |
| Muted | #c0cde0 | Body text |
| Ice | #6ee7f9 | Primary action |
| Aurora | #c4b5fd | Secondary accent |
| Focus | #fcd34d | Keyboard focus |
| Border | #364660 | Visual separators |

## Component contracts

| Component | Source | States |
|---|---|---|
| Brand mark and hero | assets/brand | Static, responsive |
| Capability cards | assets/cards | Link |
| CTA panels | assets/cta | Link |
| Engagement cards | assets/offers | Link |
| Web card | assets/site.css | Default, hover, focus within |
| Language controls | index.html / site.js | DE, EN, pressed |
| Inquiry | index.html / site.js | Disabled until JS, native invalid, mailto handoff |

## Validation gates
- Repeat static checks with `python3 scripts/check.py`.
- Browser, actual rendering, screen reader, contrast sampling over gradients and email app: manual tests required.
- Responsive breakpoints: 600px and adaptive grid; reduced-motion support included.
- No production publication or business approval implied.
