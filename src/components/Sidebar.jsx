import { useEffect, useState } from "react";
import useActiveSection from "../hooks/useActiveSection.js";
import ThemeToggle from "./ThemeToggle.jsx";
import Icon from "./Icon.jsx";
import VisitCounter from "./VisitCounter.jsx";

export const NAV = [
  { id: "top", label: "Home", icon: "home" },
  { id: "projects", label: "Projects", icon: "folder" },
  { id: "about", label: "About", icon: "user" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "background", label: "Education", icon: "cap" },
  { id: "contact", label: "Contact", icon: "mail" }
];
const ids = NAV.filter((n) => n.id !== "top").map((n) => n.id);

export default function Sidebar({ site }) {
  const active = useActiveSection(ids);
  const [atTop, setAtTop] = useState(true);
  const [photoOk, setPhotoOk] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const current = atTop ? "top" : active;

  return (
    <aside className="sidebar" aria-label="Profile">
      <div className="profile">
        <div className={`avatar ${loaded ? "is-loaded" : ""}`}>
          <span className="monogram" aria-hidden="true">{site.initials}</span>
          {photoOk && (
            <img src={site.photo} alt={site.photoAlt} width="112" height="112" fetchpriority="high" onLoad={() => setLoaded(true)} onError={() => setPhotoOk(false)} />
          )}
        </div>
        <div>
          <p className="p-name">{site.shortName}</p>
          <p className="p-loc">{site.location}</p>
        </div>
      </div>

      <ul className="socials" aria-label="Contact links">
        <li><a className="icon-btn" href={`mailto:${site.email}`} aria-label="Email" title="Email"><Icon name="mail" /></a></li>
        <li><a className="icon-btn" href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></a></li>
        <li><a className="icon-btn" href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icon name="github" /></a></li>
        <li><ThemeToggle /></li>
      </ul>

      <hr className="side-rule" />

      <nav className="side-nav" aria-label="Primary">
        <ul>
          {NAV.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} aria-current={current === l.id ? "true" : undefined}>
                <Icon name={l.icon} size={18} />{l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a className="btn btn-primary side-resume" href={site.resume} download><Icon name="download" size={18} />Resume</a>
      <VisitCounter className="side-visits" />
      <p className="side-foot">© {new Date().getFullYear()} {site.name}</p>
    </aside>
  );
}