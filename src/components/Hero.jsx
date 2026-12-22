export default function Hero({ site }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-row">
        <div>
          <p className="status"><span className="pulse" aria-hidden="true" />Available for OJT</p>
          <h1 id="hero-title">{site.hero.headline}</h1>
        </div>
        <a className="btn btn-dark hero-cta" href="#contact">Get in touch ↗</a>
      </div>
      <p className="lead">{site.hero.lead}</p>
      <p className="text">{site.hero.text}</p>
      <div className="actions">
        <a className="btn btn-primary" href="#projects">View projects</a>
        <a className="btn" href={site.resume} download>Download resume</a>
      </div>
      <p className="ojt-line"><strong>OJT availability:</strong> {site.ojt}</p>
    </section>
  );
}