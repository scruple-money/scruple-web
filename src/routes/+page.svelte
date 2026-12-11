<script>
  import { onMount } from 'svelte';
  import ScrupleSeal from '$lib/components/ScrupleSeal.svelte';
  import DownloadHub from '$lib/components/DownloadHub.svelte';
  import EmissionCalculator from '$lib/components/EmissionCalculator.svelte';
  import BlockAnatomy from '$lib/components/BlockAnatomy.svelte';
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
          'Scruple (XSL) is quantum-safe digital cash you can mine on your laptop. Fair launch with zero premine, RandomX CPU mining, SQIsign signatures, and one coin per block forever.',
        publisher: { '@id': 'https://scruple.money/#organization' }
      }
    ]
  };

  const stats = [
    { value: '1', glyph: true, label: 'Mined every block, forever' },
    { value: '5 min', label: 'Average block time' },
    { value: 'CPU', label: 'Mine on a laptop or desktop' },
    { value: '0', label: 'Coins premined or held back' }
  ];

  const pillars = [
    {
      num: '01',
      title: 'Mine it on your laptop',
      body: 'Most proof-of-work networks moved to expensive warehouse hardware years ago. Scruple uses RandomX so normal desktop and laptop processors stay competitive. Open the app, pick how many CPU threads to spare, and mine directly into your own wallet.'
    },
    {
      num: '02',
      title: 'Quantum-safe from day one',
      body: 'Older coins rely on elliptic-curve math that large future quantum computers could break, putting existing wallets at risk. Scruple uses post-quantum SQIsign signatures starting at block one, so your coins do not depend on a stressful future migration.'
    },
    {
      num: '03',
      title: 'A fair launch with zero premine',
      body: 'There was no token sale, no investor round, no founder stash, and no foundation treasury. Nobody got discounted coins ahead of the public. Every spendable Scruple enters circulation through open CPU mining.'
    }
  ];

  const comparisonRows = [
    {
      feature: 'How new coins are secured',
      scruple: 'Proof of Work (CPU)',
      btc: 'Proof of Work (ASICs)',
      eth: 'Proof of Stake',
      sol: 'Proof of Stake',
      xmr: 'Proof of Work (CPU)'
    },
    {
      feature: 'Mineable on a laptop',
      scruple: 'Yes (built-in CPU miner)',
      btc: 'No (specialized rigs)',
      eth: 'No (staking only)',
      sol: 'No (staking only)',
      xmr: 'Yes (CPU mining)',
      highlight: true
    },
    {
      feature: 'Quantum-safe signatures today',
      scruple: 'Yes (SQIsign Level 1)',
      btc: 'Not yet (ECDSA / Schnorr)',
      eth: 'Not yet (ECDSA / BLS)',
      sol: 'Not yet (Ed25519)',
      xmr: 'Not yet (Ed25519)',
      highlight: true
    },
    {
      feature: 'Fair launch (no premine / ICO)',
      scruple: 'Yes (0% premine)',
      btc: 'Yes (0% premine)',
      eth: 'No (presale at launch)',
      sol: 'No (VC & insider rounds)',
      xmr: 'Yes (0% premine)',
      highlight: true
    },
    {
      feature: 'Supply & inflation model',
      scruple: '1 XSL/block forever (no halvings)',
      btc: '21M cap, halves every 4 yrs',
      eth: 'Dynamic (staking vs burn)',
      sol: 'Disinflationary (~1.5% floor)',
      xmr: '0.6 XMR/block tail emission'
    },
    {
      feature: 'Average block time',
      scruple: '5 minutes',
      btc: '~10 minutes',
      eth: '12 seconds',
      sol: '~0.4 seconds',
      xmr: '~2 minutes'
    },
    {
      feature: 'Main focus',
      scruple: 'Simple, quantum-safe money system',
      btc: 'Store of value, deepest liquidity',
      eth: 'Smart contracts & DeFi',
      sol: 'High-speed apps & trading',
      xmr: 'Private, untraceable cash'
    },
    {
      feature: 'Scaling & privacy strategy',
      scruple: 'Trustless L1 + PQ federated eCash L2',
      btc: 'Lightning Network, eCash mints',
      eth: 'L2 rollups',
      sol: 'High-throughput L1',
      xmr: 'On-chain privacy L1'
    }
  ];

  const ledgerFeatures = [
    {
      title: '3 to 5 byte outpoints',
      body: 'Inputs point to an output by chain position (height, tx index, output index) instead of a 36-byte hash pair, saving space on every spend.'
    },
    {
      title: 'One signature per address',
      body: 'Spending ten outputs from the same address takes one 260-byte authorisation (or one native M-of-N multisig quorum), not ten.'
    },
    {
      title: 'Canonical ordering',
      body: 'Inputs are sorted strictly ascending, outputs non-decreasing, and auth entries sorted. Every transaction has one valid byte encoding and no change-position wallet leak.'
    },
    {
      title: 'Reorg-safe sighash',
      body: 'Every signature commits to the creating txid and full output of each spent coin, preventing replay across chain reorganisations at zero extra on-chain byte cost.'
    },
    {
      title: '0-conf safe fee bumps',
      body: 'Ownership-proven FSS-RBF lets a stuck sender bump a fee by proving ownership of their own change output without ever altering a merchant payment, backed by live double-spend proofs.'
    },
    {
      title: 'Bech32m & Dandelion++',
      body: 'Per-network Bech32m addresses catch typos before signing. Dandelion++ stem relay masks your IP when broadcasting, with fast-fluff opt-in for point-of-sale payments.'
    }
  ];

  const built = [
    'Headless Rust full node (scruple) + native desktop wallet and miner (scruple-gui)',
    'Android mobile wallet with compatible 24-word recovery phrases',
    'SQIsign Round-3 Level 1 single-key and native M-of-N multisig (no script VM)',
    'BIP-350 Bech32m addresses with per-network checksums',
    'RandomX CPU proof of work with automatic 2,048-block epoch rotation',
    'Per-block integer LWMA difficulty over a 60-block window',
    'Ownership-proven FSS-RBF fee bumps and 0-conf double-spend proofs',
    'Headers-first P2P sync, DNS seed discovery, and Dandelion++ relay',
    'Encrypted 24-word HD wallet (Argon2id + ChaCha20-Poly1305) with coin control',
    'Disk-backed redb storage with undo logs, --prune N, and optional --txindex',
    'Post-quantum federated eCash mint & wallet stack (scruple-mint, SIP-0002 — devnet/testnet)'
  ];

  const todo = [
    'Independent security audit of L1 consensus, cryptography, and scruple-mint L2',
    'More community-run mainnet seed nodes, public explorers, and eCash federations',
    'Fully reproducible release builds across all platforms',
    'A second independent node implementation written from the spec'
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
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
</script>

<SeoHead
  title="Scruple (XSL) - Digital cash you can mine on your laptop"
  description="Quantum-safe digital money you can mine on your laptop or desktop. Fair launch with zero premine and 1 XSL per block forever. Download for macOS, Windows, Linux, or Android."
  path="/"
  image="/og-image.png?v=2"
  imageAlt="Scruple (XSL) - Digital cash you can mine on your laptop. Quantum-safe, CPU-mined, zero premine."
  type="website"
  keywords="Scruple, XSL, mine crypto on laptop, CPU-mined cryptocurrency, quantum-safe cryptocurrency, fair launch, no premine, RandomX, SQIsign"
  jsonLd={homeJsonLd}
/>

<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Scruple · XSL · ℈</p>
      <h1>Digital cash you can<br /><em>mine on your laptop.</em></h1>
      <p class="lede">
        Scruple is open-source money designed for everyday computers. It protects your wallet against
        future quantum computers from day one, launched with zero coins held back for founders, and
        adds one new coin every five minutes.
      </p>
      <div class="hero-actions">
        <a class="btn" href="#download">Download &amp; start mining <span class="arr">↓</span></a>
        <a class="btn btn-ghost" href="#compare">How it compares</a>
        <a class="btn btn-ghost" href="/whitepaper/">Whitepaper <span class="arr">↗</span></a>
      </div>
      <div class="hero-meta mono">
        <span>macOS, Windows, Linux &amp; Android</span>
        <span>No ASICs</span>
        <span>Quantum-safe</span>
        <span>0% premine</span>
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

<section class="section" id="basics">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">01 / THE BASICS</span>
      <h2>Three things that make<br /><em>Scruple different.</em></h2>
    </div>

    <div class="cards" data-reveal>
      {#each pillars as p}
        <article class="card">
          <p class="mono card-num">{p.num}</p>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </article>
      {/each}
    </div>

    <div class="split basics-split" data-reveal>
      <div class="prose">
        <p class="lede">
          Simple money should stay simple.
        </p>
        <p>
          A lot of crypto projects try to become app stores, financial casinos, or governance clubs.
          Scruple deliberately sticks to one job: being a complete, dependable money system without
          trusting a bank, a company, or a developer committee.
        </p>
        <p>
          Keeping the base rules small means anyone with a normal computer can download the node,
          verify the entire history themselves, and compete fairly to mine new blocks — while
          layered eCash mints handle fast, private everyday payments on top.
        </p>
      </div>

      <aside class="definition">
        <p class="word">scru·ple</p>
        <p class="mono pos">/ˈskruːpəl/ · noun</p>
        <ol>
          <li>An apothecaries' weight of twenty grains.</li>
          <li>A very small, exact unit of measure.</li>
          <li>A hesitation about doing something that feels wrong.</li>
        </ol>
        <p class="mono foot">1 ℈ = 1 XSL = 100,000,000 grains</p>
      </aside>
    </div>
  </div>
</section>

<section class="section alt" id="scaling">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">02 / VISION &amp; SCALING</span>
      <h2>Simple money only.<br /><em>Two layers, honest trade-offs.</em></h2>
    </div>

    <div class="vision-intro" data-reveal>
      <p class="lede">
        Scruple is designed to be a money system — nothing more, nothing less. No single layer can
        be maximally decentralized, globally scalable, and private all at once, so Scruple splits
        the job cleanly across two post-quantum layers.
      </p>
    </div>

    <div class="layers-grid" data-reveal>
      <article class="layer-card layer-l1">
        <div class="layer-top">
          <span class="mono layer-badge">Layer 1 · Blockchain</span>
          <span class="mono layer-role">Savings &amp; settlement</span>
        </div>
        <div class="layer-overview">
          <h3>The currency system</h3>
          <p class="layer-desc">
            The base proof-of-work blockchain is built for savings, large transfers, and trustless
            self-custody. Its rules stay small and fixed so anyone can verify the entire supply on
            an ordinary computer.
          </p>
        </div>
        <div class="layer-block">
          <p class="mono list-head good-head">Built for</p>
          <ul class="layer-pros">
            <li>Trustless ownership with zero middlemen</li>
            <li>Quantum-safe SQIsign keys &amp; native multisig</li>
            <li>Hard finality backed by open CPU mining</li>
          </ul>
        </div>
        <div class="layer-block">
          <p class="mono list-head trade-head">Honest trade-offs</p>
          <ul class="layer-cons">
            <li>~5-minute average block confirmations</li>
            <li>1 MB blocks limit on-chain retail volume</li>
            <li>Public ledger with visible on-chain balances</li>
          </ul>
        </div>
      </article>

      <article class="layer-card layer-l2">
        <div class="layer-top">
          <span class="mono layer-badge">Layer 2 · eCash Mints</span>
          <span class="mono layer-role">Everyday cash &amp; privacy</span>
        </div>
        <div class="layer-overview">
          <h3>The payments system</h3>
          <p class="layer-desc">
            Community-run mints hold real XSL in shared on-chain vaults and issue private notes
            backed 1:1. Spend them instantly for everyday purchases, or redeem back to Layer 1
            anytime.
          </p>
        </div>
        <div class="layer-block">
          <p class="mono list-head good-head">Built for</p>
          <ul class="layer-pros">
            <li>Instant, near-free payments down to 1 grain</li>
            <li>Private by default: amounts &amp; history stay hidden</li>
            <li>No channels, locked funds, or base-chain changes</li>
          </ul>
        </div>
        <div class="layer-block">
          <p class="mono list-head trade-head">Honest trade-offs</p>
          <ul class="layer-cons">
            <li>Custodial: relies on honest mint guardians</li>
            <li>Built for pocket change, not long-term savings</li>
            <li>Early, unaudited software (devnet &amp; testnet first)</li>
          </ul>
        </div>
      </article>
    </div>

    <div class="wallet-bridge" data-reveal>
      <div class="bridge-copy">
        <p class="mono sub-kicker">One built-in wallet · Seamless L1 ⇄ L2 swaps</p>
        <h3>Move between vault and pocket change in one place.</h3>
        <p>
          Using both layers should feel like moving money between a savings vault and the cash in
          your pocket. Scruple's built-in wallet makes it easy to swap coins from on-chain L1 into
          a federated mint for instant, private spending — and redeem them back on-chain whenever
          you want trustless self-custody.
        </p>
      </div>

      <div class="bridge-flow" aria-label="Layer 1 and Layer 2 swap flow">
        <div class="flow-step">
          <span class="mono flow-tag">01 · Mint</span>
          <strong>On-chain L1 → eCash</strong>
          <p>Deposit XSL into a federation's <code>xsl2:</code> multisig vault to receive private bearer notes.</p>
        </div>
        <div class="flow-step">
          <span class="mono flow-tag">02 · Spend</span>
          <strong>Instant &amp; private</strong>
          <p>Pay anyone in milliseconds with near-zero fees and post-quantum STARK unlinkability.</p>
        </div>
        <div class="flow-step">
          <span class="mono flow-tag">03 · Melt</span>
          <strong>eCash → On-chain L1</strong>
          <p>Swap notes back to your own trustless L1 address whenever your balance grows.</p>
        </div>
      </div>

      <div class="bridge-foot mono">
        <span>100% post-quantum end-to-end (SQIsign · ML-DSA-65 · BLAKE3 STARKs)</span>
        <div class="bridge-links">
          <a href="https://github.com/scruple-money/scruple-mint" target="_blank" rel="noopener noreferrer">
            scruple-mint on GitHub ↗
          </a>
          <span>·</span>
          <a href="https://github.com/scruple-money/sips/blob/master/sip-0002.md" target="_blank" rel="noopener noreferrer">
            Read SIP-0002 ↗
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="download">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">03 / DOWNLOAD</span>
      <h2>Run a node.<br /><em>Mine from home.</em></h2>
    </div>

    <div class="dl-intro" data-reveal>
      <p class="lede">
        The desktop app includes everything in one download: a full validating node, an encrypted
        wallet, and a built-in CPU miner. Pick your operating system below.
      </p>
    </div>

    <div data-reveal>
      <DownloadHub />
    </div>

    <div class="onboarding" data-reveal>
      <div class="ob-step">
        <span class="mono ob-num">Step 01</span>
        <h3>Download &amp; create a wallet</h3>
        <p>Open Scruple, generate a new wallet, and write your 24 recovery words down on paper. Keep them offline.</p>
      </div>
      <div class="ob-step">
        <span class="mono ob-num">Step 02</span>
        <h3>Let your node sync</h3>
        <p>The app connects to peers automatically and verifies the blockchain on your own machine in a few minutes.</p>
      </div>
      <div class="ob-step">
        <span class="mono ob-num">Step 03</span>
        <h3>Turn on CPU mining</h3>
        <p>Choose how many CPU threads to use and toggle the miner on. Every block you find sends 1 XSL straight to your wallet.</p>
      </div>
    </div>
  </div>
</section>

<section class="section alt" id="compare">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">04 / COMPARISON</span>
      <h2>How Scruple compares<br /><em>to major currencies.</em></h2>
    </div>

    <div class="compare-intro" data-reveal>
      <p class="lede">
        Every cryptocurrency makes different trade-offs. Here is an honest side-by-side look at
        Scruple alongside Bitcoin, Ethereum, Solana, and Monero.
      </p>
    </div>

    <div class="table-wrap" data-reveal>
      <table class="compare-table">
        <thead>
          <tr>
            <th>Property</th>
            <th class="col-scruple">Scruple (XSL)</th>
            <th>Bitcoin (BTC)</th>
            <th>Ethereum (ETH)</th>
            <th>Solana (SOL)</th>
            <th>Monero (XMR)</th>
          </tr>
        </thead>
        <tbody>
          {#each comparisonRows as row}
            <tr>
              <td><strong>{row.feature}</strong></td>
              <td class="col-scruple" class:good={row.highlight}>{row.scruple}</td>
              <td>{row.btc}</td>
              <td>{row.eth}</td>
              <td>{row.sol}</td>
              <td>{row.xmr}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <div class="vs-cards" data-reveal>
      <article class="vs-card">
        <p class="mono vs-tag">Scruple vs Bitcoin</p>
        <h3>Same cash DNA, built for 2026</h3>
        <p>
          Bitcoin pioneered decentralized money and has the strongest network effect in crypto. Over
          time, though, Bitcoin mining moved to industrial ASIC farms, its elliptic-curve signatures
          remain exposed to future quantum computers, and its halvings shrink block rewards toward
          zero. Scruple keeps Bitcoin's clean UTXO model while solving CPU mining, quantum safety,
          and long-term miner funding from block one.
        </p>
      </article>
      <article class="vs-card">
        <p class="mono vs-tag">Scruple vs Monero</p>
        <h3>Shared roots, simpler ledger</h3>
        <p>
          Monero is Scruple's closest philosophical cousin: both launched fairly, both use RandomX so
          ordinary CPUs can mine, and both use perpetual tail emission instead of halvings. Monero
          hides amounts and recipients directly on-chain, which adds protocol complexity. Scruple
          keeps L1 transparent, auditable, and quantum-safe, while moving instant private payments
          to post-quantum federated eCash mints on L2.
        </p>
      </article>
      <article class="vs-card">
        <p class="mono vs-tag">Scruple vs Ethereum &amp; Solana</p>
        <h3>Plain money, not an app platform</h3>
        <p>
          Ethereum and Solana are smart-contract platforms built for DeFi, NFTs, and high-frequency
          trading. Both launched with large allocations to early buyers or investors and use Proof of
          Stake, where validating depends on capital or heavy server hardware. Scruple skips smart
          contracts on purpose so anyone can run a full node and earn coins with open CPU work.
        </p>
      </article>
    </div>
  </div>
</section>

<section class="section dark" id="economics">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">05 / SUPPLY &amp; INFLATION</span>
      <h2>One coin per block.<br /><em>Inflation drops every year.</em></h2>
    </div>

    <div class="econ-intro" data-reveal>
      <p class="lede">
        Scruple does not have a 21 million hard cap or four-year halvings. Instead, it emits a flat
        105,120 XSL every year forever. As the total supply grows, the percentage inflation rate
        falls steadily toward zero while miners stay paid indefinitely.
      </p>
      <p class="mono econ-note">Drag the slider to compare Scruple and Bitcoin at the same network age.</p>
    </div>

    <div data-reveal>
      <EmissionCalculator />
    </div>
  </div>
</section>

<div class="deep-banner">
  <div class="container deep-inner">
    <p class="mono deep-label">Going deeper · Technical overview</p>
    <p class="deep-text">
      Want to see how the cryptography, RandomX epochs, and binary block format work? Keep scrolling,
      or jump straight into the
      <a class="text-link" href="/whitepaper/">whitepaper</a> and
      <a class="text-link" href="/spec/">protocol specification</a>.
    </p>
  </div>
</div>

<section class="section alt" id="under-the-hood">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">06 / CRYPTOGRAPHY &amp; MINING</span>
      <h2>Post-quantum math.<br /><em>CPU-first proof of work.</em></h2>
    </div>

    <div class="split wide" data-reveal>
      <div class="prose">
        <p class="mono sub-kicker">Post-quantum signatures (SQIsign + BLAKE3)</p>
        <p class="lede">
          Shor's algorithm breaks the elliptic-curve signatures (ECDSA, Schnorr, Ed25519) used by
          almost every major blockchain today.
        </p>
        <p>
          Scruple authorises every spend with <strong>SQIsign Round-3 Level 1</strong>, whose
          security rests on isogeny problems between supersingular elliptic curves rather than
          discrete logarithms. All consensus hashing uses domain-separated <strong>BLAKE3</strong>.
        </p>
        <p>
          Because SQIsign signatures are not strongly unforgeable, Scruple excludes signatures from
          the transaction ID entirely. The <code>txid</code> hashes only the transaction body, the
          <code>wtxid</code> covers the signatures, and the block header commits to both via a dual
          Merkle root so malleability is impossible.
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
          <tr><th>Cryptographic property</th><th>ECDSA (secp256k1)</th><th>Scruple (SQIsign Level 1)</th></tr>
        </thead>
        <tbody>
          <tr><td>Public key size</td><td>33 bytes</td><td>83 bytes</td></tr>
          <tr><td>Signature size</td><td>~71 bytes</td><td>176 bytes compressed</td></tr>
          <tr><td>Hardness assumption</td><td>Elliptic-curve discrete log</td><td>Supersingular isogeny problems</td></tr>
          <tr><td>Vulnerable to Shor's algorithm</td><td class="bad">Yes</td><td class="good">No</td></tr>
          <tr><td>Cost per spend in Scruple</td><td>N/A</td><td>260 B per unique v1 address (native v2 M-of-N multisig supported)</td></tr>
        </tbody>
      </table>
    </div>

    <div class="tech-divider"></div>

    <div class="split" data-reveal id="mining">
      <div class="prose">
        <p class="mono sub-kicker">CPU mining &amp; difficulty (RandomX + LWMA)</p>
        <p class="lede">
          RandomX executes randomly generated programs across cache-sensitive memory, making
          general-purpose CPUs the natural hardware for mining.
        </p>
        <p>
          The RandomX key rotates automatically every 2,048 blocks (roughly 7.1 days) with a
          64-block stabilization lag, derived directly from each block's own ancestry. Difficulty
          retargets every block using an exact integer 60-block LWMA algorithm so sudden hashrate
          changes do not stall the network.
        </p>
        <p>
          Validating nodes run in light mode (~256 MB RAM). Solo miners opt into the 2 GB shared
          dataset for roughly 10x the hashrate using the exact same consensus rules.
        </p>
      </div>

      <div class="mine-stats">
        <div><p class="n">2,048</p><p class="mono">blocks per RandomX epoch (~7.1 days)</p></div>
        <div><p class="n">64</p><p class="mono">block stabilization lag</p></div>
        <div><p class="n">256 MB</p><p class="mono">light mode for validators</p></div>
        <div><p class="n">2 GB</p><p class="mono">full mode (~10x solo hashrate)</p></div>
      </div>
    </div>

    <div class="epochs" data-reveal>
      <div class="epoch">
        <p class="mono">Heights 1 to 2111</p>
        <p class="seed">seed = genesis_randomx_seed</p>
      </div>
      <div class="epoch">
        <p class="mono">Epoch 1 (from 2048 + 64)</p>
        <p class="seed">seed = ancestor_hash(2048)</p>
      </div>
      <div class="epoch">
        <p class="mono">Epoch 2 (from 4096 + 64)</p>
        <p class="seed">seed = ancestor_hash(4096)</p>
      </div>
      <p class="mono epoch-note">Seeds are derived from each candidate header's own ancestry, so forks stay deterministic without hard forks.</p>
    </div>
  </div>
</section>

<section class="section" id="ledger">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">07 / THE LEDGER</span>
      <h2>Minimal protocol,<br /><em>compact on disk.</em></h2>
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

<section class="section alt" id="cli">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">08 / CLI &amp; VERIFICATION</span>
      <h2>Run headless.<br /><em>Verify everything.</em></h2>
    </div>

    <div class="run-grid" data-reveal>
      <div class="run-copy">
        <p class="lede">
          Prefer a server or terminal? The standalone Rust binary runs a full node, wallet, and
          multi-threaded solo miner with zero GUI dependencies.
        </p>

        <aside class="receipt">
          <div class="stamp" aria-hidden="true">No premine</div>
          <p class="mono receipt-head">Deterministic genesis check</p>
          <dl>
            <div><dt class="mono">Network</dt><dd>mainnet</dd></div>
            <div><dt class="mono">Genesis time</dt><dd>2026-12-03 00:00:00 UTC</dd></div>
            <div><dt class="mono">Genesis seed</dt><dd>scruple-mainnet-genesis-v1</dd></div>
            <div><dt class="mono">Epoch-0 seed</dt><dd>BLAKE3("scruple-rx-genesis" || seed || ts)</dd></div>
          </dl>
          <p class="receipt-foot">
            Run <code>scruple genesis --network mainnet</code> offline and compare
            <code>genesis_hash</code> and <code>randomx_epoch0_seed</code> against your live node
            with <code>scruple info</code>.
          </p>
        </aside>

        <ul class="reqs">
          <li><span class="mono">Validate</span> RandomX light mode, ~256 MB RAM</li>
          <li><span class="mono">Mine</span> Optional 2 GB shared dataset, N threads</li>
          <li><span class="mono">Store</span> Embedded redb database, optional <code>--prune N</code></li>
          <li><span class="mono">Recover</span> Standard 24-word BIP-39 phrase, gap-limit rescan</li>
        </ul>

        <p class="small">
          Watch live blocks on
          <a class="text-link" href="https://explorer.scruple.money" target="_blank" rel="noopener noreferrer">explorer.scruple.money</a>
          or browse full guides at
          <a class="text-link" href="https://docs.scruple.money" target="_blank" rel="noopener noreferrer">docs.scruple.money</a>.
        </p>
      </div>
      <Terminal />
    </div>
  </div>
</section>

<section class="section" id="status">
  <div class="container">
    <div class="sec-head" data-reveal>
      <span class="num">09 / PROJECT STATUS</span>
      <h2>Working software.<br /><em>Early days.</em></h2>
    </div>

    <div class="status-grid" data-reveal>
      <div class="status-col">
        <p class="mono status-head">Built and ready to run today</p>
        <ul>
          {#each built as item}
            <li>{item}</li>
          {/each}
        </ul>
      </div>
      <div class="status-col">
        <p class="mono status-head">Still ahead</p>
        <ul class="pending">
          {#each todo as item}
            <li>{item}</li>
          {/each}
        </ul>
        <p class="small status-note">
          Scruple is early open-source software (v0.1-alpha). Consensus constants are frozen as a
          mainnet candidate, while the node and wallet continue to be hardened and reviewed.
          Only mine or hold what you are comfortable experimenting with.
        </p>
      </div>
    </div>
  </div>
</section>

<section class="cta">
  <div class="container cta-inner" data-reveal>
    <span class="cta-glyph" aria-hidden="true">℈</span>
    <div>
      <p class="eyebrow">Ready to try it?</p>
      <h2>Start mining, or read the math.</h2>
      <p class="lede">
        Grab the release for your computer to join the network, or open the whitepaper for the full
        cryptographic and protocol details.
      </p>
      <div class="cta-actions">
        <a class="btn" href="#download">Download Scruple <span class="arr">↑</span></a>
        <a class="btn btn-ghost" href="/whitepaper/">Whitepaper <span class="arr">↗</span></a>
        <a class="btn btn-ghost" href="/spec/">Protocol spec</a>
        <a class="btn btn-ghost" href="/scruple-whitepaper.pdf">PDF <span class="arr">↓</span></a>
      </div>
    </div>
  </div>
</section>

<style>
  [data-reveal] {
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 650ms ease, transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  :global([data-reveal].visible) {
    opacity: 1;
    transform: none;
  }

  .hero {
    position: relative;
    padding-top: clamp(2rem, 5.5vw, 4.6rem);
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: linear-gradient(to right, var(--line) 1px, transparent 1px);
    background-size: calc(100% / 12) 100%;
    opacity: 0.42;
    pointer-events: none;
  }

  .hero-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: clamp(1.5rem, 4vw, 4rem);
    align-items: center;
  }

  h1 {
    font-size: clamp(3.3rem, 7.6vw, 7.4rem);
    line-height: 0.9;
    margin: 1.4rem 0 1.4rem;
    letter-spacing: -0.028em;
  }

  h1 em {
    font-style: italic;
    color: var(--rust);
  }

  .hero-copy .lede {
    max-width: 50ch;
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
    gap: 0.45rem 1.15rem;
    margin-top: 1.5rem;
    color: var(--muted);
  }

  .hero-meta span::before {
    content: '· ';
    color: var(--rust);
  }

  .hero-seal {
    max-width: 440px;
    width: 100%;
    justify-self: end;
    animation: rise 1000ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .hero-copy {
    animation: rise 850ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(20px);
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
    margin-top: clamp(2rem, 4.5vw, 3.8rem);
    border-top: 1px solid var(--line-strong);
    border-bottom: 1px solid var(--line-strong);
  }

  .stat {
    padding: 1.35rem 1.2rem 1.35rem 0;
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
    font-size: clamp(2.2rem, 3.8vw, 3.3rem);
    line-height: 1;
    display: flex;
    align-items: baseline;
    gap: 0.3rem;
  }

  .value-glyph {
    font-family: var(--glyph);
    font-size: 0.85em;
  }

  .label {
    margin-top: 0.55rem;
    color: var(--muted);
  }

  .section {
    padding: clamp(3.5rem, 7.5vw, 6.5rem) 0;
  }

  .alt {
    background: rgba(23, 20, 13, 0.028);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .sec-head {
    margin-bottom: clamp(1.8rem, 3.8vw, 3rem);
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

  .basics-split {
    margin-top: clamp(2.2rem, 4.5vw, 3.8rem);
  }

  .prose p {
    margin-bottom: 1.05rem;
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

  .sub-kicker {
    color: var(--rust);
    margin-bottom: 0.8rem;
  }

  .definition {
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
    padding: clamp(1.2rem, 3vw, 2rem);
    box-shadow: 8px 8px 0 rgba(23, 20, 13, 0.06);
  }

  .word {
    font-family: var(--display);
    font-size: clamp(2.5rem, 4.6vw, 3.8rem);
    line-height: 1;
  }

  .pos {
    color: var(--rust);
    margin: 0.55rem 0 1.1rem;
  }

  .definition ol {
    margin: 0;
    padding-left: 1.1rem;
    color: var(--ink-2);
  }

  .definition li {
    margin-bottom: 0.55rem;
    line-height: 1.45;
  }

  .definition li::marker {
    font-family: var(--mono);
    color: var(--rust);
    font-size: 0.85em;
  }

  .definition .foot {
    margin-top: 1.3rem;
    padding-top: 0.95rem;
    border-top: 1px solid var(--line);
    color: var(--muted);
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0;
    border: 1px solid var(--line-strong);
  }

  .card {
    padding: clamp(1.3rem, 2.6vw, 2.1rem);
    border-right: 1px solid var(--line-strong);
    background: var(--paper-hi);
    transition: background 180ms ease;
  }

  .card:last-child {
    border-right: 0;
  }

  .card:hover {
    background: #fff;
  }

  .card-num {
    color: var(--rust);
    margin-bottom: 1.2rem;
  }

  .card h3 {
    font-size: 1.9rem;
    margin-bottom: 0.7rem;
  }

  .card p {
    color: var(--ink-2);
    font-size: 0.98rem;
    line-height: 1.56;
  }

  .dl-intro,
  .compare-intro,
  .vision-intro {
    max-width: 64ch;
    margin-bottom: clamp(1.6rem, 3vw, 2.4rem);
  }

  .layers-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto auto auto auto;
    border: 1px solid var(--line-strong);
    border-top: 0;
    background: var(--paper-hi);
  }

  .layer-card {
    grid-row: 1 / -1;
    display: grid;
    grid-template-rows: subgrid;
    border-top: 3px solid var(--ink);
  }

  .layer-card.layer-l1 {
    border-right: 1px solid var(--line-strong);
  }

  .layer-card.layer-l2 {
    border-top-color: var(--rust);
  }

  .layer-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.45rem 1rem;
    flex-wrap: wrap;
    padding: 0.95rem clamp(1.35rem, 2.8vw, 2.15rem);
    border-bottom: 1px solid var(--line);
    background: rgba(23, 20, 13, 0.025);
  }

  .layer-l2 .layer-top {
    background: rgba(168, 58, 30, 0.04);
  }

  .layer-badge {
    color: var(--ink);
  }

  .layer-l2 .layer-badge {
    color: var(--rust);
  }

  .layer-role {
    color: var(--muted);
  }

  .layer-overview {
    padding: clamp(1.4rem, 2.8vw, 2rem) clamp(1.35rem, 2.8vw, 2.15rem)
      clamp(1.3rem, 2.5vw, 1.85rem);
    border-bottom: 1px solid var(--line);
  }

  .layer-card h3 {
    font-size: clamp(1.9rem, 3vw, 2.45rem);
    margin-bottom: 0.7rem;
  }

  .layer-desc {
    color: var(--ink-2);
    font-size: 0.98rem;
    line-height: 1.58;
    max-width: 52ch;
  }

  .wallet-bridge code {
    font-family: var(--mono);
    font-size: 0.82em;
    color: var(--rust-deep);
    background: rgba(168, 58, 30, 0.07);
    padding: 0.05em 0.28em;
  }

  .layer-block {
    padding: 1.25rem clamp(1.35rem, 2.8vw, 2.15rem) 1.35rem;
    border-bottom: 1px solid var(--line);
  }

  .layer-block:last-child {
    border-bottom: 0;
    padding-bottom: clamp(1.45rem, 2.8vw, 1.9rem);
  }

  .list-head {
    margin-bottom: 0.7rem;
  }

  .good-head {
    color: var(--olive);
  }

  .trade-head {
    color: var(--rust);
  }

  .layer-pros,
  .layer-cons {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .layer-pros li,
  .layer-cons li {
    position: relative;
    padding: 0.34rem 0 0.34rem 1.35rem;
    font-size: 0.94rem;
    line-height: 1.46;
    color: var(--ink-2);
  }

  .layer-pros li::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: var(--olive);
    font-family: var(--mono);
  }

  .layer-cons li::before {
    content: '—';
    position: absolute;
    left: 0;
    color: var(--rust);
    font-family: var(--mono);
  }

  .wallet-bridge {
    margin-top: clamp(1.5rem, 3vw, 2.2rem);
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
  }

  .bridge-copy {
    padding: clamp(1.35rem, 2.8vw, 2.15rem);
    border-bottom: 1px solid var(--line);
  }

  .bridge-copy h3 {
    font-size: clamp(1.7rem, 2.8vw, 2.25rem);
    margin-bottom: 0.65rem;
  }

  .bridge-copy p:last-child {
    max-width: 68ch;
    color: var(--ink-2);
    font-size: 0.98rem;
    line-height: 1.58;
  }

  .bridge-flow {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .flow-step {
    padding: 1.25rem clamp(1.25rem, 2.4vw, 1.8rem);
    border-right: 1px solid var(--line);
  }

  .flow-step:last-child {
    border-right: 0;
  }

  .flow-tag {
    display: block;
    color: var(--rust);
    margin-bottom: 0.45rem;
  }

  .flow-step strong {
    display: block;
    font-family: var(--display);
    font-weight: 400;
    font-size: 1.45rem;
    line-height: 1.05;
    color: var(--ink);
    margin-bottom: 0.45rem;
  }

  .flow-step p {
    font-size: 0.9rem;
    line-height: 1.5;
    color: var(--ink-2);
  }

  .bridge-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem 1.5rem;
    flex-wrap: wrap;
    padding: 0.95rem clamp(1.35rem, 2.8vw, 2.15rem);
    border-top: 1px solid var(--line);
    background: rgba(23, 20, 13, 0.025);
    color: var(--muted);
    font-size: 0.6rem;
    letter-spacing: 0.1em;
  }

  .bridge-links {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    flex-wrap: wrap;
  }

  .bridge-links a {
    color: var(--rust-deep);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  .bridge-links a:hover {
    color: var(--rust);
  }

  .onboarding {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem 2.2rem;
    margin-top: clamp(2rem, 3.8vw, 3rem);
    padding-top: clamp(1.5rem, 3vw, 2.2rem);
    border-top: 1px solid var(--line-strong);
  }

  .ob-num {
    display: block;
    color: var(--rust);
    margin-bottom: 0.45rem;
  }

  .ob-step h3 {
    font-size: 1.5rem;
    margin-bottom: 0.45rem;
  }

  .ob-step p {
    color: var(--ink-2);
    font-size: 0.94rem;
    line-height: 1.52;
  }

  .table-wrap {
    margin-top: clamp(1.6rem, 3vw, 2.4rem);
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
    background: var(--paper-hi);
  }

  th {
    font-family: var(--mono);
    font-size: 0.58rem;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    text-align: left;
    background: var(--ink);
    color: var(--paper-hi);
    padding: 0.85rem 0.95rem;
    border: 1px solid var(--ink);
  }

  td {
    padding: 0.8rem 0.95rem;
    border: 1px solid var(--line);
    color: var(--ink-2);
    vertical-align: top;
  }

  td:first-child {
    color: var(--ink);
  }

  .compare-table th.col-scruple {
    background: var(--rust);
    border-color: var(--rust);
  }

  .compare-table td.col-scruple {
    background: rgba(168, 58, 30, 0.055);
    color: var(--ink);
    font-weight: 500;
  }

  .bad {
    color: var(--rust);
  }

  .good {
    color: var(--olive);
    font-weight: 600;
  }

  .vs-cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.6rem;
    margin-top: clamp(2rem, 3.8vw, 3rem);
  }

  .vs-card {
    border-top: 2px solid var(--line-strong);
    padding-top: 1.15rem;
  }

  .vs-tag {
    color: var(--rust);
    margin-bottom: 0.45rem;
  }

  .vs-card h3 {
    font-size: 1.6rem;
    margin-bottom: 0.65rem;
  }

  .vs-card p {
    font-size: 0.94rem;
    line-height: 1.56;
    color: var(--ink-2);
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
    margin-bottom: clamp(1.8rem, 3.5vw, 2.8rem);
  }

  .econ-intro .lede {
    max-width: 60ch;
  }

  .econ-note {
    color: var(--rust);
    max-width: 28ch;
    line-height: 1.7;
  }

  .deep-banner {
    background: var(--paper-lo);
    border-top: 1px solid var(--line-strong);
    padding: 1.4rem 0;
  }

  .deep-inner {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem 2rem;
    flex-wrap: wrap;
  }

  .deep-label {
    color: var(--rust);
  }

  .deep-text {
    font-size: 0.94rem;
    color: var(--ink-2);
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
    font-size: clamp(2.8rem, 4.8vw, 4.2rem);
    line-height: 0.9;
    color: var(--rust);
    min-width: 3.2ch;
  }

  .sig-stats .mono {
    color: var(--ink-2);
  }

  .tech-divider {
    height: 1px;
    background: var(--line-strong);
    margin: clamp(2.8rem, 5vw, 4.2rem) 0;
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
    font-size: 2.3rem;
    line-height: 1;
    margin-bottom: 0.45rem;
  }

  .mine-stats .mono {
    color: var(--muted);
    line-height: 1.55;
  }

  .epochs {
    margin-top: clamp(1.8rem, 3.5vw, 2.6rem);
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
  }

  .epoch {
    padding: 1.15rem;
    border-right: 1px solid var(--line);
  }

  .epoch:nth-child(3) {
    border-right: 0;
  }

  .epoch .mono {
    color: var(--rust);
    margin-bottom: 0.55rem;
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
    padding: 0.9rem 1.15rem;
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

  .run-grid {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: clamp(1.5rem, 4vw, 3rem);
    align-items: start;
  }

  .run-grid > :global(.terminal) {
    min-width: 0;
  }

  .receipt {
    position: relative;
    margin-top: 1.6rem;
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
    padding: clamp(1.1rem, 2.5vw, 1.5rem);
    box-shadow: 7px 7px 0 rgba(23, 20, 13, 0.06);
  }

  .stamp {
    position: absolute;
    top: -18px;
    right: 16px;
    transform: rotate(-6deg);
    border: 2px solid var(--rust);
    color: var(--rust);
    font-family: var(--mono);
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding: 0.35rem 0.6rem;
    background: var(--paper-hi);
  }

  .receipt-head {
    color: var(--rust);
    margin-bottom: 0.9rem;
  }

  .receipt dl {
    margin: 0 0 0.95rem;
  }

  .receipt dl > div {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.45rem 0;
    border-bottom: 1px dashed var(--line-strong);
  }

  .receipt dt {
    color: var(--muted);
  }

  .receipt dd {
    margin: 0;
    font-family: var(--mono);
    font-size: 0.7rem;
    text-align: right;
    overflow-wrap: anywhere;
  }

  .receipt-foot {
    font-size: 0.84rem;
    color: var(--muted);
    line-height: 1.5;
  }

  .receipt-foot code {
    font-family: var(--mono);
    font-size: 0.8em;
    color: var(--rust-deep);
  }

  .reqs {
    list-style: none;
    padding: 0;
    margin: 1.6rem 0 1.2rem;
    border-top: 1px solid var(--line-strong);
  }

  .reqs li {
    padding: 0.7rem 0;
    border-bottom: 1px solid var(--line);
    font-size: 0.94rem;
    color: var(--ink-2);
  }

  .reqs .mono {
    display: inline-block;
    min-width: 5.5rem;
    color: var(--rust);
  }

  .reqs code {
    font-family: var(--mono);
    font-size: 0.84em;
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
    font-size: 0.96rem;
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
    margin-top: 1.35rem;
    max-width: 48ch;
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
    padding: clamp(3rem, 7vw, 5.8rem) 0;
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
    font-size: clamp(6rem, 13vw, 11rem);
    line-height: 0.85;
    color: var(--rust);
  }

  .cta h2 {
    font-size: clamp(2.6rem, 5.5vw, 4.6rem);
    margin: 0.75rem 0 0.95rem;
  }

  .cta-actions {
    display: flex;
    gap: 0.7rem;
    flex-wrap: wrap;
    margin-top: 1.5rem;
  }

  @media (prefers-reduced-motion: reduce) {
    [data-reveal] {
      opacity: 1;
      transform: none;
    }
  }

  @media (max-width: 1080px) {
    .hero-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .hero-seal {
      max-width: 360px;
      justify-self: start;
      margin-top: 1rem;
    }

    .split,
    .split.wide,
    .ledger-grid,
    .run-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .vs-cards {
      grid-template-columns: minmax(0, 1fr);
    }

    .features {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 900px) {
    .layers-grid {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto;
    }

    .layer-card {
      grid-row: auto;
      display: flex;
      flex-direction: column;
    }

    .layer-card.layer-l1 {
      border-right: 0;
    }
  }

  @media (max-width: 820px) {
    .cards,
    .onboarding,
    .epochs,
    .status-grid,
    .bridge-flow {
      grid-template-columns: minmax(0, 1fr);
    }

    .card,
    .epoch,
    .flow-step {
      border-right: 0;
      border-bottom: 1px solid var(--line-strong);
    }

    .card:last-child,
    .epoch:nth-child(3),
    .flow-step:last-child {
      border-bottom: 0;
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

    .features {
      grid-template-columns: 1fr;
    }

    .cta-inner {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
