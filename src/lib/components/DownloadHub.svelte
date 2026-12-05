<script>
  import { onMount } from 'svelte';

  const DESKTOP_REPO = 'scruple-money/scruple';
  const ANDROID_REPO = 'scruple-money/scruple-android';

  const DEFAULT_TAG = 'v0.0.1';
  const DEFAULT_ANDROID_TAG = 'v0.0.1';

  function buildDesktopUrls(tag) {
    const ver = tag.replace(/^v/, '');
    const base = `https://github.com/${DESKTOP_REPO}/releases/download/${tag}`;
    return {
      tag,
      releasePage: `https://github.com/${DESKTOP_REPO}/releases/tag/${tag}`,
      checksums: `${base}/SHA256SUMS.txt`,
      macArmDmg: `${base}/Scruple-${tag}-macos-arm64.dmg`,
      macIntelDmg: `${base}/Scruple-${tag}-macos-x86_64.dmg`,
      macArmTar: `${base}/scruple-${tag}-aarch64-apple-darwin.tar.gz`,
      macIntelTar: `${base}/scruple-${tag}-x86_64-apple-darwin.tar.gz`,
      winZip: `${base}/scruple-${tag}-x86_64-pc-windows-msvc.zip`,
      linuxAppImage: `${base}/Scruple-${tag}-x86_64.AppImage`,
      linuxDeb: `${base}/scruple_${ver}_amd64.deb`,
      linuxTar: `${base}/scruple-${tag}-x86_64-unknown-linux-gnu.tar.gz`
    };
  }

  function buildAndroidUrls(tag) {
    const base = `https://github.com/${ANDROID_REPO}/releases/download/${tag}`;
    return {
      tag,
      releasePage: `https://github.com/${ANDROID_REPO}/releases/tag/${tag}`,
      apk: `${base}/scruple-android-${tag}.apk`,
      checksums: `${base}/SHA256SUMS.txt`
    };
  }

  let desktop = $state(buildDesktopUrls(DEFAULT_TAG));
  let android = $state(buildAndroidUrls(DEFAULT_ANDROID_TAG));
  let selectedOs = $state('macos');
  let detectedOs = $state(null);

  const osTabs = [
    { id: 'macos', label: 'macOS', sub: 'Apple Silicon & Intel' },
    { id: 'windows', label: 'Windows', sub: '64-bit ZIP' },
    { id: 'linux', label: 'Linux', sub: 'AppImage, DEB & Tarball' },
    { id: 'android', label: 'Android', sub: 'Mobile Wallet APK' }
  ];

  function detectClientOs() {
    if (typeof navigator === 'undefined') return 'macos';
    const ua = navigator.userAgent || '';
    const platform = navigator.userAgentData?.platform || navigator.platform || '';
    const combined = `${ua} ${platform}`.toLowerCase();
    if (combined.includes('android')) return 'android';
    if (combined.includes('win')) return 'windows';
    if (combined.includes('mac') || combined.includes('darwin')) return 'macos';
    if (combined.includes('linux') || combined.includes('x11')) return 'linux';
    return 'macos';
  }

  function findAsset(assets, matcher, fallback) {
    const hit = assets?.find((a) => matcher.test(a.name));
    return hit?.browser_download_url || fallback;
  }

  onMount(() => {
    const os = detectClientOs();
    selectedOs = os;
    detectedOs = os;

    // Quietly refresh to the latest published GitHub release if newer than the static fallback.
    fetch(`https://api.github.com/repos/${DESKTOP_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.tag_name) return;
        const fallback = buildDesktopUrls(data.tag_name);
        const assets = data.assets || [];
        desktop = {
          tag: data.tag_name,
          releasePage: data.html_url || fallback.releasePage,
          checksums: findAsset(assets, /^SHA256SUMS\.txt$/i, fallback.checksums),
          macArmDmg: findAsset(assets, /macos-arm64\.dmg$/i, fallback.macArmDmg),
          macIntelDmg: findAsset(assets, /macos-x86_64\.dmg$/i, fallback.macIntelDmg),
          macArmTar: findAsset(assets, /aarch64-apple-darwin\.tar\.gz$/i, fallback.macArmTar),
          macIntelTar: findAsset(assets, /x86_64-apple-darwin\.tar\.gz$/i, fallback.macIntelTar),
          winZip: findAsset(assets, /windows-msvc\.zip$/i, fallback.winZip),
          linuxAppImage: findAsset(assets, /\.AppImage$/i, fallback.linuxAppImage),
          linuxDeb: findAsset(assets, /\.deb$/i, fallback.linuxDeb),
          linuxTar: findAsset(assets, /linux-gnu\.tar\.gz$/i, fallback.linuxTar)
        };
      })
      .catch(() => {});

    fetch(`https://api.github.com/repos/${ANDROID_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.tag_name) return;
        const fallback = buildAndroidUrls(data.tag_name);
        const assets = data.assets || [];
        android = {
          tag: data.tag_name,
          releasePage: data.html_url || fallback.releasePage,
          apk: findAsset(assets, /\.apk$/i, fallback.apk),
          checksums: findAsset(assets, /^SHA256SUMS\.txt$/i, fallback.checksums)
        };
      })
      .catch(() => {});
  });
