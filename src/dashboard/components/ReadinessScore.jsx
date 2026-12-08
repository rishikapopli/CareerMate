import './ReadinessScore.css';

export default function ReadinessScore({ score }) {
  return (
    <div className="readiness" role="img" aria-label={`Readiness score ${score} percent`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="52" />
        <circle className="readiness__fill" cx="60" cy="60" r="52" pathLength="100" strokeDasharray={`${score} 100`} />
      </svg>
      <span>{score}<small>%</small></span>
    </div>
  );
}
