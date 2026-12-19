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
        control: Boolean(event.target.closest?.("a, button, input"))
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

const weeklySales = [98, 104, 101, 107, 99, 42, 103, 108];
// Counts of roles with disclosed sectors, excluding the confidential role.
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
      <figcaption>Share of four roles with disclosed sectors, not time spent. Confidential role excluded.</figcaption>
    </figure>
  );
}

const rQuote = value => JSON.stringify(String(value));
const careerPreview = experience.slice(0, 3);
const rCells = [
  {
    id: "summary", label: "Descriptive statistics",
    code: `sales <- c(${weeklySales.join(", ")})\n\nmean(sales)\nmedian(sales)\nsd(sales)`,
    dataType: "Simulated weekly sales"
  },
  {
    id: "sectors", label: "Sectors I've worked in",
    code: `# Roles with disclosed sectors only
sectors <- c(${sectorData.map(sector => `${sector.name} = ${sector.count}`).join(", ")})
pct <- 100 * sectors / sum(sectors)

pie(sectors,
    labels = paste0(names(sectors), " ", pct, "%"),
    col = c(${sectorData.map(sector => JSON.stringify(sector.color)).join(", ")}),
    clockwise = TRUE,
    init.angle = 90,
    main = "Sectors I've worked in")`,
    dataType: "Portfolio sectors"
  },
  {
    id: "career", label: "Explore my experience",
    code: `experience <- data.frame(\n  role = c(${careerPreview.map(item => rQuote(item.title)).join(",\n           ")}),\n  company = c(${careerPreview.map(item => rQuote(item.organization)).join(",\n              ")})\n)\n\nhead(experience, 3)`,
    dataType: "Portfolio experience"
  }
];

function RNotebook() {
  const [selected, setSelected] = useState("summary");
  const [result, setResult] = useState(null);
  const cell = rCells.find(item => item.id === selected);
  const runCell = () => {
    if (selected === "career") {
      setResult({ type: "career" });
    } else if (selected === "summary") {
      const mean = weeklySales.reduce((sum, value) => sum + value, 0) / weeklySales.length;
      const ordered = [...weeklySales].sort((a, b) => a - b);
      const median = (ordered[3] + ordered[4]) / 2;
      const sd = Math.sqrt(weeklySales.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (weeklySales.length - 1));
      setResult({ type: "text", value: `> mean(sales)\n[1] ${mean.toFixed(2)}\n\n> median(sales)\n[1] ${median.toFixed(2)}\n\n> sd(sales)\n[1] ${sd.toFixed(2)}` });
    } else {
      setResult({ type: "sectors" });
    }
  };
  return (
    <div className="r-notebook-section" aria-labelledby="r-notebook-title">
      <div className="demo-section-heading"><h3 id="r-notebook-title">My R Notebook</h3>
        <p>A small look at statistical thinking in code. Choose an example and run the preview.</p>
      </div>
      <div className="r-notebook">
        <div className="r-notebook-toolbar">
          <span className="r-language-mark">R</span>
          <span>portfolio_analysis.R</span>
          <span className="r-toolbar-kind">R examples</span>
        </div>
        <div className="r-cell-selector" aria-label="Choose R example">
          {rCells.map(item => (
            <button key={item.id} type="button" aria-pressed={selected === item.id}
              className={selected === item.id ? "demo-selected" : ""}
              onClick={() => { setSelected(item.id); setResult(null); }}>{item.label}</button>
          ))}
        </div>
        <div className="r-notebook-columns">
          <div className="r-code-panel">
            <div className="r-panel-heading"><span>{cell.dataType}</span><button type="button" className="r-run" onClick={runCell}>▶ Run cell</button></div>
            <pre tabIndex={0}><code>{cell.code}</code></pre>
          </div>
          <div className="r-result-panel">
            <div className="r-panel-heading"><span>Output</span></div>
            <div className="r-result" aria-live="polite">
              {result === null ? <p className="r-empty">Run the cell to see the result.</p> :
                result.type === "sectors" ? <SectorPie /> :
                result.type === "career" ? (
                  <div className="r-table-wrap"><table><thead><tr><th>Role</th><th>Company</th></tr></thead>
                    <tbody>{careerPreview.map((item, i) => <tr key={i}><td>{item.title}</td><td>{item.organization}</td></tr>)}</tbody>
                  </table></div>
                ) : <pre>{result.value}</pre>}
            </div>
          </div>
        </div>
        <p className="r-notebook-note">Browser-calculated previews of valid R examples. This is not a live R runtime; you can copy the code into R or RStudio.</p>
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

const introStages = ["Collecting data", "Processing information", "Extracting insights", "Visualizing results", "Ready to explore"];
const INTRO_SESSION_KEY = "portfolio-statistical-intro-seen";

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
        <svg className="intro-plot" viewBox="0 0 320 64" aria-hidden="true">
          <path d="M0 56 L50 48 L90 52 L135 31 L180 38 L230 18 L270 24 L320 4" fill="none" stroke="#ffffff25" strokeWidth="2" />
          <path d="M0 56 L50 48 L90 52 L135 31 L180 38 L230 18 L270 24 L320 4" fill="none" stroke="#c1a4d0" strokeWidth="2" pathLength="100" strokeDasharray={`${progress} 100`} />
        </svg>
        <div className="intro-progress" role="progressbar" aria-label="Introduction progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <button ref={skipRef} className="intro-skip" type="button" onClick={onDone}>Skip intro</button>
      </div>
    </div>
  );
}

