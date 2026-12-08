import { motion } from 'framer-motion';

import './HowItWorks.css';

const steps = [
  { num: '01', title: 'Practice', desc: 'Choose your technical or HR preparation path. Solve problems, take quizzes, and practice with AI.', color: '#6382ff' },
  { num: '02', title: 'Evaluate', desc: 'Take quizzes and AI mock interviews. Get real-time feedback on your performance.', color: '#a78bfa' },
  { num: '03', title: 'Discover Weaknesses', desc: 'CareerMate identifies areas that need improvement through intelligent analysis.', color: '#fbbf24' },
  { num: '04', title: 'Get AI Recommendations', desc: 'Receive personalized preparation guidance tailored to your specific gaps.', color: '#38bdf8' },
  { num: '05', title: 'Track Readiness', desc: 'Monitor your progress and continuously improve until you are interview-ready.', color: '#34d399' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="howit">
      <div className="howit__inner">
        <motion.div
          className="howit__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="howit__label">How It Works</span>
          <h2 className="howit__title">
            How <span className="howit__title-gradient">CareerMate</span> Works
          </h2>
        </motion.div>

        <div className="howit__steps">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="howit__step"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="howit__step-num" style={{ color: step.color }}>{step.num}</div>
              <div className="howit__step-content">
                <h3 className="howit__step-title">{step.title}</h3>
                <p className="howit__step-desc">{step.desc}</p>
              </div>
              <div className="howit__step-line" style={{ background: `${step.color}30` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
