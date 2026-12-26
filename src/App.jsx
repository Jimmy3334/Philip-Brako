import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Nav from './components/Nav.jsx';
import Terminal from './components/Terminal.jsx';
import Carousel from './components/Carousel.jsx';
import { BlurReveal, Magnetic, Reveal, SectionHead, SpotlightCard } from './components/ui.jsx';
import { COURSEWORK, PRINCIPLES, PROFILE, TOOLS } from './data/content.js';

import heroImg from './assets/workbench.jpg';
import laptopDeskImg from './assets/laptop-desk.jpg';
import circuitImg from './assets/circuit.jpg';

const HERO_IMG = heroImg;
const ABOUT_IMG_MAIN = laptopDeskImg;
const ABOUT_IMG_SMALL = circuitImg;

/* ------------------------------------------------------------------ */
/* Hero: oversized mixed-type headline over a visible column grid,   */
/* cursor spotlight, parallax photo band.                             */
/* ------------------------------------------------------------------ */
function Hero() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : ['-6%', '6%']);

  function onSpot(e) {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }

  return (
    <section className="hero" id="top" ref={sectionRef} onMouseMove={onSpot}>
      <div className="hero__gridlines" aria-hidden="true" />
      <div className="hero__spotlight" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__meta-row">
          <span>Portfolio · Vol. 2026</span>
          <span className="available">
            <span className="pulse-dot" aria-hidden="true" />
            Open to internships
          </span>
          <span>{PROFILE.coords}</span>
        </div>

        <h1 className="hero__display">
          <span className="row-block">Fixing</span>
          <span className="row-serif">computers,</span>
          <span className="row-block">
            building <BlurReveal text="software." delay={0.35} />
          </span>
        </h1>

        <div className="hero__lower">
          <div>
            <p className="hero__intro">
              I'm <strong>Philip Obuobi Brako</strong>, an IT student in Accra. I set up Windows,
              hunt down why things break, and I'm learning to write the code behind it: Python
              and C++, one honest step at a time. I want an internship where that mix gets used.
            </p>
            <div className="hero__actions">
              <Magnetic>
                <a className="btn-pill" href="#contact">
                  Get in touch <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </Magnetic>
              <a className="text-link" href="#work">See the work ↓</a>
            </div>
          </div>

          <ul className="hero__facts">
            <li>
              <span className="fact-k">Currently</span>
              <span className="fact-v">Level 200, GCTU</span>
            </li>
            <li>
              <span className="fact-k">Program</span>
              <span className="fact-v">BSc Information Technology</span>
            </li>
            <li>
              <span className="fact-k">Focus</span>
              <span className="fact-v">Support + Programming</span>
            </li>
            <li>
              <span className="fact-k">Graduating</span>
              <span className="fact-v">2029</span>
            </li>
          </ul>
        </div>
      </div>

      <figure className="hero__fig">
        <div className="hero__fig-frame">
          <motion.img
            src={HERO_IMG}
            alt="A laptop workspace where systems get set up and repaired"
            style={{ y: imgY, objectPosition: '50% 42%' }}
            loading="eager"
          />
        </div>
        <figcaption className="hero__fig-cap">
          <span><b style={{ color: 'var(--accent-ink)' }}>Fig. 01</b>&nbsp;&nbsp;The workbench: where most fixes start</span>
          <span>Accra, Ghana</span>
        </figcaption>
      </figure>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee: tools strip, stops on hover                              */
/* ------------------------------------------------------------------ */
function Marquee() {
  const chunk = (hidden) => (
    <div className="marquee__chunk" aria-hidden={hidden || undefined}>
      {TOOLS.map((t) => (
        <span key={t}>
          {t} <em>✳</em>
        </span>
      ))}
      <span>Troubleshooting <em>✳</em></span>
      <span>Systems Analysis <em>✳</em></span>
    </div>
  );
  return (
    <div className="marquee" aria-label={`Tools: ${TOOLS.join(', ')}`}>
      <div className="marquee__track">
        {chunk(false)}
        {chunk(true)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Profile / About                                                    */
/* ------------------------------------------------------------------ */
function Profile() {
  return (
    <section className="section" id="profile">
      <div className="wrap">
        <SectionHead index="01" label="Profile" note="Who / where / why" />

        <div className="about__grid">
          <div>
            <Reveal>
              <h2 className="about__statement">
                A practical mindset, <span className="serif-i">trained on real machines</span>,
                not only in the classroom.
              </h2>
            </Reveal>
            <div className="about__body">
              <Reveal delay={0.08}>
                <p>
                  I'm studying <strong>BSc Information Technology</strong> at{' '}
                  <strong>Ghana Communication Technology University</strong>. My coursework covers
                  programming, systems analysis, and how data moves across networks, and I
                  practice the hands-on side on actual laptops, not just in theory.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p>
                  That means Windows installs done properly, software configured, and faults
                  traced until the machine behaves again. Alongside support work, I'm building{' '}
                  <strong>Python and C++</strong> properly: algorithms, flowcharts, and clean
                  problem-solving habits.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  The goal is simple to say and takes years to earn: become a skilled IT and
                  hardware professional who can be trusted with someone else's system. An
                  internship is where that trust gets built.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1}>
            <dl className="about__details">
              <div className="row"><dt>Name</dt><dd>Philip Obuobi Brako</dd></div>
              <div className="row"><dt>Based in</dt><dd>Accra, Ghana</dd></div>
              <div className="row"><dt>University</dt><dd>Ghana Communication Technology University</dd></div>
              <div className="row"><dt>Program</dt><dd>BSc IT, Level 200</dd></div>
              <div className="row"><dt>Expected</dt><dd>Graduation, 2029</dd></div>
              <div className="row"><dt>Looking for</dt><dd>IT support / systems internship</dd></div>
              <div className="row"><dt>Languages</dt><dd>English</dd></div>
            </dl>
          </Reveal>
        </div>

        <div className="about__collage">
          <Reveal className="collage-main" y={36}>
            <img src={ABOUT_IMG_MAIN} alt="Laptop on a desk used for coursework and repairs" loading="lazy" />
            <p className="collage-note"><b>Fig. 02</b> Daily driver: coursework, code, repairs</p>
          </Reveal>
          <Reveal className="collage-small" y={36} delay={0.12}>
            <img src={ABOUT_IMG_SMALL} alt="Circuit board detail" loading="lazy" />
            <p className="collage-note"><b>Fig. 03</b> Inside the machine: where interest started</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Skills: bento on ink, spotlight cards (Aceternity principle)      */
/* ------------------------------------------------------------------ */
function Skills() {
  return (
    <section className="section section--ink" id="skills">
      <div className="wrap">
        <SectionHead index="02" label="Capabilities" note="What I can do on day one" dark />

        <div className="bento">
          <SpotlightCard className="bento__wide">
            <p className="bento__k"><span>Programming</span><span className="n">A-01</span></p>
            <h3>Python &amp; C++,<br />built from first principles.</h3>
            <p>
              I write and practice in VS Code, starting from algorithms and flowcharts before
              code. Small programs, clear logic, no copy-paste shortcuts.
            </p>
            <div className="codeblock" aria-hidden="true">
{`# first principles, still true at Level 200
`}<span className="c-kw">def</span> <span className="c-fn">diagnose</span>(symptom):
    <span className="c-cm"># IPO: input → process → output</span>
    <span className="c-kw">return</span> <span className="c-str">"find the cause first"</span>
            </div>
            <ul className="chip-row">
              <li className="chip chip--fill">Python</li>
              <li className="chip">C++</li>
              <li className="chip">VS Code</li>
              <li className="chip">Algorithms</li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="bento__half">
            <p className="bento__k"><span>Computer support</span><span className="n">A-02</span></p>
            <h3>Windows, set up right.</h3>
            <p>
              Installs, driver and software configuration, and getting a temperamental laptop
              calm and usable again.
            </p>
          </SpotlightCard>

          <SpotlightCard className="bento__half">
            <p className="bento__k"><span>Systems &amp; networks</span><span className="n">A-03</span></p>
            <h3>How the pieces connect.</h3>
            <p>
              Windows internals, PowerShell basics, and networking fundamentals through
              coursework and practice.
            </p>
          </SpotlightCard>

          <SpotlightCard className="bento__wide">
            <p className="bento__k"><span>Capability check</span><span className="n">A-04</span></p>
            <ul className="checklist">
              <li>Install &amp; configure Windows on a laptop <span className="st">Hands-on</span></li>
              <li>Diagnose &amp; fix common software faults <span className="st">Hands-on</span></li>
              <li>Install software and set up tools <span className="st">Hands-on</span></li>
              <li>Read &amp; write Python / C++ programs <span className="st st--learn">Learning</span></li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="bento__half">
            <p className="bento__k"><span>Toolbox</span><span className="n">A-05</span></p>
            <h3>Daily tools.</h3>
            <ul className="chip-row" style={{ marginTop: 6 }}>
              {TOOLS.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="bento__half">
            <p className="bento__k"><span>Next up</span><span className="n">A-06</span></p>
            <h3>Currently learning.</h3>
            <p>
              Deeper PowerShell scripting and networking: the unglamorous skills that make
              support work fast.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Workbench carousel: full-bleed band between Skills and Method     */
/* ------------------------------------------------------------------ */
function WorkbenchBand() {
  return (
    <section className="carousel-band" aria-label="Workbench photo carousel">
      <Reveal className="carousel-band__head">
        <span><b>Fig. 01/04</b>&nbsp;&nbsp;The workbench, in frames</span>
        <span>Drag / swipe, or let it run</span>
      </Reveal>
      <Reveal delay={0.08}>
        <Carousel />
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Method: interactive terminal                                      */
/* ------------------------------------------------------------------ */
function Method() {
  return (
    <section className="section" id="method">
      <div className="wrap">
        <SectionHead index="03" label="Field method" note="Run a diagnostic" />

        <Reveal>
          <h2 style={{ fontSize: 'clamp(30px,4.4vw,58px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 14, maxWidth: '18ch' }}>
            How I <span className="serif-i" style={{ color: 'var(--accent-ink)' }}>troubleshoot</span>
          </h2>
          <p style={{ color: '#3c3c33', maxWidth: '58ch', marginBottom: 40, fontSize: 17 }}>
            Pick a fault. This is the checklist order I actually follow: observe first,
            change one thing at a time, verify at the end.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Work: coursework as Behance-style project cards                   */
/* ------------------------------------------------------------------ */
function Work() {
  return (
    <section className="section" id="work" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead index="04" label="Selected work" note="Coursework, 2024-2026" />

        <div className="work-grid">
          {COURSEWORK.map((item, i) => (
            <Reveal key={item.id} delay={(i % 2) * 0.08}>
              <article className="work-card">
                <div className="work-card__fig">
                  <span className="work-card__badge">{item.course}</span>
                  <img src={item.image} alt={item.alt} loading="lazy" style={{ objectPosition: item.focal }} />
                  <span className="work-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="work-card__meta">
                  <span><span className="id">W-{item.id}</span>&nbsp;&nbsp;{item.course}</span>
                  <span>GCTU</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <ul className="work-card__tags">
                  {item.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Principles: numbered index list                                   */
/* ------------------------------------------------------------------ */
function Principles() {
  return (
    <section className="section section--ink" id="principles">
      <div className="wrap">
        <SectionHead index="05" label="Working principles" note="Why hire me" dark />

        <div className="principles">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.05} y={18}>
              <div className="principle">
                <span className="principle__n">/{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact + footer                                                   */
/* ------------------------------------------------------------------ */
function Contact() {
  const year = new Date().getFullYear();
  return (
    <footer className="section--ink">
      <div className="contact" id="contact">
        <SectionHead index="06" label="Contact" note="Replies within a day" dark />

        <h2 className="contact__h">
          Let's work
          <br />
          <span className="serif-i">together.</span>
        </h2>

        <p className="contact__lead">
          I'm open to internships and entry-level roles in IT support, systems, and
          programming. If your team needs someone who shows up, diagnoses properly, and
          keeps learning. Let's talk.
        </p>

        <Magnetic strength={0.18}>
          <a className="contact__email" href={`mailto:${PROFILE.email}?subject=Internship%20opportunity%20for%20Philip%20Brako`}>
            {PROFILE.email}
            <ArrowRight size={30} aria-hidden="true" />
          </a>
        </Magnetic>

        <div className="contact__rows">
          <div className="cell">
            <span className="k"><Phone size={12} style={{ verticalAlign: -2, marginRight: 6 }} aria-hidden="true" />Phone</span>
            <a className="v" href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>
          </div>
          <div className="cell">
            <span className="k"><MapPin size={12} style={{ verticalAlign: -2, marginRight: 6 }} aria-hidden="true" />Location</span>
            <span className="v">Accra, Ghana · Open to remote</span>
          </div>
          <div className="cell">
            <span className="k"><Mail size={12} style={{ verticalAlign: -2, marginRight: 6 }} aria-hidden="true" />Availability</span>
            <span className="v">Internships &amp; entry-level IT roles</span>
          </div>
        </div>

        <p className="footer-giant" aria-hidden="true">Philip Brako</p>
      </div>

      <div className="footer-bar">
        <span>© {year} Philip Obuobi Brako</span>
        <span>Accra, GH · {PROFILE.coords}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Profile />
        <Skills />
        <WorkbenchBand />
        <Method />
        <Work />
        <Principles />
      </main>
      <Contact />
    </>
  );
}
