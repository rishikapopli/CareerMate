import './EmptyState.css';

export default function EmptyState({ title, description, buttonText, onButtonClick }) {
  return (
    <div className="empty-state">
      <svg className="empty-state__icon" viewBox="0 0 24 24" width="48" height="48">
        <path d="M10 9a5 5 0 0 0 7.54.94l3.81 3.83a1 1 0 0 0 1.12-1.62l-3.83-3.81A5 5 0 0 0 19.54 11H10v2h9.54a1 1 0 0 0 .77-1.85l-3.83-3.82a1 1 0 0 0-1.12-1.62L2 9a5 5 0 0 0-.77-1.85l3.81-3.83a1 1 0 0 0-1.12 1.62L2 15a5 5 0 0 0 .77 1.85l-3.83 3.81a1 1 0 0 0 1.12 1.62l3.81 3.83H10z" />
        <path d="M0 0h24v24H0z" fill="none" />
      </svg>
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__description">{description}</p>
      {buttonText && (
        <button className="empty-state__button" onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
}
