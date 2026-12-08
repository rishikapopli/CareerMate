import { motion } from 'framer-motion';
import { ArrowRight, Play } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import InterviewCoachScene from '../hero/InterviewCoachScene';
import { useReducedMotion } from '../../hooks';
import './Hero.css';

const textReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const reduced = useReducedMotion();
  const navigate = useNavigate();

  const handleScroll = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero__bg-gradient" />

      <div className="hero__content">
        <motion.div
          className="hero__text"
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero__badge" custom={0} variants={textReveal}>
            <span className="hero__badge-dot" />
            AI-POWERED INTERVIEW COACH
          </motion.div>

          <motion.h1 className="hero__title" custom={1} variants={textReveal}>
            Prepare Smarter.
            <br />
            <span className="hero__title-gradient">Interview Better.</span>
          </motion.h1>

          <motion.p className="hero__subtitle" custom={2} variants={textReveal}>
            CareerMate helps you practice, evaluate, improve, and track your
            interview readiness — all in one intelligent platform.
          </motion.p>

          <motion.div className="hero__ctas" custom={3} variants={textReveal}>
            <button className="hero__cta-primary" onClick={() => navigate('/signup')}>
              Start Your Preparation
              <ArrowRight size={18} weight="bold" />
            </button>
            <a href="#features" className="hero__cta-secondary" onClick={(e) => handleScroll(e, '#features')}>
              <Play size={16} weight="fill" />
              Watch Demo
            </a>
          </motion.div>

          <motion.div className="hero__stats" custom={4} variants={textReveal}>
            <div className="hero__stat">
              <span className="hero__stat-value">10+</span>
              <span className="hero__stat-label">Technical Topics</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-value">AI</span>
              <span className="hero__stat-label">Mock Interviews</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-value">24/7</span>
              <span className="hero__stat-label">Available</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__3d-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <InterviewCoachScene />
        </motion.div>
      </div>

      <div className="hero__scroll-indicator">
        <motion.div
          className="hero__scroll-line"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </section>
  );
}
