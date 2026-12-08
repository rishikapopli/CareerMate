import { motion } from 'framer-motion';
import { Trophy, Flame, Lightning, Brain, Coffee, Atom, Medal, Star } from '@phosphor-icons/react';
import './Gamification.css';

const achievements = [
  { icon: Trophy, label: 'First Mock Interview', color: '#fbbf24', earned: true },
  { icon: Flame, label: '7-Day Streak', color: '#f97316', earned: true },
  { icon: Lightning, label: '100 Questions', color: '#6382ff', earned: true },
  { icon: Brain, label: 'DSA Explorer', color: '#a78bfa', earned: true },
  { icon: Coffee, label: 'Java Master', color: '#38bdf8', earned: false },
  { icon: Atom, label: 'React Specialist', color: '#34d399', earned: false },
  { icon: Medal, label: 'Resume Ready', color: '#f472b6', earned: false },
  { icon: Star, label: 'Top Performer', color: '#fbbf24', earned: false },
];

const stats = [
  { label: 'XP Earned', value: '2,450', color: '#6382ff' },
  { label: 'Current Streak', value: '12 days', color: '#f97316' },
  { label: 'Rank', value: '#34', color: '#a78bfa' },
];

export default function Gamification() {
  return (
    <section className="gami">
      <div className="gami__inner">
        <motion.div
          className="gami__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="gami__label">Gamification</span>
          <h2 className="gami__title">
            Stay Motivated,
            <br />
            <span className="gami__title-gradient">Track Achievements</span>
          </h2>
        </motion.div>

        <div className="gami__layout">
          <div className="gami__stats-row">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                className="gami__stat"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="gami__stat-value" style={{ color: s.color }}>{s.value}</span>
                <span className="gami__stat-label">{s.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="gami__achievements">
            {achievements.map((a, i) => (
              <motion.div
                key={i}
                className={`gami__badge ${a.earned ? 'gami__badge--earned' : ''}`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="gami__badge-icon" style={{ color: a.earned ? a.color : 'var(--text-muted)' }}>
                  <a.icon size={28} weight="duotone" />
                </div>
                <span className="gami__badge-label">{a.label}</span>
                {a.earned && <span className="gami__badge-check">✓</span>}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
