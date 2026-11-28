const projects = [
  {
    number: "01",
    category: "QUANTITATIVE ENGINEERING",
    name: "ALPHA-01",
    description:
      "A private quantitative research and trading system focused on disciplined risk management, market data engineering and execution infrastructure.",
    technologies: ["Python", "Risk Engineering", "MT5"],
    status: "PRIVATE RESEARCH",
    className: "project-alpha",
  },
  {
    number: "02",
    category: "FULL-STACK APPLICATION",
    name: "HarvestTrack",
    description:
      "A forestry operations application designed to manage harvesting equipment eligibility, operator records and operational workflows.",
    technologies: ["Next.js", "TypeScript", "FastAPI"],
    status: "IN DEVELOPMENT",
    className: "project-harvest",
  },
  {
    number: "03",
    category: "DATA ANALYTICS",
    name: "Youth Skills Insights",
    description:
      "An interactive data dashboard exploring programme attendance, participant improvement, employment outcomes and satisfaction.",
    technologies: ["Python", "Streamlit", "Data Analysis"],
    status: "PROJECT",
    className: "project-insights",
  },
];

const principles = [
  {
    number: "01",
    title: "Engineering before aesthetics",
    description:
      "Good software is more than an attractive interface. I care about architecture, maintainability, testing and the decisions behind the code.",
  },
  {
    number: "02",
    title: "Evidence over assumptions",
    description:
      "I approach problems analytically, validate assumptions and use data to guide decisions rather than relying on intuition alone.",
  },
  {
    number: "03",
    title: "Continuous improvement",
    description:
      "I learn by building, reviewing mistakes and refining systems. Every project is an opportunity to develop stronger engineering judgement.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Afaglo Albert Jnr home">
            <span className="brand-mark">A.</span>
            <span className="brand-name">AFAGLO ALBERT JNR</span>
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#work">Projects</a>
            <a href="#approach">Approach</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            className="header-availability"
            href="#contact"
          >
            <span className="availability-dot" />
            LET&apos;S CONNECT
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            SOFTWARE · DATA · QUANTITATIVE SYSTEMS
          </div>

          <h1>
            Building systems.
            <br />
            <span className="hero-muted">Thinking</span>{" "}
            <span className="hero-accent">in depth.</span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-description">
              I&apos;m <strong>Afaglo Albert Jnr</strong> — an aspiring software
              engineer building at the intersection of software engineering,
              data and quantitative systems.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href="#about">
                More about me <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-index" aria-hidden="true">
          <span>PORTFOLIO / 2026</span>
          <span>01 — 04</span>
        </div>
      </section>

      <div className="discipline-strip" aria-label="Areas of interest">
        <div className="discipline-track">
          <span>SOFTWARE ENGINEERING</span>
          <span className="strip-star">✳</span>
          <span>DATA ENGINEERING</span>
          <span className="strip-star">✳</span>
          <span>QUANTITATIVE RESEARCH</span>
          <span className="strip-star">✳</span>
          <span>PROBLEM SOLVING</span>
          <span className="strip-star">✳</span>
        </div>
      </div>

      <section className="about-section section-shell" id="about">
        <div className="section-heading">
          <span className="section-label">01 / ABOUT</span>
          <span className="section-note">A little context</span>
        </div>

        <div className="about-grid">
          <h2>
            Curious by nature.
            <br />
            <span className="text-muted">An engineer by ambition.</span>
          </h2>

          <div className="about-copy">
            <p>
              My journey started in Natural Resources Management. Working with
              real-world operational and environmental challenges introduced
              me to the value of data, technology and better systems.
            </p>
            <p>
              That curiosity has grown into a commitment to software
              engineering, data-driven problem solving and quantitative
              research. I&apos;m developing the technical depth to design,
              build and improve systems that solve meaningful problems.
            </p>
            <a className="text-link" href="#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="work-section section-shell" id="work">
        <div className="section-heading">
          <span className="section-label">02 / SELECTED WORK</span>
          <span className="section-note">A growing body of work</span>
        </div>

        <div className="work-intro">
          <h2>
            Ideas into
            <br />
            <span className="text-muted">working systems.</span>
          </h2>
          <p>
            A selection of projects exploring software, data and engineering.
            This collection will grow as projects mature.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article
              className={`project-card ${project.className}`}
              key={project.number}
            >
              <div className="project-visual" aria-hidden="true">
                <div className="visual-corner">{project.number}</div>
                <div className="visual-content">
                  {project.number === "01" && (
                    <div className="alpha-visual">
                      <span className="visual-kicker">RESEARCH / SYSTEMS</span>
                      <span className="alpha-symbol">α<span>01</span></span>
                      <div className="visual-bars">
                        <i /><i /><i /><i /><i /><i /><i /><i />
                      </div>
                    </div>
                  )}
                  {project.number === "02" && (
                    <div className="harvest-visual">
                      <span className="visual-kicker">OPERATIONS / FORESTRY</span>
                      <div className="forest-lines">
                        <i /><i /><i /><i /><i />
                      </div>
                      <span className="harvest-word">FIELD<br />SYSTEMS</span>
                    </div>
                  )}
                  {project.number === "03" && (
                    <div className="insights-visual">
                      <span className="visual-kicker">DATA / INSIGHTS</span>
                      <div className="insight-chart">
                        <i /><i /><i /><i /><i /><i />
                      </div>
                      <span className="insight-caption">DATA IN CONTEXT.</span>
                    </div>
                  )}
                </div>
                <span className="visual-bottom">INDEPENDENT PROJECTS</span>
              </div>

              <div className="project-details">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="technology-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <span className="project-disclaimer">
                  {project.number === "01"
                    ? "Proprietary project · Technical overview only"
                    : project.number === "02"
                      ? "Development in progress"
                      : "Analytics project"}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-section section-shell" id="approach">
        <div className="section-heading">
          <span className="section-label">03 / HOW I THINK</span>
          <span className="section-note">Principles in practice</span>
        </div>

        <div className="approach-intro">
          <h2>
            The quality of a system
            <br />
            <span className="text-muted">starts with how you think.</span>
          </h2>
        </div>

        <div className="principle-list">
          {principles.map((principle) => (
            <article className="principle" key={principle.number}>
              <span className="principle-number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
              <span className="principle-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="background-section section-shell">
        <div className="section-heading">
          <span className="section-label">04 / BACKGROUND</span>
          <span className="section-note">Where the journey comes from</span>
        </div>

        <div className="background-grid">
          <h2>
            Different field.
            <br />
            <span className="text-muted">Connected thinking.</span>
          </h2>
          <div className="background-copy">
            <div className="background-entry">
              <span className="entry-label">ACADEMIC FOUNDATION</span>
              <h3>Natural Resources Management</h3>
              <p>Forestry · KNUST</p>
            </div>
            <div className="background-entry">
              <span className="entry-label">PRACTICAL EXPERIENCE</span>
              <h3>Environmental data & operations</h3>
              <p>
                Experience with seedling monitoring, field data collection,
                reporting and operational workflows.
              </p>
            </div>
            <div className="background-entry">
              <span className="entry-label">CURRENT DIRECTION</span>
              <h3>Software & quantitative engineering</h3>
              <p>
                Building practical skills in application development, data
                systems, Python and quantitative research.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-grid" aria-hidden="true" />
        <span className="section-label">05 / CONTACT</span>
        <div className="contact-content">
          <div className="contact-copy">
            <p className="contact-kicker">HAVE AN INTERESTING PROBLEM?</p>
            <h2>
              Let&apos;s build
              <br />
              <span>something meaningful.</span>
            </h2>
          </div>

          <div className="contact-methods" aria-label="Contact and social profiles">
            <a
              className="contact-method"
              href="https://www.linkedin.com/in/afagloalbertjnr/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method-label">PROFESSIONAL NETWORK</span>
              <span className="contact-method-name">LinkedIn ↗</span>
              <span className="contact-method-detail">Connect professionally</span>
            </a>

            <a
              className="contact-method"
              href="https://github.com/Lengman07"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method-label">CODE & PROJECTS</span>
              <span className="contact-method-name">GitHub ↗</span>
              <span className="contact-method-detail">Explore my work</span>
            </a>

            <a
              className="contact-method"
              href="https://www.instagram.com/afagloalbertjnr/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method-label">SOCIAL</span>
              <span className="contact-method-name">Instagram ↗</span>
              <span className="contact-method-detail">Follow along</span>
            </a>

            <a
              className="contact-method"
              href="https://wa.me/233592033195"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method-label">DIRECT MESSAGE</span>
              <span className="contact-method-name">WhatsApp ↗</span>
              <span className="contact-method-detail">+233 59 203 3195</span>
            </a>

            <a
              className="contact-method"
              href="tel:+233592033195"
            >
              <span className="contact-method-label">PHONE</span>
              <span className="contact-method-name">Call me ↗</span>
              <span className="contact-method-detail">+233 59 203 3195</span>
            </a>

            <a
              className="contact-method contact-email"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=afagloalbert%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method-label">EMAIL</span>
              <span className="contact-method-name">Send an email ↗</span>
              <span className="contact-method-detail">afagloalbert@gmail.com</span>
            </a>
          </div>
        </div>

        <p className="contact-location">BASED IN GHANA · OPEN TO GLOBAL OPPORTUNITIES</p>
      </section>

      <footer className="site-footer section-shell">
        <a className="footer-brand" href="#home">AFAGLO ALBERT JNR<span>.</span></a>
        <p>Designed with intent. Built with curiosity.</p>
        <div className="footer-links">
          <a href="https://github.com/Lengman07" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/in/afagloalbertjnr/" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href="#home">Back to top ↑</a>
        </div>
        <span className="copyright">© 2026 AFAGLO ALBERT JNR</span>
      </footer>
    </main>
  );
}
