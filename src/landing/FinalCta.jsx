import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import Reveal from './Reveal';

// What waits behind the door: a bright room and an empty chair.
function Room() {
  return (
    <svg viewBox="0 0 340 520" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="cta-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4d9" />
          <stop offset="1" stopColor="#f2c77e" />
        </linearGradient>
      </defs>
      <rect width="340" height="520" fill="url(#cta-light)" />
      <path d="M132 258V132Q132 78 206 78T280 132V258Z" fill="#d9ccf2" />
      <circle cx="206" cy="226" r="40" fill="#fff1c9" />
      <path d="M132 258V220H156V196H178V234H204V210H232V228H254V188H280V258Z" fill="#ab95c9" />
      <path d="M206 80V258M132 168H280" stroke="#fff8ea" strokeWidth="6" />
      <path d="M0 390H340V520H0Z" fill="#dca766" />
      {/* Your chair */}
      <path d="M158 356Q158 296 206 296T254 356V406H158Z" fill="#7046cf" />
      <path d="M168 436L160 492M244 436L252 492" stroke="#3d276b" strokeWidth="9" strokeLinecap="round" />
      <rect x="146" y="398" width="120" height="42" rx="18" fill="#49318c" />
      <path d="M300 398C268 392 264 360 270 338C292 346 304 372 300 398ZM300 398C322 380 330 352 322 324C300 340 292 372 300 398Z" fill="#7f9172" />
      <path d="M282 398H318L312 450H288Z" fill="#f6efe8" />
    </svg>
  );
}

export default function FinalCta() {
  const door = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: door, offset: ['start 0.85', 'end 0.8'] });
  const swing = useTransform(scrollYProgress, [0.1, 1], [0, 74]);
  const glow = useTransform(scrollYProgress, [0.1, 1], [0, 1]);

  return (
    <section className="lp-cta">
      <div className="lp-wrap lp-cta__grid">
        <Reveal>
          <h2>Stop preparing randomly. <em>Start preparing intelligently.</em></h2>
          <p>
            Practice smarter. Discover your weaknesses. Improve faster. Become interview ready with
            AI-powered personalized preparation.
          </p>
          <div className="lp-actions">
            <Link to="/signup" className="lp-btn lp-btn--primary">
              Start Your Preparation <ArrowRight size={16} weight="bold" />
            </Link>
            <a href="#features" className="lp-btn lp-btn--quiet">Explore CareerMate</a>
          </div>
        </Reveal>

        <div ref={door} className="lp-door" aria-hidden="true">
          <motion.span className="lp-door__halo" style={{ opacity: still ? 1 : glow }} />
          <div className="lp-door__frame">
            <Room />
            <motion.div className="lp-door__leaf" style={{ rotateY: still ? 74 : swing, transformPerspective: 1100 }}>
              <span>Interview room</span>
              <i />
              <i />
              <b />
            </motion.div>
          </div>
          <motion.span className="lp-door__spill" style={{ opacity: still ? 1 : glow }} />
        </div>
      </div>
    </section>
  );
}
