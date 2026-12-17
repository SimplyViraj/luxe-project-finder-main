import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import wordmark from "@/assets/logo-white-with-companyname.png";
import logoMark from "@/assets/logo-white-withoutname.png";
import { address, phone } from "@/lib/studio-data";

const navigation = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Design Styles", "/design-styles"],
  ["Projects", "/projects"],
  ["Reviews", "/reviews"],
  ["Contact", "/contact"],
] as const;

const explore = [
  ["Projects", "/projects"],
  ["Reviews", "/reviews"],
  ["About Us", "/about"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const floatNavRef = useRef<HTMLElement>(null);
  const floatHomeRef = useRef<HTMLAnchorElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    timelineRef.current?.kill();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    const floatNav = floatNavRef.current;
    const floatHome = floatHomeRef.current;
    if (!overlay || !panel || !toggle || !floatNav) return;
    const expandedGap = window.matchMedia("(max-width: 767px)").matches ? 15 : 22;

    const navLinks = panel.querySelectorAll<HTMLElement>(".menu-nav a");
    const navLines = panel.querySelectorAll<HTMLElement>(".menu-link-line");
    const secondaryItems = panel.querySelectorAll<HTMLElement>(".menu-label, .menu-info, .menu-cta");
    const toggleLines = toggle.querySelectorAll<HTMLElement>("span");

    if (reducedMotion) {
      gsap.set([overlay, panel, ...navLinks, ...navLines, ...secondaryItems], {
        clearProps: "all",
        opacity: open ? 1 : 0,
      });
      gsap.set(floatNav, { clearProps: "gap" });
      gsap.set(
        floatHome,
        open
          ? { width: 0, paddingLeft: 0, paddingRight: 0, opacity: 0, y: 8 }
          : { clearProps: "all" },
      );
      gsap.set(toggleLines, { clearProps: "all" });
      return;
    }

    const timeline = gsap.timeline({
      defaults: { ease },
      onComplete: () => {
        timelineRef.current = null;
      },
    });
    timelineRef.current = timeline;

    if (open) {
      gsap.set(panel, { transformOrigin: "50% 100%" });
      timeline
        .set([panel, navLinks, secondaryItems], { force3D: true })
        .fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.48 }, 0)
        .fromTo(
          panel,
          { opacity: 0, y: 64, scaleX: 0.94, scaleY: 0.08 },
          { opacity: 1, y: 0, scaleX: 1, scaleY: 1, duration: 0.72, ease: "cubic-bezier(0.16, 1, 0.3, 1)" },
          0.02,
        )
        .fromTo(
          navLines,
          { yPercent: 115 },
          { yPercent: 0, duration: 0.56, stagger: 0.055, ease: "cubic-bezier(0.16, 1, 0.3, 1)" },
          0.24,
        )
        .fromTo(
          secondaryItems,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.46, stagger: 0.07 },
          0.42,
        )
        .to(floatNav, { gap: 10, duration: 0.38, ease }, 0)
        .to(
          floatHome,
          { width: 0, paddingLeft: 0, paddingRight: 0, opacity: 0, y: 8, duration: 0.38, ease },
          0,
        );

      gsap.to(toggleLines[0], {
        y: 3.25,
        rotation: 45,
        width: 15,
        duration: 0.38,
        ease,
      });
      gsap.to(toggleLines[1], {
        y: -3.25,
        width: 15,
        rotation: -45,
        duration: 0.38,
        ease,
      });
    } else {
      timeline
        .to(navLines, { yPercent: 115, duration: 0.24, stagger: 0.025, ease }, 0)
        .to(secondaryItems, { opacity: 0, y: 8, duration: 0.22, stagger: 0.04 }, 0)
        .to(panel, { opacity: 0, y: 38, scaleX: 0.94, scaleY: 0.08, duration: 0.48, ease }, 0.16)
        .to(overlay, { opacity: 0, duration: 0.32 }, 0.12)
        .to(
          floatHome,
          {
            width: "auto",
            paddingLeft: 2,
            paddingRight: 2,
            opacity: 1,
            y: 0,
            duration: 0.38,
            ease,
            onComplete: () => gsap.set(floatHome, { clearProps: "width,paddingLeft,paddingRight" }),
          },
          0.12,
        )
        .to(
          floatNav,
          {
            gap: expandedGap,
            duration: 0.38,
            ease,
            onComplete: () => gsap.set(floatNav, { clearProps: "gap" }),
          },
          0.12,
        );

      gsap.to(toggleLines[0], { y: 0, rotation: 0, duration: 0.32, ease });
      gsap.to(toggleLines[1], { y: 0, width: 10, rotation: 0, duration: 0.32, ease });
    }

    return () => {
      timeline.kill();
      gsap.killTweensOf([overlay, panel, navLinks, navLines, secondaryItems, toggleLines, floatNav, floatHome]);
    };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <span className="header-side" aria-hidden="true" />
          <Link to="/" className="brand" aria-label="Architectique Interiors home">
            <span className="logo-symbol">
              <img src={wordmark} alt="Architectique Interiors" />
            </span>
          </Link>
          <Link to="/contact" className="header-quote">
            Get a Quote <ArrowUpRight size={13} />
          </Link>
        </div>
      </header>

      <div
        ref={overlayRef}
        className={open ? "menu-overlay show" : "menu-overlay"}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div className={open ? "menu-layer show" : "menu-layer"}>
        <div
          ref={panelRef}
          className="menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          aria-hidden={!open}
        >
          <span className="menu-label">Menu</span>
          <nav className="menu-nav" aria-label="Menu navigation">
            {navigation.map(([label, to], index) => (
              <Link
                key={to}
                to={to}
                tabIndex={open ? 0 : -1}
                activeOptions={{ exact: to === "/" }}
                activeProps={{ className: "active" }}
                style={{ transitionDelay: open ? `${90 + index * 45}ms` : "0ms" }}
              >
                <span className="menu-link-line">{label}</span>
              </Link>
            ))}
          </nav>
          <div className="menu-info">
            <div>
              <span className="menu-info-label">Explore</span>
              {explore.map(([label, to]) => (
                <Link key={to} to={to} tabIndex={open ? 0 : -1}>
                  {label}
                </Link>
              ))}
            </div>
            <div>
              <span className="menu-info-label">Contact</span>
              <a href={`tel:${phone}`} tabIndex={open ? 0 : -1}>
                {phone}
              </a>
              <p>{address}</p>
            </div>
          </div>
          <Button asChild variant="studio" className="menu-cta" tabIndex={open ? 0 : -1}>
            <Link to="/contact">
              Get a Quote <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>

      <nav ref={floatNavRef} className={open ? "float-nav open" : "float-nav"} aria-label="Primary navigation">
        <Link to="/" className="float-brand" aria-label="Architectique Interiors home">
          <img src={logoMark} alt="" />
        </Link>
        <Link
          ref={floatHomeRef}
          to="/"
          className="float-home"
          tabIndex={open ? -1 : undefined}
          activeOptions={{ exact: true }}
          activeProps={{ className: "active" }}
        >
          Home
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className={open ? "float-toggle open" : "float-toggle"}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </nav>
    </>
  );
}

