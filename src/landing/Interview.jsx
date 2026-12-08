import { motion } from 'framer-motion';
import Head from './Head';

const scores = [['Technical Accuracy', 88], ['Communication', 82], ['Confidence', 79], ['Problem Solving', 85]];

// Chalk appears in order: each piece waits its turn
const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: (t) => ({ pathLength: 1, opacity: 1, transition: { delay: t, duration: 0.7, opacity: { delay: t, duration: 0.05 } } }),
};
const write = { hidden: { opacity: 0, x: -8 }, shown: (t) => ({ opacity: 1, x: 0, transition: { delay: t, duration: 0.45 } }) };

function Line({ at, d, className }) {
  return <motion.path d={d} className={className} variants={draw} custom={at} />;
}

function Word({ at, x, y, children, className }) {
  return <motion.text x={x} y={y} className={className} variants={write} custom={at}>{children}</motion.text>;
}

export default function Interview() {
  return (
    <section id="ai-interview" className="lp-section">
      <div className="lp-wrap">
        <Head center label="AI Mock Interview" title="Practice with an" highlight="AI interview coach." />

        <motion.div className="lp-board" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.25 }}>
          <motion.h3 variants={write} custom={0.1}>
            Q. Explain the difference between state and props in React.
          </motion.h3>

          <div className="lp-board__work">
            <svg viewBox="0 0 560 350" role="img" aria-label="Diagram: a parent passes read-only props to a child, and the child's state changes over time. Missing from the answer: hooks such as useState.">
              <Line at={0.5} d="M24 46C90 40 170 42 214 45C219 70 217 100 214 128C150 133 80 131 26 129C21 100 22 70 24 46" />
              <Word at={0.9} x="76" y="97">Parent</Word>
              <Line at={1.2} d="M112 134C110 200 150 240 236 244" />
              <Line at={1.7} d="M218 231L240 244L219 258" />
              <Word at={1.8} x="14" y="268">props</Word>
              <Word at={2} x="14" y="298" className="is-small">passed down, read-only</Word>
              <Line at={2.2} d="M248 184C330 178 450 180 536 184C541 230 540 290 536 332C450 338 330 336 250 333C244 290 245 230 248 184" />
              <Word at={2.6} x="268" y="218" className="is-small">Child</Word>
              <Word at={2.8} x="320" y="268" className="is-mint">state</Word>
              <Line at={3} className="is-mint" d="M404 244C440 236 452 282 414 288C396 290 386 280 386 270M376 281L386 269L398 279" />
              <Word at={3.3} x="300" y="316" className="is-small is-mint">changes over time</Word>
              <Line at={3.9} className="is-gold" d="M362 52C400 18 540 22 548 66C552 112 400 124 358 96C336 80 342 62 378 44" />
              <Word at={4.3} x="384" y="68" className="is-gold">add hooks!</Word>
              <Word at={4.5} x="400" y="96" className="is-small is-gold">useState</Word>
              <Line at={4.7} className="is-gold" d="M398 118C372 160 352 198 352 236M342 220L352 238L364 222" />
            </svg>

            <div className="lp-board__notes">
              <motion.div variants={write} custom={1.4}>
                <b>You said</b>
                <p>State is managed within a component and can change over time, while props are passed from parent to child and are read-only…</p>
              </motion.div>
              <motion.div className="is-gold" variants={write} custom={5}>
                <b>AI Evaluation</b>
                <p>Good understanding of fundamentals. Consider mentioning hooks for state management in functional components.</p>
              </motion.div>
            </div>
          </div>

          <div className="lp-board__marks">
            <ul>
              {scores.map(([label, value], i) => (
                <li key={label}>
                  <span>{label}</span>
                  <i><motion.i variants={{ hidden: { width: 0 }, shown: { width: `${value}%`, transition: { delay: 5.2 + i * 0.2, duration: 0.7 } } }} /></i>
                  <b>{value}%</b>
                </li>
              ))}
            </ul>
            <div className="lp-board__total">
              <svg viewBox="0 0 160 110" aria-hidden="true">
                <Line at={6.2} className="is-gold" d="M40 14C100 -4 154 18 154 54C154 96 90 110 46 98C6 86 0 40 30 20C44 10 70 8 92 10" />
              </svg>
              <strong>86<small>/100</small></strong>
              <span>Overall Score</span>
            </div>
          </div>
          <small className="lp-board__sample">Sample session</small>
        </motion.div>
      </div>
    </section>
  );
}
