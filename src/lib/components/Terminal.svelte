<script>
  const tabs = [
    {
      id: 'cli',
      label: 'Headless node',
      caption: 'Two devnet nodes, two wallets, one SQIsign payment.',
      commands: [
        '# Build release binaries',
        'cargo build --release --workspace',
        '',
        '# 1. Start node 1',
        './target/release/scruple node --network devnet --data-dir ./n1 --p2p 127.0.0.1:18333 --rpc 127.0.0.1:18332',
        '',
        '# 2. In a second terminal, start node 2 peering with node 1',
        './target/release/scruple node --network devnet --data-dir ./n2 --p2p 127.0.0.1:18334 --rpc 127.0.0.1:18335 --peer 127.0.0.1:18333',
        '',
        '# 3. Create two SQIsign wallets',
        './target/release/scruple wallet new --wallet alice.json',
        './target/release/scruple wallet new --wallet bob.json',
        '',
        '# 4. Mine 3 RandomX blocks to Alice on node 1',
        './target/release/scruple mine --rpc 127.0.0.1:18332 --wallet alice.json --blocks 3',
        '',
        '# 5. Send 0.4 XSL from Alice to Bob (exact 1 gr/B fee, optional --fast-fluff for 0-conf POS)',
        './target/release/scruple send --rpc 127.0.0.1:18332 --wallet alice.json --to <BOB_BECH32M_ADDR> --amount 0.4 --fee-rate 1 --fast-fluff',
        '',
        '# 6. Optional: bump a stuck fee safely (never alters recipient outputs)',
        './target/release/scruple bump-fee --rpc 127.0.0.1:18332 --wallet alice.json --txid <TXID> --fee-rate 5',
        '',
        '# 7. Confirm, then check Bob’s balance on node 2',
        './target/release/scruple mine --rpc 127.0.0.1:18332 --wallet alice.json --blocks 1',
        './target/release/scruple balance --rpc 127.0.0.1:18335 --wallet bob.json'
      ]
    },
    {
      id: 'gui',
      label: 'Desktop GUI',
      caption: 'Pure-Rust egui node, wallet and CPU solo miner. No WebKit, no Node.',
      commands: [
        '# Build and launch the desktop node + wallet + CPU solo miner',
        'cargo run --release -p scruple-gui -- --network devnet --data-dir ./n1 --wallet ./alice.json',
        '',
        '# Optional: launch a second desktop node side-by-side and connect them',
        'cargo run --release -p scruple-gui -- --network devnet --data-dir ./n2 --wallet ./bob.json \\',
        '  --p2p 127.0.0.1:18334 --rpc 127.0.0.1:18335 --peer 127.0.0.1:18333',
        '',
        '# Verify a fair launch against the published Nostr anchor',
        './target/release/scruple genesis --network mainnet --nostr-event <64-hex-event-id> --timestamp <unix-ts>',
        './target/release/scruple info --rpc 127.0.0.1:18332'
      ]
    }
  ];

  let active = $state('cli');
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
    <span class="title mono">scruple — devnet</span>
    <button class="copy mono" type="button" onclick={copy}>{copied ? 'Copied ✓' : 'Copy'}</button>
  </div>

  <div class="tabbar" role="tablist" aria-label="Quickstart">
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
