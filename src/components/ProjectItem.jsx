import { useState } from "react";
import ProjectGallery from "./ProjectGallery.jsx";
import useReveal from "../hooks/useReveal.js";

export default function ProjectItem({ project: p, number }) {
  const ref = useReveal();
  const [hasImage, setHasImage] = useState((p.images ?? []).length > 0);
  const links = [
    p.github && { href: p.github, label: "GitHub" },
    p.demo && { href: p.demo, label: p.demoLabel || "Live site" }
  ].filter(Boolean);

  const groups = p.techGroups ?? (p.tech?.length ? [{ label: "", items: p.tech }] : []);

  // No screenshots available: present the project as text only, with no empty frame.
  const layout = hasImage ? p.layout : "text";

  return (
    <article ref={ref} id={p.id} className={`project project--${layout} project--${p.device}`} aria-labelledby={`${p.id}-title`}>
      <header className="p-head">
        <span className="p-num" aria-hidden="true">{number}</span>
        <div>
          <p className="meta"><span className="type-badge">{p.type}</span>{p.context ? ` · ${p.context}` : ""}</p>
          <h3 id={`${p.id}-title`}>{p.title}</h3>
          <p className="subtitle">{p.subtitle}</p>
        </div>
      </header>

      {hasImage && (
        <div className="p-media">
          <ProjectGallery project={p} onMissing={() => setHasImage(false)} />
        </div>
      )}

      <div className="p-body">
        <p className="desc">{p.description}</p>
        {links.length > 0 && (
          <ul className="project-links">
            {links.map((l) => (
              <li key={l.href}><a className="btn btn-sm" href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a></li>
            ))}
          </ul>
        )}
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
            {groups.length > 0 && (
              <>
                <h4>Technologies / Skills</h4>
                {groups.map((g) => (
                  <div className="tech-group" key={g.label || "all"}>
                    {g.label && <p className="tech-label">{g.label}</p>}
                    <ul className="tech-list">
                      {g.items.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}