import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/* ------------------------------------------------------------------ */
/* Magnetic: Aceternity-style: element drifts toward the cursor      */
/* and springs back on leave. Desktop pointers only.                  */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.25 });

  function onMove(e) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* BlurReveal: React Bits "BlurText" principle: words resolve from   */
/* blur + offset, staggered. Used sparingly on key headlines only.    */
/* ------------------------------------------------------------------ */
export function BlurReveal({ text, className = '', as = 'span', delay = 0 }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  const Tag = motion[as] || motion.span;
  return (
    <Tag className={className} style={{ display: 'inline-block' }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: '0.28em', willChange: 'filter, transform' }}
          initial={reduce ? false : { opacity: 0, y: 26, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-12% 0px' }}
          transition={{ duration: 0.7, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Reveal: quiet scroll reveal for blocks (no bounce, no drama).     */
/* ------------------------------------------------------------------ */
export function Reveal({ children, delay = 0, y = 28, className = '' }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* SectionHead: technical-drawing style index header:                */
/*   02 ─── CAPABILITIES            (Accra, GH)                       */
/* ------------------------------------------------------------------ */
export function SectionHead({ index, label, note, dark = false }) {
  return (
    <Reveal className={`sec-head${dark ? ' sec-head--dark' : ''}`}>
      <span className="sec-head__index">{index}</span>
      <span className="sec-head__rule" aria-hidden="true" />
      <span className="sec-head__label">{label}</span>
      {note && <span className="sec-head__note">{note}</span>}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* SpotlightCard: Aceternity Card Spotlight principle: a soft radial */
/* highlight follows the cursor inside the card. CSS vars driven.     */
/* ------------------------------------------------------------------ */
export function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null);

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }

  return (
    <div ref={ref} className={`spot-card ${className}`} onMouseMove={onMove}>
      {children}
    </div>
  );
}
