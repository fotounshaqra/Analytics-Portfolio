
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

/* =================================
   THEME VARIABLES
================================= */

:root {
  font-family: 'DM Sans', sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  scroll-behavior: smooth;
  color-scheme: light;

  --navy: #172440;
  --purple: #70527e;
  --maroon: #773e59;
  --lavender: #a78bb9;
  --muted: #777484;
  --line: #e9e5eb;
  --surface: #f1eef4;

  --page-bg: #faf9fb;
  --navbar-bg: rgba(250, 249, 251, 0.94);
  --text-main: #172440;
  --text-secondary: #777484;
  --card-bg: #ffffff;
  --section-bg: #f2eff5;
  --tag-bg: #f1edf4;
  --border-color: #e9e5eb;
  --mobile-menu-bg: #faf9fb;
}

[data-theme="dark"] {
  color-scheme: dark;

  --page-bg: #111827;
  --navbar-bg: rgba(17, 24, 39, 0.94);
  --text-main: #f1edf7;
  --text-secondary: #b4b0c1;
  --card-bg: #1d293b;
  --section-bg: #182235;
  --tag-bg: #29334a;
  --border-color: #344057;
  --mobile-menu-bg: #111827;

  --navy: #e5e0ef;
  --purple: #c1a4d0;
  --maroon: #d49ab5;
  --lavender: #b99bce;
  --muted: #b4b0c1;
  --line: #344057;
  --surface: #29334a;
}

/* =================================
   GENERAL
================================= */

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  background: var(--page-bg);
  color: var(--text-main);
  transition: background 0.3s ease, color 0.3s ease;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
}

.page-width {
  width: min(1160px, 86%);
  margin: auto;
}

/* =================================
   NAVIGATION
================================= */

.navbar {
  height: 82px;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--navbar-bg);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(14px);
  transition: background 0.3s ease, border-color 0.3s ease;
}

.brand {
  font-family: 'Manrope', sans-serif;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 2px;
  color: var(--text-main);
}

.brand span {
  color: var(--maroon);
}

.nav-links {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-links a {
  font-size: 12px;
  color: var(--text-secondary);
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--maroon);
}

.nav-links a span {
  color: var(--lavender);
  font-size: 10px;
  margin-right: 3px;
}

.menu-toggle {
  display: none;
  background: none;
  border: 0;
  color: var(--text-main);
  cursor: pointer;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: transparent;
  color: var(--text-main);
  border: 1px solid var(--border-color);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  transition: 0.25s ease;
}

.theme-toggle:hover {
  color: var(--maroon);
  transform: rotate(15deg);
}

/* =================================
   HERO
================================= */

.hero {
  min-height: 690px;
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  align-items: center;
  gap: 65px;
  position: relative;
  padding-top: 70px;
  padding-bottom: 110px;
}

.eyebrow {
  color: var(--purple);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 0 0 16px;
}

.hero h1 {
  font-family: 'Manrope', sans-serif;
  color: var(--text-main);
  font-size: clamp(58px, 8vw, 100px);
  line-height: 1.05;
  letter-spacing: -5px;
  margin: 22px 0;
}

.hero h1 span {
  color: var(--maroon);
}

.hero h2 {
  color: var(--purple);
  font-size: 18px;
  font-weight: 600;
}

.hero-description {
  max-width: 530px;
  color: var(--muted);
  font-size: 15px;
  line-height: 2;
  margin-top: 22px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 13px;
  margin-top: 32px;
}

.button {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  padding: 14px 20px;
  font-size: 12px;
  font-weight: 700;
  border-radius: 5px;
  transition: 0.25s;
}

.button-primary {
  background: var(--navy);
  color: white;
}

.button-primary:hover {
  background: var(--maroon);
  transform: translateY(-3px);
}

.button-outline {
  border: 1px solid #c8bdcf;
  color: var(--purple);
}

.button-outline:hover {
  background: var(--surface);
}

.social-links {
  display: flex;
  gap: 21px;
  margin-top: 35px;
}

.social-links a {
  color: var(--purple);
  transition: 0.2s;
}

.social-links a:hover {
  color: var(--maroon);
  transform: translateY(-3px);
}

.social-links svg {
  width: 19px;
}

.hero-aside {
  border-left: 1px solid var(--line);
  padding-left: 45px;
  min-height: 310px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
}

.hero-mark {
  font-family: 'Manrope', sans-serif;
  font-size: 150px;
  font-weight: 800;
  color: #e9e4ed;
  line-height: 1;
}

.hero-mark span {
  color: var(--maroon);
}

