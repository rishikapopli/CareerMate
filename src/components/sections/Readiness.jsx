import { motion } from 'framer-motion';
import './Readiness.css';

const skills = [
  { label: 'DSA', value: 78, color: '#6382ff' },
  { label: 'Java', value: 85, color: '#a78bfa' },
  { label: 'React', value: 72, color: '#38bdf8' },
  { label: 'HR', value: 90, color: '#34d399' },
  { label: 'Communication', value: 82, color: '#fbbf24' },
  { label: 'Resume Health', value: 88, color: '#f472b6' },
];

function CircularProgress({ value, size = 160, strokeWidth = 8, color = '#6382ff' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="readiness__circle" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="readiness__circle-value">
        <span className="readiness__circle-number">{value}</span>
        <span className="readiness__circle-unit">%</span>
      </div>
    </div>
  );
}

function SkillBar({ label, value, color, index }) {
  return (
    <motion.div
      className="readiness__skill"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="readiness__skill-header">
        <span>{label}</span>
        <span style={{ color }}>{value}%</span>
      </div>
      <div className="readiness__skill-bar">
        <motion.div
          className="readiness__skill-fill"
          style={{ background: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
        />
      </div>
    </motion.div>
  );
}

export default function Readiness() {
  return (
    <section id="progress" className="readiness">
      <div className="readiness__inner">
        <motion.div
          className="readiness__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="readiness__label">Progress Dashboard</span>
          <h2 className="readiness__title">
            Track Your
            <br />
            <span className="readiness__title-gradient">Interview Readiness</span>
          </h2>
        </motion.div>

        <div className="readiness__layout">
          <motion.div
            className="readiness__dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="readiness__dash-card readiness__dash-main">
              <CircularProgress value={83} />
              <div className="readiness__dash-info">
                <h3>Interview Readiness</h3>
                <p>Based on your practice sessions, quiz scores, and mock interview performance.</p>
                <span className="readiness__trend">↑ 12% from last week</span>
              </div>
            </div>

            <div className="readiness__dash-row">
              <div className="readiness__dash-card">
                <span className="readiness__dash-metric">24</span>
                <span className="readiness__dash-metric-label">Practice Sessions</span>
              </div>
              <div className="readiness__dash-card">
                <span className="readiness__dash-metric">156</span>
                <span className="readiness__dash-metric-label">Questions Solved</span>
              </div>
              <div className="readiness__dash-card">
                <span className="readiness__dash-metric">8.5h</span>
                <span className="readiness__dash-metric-label">Total Practice</span>
              </div>
            </div>
          </motion.div>

          <div className="readiness__skills">
            {skills.map((s, i) => (
              <SkillBar key={s.label} {...s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
