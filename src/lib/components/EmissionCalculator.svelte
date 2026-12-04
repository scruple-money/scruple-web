<script>
  import SupplyChart from './SupplyChart.svelte';

  const PER_YEAR = 105_120;
  const GENESIS_YEAR = 2026;
  const fmt = new Intl.NumberFormat('en-US');

  let years = $state(10);
  let xsl = $state('1');
  let grains = $state('100000000');

  let supply = $derived(years * PER_YEAR);
  let height = $derived(years * PER_YEAR);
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
    <p class="mono label">Emission calculator</p>

    <div class="years-row">
      <span class="years">{years}</span>
      <span class="mono">years after genesis</span>
    </div>

    <input
      class="slider"
      type="range"
      min="0"
      max="25"
      step="1"
      bind:value={years}
      aria-label="Years after genesis"
    />

    <div class="range-labels mono"><span>0</span><span>25</span></div>

    <dl class="results">
      <div>
        <dt class="mono">Circulating supply</dt>
        <dd>{fmt.format(supply)} <span class="unit">℈</span></dd>
      </div>
      <div>
        <dt class="mono">Block height</dt>
        <dd>{fmt.format(height)}</dd>
      </div>
      <div>
        <dt class="mono">Approximate year</dt>
        <dd>{yearLabel}</dd>
      </div>
      <div>
        <dt class="mono">Emission that year</dt>
        <dd>{fmt.format(PER_YEAR)} <span class="unit">℈</span></dd>
      </div>
    </dl>

    <div class="convert">
      <p class="mono label">Grain converter</p>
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
        1 ℈ = 100,000,000 grains. Standard relay dust floor: 5,000 grains (0.00005 XSL); consensus minimum: 1 grain.
        {#if belowDust}<span class="warn">Below standard relay dust floor (5,000 grains).</span>{/if}
      </p>
    </div>
  </div>

  <div class="chart-wrap">
    <SupplyChart {years} />
  </div>
</div>

<style>
  .econ {
    display: grid;
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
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
    margin-bottom: 0.8rem;
  }

  .years {
    font-family: var(--display);
    font-size: 3.6rem;
    line-height: 0.9;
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
    margin: 1rem 0 0.4rem;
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
    color: rgba(243, 239, 228, 0.5);
    margin-bottom: 0.3rem;
  }

  .results dd {
    margin: 0;
    font-family: var(--mono);
    font-size: 1rem;
    font-weight: 500;
    color: var(--paper-hi);
    font-feature-settings: 'tnum' 1;
  }

  .unit {
    color: var(--rust);
    font-family: var(--glyph);
    font-size: 1.05em;
  }

  .convert {
    margin-top: 1.6rem;
    padding-top: 1.3rem;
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
    margin-top: 0.9rem;
    font-size: 0.8rem;
    line-height: 1.5;
    color: rgba(243, 239, 228, 0.45);
  }

  .warn {
    display: block;
    color: var(--rust);
  }

  .chart-wrap {
    padding-top: 0.6rem;
  }

  @media (max-width: 900px) {
    .econ {
      grid-template-columns: 1fr;
    }
  }
</style>