// A fixed grid of sampled Arabic glyphs, so the artwork looks the same
// even on devices that do not have the original Arabic font installed.
const arabicGlyphRows = [
  [],
  [],
  [],
  [],
  [],
  [],
  [],
  [],
  [],
  [76,77],
  [75,78],
  [74,78],
  [74,78],
  [74,78],
  [75,77],
  [],
  [],
  [],
  [75,77],
  [16,17,55,58,62,64,73,80],
  [15,18,55,58,61,65,72,81],
  [14,19,54,59,61,65,71,81],
  [14,19,55,58,61,65,70,82],
  [15,18,56,57,62,64,70,75,77,82],
  [16,17,69,74,78,83],
  [39,42,69,73,79,83],
  [26,26,38,44,69,73,79,83],
  [25,27,36,45,69,74,79,83],
  [22,27,36,46,58,62,69,83],
  [23,28,35,47,58,61,69,83],
  [23,28,34,47,57,61,70,83],
  [7,7,23,28,34,39,42,47,57,61,70,83],
  [6,10,24,28,34,38,43,48,56,61,72,83],
  [6,10,24,28,33,38,43,48,56,62,78,83],
  [6,10,24,29,33,38,43,48,55,62,77,82],
  [5,9,25,29,33,82],
  [5,9,25,29,34,81],
  [5,9,25,29,34,81],
  [5,9,24,29,35,58,60,79],
  [5,9,24,28,36,56,62,77],
  [5,9,24,28,39,53,64,67],
  [5,10,23,28,41,47],
  [5,11,22,28,39,46],
  [6,27,33,45],
  [6,26,33,45],
  [7,25,33,43],
  [8,24,33,42],
  [10,23,33,40],
  [13,20,34,36],
  [],
  [],
  [],
  [],
  [],
  [],
  [],
  []
];

function createArabicSignature() {
  let seed = 174;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const background = Array.from({ length: 80 }, () => ({
    x: 16 + random() * 328,
    y: 26 + random() * 176,
    radius: .6 + random() * .65,
    opacity: .12 + random() * .13
  }));
  const colors = ["--maroon", "--purple", "--lavender", "--navy"];
  const dots = [];
  arabicGlyphRows.forEach((runs, row) => {
    for (let i = 0; i < runs.length; i += 2) {
      for (let col = runs[i]; col <= runs[i + 1]; col++) {
        dots.push({
          x: 16 + col * 3.7 + (random() - .5) * .85,
          y: 20 + row * 3.7 + (random() - .5) * .85,
          color: colors[Math.floor(random() * colors.length)],
          radius: 1.32 + random() * .38,
          opacity: .82 + random() * .18
        });
      }
    }
  });
  // Keep the finished glyphs identical; generate a separate deterministic
  // starting cloud for the entrance animation.
  dots.forEach(point => {
    point.startX = 17 + random() * 326;
    point.startY = 27 + random() * 174;
    point.delay = random() * 420;
  });
  return { background, dots };
}
const arabicSignature = createArabicSignature();

