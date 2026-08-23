import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, User, ArrowRight, CheckCircle } from '@phosphor-icons/react';
import './AIMockInterview.css';

const scores = [
  { label: 'Technical Accuracy', value: 88, color: '#6382ff' },
  { label: 'Communication', value: 82, color: '#a78bfa' },
  { label: 'Confidence', value: 79, color: '#38bdf8' },
  { label: 'Problem Solving', value: 85, color: '#34d399' },
];

function AnimatedBar({ value, color, delay }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div className="aimock__bar-track">
      <motion.div
        className="aimock__bar-fill"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={{ width: `${width}%` }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: delay / 1000 }}
      />
    </div>
  );
}

export default function AIMockInterview() {
  const [visible, setVisible] = useState(false);

  return (
    <section id="ai-interview" className="aimock">
      <div className="aimock__inner">
        <motion.div
          className="aimock__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="aimock__label">AI Mock Interview</span>
          <h2 className="aimock__title">
            Practice With an
            <br />
            <span className="aimock__title-gradient">AI Interview Coach</span>
          </h2>
        </motion.div>

        <motion.div
          className="aimock__frame"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          onViewportEnter={() => setVisible(true)}
        >
          <div className="aimock__browser-bar">
            <div className="aimock__browser-dots">
              <span /><span /><span />
            </div>
            <span className="aimock__browser-url">careermate.ai/mock-interview</span>
          </div>

          <div className="aimock__content">
            <div className="aimock__chat">
              <motion.div
                className="aimock__message aimock__message--ai"
                initial={{ opacity: 0, x: -20 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <div className="aimock__avatar aimock__avatar--ai">
                  <Brain size={20} weight="duotone" />
                </div>
                <div className="aimock__bubble">
                  <p>Explain the difference between state and props in React.</p>
                </div>
              </motion.div>

              <motion.div
                className="aimock__message aimock__message--user"
                initial={{ opacity: 0, x: 20 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1.2 }}
              >
                <div className="aimock__bubble aimock__bubble--user">
                  <p>State is managed within a component and can change over time, while props are passed from parent to child and are read-only...</p>
                </div>
                <div className="aimock__avatar aimock__avatar--user">
                  <User size={20} weight="duotone" />
                </div>
              </motion.div>

              <motion.div
                className="aimock__message aimock__message--ai"
                initial={{ opacity: 0, x: -20 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1.8 }}
              >
                <div className="aimock__avatar aimock__avatar--ai">
                  <Brain size={20} weight="duotone" />
                </div>
                <div className="aimock__bubble aimock__bubble--eval">
                  <div className="aimock__eval-header">
                    <CheckCircle size={18} weight="fill" />
                    <span>AI Evaluation</span>
                  </div>
                  <p>Good understanding of fundamentals. Consider mentioning hooks for state management in functional components.</p>
                </div>
              </motion.div>
            </div>

            <div className="aimock__scores">
              <h4 className="aimock__scores-title">Performance Analysis</h4>
              {scores.map((s, i) => (
                <div key={i} className="aimock__score-row">
                  <div className="aimock__score-label">
                    <span>{s.label}</span>
                    <span style={{ color: s.color }}>{s.value}%</span>
                  </div>
                  <AnimatedBar value={s.value} color={s.color} delay={800 + i * 200} />
                </div>
              ))}
              <div className="aimock__overall">
                <span>Overall Score</span>
                <span className="aimock__overall-value">86/100</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
