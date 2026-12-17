import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Database,
  ShieldCheck,
  Braces,
  Wrench,
  GraduationCap,
  BriefcaseBusiness,
  Menu,
  Terminal,
} from "lucide-react";
import Projects from "./components/Projects.jsx";
import "./styles.css";

const profile = {
  name: "Moustafa Mohammed",
  role: "Backend Developer",
  email: "mustafa.mohammed1350@gmail.com",
  github: "https://github.com/sasa1xe",
  linkedin: "https://www.linkedin.com/in/mustafa-mansur/",
};

const services = [
  {
    icon: Code2,
    title: "REST API Development",
    description:
      "Building structured RESTful APIs with Node.js and Express.js for web and mobile applications.",
  },
  {
    icon: Database,
    title: "Database Design & Integration",
    description:
      "Designing relational database structures and integrating them into backend applications.",
  },
  {
    icon: ShieldCheck,
    title: "Authentication & Authorization",
    description:
      "Implementing secure user authentication, password hashing, and role-based access control.",
  },
  {
    icon: Braces,
    title: "Validation & Error Handling",
    description:
      "Validating incoming data and building consistent error-handling flows for reliable APIs.",
  },
  {
    icon: Terminal,
    title: "API Testing & Documentation",
    description:
      "Testing endpoints and documenting API behavior to make frontend integration straightforward.",
  },
  {
    icon: Wrench,
    title: "Backend Bug Fixing",
    description:
      "Finding and fixing backend issues while improving code structure and maintainability.",
  },
];