.hero-aside > p {
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  letter-spacing: 4px;
  font-weight: 800;
  color: var(--navy);
  margin: 5px 0;
}

.hero-aside > .accent-line {
  color: var(--maroon);
}

.hero-bottom {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 35px;
  font-size: 9px;
  letter-spacing: 1.5px;
  color: var(--muted);
}

/* =================================
   SECTIONS
================================= */

.section {
  padding: 105px 0;
  scroll-margin-top: 70px;
}

.section-tinted,
.contact-section {
  background: var(--section-bg);
}

.section-heading {
  max-width: 690px;
  margin-bottom: 55px;
}

.section-heading h2,
.contact-section h2 {
  font-family: 'Manrope', sans-serif;
  color: var(--text-main);
  font-size: clamp(36px, 5vw, 54px);
  line-height: 1.2;
  letter-spacing: -2px;
  margin: 0;
}

.section-description {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.9;
  margin-top: 16px;
}

/* =================================
   ABOUT
================================= */

.about-layout {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 65px;
  align-items: center;
}

.about-copy p {
  color: var(--muted);
  line-height: 2;
  font-size: 14px;
}

.about-copy .large-copy {
  color: var(--text-main);
  font-family: 'Manrope', sans-serif;
  font-size: 23px;
  line-height: 1.7;
  font-weight: 600;
}

.about-highlight {
  background: var(--navy);
  color: white;
  padding: 32px;
  border-radius: 5px;
  min-height: 220px;
}

.highlight-number {
  color: #c1a4d0;
  font-size: 13px;
}

.about-highlight h3 {
  font-family: 'Manrope', sans-serif;
  font-size: 23px;
  line-height: 1.4;
}

.about-highlight p {
  color: #d0ccda;
  font-size: 12px;
  line-height: 1.9;
}

/* =================================
   SKILLS
================================= */

.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.skill-card {
  position: relative;
  padding: 30px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  min-height: 180px;
  transition: 0.25s;
}

.skill-card:hover {
  border-color: var(--lavender);
  transform: translateY(-4px);
}

.card-number {
  font-size: 11px;
  color: var(--maroon);
  letter-spacing: 2px;
}

.skill-card h3 {
  font-family: 'Manrope', sans-serif;
  font-size: 19px;
  color: var(--text-main);
  margin: 18px 0;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-tags span {
  background: var(--tag-bg);
  color: var(--purple);
  border-radius: 3px;
  padding: 7px 10px;
  font-size: 10px;
}

/* =================================
   PROJECTS
================================= */

.projects-list {
  border-top: 1px solid var(--line);
}

.project-row {
  display: grid;
  grid-template-columns: 55px 1fr 60px;
  gap: 25px;
  align-items: start;
  padding: 38px 0;
  border-bottom: 1px solid var(--line);
  transition: 0.2s;
}

.project-row:hover {
  padding-left: 10px;
}

.project-number,
.credential-number {
  color: var(--maroon);
  font-family: 'Manrope', sans-serif;
  font-size: 20px;
  font-weight: 700;
}

.project-content h3 {
  font-family: 'Manrope', sans-serif;
  color: var(--text-main);
  font-size: 23px;
  margin: 0 0 12px;
}

.project-content > p:not(.eyebrow) {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.9;
  max-width: 680px;
}

.project-findings {
  margin-top: 14px;
}

.project-findings strong {
  color: var(--text-main);
}

.project-content .skill-tags {
  margin-top: 18px;
}

.project-symbol {
  color: var(--purple);
  padding-top: 10px;
}

.project-symbol svg {
  color: inherit;
  stroke: currentColor;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--maroon);
  font-size: 12px;
  font-weight: 700;
  margin-top: 20px;
}

/* =================================
   EXPERIENCE & EDUCATION
================================= */

.journey-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 70px;
}

.subheading {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--navy);
  font-family: 'Manrope', sans-serif;
  margin-bottom: 35px;
}

.subheading svg {
  color: var(--maroon);
}

.timeline-item {
  border-left: 1px solid #c7b5d0;
  padding: 0 0 35px 24px;
  position: relative;
}

.timeline-item::before {
  content: '';
  width: 9px;
  height: 9px;
  background: var(--maroon);
  position: absolute;
  left: -5px;
  top: 2px;
  border-radius: 50%;
}

.timeline-item h3 {
  color: var(--text-main);
  font-family: 'Manrope', sans-serif;
  font-size: 18px;
}

.timeline-item p:not(.eyebrow) {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.9;
}

.timeline-item .organization {
  color: var(--purple);
  font-weight: 600;
}

