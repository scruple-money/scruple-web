<footer class="site-footer">
  <div class="inner">
    <div class="top">
      <div class="brand-block">
        <img class="footer-logo" src="/scruple-logo-dark.svg" alt="Scruple" width="215" height="60" />
        <p class="mono tag">Post-quantum · CPU-mined · Fair-launched</p>
      </div>

      <div class="cols">
        <div>
          <p class="mono head">Read</p>
          <a href="/whitepaper/">Whitepaper</a>
          <a href="/spec/">Protocol specification</a>
          <a href="/scruple-whitepaper.pdf">Whitepaper PDF</a>
        </div>
        <div>
          <p class="mono head">Protocol</p>
          <a href="/#thesis">Thesis</a>
          <a href="/#economics">Economics</a>
          <a href="/#launch">Fair launch</a>
          <a href="/#run">Run a node</a>
        </div>
        <div>
          <p class="mono head">Scruple</p>
          <a href="https://explorer.scruple.money" target="_blank" rel="noopener noreferrer">Block explorer <span class="arr">↗</span></a>
          <a href="https://docs.scruple.money" target="_blank" rel="noopener noreferrer">Documentation <span class="arr">↗</span></a>
          <a href="https://github.com/scruple-money" target="_blank" rel="noopener noreferrer">GitHub organization <span class="arr">↗</span></a>
        </div>
        <div>
          <p class="mono head">Status</p>
          <p class="stat">v0.1-alpha</p>
          <p class="stat">Mainnet candidate</p>
          <p class="stat">Genesis 03 Dec 2026</p>
        </div>
      </div>
    </div>

    <div class="bottom">
      <p>© 2026 Scruple. Experimental software — not investment advice.</p>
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
    grid-template-columns: 1fr 1.2fr;
    gap: clamp(2rem, 6vw, 6rem);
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
    font-size: 1rem;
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

  @media (max-width: 900px) {
    .top {
      grid-template-columns: 1fr;
    }

    .cols {
      gap: 1rem;
    }
  }

  @media (max-width: 620px) {
    .cols {
      grid-template-columns: 1fr;
      gap: 1.6rem;
    }
  }
</style>
