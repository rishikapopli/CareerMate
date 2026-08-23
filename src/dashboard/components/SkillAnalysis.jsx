import './SkillAnalysis.css';

export default function SkillAnalysis({ skills }) {
  return (
    <div className="skill-analysis">
      <h3 className="skill-analysis__title">Skill Analysis</h3>
      <div className="skill-analysis__list">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-analysis__item">
            <div className="skill-analysis__header">
              <span className="skill-analysis__name">{skill.name}</span>
              <span className="skill-analysis__score">{skill.score}%</span>
            </div>
            <div className="skill-analysis__bar">
              <div
                className="skill-analysis__fill"
                style={{ width: `${skill.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