.experience-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
}

.experience-text {
  flex: 1;
}

.company-logo {
  width: 90px;
  height: 90px;
  object-fit: contain;
  flex-shrink: 0;
  padding: 8px;
  background: white;
  border-radius: 12px;
}

/* =================================
   CERTIFICATES
================================= */

.credentials-list {
  border-top: 1px solid var(--line);
}

.credential-row {
  display: grid;
  grid-template-columns: 45px 48px 1fr 35px;
  gap: 20px;
  align-items: center;
  padding: 23px 0;
  border-bottom: 1px solid var(--line);
}

.credential-icon {
  background: var(--tag-bg);
  color: var(--purple);
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 4px;
}

.credential-info .eyebrow {
  font-size: 9px;
  margin-bottom: 7px;
}

.credential-info h3 {
  font-family: 'Manrope', sans-serif;
  color: var(--text-main);
  font-size: 16px;
  margin: 0;
}

.credential-info p {
  font-size: 11px;
  color: var(--muted);
  margin: 7px 0 0;
}

.credential-link {
  color: var(--maroon);
}

/* =================================
   CONTACT & FOOTER
================================= */

.contact-section {
  text-align: center;
}

.contact-section .eyebrow {
  margin-bottom: 20px;
}

.contact-section h2 span {
  color: var(--maroon);
}

.contact-description {
  max-width: 520px;
  margin: 25px auto;
  color: var(--muted);
  font-size: 14px;
  line-height: 2;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding-top: 30px;
  padding-bottom: 30px;
}

.footer p,
.footer > a:last-child {
  color: var(--muted);
  font-size: 11px;
}

/* =================================
   KPI STATISTICS
================================= */

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 35px;
}

.kpi-card {
  padding: 28px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background: var(--card-bg);
  text-align: center;
  transition: transform 0.3s ease, background 0.3s ease;
}

.kpi-card:hover {
  transform: translateY(-6px);
}

.kpi-anim {
  height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
}

.icon-bars {
  height: 44px;
  display: flex;
  align-items: flex-end;
  gap: 6px;
}

.icon-bars span {
  display: block;
  width: 8px;
  background: var(--purple);
  border-radius: 3px 3px 0 0;
  animation: barPulse 1.8s ease-in-out infinite alternate;
}

@keyframes barPulse {
  from {
    transform: scaleY(0.65);
  }
  to {
    transform: scaleY(1);
  }
}

.kpi-value {
  color: var(--text-main);
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 8px;
}

.kpi-label {
  font-size: 13px;
  color: var(--text-secondary);
}

/* =================================
   ANIMATIONS
================================= */

