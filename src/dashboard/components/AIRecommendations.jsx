import { Link } from 'react-router-dom';
import { ArrowRight, Lightbulb, TrendDown } from '@phosphor-icons/react';
import { pageFor } from './pageFor';
import './AIRecommendations.css';

export default function AIRecommendations({ recommendations }) {
  return (
    <section className="panel ai-rec">
      <div className="panel__head"><h2>AI Recommendations</h2></div>
      <ul>
        {recommendations.map((rec) => (
          <li key={rec.id}>
            <span className="ai-rec__icon"><Lightbulb size={18} /></span>
            <div>
              <h3>{rec.title}</h3>
              <p>{rec.message}</p>
              {rec.trend === 'down' && (
                <p className="ai-rec__trend"><TrendDown size={14} /> Accuracy decreased {rec.trendValue} this week</p>
              )}
              <Link to={pageFor(rec.title)}>Practice Now <ArrowRight size={13} /></Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
