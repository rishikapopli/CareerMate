import { motion } from 'framer-motion';
import { Code, Microphone, ChartLineUp, Target } from '@phosphor-icons/react';
import { useInView, useCountUp } from '../../hooks';
import './TrustSection.css';

const stats = [
  { icon: Code, value: 10, suffix: '+', label: 'Technical Topics', color: '#6382ff' },
  { icon: Microphone, value: 5, suffix: '+', label: 'Interview Modes', color: '#a78bfa' },
  { icon: ChartLineUp, value: 100, suffix: '%', label: 'AI-Powered Feedback', color: '#38bdf8' },
  { icon: Target, value: 360, suffix: '°', label: 'Preparation Coverage', color: '#34d399' },
];

function StatItem({ icon: Icon, value, suffix, label, color, index }) {
  const [ref, count] = useCountUp(value, 2000);
  return (
    <motion.div
      ref={ref}
      className="trust__stat"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <div className="trust__stat-icon" style={{ color }}>
        <Icon size={28} weight="duotone" />
      </div>
      <div className="trust__stat-value">
        {count}{suffix}
      </div>
      <div className="trust__stat-label">{label}</div>
    </motion.div>
  );
}

export default function TrustSection() {
  return (
    <section className="trust">
      <div className="trust__inner">
        <motion.p
          className="trust__label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Built for serious interview preparation
        </motion.p>
        <div className="trust__grid">
          {stats.map((s, i) => (
            <StatItem key={i} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
