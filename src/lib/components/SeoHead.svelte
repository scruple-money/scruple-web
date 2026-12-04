<script>
  const SITE_URL = 'https://scruple.money';
  const SITE_NAME = 'Scruple';

  let {
    title,
    description,
    path = '/',
    image = '/og-image.png',
    imageAlt = 'Scruple (XSL / ℈) — Post-quantum, CPU-mined UTXO currency',
    type = 'website',
    keywords = 'Scruple, XSL, post-quantum cryptocurrency, SQIsign, RandomX, CPU-mined, UTXO, tail emission, fair launch',
    jsonLd = null
  } = $props();

  let canonicalUrl = $derived(`${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`);
  let imageUrl = $derived(
    image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`
  );
  let jsonLdScript = $derived.by(() => {
    if (!jsonLd) return '';
    const json = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
    return `<script type="application/ld+json">${json}<\/script>`;
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if keywords}
    <meta name="keywords" content={keywords} />
  {/if}
  <link rel="canonical" href={canonicalUrl} />

  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:locale" content="en_US" />
  <meta property="og:type" content={type} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={imageUrl} />
  <meta property="og:image:secure_url" content={imageUrl} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={imageAlt} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={imageUrl} />
  <meta name="twitter:image:alt" content={imageAlt} />

  {#if jsonLdScript}
    {@html jsonLdScript}
  {/if}
</svelte:head>
