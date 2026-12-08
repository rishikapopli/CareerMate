import { Sparkle } from '@phosphor-icons/react';
import { dsaProblems } from '../data/dsaData';
import { javaQuestions } from '../data/javaData';
import { reactQuestions } from '../data/reactData';
import { hrQuestions } from '../data/hrData';
import { interviewRoles } from '../data/interviewData';

const stats = [
  ['10+', 'technical topics'],
  [interviewRoles.length, 'interview roles'],
  [dsaProblems.length + javaQuestions.length + reactQuestions.length + hrQuestions.length, 'practice questions'],
  [4, 'preparation tracks'],
];

// Two crossed ribbons: the numbers run along the front one.
export default function Trust() {
  const run = (hidden) => (
    <ul aria-hidden={hidden || undefined}>
      {stats.map(([value, label]) => (
        <li key={label}>
          <b>{value}</b> {label}
          <Sparkle size={18} weight="fill" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="lp-ribbons" aria-label="Built for serious interview preparation">
      <p className="lp-ribbon lp-ribbon--back" aria-hidden="true">
        {'Built for serious interview preparation · '.repeat(6)}
      </p>
      <div className="lp-ribbon lp-ribbon--front">
        {run()}
        {run(true)}
      </div>
    </section>
  );
}
