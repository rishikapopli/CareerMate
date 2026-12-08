import { Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import LandingNav, { Logo } from './LandingNav';
import Hero from './Hero';
import Trust from './Trust';
import Features from './Features';
import Interview from './Interview';
import Resume from './Resume';
import Loop from './Loop';
import Readiness from './Readiness';
import FinalCta from './FinalCta';
import './landing.css';

function Footer() {
  return (
    <footer className="lp-footer">
      <div className="lp-wrap lp-footer__grid">
        <div>
          <Logo />
          <p>AI-powered interview preparation platform. Practice smarter, identify weaknesses, and become interview-ready.</p>
        </div>
        <nav aria-label="Product">
          <h4>Product</h4>
          <a href="#features">Features</a>
          <a href="#ai-interview">AI Interview</a>
          <a href="#resume">Resume Analyzer</a>
          <Link to="/dashboard/quizzes">Quizzes</Link>
          <a href="#progress">Progress</a>
        </nav>
        <nav aria-label="Account">
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/signup">Get Started</Link>
        </nav>
      </div>
      <div className="lp-wrap lp-footer__legal">
        <span>© 2026 CareerMate. All rights reserved.</span>
        <span>An AI-powered interview preparation platform.</span>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="lp">
        <LandingNav />
        <main>
          <Hero />
          <Trust />
          <Features />
          <Interview />
          <Resume />
          <Loop />
          <Readiness />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
