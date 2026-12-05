<script>
  import SupplyChart from './SupplyChart.svelte';

  const PER_YEAR = 105_120;
  const GENESIS_YEAR = 2026;
  const fmt = new Intl.NumberFormat('en-US');

  let years = $state(10);
  let mode = $state('inflation');
  let xsl = $state('1');
  let grains = $state('100,000,000');

  function calcBitcoin(yr) {
    const t = Math.max(1, yr);
    const fullEras = Math.floor(t / 4);
    const remYears = t - fullEras * 4;
    let supply = 0;
    for (let e = 0; e < fullEras; e++) {
      supply += 210_000 * (50 / Math.pow(2, e));
    }
    const subsidy = 50 / Math.pow(2, fullEras);
    supply += remYears * 52_500 * subsidy;
    const rate = ((52_500 * subsidy) / supply) * 100;
    return { supply, subsidy, rate };
  }

  function formatPct(n) {
    if (n >= 10) return `${n.toFixed(1)}%`;
    if (n >= 0.05) return `${n.toFixed(2)}%`;
    return '<0.05%';
  }

  function formatBtc(n) {
    if (n >= 1) return `${Number(n.toFixed(4))} BTC`;
    if (n >= 0.01) return `${n.toFixed(3)} BTC`;
    return `${n.toFixed(4)} BTC`;
  }

  let supply = $derived(years * PER_YEAR);
  let scrupleInflation = $derived(100 / Math.max(1, years));
  let btc = $derived(calcBitcoin(years));
  let yearLabel = $derived(GENESIS_YEAR + years);
  let grainsNum = $derived(Number(String(grains).replace(/[^0-9]/g, '')));
  let belowDust = $derived(grainsNum > 0 && grainsNum < 5_000);

  function fromXsl() {
    const v = Number(xsl);
    grains = Number.isFinite(v) && xsl.trim() !== '' ? fmt.format(Math.round(v * 100_000_000)) : '0';
  }

  function fromGrains() {
    const raw = grains.replace(/[^0-9]/g, '');
    grains = raw === '' ? '0' : fmt.format(Number(raw));
    const v = Number(raw);
    xsl = Number.isFinite(v) ? String(v / 100_000_000) : '0';
  }
</script>

<div class="econ">
  <div class="calc">
    <p class="mono label">Interactive supply &amp; inflation explorer</p>

    <div class="years-row">
      <span class="years">Year {years}</span>
      <span class="mono">after genesis (around {yearLabel})</span>
    </div>

    <input
      class="slider"
      type="range"
      min="1"
      max="50"
      step="1"
      bind:value={years}
      aria-label="Years after genesis"
    />

    <div class="range-labels mono"><span>Year 1</span><span>Year 10</span><span>Year 25</span><span>Year 50</span></div>

    <dl class="results">
      <div>
        <dt class="mono">Scruple annual inflation</dt>
        <dd>{formatPct(scrupleInflation)}</dd>
      </div>
      <div>
        <dt class="mono">Bitcoin at same network age</dt>
        <dd class="btc-val">{formatPct(btc.rate)}</dd>
      </div>
      <div>
        <dt class="mono">Scruple block subsidy</dt>
        <dd>1 <span class="unit">℈</span> <span class="sub-note">(unchanged)</span></dd>
      </div>
      <div>
        <dt class="mono">Bitcoin block subsidy</dt>
        <dd class="btc-val">{formatBtc(btc.subsidy)}</dd>
      </div>
      <div>
        <dt class="mono">Scruple total supply</dt>
        <dd>{fmt.format(supply)} <span class="unit">℈</span></dd>
      </div>
      <div>
        <dt class="mono">New Scruple per year</dt>
        <dd>{fmt.format(PER_YEAR)} <span class="unit">℈</span></dd>
      </div>
    </dl>

    <div class="convert">
      <p class="mono label">Scruple / grain converter</p>
      <div class="fields">
        <label>
          <span class="mono">Scruples (XSL)</span>
          <input type="text" inputmode="decimal" bind:value={xsl} oninput={fromXsl} />
        </label>
        <span class="eq" aria-hidden="true">=</span>
        <label>
          <span class="mono">Grains</span>
          <input type="text" inputmode="numeric" bind:value={grains} oninput={fromGrains} />
        </label>
      </div>
      <p class="note">
        1 ℈ = 100,000,000 grains (just like 1 BTC = 100,000,000 satoshis). Standard relay dust floor: 5,000 grains.
        {#if belowDust}<span class="warn">Below standard relay dust floor (5,000 grains).</span>{/if}
      </p>
    </div>
  </div>

  <div class="chart-col">
    <div class="chart-tabs" role="tablist" aria-label="Chart view">
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'inflation'}
        class:active={mode === 'inflation'}
        onclick={() => (mode = 'inflation')}
      >
        Inflation rate (XSL vs BTC)
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'supply'}
        class:active={mode === 'supply'}
        onclick={() => (mode = 'supply')}
      >
        Total Scruple supply
      </button>
    </div>

    <div class="chart-wrap">
      <SupplyChart {years} {mode} />
    </div>

    <div class="takeaways">
      <div>
        <p class="mono tk-head">Not like fiat inflation</p>
        <p>
          Paper currencies expand by a compounding percentage. Scruple adds a fixed 105,120 coins per year, so its
          percentage inflation drops every single year (10% at year 10, 5% at year 20, 2% at year 50, 1% at year 100).
        </p>
      </div>
      <div>
        <p class="mono tk-head">No miner security cliff</p>
        <p>
          Bitcoin cuts its block reward in half every four years until it hits zero, forcing future security onto
          transaction fees alone. Scruple pays miners 1 XSL per block forever so security stays funded and fees stay low.
        </p>
      </div>
    </div>
  </div>
