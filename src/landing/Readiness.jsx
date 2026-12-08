import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import Head from './Head';
import Reveal from './Reveal';

// Skill, score, barrel colour, text colour
const skills = [
  ['DSA', 78, '#7046cf', '#fff'], ['Java', 85, '#c98d6c', '#2c1d33'], ['React', 72, '#9478e5', '#fff'],
  ['HR', 90, '#8d9d7e', '#1d2417'], ['Communication', 82, '#e6c98b', '#3a2466'], ['Resume Health', 88, '#49318c', '#fff'],
];
// Value, label, decimal places, unit
const totals = [[24, 'Practice Sessions'], [156, 'Questions Solved'], [8.5, 'Total Practice', 1, 'h']];

// Counts up from zero the first time it is on screen.
function Count({ to, decimals = 0 }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 'all' });
  const still = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!seen || still) return undefined;
    const run = animate(0, to, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: setN });
    return () => run.stop();
  }, [seen, still, to]);

  return <span ref={ref}>{(still ? to : n).toFixed(decimals)}</span>;
}

// Each skill is a pencil: the longer it is, the higher the score.
export default function Readiness() {
  return (
    <section id="progress" className="lp-section">
      <div className="lp-wrap">
        <Head center label="Progress Dashboard" title="Track your" highlight="interview readiness." />

        <div className="lp-ready">
          <Reveal className="lp-ready__summary">
            <b><Count to={83} /><small>%</small></b>
            <h3>Interview Readiness</h3>
            <span>↑ 12% from last week</span>
            <p>Based on your practice sessions, quiz scores, and mock interview performance.</p>
            <dl>
              {totals.map(([value, label, decimals, unit = '']) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd><Count to={value} decimals={decimals} />{unit}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <ul className="lp-pencils">
            {skills.map(([name, value, color, ink], i) => (
              <li key={name}>
                <motion.div
                  className="lp-pencil"
                  style={{ '--barrel': color, '--ink-on': ink }}
                  initial={{ width: '30%' }}
                  // 0.8 leaves room for the tip and score, so no pencil gets squashed
                  whileInView={{ width: `${value * 0.8}%` }}
                  viewport={{ once: true, amount: 'all' }}
                  transition={{ duration: 1.1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span>{name}</span>
                  <i aria-hidden="true" />
                </motion.div>
                <b><Count to={value} />%</b>
              </li>
            ))}
          </ul>
        </div>
        <p className="lp-sample">Sample dashboard</p>
      </div>
    </section>
  );
}
