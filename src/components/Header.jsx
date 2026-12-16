import { useEffect, useState } from "react";
import useActiveSection from "../hooks/useActiveSection.js";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" }
];
const ids = links.map((l) => l.id);

export default function Header({ name, resume }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="topbar">
      <div className="container topbar-row">
        <a className="wordmark" href="#top" onClick={() => setOpen(false)}>{name}</a>

        <nav id="primary-nav" className={`nav ${open ? "is-open" : ""}`} aria-label="Primary">
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a className="resume-link" href={resume} download>Resume</a>
        </nav>

        <div className="topbar-tools">
          <ThemeToggle />
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}