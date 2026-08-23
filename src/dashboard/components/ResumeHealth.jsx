import { CheckCircle, Warning, Lightbulb, FileText } from '@phosphor-icons/react';
import './ResumeHealth.css';

const iconMap = {
  success: CheckCircle,
  warning: Warning,
  tip: Lightbulb,
};

const colorMap = {
  success: 'var(--accent-success, #34d399)',
  warning: 'var(--accent-warning, #fbbf24)',
  tip: 'var(--accent)',
};

export default function ResumeHealth({ data }) {
  if (!data.analyzed) {
    return (
      <div className="resume-health">
        <h3>Resume Health</h3>
        <div className="resume-health__empty">
          <FileText size={40} weight="duotone" />
          <p>No resume analyzed yet.</p>
          <span>Upload your resume to get started.</span>
          <button className="resume-health__cta">Analyze Resume</button>
        </div>
      </div>
    );
  }

  return (
    <div className="resume-health">
      <div className="resume-health__header">
        <h3>Resume Health</h3>
        <span className="resume-health__ats">ATS: {data.atsScore}/100</span>
      </div>

      <ul className="resume-health__list">
        {data.items.map((item, i) => {
          const Icon = iconMap[item.type];
          return (
            <li key={i}>
              <Icon size={18} style={{ color: colorMap[item.type] }} />
              <span>{item.text}</span>
            </li>
          );
        })}
      </ul>

      <button className="resume-health__cta">
        <FileText size={18} />
        Analyze Resume
      </button>
    </div>
  );
}
