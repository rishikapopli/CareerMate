import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
  House, Code, Coffee, Atom, Users, Brain,
  NotePencil, FileText, ChartLineUp, Trophy, Gear, Lightning,
  SignOut, Star, Crown,
} from '@phosphor-icons/react';
import UpgradeModal from '../../components/subscription/UpgradeModal';
import './DashboardSidebar.css';

const navGroups = [
  {
    label: 'Practice',
    items: [
      { to: '/dashboard', icon: House, label: 'Dashboard', end: true },
      { to: '/dashboard/dsa', icon: Code, label: 'DSA' },
      { to: '/dashboard/java', icon: Coffee, label: 'Java' },
      { to: '/dashboard/react', icon: Atom, label: 'React' },
      { to: '/dashboard/hr', icon: Users, label: 'HR Interview' },
      { to: '/dashboard/interview', icon: Brain, label: 'AI Mock Interview' },
      { to: '/dashboard/quizzes', icon: NotePencil, label: 'Quizzes', badge: 2 },
    ],
  },
  {
    label: 'Preparation',
    items: [
      { to: '/dashboard/resume', icon: FileText, label: 'Resume Analyzer' },
      { to: '/dashboard/progress', icon: ChartLineUp, label: 'Progress Analytics' },
      { to: '/dashboard/leaderboard', icon: Trophy, label: 'Leaderboard', badge: 7 },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/dashboard/settings', icon: Gear, label: 'Settings' },
    ],
  },
];

export default function DashboardSidebar({ collapsed, onToggle, isOpen }) {
  const { user, logout, isPro } = useAuth();
  const navigate = useNavigate();
  const [showUpgrade, setShowUpgrade] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <div className="sidebar__logo">
            <Brain size={20} weight="duotone" />
          </div>
          {!collapsed && <span className="sidebar__brand-text">CareerMate</span>}
        </div>

        <nav className="sidebar__nav" aria-label="Dashboard navigation">
          {navGroups.map((group) => (
            <div key={group.label} className="sidebar__group">
              {!collapsed && (
                <span className="sidebar__group-label">{group.label}</span>
              )}
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                  }
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon size={20} weight="duotone" />
                  {!collapsed && (
                    <>
                      <span className="sidebar__link-text">{item.label}</span>
                      {item.badge && (
                        <span className="sidebar__badge">{item.badge}</span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar__footer">
          {!collapsed && (
            isPro ? (
              <div className="sidebar__pro-status">
                <div className="sidebar__pro-content">
                  <Crown size={16} weight="fill" />
                  <span>CareerMate Pro</span>
                </div>
                <span className="sidebar__pro-badge">Active</span>
              </div>
            ) : (
              <div className="sidebar__upgrade">
                <div className="sidebar__upgrade-content">
                  <Lightning size={16} weight="fill" />
                  <span>Prep Smart, Get Hired</span>
                </div>
                <button className="sidebar__upgrade-btn" onClick={() => setShowUpgrade(true)}>
                  Upgrade to Pro
                </button>
              </div>
            )
          )}
          <button className="sidebar__logout" onClick={handleLogout} title="Sign out">
            <SignOut size={20} weight="duotone" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
      <UpgradeModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </>
  );
}
