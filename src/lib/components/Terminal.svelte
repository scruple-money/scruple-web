<script>
  const tabs = [
    {
      id: 'mainnet',
      label: 'Mainnet CLI',
      caption: 'Run a headless mainnet node and solo CPU miner from the downloaded binaries.',
      commands: [
        '# 1. Create an encrypted 24-word HD wallet (write down the 24 words offline)',
        './scruple wallet new --wallet ./mainnet-wallet.json --encrypt',
        '',
        '# 2. Start your mainnet node (connects automatically via DNS seeds)',
        './scruple node --network mainnet --data-dir ./mainnet-data \\',
        '  --p2p 0.0.0.0:18333 --rpc 127.0.0.1:18332 --prune 2000',
        '',
        '# 3. In a second terminal, check sync status',
        './scruple info --data-dir ./mainnet-data --rpc 127.0.0.1:18332',
        '',
        '# 4. Start continuous solo CPU mining (full 2 GB dataset, 8 threads)',
        './scruple mine --continuous --data-dir ./mainnet-data \\',
        '  --rpc 127.0.0.1:18332 --wallet ./mainnet-wallet.json \\',
        '  --threads 8 --full-mem'
      ]
    },
    {
      id: 'source',
      label: 'Build from source',
      caption: 'Compile both the headless node (scruple) and desktop wallet (scruple-gui) with Rust.',
      commands: [
        '# Clone the repository and build release binaries',
        'git clone https://github.com/scruple-money/scruple.git',
        'cd scruple',
        'cargo build --release --workspace --locked',
        '',
        '# Launch the desktop app (embedded full node + wallet + solo miner)',
        './target/release/scruple-gui --network mainnet',
        '',
        '# Or verify the deterministic mainnet genesis block offline',
        './target/release/scruple genesis --network mainnet'
      ]
    },
    {
      id: 'devnet',
      label: 'Local devnet',
      caption: 'Test mining and sending coins on your laptop with easy difficulty before touching mainnet.',
      commands: [
        '# Start a local devnet node',
        './scruple node --network devnet --data-dir ./dev-n1 \\',
        '  --p2p 127.0.0.1:18333 --rpc 127.0.0.1:18332',
        '',
        '# Create two test wallets and mine 3 blocks',
        './scruple wallet new --wallet alice.json',
        './scruple wallet new --wallet bob.json',
        './scruple mine --data-dir ./dev-n1 --rpc 127.0.0.1:18332 --wallet alice.json --blocks 3',
        '',
        '# Send 0.4 XSL from Alice to Bob and confirm',
        './scruple send --data-dir ./dev-n1 --rpc 127.0.0.1:18332 \\',
        '  --wallet alice.json --to <BOB_BECH32M_ADDR> --amount 0.4 --fee-rate 1',
        './scruple mine --data-dir ./dev-n1 --rpc 127.0.0.1:18332 --wallet alice.json --blocks 1'
      ]
    }
  ];

  let active = $state('mainnet');
  let copied = $state(false);

  let tab = $derived(tabs.find((t) => t.id === active) ?? tabs[0]);

  async function copy() {
    const text = tab.commands.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      copied = false;
    }
  }
</script>

<div class="terminal">
  <div class="chrome">
    <div class="dots" aria-hidden="true"><span></span><span></span><span></span></div>
    <span class="title mono">scruple cli · {tab.id}</span>
    <button class="copy mono" type="button" onclick={copy}>{copied ? 'Copied ✓' : 'Copy'}</button>
  </div>

  <div class="tabbar" role="tablist" aria-label="CLI quickstart">
    {#each tabs as t}
      <button
        type="button"
        role="tab"
        aria-selected={active === t.id}
        class:active={active === t.id}
        onclick={() => (active = t.id)}
      >
        {t.label}
      </button>
    {/each}
  </div>

  <p class="caption">{tab.caption}</p>

  <pre><code>{#each tab.commands as line}{#if line.startsWith('#')}<span class="comment">{line}</span>{:else}<span class="cmd">{line}</span>{/if}
{/each}</code></pre>
</div>

<style>
  .terminal {
    background: var(--ink);
    color: var(--paper-lo);
    border: 1px solid var(--ink);
    box-shadow: 10px 10px 0 rgba(23, 20, 13, 0.1);
    min-width: 0;
  }

  .chrome {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.7rem 0.9rem;
    border-bottom: 1px solid rgba(243, 239, 228, 0.16);
  }

  .dots {
    display: flex;
    gap: 5px;
  }

  .dots span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(243, 239, 228, 0.28);
  }

  .dots span:first-child {
    background: var(--rust);
  }

  .title {
    color: rgba(243, 239, 228, 0.55);
    flex: 1;
  }

  .copy {
    background: transparent;
    border: 1px solid rgba(243, 239, 228, 0.3);
    color: var(--paper-lo);
    padding: 0.25rem 0.6rem;
    font-size: 0.56rem;
    transition: background 140ms ease, color 140ms ease;
  }

  .copy:hover {
    background: var(--paper-lo);
    color: var(--ink);
  }

  .tabbar {
    display: flex;
    flex-wrap: wrap;
    border-bottom: 1px solid rgba(243, 239, 228, 0.16);
  }

  .tabbar button {
    background: transparent;
    border: 0;
    border-right: 1px solid rgba(243, 239, 228, 0.16);
    color: rgba(243, 239, 228, 0.5);
    font-family: var(--mono);
    font-size: 0.6rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.75rem 1rem;
  }

  .tabbar button.active {
    color: var(--paper-hi);
    background: rgba(243, 239, 228, 0.07);
    box-shadow: inset 0 -2px 0 var(--rust);
  }

  .caption {
    padding: 0.9rem 1.1rem 0;
    font-size: 0.85rem;
    color: rgba(243, 239, 228, 0.55);
  }

  pre {
    margin: 0;
    padding: 1rem 1.1rem 1.4rem;
    overflow-x: auto;
  }

  code {
    font-family: var(--mono);
    font-size: 0.75rem;
    line-height: 1.75;
  }

  .comment {
    color: rgba(243, 239, 228, 0.42);
  }

  .cmd {
    color: var(--paper-hi);
  }

  @media (max-width: 620px) {
    code {
      font-size: 0.66rem;
    }
  }
</style>
