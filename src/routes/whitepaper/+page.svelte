<script>
  import DocToc from '$lib/components/DocToc.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';

  const whitepaperJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ScholarlyArticle',
        headline: 'Scruple: A minimalist, post-quantum, CPU-mined UTXO currency',
        name: 'Scruple Whitepaper',
        version: '1.0',
        datePublished: '2026-12-03',
        url: 'https://scruple.money/whitepaper/',
        image: 'https://scruple.money/og-whitepaper.png',
        inLanguage: 'en',
        author: { '@type': 'Organization', name: 'Scruple', url: 'https://scruple.money/' },
        publisher: {
          '@type': 'Organization',
          name: 'Scruple',
          logo: { '@type': 'ImageObject', url: 'https://scruple.money/icon-512.png' }
        },
        description:
          'The Scruple whitepaper: SQIsign post-quantum signatures, RandomX proof of work, compact positional UTXOs, fixed tail emission, and a self-contained deterministic genesis.'
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Scruple', item: 'https://scruple.money/' },
          { '@type': 'ListItem', position: 2, name: 'Whitepaper', item: 'https://scruple.money/whitepaper/' }
        ]
      }
    ]
  };

  let { data } = $props();

  const abstract =
    'Scruple is a minimalist, post-quantum, CPU-mined UTXO currency. It replaces elliptic-curve signatures with SQIsign Level 1, uses RandomX proof of work with automatic epoch rotation, and emits one scruple per block forever. Compact positional outpoints, deduplicated per-address authorisations, and canonical ordering keep transactions small and unremarkable in shape despite larger post-quantum signatures. Each network derives its genesis block and initial proof-of-work seed deterministically with no premine, no ICO, and no external protocol dependencies. This paper specifies the consensus rules, the emission schedule, and the security trade-offs, and explains why the protocol is designed to ossify.';
</script>

<SeoHead
  title="Scruple Whitepaper (v1.0) - Post-quantum, CPU-mined currency"
  description="The Scruple whitepaper (v1.0): SQIsign post-quantum signatures, RandomX proof of work, compact positional UTXOs, fixed tail emission, and a self-contained deterministic genesis."
  path="/whitepaper/"
  image="/og-whitepaper.png"
  imageAlt="Scruple Whitepaper v1.0 - A minimalist, post-quantum, CPU-mined UTXO currency."
  type="article"
  keywords="Scruple whitepaper, XSL, SQIsign Level 1, RandomX, post-quantum cryptocurrency, UTXO, tail emission, fair launch"
  jsonLd={whitepaperJsonLd}
/>

<article class="wp">
  <header class="cover">
    <div class="container cover-inner">
      <div class="cover-main">
        <p class="eyebrow">Whitepaper · Version 1.0 · December 2026</p>
        <h1>Scruple</h1>
        <p class="subtitle">A minimalist, post-quantum,<br />CPU-mined UTXO currency.</p>

        <dl class="meta">
          <div><dt class="mono">Ticker</dt><dd>XSL</dd></div>
          <div><dt class="mono">Symbol</dt><dd>℈</dd></div>
          <div><dt class="mono">Base unit</dt><dd>grains</dd></div>
          <div><dt class="mono">Status</dt><dd>Mainnet candidate</dd></div>
          <div><dt class="mono">Consensus</dt><dd>Frozen at v1</dd></div>
          <div><dt class="mono">Software</dt><dd>v0.1-alpha</dd></div>
        </dl>

        <div class="cover-actions no-print">
          <a class="btn" href="/scruple-whitepaper.pdf">Download PDF <span class="arr">↓</span></a>
          <button class="btn btn-ghost" type="button" onclick={() => window.print()}>Print</button>
          <a class="btn btn-ghost" href="/spec/">Full specification <span class="arr">↗</span></a>
        </div>
      </div>

      <div class="cover-mark" aria-hidden="true">
        <img class="cover-icon" src="/scruple-icon.svg" alt="" width="208" height="208" />
        <div class="mark-caption mono">Scruple · 100,000,000 grains<br />One scruple per block, forever</div>
      </div>
    </div>

    <div class="container">
      <section class="abstract">
        <p class="mono label">Abstract</p>
        <p>{abstract}</p>
        <p class="keywords mono">SQIsign · RandomX · UTXO · Tail emission · Fair launch · Ossification</p>
      </section>
    </div>
  </header>

  <div class="container layout">
    <DocToc toc={data.toc} numbered={true} label="Contents" />
    <div class="doc">
      {@html data.html}

      <footer class="colophon">
        <p class="mono">Scruple · Whitepaper v1.0 · December 2026</p>
        <p>Consensus rules are frozen as a mainnet candidate. The reference implementation is v0.1-alpha.</p>
        <a class="btn btn-ghost btn-sm no-print" href="/spec/">Read the protocol specification <span class="arr">↗</span></a>
      </footer>
    </div>
  </div>
