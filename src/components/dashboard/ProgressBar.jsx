import './ProgressBar.css';

export default function ProgressBar({ value, max = 100, label, showPercentage = true }) {
  const percent = (value / max) * 100;

  return (
    <div className="progress-bar">
      <div className="progress-bar__track">
        <div className="progress-bar__filled" style={{ width: `${percent}%` }} />
      </div>
      {showPercentage && (
        <span className="progress-bar__label">
          {label ? `${label} ` : ''}{Math.round(percent)}%
        </span>
      )}
    </div>
  );
}
