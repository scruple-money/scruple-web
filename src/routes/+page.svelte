<script>
  import { onMount } from 'svelte';
  import ScrupleSeal from '$lib/components/ScrupleSeal.svelte';
  import BlockAnatomy from '$lib/components/BlockAnatomy.svelte';
  import EmissionCalculator from '$lib/components/EmissionCalculator.svelte';
  import Terminal from '$lib/components/Terminal.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://scruple.money/#organization',
        name: 'Scruple',
        url: 'https://scruple.money/',
        logo: 'https://scruple.money/icon-512.png',
        sameAs: [
          'https://github.com/scruple-money',
          'https://docs.scruple.money/',
          'https://explorer.scruple.money/'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://scruple.money/#website',
        url: 'https://scruple.money/',
        name: 'Scruple',
        description:
          'Scruple (XSL / ℈) is a minimalist, post-quantum, CPU-mined UTXO currency with SQIsign signatures, RandomX proof of work, one scruple per block forever, and no premine.',
        publisher: { '@id': 'https://scruple.money/#organization' }
      }
    ]
  };

  const marquee = [
    'No premine',
    'No ICO',
    'No halvings',
    'No script VM',
    'No witness discount',
    'No ASICs',
    'Verify everything'
  ];

  const stats = [
    { value: '1', glyph: true, label: 'Block subsidy · forever' },
    { value: '5 min', label: 'Target block interval' },
    { value: '105,120', label: 'XSL emitted per year' },
    { value: '0', label: 'Premined scruples' }
  ];

  const principles = [
    {
      num: '01',
      title: 'Small surface',
      body: 'No scripting VM, no OP_RETURN, no witness discount. A consensus rule set you can read in an afternoon — and a second team could reimplement.'
    },
    {
      num: '02',
      title: 'Quantum-resistant',
      body: 'SQIsign Level 1 authorises every spend. 83-byte public keys, 176-byte compressed signatures, and domain-separated BLAKE3 throughout.'
    },
    {
      num: '03',
      title: 'Fair by construction',
      body: 'No premine, no ICO, no author allocation. Genesis and the initial mining seed are derived deterministically with zero external protocol dependencies.'
    }
  ];

  const ledgerFeatures = [
    {
      title: '3–5 byte outpoints',
      body: 'Outputs are referenced by chain position instead of a 36-byte txid/index pair. An order of magnitude less space per input.'
    },
    {
      title: 'One signature per address',
      body: 'Spending ten outputs from one address needs a single 260-byte authorisation (or native M-of-N multisig quorum), not ten. Post-quantum bytes, spent carefully.'
    },
    {
      title: 'Canonical everything',
      body: 'Strictly ascending inputs, non-decreasing outputs, sorted auth. One valid encoding — and no change-position wallet fingerprint.'
    },
    {
      title: 'Reorg-safe sighash',
      body: 'Every signature binds the spent UTXO’s creating txid and full output. Zero extra bytes, no replay across a reorganisation.'
    },
    {
      title: '0-conf safe fee bumps',
      body: 'Ownership-proven FSS-RBF lets stuck senders bump fees without ever reducing a merchant’s output, backed by live double-spend proofs.'
    },
    {
      title: 'Bech32m & Dandelion++',
      body: 'Checksummed per-network Bech32m addresses prevent typos; Dandelion++ stem relay hides source IPs with fast-fluff opt-in for POS.'
    }
  ];

  const built = [
    'Rust headless node + pure-Rust egui desktop wallet',
    'SQIsign Round-3 Level 1 single-key & native M-of-N multisig',
    'Checksumming BIP-350 Bech32m addresses per network',
    'RandomX PoW with automatic 2,048-block epoch rotation',
    'Per-block integer LWMA difficulty over a 60-block window',
    'Ownership-proven FSS-RBF fee bumps & 0-conf double-spend proofs',
    'Headers-first P2P sync with Dandelion++ & fast-fluff POS relay',
    'HD wallet: BIP-39 (with BYOE), Argon2id + ChaCha20-Poly1305',
    'Cookie-authenticated JSON-RPC, --txindex & CPU solo miner',
    'redb storage with undo logs, seen_addrs recovery & pruning'
  ];

  const todo = [
    'Independent consensus and cryptography audit',
    'Mainnet seed-node infrastructure',
    'Reproducible release builds',
    'A second implementation from the specification'
  ];

  onMount(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
</script>

<SeoHead
  title="Scruple (XSL / ℈) — Money measured in grains"
  description="Scruple (XSL / ℈) is a minimalist, post-quantum, CPU-mined UTXO currency. SQIsign signatures, RandomX proof of work, one scruple per block forever, and no premine."
  path="/"
  image="/og-image.png"
  imageAlt="Scruple — Money measured in grains. Post-quantum, CPU-mined UTXO currency (XSL / ℈)."
  type="website"
  jsonLd={homeJsonLd}
/>

<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Scruple · XSL · ℈ · Post-quantum</p>
      <h1>Money measured<br /><em>in grains.</em></h1>
      <p class="lede">
        Scruple is a minimalist, post-quantum UTXO currency with a fixed one-scruple block subsidy
        and a five-minute heartbeat. Mined on the computer you already own. Verified by anyone.
        Premined by no one.
      </p>
      <div class="hero-actions">
        <a class="btn" href="/whitepaper/">Read the whitepaper <span class="arr">↗</span></a>
        <a class="btn btn-ghost" href="/spec/">Protocol specification</a>
      </div>
      <div class="hero-meta mono">
        <span>SQIsign L1</span>
        <span>RandomX PoW</span>
        <span>1 XSL / block</span>
        <span>No premine</span>
      </div>
    </div>

    <div class="hero-seal">
      <ScrupleSeal />
    </div>
  </div>

  <div class="container stats">
    {#each stats as s}
      <div class="stat">
        <p class="value">{s.value}{#if s.glyph}<span class="value-glyph">℈</span>{/if}</p>
        <p class="mono label">{s.label}</p>
      </div>
    {/each}
  </div>
</section>

<div class="marquee" aria-hidden="true">
  <div class="track">
    {#each [0, 1] as _}
      <div class="set">
        {#each marquee as item}
          <span>{item}</span><i>✳</i>
        {/each}
      </div>
    {/each}
  </div>
</div>

<section class="section" id="thesis">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">01 / THESIS</span>
      <h2>A small currency,<br /><em>on purpose.</em></h2>
    </div>

    <div class="split" data-reveal>
      <div class="prose">
        <p class="lede">
          Most monetary protocols grow. Scruple is designed to stop.
        </p>
        <p>
          Every added feature is another consensus rule that must be correct forever. Scruple keeps
          the ledger to outputs, signatures, and proof of work — and spends its complexity budget on
          the things that actually matter: post-quantum authorisation, CPU-accessible mining, and a
          launch that nobody got to front-run.
        </p>
        <p>
          The goal is ossification. A currency whose rules are boring enough that you can build a
          life on them without watching a governance forum.
        </p>
      </div>

      <aside class="definition">
        <p class="word">scru·ple</p>
        <p class="mono pos">/ˈskruːpəl/ · noun</p>
        <ol>
          <li>An apothecaries' weight of twenty grains.</li>
          <li>A very small amount of something.</li>
          <li>A doubt as to whether an action is right.</li>
        </ol>
        <p class="mono foot">1 ℈ = 1 XSL = 100,000,000 grains</p>
      </aside>
    </div>

    <div class="cards" data-reveal>
      {#each principles as p}
        <article class="card">
          <p class="mono card-num">{p.num}</p>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="section alt" id="quantum">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">02 / CRYPTOGRAPHY</span>
      <h2>Post-quantum<br /><em>from block one.</em></h2>
    </div>

    <div class="split wide" data-reveal>
      <div class="prose">
        <p class="lede">
          Shor's algorithm breaks the signature schemes most cryptocurrencies rely on. Scruple
          doesn't inherit that exposure.
        </p>
        <p>
          Every spend is authorised by <strong>SQIsign Round-3 Level 1</strong>, whose security rests on
          isogeny problems between supersingular elliptic curves rather than discrete logarithms.
          Larger signatures are the honest price of that guarantee.
        </p>
        <p>
          SQIsign is not strongly unforgeable, so Scruple excludes signatures from the transaction
          identifier entirely. The <code>txid</code> commits to the body; the <code>wtxid</code> commits to
          signatures; the block header commits to both. Malleability has nowhere to live.
        </p>
      </div>

      <div class="sig-stats">
        <div><span class="n">83</span><span class="mono">byte public key</span></div>
        <div><span class="n">176</span><span class="mono">byte compressed signature</span></div>
        <div><span class="n">260</span><span class="mono">bytes per unique v1 address</span></div>
      </div>
    </div>

    <div class="table-wrap" data-reveal>
      <table>
        <thead>
          <tr><th>Property</th><th>ECDSA · secp256k1</th><th>SQIsign Level 1</th></tr>
        </thead>
        <tbody>
          <tr><td>Public key</td><td>33 bytes</td><td>83 bytes</td></tr>
          <tr><td>Signature</td><td>~71 bytes</td><td>176 bytes compressed</td></tr>
          <tr><td>Security assumption</td><td>Elliptic-curve discrete log</td><td>Supersingular isogeny problems</td></tr>
          <tr><td>Shor's algorithm</td><td class="bad">Broken</td><td class="good">Not applicable</td></tr>
          <tr><td>Per-input cost in Scruple</td><td>—</td><td>260 B per unique v1 address (native v2 M-of-N multisig supported)</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section" id="mining">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">03 / PROOF OF WORK</span>
      <h2>Mined on the machine<br /><em>you already own.</em></h2>
    </div>

    <div class="split" data-reveal>
      <div class="prose">
        <p class="lede">
          RandomX keeps proof of work on general-purpose CPUs — random code execution, large working
          sets, and cache-sensitive memory access.
        </p>
        <p>
          The mining key rotates automatically every 2,048 blocks with a 64-block lag, read from the
          candidate block's own ancestry. No contentious algorithm swaps. No proof-of-work hard forks.
          Just a deterministic schedule that every node can compute independently.
        </p>
        <p>
          Validators stay light. Miners who want more hashrate opt into a bigger dataset — never into
          different consensus rules.
        </p>
      </div>

      <div class="mine-stats">
        <div><p class="n">2,048</p><p class="mono">blocks per RandomX epoch (~7.1 days)</p></div>
        <div><p class="n">64</p><p class="mono">block stabilisation lag</p></div>
        <div><p class="n">256 MB</p><p class="mono">light mode · every validator</p></div>
        <div><p class="n">2 GB</p><p class="mono">full mode · ~10× solo hashrate</p></div>
      </div>
    </div>

    <div class="epochs" data-reveal>
      <div class="epoch">
        <p class="mono">Heights 1 – 2111</p>
        <p class="seed">seed = genesis_randomx_seed</p>
      </div>
      <div class="epoch">
        <p class="mono">Epoch 1 · from 2048 + 64</p>
        <p class="seed">seed = ancestor_hash(2048)</p>
      </div>
      <div class="epoch">
        <p class="mono">Epoch 2</p>
        <p class="seed">seed = ancestor_hash(4096)</p>
      </div>
      <p class="mono epoch-note">Seed is looked up along each candidate header's own ancestry → forks agree without coordination.</p>
    </div>
  </div>
</section>

<section class="section alt" id="ledger">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">04 / THE LEDGER</span>
      <h2>Nothing wasted.<br /><em>Nothing hidden.</em></h2>
    </div>

    <div class="ledger-grid" data-reveal>
      <BlockAnatomy />
      <div class="features">
        {#each ledgerFeatures as f}
          <article>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </article>
        {/each}
      </div>
    </div>
  </div>
</section>

<section class="section dark" id="economics">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">05 / ECONOMICS</span>
      <h2>One scruple per block.<br /><em>Forever.</em></h2>
    </div>

    <div class="econ-intro" data-reveal>
      <p class="lede">
        No halvings. No terminal supply cap. No premine. Scruple emits 105,120 XSL per year and pays
        for its own security indefinitely, instead of scheduling a revenue shock every four years.
      </p>
      <p class="mono econ-note">Scarcity is a rate, not a number. This project makes no price promises.</p>
    </div>

    <div data-reveal>
      <EmissionCalculator />
    </div>
  </div>
</section>

<section class="section" id="launch">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">06 / FAIR LAUNCH</span>
      <h2>No premine.<br /><em>Zero dependencies.</em></h2>
    </div>

    <div class="launch-grid" data-reveal>
      <div class="steps">
        <article>
          <span class="step-num mono">01</span>
          <div>
            <h3>Zero special allocation</h3>
            <p>
              No premine, no ICO, no foundation treasury, and no author allocation. Every spendable
              coin in the supply enters through open RandomX mining starting at Block 1.
            </p>
          </div>
        </article>
        <article>
          <span class="step-num mono">02</span>
          <div>
            <h3>Deterministic genesis</h3>
            <p>
              Each network (<code>mainnet</code>, <code>testnet</code>, <code>devnet</code>) derives
              its Height-0 unspendable burn block and epoch-zero RandomX seed directly from its
              network seed and genesis timestamp via domain-separated BLAKE3.
            </p>
          </div>
        </article>
        <article>
          <span class="step-num mono">03</span>
          <div>
            <h3>No external protocol risk</h3>
            <p>
              Genesis does not depend on third-party relays, external blockchains, or off-chain
              proofs that could disappear over decades. Verification stays completely self-contained.
            </p>
          </div>
        </article>
        <article>
          <span class="step-num mono">04</span>
          <div>
            <h3>Anyone can check</h3>
            <p>
              Recompute any network's genesis hash and epoch-zero RandomX seed offline in a single
              command, then compare bit-for-bit against your running node.
            </p>
          </div>
        </article>
      </div>

      <aside class="receipt">
        <div class="stamp" aria-hidden="true">No premine</div>
        <p class="mono receipt-head">Genesis inspection</p>
        <dl>
          <div><dt class="mono">Network</dt><dd>mainnet</dd></div>
          <div><dt class="mono">Genesis timestamp</dt><dd>2026-12-03 00:00:00 UTC</dd></div>
          <div><dt class="mono">Genesis seed</dt><dd>scruple-mainnet-genesis-v1</dd></div>
          <div><dt class="mono">Epoch-0 seed</dt><dd>BLAKE3("scruple-rx-genesis" || seed || ts)</dd></div>
        </dl>
        <pre><code>scruple genesis --network mainnet

# compare with your node
scruple info --rpc 127.0.0.1:18332</code></pre>
        <p class="receipt-foot">
          Confirm <code>genesis_hash</code> and <code>randomx_epoch0_seed</code> match bit-for-bit,
          then check Block 1's parent and proof of work.
        </p>
      </aside>
    </div>
  </div>
</section>

<section class="section alt" id="run">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">07 / RUN IT</span>
      <h2>Your node.<br /><em>Your rules.</em></h2>
    </div>

    <div class="run-grid" data-reveal>
      <div class="run-copy">
        <p class="lede">
          A headless node, a desktop wallet, and a CPU solo miner — all Rust, all auditable, no web
          stack required.
        </p>
        <ul class="reqs">
          <li><span class="mono">Build</span> Rust toolchain, cargo workspace</li>
          <li><span class="mono">Validate</span> RandomX light mode, ~256 MB RAM</li>
          <li><span class="mono">Mine</span> optional 2 GB shared dataset, N threads</li>
          <li><span class="mono">Store</span> redb chain state, optional <code>--prune N</code></li>
          <li><span class="mono">Recover</span> 24-word BIP-39 mnemonic, gap-limit rescan</li>
        </ul>
        <p class="small">
          Devnet uses the same five-minute rules with easy difficulty, so you can mine, spend, and
          reorganise on a laptop before any value is at stake.
        </p>
        <p class="small">
          New here? Follow the
          <a class="text-link" href="https://docs.scruple.money/getting-started.html" target="_blank" rel="noopener noreferrer">getting-started guide</a>
          or watch the chain on the
          <a class="text-link" href="https://explorer.scruple.money" target="_blank" rel="noopener noreferrer">block explorer</a>.
        </p>
      </div>
      <Terminal />
    </div>
  </div>
</section>

<section class="section" id="status">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">08 / STATUS</span>
      <h2>Frozen rules.<br /><em>Alpha software.</em></h2>
    </div>

    <div class="status-grid" data-reveal>
      <div class="status-col">
        <p class="mono status-head">In the reference node</p>
        <ul>
          {#each built as item}
            <li>{item}</li>
          {/each}
        </ul>
      </div>
      <div class="status-col">
        <p class="mono status-head">Before a confident mainnet</p>
        <ul class="pending">
          {#each todo as item}
            <li>{item}</li>
          {/each}
        </ul>
        <p class="small status-note">
          Version 0.1-alpha. Consensus constants are frozen as a mainnet candidate; the implementation
          is not yet production-hardened. Nothing on this site is investment advice.
        </p>
      </div>
    </div>
    <p class="small status-links" data-reveal>
      Live chain: <a class="text-link" href="https://explorer.scruple.money" target="_blank" rel="noopener noreferrer">explorer.scruple.money</a>
      · Guides: <a class="text-link" href="https://docs.scruple.money" target="_blank" rel="noopener noreferrer">docs.scruple.money</a>
    </p>
  </div>
</section>

<section class="cta">
  <div class="container cta-inner" data-reveal>
    <span class="cta-glyph" aria-hidden="true">℈</span>
    <div>
      <p class="eyebrow">Read the design</p>
      <h2>Weigh it yourself.</h2>
      <p class="lede">
        The whitepaper explains the reasoning. The specification is the reasoning.
      </p>
      <div class="cta-actions">
        <a class="btn" href="/whitepaper/">Whitepaper <span class="arr">↗</span></a>
        <a class="btn btn-ghost" href="/spec/">Specification</a>
        <a class="btn btn-ghost" href="/scruple-whitepaper.pdf">PDF <span class="arr">↓</span></a>
      </div>
    </div>
  </div>
</section>

<style>
  [data-reveal] {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 700ms ease, transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  :global([data-reveal].visible) {
    opacity: 1;
    transform: none;
  }

  .hero {
    position: relative;
    padding-top: clamp(2rem, 6vw, 5rem);
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: linear-gradient(to right, var(--line) 1px, transparent 1px);
    background-size: calc(100% / 12) 100%;
    opacity: 0.45;
    pointer-events: none;
  }

  .hero-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: clamp(1.5rem, 4vw, 4rem);
    align-items: center;
  }

  h1 {
    font-size: clamp(3.6rem, 8.4vw, 8.2rem);
    line-height: 0.88;
    margin: 1.6rem 0 1.5rem;
    letter-spacing: -0.03em;
  }

  h1 em {
    font-style: italic;
    color: var(--rust);
  }

  .hero-copy .lede {
    max-width: 46ch;
  }

  .hero-actions {
    display: flex;
    gap: 0.7rem;
    flex-wrap: wrap;
    margin-top: 1.8rem;
  }

  .hero-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.2rem;
    margin-top: 1.6rem;
    color: var(--muted);
  }

  .hero-meta span::before {
    content: '· ';
    color: var(--rust);
  }

  .hero-seal {
    max-width: 460px;
    width: 100%;
    justify-self: end;
    animation: rise 1100ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .hero-copy {
    animation: rise 900ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(22px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  .stats {
    position: relative;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin-top: clamp(2rem, 5vw, 4rem);
    border-top: 1px solid var(--line-strong);
    border-bottom: 1px solid var(--line-strong);
  }

  .stat {
    padding: 1.4rem 1.2rem 1.4rem 0;
    border-right: 1px solid var(--line);
  }

  .stat:last-child {
    border-right: 0;
  }

  .stat:not(:first-child) {
    padding-left: 1.2rem;
  }

  .value {
    font-family: var(--display);
    font-size: clamp(2.2rem, 4vw, 3.4rem);
    line-height: 1;
    display: flex;
    align-items: baseline;
    gap: 0.35rem;
  }

  .value-glyph {
    font-family: var(--glyph);
    font-size: 0.85em;
  }

  .label {
    margin-top: 0.6rem;
    color: var(--muted);
  }

  .marquee {
    background: var(--ink);
    color: var(--paper-hi);
    overflow: hidden;
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--ink);
  }

  .track {
    display: flex;
    width: max-content;
    animation: scroll 46s linear infinite;
  }

  .set {
    display: flex;
    align-items: center;
    gap: 2.2rem;
    padding-right: 2.2rem;
    white-space: nowrap;
  }

  .set span {
    font-family: var(--mono);
    font-size: 0.68rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }

  .set i {
    color: var(--rust);
    font-style: normal;
    font-size: 0.8rem;
  }

  @keyframes scroll {
    to {
      transform: translateX(-50%);
    }
  }

  .section {
    padding: clamp(3.5rem, 8vw, 7rem) 0;
  }

  .alt {
    background: rgba(23, 20, 13, 0.028);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .sec-head {
    margin-bottom: clamp(2rem, 4vw, 3.2rem);
    flex-wrap: wrap;
  }

  .split {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: clamp(1.5rem, 4vw, 4rem);
    align-items: start;
  }

  .split.wide {
    grid-template-columns: 1.25fr 0.75fr;
  }

  .prose p {
    margin-bottom: 1.1rem;
    max-width: 58ch;
    color: var(--ink-2);
  }

  .prose .lede {
    color: var(--ink);
  }

  .prose code {
    font-family: var(--mono);
    font-size: 0.85em;
    color: var(--rust-deep);
    background: rgba(168, 58, 30, 0.07);
    padding: 0.05em 0.25em;
  }

  .definition {
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
    padding: clamp(1.2rem, 3vw, 2rem);
    box-shadow: 8px 8px 0 rgba(23, 20, 13, 0.06);
  }

  .word {
    font-family: var(--display);
    font-size: clamp(2.6rem, 5vw, 4rem);
    line-height: 1;
  }

  .pos {
    color: var(--rust);
    margin: 0.6rem 0 1.2rem;
  }

  .definition ol {
    margin: 0;
    padding-left: 1.1rem;
    color: var(--ink-2);
  }

  .definition li {
    margin-bottom: 0.6rem;
    line-height: 1.45;
  }

  .definition li::marker {
    font-family: var(--mono);
    color: var(--rust);
    font-size: 0.85em;
  }

  .definition .foot {
    margin-top: 1.4rem;
    padding-top: 1rem;
    border-top: 1px solid var(--line);
    color: var(--muted);
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0;
    margin-top: clamp(2rem, 4vw, 3.5rem);
    border: 1px solid var(--line-strong);
  }

  .card {
    padding: clamp(1.2rem, 2.5vw, 2rem);
    border-right: 1px solid var(--line-strong);
    background: var(--paper-hi);
    transition: background 200ms ease;
  }

  .card:last-child {
    border-right: 0;
  }

  .card:hover {
    background: #fff;
  }

  .card-num {
    color: var(--rust);
    margin-bottom: 1.4rem;
  }

  .card h3 {
    font-size: 1.9rem;
    margin-bottom: 0.7rem;
  }

  .card p {
    color: var(--ink-2);
    font-size: 0.98rem;
    line-height: 1.55;
  }

  .sig-stats {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--line-strong);
  }

  .sig-stats > div {
    display: flex;
    align-items: baseline;
    gap: 1rem;
    padding: 1rem 0;
    border-bottom: 1px solid var(--line);
  }

  .sig-stats .n {
    font-family: var(--display);
    font-size: clamp(3rem, 5vw, 4.4rem);
    line-height: 0.9;
    color: var(--rust);
    min-width: 3.2ch;
  }

  .sig-stats .mono {
    color: var(--ink-2);
  }

  .table-wrap {
    margin-top: clamp(2rem, 4vw, 3rem);
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }

  th {
    font-family: var(--mono);
    font-size: 0.58rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-align: left;
    background: var(--ink);
    color: var(--paper-hi);
    padding: 0.8rem 1rem;
  }

  td {
    padding: 0.85rem 1rem;
    border: 1px solid var(--line);
    color: var(--ink-2);
  }

  td:first-child {
    color: var(--ink);
  }

  .bad {
    color: var(--rust);
  }

  .good {
    color: var(--olive);
    font-weight: 600;
  }

  .mine-stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0;
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
  }

  .mine-stats > div {
    padding: 1.2rem;
    border-bottom: 1px solid var(--line);
  }

  .mine-stats > div:nth-child(odd) {
    border-right: 1px solid var(--line);
  }

  .mine-stats .n {
    font-family: var(--display);
    font-size: 2.4rem;
    line-height: 1;
    margin-bottom: 0.5rem;
  }

  .mine-stats .mono {
    color: var(--muted);
    line-height: 1.6;
  }

  .epochs {
    margin-top: clamp(2rem, 4vw, 3rem);
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
  }

  .epoch {
    padding: 1.2rem;
    border-right: 1px solid var(--line);
  }

  .epoch .mono {
    color: var(--rust);
    margin-bottom: 0.6rem;
  }

  .seed {
    font-family: var(--mono);
    font-size: 0.78rem;
    color: var(--ink-2);
    overflow-wrap: anywhere;
  }

  .epoch-note {
    grid-column: 1 / -1;
    border-top: 1px solid var(--line);
    padding: 0.9rem 1.2rem;
    color: var(--muted);
  }

  .ledger-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(1.5rem, 3vw, 3rem);
    align-items: start;
  }

  .features {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.4rem 1.6rem;
  }

  .features h3 {
    font-size: 1.35rem;
    line-height: 1.05;
    margin-bottom: 0.45rem;
  }

  .features p {
    font-size: 0.9rem;
    line-height: 1.5;
    color: var(--ink-2);
  }

  .features article {
    border-top: 1px solid var(--line-strong);
    padding-top: 0.9rem;
  }

  .dark {
    background: var(--ink);
    color: var(--paper-lo);
  }

  .dark .sec-head {
    border-top-color: rgba(243, 239, 228, 0.4);
  }

  .dark .sec-head h2 {
    color: var(--paper-hi);
  }

  .dark .lede {
    color: rgba(243, 239, 228, 0.82);
  }

  .econ-intro {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    align-items: flex-end;
    flex-wrap: wrap;
    margin-bottom: clamp(2rem, 4vw, 3rem);
  }

  .econ-intro .lede {
    max-width: 60ch;
  }

  .econ-note {
    color: var(--rust);
    max-width: 24ch;
    line-height: 1.8;
  }

  .launch-grid {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: clamp(1.5rem, 4vw, 3.5rem);
    align-items: start;
  }

  .steps article {
    display: flex;
    gap: 1.2rem;
    padding: 1.4rem 0;
    border-top: 1px solid var(--line);
  }

  .steps article:first-child {
    border-top: 1px solid var(--line-strong);
  }

  .step-num {
    color: var(--rust);
    padding-top: 0.4rem;
  }

  .steps h3 {
    font-size: 1.7rem;
    margin-bottom: 0.5rem;
  }

  .steps p {
    color: var(--ink-2);
    font-size: 0.98rem;
    line-height: 1.55;
    max-width: 54ch;
  }

  .receipt {
    position: relative;
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
    padding: clamp(1.2rem, 3vw, 1.8rem);
    box-shadow: 8px 8px 0 rgba(23, 20, 13, 0.06);
  }

  .stamp {
    position: absolute;
    top: -22px;
    right: 18px;
    transform: rotate(-8deg);
    border: 2px solid var(--rust);
    color: var(--rust);
    font-family: var(--mono);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    padding: 0.45rem 0.7rem;
    background: var(--paper-hi);
  }

  .receipt-head {
    color: var(--rust);
    margin-bottom: 1.2rem;
  }

  .receipt dl {
    margin: 0 0 1.2rem;
  }

  .receipt dl > div {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.55rem 0;
    border-bottom: 1px dashed var(--line-strong);
  }

  .receipt dt {
    color: var(--muted);
  }

  .receipt dd {
    margin: 0;
    font-family: var(--mono);
    font-size: 0.72rem;
    text-align: right;
  }

  .receipt pre {
    background: var(--ink);
    color: var(--paper-lo);
    padding: 1rem;
    overflow-x: auto;
  }

  .receipt code {
    font-family: var(--mono);
    font-size: 0.7rem;
    line-height: 1.7;
  }

  .receipt-foot {
    margin-top: 1rem;
    font-size: 0.85rem;
    color: var(--muted);
    line-height: 1.5;
  }

  .receipt-foot code {
    font-family: var(--mono);
    font-size: 0.8em;
    color: var(--rust-deep);
  }

  .run-grid {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(1.5rem, 4vw, 3rem);
    align-items: start;
  }

  .run-grid > :global(.terminal) {
    min-width: 0;
  }

  .reqs {
    list-style: none;
    padding: 0;
    margin: 1.6rem 0;
    border-top: 1px solid var(--line-strong);
  }

  .reqs li {
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--line);
    font-size: 0.95rem;
    color: var(--ink-2);
  }

  .reqs .mono {
    display: inline-block;
    min-width: 5.5rem;
    color: var(--rust);
  }

  .reqs code {
    font-family: var(--mono);
    font-size: 0.85em;
  }

  .status-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(1.5rem, 4vw, 4rem);
  }

  .status-head {
    color: var(--rust);
    padding-bottom: 0.8rem;
    border-bottom: 1px solid var(--line-strong);
    margin-bottom: 1rem;
  }

  .status-col ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .status-col li {
    padding: 0.6rem 0 0.6rem 1.6rem;
    position: relative;
    border-bottom: 1px solid var(--line);
    color: var(--ink-2);
    font-size: 0.98rem;
    line-height: 1.45;
  }

  .status-col li::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: var(--olive);
    font-family: var(--mono);
  }

  .status-col ul.pending li::before {
    content: '→';
    color: var(--rust);
  }

  .status-note {
    margin-top: 1.4rem;
    max-width: 46ch;
  }

  .status-links {
    margin-top: 1.8rem;
  }

  .text-link {
    color: var(--rust-deep);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  .text-link:hover {
    color: var(--rust);
  }

  .cta {
    padding: clamp(3rem, 7vw, 6rem) 0;
    border-top: 1px solid var(--line-strong);
    background: rgba(168, 58, 30, 0.045);
  }

  .cta-inner {
    display: flex;
    align-items: center;
    gap: clamp(1.5rem, 5vw, 4rem);
  }

  .cta-glyph {
    font-family: var(--glyph);
    font-size: clamp(6rem, 14vw, 12rem);
    line-height: 0.85;
    color: var(--rust);
  }

  .cta h2 {
    font-size: clamp(2.8rem, 6vw, 5rem);
    margin: 0.8rem 0 1rem;
  }

  .cta-actions {
    display: flex;
    gap: 0.7rem;
    flex-wrap: wrap;
    margin-top: 1.6rem;
  }

  @media (prefers-reduced-motion: reduce) {
    [data-reveal] {
      opacity: 1;
      transform: none;
    }
  }

  @media (max-width: 1080px) {
    .hero-grid {
      grid-template-columns: 1fr;
    }

    .hero-seal {
      max-width: 380px;
      justify-self: start;
      margin-top: 1rem;
    }

    .split,
    .split.wide,
    .ledger-grid,
    .launch-grid,
    .run-grid {
      grid-template-columns: 1fr;
    }

    .features {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 760px) {
    .stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .stat:nth-child(2) {
      border-right: 0;
    }

    .stat:nth-child(-n + 2) {
      border-bottom: 1px solid var(--line);
    }

    .cards,
    .epochs,
    .status-grid {
      grid-template-columns: 1fr;
    }

    .card,
    .epoch {
      border-right: 0;
      border-bottom: 1px solid var(--line-strong);
    }

    .card:last-child,
    .epoch:nth-child(3) {
      border-bottom: 0;
    }

    .features {
      grid-template-columns: 1fr;
    }

    .cta-inner {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
