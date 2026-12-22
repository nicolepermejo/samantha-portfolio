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

  const intro = (
    <>
      <p className="meta"><span className="p-num" aria-hidden="true">{number}</span><span className="type-badge">{p.type}</span>{p.context ? <span className="ctx"> · {p.context}</span> : null}</p>
      <h3 id={`${p.id}-title`}>{p.title}</h3>
      <p className="subtitle">{p.subtitle}</p>
      <p className="desc">{p.description}</p>
      {links.length > 0 && (
        <ul className="project-links">
          {links.map((l) => (
            <li key={l.href}><a className="btn btn-sm" href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a></li>
          ))}
        </ul>
      )}
    </>
  );

  return (
    <article ref={ref} id={p.id} className="project" aria-labelledby={`${p.id}-title`}>
      {hasImage ? (
        <ProjectGallery project={p} intro={intro} onMissing={() => setHasImage(false)} />
      ) : (
        <div className="stage-text stage-text--solo">{intro}</div>
      )}

      <div className="p-body">
        <div>
          <h4>What I worked on</h4>
          <ul className="bullets">
            {p.contributions.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
        {p.teammates && (
          <div className="teammates">
            <h4>Handled by teammates</h4>
            <p>{p.teammates}</p>
          </div>
        )}
        {groups.length > 0 && (
          <div>
            <h4>Technologies / Skills</h4>
            {groups.map((g) => (
              <div className="tech-group" key={g.label || "all"}>
                {g.label && <p className="tech-label">{g.label}</p>}
                <ul className="tech-list">
                  {g.items.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}