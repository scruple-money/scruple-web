<footer class="site-footer">
  <div class="inner">
    <div class="top">
      <div class="brand-block">
        <img class="footer-logo" src="/scruple-logo-dark.svg" alt="Scruple" width="215" height="60" />
        <p class="mono tag">CPU-mined · Quantum-safe · Fair launch</p>
      </div>

      <div class="cols">
        <div>
          <p class="mono head">Get started</p>
          <a href="/#download">Download node &amp; wallet</a>
          <a href="https://github.com/scruple-money/scruple/releases" target="_blank" rel="noopener noreferrer">Desktop releases <span class="arr">↗</span></a>
          <a href="https://github.com/scruple-money/scruple-android/releases" target="_blank" rel="noopener noreferrer">Android wallet <span class="arr">↗</span></a>
          <a href="/#cli">Command-line setup</a>
        </div>
        <div>
          <p class="mono head">Learn</p>
          <a href="/#basics">Why Scruple</a>
          <a href="/#scaling">Two-layer scaling (L1 + L2)</a>
          <a href="/#compare">Compare currencies</a>
          <a href="/#economics">Inflation vs Bitcoin</a>
          <a href="/#under-the-hood">Under the hood</a>
        </div>
        <div>
          <p class="mono head">Technical docs</p>
          <a href="/whitepaper/">Whitepaper</a>
          <a href="/spec/">Protocol specification</a>
          <a href="/scruple-whitepaper.pdf">Whitepaper PDF</a>
          <a href="https://github.com/scruple-money/scruple-mint" target="_blank" rel="noopener noreferrer">Federated eCash L2 <span class="arr">↗</span></a>
          <a href="https://docs.scruple.money" target="_blank" rel="noopener noreferrer">Documentation <span class="arr">↗</span></a>
        </div>
        <div>
          <p class="mono head">Network</p>
          <a href="https://explorer.scruple.money" target="_blank" rel="noopener noreferrer">Block explorer <span class="arr">↗</span></a>
          <a href="https://talk.scruple.money" target="_blank" rel="noopener noreferrer">Forum <span class="arr">↗</span></a>
          <a href="https://github.com/scruple-money/awesome-scruple" target="_blank" rel="noopener noreferrer">Directory <span class="arr">↗</span></a>
          <a href="https://github.com/scruple-money" target="_blank" rel="noopener noreferrer">GitHub <span class="arr">↗</span></a>
          <p class="stat">Genesis 03 Dec 2026</p>
          <p class="stat">MIT licensed · Rust</p>
        </div>
      </div>
    </div>

    <div class="bottom">
      <p>© 2026 Scruple. Experimental open-source software, not investment advice.</p>
      <p class="mono">Node in Rust · Site in Svelte</p>
    </div>
  </div>
</footer>

<style>
  .site-footer {
    background: var(--ink);
    color: var(--paper-lo);
    overflow: hidden;
  }

  .inner {
    max-width: var(--max);
    margin: 0 auto;
    padding: clamp(2.5rem, 6vw, 5rem) var(--gutter) 1.5rem;
  }

  .top {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: clamp(2rem, 6vw, 5rem);
    padding-bottom: clamp(2rem, 5vw, 4rem);
    border-bottom: 1px solid rgba(243, 239, 228, 0.18);
  }

  .brand-block {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-logo {
    height: clamp(46px, 5vw, 60px);
    width: auto;
    display: block;
  }

  .tag {
    margin-top: 1rem;
    color: rgba(243, 239, 228, 0.55);
  }

  .cols {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
  }

  .head {
    color: var(--rust);
    margin-bottom: 1rem;
  }

  .cols a,
  .cols .stat {
    display: block;
    font-size: 0.96rem;
    line-height: 1.7;
    color: rgba(243, 239, 228, 0.72);
    transition: color 140ms ease;
  }

  .cols a:hover {
    color: var(--paper-hi);
  }

  .cols a .arr {
    color: var(--rust);
  }

  .cols .stat {
    font-family: var(--mono);
    font-size: 0.66rem;
    letter-spacing: 0.06em;
    text-transform: none;
    color: rgba(243, 239, 228, 0.5);
  }

  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
    padding-top: 1.5rem;
    font-size: 0.82rem;
    color: rgba(243, 239, 228, 0.48);
  }

  .bottom .mono {
    color: rgba(243, 239, 228, 0.38);
  }

  @media (max-width: 960px) {
    .top {
      grid-template-columns: 1fr;
    }

    .cols {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.6rem;
    }
  }

  @media (max-width: 560px) {
    .cols {
      grid-template-columns: 1fr;
      gap: 1.6rem;
    }
  }
</style>
