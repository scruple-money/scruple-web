<script>
  let { years = 10, mode = 'inflation' } = $props();

  const W = 720;
  const H = 340;
  const PAD = { top: 34, right: 24, bottom: 44, left: 66 };
  const MAX_YEARS = 50;
  const PER_YEAR = 105_120;
  const MAX_SUPPLY = MAX_YEARS * PER_YEAR;
  const MAX_RATE = 25; // percent cap on inflation chart so 1%-20% stays legible

  // Idealized Bitcoin schedule: 52,500 blocks/yr, 210,000 blocks (4 yrs) per halving
  export function bitcoinAtYear(yr) {
    const t = Math.max(1, yr);
    const fullEras = Math.floor(t / 4);
    const remYears = t - fullEras * 4;
    let supply = 0;
    for (let e = 0; e < fullEras; e++) {
      supply += 210_000 * (50 / Math.pow(2, e));
    }
    const currentSubsidy = 50 / Math.pow(2, fullEras);
    supply += remYears * 52_500 * currentSubsidy;
    const annualIssuance = 52_500 * currentSubsidy;
    const rate = (annualIssuance / supply) * 100;
    return { supply, subsidy: currentSubsidy, rate };
  }

  function scrupleRate(yr) {
    return 100 / Math.max(1, yr);
  }

  function x(yr) {
    return PAD.left + ((yr - 1) / (MAX_YEARS - 1)) * (W - PAD.left - PAD.right);
  }

  function ySupply(s) {
    return H - PAD.bottom - (s / MAX_SUPPLY) * (H - PAD.top - PAD.bottom);
  }

  function yRate(r) {
    const clampedR = Math.min(MAX_RATE, Math.max(0, r));
    return H - PAD.bottom - (clampedR / MAX_RATE) * (H - PAD.top - PAD.bottom);
  }

  // Smooth Scruple inflation curve (sampled every 0.25 yr for smoothness)
  const scrupleRatePath = (() => {
    const pts = [];
    for (let t = 1; t <= MAX_YEARS; t += 0.25) {
      pts.push([x(t), yRate(scrupleRate(t))]);
    }
    return `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')}`;
  })();

  // Stepped Bitcoin inflation curve showing sharp 4-year halving drops
  const btcRatePath = (() => {
    const pts = [];
    for (let t = 1; t <= MAX_YEARS; t += 0.25) {
      // Sample just before each halving boundary so the vertical drop is crisp
      if (t > 1 && t % 4 === 0) {
        const before = bitcoinAtYear(t - 0.001).rate;
        pts.push([x(t), yRate(before)]);
      }
      pts.push([x(t), yRate(bitcoinAtYear(t).rate)]);
    }
    return `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')}`;
  })();

  // Linear Scruple cumulative supply
  const supplyPoints = Array.from({ length: MAX_YEARS }, (_, i) => {
    const yr = i + 1;
    return [x(yr), ySupply(yr * PER_YEAR)];
  });
  const supplyLine = `M ${supplyPoints.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')}`;
  const supplyArea = `${supplyLine} L ${x(MAX_YEARS)} ${ySupply(0)} L ${x(1)} ${ySupply(0)} Z`;

  const rateTicks = [0, 5, 10, 15, 20, 25];
  const supplyTicks = [0, 1_000_000, 2_000_000, 3_000_000, 4_000_000, 5_000_000];
  const xTicks = [1, 5, 10, 20, 30, 40, 50];

  let clamped = $derived(Math.min(MAX_YEARS, Math.max(1, years)));
  let cx = $derived(x(clamped));
  let cyScrupleRate = $derived(yRate(scrupleRate(clamped)));
  let cyBtcRate = $derived(yRate(bitcoinAtYear(clamped).rate));
  let cySupply = $derived(ySupply(clamped * PER_YEAR));
</script>

