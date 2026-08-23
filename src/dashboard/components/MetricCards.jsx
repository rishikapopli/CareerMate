import { TrendUp, TrendDown } from '@phosphor-icons/react';
import './MetricCards.css';

export default function MetricCards({ data }) {
  const metrics = [
    {
      label: 'Questions Attempted',
      value: data.questionsAttempted,
      suffix: '',
      trend: 'up',
      trendValue: '+23 this week',
    },
    {
      label: 'Accuracy Score',
      value: data.accuracy,
      suffix: '%',
      trend: 'up',
      trendValue: '+4% vs last week',
    },
    {
      label: 'Practice Time',
      value: data.practiceTime,
      suffix: 'h',
      trend: 'up',
      trendValue: '+2h this week',
    },
    {
      label: 'Current Streak',
      value: data.currentStreak,
      suffix: ' days',
      trend: 'up',
      trendValue: 'Keep going!',
      icon: 'fire',
    },
  ];

  return (
    <div className="metric-cards">
      {metrics.map((m) => (
        <div key={m.label} className="metric-card">
          <span className="metric-card__value">
            {m.value}{m.suffix}
            {m.icon === 'fire' && <span className="metric-card__fire">🔥</span>}
          </span>
          <span className="metric-card__label">{m.label}</span>
          <span className={`metric-card__trend metric-card__trend--${m.trend}`}>
            {m.trend === 'up' ? <TrendUp size={14} /> : <TrendDown size={14} />}
            {m.trendValue}
          </span>
        </div>
      ))}
    </div>
  );
}
