import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import ProgressService from '../../services/progressService';
import './ProgressPage.css';

const ranges = [['7d', '7 Days'], ['30d', '30 Days'], ['90d', '90 Days']];

// One axis per skill, clockwise from the top
function SkillShape({ skills }) {
  const point = (i, value) => {
    const angle = (i / skills.length) * Math.PI * 2 - Math.PI / 2;
    return [150 + Math.cos(angle) * value, 130 + Math.sin(angle) * value];
  };
  const ring = (value) => skills.map((_, i) => point(i, value).join(',')).join(' ');

  return (
    <svg className="an-radar" viewBox="0 0 300 260" role="img" aria-label={skills.map((s) => `${s.skill} ${s.score}%`).join(', ')}>
      {[25, 50, 75, 100].map((v) => <polygon key={v} className="an-grid" points={ring(v * 0.9)} />)}
      {skills.map((s, i) => {
        const [x, y] = point(i, 90);
        return <line key={s.skill} className="an-grid" x1="150" y1="130" x2={x} y2={y} />;
      })}
      <polygon className="an-shape" points={skills.map((s, i) => point(i, s.score * 0.9).join(',')).join(' ')} />
      {skills.map((s, i) => {
        const [x, y] = point(i, s.score * 0.9);
        const [lx, ly] = point(i, 112);
        return (
          <g key={s.skill}>
            <circle cx={x} cy={y} r="4.5" />
            <text x={lx} y={ly}>{s.skill}</text>
            <text x={lx} y={ly + 15} className="an-score">{s.score}%</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function ProgressPage() {
  const navigate = useNavigate();
  const stats = ProgressService.getProgressStats();
  const skills = ProgressService.getSkillBreakdown();
  const timeline = ProgressService.getTimelineData();
  const areas = [...ProgressService.getWeakAreas(), ...ProgressService.getStrongAreas()].sort((a, b) => a.score - b.score);
  const [timeRange, setTimeRange] = useState('7d');

  const readiness = Math.round((stats.accuracy + (stats.quizScore || 0)) / 2);
  const busiest = Math.max(...timeline.map((d) => d.questions));
  const spread = Math.max(...areas.map((a) => Math.abs(a.score - stats.accuracy)));

  return (
    <div className="an">
      <header className="an-head">
        <div>
          <h1>Progress Analytics</h1>
          <p>Understand your preparation and identify where to improve.</p>
        </div>
        <div className="an-range" role="group" aria-label="Time range">
          {ranges.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={timeRange === value} onClick={() => setTimeRange(value)}>{label}</button>
          ))}
        </div>
      </header>

      <section className="an-top">
        <div className="an-ready">
          <h2>Interview Readiness</h2>
          <p>Based on your overall performance</p>
          <strong>{readiness}<small>%</small></strong>
          <span className="an-scale"><i style={{ left: `${readiness}%` }} /></span>
          <dl>
            <div><dt>Technical</dt><dd>{stats.accuracy}%</dd></div>
            <div><dt>Communication</dt><dd>78%</dd></div>
            <div><dt>Consistency</dt><dd>{stats.practiceTime}h</dd></div>
          </dl>
        </div>
        <div className="an-card">
          <h2>Skill Breakdown</h2>
          <SkillShape skills={skills} />
        </div>
      </section>

      <section className="an-totals">
        <div className="an-funnel">
          <p><b>{stats.questionsSolved}</b> questions solved of <b>{stats.questionsAttempted}</b> attempted</p>
          <span><i style={{ width: `${(stats.questionsSolved / stats.questionsAttempted) * 100}%` }} /></span>
        </div>
        <dl>
          <div><dt>Accuracy</dt><dd>{stats.accuracy}%</dd></div>
          <div><dt>Practice Time</dt><dd>{stats.practiceTime}h</dd></div>
          <div><dt>Mock Interviews</dt><dd>{stats.mockInterviews}</dd></div>
          <div><dt>Quiz Score</dt><dd>{stats.quizScore}%</dd></div>
        </dl>
      </section>

      <section className="an-card">
        <h2>Performance Over Time</h2>
        <p>Questions per day, with that day&apos;s accuracy underneath.</p>
        {timeRange !== '7d' && <p className="an-note">Longer history isn&apos;t recorded yet, so this shows the last 7 days.</p>}
        <ol className="an-week">
          {timeline.map((d) => (
            <li key={d.day} title={`${d.day}: ${d.questions} questions, ${d.accuracy}% accuracy`}>
              <b>{d.questions}</b>
              <span><i style={{ height: `${(d.questions / busiest) * 100}%` }} /></span>
              <em>{d.day}</em>
              <small>{d.accuracy}%</small>
            </li>
          ))}
        </ol>
      </section>

      <section className="an-card">
        <h2>Weak and Strong Areas</h2>
        <p>Each area compared with your {stats.accuracy}% average accuracy.</p>
        <ul className="an-balance">
          {areas.map((a) => {
            const gap = a.score - stats.accuracy;
            return (
              <li key={a.area} className={gap < 0 ? 'is-weak' : 'is-strong'}>
                <span>{a.area}</span>
                <span className="an-balance__track"><i style={{ width: `${(Math.abs(gap) / spread) * 50}%` }} /></span>
                <b>{a.score}% <small>{gap > 0 ? '+' : ''}{gap}</small></b>
              </li>
            );
          })}
        </ul>
        <button type="button" className="an-btn" onClick={() => navigate('/dashboard/dsa')}>
          Practice Weak Areas <ArrowRight size={14} />
        </button>
      </section>
    </div>
  );
}
