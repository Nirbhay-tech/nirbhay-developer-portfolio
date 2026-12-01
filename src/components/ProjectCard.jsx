import { ArrowUpRight, Github } from "lucide-react";
import { motion } from "framer-motion";

function ProjectVisual({ type }) {
  if (type === "expense")
    return (
      <div className="visual visual-expense">
        <div className="mock-top">
          <span>expenseflow</span>
          <span className="mock-dot">•••</span>
        </div>
        <div className="mock-balance">
          <small>Total balance</small>
          <strong>₹ 24,580</strong>
          <i>↗ 12.8% this month</i>
        </div>
        <div className="mock-bars">
          <b style={{ height: "40%" }} />
          <b style={{ height: "72%" }} />
          <b style={{ height: "55%" }} />
          <b style={{ height: "90%" }} />
          <b style={{ height: "62%" }} />
          <b style={{ height: "78%" }} />
        </div>
      </div>
    );
  if (type === "insight")
    return (
      <div className="visual visual-insight">
        <div className="mock-top">
          <span>insightIQ / overview</span>
          <span className="mock-pill">LIVE DATA</span>
        </div>
        <div className="insight-kpis">
          <div>
            <small>Revenue</small>
            <b>₹8.42L</b>
          </div>
          <div>
            <small>Growth</small>
            <b>+18.6%</b>
          </div>
        </div>
        <svg
          viewBox="0 0 320 100"
          className="line-chart"
          role="img"
          aria-label="Decorative analytics trend chart"
        >
          <path
            d="M4 82 C35 76 36 58 68 65 S103 30 132 48 S172 60 198 30 S244 38 270 17 S299 22 316 5"
            fill="none"
            stroke="#f4a261"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M4 82 C35 76 36 58 68 65 S103 30 132 48 S172 60 198 30 S244 38 270 17 S299 22 316 5 L316 100 L4 100Z"
            fill="url(#chartFill)"
            opacity=".2"
          />
          <defs>
            <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#f4a261" />
              <stop offset="1" stopColor="#f4a261" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  return (
    <div className="visual visual-attrition">
      <div className="attrition-ring">
        <span>
          ML
          <br />
          MODEL
        </span>
      </div>
      <div className="attrition-lines">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="attrition-caption">DATA → FEATURES → PREDICTION</div>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <a
        className="project-visual-link"
        href={project.link}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title} GitHub`}
      >
        <ProjectVisual type={project.visual} />
        <span className="visual-open">
          <ArrowUpRight size={17} />
        </span>
      </a>
      <div className="project-info">
        <div className="project-meta">
          <span>
            {project.number} / {project.category}
          </span>
          <span className="project-status">
            <i /> PROJECT
          </span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <a
          className="text-link"
          href={project.link}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={16} /> View on GitHub <ArrowUpRight size={15} />
        </a>
      </div>
    </motion.article>
  );
}
