import { useState, useEffect, useRef, useCallback } from "react";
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
  ["", "Contact", "#contact"]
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
  const formulas = {
    "01": "P(Foundation)",
    "02": "P(Data | Foundation)",
    "03": "P(Foundation | Data) = P(Data | Foundation) × P(Foundation) / P(Data)",
    "04": "Posteriorₜ = Priorₜ₊₁"
  };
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
      {formulas[number] && <p style={{ color: "var(--purple)", fontFamily: "monospace", fontSize: "16px", lineHeight: 1.6, overflowWrap: "anywhere" }}>{formulas[number]}</p>}
      {description && (
        <p className="section-description">{description}</p>
      )}
    </motion.div>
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

// Confirmed employers are listed explicitly so future job entries do not
// automatically imply that a skill was used at a new company.
const confirmedAnalyticsEmployers = [
  "Beiersdorf",
  "L’Oréal",
  "Unilever",
  "Panda Retail Company – Savola Group"
];

// Unconfirmed skills retain their earlier application descriptions.
const skillEvidence = {
  "Power BI": {
    locations: confirmedAnalyticsEmployers
  },
  "Tableau": {
    locations: ["Personal Projects"]
  },
  "Microsoft Excel": {
    locations: confirmedAnalyticsEmployers
  },
  "A/B Testing": {
    application: "Comparing alternatives and assessing differences with statistical evidence."
  },
  "Root Cause Analysis": {
    application: "Investigating the factors behind changes in performance."
  },
  "Market Research": {
    application: "Exploring markets, customer behavior and commercial trends."
  },
  "ETL": {
    application: "Extracting, transforming and loading data for analysis."
  },
  "Power Query": {
    application: "Cleaning, reshaping and combining data for repeatable reporting."
  },
  "SQL": {
    application: "Querying, joining and aggregating structured data."
  },
  "DAX": {
    application: "Creating business measures for growth, variance and year-over-year comparisons."
  },
  "TMDL": {
    application: "Defining and managing tabular semantic-model metadata."
  },
  "Sales Analytics": {
    application: "Understanding sales performance, channels and forecast tracking.",
    context: "Sales and sell-out reporting across Modern Trade, Pharmacy and Traditional Trade."
  },
  "KPI Dashboards": {
    application: "Visualizing key indicators to monitor business performance.",
    context: "Public Tableau dashboards and Power BI dashboards."
  },
  "Stakeholder Communication": {
    application: "Communicating requirements, analytical findings and insights to business audiences."
  },
  "Business Intelligence": {
    application: "Turning data into reports that support decision-making.",
    context: "Sales reporting, channel analysis and dashboard development."
  }
};

// The evidence lives inside the skill tile; a clip-path wipes across it.
const skillEvidenceStyles = `
.static-skills .skill-icon-list { gap: 10px; }
.static-skills .skill-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(100px, auto);
  align-items: stretch;
  gap: 0;
  position: relative;
  min-width: 0;
  border: 1px solid var(--border-color, #e9e5eb);
  border-radius: 7px;
  overflow: hidden;
  isolation: isolate;
}
.static-skills .skill-row:focus-within {
  outline: 2px solid var(--lavender, #a78bb9);
  outline-offset: 3px;
}
.skill-row .skill-face {
  grid-area: 1 / 1;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
  padding: 13px 16px;
  border: 0;
  background: var(--card-bg, #fff);
  color: var(--text-main, #172440);
  font: inherit;
  text-align: left;
}
button.skill-face { cursor: pointer; }
.skill-face:focus-visible { outline: none; }
.skill-row .skill-label { min-width: 0; overflow-wrap: anywhere; }
.skill-row .skill-evidence {
  grid-area: 1 / 1;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 14px 16px;
  background: #773e59;
  color: #faf9fb;
  text-align: left;
  font-size: 12px;
  line-height: 1.55;
  clip-path: inset(0 100% 0 0);
  visibility: hidden;
  pointer-events: none;
  transition: clip-path .42s cubic-bezier(.22,1,.36,1), visibility 0s linear .42s;
}
[data-theme="dark"] .skill-row .skill-evidence { background: #56364f; }
.skill-row[data-revealed="true"] .skill-evidence {
  clip-path: inset(0 0 0 0);
  visibility: visible;
  transition: clip-path .42s cubic-bezier(.22,1,.36,1), visibility 0s;
}
.skill-evidence-label {
  display: block;
  margin: 0 0 5px;
  font-size: 10px;
  line-height: 1.3;
  font-weight: 700;
  color: #f0d8ef;
  text-transform: uppercase;
  letter-spacing: .85px;
}
.skill-evidence p { margin: 0; font-size: 12px; line-height: 1.55; color: inherit; }
.skill-evidence .skill-evidence-companies { font-weight: 600; overflow-wrap: anywhere; }
.skill-evidence .skill-evidence-context { margin-top: 4px; color: #f0d8ef; }
.skill-evidence-links { display: grid; gap: 4px; margin-top: 6px; }
.skill-evidence-links a {
  display: flex;
  align-items: center;
  gap: 5px;
  width: fit-content;
  max-width: 100%;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.skill-row[data-revealed="true"] .skill-evidence-links a { pointer-events: auto; }
.skill-evidence-links a:hover { color: #f0d8ef; }
.skill-evidence-links a:focus-visible { outline: 1px dashed #f0d8ef; outline-offset: 2px; }
.skill-evidence-links svg { flex-shrink: 0; }
@media (max-width: 600px) {
  .skill-row .skill-face, .skill-row .skill-evidence { padding: 12px; }
  .static-skills .skill-row { grid-template-rows: minmax(104px, auto); }
}
@media (prefers-reduced-motion: reduce) {
  .skill-row .skill-evidence, .skill-row[data-revealed="true"] .skill-evidence { transition: none; }
}
`;

