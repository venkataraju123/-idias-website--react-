import { useState } from "react";
import { navLinks, brand } from "../data";

export default function Header() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => setOpen(false);

  return (
    <header>
      <nav className="nav">
        <a href="#top" className="brand">
          {brand.name} <span>{brand.tag}</span>
        </a>

        <ul className={`nav-links ${open ? "open" : ""}`} id="navLinks">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} onClick={handleLinkClick}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        

        <button
          className="nav-toggle"
          id="navToggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span></span>
        </button>
      </nav>
    </header>
  );
}
