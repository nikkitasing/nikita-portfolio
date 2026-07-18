import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" }
];

const skillGroups = [
  {
    title: "Frontend",
    items: ["React.js", "JavaScript ES6+", "Redux", "Tailwind CSS", "Responsive UI"]
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Python", "FastAPI basics", "REST APIs"]
  },
  {
    title: "Data and Auth",
    items: ["MySQL", "MongoDB", "JWT auth", "Role-based access", "API design"]
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Network security", "ML workflows", "CICIDS2017"]
  }
];

const projects = [
  {
    title: "NetDefender",
    kicker: "Network Intrusion Detection",
    stack: "Python, ML, FastAPI",
    body:
      "An end-to-end intrusion detection system built on CICIDS2017, with preprocessing, feature engineering, trained models, REST APIs, and a real-time replay client for traffic prediction.",
    points: ["Security-focused ML pipeline", "FastAPI prediction layer", "Real-time traffic replay"]
  },
  {
    title: "Task Management App",
    kicker: "Full-stack productivity system",
    stack: "MongoDB, Express.js, React.js, Node.js",
    body:
      "A MERN application for creating, updating, and organizing tasks with secure authentication, efficient data management, and role-based access control.",
    points: ["JWT-secured user flows", "RESTful Express APIs", "Responsive React interface"]
  }
];

const timeline = [
  {
    date: "2024 - 2026",
    title: "Master of Computer Applications",
    detail: "Computer Network and Cybersecurity, Galgotias University"
  },
  {
    date: "2021 - 2024",
    title: "Bachelor of Science",
    detail: "Gurugram University, Haryana"
  },
  {
    date: "Certifications",
    title: "Cisco CCNA and Full-Stack Foundations",
    detail:
      "CCNA Introduction to Networks, Coursera JavaScript/CSS/HTML, and Wipro TalentNext Java Full Stack."
  }
];

export default function Home() {
  return (
    <main>
      <header className="site-header" aria-label="Main navigation">
        <a className="brand-mark" href="#home" aria-label="Nikita Singh home">
          NS
        </a>
        <nav>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero section-shell" id="home">
        <div className="mesh mesh-one" aria-hidden="true" />
        <div className="mesh mesh-two" aria-hidden="true" />

        <Reveal className="hero-copy">
          <p className="eyebrow">Full-stack developer - Gurugram</p>
          <h1>Nikita Singh</h1>
          <p className="hero-lede">
            Building clean, secure, and scalable web products with React, Node.js,
            Python, and a cybersecurity-first engineering lens.
          </p>

          <div className="hero-actions" aria-label="Primary actions">
            <a className="button primary" href="#work">
              View projects
            </a>
            <a className="button ghost" href="/nikita-singh-resume.pdf" download>
              Download resume
            </a>
          </div>

          <div className="signal-row" aria-label="Portfolio highlights">
            <span>React UI</span>
            <span>REST APIs</span>
            <span>ML Security</span>
          </div>
        </Reveal>

        <Reveal className="portrait-wrap" delay={120}>
          <div className="portrait-card" aria-label="Portrait of Nikita Singh">
            <Image
              src="/nikita-portrait.webp"
              alt="Nikita Singh smiling in a studio portrait"
              width={616}
              height={914}
              priority
              sizes="(max-width: 900px) 82vw, 420px"
            />
            <div className="portrait-note">
              <span>Open to developer roles</span>
              <strong>MCA 2024 - 2026</strong>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section-shell about-grid" aria-label="About Nikita">
        <Reveal className="section-intro">
          <p className="eyebrow">Profile</p>
          <h2>A developer who enjoys the space where product craft meets secure systems.</h2>
        </Reveal>
        <Reveal className="about-copy" delay={80}>
          <p>
            Nikita is an aspiring software developer with hands-on experience
            across full-stack web development, API design, authentication, and
            machine-learning-backed security tooling.
          </p>
          <p>
            Her work combines polished React interfaces with reliable backend
            systems, grounded by a growing foundation in computer networks and
            cybersecurity.
          </p>
        </Reveal>
      </section>

      <section className="section-shell" id="work">
        <Reveal className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Featured projects</h2>
        </Reveal>

        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal className="project-card" delay={index * 90} key={project.title}>
              <p className="card-kicker">{project.kicker}</p>
              <h3>{project.title}</h3>
              <p className="stack">{project.stack}</p>
              <p>{project.body}</p>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell skills-section" id="skills">
        <Reveal className="section-heading">
          <p className="eyebrow">Toolkit</p>
          <h2>Modern web stack with a security-aware core.</h2>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-card" delay={index * 70} key={group.title}>
              <h3>{group.title}</h3>
              <div className="pill-cloud">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell journey-grid" id="journey">
        <Reveal className="section-intro">
          <p className="eyebrow">Journey</p>
          <h2>Learning path shaped by software, networks, and applied security.</h2>
        </Reveal>

        <div className="timeline">
          {timeline.map((item, index) => (
            <Reveal className="timeline-item" delay={index * 90} key={item.title}>
              <span>{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell contact-section" id="contact">
        <Reveal className="contact-card">
          <p className="eyebrow">Contact</p>
          <h2>Let us build something clean, useful, and secure.</h2>
          <div className="contact-links">
            <a href="mailto:itsnikitasingh02@gmail.com">itsnikitasingh02@gmail.com</a>
            <a href="tel:+919818239294">+91 98182 39294</a>
            <a href="https://github.com/nikkitasing" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/nikitasing/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
