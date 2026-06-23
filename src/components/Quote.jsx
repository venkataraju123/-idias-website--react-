import { quote } from "../data";
import useReveal from "../hooks/useReveal";

export default function Quote() {
  const [ref, visible] = useReveal();

  return (
    <section className="quote-section">
      <div ref={ref} className={`wrap reveal ${visible ? "visible" : ""}`}>
        <blockquote>"{quote.text}"</blockquote>
        <p className="quote-cite">— {quote.cite}</p>
      </div>
    </section>
  );
}
