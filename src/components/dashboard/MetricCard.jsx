import './MetricCard.css';

export default function MetricCard({ title, value, trend }) {
  return (
    <div className="metric-card">
      <span className="metric-card__title">{title}</span>
      <span className="metric-card__value">{value}</span>
      {trend && (
        <span className="metric-card__trend">
          {trend.startsWith('+') ? <svg className="icon" viewBox="0 0 24 24"><path d="M7.61 15.91l5.54 5.53 1.42-1.42L11 14.16l7.13-7.12L18.13 5.06l-1.42-1.42L11 7.84l-5.46 5.46L5.64.16l-1.42 1.42L11 2.14l7.13 7.12L4.87 15.91l-1.42 1.42L11 4.26l7.13 7.12z" fill="currentColor"/></svg> : <svg className="icon" viewBox="0 0 24 24"><path d="M7.61 8.6l5.54 5.53 1.42-1.42L11 7.12l7.13 7.12 1.42-1.42L12.42 5.76l-5.46 5.46L10.06 13.07l-1.42-1.42L8.64 9.55z" fill="currentColor"/></svg>}
          {trend}
        </span>
      )}
    </div>
  );
}
