import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import ReactService from '../../services/reactService';
import { Atom, ArrowRight, CheckCircle, Lock, Play, Target, Flame, Clock, TrendDown, Lightning } from '@phosphor-icons/react';
import './ReactPage.css';

export default function ReactPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [learningPath] = useState(() => ReactService.getReactLearningPath());
  const [topicGroups] = useState(() => ReactService.getReactTopicGroups());
  const [questions] = useState(() => ReactService.getReactQuestions());
  const [progress] = useState(() => ReactService.getReactProgress());
  const [challenge] = useState(() => ReactService.getReactChallenge());
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');

  const filteredQuestions = questions.filter((q) => {
    const matchesDifficulty = difficulty === 'all' || q.difficulty.toLowerCase() === difficulty;
    const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase());
    return matchesDifficulty && matchesSearch;
  });

  return (
    <div className="react-page">
      {/* Header */}
      <div className="react-page__header">
        <div className="react-page__header-left">
          <div className="react-page__header-icon">
            <Atom size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="react-page__title">React Interview Preparation</h1>
            <p className="react-page__subtitle">Build stronger React fundamentals and prepare for frontend interviews.</p>
          </div>
        </div>
        <div className="react-page__header-right">
          <span className="react-page__readiness-badge">React Readiness: {progress.readinessScore}%</span>
          <button className="btn btn--primary" onClick={() => {
            const next = questions.find(q => q.status === 'In Progress') || questions[0];
            if (next) navigate(`/dashboard/react/${next.id}`);
          }}>
            Continue Practice <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="react-page__progress-overview">
        <div className="react-page__progress-main">
          <div className="react-page__progress-ring">
            <svg viewBox="0 0 100 100" className="react-page__ring-svg">
              <circle className="react-page__ring-track" cx="50" cy="50" r="40" fill="none" strokeWidth="8" />
              <circle
                className="react-page__ring-fill"
                cx="50" cy="50" r="40" fill="none" strokeWidth="8"
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
                style={{ strokeDashoffset: (100 - progress.readinessScore) * 2.51 }}
              />
            </svg>
            <div className="react-page__ring-value">
              <span className="react-page__ring-number">{progress.readinessScore}</span>
              <span className="react-page__ring-percent">%</span>
            </div>
          </div>
          <div className="react-page__progress-info">
            <h3>React Readiness</h3>
            <p>Based on your practice performance</p>
          </div>
        </div>

        <div className="react-page__metrics">
          <div className="react-page__metric">
            <Target size={18} weight="duotone" />
            <div>
              <span className="react-page__metric-value">{progress.questionsSolved} / {progress.totalQuestions}</span>
              <span className="react-page__metric-label">Questions Solved</span>
            </div>
          </div>
          <div className="react-page__metric">
            <CheckCircle size={18} weight="duotone" />
            <div>
              <span className="react-page__metric-value">{progress.accuracy}%</span>
              <span className="react-page__metric-label">Accuracy</span>
            </div>
          </div>
          <div className="react-page__metric">
            <Flame size={18} weight="duotone" />
            <div>
              <span className="react-page__metric-value">{progress.currentStreak} days</span>
              <span className="react-page__metric-label">Practice Streak</span>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Path */}
      <div className="react-page__learning-path">
        <h2 className="react-page__section-title">Learning Path</h2>
        <div className="react-page__path-track">
          {learningPath.map((step, i) => (
            <div key={step.id} className="react-page__path-step">
              <div className={`react-page__path-node react-page__path-node--${step.status}`}>
                {step.status === 'completed' ? (
                  <CheckCircle size={18} weight="fill" />
                ) : step.status === 'current' ? (
                  <Play size={16} weight="fill" />
                ) : (
                  <Lock size={16} />
                )}
              </div>
              <div className="react-page__path-content">
                <span className={`react-page__path-name ${step.status === 'locked' ? 'react-page__path-name--locked' : ''}`}>
                  {step.name}
                </span>
                {step.status === 'current' && (
                  <span className="react-page__path-badge">In Progress</span>
                )}
              </div>
              {i < learningPath.length - 1 && (
                <div className={`react-page__path-connector react-page__path-connector--${step.status === 'completed' ? 'completed' : 'pending'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Topic Groups */}
      <div className="react-page__topics">
        <h2 className="react-page__section-title">Topics</h2>
        {topicGroups.map((group) => (
          <div key={group.name} className="react-page__topic-group">
            <h3 className="react-page__group-name">{group.name}</h3>
            <div className="react-page__topic-grid">
              {group.topics.map((topic) => (
                <div key={topic.id} className="react-page__topic-card">
                  <div className="react-page__topic-header">
                    <span className="react-page__topic-name">{topic.name}</span>
                    <span className="react-page__topic-score">{topic.progress}%</span>
                  </div>
                  <div className="react-page__topic-bar">
                    <div className="react-page__topic-fill" style={{ width: `${topic.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Weak Areas */}
      <div className="react-page__weak-areas">
        <h2 className="react-page__section-title">Improve These Skills</h2>
        <div className="react-page__weak-grid">
          {progress.weakAreas.map((area) => (
            <div key={area.name} className="react-page__weak-card">
              <div className="react-page__weak-info">
                <span className="react-page__weak-name">{area.name}</span>
                <span className="react-page__weak-score">{area.score}%</span>
              </div>
              <div className="react-page__weak-bar">
                <div className="react-page__weak-fill" style={{ width: `${area.score}%` }} />
              </div>
            </div>
          ))}
        </div>
        <button className="btn btn--secondary" onClick={() => setDifficulty('hard')}>
          Practice Weak Areas <ArrowRight size={14} />
        </button>
      </div>

      {/* Frontend Challenge */}
      <div className="react-page__challenge">
        <div className="react-page__challenge-icon">
          <Lightning size={20} weight="duotone" />
        </div>
        <div className="react-page__challenge-info">
          <h3>Frontend Challenge</h3>
          <p className="react-page__challenge-title">{challenge.title}</p>
          <p className="react-page__challenge-desc">{challenge.description}</p>
        </div>
        <div className="react-page__challenge-meta">
          <span className="react-page__challenge-diff">{challenge.difficulty}</span>
          <span className="react-page__challenge-time">
            <Clock size={14} /> {challenge.estimatedTime}
          </span>
        </div>
        <button className="btn btn--primary">Start Challenge</button>
      </div>

      {/* Interview Questions */}
      <div className="react-page__questions">
        <h2 className="react-page__section-title">Interview Questions</h2>
        <div className="react-page__filters">
          <input
            type="text"
            className="react-page__search"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="react-page__filter-pills">
            {['all', 'easy', 'medium', 'hard'].map((d) => (
              <button
                key={d}
                className={`react-page__pill ${difficulty === d ? 'active' : ''}`}
                onClick={() => setDifficulty(d)}
              >
                {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="react-page__question-list">
          {filteredQuestions.length === 0 ? (
            <div className="react-page__empty">
              <p>No questions found. Try adjusting your filters.</p>
            </div>
          ) : (
            filteredQuestions.map((q) => (
              <div key={q.id} className="react-page__question-row" onClick={() => navigate(`/dashboard/react/${q.id}`)}>
                <div className="react-page__q-info">
                  <span className="react-page__q-title">{q.title}</span>
                  <span className="react-page__q-topic">{q.topic}</span>
                </div>
                <span className={`react-page__q-difficulty react-page__q-difficulty--${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                <span className={`react-page__q-status react-page__q-status--${q.status.toLowerCase().replace(' ', '-')}`}>{q.status}</span>
                <span className="react-page__q-action">{q.startText}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
