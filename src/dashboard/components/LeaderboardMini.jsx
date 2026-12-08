import { Link } from 'react-router-dom';
import { Trophy, Flame } from '@phosphor-icons/react';
import './LeaderboardMini.css';

export default function LeaderboardMini({ leaderboard }) {
  const currentUser = leaderboard.find((u) => u.isCurrentUser);
  const rows = [...leaderboard.filter((u) => !u.isCurrentUser).slice(0, 3), ...(currentUser ? [currentUser] : [])];

  return (
    <section className="panel leaderboard-mini">
      <div className="panel__head">
        <h2>Leaderboard</h2>
        <Link to="/dashboard/leaderboard">View All</Link>
      </div>
      <ol>
        {rows.map((u) => (
          <li key={u.rank} className={u.isCurrentUser ? 'is-you' : ''}>
            <b>#{u.rank}</b>
            <span className="leaderboard-mini__avatar">{u.name.charAt(0)}</span>
            <span className="leaderboard-mini__name">{u.name}</span>
            {u.isCurrentUser && (
              <>
                <Flame size={15} weight="fill" />
                <Trophy size={15} weight="fill" />
              </>
            )}
            <small>{u.xp.toLocaleString()} XP</small>
          </li>
        ))}
      </ol>
    </section>
  );
}
