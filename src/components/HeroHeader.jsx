import { useState, useEffect, useRef } from "react";
import { navLinks, brand, hero, stats } from "../data";

// Slide data — rich background images for the 3D parallax slider
const heroSlides = [
  {
    id: 0,
    bg: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80",
    label: "RESEARCH",
    title: "Ideas Peer-Reviewed,",
    sub: "and shared worldwide.",
    accent: "#b5552f",
  },
  {
    id: 1,
    bg: "https://i.pinimg.com/webp/1200x/5d/3a/df/5d3adf8bd810d233817ee84c6cca2b4c.webp",
    label: "CONFERENCES",
    title: "Global Thought Leaders,",
    sub: "connecting every year.",
    accent: "#3a6fa8",
  },
  {
    id: 2,
    bg: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1600&q=80",
    label: "JOURNALS",
    title: "Rigorous Research,",
    sub: "published with purpose.",
    accent: "#2d7d46",
  },
  {
    id: 3,
    bg: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&q=80",
    label: "INNOVATION",
    title: "Knowledge Platforms,",
    sub: "built for tomorrow.",
    accent: "#7a3fa8",
  },
];

export default function HeroHeader() {
  const [navOpen, setNavOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const timerRef = useRef(null);

  // Scroll listener for nav glass effect
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mouse parallax tracker
  useEffect(() => {
    const onMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x, y });
    };
    const el = heroRef.current;
    el?.addEventListener("mousemove", onMove);
    return () => el?.removeEventListener("mousemove", onMove);
  }, []);

  // Auto-advance slides
  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setActiveSlide(idx);
    setTimeout(() => setAnimating(false), 900);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % heroSlides.length;
        return next;
      });
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleDotClick = (idx) => {
    clearInterval(timerRef.current);
    goTo(idx);
    timerRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
  };

  const slide = heroSlides[activeSlide];
  const parallaxX = mousePos.x * 18;
  const parallaxY = mousePos.y * 10;

  return (
    <>
      {/* ─── STICKY NAV ─── */}
      <header className={`hh-header ${navScrolled ? "scrolled" : ""}`}>
        <nav className="hh-nav">
          <a href="#top" className="hh-brand">
            <img
              src="https://media.canva.com/v2/image-resize/format:PNG/height:158/quality:100/uri:ifs%3A%2F%2FM%2Fd37440da-afb9-4f13-9e06-00404aed12ff/watermark:F/width:422?csig=AAAAAAAAAAAAAAAAAAAAACISessEegAZdfl8ETr3MZyVxu-dmjmHUIaQM5jR8z3H&exp=1782228132&osig=AAAAAAAAAAAAAAAAAAAAAISKoJuWehaZv8ezTPxSivO_yvDong7r-5chwLCjDOGf&signer=media-rpc&x-canva-quality=screen_3x"
              alt="i-DEALAB"
              className="hh-brand-logo"
            />
          </a>

          <ul className={`hh-nav-links ${navOpen ? "open" : ""}`} id="navLinks">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setNavOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="hh-nav-toggle"
            id="navToggle"
            aria-label="Toggle navigation"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((p) => !p)}
          >
            <span className={navOpen ? "open" : ""} />
          </button>
        </nav>
      </header>

      {/* ─── HERO WITH 3D BACKGROUND SLIDER ─── */}
      <section className="hh-hero" id="top" ref={heroRef}>
        {/* 3D Slide layers */}
        <div className="hh-slide-world">
          {heroSlides.map((s, i) => (
            <div
              key={s.id}
              className={`hh-slide ${i === activeSlide ? "active" : ""} ${
                i === (activeSlide - 1 + heroSlides.length) % heroSlides.length
                  ? "exiting"
                  : ""
              }`}
              style={{
                "--slide-bg": `url(${s.bg})`,
                "--px": `${parallaxX}px`,
                "--py": `${parallaxY}px`,
              }}
            />
          ))}

          {/* Dark overlay with 3D depth gradient */}
          <div className="hh-overlay" />

          {/* Floating 3D geometric shapes */}
          <div className="hh-3d-shapes">
            <div className="shape shape-1" />
            <div className="shape shape-2" />
            <div className="shape shape-3" />
            <div className="shape shape-4" />
          </div>
        </div>

        {/* Hero content */}
        <div className="hh-content wrap">
          <p className="hh-eyebrow" key={`eyebrow-${activeSlide}`}>
            <span className="hh-eyebrow-dot" style={{ background: slide.accent }} />
            {slide.label} · i-DEALAB · EST. 6 YEARS
          </p>

          <h1 className="hh-h1" key={`title-${activeSlide}`}>
            <span className="hh-h1-line1">{slide.title}</span>
            <br />
            <span
              className="hh-h1-em"
              style={{ "--slide-accent": slide.accent }}
            >
              {slide.sub}
            </span>
          </h1>

          <p className="hh-lede" key={`lede-${activeSlide}`}>
            {hero.lede}
          </p>

          <div className="hh-cta-row">
            <a className="hh-btn-primary" href={hero.primaryCta.href}
              style={{ "--slide-accent": slide.accent }}>
              {hero.primaryCta.label}
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 10h12M12 6l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="hh-btn-ghost" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>

          {/* Stats row */}
          <div className="hh-stats">
            {stats.map((s) => (
              <div className="hh-stat" key={s.tag}>
                <span className="hh-stat-tag" style={{ color: slide.accent }}>
                  {s.tag}
                </span>
                <span className="hh-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slide dots */}
        <div className="hh-dots">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              className={`hh-dot ${i === activeSlide ? "active" : ""}`}
              onClick={() => handleDotClick(i)}
              aria-label={`Go to slide ${i + 1}`}
              style={{ "--dot-accent": slide.accent }}
            />
          ))}
        </div>

        {/* Slide counter */}
        <div className="hh-slide-counter">
          <span className="hh-sc-cur">
            {String(activeSlide + 1).padStart(2, "0")}
          </span>
          <span className="hh-sc-sep" />
          <span className="hh-sc-total">
            {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>

        {/* Scroll cue */}
        <div className="hh-scroll-cue">
          <span>Scroll</span>
          <div className="hh-scroll-line" />
        </div>
      </section>
    </>
  );
}
