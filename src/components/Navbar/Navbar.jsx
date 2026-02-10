// Navbar.jsx
import React, { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // ✅ smooth scroll + close mobile
  const goTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    setOpen(false);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ✅ Active section observer
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.55 }
    );

    sections.forEach((s) => obs.observe(s));
    return () => sections.forEach((s) => obs.unobserve(s));
  }, []);

  return (
    <header className="navWrap">
      <nav className="nav">
        <div className="logo" role="button" onClick={() => goTo("home")}>
          <img src={logo} alt="Logo" />
          <span className="nameLogo">SaidBougair</span>
        </div>

        {/* Desktop Links */}
        <ul className="links">
          {links.map((l) => (
            <li key={l.id}>
              <button
                className={`navLink ${active === l.id ? "active" : ""}`}
                onClick={() => goTo(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="rightActions">
          {/* ✅ download link */}
          <a className="downloadCv" href="/cv.pdf" download>
            <i className="fa-solid fa-download"></i>
            Download CV
          </a>

          {/* Mobile Burger */}
          <button
            className={`burger ${open ? "open" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobileMenu ${open ? "show" : ""}`}>
        {links.map((l) => (
          <button
            key={l.id}
            className={`mobileLink ${active === l.id ? "active" : ""}`}
            onClick={() => goTo(l.id)}
          >
            {l.label}
          </button>
        ))}
        <a className="mobileCv" href="/cv.pdf" download onClick={() => setOpen(false)}>
          Download CV
        </a>
      </div>
    </header>
  );
}

export default Navbar;
