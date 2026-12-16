import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Mail,
  ExternalLink,
  Award,
  BarChart3,
  Code2,
  Sun,
  Moon,
  BarChart, LineChart, ScatterChart, Sheet, Split, Search, PieChart, Workflow, Table, Database, TrendingUp, LayoutDashboard, MessagesSquare, Calculator, Network
} from "lucide-react";

import {
  profile,
  skills as originalSkills,
  projects,
  publications,
  credentials,
  experience,
  education
} from "./data/portfolio";

const navItems = [
  ["01", "The Prior", "#education"],
  ["02", "The Likelihood", "#experience"],
  ["03", "The Posterior", "#about"],
  ["04", "The Next Iteration", "#skills"],
  ["05", "Contact", "#contact"]
];


function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}



function SectionHeading({ number, title, description }) {
  const formulas = { "01": "P(F)", "02": "P(E | F)", "03": "P(F | E) = P(E | F)P(F) / P(E)", "04": "Posteriorₜ = Priorₜ₊₁" };
  const sectionNames = {
    "01": "THE PRIOR", "02": "THE LIKELIHOOD",
    "03": "THE POSTERIOR", "04": "THE NEXT ITERATION", "05": "CONTACT"
  };

  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {number && <p className="eyebrow">{number} / {sectionNames[number] || "PORTFOLIO"}</p>}
      <h2>{title}</h2>
      {formulas[number] && <p style={{ color: "var(--purple)", fontFamily: "monospace", fontSize: "16px" }}>{formulas[number]}</p>}
      {description && (
        <p className="section-description">{description}</p>
      )}
    </motion.div>
  );
}


// Animated experience pie chart — self-contained, no additional imports.
function ExperiencePie() {
  const segments = [
    { label: "FMCG", color: "#894969", path: "M120 120 L120 20 A100 100 0 1 1 20 120 Z" },
    { label: "Retail", color: "#B99AD6", path: "M120 120 L20 120 A100 100 0 0 1 120 20 Z" },
  ];

  return (
    <motion.aside
      className="experience-pie-overlay"
      aria-label="Illustrative industry experience: FMCG and Retail"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      style={{ flex: "0 1 260px", width: "100%", maxWidth: 260, margin: "20px auto", textAlign: "center" }}
    >
      <motion.h3
  className="experience-pie-title"
  variants={{
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 }
  }}
  transition={{ duration: 0.6 }}
>
  Sectors I've Worked In
</motion.h3>
      <motion.svg
        viewBox="0 0 240 240"
        role="img"
        aria-label="Animated pie chart representing FMCG and Retail experience"
        style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
        variants={{
          hidden: { opacity: 0, rotate: -35, scale: 0.8 },
          visible: { opacity: 1, rotate: 0, scale: 1 },
        }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {segments.map((segment, index) => (
          <motion.path
            key={segment.label}
            d={segment.path}
            fill={segment.color}
            stroke={segment.color}
            strokeWidth="1"
            variants={{
              hidden: { opacity: 0, scale: 0.4 },
              visible: { opacity: 1, scale: 1 },
            }}
            style={{ transformOrigin: "120px 120px" }}
            transition={{
              delay: 0.15 + index * 0.35,
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <title>{segment.label}</title>
          </motion.path>
        ))}
      </motion.svg>
      <motion.div
        className="experience-pie-legend"
        variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
        transition={{ delay: 1.1, duration: 0.6 }}
        style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 18, marginTop: 12, fontSize: 13 }}
      >
        {segments.map((segment) => (
          <span key={segment.label} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
            <span aria-hidden="true" style={{ width: 11, height: 11, borderRadius: "50%", background: segment.color }} />
            {segment.label}
          </span>
        ))}
      </motion.div>
    </motion.aside>
  );
}

const skills = originalSkills.map(group =>
  group.category === "Data Management" || group.category === "Data Management & Modeling"
    ? { ...group, category: "Data Management & Modeling", items: [...new Set([...group.items, "DAX", "TMDL"])] }
    : group
);

const skillIcons = {
  "DAX": [Calculator, "#d5a313"],
  "TMDL": [Network],
  "Power BI": [BarChart, "#d5a313"],
  "Google Data Studio (Looker)": [LineChart, "#4285f4"],
  "Tableau": [ScatterChart, "#e97627"],
  "Microsoft Excel": [Sheet, "#217346"],
  "A/B Testing": [Split],
  "Root Cause Analysis": [Search],
  "Market Research": [PieChart],
  "ETL": [Workflow],
  "Power Query": [Table, "#217346"],
  "SQL": [Database, "#397ca6"],
  "Sales Analytics": [TrendingUp],
  "KPI Dashboards": [LayoutDashboard],
  "Stakeholder Communication": [MessagesSquare],
  "Business Intelligence": [BarChart3]
};

