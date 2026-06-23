import { volumes } from "../data";
import useReveal from "../hooks/useReveal";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Volumes() {
  const [headRef, headVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  return (
    <section id="volumes" className="on-paper">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal ${headVisible ? "visible" : ""}`}>
          <p className="eyebrow">[ WHAT WE PUBLISH ]</p>
          <h2>Three volumes, one mission.</h2>
        </div>

        <div ref={gridRef} className={`volumes reveal ${gridVisible ? "visible" : ""}`}>
          {volumes.map((vol) => (
            <article className="volume" key={vol.title}>
              <span className="vol-no">{vol.volNo}</span>
              <h3>{vol.title}</h3>
              <p>{vol.description}</p>
              <a className="vol-link" href={vol.link} target="_blank" rel="noopener noreferrer">
                Read more
                <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
