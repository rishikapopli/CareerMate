import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
import { useAuth } from '../auth/AuthContext';
import BrandLogo from '../components/BrandLogo';

const navLinks = [
  { label: 'Features', id: 'features' },
  { label: 'AI Interview', id: 'ai-interview' },
  { label: 'Resume', id: 'resume' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Progress', id: 'progress' },
];

function ThemeToggle() {
  const { setTheme } = useAuth();
  const toggle = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('careermate-theme', next);
    setTheme(next);
  };
  return (
    <button type="button" className="lp-iconbtn" onClick={toggle} aria-label="Switch between light and dark">
      <Sun size={18} className="lp-sun" />
      <Moon size={18} className="lp-moon" />
    </button>
  );
}

export function Logo() {
  return (
    <a href="#home" className="lp-logo">
      <BrandLogo />
    </a>
  );
}

export default function LandingNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // A section is active while it crosses the upper-middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    ['home', ...navLinks.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const links = navLinks.map(({ label, id }) => (
    <a
      key={id}
      href={`#${id}`}
      className="lp-nav__link"
      aria-current={active === id ? 'true' : undefined}
      onClick={() => setOpen(false)}
    >
      {label}
    </a>
  ));

  return (
    <header className={`lp-nav ${scrolled || open ? 'lp-nav--solid' : ''}`}>
      <nav className="lp-wrap lp-nav__bar" aria-label="Main">
        <Logo />
        <div className="lp-nav__links">{links}</div>
        <div className="lp-nav__actions">
          <ThemeToggle />
          <Link to="/login" className="lp-btn lp-btn--quiet lp-btn--sm lp-nav__login">Log in</Link>
          <Link to="/signup" className="lp-btn lp-btn--primary lp-btn--sm">Get Started</Link>
          <button
            type="button"
            className="lp-iconbtn lp-nav__toggle"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="lp-menu"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="lp-menu" className="lp-nav__menu lp-wrap">
          {links}
          <Link to="/login" className="lp-nav__link">Login</Link>
        </div>
      )}
    </header>
  );
}
