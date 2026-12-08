import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { useSubscription } from '../../hooks/useSubscription';
import UpgradeModal from '../../components/subscription/UpgradeModal';
import { User, Palette, Bell, Shield, Key, Warning, CheckCircle, X, Lightning, Crown } from '@phosphor-icons/react';
import './SettingsPage.css';

export default function SettingsPage() {
  const { user, logout, isPro } = useAuth();
  const { subscription, cancel } = useSubscription();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('profile');
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [name, setName] = useState(user?.name || 'Guest User');
  const [email] = useState(user?.email || 'guest@example.com');
  const [showSaved, setShowSaved] = useState(false);
  const [notifications, setNotifications] = useState([
    { key: 'practice', label: 'Practice reminders', desc: 'Daily practice reminders', enabled: true },
    { key: 'interview', label: 'Interview reminders', desc: 'Scheduled interview prep', enabled: true },
    { key: 'quiz', label: 'Quiz notifications', desc: 'New quiz availability', enabled: false },
    { key: 'leaderboard', label: 'Leaderboard updates', desc: 'Rank changes', enabled: false },
  ]);
  const [privacy, setPrivacy] = useState([
    { key: 'visibility', label: 'Show profile on leaderboard', desc: 'Others can see your rank', enabled: true },
    { key: 'achievements', label: 'Show achievements', desc: 'Display badges publicly', enabled: false },
  ]);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const sections = [
    { key: 'profile', label: 'Profile', icon: <User size={18} weight="duotone" /> },
    { key: 'subscription', label: 'Subscription', icon: <Lightning size={18} weight="duotone" /> },
    { key: 'appearance', label: 'Appearance', icon: <Palette size={18} weight="duotone" /> },
    { key: 'notifications', label: 'Notifications', icon: <Bell size={18} weight="duotone" /> },
    { key: 'privacy', label: 'Privacy', icon: <Shield size={18} weight="duotone" /> },
    { key: 'security', label: 'Security', icon: <Key size={18} weight="duotone" /> },
    { key: 'account', label: 'Account', icon: <Warning size={18} weight="duotone" /> },
  ];

  const handleSave = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  const toggleNotification = (key) => {
    setNotifications(prev => prev.map(n => n.key === key ? { ...n, enabled: !n.enabled } : n));
  };

  const togglePrivacy = (key) => {
    setPrivacy(prev => prev.map(p => p.key === key ? { ...p, enabled: !p.enabled } : p));
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    logout();
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="settings-page">
      <div className="settings-page__layout">
        <div className="settings-page__sidebar">
          <h3 className="settings-page__sidebar-title">Settings</h3>
          {sections.map((s) => (
            <button key={s.key} className={`settings-page__nav-btn ${activeSection === s.key ? 'active' : ''}`} onClick={() => setActiveSection(s.key)}>
              <span className="settings-page__nav-icon">{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        <div className="settings-page__content">
          {activeSection === 'profile' && (
            <div className="settings-page__section">
              <h3>Profile</h3>
              <div className="settings-page__form-group">
                <label>Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                <label>Email</label>
                <input type="email" value={email} readOnly />
              </div>
              <button className="btn btn--primary" onClick={handleSave}>
                {showSaved ? <><CheckCircle size={14} /> Saved!</> : 'Save Changes'}
              </button>
            </div>
          )}

          {activeSection === 'subscription' && (
            <div className="settings-page__section">
              <h3>Subscription</h3>
              <div className="settings-page__sub-status">
                <div className="settings-page__sub-info">
                  <div className="settings-page__sub-plan">
                    {isPro ? <Crown size={20} weight="fill" /> : <Lightning size={20} weight="duotone" />}
                    <div>
                      <span className="settings-page__sub-plan-name">{isPro ? 'CareerMate Pro' : 'Free Plan'}</span>
                      <span className="settings-page__sub-plan-status">{isPro ? 'Active' : 'No active subscription'}</span>
                    </div>
                  </div>
                  {isPro && subscription.expiresAt && (
                    <div className="settings-page__sub-detail">
                      <span>Next billing date:</span>
                      <span>{new Date(subscription.expiresAt).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
                {!isPro ? (
                  <button className="btn btn--primary" onClick={() => setShowUpgrade(true)}>
                    <Lightning size={14} /> Upgrade to Pro
                  </button>
                ) : (
                  <button className="btn btn--secondary" onClick={() => setShowCancelModal(true)}>
                    Cancel Subscription
                  </button>
                )}
              </div>
              {!isPro && (
                <div className="settings-page__sub-benefits">
                  <h4>Pro Benefits</h4>
                  <ul>
                    <li>Unlimited AI Mock Interviews</li>
                    <li>Advanced Resume Analysis</li>
                    <li>Detailed Progress Analytics</li>
                    <li>Premium Interview Questions</li>
                    <li>Advanced AI Feedback</li>
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeSection === 'appearance' && (
            <div className="settings-page__section">
              <h3>Appearance</h3>
              <div className="settings-page__theme-grid">
                {[{ key: 'light', label: 'Light' }, { key: 'dark', label: 'Dark' }].map((opt) => (
                  <div key={opt.key} className={`settings-page__theme-card ${opt.key === 'dark' ? 'active' : ''}`} onClick={() => {
                    document.documentElement.setAttribute('data-theme', opt.key);
                    localStorage.setItem('careermate-theme', opt.key);
                  }}>
                    <span className="settings-page__theme-label">{opt.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="settings-page__section">
              <h3>Notifications</h3>
              {notifications.map((opt) => (
                <div key={opt.key} className="settings-page__toggle-row">
                  <div>
                    <span className="settings-page__toggle-label">{opt.label}</span>
                    <span className="settings-page__toggle-desc">{opt.desc}</span>
                  </div>
                  <label className="settings-page__toggle">
                    <input type="checkbox" checked={opt.enabled} onChange={() => toggleNotification(opt.key)} />
                    <span className="settings-page__toggle-slider" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'privacy' && (
            <div className="settings-page__section">
              <h3>Privacy</h3>
              {privacy.map((opt) => (
                <div key={opt.key} className="settings-page__toggle-row">
                  <div>
                    <span className="settings-page__toggle-label">{opt.label}</span>
                    <span className="settings-page__toggle-desc">{opt.desc}</span>
                  </div>
                  <label className="settings-page__toggle">
                    <input type="checkbox" checked={opt.enabled} onChange={() => togglePrivacy(opt.key)} />
                    <span className="settings-page__toggle-slider" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'security' && (
            <div className="settings-page__section">
              <h3>Security</h3>
              <div className="settings-page__security-item">
                <div>
                  <span className="settings-page__toggle-label">Change Password</span>
                  <span className="settings-page__toggle-desc">Update your account password</span>
                </div>
                <button className="btn btn--secondary">Change</button>
              </div>
              <div className="settings-page__security-item">
                <div>
                  <span className="settings-page__toggle-label">Two-Factor Authentication</span>
                  <span className="settings-page__toggle-desc">Add an extra layer of security</span>
                </div>
                <button className="btn btn--secondary">Enable</button>
              </div>
            </div>
          )}

          {activeSection === 'account' && (
            <div className="settings-page__section">
              <h3>Account</h3>
              <div className="settings-page__danger-zone">
                <div className="settings-page__danger-item">
                  <div>
                    <span className="settings-page__toggle-label">Logout</span>
                    <span className="settings-page__toggle-desc">Sign out of your account</span>
                  </div>
                  <button className="btn btn--secondary" onClick={() => setShowLogoutModal(true)}>Logout</button>
                </div>
                <div className="settings-page__danger-item danger">
                  <div>
                    <span className="settings-page__toggle-label">Delete Account</span>
                    <span className="settings-page__toggle-desc">Permanently delete your account and all data</span>
                  </div>
                  <button className="btn btn--danger" onClick={() => setShowDeleteModal(true)}>Delete Account</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="settings-page__modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <div className="settings-page__modal" onClick={(e) => e.stopPropagation()}>
            <div className="settings-page__modal-header">
              <h3>Confirm Logout</h3>
              <button className="settings-page__modal-close" onClick={() => setShowLogoutModal(false)}><X size={18} /></button>
            </div>
            <p>Are you sure you want to log out?</p>
            <div className="settings-page__modal-actions">
              <button className="btn btn--secondary" onClick={() => setShowLogoutModal(false)}>Cancel</button>
              <button className="btn btn--primary" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="settings-page__modal-overlay" onClick={() => setShowDeleteModal(false)}>
          <div className="settings-page__modal" onClick={(e) => e.stopPropagation()}>
            <div className="settings-page__modal-header">
              <h3>Delete Account</h3>
              <button className="settings-page__modal-close" onClick={() => setShowDeleteModal(false)}><X size={18} /></button>
            </div>
            <p>This action is permanent and cannot be undone. All your data will be lost.</p>
            <div className="settings-page__modal-actions">
              <button className="btn btn--secondary" onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button className="btn btn--danger" onClick={handleDeleteAccount}>Delete Account</button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Subscription Modal */}
      {showCancelModal && (
        <div className="settings-page__modal-overlay" onClick={() => setShowCancelModal(false)}>
          <div className="settings-page__modal" onClick={(e) => e.stopPropagation()}>
            <div className="settings-page__modal-header">
              <h3>Cancel Subscription</h3>
              <button className="settings-page__modal-close" onClick={() => setShowCancelModal(false)}><X size={18} /></button>
            </div>
            <p>Are you sure you want to cancel your Pro subscription? You will lose access to premium features at the end of your billing period.</p>
            <div className="settings-page__modal-actions">
              <button className="btn btn--secondary" onClick={() => setShowCancelModal(false)}>Keep Subscription</button>
              <button className="btn btn--danger" onClick={() => { cancel(); setShowCancelModal(false); }}>Cancel Subscription</button>
            </div>
          </div>
        </div>
      )}

      <UpgradeModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </div>
  );
}
