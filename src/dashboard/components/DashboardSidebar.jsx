import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
  House, Code, Coffee, Atom, Users, Target,
  NotePencil, FileText, ChartLineUp, Trophy, Gear, Lightning,
  SignOut, Crown,
} from '@phosphor-icons/react';
import UpgradeModal from '../../components/subscription/UpgradeModal';
import BrandLogo from '../../components/BrandLogo';
import logoMark from '../../assets/logo-mark.png';
import BrandMark from '../../components/BrandMark';
import './DashboardSidebar.css';

const navGroups = [
  {
    label: 'Workspace',
    items: [
      { to: '/dashboard', icon: House, label: 'Overview', end: true },
      { to: '/dashboard#practice', icon: Target, label: 'My Practice' },
      { to: '/dashboard/interview', icon: BrandMark, label: 'AI Mock Interview' },
    ],
  },
  {
    label: 'Learn',
    items: [
      { to: '/dashboard/dsa', icon: Code, label: 'DSA' },
      { to: '/dashboard/java', icon: Coffee, label: 'Java' },
      { to: '/dashboard/react', icon: Atom, label: 'React' },
      { to: '/dashboard/hr', icon: Users, label: 'HR Interview' },
      { to: '/dashboard/quizzes', icon: NotePencil, label: 'Quizzes', badge: 2 },
    ],
  },
  {
    label: 'Career tools',
    items: [
      { to: '/dashboard/resume', icon: FileText, label: 'Resume Analyzer' },
      { to: '/dashboard/progress', icon: ChartLineUp, label: 'Progress Analytics' },
      { to: '/dashboard/leaderboard', icon: Trophy, label: 'Leaderboard', badge: 7 },
    ],
  },
];

export default function DashboardSidebar({ collapsed, onToggle, isOpen }) {
  const { user, logout, isPro } = useAuth();
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const [showUpgrade, setShowUpgrade] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          {collapsed
            ? <img className="sidebar__mark" src={logoMark} alt="CareerMate" />
            : <BrandLogo />}
        </div>

        <nav className="sidebar__nav" aria-label="Dashboard navigation">
          {navGroups.map((group) => (
            <div key={group.label} className="sidebar__group">
              {!collapsed && (
                <span className="sidebar__group-label">{group.label}</span>
              )}
              {group.items.map((item) => {
                const content = (
                  <>
                    <item.icon size={19} />
                    {!collapsed && (
                      <>
                        <span className="sidebar__link-text">{item.label}</span>
                        {item.badge && <span className="sidebar__badge">{item.badge}</span>}
                      </>
                    )}
                  </>
                );
                const onPractice = pathname === '/dashboard' && hash === '#practice';
                const classFor = (active) => `sidebar__link ${active ? 'sidebar__link--active' : ''}`;
                return item.to.includes('#') ? (
                  <Link key={item.to} to={item.to} className={classFor(onPractice)} title={collapsed ? item.label : undefined}>
                    {content}
                  </Link>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => classFor(isActive && !(item.end && onPractice))}
                    title={collapsed ? item.label : undefined}
                  >
                    {content}
                  </NavLink>
                );
              })}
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
          <div className="sidebar__profile">
            <span className="sidebar__avatar">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</span>
            {!collapsed && (
              <span className="sidebar__who">
                <b>{user?.name || 'User'}</b>
                <small>{user?.email}</small>
              </span>
            )}
            <NavLink to="/dashboard/settings" className="sidebar__tool" aria-label="Settings" title="Settings">
              <Gear size={18} />
            </NavLink>
            <button className="sidebar__tool sidebar__tool--out" onClick={handleLogout} aria-label="Sign out" title="Sign out">
              <SignOut size={18} />
            </button>
          </div>
        </div>
      </aside>
      <UpgradeModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </>
  );
}
