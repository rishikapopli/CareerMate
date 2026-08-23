import './ReadinessScore.css';

export default function ReadinessScore({ score }) {
  const rotation = (score / 100) * 180;

  return (
    <div className="readiness">
      <div className="readiness__gauge">
        <div className="readiness__track" />
        <div
          className="readiness__fill"
          style={{ transform: `rotate(${60 + rotation * 0.8}deg)` }}
        />
        <div className="readiness__value">
          <span className="readiness__number">{score}</span>
          <span className="readiness__percent">%</span>
        </div>
      </div>
      <div className="readiness__label">
        <span>Readiness Score</span>
      </div>
    </div>
  );
}