function SkillEvidenceItem({ item, id }) {
  const [revealed, setRevealed] = useState(false);
  const faceRef = useRef(null);
  const [SkillIcon, color] = skillIcons[item] || [BarChart3];
  const evidence = skillEvidence[item];
  const related = evidence?.projects
    ? projects.filter(project => project.tools?.includes(item))
    : [];
  const hasContext = Boolean(evidence?.locations?.length || evidence?.context || related.length);
  const faceContent = (
    <>
      <span className="skill-icon" style={{ color: color || "var(--purple)" }} aria-hidden="true">
        <SkillIcon size={20} strokeWidth={1.8} />
      </span>
      <span className="skill-label">{item}</span>
    </>
  );

  if (!evidence) return <li className="skill-row"><div className="skill-face">{faceContent}</div></li>;

  return (
    <li
      className="skill-row"
      data-revealed={revealed ? "true" : undefined}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") setRevealed(true);
      }}
      onPointerLeave={event => {
        if (event.pointerType === "mouse" &&
            !event.currentTarget.contains(document.activeElement?.matches(":focus-visible") ? document.activeElement : null)) {
          setRevealed(false);
        }
      }}
      onFocusCapture={event => {
        if (event.target.matches(":focus-visible")) setRevealed(true);
      }}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setRevealed(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          if (event.target !== faceRef.current) faceRef.current?.focus();
          setRevealed(false);
        }
      }}
    >
      <button
        ref={faceRef}
        type="button"
        className="skill-face"
        aria-expanded={revealed}
        aria-controls={id}
        onClick={event => {
          if (event.detail === 0 ||
              event.nativeEvent.pointerType === "touch" ||
              event.nativeEvent.pointerType === "pen" ||
              !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            setRevealed(value => !value);
          } else {
            setRevealed(true);
          }
        }}
      >
        {faceContent}
      </button>
      <div className="skill-evidence" id={id} aria-hidden={!revealed}>
        <span className="skill-evidence-label">{hasContext ? "Where I used this skill" : "Application"}</span>
        {evidence.locations?.length ? (
          <p className="skill-evidence-companies">{evidence.locations.join(" · ")}</p>
        ) : <p>{evidence.application}</p>}
        {evidence.context && <p className="skill-evidence-context">{evidence.context}</p>}
        {related.length > 0 && (
          <div className="skill-evidence-links">
            {related.map(project => project.link ? (
              <a href={project.link} target="_blank" rel="noreferrer" key={project.number} tabIndex={revealed ? 0 : -1}>
                {project.title}<ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ) : <span key={project.number}>{project.title}</span>)}
          </div>
        )}
      </div>
    </li>
  );
}

