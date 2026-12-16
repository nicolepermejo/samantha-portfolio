import { useState } from "react";

export default function Hero({ site }) {
  const [photoOk, setPhotoOk] = useState(true);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-panel" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-text">
          <h1 id="hero-title">{site.hero.title}</h1>
          <p className="intro">{site.hero.intro}</p>
          <p className="text">{site.hero.text}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#projects">See my projects</a>
            <a className="btn" href={site.resume} download>Resume</a>
            <a className="link-action" href="#contact">Contact me</a>
          </div>
          <ul className="quick">
            <li><a href={`mailto:${site.email}`}>Email</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
          <p className="status"><span className="marker" aria-hidden="true" />{site.status}</p>
        </div>

        <figure className="portrait">
          {photoOk ? (
            <img src={site.photo} alt={site.photoAlt} width="800" height="1000" fetchpriority="high" onError={() => setPhotoOk(false)} />
          ) : (
            <div className="portrait-placeholder" role="img" aria-label="Photo placeholder">
              <span>Photo placeholder</span>
              <small>public/samantha.jpg</small>
            </div>
          )}
          <figcaption>{site.location}</figcaption>
        </figure>
      </div>
    </section>
  );
}