<figure class="chart">
  {#if mode === 'inflation'}
    <svg
      viewBox="0 0 {W} {H}"
      role="img"
      aria-label="Annual inflation rate comparison between Scruple and Bitcoin over 50 years since genesis"
    >
      <defs>
        <clipPath id="rate-plot">
          <rect
            x={PAD.left}
            y={PAD.top}
            width={W - PAD.left - PAD.right}
            height={H - PAD.top - PAD.bottom}
          />
        </clipPath>
      </defs>

      {#each rateTicks as t}
        <line x1={PAD.left} y1={yRate(t)} x2={W - PAD.right} y2={yRate(t)} class="grid" />
        <text x={PAD.left - 12} y={yRate(t) + 4} text-anchor="end" class="tick">{t}%</text>
      {/each}

      {#each xTicks as t}
        <line x1={x(t)} y1={PAD.top} x2={x(t)} y2={H - PAD.bottom} class="grid faint" />
        <text x={x(t)} y={H - 16} text-anchor="middle" class="tick">Y{t}</text>
      {/each}

      <g clip-path="url(#rate-plot)">
        <path d={btcRatePath} class="curve-btc" />
        <path d={scrupleRatePath} class="curve" />
      </g>

      <line x1={cx} y1={PAD.top} x2={cx} y2={H - PAD.bottom} class="marker-line" />

      {#if bitcoinAtYear(clamped).rate <= MAX_RATE}
        <circle cx={cx} cy={cyBtcRate} r="4.5" class="marker-btc" />
      {/if}
      {#if scrupleRate(clamped) <= MAX_RATE}
        <circle cx={cx} cy={cyScrupleRate} r="5.5" class="marker" />
        <circle cx={cx} cy={cyScrupleRate} r="10.5" class="marker-halo" />
      {/if}

      <text x={PAD.left + 8} y={PAD.top - 14} class="title">Annual inflation rate (years since genesis)</text>

      <!-- Legend -->
      <g transform="translate({W - PAD.right - 235}, {PAD.top + 10})">
        <rect x="0" y="0" width="228" height="54" fill="rgba(23, 20, 13, 0.85)" stroke="rgba(243, 239, 228, 0.2)" />
        <line x1="12" y1="18" x2="34" y2="18" class="curve" />
        <text x="42" y="22" class="legend-txt">Scruple (1 XSL / block forever)</text>
        <line x1="12" y1="38" x2="34" y2="38" class="curve-btc" />
        <text x="42" y="42" class="legend-txt">Bitcoin (halves every 4 yrs)</text>
      </g>
    </svg>
    <figcaption class="mono">
      Both start high in years 1 to 3 (zero premine). Scruple trends smoothly toward 0% while keeping miner rewards constant.
    </figcaption>
  {:else}
    <svg
      viewBox="0 0 {W} {H}"
      role="img"
      aria-label="Scruple cumulative supply grows linearly at 105,120 XSL per year"
    >
      <defs>
        <linearGradient id="supply-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a83a1e" stop-opacity="0.42" />
          <stop offset="100%" stop-color="#a83a1e" stop-opacity="0.02" />
        </linearGradient>
      </defs>

      {#each supplyTicks as t}
        <line x1={PAD.left} y1={ySupply(t)} x2={W - PAD.right} y2={ySupply(t)} class="grid" />
        <text x={PAD.left - 12} y={ySupply(t) + 4} text-anchor="end" class="tick">
          {t === 0 ? '0' : `${t / 1_000_000}M`}
        </text>
      {/each}

      {#each xTicks as t}
        <line x1={x(t)} y1={PAD.top} x2={x(t)} y2={H - PAD.bottom} class="grid faint" />
        <text x={x(t)} y={H - 16} text-anchor="middle" class="tick">Y{t}</text>
      {/each}

      <path d={supplyArea} fill="url(#supply-fill)" />
      <path d={supplyLine} class="curve" />

      <line x1={cx} y1={PAD.top} x2={cx} y2={H - PAD.bottom} class="marker-line" />
      <circle {cx} cy={cySupply} r="5.5" class="marker" />
      <circle {cx} cy={cySupply} r="10.5" class="marker-halo" />

      <text x={PAD.left + 8} y={PAD.top - 14} class="title">Scruple cumulative supply (XSL)</text>
    </svg>
    <figcaption class="mono">
      Straight-line issuance: 288 blocks/day · 105,120 XSL/year · no sudden supply shocks.
    </figcaption>
  {/if}
</figure>

<style>
  .chart {
    margin: 0;
  }

  svg {
    width: 100%;
    height: auto;
  }

  .grid {
    stroke: rgba(243, 239, 228, 0.2);
    stroke-width: 1;
  }

  .faint {
    stroke: rgba(243, 239, 228, 0.08);
  }

  .tick {
    font-family: var(--mono);
    font-size: 11px;
    fill: rgba(243, 239, 228, 0.6);
    letter-spacing: 0.06em;
  }

  .curve {
    fill: none;
    stroke: #f3efe4;
    stroke-width: 2.2;
  }

  .curve-btc {
    fill: none;
    stroke: #d49b4b;
    stroke-width: 2;
    stroke-dasharray: 6 4;
  }

  .marker {
    fill: #a83a1e;
    stroke: #f3efe4;
    stroke-width: 1.5;
  }

  .marker-btc {
    fill: #d49b4b;
    stroke: #17140d;
    stroke-width: 1.5;
  }

  .marker-halo {
    fill: none;
    stroke: #a83a1e;
    stroke-width: 1;
    opacity: 0.65;
  }

  .marker-line {
    stroke: #a83a1e;
    stroke-width: 1;
    stroke-dasharray: 3 4;
    opacity: 0.85;
  }

  .title {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    fill: rgba(243, 239, 228, 0.88);
  }

  .legend-txt {
    font-family: var(--mono);
    font-size: 9.5px;
    letter-spacing: 0.04em;
    fill: rgba(243, 239, 228, 0.85);
  }

  figcaption {
    margin-top: 0.5rem;
    color: rgba(243, 239, 228, 0.52);
    font-size: 0.58rem;
    line-height: 1.6;
  }
</style>
