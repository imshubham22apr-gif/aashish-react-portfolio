import { useState, useEffect, useRef } from "react";

// ─── FONTS ───────────────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #e8e4dc;
      --black: #111111;
      --red: #FF3333;
      --red-dark: #cc2222;
      --white: #f5f1eb;
      --mono: 'Space Mono', 'Courier New', monospace;
      --sans: 'Space Grotesk', Arial, sans-serif;
      --border: 2px solid #111111;
      --border-thick: 3px solid #111111;
      --shadow: 4px 4px 0px #111111;
      --shadow-red: 4px 4px 0px #FF3333;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--black);
      font-family: var(--sans);
      overflow-x: hidden;
    }

    /* Grain overlay */
    body::before {
      content: '';
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 9999;
      opacity: 0.035;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      background-size: 200px 200px;
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--black); }
    ::-webkit-scrollbar-thumb:hover { background: var(--red); }

    /* Marquee */
    .marquee-wrap { overflow: hidden; white-space: nowrap; }
    .marquee-track {
      display: inline-flex;
      animation: marquee-left 28s linear infinite;
    }
    .marquee-track-reverse {
      display: inline-flex;
      animation: marquee-right 22s linear infinite;
    }
    @keyframes marquee-left {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes marquee-right {
      0% { transform: translateX(-50%); }
      100% { transform: translateX(0); }
    }

    /* Section headers */
    .section-num {
      font-family: var(--mono);
      font-size: 11px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--black);
      opacity: 0.55;
    }

    .display-heading {
      font-family: var(--sans);
      font-weight: 700;
      line-height: 0.92;
      letter-spacing: -0.03em;
      text-transform: uppercase;
    }

    .mono-tag {
      font-family: var(--mono);
      font-size: 10px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    /* PR Table hover */
    .pr-row:hover { background: var(--black); color: #f5f1eb; }
    .pr-row:hover .pr-tag { border-color: #f5f1eb; color: #f5f1eb; }
    .pr-row:hover .pr-link { color: var(--red); }

    /* Sticker badges */
    .sticker {
      border: var(--border);
      background: var(--white);
      box-shadow: var(--shadow);
      padding: 6px 12px;
      font-family: var(--mono);
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      display: inline-block;
      white-space: nowrap;
    }

    /* Card */
    .bru-card {
      border: var(--border-thick);
      background: var(--white);
      box-shadow: var(--shadow);
      transition: box-shadow 0.15s ease, transform 0.15s ease;
    }
    .bru-card:hover {
      box-shadow: 6px 6px 0px var(--black);
      transform: translate(-2px, -2px);
    }

    /* Button */
    .bru-btn {
      border: var(--border);
      background: var(--red);
      color: #fff;
      box-shadow: var(--shadow);
      font-family: var(--mono);
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      cursor: pointer;
      transition: box-shadow 0.12s, transform 0.12s;
      text-decoration: none;
      display: inline-block;
    }
    .bru-btn:hover {
      box-shadow: 2px 2px 0px var(--black);
      transform: translate(2px, 2px);
    }

    .bru-btn-outline {
      border: var(--border);
      background: transparent;
      color: var(--black);
      box-shadow: var(--shadow);
      font-family: var(--mono);
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.12s;
      text-decoration: none;
      display: inline-block;
    }
    .bru-btn-outline:hover {
      background: var(--black);
      color: var(--white);
      box-shadow: 2px 2px 0px var(--red);
      transform: translate(2px, 2px);
    }

    /* Nav link */
    .nav-link {
      font-family: var(--mono);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      text-decoration: none;
      color: var(--black);
      transition: color 0.1s;
    }
    .nav-link:hover { color: var(--red); }

    /* Scroll indicator */
    .scroll-indicator {
      writing-mode: vertical-lr;
      font-family: var(--mono);
      font-size: 9px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      opacity: 0.4;
    }

    /* Tag pill */
    .tag-pill {
      font-family: var(--mono);
      font-size: 9px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border: 1.5px solid var(--black);
      padding: 2px 7px;
      font-weight: 700;
    }
    .tag-red { border-color: var(--red); color: var(--red); }
    .tag-filled { background: var(--black); color: var(--white); }

    /* OSS bullet */
    .oss-bullet::before {
      content: '▸';
      color: var(--red);
      margin-right: 8px;
      font-size: 12px;
    }

    /* Skill item */
    .skill-item {
      font-family: var(--mono);
      font-size: 12px;
      letter-spacing: 0.05em;
      border-bottom: 1px solid rgba(17,17,17,0.15);
      padding: 8px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .skill-item:last-child { border-bottom: none; }

    /* Big stat */
    .stat-num {
      font-family: var(--sans);
      font-weight: 700;
      font-size: clamp(36px, 5vw, 56px);
      letter-spacing: -0.04em;
      line-height: 1;
    }

    /* Outline text */
    .outline-text {
      -webkit-text-stroke: 2px var(--black);
      color: transparent;
    }

    /* Hero name */
    .hero-name-solid {
      font-family: var(--sans);
      font-weight: 700;
      font-size: clamp(72px, 14vw, 190px);
      line-height: 0.88;
      letter-spacing: -0.04em;
      text-transform: uppercase;
    }
    .hero-name-outline {
      font-family: var(--sans);
      font-weight: 700;
      font-size: clamp(72px, 14vw, 190px);
      line-height: 0.88;
      letter-spacing: -0.04em;
      text-transform: uppercase;
      -webkit-text-stroke: 3px var(--black);
      color: transparent;
    }

    @media (max-width: 768px) {
      .hero-name-solid, .hero-name-outline { font-size: clamp(52px, 18vw, 100px); }
    }

    /* Sticky nav */
    .sticky-nav {
      position: sticky;
      top: 0;
      z-index: 100;
      background: var(--bg);
      border-bottom: var(--border-thick);
    }

    /* Contact link */
    .contact-link {
      font-family: var(--sans);
      font-weight: 700;
      font-size: clamp(28px, 5vw, 64px);
      letter-spacing: -0.02em;
      text-transform: uppercase;
      text-decoration: none;
      color: var(--black);
      border-bottom: 3px solid transparent;
      transition: border-color 0.15s, color 0.15s;
      display: inline-block;
      line-height: 1.2;
    }
    .contact-link:hover { color: var(--red); border-color: var(--red); }

    /* Project card hover */
    .project-card { transition: transform 0.15s, box-shadow 0.15s; }
    .project-card:hover { transform: translate(-3px, -3px); box-shadow: 7px 7px 0px var(--black); }

    /* Running animation for stats */
    @keyframes countUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .stat-anim { animation: countUp 0.6s ease forwards; }

    /* Fade in on scroll (JS-driven) */
    .fade-up {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .fade-up.visible {
      opacity: 1;
      transform: translateY(0);
    }
  `}</style>
);

// ─── TOP MARQUEE ─────────────────────────────────────────────────────────────
const items = ["▲ AVAILABLE FOR OSS COLLABS", "▲ BUILDING IN PUBLIC", "▲ eBPF / RISC-V / SSI", "▲ BASED IN INDIA", "▲ RUNS 90+ KM / WEEK", "▲ OPEN TO NEW IDEAS", "▲ LFX MENTEE CANDIDATE", "▲ DEVSECOPS / CLOUD NATIVE"];

const TopMarquee = () => (
  <div style={{ background: var_black(), borderBottom: "2px solid #111", overflow: "hidden" }}>
    <div className="marquee-wrap" style={{ padding: "9px 0" }}>
      <div className="marquee-track">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="mono-tag" style={{ color: "#f5f1eb", marginRight: "32px", fontSize: "11px" }}>{t}</span>
        ))}
      </div>
    </div>
  </div>
);

function var_black() { return "#111111"; }

// ─── HEADER ──────────────────────────────────────────────────────────────────
const navItems = [
  ["01", "ABOUT", "#about"], ["02", "OSS", "#oss"], ["03", "PRS", "#prs"],
  ["04", "PROJECTS", "#projects"], ["05", "SKILLS", "#skills"],
  ["06", "COMMUNITY", "#community"], ["07", "CONTACT", "#contact"]
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <header className="sticky-nav" style={{ boxShadow: scrolled ? "0 2px 0 #111" : "none" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "60px" }}>
        <a href="#" style={{ textDecoration: "none", color: "#111", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "22px", letterSpacing: "-0.02em" }}>
          A.P.<span style={{ color: "#FF3333" }}>/</span>
        </a>
        <nav style={{ display: "flex", gap: "28px", alignItems: "center" }}>
          {navItems.map(([num, label, href]) => (
            <a key={num} href={href} className="nav-link" data-testid={`nav-${label.toLowerCase()}`}>
              [{num}] {label}
            </a>
          ))}
        </nav>
        <a href="https://github.com/imshubham22apr-gif" target="_blank" rel="noopener noreferrer" className="bru-btn" style={{ padding: "10px 20px", fontSize: "11px" }} data-testid="nav-cta">
          LET'S BUILD ↗
        </a>
      </div>
    </header>
  );
};

// ─── HERO ────────────────────────────────────────────────────────────────────
const Hero = () => {
  const [stats, setStats] = useState({ repos: "—", followers: "—", following: "—" });

  useEffect(() => {
    fetch("https://api.github.com/users/imshubham22apr-gif")
      .then(r => r.json())
      .then(d => setStats({ repos: d.public_repos ?? 84, followers: d.followers ?? 4, following: d.following ?? 17 }))
      .catch(() => setStats({ repos: 84, followers: 4, following: 17 }));
  }, []);

  const stickers = [
    { label: "CNCF", sub: "Cloud Native", rot: "-3deg" },
    { label: "LF", sub: "Linux Foundation", rot: "2deg" },
    { label: "Hyperledger", frend: "LFDT", rot: "-2deg" },
    { label: "RISC-V", sub: "ISA Extensions", rot: "3deg" },
    { label: "Hiero", sub: "Ledger", rot: "-1deg" },
    { label: "Kmesh", sub: "eBPF Mesh", rot: "2.5deg" },
    { label: "Dart", sub: "Ecosystem", rot: "-3.5deg" },
    { label: "Joplin", sub: "OSS Notes", rot: "1.5deg" },
  ];

  return (
    <section style={{ borderBottom: "3px solid #111", overflow: "hidden" }}>
      {/* Meta row */}
      <div style={{ borderBottom: "2px solid #111", padding: "14px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "10px", height: "10px", background: "#FF3333" }} />
          <span className="mono-tag" style={{ fontSize: "11px" }}>PORTFOLIO / V1.0 / 2026</span>
        </div>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="mono-tag" style={{ fontSize: "11px" }}>AASHISH PANDIT · HE/HIM · @IMSHUBHAM22APR-GIF</span>
        </div>
      </div>

      {/* Main hero */}
      <div style={{ padding: "0 32px 0", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "24px", alignItems: "start" }}>
          <div>
            <div style={{ paddingTop: "24px" }}>
              <span className="hero-name-solid">AASHISH</span>
            </div>
            <div>
              <span className="hero-name-outline">PANDIT.</span>
              <span style={{ display: "inline-block", width: "clamp(40px, 5vw, 70px)", height: "clamp(40px, 5vw, 70px)", background: "#FF3333", marginLeft: "12px", verticalAlign: "bottom", marginBottom: "8px" }} />
            </div>
          </div>
        </div>

        {/* Bio + stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0", borderTop: "2px solid #111", marginTop: "12px" }}>
          <div style={{ padding: "28px 0 28px", borderRight: "2px solid #111", paddingRight: "32px" }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", lineHeight: "1.8", maxWidth: "600px" }}>
              <span style={{ background: "#111", color: "#f5f1eb", padding: "1px 6px", marginRight: "8px", fontWeight: 700 }}>B.TECH</span>
              AI/ML undergrad engineering eBPF service meshes, RISC-V ISA tooling, and Self-Sovereign Identity workflows. I ship into CNCF, Linux Foundation and Hiero — production-grade systems, not toy demos.
            </p>

            {/* Stickers */}
            <div style={{ marginTop: "28px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {stickers.map((s, i) => (
                <div key={i} className="sticker" style={{ transform: `rotate(${s.rot})` }} data-testid={`sticker-${s.label.toLowerCase()}`}>
                  <div style={{ fontWeight: 700, fontSize: "11px" }}>{s.label}</div>
                  <div style={{ fontWeight: 400, opacity: 0.6, fontSize: "9px" }}>{s.sub || s.frend}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats box */}
          <div style={{ padding: "28px 32px" }}>
            <div className="mono-tag" style={{ marginBottom: "16px", opacity: 0.5 }}>— GITHUB STATS (LIVE)</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", border: "2px solid #111", boxShadow: "4px 4px 0 #111" }}>
              {[
                { label: "PUBLIC REPOS", val: stats.repos },
                { label: "FOLLOWERS", val: stats.followers },
                { label: "FOLLOWING", val: stats.following },
              ].map((s, i) => (
                <div key={i} style={{ padding: "24px 20px", borderRight: i < 2 ? "2px solid #111" : "none", textAlign: "center" }} data-testid={`stat-${s.label.toLowerCase().replace(/ /g, "-")}`}>
                  <div className="stat-num stat-anim">{s.val}</div>
                  <div className="mono-tag" style={{ fontSize: "9px", opacity: 0.6, marginTop: "6px" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Availability */}
            <div style={{ marginTop: "24px", border: "2px solid #111", padding: "16px 20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {["OSS COLLABS", "SYSTEMS ENG", "SRE / INFRA", "AI TOOLING"].map(t => (
                <span key={t} className="tag-pill" style={{ padding: "4px 10px" }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom tech marquee */}
      <div style={{ borderTop: "2px solid #111", background: "#111", padding: "12px 0", overflow: "hidden" }}>
        <div className="marquee-wrap">
          <div className="marquee-track-reverse">
            {["GO", "eBPF", "KUBERNETES", "RUST", "RISC-V", "TYPESCRIPT", "PYTHON", "DART", "C++", "REACT", "FLASK", "SSI", "DIDs", "DOCKER", "CI/CD", "REDUX", "MONGODB", "BERT", "NLP", "gRPC",
              "GO", "eBPF", "KUBERNETES", "RUST", "RISC-V", "TYPESCRIPT", "PYTHON", "DART", "C++", "REACT", "FLASK", "SSI", "DIDs", "DOCKER", "CI/CD", "REDUX", "MONGODB", "BERT", "NLP", "gRPC"]
              .map((t, i) => (
                <span key={i} style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 36px)", color: "#f5f1eb", marginRight: "40px", letterSpacing: "-0.02em", textTransform: "uppercase", opacity: i % 3 === 1 ? 1 : 0.4 }}>
                  {t} {i % 4 === 0 ? <span style={{ color: "#FF3333", marginRight: "40px", fontSize: "0.7em" }}>✶</span> : null}
                </span>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── ABOUT ───────────────────────────────────────────────────────────────────
const About = () => (
  <section id="about" style={{ borderBottom: "3px solid #111", padding: "80px 32px" }}>
    <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
      <div className="section-num" style={{ marginBottom: "12px" }}>[01] ABOUT</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "start", marginBottom: "32px" }}>
        <h2 className="display-heading" style={{ fontSize: "clamp(40px, 7vw, 96px)" }}>A BUILDER WHO<br />SHIPS INTO PROD.</h2>
        <div className="scroll-indicator">/ SCROLL</div>
      </div>
      <div style={{ borderTop: "2px solid #111", paddingTop: "40px", display: "grid", gridTemplateColumns: "3fr 2fr", gap: "64px" }}>
        <div>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", lineHeight: "2", marginBottom: "24px" }}>
            I work on the parts of the stack most people scroll past — the kernel data-paths, the ISA visualisations, the consensus nodes, the credential lifecycles. I'm happiest when a PR lands that makes something complex feel inevitable.
          </p>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", lineHeight: "2", marginBottom: "24px" }}>
            Across CNCF, Linux Foundation, and Hyperledger I've contributed to eBPF service meshes (Kmesh), Hiero consensus & mirror nodes, RISC-V tooling, the Dart native ecosystem, Joplin, SBOMit, and the LFDT Identus Portal.
          </p>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", lineHeight: "2" }}>
            Outside the terminal I run 90+ km a week. Endurance translates well to debugging crash-recovery logic at 2AM. The discipline is the same — same threshold between giving up and going one more loop.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="bru-card" style={{ padding: "24px" }}>
            <div className="mono-tag" style={{ marginBottom: "16px", opacity: 0.5 }}>CURRENTLY</div>
            {["Shipping into Hiero / Hyperledger", "Mainframe Modernization WG (LF)", "eBPF crash-recovery in Kmesh", "Identus Portal — SSI simulator"].map(item => (
              <div key={item} className="oss-bullet" style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", marginBottom: "10px", display: "flex", alignItems: "flex-start" }}>
                <span style={{ color: "#FF3333", marginRight: "8px", flexShrink: 0 }}>→</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="bru-card" style={{ padding: "24px" }}>
            <div className="mono-tag" style={{ marginBottom: "16px", opacity: 0.5 }}>AVAILABLE FOR</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {["OSS", "SYSTEMS ENG", "SRE / INFRA", "AI TOOLING"].map(t => (
                <span key={t} className="sticker" style={{ padding: "6px 12px", fontSize: "10px" }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── OSS ─────────────────────────────────────────────────────────────────────
const ossData = [
  {
    num: "01", year: "2025–26", role: "CORE CONTRIBUTOR", title: "Kmesh — CNCF",
    bullets: [
      "Implemented Egress Gateway REGISTER_ONLY mode (#1624)",
      "CNI configuration file watchers (#1614) & automated local Kind testing loops (#1615)",
      "Optimised daemon stability by cleaning stale iptables rules on restart (#1622)",
      "Crash-recovery logic for stale endpoints during rapid pod restarts (#1617)",
      "Refactored core networking components (#1613)",
    ]
  },
  {
    num: "02", year: "2025–26", role: "CONTRIBUTOR", title: "RISC-V Extensions Landscape & SBOMit",
    bullets: [
      "Built interactive React tool to visualize & filter the entire RISC-V ISA ecosystem",
      "Strengthened service isolation & software supply-chain integrity",
      "Java/Maven resolver with attestor support (#32) and Rust unit tests (#31)",
    ]
  },
  {
    num: "03", year: "2025–26", role: "CONTRIBUTOR", title: "Dart Ecosystem & Joplin",
    bullets: [
      "Engineered deep conversion utilities; strict type-checking (JType.isA, JType.as) (#3161)",
      "Refined redeploy instructions for the Dart simple server docs (#243)",
      "Resolved UI state mgmt bugs & code-folding conflicts on Joplin mobile (#136)",
      "Improved multiple template keyboard triggers in Joplin (#127)",
    ]
  },
  {
    num: "04", year: "2025–26", role: "WG CONTRIBUTOR", title: "Open Mainframe Project — Linux Foundation",
    bullets: [
      "Co-authored the Mainframe Modernization Whitepaper",
      "Outlined frameworks to integrate legacy enterprise systems with modern distributed AI workflows",
    ]
  },
];

const OSSSection = () => (
  <section id="oss" style={{ borderBottom: "3px solid #111", padding: "80px 32px" }}>
    <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
      <div className="section-num" style={{ marginBottom: "12px" }}>[02] OPEN SOURCE</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "start", marginBottom: "32px" }}>
        <h2 className="display-heading" style={{ fontSize: "clamp(36px, 6.5vw, 88px)" }}>OSS, IN THE LOAD-<br />BEARING WALLS.</h2>
        <div className="scroll-indicator">/ SCROLL</div>
      </div>
      <div style={{ borderTop: "2px solid #111", paddingTop: "40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {ossData.map(card => (
          <div key={card.num} className="bru-card" style={{ padding: "28px" }} data-testid={`oss-card-${card.num}`}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
              <div>
                <div className="mono-tag" style={{ fontSize: "10px", opacity: 0.55 }}>{card.year} · {card.role}</div>
              </div>
              <span style={{ border: "2px solid #111", padding: "4px 10px", fontFamily: "'Space Mono', monospace", fontSize: "11px", fontWeight: 700, background: "#f5f1eb" }}>{card.num}</span>
            </div>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", letterSpacing: "-0.02em", marginBottom: "16px", lineHeight: "1.2" }}>{card.title}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {card.bullets.map((b, i) => (
                <div key={i} style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", lineHeight: "1.6", display: "flex", alignItems: "flex-start" }}>
                  <span style={{ color: "#FF3333", marginRight: "8px", flexShrink: 0, fontSize: "14px" }}>▸</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── PULL REQUESTS ───────────────────────────────────────────────────────────
const prData = [
  { num: "01", repo: "hiero-ledger/hiero-mirror-node", title: "docs: add value-file configuration guide for CN 0.73 and BN 0.31 setup", pr: "#13500", tag: "DOCS" },
  { num: "02", repo: "urunc-dev/urunc", title: "feat(monitor): add initial support for embedded hyperlight VMM", pr: "#632", tag: "FEATURE" },
  { num: "03", repo: "urunc-dev/urunc", title: "ci: explore and implement multi-distro e2e testing matrix", pr: "#631", tag: "CI" },
  { num: "04", repo: "hiero-ledger/hiero-consensus-node", title: "refactor: move EventStreamReport into the swirlds-cli module", pr: "#25291", tag: "REFACTOR" },
  { num: "05", repo: "hiero-ledger/hiero-mirror-node", title: "fix(rest): remove 404 entity query from contract state endpoint", pr: "#13490", tag: "BUG" },
  { num: "06", repo: "hiero-ledger/hiero-block-node", title: "feat: S3 Cloud Archive Plugin to update store blocks", pr: "#2713", tag: "FEATURE" },
  { num: "07", repo: "urunc-dev/urunc_test", title: "fix: resolve FD leak and correct TimeNamespace validation", pr: "#36", tag: "BUG" },
  { num: "08", repo: "hiero-ledger/hiero-mirror-node", title: "fix(monitor): resolve native image crash due to health contributor validation", pr: "#13474", tag: "BUG" },
  { num: "09", repo: "hiero-ledger/hiero-mirror-node", title: "feat: separate streaming and request/response backends", pr: "#13473", tag: "ARCH" },
  { num: "10", repo: "hiero-ledger/hiero-enterprise-java", title: "feat: implement smart contract event and log observation API", pr: "#129", tag: "FEATURE" },
  { num: "11", repo: "hiero-ledger/hiero-sdk-java", title: "fix: align FeeEstimateQuery and fee aggregation with HIP-1261 design", pr: "#2738", tag: "FIX" },
  { num: "12", repo: "hiero-ledger/hiero-sdk-java", title: "ci: enable Snyk security scanning in CI workflows", pr: "#2735", tag: "SECURITY" },
  { num: "13", repo: "kmesh-net/kmesh", title: "Egress Gateway REGISTER_ONLY mode + CNI config watcher (multi-PR)", pr: "#1624", tag: "eBPF" },
  { num: "14", repo: "dart-lang/native", title: "feat: deep conversion utilities & JType.isA / JType.as type checks", pr: "#3161", tag: "FEATURE" },
  { num: "15", repo: "laurent22/joplin", title: "fix: UI state mgmt bugs, code folding conflicts, template triggers", pr: "#136", tag: "BUG" },
  { num: "16", repo: "SBOMit/sbomit", title: "feat: Java/Maven resolver with attestor support + Rust unit tests", pr: "#32", tag: "SECURITY" },
  { num: "17", repo: "kubeedge/kubeedge", title: "docs: fix Slack onboarding links and improve accessibility", pr: "#6747", tag: "DOCS" },
  { num: "18", repo: "hiero-ledger/hiero-block-node", title: "feat: roster RSA key generation script", pr: "#2679", tag: "FEATURE" },
  { num: "19", repo: "hiero-ledger/sdk-collaboration-hub", title: "feat: implement prototype scaffolding for HIP-1200 hinTS", pr: "#229", tag: "FEATURE" },
  { num: "20", repo: "hiero-ledger/hiero-sdk-java", title: "fix: scope generated protobuf classes under SDK namespace", pr: "#2737", tag: "FIX" },
];

const tagColors = {
  DOCS: { bg: "#e8f4fd", border: "#3b82f6", color: "#1d4ed8" },
  FEATURE: { bg: "#f0fdf4", border: "#16a34a", color: "#15803d" },
  BUG: { bg: "#fff1f2", border: "#FF3333", color: "#FF3333" },
  CI: { bg: "#faf5ff", border: "#9333ea", color: "#7e22ce" },
  REFACTOR: { bg: "#fffbeb", border: "#d97706", color: "#b45309" },
  ARCH: { bg: "#fdf4ff", border: "#a855f7", color: "#9333ea" },
  FIX: { bg: "#fff7ed", border: "#ea580c", color: "#ea580c" },
  SECURITY: { bg: "#111", border: "#111", color: "#f5f1eb" },
  eBPF: { bg: "#111", border: "#FF3333", color: "#FF3333" },
};

const PRSection = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="prs" style={{ borderBottom: "3px solid #111", padding: "80px 32px" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div className="section-num" style={{ marginBottom: "12px" }}>[03] FEATURED PULL REQUESTS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "start", marginBottom: "32px" }}>
          <h2 className="display-heading" style={{ fontSize: "clamp(36px, 6vw, 80px)" }}>SHIPPED. MERGED.<br />INVOKED.</h2>
          <div className="scroll-indicator">/ SCROLL</div>
        </div>
        <div style={{ borderTop: "2px solid #111" }}>
          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "40px 280px 1fr 90px 40px", gap: "0", padding: "12px 16px", background: "#111", color: "#f5f1eb" }}>
            {["#", "REPO", "TITLE", "TAG", "↗"].map((h, i) => (
              <span key={i} className="mono-tag" style={{ color: "#f5f1eb", fontSize: "10px" }}>{h}</span>
            ))}
          </div>
          {prData.map((pr, i) => {
            const tc = tagColors[pr.tag] || { bg: "#eee", border: "#111", color: "#111" };
            const isHov = hovered === i;
            return (
              <div
                key={i}
                className="pr-row"
                style={{
                  display: "grid", gridTemplateColumns: "40px 280px 1fr 90px 40px", gap: "0",
                  padding: "14px 16px", borderBottom: "1px solid rgba(17,17,17,0.15)",
                  cursor: "pointer", transition: "background 0.1s",
                  background: isHov ? "#111" : "transparent",
                  color: isHov ? "#f5f1eb" : "#111",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                data-testid={`pr-row-${pr.num}`}
              >
                <span className="mono-tag" style={{ fontSize: "11px", opacity: 0.5, color: isHov ? "#f5f1eb" : "#111" }}>{pr.num}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", opacity: 0.7, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: isHov ? "#aaa" : "#555" }}>{pr.repo}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", lineHeight: "1.4", paddingRight: "16px" }}>{pr.title} <span style={{ opacity: 0.4 }}>{pr.pr}</span></span>
                <span style={{
                  fontFamily: "'Space Mono', monospace", fontSize: "9px", fontWeight: 700,
                  letterSpacing: "0.1em", padding: "3px 8px",
                  border: `1.5px solid ${isHov ? "#f5f1eb" : tc.border}`,
                  color: isHov ? "#f5f1eb" : tc.color,
                  background: isHov ? "transparent" : tc.bg,
                  alignSelf: "center", whiteSpace: "nowrap", width: "fit-content"
                }}>{pr.tag}</span>
                <a href={`https://github.com/${pr.repo}`} target="_blank" rel="noopener noreferrer"
                  style={{ color: isHov ? "#FF3333" : "#111", textDecoration: "none", fontFamily: "'Space Mono', monospace", fontSize: "14px" }}>↗</a>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: "16px", marginTop: "28px" }}>
          <a href="https://github.com/imshubham22apr-gif?tab=repositories" target="_blank" rel="noopener noreferrer" className="bru-btn-outline" style={{ padding: "12px 24px", fontSize: "11px" }} data-testid="browse-repos-btn">
            BROWSE ALL 84 REPOS ↗
          </a>
          <a href="https://github.com/pulls?q=author%3Aimshubham22apr-gif" target="_blank" rel="noopener noreferrer" className="bru-btn" style={{ padding: "12px 24px", fontSize: "11px" }} data-testid="see-prs-btn">
            → SEE ALL OPEN PRS
          </a>
        </div>
      </div>
    </section>
  );
};

// ─── PROJECTS ────────────────────────────────────────────────────────────────
const projects = [
  {
    num: "01",
    title: "The Identus Portal",
    org: "LFDT — Linux Foundation Decentralized Trust",
    desc: "Frontend-first browser simulation of Self-Sovereign Identity (SSI) workflows. Visualizes the lifecycle of Decentralized Identifiers (DIDs) and credential issuance without a real backend.",
    detail: "Staged verification engine with deterministic failure injection (40% failure rate) and chronological event tracking. Redux Toolkit drives complex system state mutations and observability.",
    tags: ["React", "TypeScript", "Redux Toolkit"],
    link: "https://github.com/imshubham22apr-gif",
  },
  {
    num: "02",
    title: "Hospital Bed & Medicine Tracker",
    org: "HBMT — Full-stack healthtech",
    desc: "Real-time tracking system to monitor hospital bed capacity, ICU availability, and essential medicine stock across regions.",
    detail: "Integrated OpenFDA API for real-time drug shortage data. Engineered an automated, deterministic validation pipeline for critical healthcare resource thresholds.",
    tags: ["React", "Flask", "Python", "OpenFDA"],
    link: "https://github.com/imshubham22apr-gif",
  },
  {
    num: "03",
    title: "Shinra Labs",
    org: "Decentralized AI",
    desc: "Decentralized AI project architecture. Implemented core functional logic and updated branding/visual assets for scalable operations and community engagement.",
    detail: "Structured the architecture and contributed across both core logic and the public-facing brand surface.",
    tags: ["JavaScript", "Web3", "AI"],
    link: "https://github.com/imshubham22apr-gif",
  },
];

const ProjectsSection = () => (
  <section id="projects" style={{ borderBottom: "3px solid #111", padding: "80px 32px" }}>
    <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
      <div className="section-num" style={{ marginBottom: "12px" }}>[04] PROJECTS</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "start", marginBottom: "32px" }}>
        <h2 className="display-heading" style={{ fontSize: "clamp(36px, 6vw, 80px)" }}>THINGS I<br />HAVE BUILT.</h2>
        <div className="scroll-indicator">/ SCROLL</div>
      </div>
      <div style={{ borderTop: "2px solid #111", paddingTop: "40px", display: "flex", flexDirection: "column", gap: "0" }}>
        {projects.map((p, i) => (
          <div key={i} className="project-card" style={{ border: "2px solid #111", borderBottom: i < projects.length - 1 ? "none" : "2px solid #111", padding: "36px", boxShadow: "4px 4px 0 #111", display: "grid", gridTemplateColumns: "120px 1fr 1fr", gap: "40px", background: "#f5f1eb", marginBottom: i < projects.length - 1 ? "0" : "0" }} data-testid={`project-${p.num}`}>
            <div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "56px", letterSpacing: "-0.05em", lineHeight: 1, opacity: 0.12 }}>{p.num}</div>
            </div>
            <div>
              <div className="mono-tag" style={{ fontSize: "10px", opacity: 0.5, marginBottom: "8px" }}>{p.org}</div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "26px", letterSpacing: "-0.02em", marginBottom: "12px" }}>{p.title}</h3>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", lineHeight: "1.8", opacity: 0.8 }}>{p.desc}</p>
            </div>
            <div>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", lineHeight: "1.8", opacity: 0.65, marginBottom: "20px" }}>{p.detail}</p>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
                {p.tags.map(t => <span key={t} className="sticker" style={{ fontSize: "10px" }}>{t}</span>)}
              </div>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="bru-btn-outline" style={{ padding: "10px 18px", fontSize: "10px" }}>VIEW ON GITHUB ↗</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── SKILLS ──────────────────────────────────────────────────────────────────
