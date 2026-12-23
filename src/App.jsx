import site from "./data/site.json";
import projects from "./data/projects.json";
import skills from "./data/skills.json";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Card from "./components/Card.jsx";
import Icon from "./components/Icon.jsx";
import ProjectItem from "./components/ProjectItem.jsx";
import ContactForm from "./components/ContactForm.jsx";
import CopyEmail from "./components/CopyEmail.jsx";
import ToTop from "./components/ToTop.jsx";
import VisitCounter from "./components/VisitCounter.jsx";

const tools = [...new Set([...skills.strongest, ...skills.groups.flatMap((g) => g.items)])];
const pad = (n) => String(n).padStart(2, "0");

export default function App() {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <Header name={site.shortName} resume={site.resume} />

      <div className="shell">
        <Sidebar site={site} />

        <div className="main">
          <main id="top">
            <Hero site={site} />
            <Marquee items={tools} />

            <div className="canvas">
              {/* Projects */}
              <section id="projects" className="projects" aria-labelledby="projects-title">
                <div className="projects-head">
                  <span className="ico"><Icon name="folder" size={18} /></span>
                  <div>
                    <h2 id="projects-title">Selected projects</h2>
                    <p className="card-sub">A capstone, a client-based system, and two school projects. Each one lists what I did myself and what my teammates handled. Click a screenshot to enlarge it.</p>
                  </div>
                </div>
                <nav className="p-index" aria-label="Project index">
                  {projects.map((p, i) => (
                    <a key={p.id} href={`#${p.id}`}><span className="n">{pad(i + 1)}</span>{p.title.replace(/^Office of the Student Affairs \(OSA\) System$/, "OSA System")}</a>
                  ))}
                </nav>
                <div className="project-list">
                  {projects.map((p, i) => (
                    <div className={`project-card ${i % 2 === 1 ? "is-dark" : ""}`} key={p.id}>
                      <ProjectItem project={p} number={pad(i + 1)} />
                    </div>
                  ))}
                </div>
              </section>

              {/* About, skills, education, credentials */}
              <div className="bento">
                <Card id="about" icon="user" title="About" sub="Who I am and how I work." className="span-7">
                  <p className="statement">{site.aboutStatement}</p>
                  <div className="prose">
                    {site.about.map((t) => <p key={t}>{t}</p>)}
                  </div>
                </Card>

                <Card id="skills" icon="code" title="Strongest languages" sub={`Programming level: ${skills.level}`} className="span-5">
                  <ul className="strongest">
                    {skills.strongest.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                  <h3 className="mini-title">What I can do</h3>
                  <ul className="abilities">
                    {skills.abilities.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                </Card>

                <Card icon="briefcase" title="Tech stack" sub="Languages, databases, tools, and frameworks." className="span-4">
                  <dl className="stack-list">
                    {skills.groups.map((g, i) => (
                      <div className="stack-row" key={g.label}>
                        <dt>{g.label}</dt>
                        <dd>{g.items.join(", ")}</dd>
                        <span className="num" aria-hidden="true">{pad(i + 1)}</span>
                      </div>
                    ))}
                  </dl>
                </Card>

                <Card id="background" icon="cap" title="Education" sub={site.education.graduation} className="span-4">
                  <p className="school">{site.education.school}</p>
                  <p>{site.education.degree}</p>
                  <p className="pill">{site.education.recognition}</p>
                  {site.education.gpa && <p className="gpa">{site.education.gpa}</p>}
                  <h3 className="mini-title">Project experience</h3>
                  <ul className="exp">
                    {projects.map((p) => (
                      <li key={p.id}><a href={`#${p.id}`}><strong>{p.title}</strong></a><span>{p.role}</span></li>
                    ))}
                  </ul>
                </Card>

                <Card icon="award" title="Credentials" sub="Certifications and training." className="span-4">
                  <ul className="certs">
                    {skills.certifications.map((c) => (
                      <li key={c.title}><Icon name="award" size={18} /><div><strong>{c.title}</strong><span>{c.issuer}</span>{c.detail && <span>{c.detail}</span>}{c.file && <a href={c.file} target="_blank" rel="noreferrer">View certificate ↗</a>}</div></li>
                    ))}
                  </ul>
                </Card>
              </div>

              {/* Contact */}
              <section id="contact" className="contact-card" aria-labelledby="contact-title">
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
              </section>
            </div>
          </main>

          <footer className="site-footer">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <VisitCounter className="foot-visits" />
            <a href="#top">Back to top</a>
          </footer>
        </div>
      </div>
      <ToTop />
    </>
  );
}