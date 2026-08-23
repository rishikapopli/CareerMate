import { CheckCircle, Brain, NotePencil, Trophy } from '@phosphor-icons/react';
import './RecentActivity.css';

const iconMap = {
  check: CheckCircle,
  brain: Brain,
  quiz: NotePencil,
  trophy: Trophy,
};

const colorMap = {
  success: 'var(--accent-success, #34d399)',
  primary: 'var(--accent)',
  accent: 'var(--accent-secondary, #8b6ce0)',
  warning: 'var(--accent-warning, #fbbf24)',
};

export default function RecentActivity({ activities }) {
  return (
    <div className="recent-activity">
      <h3>Recent Activity</h3>
      <div className="recent-activity__list">
        {activities.map((act) => {
          const Icon = iconMap[act.icon] || CheckCircle;
          return (
            <div key={act.id} className="recent-activity__item">
              <div
                className="recent-activity__icon"
                style={{ color: colorMap[act.colorClass] || colorMap.success }}
              >
                <Icon size={18} weight="duotone" />
              </div>
              <div className="recent-activity__info">
                <span className="recent-activity__title">{act.title}</span>
                <span className="recent-activity__detail">{act.detail}</span>
              </div>
              <span className="recent-activity__time">{act.time}</span>
            </div>
          );
        })}
      </div>
      <div className="recent-activity__footer">
        <button className="recent-activity__view-all">View All Activity</button>
      </div>
    </div>
  );
}
