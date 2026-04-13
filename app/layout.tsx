import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olmona — AI-Powered Blockchain Security Layer",
  description:
    "Olmona scores every address and DApp in real time so you manage onchain assets with confidence.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231a0206'/%3E%3Cellipse cx='50' cy='50' rx='38' ry='28' stroke='%2322f3ff' stroke-width='6' fill='none'/%3E%3Cellipse cx='50' cy='50' rx='10' ry='14' fill='%23c8102e'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="ambient" />
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

function LogoSVG() {
  return (
    <svg viewBox="0 0 100 100" fill="none">
      <ellipse cx="50" cy="50" rx="38" ry="28" stroke="#22f3ff" strokeWidth="3" fill="none" />
      <ellipse cx="50" cy="50" rx="10" ry="14" fill="#c8102e" />
    </svg>
  );
}

function SiteNav() {
  return (
    <nav className="site-nav">
      <a href="/" className="logo-mark">
        <LogoSVG />
        OLMONA
      </a>
      <ul>
        <li><a href="/#product">Product</a></li>
        <li><a href="/#how">How it works</a></li>
        <li><a href="/#stats">Network</a></li>
        <li><a href="/scanner">Scanner</a></li>
      </ul>
      <a href="/scanner" className="nav-cta">Launch App</a>
    </nav>
  );
}

function SiteFooter() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <a href="/" className="logo-mark">
            <LogoSVG />
            OLMONA
          </a>
          <p>The AI-powered security layer making onchain asset management safer for everyone.</p>
        </div>
        <div>
          <h5>Product</h5>
          <ul>
            <li><a href="/scanner">Address Scanner</a></li>
            <li><a href="#">DApp Monitor</a></li>
            <li><a href="#">Firewall SDK</a></li>
            <li><a href="#">API Docs</a></li>
          </ul>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Whitepaper</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
          </ul>
        </div>
        <div>
          <h5>Connect</h5>
          <ul>
            <li><a href="#">Twitter / X</a></li>
            <li><a href="#">Discord</a></li>
            <li><a href="#">Telegram</a></li>
            <li><a href="#">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Olmona Labs</span>
        <span>// Built for a safer chain</span>
      </div>
    </footer>
  );
}
