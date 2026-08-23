import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { useSubscription } from '../../hooks/useSubscription';
import UpgradeModal from '../../components/subscription/UpgradeModal';
import HrService from '../../services/hrService';
import { Users, ArrowRight, Lightning, Clock, CheckCircle, ChatCircle, Sparkle, User, Briefcase, Lightbulb, Warning, Target, Star, Microphone } from '@phosphor-icons/react';
import './HrPage.css';

export default function HrPage() {
  const { user } = useAuth();
  const { isPro } = useSubscription();
  const navigate = useNavigate();
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [categories] = useState(() => HrService.getHrCategories());
  const [questions] = useState(() => HrService.getHrQuestions());
  const [progress] = useState(() => HrService.getHrProgress());
  const [practiceModes] = useState(() => HrService.getHrPracticeModes());
  const [featured] = useState(() => HrService.getHrFeaturedQuestion());

  const categoryIcons = {
    personal: <User size={20} weight="duotone" />,
    behavioral: <Users size={20} weight="duotone" />,
    career: <Briefcase size={20} weight="duotone" />,
    situational: <Lightbulb size={20} weight="duotone" />,
  };

  const statusIcons = {
    completed: <CheckCircle size={18} weight="fill" className="hr-page__status-icon--completed" />,
    'in-progress': <Clock size={18} weight="duotone" className="hr-page__status-icon--progress" />,
    'not-started': <div className="hr-page__status-dot" />,
  };

  return (
    <div className="hr-page">
      {/* Header */}
      <div className="hr-page__header">
        <div className="hr-page__header-left">
          <div className="hr-page__header-icon">
            <Users size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="hr-page__title">HR Interview Preparation</h1>
            <p className="hr-page__subtitle">Practice behavioral questions and ace your HR interviews.</p>
          </div>
        </div>
        <div className="hr-page__header-right">
          <span className="hr-page__readiness-badge">HR Readiness: {progress.readinessScore}%</span>
          <button className="btn btn--primary" onClick={() => {
            const next = questions.find(q => q.status === 'In Progress') || questions[0];
            if (next) navigate(`/dashboard/hr/${next.id}`);
          }}>
            Start Practice <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Communication Readiness */}
      <div className="hr-page__readiness">
        <div className="hr-page__readiness-header">
          <div className="hr-page__readiness-icon">
            <ChatCircle size={22} weight="duotone" />
          </div>
          <div>
            <h3>Communication Readiness</h3>
            <p>How well you present yourself in interviews</p>
          </div>
        </div>
        <div className="hr-page__readiness-grid">
          <div className="hr-page__readiness-metric">
            <div className="hr-page__readiness-label">
              <span>Confidence</span>
              <span className="hr-page__readiness-value">{progress.confidence}%</span>
            </div>
            <div className="hr-page__readiness-bar">
              <div className="hr-page__readiness-fill" style={{ width: `${progress.confidence}%` }} />
            </div>
          </div>
          <div className="hr-page__readiness-metric">
            <div className="hr-page__readiness-label">
              <span>Clarity</span>
              <span className="hr-page__readiness-value">{progress.clarity}%</span>
            </div>
            <div className="hr-page__readiness-bar">
              <div className="hr-page__readiness-fill" style={{ width: `${progress.clarity}%` }} />
            </div>
          </div>
          <div className="hr-page__readiness-metric">
            <div className="hr-page__readiness-label">
              <span>Structure</span>
              <span className="hr-page__readiness-value">{progress.structure}%</span>
            </div>
            <div className="hr-page__readiness-bar">
              <div className="hr-page__readiness-fill" style={{ width: `${progress.structure}%` }} />
            </div>
          </div>
          <div className="hr-page__readiness-metric">
            <div className="hr-page__readiness-label">
              <span>Relevance</span>
              <span className="hr-page__readiness-value">{progress.relevance}%</span>
            </div>
            <div className="hr-page__readiness-bar">
              <div className="hr-page__readiness-fill" style={{ width: `${progress.relevance}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Question */}
      <div className="hr-page__featured">
        <div className="hr-page__featured-label">
          <Sparkle size={14} weight="fill" /> Featured Question
        </div>
        <h3 className="hr-page__featured-title">{featured.title}</h3>
        <div className="hr-page__featured-meta">
          <span className="hr-page__featured-cat">{featured.category}</span>
          <span className={`hr-page__featured-diff hr-page__featured-diff--${featured.difficulty.toLowerCase()}`}>{featured.difficulty}</span>
        </div>
        <button className="btn btn--primary" onClick={() => navigate(`/dashboard/hr/${questions[4]?.id}`)}>
          Practice This <ArrowRight size={14} />
        </button>
      </div>

      {/* HR Categories */}
      <div className="hr-page__categories">
        <h2 className="hr-page__section-title">Question Categories</h2>
        <div className="hr-page__category-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="hr-page__category-card">
              <div className="hr-page__category-header">
                <div className="hr-page__category-icon">
                  {categoryIcons[cat.id]}
                </div>
                <h3>{cat.name}</h3>
              </div>
              <div className="hr-page__category-questions">
                {cat.questions.map((q, i) => (
                  <div key={i} className="hr-page__category-q">{q}</div>
                ))}
              </div>
              <button className="btn btn--secondary btn--sm" onClick={() => navigate(`/dashboard/hr/${questions.find(q => q.category === cat.id)?.id}`)}>
                Practice {cat.name}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Practice Modes */}
      <div className="hr-page__modes">
        <h2 className="hr-page__section-title">Practice Modes</h2>
        <div className="hr-page__mode-grid">
          {practiceModes.map((mode) => (
            <div key={mode.id} className={`hr-page__mode-card ${mode.premium && !isPro ? 'hr-page__mode-card--premium' : ''}`}>
              {mode.premium && !isPro && <span className="hr-page__mode-badge">Premium</span>}
              <div className="hr-page__mode-icon">
                {mode.id === 'quick' ? <Microphone size={22} weight="duotone" /> :
                 mode.id === 'full' ? <ChatCircle size={22} weight="duotone" /> :
                 <Sparkle size={22} weight="duotone" />}
              </div>
              <h3>{mode.name}</h3>
              <p className="hr-page__mode-desc">{mode.description}</p>
              <span className="hr-page__mode-duration">
                <Clock size={14} /> {mode.duration}
              </span>
              {mode.premium && !isPro ? (
                <button className="btn btn--primary btn--sm" onClick={() => setShowUpgrade(true)}>
                  <Lightning size={14} /> Upgrade to Pro
                </button>
              ) : (
                <button className="btn btn--secondary btn--sm">
                  Start <ArrowRight size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Question List */}
      <div className="hr-page__questions">
        <h2 className="hr-page__section-title">All Questions</h2>
        <div className="hr-page__question-list">
          {questions.map((q) => (
            <div key={q.id} className="hr-page__question-row" onClick={() => navigate(`/dashboard/hr/${q.id}`)}>
              <div className="hr-page__q-icon">
                {statusIcons[q.status.toLowerCase().replace(' ', '-')] || <div className="hr-page__status-dot" />}
              </div>
              <div className="hr-page__q-info">
                <span className="hr-page__q-title">{q.title}</span>
                <span className="hr-page__q-category">{q.category}</span>
              </div>
              <span className={`hr-page__q-status hr-page__q-status--${q.status.toLowerCase().replace(' ', '-')}`}>{q.status}</span>
              <span className="hr-page__q-action">{q.startText}</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Feedback */}
      <div className="hr-page__feedback">
        <div className="hr-page__feedback-icon">
          <Sparkle size={20} weight="duotone" />
        </div>
        <div className="hr-page__feedback-content">
          <h4>AI Feedback</h4>
          <p>{progress.aiFeedback}</p>
        </div>
      </div>

      {/* Recent Sessions */}
      <div className="hr-page__sessions">
        <h2 className="hr-page__section-title">Recent Sessions</h2>
        <div className="hr-page__session-list">
          {progress.recentSessions.map((session, i) => (
            <div key={i} className="hr-page__session-row">
              <div className="hr-page__session-info">
                <span className="hr-page__session-question">{session.question}</span>
                <span className={`hr-page__session-status hr-page__session-status--${session.status}`}>
                  {session.status === 'completed' ? 'Completed' : 'Not completed'}
                </span>
              </div>
              {session.score && (
                <span className="hr-page__session-score">{session.score}%</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <UpgradeModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </div>
  );
}
