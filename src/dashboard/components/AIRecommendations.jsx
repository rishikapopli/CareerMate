import { Lightbulb, TrendDown, ArrowRight } from '@phosphor-icons/react';
import './AIRecommendations.css';

export default function AIRecommendations({ recommendations }) {
  return (
    <div className="ai-rec">
      <div className="ai-rec__header">
        <Lightbulb size={20} weight="duotone" />
        <h4>AI Recommendations</h4>
      </div>
      {recommendations.map((rec) => (
        <div key={rec.id} className="ai-rec__item">
          <p className="ai-rec__message">{rec.message}</p>
          {rec.trend === 'down' && (
            <div className="ai-rec__trend">
              <TrendDown size={14} />
              <span>Accuracy decreased {rec.trendValue} this week</span>
            </div>
          )}
        </div>
      ))}
      <button className="ai-rec__cta">
        Practice Now
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
