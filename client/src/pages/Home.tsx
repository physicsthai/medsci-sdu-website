import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { useTheme } from "@/contexts/ThemeContext";
import { Link } from "wouter";
import { useEffect, useRef, useState, useCallback } from "react";

/* ============ NUTRAFORGE AI LOGO — molecule node + forge/anvil ============ */
function NutraForgeLogo({ style }: { style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Anvil / forge base */}
      <path d="M6 28C6 26.9 6.9 26 8 26H28C29.1 26 30 26.9 30 28V30C30 31.1 29.1 32 28 32H8C6.9 32 6 31.1 6 30V28Z" fill="var(--nx-accent)" />
      <rect x="10" y="22" width="16" height="4" rx="1" fill="var(--nx-accent)" opacity="0.8" />
      {/* Molecule nodes */}
      <circle cx="18" cy="10" r="4" fill="var(--nx-accent)" />
      <circle cx="10" cy="16" r="2.5" fill="var(--nx-accent)" opacity="0.7" />
      <circle cx="26" cy="16" r="2.5" fill="var(--nx-accent)" opacity="0.7" />
      <circle cx="12" cy="6" r="2" fill="var(--nx-accent)" opacity="0.5" />
      <circle cx="24" cy="6" r="2" fill="var(--nx-accent)" opacity="0.5" />
      {/* Bonds */}
      <line x1="14" y1="12" x2="11" y2="15" stroke="var(--nx-accent)" strokeWidth="1.5" opacity="0.6" />
      <line x1="22" y1="12" x2="25" y2="15" stroke="var(--nx-accent)" strokeWidth="1.5" opacity="0.6" />
      <line x1="14" y1="8" x2="12.5" y2="7" stroke="var(--nx-accent)" strokeWidth="1.5" opacity="0.4" />
      <line x1="22" y1="8" x2="23.5" y2="7" stroke="var(--nx-accent)" strokeWidth="1.5" opacity="0.4" />
      {/* Inner highlight on main node */}
      <circle cx="18" cy="10" r="2" fill="var(--nx-text-inverse)" opacity="0.9" />
    </svg>
  );
}

/* ============ THEME TOGGLE ============ */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 44, height: 44, borderRadius: "50%",
        border: "1.5px solid var(--nx-border)", background: "transparent",
        color: "var(--nx-text-muted)", cursor: "pointer", transition: "all 0.2s ease",
      }}
    >
      {theme === "light" ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
      )}
    </button>
  );
}