</script>

<div class="hub">
  <div class="os-tabs" role="tablist" aria-label="Operating system">
    {#each osTabs as os}
      <button
        type="button"
        role="tab"
        aria-selected={selectedOs === os.id}
        class:active={selectedOs === os.id}
        onclick={() => (selectedOs = os.id)}
      >
        <span class="os-name">
          {os.label}
          {#if detectedOs === os.id}
            <span class="badge mono">Your OS</span>
          {/if}
        </span>
        <span class="os-sub">{os.sub}</span>
      </button>
    {/each}
  </div>

  <div class="panel-body" role="tabpanel">
    {#if selectedOs === 'macos'}
      <div class="os-grid">
        <div class="os-main">
          <p class="mono kicker">macOS · Desktop App, Full Node &amp; CPU Miner · {desktop.tag}</p>
          <h3>Download Scruple for Mac</h3>
          <p class="desc">
            Includes the desktop wallet (<code>scruple-gui</code>) with a built-in full node and solo CPU miner,
            plus the command-line binary (<code>scruple</code>) inside the app bundle.
          </p>
          <div class="dl-buttons">
            <a class="btn" href={desktop.macArmDmg}>
              Download Apple Silicon (.dmg) <span class="arr">↓</span>
            </a>
            <a class="btn btn-ghost" href={desktop.macIntelDmg}>
              Download Intel Mac (.dmg) <span class="arr">↓</span>
            </a>
          </div>
          <p class="alt-links mono">
            CLI + GUI archives:
            <a href={desktop.macArmTar}>arm64 .tar.gz</a> ·
            <a href={desktop.macIntelTar}>x86_64 .tar.gz</a>
          </p>
        </div>
        <div class="os-steps">
          <p class="mono step-head">Quick start on macOS</p>
          <ol>
            <li>Open the <code>.dmg</code> and drag <strong>Scruple</strong> into Applications.</li>
            <li>On first launch, create a new wallet and write down your 24 recovery words on paper.</li>
            <li>Wait a moment for peers to connect, pick your CPU thread count, and switch mining on.</li>
          </ol>
          <p class="hint">
            Tip: Apple Silicon Macs (M1 through M4) mine RandomX efficiently on 2 GB full-memory mode.
          </p>
        </div>
      </div>
    {:else if selectedOs === 'windows'}
      <div class="os-grid">
        <div class="os-main">
          <p class="mono kicker">Windows x86_64 · Desktop App, Full Node &amp; CPU Miner · {desktop.tag}</p>
          <h3>Download Scruple for Windows</h3>
          <p class="desc">
            Single portable ZIP archive containing the desktop app (<code>scruple-gui.exe</code>) and the
            headless command-line node and miner (<code>scruple.exe</code>). No installer required.
          </p>
          <div class="dl-buttons">
            <a class="btn" href={desktop.winZip}>
              Download Windows 64-bit (.zip) <span class="arr">↓</span>
            </a>
            <a class="btn btn-ghost" href={desktop.releasePage} target="_blank" rel="noopener noreferrer">
              Release notes <span class="arr">↗</span>
            </a>
          </div>
          <p class="alt-links mono">
            Requires Windows 10 or 11 (64-bit) · 2 GB free RAM recommended for full-speed mining
          </p>
        </div>
        <div class="os-steps">
          <p class="mono step-head">Quick start on Windows</p>
          <ol>
            <li>Extract the downloaded <code>.zip</code> folder anywhere you like.</li>
            <li>Double-click <code>scruple-gui.exe</code> and follow the wallet wizard to save your 24 words.</li>
            <li>Open the <strong>Overview &amp; Miner</strong> tab, choose how many threads to use, and start mining.</li>
          </ol>
          <p class="hint">
            Want to mine in the background on a server? Use <code>scruple.exe</code> from PowerShell or Terminal.
          </p>
        </div>
      </div>
    {:else if selectedOs === 'linux'}
      <div class="os-grid">
        <div class="os-main">
          <p class="mono kicker">Linux x86_64 · Desktop App, Full Node &amp; CPU Miner · {desktop.tag}</p>
          <h3>Download Scruple for Linux</h3>
          <p class="desc">
            Grab the portable AppImage to run on almost any distro, install the native <code>.deb</code> on
            Debian or Ubuntu, or extract the <code>.tar.gz</code> archive for headless servers.
          </p>
          <div class="dl-buttons">
            <a class="btn" href={desktop.linuxAppImage}>
              Download AppImage <span class="arr">↓</span>
            </a>
            <a class="btn btn-ghost" href={desktop.linuxDeb}>
              Debian / Ubuntu (.deb) <span class="arr">↓</span>
            </a>
            <a class="btn btn-ghost" href={desktop.linuxTar}>
              Tarball (.tar.gz) <span class="arr">↓</span>
            </a>
          </div>
          <p class="alt-links mono">
            All three packages bundle both <code>scruple-gui</code> and <code>scruple</code> CLI
          </p>
        </div>
        <div class="os-steps">
          <p class="mono step-head">Quick start on Linux</p>
          <pre><code># Portable AppImage
chmod +x Scruple-{desktop.tag}-x86_64.AppImage
./Scruple-{desktop.tag}-x86_64.AppImage

# Or Debian / Ubuntu
sudo apt install ./scruple_{desktop.tag.replace(/^v/, '')}_amd64.deb</code></pre>
          <p class="hint">
            Using another architecture (like ARM64)? You can compile cleanly from source with Rust and Cargo below.
          </p>
        </div>
      </div>
    {:else}
      <div class="os-grid">
        <div class="os-main">
          <p class="mono kicker">Android · Mobile Wallet · {android.tag}</p>
          <h3>Download Scruple for Android</h3>
          <p class="desc">
            Send, receive, and hold Scruple on your phone with native SQIsign post-quantum keys and a
            24-word recovery phrase compatible with the desktop wallet.
          </p>
          <div class="dl-buttons">
            <a class="btn" href={android.apk}>
              Download Android APK <span class="arr">↓</span>
            </a>
            <a class="btn btn-ghost" href={android.releasePage} target="_blank" rel="noopener noreferrer">
              Android releases <span class="arr">↗</span>
            </a>
          </div>
          <p class="alt-links mono">
            Checksums: <a href={android.checksums}>Android SHA256SUMS.txt</a>
          </p>
        </div>
        <div class="os-steps">
          <p class="mono step-head">Good to know</p>
          <ol>
            <li>Download the <code>.apk</code> and allow installing from your browser when Android prompts you.</li>
            <li>Back up your 24 recovery words offline before receiving coins.</li>
            <li>For running a full validating node and CPU mining, use the macOS, Windows, or Linux desktop app.</li>
          </ol>
        </div>
      </div>
    {/if}
  </div>

  <div class="hub-foot mono">
    <div class="foot-left">
      <a href={desktop.checksums}>SHA256SUMS.txt</a>
      <span>·</span>
      <a href="https://github.com/scruple-money/scruple/releases" target="_blank" rel="noopener noreferrer">
        All desktop releases ↗
      </a>
      <span>·</span>
      <a href="https://github.com/scruple-money/scruple" target="_blank" rel="noopener noreferrer">
        Source code ↗
      </a>
    </div>
    <div class="foot-right">
      <a href="https://docs.scruple.money/getting-started.html" target="_blank" rel="noopener noreferrer">
        Getting started guide ↗
      </a>
      <span>·</span>
      <a href="https://docs.scruple.money/mining.html" target="_blank" rel="noopener noreferrer">
        Mining guide ↗
      </a>
    </div>
  </div>
</div>

<style>
  .hub {
    border: 1px solid var(--line-strong);
    background: var(--paper-hi);
    box-shadow: 10px 10px 0 rgba(23, 20, 13, 0.06);
  }

  .os-tabs {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    border-bottom: 1px solid var(--line-strong);
    background: rgba(23, 20, 13, 0.03);
  }

  .os-tabs button {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
    padding: 1.05rem 1.25rem;
    background: transparent;
    border: 0;
    border-right: 1px solid var(--line);
    text-align: left;
    transition: background 150ms ease;
  }

  .os-tabs button:last-child {
    border-right: 0;
  }

  .os-tabs button:hover {
    background: rgba(23, 20, 13, 0.04);
  }

  .os-tabs button.active {
    background: var(--paper-hi);
    box-shadow: inset 0 -3px 0 var(--rust);
  }

  .os-name {
    font-family: var(--display);
    font-size: 1.55rem;
    line-height: 1;
    color: var(--ink);
    display: flex;
    align-items: center;
    gap: 0.55rem;
    flex-wrap: wrap;
  }

  .badge {
    font-size: 0.54rem;
    letter-spacing: 0.12em;
    padding: 0.18rem 0.42rem;
    background: rgba(168, 58, 30, 0.12);
    color: var(--rust);
    border: 1px solid rgba(168, 58, 30, 0.35);
  }

  .os-sub {
    font-family: var(--mono);
    font-size: 0.58rem;
    letter-spacing: 0.08em;
    color: var(--muted);
    text-transform: uppercase;
  }

  .panel-body {
    padding: clamp(1.4rem, 3vw, 2.4rem);
  }

  .os-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.95fr);
    gap: clamp(1.5rem, 4vw, 3rem);
    align-items: start;
  }

  .kicker {
    color: var(--rust);
    margin-bottom: 0.65rem;
  }

  .os-main h3 {
    font-size: clamp(2rem, 3.5vw, 2.75rem);
    margin-bottom: 0.85rem;
  }

  .desc {
    color: var(--ink-2);
    max-width: 54ch;
    margin-bottom: 1.4rem;
  }

  .desc code,
  .os-steps code {
    font-family: var(--mono);
    font-size: 0.82em;
    color: var(--rust-deep);
    background: rgba(168, 58, 30, 0.07);
    padding: 0.06em 0.28em;
  }

  .dl-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem;
  }

  .alt-links {
    margin-top: 1.1rem;
    color: var(--muted);
    font-size: 0.62rem;
    letter-spacing: 0.09em;
    line-height: 1.7;
  }

  .alt-links a {
    color: var(--rust-deep);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  .alt-links a:hover {
    color: var(--rust);
  }

  .os-steps {
    border-left: 1px solid var(--line);
    padding-left: clamp(1.2rem, 3vw, 2rem);
  }

  .step-head {
    color: var(--muted);
    margin-bottom: 0.9rem;
  }

  .os-steps ol {
    margin: 0;
    padding-left: 1.2rem;
    color: var(--ink-2);
    font-size: 0.95rem;
    line-height: 1.55;
  }

  .os-steps li {
    margin-bottom: 0.65rem;
  }

  .os-steps li::marker {
    font-family: var(--mono);
    color: var(--rust);
    font-size: 0.85em;
  }

  .os-steps pre {
    margin: 0;
    padding: 0.95rem 1rem;
    background: var(--ink);
    color: var(--paper-lo);
    overflow-x: auto;
  }

  .os-steps pre code {
    background: none;
    color: inherit;
    padding: 0;
    font-size: 0.74rem;
    line-height: 1.65;
  }

  .hint {
    margin-top: 0.95rem;
    font-size: 0.85rem;
    line-height: 1.5;
    color: var(--muted);
  }

  .hub-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.8rem 1.5rem;
    flex-wrap: wrap;
    padding: 0.95rem clamp(1.4rem, 3vw, 2.4rem);
    border-top: 1px solid var(--line);
    background: rgba(23, 20, 13, 0.025);
    color: var(--muted);
    font-size: 0.6rem;
    letter-spacing: 0.1em;
  }

  .foot-left,
  .foot-right {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    flex-wrap: wrap;
  }

  .hub-foot a {
    color: var(--ink-2);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  .hub-foot a:hover {
    color: var(--rust);
  }

  @media (max-width: 920px) {
    .os-grid {
      grid-template-columns: 1fr;
    }

    .os-steps {
      border-left: 0;
      border-top: 1px solid var(--line);
      padding-left: 0;
      padding-top: 1.3rem;
    }
  }

  @media (max-width: 720px) {
    .os-tabs {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .os-tabs button:nth-child(2) {
      border-right: 0;
    }

    .os-tabs button:nth-child(-n + 2) {
      border-bottom: 1px solid var(--line);
    }
  }
</style>
