<script>
  import DocToc from '$lib/components/DocToc.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';

  const specJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: 'Scruple Protocol Specification (v1.0)',
        name: 'Scruple Protocol Specification',
        version: '1.0',
        datePublished: '2026-12-03',
        url: 'https://scruple.money/spec/',
        image: 'https://scruple.money/og-spec.png',
        inLanguage: 'en',
        author: { '@type': 'Organization', name: 'Scruple', url: 'https://scruple.money/' },
        publisher: {
          '@type': 'Organization',
          name: 'Scruple',
          logo: { '@type': 'ImageObject', url: 'https://scruple.money/icon-512.png' }
        },
        description:
          'The complete Scruple (XSL / ℈) protocol specification: frozen consensus constants, canonical wire formats, SQIsign authorisation, RandomX proof of work, LWMA difficulty, and deterministic genesis.'
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Scruple', item: 'https://scruple.money/' },
          { '@type': 'ListItem', position: 2, name: 'Protocol Specification', item: 'https://scruple.money/spec/' }
        ]
      }
    ]
  };

  let { data } = $props();
</script>

<SeoHead
  title="Scruple Protocol Specification (v1.0)"
  description="The complete Scruple (XSL / ℈) protocol specification: frozen consensus constants, canonical wire formats, SQIsign authorisation, RandomX proof of work, LWMA difficulty, and deterministic genesis."
  path="/spec/"
  image="/og-spec.png"
  imageAlt="Scruple Protocol Specification v1.0 - Frozen consensus constants, canonical wire formats, SQIsign & RandomX."
  type="article"
  keywords="Scruple specification, XSL consensus rules, wire format, SQIsign, RandomX, LWMA difficulty, Bech32m, deterministic genesis"
  jsonLd={specJsonLd}
/>

<article>
  <header class="spec-head">
    <div class="container">
      <p class="eyebrow">Scruple · XSL · ℈</p>
      <h1>Protocol<br /><em>specification.</em></h1>
      <p class="lede">
        The frozen consensus rules of Scruple, from wire formats and sighash construction to RandomX
        epoch rotation and per-block LWMA difficulty. Complete enough to implement a second node.
      </p>
      <div class="meta-row">
        <span class="mono">Version 1.0</span>
        <span class="mono">Mainnet candidate</span>
        <span class="mono">Frozen consensus</span>
        <a class="mono link" href="/spec.md">Download Markdown ↓</a>
        <button class="mono link no-print" type="button" onclick={() => window.print()}>Print ↓</button>
      </div>
    </div>
  </header>

  <div class="container layout">
    <DocToc toc={data.toc} numbered={false} label="Sections" />
    <div class="doc">
      {@html data.html}

      <footer class="colophon">
        <p class="mono">Scruple · Specification v1.0 · December 2026</p>
        <p>Prefer the narrative version? Read the <a href="/whitepaper/">whitepaper</a>.</p>
      </footer>
    </div>
  </div>
</article>

<style>
  .spec-head {
    padding: clamp(2.5rem, 6vw, 5rem) 0 clamp(2rem, 4vw, 3rem);
    border-bottom: 1px solid var(--line-strong);
  }

  h1 {
    font-size: clamp(3.4rem, 8vw, 7.5rem);
    margin: 1.2rem 0 1.4rem;
    line-height: 0.9;
  }

  h1 em {
    font-style: italic;
    color: var(--rust);
  }

  .lede {
    max-width: 58ch;
  }

  .meta-row {
    display: flex;
    align-items: center;
    gap: 1.4rem;
    flex-wrap: wrap;
    margin-top: 1.6rem;
    padding-top: 1rem;
    border-top: 1px solid var(--line);
    color: var(--muted);
  }

  .link {
    background: none;
    border: 0;
    padding: 0;
    color: var(--rust);
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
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
  }

  .colophon .mono {
    color: var(--rust);
    margin-bottom: 0.5rem;
  }

  .colophon a {
    color: var(--rust);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  @media (max-width: 1000px) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media print {
    .spec-head {
      break-after: page;
      border-bottom: 0;
    }

    .layout {
      display: block;
      padding: 0;
    }
  }
</style>
