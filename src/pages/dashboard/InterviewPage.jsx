import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InterviewService from '../../services/interviewService';
import { ArrowRight, Clock, WarningCircle, CheckCircle, ListChecks, Robot } from '@phosphor-icons/react';
import './InterviewPage.css';

export default function InterviewPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('setup');
  const [setup, setSetup] = useState(() => InterviewService.getInterviewSetup());
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState('');
  const [answers, setAnswers] = useState([]);
  const [results, setResults] = useState(null);
  const [elapsed, setElapsed] = useState(0);

  const roles = InterviewService.getInterviewRoles();
  const difficulties = InterviewService.getInterviewDifficulties();
  const types = InterviewService.getInterviewTypes();
  const durations = InterviewService.getInterviewDurations();

  const totalQuestions = 5;
  const questions = [
    'Explain the difference between `useState` and `useReducer` hooks.',
    'How would you optimize a React component that re-renders frequently?',
    'Describe the virtual DOM and how React uses it for updates.',
    'What are React keys and why are they important in lists?',
    'Explain the useEffect cleanup function and when it runs.',
  ];

  const handleSetupChange = (key, value) => {
    setSetup(prev => ({ ...prev, [key]: value }));
  };

  const startInterview = () => {
    setActiveTab('interview');
    setCurrentQuestion(0);
    setAnswers([]);
    setAnswer('');
    setElapsed(0);
  };

  const submitAnswer = () => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    setAnswer('');
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      completeInterview(newAnswers);
    }
  };

  const completeInterview = (finalAnswers) => {
    const score = InterviewService.getInterviewResults();
    setResults(score);
    setActiveTab('results');
  };

  const endInterview = () => {
    setActiveTab('setup');
    setCurrentQuestion(0);
    setAnswers([]);
    setAnswer('');
    setResults(null);
  };

  return (
    <div className="interview-page">
      {/* SETUP */}
      {activeTab === 'setup' && (
        <>
          <div className="interview-page__header">
            <div className="interview-page__header-left">
              <div className="interview-page__header-icon">
                <Robot size={24} weight="duotone" />
              </div>
              <div>
                <h1 className="interview-page__title">AI Mock Interview</h1>
                <p className="interview-page__subtitle">Practice realistic interviews and receive personalized feedback.</p>
              </div>
            </div>
          </div>

          <div className="interview-page__setup">
            <div className="interview-page__setup-row">
              <label>Role</label>
              <select value={setup.role} onChange={(e) => handleSetupChange('role', e.target.value)}>
                {roles.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div className="interview-page__setup-row">
              <label>Difficulty</label>
              <div className="interview-page__pills">
                {difficulties.map((d) => (
                  <button
                    key={d.key}
                    className={`interview-page__pill ${setup.difficulty === d.label ? 'active' : ''}`}
                    onClick={() => handleSetupChange('difficulty', d.label)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="interview-page__setup-row">
              <label>Interview Type</label>
              <div className="interview-page__pills">
                {types.map((t) => (
                  <button
                    key={t.key}
                    className={`interview-page__pill ${setup.type === t.label ? 'active' : ''}`}
                    onClick={() => handleSetupChange('type', t.label)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="interview-page__setup-row">
              <label>Duration</label>
              <div className="interview-page__pills">
                {durations.map((d) => (
                  <button
                    key={d.key}
                    className={`interview-page__pill ${setup.duration === d.label ? 'active' : ''}`}
                    onClick={() => handleSetupChange('duration', d.label)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="interview-page__setup-summary">
              <div className="interview-page__summary-item">
                <span className="interview-page__summary-label">Role</span>
                <span className="interview-page__summary-value">{setup.role}</span>
              </div>
              <div className="interview-page__summary-item">
                <span className="interview-page__summary-label">Difficulty</span>
                <span className="interview-page__summary-value">{setup.difficulty}</span>
              </div>
              <div className="interview-page__summary-item">
                <span className="interview-page__summary-label">Type</span>
                <span className="interview-page__summary-value">{setup.type}</span>
              </div>
              <div className="interview-page__summary-item">
                <span className="interview-page__summary-label">Duration</span>
                <span className="interview-page__summary-value">{setup.duration}</span>
              </div>
              <div className="interview-page__summary-item">
                <span className="interview-page__summary-label">Questions</span>
                <span className="interview-page__summary-value">{totalQuestions}</span>
              </div>
            </div>

            <button className="btn btn--primary interview-page__start-btn" onClick={startInterview}>
              Start Interview <ArrowRight size={16} />
            </button>
          </div>
        </>
      )}

      {/* INTERVIEW ROOM */}
      {activeTab === 'interview' && (
        <>
          <div className="interview-page__room-header">
            <div className="interview-page__room-title">
              <Robot size={20} weight="duotone" />
              <span>CareerMate AI Interview</span>
            </div>
            <div className="interview-page__room-progress">
              Question {currentQuestion + 1} of {totalQuestions}
            </div>
          </div>

          <div className="interview-page__room">
            <div className="interview-page__ai-area">
              <div className="interview-page__ai-avatar">
                <Robot size={32} weight="duotone" />
              </div>
              <div className="interview-page__ai-bubble">
                <p className="interview-page__ai-name">CareerMate AI</p>
                <p className="interview-page__ai-question">{questions[currentQuestion]}</p>
              </div>
            </div>

            <div className="interview-page__answer-area">
              <label className="interview-page__answer-label">Your Answer</label>
              <textarea
                className="interview-page__answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here..."
                rows={6}
              />
            </div>

            <div className="interview-page__room-actions">
              <button className="btn btn--secondary" onClick={endInterview}>
                End Interview
              </button>
              <button
                className="btn btn--primary"
                onClick={submitAnswer}
                disabled={!answer.trim()}
              >
                {currentQuestion < totalQuestions - 1 ? 'Next Question' : 'Submit Interview'} <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="interview-page__progress-bar">
            <div className="interview-page__progress-fill" style={{ width: `${((currentQuestion) / totalQuestions) * 100}%` }} />
          </div>
        </>
      )}

      {/* RESULTS */}
      {activeTab === 'results' && results && (
        <>
          <div className="interview-page__header">
            <div className="interview-page__header-left">
              <div className="interview-page__header-icon">
                <CheckCircle size={24} weight="duotone" />
              </div>
              <div>
                <h1 className="interview-page__title">Interview Results</h1>
                <p className="interview-page__subtitle">Here is how you performed in your mock interview.</p>
              </div>
            </div>
          </div>

          <div className="interview-page__results-score">
            <div className="interview-page__results-ring">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" strokeWidth="8" stroke="var(--border)" />
                <circle
                  cx="50" cy="50" r="40" fill="none" strokeWidth="8"
                  strokeLinecap="round" transform="rotate(-90 50 50)"
                  style={{ strokeDasharray: 251.2, strokeDashoffset: 251.2 - (results.overallScore / 100) * 251.2, stroke: 'var(--accent)' }}
                />
              </svg>
              <div className="interview-page__results-value">
                <span className="interview-page__results-number">{results.overallScore}</span>
                <span className="interview-page__results-max">/100</span>
              </div>
            </div>
            <h3>Overall Score</h3>
          </div>

          <div className="interview-page__results-grid">
            <div className="interview-page__result-card">
              <span className="interview-page__result-label">Technical Knowledge</span>
              <span className="interview-page__result-value">{results.technicalKnowledge}%</span>
              <div className="interview-page__result-bar">
                <div className="interview-page__result-fill" style={{ width: `${results.technicalKnowledge}%` }} />
              </div>
            </div>
            <div className="interview-page__result-card">
              <span className="interview-page__result-label">Communication</span>
              <span className="interview-page__result-value">{results.communication}%</span>
              <div className="interview-page__result-bar">
                <div className="interview-page__result-fill" style={{ width: `${results.communication}%` }} />
              </div>
            </div>
            <div className="interview-page__result-card">
              <span className="interview-page__result-label">Confidence</span>
              <span className="interview-page__result-value">{results.confidence}%</span>
              <div className="interview-page__result-bar">
                <div className="interview-page__result-fill" style={{ width: `${results.confidence}%` }} />
              </div>
            </div>
            <div className="interview-page__result-card">
              <span className="interview-page__result-label">Answer Quality</span>
              <span className="interview-page__result-value">{results.answerQuality}%</span>
              <div className="interview-page__result-bar">
                <div className="interview-page__result-fill" style={{ width: `${results.answerQuality}%` }} />
              </div>
            </div>
          </div>

          <div className="interview-page__results-areas">
            <h3>Areas to Improve</h3>
            <div className="interview-page__areas-list">
              {results.areasToImprove.map((area, i) => (
                <div key={i} className="interview-page__area-item">
                  <WarningCircle size={16} weight="duotone" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="interview-page__results-actions">
            <button className="btn btn--secondary" onClick={endInterview}>Back to Setup</button>
            <button className="btn btn--primary" onClick={() => navigate('/dashboard/progress')}>View Progress</button>
          </div>
        </>
      )}
    </div>
  );
}
