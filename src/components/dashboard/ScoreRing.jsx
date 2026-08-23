import './ScoreRing.css';

export default function ScoreRing({ score, max = 100, size = 100, showLabel = true }) {
  const percent = Math.min((score / max) * 100, 100);
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="score-ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="score-ring__svg">
        <circle
          className="score-ring__track"
          cx="50"
          cy="50"
          r="40"
          fill="none"
          strokeWidth="8"
        />
        <circle
          className="score-ring__progress"
          cx="50"
          cy="50"
          r="40"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
        />
      </svg>
      {showLabel && (
        <span className="score-ring__value">{score}</span>
      )}
    </div>
  );
}