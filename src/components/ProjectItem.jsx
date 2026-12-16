import { useState } from "react";
import DeviceFrame from "./DeviceFrame.jsx";
import useReveal from "../hooks/useReveal.js";

export default function ProjectItem({ project: p, number }) {
  const ref = useReveal();
  const [hasImage, setHasImage] = useState(Boolean(p.image));
  const links = [
    p.github && { href: p.github, label: "GitHub" },
    p.demo && { href: p.demo, label: "Live demo" }
  ].filter(Boolean);

  // No screenshot yet: present the project as text only, with no empty frame.
  const layout = hasImage ? p.layout : "text";

  return (
    <article ref={ref} className={`project project--${layout} project--${p.device}`} aria-labelledby={`${p.id}-title`}>
      <header className="p-head">
        <span className="p-num" aria-hidden="true">{number}</span>
        <div>
          <p className="meta">{[p.type, p.context].filter(Boolean).join(" · ")}</p>
          <h3 id={`${p.id}-title`}>{p.title}</h3>
          <p className="subtitle">{p.subtitle}</p>
        </div>
      </header>

      {hasImage && (
        <div className="p-media">
          <DeviceFrame device={p.device} src={p.image} alt={p.imageAlt || `${p.title} screenshot`} title={p.title} onMissing={() => setHasImage(false)} />
        </div>
      )}

      <div className="p-body">
        <p className="desc">{p.description}</p>
        <div className="p-cols">
          <div>
            <h4>What I worked on</h4>
            <ul className="bullets">
              {p.contributions.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div>
            {p.teammates && (
              <div className="teammates">
                <h4>Handled by teammates</h4>
                <p>{p.teammates}</p>
              </div>
            )}
            {p.tech.length > 0 && (
              <>
                <h4>Built with</h4>
                <p className="tech">{p.tech.join(", ")}</p>
              </>
            )}
            {links.length > 0 && (
              <ul className="project-links">
                {links.map((l) => (
                  <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a></li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}