.typing-cursor {
  display: inline-block;
  color: var(--maroon);
  font-weight: 400;
  animation: blink 0.8s step-end infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

/* =================================
   SMOOTH THEME TRANSITIONS
================================= */

.navbar,
.section-tinted,
.contact-section,
.skill-card,
.credential-icon,
.kpi-card {
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;
}

/* =================================
   DARK MODE
================================= */

[data-theme="dark"] .about-highlight {
  background: #29334a;
  color: #f1edf7;
}

[data-theme="dark"] .about-highlight p {
  color: #d0ccda;
}

[data-theme="dark"] .button-primary {
  background: #c1a4d0;
  color: #111827;
}

[data-theme="dark"] .button-primary:hover {
  background: #d49ab5;
}

[data-theme="dark"] .button-outline {
  color: #d9c5e5;
  border-color: #746487;
}

[data-theme="dark"] .hero-mark {
  color: #29334a;
}

[data-theme="dark"] .nav-links a:hover {
  color: #d49ab5;
}

/* =================================
   RESPONSIVE DESIGN
================================= */

@media (max-width: 900px) {
  .navbar {
    padding: 0 6%;
  }

  .menu-toggle {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 81px;
    left: 0;
    right: 0;
    background: var(--mobile-menu-bg);
    padding: 25px 7%;
    flex-direction: column;
    align-items: flex-start;
    border-bottom: 1px solid var(--border-color);
  }

  .nav-links.open {
    display: flex;
  }

  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
    padding-top: 100px;
    gap: 50px;
  }

  .hero-aside {
    border-left: 0;
    border-top: 1px solid var(--line);
    padding: 30px 0;
  }

  .about-layout,
  .journey-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .kpi-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .page-width {
    width: 88%;
  }

  .hero h1 {
    letter-spacing: -3px;
  }

  .hero h2 {
    font-size: 15px;
    line-height: 1.7;
  }

  .section {
    padding: 75px 0;
  }

  .skills-grid {
    grid-template-columns: 1fr;
  }

  .project-row {
    grid-template-columns: 35px 1fr;
    gap: 12px;
  }

  .project-symbol {
    display: none;
  }

  .experience-content {
    gap: 15px;
  }

  .company-logo {
    width: 60px;
    height: 60px;
  }

  .credential-row {
    grid-template-columns: 28px 38px 1fr;
    gap: 10px;
  }

  .credential-icon {
    width: 36px;
    height: 36px;
  }

  .credential-icon svg {
    width: 18px;
  }

  .credential-link {
    display: none;
  }

  .footer {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 480px) {
  .kpi-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .kpi-card {
    padding: 20px 12px;
  }

  .kpi-value {
    font-size: 29px;
  }
}

/* =========================
   MOBILE RESPONSIVE DESIGN
========================= */

@media (max-width: 768px) {

  .page-width {
    width: 100%;
    padding-left: 20px;
    padding-right: 20px;
    box-sizing: border-box;
  }

  .hero {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding-top: 60px;
    padding-bottom: 40px;
  }

  .hero h1 {
    font-size: clamp(2.5rem, 10vw, 4rem);
    line-height: 1.1;
  }

  .hero-intro {
    font-size: 1rem;
    line-height: 1.7;
    max-width: 100%;
  }

  .hero-aside {
    width: 100%;
    text-align: center;
  }

  .hero-mark {
    font-size: 5rem;
  }

  .hero-location {
    font-size: 0.7rem;
    letter-spacing: 0.12em;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  section {
    scroll-margin-top: 80px;
  }

}

/* Smaller phones */

@media (max-width: 480px) {

  .page-width {
    padding-left: 16px;
    padding-right: 16px;
  }

  .hero h1 {
    font-size: 2.5rem;
  }

  .hero-mark {
    font-size: 4rem;
  }

  .hero-intro {
    font-size: 0.95rem;
    line-height: 1.65;
  }

}

.about-copy .large-copy {
  font-weight: 400;
}

.about-copy .large-copy strong {
  font-weight: 800;
}

/* About introduction typography */

.about-copy .large-copy {
  font-size: 23px;
  font-weight: 400;
  line-height: 1.7;
}
.large-copy strong {
  font-size: inherit;
  font-weight: 800;
}

.large-copy .intro-normal {
  font-size: inherit;
  font-weight: 400;
}

/* Mobile adjustments */

@media (max-width: 768px) {
  .about-copy .large-copy strong {
    font-size: 24px;
  }

  .about-copy .intro-normal {
    font-size: 16px;
  }
}


/* =================================
   CONTACT FORM
================================= */

.contact-form-wrapper {
  max-width: 700px;
  margin: 30px auto 0;
  padding: 40px;
  border: 1px solid rgba(128, 128, 128, 0.25);
  border-radius: 16px;
  background: rgba(128, 128, 128, 0.04);
}

.contact-form-wrapper h3 {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 10px;
}

.contact-form-description {
  font-size: 15px;
  line-height: 1.7;
  opacity: 0.75;
  margin-bottom: 30px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.contact-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.contact-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.contact-field label {
  font-size: 13px;
  font-weight: 600;
}

.contact-field input,
.contact-field textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 16px;
  border: 1px solid rgba(128, 128, 128, 0.3);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s ease;
}

.contact-field input::placeholder,
.contact-field textarea::placeholder {
  color: inherit;
  opacity: 0.4;
}

.contact-field input:focus,
.contact-field textarea:focus {
  border-color: var(--purple, #70527e);
}

.contact-field textarea {
  min-height: 140px;
  resize: vertical;
}

.contact-send {
  width: 100%;
  padding: 16px 24px;
  border: none;
  border-radius: 8px;
  background: var(--purple, #70527e);
  color: #ffffff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.contact-send:hover {
  opacity: 0.85;
}

.contact-form-note {
  text-align: center;
  font-size: 12px;
  opacity: 0.6;
  margin: -8px 0 0;
}

/* Mobile layout */

@media (max-width: 768px) {
  .contact-form-wrapper {
    padding: 26px;
  }

  .contact-form-row {
    grid-template-columns: 1fr;
    gap: 22px;
  }
}

@media (max-width: 480px) {
  .contact-form-wrapper {
    padding: 20px;
  }

  .contact-form-wrapper h3 {
    font-size: 24px;
  }
}
/* ==============================
   HERO MATHEMATICAL OVERLAY
============================== */

.hero {
  position: relative;
  isolation: isolate;
}

.math-overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
}

/* Subtle grid background */

.math-grid {
  position: absolute;
  inset: 0;

  background-image:
    linear-gradient(
      to right,
      var(--purple) 1px,
      transparent 1px
    ),
    linear-gradient(
      to bottom,
      var(--purple) 1px,
      transparent 1px
    );

  background-size: 45px 45px;
  opacity: 0.045;

  mask-image: radial-gradient(
    ellipse at center,
    black 10%,
    transparent 85%
  );
}

/* Floating mathematical formulas */

.math-formula {
  position: absolute;
  font-family: "Courier New", monospace;
  font-size: 15px;
  font-weight: 400;
  color: var(--purple);
  opacity: 0.20;
  white-space: nowrap;
  animation: formulaFloat 8s ease-in-out infinite;
}

.formula-1 {
  top: 8%;
  left: 5%;
}

.formula-2 {
  top: 12%;
  right: 12%;
  animation-delay: -2s;
}

.formula-3 {
  top: 34%;
  right: 3%;
  animation-delay: -4s;
}

.formula-4 {
  bottom: 18%;
  right: 22%;
  animation-delay: -1s;
}

.formula-5 {
  top: 48%;
  left: 48%;
  font-size: 22px;
  animation-delay: -3s;
}

.formula-6 {
  bottom: 8%;
  left: 8%;
  animation-delay: -5s;
}

.formula-7 {
  bottom: 3%;
  left: 38%;
  font-size: 12px;
  animation-delay: -2s;
}

.formula-8 {
  top: 6%;
  left: 45%;
  font-size: 12px;
  animation-delay: -6s;
}

.formula-9 {
  bottom: 28%;
  right: 5%;
  animation-delay: -3s;
}

.formula-10 {
  top: 24%;
  left: 58%;
  animation-delay: -4s;
}

/* Gentle floating animation */

@keyframes formulaFloat {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }
}

/* Dark mode */

[data-theme="dark"] .math-formula {
  opacity: 0.25;
}

[data-theme="dark"] .math-grid {
  opacity: 0.07;
}

/* Mobile adjustments */

@media (max-width: 768px) {
  .math-formula {
    font-size: 11px;
    opacity: 0.12;
  }

  .formula-5,
  .formula-7,
  .formula-10 {
    display: none;
  }

  .math-grid {
    background-size: 30px 30px;
  }
}

/* Reduced motion */

@media (prefers-reduced-motion: reduce) {
  .math-formula {
    animation: none;
  }
}





/* Responsive layout */

@media (max-width: 900px) {
  .experience-pie-overlay {
    position: relative;
    top: auto;
    right: auto;
    width: min(270px, 80%);
    margin: 36px auto 0;
  }
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}

/* Mathematical equations — Light Mode */

:root:not([data-theme="dark"]) .math-formula {
  color: #75466f;
  opacity: 0.28;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(117, 70, 111, 0.08);
}

/* Preserve Dark Mode */

[data-theme="dark"] .math-formula {
  color: #c9a8db;
  opacity: 0.18;
}

/* Experience: Timeline left, pie chart right */

.experience-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 60px;
  align-items: center;
  width: 100%;
}

.experience-layout .timeline {
  width: 100%;
  min-width: 0;
}

.experience-pie-overlay {
  position: relative;
  top: auto;
  right: auto;
  left: auto;
  bottom: auto;
  width: 300px;
  max-width: 100%;
  margin: 0;
  justify-self: end;
  align-self: center;
  z-index: 2;
}

.experience-pie-overlay svg {
  display: block;
  width: 100%;
  height: auto;
}

.experience-pie-legend {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 12px;
  font-size: 13px;
}

@media (max-width: 900px) {
  .experience-layout {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .experience-pie-overlay {
    width: 250px;
    justify-self: center;
    margin: 0 auto;
  }
}
.large-copy {
  font-size: 1.5rem;
  line-height: 1.6;
}

.large-copy strong,
.large-copy .intro-normal {
  font-size: inherit;
  line-height: inherit;
}

.large-copy strong {
  font-weight: 700;
}

.large-copy .intro-normal {
  font-weight: 400;
}

.experience-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 48px;
  align-items: center;
  width: 100%;
}

.experience-layout .timeline {
  min-width: 0;
}

.experience-pie-overlay {
  position: relative;
  width: 100%;
  max-width: 300px;
  justify-self: end;
  align-self: center;
}

.experience-pie-overlay svg {
  display: block;
  width: 100%;
  height: auto;
}

.experience-pie-legend {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 16px;
  font-size: 13px;
}

.experience-pie-legend span {
  display: flex;
  align-items: center;
  gap: 8px;
}

.experience-pie-legend i {
  display: inline-block;
  width: 11px;
  height: 11px;
  border-radius: 50%;
}

.fmcg-color {
  background: #894969;
}

.retail-color {
  background: #B99AD6;
}

@media (max-width: 900px) {
  .experience-layout {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .experience-pie-overlay {
    max-width: 250px;
    justify-self: center;
  }
}

/* =====================================
   PROJECT POLAROID PREVIEWS
===================================== */

.project-row {
  grid-template-columns: 55px minmax(0, 1fr) 210px;
  align-items: center;
}

.project-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
}

.project-polaroid {
  display: block;
  width: 190px;
  padding: 9px 9px 20px;
  background: #ffffff;
  border: 1px solid #e9e5eb;
  border-radius: 3px;
  box-shadow: 0 8px 24px rgba(23, 36, 64, 0.12);
  text-decoration: none;
  transform: rotate(-5deg);
  transition: transform 0.35s ease,
              box-shadow 0.35s ease;
}

.project-row:nth-child(even) .project-polaroid {
  transform: rotate(4deg);
}

.project-polaroid:hover {
  transform: rotate(0deg) translateY(-8px) scale(1.04);
  box-shadow: 0 16px 32px rgba(23, 36, 64, 0.18);
}

.polaroid-photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #f2eff5;
}

