import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { pageFor } from './pageFor';
import './ContinuePreparation.css';

export default function ContinuePreparation({ items }) {
  return (
    <section className="panel continue-prep">
      <div className="panel__head"><h2>Continue Preparation</h2></div>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <div>
              <h3>{item.module}</h3>
              <p>
                {item.progress}% Complete
                {item.moduleNumber && ` · Module ${item.moduleNumber} of ${item.totalModules}`}
                {item.lastPracticed && ` · Last practiced: ${item.lastPracticed}`}
              </p>
              <span className="continue-prep__bar"><i style={{ width: `${item.progress}%` }} /></span>
            </div>
            <Link to={pageFor(item.module)} className="dash-btn dash-btn--quiet">
              {item.lastPracticed ? 'Continue' : 'Resume'} <ArrowRight size={14} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
