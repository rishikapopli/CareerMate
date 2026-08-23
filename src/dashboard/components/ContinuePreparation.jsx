import { ArrowRight } from '@phosphor-icons/react';
import './ContinuePreparation.css';

export default function ContinuePreparation({ items }) {
  return (
    <div className="continue-prep">
      {items.map((item) => (
        <div key={item.id} className="continue-prep__card">
          <div className="continue-prep__header">
            <h4>Continue Preparation</h4>
            {item.moduleNumber && (
              <span className="continue-prep__meta">
                Module {item.moduleNumber} of {item.totalModules}
              </span>
            )}
            {item.lastPracticed && (
              <span className="continue-prep__meta">
                Last practiced: {item.lastPracticed}
              </span>
            )}
          </div>
          <p className="continue-prep__module">{item.module}</p>
          <div className="continue-prep__bar">
            <div
              className="continue-prep__fill"
              style={{ width: `${item.progress}%` }}
            />
          </div>
          <div className="continue-prep__footer">
            <span>{item.progress}% Complete</span>
            <button className="continue-prep__btn">
              {item.lastPracticed ? 'Continue' : 'Resume'}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
