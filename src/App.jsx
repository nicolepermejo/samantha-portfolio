import site from "./data/site.json";
import projects from "./data/projects.json";
import skills from "./data/skills.json";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProjectItem from "./components/ProjectItem.jsx";
import ContactForm from "./components/ContactForm.jsx";
import CopyEmail from "./components/CopyEmail.jsx";
import ToTop from "./components/ToTop.jsx";
import useReveal from "./hooks/useReveal.js";

function Reveal({ as: Tag = "div", className, children }) {
  const ref = useReveal();
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <Header name={site.shortName} resume={site.resume} />
      <main id="top">
        <Hero site={site} />

        <section id="projects" className="projects" aria-labelledby="projects-title">
          <div className="container">
            <Reveal className="section-head">
              <h2 id="projects-title">Selected projects</h2>
              <p>A capstone, a client-based system, and two school projects. Each one lists what I did myself and what my teammates handled. Click any screenshot to enlarge it.</p>
            </Reveal>
            <nav className="p-index" aria-label="Project index">
              {projects.map((p, i) => (
                <a key={p.id} href={`#${p.id}`}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <strong>{p.title}</strong>
                  <small>{p.type}</small>
                </a>
              ))}
            </nav>
          </div>
          {projects.map((p, i) => (
            <div className={`project-wrap ${p.layout === "device" ? "is-tinted" : ""}`} key={p.id}>
              <div className="container">
                <ProjectItem project={p} number={String(i + 1).padStart(2, "0")} />
              </div>
            </div>
          ))}
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="container">
            <Reveal className="about-grid">
              <div>
                <h2 id="about-title" className="kicker">About me</h2>
                <p className="statement">{site.aboutStatement}</p>
              </div>
              <div className="about-text">
                {site.about.map((t) => <p key={t}>{t}</p>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="skills" aria-labelledby="skills-title">
          <div className="container">
            <Reveal className="skills-grid">
              <div>
                <h2 id="skills-title" className="kicker">Technical skills</h2>
                <p className="level">Programming level: <strong>{skills.level}</strong></p>
              </div>
              <div>
                <p className="strongest-label">Strongest languages</p>
                <ul className="strongest">
                  {skills.strongest.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <dl className="skill-list">
                  {skills.groups.map((g) => (
                    <div className="skill-row" key={g.label}>
                      <dt>{g.label}</dt>
                      <dd>{g.items.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
                <p className="strongest-label abilities-label">What I can do</p>
                <ul className="abilities">
                  {skills.abilities.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="background" className="background" aria-labelledby="background-title">
          <div className="container">
            <Reveal className="bg-grid">
              <div>
                <h2 id="background-title" className="kicker">Education</h2>
                <p className="school">{site.education.school}</p>
                <p>{site.education.degree}</p>
                <p className="muted">{site.education.graduation}</p>
                <p className="recognition">{site.education.recognition}</p>

                <h3 className="kicker sub-kicker">Project experience</h3>
                <ul className="exp">
                  {projects.map((p) => (
                    <li key={p.id}><a href="#projects"><strong>{p.title}</strong></a><span className="muted">{p.role}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="kicker">Certifications and training</h3>
                <ul className="certs">
                  {skills.certifications.map((c) => (
                    <li key={c.title}><strong>{c.title}</strong><span className="muted">{c.issuer}</span></li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="container">
            <div className="contact-grid">
              <div>
                <h2 id="contact-title">Say hello.</h2>
                <p className="contact-intro">I'm looking for an OJT placement and happy to talk about my projects. Send me a message here or email me directly.</p>
                <a className="big-email" href={`mailto:${site.email}`}>{site.email}</a>
                <CopyEmail email={site.email} />
                <ul className="contact-list">
                  <li><span>LinkedIn</span><a href={site.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/permejo-427358440</a></li>
                  <li><span>GitHub</span><a href={site.github} target="_blank" rel="noreferrer">github.com/nicolepermejo</a></li>
                  <li><span>Based in</span>{site.location}</li>
                </ul>
              </div>
              <ContactForm to={site.email} accessKey={import.meta.env.VITE_WEB3FORMS_KEY || site.web3formsKey} />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-row">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
      <ToTop />
    </>
  );
}