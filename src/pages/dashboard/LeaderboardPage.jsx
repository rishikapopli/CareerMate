<<<<<<< HEAD
﻿import { useState } from 'react';
import { useAuth } from '../../auth/AuthContext';
import LeaderboardService from '../../services/leaderboardService';
import { Trophy, Medal, Flame, ArrowRight, Crown } from '@phosphor-icons/react';
import './LeaderboardPage.css';

export default function LeaderboardPage() {
  const { user } = useAuth();
  const [entries] = useState(() => LeaderboardService.getLeaderboardEntries());
  const [filter, setFilter] = useState('Global');
  const filters = LeaderboardService.getLeaderboardFilters();

  const topThree = entries.slice(0, 3);
  const rest = entries.slice(3);

  const currentUserEntry = entries.find(e => e.isCurrentUser);
  const userRank = currentUserEntry ? currentUserEntry.rank : '--';
  const userXP = currentUserEntry ? currentUserEntry.xp.toLocaleString() : '--';
  const nextEntry = entries.find(e => e.rank === (currentUserEntry?.rank || 0) - 1);
  const xpToNext = nextEntry && currentUserEntry ? (nextEntry.xp - currentUserEntry.xp).toLocaleString() : '--';

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-page__header">
        <div className="leaderboard-page__header-left">
          <div className="leaderboard-page__header-icon">
            <Trophy size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="leaderboard-page__title">Leaderboard</h1>
            <p className="leaderboard-page__subtitle">See how your preparation compares with other CareerMate learners.</p>
          </div>
        </div>
      </div>

      <div className="leaderboard-page__filters">
        {filters.map((f) => (
          <button key={f} className={`leaderboard-page__pill ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {/* Podium */}
      <div className="leaderboard-page__podium">
        {topThree.map((entry, i) => {
          const medals = [
            { icon: <Medal size={24} weight="fill" />, color: '#c0c0c0', label: '2nd' },
            { icon: <Crown size={28} weight="fill" />, color: '#D4AF37', label: '1st' },
            { icon: <Medal size={24} weight="fill" />, color: '#cd7f32', label: '3rd' },
          ];
          const m = medals[i] || medals[0];
          return (
            <div key={entry.rank} className={`leaderboard-page__podium-card ${i === 1 ? 'first' : ''}`}>
              <div className="leaderboard-page__podium-medal" style={{ color: m.color }}>{m.icon}</div>
              <div className="leaderboard-page__podium-avatar">{entry.name.charAt(0)}</div>
              <span className="leaderboard-page__podium-name">{entry.name}</span>
              <span className="leaderboard-page__podium-xp">{entry.xp.toLocaleString()} XP</span>
              <span className="leaderboard-page__podium-score">{entry.score}%</span>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="leaderboard-page__table-wrap">
        <div className="leaderboard-page__table-header">
          <span className="lb-rank">Rank</span>
          <span className="lb-user">User</span>
          <span className="lb-xp">XP</span>
          <span className="lb-score">Score</span>
          <span className="lb-streak">Streak</span>
        </div>
        {rest.map((entry) => (
          <div key={entry.rank} className={`leaderboard-page__table-row ${entry.isCurrentUser ? 'current' : ''}`}>
            <span className="lb-rank">#{entry.rank}</span>
            <div className="lb-user">
              <div className="lb-avatar">{entry.name.charAt(0)}</div>
              <span className="lb-name">{entry.name}</span>
            </div>
            <span className="lb-xp">{entry.xp.toLocaleString()} XP</span>
            <span className="lb-score">{entry.score}%</span>
            <span className="lb-streak">{entry.streak} days</span>
          </div>
        ))}
      </div>

      {/* Current User Card */}
      <div className="leaderboard-page__user-card">
        <div className="leaderboard-page__user-info">
          <div className="leaderboard-page__user-avatar">{user?.name?.charAt(0) || 'Y'}</div>
          <div>
            <span className="leaderboard-page__user-name">{user?.name || 'You'}</span>
            <span className="leaderboard-page__user-rank">Rank #{userRank}</span>
          </div>
        </div>
        <div className="leaderboard-page__user-stats">
          <div className="leaderboard-page__user-stat">
            <span className="leaderboard-page__us-value">{userXP} XP</span>
            <span className="leaderboard-page__us-label">Your XP</span>
          </div>
          <div className="leaderboard-page__user-stat">
            <span className="leaderboard-page__us-value">{xpToNext} XP</span>
            <span className="leaderboard-page__us-label">To Next Rank</span>
          </div>
        </div>
        <button className="btn btn--primary" onClick={() => window.location.href = '/dashboard'}>
          Continue Practicing <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
=======
﻿import { useState } from 'react';
import { useAuth } from '../../auth/AuthContext';
import LeaderboardService from '../../services/leaderboardService';
import { Trophy, Medal, Flame, ArrowRight, Crown } from '@phosphor-icons/react';
import './LeaderboardPage.css';

export default function LeaderboardPage() {
  const { user } = useAuth();
  const [entries] = useState(() => LeaderboardService.getLeaderboardEntries());
  const [filter, setFilter] = useState('Global');
  const filters = LeaderboardService.getLeaderboardFilters();

  const topThree = entries.slice(0, 3);
  const rest = entries.slice(3);

  const currentUserEntry = entries.find(e => e.isCurrentUser);
  const userRank = currentUserEntry ? currentUserEntry.rank : '--';
  const userXP = currentUserEntry ? currentUserEntry.xp.toLocaleString() : '--';
  const nextEntry = entries.find(e => e.rank === (currentUserEntry?.rank || 0) - 1);
  const xpToNext = nextEntry && currentUserEntry ? (nextEntry.xp - currentUserEntry.xp).toLocaleString() : '--';

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-page__header">
        <div className="leaderboard-page__header-left">
          <div className="leaderboard-page__header-icon">
            <Trophy size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="leaderboard-page__title">Leaderboard</h1>
            <p className="leaderboard-page__subtitle">See how your preparation compares with other CareerMate learners.</p>
          </div>
        </div>
      </div>

      <div className="leaderboard-page__filters">
        {filters.map((f) => (
          <button key={f} className={`leaderboard-page__pill ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {/* Podium */}
      <div className="leaderboard-page__podium">
        {topThree.map((entry, i) => {
          const medals = [
            { icon: <Medal size={24} weight="fill" />, color: '#c0c0c0', label: '2nd' },
            { icon: <Crown size={28} weight="fill" />, color: '#D4AF37', label: '1st' },
            { icon: <Medal size={24} weight="fill" />, color: '#cd7f32', label: '3rd' },
          ];
          const m = medals[i] || medals[0];
          return (
            <div key={entry.rank} className={`leaderboard-page__podium-card ${i === 1 ? 'first' : ''}`}>
              <div className="leaderboard-page__podium-medal" style={{ color: m.color }}>{m.icon}</div>
              <div className="leaderboard-page__podium-avatar">{entry.name.charAt(0)}</div>
              <span className="leaderboard-page__podium-name">{entry.name}</span>
              <span className="leaderboard-page__podium-xp">{entry.xp.toLocaleString()} XP</span>
              <span className="leaderboard-page__podium-score">{entry.score}%</span>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="leaderboard-page__table-wrap">
        <div className="leaderboard-page__table-header">
          <span className="lb-rank">Rank</span>
          <span className="lb-user">User</span>
          <span className="lb-xp">XP</span>
          <span className="lb-score">Score</span>
          <span className="lb-streak">Streak</span>
        </div>
        {rest.map((entry) => (
          <div key={entry.rank} className={`leaderboard-page__table-row ${entry.isCurrentUser ? 'current' : ''}`}>
            <span className="lb-rank">#{entry.rank}</span>
            <div className="lb-user">
              <div className="lb-avatar">{entry.name.charAt(0)}</div>
              <span className="lb-name">{entry.name}</span>
            </div>
            <span className="lb-xp">{entry.xp.toLocaleString()} XP</span>
            <span className="lb-score">{entry.score}%</span>
            <span className="lb-streak">{entry.streak} days</span>
          </div>
        ))}
      </div>

      {/* Current User Card */}
      <div className="leaderboard-page__user-card">
        <div className="leaderboard-page__user-info">
          <div className="leaderboard-page__user-avatar">{user?.name?.charAt(0) || 'Y'}</div>
          <div>
            <span className="leaderboard-page__user-name">{user?.name || 'You'}</span>
            <span className="leaderboard-page__user-rank">Rank #{userRank}</span>
          </div>
        </div>
        <div className="leaderboard-page__user-stats">
          <div className="leaderboard-page__user-stat">
            <span className="leaderboard-page__us-value">{userXP} XP</span>
            <span className="leaderboard-page__us-label">Your XP</span>
          </div>
          <div className="leaderboard-page__user-stat">
            <span className="leaderboard-page__us-value">{xpToNext} XP</span>
            <span className="leaderboard-page__us-label">To Next Rank</span>
          </div>
        </div>
        <button className="btn btn--primary" onClick={() => window.location.href = '/dashboard'}>
          Continue Practicing <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
<<<<<<< HEAD
>>>>>>> 32b0dc58103200adb28f5fcdf765ba64c0c97a46
}
=======
}
>>>>>>> a3ebac4 (LeaderBoard_1)
