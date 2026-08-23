import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import JavaService from '../../services/javaService';
import { Coffee, ArrowRight, Lightbulb, TrendDown, CheckCircle, Play, Clock, Target, Flame } from '@phosphor-icons/react';
import './JavaPage.css';

export default function JavaPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [questions] = useState(() => JavaService.getJavaQuestions());
  const [progress] = useState(() => JavaService.getJavaProgress());
  const [topicGroups] = useState(() => JavaService.getJavaTopicGroups());
  const [topics] = useState(() => JavaService.getJavaTopics());
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [topicFilter, setTopicFilter] = useState('all');

  const filteredQuestions = questions.filter((q) => {
    const matchesDifficulty = difficulty === 'all' || q.difficulty.toLowerCase() === difficulty;
    const matchesTopic = topicFilter === 'all' || q.topic === topicFilter;
    const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase());
    return matchesDifficulty && matchesTopic && matchesSearch;
  });

  const getTopicById = (id) => topics.find(t => t.id === id);

  return (
    <div className="java-page">
      {/* Header */}
      <div className="java-page__header">
        <div className="java-page__header-left">
          <div className="java-page__header-icon">
            <Coffee size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="java-page__title">Java Interview Preparation</h1>
            <p className="java-page__subtitle">Master Java concepts and prepare for technical interviews.</p>
          </div>
        </div>
        <div className="java-page__header-right">
          <span className="java-page__readiness-badge">Java Readiness: {progress.readinessScore}%</span>
          <button className="btn btn--primary" onClick={() => {
            const next = questions.find(q => q.status === 'In Progress') || questions[0];
            if (next) navigate(`/dashboard/java/${next.id}`);
          }}>
            Continue Practice <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="java-page__progress-overview">
        <div className="java-page__progress-main">
          <div className="java-page__progress-ring">
            <svg viewBox="0 0 100 100" className="java-page__ring-svg">
              <circle className="java-page__ring-track" cx="50" cy="50" r="40" fill="none" strokeWidth="8" />
              <circle
                className="java-page__ring-fill"
                cx="50" cy="50" r="40" fill="none" strokeWidth="8"
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
                style={{ strokeDashoffset: (100 - progress.readinessScore) * 2.51 }}
              />
            </svg>
            <div className="java-page__ring-value">
              <span className="java-page__ring-number">{progress.readinessScore}</span>
              <span className="java-page__ring-percent">%</span>
            </div>
          </div>
          <div className="java-page__progress-info">
            <h3>Java Readiness</h3>
            <p>Based on your practice performance</p>
          </div>
        </div>

        <div className="java-page__metrics">
          <div className="java-page__metric">
            <Target size={18} weight="duotone" />
            <div>
              <span className="java-page__metric-value">{progress.questionsSolved} / {progress.totalQuestions}</span>
              <span className="java-page__metric-label">Questions Solved</span>
            </div>
          </div>
          <div className="java-page__metric">
            <CheckCircle size={18} weight="duotone" />
            <div>
              <span className="java-page__metric-value">{progress.accuracy}%</span>
              <span className="java-page__metric-label">Accuracy</span>
            </div>
          </div>
          <div className="java-page__metric">
            <Flame size={18} weight="duotone" />
            <div>
              <span className="java-page__metric-value">{progress.practiceStreak} days</span>
              <span className="java-page__metric-label">Practice Streak</span>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Practice */}
      <div className="java-page__continue">
        <div className="java-page__continue-info">
          <h3>Continue Java Preparation</h3>
          <p className="java-page__continue-module">{progress.continueModule.name}</p>
          <p className="java-page__continue-meta">{progress.continueModule.completed} / {progress.continueModule.total} questions completed</p>
        </div>
        <button className="btn btn--primary" onClick={() => {
          const next = questions.find(q => q.status === 'In Progress');
          if (next) navigate(`/dashboard/java/${next.id}`);
        }}>
          Continue <ArrowRight size={16} />
        </button>
      </div>

      {/* Topic Groups */}
      <div className="java-page__topics">
        <h2 className="java-page__section-title">Java Topics</h2>
        {topicGroups.map((group) => (
          <div key={group.name} className="java-page__topic-group">
            <h3 className="java-page__group-name">{group.name}</h3>
            <div className="java-page__topic-grid">
              {group.topics.map((topicId) => {
                const topic = getTopicById(topicId);
                if (!topic) return null;
                return (
                  <div key={topic.id} className="java-page__topic-card" onClick={() => setTopicFilter(topic.name)}>
                    <div className="java-page__topic-header">
                      <span className="java-page__topic-name">{topic.name}</span>
                      <span className={`java-page__topic-difficulty java-page__topic-difficulty--${topic.difficulty.toLowerCase()}`}>
                        {topic.difficulty}
                      </span>
                    </div>
                    <p className="java-page__topic-desc">{topic.description}</p>
                    <div className="java-page__topic-progress">
                      <div className="java-page__topic-bar">
                        <div className="java-page__topic-fill" style={{ width: `${topic.progress}%` }} />
                      </div>
                      <span className="java-page__topic-percent">{topic.progress}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Recommendation */}
      <div className="java-page__recommendation">
        <Lightbulb size={20} weight="duotone" />
        <div className="java-page__rec-content">
          <h4>Recommended for You</h4>
          <p>{progress.recommendation.message}</p>
        </div>
        <button className="btn btn--secondary" onClick={() => setTopicFilter(progress.recommendation.topic)}>
          Practice {progress.recommendation.topic}
        </button>
      </div>

      {/* Question Bank */}
      <div className="java-page__question-bank">
        <h2 className="java-page__section-title">Question Bank</h2>
        <div className="java-page__filters">
          <input
            type="text"
            className="java-page__search"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="java-page__filter-group">
            <label>Difficulty:</label>
            <div className="java-page__filter-pills">
              {['all', 'easy', 'medium', 'hard'].map((d) => (
                <button
                  key={d}
                  className={`java-page__pill ${difficulty === d ? 'active' : ''}`}
                  onClick={() => setDifficulty(d)}
                >
                  {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="java-page__filter-group">
            <label>Topic:</label>
            <select className="java-page__select" value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
              <option value="all">All Topics</option>
              {topics.map((t) => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="java-page__question-list">
          {filteredQuestions.length === 0 ? (
            <div className="java-page__empty">
              <p>No questions found. Try adjusting your filters.</p>
            </div>
          ) : (
            filteredQuestions.map((q) => (
              <div key={q.id} className="java-page__question-row" onClick={() => navigate(`/dashboard/java/${q.id}`)}>
                <div className="java-page__q-info">
                  <span className="java-page__q-title">{q.title}</span>
                  <span className="java-page__q-topic">{q.topic}</span>
                </div>
                <span className={`java-page__q-difficulty java-page__q-difficulty--${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                <span className={`java-page__q-status java-page__q-status--${q.status.toLowerCase().replace(' ', '-')}`}>{q.status}</span>
                <span className="java-page__q-action">{q.startText}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
