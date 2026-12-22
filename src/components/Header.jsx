import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";
import ScrollProgress from "./ScrollProgress.jsx";
import { NAV } from "./Sidebar.jsx";

/** Compact top bar, shown on tablets and phones only (the sidebar covers desktop). */
export default function Header({ name, resume }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-row">
        <a className="wordmark" href="#top" onClick={() => setOpen(false)}>{name}</a>
        <div className="topbar-tools">
          <ThemeToggle />
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <nav id="mobile-nav" className={`mnav ${open ? "is-open" : ""}`} aria-label="Primary">
          <ul>
            {NAV.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
          </ul>
          <a className="resume-link" href={resume} download>Resume</a>
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
}