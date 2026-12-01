import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Layers3,
  Terminal,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";
import SectionHeading from "./components/SectionHeading";
import ProjectCard from "./components/ProjectCard";
import { projects } from "./data/projects";

const skills = [
  {
    title: "Programming",
    icon: Code2,
    items: ["C++", "Java", "Python", "JavaScript", "SQL"],
  },
  { title: "Frontend", icon: Layers3, items: ["HTML5", "CSS3", "React.js"] },
  {
    title: "Backend & APIs",
    icon: Terminal,
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "CRUD"],
  },
  {
    title: "Databases & Tools",
    icon: Database,
    items: ["MongoDB", "PostgreSQL", "Git", "GitHub", "Postman"],
  },
];

const email = "nirbhayruhela0001@gmail.com";
const nav = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Contact", "contact"],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site-shell">
      <div className="grain" />
      <header className="header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            N<span>.</span>
          </span>
          <span className="brand-name">
            NIRBHAY
            <br />
            <small>SOFTWARE DEVELOPER</small>
          </span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href={`mailto:${email}`} onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div
              className="availability"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="pulse" /> OPEN TO SOFTWARE DEVELOPMENT
              OPPORTUNITIES
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              Building digital
              <br />
              <em>things that matter.</em>
            </motion.h1>
            <motion.p
              className="hero-lead"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              I'm <strong>Nirbhay</strong>, a final-year Computer Science
              student who enjoys turning ideas into useful web applications,
              APIs and data-driven products.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDown size={16} />
              </a>
              <a
                className="button button-quiet"
                href="/Nirbhay-Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <Download size={16} /> View resume
              </a>
              <a className="button button-quiet" href={`mailto:${email}`}>
                Get in touch <ArrowUpRight size={16} />
              </a>
            </motion.div>
            <div className="hero-socials">
              <a
                href="https://github.com/Nirbhay-tech"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/Nirbhay"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn
              </a>
              <span>
                <MapPin size={16} /> Modinagar, India
              </span>
            </div>
          </div>
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun">
              <span>N</span>
            </div>
            <div className="art-label label-top">
              CREATIVE THINKING <b>✳</b>
            </div>
            <div className="art-label label-bottom">
              <span>CODE</span>
              <i>×</i>
              <span>CREATE</span>
              <i>×</i>
              <span>ITERATE</span>
            </div>
            <div className="art-sticker">
              BUILD
              <br />
              WITH
              <br />
              <strong>INTENT.</strong>
            </div>
          </motion.div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="about-section section-wrap" id="about">
          <SectionHeading
            eyebrow="01 / A LITTLE ABOUT ME"
            title="Curious by nature.<br/>Developer by practice."
          />
          <div className="about-grid">
            <div className="about-main">
              <p className="big-copy">
                I like solving practical problems with technology — from
                building smooth user interfaces to designing APIs and working
                with data.
              </p>
              <p>
                My focus is on full-stack web development and backend
                engineering. I enjoy learning how products work end-to-end,
                writing understandable code, and improving an idea through
                iteration.
              </p>
              <p>
                Currently completing my B.Tech in Computer Science & Engineering
                at Dr. K.N. Modi Institute of Engineering and Technology
                (2023–2027).
              </p>
            </div>
            <div className="about-facts">
              <div>
                <span>01</span>
                <b>Problem solving</b>
                <small>Breaking complex tasks into clear steps.</small>
              </div>
              <div>
                <span>02</span>
                <b>Building projects</b>
                <small>Learning by creating practical applications.</small>
              </div>
              <div>
                <span>03</span>
                <b>Always learning</b>
                <small>Exploring tools and modern development practices.</small>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <SectionHeading
            eyebrow="02 / MY TOOLKIT"
            title="Tools I work with."
            text="A growing toolkit for building full-stack applications and solving problems."
          />
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, i) => (
              <motion.div
                className="skill-card"
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="skill-card-head">
                  <span className="skill-icon">
                    <Icon size={19} />
                  </span>
                  <span className="skill-index">0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <div className="tag-list">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="learning-note">
            <Sparkles size={17} />
            <span>
              <b>Currently growing:</b> Data Structures & Algorithms, advanced
              JavaScript, backend architecture, testing and deployment.
            </span>
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <div className="projects-heading">
            <SectionHeading
              eyebrow="03 / SELECTED WORK"
              title="Projects with a purpose."
              text="A few things I've been building and learning from."
            />
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={index}
              />
            ))}
          </div>
        </section>

        <section className="education-section section-wrap" id="education">
          <SectionHeading
            eyebrow="04 / THE JOURNEY"
            title="Learning is part of the work."
          />
          <div className="education-row">
            <div className="edu-year">2023 — 2027</div>
            <div className="edu-content">
              <h3>B.Tech — Computer Science & Engineering</h3>
              <p>
                Dr. K.N. Modi Institute of Engineering and Technology ·
                Modinagar
              </p>
              <span>Expected graduation: 2027</span>
            </div>
            <div className="edu-score">
              78%<small>REPORTED</small>
            </div>
          </div>
          <div className="certs">
            <span className="eyebrow">CERTIFICATIONS & PRACTICE</span>
            <div className="cert-list">
              <span>HackerRank · SQL Intermediate</span>
              <span>HackerRank · Java Basic</span>
              <span>LeetCode · SQL 50</span>
              <span>NPTEL · Programming with Generative AI</span>
              <span>TBI KIET · AI/ML Domain Internship</span>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-decoration">
              LET'S
              <br />
              <em>BUILD.</em>
            </div>
            <div className="contact-content">
              <span className="eyebrow">05 / HAVE A PROJECT IN MIND?</span>
              <h2>
                Let's make
                <br />
                <em>something useful.</em>
              </h2>
              <p>
                I'm open to entry-level software development opportunities,
                internships and collaborations. Have an opportunity or just want
                to connect? My inbox is open.
              </p>
              <a
                className="button button-primary"
                href={`mailto:${email}?subject=Let's%20connect`}
              >
                Say hello <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a href="#home" className="footer-brand">
          N<span>.</span>
        </a>
        <span>
          © {new Date().getFullYear()} Nirbhay Ruhela. Built with curiosity.
        </span>
        <div>
          <a
            href="https://github.com/Nirbhay-tech"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/Nirbhay"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href={`mailto:${email}`}>Email</a>
        </div>
      </footer>
    </div>
  );
}