</article>

<style>
  .cover {
    padding-top: clamp(2.5rem, 6vw, 5rem);
    border-bottom: 1px solid var(--line-strong);
    padding-bottom: clamp(2rem, 5vw, 3.5rem);
    position: relative;
    overflow: hidden;
  }

  .cover-inner {
    display: grid;
    grid-template-columns: 1.35fr 0.65fr;
    gap: clamp(1rem, 4vw, 4rem);
    align-items: center;
  }

  h1 {
    font-size: clamp(4.5rem, 12vw, 11rem);
    line-height: 0.85;
    margin: 1.4rem 0 1rem;
    letter-spacing: -0.03em;
  }

  .subtitle {
    font-family: var(--display);
    font-size: clamp(1.6rem, 3.2vw, 2.9rem);
    line-height: 1.06;
    color: var(--rust);
  }

  .meta {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0;
    margin: 2rem 0 0;
    border-top: 1px solid var(--line-strong);
    border-bottom: 1px solid var(--line-strong);
  }

  .meta > div {
    padding: 0.75rem 0.9rem 0.75rem 0;
    border-right: 1px solid var(--line);
  }

  .meta > div:last-child {
    border-right: 0;
  }

  .meta dt {
    color: var(--muted);
    margin-bottom: 0.3rem;
  }

  .meta dd {
    margin: 0;
    font-family: var(--mono);
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--ink);
  }

  .cover-actions {
    display: flex;
    gap: 0.7rem;
    flex-wrap: wrap;
    margin-top: 1.8rem;
  }

  .cover-mark {
    text-align: center;
    border-left: 1px solid var(--line);
    padding-left: clamp(0.5rem, 2vw, 2rem);
  }

  .cover-icon {
    width: clamp(140px, 18vw, 220px);
    height: auto;
    margin: 0 auto;
    display: block;
  }

  .mark-caption {
    margin-top: 1rem;
    color: var(--muted);
    line-height: 1.7;
  }

  .abstract {
    margin-top: clamp(1.5rem, 4vw, 3rem);
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
    padding: clamp(1.2rem, 3vw, 2rem);
  }

  .abstract .label {
    color: var(--rust);
    margin-bottom: 0.8rem;
  }

  .abstract > p:nth-child(2) {
    font-size: clamp(1.05rem, 1.5vw, 1.22rem);
    line-height: 1.55;
    color: var(--ink-2);
    max-width: 90ch;
  }

  .keywords {
    margin-top: 1.1rem;
    padding-top: 0.9rem;
    border-top: 1px solid var(--line);
    color: var(--muted);
    line-height: 1.8;
  }

  .layout {
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    gap: clamp(1.5rem, 4vw, 4.5rem);
    padding-top: clamp(2rem, 5vw, 3.5rem);
    padding-bottom: clamp(3rem, 7vw, 6rem);
  }

  .colophon {
    margin-top: 3rem;
    padding-top: 1.2rem;
    border-top: 1px solid var(--line-strong);
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    align-items: flex-start;
  }

  .colophon .mono {
    color: var(--rust);
  }

  .colophon p {
    font-size: 0.9rem;
    color: var(--muted);
  }

  @media (max-width: 1000px) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .cover-inner {
      grid-template-columns: minmax(0, 1fr);
    }

    .cover-mark {
      display: none;
    }
  }

  @media (max-width: 620px) {
    .meta {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .meta > div {
      border-bottom: 1px solid var(--line);
    }
  }

  @media print {
    .cover {
      break-after: page;
      border-bottom: 0;
      padding-top: 0;
      padding-bottom: 0;
    }

    .cover-inner {
      grid-template-columns: 1.25fr 0.75fr;
      align-items: center;
    }

    h1 {
      font-size: 58pt;
    }

    .subtitle {
      font-size: 20pt;
    }

    .cover-mark {
      display: block;
      border-left: 0;
      padding-left: 0;
    }

    .cover-icon {
      width: 96pt;
    }

    .mark-caption {
      font-size: 6pt;
    }

    .meta {
      margin-top: 8mm;
    }

    .meta dd {
      font-size: 7pt;
    }

    .layout {
      display: block;
      padding: 0;
    }

    .abstract {
      border: 0.5pt solid #999;
      background: #fff;
      padding: 5mm 6mm;
      margin-top: 8mm;
    }

    .abstract > p:nth-child(2) {
      font-size: 10pt;
      line-height: 1.45;
    }

    .keywords {
      font-size: 6pt;
      margin-top: 4mm;
      padding-top: 3mm;
    }

    .colophon {
      break-before: page;
    }
  }
</style>