const skillModelStyles = `
/* Connected skill tables inspired by a data-model workspace. */
.skill-model {
  --model-gap: 24px;
  --model-hub-size: 116px;
  --model-port-offset: 27px;
  --model-link: var(--lavender);
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--model-hub-size) minmax(0, 1fr);
  grid-template-rows: auto 62px auto;
  gap: var(--model-gap);
  position: relative;
  isolation: isolate;
}
.skill-model .skill-model-node {
  --branch-color: var(--model-link);
  min-width: 0;
  min-height: 0;
  padding: 0;
  border: 1px solid var(--border-color);
  border-radius: 9px;
  background: var(--card-bg);
  box-shadow: 0 4px 18px rgba(23, 36, 64, .045);
  transition: border-color .2s, box-shadow .2s;
  position: relative;
}
.skill-model .skill-model-node:hover,
.skill-model .skill-model-node:focus-within {
  --branch-color: var(--maroon);
  transform: none;
  border-color: var(--maroon);
  box-shadow: 0 5px 22px rgba(112, 82, 126, .12);
  z-index: 2;
}
.skill-model-node[data-model-slot="0"] { grid-column: 1; grid-row: 1; align-self: end; }
.skill-model-node[data-model-slot="1"] { grid-column: 3; grid-row: 1; align-self: end; }
.skill-model-node[data-model-slot="2"] { grid-column: 1; grid-row: 3; align-self: start; }
.skill-model-node[data-model-slot="3"] { grid-column: 3; grid-row: 3; align-self: start; }
/* Orthogonal relationships attach to a port on each table and meet the hub. */
.skill-model .skill-model-node::after,
.skill-model .skill-model-node::before {
  content: "";
  position: absolute;
  pointer-events: none;
  transition: border-color .2s, background-color .2s;
  box-sizing: border-box;
}
.skill-model .skill-model-node::after {
  width: calc(var(--model-gap) + var(--model-hub-size) / 2 + 1px);
  height: calc(var(--model-port-offset) + var(--model-gap) + 1px);
  border: 0 solid var(--branch-color);
}
.skill-model-node[data-model-slot="0"]::after,
.skill-model-node[data-model-slot="1"]::after {
  bottom: calc(-1 * var(--model-gap) - 1px);
  border-top-width: 1.5px;
}
.skill-model-node[data-model-slot="2"]::after,
.skill-model-node[data-model-slot="3"]::after {
  top: calc(-1 * var(--model-gap) - 1px);
  border-bottom-width: 1.5px;
}
.skill-model-node[data-model-slot="0"]::after,
.skill-model-node[data-model-slot="2"]::after {
  left: 100%;
  border-right-width: 1.5px;
}
.skill-model-node[data-model-slot="1"]::after,
.skill-model-node[data-model-slot="3"]::after {
  right: 100%;
  border-left-width: 1.5px;
}
.skill-model-node[data-model-slot="0"]::after { border-top-right-radius: 10px; }
.skill-model-node[data-model-slot="1"]::after { border-top-left-radius: 10px; }
.skill-model-node[data-model-slot="2"]::after { border-bottom-right-radius: 10px; }
.skill-model-node[data-model-slot="3"]::after { border-bottom-left-radius: 10px; }
.skill-model .skill-model-node::before {
  width: 9px;
  height: 9px;
  background: var(--card-bg);
  border: 2px solid var(--branch-color);
  border-radius: 50%;
  z-index: 3;
}
.skill-model-node[data-model-slot="0"]::before,
.skill-model-node[data-model-slot="1"]::before { bottom: calc(var(--model-port-offset) - 4px); }
.skill-model-node[data-model-slot="2"]::before,
.skill-model-node[data-model-slot="3"]::before { top: calc(var(--model-port-offset) - 4px); }
.skill-model-node[data-model-slot="0"]::before,
.skill-model-node[data-model-slot="2"]::before { right: -5px; }
.skill-model-node[data-model-slot="1"]::before,
.skill-model-node[data-model-slot="3"]::before { left: -5px; }
.skill-model-hub {
  grid-column: 2;
  grid-row: 2;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border: 1px solid #70527e;
  border-radius: 9px;
  background: #172440;
  color: #f5f1f8;
  font-family: Manrope, sans-serif;
  font-size: 12px;
  font-weight: 700;
  position: relative;
  z-index: 4;
  box-shadow: 0 3px 14px rgba(23,36,64,.14);
}
.skill-model-hub svg { color: #c1a4d0; }
[data-theme="dark"] .skill-model-hub { background: #29334a; border-color: #a78bb9; }
.skill-model-header {
  background: #70527e;
  color: #fff;
  padding: 13px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 8px 8px 0 0;
}
.skill-model-header svg { flex-shrink: 0; opacity: .85; }
[data-theme="dark"] .skill-model-header { background: #493653; }
.skill-model .skill-model-node .skill-model-header h3 {
  color: #fff;
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
}
.skill-model .skill-icon-list { gap: 0; padding: 4px 0; }
.skill-model .skill-row {
  grid-template-rows: minmax(62px, auto);
  border: 0;
  border-bottom: 1px solid var(--border-color);
  border-radius: 0;
  margin: 0;
}
.skill-model .skill-row:last-child { border-bottom: 0; }
.skill-model .skill-row:focus-within { outline-offset: -2px; }
.skill-model .skill-face,
.skill-model .skill-evidence { padding: 10px 15px; }
.skill-model .skill-face { gap: 11px; }
.skill-model .skill-label { font-size: 13px; }
.skill-model .skill-icon { width: 32px; height: 32px; border-radius: 5px; }
.skill-model .skill-icon svg { width: 18px; height: 18px; }
.skill-model .skill-evidence { font-size: 12px; }
.skill-model .skill-evidence-label { margin-bottom: 3px; font-size: 9px; }
@media (max-width: 820px) {
  .skill-model {
    --model-gap: 17px;
    padding-left: 24px;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
    gap: var(--model-gap);
  }
  .skill-model::before {
    content: "";
    position: absolute;
    top: 27px;
    bottom: 28px;
    left: 7px;
    border-left: 1.5px solid var(--model-link);
    pointer-events: none;
  }
  .skill-model .skill-model-hub {
    grid-column: 1;
    grid-row: 1;
    justify-self: start;
    flex-direction: row;
    gap: 9px;
    padding: 12px 18px;
    min-height: 54px;
  }
  .skill-model-hub::after {
    content: "";
    position: absolute;
    right: 100%;
    top: 50%;
    width: 17px;
    border-top: 1.5px solid var(--model-link);
    pointer-events: none;
  }
  .skill-model .skill-model-node { grid-column: 1; grid-row: auto; align-self: stretch; }
  .skill-model .skill-model-node::after {
    top: 25px;
    right: 100%;
    bottom: auto;
    left: auto;
    width: 17px;
    height: 0;
    border: 0;
    border-top: 1.5px solid var(--branch-color);
    border-radius: 0;
  }
  .skill-model .skill-model-node::before {
    top: 21px;
    bottom: auto;
    left: -5px;
    right: auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  .skill-model .skill-model-node,
  .skill-model .skill-model-node::before,
  .skill-model .skill-model-node::after { transition: none; }
}
`;

