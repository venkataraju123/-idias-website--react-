import { useState } from "react";
import { offices, contactInfo } from "../data";
import useReveal from "../hooks/useReveal";

export default function Contact() {
  const [ref, visible] = useReveal();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  return (
    <section id="contact" className="on-paper">
      <div className="wrap">
        <div className="section-head reveal visible">
          <p className="eyebrow">[ CORRESPONDENCE ]</p>
          <h2>Contact us</h2>
        </div>

        <div ref={ref} className={`contact-grid reveal ${visible ? "visible" : ""}`}>
          <div className="offices">
            {offices.map((office) => (
              <div className="office" key={office.title}>
                <h4>{office.title}</h4>
                <p>
                  {office.address.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < office.address.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <div className="reach-card">
            <div className="row">
              <span>PHONE (IN)</span>
              <span>{contactInfo.phoneIN}</span>
            </div>
            <div className="row">
              <span>PHONE (US)</span>
              <span>{contactInfo.phoneUS}</span>
            </div>
            <div className="row">
              <span>EMAIL</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                {contactInfo.email}
                <button className="copy-btn" id="copyEmail" type="button" onClick={handleCopy}>
                  {copied ? "Copied!" : "Copy"}
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
