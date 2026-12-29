import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import "./BayesStory.css";

// Real normal-normal update: the posterior is computed, not drawn by hand.
const prior = { mu: 0.32, sd: 0.14 };
const like = { mu: 0.68, sd: 0.1 };
const v = 1 / (1 / prior.sd ** 2 + 1 / like.sd ** 2);
const post = { mu: v * (prior.mu / prior.sd ** 2 + like.mu / like.sd ** 2), sd: Math.sqrt(v) };

const chapters = [
  ["The prior", "I started with Statistics.", "BSc, King Abdulaziz University, 2024."],
  ["The likelihood", "Then came real data.", "Panda, Unilever, L’Oréal, Beiersdorf."],
  ["The posterior", "Belief, updated.", "5M+ rows analyzed. 6+ dashboards built."],
  ["The next iteration", "Now it’s my new prior.", "MSc in Artificial Intelligence, University of Jeddah."],
];

function path({ mu, sd }) {
  return Array.from({ length: 121 }, (_, i) => {
    const x = i / 120;
    const y = (Math.exp(-0.5 * ((x - mu) / sd) ** 2) * 0.1) / sd;
    return `${i ? "L" : "M"}${(x * 600).toFixed(1)} ${(250 - y * 180).toFixed(1)}`;
  }).join(" ");
}

export default function BayesStory() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", setP);

  const step = Math.min(3, Math.floor(p * 4));
  // The solid curve slides from the prior to the posterior.
  const t = Math.max(0, Math.min(1, (p - 0.3) / 0.35));
  const now = {
    mu: prior.mu + (post.mu - prior.mu) * t,
    sd: prior.sd + (post.sd - prior.sd) * t,
  };

  return (
    <section className="bayes" ref={ref} aria-label="My story">
      <div className="bayes-stage">
        <div className="bayes-text" key={step}>
          <span>{chapters[step][0]}</span>
          <h2>{chapters[step][1]}</h2>
          <p>{chapters[step][2]}</p>
        </div>
        <svg viewBox="0 0 600 260" aria-hidden="true">
          <line x1="0" y1="250" x2="600" y2="250" className="axis" />
          <path d={path(like)} className="ghost" style={{ opacity: step === 1 || step === 2 ? 1 : 0 }} />
          <path d={path(prior)} className="ghost" style={{ opacity: step > 0 && step < 3 ? 0.5 : 0 }} />
          <path d={path(now)} className={step === 3 ? "main next" : "main"} />
        </svg>
      </div>
    </section>
  );
}