.polaroid-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.polaroid-caption {
  display: block;
  margin-top: 12px;
  text-align: center;
  color: #70527e;
  font-family: "Manrope", sans-serif;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
}

/* Tablet and mobile */

@media (max-width: 900px) {
  .project-row {
    grid-template-columns: 45px minmax(0, 1fr);
  }

  .project-preview {
    grid-column: 2;
    justify-content: flex-start;
    margin-top: 18px;
  }

  .project-polaroid {
    width: 175px;
  }
}

@media (max-width: 600px) {
  .project-row {
    grid-template-columns: 35px minmax(0, 1fr);
  }

  .project-polaroid {
    width: 160px;
  }
}
/* Tilt all project Polaroids to the RIGHT */

.project-polaroid,
.project-row:nth-child(even) .project-polaroid {
  transform: rotate(5deg);
}

/* Straighten and lift on hover */
.project-polaroid:hover,
.project-row:nth-child(even) .project-polaroid:hover {
  transform: rotate(0deg) translateY(-8px) scale(1.04);
}
/* Move Polaroids inward from the right edge */

.project-preview {
  transform: translateX(-60px);
}
/* Adjust Polaroid positioning on mobile */
@media (max-width: 768px) {
  .project-preview {
    transform: translateX(15px);
  }
   .experience-pie-title {
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.03em;
  text-align: center;
  margin: 0 0 20px;
  color: var(--text-primary, inherit);
}
}
/* Interactive skills and news-style toolkit ticker */
.toolkit-ticker { display:flex; align-items:stretch; min-height:49px; background:var(--navy); color:var(--page-bg); overflow:hidden; }
.ticker-label { display:flex; align-items:center; padding:0 20px; background:#773e59; color:white; font-size:10px; font-weight:700; letter-spacing:1.5px; white-space:nowrap; }
.ticker-window { flex:1; min-width:0; overflow:hidden; display:flex; align-items:center; }
.ticker-track { display:flex; width:max-content; flex-shrink:0; animation:toolkitScroll 36s linear infinite; }
.ticker-set { display:flex; align-items:center; flex-shrink:0; }
.ticker-set span { display:flex; align-items:center; gap:24px; padding-right:24px; white-space:nowrap; font-size:12px; }
.ticker-set b { color:#b99ad6; font-size:9px; }
.ticker-pause { border:0; background:transparent; color:inherit; padding:0 14px; cursor:pointer; }
.toolkit-ticker:hover .ticker-track, .toolkit-ticker:focus-within .ticker-track { animation-play-state:paused; }
@keyframes toolkitScroll { to { transform:translateX(-50%); } }
/* Static skills with individual icons */
.skills-title { font-family: Manrope, sans-serif; font-size: 26px; color: var(--text-main); margin: 0 0 24px; }
.static-skills .skill-card h3 { padding-bottom: 16px; border-bottom: 1px solid var(--border-color); }
.skill-icon-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
.skill-icon-list li { display: flex; align-items: center; gap: 12px; font-size: 14px; color: var(--text-main); }
.skill-icon { width: 36px; height: 36px; flex-shrink: 0; display: grid; place-items: center; background: var(--tag-bg); border-radius: 8px; }
@media(max-width:600px) { .ticker-label { padding:0 10px; font-size:9px; letter-spacing:.5px; } }
@media(prefers-reduced-motion:reduce) { .ticker-track { animation:none; } .ticker-window { overflow-x:auto; } .ticker-pause { display:none; } }

/* ==========================================================
   ANALYTICAL PORTFOLIO — interactive hero, fingerprint,
   navigation and statistical introduction.
   All existing section styles and theme variables are retained.
========================================================== */

/* Coordinate field */
.hero { isolation: isolate; }
.hero-content, .hero-aside { min-width: 0; position: relative; z-index: 1; }
.analytical-field .math-formula {
  animation: none;
  transition: transform 160ms ease-out;
}
.analytical-field .math-grid {
  opacity: .10;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 100%);
}
[data-theme="dark"] .analytical-field .math-grid { opacity: .09; }
.analytical-field .formula-2 { top: 5%; right: 10%; }
.analytical-field .formula-9 { bottom: 8%; right: 7%; }
.hero h1:focus { outline: none; }
.data-point-canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}
.analytical-cursor {
  --cursor-x: 0px;
  --cursor-y: 0px;
  position: absolute;
  inset: 0;
  z-index: 2;
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  transition: opacity 100ms;
}
.analytical-cursor[data-visible="true"] { opacity: 1; }
.cursor-horizontal, .cursor-vertical, .cursor-dot {
  position: absolute;
  display: block;
  pointer-events: none;
}
.cursor-horizontal {
  top: var(--cursor-y);
  left: 0;
  right: 0;
  border-top: 1px dashed var(--lavender);
  opacity: .55;
}
.cursor-vertical {
  left: var(--cursor-x);
  top: 0;
  bottom: 0;
  border-left: 1px dashed var(--lavender);
  opacity: .55;
}
.cursor-dot {
  top: var(--cursor-y);
  left: var(--cursor-x);
  width: 8px;
  height: 8px;
  transform: translate(-50%, -50%);
  border: 1px solid var(--maroon);
  background: var(--card-bg);
  border-radius: 50%;
}
.cursor-coordinates {
  position: absolute;
  white-space: nowrap;
  font: 10px/1.3 ui-monospace, SFMono-Regular, Consolas, monospace;
  letter-spacing: .02em;
  color: var(--maroon);
  padding: 5px 7px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 4px;
}

