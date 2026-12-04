# scruple-web

Website and whitepaper for **Scruple (`XSL` / `℈`)** — a minimalist, post-quantum, CPU-mined UTXO cryptocurrency. Built with **Svelte 5 + SvelteKit**, prerendered to a fully static site.

Live at <https://scruple.money>. The documentation is at <https://docs.scruple.money> and the testnet block explorer is at <https://explorer.scruple.money>.

Content is derived from the reference protocol in `../scruple` (`SPEC.md`, `README.md`, `src/params.rs`).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing page: thesis, SQIsign cryptography, RandomX mining, ledger anatomy, interactive emission calculator and supply chart, deterministic genesis & fair launch, node quickstart, status |
| `/whitepaper/` | Full whitepaper (19 sections + appendices) with sticky contents, reading progress, print styles |
| `/spec/` | The complete protocol specification rendered from `SPEC.md` |
| `/scruple-whitepaper.pdf` | 28-page A4 PDF of the whitepaper, generated with headless Chromium |
| `/spec.md` | Raw specification Markdown |

## Commands

```bash
npm install          # install dependencies
npm run dev          # local dev server
npm run check        # svelte-check diagnostics
npm run build        # prerender static site into build/
npm run preview      # serve the production build
npm run pdf          # regenerate static/scruple-whitepaper.pdf (needs chromium)
npm run sync-spec    # re-copy ../scruple/SPEC.md into src/lib/content/spec.md
```

`CHROMIUM=/path/to/chrome npm run pdf` overrides the browser binary. Regenerate the PDF after editing `src/lib/content/whitepaper.md` or any print styles, then run `npm run build` so the PDF is included in the site.

## Structure

```
src/
  app.css                  design tokens, typography, document + print styles
  lib/
    content/
      whitepaper.md        whitepaper source (single source of truth)
      spec.md              copy of ../scruple/SPEC.md
    markdown.js            marked rendering + heading ids + TOC extraction
    components/
      Header.svelte        sticky nav + mobile menu
      Footer.svelte
      ScrupleSeal.svelte   engraved ℈ seal (SVG)
      BlockAnatomy.svelte  85-byte header / 260-byte v1 auth diagram
      EmissionCalculator.svelte
      SupplyChart.svelte   SVG emission curve
      Terminal.svelte      tabbed quickstart with copy button
      DocToc.svelte        sticky contents + scroll spy + progress
  routes/
    +page.svelte           landing page
    whitepaper/            whitepaper route
    spec/                  specification route
scripts/
  build-pdf.mjs            dev server + headless Chromium print-to-PDF
static/
  favicon.svg, og.svg, spec.md, scruple-whitepaper.pdf
```

## Notes

- Fonts are self-hosted via Fontsource (Newsreader, Instrument Serif, JetBrains Mono, Noto Serif Display for the `℈` glyph). No external requests.
- Everything is prerendered; there is no backend and no live chain data. The emission calculator computes from consensus constants (`1 XSL` per `300 s` block = `105,120 XSL/year`).
- `prefers-reduced-motion` disables the marquee, seal rotation, and reveal animations.
- Print styles produce the whitepaper PDF: cover page, two-column contents, one section per page.
