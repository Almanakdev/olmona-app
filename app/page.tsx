export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div>
          <div className="hero-meta">
            <span className="dot" />
            SECURITY LAYER / v0.9 TESTNET LIVE
          </div>
          <h1 className="hero-title">
            <span className="solid">Trust, but</span>
            <span className="stroke">verify</span>
            <span className="accent">onchain.</span>
          </h1>
          <p className="lead">
            Olmona is an AI-powered security layer for Web3. We score every address and DApp in real time —
            so you manage onchain assets with the same confidence a bank treasury has offchain.
          </p>
          <div className="hero-actions">
            <a href="/scanner" className="btn-primary">Scan an Address</a>
            <a href="#" className="btn-ghost">Read Whitepaper</a>
          </div>
        </div>

        <div className="scanner">
          <div className="scanner-head">
            <span>// LIVE_FEED</span>
            <span>OLMONA_AI v0.9</span>
          </div>
          <div className="scanner-row"><span className="addr">0x7a2f...c91e</span><span className="score safe">98 · SAFE</span></div>
          <div className="scanner-row"><span className="addr">uniswap.v4.pool</span><span className="score safe">94 · SAFE</span></div>
          <div className="scanner-row"><span className="addr">0xdead...b33f</span><span className="score warn">61 · REVIEW</span></div>
          <div className="scanner-row"><span className="addr">0xf4a1...0042</span><span className="score danger">12 · DANGER</span></div>
          <div className="scanner-row"><span className="addr">stargate.bridge</span><span className="score safe">91 · SAFE</span></div>
          <div className="scanner-row"><span className="addr">0x1c9d...ab8c</span><span className="score warn">54 · REVIEW</span></div>
          <div className="scanner-head" style={{ marginTop: 18, paddingBottom: 0, border: "none", fontSize: 10 }}>
            <span>2.4M ADDRESSES INDEXED</span>
            <span>↻ UPDATED 0.3s AGO</span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          <span className="filled">REAL-TIME RISK</span><span className="sep">✦</span>
          <span>AI ASSESSMENT</span><span className="sep">✦</span>
          <span className="filled">ONCHAIN SAFETY</span><span className="sep">✦</span>
          <span>DAPP SCORING</span><span className="sep">✦</span>
          <span className="filled">REAL-TIME RISK</span><span className="sep">✦</span>
          <span>AI ASSESSMENT</span><span className="sep">✦</span>
          <span className="filled">ONCHAIN SAFETY</span><span className="sep">✦</span>
          <span>DAPP SCORING</span><span className="sep">✦</span>
        </div>
      </div>

      {/* FEATURES */}
      <section id="product">
        <div className="eyebrow">What we build</div>
        <h2>A security <span className="accent">primitive</span> for the next trillion dollars onchain.</h2>
        <p className="section-lead">
          Three interlocking products that turn raw blockchain data into defensible decisions — for traders,
          DAOs, and the DApps that serve them.
        </p>

        <div className="features-grid">
          <div className="feature">
            <div className="feature-num">01</div>
            <h3>Address Reputation Engine</h3>
            <p>Every wallet gets a live trust score from 0–100, computed from onchain history, linked counterparties, exploit proximity, and behavioral signatures our models learn continuously.</p>
            <div className="feature-tag">API · SDK · WIDGET</div>
          </div>
          <div className="feature">
            <div className="feature-num">02</div>
            <h3>DApp Risk Monitor</h3>
            <p>Smart contracts are scanned on deploy and re-evaluated on every state change. Get alerted the moment a protocol you depend on drifts into unsafe territory.</p>
            <div className="feature-tag">24/7 · 18 CHAINS</div>
          </div>
          <div className="feature">
            <div className="feature-num">03</div>
            <h3>Pre-Transaction Firewall</h3>
            <p>Before a transaction is broadcast, Olmona simulates and scores it. Block drainers, fake approvals, and phishing signatures before your assets leave the wallet.</p>
            <div className="feature-tag">WALLET INTEGRATION</div>
          </div>
        </div>
      </section>

      {/* HOW */}
      <div className="how" id="how">
        <div className="how-inner">
          <div className="eyebrow">The pipeline</div>
          <h2>From raw chain data to a <span className="accent">safe</span> decision — in milliseconds.</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">STEP / 01</div>
              <h4>Ingest</h4>
              <p>We stream blocks, mempool, bridges, and offchain intel from 18+ networks into a unified graph.</p>
            </div>
            <div className="step">
              <div className="step-num">STEP / 02</div>
              <h4>Model</h4>
              <p>Graph neural networks cluster entities; transformers classify behaviors; anomaly detectors flag drift.</p>
            </div>
            <div className="step">
              <div className="step-num">STEP / 03</div>
              <h4>Score</h4>
              <p>Every address & contract receives a continuously updated risk score with human-readable reasoning.</p>
            </div>
            <div className="step">
              <div className="step-num">STEP / 04</div>
              <h4>Defend</h4>
              <p>Scores power wallets, DApps, and compliance tools via our API — blocking threats before they land.</p>
            </div>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="stats" id="stats">
        <div><div className="stat-num">2.4<sup>M</sup></div><div className="stat-label">Addresses Scored</div></div>
        <div><div className="stat-num">18</div><div className="stat-label">Chains Monitored</div></div>
        <div><div className="stat-num">99.2<sup>%</sup></div><div className="stat-label">Threat Detection</div></div>
        <div><div className="stat-num">120<sup>ms</sup></div><div className="stat-label">Avg Score Latency</div></div>
      </div>

      {/* CTA */}
      <div className="cta-block">
        <div className="eyebrow" style={{ justifyContent: "center" }}>Try it now</div>
        <h2 style={{ textAlign: "center" }}>Scan any address on the <span className="accent">testnet</span>.</h2>
        <p>Paste a wallet address and get an instant AI-powered risk score with behavioral signals.</p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <a href="/scanner" className="btn-primary">Open Scanner</a>
          <a href="#" className="btn-ghost">Talk to the team</a>
        </div>
      </div>
    </>
  );
}