/* Personal data fingerprint — illustrative distributions, not measurements. */
.hero-aside { align-items: center; text-align: center; padding-left: 30px; }
.data-fingerprint { width: 100%; max-width: 340px; margin: auto; }
.fingerprint-label {
  font-size: 10px;
  letter-spacing: 1.6px;
  color: var(--muted);
  font-weight: 700;
  margin: 0 0 12px;
}
.distribution-chart {
  width: 100%;
  max-width: 360px;
  height: auto;
  display: block;
  margin: 12px auto 0;
  overflow: visible;
}
.distribution-curve, .distribution-area {
  transition: stroke-width .2s, opacity .2s;
  pointer-events: none;
}
.distribution-hit { cursor: pointer; pointer-events: stroke; }
.distribution-mean { pointer-events: none; }
.distribution-note {
  color: var(--text-secondary);
  font-size: 10px;
  line-height: 1.5;
  margin: 3px 0 0;
}
.fingerprint-key {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 5px;
  max-width: 262px;
  margin: 16px auto 10px;
}
.fingerprint-key button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  color: var(--text-secondary);
  font-size: 11px;
  line-height: 1.3;
  cursor: pointer;
}
.fingerprint-key button span {
  width: 7px;
  height: 7px;
  flex: 0 0 7px;
  border-radius: 50%;
}
.fingerprint-key button:hover,
.fingerprint-key button.fingerprint-key-active {
  color: var(--text-main);
  border-color: var(--purple);
  background: var(--tag-bg);
}
.fingerprint-key button:focus-visible,
.trend-navigation a:focus-visible,
.replay-intro:focus-visible,
.intro-skip:focus-visible {
  outline: 2px solid var(--purple);
  outline-offset: 3px;
}
.fingerprint-detail {
  min-height: 52px;
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.55;
  display: grid;
  place-items: center;
  padding: 0 5px;
}
.hero-aside .hero-location {
  color: var(--muted);
  margin: 13px 0 0;
  font-size: 9px;
  letter-spacing: 1.4px;
}

