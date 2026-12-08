import { Trophy } from '@phosphor-icons/react';
import './Achievements.css';

// Totals and milestones, all taken from the dashboard data
export default function Achievements({ xp, streak, leaderboard, activities }) {
  const you = leaderboard.find((u) => u.isCurrentUser);
  const earned = activities.filter((a) => a.icon === 'trophy');

  return (
    <section className="panel achievements">
      <div className="panel__head"><h2>Achievements</h2></div>
      <dl>
        <div><dt>XP earned</dt><dd>{xp.toLocaleString()}</dd></div>
        <div><dt>Day streak</dt><dd>{streak}</dd></div>
        {you && <div><dt>Rank</dt><dd>#{you.rank}</dd></div>}
      </dl>
      {earned.length > 0 ? (
        <ul>
          {earned.map((a) => (
            <li key={a.id}>
              <span><Trophy size={20} weight="fill" /></span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.detail} · {a.time}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="achievements__none">Your next milestone will appear here.</p>
      )}
    </section>
  );
}