/* ============ SCROLL ANIMATION HOOK ============ */
function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll(".nx-fade-up").forEach(child => child.classList.add("nx-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("nx-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    el.querySelectorAll(".nx-fade-up").forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ============ PROGRESSIVE SCROLL SHADOW HOOK ============ */
function useScrollShadow() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrolled;
}

/* ============ DATA ============ */
const stats = [
  { value: "7", label: "Research Pipeline", sublabel: "Phases" },
  { value: "9", label: "Integrated Modules", sublabel: "AI Tools" },
  { value: "62", label: "Validation Passed", sublabel: "Tests" },
  { value: "7", label: "Published Research", sublabel: "Q1 Journals" },
];

const featuresDetail = [
  {
    title: "AI Compound Screening",
    description: "Rapidly identify bioactive compounds with AI-powered molecular analysis. Screen thousands of candidates in minutes, not months.",
    bullets: [
      "Multi-target screening with ML models",
      "Bioavailability prediction scoring",
      "Natural compound database (50,000+ entries)",
    ],
    visual: "screening",
  },
  {
    title: "Safety & Toxicity Prediction",
    description: "Predict safety profiles before lab testing. Our AI models evaluate ADMET properties, drug interactions, and toxicological endpoints with clinical-grade accuracy.",
    bullets: [
      "ADMET property prediction",
      "Herb-drug interaction analysis",
      "Dose-response modeling",
    ],
    visual: "safety",
  },
];

const bentoItems = [
  { title: "Systematic Literature Engine", description: "AI-powered systematic review and meta-analysis. Automate PRISMA workflows, extract data from thousands of papers, and synthesize evidence in hours.", icon: "literature", span: 2 },
  { title: "Molecular Docking", description: "In silico binding affinity simulation with automated pose analysis and visualization.", icon: "docking", span: 1 },
  { title: "Regulatory Intelligence", description: "Real-time regulatory guidance for FDA, EU, and ASEAN markets with compliance checklist generation.", icon: "regulatory", span: 1 },
  { title: "Automated Report Generation", description: "Generate publication-ready research reports, patent applications, and regulatory submissions with one click. Export to Word, PDF, or LaTeX.", icon: "report", span: 2 },
];

const testimonials = [
  {
    stars: 5,
    quote: "NutraForge AI reduced our literature review phase from 3 weeks to 2 days. The systematic review engine is remarkably accurate.",
    name: "Dr. Siriporn K.",
    initials: "SK",
    role: "Principal Researcher, Nutraceutical Science Lab",
  },
  {
    stars: 5,
    quote: "The molecular docking module gave us insights that would have taken months of wet lab screening. We identified 3 novel candidates in our first week.",
    name: "Prof. Tanawat R.",
    initials: "TR",
    role: "Director of Phytochemistry, National Research Institute",
  },
  {
    stars: 5,
    quote: "Finally, a platform that understands the regulatory landscape for ASEAN supplement markets. The compliance reports saved us significant consulting costs.",
    name: "Dr. Amara P.",
    initials: "AP",
    role: "VP of Product Development, BioNova Supplements",
  },
];

const footerLinks = [
  { title: "Platform", links: ["Features", "Pricing", "API", "Changelog"] },
  { title: "Resources", links: ["Documentation", "Blog", "Case Studies", "Webinars"] },
  { title: "Company", links: ["About", "Careers", "Contact", "Legal"] },
];

/* ============ VISUAL COMPONENTS ============ */
function DashboardMockup() {
  return (
    <div style={{ background: "var(--nx-surface-2)", borderRadius: "var(--nx-radius-xl)", padding: "var(--space-6)", height: "100%", minHeight: 320, display: "flex", flexDirection: "column", gap: "var(--space-3)", boxShadow: "var(--shadow-lg)" }}>
      {/* Window chrome */}
      <div style={{ display: "flex", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
      </div>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
        {["PubChem", "SwissADME", "AutoDock", "STRING"].map(db => (
          <span key={db} style={{ padding: "var(--space-1) var(--space-3)", borderRadius: "var(--radius-pill)", background: "var(--nx-accent)", color: "var(--nx-text-inverse)", fontSize: "var(--text-xs)", fontWeight: 600 }}>{db}</span>
        ))}
      </div>
      {/* Molecular structure hint */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "var(--space-3)" }}>
        <div style={{ background: "var(--nx-surface)", borderRadius: "var(--radius)", padding: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
          <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--nx-text-muted)", marginBottom: "var(--space-1)" }}>Molecular Structure</div>
          {/* Hexagonal ring hint */}
          <svg viewBox="0 0 120 100" style={{ width: "100%", maxWidth: 120, margin: "0 auto" }} fill="none" stroke="var(--nx-accent)" strokeWidth="2" opacity="0.6">
            <polygon points="60,10 100,30 100,70 60,90 20,70 20,30" />
            <line x1="60" y1="10" x2="60" y2="90" />
            <circle cx="60" cy="10" r="4" fill="var(--nx-accent)" />
            <circle cx="100" cy="30" r="3" fill="var(--nx-accent)" opacity="0.5" />
            <circle cx="100" cy="70" r="3" fill="var(--nx-accent)" opacity="0.5" />
            <circle cx="60" cy="90" r="4" fill="var(--nx-accent)" />
            <circle cx="20" cy="70" r="3" fill="var(--nx-accent)" opacity="0.5" />
            <circle cx="20" cy="30" r="3" fill="var(--nx-accent)" opacity="0.5" />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
          {/* Analytics bars */}
          <div style={{ background: "var(--nx-surface)", borderRadius: "var(--radius)", padding: "var(--space-3)", flex: 1 }}>
            <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--nx-text-muted)", marginBottom: "var(--space-2)" }}>Binding Affinity</div>
            {[85, 72, 64, 91].map((val, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-1)" }}>
                <div style={{ flex: 1, height: 6, borderRadius: 3, background: "var(--nx-border-subtle)" }}>
                  <div style={{ width: `${val}%`, height: "100%", borderRadius: 3, background: i === 3 ? "var(--nx-accent)" : "var(--nx-accent-light, var(--nx-accent))", opacity: i === 3 ? 1 : 0.5 }} />
                </div>
                <span className="nx-tabular" style={{ fontSize: 10, color: "var(--nx-text-faint)", width: 24 }}>{val}%</span>
              </div>
            ))}
          </div>
          <div style={{ background: "var(--nx-surface)", borderRadius: "var(--radius)", padding: "var(--space-3)" }}>
            <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--nx-text-muted)", marginBottom: "var(--space-1)" }}>Safety Score</div>
            <div className="nx-tabular" style={{ fontSize: "var(--text-xl)", fontWeight: 800, color: "var(--nx-accent)" }}>94.2%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SafetyVisual() {
  return (
    <div style={{ background: "var(--nx-surface-2)", borderRadius: "var(--nx-radius-xl)", padding: "var(--space-6)", height: "100%", minHeight: 280, display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
      <div style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--nx-text)" }}>ADMET Profile</div>
      {["Absorption", "Distribution", "Metabolism", "Excretion", "Toxicity"].map((label, i) => (
        <div key={label} style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          <span style={{ fontSize: "var(--text-xs)", color: "var(--nx-text-muted)", width: 80, flexShrink: 0 }}>{label}</span>
          <div style={{ flex: 1, height: 8, borderRadius: 4, background: "var(--nx-surface)" }}>
            <div style={{ height: "100%", borderRadius: 4, background: i === 4 ? "#ef4444" : "var(--nx-accent)", width: `${85 - i * 10}%`, transition: "width 1s ease" }} />
          </div>
          <span className="nx-tabular" style={{ fontSize: "var(--text-xs)", color: "var(--nx-text-muted)", width: 36, textAlign: "right" }}>{85 - i * 10}%</span>
        </div>
      ))}
    </div>
  );
}

/* ============ BENTO ICONS ============ */
function BentoIcon({ type }: { type: string }) {
  const s = { width: 28, height: 28, color: "var(--nx-accent)" };
  switch (type) {
    case "literature":
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
    case "docking":
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 12l2 2 4-4"/></svg>;
    case "regulatory":
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
    case "report":
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;
    default:
      return null;
  }
}

/* ============ CHECK ICON ============ */
function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--nx-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
  );
}

/* ============ ARROW ICON ============ */
function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  );
}

