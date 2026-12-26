import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SCENARIOS } from '../data/content';

/**
 * Troubleshooting demo, styled as a PowerShell window.
 * Each scenario is a "script": picking one runs its checklist.
 */
export default function Terminal() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const scenario = SCENARIOS[active];

  return (
    <div className="term-wrap">
      <div className="term-side" role="group" aria-label="Troubleshooting scenarios">
        <p className="term-side__label">Run a diagnostic ↓</p>
        {SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="term-cmd"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <span className="prompt">›</span>
            <span>{s.command}</span>
            <span className="idx">0{i + 1}</span>
          </button>
        ))}
        <p className="term-side__label" style={{ paddingTop: 18, lineHeight: 1.7, textTransform: 'none', letterSpacing: '0.02em', fontFamily: 'var(--font-sans)', fontSize: 13 }}>
          Same order I use on a real machine: observe, isolate, fix, verify.
        </p>
      </div>

      <div className="term-main">
        <div className="term-titlebar" aria-hidden="true">
          <i /><i /><i />
          <span>Windows PowerShell: Philip's checklist</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="term-cmdline">
              PS C:\Users\Philip&gt; <b>{scenario.command}</b>
            </p>
            <h3 className="term-h">{scenario.title}</h3>
            <ol className="term-steps">
              {scenario.steps.map((step, i) => (
                <motion.li
                  key={step}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step}
                </motion.li>
              ))}
            </ol>
            <p className="term-outcome">
              <span className="ok">✓ Expected outcome</span>
              <span>{scenario.outcome}</span>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
