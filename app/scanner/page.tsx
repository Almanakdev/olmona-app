"use client";

import { useState } from "react";

type ScanResult = {
  address: string;
  score: number;
  verdict: "SAFE" | "REVIEW" | "DANGER";
  signalClass: "safe" | "warn" | "danger";
  signals: string[];
  metrics: {
    transactions: string;
    ageDays: string;
    counterparties: string;
    chains: string;
  };
  scannedAt: string;
};

const SAMPLES = [
  "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0",
  "0xdead000000000000000042069420694206942069",
  "0xf4a11c9d8e2f0a0a0b5c7d1e2f3a4b5c6d7e8f90",
  "0x1c9d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d",
];

export default function ScannerPage() {
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function scan(addr: string) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address: addr }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Scan failed");
      } else {
        setResult(data);
      }
    } catch (e) {
      setError("Network error — please try again");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (address.trim()) scan(address.trim());
  }

  function loadSample(addr: string) {
    setAddress(addr);
    scan(addr);
  }

  return (
    <div className="scan-page">
      <div className="hero-meta">
        <span className="dot" />
        OLMONA_AI SCANNER / v0.9
      </div>
      <h1 className="hero-title">
        <span className="solid">Scan any</span>
        <span className="accent">address.</span>
      </h1>
      <p className="lead">
        Paste a wallet address (0x...) and our AI will return a real-time risk score, behavioral
        signals, and onchain metrics in under a second.
      </p>

      <form className="scan-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          spellCheck={false}
          autoComplete="off"
        />
        <button type="submit" disabled={loading || !address.trim()}>
          {loading ? "Scanning…" : "▸ Scan"}
        </button>
      </form>

      {error && <div className="error-msg">⚠ {error}</div>}

      {result && (
        <div className="result-card">
          <div className="result-head">
            <div>
              <div className="result-addr-label">// TARGET_ADDRESS</div>
              <div className="result-addr">{result.address}</div>
            </div>
            <div>
              <div className={`result-score ${result.signalClass}`}>{result.score}</div>
              <div className="result-verdict">{result.verdict}</div>
            </div>
          </div>

          <div className="result-metrics">
            <div className="metric">
              <div className="metric-label">Transactions</div>
              <div className="metric-value">{result.metrics.transactions}</div>
            </div>
            <div className="metric">
              <div className="metric-label">Wallet Age</div>
              <div className="metric-value">{result.metrics.ageDays}</div>
            </div>
            <div className="metric">
              <div className="metric-label">Counterparties</div>
              <div className="metric-value">{result.metrics.counterparties}</div>
            </div>
            <div className="metric">
              <div className="metric-label">Active On</div>
              <div className="metric-value">{result.metrics.chains}</div>
            </div>
          </div>

          <div className="result-signals">
            <h4>// BEHAVIORAL_SIGNALS</h4>
            <ul className="signal-list">
              {result.signals.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="samples">
        <div className="samples-label">// TRY_A_SAMPLE</div>
        <div className="sample-chips">
          {SAMPLES.map((s) => (
            <button key={s} className="sample-chip" onClick={() => loadSample(s)}>
              {s.slice(0, 10)}…{s.slice(-6)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