/* ============ MAIN COMPONENT ============ */
export default function Home() {
  const { loading, isAuthenticated } = useAuth();
  const scrollRef = useScrollAnimation();
  const navScrolled = useScrollShadow();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div
      ref={scrollRef}
      style={{
        minHeight: "100vh",
        background: "var(--nx-bg)",
        color: "var(--nx-text)",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Skip to content — first focusable element */}
      <a href="#main-content" className="skip-link">Skip to content</a>

      {/* Top Banner */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 60,
        background: "var(--nx-accent)", color: "var(--nx-text-inverse)",
        padding: "var(--space-1) 0", textAlign: "center",
        fontSize: "var(--text-xs)", fontWeight: 500,
      }}>
        พัฒนาโดย ผศ.ดร.ยุทธนา พิมพ์ทองงาม
      </div>

      {/* ===== NAVIGATION (Glassmorphism Sticky Header) ===== */}
      <header
        className={navScrolled ? "nx-nav-scrolled" : ""}
        style={{
          position: "fixed", top: 24, left: 0, right: 0, zIndex: 50,
          backdropFilter: "blur(16px) saturate(180%)",
          WebkitBackdropFilter: "blur(16px) saturate(180%)",
          background: "oklch(from var(--nx-bg) l c h / 0.8)",
          borderBottom: "1px solid var(--nx-border-subtle)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <nav className="container" style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 64,
        }} aria-label="Main navigation">
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
            <NutraForgeLogo style={{ width: 36, height: 36 }} />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-base)" }}>
              NutraForge AI
            </span>
          </div>

          {/* Desktop nav */}
          <div className="nx-desktop-nav">
            <a href="#features" className="nx-btn-ghost">Platform</a>
            <a href="#capabilities" className="nx-btn-ghost">Research</a>
            <a href="#testimonials" className="nx-btn-ghost">Pricing</a>
            <a href="#footer" className="nx-btn-ghost">Resources</a>
            <ThemeToggle />
            {loading ? (
              <div style={{ width: 110, height: 44, borderRadius: "var(--radius-pill)", background: "var(--nx-surface-2)" }} />
            ) : isAuthenticated ? (
              <Link href="/dashboard"><span className="nx-btn-primary">Dashboard</span></Link>
            ) : (
              <a href={getLoginUrl()} className="nx-btn-primary">Get Started</a>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="nx-hamburger"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            )}
          </button>
        </nav>

        {/* Mobile slide-down menu */}
        <div className={`nx-mobile-menu ${menuOpen ? "nx-menu-open" : ""}`}>
          <a href="#features" className="nx-btn-ghost" onClick={closeMenu}>Platform</a>
          <a href="#capabilities" className="nx-btn-ghost" onClick={closeMenu}>Research</a>
          <a href="#testimonials" className="nx-btn-ghost" onClick={closeMenu}>Pricing</a>
          <a href="#footer" className="nx-btn-ghost" onClick={closeMenu}>Resources</a>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", paddingTop: "var(--space-2)", borderTop: "1px solid var(--nx-border-subtle)" }}>
            <ThemeToggle />
            {isAuthenticated ? (
              <Link href="/dashboard"><span className="nx-btn-primary" style={{ flex: 1, justifyContent: "center" }}>Dashboard</span></Link>
            ) : (
              <a href={getLoginUrl()} className="nx-btn-primary" style={{ flex: 1, justifyContent: "center" }}>Get Started</a>
            )}
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* ===== SECTION 1: HERO (Asymmetric 2-column) ===== */}
        <section style={{
          paddingTop: "clamp(var(--space-24), 15vw, 200px)",
          paddingBottom: "clamp(var(--space-12), 8vw, var(--space-24))",
        }} aria-labelledby="hero-heading">
          <div className="container">
            <div style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: "clamp(var(--space-8), 4vw, var(--space-16))",
              alignItems: "center",
            }} className="nx-hero-grid">
              {/* Text side — left-aligned, never centered */}
              <div className="nx-fade-up">
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
                  padding: "var(--space-1) var(--space-4)",
                  borderRadius: "var(--radius-pill)", background: "var(--nx-surface-2)",
                  fontSize: "var(--text-xs)", fontWeight: 500, color: "var(--nx-accent)",
                  marginBottom: "var(--space-6)",
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
                  AI-Powered R&D Platform
                </div>

                <h1 id="hero-heading" style={{
                  fontFamily: "var(--font-display)", fontSize: "var(--text-hero)",
                  fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.02em",
                  marginBottom: "var(--space-6)", color: "var(--nx-text)",
                }}>
                  Accelerate<br />Supplement<br />
                  <span style={{ color: "var(--nx-accent)" }}>Discovery.</span>
                </h1>

                <p className="nx-prose" style={{
                  fontSize: "var(--text-base)", color: "var(--nx-text-muted)",
                  marginBottom: "var(--space-8)", lineHeight: 1.7,
                }}>
                  NutraForge AI integrates compound screening, safety prediction, and regulatory analysis into one intelligent research workspace — from molecular insight to market-ready formulation.
                </p>

                <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
                  {isAuthenticated ? (
                    <Link href="/projects/new"><span className="nx-btn-primary">Start Free Trial <ArrowIcon /></span></Link>
                  ) : (
                    <a href={getLoginUrl()} className="nx-btn-primary">Start Free Trial <ArrowIcon /></a>
                  )}
                  <a href="#features" className="nx-btn-secondary">See Platform Demo</a>
                </div>
              </div>

              {/* Visual side — Dashboard mockup */}
              <div className="nx-fade-up" style={{ transitionDelay: "0.15s" }}>
                <DashboardMockup />
              </div>
            </div>
          </div>
        </section>

        {/* ===== SECTION 2: TRUSTED BY / METRICS STRIP ===== */}
        <section style={{
          borderTop: "1px solid var(--nx-border)",
          borderBottom: "1px solid var(--nx-border)",
          padding: "clamp(var(--space-8), 4vw, var(--space-12)) 0",
        }} aria-label="Key metrics">
          <div className="container">
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-6)",
            }} className="nx-stats-grid nx-fade-up">
              {stats.map((stat) => (
                <div key={stat.label} style={{ textAlign: "center" }}>
                  <div className="nx-tabular" style={{
                    fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)",
                    fontWeight: 800, color: "var(--nx-accent)", lineHeight: 1.1,
                    marginBottom: "var(--space-1)",
                  }}>
                    {stat.value} <span style={{ fontSize: "var(--text-base)", fontWeight: 600, fontFamily: "var(--font-body)" }}>{stat.sublabel}</span>
                  </div>
                  <div style={{ fontSize: "var(--text-sm)", color: "var(--nx-text-muted)", fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SECTION 3: CORE CAPABILITIES — FEATURE SHOWCASE (Alternating 2-column) ===== */}
        <section id="features" style={{
          padding: "clamp(var(--space-12), 6vw, var(--space-24)) 0",
        }} aria-labelledby="features-heading">
          <div className="container">
            <div className="nx-fade-up" style={{ marginBottom: "clamp(var(--space-8), 4vw, var(--space-12))" }}>
              <h2 id="features-heading" style={{
                fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)",
                fontWeight: 700, marginBottom: "var(--space-4)",
              }}>
                Core Capabilities
              </h2>
              <p className="nx-prose" style={{ fontSize: "var(--text-base)", color: "var(--nx-text-muted)" }}>
                End-to-end AI-powered tools for every stage of nutraceutical research and development.
              </p>
            </div>

            {featuresDetail.map((feature, index) => (
              <div
                key={feature.title}
                className="nx-fade-up nx-feature-row"
                style={{
                  display: "grid", gridTemplateColumns: "1fr 1fr",
                  gap: "clamp(var(--space-8), 4vw, var(--space-16))",
                  alignItems: "center",
                  marginBottom: index < featuresDetail.length - 1 ? "clamp(var(--space-12), 6vw, var(--space-20))" : 0,
                  transitionDelay: `${index * 0.1}s`,
                }}
              >
                {/* Text — CSS order reversal on even rows */}
                <div style={{ order: index % 2 === 0 ? 0 : 1 }} className={index % 2 !== 0 ? "nx-feature-text-swap" : ""}>
                  <h3 style={{
                    fontFamily: "var(--font-display)", fontSize: "var(--text-xl)",
                    fontWeight: 700, marginBottom: "var(--space-4)", color: "var(--nx-text)",
                  }}>
                    {feature.title}
                  </h3>
                  <p className="nx-prose" style={{
                    fontSize: "var(--text-base)", color: "var(--nx-text-muted)",
                    lineHeight: 1.7, marginBottom: "var(--space-5)",
                  }}>
                    {feature.description}
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                    {feature.bullets.map((bullet) => (
                      <li key={bullet} style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", fontSize: "var(--text-sm)", color: "var(--nx-text)" }}>
                        <CheckIcon />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Visual */}
                <div style={{ order: index % 2 === 0 ? 1 : 0 }} className={index % 2 !== 0 ? "nx-feature-visual-swap" : ""}>
                  {feature.visual === "screening" && <DashboardMockup />}
                  {feature.visual === "safety" && <SafetyVisual />}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== SECTION 4: PLATFORM MODULES — BENTO GRID ===== */}
        <section id="capabilities" style={{
          padding: "clamp(var(--space-12), 6vw, var(--space-24)) 0",
          background: "var(--nx-surface-2)",
        }} aria-labelledby="capabilities-heading">
          <div className="container">
            <div className="nx-fade-up" style={{ marginBottom: "clamp(var(--space-8), 4vw, var(--space-12))" }}>
              <h2 id="capabilities-heading" style={{
                fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)",
                fontWeight: 700, marginBottom: "var(--space-4)",
              }}>
                Platform Modules
              </h2>
              <p className="nx-prose" style={{ fontSize: "var(--text-base)", color: "var(--nx-text-muted)" }}>
                A complete toolkit for computational supplement research — from discovery to publication.
              </p>
            </div>

            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-4)",
            }} className="nx-bento-grid">
              {bentoItems.map((item, i) => (
                <article
                  key={item.title}
                  className="nx-fade-up"
                  style={{
                    gridColumn: `span ${item.span}`,
                    background: "var(--nx-surface)",
                    borderRadius: "var(--nx-radius-xl)",
                    padding: "clamp(var(--space-6), 3vw, var(--space-8))",
                    border: "1px solid var(--nx-border-subtle)",
                    cursor: "default",
                    transition: "box-shadow 0.3s ease, transform 0.3s ease",
                    transitionDelay: `${i * 0.1}s`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ marginBottom: "var(--space-4)" }}>
                    <BentoIcon type={item.icon} />
                  </div>
                  <h3 style={{
                    fontFamily: "var(--font-display)", fontSize: "var(--text-xl)",
                    fontWeight: 700, marginBottom: "var(--space-2)", color: "var(--nx-text)",
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    fontSize: "var(--text-sm)", color: "var(--nx-text-muted)",
                    lineHeight: 1.6, maxWidth: "55ch",
                  }}>
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SECTION 5: TESTIMONIALS (3-column equal grid) ===== */}
        <section id="testimonials" style={{
          padding: "clamp(var(--space-12), 6vw, var(--space-24)) 0",
        }} aria-labelledby="testimonials-heading">
          <div className="container">
            <div className="nx-fade-up" style={{ marginBottom: "clamp(var(--space-8), 4vw, var(--space-12))" }}>
              <h2 id="testimonials-heading" style={{
                fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)",
                fontWeight: 700, marginBottom: "var(--space-4)",
              }}>
                Trusted by Researchers
              </h2>
            </div>

            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-4)",
            }} className="nx-testimonial-grid">
              {testimonials.map((t, i) => (
                <article
                  key={t.name}
                  className="nx-fade-up"
                  style={{
                    background: "var(--nx-surface)",
                    borderRadius: "var(--nx-radius-xl)",
                    padding: "clamp(var(--space-6), 3vw, var(--space-8))",
                    border: "1px solid var(--nx-border-subtle)",
                    display: "flex", flexDirection: "column", gap: "var(--space-4)",
                    transitionDelay: `${i * 0.1}s`,
                  }}
                >
                  {/* Stars */}
                  <div style={{ display: "flex", gap: 2 }} aria-label={`${t.stars} out of 5 stars`}>
                    {Array.from({ length: t.stars }).map((_, si) => (
                      <svg key={si} width="16" height="16" viewBox="0 0 24 24" fill="var(--nx-accent)" stroke="none" aria-hidden="true">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                      </svg>
                    ))}
                  </div>
                  {/* Quote */}
                  <blockquote style={{
                    fontSize: "var(--text-base)", color: "var(--nx-text)",
                    fontStyle: "italic", lineHeight: 1.7, flex: 1, margin: 0,
                  }}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  {/* Author */}
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: "50%",
                      background: "var(--nx-accent)", color: "var(--nx-text-inverse)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "var(--text-sm)", fontWeight: 700, flexShrink: 0,
                    }} aria-hidden="true">
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--nx-text)" }}>{t.name}</div>
                      <div style={{ fontSize: "var(--text-xs)", color: "var(--nx-text-muted)" }}>{t.role}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SECTION 6: CTA (Full-width inverted dark card) ===== */}
        <section style={{
          padding: "0 var(--space-4)",
          marginBottom: "clamp(var(--space-12), 6vw, var(--space-24))",
        }} aria-labelledby="cta-heading">
          <div className="container">
            <div
              className="nx-fade-up"
              style={{
                background: "var(--nx-text)", color: "var(--nx-text-inverse)",
                borderRadius: "var(--nx-radius-2xl)",
                padding: "clamp(var(--space-12), 6vw, var(--space-20)) clamp(var(--space-8), 4vw, var(--space-16))",
                textAlign: "center",
              }}
            >
              <h2 id="cta-heading" style={{
                fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)",
                fontWeight: 700, marginBottom: "var(--space-4)", color: "var(--nx-text-inverse)",
              }}>
                Ready to Accelerate Your Research?
              </h2>
              <p style={{
                fontSize: "var(--text-base)", opacity: 0.7,
                marginBottom: "var(--space-8)", maxWidth: "55ch",
                marginLeft: "auto", marginRight: "auto", lineHeight: 1.7,
              }}>
                Join leading research teams who've transformed their supplement development pipeline. Start your 14-day free trial — no credit card required.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-4)", flexWrap: "wrap" }}>
                {isAuthenticated ? (
                  <Link href="/projects/new">
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
                      padding: "var(--space-3) var(--space-6)", minHeight: 44,
                      background: "var(--nx-text-inverse)", color: "var(--nx-text)",
                      borderRadius: "var(--radius-pill)", fontFamily: "var(--font-body)",
                      fontSize: "var(--text-sm)", fontWeight: 600, cursor: "pointer",
                      textDecoration: "none",
                    }}>
                      Start Free Trial <ArrowIcon />
                    </span>
                  </Link>
                ) : (
                  <a href={getLoginUrl()} style={{
                    display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
                    padding: "var(--space-3) var(--space-6)", minHeight: 44,
                    background: "var(--nx-text-inverse)", color: "var(--nx-text)",
                    borderRadius: "var(--radius-pill)", fontFamily: "var(--font-body)",
                    fontSize: "var(--text-sm)", fontWeight: 600, cursor: "pointer",
                    textDecoration: "none",
                  }}>
                    Start Free Trial <ArrowIcon />
                  </a>
                )}
                <a href="#features" style={{
                  display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
                  padding: "var(--space-3) var(--space-6)", minHeight: 44,
                  background: "transparent", color: "var(--nx-text-inverse)",
                  borderRadius: "var(--radius-pill)", fontFamily: "var(--font-body)",
                  fontSize: "var(--text-sm)", fontWeight: 600, cursor: "pointer",
                  textDecoration: "none", border: "none",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  Schedule a Demo
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== SECTION 7: FOOTER (4-column grid: brand 2fr + 3 nav 1fr) ===== */}
      <footer id="footer" style={{
        borderTop: "1px solid var(--nx-border)",
        padding: "clamp(var(--space-12), 6vw, var(--space-20)) 0 var(--space-8)",
        background: "var(--nx-bg)",
      }}>
        <div className="container">
          <div style={{
            display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "clamp(var(--space-6), 3vw, var(--space-12))",
            marginBottom: "clamp(var(--space-8), 4vw, var(--space-12))",
          }} className="nx-footer-grid">
            {/* Brand column */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-4)" }}>
                <NutraForgeLogo style={{ width: 32, height: 32 }} />
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-base)" }}>
                  NutraForge AI
                </span>
              </div>
              <p style={{
                fontSize: "var(--text-sm)", color: "var(--nx-text-muted)",
                lineHeight: 1.7, maxWidth: "35ch",
              }}>
                Intelligent supplement research, from discovery to market.
              </p>
            </div>

            {/* Link columns */}
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h4 style={{
                  fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--nx-text)",
                  marginBottom: "var(--space-4)", fontFamily: "var(--font-body)",
                }}>
                  {group.title}
                </h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                  {group.links.map((link) => (
                    <li key={link}>
                      <span
                        style={{
                          fontSize: "var(--text-sm)", color: "var(--nx-text-muted)",
                          cursor: "pointer", transition: "color 0.2s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--nx-accent)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--nx-text-muted)")}
                      >
                        {link}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div style={{
            borderTop: "1px solid var(--nx-border)",
            paddingTop: "var(--space-6)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: "var(--space-4)",
          }}>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--nx-text-faint)" }}>
              &copy; 2026 NutraForge AI. All rights reserved.
            </p>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--nx-text-faint)" }}>
              พัฒนาโดย ผศ.ดร.ยุทธนา พิมพ์ทองงาม
            </p>
          </div>
        </div>
      </footer>

      {/* ===== RESPONSIVE STYLES ===== */}
      <style>{`
        @media (max-width: 768px) {
          .nx-hero-grid { grid-template-columns: 1fr !important; }
          .nx-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .nx-feature-row { grid-template-columns: 1fr !important; }
          .nx-feature-row > div { order: 0 !important; }
          .nx-bento-grid { grid-template-columns: 1fr !important; }
          .nx-bento-grid > div, .nx-bento-grid > article { grid-column: span 1 !important; }
          .nx-testimonial-grid { grid-template-columns: 1fr !important; }
          .nx-footer-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .nx-testimonial-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .nx-bento-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .nx-footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  );
}
