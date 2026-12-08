import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Atom, ChartLineUp, Check, Coffee, FileText, NotePencil, TreeStructure, Users } from '@phosphor-icons/react';
import BrandMark from '../components/BrandMark';
import Head from './Head';
import Reveal from './Reveal';
import Shelf from './Shelf';

const features = [
  { icon: TreeStructure, to: '/dashboard/dsa', title: 'DSA Practice', short: 'Master data structures & algorithms', description: 'Arrays, Strings, Linked Lists, Trees, Graphs, Dynamic Programming, Sorting, and more with curated problems.', details: ['Curated problems', 'Difficulty progression', 'Topic-wise practice', 'Pattern recognition'] },
  { icon: Coffee, to: '/dashboard/java', title: 'Java Interview Prep', short: 'Deep dive into Java concepts', description: 'OOP, Collections, Exceptions, Multithreading, Streams, JVM internals, and design patterns.', details: ['Core OOP concepts', 'Collections framework', 'Concurrency patterns', 'Design patterns'] },
  { icon: Atom, to: '/dashboard/react', title: 'React Interview Prep', short: 'Modern React mastery', description: 'Components, Hooks, Context API, Router, APIs, Performance optimization, and state management.', details: ['Hooks in depth', 'Performance patterns', 'State management', 'Learning path'] },
  { icon: Users, to: '/dashboard/hr', title: 'HR Interview Prep', short: 'Behavioral & situational excellence', description: 'Behavioral questions, situational responses, strengths & weaknesses, leadership, teamwork, career goals.', details: ['STAR method guidance', 'Common HR questions', 'Behavioral practice', 'Cultural fit prep'] },
  { icon: BrandMark, to: '/dashboard/interview', title: 'AI Mock Interview', short: 'Intelligent interview simulation', description: 'AI-generated questions, answer evaluation, communication analysis, confidence scoring, and personalized feedback.', details: ['Answer evaluation', 'Communication analysis', 'Confidence tracking', 'Personalized feedback'] },
  { icon: NotePencil, to: '/dashboard/quizzes', title: 'Interactive Quizzes', short: 'Test and reinforce knowledge', description: 'Difficulty selection, scoring, explanations, weak-topic detection, and smart recommendations.', details: ['Difficulty levels', 'Scoring', 'Weak topic detection', 'Progress tracking'] },
  { icon: FileText, to: '/dashboard/resume', title: 'Resume Analyzer', short: 'ATS-optimized resume scoring', description: 'ATS score, keyword matching, skill detection, missing keywords, formatting review, and AI improvement suggestions.', details: ['ATS compatibility check', 'Keyword optimization', 'Skill gap analysis', 'AI suggestions'] },
  { icon: ChartLineUp, to: '/dashboard/progress', title: 'Progress Analytics', short: 'Track your readiness journey', description: 'Readiness score, accuracy tracking, practice time, skill growth, XP, streaks, and performance history.', details: ['Readiness dashboard', 'Performance trends', 'Skill growth tracking', 'Achievement system'] },
];

export default function Features() {
  const [selected, setSelected] = useState(0);
  const { icon: Icon, title, short, description, details, to } = features[selected];

  return (
    <section id="features" className="lp-section">
      <div className="lp-wrap">
        <Head center label="Features" title="Everything you need to get" highlight="interview ready.">
          From technical problem-solving to behavioral excellence — CareerMate covers every aspect of
          interview preparation with AI intelligence. Pull a book off the shelf.
        </Head>

        <Reveal className="lp-library">
          <Shelf books={features} selected={selected} onSelect={setSelected} />

          <div id="lp-feature-panel" className="lp-book" role="tabpanel" aria-labelledby={`lp-feature-${selected}`}>
            <motion.div key={`l${title}`} className="lp-book__page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Icon size={84} weight="duotone" />
              <h3>{title}</h3>
              <span>{short}</span>
            </motion.div>
            <motion.div key={`r${title}`} className="lp-book__page" initial={{ rotateY: -70, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.55 }}>
              <p>{description}</p>
              <ul>
                {details.map((d) => <li key={d}><Check size={16} weight="bold" />{d}</li>)}
              </ul>
              <Link to={to} className="lp-btn lp-btn--primary">
                Explore {title} <ArrowRight size={16} weight="bold" />
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
