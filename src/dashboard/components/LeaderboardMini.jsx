import { Trophy, Flame } from '@phosphor-icons/react';
import './LeaderboardMini.css';

export default function LeaderboardMini({ leaderboard }) {
  const currentUser = leaderboard.find((u) => u.isCurrentUser);

  return (
    <div className="leaderboard-mini">
      <div className="leaderboard-mini__header">
        <h3>Leaderboard</h3>
        <button className="leaderboard-mini__view-all">View All</button>
      </div>

      {currentUser && (
        <div className="leaderboard-mini__you">
          <span className="leaderboard-mini__rank">#{currentUser.rank}</span>
          <div className="leaderboard-mini__avatar you">
            {currentUser.name.charAt(0)}
          </div>
          <div className="leaderboard-mini__info">
            <span className="leaderboard-mini__name">You</span>
            <span className="leaderboard-mini__xp">{currentUser.xp.toLocaleString()} XP</span>
          </div>
          <div className="leaderboard-mini__badges">
            <Flame size={16} weight="fill" className="fire" />
            <Trophy size={16} weight="fill" className="trophy" />
          </div>
        </div>
      )}

      {leaderboard
        .filter((u) => !u.isCurrentUser)
        .slice(0, 3)
        .map((u) => (
          <div key={u.rank} className="leaderboard-mini__entry">
            <span className="leaderboard-mini__rank">#{u.rank}</span>
            <div className="leaderboard-mini__avatar">
              {u.name.charAt(0)}
            </div>
            <div className="leaderboard-mini__info">
              <span className="leaderboard-mini__name">{u.name}</span>
              <span className="leaderboard-mini__xp">{u.xp.toLocaleString()} XP</span>
            </div>
          </div>
        ))}
    </div>
  );
}
