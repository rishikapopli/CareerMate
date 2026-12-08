import { Fire } from '@phosphor-icons/react';
import ReadinessScore from './ReadinessScore';
import './MetricCards.css';

const sum = (list) => list.reduce((a, b) => a + b, 0);

// Each statistic gets its own kind of picture, so no two read the same
function Bars({ labels, values }) {
  const max = Math.max(...values);
  return (
    <div className="metrics__bars" aria-hidden="true">
      {labels.map((day, i) => <i key={day} title={`${day}: ${values[i]} questions`} style={{ height: `${(values[i] / max) * 100}%` }} />)}
    </div>
  );
}

function Line({ values }) {
  const max = Math.max(...values);
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 140 + 4},${44 - (v / max) * 38}`).join(' ');
  return (
    <svg className="metrics__line" viewBox="0 0 148 48" aria-hidden="true">
      <polyline points={points} />
    </svg>
  );
}

export default function MetricCards({ data }) {
  const { weeklyProgress: week } = data;
  const weekHours = (sum(week.time) / 60).toFixed(1);

  return (
    <section className="metrics" aria-label="Preparation statistics">
      <div className="metrics__ready">
        <h3>Interview Readiness</h3>
        <ReadinessScore score={data.readinessScore} />
      </div>

      <ul className="metrics__list">
        <li>
          <div>
            <h3>Questions Attempted</h3>
            <p>{sum(week.questions)} this week</p>
          </div>
          <Bars labels={week.labels} values={week.questions} />
          <strong>{data.questionsAttempted}</strong>
        </li>
        <li>
          <div>
            <h3>Practice Time</h3>
            <p>{weekHours}h logged this week</p>
          </div>
          <Line values={week.time} />
          <strong>{data.practiceTime}<small>h</small></strong>
        </li>
        <li>
          <div>
            <h3>Current Streak</h3>
            <p>Keep going!</p>
          </div>
          <div className="metrics__streak" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} className={i < data.currentStreak ? 'is-lit' : ''}>
                {i < data.currentStreak && <Fire size={12} weight="fill" />}
              </i>
            ))}
          </div>
          <strong>{data.currentStreak}<small> days</small></strong>
        </li>
      </ul>
    </section>
  );
}
