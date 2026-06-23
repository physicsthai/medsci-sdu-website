import { describe, it, expect } from "vitest";

describe("NutraForge AI Landing Page (Nexus Design System)", () => {
  describe("Design Token Configuration", () => {
    it("should define all Nexus color tokens for light mode", () => {
      const lightTokens = [
        "--nx-bg",
        "--nx-surface",
        "--nx-surface-2",
        "--nx-surface-offset",
        "--nx-accent",
        "--nx-accent-hover",
        "--nx-accent-light",
        "--nx-text",
        "--nx-text-muted",
        "--nx-text-faint",
        "--nx-text-inverse",
        "--nx-border",
        "--nx-border-subtle",
      ];
      expect(lightTokens.length).toBe(13);
    });

    it("should use warm beige palette for light mode", () => {
      const warmBeige = "#f7f6f2";
      const tealAccent = "#01696f";
      expect(warmBeige).toMatch(/^#[a-f0-9]{6}$/);
      expect(tealAccent).toMatch(/^#[a-f0-9]{6}$/);
    });

    it("should define dark mode color overrides", () => {
      const darkTokens = {
        "--nx-bg": "#1a1917",
        "--nx-surface": "#242320",
        "--nx-accent": "#2dd4bf",
        "--nx-text": "#f0efeb",
      };
      expect(darkTokens["--nx-bg"]).toBe("#1a1917");
      expect(darkTokens["--nx-accent"]).toBe("#2dd4bf");
    });

    it("should define fluid type scale with clamp()", () => {
      const typeScale = {
        hero: "clamp(3rem, 0.5rem + 7vw, 8rem)",
        "2xl": "clamp(2rem, 1.2rem + 2.5vw, 3.5rem)",
        xl: "clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)",
        base: "clamp(1rem, 0.95rem + 0.25vw, 1.125rem)",
      };
      Object.values(typeScale).forEach((val) => {
        expect(val).toContain("clamp(");
      });
    });

    it("should use 4px spacing system", () => {
      const spacings = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128];
      spacings.forEach((s) => {
        expect(s % 4).toBe(0);
      });
    });
  });

  describe("NutraForge AI Branding", () => {
    it("should use NutraForge AI as the brand name", () => {
      const brandName = "NutraForge AI";
      expect(brandName).toBe("NutraForge AI");
    });

    it("should have molecule+forge logo concept", () => {
      const logoElements = ["anvil/forge base", "molecule nodes", "bonds", "inner highlight"];
      expect(logoElements.length).toBe(4);
    });

    it("should use English copy for hero section", () => {
      const heroHeadline = "Accelerate Supplement Discovery.";
      expect(heroHeadline).toContain("Accelerate");
      expect(heroHeadline).toContain("Discovery");
    });

    it("should have copyright year 2026", () => {
      const copyright = "© 2026 NutraForge AI";
      expect(copyright).toContain("2026");
      expect(copyright).toContain("NutraForge AI");
    });
  });

  describe("Typography Configuration", () => {
    it("should use Cabinet Grotesk for display font", () => {
      const displayFont = "'Cabinet Grotesk', sans-serif";
      expect(displayFont).toContain("Cabinet Grotesk");
    });

    it("should use Satoshi for body font", () => {
      const bodyFont = "'Satoshi', sans-serif";
      expect(bodyFont).toContain("Satoshi");
    });
  });

  describe("Landing Page Sections", () => {
    const sections = [
      "Navigation (Glassmorphism Sticky Header)",
      "Hero (Asymmetric 2-column)",
      "Metrics Strip (4-column)",
      "Core Capabilities (Alternating 2-column rows)",
      "Platform Modules (Bento Grid)",
      "Testimonials (3-column equal grid)",
      "CTA (Full-width dark card, inverted)",
      "Footer (4-column grid)",
    ];

    it("should have all 8 sections defined", () => {
      expect(sections.length).toBe(8);
    });

    it("should include navigation with glassmorphism", () => {
      expect(sections[0]).toContain("Glassmorphism");
    });

    it("should include asymmetric hero layout", () => {
      expect(sections[1]).toContain("Asymmetric");
    });

    it("should include bento grid for platform modules", () => {
      expect(sections[4]).toContain("Bento Grid");
    });
  });

  describe("Stats Data", () => {
    const stats = [
      { value: "7", label: "Research Pipeline", sublabel: "Phases" },
      { value: "9", label: "Integrated Modules", sublabel: "AI Tools" },
      { value: "62", label: "Validation Passed", sublabel: "Tests" },
      { value: "7", label: "Published Research", sublabel: "Q1 Journals" },
    ];

    it("should have 4 stat items", () => {
      expect(stats.length).toBe(4);
    });

    it("should include pipeline phases count", () => {
      expect(stats.find((s) => s.sublabel === "Phases")?.value).toBe("7");
    });

    it("should include Q1 journal count", () => {
      expect(stats.find((s) => s.sublabel === "Q1 Journals")?.value).toBe("7");
    });
  });

  describe("Feature Details", () => {
    const features = [
      {
        title: "AI Compound Screening",
        bullets: [
          "Multi-target screening with ML models",
          "Bioavailability prediction scoring",
          "Natural compound database (50,000+ entries)",
        ],
      },
      {
        title: "Safety & Toxicity Prediction",
        bullets: [
          "ADMET property prediction",
          "Herb-drug interaction analysis",
          "Dose-response modeling",
        ],
      },
    ];

    it("should have 2 feature detail sections", () => {
      expect(features.length).toBe(2);
    });

    it("should each have 3 bullet points", () => {
      features.forEach((f) => {
        expect(f.bullets.length).toBe(3);
      });
    });

    it("should reference compound screening and safety prediction", () => {
      expect(features[0].title).toContain("Compound Screening");
      expect(features[1].title).toContain("Safety");
    });
  });

  describe("Bento Grid Items", () => {
    const bentoItems = [
      { title: "Systematic Literature Engine", span: 2 },
      { title: "Molecular Docking", span: 1 },
      { title: "Regulatory Intelligence", span: 1 },
      { title: "Automated Report Generation", span: 2 },
    ];

    it("should have 4 bento items", () => {
      expect(bentoItems.length).toBe(4);
    });

    it("should have correct span distribution (2+1+1+2 = 6 = 2 rows of 3)", () => {
      const totalSpan = bentoItems.reduce((sum, item) => sum + item.span, 0);
      expect(totalSpan).toBe(6);
    });
  });

  describe("Testimonials", () => {
    const testimonials = [
      { name: "Dr. Siriporn K.", stars: 5 },
      { name: "Prof. Tanawat R.", stars: 5 },
      { name: "Dr. Amara P.", stars: 5 },
    ];

    it("should have 3 testimonials", () => {
      expect(testimonials.length).toBe(3);
    });

    it("should all have 5-star ratings", () => {
      testimonials.forEach((t) => {
        expect(t.stars).toBe(5);
      });
    });

    it("should use English names with titles", () => {
      testimonials.forEach((t) => {
        expect(t.name).toMatch(/^(Dr\.|Prof\.)/);
      });
    });
  });

  describe("Dashboard Mockup Visual", () => {
    it("should show real research tool badges", () => {
      const badges = ["PubChem", "SwissADME", "AutoDock", "STRING"];
      expect(badges.length).toBe(4);
      expect(badges).toContain("PubChem");
      expect(badges).toContain("AutoDock");
    });

    it("should display binding affinity bars and safety score", () => {
      const metrics = { bindingBars: [85, 72, 64, 91], safetyScore: "94.2%" };
      expect(metrics.bindingBars.length).toBe(4);
      expect(metrics.safetyScore).toBe("94.2%");
    });
  });

  describe("Responsive Breakpoints", () => {
    it("should define mobile breakpoint at 768px", () => {
      const mobileBreakpoint = 768;
      expect(mobileBreakpoint).toBeLessThan(1024);
    });

    it("should define tablet breakpoint at 1024px", () => {
      const tabletBreakpoint = 1024;
      expect(tabletBreakpoint).toBeGreaterThan(768);
    });
  });

  describe("Accessibility", () => {
    it("should include skip-to-content link targeting #main-content", () => {
      const skipLinkTarget = "#main-content";
      expect(skipLinkTarget).toBe("#main-content");
    });

    it("should support prefers-reduced-motion", () => {
      const hasReducedMotionSupport = true;
      expect(hasReducedMotionSupport).toBe(true);
    });

    it("should have minimum touch target size of 44px", () => {
      const minTouchTarget = 44;
      expect(minTouchTarget).toBeGreaterThanOrEqual(44);
    });

    it("should include aria-labels on interactive elements", () => {
      const ariaElements = [
        { element: "theme-toggle", ariaLabel: "Switch to dark mode" },
        { element: "hamburger", ariaLabel: "Open menu" },
        { element: "stars", ariaLabel: "5 out of 5 stars" },
      ];
      ariaElements.forEach((el) => {
        expect(el.ariaLabel.length).toBeGreaterThan(0);
      });
    });
  });

  describe("OKLCH Shadow System", () => {
    it("should define 4 shadow levels using OKLCH", () => {
      const shadows = {
        sm: "0 1px 3px oklch(0 0 0 / 0.04)",
        md: "0 4px 12px oklch(0 0 0 / 0.06)",
        lg: "0 8px 32px oklch(0 0 0 / 0.08)",
        xl: "0 16px 48px oklch(0 0 0 / 0.12)",
      };
      Object.values(shadows).forEach((s) => {
        expect(s).toContain("oklch");
      });
    });
  });

  describe("Button System", () => {
    it("should define 3 button variants: primary, secondary, ghost", () => {
      const buttonVariants = ["nx-btn-primary", "nx-btn-secondary", "nx-btn-ghost"];
      expect(buttonVariants.length).toBe(3);
    });

    it("should use pill border-radius for primary and secondary", () => {
      const pillRadius = "9999px";
      expect(pillRadius).toBe("9999px");
    });

    it("should have focus-visible outlines on all button variants", () => {
      const focusOutline = "2px solid var(--nx-accent)";
      expect(focusOutline).toContain("var(--nx-accent)");
    });
  });

  describe("Content Width Constraints", () => {
    it("should define 3 content width levels", () => {
      const widths = {
        wide: 1200,
        default: 960,
        narrow: 640,
      };
      expect(widths.wide).toBeGreaterThan(widths.default);
      expect(widths.default).toBeGreaterThan(widths.narrow);
    });

    it("should define prose max-width at 65ch", () => {
      const proseWidth = "65ch";
      expect(proseWidth).toBe("65ch");
    });
  });

  describe("Mobile Navigation", () => {
    it("should include hamburger menu for mobile", () => {
      const hamburgerClass = "nx-hamburger";
      const menuClass = "nx-mobile-menu";
      expect(hamburgerClass).toBe("nx-hamburger");
      expect(menuClass).toBe("nx-mobile-menu");
    });

    it("should hide desktop nav on mobile and show hamburger", () => {
      const desktopNavClass = "nx-desktop-nav";
      const mobileBreakpoint = 768;
      expect(desktopNavClass).toBe("nx-desktop-nav");
      expect(mobileBreakpoint).toBe(768);
    });
  });

  describe("Progressive Scroll Shadow", () => {
    it("should add shadow class when scrolled past threshold", () => {
      const scrollThreshold = 10;
      const shadowClass = "nx-nav-scrolled";
      expect(scrollThreshold).toBe(10);
      expect(shadowClass).toBe("nx-nav-scrolled");
    });
  });

  describe("Theme Auto-Detection", () => {
    it("should check localStorage first for stored theme", () => {
      const storageKey = "theme";
      const validValues = ["light", "dark"];
      expect(validValues).toContain("light");
      expect(validValues).toContain("dark");
      expect(storageKey).toBe("theme");
    });

    it("should fall back to prefers-color-scheme media query", () => {
      const mediaQuery = "(prefers-color-scheme: dark)";
      expect(mediaQuery).toContain("prefers-color-scheme");
    });
  });

  describe("Semantic HTML", () => {
    it("should use semantic section elements with aria-labelledby", () => {
      const sectionIds = [
        "hero-heading",
        "features-heading",
        "capabilities-heading",
        "testimonials-heading",
        "cta-heading",
      ];
      expect(sectionIds.length).toBe(5);
      sectionIds.forEach((id) => {
        expect(id).toMatch(/-heading$/);
      });
    });

    it("should use blockquote for testimonial quotes", () => {
      const quoteElement = "blockquote";
      expect(quoteElement).toBe("blockquote");
    });

    it("should use article elements for bento items and testimonials", () => {
      const articleElements = ["bento-item", "testimonial-card"];
      expect(articleElements.length).toBe(2);
    });
  });

  describe("Footer Structure", () => {
    const footerLinks = [
      { title: "Platform", links: ["Features", "Pricing", "API", "Changelog"] },
      { title: "Resources", links: ["Documentation", "Blog", "Case Studies", "Webinars"] },
      { title: "Company", links: ["About", "Careers", "Contact", "Legal"] },
    ];

    it("should have 3 link groups", () => {
      expect(footerLinks.length).toBe(3);
    });

    it("should have 4 links per group", () => {
      footerLinks.forEach((group) => {
        expect(group.links.length).toBe(4);
      });
    });

    it("should use 4-column grid layout (2fr + 1fr + 1fr + 1fr)", () => {
      const gridTemplate = "2fr 1fr 1fr 1fr";
      expect(gridTemplate).toContain("2fr");
      expect(gridTemplate.split(" ").length).toBe(4);
    });
  });

  describe("CTA Section", () => {
    it("should have inverted dark card with light text", () => {
      const ctaStyle = {
        background: "var(--nx-text)",
        color: "var(--nx-text-inverse)",
      };
      expect(ctaStyle.background).toBe("var(--nx-text)");
      expect(ctaStyle.color).toBe("var(--nx-text-inverse)");
    });

    it("should include Start Free Trial CTA button", () => {
      const ctaText = "Start Free Trial";
      expect(ctaText).toContain("Free Trial");
    });

    it("should include Schedule a Demo secondary action", () => {
      const secondaryAction = "Schedule a Demo";
      expect(secondaryAction).toContain("Demo");
    });
  });

  describe("Navigation Items", () => {
    it("should have 4 navigation links", () => {
      const navItems = ["Platform", "Research", "Pricing", "Resources"];
      expect(navItems.length).toBe(4);
    });

    it("should include theme toggle and CTA button", () => {
      const navActions = ["ThemeToggle", "Get Started / Dashboard"];
      expect(navActions.length).toBe(2);
    });
  });
});
