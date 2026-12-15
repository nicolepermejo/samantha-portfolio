import { useState } from "react";

export default function Hero({ site }) {
  const [photoOk, setPhotoOk] = useState(true);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="portrait">
          {photoOk ? (
            <img src={site.photo} alt={site.photoAlt} width="800" height="1000" fetchpriority="high" onError={() => setPhotoOk(false)} />
          ) : (
            <div className="portrait-placeholder" role="img" aria-label="Photo placeholder">
              <span>Photo placeholder</span>
              <small>public/samantha.jpg</small>
            </div>
          )}
        </div>

        <div className="hero-text">
          <h1 id="hero-title">{site.hero.title}</h1>
          <p className="intro">{site.hero.intro}</p>
          <p className="text">{site.hero.text}</p>
          <p className="text">{site.status}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#projects">View projects</a>
            <a className="btn" href={site.resume} download>Download resume</a>
            <a className="link-action" href="#contact">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}