const skillGroups = [
  {
    label: "/ LANGUAGES",
    items: ["Go", "Python", "TypeScript", "JavaScript", "Rust", "C++", "Dart", "SQL"],
    featured: ["Go", "Python", "TypeScript"]
  },
  {
    label: "/ WEB & BACKEND",
    items: ["React", "Node.js", "Express", "Flask", "MongoDB", "Redux", "REST APIs", "gRPC"],
    featured: ["React", "Flask"]
  },
  {
    label: "/ SYSTEMS & DOMAINS",
    items: ["eBPF", "Kubernetes", "RISC-V", "SSI / DIDs", "RAG", "Semantic Search", "NLP", "Distributed Systems"],
    featured: ["eBPF", "Kubernetes", "RISC-V"]
  },
  {
    label: "/ DEVOPS & SECURITY",
    items: ["Docker", "GitHub Actions", "CI/CD", "Container Security", "Snyk", "Git", "Linux"],
    featured: ["Docker", "GitHub Actions"]
  },
];

const SkillsSection = () => (
  <section id="skills" style={{ borderBottom: "3px solid #111", padding: "80px 32px" }}>
    <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
      <div className="section-num" style={{ marginBottom: "12px" }}>[05] SKILLS</div>
      <h2 className="display-heading" style={{ fontSize: "clamp(36px, 6vw, 80px)", marginBottom: "40px" }}>THE STACK,<br />OPEN ON THE TABLE.</h2>
      <div style={{ borderTop: "2px solid #111", paddingTop: "40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
        {skillGroups.map((g, gi) => (
          <div key={gi} style={{ padding: "32px", borderRight: gi % 2 === 0 ? "2px solid #111" : "none", borderBottom: gi < 2 ? "2px solid #111" : "none" }}>
            <div className="mono-tag" style={{ marginBottom: "20px", opacity: 0.6, fontSize: "11px" }}>{g.label}</div>
            {g.items.map((item, ii) => (
              <div key={ii} className="skill-item" data-testid={`skill-${item.toLowerCase().replace(/[^a-z]/g, "-")}`}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px" }}>{item}</span>
                {g.featured.includes(item) && <span className="tag-pill tag-red" style={{ fontSize: "8px", padding: "2px 6px" }}>PRIMARY</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── COMMUNITY ───────────────────────────────────────────────────────────────
const communityItems = [
  { num: "01", title: "Vibeathon", role: "Core organizing committee", type: "HACKATHON" },
  { num: "02", title: "Emergent Hackathon", role: "Core organizing committee", type: "HACKATHON" },
  { num: "03", title: "Flare Hackathon", role: "Media production & promotional strategy on X", type: "HACKATHON" },
  { num: "04", title: "Endurance Running", role: "90+ km / week, consistent. No days off policy.", type: "IRL" },
];

const CommunitySection = () => (
  <section id="community" style={{ borderBottom: "3px solid #111", padding: "80px 32px" }}>
    <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
      <div className="section-num" style={{ marginBottom: "12px" }}>[06] COMMUNITY / IRL</div>
      <h2 className="display-heading" style={{ fontSize: "clamp(36px, 6vw, 80px)", marginBottom: "40px" }}>HACKATHONS,<br />RUNS, ROOMS.</h2>
      <div style={{ borderTop: "2px solid #111", paddingTop: "40px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0" }}>
        {communityItems.map((c, i) => (
          <div key={i} className="bru-card" style={{ padding: "28px", marginRight: i < 3 ? "-2px" : "0", background: c.type === "IRL" ? "#111" : "#f5f1eb" }} data-testid={`community-${c.num}`}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
              <span className="mono-tag" style={{ color: c.type === "IRL" ? "#f5f1eb" : "#111", opacity: 0.5 }}>{c.type}</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "40px", letterSpacing: "-0.05em", lineHeight: 1, opacity: 0.1, color: c.type === "IRL" ? "#f5f1eb" : "#111" }}>{c.num}</span>
            </div>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", letterSpacing: "-0.02em", marginBottom: "10px", color: c.type === "IRL" ? "#f5f1eb" : "#111" }}>{c.title}</h3>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", lineHeight: "1.7", color: c.type === "IRL" ? "rgba(245,241,235,0.7)" : "rgba(17,17,17,0.65)" }}>{c.role}</p>
            {c.type === "IRL" && (
              <div style={{ marginTop: "20px" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "48px", color: "#FF3333", letterSpacing: "-0.04em", lineHeight: 1 }}>90+</span>
                <span className="mono-tag" style={{ display: "block", color: "rgba(245,241,235,0.5)", marginTop: "4px" }}>KM / WEEK</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── CONTACT ─────────────────────────────────────────────────────────────────
const ContactSection = () => (
  <section id="contact" style={{ padding: "80px 32px 0" }}>
    <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
      <div className="section-num" style={{ marginBottom: "12px" }}>[07] CONTACT</div>
      <div style={{ borderBottom: "2px solid #111", paddingBottom: "64px" }}>
        <h2 className="display-heading" style={{ fontSize: "clamp(40px, 8vw, 110px)", marginBottom: "56px" }}>LET'S BUILD<br />SOMETHING<br /><span style={{ WebkitTextStroke: "3px #111", color: "transparent" }}>WEIRD.</span></h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <a href="mailto:imshubham.22apr@gmail.com" className="contact-link" data-testid="contact-email">
            imshubham.22apr@gmail.com <span style={{ color: "#FF3333", fontSize: "0.7em" }}>↗</span>
          </a>
          <a href="https://github.com/imshubham22apr-gif" target="_blank" rel="noopener noreferrer" className="contact-link" data-testid="contact-github">
            GitHub / @imshubham22apr-gif <span style={{ color: "#FF3333", fontSize: "0.7em" }}>↗</span>
          </a>
          <a href="https://linkedin.com/in/panditaashish" target="_blank" rel="noopener noreferrer" className="contact-link" data-testid="contact-linkedin">
            LinkedIn / in/panditaashish <span style={{ color: "#FF3333", fontSize: "0.7em" }}>↗</span>
          </a>
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono-tag" style={{ fontSize: "10px", opacity: 0.5 }}>
          © 2026 AASHISH PANDIT · HAND-CODED · NO FRAMEWORKS WERE HARMED. BRUTALIST EDITORIAL / V1.0
        </span>
        <div style={{ display: "flex", gap: "12px" }}>
          <a href="https://github.com/imshubham22apr-gif" target="_blank" rel="noopener noreferrer" className="bru-btn" style={{ padding: "10px 20px", fontSize: "10px" }} data-testid="footer-github-btn">
            GITHUB ↗
          </a>
          <a href="mailto:imshubham.22apr@gmail.com" className="bru-btn-outline" style={{ padding: "10px 20px", fontSize: "10px" }} data-testid="footer-email-btn">
            HIRE / SPONSOR
          </a>
        </div>
      </div>
    </div>
  </section>
);

// ─── STICKY CTA ──────────────────────────────────────────────────────────────
const StickyCTA = () => (
  <div style={{ position: "fixed", bottom: "32px", right: "32px", zIndex: 200 }}>
    <a href="mailto:imshubham.22apr@gmail.com" className="bru-btn" style={{ padding: "14px 24px", fontSize: "11px", display: "flex", alignItems: "center", gap: "8px" }} data-testid="sticky-cta">
      <span style={{ width: "8px", height: "8px", background: "#fff", borderRadius: "50%", animation: "pulse 2s ease-in-out infinite" }} />
      OPEN TO WORK
    </a>
    <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
  </div>
);

// ─── SCROLL REVEAL ───────────────────────────────────────────────────────────
const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  useScrollReveal();

  return (
    <>
      <FontLoader />
      <TopMarquee />
      <Header />
      <main>
        <Hero />
        <About />
        <OSSSection />
        <PRSection />
        <ProjectsSection />
        <SkillsSection />
        <CommunitySection />
        <ContactSection />
      </main>
      <StickyCTA />
    </>
  );
}
