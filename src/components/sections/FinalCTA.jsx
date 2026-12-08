import { motion } from 'framer-motion';
import { ArrowRight, Sparkle } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import './FinalCTA.css';

export default function FinalCTA() {
  const navigate = useNavigate();

  const handleScroll = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="cta" className="cta">
      <div className="cta__bg">
        <div className="cta__bg-orb cta__bg-orb--1" />
        <div className="cta__bg-orb cta__bg-orb--2" />
        <div className="cta__bg-orb cta__bg-orb--3" />
      </div>

      <div className="cta__inner">
        <motion.div
          className="cta__content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="cta__sparkle"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sparkle size={40} weight="fill" />
          </motion.div>

          <h2 className="cta__title">
            Stop Preparing Randomly.
          </h2>
          <h2 className="cta__title cta__title--gradient">
            Start Preparing Intelligently.
          </h2>

          <p className="cta__subtitle">
            Practice smarter. Discover your weaknesses. Improve faster.
            Become interview ready with AI-powered personalized preparation.
          </p>

          <div className="cta__buttons">
            <button className="cta__btn cta__btn--primary" onClick={() => navigate('/signup')}>
              Start Your Preparation
              <ArrowRight size={18} weight="bold" />
            </button>
            <a href="#features" className="cta__btn cta__btn--secondary" onClick={(e) => handleScroll(e, '#features')}>
              Explore CareerMate
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
