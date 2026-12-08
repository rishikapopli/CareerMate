import { Link } from 'react-router-dom';
import { CheckCircle, NotePencil, Trophy } from '@phosphor-icons/react';
import BrandMark from '../../components/BrandMark';
import './RecentActivity.css';

const iconMap = {
  check: CheckCircle,
  brain: BrandMark,
  quiz: NotePencil,
  trophy: Trophy,
};

export default function RecentActivity({ activities }) {
  return (
    <section className="panel recent-activity">
      <div className="panel__head">
        <h2>Recent Activity</h2>
        <Link to="/dashboard/progress">View All Activity</Link>
      </div>
      <ol>
        {activities.map((act) => {
          const Icon = iconMap[act.icon] || CheckCircle;
          return (
            <li key={act.id}>
              <span className="recent-activity__icon"><Icon size={17} /></span>
              <div>
                <h3>{act.title}</h3>
                <p>{act.detail}</p>
              </div>
              <time>{act.time}</time>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