</div>

<style>
  .econ {
    display: grid;
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
    gap: clamp(1.5rem, 4vw, 3.5rem);
    align-items: start;
  }

  .label {
    color: var(--rust);
    margin-bottom: 1rem;
  }

  .calc {
    border: 1px solid rgba(243, 239, 228, 0.25);
    padding: clamp(1.1rem, 2.5vw, 1.8rem);
    background: rgba(243, 239, 228, 0.03);
  }

  .years-row {
    display: flex;
    align-items: baseline;
    gap: 0.8rem;
    flex-wrap: wrap;
    margin-bottom: 0.8rem;
  }

  .years {
    font-family: var(--display);
    font-size: 3.1rem;
    line-height: 0.95;
    color: var(--paper-hi);
  }

  .years-row .mono {
    color: rgba(243, 239, 228, 0.55);
  }

  .slider {
    width: 100%;
    appearance: none;
    height: 2px;
    background: rgba(243, 239, 228, 0.3);
    outline-offset: 6px;
    margin: 0.9rem 0 0.45rem;
  }

  .slider::-webkit-slider-thumb {
    appearance: none;
    width: 16px;
    height: 16px;
    background: var(--rust);
    border: 2px solid var(--paper-hi);
    border-radius: 0;
    cursor: pointer;
  }

  .slider::-moz-range-thumb {
    width: 12px;
    height: 12px;
    background: var(--rust);
    border: 2px solid var(--paper-hi);
    border-radius: 0;
    cursor: pointer;
  }

  .range-labels {
    display: flex;
    justify-content: space-between;
    color: rgba(243, 239, 228, 0.45);
    font-size: 0.58rem;
    margin-bottom: 1.4rem;
  }

  .results {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem 1.2rem;
    margin: 0;
    padding-top: 1.2rem;
    border-top: 1px solid rgba(243, 239, 228, 0.18);
  }

  .results dt {
    color: rgba(243, 239, 228, 0.52);
    font-size: 0.56rem;
    margin-bottom: 0.3rem;
  }

  .results dd {
    margin: 0;
    font-family: var(--mono);
    font-size: 0.98rem;
    font-weight: 500;
    color: var(--paper-hi);
    font-feature-settings: 'tnum' 1;
  }

  .btc-val {
    color: #d49b4b;
  }

  .sub-note {
    font-size: 0.72rem;
    color: rgba(243, 239, 228, 0.5);
    font-weight: 400;
  }

  .unit {
    color: var(--rust);
    font-family: var(--glyph);
    font-size: 1.05em;
  }

  .convert {
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid rgba(243, 239, 228, 0.18);
  }

  .fields {
    display: flex;
    align-items: flex-end;
    gap: 0.7rem;
  }

  .fields label {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }

  .fields label .mono {
    color: rgba(243, 239, 228, 0.5);
    font-size: 0.56rem;
  }

  .fields input {
    width: 100%;
    background: transparent;
    border: 1px solid rgba(243, 239, 228, 0.3);
    color: var(--paper-hi);
    padding: 0.6rem 0.65rem;
    font-family: var(--mono);
    font-size: 0.85rem;
  }

  .fields input:focus {
    border-color: var(--rust);
    outline: none;
  }

  .eq {
    font-family: var(--mono);
    color: var(--rust);
    padding-bottom: 0.6rem;
  }

  .note {
    margin-top: 0.85rem;
    font-size: 0.8rem;
    line-height: 1.5;
    color: rgba(243, 239, 228, 0.48);
  }

  .warn {
    display: block;
    color: var(--rust);
  }

  .chart-tabs {
    display: flex;
    border: 1px solid rgba(243, 239, 228, 0.25);
    margin-bottom: 1.2rem;
  }

  .chart-tabs button {
    flex: 1;
    background: transparent;
    border: 0;
    border-right: 1px solid rgba(243, 239, 228, 0.2);
    color: rgba(243, 239, 228, 0.55);
    font-family: var(--mono);
    font-size: 0.6rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 0.72rem 0.8rem;
    transition: background 140ms ease, color 140ms ease;
  }

  .chart-tabs button:last-child {
    border-right: 0;
  }

  .chart-tabs button.active {
    background: rgba(243, 239, 228, 0.08);
    color: var(--paper-hi);
    box-shadow: inset 0 -2px 0 var(--rust);
  }

  .chart-wrap {
    padding-top: 0.2rem;
  }

  .takeaways {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.4rem;
    margin-top: 1.5rem;
    padding-top: 1.3rem;
    border-top: 1px solid rgba(243, 239, 228, 0.18);
  }

  .tk-head {
    color: var(--rust);
    font-size: 0.6rem;
    margin-bottom: 0.45rem;
  }

  .takeaways p:not(.mono) {
    font-size: 0.9rem;
    line-height: 1.55;
    color: rgba(243, 239, 228, 0.76);
  }

  @media (max-width: 960px) {
    .econ {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 620px) {
    .takeaways {
      grid-template-columns: 1fr;
    }
  }
</style>