/* Navigation: active chapter and progress along a decorative trend line. */
.trend-navigation {
  width: min(660px, 60vw);
  height: 66px;
  position: relative;
  gap: 0;
  align-items: stretch;
}
.nav-trend-chart {
  position: absolute;
  inset: 5px 0 auto;
  height: 32px;
  width: 100%;
  pointer-events: none;
  overflow: visible;
}
.trend-navigation a {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding: 0 2px 9px;
  gap: 3px;
  white-space: nowrap;
  color: var(--text-secondary);
  font-size: 11px;
}
.trend-navigation a .nav-chart-dot {
  position: absolute;
  top: calc(5px + var(--nav-point-y));
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  margin: 0;
  border: 1.5px solid var(--lavender);
  border-radius: 50%;
  background: var(--page-bg);
  transition: background .2s, border-color .2s;
}
.trend-navigation a .nav-chart-label {
  color: inherit;
  font-size: inherit;
  margin: 0;
}
.trend-navigation a .nav-chart-number {
  color: var(--lavender);
  font-size: 9px;
  margin: 0;
}
.trend-navigation a[aria-current="location"] {
  color: var(--maroon);
  font-weight: 700;
}
.trend-navigation a[aria-current="location"] .nav-chart-dot,
.trend-navigation a:hover .nav-chart-dot {
  background: var(--maroon);
  border-color: var(--maroon);
}
@media (max-width: 1100px) {
  .navbar { padding: 0 6%; }
  .navbar .menu-toggle { display: block; margin-left: auto; margin-right: 12px; }
  .trend-navigation {
    display: none;
    position: absolute;
    top: 81px;
    left: 0;
    right: 0;
    width: 100%;
    height: auto;
    max-height: calc(100dvh - 82px);
    overflow-y: auto;
    background: var(--mobile-menu-bg);
    border-bottom: 1px solid var(--border-color);
    padding: 18px 6%;
    flex-direction: column;
  }
  .trend-navigation.open { display: flex; }
  .nav-trend-chart, .trend-navigation a .nav-chart-dot { display: none; }
  .trend-navigation a {
    flex: none;
    min-height: 44px;
    padding: 11px 0;
    font-size: 14px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  }
  .trend-navigation a .nav-chart-number { font-size: 10px; }
}
@media (max-width: 900px) {
  .hero-aside { padding: 30px 0 0; }
  .data-fingerprint { max-width: 340px; }
}
@media (max-width: 480px) {
  .distribution-chart { width: min(100%, 340px); }
  .analytical-field .formula-9 { bottom: 1.8%; right: 4%; }
  .fingerprint-key button { padding: 7px 9px; }
}

