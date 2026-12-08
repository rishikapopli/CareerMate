import { useState } from 'react';
import './ProgressChart.css';

const views = [
  { key: 'overview', label: 'Overview' },
  { key: 'questions', label: 'Questions' },
  { key: 'accuracy', label: 'Accuracy' },
  { key: 'time', label: 'Time' },
];

// Unit written on the scale in each view
const units = { questions: '', accuracy: '%', time: ' min' };

// A smooth curve through the points that never overshoots them
const curve = (points) => points.reduce((path, [x, y], i) => {
  if (!i) return `M${x},${y}`;
  const [px, py] = points[i - 1];
  const mid = (px + x) / 2;
  return `${path} C${mid},${py} ${mid},${y} ${x},${y}`;
}, '');

export default function ProgressChart({ data, accuracy }) {
  const [view, setView] = useState('overview');
  const [range, setRange] = useState('week');
  const [day, setDay] = useState(() => data.questions.indexOf(Math.max(...data.questions)));

  const key = view === 'overview' ? 'questions' : view;
  const count = data.labels.length;
  const top = key === 'accuracy' ? 100 : Math.ceil(Math.max(...data[key]) / 10) * 10;
  const x = (i) => ((i + 0.5) / count) * 100;
  const place = (values, max) => values.map((v, i) => [x(i), 100 - (v / max) * 100]);

  const points = place(data[key], top);
  const line = curve(points);
  const [, y] = points[day];
  const edge = day === 0 ? 'start' : day === count - 1 ? 'end' : 'middle';

  return (
    <div className="progress-chart">
      <div className="progress-chart__header">
        <div>
          <h2>Weekly Preparation Progress</h2>
          <p>Overall accuracy <b>{accuracy}%</b></p>
        </div>
        <div className="progress-chart__range">
          {['week', 'month'].map((r) => (
            <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}>
              {r === 'week' ? 'Week' : 'Month'}
            </button>
          ))}
        </div>
      </div>

      <div className="progress-chart__bar">
        <div className="progress-chart__views">
          {views.map((v) => (
            <button key={v.key} type="button" aria-pressed={view === v.key} onClick={() => setView(v.key)}>
              {v.label}
            </button>
          ))}
        </div>
        {view === 'overview' && (
          <p className="progress-chart__legend"><span>Questions</span><span>Accuracy</span></p>
        )}
      </div>

      {range === 'month' && (
        <p className="progress-chart__note" role="status">
          Monthly history isn&apos;t recorded yet, so this still shows the current week.
        </p>
      )}

      <div className="progress-chart__plot">
        <div className="progress-chart__scale" aria-hidden="true">
          {[1, 0.5, 0].map((f) => <span key={f}>{top * f}{units[key]}</span>)}
        </div>

        <div className="progress-chart__area">
          <svg key={view} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="progress-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="currentColor" stopOpacity="0.3" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${line} L${x(count - 1)},100 L${x(0)},100 Z`} fill="url(#progress-fade)" />
            <path className="progress-chart__line" d={line} />
            {view === 'overview' && <path className="progress-chart__second" d={curve(place(data.accuracy, 100))} />}
          </svg>

          <i className="progress-chart__guide" style={{ left: `${x(day)}%` }} />
          <i className="progress-chart__dot" style={{ left: `${x(day)}%`, top: `${y}%` }} />
          <div
            className={`progress-chart__tip progress-chart__tip--${edge} ${y < 45 ? 'progress-chart__tip--below' : ''}`}
            style={{ left: `${x(day)}%`, top: `${y}%` }}
            aria-live="polite"
          >
            <b>{data.labels[day]}</b>
            <span>{data.questions[day]} questions</span>
            <span>{data.accuracy[day]}% accuracy</span>
            <span>{data.time[day]} min</span>
          </div>

          <div className="progress-chart__days">
            {data.labels.map((label, i) => (
              <button
                key={label}
                type="button"
                className={i === day ? 'is-picked' : ''}
                aria-label={`${label}: ${data.questions[i]} questions, ${data.accuracy[i]}% accuracy, ${data.time[i]} minutes`}
                onMouseEnter={() => setDay(i)}
                onFocus={() => setDay(i)}
                onClick={() => setDay(i)}
              >
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
