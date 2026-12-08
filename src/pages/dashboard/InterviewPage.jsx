import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import InterviewService from '../../services/interviewService';
import { ArrowRight, Atom, ChatsCircle, Code, Coffee, Microphone, Stack, TreeStructure, X } from '@phosphor-icons/react';
import './InterviewPage.css';

const roleIcons = {
  'Frontend Developer': Atom, 'Java Developer': Coffee, 'Software Engineer': Stack,
  'Data Structures': TreeStructure, 'General Technical': Code, HR: ChatsCircle,
};

// Heights of the bars in the voice waveform
const wave = [10, 18, 28, 16, 36, 24, 44, 30, 20, 38, 26, 14, 32, 20, 12];

const scores = [
  ['technicalKnowledge', 'Technical Knowledge'],
  ['communication', 'Communication'],
  ['confidence', 'Confidence'],
  ['answerQuality', 'Answer Quality'],
];

export default function InterviewPage() {
  const navigate = useNavigate();
  const { state } = useLocation(); // choices made on the dashboard, if you came from there
  const [activeTab, setActiveTab] = useState(state?.start ? 'interview' : 'setup');
  const [setup, setSetup] = useState(() => ({ ...InterviewService.getInterviewSetup(), ...state?.setup }));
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

  const words = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  return (
    <div className="interview-page">
      {/* SETUP */}
      {activeTab === 'setup' && (
        <>
          <header className="iv-head">
            <h1>AI Mock Interview</h1>
            <p>Practice realistic interviews and receive personalized feedback.</p>
          </header>

          <div className="iv-setup">
            <div className="iv-card iv-options">
              <fieldset>
                <legend>Role</legend>
                <div className="iv-roles">
                  {roles.map((r) => {
                    const Icon = roleIcons[r] || Code;
                    return (
                      <button key={r} type="button" aria-pressed={setup.role === r} onClick={() => handleSetupChange('role', r)}>
                        <Icon size={24} /> {r}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend>Difficulty</legend>
                <div className="iv-levels">
                  {difficulties.map((d, i) => (
                    <button key={d.key} type="button" aria-pressed={setup.difficulty === d.label} onClick={() => handleSetupChange('difficulty', d.label)}>
                      <span aria-hidden="true">
                        {[0, 1, 2].map((bar) => <i key={bar} className={bar <= i ? 'is-on' : ''} />)}
                      </span>
                      {d.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="iv-pair">
                {[['type', 'Interview Type', types], ['duration', 'Duration', durations]].map(([key, label, options]) => (
                  <fieldset key={key}>
                    <legend>{label}</legend>
                    <div className="iv-segment">
                      {options.map((o) => (
                        <button key={o.key} type="button" aria-pressed={setup[key] === o.label} onClick={() => handleSetupChange(key, o.label)}>
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>
            </div>

            <aside className="iv-session">
              <h2>Your session</h2>
              <p className="iv-session__line" aria-live="polite">
                <b>{setup.duration}</b> of <b>{setup.type}</b> questions for <b>{setup.role}</b>, at <b>{setup.difficulty}</b> level.
              </p>
              <p className="iv-session__count">{totalQuestions} questions, answered in writing.</p>
              <div className="iv-wave" aria-hidden="true">
                <Microphone size={22} weight="fill" />
                {wave.map((height, i) => <i key={i} style={{ height, animationDelay: `${i * 0.09}s` }} />)}
              </div>
              <button type="button" className="iv-btn iv-btn--primary" onClick={startInterview}>
                Start Interview <ArrowRight size={16} weight="bold" />
              </button>
            </aside>
          </div>
        </>
      )}

      {/* INTERVIEW ROOM */}
      {activeTab === 'interview' && (
        <div className="iv-room">
          <div className="iv-room__top">
            <p>Question {currentQuestion + 1} of {totalQuestions}</p>
            <button type="button" onClick={endInterview}><X size={14} weight="bold" /> End Interview</button>
          </div>
          <div className="iv-steps" aria-hidden="true">
            {questions.map((q, i) => (
              <i key={q} className={i < currentQuestion ? 'is-done' : i === currentQuestion ? 'is-now' : ''} />
            ))}
          </div>

          <div className="iv-stage">
            <div className="iv-wave" aria-hidden="true">
              <Microphone size={22} weight="fill" />
              {wave.map((height, i) => <i key={i} style={{ height, animationDelay: `${i * 0.09}s` }} />)}
            </div>
            <p>CareerMate AI asks</p>
            <h1 key={currentQuestion}>
              {questions[currentQuestion].split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}
            </h1>
          </div>

          <div className="iv-card iv-answer">
            <label htmlFor="iv-answer">Your Answer</label>
            <textarea
              id="iv-answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={7}
            />
            <div>
              <span>{words} {words === 1 ? 'word' : 'words'}</span>
              <button type="button" className="iv-btn iv-btn--primary" onClick={submitAnswer} disabled={!answer.trim()}>
                {currentQuestion < totalQuestions - 1 ? 'Next Question' : 'Submit Interview'} <ArrowRight size={16} weight="bold" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESULTS */}
      {activeTab === 'results' && results && (
        <>
          <header className="iv-head">
            <h1>Interview Results</h1>
            <p>Here is how you performed in your mock interview.</p>
          </header>

          <div className="iv-card iv-results">
            <div className="iv-score" role="img" aria-label={`Overall score ${results.overallScore} out of 100`}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" />
                <circle className="iv-score__fill" cx="60" cy="60" r="52" pathLength="100" strokeDasharray={`${results.overallScore} 100`} />
              </svg>
              <p><b>{results.overallScore}</b> out of 100</p>
            </div>

            <dl className="iv-breakdown">
              {scores.map(([key, label]) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{results[key]}%</dd>
                  <span><i style={{ width: `${results[key]}%` }} /></span>
                </div>
              ))}
            </dl>
          </div>

          <div className="iv-improve">
            <h2>Areas to Improve</h2>
            <ol>
              {results.areasToImprove.map((area) => <li key={area}>{area}</li>)}
            </ol>
          </div>

          <div className="iv-actions">
            <button type="button" className="iv-btn" onClick={endInterview}>Back to Setup</button>
            <button type="button" className="iv-btn iv-btn--primary" onClick={() => navigate('/dashboard/progress')}>
              View Progress <ArrowRight size={16} weight="bold" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
