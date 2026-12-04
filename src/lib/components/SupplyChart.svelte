<script>
  let { years = 10 } = $props();

  const W = 720;
  const H = 320;
  const PAD = { top: 24, right: 20, bottom: 42, left: 66 };
  const MAX_YEARS = 25;
  const PER_YEAR = 105_120;
  const MAX_SUPPLY = MAX_YEARS * PER_YEAR;

  function x(y) {
    return PAD.left + (y / MAX_YEARS) * (W - PAD.left - PAD.right);
  }

  function y(s) {
    return H - PAD.bottom - (s / MAX_SUPPLY) * (H - PAD.top - PAD.bottom);
  }

  const points = Array.from({ length: MAX_YEARS + 1 }, (_, i) => [x(i), y(i * PER_YEAR)]);
  const line = `M ${points.map((p) => p.join(' ')).join(' L ')}`;
  const area = `${line} L ${x(MAX_YEARS)} ${y(0)} L ${x(0)} ${y(0)} Z`;

  const yTicks = [0, 1_000_000, 2_000_000];
  const xTicks = [0, 5, 10, 15, 20, 25];

  let clamped = $derived(Math.min(MAX_YEARS, Math.max(0, years)));
  let cx = $derived(x(clamped));
  let cy = $derived(y(clamped * PER_YEAR));
</script>

<figure class="chart">
  <svg viewBox="0 0 {W} {H}" role="img" aria-label="Scruple supply grows linearly at 105,120 XSL per year">
    <defs>
      <linearGradient id="supply-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#a83a1e" stop-opacity="0.42" />
        <stop offset="100%" stop-color="#a83a1e" stop-opacity="0.02" />
      </linearGradient>
    </defs>

    {#each yTicks as t}
      <line x1={PAD.left} y1={y(t)} x2={W - PAD.right} y2={y(t)} class="grid" />
      <text x={PAD.left - 12} y={y(t) + 4} text-anchor="end" class="tick">
        {t === 0 ? '0' : `${t / 1_000_000}M`}
      </text>
    {/each}

    {#each xTicks as t}
      <line x1={x(t)} y1={PAD.top} x2={x(t)} y2={H - PAD.bottom} class="grid faint" />
      <text x={x(t)} y={H - 16} text-anchor="middle" class="tick">{t}</text>
    {/each}

    <path d={area} fill="url(#supply-fill)" />
    <path d={line} class="curve" />

    <line x1={cx} y1={PAD.top} x2={cx} y2={H - PAD.bottom} class="marker-line" />
    <circle {cx} {cy} r="5.5" class="marker" />
    <circle {cx} {cy} r="11" class="marker-halo" />

    <text x={PAD.left + 8} y={PAD.top + 6} class="title">Cumulative supply (℈)</text>
    <text x={PAD.left + 8} y={PAD.top + 24} class="sub">Linear tail emission · no halvings</text>
  </svg>
  <figcaption class="mono">Years since genesis · 288 blocks/day · 1 ℈ per block</figcaption>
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
    stroke: rgba(243, 239, 228, 0.22);
    stroke-width: 1;
  }

  .faint {
    stroke: rgba(243, 239, 228, 0.09);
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
    stroke-width: 2;
  }

  .marker {
    fill: #a83a1e;
    stroke: #f3efe4;
    stroke-width: 1.5;
  }

  .marker-halo {
    fill: none;
    stroke: #a83a1e;
    stroke-width: 1;
    opacity: 0.6;
  }

  .marker-line {
    stroke: #a83a1e;
    stroke-width: 1;
    stroke-dasharray: 3 4;
    opacity: 0.8;
  }

  .title {
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    fill: #f3efe4;
  }

  .sub {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    fill: rgba(243, 239, 228, 0.55);
  }

  figcaption {
    margin-top: 0.4rem;
    color: rgba(243, 239, 228, 0.45);
    font-size: 0.58rem;
  }
</style>
