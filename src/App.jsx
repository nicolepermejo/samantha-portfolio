import site from "./data/site.json";
import projects from "./data/projects.json";
import skills from "./data/skills.json";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProjectItem from "./components/ProjectItem.jsx";
import ContactForm from "./components/ContactForm.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <Header name={site.shortName} resume={site.resume} />
      <main id="top">
        <Hero site={site} />

        <section id="projects" className="projects" aria-labelledby="projects-title">
          <div className="container">
            <header className="projects-head">
              <h2 id="projects-title">Projects</h2>
              <p>Four school projects, and what I did in each one.</p>
            </header>
          </div>
          {projects.map((p, i) => (
            <div className={`project-wrap ${i % 2 === 1 ? "is-tinted" : ""}`} key={p.id}>
              <div className="container">
                <ProjectItem project={p} number={String(i + 1).padStart(2, "0")} />
              </div>
            </div>
          ))}
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="container about-grid">
            <div>
              <h2 id="about-title">About me</h2>
              {site.about.map((t) => <p className="prose" key={t}>{t}</p>)}
            </div>
            <aside className="enjoy" aria-label="What I enjoy">
              <h3>What I enjoy working on</h3>
              <ul>
                {site.enjoy.map((e) => <li key={e}>{e}</li>)}
              </ul>
            </aside>
          </div>
        </section>

        <section id="skills" className="skills" aria-labelledby="skills-title">
          <div className="container split">
            <div>
              <h2 id="skills-title">Skills</h2>
              <p className="muted">{skills.level}</p>
            </div>
            <div>
              <dl className="skill-list">
                {skills.groups.map((g) => (
                  <div className="skill-row" key={g.label}>
                    <dt>{g.label}</dt>
                    <dd>
                      {g.items.map((it, i) => (
                        <span key={it}>
                          {g.strong?.includes(it) ? <strong>{it}</strong> : it}
                          {i < g.items.length - 1 && ", "}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="also">{skills.also}</p>
            </div>
          </div>
        </section>

        <section id="background" className="education" aria-labelledby="background-title">
          <div className="container">
            <h2 id="background-title">Education</h2>
            <div className="two-col">
              <div>
                <p className="school">{site.education.school}</p>
                <p>{site.education.degree}</p>
                <p className="muted">{site.education.graduation}</p>
                <p className="recognition">{site.education.recognition}</p>
              </div>
              <div>
                <h3 className="small-head">Certifications</h3>
                <ul className="certs">
                  {skills.certifications.map((c) => (
                    <li key={c.title}>{c.title} <span className="muted">· {c.issuer}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="container split">
            <div>
              <h2 id="contact-title">Let's talk</h2>
              <p className="contact-intro">Email is the easiest way to reach me. I'm happy to talk about internships or my projects.</p>
              <ul className="contact-list">
                <li><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><span>LinkedIn</span><a href={site.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/permejo-427358440</a></li>
                <li><span>GitHub</span><a href={site.github} target="_blank" rel="noreferrer">github.com/nicolepermejo</a></li>
                <li><span>Location</span>{site.location}</li>
              </ul>
            </div>
            <ContactForm to={site.email} />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-row">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}