import { useState, useEffect, useRef } from "react";
import { vizagHighlights } from "../data";

const ACCENTS = ["#4a9eff", "#f5a623", "#e05c5c", "#3ecf8e", "#c97ef5", "#ff8c42"];
const INTERVAL = 4800;

export default function VizagGlobe() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgKey, setImgKey]           = useState(0);
  const timerRef = useRef(null);
  const total    = vizagHighlights.length;

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % total);
      setImgKey((k) => k + 1);
    }, INTERVAL);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const goTo = (idx) => {
    if (idx === activeSlide) return;
    setActiveSlide(idx);
    setImgKey((k) => k + 1);
    startTimer();
  };

  const goPrev = () => goTo((activeSlide - 1 + total) % total);
  const goNext = () => goTo((activeSlide + 1) % total);

  const slide  = vizagHighlights[activeSlide];
  const accent = ACCENTS[activeSlide % ACCENTS.length];

  return (
    <section id="vizag" className="vg2-section">
      {/* Subtle dot-grid background */}
      <div className="vg2-bg-dots" aria-hidden="true" />

      <div className="vg2-wrap">
        {/* ═══ LEFT — 3D tilted image frame ═══ */}
        <div className="vg2-left">
          {/* Ambient glow behind frame */}
          <div className="vg2-glow" style={{ background: accent }} />

          {/* 3D frame */}
          <div className="vg2-frame">
            {/* Top accent strip */}
            <div
              className="vg2-frame-strip"
              style={{ background: accent }}
            />

            {/* Corner badge */}
            <div className="vg2-frame-badge">
              <span className="vg2-badge-cur">
                {String(activeSlide + 1).padStart(2, "0")}
              </span>
              <span className="vg2-badge-div" />
              <span className="vg2-badge-tot">
                {String(total).padStart(2, "0")}
              </span>
            </div>

            {/* Image with wipe-in animation */}
            <div className="vg2-img-wrap">
              <img
                key={imgKey}
                src={slide.file}
                alt={slide.name}
                className="vg2-img"
                draggable="false"
              />
              {/* Bottom gradient + location pin */}
              <div className="vg2-img-foot">
                <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                {slide.name}
              </div>
            </div>

            {/* Decorative corner lines */}
            <div className="vg2-corner vg2-corner-tl" />
            <div className="vg2-corner vg2-corner-br" />
          </div>

          {/* Progress track */}
          <div className="vg2-progress-track">
            <div
              key={`pg-${imgKey}`}
              className="vg2-progress-fill"
              style={{ background: accent, animationDuration: `${INTERVAL}ms` }}
            />
          </div>
        </div>

        {/* ═══ RIGHT — Info + Location list ═══ */}
        <div className="vg2-right">
          {/* Eyebrow */}
          <div className="vg2-eyebrow">
            <span className="vg2-eyebrow-line" style={{ background: accent }} />
            DISCOVER VISAKHAPATNAM
          </div>

          {/* Title */}
          <h2 className="vg2-title">
            Where our{" "}
            <em className="vg2-em" style={{ color: accent }}>
              India office
            </em>{" "}
            calls home.
          </h2>

          <p className="vg2-desc">
            Click through Vizag's most iconic landmarks — the city of destiny on India's east coast.
          </p>

          {/* Location list nav */}
          <nav className="vg2-loc-list" aria-label="Vizag landmarks">
            {vizagHighlights.map((place, i) => (
              <button
                key={i}
                className={`vg2-loc-item ${i === activeSlide ? "active" : ""}`}
                style={{ "--va": i === activeSlide ? accent : "transparent" }}
                onClick={() => goTo(i)}
              >
                <span className="vg2-loc-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="vg2-loc-name">{place.name}</span>
                <span className="vg2-loc-arrow">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor"
                    strokeWidth="2" width="14" height="14">
                    <path d="M4 10h12M12 6l4 4-4 4"
                      strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            ))}
          </nav>

          {/* Prev / Next controls */}
          <div className="vg2-controls">
            <button className="vg2-ctrl" onClick={goPrev} aria-label="Previous">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.5" width="18" height="18">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="vg2-ctrl-label" style={{ color: accent }}>
              {String(activeSlide + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button className="vg2-ctrl" onClick={goNext} aria-label="Next">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.5" width="18" height="18">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}