/* Statistical intro — plays once per tab session; can be replayed. */
.statistical-intro {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  background: #172440;
  color: #f1edf7;
  padding: 24px;
}
.intro-panel { width: min(100%, 340px); text-align: center; }
.intro-monogram {
  font-family: Manrope, sans-serif;
  font-weight: 800;
  font-size: 56px;
  line-height: 1;
  letter-spacing: -3px;
  margin-bottom: 32px;
}
.intro-monogram span { color: #d49ab5; }
.intro-stage {
  display: block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  color: #c1a4d0;
  text-transform: uppercase;
  min-height: 30px;
}
.intro-percent {
  font-family: Manrope, sans-serif;
  font-size: clamp(58px, 14vw, 80px);
  font-weight: 800;
  letter-spacing: -4px;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}
.intro-percent small { font-size: .45em; letter-spacing: 0; margin-left: 4px; }
.intro-plot { display: block; width: 100%; height: 64px; margin: 26px 0 9px; }
.intro-progress {
  height: 3px;
  background: #ffffff25;
  overflow: hidden;
  border-radius: 10px;
}
.intro-progress span { display: block; height: 100%; background: #d49ab5; }
.intro-skip {
  color: #f1edf7;
  border: 1px solid #ffffff50;
  border-radius: 4px;
  padding: 9px 17px;
  background: transparent;
  margin-top: 25px;
  font-size: 12px;
  cursor: pointer;
}
.intro-skip:hover { border-color: #d49ab5; }
.intro-skip:focus-visible { outline-color: #c1a4d0; }
.replay-intro {
  padding: 0;
  background: transparent;
  border: 0;
  color: var(--muted);
  font-size: 11px;
  cursor: pointer;
}
.replay-intro:hover { color: var(--maroon); }
@media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
  .analytical-cursor { display: none; }
  .analytical-field .math-formula { transition: none; }
}
@media (prefers-reduced-motion: reduce) {
  .replay-intro { display: none; }
  .distribution-curve, .distribution-area { transition: none; }
}

