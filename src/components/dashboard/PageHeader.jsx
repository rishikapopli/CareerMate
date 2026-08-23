import { Sun, Moon } from '@phosphor-icons/react';
import { useAuth } from '../../auth/AuthContext';
import './PageHeader.css';

export default function PageHeader({ title, subtitle, showThemeToggle = true }) {
  const { user, theme } = useAuth();

  return (
    <header className="page-header">
      <div className="page-header__left">
        <h1 className="page-header__title">{title}</h1>
        {subtitle && (
          <p className="page-header__subtitle">{subtitle}</p>
        )}
      </div>

      {showThemeToggle && (
        <div className="page-header__right">
          <button
            className="page-header__theme-btn"
            onClick={() => {
              const newTheme = theme === 'dark' ? 'light' : 'dark';
              document.documentElement.setAttribute('data-theme', newTheme);
              localStorage.setItem('careermate-theme', newTheme);
            }}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} weight="duotone" /> : <Moon size={18} weight="duotone" />}
          </button>
        </div>
      )}
    </header>
  );
}
