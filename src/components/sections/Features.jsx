import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TreeStructure, Coffee, Atom, Users, Brain,
  NotePencil, FileText, ChartLineUp, X, ArrowRight
} from '@phosphor-icons/react';
import './Features.css';

const features = [
  {
    icon: TreeStructure,
    title: 'DSA Practice',
    short: 'Master data structures & algorithms',
    description: 'Arrays, Strings, Linked Lists, Trees, Graphs, Dynamic Programming, Sorting, and more with curated problems.',
    details: ['100+ curated problems', 'Difficulty progression', 'Step-by-step solutions', 'Pattern recognition'],
    color: '#6382ff',
  },
  {
    icon: Coffee,
    title: 'Java Interview Prep',
    short: 'Deep dive into Java concepts',
    description: 'OOP, Collections, Exceptions, Multithreading, Streams, JVM internals, and design patterns.',
    details: ['Core OOP concepts', 'Collections framework', 'Concurrency patterns', 'JVM deep dive'],
    color: '#a78bfa',
  },
  {
    icon: Atom,
    title: 'React Interview Prep',
    short: 'Modern React mastery',
    description: 'Components, Hooks, Context API, Router, APIs, Performance optimization, and state management.',
    details: ['Hooks in depth', 'Performance patterns', 'State management', 'Server components'],
    color: '#38bdf8',
  },
  {
    icon: Users,
    title: 'HR Interview Prep',
    short: 'Behavioral & situational excellence',
    description: 'Behavioral questions, situational responses, strengths & weaknesses, leadership, teamwork, career goals.',
    details: ['STAR method training', 'Common HR questions', 'Salary negotiation', 'Cultural fit prep'],
    color: '#34d399',
  },
  {
    icon: Brain,
    title: 'AI Mock Interview',
    short: 'Intelligent interview simulation',
    description: 'AI-generated questions, answer evaluation, communication analysis, confidence scoring, and personalized feedback.',
    details: ['Real-time AI evaluation', 'Communication analysis', 'Confidence tracking', 'Personalized feedback'],
    color: '#fbbf24',
  },
  {
    icon: NotePencil,
    title: 'Interactive Quizzes',
    short: 'Test and reinforce knowledge',
    description: 'Difficulty selection, scoring, explanations, weak-topic detection, and smart recommendations.',
    details: ['Adaptive difficulty', 'Detailed explanations', 'Weak topic detection', 'Progress tracking'],
    color: '#f472b6',
  },
  {
    icon: FileText,
    title: 'Resume Analyzer',
    short: 'ATS-optimized resume scoring',
    description: 'ATS score, keyword matching, skill detection, missing keywords, formatting review, and AI improvement suggestions.',
    details: ['ATS compatibility check', 'Keyword optimization', 'Skill gap analysis', 'AI suggestions'],
    color: '#fb923c',
  },
  {
    icon: ChartLineUp,
    title: 'Progress Analytics',
    short: 'Track your readiness journey',
    description: 'Readiness score, accuracy tracking, practice time, skill growth, XP, streaks, and performance history.',
    details: ['Readiness dashboard', 'Performance trends', 'Skill growth tracking', 'Achievement system'],
    color: '#a3e635',
  },
];

function FeatureCard({ feature, index, onOpen }) {
  return (
    <motion.div
      className="feature-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      onClick={() => onOpen(feature)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(feature)}
      aria-label={`Learn more about ${feature.title}`}
    >
      <div className="feature-card__icon" style={{ color: feature.color, background: `${feature.color}15` }}>
        <feature.icon size={28} weight="duotone" />
      </div>
      <h3 className="feature-card__title">{feature.title}</h3>
      <p className="feature-card__short">{feature.short}</p>
      <div className="feature-card__expand">
        <span>Explore</span>
        <ArrowRight size={14} weight="bold" />
      </div>
    </motion.div>
  );
}

function FeatureModal({ feature, onClose }) {
  return (
    <motion.div
      className="feature-modal__overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="feature-modal"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="feature-modal__close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="feature-modal__header">
          <div className="feature-modal__icon" style={{ color: feature.color, background: `${feature.color}15` }}>
            <feature.icon size={36} weight="duotone" />
          </div>
          <div>
            <h2 className="feature-modal__title">{feature.title}</h2>
            <p className="feature-modal__short">{feature.short}</p>
          </div>
        </div>

        <p className="feature-modal__desc">{feature.description}</p>

        <div className="feature-modal__details">
          {feature.details.map((d, i) => (
            <motion.div
              key={i}
              className="feature-modal__detail"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <div className="feature-modal__detail-dot" style={{ background: feature.color }} />
              {d}
            </motion.div>
          ))}
        </div>

        <a href="#cta" className="feature-modal__cta" style={{ background: feature.color }} onClick={(e) => { e.preventDefault(); onClose(); document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' }); }}>
          Explore {feature.title}
          <ArrowRight size={16} weight="bold" />
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function Features() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="features" className="features">
      <div className="features__inner">
        <motion.div
          className="features__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="features__label">Features</span>
          <h2 className="features__title">
            Everything You Need to Get
            <br />
            <span className="features__title-gradient">Interview Ready</span>
          </h2>
          <p className="features__subtitle">
            From technical problem-solving to behavioral excellence — CareerMate covers every aspect of interview preparation with AI intelligence.
          </p>
        </motion.div>

        <div className="features__grid">
          {features.map((f, i) => (
            <FeatureCard key={i} feature={f} index={i} onOpen={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <FeatureModal feature={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
