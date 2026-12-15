import { useState } from "react";

export default function ProjectItem({ project: p }) {
  const [imgOk, setImgOk] = useState(Boolean(p.image));
  const links = [
    p.github && { href: p.github, label: "GitHub" },
    p.demo && { href: p.demo, label: "Live demo" }
  ].filter(Boolean);

  return (
    <article
      className={`project project--${p.side}${p.imgCols <= 4 ? " project--narrow" : ""}`}
      style={{ "--img": p.imgCols, "--txt": 12 - p.imgCols }}
      aria-labelledby={`${p.id}-title`}
    >
      <div className="p-media">
        <div className="p-frame" style={{ aspectRatio: p.ratio }}>
          {imgOk ? (
            <img src={p.image} alt={p.imageAlt || `${p.title} screenshot`} loading="lazy" onError={() => setImgOk(false)} />
          ) : (
            <div className="p-placeholder" role="img" aria-label={`Screenshot placeholder for ${p.title}`}>
              <span>Screenshot placeholder</span>
              <small>public{p.image || `/projects/${p.id}.png`}</small>
            </div>
          )}
        </div>
      </div>

      <div className="p-info">
        <p className="meta">{[p.type, p.context].filter(Boolean).join(" · ")}</p>
        <h3 id={`${p.id}-title`}>{p.title}</h3>
        {p.subtitle && <p className="subtitle">{p.subtitle}</p>}
        <p className="desc">{p.description}</p>

        <h4>What I worked on</h4>
        <ul className="bullets">
          {p.contributions.map((c) => <li key={c}>{c}</li>)}
        </ul>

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
    </article>
  );
}