function ArabicThroughData({ active }) {
  const figureRef = useRef(null);
  const dotRefs = useRef([]);
  const displaced = useRef(new Set());
  const assembled = useRef(false);
  const [reduceInitially] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Assemble only after the intro overlay has gone away AND the artwork is
  // visible. This also lets visitors on mobile see the effect when scrolling.
  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let observer;
    let started = false;
    let startTime;

    const placeDots = (finished) => {
      arabicSignature.dots.forEach((point, index) => {
        const node = dotRefs.current[index];
        if (!node) return;
        node.removeAttribute("transform");
        node.setAttribute("cx", finished ? point.x : point.startX);
        node.setAttribute("cy", finished ? point.y : point.startY);
      });
      displaced.current.clear();
      assembled.current = finished;
      figure.dataset.assembly = finished ? "complete" : "scattered";
    };
    const finish = () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      placeDots(true);
    };
    function animate(timestamp) {
      if (startTime === undefined) startTime = timestamp;
      const elapsed = timestamp - startTime - 220;
      if (elapsed >= 1820 + 420) {
        finish();
        return;
      }
      if (elapsed > 0) {
        figure.dataset.assembly = "assembling";
        arabicSignature.dots.forEach((point, index) => {
          const node = dotRefs.current[index];
          if (!node) return;
          const t = Math.max(0, Math.min(1, (elapsed - point.delay) / 1820));
          if (t === 0) return;
          const eased = t * t * (3 - 2 * t);
          node.setAttribute("cx", point.startX + (point.x - point.startX) * eased);
          node.setAttribute("cy", point.startY + (point.y - point.startY) * eased);
        });
      }
      frame = requestAnimationFrame(animate);
    }
    const begin = () => {
      if (started) return;
      started = true;
      observer?.disconnect();
      if (motionPreference.matches) finish();
      else frame = requestAnimationFrame(animate);
    };
    const onPreferenceChange = () => {
      if (motionPreference.matches) finish();
    };

    placeDots(motionPreference.matches);
    if (active && !motionPreference.matches) {
      if (typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(entries => {
          if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .15)) begin();
        }, { threshold: .15 });
        observer.observe(figure);
      } else {
        begin();
      }
    }
    motionPreference.addEventListener?.("change", onPreferenceChange);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      motionPreference.removeEventListener?.("change", onPreferenceChange);
    };
  }, [active]);

  function restore() {
    displaced.current.forEach(index => {
      dotRefs.current[index]?.removeAttribute("transform");
    });
    displaced.current.clear();
  }

  function move(event) {
    if (!assembled.current || event.pointerType !== "mouse" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      restore();
      return;
    }
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return;
    const cursor = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const next = new Set();
    arabicSignature.dots.forEach((point, index) => {
      const dx = point.x - cursor.x;
      const dy = point.y - cursor.y;
      const distance = Math.hypot(dx, dy);
      if (distance >= 64 || distance < .001) return;
      const force = 14 * Math.pow(1 - distance / 64, 1.5);
      dotRefs.current[index]?.setAttribute(
        "transform",
        `translate(${(dx / distance * force).toFixed(2)} ${(dy / distance * force).toFixed(2)})`
      );
      next.add(index);
    });
    displaced.current.forEach(index => {
      if (!next.has(index)) dotRefs.current[index]?.removeAttribute("transform");
    });
    displaced.current = next;
  }

  return (
    <figure ref={figureRef} className="arabic-data-signature">
      <div className="arabic-data-label">ARABIC THROUGH DATA</div>
      <svg
        className="arabic-data-plot"
        viewBox="0 0 360 252"
        role="img"
        aria-label="فتون — Fotoun, written in Arabic using interactive data points"
        onPointerMove={move}
        onPointerLeave={restore}
        onPointerCancel={restore}
      >
        <g className="arabic-data-grid" aria-hidden="true">
          <path d="M16 26 H344 M16 70 H344 M16 114 H344 M16 158 H344 M16 202 H344 M16 26 V202 M57 26 V202 M98 26 V202 M139 26 V202 M180 26 V202 M221 26 V202 M262 26 V202 M303 26 V202 M344 26 V202" />
        </g>
        <g aria-hidden="true">
          {arabicSignature.background.map((point, i) => (
            <circle key={i} cx={point.x} cy={point.y} r={point.radius}
              fill="var(--lavender)" opacity={point.opacity} />
          ))}
        </g>
        <g className="arabic-data-dots" aria-hidden="true">
          {arabicSignature.dots.map((point, i) => (
            <circle key={i} ref={node => { dotRefs.current[i] = node; }}
              cx={reduceInitially ? point.x : point.startX}
              cy={reduceInitially ? point.y : point.startY} r={point.radius}
              fill={`var(${point.color})`} opacity={point.opacity} />
          ))}
        </g>
      </svg>
      <figcaption className="arabic-data-caption">
        <span lang="ar" dir="rtl">فتون</span> · FOTOUN
      </figcaption>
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
        <section className="hero page-width" id="home" ref={heroRef}>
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
</Reveal>
</div>

          <div className="hero-aside">
            <ArabicThroughData active={!showIntro} />
            <div className="hero-location">BASED IN {profile.location.toUpperCase()}</div>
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
