<script>
  const headerFields = [
    { name: 'version', bytes: 1, offset: 0, color: '#a83a1e', note: 'must be 1' },
    { name: 'prev_hash', bytes: 32, offset: 1, color: '#17140d', note: 'parent block hash' },
    { name: 'merkle_root', bytes: 32, offset: 33, color: '#59613f', note: 'dual txid / wtxid root' },
    { name: 'timestamp', bytes: 8, offset: 65, color: '#a8863a', note: 'u64 little-endian' },
    { name: 'target_bits', bytes: 4, offset: 73, color: '#c0562f', note: 'compact PoW target' },
    { name: 'nonce', bytes: 8, offset: 77, color: '#3d392c', note: 'RandomX nonce' }
  ];

  const authFields = [
    { name: 'tag', bytes: 1, color: '#17140d', note: '1 = single-sig · 2 = M-of-N multisig' },
    { name: 'pubkey', bytes: 83, color: '#59613f', note: 'SQIsign Level 1 public key' },
    { name: 'sig', bytes: 176, color: '#a83a1e', note: 'compressed SQIsign signature' }
  ];
</script>

<div class="anatomy">
  <div class="row-head">
    <span class="mono">Block header</span>
    <span class="mono total">85 bytes · fixed</span>
  </div>

  <div class="bar" role="img" aria-label="85 byte block header: version 1, prev_hash 32, merkle_root 32, timestamp 8, target_bits 4, nonce 8">
    {#each headerFields as f}
      <span style="width: {(f.bytes / 85) * 100}%; background: {f.color}" title="{f.name} · {f.bytes} B"></span>
    {/each}
  </div>

  <div class="legend">
    {#each headerFields as f}
      <div class="cell">
        <span class="swatch" style="background: {f.color}"></span>
        <div>
          <p class="field">{f.name}<span class="bytes">{f.bytes} B</span></p>
          <p class="note">{f.note}</p>
          <p class="offset mono">offset {f.offset}</p>
        </div>
      </div>
    {/each}
  </div>

  <div class="row-head auth-head">
    <span class="mono">TxAuth (v1) · one per unique address</span>
    <span class="mono total">260 bytes · fixed (v2 multisig: 4 + 83N + 177M B)</span>
  </div>

  <div class="bar" role="img" aria-label="260 byte v1 authorisation: 1 byte tag, 83 byte public key, 176 byte compressed signature">
    {#each authFields as f}
      <span style="width: {(f.bytes / 260) * 100}%; background: {f.color}" title="{f.name} · {f.bytes} B"></span>
    {/each}
  </div>

  <div class="legend">
    {#each authFields as f}
      <div class="cell">
        <span class="swatch" style="background: {f.color}"></span>
        <div>
          <p class="field">{f.name}<span class="bytes">{f.bytes} B</span></p>
          <p class="note">{f.note}</p>
        </div>
      </div>
    {/each}
  </div>

  <p class="foot">
    The same 85 bytes give the block its identity — <code>BLAKE3("scruple-header-v1" || header)</code> —
    and its proof of work, as the exact input to RandomX.
  </p>
</div>

<style>
  .anatomy {
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
    padding: clamp(1rem, 2.5vw, 1.6rem);
  }

  .row-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    color: var(--rust);
    margin-bottom: 0.8rem;
  }

  .total {
    color: var(--muted);
  }

  .bar {
    display: flex;
    height: 42px;
    border: 1px solid var(--ink);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    border-right: 1px solid var(--paper);
  }

  .bar span:last-child {
    border-right: 0;
  }

  .legend {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem 1.2rem;
    margin-top: 1.2rem;
  }

  .cell {
    display: flex;
    gap: 0.55rem;
    align-items: flex-start;
  }

  .swatch {
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    margin-top: 0.4rem;
  }

  .field {
    font-family: var(--mono);
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--ink);
    display: flex;
    gap: 0.5rem;
    align-items: baseline;
  }

  .bytes {
    color: var(--rust);
    font-weight: 500;
  }

  .note {
    font-size: 0.8rem;
    color: var(--muted);
    line-height: 1.4;
    margin-top: 0.15rem;
  }

  .offset {
    color: var(--muted);
    font-size: 0.52rem;
    margin-top: 0.25rem;
  }

  .auth-head {
    margin-top: 2rem;
    padding-top: 1.3rem;
    border-top: 1px solid var(--line);
  }

  .foot {
    margin-top: 1.4rem;
    padding-top: 1rem;
    border-top: 1px solid var(--line);
    font-size: 0.88rem;
    color: var(--ink-2);
  }

  code {
    font-family: var(--mono);
    font-size: 0.78em;
    color: var(--rust-deep);
  }

  @media (max-width: 620px) {
    .legend {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