function StaticSkills() {
  const groupIcons = [BarChart3, PieChart, Database, LayoutDashboard];
  return (
    <Reveal>
      <style>{skillEvidenceStyles + skillModelStyles}</style>
      <div className="static-skills skill-model" role="group" aria-label="Skills data model">
        <div className="skill-model-hub">
          <Network size={21} aria-hidden="true" />
          <span>Analytics</span>
        </div>
        {skills.map((group, index) => {
          const GroupIcon = groupIcons[index] || Database;
          return (
            <article className="skill-card skill-model-node" data-model-slot={index} key={group.category}>
              <header className="skill-model-header">
                <GroupIcon size={19} strokeWidth={1.7} aria-hidden="true" />
                <h3>{group.category}</h3>
              </header>
              <ul className="skill-icon-list">
                {group.items.map((item, itemIndex) => (
                  <SkillEvidenceItem
                    item={item}
                    key={item}
                    id={`skill-evidence-${index}-${itemIndex}`}
                  />
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Reveal>
  );
}

function AsciiLetter({ letter, color }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    if (!hovered) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.ceil(rect.width), h = Math.ceil(rect.height);
    if (!w || !h) return;
    const style = getComputedStyle(canvas.parentElement);
    const mask = document.createElement("canvas");
    mask.width = w; mask.height = h;
    const m = mask.getContext("2d");
    m.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    m.textAlign = "center";
    m.textBaseline = "alphabetic";
    const metrics = m.measureText(letter);
    const baseline = (h - metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2 + metrics.fontBoundingBoxAscent;
    m.fillText(letter, w / 2, Number.isFinite(baseline) ? baseline : h * .8);
    const pixels = m.getImageData(0, 0, w, h).data;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.ceil(w * dpr); canvas.height = Math.ceil(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const step = Math.max(3, parseFloat(style.fontSize) / 20);
    const symbols = "@#01%&+Σπμσβ";
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `bold ${step}px monospace`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          if (pixels[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] < 120) continue;
          const flicker = Math.random() < .08;
          ctx.fillStyle = style.getPropertyValue(flicker ? "--lavender" : color).trim();
          ctx.fillText(flicker ? symbols[Math.floor(Math.random() * symbols.length)] : "@", x, y);
        }
      }
    }
    draw();
    const timer = window.setInterval(draw, 100);
    return () => window.clearInterval(timer);
  }, [hovered, letter, color]);
  return (
    <span aria-hidden="true" onPointerEnter={event => {
      if (event.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setHovered(true);
    }} onPointerLeave={() => setHovered(false)} onPointerCancel={() => setHovered(false)}
      style={{ position: "relative", display: "inline-block", color: `var(${color})`, letterSpacing: "inherit", whiteSpace: "pre" }}>
      <span style={{ color: "inherit", display: "block", clipPath: hovered ? "inset(0 0 0 100%)" : "inset(0 0 0 0)", transition: "clip-path 180ms ease" }}>{letter}</span>
      <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", clipPath: hovered ? "inset(0 0 0 0)" : "inset(0 100% 0 0)", transition: "clip-path 180ms ease" }} />
    </span>
  );
}

function AsciiWord({ word, color }) {
  return <span style={{ color: `var(${color})`, whiteSpace: "nowrap" }}>{Array.from(word).map((letter, i) => <AsciiLetter key={i} letter={letter} color={color} />)}</span>;
}

// A subtle, real-time coordinate field in the hero. All drawing stays off the
// document's interactive layer, so links and the individual ASCII letters work normally.
function AnalyticalField({ heroRef, theme }) {
  const fieldRef = useRef(null);
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const field = fieldRef.current;
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!hero || !field || !canvas || !cursor || !label) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const formulas = Array.from(field.querySelectorAll(".math-formula"));
    let width = 0, height = 0, pointer = null, frame = 0;
    let points = [];
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

    function draw() {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      const styles = getComputedStyle(document.documentElement);
      const ink = styles.getPropertyValue("--purple").trim();
      const accent = styles.getPropertyValue("--maroon").trim();
      const active = pointer && fine.matches && !reduced.matches;
      for (const point of points) {
        let x = point.x, y = point.y, distance = Infinity;
        if (active) {
          const dx = x - pointer.x, dy = y - pointer.y;
          distance = Math.hypot(dx, dy);
          if (distance < 120) {
            const force = (120 - distance) * 0.24;
            x += dx / Math.max(distance, 1) * force;
            y += dy / Math.max(distance, 1) * force;
            ctx.globalAlpha = (1 - distance / 120) * 0.24;
            ctx.strokeStyle = accent;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = active && distance < 120 ? 0.55 : 0.16;
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(x, y, active && distance < 120 ? 2 : 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (const formula of formulas) {
        let tx = 0, ty = 0;
        if (active) {
          const dx = formula.offsetLeft + formula.offsetWidth / 2 - pointer.x;
          const dy = formula.offsetTop + formula.offsetHeight / 2 - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 150) {
            const force = (150 - distance) * 0.25;
            tx = dx / Math.max(distance, 1) * force;
            ty = dy / Math.max(distance, 1) * force;
          }
        }
        formula.style.transform = `translate(${tx}px, ${ty}px)`;
      }

      if (active && !pointer.control) {
        cursor.dataset.visible = "true";
        cursor.style.setProperty("--cursor-x", `${pointer.x}px`);
        cursor.style.setProperty("--cursor-y", `${pointer.y}px`);
        label.style.left = `${clamp(pointer.x + 13, 4, Math.max(4, width - 154))}px`;
        label.style.top = `${clamp(pointer.y + 15, 4, Math.max(4, height - 29))}px`;
        label.textContent = `x: ${(pointer.x / width).toFixed(2)}  y: ${(1 - pointer.y / height).toFixed(2)}`;
      } else {
        cursor.dataset.visible = "false";
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const step = width < 700 ? 54 : 46;
      points = [];
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          // Deterministic, slightly perturbed grid (not real measurements).
          points.push({
            x: x + Math.sin(x * .17 + y * .13) * 9,
            y: y + Math.cos(x * .11 - y * .16) * 9
          });
        }
      }
      pointer = null;
      schedule();
    }

    function move(event) {
      if (event.pointerType !== "mouse" || !fine.matches || reduced.matches) return;
      const rect = hero.getBoundingClientRect();
      pointer = {
        x: clamp(event.clientX - rect.left, 0, width),
        y: clamp(event.clientY - rect.top, 0, height),
        // The normal pointer still appears on links and buttons.
        control: Boolean(event.target.closest?.("a, button, input, .learning-control"))
      };
      schedule();
    }

    function leave() { pointer = null; schedule(); }
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    observer?.observe(hero);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", leave, { passive: true });
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("pointercancel", leave);
    reduced.addEventListener?.("change", leave);
    fine.addEventListener?.("change", leave);
    resize();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", leave);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("pointercancel", leave);
      reduced.removeEventListener?.("change", leave);
      fine.removeEventListener?.("change", leave);
      cursor.dataset.visible = "false";
    };
  }, [heroRef, theme]);

  return (
    <>
      <div className="math-overlay analytical-field" ref={fieldRef} aria-hidden="true">
        <div className="math-grid" />
        <canvas className="data-point-canvas" ref={canvasRef} />
        <span className="math-formula formula-1">Σ(xᵢ − μ)²</span>
        <span className="math-formula formula-2">y = β₀ + β₁x</span>
        <span className="math-formula formula-6">σ² = Var(X)</span>
        <span className="math-formula formula-7">SELECT * FROM data;</span>
        <span className="math-formula formula-8">0,1</span>
        <span className="math-formula formula-9">n → ∞</span>
      </div>
      <div className="analytical-cursor" ref={cursorRef} data-visible="false" aria-hidden="true">
        <i className="cursor-horizontal" />
        <i className="cursor-vertical" />
        <i className="cursor-dot" />
        <span className="cursor-coordinates" ref={labelRef} />
      </div>
    </>
  );
}

const sectorData = [
  { name: "FMCG", count: 3, color: "#894969" },
  { name: "Retail", count: 1, color: "#B99AD6" }
];
const sectorTotal = sectorData.reduce((sum, sector) => sum + sector.count, 0);

function SectorPie() {
  let offset = 0;
  const stops = sectorData.map(sector => {
    const start = offset;
    offset += sector.count / sectorTotal * 100;
    return `${sector.color} ${start}% ${offset}%`;
  });
  return (
    <figure className="r-sector-figure">
      <div className="r-sector-pie" role="img"
        aria-label={sectorData.map(sector => `${sector.name}: ${sector.count} roles (${sector.count / sectorTotal * 100}%)`).join(", ")}
        style={{ background: `conic-gradient(${stops.join(", ")})` }}
      />
      <ul className="r-sector-legend">
        {sectorData.map(sector => (
          <li key={sector.name}>
            <span className="r-sector-swatch" style={{ background: sector.color }} aria-hidden="true" />
            <span>{sector.name}</span>
            <strong>{sector.count / sectorTotal * 100}%</strong>
          </li>
        ))}
      </ul>

    </figure>
  );
}

const sectorCode = `# Roles with disclosed sectors only
sectors <- c(${sectorData.map(sector => `${sector.name} = ${sector.count}`).join(", ")})
pct <- 100 * sectors / sum(sectors)

pie(sectors,
    labels = paste0(names(sectors), " ", pct, "%"),
    col = c(${sectorData.map(sector => JSON.stringify(sector.color)).join(", ")}),
    clockwise = TRUE,
    init.angle = 90,
    main = "Sectors I've worked in")`;

function RNotebook() {
  const [hasRun, setHasRun] = useState(false);
  return (
    <div className="r-notebook-section" aria-labelledby="r-notebook-title">
      <div className="demo-section-heading">
        <h3 id="r-notebook-title">My R Notebook</h3>
        <p>Run the code to explore the sectors I've worked in.</p>
      </div>
      <div className="r-notebook">
        <div className="r-notebook-toolbar">
          <span className="r-language-mark">R</span>
          <span>portfolio_analysis.R</span>
          <span className="r-toolbar-kind">R code</span>
        </div>
        <div className="r-notebook-columns">
          <div className="r-code-panel">
            <div className="r-panel-heading">
              <span>Sectors I've worked in</span>
              <button type="button" className="r-run" onClick={() => setHasRun(true)}>▶ Run cell</button>
            </div>
            <pre tabIndex={0}><code>{sectorCode}</code></pre>
          </div>
          <div className="r-result-panel">
            <div className="r-panel-heading"><span>Output</span></div>
            <div className="r-result" aria-live="polite">
              {hasRun ? <SectorPie /> : <p className="r-empty">Run the cell to see the result.</p>}
            </div>
          </div>
        </div>
        <p className="r-notebook-note">Browser-calculated preview of the R code. This is not a live R runtime; you can copy the code into R or RStudio.</p>
      </div>
    </div>
  );
}

const chartNavItems = [["", "Home", "#home"], ...navItems];
const chartNavHeights = [25, 19, 22, 11, 15, 5];

function TrendNavigation({ menuOpen, closeMenu }) {
  const [position, setPosition] = useState({ index: 0, progress: 0 });
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scroll = window.scrollY;
      const rootStyle = getComputedStyle(document.documentElement);
      const scrollPadding = parseFloat(rootStyle.scrollPaddingTop) || 0;
      const header = document.querySelector(".navbar")?.offsetHeight || 82;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targets = chartNavItems.map(([, , hash]) => {
        const el = document.getElementById(hash.slice(1));
        if (!el) return Infinity;
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        const offset = Math.max(header, scrollPadding) + margin;
        return Math.max(0, Math.min(maxScroll, scroll + el.getBoundingClientRect().top - offset));
      });
      let index = 0;
      for (let i = 1; i < targets.length; i++) {
        if (scroll + 2 >= targets[i]) index = i;
      }
      const next = targets[index + 1];
      const fraction = Number.isFinite(next) && next > targets[index]
        ? Math.max(0, Math.min(1, (scroll - targets[index]) / (next - targets[index])))
        : 0;
      const progress = Math.min(1, (index + fraction) / (chartNavItems.length - 1));
      setPosition(current => current.index === index && Math.abs(current.progress - progress) < .001
        ? current : { index, progress });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const points = chartNavHeights.map((y, i) => `${50 + i * 100},${y}`).join(" ");
  const x = 50 + 500 * position.progress;
  const segment = Math.min(4, Math.floor(position.progress * 5));
  const t = position.progress * 5 - segment;
  const y = chartNavHeights[segment] + t * (chartNavHeights[segment + 1] - chartNavHeights[segment]);
  return (
    <nav id="portfolio-navigation" aria-label="Portfolio sections" className={menuOpen ? "nav-links trend-navigation open" : "nav-links trend-navigation"}>
      <svg viewBox="0 0 600 32" preserveAspectRatio="none" className="nav-trend-chart" aria-hidden="true">
        <defs>
          <clipPath id="nav-progress-clip"><rect x="0" y="0" width={x} height="32" /></clipPath>
        </defs>
        <polyline points={points} fill="none" stroke="var(--line)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <polyline points={points} fill="none" stroke="var(--maroon)" strokeWidth="2" vectorEffect="non-scaling-stroke" clipPath="url(#nav-progress-clip)" />
        <circle cx={x} cy={y} r="3" fill="var(--maroon)" />
      </svg>
      {chartNavItems.map(([number, label, link], i) => (
        <a key={link} href={link} onClick={closeMenu} aria-current={position.index === i ? "location" : undefined}
          style={{ "--nav-point-y": `${chartNavHeights[i]}px` }}>
          <span className="nav-chart-dot" aria-hidden="true" />
          {number && <span className="nav-chart-number">{number}</span>}
          <span className="nav-chart-label">{label}</span>
        </a>
      ))}
    </nav>
  );
}

const introStages = ["Initializing portfolio", "Processing information", "Extracting insights", "Visualizing results", "Ready to explore"];
const INTRO_SESSION_KEY = "portfolio-statistical-intro-seen";

// Illustrative, equal-width histogram bins for the loading animation.
const introHistogramBins = [5, 9, 16, 28, 44, 65, 88, 108, 120, 108, 88, 65, 44, 28, 16, 9, 5];

function shouldShowStatisticalIntro() {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try { return sessionStorage.getItem(INTRO_SESSION_KEY) !== "yes"; } catch { return true; }
}

function StatisticalIntro({ onDone }) {
  const [progress, setProgress] = useState(0);
  const skipRef = useRef(null);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    skipRef.current?.focus({ preventScroll: true });
    let frame, start;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finishIfReduced = () => { if (reduced.matches) onDone(); };
    const tick = timestamp => {
      if (start === undefined) start = timestamp;
      const value = Math.min(100, Math.round((timestamp - start) / 16));
      setProgress(value);
      if (timestamp - start >= 1750) onDone();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const escape = event => { if (event.key === "Escape") onDone(); };
    document.addEventListener("keydown", escape);
    reduced.addEventListener?.("change", finishIfReduced);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", escape);
      reduced.removeEventListener?.("change", finishIfReduced);
    };
  }, [onDone]);
  const stage = Math.min(4, Math.floor(progress / 25));
  return (
    <div className="statistical-intro" role="dialog" aria-modal="true" aria-label="Portfolio introduction">
      <div className="intro-panel">
        <div className="intro-monogram">F<span>.</span></div>
        <span className="intro-stage" role="status">{introStages[stage]}</span>
        <div className="intro-percent" aria-hidden="true">{progress}<small>%</small></div>
        <div
          className="intro-histogram"
          role="progressbar"
          aria-label="Introduction progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          style={{ width: "100%", marginTop: 26 }}
        >
          <svg
            viewBox="0 0 340 126"
            aria-hidden="true"
            style={{ display: "block", width: "100%", height: "auto", maxHeight: 126 }}
          >
            {introHistogramBins.map((height, index) => {
              const fill = Math.max(0, Math.min(1, progress / 100 * introHistogramBins.length - index));
              const visibleHeight = height * fill;
              return (
                <g key={index}>
                  <rect
                    x={index * 20} y={124 - height}
                    width={20} height={height}
                    fill="#c1a4d0" fillOpacity={0.14}
                    stroke="#172440" strokeWidth={1.2}
                  />
                  <rect
                    x={index * 20} y={124 - visibleHeight}
                    width={20} height={visibleHeight}
                    fill="#c1a4d0"
                    stroke="#172440" strokeWidth={1.2}
                    className="intro-histogram-bin"
                  />
                </g>
              );
            })}
          </svg>
        </div>
        <button ref={skipRef} className="intro-skip" type="button" onClick={onDone}>Skip intro</button>
      </div>
    </div>
  );
}

// An illustrative sigmoid learning curve, not a plot of measured proficiency.
function learningPoint(t) {
  // Slow acquisition, rapid improvement, and progressively smaller gains.
  const sigmoid = u => 1 / (1 + Math.exp(-9.6 * (u - .5)));
  const progress = (sigmoid(t) - sigmoid(0)) / (sigmoid(1) - sigmoid(0));
  return { x: 44 + 307 * t, y: 204 - 157 * progress };
}
function learningPath(from, to, steps = 38) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const { x, y } = learningPoint(from + (to - from) * i / steps);
    return `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(" ");
}
const learningCurrent = .74;
// Keep the visual styling with this component so an older stylesheet cannot render filled black SVG paths.
const learningCurveStyles = `
@media (min-width: 901px) {
  .hero-with-learning {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
    gap: 55px;
  }
}
.hero-learning-aside { padding-left: 24px; }
.learning-figure { width: 100%; max-width: 430px; margin: 0; }
.learning-control {
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--text-main, #172440);
  display: block;
  width: 100%;
  font: inherit;
  cursor: pointer;
  border-radius: 6px;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.learning-control:focus-visible { outline: 1px dashed var(--purple, #70527e); outline-offset: 8px; }
.learning-chart { display: block; width: 100%; height: auto; overflow: visible; }
.learning-axes {
  stroke: var(--lavender, #a78bb9);
  stroke-width: .9;
  stroke-opacity: .62;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.learning-axis-label {
  font-size: 10px;
  letter-spacing: .5px;
  fill: var(--muted, #777484);
  font-weight: 500;
}
.learning-area { fill: var(--lavender, #a78bb9); fill-opacity: .07; }
.learning-main, .learning-future, .learning-continue {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.learning-main { stroke: var(--maroon, #773e59); stroke-width: 2.5; }
.learning-future { stroke: var(--lavender, #a78bb9); stroke-width: 1.8; stroke-dasharray: 3.5 5; }
.learning-continue {
  stroke: var(--maroon, #773e59);
  stroke-width: 2.5;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset .75s cubic-bezier(.22, 1, .36, 1);
}
.learning-milestone { fill: var(--purple, #70527e); stroke: var(--page-bg, #faf9fb); stroke-width: 1.3; }
.learning-current { fill: var(--maroon, #773e59); }
.learning-next {
  fill: var(--page-bg, #faf9fb);
  stroke: var(--lavender, #a78bb9);
  stroke-width: 1.4;
  transition: fill .25s ease .45s, stroke .25s ease .45s;
}
.learning-next-label {
  font-size: 11px;
  fill: var(--maroon, #773e59);
  font-weight: 700;
}
.learning-caption {
  display: block;
  margin-top: 11px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--muted, #777484);
}
.learning-caption strong { color: var(--maroon, #773e59); font-weight: 700; }
.learning-control:is([aria-pressed="true"], :focus-visible) .learning-continue { stroke-dashoffset: 0; }
.learning-control:is([aria-pressed="true"], :focus-visible) .learning-next { fill: var(--maroon, #773e59); stroke: var(--maroon, #773e59); }
@media (hover: hover) {
  .learning-control:hover .learning-continue { stroke-dashoffset: 0; }
  .learning-control:hover .learning-next { fill: var(--maroon, #773e59); stroke: var(--maroon, #773e59); }
}
@media (max-width: 900px) {
  .hero-learning-aside { padding: 28px 0 0; min-height: 0; }
  .learning-figure { max-width: 400px; }
}
@media (prefers-reduced-motion: reduce) {
  .learning-control * { transition: none !important; }
}
`;

function LearningCurve() {
  const [expanded, setExpanded] = useState(false);
  const end = learningPoint(1);
  const current = learningPoint(learningCurrent);
  return (
    <figure className="learning-figure">
      <style>{learningCurveStyles}</style>
      <button type="button" className="learning-control"
        aria-label="Always expanding my learning curve. Illustrative S-shaped progression of knowledge with experience. Continue the curve."
        aria-pressed={expanded} onClick={() => setExpanded(current => !current)}
        onKeyDown={event => { if (event.key === "Escape") setExpanded(false); }}>
        <svg className="learning-chart" viewBox="0 0 380 255" aria-hidden="true" fill="none">
          <path className="learning-axes" fill="none" stroke="var(--lavender, #a78bb9)" d="M44 31 V208 H361 M40 36 L44 31 L48 36 M356 204 L361 208 L356 212" />
          <text className="learning-axis-label" fill="var(--muted, #777484)" x="44" y="19">Knowledge</text>
          <text className="learning-axis-label" fill="var(--muted, #777484)" x="353" y="229" textAnchor="end">Experience</text>
          <path className="learning-area" fill="var(--lavender, #a78bb9)" fillOpacity=".07"
            d={`${learningPath(0, learningCurrent)} L${learningPoint(learningCurrent).x} 208 L44 208 Z`} />
          <path className="learning-main" fill="none" stroke="var(--maroon, #773e59)" strokeWidth="2.5" d={learningPath(0, learningCurrent)} />
          <path className="learning-future" fill="none" stroke="var(--lavender, #a78bb9)" strokeWidth="1.8" strokeDasharray="3.5 5" d={learningPath(learningCurrent, 1)} />
          <path className="learning-continue" fill="none" stroke="var(--maroon, #773e59)" strokeWidth="2.5" strokeDasharray="1" strokeDashoffset="1" d={learningPath(learningCurrent, 1)} pathLength="1" />
          <circle className="learning-milestone learning-current" fill="var(--maroon, #773e59)" cx={current.x} cy={current.y} r="5" />
          <circle className="learning-next" fill="var(--page-bg, #faf9fb)" stroke="var(--lavender, #a78bb9)" cx={end.x} cy={end.y} r="4.2" />
          <text className="learning-next-label" fill="var(--maroon, #773e59)" x={end.x} y={end.y - 13} textAnchor="end">What's next?</text>
        </svg>
        <span className="learning-caption">Always expanding my <strong>learning curve.</strong></span>
      </button>
    </figure>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const heroHeadingRef = useRef(null);
  const resumeFocusRef = useRef(null);
  const [showIntro, setShowIntro] = useState(shouldShowStatisticalIntro);
  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem(INTRO_SESSION_KEY, "yes"); } catch { /* storage may be blocked */ }
    setShowIntro(false);
    requestAnimationFrame(() => {
      (resumeFocusRef.current || heroHeadingRef.current)?.focus({ preventScroll: true });
      resumeFocusRef.current = null;
    });
  }, []);
  const replayIntro = () => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      resumeFocusRef.current = document.activeElement;
      setShowIntro(true);
    }
  };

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
    <>
      {showIntro && <StatisticalIntro onDone={finishIntro} />}
      <div inert={showIntro ? true : undefined}>
      <header className="navbar">
        <a href="#home" className="brand">
          FOTOUN<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <TrendNavigation menuOpen={menuOpen} closeMenu={() => setMenuOpen(false)} />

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
        <section className="hero page-width hero-with-learning" id="home" ref={heroRef}>
          <AnalyticalField heroRef={heroRef} theme={theme} />
          <div className="hero-content">
            <Reveal>
              <p className="eyebrow">
                DATA ANALYTICS · BUSINESS INTELLIGENCE
              </p>

              <h1 aria-label={profile.name} tabIndex={-1} ref={heroHeadingRef}>
                <AsciiWord word={profile.name.split(" ")[0]} color="--navy" />
                <br />
                <AsciiWord word={profile.name.split(" ").slice(1).join(" ")} color="--maroon" />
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
              <p className="hero-location">BASED IN {profile.location.toUpperCase()}</p>
            </Reveal>
          </div>
          <div className="hero-aside hero-learning-aside">
            <LearningCurve />
          </div>
        </section>
        <SkillsTicker />

        <section className="section page-width" id="education">
          <SectionHeading
              number="01"
              title="Education"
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
              title="Experience"
              description="Real-world datasets, business constraints, and industry experience put theoretical assumptions to the test."
            />

    <div className="timeline">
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
  </div>
</section>

        <section className="section page-width" id="about">
          <SectionHeading
              number="03"
              title="Impact"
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
              title="Tools & Skills"
              description="Every posterior becomes the prior for the next iteration. The tools, techniques and analytical methods behind my work."
            />

          
            <StaticSkills />
            <RNotebook />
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
        <button className="replay-intro" type="button" onClick={replayIntro}>Replay intro</button>
        <a href="#home">Back to top ↑</a>
      </footer>
      </div>
    </>
  );
}

export default App;

