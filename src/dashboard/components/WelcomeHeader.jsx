import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { pageFor } from './pageFor';
import './WelcomeHeader.css';

const statusFor = (score) => {
  if (score >= 80) return 'Interview ready';
  if (score >= 60) return 'On track';
  return 'Building up';
};

export default function WelcomeHeader({ greeting, name, score, next }) {
  return (
    <header className="welcome">
      <div>
        <p className="welcome__status">{statusFor(score)}</p>
        <h1>{greeting}, <em>{name.charAt(0).toUpperCase() + name.slice(1)}</em>.</h1>
        <p>A little progress today brings you closer to your next opportunity.</p>
      </div>
      <div className="welcome__next">
        <Link to={next ? pageFor(next.module) : '/dashboard/dsa'} className="dash-btn dash-btn--primary">
          Continue Preparing <ArrowRight size={16} weight="bold" />
        </Link>
        {next && <small>Next up: {next.module}</small>}
      </div>
    </header>
  );
}
