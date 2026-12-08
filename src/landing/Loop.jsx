import { motion } from 'framer-motion';
import { ChartLineUp, Lightbulb, MagnifyingGlass, Play, TrendUp } from '@phosphor-icons/react';
import Head from './Head';
import Reveal from './Reveal';

const steps = [
  [Play, 'Practice', 'Choose your technical or HR preparation path. Solve problems, take quizzes, and practice with AI.'],
  [MagnifyingGlass, 'Evaluate', 'Take quizzes and AI mock interviews. Get feedback on your performance.'],
  [Lightbulb, 'Discover Weaknesses', 'CareerMate identifies areas that need improvement through intelligent analysis.'],
  [TrendUp, 'Get AI Recommendations', 'Receive personalized preparation guidance tailored to your specific gaps.'],
  [ChartLineUp, 'Track Readiness', 'Monitor your progress and continuously improve until you are interview-ready.'],
];

// The ridge passes through the foot of each flag: x = 100, 300 … 900 of a 1000 × 600 box.
const ridge = 'M0 575L100 540L205 515L300 465L395 450L500 385L600 360L700 300L800 285L900 215';

// The mountains rise, then the trail is drawn from left to right.
const rise = (y) => ({ down: { y }, up: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } });
const draw = { down: { width: 0 }, up: { width: 1000, transition: { duration: 1.8, delay: 0.3, ease: 'linear' } } };

// Five stages as camps on the way up a mountain.
export default function Loop() {
  return (
    <section id="how-it-works" className="lp-section lp-alt">
      <div className="lp-wrap">
        <Head center label="How CareerMate works" title="More than practice." highlight="Intelligence that improves with you." />

        <motion.div className="lp-climb" initial="down" whileInView="up" viewport={{ once: true, amount: 0.35 }}>
          <svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
            <clipPath id="lp-trail-clip"><motion.rect height="600" variants={draw} /></clipPath>
            <motion.path variants={rise(110)} className="lp-climb__far" d="M0 470L150 360L260 430L430 270L560 380L760 150L880 250L1000 170V600H0Z" />
            <motion.path variants={rise(60)} className="lp-climb__near" d={`${ridge}L1000 270V600H0Z`} />
            <path className="lp-climb__trail" d={ridge} clipPath="url(#lp-trail-clip)" />
          </svg>
          <span className="lp-climb__walker" aria-hidden="true" />
          <ol>
            {steps.map(([Icon, title, text], i) => (
              <li key={title}>
                <Reveal delay={0.3 + i * 0.36}>
                  <span className="lp-climb__icon"><Icon size={22} /></span>
                  <small>0{i + 1}</small>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <motion.span
                    className="lp-climb__flag"
                    aria-hidden="true"
                    style={{ originY: 1 }}
                    initial={{ scaleY: 0.01 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.36, type: 'spring', stiffness: 220, damping: 12 }}
                  />
                </Reveal>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
