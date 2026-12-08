import { useState } from 'react';
import QuizService from '../../services/quizService';
import { ArrowRight, CheckCircle, Clock, ListChecks, Trophy, WarningCircle } from '@phosphor-icons/react';
import './QuizzesPage.css';

export default function QuizzesPage() {
  const [categories] = useState(() => QuizService.getQuizCategories());
  const [quizCards] = useState(() => QuizService.getQuizCards());
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const sampleQuestions = [
    { q: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n^2)', 'O(1)'], correct: 1 },
    { q: 'Which data structure uses FIFO ordering?', options: ['Stack', 'Queue', 'Tree', 'Graph'], correct: 1 },
    { q: 'What does "DRY" stand for?', options: ['Do Repeat Yourself', 'Don\'t Repeat Yourself', 'Data Repeat Yield', 'Do Run Yesterday'], correct: 1 },
    { q: 'Which is NOT a primitive type in JavaScript?', options: ['String', 'Boolean', 'Object', 'Number'], correct: 2 },
    { q: 'What is the default port for React dev server?', options: ['3000', '8080', '5000', '4200'], correct: 0 },
  ];

  const filteredQuizzes = selectedCategory === 'all'
    ? quizCards
    : quizCards.filter(q => q.category.toLowerCase() === selectedCategory);

  const startQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setQuizIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowResult(false);
  };

  const selectAnswer = (idx) => {
    setSelectedAnswer(idx);
  };

  const nextQuestion = () => {
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    setSelectedAnswer(null);
    if (quizIndex < sampleQuestions.length - 1) {
      setQuizIndex(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const goBack = () => {
    setActiveQuiz(null);
    setQuizIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowResult(false);
  };

  const score = showResult
    ? answers.reduce((acc, a, i) => acc + (a === sampleQuestions[i].correct ? 1 : 0), 0)
    : 0;

  // Active quiz view
  if (activeQuiz && !showResult) {
    const q = sampleQuestions[quizIndex];
    return (
      <div className="quizzes-page">
        <div className="quizzes-page__quiz-header">
          <div className="quizzes-page__quiz-header-left">
            <ListChecks size={24} weight="duotone" />
            <div>
              <h1 className="quizzes-page__title">{activeQuiz.title}</h1>
              <p className="quizzes-page__subtitle">Question {quizIndex + 1} of {sampleQuestions.length} | {activeQuiz.difficulty} | {activeQuiz.time}</p>
            </div>
          </div>
          <button className="btn btn--secondary" onClick={goBack}>Exit Quiz</button>
        </div>

        <div className="quizzes-page__quiz-progress">
          <div className="quizzes-page__quiz-progress-fill" style={{ width: `${((quizIndex + 1) / sampleQuestions.length) * 100}%` }} />
        </div>

        <div className="quizzes-page__quiz-card">
          <h3 className="quizzes-page__quiz-question">{q.q}</h3>
          <div className="quizzes-page__quiz-options">
            {q.options.map((opt, i) => (
              <button
                key={i}
                className={`quizzes-page__quiz-option ${selectedAnswer === i ? 'active' : ''}`}
                onClick={() => selectAnswer(i)}
              >
                <span className="quizzes-page__quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="quizzes-page__quiz-nav">
          <button className="btn btn--secondary" onClick={() => { if (quizIndex > 0) { setQuizIndex(prev => prev - 1); setSelectedAnswer(null); } }} disabled={quizIndex === 0}>Previous</button>
          <button className="btn btn--primary" onClick={nextQuestion} disabled={selectedAnswer === null}>
            {quizIndex < sampleQuestions.length - 1 ? 'Next' : 'Submit Quiz'} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // Results view
  if (activeQuiz && showResult) {
    const correct = answers.filter((a, i) => a === sampleQuestions[i].correct).length;
    return (
      <div className="quizzes-page">
        <div className="quizzes-page__quiz-header">
          <div className="quizzes-page__quiz-header-left">
            <Trophy size={24} weight="duotone" />
            <div>
              <h1 className="quizzes-page__title">Quiz Results</h1>
              <p className="quizzes-page__subtitle">{activeQuiz.title}</p>
            </div>
          </div>
        </div>

        <div className="quizzes-page__result-score">
          <div className="quizzes-page__result-ring">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" strokeWidth="8" stroke="var(--border)" />
              <circle cx="50" cy="50" r="40" fill="none" strokeWidth="8" strokeLinecap="round" transform="rotate(-90 50 50)"
                style={{ strokeDasharray: 251.2, strokeDashoffset: 251.2 - (correct / sampleQuestions.length) * 251.2, stroke: 'var(--accent)' }} />
            </svg>
            <div className="quizzes-page__result-value">
              <span className="quizzes-page__result-number">{correct}</span>
              <span className="quizzes-page__result-max">/{sampleQuestions.length}</span>
            </div>
          </div>
          <h3>Correct Answers</h3>
        </div>

        <div className="quizzes-page__result-grid">
          <div className="quizzes-page__result-card">
            <CheckCircle size={18} weight="duotone" />
            <div>
              <span className="quizzes-page__result-stat">{correct}</span>
              <span className="quizzes-page__result-label">Correct</span>
            </div>
          </div>
          <div className="quizzes-page__result-card">
            <WarningCircle size={18} weight="duotone" />
            <div>
              <span className="quizzes-page__result-stat">{sampleQuestions.length - correct}</span>
              <span className="quizzes-page__result-label">Incorrect</span>
            </div>
          </div>
          <div className="quizzes-page__result-card">
            <Trophy size={18} weight="duotone" />
            <div>
              <span className="quizzes-page__result-stat">{Math.round((correct / sampleQuestions.length) * 100)}%</span>
              <span className="quizzes-page__result-label">Accuracy</span>
            </div>
          </div>
        </div>

        <div className="quizzes-page__result-actions">
          <button className="btn btn--secondary" onClick={goBack}>Back to Quizzes</button>
          <button className="btn btn--primary" onClick={() => startQuiz(activeQuiz)}>Retry Quiz</button>
        </div>
      </div>
    );
  }

  // Quiz hub
  return (
    <div className="quizzes-page">
      <div className="quizzes-page__header">
        <div className="quizzes-page__header-left">
          <div className="quizzes-page__header-icon">
            <ListChecks size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="quizzes-page__title">Quizzes</h1>
            <p className="quizzes-page__subtitle">Test your knowledge and track your interview readiness.</p>
          </div>
        </div>
      </div>

      <div className="quizzes-page__filters">
        <button
          className={`quizzes-page__pill ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >All</button>
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`quizzes-page__pill ${selectedCategory === cat.key ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.key)}
          >{cat.label}</button>
        ))}
      </div>

      <div className="quizzes-page__grid">
        {filteredQuizzes.length === 0 ? (
          <div className="quizzes-page__empty">
            <p>No quizzes found for this category.</p>
          </div>
        ) : (
          filteredQuizzes.map((quiz) => (
            <div key={quiz.id} className="quizzes-page__card">
              <div className="quizzes-page__card-top">
                <span className="quizzes-page__card-category">{quiz.category}</span>
                <span className={`quizzes-page__card-diff quizzes-page__card-diff--${quiz.difficulty.toLowerCase()}`}>{quiz.difficulty}</span>
              </div>
              <h3 className="quizzes-page__card-title">{quiz.title}</h3>
              <div className="quizzes-page__card-meta">
                <span><ListChecks size={14} /> {quiz.questions} questions</span>
                <span><Clock size={14} /> {quiz.time}</span>
                {quiz.bestScore > 0 && <span><Trophy size={14} /> {quiz.bestScore}%</span>}
              </div>
              <button className="btn btn--primary quizzes-page__card-btn" onClick={() => startQuiz(quiz)}>
                Start Quiz <ArrowRight size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
