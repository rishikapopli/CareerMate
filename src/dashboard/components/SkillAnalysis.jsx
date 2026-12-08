import { Link } from 'react-router-dom';
import { Atom, ChatsCircle, Code, Coffee, PuzzlePiece, Users } from '@phosphor-icons/react';
import { pageFor } from './pageFor';
import './SkillAnalysis.css';

const icons = {
  DSA: Code, Java: Coffee, React: Atom, 'HR Interview': Users,
  Communication: ChatsCircle, 'Problem Solving': PuzzlePiece,
};

const levelFor = (score) => {
  if (score >= 80) return ['Strong', 'strong'];
  if (score >= 70) return ['Steady', 'steady'];
  return ['Needs practice', 'focus'];
};

export default function SkillAnalysis({ skills }) {
  return (
    <section className="panel skills">
      <div className="panel__head">
        <h2>Your Skill Progress</h2>
        <Link to="/dashboard/progress">Full analytics</Link>
      </div>
      <ul>
        {skills.map((skill) => {
          const Icon = icons[skill.name] || PuzzlePiece;
          const [level, tone] = levelFor(skill.score);
          return (
            <li key={skill.name}>
              <Link to={pageFor(skill.name)}>
                <span className="skills__icon"><Icon size={18} /></span>
                <span className="skills__name">{skill.name}</span>
                <span className={`skills__level skills__level--${tone}`}>{level}</span>
                <b>{skill.score}%</b>
                <span className={`skills__bar skills__bar--${tone}`}><i style={{ width: `${skill.score}%` }} /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
