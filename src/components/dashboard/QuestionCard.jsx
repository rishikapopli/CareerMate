import { Lightning, Play, CheckCircle, Clock } from '@phosphor-icons/react';
import './QuestionCard.css';

export default function QuestionCard({ problem, onStart, isCompleted }) {
  return (
    <div className="question-card" onClick={onStart} role="button" tabIndex={0} aria-label={`Start ${problem.title}`}>
      <div className="question-card__header">
        <div className="question-card__info">
          <h3 className="question-card__title">{problem.title}</h3>
          <p className="question-card__difficulty">{problem.difficulty}</p>
        </div>
        <div className={`question-card__status status status--${problem.difficulty?.toLowerCase() || 'default'}`}>
          {problem.status}
        </div>
      </div>
      <div className="question-card__meta">
        <span className="meta-item">
          <Clock size={14} />
          {problem.topic}
        </span>
        <span className="meta-item">
          <Play size={14} weight="fill" />
          {problem.bestTime || '—'}
        </span>
      </div>
      {isCompleted ? (
        <CheckCircle size={20} weight="fill" className="check" />
      ) : (
        <div className="question-card__action">
          <span className="action-text">{problem.startText}</span>
          <Lightning size={16} weight="fill" className="spark" />
        </div>
      )}
    </div>
  );
}