const technologies = [
  "JavaScript",
  "Node.js",
  "Express.js",
  "Drizzle ORM",
  "Zod",
  "Bcrypt",
  "SQL",
  "Git",
  "GitHub",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Home">
          <span className="brand-mark">{"<"}</span> {profile.name.split(" ")[0]}
          <span className="brand-dot">.</span>
        </a>
        <nav className="desktop-nav">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href={`mailto:${profile.email}`}>
          Let's talk <ArrowUpRight size={16} />
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" /> Open to opportunities
            </div>
            <p className="hero-kicker">
              HELLO, I'M {profile.name.toUpperCase()}
            </p>
            <h1>
              I build the logic
              <br />
              behind <span>great products.</span>
            </h1>
            <p className="hero-description">
              I'm a {profile.role} focused on building reliable APIs, secure
              systems, and well-structured server-side applications with
              Node.js.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a
                className="button button-secondary"
                href={`mailto:${profile.email}`}
              >
                Get in touch <Mail size={16} />
              </a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Backend code illustration">
            <div className="visual-glow" />
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>server.js</span>
                <span className="window-status">● running</span>
              </div>
              <div className="code-content">
                <div>
                  <span className="line-no">01</span>
                  <span className="code-purple">const</span> express ={" "}
                  <span className="code-green">require</span>(
                  <span className="code-yellow">'express'</span>);
                </div>
                <div>
                  <span className="line-no">02</span>
                  <span className="code-purple">const</span> app = express();
                </div>
                <div className="code-blank">
                  <span className="line-no">03</span>
                </div>
                <div>
                  <span className="line-no">04</span>app.
                  <span className="code-blue">get</span>(
                  <span className="code-yellow">'/api'</span>, (req, res) =&gt;{" "}
                  {"{"}
                </div>
                <div>
                  <span className="line-no">05</span> res.
                  <span className="code-blue">status</span>(
                  <span className="code-orange">200</span>).
                  <span className="code-blue">json</span>({"{"}
                </div>
                <div>
                  <span className="line-no">06</span> message:{" "}
                  <span className="code-yellow">
                    'Building something useful'
                  </span>
                </div>
                <div>
                  <span className="line-no">07</span> {"}"});
                </div>
                <div>
                  <span className="line-no">08</span>
                  {"}"});
                </div>
                <div className="code-blank">
                  <span className="line-no">09</span>
                </div>
                <div>
                  <span className="line-no">10</span>app.
                  <span className="code-blue">listen</span>(
                  <span className="code-orange">3000</span>);
                  <span className="cursor">|</span>
                </div>
              </div>
              <div className="code-footer">
                <span>
                  <span className="status-dot" /> API status: ready
                </span>
                <span>Node.js</span>
              </div>
            </div>
            <div className="floating-tag tag-top">
              <span className="tag-icon">
                <Code2 size={16} />
              </span>
              <span>
                <b>Clean code</b>
                <small>Built with purpose</small>
              </span>
            </div>
            <div className="floating-tag tag-bottom">
              <span className="tag-icon tag-icon-blue">
                <Database size={16} />
              </span>
              <span>
                <b>Reliable APIs</b>
                <small>Designed to work</small>
              </span>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span /> Scroll to explore
          </a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT ME"
            title="A little about my journey"
            description="From learning the fundamentals to building practical backend applications."
          />
          <div className="about-grid">
            <div className="about-lead">
              <h3>
                Turning curiosity
                <br />
                into <span>code.</span>
              </h3>
              <p>
                I'm a Computer Science student at Ain Shams University, with a
                growing passion for Backend Development and the engineering
                behind modern applications.
              </p>
            </div>
            <div className="about-story">
              <p>
                My journey started with a curiosity about how applications work
                behind the scenes. I wanted to understand more than what users
                see — how data is handled, how systems communicate, and how
                different pieces come together to create a working product.
              </p>
              <p>
                That curiosity led me to pursue a Backend Development Diploma at
                EraaSoft, where I focused on Node.js and worked on practical
                backend applications.
              </p>
              <p>
                One of the projects I built was a Blog API using Express.js,
                Drizzle ORM, Zod, and Bcrypt. Through this experience, I worked
                with API development, database integration, data validation, and
                authentication.
              </p>
              <p>
                Today, I'm focused on taking what I've learned further: writing
                cleaner code, solving real development problems, and building
                backend systems that are reliable, maintainable, and useful.
              </p>
              <p>
                I'm always looking for opportunities to learn, collaborate, and
                turn ideas into working software.
              </p>
            </div>
          </div>
          <div className="milestones">
            <div className="milestone">
              <GraduationCap size={20} />
              <div>
                <b>Ain Shams University</b>
                <span>Faculty of Computers and Information</span>
              </div>
            </div>
            <div className="milestone">
              <BriefcaseBusiness size={20} />
              <div>
                <b>EraaSoft</b>
                <span>Backend Development Diploma — Node.js</span>
              </div>
            </div>
          </div>
        </section>

        <section className="services section-block" id="services">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="02 / SERVICES"
              title="How I can help"
              description="Practical backend services for products that need a reliable foundation."
            />
            <div className="service-grid">
              {services.map(({ icon: Icon, title, description }, index) => (
                <article className="service-card" key={title}>
                  <div className="service-card-top">
                    <span className="service-icon">
                      <Icon size={20} />
                    </span>
                    <span className="card-number">0{index + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <SectionHeading
            eyebrow="03 / TECH STACK"
            title="Tools I work with"
            description="The technologies I use to build and maintain backend applications."
          />
          <div className="skills-layout">
            <div className="skills-intro">
              <h3>
                Focused on the
                <br />
                <span>backend.</span>
              </h3>
              <p>
                I value choosing the right tool for the problem, understanding
                how it works, and using it to build maintainable solutions.
              </p>
            </div>
            <div className="tech-list">
              {technologies.map((tech, i) => (
                <span className="tech-pill" key={tech}>
                  <i>{String(i + 1).padStart(2, "0")}</i>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-block" id="projects">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="04 / SELECTED WORK"
              title="Projects that put ideas to work"
              description="Filter by technology or search — each card links to the source code on GitHub."
            />
            <Projects />
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div>
              <span className="eyebrow">05 / GET IN TOUCH</span>
              <h2>
                Have a project
                <br />
                in mind?
              </h2>
              <p>
                I'm open to freelance opportunities, collaborations, and junior
                backend roles. Let's talk about what you're building.
              </p>
            </div>
            <div className="contact-actions">
              <a
                className="button button-light"
                href={`mailto:${profile.email}`}
              >
                Let's work together <ArrowUpRight size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> Connect on LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> Explore GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home">
          <span className="brand-mark">{"<"}</span> {profile.name.split(" ")[0]}
          <span className="brand-dot">.</span>
        </a>
        <span>Designed & built with care.</span>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
