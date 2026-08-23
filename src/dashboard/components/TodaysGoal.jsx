import { CheckCircle, Star, Clock } from '@phosphor-icons/react';
import './TodaysGoal.css';

export default function TodaysGoal({ goal }) {
  const progress = Math.round((goal.current / goal.target) * 100);
  const completed = goal.current >= goal.target;

  return (
    <div className="todays-goal">
      <div className="todays-goal__header">
        <h3>Today's Goal</h3>
        {completed && <CheckCircle size={22} weight="fill" className="todays-goal__check" />}
      </div>

      {!completed ? (
        <>
          <div className="todays-goal__progress-header">
            <span className="todays-goal__label">{goal.label}</span>
            <span className="todays-goal__count">{goal.current}/{goal.target}</span>
          </div>
          <div className="todays-goal__bar">
            <div className="todays-goal__fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="todays-goal__footer">
            <div className="todays-goal__xp">
              <Star size={16} weight="fill" />
              +{goal.xpReward} XP
            </div>
            <div className="todays-goal__resets">
              <Clock size={14} />
              Resets in {goal.resetsIn}
            </div>
          </div>
        </>
      ) : (
        <div className="todays-goal__completed">
          <div className="todays-goal__celebrate">
            <CheckCircle size={32} weight="fill" />
          </div>
          <p className="todays-goal__done-text">Goal Achieved!</p>
          <p className="todays-goal__done-sub">You've earned {goal.xpReward} XP today.</p>
          <div className="todays-goal__xp-claimed">
            <Star size={16} weight="fill" />
            +{goal.xpReward} XP Claimed
          </div>
        </div>
      )}
    </div>
  );
}