export function Footer() {
  return (
    <>
      <section className="closing-cta">
        <div className="container closing-inner">
          <span className="eyebrow">THE NEXT CHAPTER IS YOURS</span>
          <h2>
            Let's create something
            <br />
            <em>beautiful, together.</em>
          </h2>
          <Button variant="editorial" asChild size="lg">
            <Link to="/contact">
              Discuss Your Project <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Link to="/" className="brand footer-brand">
              <span className="logo-symbol">
                <img src={wordmark} alt="Architectique Interiors" />
              </span>
            </Link>
            <p>
              Designing spaces.
              <br />
              Building possibilities.
            </p>
            <span className="footer-descriptor">ARCHITECTURE · INTERIORS · CONSTRUCTION</span>
          </div>
          <div>
            <h3>Explore</h3>
            {navigation.slice(1).map(([label, to]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Our Expertise</h3>
            <Link to="/services/$slug" params={{ slug: "residential-interiors" }}>
              Residential Interiors
            </Link>
            <Link to="/services/$slug" params={{ slug: "architecture" }}>
              Architecture
            </Link>
            <Link to="/services/$slug" params={{ slug: "commercial-interiors" }}>
              Commercial Interiors
            </Link>
            <Link to="/services/$slug" params={{ slug: "modular-kitchens" }}>
              Kitchens & Wardrobes
            </Link>
            <Link to="/services/$slug" params={{ slug: "construction-management" }}>
              Construction Management
            </Link>
          </div>
          <div>
            <h3>Find Us</h3>
            <p className="footer-address">
              <MapPin size={16} />
              {address}
            </p>
            <a className="footer-phone" href={`tel:${phone}`}>
              <Phone size={14} />
              {phone}
              <ArrowUpRight size={14} />
            </a>
            <p className="coverage">Serving South India, subject to project scope.</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Architectique Interiors. All rights reserved.</span>
          <div>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
