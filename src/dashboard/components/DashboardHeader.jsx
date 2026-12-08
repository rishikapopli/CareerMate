import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
  MagnifyingGlass, FunnelSimple, SortAscending, Bell, Question,
  List, X, Sun, Moon,
} from '@phosphor-icons/react';
import BrandMark from '../../components/BrandMark';
import './DashboardHeader.css';

export default function DashboardHeader({ onMenuToggle, menuOpen }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() =>
    localStorage.getItem('careermate-theme') || 'dark'
  );

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('careermate-theme', next);
  };

  return (
    <header className="dash-header">
      <div className="dash-header__left">
        <button
          className="dash-header__menu-btn"
          onClick={onMenuToggle}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={22} /> : <List size={22} />}
        </button>

        <div className="dash-header__search">
          <MagnifyingGlass size={18} weight="duotone" />
          <input
            type="text"
            placeholder="Search questions, topics, interviews..."
            aria-label="Search"
          />
        </div>
      </div>

      <div className="dash-header__right">
        <button className="dash-header__icon-btn" aria-label="Sort">
          <SortAscending size={18} />
          <span className="dash-header__btn-label">Sort</span>
        </button>
        <button className="dash-header__icon-btn" aria-label="Filter">
          <FunnelSimple size={18} />
          <span className="dash-header__btn-label">Filter</span>
        </button>

        <div className="dash-header__divider" />

        <button className="dash-header__icon-btn" aria-label="Notifications">
          <Bell size={20} />
        </button>
        <button className="dash-header__icon-btn" aria-label="Help">
          <Question size={20} />
        </button>
        <button
          className="dash-header__icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="dash-header__user">
          <div className="dash-header__avatar">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <span className="dash-header__username">{user?.name?.split(' ')[0] || 'User'}</span>
        </div>

        <button
          className="dash-header__cta"
          onClick={() => navigate('/dashboard/interview')}
        >
          <BrandMark size={20} />
          Start AI Interview
        </button>
      </div>
    </header>
  );
}
