import { hero, stats } from "../data";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <p className="eyebrow">{hero.eyebrow}</p>

        <h1>
          {hero.titleLine1}{" "}
          <span className="underline-draw">
            {hero.highlighted}
            <svg viewBox="0 0 200 14" preserveAspectRatio="none">
              <path d="M2 8 C 50 2, 150 2, 198 8" />
            </svg>
          </span>
          <br />
          {hero.titleLine2.split(" ")[0]}{" "}
          <em>{hero.titleLine2.split(" ").slice(1).join(" ")}</em>
        </h1>

        <p className="lede">{hero.lede}</p>

        <div className="cta-row">
          <a className="btn btn-primary" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </a>
          <a className="btn btn-ghost" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </a>
        </div>

        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.tag}>
              <div className="tag">{s.tag}</div>
              <div className="label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
