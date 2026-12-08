import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code, ChatsCircle, FileText, TrendUp } from '@phosphor-icons/react';
import Scene from './Scene';

const shortcuts = [
  { icon: Code, title: 'Practice', text: 'DSA, Java, React', to: '/dashboard/dsa' },
  { icon: ChatsCircle, title: 'Mock Interviews', text: 'Rehearse before the real one', to: '/dashboard/interview' },
  { icon: FileText, title: 'Resume Analysis', text: 'Improve your profile', to: '/dashboard/resume' },
  { icon: TrendUp, title: 'Track Progress', text: 'Monitor your growth', to: '/dashboard/progress' },
];

// A photograph saved as src/landing/hero-photo.(jpg|png|webp) replaces the drawn scene.
const [photo] = Object.values(
  import.meta.glob('./hero-photo.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }),
);

const rise = {
  hidden: { opacity: 0, y: 24 },
  shown: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.09, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }),
};

export default function Hero() {
  return (
    <section id="home" className="lp-hero">
      <div className="lp-wrap lp-hero__inner">
        <motion.div className="lp-hero__copy" initial="hidden" animate="shown">
          <motion.p className="lp-kicker" variants={rise} custom={0}>AI interview prep &amp; career readiness</motion.p>
          <motion.h1 variants={rise} custom={1}>
            <span>Your career journey,</span> <span>with a little more</span> <em>direction.</em>
          </motion.h1>
          <motion.p className="lp-lead" variants={rise} custom={2}>
            Discover your strengths, prepare for interviews, and build the skills to turn your
            ambitions into opportunities.
          </motion.p>
          <motion.div className="lp-actions" variants={rise} custom={3}>
            <Link to="/signup" className="lp-btn lp-btn--primary">
              Find Your Direction <ArrowRight size={16} weight="bold" />
            </Link>
            <a href="#how-it-works" className="lp-btn lp-btn--quiet">Explore How It Works</a>
          </motion.div>
          <motion.ul className="lp-shortcuts" variants={rise} custom={4}>
            {shortcuts.map(({ icon: Icon, title, text, to }) => (
              <li key={title}>
                <Link to={to}>
                  <Icon size={22} />
                  <b>{title}</b>
                  <span>{text}</span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
      <motion.div
        className="lp-hero__art"
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {photo
          ? <img src={photo} alt="Two students working together at a table with laptops and programming books" />
          : <Scene />}
      </motion.div>
    </section>
  );
}
