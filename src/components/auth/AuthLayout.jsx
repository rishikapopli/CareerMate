import { Brain } from '@phosphor-icons/react';
import './AuthLayout.css';

export default function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <div className="auth-layout__bg">
        <div className="auth-layout__orb auth-layout__orb--1" />
        <div className="auth-layout__orb auth-layout__orb--2" />
        <div className="auth-layout__orb auth-layout__orb--3" />
        <div className="auth-layout__grid" />
      </div>

      <div className="auth-layout__content">
        <a href="/" className="auth-layout__logo" aria-label="CareerMate - Home">
          <Brain size={28} weight="duotone" />
          <span>CareerMate</span>
        </a>

        <div className="auth-layout__card">
          {children}
        </div>
      </div>
    </div>
  );
}
