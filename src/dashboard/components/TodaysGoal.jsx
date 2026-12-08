import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Fire, Star } from '@phosphor-icons/react';
import { pageFor } from './pageFor';
import './TodaysGoal.css';

export default function TodaysGoal({ goal, streak }) {
  const progress = Math.round((goal.current / goal.target) * 100);
  const completed = goal.current >= goal.target;

  return (
    <section className="mission">
      <div className="panel__head">
        <h2>Daily Mission</h2>
        {!completed && <span><Clock size={13} /> Resets in {goal.resetsIn}</span>}
      </div>

      <h3>{completed ? 'Goal Achieved!' : goal.label}</h3>
      <p className="mission__count"><b>{goal.current}</b> of {goal.target} completed</p>
      <div
        className="mission__tally"
        role="progressbar"
        aria-label="Today's goal"
        aria-valuenow={progress}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        {Array.from({ length: goal.target }, (_, i) => <i key={i} className={i < goal.current ? 'is-done' : ''} />)}
      </div>

      <ul>
        <li><Star size={15} weight="fill" /> +{goal.xpReward} XP {completed ? 'claimed' : 'on completion'}</li>
        <li><Fire size={15} weight="fill" /> {streak}-day streak</li>
      </ul>
      <p className="mission__cheer">
        {completed
          ? <><CheckCircle size={16} weight="fill" /> You&apos;ve earned {goal.xpReward} XP today.</>
          : `${goal.target - goal.current} to go. Finish them to keep your streak alive.`}
      </p>

      <Link to={pageFor(goal.label)} className="dash-btn dash-btn--primary">
        {completed ? 'Practice more' : 'Continue mission'} <ArrowRight size={15} weight="bold" />
      </Link>
    </section>
  );
}
