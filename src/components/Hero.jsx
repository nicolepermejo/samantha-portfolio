import { useState } from "react";

export default function Hero({ site }) {
  const [photoOk, setPhotoOk] = useState(true);
  console.log("PHOTO PATH:", site.photo);
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-head">
          <p className="fullname">{site.name}</p>
          <h1 id="hero-title">{site.hero.headline}</h1>
        </div>

        <figure className="portrait">
          <div className={`portrait-frame ${loaded ? "is-loaded" : ""}`}>
            <span className="monogram" aria-hidden="true">{site.initials}</span>
            {photoOk && (
              <img
                src={site.photo}
                alt={site.photoAlt}
                width="800"
                height="1000"
                fetchpriority="high"
                onLoad={() => setLoaded(true)}
                onError={() => setPhotoOk(false)}
              />
            )}
          </div>
          <figcaption>{site.location}</figcaption>
        </figure>

        <div className="hero-body">
          <p className="lead">{site.hero.lead}</p>
          <p className="text">{site.hero.text}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#projects">View projects</a>
            <a className="btn" href={site.resume} download>Download resume</a>
          </div>
          <ul className="quick" aria-label="Contact links">
            <li><a href={`mailto:${site.email}`}>Email</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
          <dl className="ojt">
            <dt>OJT availability</dt>
            <dd>{site.ojt}</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}