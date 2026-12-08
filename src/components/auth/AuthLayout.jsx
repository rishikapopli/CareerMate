import { Link } from 'react-router-dom';
import BrandLogo from '../BrandLogo';
import './AuthLayout.css';

// name and steps come from the form, so the pass fills in as you type
export default function AuthLayout({ children, name, steps }) {
  const done = steps.filter(Boolean).length;

  return (
    <div className="auth-layout">
      <aside className="auth-layout__side">
        <Link to="/" className="auth-layout__logo" aria-label="CareerMate - Home">
          <BrandLogo />
        </Link>

        <div className="auth-layout__scene" aria-hidden="true">
          <div className="pass">
            <span className="pass__strap" />
            <div className="pass__card">
              <p className="pass__top">CareerMate <span>Candidate pass</span></p>
              <b className="pass__initial">{name.trim().charAt(0).toUpperCase() || '?'}</b>
              <p className={`pass__name ${name.trim() ? '' : 'pass__name--empty'}`}>
                {name.trim() || 'Your name here'}
              </p>
              <div className="pass__tally">
                {steps.map((filled, i) => <i key={i} className={filled ? 'is-done' : ''} />)}
              </div>
              <p className="pass__count">
                {done === steps.length ? 'Ready to go in' : `${done} of ${steps.length} filled in`}
              </p>
            </div>
          </div>
        </div>

        <p className="auth-layout__line">Walk in as <em>yourself, prepared.</em></p>
      </aside>

      <main className="auth-layout__main">
        <div className="auth-layout__form">{children}</div>
      </main>
    </div>
  );
}