function SkillsTicker() {
  const items = [...new Set(skills.flatMap(group => group.items))];
  const [paused, setPaused] = useState(false);
  return (
    <div className="toolkit-ticker">
      <span className="ticker-label">AREAS OF EXPERTISE</span>
      <div className="ticker-window">
        <div className="ticker-track" style={{ animationPlayState: paused ? "paused" : undefined }}>
          {[0, 1].map(copy => (
            <div className="ticker-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {items.map(item => <span key={item}>{item}<b aria-hidden="true">◆</b></span>)}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="ticker-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume ticker" : "Pause ticker"}>{paused ? "▶" : "Ⅱ"}</button>
    </div>
  );
}

function StaticSkills() {
  return (
    <Reveal>
      <h3 className="skills-title">Skills</h3>
      <div className="skills-grid static-skills">
        {skills.map((group, index) => (
          <article className="skill-card" key={group.category}>
            <span className="card-number">0{index + 1}</span>
            <h3>{group.category}</h3>
            <ul className="skill-icon-list">
              {group.items.map(item => {
                const [SkillIcon, color] = skillIcons[item] || [BarChart3];
                return (
                  <li key={item}>
                    <span className="skill-icon" style={{ color: color || "var(--purple)" }} aria-hidden="true">
                      <SkillIcon size={20} strokeWidth={1.8} />
                    </span>
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </Reveal>
  );
}

function AsciiWord({ word, color }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const mask = document.createElement("canvas");
    const m = mask.getContext("2d");
    if (!m) return;
    const font = "800 100px Manrope, Arial, sans-serif";
    let cells = [], width = 0, height = 126;
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const symbols = "@#01%&+Σπμσβ";
    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "bold 5px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const styles = getComputedStyle(canvas);
      const base = styles.getPropertyValue(color).trim();
      const accent = styles.getPropertyValue("--lavender").trim();
      for (const [x, y] of cells) {
        const flicker = !reduced.matches && Math.random() < 0.045;
        ctx.fillStyle = flicker ? accent : base;
        ctx.fillText(flicker ? symbols[Math.floor(Math.random() * symbols.length)] : "@", x, y);
      }
    }
    function setup() {
      if (disposed) return;
      m.font = font;
      width = Math.ceil(m.measureText(word).width) + 8;
      mask.width = width; mask.height = height;
      m.font = font;
      m.textBaseline = "alphabetic";
      m.fillText(word, 4, 96);
      const pixels = m.getImageData(0, 0, width, height).data;
      cells = [];
      for (let y = 3; y < height; y += 5) {
        for (let x = 3; x < width; x += 5) {
          if (pixels[(y * width + x) * 4 + 3] > 120) cells.push([x, y]);
        }
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      canvas.style.width = `${width / 100}em`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }
    setup();
    document.fonts?.ready.then(setup);
    const timer = window.setInterval(draw, 120);
    return () => { disposed = true; window.clearInterval(timer); };
  }, [word, color]);
  return <canvas ref={ref} aria-hidden="true" style={{ display: "block", maxWidth: "100%", maxHeight: "1.05em", objectFit: "contain", objectPosition: "left center", height: "auto" }} />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [nameHovered, setNameHovered] = useState(false);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "light";
  });

  const toggleTheme = () => {
    setTheme(currentTheme =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <div>
      <header className="navbar">
        <a href="#home" className="brand">
          FOTOUN<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([number, label, link]) => (
            <a
              key={number}
              href={link}
              onClick={() => setMenuOpen(false)}
            >
              <span>{number}</span> {label}
            </a>
          ))}
        </nav>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero page-width" id="home">
          <div className="math-overlay" aria-hidden="true">

  <span className="math-formula formula-1">
    Σ(xᵢ − μ)²
  </span>

  <span className="math-formula formula-2">
    y = β₀ + β₁x
  </span>


  <span className="math-formula formula-5">
    0.99
  </span>

  <span className="math-formula formula-6">
    σ² = Var(X)
  </span>

  <span className="math-formula formula-7">
    SELECT * FROM data;
  </span>

  <span className="math-formula formula-8">
    0,1
  </span>

  <span className="math-formula formula-9">
    n → ∞
  </span>
</div>
          <div className="hero-content">
            <Reveal>
              <p className="eyebrow">
                DATA ANALYTICS · BUSINESS INTELLIGENCE
              </p>

              <h1 aria-label={profile.name}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) setNameHovered(true);
                }}
                onPointerLeave={() => setNameHovered(false)}
                onPointerCancel={() => setNameHovered(false)}
                style={{ position: "relative" }}>
                <span aria-hidden="true" style={{ color: "inherit", visibility: nameHovered ? "hidden" : "visible" }}>
                  {profile.name.split(" ")[0]}
                  <br />
                  <span>{profile.name.split(" ").slice(1).join(" ")}</span>
                </span>
                {nameHovered && (
                  <span aria-hidden="true" style={{ position: "absolute", inset: 0, display: "grid", gridTemplateRows: "1fr 1fr", alignItems: "center", pointerEvents: "none" }}>
                    <AsciiWord word={profile.name.split(" ")[0]} color="--navy" />
                    <AsciiWord word={profile.name.split(" ").slice(1).join(" ")} color="--maroon" />
                  </span>
                )}
              </h1>

              <h2>{profile.title}</h2>

              <p className="hero-description">{profile.tagline}</p>

              <div className="hero-actions">
                <a href="#contact" className="button button-primary">
                  Get In Touch <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="social-links">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.43v6.31zM5.36 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.14 20.45H3.58V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                  </svg>
                </a>
<a
  href={profile.github}
  target="_blank"
  rel="noreferrer"
  aria-label="GitHub"
>
  <Code2 />
</a>

<a href="#contact" aria-label="Contact">
  <Mail />
</a>

</div>
</Reveal>
</div>

          <div className="hero-aside">
  <div className="hero-mark">F<span>.</span></div>

  <div
    className="hero-location"
    style={{
      // Keep your existing styles here
    }}
  >
    BASED IN JEDDAH, SAUDI ARABIA
  </div>

</div>
</section>
        <SkillsTicker />

        <section className="section page-width" id="education">
          <SectionHeading
              number="01"
              title="Where it all began."
              description="Before observing real-world data, every model starts with a baseline belief. This is mine."
            />

          <div className="timeline">
            {education.map((item, index) => (
              <Reveal key={index}>
                <article className="timeline-item">
                  <p className="eyebrow">{item.period}</p>
                  <h3>{item.degree}</h3>
                  <p className="organization">{item.institution}</p>
                  <p>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section section-tinted" id="experience">
  <div className="page-width">

    <SectionHeading
              number="02"
              title="Learning through experience."
              description="Real-world datasets, business constraints, and industry experience put theoretical assumptions to the test."
            />

    <div className="experience-layout" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px" }}>
      <div className="timeline" style={{ flex: "1 1 440px", minWidth: 0 }}>
        {experience.map((item, index) => (
          <Reveal key={index}>
            <article className="timeline-item">
              <div className="experience-content">
                <div className="experience-text">
                  <p className="eyebrow">{item.period}</p>
                  <h3>{item.title}</h3>
                  <p className="organization">{item.organization}</p>
                  {item.description && <p>{item.description}</p>}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <ExperiencePie />
</div>
</div>
</section>

        <section className="section page-width" id="about">
          <SectionHeading
              number="03"
              title="Turning knowledge into impact."
              description="Updating my academic foundation with hands-on industry evidence has shaped the analyst I am today."
            />
<Reveal>
  <div className="about-layout">
    <div className="about-copy">
      <p className="large-copy">
        <strong>{profile.introductionBold}</strong>
        <span className="intro-normal">
          {profile.introduction}
        </span>
      </p>

      <p>{profile.about}</p>
    </div>

    <div className="about-highlight">
      <span className="highlight-number"></span>
      <h3>Bridging the gap between academia and industry.</h3>
    </div>
  </div>
</Reveal>

        </section>

        <section className="section page-width" id="statistics">
          <SectionHeading
              title="Statistics"
              description="A snapshot of my analytical work and its outcomes."
            />

          <div className="kpi-grid">
            <Reveal>
              <article className="kpi-card">
                <div className="kpi-anim">
                  <div className="icon-bars">
                    <span style={{ height: "38%" }}></span>
                    <span style={{ height: "62%" }}></span>
                    <span style={{ height: "48%" }}></span>
                    <span style={{ height: "80%" }}></span>
                  </div>
                </div>
                <div className="kpi-value">3+</div>
                <div className="kpi-label">End-to-End Projects Built</div>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="kpi-card">
                <div className="kpi-anim">
                  <svg viewBox="0 0 44 44" width="44" height="44">
                    <circle
                      cx="22" cy="22" r="16"
                      fill="none"
                      stroke="var(--line)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="22" cy="22" r="16"
                      fill="none"
                      stroke="var(--purple)"
                      strokeWidth="8"
                      strokeDasharray="60 41"
                      transform="rotate(-90 22 22)"
                    >
                      <animate
                        attributeName="stroke-dasharray"
                        values="60 41;40 61;60 41"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </svg>
                </div>
                <div className="kpi-value">5M+</div>
                <div className="kpi-label">Rows Analyzed</div>
              </article>
            </Reveal>
<Reveal delay={0.2}>
  <article className="kpi-card">
    <div className="kpi-anim">
      <svg viewBox="0 0 44 44" width="44" height="44">
        <path
          d="M22 13 L8 29 M22 13 L36 29 M8 34 L36 34"
          fill="none"
          stroke="var(--navy)"
          strokeWidth="1.5"
        />
        <circle cx="22" cy="13" r="2.5" fill="var(--maroon)" />
        <circle cx="8" cy="29" r="2.5" fill="var(--purple)" />
        <circle cx="36" cy="29" r="2.5" fill="var(--lavender)" />
      </svg>
    </div>
    <div className="kpi-value">4+</div>
    <div className="kpi-label">Data Pipelines</div>
  </article>
</Reveal> 

            <Reveal delay={0.3}>
              <article className="kpi-card">
                <div className="kpi-anim">
                  <svg viewBox="0 0 44 44" width="44" height="44">
                    <rect
                      x="5" y="7" width="34" height="29" rx="3"
                      fill="none"
                      stroke="var(--maroon)"
                      strokeWidth="2"
                    />
                    <path
                      d="M5 14 H39"
                      fill="none"
                      stroke="var(--maroon)"
                      strokeWidth="2"
                    />
                    <circle cx="10" cy="10.5" r="1" fill="var(--purple)" />
                    <circle cx="14" cy="10.5" r="1" fill="var(--lavender)" />
                    <rect x="10" y="20" width="5" height="10" rx="1" fill="var(--purple)" />
                    <rect x="19" y="24" width="5" height="6" rx="1" fill="var(--lavender)" />
                    <rect x="28" y="17" width="5" height="13" rx="1" fill="var(--maroon)" />
                  </svg>
                </div>
                <div className="kpi-value">6+</div>
                <div className="kpi-label">Dashboards Built</div>
              </article>
            </Reveal>
          </div>
          {/* Decorative trend line */}
          <div
            aria-hidden="true"
            className="about-chart-motif"
            style={{
              width: "100%",
              minWidth: 0,
              height: "112px",
              marginTop: "3.5rem",
              overflow: "hidden",
              opacity: 0.42
            }}
          >
            <svg
              viewBox="0 0 1100 112"
              preserveAspectRatio="none"
              role="presentation"
              style={{ width: "100%", height: "100%", display: "block" }}
            >
              <defs>
                <linearGradient id="chartFade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--purple)" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="var(--purple)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 88 C75 84 95 70 150 76 S235 94 290 62 S380 73 430 48 S520 62 575 38 S665 53 720 29 S815 49 865 20 S965 40 1010 14 S1070 20 1100 8 L1100 112 L0 112 Z"
                fill="url(#chartFade)"
              />
              <path
                d="M0 88 C75 84 95 70 150 76 S235 94 290 62 S380 73 430 48 S520 62 575 38 S665 53 720 29 S815 49 865 20 S965 40 1010 14 S1070 20 1100 8"
                fill="none"
                stroke="var(--purple)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx="290" cy="62" r="3.5" fill="var(--purple)" />
              <circle cx="575" cy="38" r="3.5" fill="var(--purple)" />
              <circle cx="865" cy="20" r="3.5" fill="var(--purple)" />
              <circle cx="1010" cy="14" r="3.5" fill="var(--purple)" />
            </svg>
          </div>
        </section>

        <section className="section page-width" id="projects">
          <SectionHeading
            title="Selected Projects"
            description="A selection of dashboards and projects demonstrating my approach to data. I enjoy combining numbers with graphs and colors to have a memorable impact. Datasets used in these are publicly available. Dashboards I've built on Power BI won't be displayed due to confidentiality."
          />

          <div className="projects-list">
            {projects.map((project, index) => (
              <Reveal key={project.number} delay={index * 0.08}>
                <article className="project-row">
                  <span className="project-number">{project.number}</span>
                  <div className="project-content">
                    <p className="eyebrow">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="skill-tags">
                      {project.tools.map(tool => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>

                    {project.findings && (
                      <p className="project-findings">
                        <strong>Key insights:</strong> {project.findings}
                      </p>
                    )}

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        View Project <ExternalLink size={15} />
                      </a>
                    )}
                  </div>

                 <div className="project-preview">
  {(() => {
    const title = project.title.toLowerCase();

    let image = null;
    let caption = "";

    if (title.includes("epos")) {
      image =
        "https://public.tableau.com/static/images/Sa/SaudiArabiaEPOSDashboard/EPOSDahboard/1.png";
      caption = "Saudi Arabia EPOS";
    } else if (
      title.includes("restaurant") ||
      title.includes("taco") ||
      title.includes("sales dashboard")
    ) {
      image =
        "https://public.tableau.com/static/images/Le/LetsTacoboutSales/Dashboard1/1.png";
      caption = "Let's Taco 'bout Sales";
    }

    if (!image) return null;

    return (
      <a
        className="project-polaroid"
        href={project.link || "#projects"}
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${caption} dashboard`}
      >
        <div className="polaroid-photo">
          <img
            src={image}
            alt={`${caption} dashboard preview`}
            loading="lazy"
          />
        </div>

        <span className="polaroid-caption">
          {caption}
        </span>
      </a>
    );
  })()}
</div>
                </article>
              </Reveal>
            ))}
</div>

</section>

        <section className="section section-tinted" id="publications">
          <div className="page-width">
            <SectionHeading
              title="Publications"
              description="Research contributions."
            />

            <div className="publications-list">
              {publications.map(publication => (
                <Reveal key={publication.number}>
                  <article className="publication-row">
                    <span className="project-number">
                      {publication.number}
                    </span>

                    <div className="publication-content">
                      <p className="eyebrow">
                        {publication.organization} · {publication.year}
                      </p>
                      <h3>{publication.title}</h3>
                      <p>{publication.description}</p>
                      <a
                        href={publication.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        Read Publication <ExternalLink size={15} />
                      </a>
                    </div>

                    <div className="project-symbol">
                      <Award size={38} />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="skills">
          <div className="page-width">
            <SectionHeading
              number="04"
              title="Always evolving."
              description="Every posterior becomes the prior for the next iteration. The tools, techniques and analytical methods behind my work."
            />

          
            <StaticSkills />
          </div> {/* closes Skills page-width */}

        </section>

        <section className="section page-width" id="certifications">
          <SectionHeading
            title="Certifications & Achievements"
            description="Learning milestones."
          />

          <div className="credentials-list">
            {credentials.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.04}>
                <article className="credential-row">
                  <span className="credential-number">{item.number}</span>
                  <div className="credential-icon">
                    <Award size={22} />
                  </div>
                  <div className="credential-info">
                    <span className="eyebrow">{item.type}</span>
                    <h3>{item.title}</h3>
                    <p>{item.organization} · {item.year}</p>
                  </div>

                  {item.file && (
                    <a
                      href={item.file}
                      target="_blank"
                      rel="noreferrer"
                      className="credential-link"
                      aria-label="View certificate"
                    >
                      <ArrowUpRight />
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section page-width" id="contact">
  <SectionHeading
    number="05"
    title="Get In Touch"
  />

<Reveal>
  <div className="contact-form-wrapper">
    <h3>Let's connect.</h3>

    <p className="contact-form-description">
      Feel free to connect with me for professional
      discussions and collaboration.
    </p>
      <form
        className="contact-form"
        onSubmit={(event) => {
          event.preventDefault();

          const data = new FormData(event.currentTarget);

          const firstName = data.get("firstName");
          const lastName = data.get("lastName");
          const email = data.get("email");
          const subject = data.get("subject");
          const message = data.get("message");

          const body = `${message}\n\nBest regards,\n${firstName} ${lastName}\nEmail: ${email}`;

          window.location.href =
            `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }}
      >
        <div className="contact-form-row">
          <div className="contact-field">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              placeholder="First name"
              autoComplete="given-name"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              placeholder="Last name"
              autoComplete="family-name"
              required
            />
          </div>
        </div>

        <div className="contact-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="contact-field">
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="What would you like to discuss?"
            required
          />
        </div>

        <div className="contact-field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell me more..."
            rows={5}
            required
          />
        </div>

        <button type="submit" className="contact-send">
          Send Message 
        </button>

       
      </form>
    </div>
  </Reveal>
</section>
      </main>

      <footer className="footer page-width">
        <a href="#home" className="brand">
          FOTOUN<span>.</span>
        </a>
        <p>© {new Date().getFullYear()} Fotoun Shaqra. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
