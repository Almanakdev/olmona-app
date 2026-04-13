import { NextResponse } from "next/server";

// Deterministic mock scoring model. Same address always returns same score.
// In production this would call our AI pipeline + graph database.

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const SAFE_SIGNALS = [
  "No interactions with known malicious addresses",
  "Long transaction history across 3+ years",
  "Consistent gas patterns — no bot signatures",
  "Linked to verified ENS identity",
  "Holdings diversified across blue-chip assets",
  "No approvals to high-risk contracts",
  "Active on 4+ reputable DApps",
];

const WARN_SIGNALS = [
  "Recent interaction with a flagged bridge contract",
  "Unusual outbound transfer velocity in last 24h",
  "Approval granted to unverified contract",
  "Counterparty proximity to known exploit cluster",
  "Address age under 30 days",
  "Low transaction diversity — possible throwaway wallet",
];

const DANGER_SIGNALS = [
  "Direct transfer path from a sanctioned address",
  "Signature matches known drainer contract pattern",
  "Funds commingled with mixer output within 2 hops",
  "Identified in phishing campaign cluster #8471",
  "Approve() call to malicious spender detected",
  "Reputation model flags high exploit proximity",
];

function pickN<T>(arr: T[], n: number, rand: () => number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  for (let i = 0; i < n && copy.length; i++) {
    const idx = Math.floor(rand() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

function isValidAddress(addr: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(addr.trim());
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const address: string = (body.address || "").trim();

    if (!address) {
      return NextResponse.json({ error: "Address required" }, { status: 400 });
    }
    if (!isValidAddress(address)) {
      return NextResponse.json(
        { error: "Invalid address. Must be a 42-character 0x... hex string." },
        { status: 400 }
      );
    }

    // Deterministic score from address hash
    const hash = hashString(address.toLowerCase());
    const rand = seededRandom(hash);
    const score = Math.floor(rand() * 101); // 0-100

    let verdict: "SAFE" | "REVIEW" | "DANGER";
    let signals: string[];
    let signalClass: string;

    if (score >= 75) {
      verdict = "SAFE";
      signalClass = "safe";
      signals = pickN(SAFE_SIGNALS, 4, rand);
    } else if (score >= 40) {
      verdict = "REVIEW";
      signalClass = "warn";
      signals = pickN(WARN_SIGNALS, 3, rand);
    } else {
      verdict = "DANGER";
      signalClass = "danger";
      signals = pickN(DANGER_SIGNALS, 4, rand);
    }

    // Fake but plausible metrics
    const txCount = Math.floor(rand() * 8000) + 20;
    const ageDays = Math.floor(rand() * 1800) + 5;
    const counterparties = Math.floor(rand() * 600) + 10;
    const chains = Math.floor(rand() * 8) + 1;

    // Simulate a little processing time so the UI feels real
    await new Promise((r) => setTimeout(r, 600));

    return NextResponse.json({
      address,
      score,
      verdict,
      signalClass,
      signals,
      metrics: {
        transactions: txCount.toLocaleString(),
        ageDays: `${ageDays} days`,
        counterparties: counterparties.toLocaleString(),
        chains: `${chains} network${chains > 1 ? "s" : ""}`,
      },
      scannedAt: new Date().toISOString(),
    });
  } catch (e) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
