import { team } from "../data";
import useReveal from "../hooks/useReveal";

export default function Team() {
  const [headRef, headVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  return (
    <section id="team">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal ${headVisible ? "visible" : ""}`}>
          <p className="eyebrow">[ THE MASTHEAD </p>
          <h2>Team i-DEALAB</h2>
        </div>

        <div ref={gridRef} className={`masthead reveal ${gridVisible ? "visible" : ""}`}>
          {team.map((member) => (
            <div className="person" key={member.name}>
              <p className="role">{member.role}</p>
              <h3>{member.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
