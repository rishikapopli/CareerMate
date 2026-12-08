// Pieces shared by the four practice pages
import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react';
import './practice.css';

export function Head({ title, subtitle, children }) {
  return (
    <header className="pr-head">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {children}
    </header>
  );
}

// A row of figures with no boxes around them
export function Figures({ items }) {
  return (
    <dl className="pr-figures">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Filters({ search, onSearch, difficulty, onDifficulty, levels, children }) {
  return (
    <div className="pr-filters">
      <label className="pr-search">
        <MagnifyingGlass size={16} />
        <input type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Search questions..." aria-label="Search questions" />
      </label>
      <div className="pr-segment" role="group" aria-label="Difficulty">
        {levels.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={difficulty === value} onClick={() => onDifficulty(value)}>{label}</button>
        ))}
      </div>
      {children}
    </div>
  );
}

const slug = (text) => text.toLowerCase().replace(' ', '-');

export function QuestionList({ questions, onOpen, empty }) {
  if (!questions.length) return <div className="pr-empty">{empty || 'No questions found. Try adjusting your filters.'}</div>;

  return (
    <ul className="pr-list">
      {questions.map((q) => (
        <li key={q.id}>
          <button type="button" onClick={() => onOpen(q)}>
            <i className={`pr-dot pr-dot--${slug(q.status)}`} />
            <span className="pr-list__title">
              {q.title}
              <small>{q.topic || q.category.charAt(0).toUpperCase() + q.category.slice(1)}{q.bestTime && q.bestTime !== '—' ? `, best ${q.bestTime}` : ''}</small>
            </span>
            {q.difficulty && <span className={`pr-level pr-level--${slug(q.difficulty)}`}>{q.difficulty}</span>}
            <span className="pr-list__status">{q.status}</span>
            <span className="pr-list__action">
              {q.startText !== '—' ? q.startText : 'Review'} <ArrowRight size={13} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
