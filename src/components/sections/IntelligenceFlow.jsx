import { motion } from 'framer-motion';
import { Play, MagnifyingGlass, Lightbulb, TrendUp, ChartLineUp } from '@phosphor-icons/react';
import './IntelligenceFlow.css';

const steps = [
  { icon: Play, label: 'Practice', desc: 'Solve problems, take quizzes, mock interviews', color: '#6382ff' },
  { icon: MagnifyingGlass, label: 'Evaluate', desc: 'AI analyzes your performance in real-time', color: '#a78bfa' },
  { icon: Lightbulb, label: 'Find Weaknesses', desc: 'Identify gaps in your preparation', color: '#fbbf24' },
  { icon: TrendUp, label: 'AI Recommends', desc: 'Personalized preparation guidance', color: '#38bdf8' },
  { icon: ChartLineUp, label: 'Track Readiness', desc: 'Monitor progress and improve continuously', color: '#34d399' },
];

export default function IntelligenceFlow() {
  return (
    <section className="intel">
      <div className="intel__inner">
        <motion.div
          className="intel__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="intel__label">Intelligence Loop</span>
          <h2 className="intel__title">
            More Than Practice.
            <br />
            <span className="intel__title-gradient">Intelligence That Improves With You.</span>
          </h2>
        </motion.div>

        <div className="intel__flow">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="intel__step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <div className="intel__step-icon" style={{ color: step.color, background: `${step.color}12` }}>
                <step.icon size={28} weight="duotone" />
              </div>
              <div className="intel__step-number">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="intel__step-label">{step.label}</h3>
              <p className="intel__step-desc">{step.desc}</p>
              {i < steps.length - 1 && (
                <motion.div
                  className="intel__connector"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 + 0.3, duration: 0.5 }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
